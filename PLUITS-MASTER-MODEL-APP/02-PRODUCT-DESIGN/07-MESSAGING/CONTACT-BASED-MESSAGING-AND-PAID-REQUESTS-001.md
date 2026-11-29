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

- A non-contact can send a **paid message request** only when the recipient allows requests from non-contacts.
- Text, image, and video messages share one tariff: **one charge per message**, regardless of whether the message contains text, an image, or a video.
- Voice messages have their own tariff, also charged once per voice message.
- The recipient sets the tariff within the limits of their account level. The currently proposed message ranges are:
  - Reguler: minimum **Rp500** per message.
  - Silver: minimum **Rp1.000** per message.
  - Gold: minimum **Rp1.500** per message.
  - Maximum proposed message tariff: **Rp10.000** per message.
- The same account-level minimum applies to the separate voice-message tariff. Higher-level minimums beyond Gold must be defined in the level policy before those levels are enabled.
- The sender sees the exact price and confirms before sending. A charge must never happen silently.
- The recipient can allow paid requests, limit communication to contacts, or disable incoming requests.
- A declined, blocked, expired, or undelivered request must not silently charge the recipient or sender twice. Refund/reversal policy must be explicit before real payments are enabled.
- Do not expose the recipient's private phone number or other personal contact details merely because the username is discoverable.
- Message requests should be rate-limited and protected against repeated requests, harassment, and account farming.

## 3. Calls from non-contacts

- Voice calls and video calls have separate tariffs, configured by the recipient:
  - **Voice call:** Rp1.000–Rp100.000 per minute.
  - **Video call:** Rp2.000–Rp100.000 per minute.
- The recipient can allow non-contact calls, require contact acceptance first, or disable incoming calls.
- The sender sees the rate and confirms before the call connects. The call meter must show elapsed time, the estimated charge, and remaining balance where applicable.
- Charging begins only after the call connects. No charge for a call that never connects. End the call when funds are insufficient or either side ends it.
- No hidden background charging or retroactive surprise charge.
- Accepted contacts can communicate without these non-contact tariffs, subject to privacy, block, and safety settings.
- Group calls and other communication modes need separate pricing/consent rules; do not infer that they share one-to-one call pricing.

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
- Define who receives the proceeds, platform fees, refunds, taxes, eligibility, limits, identity checks, and dispute handling before enabling real charges. PLUITS may evaluate a platform share (the user proposed 30% as a starting discussion), but the final percentage must be calculated only after measuring infrastructure, moderation, payment, and support costs; it is not approved or fixed yet.
- Keep separate immutable ledgers for Koin and Rupiah wallet activity.
- Require server-side authorization, idempotency keys, transaction limits, abuse detection, and auditable status updates.

## 7. UX language and safeguards

- Use familiar terms: **Kontak**, **Permintaan Pesan**, **Terima**, **Tolak**, **Blokir**, **Tarif Pesan**, **Tarif Panggilan**, and **Notifikasi**.
- Show prices before the user commits, not buried in settings.
- Let users set requests to: everyone who meets the price rule, contacts only, or nobody.
- Provide block/report controls on every request and conversation.
- This is a product design specification only. No real message billing, call billing, payment, or Koin deduction is implemented by this document.

## 8. Account-level tariff controls and frontend preview

- Add a **Tarif Komunikasi** section in account settings.
- The recipient can configure four separate values: text/image/video message (one price per message), voice message (one price per voice message), voice call (per minute), and video call (per minute).
- The recipient can separately choose whether non-contacts may send paid message requests and whether non-contacts may call.
- The current frontend preview uses browser-local settings only. It does not enforce server-side permissions, debit Koin, transfer Rupiah, or charge any user.
- Proposed minimums explicitly supplied for the first levels: Reguler Rp500, Silver Rp1.000, Gold Rp1.500 per message / voice message. Higher-level minimums remain unassigned until the PLUITS account-level policy is approved.
- Voice-call and video-call ranges are currently proposed as above. The final tariff validation must be performed by the backend against the verified account level, not trusted from browser input.
- Platform revenue share is intentionally not set to 30% by default. Determine it after calculating actual infrastructure and operating costs, then publish the fee transparently.
