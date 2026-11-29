# CONTACT-BASED MESSAGING & PAID MESSAGE REQUESTS — PLUITS

Status: **PRODUCT DESIGN / FRONT-END SPECIFICATION**
Scope: PLUITS Chat, voice calls, contact permissions, Koin-based anti-spam controls.

## 1. Social follow and Chat contacts are separate relationships

- Follow and mutual follow belong to the public social graph: feed, posts, discovery, and creator updates.
- A **Chat Contact** is a private communication permission. A person becomes a contact only after the recipient accepts the contact request.
- A username is an address/discovery handle, not automatic permission to message or call.
- Existing contacts may message and call without the per-message/per-minute stranger fee, subject to each account's privacy controls, blocks, and safety settings.
- Unfollowing someone does not automatically remove an accepted Chat Contact. Removing a Chat Contact is a separate action.

## 2. Before contact acceptance

- A non-contact can send a **message request** to a username only when the recipient has enabled requests from non-contacts.
- The recipient chooses a configurable Koin/Rupiah-equivalent request price, within the product's allowed range: **Rp500–Rp10.000 per message request**.
- The sender must see the exact charge and confirm before sending. The charge must never happen silently.
- The recipient can accept the contact request, decline it, block the sender, or leave it pending.
- A declined, blocked, expired, or undelivered request must not silently charge the recipient or sender twice. Refund/reversal policy must be explicit before real payments are enabled.
- Do not expose the recipient's private phone number or other personal contact details merely because the username is discoverable.
- Message requests should be rate-limited and protected against repeated requests, harassment, and account farming.

## 3. Calls from non-contacts

- Non-contact voice calls are separately controlled by the recipient.
- The proposed configurable call rate is **Rp1.000–Rp10.000 per minute**.
- Before a call connects, both sides see the rate and the caller confirms the charge. The recipient can disable paid calls or require contact acceptance first.
- Show a clear per-minute meter, remaining balance, and call-end warning. End the call when funds are insufficient or either side ends it.
- No hidden background charging, no retroactive surprise charge, and no charge for a call that never connects.
- Video calling, group calls, and other communication modes need their own pricing/consent rules; do not infer that they share voice-call pricing.

## 4. Contact lifecycle and permissions

1. User A discovers User B by username.
2. User A sees whether B accepts non-contact message requests and the exact price/rules.
3. User A confirms and sends a request.
4. User B receives a dedicated profile notification/request card with sender identity, message preview, price, and actions.
5. User B accepts, declines, or blocks.
6. If accepted as a contact, normal chat and calling permissions follow the contact settings; social follow status remains independent.

## 5. Notifications

- Add a dedicated profile notification center for message requests, contact acceptance/decline, incoming paid call requests, Koin events, wallet events, and transaction status changes.
- Transaction ledger records remain permanent history; notifications are the timely alert surface and may be marked read/archived independently.
- Pending, processing, success, failure, and refund states must be distinguishable. “Diproses” is a live transaction state, not a permanent transaction category.
- Do not mix private financial/contact notifications into public profile content.

## 6. Koin, wallet, and financial safety

- The current Koin purchase preview is Rp1.000 per Koin. This does not automatically define the conversion, fee, or cash-out value.
- Message/call prices shown in Rupiah need an approved Koin debit/settlement rule before implementation. Do not silently assume 1 Koin equals Rp1 for paid chat.
- Define who receives the proceeds, platform fees, refunds, taxes, eligibility, limits, identity checks, and dispute handling before enabling real charges.
- Keep separate immutable ledgers for Koin and Rupiah wallet activity.
- Require server-side authorization, idempotency keys, transaction limits, abuse detection, and auditable status updates.

## 7. UX language and safeguards

- Use familiar terms: **Kontak**, **Permintaan Pesan**, **Terima**, **Tolak**, **Blokir**, **Tarif Pesan**, **Tarif Panggilan**, and **Notifikasi**.
- Show prices before the user commits, not buried in settings.
- Let users set requests to: everyone who meets the price rule, contacts only, or nobody.
- Provide block/report controls on every request and conversation.
- This is a product design specification only. No real message billing, call billing, payment, or Koin deduction is implemented by this document.
