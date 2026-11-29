-- Durable first-party Stories, audience-scoped views, reactions, comments and inbox notifications.
CREATE TABLE pluits.social_stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    caption TEXT NOT NULL,
    audience TEXT NOT NULL DEFAULT 'contacts' CHECK (audience IN ('contacts', 'public')),
    duration_seconds SMALLINT NOT NULL DEFAULT 60 CHECK (duration_seconds BETWEEN 1 AND 60),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '24 hours'),
    CHECK (length(btrim(caption)) BETWEEN 1 AND 2000),
    CHECK (expires_at > created_at AND expires_at <= created_at + INTERVAL '24 hours')
);
CREATE INDEX social_stories_active_idx ON pluits.social_stories (expires_at, created_at DESC)
    WHERE expires_at > NOW();
CREATE INDEX social_stories_owner_idx ON pluits.social_stories (account_id, created_at DESC);

CREATE TABLE pluits.social_story_views (
    story_id UUID NOT NULL REFERENCES pluits.social_stories(id) ON DELETE RESTRICT,
    viewer_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    first_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    view_count INTEGER NOT NULL DEFAULT 1 CHECK (view_count > 0),
    PRIMARY KEY (story_id, viewer_account_id)
);
CREATE INDEX social_story_views_owner_lookup_idx ON pluits.social_story_views (story_id, first_viewed_at DESC);

CREATE TABLE pluits.social_story_reactions (
    story_id UUID NOT NULL REFERENCES pluits.social_stories(id) ON DELETE RESTRICT,
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    reaction TEXT NOT NULL CHECK (reaction IN ('❤️', '😂', '😮', '😢', '👏', '🔥')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (story_id, account_id)
);

CREATE TABLE pluits.social_story_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    story_id UUID NOT NULL REFERENCES pluits.social_stories(id) ON DELETE RESTRICT,
    account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (length(btrim(body)) BETWEEN 1 AND 500)
);
CREATE INDEX social_story_comments_story_idx ON pluits.social_story_comments (story_id, created_at);

CREATE TABLE pluits.social_story_notifications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    story_id UUID NOT NULL REFERENCES pluits.social_stories(id) ON DELETE RESTRICT,
    recipient_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    actor_account_id UUID NOT NULL REFERENCES pluits.accounts(id) ON DELETE RESTRICT,
    interaction_kind TEXT NOT NULL CHECK (interaction_kind IN ('like', 'reaction', 'comment')),
    interaction_id UUID,
    body TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    read_at TIMESTAMPTZ
);
CREATE INDEX social_story_notifications_inbox_idx
    ON pluits.social_story_notifications (recipient_account_id, created_at DESC)
    WHERE read_at IS NULL;
