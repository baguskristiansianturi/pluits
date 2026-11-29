package httpapi

import (
    "net/http"
    "net/http/httptest"
    "strings"
    "testing"
)

func TestStoryRoutesFailClosedWithoutDatabase(t *testing.T) {
    mux:=http.NewServeMux(); NewStoryHandler(nil,nil).Register(mux)
    cases:=[]struct{method,path string}{
        {http.MethodPost,"/v1/social/stories"},
        {http.MethodGet,"/v1/social/stories"},
        {http.MethodPost,"/v1/social/stories/00000000-0000-4000-8000-000000000000/views"},
        {http.MethodGet,"/v1/social/stories/00000000-0000-4000-8000-000000000000/viewers"},
        {http.MethodPut,"/v1/social/stories/00000000-0000-4000-8000-000000000000/reaction"},
        {http.MethodPost,"/v1/social/stories/00000000-0000-4000-8000-000000000000/comments"},
        {http.MethodGet,"/v1/social/story-inbox"},
        {http.MethodPost,"/v1/social/story-inbox/1/read"},
    }
    for _,tc:=range cases { req:=httptest.NewRequest(tc.method,tc.path,strings.NewReader(`{}`));req.Header.Set("Authorization","Bearer test");req.Header.Set("Content-Type","application/json");rec:=httptest.NewRecorder();mux.ServeHTTP(rec,req);if rec.Code!=http.StatusServiceUnavailable{t.Errorf("%s %s: expected fail-closed 503, got %d",tc.method,tc.path,rec.Code)} }
}
