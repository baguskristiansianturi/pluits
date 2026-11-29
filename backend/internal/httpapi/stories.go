package httpapi

import (
    "database/sql"
    "encoding/json"
    "errors"
    "io"
    "net/http"
    "strings"
    "time"
    "unicode/utf8"
)

type StoryHandler struct { db *sql.DB; limiter RequestLimiter }
func NewStoryHandler(db *sql.DB, limiter RequestLimiter) *StoryHandler { return &StoryHandler{db:db, limiter:limiter} }
func (h *StoryHandler) Register(mux *http.ServeMux) {
    mux.Handle("POST /v1/social/stories", RequireAccount(h.db, http.HandlerFunc(h.create)))
    mux.Handle("GET /v1/social/stories", RequireAccount(h.db, http.HandlerFunc(h.feed)))
    mux.Handle("POST /v1/social/stories/{id}/views", RequireAccount(h.db, http.HandlerFunc(h.view)))
    mux.Handle("GET /v1/social/stories/{id}/viewers", RequireAccount(h.db, http.HandlerFunc(h.viewers)))
    mux.Handle("PUT /v1/social/stories/{id}/reaction", RequireAccount(h.db, http.HandlerFunc(h.react)))
    mux.Handle("POST /v1/social/stories/{id}/comments", RequireAccount(h.db, http.HandlerFunc(h.comment)))
    mux.Handle("GET /v1/social/story-inbox", RequireAccount(h.db, http.HandlerFunc(h.inbox)))
    mux.Handle("POST /v1/social/story-inbox/{id}/read", RequireAccount(h.db, http.HandlerFunc(h.markRead)))
}
func (h *StoryHandler) allow(w http.ResponseWriter,r *http.Request,scope,account string,limit int) bool {
    if h.db==nil || h.limiter==nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return false }
    ok,err:=h.limiter.Allow(r.Context(),scope,account,limit,time.Minute)
    if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return false }
    if !ok { writeJSON(w,http.StatusTooManyRequests,map[string]string{"error":"rate_limit_exceeded"}); return false }; return true
}
func storyJSON(r *http.Request,dst any) error {
    if r.Header.Get("Content-Type")!="application/json" { return errors.New("invalid content type") }
    d:=json.NewDecoder(r.Body); d.DisallowUnknownFields()
    if err:=d.Decode(dst); err!=nil{return err}; var extra any
    if err:=d.Decode(&extra); !errors.Is(err,io.EOF) { if err==nil{return errors.New("multiple JSON values")};return err };return nil
}
func storyAccessSQL() string { return `s.expires_at > NOW() AND (s.account_id=$2 OR
 (s.audience='public' AND EXISTS (SELECT 1 FROM pluits.personal_profiles sp WHERE sp.account_id=s.account_id AND sp.profile_visibility='public')) OR
 (EXISTS (SELECT 1 FROM pluits.contacts c WHERE c.account_low=LEAST(s.account_id,$2::uuid)
 AND c.account_high=GREATEST(s.account_id,$2::uuid))
 AND NOT EXISTS (SELECT 1 FROM pluits.contact_controls cc WHERE cc.relationship_status='blocked'
 AND ((cc.owner_account_id=s.account_id AND cc.target_account_id=$2::uuid)
 OR (cc.owner_account_id=$2::uuid AND cc.target_account_id=s.account_id)))))` }
func (h *StoryHandler) create(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context()); if !h.allow(w,r,"stories.create",account,10){return}
    var in struct { Caption string `json:"caption"`; Duration int `json:"duration_seconds"`; Audience string `json:"audience"` }
    if storyJSON(r,&in)!=nil { writeJSON(w,400,map[string]string{"error":"invalid_story"});return }
    in.Caption=strings.TrimSpace(in.Caption); if !utf8.ValidString(in.Caption)||len([]rune(in.Caption))<1||len([]rune(in.Caption))>2000 {writeJSON(w,400,map[string]string{"error":"invalid_story"});return}
    if in.Duration==0 {in.Duration=60}; if in.Duration<1||in.Duration>60 {writeJSON(w,400,map[string]string{"error":"invalid_duration"});return}
    if in.Audience=="" {in.Audience="contacts"};if in.Audience!="contacts"&&in.Audience!="public" {writeJSON(w,400,map[string]string{"error":"invalid_audience"});return}
    var out struct { ID string `json:"id"`; Caption string `json:"caption"`; Duration int `json:"duration_seconds"`; Created time.Time `json:"created_at"`; Expires time.Time `json:"expires_at"` }
    err:=h.db.QueryRowContext(r.Context(),`INSERT INTO pluits.social_stories(account_id,caption,audience,duration_seconds)
      SELECT id,$2,$3,$4 FROM pluits.accounts WHERE id=$1 AND status='active'
      RETURNING id::text,caption,duration_seconds,created_at,expires_at`,account,in.Caption,in.Audience,in.Duration).Scan(&out.ID,&out.Caption,&out.Duration,&out.Created,&out.Expires)
    if err!=nil {writeJSON(w,503,map[string]string{"status":"unavailable"});return};writeJSON(w,201,out)
}
func (h *StoryHandler) feed(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.read",account,120){return}
    rows,err:=h.db.QueryContext(r.Context(),`SELECT s.id::text,s.account_id::text,p.display_name,COALESCE(p.username,''),s.caption,s.duration_seconds,s.created_at,s.expires_at
      FROM pluits.social_stories s JOIN pluits.accounts a ON a.id=s.account_id AND a.status='active'
      JOIN pluits.personal_profiles p ON p.account_id=s.account_id WHERE `+storyAccessSQL()+`
      ORDER BY s.created_at DESC,s.id DESC LIMIT 100`,account,account)
    if err!=nil {writeJSON(w,503,map[string]string{"status":"unavailable"});return};defer rows.Close()
    type item struct { ID string `json:"id"`; AccountID string `json:"account_id"`; Name string `json:"display_name"`; Username string `json:"username"`; Caption string `json:"caption"`; Duration int `json:"duration_seconds"`; Created time.Time `json:"created_at"`; Expires time.Time `json:"expires_at"`; Viewed bool `json:"viewed"` }
    result:=make([]item,0);for rows.Next(){var v item;if rows.Scan(&v.ID,&v.AccountID,&v.Name,&v.Username,&v.Caption,&v.Duration,&v.Created,&v.Expires)!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};result=append(result,v)}
    if rows.Err()!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return}
    for i:=range result { _=h.db.QueryRowContext(r.Context(),`SELECT EXISTS(SELECT 1 FROM pluits.social_story_views WHERE story_id=$1 AND viewer_account_id=$2)`,result[i].ID,account).Scan(&result[i].Viewed) }
    writeJSON(w,200,map[string]any{"stories":result})
}
func (h *StoryHandler) view(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.view",account,240){return}
    id:=r.PathValue("id");res,err:=h.db.ExecContext(r.Context(),`INSERT INTO pluits.social_story_views(story_id,viewer_account_id)
      SELECT s.id,$2 FROM pluits.social_stories s WHERE s.id=$1 AND `+storyAccessSQL()+` AND s.account_id<>$2
      ON CONFLICT(story_id,viewer_account_id) DO UPDATE SET last_viewed_at=NOW(),view_count=pluits.social_story_views.view_count+1`,id,account)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};n,_:=res.RowsAffected();if n==0{writeJSON(w,404,map[string]string{"error":"story_not_found"});return};writeJSON(w,200,map[string]string{"status":"recorded"})
}
func (h *StoryHandler) viewers(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.viewers",account,60){return}
    rows,err:=h.db.QueryContext(r.Context(),`SELECT p.display_name,COALESCE(p.username,''),v.first_viewed_at,v.view_count
      FROM pluits.social_story_views v JOIN pluits.social_stories s ON s.id=v.story_id
      JOIN pluits.personal_profiles p ON p.account_id=v.viewer_account_id
      WHERE s.id=$1 AND s.account_id=$2 ORDER BY v.first_viewed_at DESC LIMIT 500`,r.PathValue("id"),account)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};defer rows.Close()
    type viewer struct{Name string `json:"display_name"`;Username string `json:"username"`;Viewed time.Time `json:"first_viewed_at"`;Count int `json:"view_count"`}
    list:=make([]viewer,0);for rows.Next(){var v viewer;if rows.Scan(&v.Name,&v.Username,&v.Viewed,&v.Count)!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};list=append(list,v)}
    if rows.Err()!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};writeJSON(w,200,map[string]any{"viewers":list,"total":len(list)})
}
func (h *StoryHandler) react(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.react",account,60){return}
    var in struct{Reaction string `json:"reaction"`};if storyJSON(r,&in)!=nil{writeJSON(w,400,map[string]string{"error":"invalid_reaction"});return}
    valid:=map[string]bool{"❤️":true,"😂":true,"😮":true,"😢":true,"👏":true,"🔥":true};if !valid[in.Reaction]{writeJSON(w,400,map[string]string{"error":"invalid_reaction"});return}
    var owner string
    err:=h.db.QueryRowContext(r.Context(),`SELECT s.account_id::text FROM pluits.social_stories s WHERE s.id=$1 AND `+storyAccessSQL()+` AND s.account_id<>$2`,r.PathValue("id"),account).Scan(&owner)
    if err!=nil{writeJSON(w,404,map[string]string{"error":"story_not_found"});return}
    var id string
    err=h.db.QueryRowContext(r.Context(),`INSERT INTO pluits.social_story_reactions(story_id,account_id,reaction) VALUES($1,$2,$3)
      ON CONFLICT(story_id,account_id) DO UPDATE SET reaction=EXCLUDED.reaction,updated_at=NOW()
      RETURNING story_id::text`,r.PathValue("id"),account,in.Reaction).Scan(&id)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return}
    _,err=h.db.ExecContext(r.Context(),`INSERT INTO pluits.social_story_notifications(story_id,recipient_account_id,actor_account_id,interaction_kind,body)
      VALUES($1,$2,$3,'reaction',$4)`,r.PathValue("id"),owner,account,in.Reaction)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};writeJSON(w,200,map[string]string{"status":"saved"})
}
func (h *StoryHandler) comment(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.comment",account,30){return}
    var in struct{Body string `json:"body"`};if storyJSON(r,&in)!=nil{writeJSON(w,400,map[string]string{"error":"invalid_comment"});return}
    in.Body=strings.TrimSpace(in.Body);if !utf8.ValidString(in.Body)||len([]rune(in.Body))<1||len([]rune(in.Body))>500{writeJSON(w,400,map[string]string{"error":"invalid_comment"});return}
    var owner,id string
    err:=h.db.QueryRowContext(r.Context(),`SELECT s.account_id::text FROM pluits.social_stories s WHERE s.id=$1 AND `+storyAccessSQL()+` AND s.account_id<>$2`,r.PathValue("id"),account,account).Scan(&owner)
    if err!=nil{writeJSON(w,404,map[string]string{"error":"story_not_found"});return}
    err=h.db.QueryRowContext(r.Context(),`INSERT INTO pluits.social_story_comments(story_id,account_id,body) VALUES($1,$2,$3) RETURNING id::text`,r.PathValue("id"),account,in.Body).Scan(&id)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return}
    _,err=h.db.ExecContext(r.Context(),`INSERT INTO pluits.social_story_notifications(story_id,recipient_account_id,actor_account_id,interaction_kind,interaction_id,body)
      VALUES($1,$2,$3,'comment',$4,$5)`,r.PathValue("id"),owner,account,id,in.Body)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};writeJSON(w,201,map[string]string{"id":id,"status":"sent"})
}
func (h *StoryHandler) inbox(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.inbox",account,120){return}
    rows,err:=h.db.QueryContext(r.Context(),`SELECT n.id,n.story_id::text,n.actor_account_id::text,p.display_name,COALESCE(p.username,''),n.interaction_kind,n.body,n.created_at,n.read_at
      FROM pluits.social_story_notifications n JOIN pluits.personal_profiles p ON p.account_id=n.actor_account_id
      WHERE n.recipient_account_id=$1 ORDER BY n.created_at DESC LIMIT 100`,account)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};defer rows.Close()
    type note struct{ID int64 `json:"id"`;StoryID string `json:"story_id"`;ActorID string `json:"actor_account_id"`;Name string `json:"display_name"`;Username string `json:"username"`;Kind string `json:"interaction_kind"`;Body string `json:"body"`;Created time.Time `json:"created_at"`;ReadAt sql.NullTime `json:"-"`;Read bool `json:"read"`}
    list:=make([]note,0);for rows.Next(){var v note;if rows.Scan(&v.ID,&v.StoryID,&v.ActorID,&v.Name,&v.Username,&v.Kind,&v.Body,&v.Created,&v.ReadAt)!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};v.Read=v.ReadAt.Valid;list=append(list,v)}
    if rows.Err()!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};writeJSON(w,200,map[string]any{"notifications":list})
}
func (h *StoryHandler) markRead(w http.ResponseWriter,r *http.Request) {
    account:=AccountIDFromContext(r.Context());if !h.allow(w,r,"stories.inbox.read",account,120){return}
    res,err:=h.db.ExecContext(r.Context(),`UPDATE pluits.social_story_notifications SET read_at=COALESCE(read_at,NOW()) WHERE id=$1 AND recipient_account_id=$2`,r.PathValue("id"),account)
    if err!=nil{writeJSON(w,503,map[string]string{"status":"unavailable"});return};n,_:=res.RowsAffected();if n==0{writeJSON(w,404,map[string]string{"error":"notification_not_found"});return};writeJSON(w,200,map[string]string{"status":"read"})
}
