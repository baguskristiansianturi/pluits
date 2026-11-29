package httpapi

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestMessagingRoutesFailClosedWithoutDatabase(t *testing.T) {
	mux := http.NewServeMux()
	NewMessagingHandler(nil, nil).Register(mux)
	cases := []struct{ method, path string }{
		{http.MethodGet, "/v1/messaging/contacts"},
		{http.MethodPost, "/v1/messaging/contact-requests"},
		{http.MethodGet, "/v1/messaging/contact-requests"},
		{http.MethodPost, "/v1/messaging/contact-requests/00000000-0000-4000-8000-000000000000/accept"},
		{http.MethodGet, "/v1/messaging/conversations"},
		{http.MethodGet, "/v1/messaging/conversations/00000000-0000-4000-8000-000000000000/messages"},
		{http.MethodPost, "/v1/messaging/conversations/00000000-0000-4000-8000-000000000000/messages"},
		{http.MethodPut, "/v1/messaging/contacts/00000000-0000-4000-8000-000000000000/controls"},
		{http.MethodGet, "/v1/messaging/contacts/controls"},
		{http.MethodPost, "/v1/messaging/conversations/00000000-0000-4000-8000-000000000000/messages/00000000-0000-4000-8000-000000000000/receipts"},
		{http.MethodGet, "/v1/messaging/conversations/00000000-0000-4000-8000-000000000000/receipts"},
		{http.MethodGet, "/v1/messaging/delivery"},
		{http.MethodPost, "/v1/messaging/delivery/1/ack"},
	}
	for _, tc := range cases {
		req := httptest.NewRequest(tc.method, tc.path, strings.NewReader(`{}`))
		req.Header.Set("Authorization", "Bearer test-token")
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, req)
		if rec.Code != http.StatusServiceUnavailable {
			t.Errorf("%s %s: expected fail-closed 503, got %d", tc.method, tc.path, rec.Code)
		}
	}
}
