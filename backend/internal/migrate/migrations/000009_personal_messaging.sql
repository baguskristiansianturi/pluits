-- First-party personal messaging persistence. Payloads are opaque ciphertext;
-- this schema never stores plaintext message bodies or client-supplied sender IDs.
CREATE TABLE pluits.contact_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requester_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    target_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    request_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (request_status IN ('pending', 'accepted', 'declined', 'cancelled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    responded_at TIMESTAMPTZ,
    CHECK (requester_account_id <> target_account_id),
    UNIQUE (requester_account_id, target_account_id)
);
CREATE INDEX contact_requests_inbox_idx
    ON pluits.contact_requests (target_account_id, created_at DESC)
    WHERE request_status = 'pending';
CREATE INDEX contact_requests_outbox_idx
    ON pluits.contact_requests (requester_account_id, created_at DESC);

CREATE TABLE pluits.contacts (
    account_low UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    account_high UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    created_from_request_id UUID REFERENCES pluits.contact_requests(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (account_low, account_high),
    CHECK (account_low < account_high)
);
CREATE INDEX contacts_high_idx ON pluits.contacts (account_high, created_at DESC);

CREATE TABLE pluits.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_type TEXT NOT NULL CHECK (conversation_type IN ('direct', 'group')),
    title TEXT,
    direct_account_low UUID REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    direct_account_high UUID REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    created_by_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        (conversation_type = 'direct'
            AND direct_account_low IS NOT NULL
            AND direct_account_high IS NOT NULL
            AND direct_account_low < direct_account_high
            AND title IS NULL)
        OR
        (conversation_type = 'group'
            AND direct_account_low IS NULL
            AND direct_account_high IS NULL)
    )
);
CREATE UNIQUE INDEX conversations_direct_pair_idx
    ON pluits.conversations (direct_account_low, direct_account_high)
    WHERE conversation_type = 'direct';
CREATE INDEX conversations_updated_idx
    ON pluits.conversations (updated_at DESC, id DESC);

CREATE TABLE pluits.conversation_members (
    conversation_id UUID NOT NULL REFERENCES pluits.conversations(id) ON DELETE RESTRICT,
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    member_role TEXT NOT NULL DEFAULT 'member'
        CHECK (member_role IN ('owner', 'admin', 'member')),
    member_status TEXT NOT NULL DEFAULT 'active'
        CHECK (member_status IN ('invited', 'active', 'left', 'removed')),
    joined_at TIMESTAMPTZ,
    last_read_message_id UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (conversation_id, account_id)
);
CREATE INDEX conversation_members_account_idx
    ON pluits.conversation_members (account_id, created_at DESC)
    WHERE member_status = 'active';

CREATE TABLE pluits.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL,
    sender_account_id UUID NOT NULL,
    client_message_id UUID NOT NULL,
    payload_ciphertext BYTEA NOT NULL,
    payload_version SMALLINT NOT NULL DEFAULT 1 CHECK (payload_version > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    edited_at TIMESTAMPTZ,
    deleted_at TIMESTAMPTZ,
    FOREIGN KEY (conversation_id, sender_account_id)
        REFERENCES pluits.conversation_members (conversation_id, account_id) ON DELETE RESTRICT,
    UNIQUE (sender_account_id, client_message_id),
    CHECK (octet_length(payload_ciphertext) BETWEEN 1 AND 12288)
);
CREATE INDEX messages_conversation_cursor_idx
    ON pluits.messages (conversation_id, created_at DESC, id DESC);
CREATE INDEX messages_sender_idx
    ON pluits.messages (sender_account_id, created_at DESC);

CREATE TABLE pluits.message_receipts (
    message_id UUID NOT NULL REFERENCES pluits.messages(id) ON DELETE RESTRICT,
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    receipt_status TEXT NOT NULL CHECK (receipt_status IN ('delivered', 'read')),
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (message_id, account_id, receipt_status)
);
CREATE INDEX message_receipts_account_idx
    ON pluits.message_receipts (account_id, occurred_at DESC);

CREATE TABLE pluits.message_delivery_outbox (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    message_id UUID NOT NULL REFERENCES pluits.messages(id) ON DELETE RESTRICT,
    recipient_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    delivery_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (delivery_status IN ('pending', 'leased', 'delivered', 'dead')),
    attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
    available_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    leased_until TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    last_error_code TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (message_id, recipient_account_id)
);
CREATE INDEX message_delivery_pending_idx
    ON pluits.message_delivery_outbox (available_at, id)
    WHERE delivery_status IN ('pending', 'leased');
CREATE INDEX message_delivery_recipient_idx
    ON pluits.message_delivery_outbox (recipient_account_id, created_at DESC);
