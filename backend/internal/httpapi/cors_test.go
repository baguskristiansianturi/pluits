package httpapi

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestCORSAllowsOnlyConfiguredOrigin(t *testing.T) {
	handler := CORSHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}), []string{"https://baguskristiansianturi.github.io"})
	request := httptest.NewRequest(http.MethodOptions, "/v1/identity/register", nil)
	request.Header.Set("Origin", "https://baguskristiansianturi.github.io")
	request.Header.Set("Access-Control-Request-Method", "POST")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusNoContent { t.Fatalf("expected preflight success, got %d", response.Code) }
	if response.Header().Get("Access-Control-Allow-Origin") != "https://baguskristiansianturi.github.io" { t.Fatal("allowed origin header missing") }
}

func TestCORSRejectsUnknownAndWildcardOrigins(t *testing.T) {
	handler := CORSHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}), []string{"*"})
	request := httptest.NewRequest(http.MethodGet, "/health/live", nil)
	request.Header.Set("Origin", "https://attacker.example")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusForbidden { t.Fatalf("expected forbidden origin, got %d", response.Code) }
	if response.Header().Get("Access-Control-Allow-Origin") != "" { t.Fatal("wildcard must never be emitted") }
}


func TestCORSPermitsConfiguredPutPreflight(t *testing.T) {
	handler := CORSHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}), []string{"https://baguskristiansianturi.github.io"})
	req := httptest.NewRequest(http.MethodOptions, "/v1/messaging/contacts/123/controls", nil)
	req.Header.Set("Origin", "https://baguskristiansianturi.github.io")
	req.Header.Set("Access-Control-Request-Method", "PUT")
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)
	if rec.Code != http.StatusNoContent { t.Fatalf("expected preflight success, got %d", rec.Code) }
	if !strings.Contains(rec.Header().Get("Access-Control-Allow-Methods"), "PUT") {
		t.Fatal("PUT must be explicitly allowed for contact-control updates")
	}
}
