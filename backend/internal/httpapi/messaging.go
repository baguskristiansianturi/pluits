package httpapi

import (
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"
	"unicode/utf8"
)

type MessagingHandler struct {
	db *sql.DB
	limiter RequestLimiter
}

func NewMessagingHandler(db *sql.DB, limiter RequestLimiter) *MessagingHandler {
	return &MessagingHandler{db: db, limiter: limiter}
}

func (h *MessagingHandler) Register(mux *http.ServeMux) {
	mux.Handle("GET /v1/messaging/contacts", RequireAccount(h.db, http.HandlerFunc(h.contacts)))
	mux.Handle("POST /v1/messaging/contact-requests", RequireAccount(h.db, http.HandlerFunc(h.createContactRequest)))
	mux.Handle("GET /v1/messaging/contact-requests", RequireAccount(h.db, http.HandlerFunc(h.contactRequests)))
	mux.Handle("POST /v1/messaging/contact-requests/{id}/accept", RequireAccount(h.db, http.HandlerFunc(h.acceptContactRequest)))
	mux.Handle("GET /v1/messaging/conversations", RequireAccount(h.db, http.HandlerFunc(h.conversations)))
	mux.Handle("GET /v1/messaging/conversations/{id}/messages", RequireAccount(h.db, http.HandlerFunc(h.messages)))
	mux.Handle("POST /v1/messaging/conversations/{id}/messages", RequireAccount(h.db, http.HandlerFunc(h.sendMessage)))
	mux.Handle("PUT /v1/messaging/contacts/{id}/controls", RequireAccount(h.db, http.HandlerFunc(h.updateContactControls)))
	mux.Handle("GET /v1/messaging/contacts/controls", RequireAccount(h.db, http.HandlerFunc(h.listContactControls)))
	mux.Handle("POST /v1/messaging/conversations/{id}/messages/{message_id}/receipts", RequireAccount(h.db, http.HandlerFunc(h.createReceipt)))
	mux.Handle("GET /v1/messaging/conversations/{id}/receipts", RequireAccount(h.db, http.HandlerFunc(h.listReceipts)))
	mux.Handle("GET /v1/messaging/delivery", RequireAccount(h.db, http.HandlerFunc(h.pendingDeliveries)))
	mux.Handle("POST /v1/messaging/delivery/{id}/ack", RequireAccount(h.db, http.HandlerFunc(h.ackDelivery)))
}

func (h *MessagingHandler) allow(w http.ResponseWriter, r *http.Request, scope, accountID string, limit int) bool {
	if h.limiter == nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"})
		return false
	}
	ok, err := h.limiter.Allow(r.Context(), scope, accountID, limit, time.Minute)
	if err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"})
		return false
	}
	if !ok {
		writeJSON(w, http.StatusTooManyRequests, map[string]string{"error":"rate_limit_exceeded"})
		return false
	}
	return true
}

type contactRequestInput struct {
	TargetAccountID string `json:"target_account_id"`
}

func decodeMessagingJSON(r *http.Request, dst any) error {
	if r.Header.Get("Content-Type") != "application/json" { return errors.New("invalid content type") }
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil { return err }
	var extra any
	if err := dec.Decode(&extra); !errors.Is(err, io.EOF) {
		if err == nil { return errors.New("multiple JSON values") }
		return err
	}
	return nil
}

func (h *MessagingHandler) contacts(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.read", accountID, 120) { return }
	rows, err := h.db.QueryContext(r.Context(), `
		SELECT a.id::text, p.display_name, COALESCE(p.username, ''), c.created_at
		FROM pluits.contacts c
		JOIN pluits.accounts a ON a.id = CASE WHEN c.account_low = $1 THEN c.account_high ELSE c.account_low END
		JOIN pluits.personal_profiles p ON p.account_id = a.id
		WHERE (c.account_low = $1 OR c.account_high = $1) AND a.status = 'active'
		ORDER BY p.display_name, a.id
		LIMIT 200
	`, accountID)
	if err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	defer rows.Close()
	type item struct { AccountID string `json:"account_id"`; DisplayName string `json:"display_name"`; Username string `json:"username"`; Since time.Time `json:"since"` }
	items := make([]item, 0)
	for rows.Next() {
		var v item
		if err := rows.Scan(&v.AccountID, &v.DisplayName, &v.Username, &v.Since); err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
		items = append(items, v)
	}
	if rows.Err() != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	writeJSON(w, http.StatusOK, map[string]any{"contacts":items, "total":len(items)})
}

func (h *MessagingHandler) createContactRequest(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.contact_request", accountID, 20) { return }
	var input contactRequestInput
	if err := decodeMessagingJSON(r, &input); err != nil || strings.TrimSpace(input.TargetAccountID) == "" || input.TargetAccountID == accountID {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error":"invalid_request"}); return
	}
	var id, status string
	err := h.db.QueryRowContext(r.Context(), `
		INSERT INTO pluits.contact_requests (requester_account_id, target_account_id)
		SELECT $1::uuid, a.id FROM pluits.accounts a
		WHERE a.id = $2::uuid AND a.status = 'active'
		  AND NOT EXISTS (
		    SELECT 1 FROM pluits.contacts c
		    WHERE c.account_low = LEAST($1::uuid, a.id) AND c.account_high = GREATEST($1::uuid, a.id)
		  )
		  AND NOT EXISTS (
		    SELECT 1 FROM pluits.contact_controls cc
		    WHERE cc.relationship_status = 'blocked'
		      AND ((cc.owner_account_id = $1::uuid AND cc.target_account_id = a.id)
		        OR (cc.owner_account_id = a.id AND cc.target_account_id = $1::uuid))
		  )
		ON CONFLICT (requester_account_id, target_account_id)
		DO UPDATE SET request_status = CASE
		  WHEN pluits.contact_requests.request_status IN ('declined','cancelled') THEN 'pending'
		  ELSE pluits.contact_requests.request_status END,
		  created_at = CASE
		  WHEN pluits.contact_requests.request_status IN ('declined','cancelled') THEN NOW()
		  ELSE pluits.contact_requests.created_at END
		RETURNING id::text, request_status
	`, accountID, input.TargetAccountID).Scan(&id, &status)
	if errors.Is(err, sql.ErrNoRows) { writeJSON(w, http.StatusNotFound, map[string]string{"error":"account_not_found_or_already_contact"}); return }
	if err != nil { writeJSON(w, http.StatusConflict, map[string]string{"error":"contact_request_unavailable"}); return }
	writeJSON(w, http.StatusAccepted, map[string]string{"request_id":id,"status":status})
}

func (h *MessagingHandler) contactRequests(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.read", accountID, 120) { return }
	rows, err := h.db.QueryContext(r.Context(), `
		SELECT cr.id::text, cr.requester_account_id::text, cr.target_account_id::text,
		       p.display_name, COALESCE(p.username,''), cr.request_status, cr.created_at
		FROM pluits.contact_requests cr
		JOIN pluits.personal_profiles p ON p.account_id =
		  CASE WHEN cr.target_account_id = $1 THEN cr.requester_account_id ELSE cr.target_account_id END
		WHERE (cr.target_account_id = $1 OR cr.requester_account_id = $1)
		  AND cr.request_status = 'pending'
		  AND NOT EXISTS (
		    SELECT 1 FROM pluits.contact_controls cc
		    WHERE cc.relationship_status = 'blocked'
		      AND ((cc.owner_account_id = cr.requester_account_id AND cc.target_account_id = cr.target_account_id)
		        OR (cc.owner_account_id = cr.target_account_id AND cc.target_account_id = cr.requester_account_id))
		  )
		ORDER BY cr.created_at DESC LIMIT 100
	`, accountID)
	if err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	defer rows.Close()
	type item struct { ID string `json:"id"`; RequesterID string `json:"requester_account_id"`; TargetID string `json:"target_account_id"`; DisplayName string `json:"display_name"`; Username string `json:"username"`; Status string `json:"status"`; CreatedAt time.Time `json:"created_at"` }
	items := make([]item, 0)
	for rows.Next() { var v item; if err := rows.Scan(&v.ID,&v.RequesterID,&v.TargetID,&v.DisplayName,&v.Username,&v.Status,&v.CreatedAt); err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }; items=append(items,v) }
	if rows.Err()!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	writeJSON(w,http.StatusOK,map[string]any{"requests":items,"total":len(items)})
}

func (h *MessagingHandler) acceptContactRequest(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w,r,"messaging.accept_contact",accountID,30) { return }
	tx, err := h.db.BeginTx(r.Context(), nil)
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	defer tx.Rollback()
	var requester string
	err = tx.QueryRowContext(r.Context(), `
		SELECT requester_account_id::text FROM pluits.contact_requests
		WHERE id = $1::uuid AND target_account_id = $2::uuid AND request_status = 'pending'
		  AND NOT EXISTS (
		    SELECT 1 FROM pluits.contact_controls cc
		    WHERE cc.relationship_status = 'blocked'
		      AND ((cc.owner_account_id = requester_account_id AND cc.target_account_id = target_account_id)
		        OR (cc.owner_account_id = target_account_id AND cc.target_account_id = requester_account_id))
		  )
		FOR UPDATE
	`, r.PathValue("id"), accountID).Scan(&requester)
	if errors.Is(err,sql.ErrNoRows) { writeJSON(w,http.StatusNotFound,map[string]string{"error":"request_not_found"}); return }
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	_, err = tx.ExecContext(r.Context(), `
		UPDATE pluits.contact_requests SET request_status='accepted', responded_at=NOW()
		WHERE id=$1::uuid
	`, r.PathValue("id"))
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	_, err = tx.ExecContext(r.Context(), `
		INSERT INTO pluits.contacts (account_low, account_high, created_from_request_id)
		VALUES (LEAST($1::uuid,$2::uuid), GREATEST($1::uuid,$2::uuid), $3::uuid)
		ON CONFLICT DO NOTHING
	`, requester, accountID, r.PathValue("id"))
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	var conversationID string
	err = tx.QueryRowContext(r.Context(), `
		INSERT INTO pluits.conversations
		  (conversation_type, direct_account_low, direct_account_high, created_by_account_id)
		VALUES ('direct', LEAST($1::uuid,$2::uuid), GREATEST($1::uuid,$2::uuid), $2::uuid)
		ON CONFLICT (direct_account_low,direct_account_high) WHERE conversation_type='direct'
		DO UPDATE SET updated_at=NOW()
		RETURNING id::text
	`, requester, accountID).Scan(&conversationID)
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	_, err = tx.ExecContext(r.Context(), `
		INSERT INTO pluits.conversation_members (conversation_id, account_id, member_role, member_status, joined_at)
		VALUES ($1::uuid,$2::uuid,'member','active',NOW()),($1::uuid,$3::uuid,'member','active',NOW())
		ON CONFLICT (conversation_id,account_id) DO UPDATE SET member_status='active', joined_at=COALESCE(pluits.conversation_members.joined_at,NOW())
	`, conversationID, requester, accountID)
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	if err := tx.Commit(); err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	writeJSON(w,http.StatusOK,map[string]string{"status":"accepted","conversation_id":conversationID})
}

func (h *MessagingHandler) conversations(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.read", accountID, 120) { return }
	rows, err := h.db.QueryContext(r.Context(), `
		SELECT c.id::text,c.conversation_type,COALESCE(c.title,''),c.updated_at,
		       (SELECT m.created_at FROM pluits.messages m WHERE m.conversation_id=c.id ORDER BY m.created_at DESC,m.id DESC LIMIT 1) AS last_message_at
		FROM pluits.conversation_members cm
		JOIN pluits.conversations c ON c.id=cm.conversation_id
		WHERE cm.account_id=$1 AND cm.member_status='active'
		ORDER BY COALESCE(last_message_at,c.updated_at) DESC LIMIT 100
	`, accountID)
	if err != nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	defer rows.Close()
	type item struct { ID string `json:"id"`; Type string `json:"type"`; Title string `json:"title"`; UpdatedAt time.Time `json:"updated_at"`; LastMessageAt *time.Time `json:"last_message_at"` }
	items:=make([]item,0)
	for rows.Next(){var v item;if err:=rows.Scan(&v.ID,&v.Type,&v.Title,&v.UpdatedAt,&v.LastMessageAt);err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return};items=append(items,v)}
	if rows.Err()!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	writeJSON(w,http.StatusOK,map[string]any{"conversations":items})
}

type contactControlsInput struct {
	RelationshipStatus string `json:"relationship_status"`
	NotificationsEnabled *bool `json:"notifications_enabled"`
}

func (h *MessagingHandler) updateContactControls(w http.ResponseWriter, r *http.Request) {
	ownerID := AccountIDFromContext(r.Context())
	targetID := r.PathValue("id")
	if ownerID == targetID || !h.allow(w,r,"messaging.contact_controls",ownerID,30) { return }
	var input contactControlsInput
	if err:=decodeMessagingJSON(r,&input); err!=nil { writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_request"}); return }
	if input.RelationshipStatus!="connected" && input.RelationshipStatus!="disconnected" && input.RelationshipStatus!="blocked" {
		writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_relationship_status"}); return
	}
	notifications:=true
	if input.NotificationsEnabled!=nil { notifications=*input.NotificationsEnabled }
	var exists bool
	err:=h.db.QueryRowContext(r.Context(),`SELECT EXISTS(SELECT 1 FROM pluits.accounts WHERE id=$1::uuid AND status='active')`,targetID).Scan(&exists)
	if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	if !exists { writeJSON(w,http.StatusNotFound,map[string]string{"error":"account_not_found"}); return }
	if input.RelationshipStatus!="blocked" {
		var isContact bool
		err=h.db.QueryRowContext(r.Context(),`SELECT EXISTS(SELECT 1 FROM pluits.contacts WHERE account_low=LEAST($1::uuid,$2::uuid) AND account_high=GREATEST($1::uuid,$2::uuid))`,ownerID,targetID).Scan(&isContact)
		if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
		if !isContact { writeJSON(w,http.StatusConflict,map[string]string{"error":"contact_required"}); return }
	}
	_,err=h.db.ExecContext(r.Context(),`
		INSERT INTO pluits.contact_controls(owner_account_id,target_account_id,relationship_status,notifications_enabled,updated_at)
		VALUES($1::uuid,$2::uuid,$3,$4,NOW())
		ON CONFLICT(owner_account_id,target_account_id) DO UPDATE SET
		  relationship_status=EXCLUDED.relationship_status,
		  notifications_enabled=EXCLUDED.notifications_enabled,
		  updated_at=NOW()
	`,ownerID,targetID,input.RelationshipStatus,notifications)
	if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	writeJSON(w,http.StatusOK,map[string]any{"target_account_id":targetID,"relationship_status":input.RelationshipStatus,"notifications_enabled":notifications})
}

func (h *MessagingHandler) listContactControls(w http.ResponseWriter,r *http.Request) {
	ownerID:=AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.read", ownerID, 120) { return }
	rows,err:=h.db.QueryContext(r.Context(),`
		SELECT target_account_id::text,relationship_status,notifications_enabled,updated_at
		FROM pluits.contact_controls WHERE owner_account_id=$1::uuid ORDER BY updated_at DESC LIMIT 200
	`,ownerID)
	if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	defer rows.Close()
	type item struct { TargetID string `json:"target_account_id"`; Status string `json:"relationship_status"`; Notifications bool `json:"notifications_enabled"`; UpdatedAt time.Time `json:"updated_at"` }
	items:=make([]item,0)
	for rows.Next(){var v item;if err:=rows.Scan(&v.TargetID,&v.Status,&v.Notifications,&v.UpdatedAt);err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return};items=append(items,v)}
	if rows.Err()!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"}); return }
	writeJSON(w,http.StatusOK,map[string]any{"controls":items,"total":len(items)})
}

func (h *MessagingHandler) listReceipts(w http.ResponseWriter,r *http.Request) {
	accountID:=AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.read", accountID, 120) { return }
	conversationID:=r.PathValue("id")
	var allowed bool
	err:=h.db.QueryRowContext(r.Context(),`
		SELECT EXISTS(SELECT 1 FROM pluits.conversation_members WHERE conversation_id=$1::uuid AND account_id=$2::uuid AND member_status='active')
	`,conversationID,accountID).Scan(&allowed)
	if err!=nil { writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_conversation"});return }
	if !allowed { writeJSON(w,http.StatusForbidden,map[string]string{"error":"conversation_access_denied"});return }
	rows,err:=h.db.QueryContext(r.Context(),`
		SELECT mr.message_id::text,mr.account_id::text,mr.receipt_status,mr.occurred_at
		FROM pluits.message_receipts mr
		JOIN pluits.messages m ON m.id=mr.message_id
		WHERE m.conversation_id=$1::uuid AND m.sender_account_id=$2::uuid
		ORDER BY mr.occurred_at DESC LIMIT 500
	`,conversationID,accountID)
	if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return }
	defer rows.Close()
	type item struct { MessageID string `json:"message_id"`; AccountID string `json:"account_id"`; Status string `json:"status"`; OccurredAt time.Time `json:"occurred_at"` }
	items:=make([]item,0)
	for rows.Next(){var v item;if err:=rows.Scan(&v.MessageID,&v.AccountID,&v.Status,&v.OccurredAt);err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return};items=append(items,v)}
	if rows.Err()!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return }
	writeJSON(w,http.StatusOK,map[string]any{"receipts":items})
}

type receiptInput struct { Status string `json:"status"` }

func (h *MessagingHandler) createReceipt(w http.ResponseWriter,r *http.Request) {
	accountID:=AccountIDFromContext(r.Context())
	if !h.allow(w,r,"messaging.receipt",accountID,300) { return }
	var input receiptInput
	if err:=decodeMessagingJSON(r,&input);err!=nil || (input.Status!="delivered" && input.Status!="read") {
		writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_receipt"});return
	}
	conversationID,messageID:=r.PathValue("id"),r.PathValue("message_id")
	tx,err:=h.db.BeginTx(r.Context(),nil)
	if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return }
	defer tx.Rollback()
	var valid bool
	err=tx.QueryRowContext(r.Context(),`
		SELECT EXISTS(
		  SELECT 1 FROM pluits.messages m
		  JOIN pluits.conversation_members cm ON cm.conversation_id=m.conversation_id
		  WHERE m.id=$1::uuid AND m.conversation_id=$2::uuid
		    AND cm.account_id=$3::uuid AND cm.member_status='active'
		    AND m.sender_account_id<>$3::uuid AND m.deleted_at IS NULL
		)
	`,messageID,conversationID,accountID).Scan(&valid)
	if err!=nil { writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_message"});return }
	if !valid { writeJSON(w,http.StatusNotFound,map[string]string{"error":"message_not_receivable"});return }
	if input.Status=="read" {
		_,err=tx.ExecContext(r.Context(),`INSERT INTO pluits.message_receipts(message_id,account_id,receipt_status) VALUES($1::uuid,$2::uuid,'delivered'),($1::uuid,$2::uuid,'read') ON CONFLICT DO NOTHING`,messageID,accountID)
	} else {
		_,err=tx.ExecContext(r.Context(),`INSERT INTO pluits.message_receipts(message_id,account_id,receipt_status) VALUES($1::uuid,$2::uuid,'delivered') ON CONFLICT DO NOTHING`,messageID,accountID)
	}
	if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return }
	if input.Status=="read" {
		_,err=tx.ExecContext(r.Context(),`
			UPDATE pluits.conversation_members SET last_read_message_id=$3::uuid
			WHERE conversation_id=$1::uuid AND account_id=$2::uuid
		`,conversationID,accountID,messageID)
		if err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return }
	}
	if err:=tx.Commit();err!=nil { writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return }
	writeJSON(w,http.StatusOK,map[string]string{"status":input.Status})
}

// pendingDeliveries provides durable offline synchronization. A client may
// safely retry this endpoint: rows remain pending until that recipient acks.
func (h *MessagingHandler) pendingDeliveries(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.delivery_sync", accountID, 60) { return }
	rows, err := h.db.QueryContext(r.Context(), `
		SELECT o.id::text, m.id::text, m.conversation_id::text,
		       m.sender_account_id::text, m.client_message_id::text,
		       encode(m.payload_ciphertext, 'base64'), m.payload_version, m.created_at
		FROM pluits.message_delivery_outbox o
		JOIN pluits.messages m ON m.id = o.message_id
		JOIN pluits.conversation_members cm
		  ON cm.conversation_id = m.conversation_id
		 AND cm.account_id = o.recipient_account_id
		 AND cm.member_status = 'active'
		WHERE o.recipient_account_id = $1::uuid
		  AND o.delivery_status IN ('pending','leased')
		  AND o.available_at <= NOW()
		  AND (o.leased_until IS NULL OR o.leased_until < NOW())
		  AND m.deleted_at IS NULL
		ORDER BY o.created_at, o.id
		LIMIT 50
	`, accountID)
	if err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	defer rows.Close()
	type item struct {
		DeliveryID string `json:"delivery_id"`
		MessageID string `json:"message_id"`
		ConversationID string `json:"conversation_id"`
		SenderID string `json:"sender_account_id"`
		ClientMessageID string `json:"client_message_id"`
		PayloadBase64 string `json:"payload_base64"`
		PayloadVersion int16 `json:"payload_version"`
		CreatedAt time.Time `json:"created_at"`
	}
	items := make([]item, 0)
	for rows.Next() {
		var v item
		if err := rows.Scan(&v.DeliveryID, &v.MessageID, &v.ConversationID, &v.SenderID, &v.ClientMessageID, &v.PayloadBase64, &v.PayloadVersion, &v.CreatedAt); err != nil {
			writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return
		}
		items = append(items, v)
	}
	if rows.Err() != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	writeJSON(w, http.StatusOK, map[string]any{"deliveries":items, "total":len(items)})
}

// ackDelivery is recipient-scoped and idempotent. A sender cannot acknowledge
// another account's delivery row, and the durable receipt is committed atomically.
func (h *MessagingHandler) ackDelivery(w http.ResponseWriter, r *http.Request) {
	accountID := AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.delivery_ack", accountID, 300) { return }
	tx, err := h.db.BeginTx(r.Context(), nil)
	if err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	defer tx.Rollback()
	var messageID string
	err = tx.QueryRowContext(r.Context(), `
		SELECT message_id::text FROM pluits.message_delivery_outbox
		WHERE id = $1::bigint AND recipient_account_id = $2::uuid
		FOR UPDATE
	`, r.PathValue("id"), accountID).Scan(&messageID)
	if errors.Is(err, sql.ErrNoRows) { writeJSON(w, http.StatusNotFound, map[string]string{"error":"delivery_not_found"}); return }
	if err != nil { writeJSON(w, http.StatusBadRequest, map[string]string{"error":"invalid_delivery"}); return }
	_, err = tx.ExecContext(r.Context(), `
		UPDATE pluits.message_delivery_outbox
		SET delivery_status='delivered', delivered_at=COALESCE(delivered_at,NOW()),
		    leased_until=NULL, last_error_code=NULL
		WHERE id=$1::bigint AND recipient_account_id=$2::uuid
	`, r.PathValue("id"), accountID)
	if err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	_, err = tx.ExecContext(r.Context(), `
		INSERT INTO pluits.message_receipts(message_id, account_id, receipt_status)
		VALUES($1::uuid, $2::uuid, 'delivered')
		ON CONFLICT DO NOTHING
	`, messageID, accountID)
	if err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	if err := tx.Commit(); err != nil { writeJSON(w, http.StatusServiceUnavailable, map[string]string{"status":"unavailable"}); return }
	writeJSON(w, http.StatusOK, map[string]string{"status":"delivered"})
}

type sendMessageInput struct { ClientMessageID string `json:"client_message_id"`; Payload string `json:"payload"`; PayloadVersion int16 `json:"payload_version"` }

func (h *MessagingHandler) sendMessage(w http.ResponseWriter,r *http.Request) {
	accountID:=AccountIDFromContext(r.Context())
	if !h.allow(w,r,"messaging.send",accountID,120){return}
	var input sendMessageInput
	if err:=decodeMessagingJSON(r,&input);err!=nil || input.ClientMessageID=="" || input.PayloadVersion<1 || input.PayloadVersion>32 {
		writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_message"});return
	}
	payload,err:=base64.RawURLEncoding.DecodeString(input.Payload)
	if err!=nil || len(payload)==0 || len(payload)>12288 || !utf8.ValidString(input.ClientMessageID) {
		writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_message"});return
	}
	tx,err:=h.db.BeginTx(r.Context(),nil);if err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return};defer tx.Rollback()
	conversationID:=r.PathValue("id")
	var exists bool
	err=tx.QueryRowContext(r.Context(),`
		SELECT EXISTS(SELECT 1 FROM pluits.conversation_members
		WHERE conversation_id=$1::uuid AND account_id=$2::uuid AND member_status='active')
	`,conversationID,accountID).Scan(&exists)
	if err!=nil{writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_conversation"});return}
	if !exists{writeJSON(w,http.StatusForbidden,map[string]string{"error":"conversation_access_denied"});return}
	var relationship string
	err=tx.QueryRowContext(r.Context(),`
		SELECT COALESCE(
		  (SELECT CASE
		     WHEN COALESCE(sender_control.relationship_status,'connected')='blocked'
		       OR COALESCE(recipient_control.relationship_status,'connected')='blocked' THEN 'blocked'
		     WHEN COALESCE(sender_control.relationship_status,'connected')='disconnected'
		       OR COALESCE(recipient_control.relationship_status,'connected')='disconnected' THEN 'disconnected'
		     ELSE 'connected' END
		   FROM pluits.conversation_members peer
		   JOIN pluits.conversations direct_conversation ON direct_conversation.id=peer.conversation_id AND direct_conversation.conversation_type='direct'
		   LEFT JOIN pluits.contact_controls sender_control ON sender_control.owner_account_id=$2::uuid AND sender_control.target_account_id=peer.account_id
		   LEFT JOIN pluits.contact_controls recipient_control ON recipient_control.owner_account_id=peer.account_id AND recipient_control.target_account_id=$2::uuid
		   WHERE peer.conversation_id=$1::uuid AND peer.account_id<>$2::uuid AND peer.member_status='active'
		   LIMIT 1), 'connected')
	`,conversationID,accountID).Scan(&relationship)
	if err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	if relationship=="blocked"{writeJSON(w,http.StatusForbidden,map[string]string{"error":"contact_blocked"});return}
	if relationship=="disconnected"{writeJSON(w,http.StatusPaymentRequired,map[string]string{"error":"contact_disconnected","message":"A payment flow is required before messaging can resume."});return}
	var messageID string
	err=tx.QueryRowContext(r.Context(),`
		INSERT INTO pluits.messages (conversation_id,sender_account_id,client_message_id,payload_ciphertext,payload_version)
		VALUES ($1::uuid,$2::uuid,$3::uuid,$4,$5)
		ON CONFLICT (sender_account_id,client_message_id) DO NOTHING
		RETURNING id::text
	`,conversationID,accountID,input.ClientMessageID,payload,input.PayloadVersion).Scan(&messageID)
	if errors.Is(err,sql.ErrNoRows) {
		var same bool
		err=tx.QueryRowContext(r.Context(),`
			SELECT id::text, conversation_id=$2::uuid AND payload_ciphertext=$3 AND payload_version=$4
			FROM pluits.messages WHERE sender_account_id=$1::uuid AND client_message_id=$5::uuid
		`,accountID,conversationID,payload,input.PayloadVersion,input.ClientMessageID).Scan(&messageID,&same)
		if err!=nil || !same { writeJSON(w,http.StatusConflict,map[string]string{"error":"idempotency_key_conflict"});return }
		if err:=tx.Commit();err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
		writeJSON(w,http.StatusOK,map[string]any{"message_id":messageID,"status":"accepted","duplicate":true});return
	}
	if err!=nil{writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_message"});return}
	_,err=tx.ExecContext(r.Context(),`
		INSERT INTO pluits.message_delivery_outbox (message_id,recipient_account_id)
		SELECT $1::uuid, account_id FROM pluits.conversation_members
		WHERE conversation_id=$2::uuid AND member_status='active' AND account_id<>$3::uuid
		ON CONFLICT (message_id,recipient_account_id) DO NOTHING
	`,messageID,conversationID,accountID)
	if err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	_,err=tx.ExecContext(r.Context(),`UPDATE pluits.conversations SET updated_at=NOW() WHERE id=$1::uuid`,conversationID)
	if err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	if err:=tx.Commit();err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	writeJSON(w,http.StatusAccepted,map[string]string{"message_id":messageID,"status":"queued"})
}

func (h *MessagingHandler) messages(w http.ResponseWriter,r *http.Request) {
	accountID:=AccountIDFromContext(r.Context())
	if !h.allow(w, r, "messaging.read", accountID, 120) { return }
	conversationID:=r.PathValue("id")
	var allowed bool
	err:=h.db.QueryRowContext(r.Context(),`
		SELECT EXISTS(SELECT 1 FROM pluits.conversation_members WHERE conversation_id=$1::uuid AND account_id=$2::uuid AND member_status='active')
	`,conversationID,accountID).Scan(&allowed)
	if err!=nil{writeJSON(w,http.StatusBadRequest,map[string]string{"error":"invalid_conversation"});return}
	if !allowed{writeJSON(w,http.StatusForbidden,map[string]string{"error":"conversation_access_denied"});return}
	rows,err:=h.db.QueryContext(r.Context(),`
		SELECT id::text,sender_account_id::text,client_message_id::text,
		       encode(payload_ciphertext,'base64'),payload_version,created_at
		FROM pluits.messages WHERE conversation_id=$1::uuid AND deleted_at IS NULL
		ORDER BY created_at DESC,id DESC LIMIT 50
	`,conversationID)
	if err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	defer rows.Close()
	type item struct{ID string `json:"id"`;SenderID string `json:"sender_account_id"`;ClientID string `json:"client_message_id"`;PayloadBase64 string `json:"payload_base64"`;PayloadVersion int16 `json:"payload_version"`;CreatedAt time.Time `json:"created_at"`}
	items:=make([]item,0)
	for rows.Next(){var v item;if err:=rows.Scan(&v.ID,&v.SenderID,&v.ClientID,&v.PayloadBase64,&v.PayloadVersion,&v.CreatedAt);err!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return};items=append(items,v)}
	if rows.Err()!=nil{writeJSON(w,http.StatusServiceUnavailable,map[string]string{"status":"unavailable"});return}
	writeJSON(w,http.StatusOK,map[string]any{"messages":items})
}
