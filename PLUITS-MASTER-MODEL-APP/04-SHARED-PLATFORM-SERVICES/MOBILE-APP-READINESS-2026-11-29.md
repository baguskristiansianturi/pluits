# PLUITS Mobile & Store Readiness — 29 November 2026

Status: FOUNDATION AUDIT / NOT SUBMISSION READY
Scope: My PLUITS messaging frontend, PLUITS Go Core, Rust media service, Erlang WebSocket gateway, and future Android/iOS clients.

## 1. Executive decision

PLUITS must become a real mobile application, not a website placed inside a thin WebView and presented as native. The current My PLUITS repository is a static HTML/CSS/JavaScript prototype. It has no package manifest, Android Gradle project, iOS Xcode project, native signing configuration, or store-ready release pipeline. The visible PIN is a local demo lock, not account authentication. Conversation rows and messages currently include hard-coded demo content. The Go Core is not deployed to a production host.

**Do not submit the current prototype to Google Play or App Store.** A wrapper around the current demo would expose nonfunctional and misleading behavior and would not satisfy the product, privacy, account, UGC, or reliability requirements.

## 2. Architecture recommendation

### Recommended path: native application shell with a shared PLUITS web UI

Evaluate Capacitor as the first implementation candidate because the current UI is vanilla HTML/CSS/JavaScript and can be migrated incrementally without rewriting all screens. This is a recommendation, not an approved dependency or a completed native build.

Required native capabilities:
- Background delivery must follow platform rules: do not depend on a permanently open WebSocket while the app is suspended. Use FCM on Android and APNs on iOS for user-visible alerts, then reconnect and sync securely when the app resumes. Use WorkManager / iOS background tasks only for eligible, user-benefiting work.
- Android foreground services must be used only for permitted, user-visible ongoing tasks and declared with the correct service type; do not use a foreground service merely to keep chat sockets alive.
- iOS background execution is opportunistic and limited; design for suspension, push wake-up where permitted, short background refresh, and reliable foreground resynchronization.
- Android and iOS native app shells, lifecycle integration, system back navigation, status/navigation bars and safe areas.
- Native photo/video picker and document picker; do not request broad media-library access when the platform picker can satisfy the user action.
- Camera and microphone permissions requested only at the moment a feature needs them, with a clear explanation and a graceful fallback.
- Secure token storage using Android Keystore-backed storage and iOS Keychain; never store access tokens in localStorage, IndexedDB, or a JavaScript-readable preference store.
- APNs/FCM push token registration only after backend device registration, revocation and notification preference controls exist.
- Universal Links on iOS and Android App Links with verified HTTPS domain association.
- If a WebView is used for shared UI, load only bundled local assets and allowlist the verified PLUITS HTTPS origins; open unrelated external URLs in the system browser. Disable mixed content, file URL access and unrestricted navigation; expose only narrowly scoped native plugin methods, never a general JavaScript-to-native bridge.
- Native share sheet, file handling, upload progress, retry/cancel, download destination and safe preview.
- Network state, background/foreground handling, keyboard resize, orientation and safe-area support.
- Accessibility semantics and dynamic text scaling.

Do not add a package identifier until the permanent public domain and developer ownership are confirmed. The current GitHub Pages URL is a prototype URL, not the preferred permanent app identity. Reserve the Android application ID and iOS Bundle ID together, keep them stable, and use the same verified domain for links and association files.

### Native build constraints
- Android AAB can be built on a hosted CI runner once Gradle project, signing secrets, package identity and tests exist.
- A signed iOS archive requires Apple signing assets, App Store Connect setup and macOS/Xcode tooling. GitHub-hosted macOS CI can be used once Apple Developer membership and signing credentials are available.
- No signing key, certificate, provisioning profile or production token may be committed to Git.
- This repository has no verified native build yet. Do not describe an APK, AAB, IPA or store submission as completed.

## 2A. URL, naming and deep-link contract

- User-facing app name: **PLUITS**. Keep the display name consistent on Android home screen, iOS SpringBoard, store listings, support and privacy pages.
- Do not finalize the Android package ID, iOS Bundle ID, or production host until the legal operator controls the permanent domain and the relevant developer accounts.
- Preferred canonical host is the PLUITS-owned domain once renewed/verified. Until then, the GitHub Pages host remains a prototype/testing address and must not be treated as permanent identity.
- Suggested public URL patterns after domain ownership is verified:
  - `https://<verified-domain>/` — public website and app download information.
  - `https://<verified-domain>/u/{username}` — public profile.
  - `https://<verified-domain>/post/{postId}` — public post.
  - `https://<verified-domain>/place/{slug}` — public place/business page.
  - `https://<verified-domain>/product/{slug}` — public product page.
  - `https://<verified-domain>/chat/{opaqueConversationId}` — private app route; require authentication and membership, never reveal message text or sensitive metadata in web previews.
  - `https://<verified-domain>/invite/{oneTimeToken}` — one-time invitation; token must be short-lived, single-use and revocable.
- Do not place access tokens, reset codes, email addresses, phone numbers or private message content in URLs, query strings, analytics events or referrer headers.
- Android verification file: `/.well-known/assetlinks.json`; iOS verification file: `/.well-known/apple-app-site-association`. Publish only after the package/bundle IDs, signing certificate fingerprint and Apple Team ID are final.
- App links must validate host/path and authentication state, reject open redirects, and fall back safely to the website if the app is not installed.

## 3. Current repository findings

| Area | Observed state | Release implication |
|---|---|---|
| My PLUITS frontend | Static `index.html`, `app.js`, `styles.css`, `responsive.css`; no package.json or native project | Prototype only; build pipeline and native integration absent |
| Local login | `device-lock.js` provisions demo PIN `1234`; recovery resets to `1234` | Must be removed from production path and replaced with Go-backed authentication |
| Conversation content | Demo messages, profile details and previews are embedded in JavaScript | Must not be exposed as real account data; replace with authenticated API responses |
| Go Core | API and PostgreSQL migrations exist in repository | No production host or real-account UAT evidence |
| Media | Rust upload service currently has a 25 MiB cap and basic signature checks | Not equivalent to WhatsApp attachment capability; needs resumable object storage and scanning |
| Realtime | Erlang Cowboy listener uses cleartext `start_clear` | Only safe behind a private TLS-terminating proxy; not public TLS-ready |
| Privacy / support | Public pages and release docs exist, but legal operator/support workflows remain unverified | Store privacy declarations and support contact are blocked |
| Account deletion | Informational page only; no verified end-to-end deletion workflow | Store blocker |
| UGC moderation | Report/block/filter operational workflow is incomplete | Store blocker for social/UGC features |

## 4. Google Play requirements (checked 29 November 2026)

- Starting 31 August 2026, new apps and updates must target Android 16 / API 36 or higher (subject to the documented platform exceptions). Re-check the official policy immediately before each submission.
- Publish a publicly accessible HTTPS privacy policy and link it in Play Console and inside the app.
- Complete the Data safety form based on actual app code, backend, SDKs, logs, analytics and vendors.
- If users can create accounts, provide an in-app account deletion entry point and a separate external deletion-request URL. Delete associated data except documented lawful retention.
- Declare target audience, content rating, ads, app access and sensitive permissions accurately.
- Provide reviewer access for authenticated features without exposing production user data.
- Use Android App Bundle (AAB), Play App Signing and protected upload credentials; include supported 64-bit native ABIs and verify every bundled native plugin/library meets the current Play ABI requirements.
- If the Play Console developer account is a personal account created after 13 November 2023, plan for the required closed test: at least 12 opted-in testers continuously for 14 days before applying for production access. Confirm account type and creation date in Play Console; this requirement is conditional.
- Complete pre-launch report, crash testing, accessibility and adaptive-layout checks.
- Google Play's announced adaptive-quality milestones: from April 2027, new apps and updates need dedicated foldable screenshots and baseline Tier 3 adaptive-quality support; from August 2027, new apps and updates must target Android 17 / API 37. If PLUITS release is after August 2027, plan for API 37 rather than stopping at the current API 36 floor.
- Avoid unnecessary broad storage, contacts, location, microphone, camera, phone/SMS and notification permissions. Ask only in feature context and provide fallback where practical.
- Use Android Photo Picker / system document picker where possible; avoid all-media access for a one-off user-selected attachment.
- Verify HTTPS App Links with `assetlinks.json` on a domain PLUITS controls.

Official references:
- https://developer.android.com/google/play/requirements/target-sdk
- https://support.google.com/googleplay/android-developer/answer/18265346
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://developer.android.com/docs/quality-guidelines/core-app-quality
- https://developer.android.com/docs/quality-guidelines/adaptive-app-quality
- https://developer.android.com/blog/posts/google-play-adaptive-quality-standards

## 5. Apple App Store requirements

- Follow the current App Review Guidelines, especially Safety, Design, Privacy, Business and Legal.
- Social / user-generated-content features require filtering, reporting, timely response, user blocking and published contact information.
- Apps with account creation must allow users to initiate account deletion inside the app, not merely deactivate an account or force a support email.
- Provide accurate App Privacy disclosures and a public privacy policy.
- Include valid `PrivacyInfo.xcprivacy` manifests and approved reasons for any required-reason APIs used by the app or SDKs.
- Request camera, microphone, photo, location and notification access in context, with purpose strings that describe the feature.
- If a third-party social login is used for the primary account, evaluate Guideline 4.8 and provide an equivalent privacy-preserving login option unless an exception applies.
- Give App Review a functioning demo account or fully featured demo mode, with no access to real customer data.
- Ensure app has meaningful functionality beyond a repackaged website, works reliably, respects safe areas and adapts to supported device sizes.
- Use Universal Links with a verified `apple-app-site-association` file.
- As of 29 November 2026, App Store Connect uploads must use Xcode 26 or later with the iOS 26 SDK or later. Apple has announced that from April 2027, uploads must use Xcode 27 / iOS 27 SDK and target iOS 15 or later. If PLUITS launch is expected after that date, plan the CI toolchain around Xcode 27 and re-check Apple's current requirement immediately before release.
- Build and archive with supported Xcode/macOS; signing and App Store Connect configuration are required.

Official references:
- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/support/offering-account-deletion-in-your-app/
- https://developer.apple.com/app-store/app-privacy-details/
- https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://developer.apple.com/design/human-interface-guidelines/privacy
- https://developer.apple.com/news/upcoming-requirements/?id=04282026a
- https://developer.apple.com/news/?id=k1mtkt1k

## 6. WhatsApp-inspired media interoperability targets

These are product targets informed by public WhatsApp Help Center material, not claims that PLUITS already supports them:

| Media type | Reference capability | PLUITS implementation decision |
|---|---|---|
| Documents | Up to 2 GB | Long-term target. Requires resumable/chunked upload, object storage, quota enforcement, malware scanning, and authenticated download. Do not raise current 25 MiB service cap until this pipeline exists. |
| Video in chat | Default limit 100 MB / 720p on faster connections; 64 MB / 480p on slower connections | Design adaptive compression and upload profiles; user may send as a document when original quality is needed, subject to PLUITS limits. |
| Status video | Up to 90 seconds | Align story/status duration only after moderation, transcoding, storage and delivery are implemented. |
| Video note | Separate WhatsApp feature; the cited public media-size article does not specify a universal duration cap | Treat video notes as a distinct feature and verify current platform-specific limits before setting a PLUITS cap. |
| Video formats | WhatsApp Help Center lists 3GP, AVI, FLV, MKV, MOV and MP4 | PLUITS should accept a safe subset first (MP4/H.264/AAC), transcode to supported playback formats, and clearly reject unsupported containers. |
| Images | WhatsApp applies compression and offers HD media paths; no single universal maximum image byte size is asserted here | Current local preview allowlist: JPEG, PNG, WebP and GIF. Production should preserve originals where permitted, create responsive derivatives, and offer explicit standard/HD choice. |

Public WhatsApp references:
- https://faq.whatsapp.com/453914586839706/
- https://www.whatsapp.com/messaging

Current PLUITS prototype preview allowlist is JPEG/PNG/WebP/GIF and MP4/WebM, with a 25 MiB local-preview ceiling. Rust Media accepts a broader signature set including MP3/OGG/WAV, but the frontend does not yet provide a complete audio player or production media-delivery flow.

Important engineering rule: a 2 GB product limit must never mean buffering a 2 GB request in application memory. Use multipart/resumable object-storage uploads, short-lived upload authorization, checksum validation, quotas, malware quarantine, content decoding and access-controlled delivery.

## 7. Responsive design and accessibility acceptance

Use available viewport/window size, not device-brand detection. Support compact phones first and adapt progressively:
- Minimum supported content width: 320 CSS px; test 320, 360, 375, 390, 412 and 430 px widths.
- Tablets/foldables: 600, 768, 840, 1024 and 1280+ CSS px; support resizable windows and orientation changes where declared.
- Respect iOS safe-area insets, Android edge-to-edge system bars, keyboard insets and gesture navigation.
- No horizontal page overflow, clipped composer, hidden send button, text overlap or modal trapped behind keyboard.
- Chat composer remains visible above the keyboard; message stream scrolls independently and preserves scroll position.
- Story/media viewer uses the full safe-area-aware viewport and has accessible close/back actions.
- Support system font scaling without clipping; target comfortable body text around 16 CSS px on phones and clear hierarchy for headings/metadata.
- Interactive targets should generally be at least 44×44 pt on iOS and 48×48 dp on Android, with adequate spacing.
- Respect reduced motion, contrast, screen readers, labels, focus order, captions/transcripts where applicable, and dynamic type.
- Use vector icons and responsive image variants; avoid shipping giant originals for thumbnails.

### Performance budgets (initial engineering targets)
- Avoid loading all modules and media at initial app startup; lazy-load feature modules and images.
- Set a measurable compressed initial JavaScript budget and split code before it grows; target <= 200 KiB initial JS gzip for the mobile shell where feasible.
- Keep CSS payload lean; avoid duplicate style sheets and unscoped global rules.
- Use AVIF/WebP thumbnails and responsive `srcset`; lazy-load off-screen images.
- Use virtualized/paginated conversation lists and message history; never render unbounded history in one DOM tree.
- Use media thumbnails and poster frames; do not autoplay large video files in the chat list.
- Measure Core Web Vitals and real-device startup, memory, battery, network usage and crash-free sessions. Do not trade legibility or media quality for a single byte target.

## 8. Security and privacy requirements for mobile

- No demo PIN, hardcoded account identity, seeded fake messages, or fake recovery path in a production build.
- Access and refresh credentials stored only in OS-backed secure storage; rotate/revoke sessions on logout, password change, device removal and account deletion.
- TLS-only APIs and WSS-only realtime; certificate validation must remain enabled.
- Never log passwords, bearer tokens, message plaintext, private media URLs, verification codes or precise location.
- App lock is optional local privacy convenience, never a replacement for server authentication.
- Minimize device permissions; selected media is accessed through platform pickers.
- Use scoped storage on Android and app sandbox / file protection on iOS.
- Push notifications should avoid leaking message contents on lock screens by default and respect per-contact notification settings.
- Deep links must validate scheme, host, path, parameters and authentication state; never trust user-supplied redirect URLs.
- Implement logout, remote session revocation, account deletion and data export/retention rules consistently across web and native clients.

## 9. Release gates

| Gate | Required evidence | Current status |
|---|---|---|
| Product identity | Confirmed legal operator, permanent domain, package ID and bundle ID | BLOCKED |
| Real authentication | Go-backed registration/login/recovery/session revocation; no local demo PIN | BLOCKED |
| Backend deployment | TLS, PostgreSQL, backups, monitoring, rate limits, incident response | BLOCKED |
| Messaging | Two-account UAT, offline/reconnect, receipts, block/report, authorization tests | NOT TESTED |
| Media | Resumable upload, scanning, transcoding, quotas, private delivery | BLOCKED |
| UGC safety | Filter/report/block/moderation staffing and response workflow | BLOCKED |
| Privacy/legal | Final data inventory, public policies, support contact, retention and deletion | BLOCKED |
| Android | Native shell, AAB, signing, API 36+, device matrix and Play declarations | NOT STARTED |
| iOS | Native shell, Xcode archive, signing, privacy manifest and App Review declarations | NOT STARTED |
| Accessibility/performance | Real-device tests, screen readers, scaling, memory/startup benchmarks | NOT TESTED |
| Store assets | Actual screenshots, icons, descriptions and reviewer credentials | NOT STARTED |

## 10. Immediate implementation sequence

1. Keep the existing web prototype clearly separated from production account security; remove demo login and seeded data before a production build.
2. Add continuous secret/dependency/code scanning to both repositories.
3. Finish the Go Core and WebSocket threat-model work; enforce WSS and periodic session revalidation before fanout.
4. Implement real account lifecycle, deletion and abuse/moderation controls.
5. Upgrade media architecture for resumable uploads, quarantine, scanning, transcoding and private delivery.
6. Create the native shell only after domain and permanent application identifiers are confirmed.
7. Implement platform pickers, secure storage, push, universal/app links and lifecycle handling.
8. Run the responsive, accessibility, performance and security test matrix.
9. Complete legal review, store declarations, reviewer access and signed release builds.

A checklist item is complete only with a linked implementation, passing test, and evidence. Documentation alone is not implementation.
