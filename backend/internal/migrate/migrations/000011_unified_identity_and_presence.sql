-- Unified PLUITS ID, username-first discovery, and realtime presence foundation.
-- Phone numbers are optional verified attributes, never social identifiers.
UPDATE pluits.personal_profiles SET username = lower(username)
WHERE username IS NOT NULL;

ALTER TABLE pluits.personal_profiles
    ADD CONSTRAINT personal_profiles_username_format_check
    CHECK (username IS NULL OR username ~ '^[a-z0-9_]{3,30}$');
CREATE TABLE pluits.account_phone_numbers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    phone_e164 TEXT NOT NULL,
    verified_at TIMESTAMPTZ,
    is_primary BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (phone_e164),
    UNIQUE (account_id, phone_e164)
);
CREATE UNIQUE INDEX account_phone_numbers_one_primary_idx
    ON pluits.account_phone_numbers (account_id) WHERE is_primary;
CREATE TABLE pluits.presence_preferences (
    account_id UUID PRIMARY KEY REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    last_seen_visibility TEXT NOT NULL DEFAULT 'contacts'
        CHECK (last_seen_visibility IN ('everyone', 'contacts', 'contacts_except', 'nobody')),
    online_visibility TEXT NOT NULL DEFAULT 'same_as_last_seen'
        CHECK (online_visibility IN ('everyone', 'same_as_last_seen')),
    typing_indicators_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
INSERT INTO pluits.presence_preferences (account_id)
SELECT id FROM pluits.accounts
ON CONFLICT (account_id) DO NOTHING;

CREATE TABLE pluits.account_presence (
    account_id UUID PRIMARY KEY REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    last_seen_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO pluits.account_presence (account_id)
SELECT id FROM pluits.accounts
ON CONFLICT (account_id) DO NOTHING;

CREATE TABLE pluits.presence_connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    session_id UUID NOT NULL REFERENCES pluits.sessions(id) ON DELETE RESTRICT,
    client_instance_id TEXT NOT NULL,
    product_key TEXT NOT NULL REFERENCES pluits.platform_products(product_key) ON DELETE RESTRICT,
    connected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_heartbeat_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    disconnected_at TIMESTAMPTZ,
    UNIQUE (session_id, client_instance_id),
    CHECK (length(client_instance_id) BETWEEN 8 AND 128),
    CHECK (expires_at > connected_at)
);
CREATE INDEX presence_connections_online_idx
    ON pluits.presence_connections (account_id, expires_at DESC)
    WHERE disconnected_at IS NULL;
CREATE TABLE pluits.conversation_typing (
    conversation_id UUID NOT NULL REFERENCES pluits.conversations(id) ON DELETE RESTRICT,
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (conversation_id, account_id),
    CHECK (expires_at > started_at)
);
CREATE INDEX conversation_typing_expiry_idx
    ON pluits.conversation_typing (expires_at);
INSERT INTO pluits.platform_products (product_key, display_name, lifecycle_status)
VALUES ('my_pluits', 'My PLUITS', 'active')
ON CONFLICT (product_key) DO NOTHING;
