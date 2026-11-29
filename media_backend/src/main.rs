use axum::{
    extract::{DefaultBodyLimit, Multipart, State},
    http::{header, HeaderMap, StatusCode},
    routing::{get, post},
    Json, Router,
};
use serde::Serialize;
use sha2::{Digest, Sha256};
use std::{env, path::PathBuf, sync::Arc};
use subtle::ConstantTimeEq;
use tokio::{fs, io::AsyncWriteExt};
use tracing::{error, info};
use uuid::Uuid;

const MAX_UPLOAD_BYTES: usize = 25 * 1024 * 1024;

#[derive(Clone)]
struct AppState {
    storage_dir: PathBuf,
    internal_token: Arc<Vec<u8>>,
}

#[derive(Serialize)]
struct Health {
    status: &'static str,
    service: &'static str,
}

#[derive(Serialize)]
struct UploadResult {
    media_id: Uuid,
    content_type: &'static str,
    size_bytes: usize,
    sha256: String,
    storage_key: String,
}

#[derive(Serialize)]
struct ErrorBody {
    error: &'static str,
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt()
        .with_env_filter(env::var("RUST_LOG").unwrap_or_else(|_| "info".into()))
        .init();

    let token = env::var("PLUITS_MEDIA_INTERNAL_TOKEN")
        .expect("PLUITS_MEDIA_INTERNAL_TOKEN must be configured");
    assert!(token.len() >= 32, "media internal token must contain at least 32 bytes");

    let storage_dir = PathBuf::from(
        env::var("MEDIA_STORAGE_DIR").unwrap_or_else(|_| "./media-data".into()),
    );
    fs::create_dir_all(&storage_dir)
        .await
        .expect("MEDIA_STORAGE_DIR must be writable");

    let state = AppState {
        storage_dir,
        internal_token: Arc::new(token.into_bytes()),
    };
    let app = Router::new()
        .route("/health", get(health))
        .route("/internal/v1/media", post(upload))
        .layer(DefaultBodyLimit::max(MAX_UPLOAD_BYTES + 1024 * 1024))
        .with_state(state);

    let port = env::var("PORT").unwrap_or_else(|_| "8081".into());
    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{port}"))
        .await
        .expect("bind media listener");
    info!("PLUITS media service listening on {port}");
    axum::serve(listener, app).await.expect("serve media API");
}

async fn health() -> Json<Health> {
    Json(Health { status: "ok", service: "pluits-media" })
}

async fn upload(
    State(state): State<AppState>,
    headers: HeaderMap,
    mut multipart: Multipart,
) -> Result<Json<UploadResult>, (StatusCode, Json<ErrorBody>)> {
    authorize(&state, &headers)?;

    let mut field = multipart
        .next_field()
        .await
        .map_err(|_| failure(StatusCode::BAD_REQUEST, "invalid_multipart"))?
        .ok_or_else(|| failure(StatusCode::BAD_REQUEST, "file_required"))?;
    if field.name() != Some("file") {
        return Err(failure(StatusCode::BAD_REQUEST, "expected_one_file_field"));
    }

    let media_id = Uuid::new_v4();
    let temp_path = state.storage_dir.join(format!(".{media_id}.upload"));
    let mut file = fs::File::create(&temp_path)
        .await
        .map_err(|_| failure(StatusCode::SERVICE_UNAVAILABLE, "storage_unavailable"))?;

    let mut total = 0usize;
    let mut prefix = Vec::with_capacity(12);
    let mut hasher = Sha256::new();

    loop {
        let chunk = match field.chunk().await {
            Ok(Some(chunk)) => chunk,
            Ok(None) => break,
            Err(_) => {
                drop(file);
                let _ = fs::remove_file(&temp_path).await;
                return Err(failure(StatusCode::BAD_REQUEST, "invalid_file"));
            }
        };

        total = total.saturating_add(chunk.len());
        if total > MAX_UPLOAD_BYTES {
            drop(file);
            let _ = fs::remove_file(&temp_path).await;
            return Err(failure(StatusCode::PAYLOAD_TOO_LARGE, "file_size_out_of_range"));
        }

        if prefix.len() < 12 {
            let take = (12 - prefix.len()).min(chunk.len());
            prefix.extend_from_slice(&chunk[..take]);
        }

        hasher.update(&chunk);
        if let Err(err) = file.write_all(&chunk).await {
            error!("media write failed: {err}");
            drop(file);
            let _ = fs::remove_file(&temp_path).await;
            return Err(failure(StatusCode::SERVICE_UNAVAILABLE, "storage_unavailable"));
        }
    }

    if total == 0 {
        drop(file);
        let _ = fs::remove_file(&temp_path).await;
        return Err(failure(StatusCode::BAD_REQUEST, "file_size_out_of_range"));
    }

    let content_type = match detect_media_type(&prefix) {
        Some(value) => value,
        None => {
            drop(file);
            let _ = fs::remove_file(&temp_path).await;
            return Err(failure(StatusCode::UNSUPPORTED_MEDIA_TYPE, "unsupported_media_type"));
        }
    };

    let extension = match content_type {
        "image/jpeg" => "jpg",
        "image/png" => "png",
        "image/webp" => "webp",
        "image/gif" => "gif",
        "audio/mpeg" => "mp3",
        "audio/ogg" => "ogg",
        "audio/wav" => "wav",
        "video/mp4" => "mp4",
        "video/webm" => "webm",
        _ => {
            drop(file);
            let _ = fs::remove_file(&temp_path).await;
            return Err(failure(StatusCode::UNSUPPORTED_MEDIA_TYPE, "unsupported_media_type"));
        }
    };

    if let Err(err) = file.sync_all().await {
        error!("media sync failed: {err}");
        drop(file);
        let _ = fs::remove_file(&temp_path).await;
        return Err(failure(StatusCode::SERVICE_UNAVAILABLE, "storage_unavailable"));
    }
    drop(file);

    let storage_key = format!("{media_id}.{extension}");
    let final_path = state.storage_dir.join(&storage_key);
    if let Err(err) = fs::rename(&temp_path, &final_path).await {
        error!("media finalize failed: {err}");
        let _ = fs::remove_file(&temp_path).await;
        return Err(failure(StatusCode::SERVICE_UNAVAILABLE, "storage_unavailable"));
    }

    drop(field);
    let extra_field = match multipart.next_field().await {
        Ok(value) => value,
        Err(_) => {
            let _ = fs::remove_file(&final_path).await;
            return Err(failure(StatusCode::BAD_REQUEST, "invalid_multipart"));
        }
    };
    if extra_field.is_some() {
        let _ = fs::remove_file(&final_path).await;
        return Err(failure(StatusCode::BAD_REQUEST, "expected_one_file_field"));
    }

    Ok(Json(UploadResult {
        media_id,
        content_type,
        size_bytes: total,
        sha256: hex::encode(hasher.finalize()),
        storage_key,
    }))
}

fn authorize(state: &AppState, headers: &HeaderMap) -> Result<(), (StatusCode, Json<ErrorBody>)> {
    let supplied = headers.get(header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok())
        .and_then(|v| v.strip_prefix("Bearer "))
        .unwrap_or("")
        .as_bytes();
    let expected = state.internal_token.as_slice();
    if supplied.len() != expected.len() || supplied.ct_eq(expected).unwrap_u8() != 1 {
        return Err(failure(StatusCode::UNAUTHORIZED, "authentication_required"));
    }
    Ok(())
}

fn detect_media_type(bytes: &[u8]) -> Option<&'static str> {
    if bytes.starts_with(&[0xFF, 0xD8, 0xFF]) { return Some("image/jpeg"); }
    if bytes.starts_with(b"\x89PNG\r\n\x1a\n") { return Some("image/png"); }
    if bytes.starts_with(b"GIF87a") || bytes.starts_with(b"GIF89a") { return Some("image/gif"); }
    if bytes.len() >= 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WEBP" { return Some("image/webp"); }
    if bytes.len() >= 12 && &bytes[4..8] == b"ftyp" { return Some("video/mp4"); }
    if bytes.starts_with(b"\x1A\x45\xDF\xA3") { return Some("video/webm"); }
    if bytes.starts_with(b"OggS") { return Some("audio/ogg"); }
    if bytes.len() >= 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WAVE" { return Some("audio/wav"); }
    if bytes.starts_with(b"ID3") || (bytes.len() >= 2 && bytes[0] == 0xFF && bytes[1] & 0xE0 == 0xE0) {
        return Some("audio/mpeg");
    }
    None
}

fn failure(status: StatusCode, error: &'static str) -> (StatusCode, Json<ErrorBody>) {
    (status, Json(ErrorBody { error }))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn detects_supported_image_signatures() {
        assert_eq!(detect_media_type(b"\x89PNG\r\n\x1a\nrest"), Some("image/png"));
        assert_eq!(detect_media_type(b"GIF89a..."), Some("image/gif"));
        assert_eq!(detect_media_type(&[0xFF, 0xD8, 0xFF, 0x00]), Some("image/jpeg"));
    }

    #[test]
    fn rejects_extension_or_mime_spoof_without_valid_signature() {
        assert_eq!(detect_media_type(b"not really an image.jpg"), None);
        assert_eq!(detect_media_type(b""), None);
    }

    #[test]
    fn distinguishes_webp_and_wav_riff_headers() {
        assert_eq!(detect_media_type(b"RIFF0000WEBPrest"), Some("image/webp"));
        assert_eq!(detect_media_type(b"RIFF0000WAVEdata"), Some("audio/wav"));
    }
}
