# PLUITS Media Service (Rust)

A separately buildable internal media-ingestion service. It accepts exactly one multipart field named `file`, detects the actual file signature (not the browser-provided MIME type or filename), enforces a 25 MiB limit, computes SHA-256, and writes under a generated UUID filename using an atomic rename.

## API

- `GET /health`: service health.
- `POST /internal/v1/media`: internal upload endpoint; requires `Authorization: Bearer <PLUITS_MEDIA_INTERNAL_TOKEN>` and multipart field `file`.

Supported signatures: JPEG, PNG, WebP, GIF, MP3, OGG, WAV, MP4 and WebM. The original filename is never used as a storage path.

## Configuration

- `PORT` (default `8081`)
- `PLUITS_MEDIA_INTERNAL_TOKEN` (required; minimum 32 bytes)
- `MEDIA_STORAGE_DIR` (default `./media-data`)

## Important deployment boundary

This service is an internal foundation, not yet a production media platform. It must run as a private service, with the token shared only with Go Core. Go Core does not yet proxy uploads or persist media ownership/metadata, and the local filesystem must be mounted on persistent storage before deployment. No public upload route, CDN, image transformations, video transcoding, malware scanning, retention policy or user-level authorization is enabled. Do not expose the upload endpoint directly to browsers.

## Build and test

```sh
cargo test --locked
cargo build --release --locked
```
