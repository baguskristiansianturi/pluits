package httpapi

import (
	"io"
	"net/http"
	"database/sql"
	"net/url"
	"strings"
	"time"
)

const maxMediaRequestBytes = 26 * 1024 * 1024

type MediaProxyHandler struct {
	target *url.URL
	token string
	limiter RequestLimiter
	client *http.Client
}

func NewMediaProxyHandler(rawURL, internalToken string, limiter RequestLimiter) *MediaProxyHandler {
	handler := &MediaProxyHandler{
		token: strings.TrimSpace(internalToken),
		limiter: limiter,
		client: &http.Client{Timeout: 45 * time.Second},
	}
	if parsed, err := url.Parse(strings.TrimSpace(rawURL)); err == nil &&
		parsed.Host != "" && parsed.User == nil && parsed.RawQuery == "" &&
		parsed.Fragment == "" && (parsed.Scheme == "https" || parsed.Scheme == "http") {
		handler.target = parsed
	}
	return handler
}

func (h *MediaProxyHandler) Register(mux *http.ServeMux, db *sql.DB) {
	mux.Handle("POST /v1/media", RequireAccount(db, http.HandlerFunc(h.upload)))
}

func (h *MediaProxyHandler) upload(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if h.limiter == nil || h.target == nil || len(h.token) < 32 {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"media_service_unavailable"})
		return
	}
	allowed, err := h.limiter.Allow(r.Context(), "media.upload", accountID, 30, time.Hour)
	if err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"})
		return
	}
	if !allowed {
		writeJSON(w, http.StatusTooManyRequests, map[string]string{"error":"rate_limit_exceeded"})
		return
	}
	if r.ContentLength > maxMediaRequestBytes {
		writeJSON(w, http.StatusRequestEntityTooLarge, map[string]string{"error":"file_size_out_of_range"})
		return
	}

	target := *h.target
	target.Path = strings.TrimRight(target.Path, "/") + "/internal/v1/media"
	target.RawPath = ""
	request, err := http.NewRequestWithContext(r.Context(), http.MethodPost, target.String(), io.LimitReader(r.Body, maxMediaRequestBytes+1))
	if err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"media_service_unavailable"})
		return
	}
	request.Header.Set("Content-Type", r.Header.Get("Content-Type"))
	request.Header.Set("Authorization", "Bearer "+h.token)
	response, err := h.client.Do(request)
	if err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"media_service_unavailable"})
		return
	}
	defer response.Body.Close()
	body, err := io.ReadAll(io.LimitReader(response.Body, 16*1024+1))
	if err != nil || len(body) > 16*1024 {
		writeJSON(w, http.StatusBadGateway, map[string]string{"status":"invalid_media_service_response"})
		return
	}
	contentType := response.Header.Get("Content-Type")
	if !strings.HasPrefix(contentType, "application/json") {
		writeJSON(w, http.StatusBadGateway, map[string]string{"status":"invalid_media_service_response"})
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(response.StatusCode)
	_, _ = w.Write(body)
}
