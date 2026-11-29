-- Per-owner contact controls: block, disconnect, and notification preferences.
CREATE TABLE pluits.contact_controls (
    owner_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    target_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    relationship_status TEXT NOT NULL DEFAULT 'connected'
        CHECK (relationship_status IN ('connected', 'disconnected', 'blocked')),
    notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (owner_account_id, target_account_id),
    CHECK (owner_account_id <> target_account_id)
);
CREATE INDEX contact_controls_target_idx
    ON pluits.contact_controls (target_account_id, relationship_status);

-- Every participant gets an explicit delivered receipt when a durable message
-- is acknowledged by their authenticated client. Read is a separate event.
