# PLUITS ID, Username, and My PLUITS Architecture

**Status:** database foundation added; API, registration UI, and live gateway integration remain staged work. Public registration stays disabled until operational release gates pass.

## Account model

PLUITS Core (Go + PostgreSQL) is the single identity authority. PLUITS main and My PLUITS are independent clients of the same account. A user may begin registration in either client; neither client owns a separate user directory.

- Stable internal identity: accounts.id (UUID).
- Public/social identity: unique normalized personal_profiles.username.
- Display name: mutable personal_profiles.display_name; not a login identifier.
- Email: verified authentication and recovery attribute.
- Phone: optional verified recovery/security attribute only; never a friend-search key or required public identifier.
- Sessions: first-party opaque tokens issued by Go Core and shared across authorized clients according to product grants.

Username format is lowercase ASCII letters, digits, and underscore, 3–30 characters. The UI may accept uppercase and normalize to lowercase before submission. Username changes must be rate-limited, reserved-name checked, and audited. Existing accounts may have a null username during migration; new registrations must receive a username before activation.

## Product access

The pluits and my_pluits product keys belong to the same platform registry. Installing My PLUITS does not create a second account, and uninstalling it does not delete the PLUITS ID.

## Backend responsibilities

### Go Core
- Registration, verification, login, recovery, username reservation and lookup.
- Canonical account/profile/contact records and product grants.
- Privacy preferences and authorization decisions.
- Durable message persistence and receipts.
- Presence lease persistence and authoritative last-seen timestamps.

### Erlang/OTP messaging gateway
- Authenticated WebSocket lifecycle and connection supervision.
- Fast fan-out of online/presence events and typing events.
- Short-lived typing state and heartbeat forwarding to Go Core.
- Reconnect handling and multi-device aggregation.

The gateway does not become a second identity provider. It introspects Go-issued sessions and uses the immutable account UUID. It must never identify users by phone number or trust a client-supplied account ID.

## Presence semantics
- Online means at least one authenticated My PLUITS connection has a non-expired lease.
- Last seen is updated when the final active connection expires or disconnects, not whenever a message is delivered.
- Multiple devices are aggregated; one device disconnecting must not mark the account offline while another remains active.
- Typing is scoped to a conversation, visible only to authorized active participants, and expires automatically after a short timeout.
- Online and last-seen visibility are enforced server-side. Hiding one's own last-seen also limits visibility of others' last-seen under the same policy.
- Typing indicators have a separate preference.
- A PLUITS main-app session alone does not make someone online in My PLUITS unless the messaging client establishes its own authenticated realtime connection.

## Planned API boundary

Authenticated endpoints to add in Go Core:
- PUT /v1/identity/username
- GET /v1/identity/username/{username}
- PUT /v1/presence/connections/heartbeat
- DELETE /v1/presence/connections/{client_instance_id}
- GET /v1/presence/accounts/{account_id}
- PUT /v1/presence/preferences
- PUT /v1/messaging/conversations/{conversation_id}/typing
- DELETE /v1/messaging/conversations/{conversation_id}/typing

Every endpoint must derive the actor from the access token, verify conversation/contact/block authorization, rate-limit writes, and avoid exposing phone numbers.

## Release gate

The schema alone does not make registration, presence, or typing live. Do not show live status in production UI until the authenticated APIs, Erlang gateway events, client lifecycle, multi-device tests, privacy tests, and production database are deployed and verified.