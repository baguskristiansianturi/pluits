# Messaging Boundary & Economy Contract — MESSAGING-BOUNDARY-AND-ECONOMY-001

Status: PRODUCT CONTRACT / FRONTEND PROTOTYPE — NOT A LIVE PAYMENT OR CALL IMPLEMENTATION
Owner: `src/features/fluids-messaging/`
Consumers: Profil Pusat, Wallet / Koin Ledger, real-time communication service, notification service, account identity.

## 1. Ownership and isolation

Perpesanan is an isolated product domain. Its screens, state, styles, request lifecycle, contact relationship behavior, call admission rules, and product copy belong to `src/features/fluids-messaging/`.

- Messaging owns: conversations, contact list projections, contact requests, accept/decline/remove-contact actions, incoming communication requests, call history, and communication-session lifecycle.
- Profil Pusat owns: canonical account identity, username, account tier, owner-defined message/call tariffs, who may request communication, and privacy preferences.
- Wallet owns: purchased Koin, available/spendable balance, reserved balance, recipient earnings, payout eligibility, immutable ledger, refunds, and reconciliation.
- Real-time Communication Service owns: call signaling, connection state, duration measurement, and disconnect events.
- Notification Service delivers only requests admitted by Messaging policy. It must not independently bypass call admission.
- Shared design tokens and account identity may be consumed, but feature CSS/state must not leak into other modules.

Messaging must not own a second copy of tariff settings or Koin balances. It requests authoritative policy and balance decisions from their owning services. No browser localStorage, client JavaScript, or UI-only calculation is authoritative for money, access, or settlement.

## 2. Contact relationship is not blocking

A contact relationship is a mutually accepted relationship, not a permanent entitlement.

- Once a contact request is accepted, text messages, voice messages, voice calls, and video calls between those two accounts are free of communication tariffs while the contact relationship remains active.
- The account owner may remove a contact at any time without blocking them.
- Removing a contact changes the relationship back to non-contact. It does not create a block, report, or accusation.
- After removal, all future communication requests are evaluated against the account owner's current non-contact permissions and tariffs.
- Existing conversation history is not automatically erased when a contact is removed.
- Blocking remains a separate, stronger safety control. A blocked account cannot use available Koin or a public username to bypass the block.
- A removed contact may still request a call only if the owner allows non-contacts to call and the caller passes every admission check. Otherwise the request is rejected silently before it reaches the recipient.
- The owner can independently restrict messages and calls to contacts, allow non-contacts at a tariff, or disable them.

## 3. Owner-defined tariffs and recipient earnings

The account owner sets their own communication tariffs in Profil Pusat, subject to transparent platform policy and account-tier limits.

- A non-contact's paid text/voice message tariff is credited 100% to the receiving account under the approved settlement rules.
- A non-contact's voice-call tariff is credited 100% to the called account.
- A non-contact's video-call tariff is credited 100% to the receiving account.
- PLUITS does not take a percentage or commission from these communication tariffs.
- PLUITS earns only from the margin on Koin sales, not by deducting from communication earnings. Koin-sale margin is not equal to gross top-up value; accounting must recognize outstanding Koin obligations, payment costs, taxes, refunds, and other applicable costs.
- Contacts pay no communication tariff while the accepted contact relationship is active.
- A tariff is a boundary and optional income opportunity, not a promise of income and not a guarantee that a request will be accepted.
- A public username or account tier never grants the public a right to ring or interrupt the owner.

Conversion reference: Rp100.000 top-up = 100 Koin; 1 Koin has a Rp1.000 purchase reference value. This is a product reference rate, not a claim that Koin is cash or that every earned Koin is immediately withdrawable.

## 4. Mandatory call-admission gate (anti-miss-call)

A call request must pass a server-side preflight before any incoming call event, push notification, ringing UI, missed-call record, or device interruption is created.

Admission sequence:
1. Resolve caller and recipient accounts and canonical usernames.
2. Check account status, blocks, safety restrictions, recipient call permission, and contact relationship.
3. If they are accepted contacts, apply the contact-free policy; do not charge a communication tariff.
4. If they are not contacts, load the recipient's current voice/video tariff and non-contact call permission from Profil Pusat.
5. Check caller's spendable Koin against the full minimum admission amount: at least one full billable minute at the current tariff. This applies even if final settlement is measured per second.
6. If the caller has less than that minimum, reject before signaling. Do not send a push notification, ring the recipient, create a missed call, or expose an incoming-call event.
7. If the caller passes, reserve at least one full minute's tariff atomically in Wallet, then create the incoming request.
8. Recipient sees caller identity, call type, rate, and clear accept/decline controls. The recipient remains free to decline or not answer.
9. Charge only after successful connection, based on actual connected duration using the disclosed per-second calculation. Release unused reservation on disconnect. If the call is declined, unanswered, or fails to connect, release the full reservation and charge nothing.
10. If reservation fails due to a concurrent spend or stale balance, reject before signaling.

Example: recipient tariff Rp10.000/minute = 10 Koin/minute. A caller with 2 Koin cannot initiate the call at all, even though a hypothetical per-second calculation could cover a few seconds. A caller must have at least 10 available Koin for admission. If the recipient sets Rp100.000/minute, the admission minimum is 100 Koin. Higher tiers may choose higher tariffs; the same gate applies.

No UI-only balance check is sufficient. The server must atomically reserve funds to prevent two simultaneous calls spending the same Koin.

## 5. Message admission and settlement

- A sender must pass permission, block, rate-limit, and balance checks before a paid non-contact message can create a recipient-visible request.
- A sender cannot use a zero-balance message or repeated free attempts to spam a recipient.
- The recipient is not obligated to reply or accept a conversation because a sender has paid.
- The product must clearly disclose whether a paid message is charged on delivery or after the recipient accepts the request. Until that settlement rule is implemented and tested, do not represent the preview UI as a real paid-message service.
- Failed delivery, rejected requests, duplicate retries, and refunds must be idempotent and auditable.
- Accepted contacts remain free while the contact relationship is active.

## 6. Koin ledger and economic integrity

Use a server-authoritative, append-only ledger with distinct concepts:
- purchased Koin balance;
- reserved Koin balance;
- spendable Koin balance;
- recipient communication earnings;
- payout/withdrawal balance and eligibility.

Never conflate a user's purchased Koin with cash revenue or a recipient's withdrawable earnings. Every reserve, release, debit, credit, refund, and payout must have an idempotency key, actor, reason, timestamp, and linked transaction/session ID. Client screens display service results; they do not calculate or write balances.

## 7. Privacy and notification rules

- Username is the public communication address. A phone number is not exposed by Messaging.
- A public username, profile visibility, or account tier does not bypass recipient permissions.
- No eligible balance means no call attempt is delivered to the recipient and no missed-call artifact is created.
- A permitted and sufficiently funded call may notify the recipient, but the recipient can always decline.
- Contact removal alone does not block. Blocking and reporting remain explicit independent actions.
- Apply server-side request throttling, abuse detection, anti-impersonation controls, and audit trails.

## 8. UI and integration contract

- Messaging may display contact count and contact-request count above the active-chat list as compact summary controls; counts must come from real relationship data when connected.
- Contact actions must distinguish Accept, Decline, Remove contact, Block, and Report.
- Call preflight must show the recipient's rate and the caller's minimum required Koin before the caller confirms.
- A failed balance preflight must explain that the caller needs the minimum amount; it must not create a recipient-facing call notification.
- Incoming call UI must show caller identity, call type, rate, and accept/decline actions.
- Messaging settings screens must link to Profil Pusat for canonical tariff and privacy configuration rather than persisting a competing local policy.
- Do not label local preview state as a real contact, real request, real call, payment, or delivered message.

## 9. Backend readiness and verification

This contract is not a claim that live billing, wallet, contact persistence, or real-time calling already exists. Before production enablement, implement Go services and PostgreSQL-backed transactions for relationship state, policy snapshots, atomic Koin reservation, call-session settlement, idempotency, audit, refunds, and recipient earnings.

Required tests include:
- accepted contact: all communication tariff-free;
- remove contact: no block created; non-contact tariff/permission applies on next request;
- blocked user: cannot call even with sufficient Koin;
- disabled non-contact calls: no signaling or notification;
- insufficient Koin: no incoming event, ring, push, or missed call;
- exact minimum Koin: call can be admitted and funds reserved once;
- concurrent call attempts: no double-spend;
- decline, timeout, connection failure: full reservation released, zero charge;
- connected call: charge actual connected seconds, release unused reservation;
- recipient receives 100% of communication tariff;
- PLUITS communication commission is zero;
- Koin purchase margin is accounted separately from gross top-up and Koin liability;
- client tampering cannot change tariff, balance, contact status, or settlement.



## 10. Messaging Contacts and Contact Stories

- The Contacts surface is owned by Messaging and separates the accepted contact list from incoming contact requests. Each list shows its own count; counts must be sourced from relationship records when the backend is connected.
- A contact relationship exists only after the recipient accepts the request. A pending request is not a contact and grants no contact-only privileges.
- Removing a contact is a relationship action, not a block. It immediately removes contact-only access, including access to Messaging Contact Stories. The removed account may still request communication only under the owner's non-contact permissions and current tariffs.
- Messaging Contact Stories are a distinct content surface from Social Media Stories. They are intended for sharing moments within active contact relationships, not for public discovery, follower distribution, or social-feed ranking.
- Only currently active contacts may view a Messaging Contact Story, subject to the owner's explicit audience/visibility setting. A contact removal or block revokes future access. Story visibility must be checked by the service at read time; a cached client list is not an authorization source.
- Social Media Stories remain owned by the Social feature and follow that feature's own audience, privacy, publishing, and distribution rules. A Story published in one module is not automatically copied, cross-posted, or made visible in the other.
- The Messaging Story composer must clearly say that the audience is Messaging contacts. It must not imply public reach or reuse the Social Story audience selector.
- Current frontend is an empty-state prototype only. It must not fabricate contacts, requests, or stories; live counts and content await authenticated relationship and story services.
- Contact story media, retention period, replies/reactions, and per-story audience overrides require separate product/service decisions before backend implementation; do not silently inherit Social Story behavior.
