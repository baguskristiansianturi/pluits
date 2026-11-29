# PLUITS Security Audit — 2026-11-29

## Scope and confidence

This is a source-level security review of the Go Core API, PostgreSQL messaging schema, Rust media service, and the Erlang/Cowboy WebSocket gateway. It is not a penetration test and does not prove production security. No production host, live database, TLS termination, or deployed service was available for authenticated runtime testing.

## Findings

### High — repository source is publicly readable
- Evidence: GitHub repository metadata reports `private: false`.
- Impact: attackers can study endpoint structure, infrastructure assumptions, and implementation details. Public source is not automatically a credential leak, but it increases reconnaissance value.
- Action before real-user launch: make the repository private if that remains the intended operating model; audit current files and full Git history for credentials, tokens, private keys, database URLs, and accidentally committed personal data. Rotate any credential ever committed, even if later deleted.
- Current limited check: targeted searches of the current default branch for private-key markers, common secret identifiers, database URL literals, and bearer-token patterns returned no matches. This is not a full secret scan and does not cover Git history, Actions secrets, artifacts, or other repositories.

### Medium — WebSocket authentication is checked only at connection establishment
- Evidence: the Cowboy handler calls the Go identity endpoint during the initial `auth` frame, then stores the access token and authenticated account in connection state. There is no periodic session revalidation or explicit expiry timer in the handler.
- Current exposure: the gateway does not yet implement private-message fanout, so this is not evidence of an active message-disclosure exploit today. When fanout is enabled, a revoked or expired session could remain connected and receive pushes unless delivery rechecks session validity.
- Required before fanout: enforce a bounded WebSocket session lifetime and periodic revalidation, close connections promptly on revoked/expired sessions, and recheck authorization at delivery time. Never treat a successful initial handshake as permanent authorization.

### Medium — media upload body limit was incorrectly shared with JSON requests
- Evidence: the outer HTTP middleware applied a 2 MiB limit to every request, while the media proxy and Rust service support uploads up to 25 MiB.
- Impact: legitimate larger uploads were rejected/truncated before reaching media validation; chunked requests could fail inconsistently.
- Fix committed to `main`: media upload requests now receive a separate hard 26 MiB request-body ceiling, with regression tests for the JSON/media boundary and oversized uploads.
- Commit: `47b1953d1ec2c394a1e1d336215c4c7f2dbadc19` plus test commit `76832b4d6580dd8439552b0eb74fa2c4dde71a2f`.

### Low — CORS did not advertise PUT although contact controls use PUT
- Evidence: the contact-controls endpoint is registered as `PUT`, but CORS advertised only GET/POST/OPTIONS.
- Impact: browser preflight blocked the settings update from the configured frontend; this was an availability/integration defect, not an authorization bypass.
- Fix committed to `main`: PUT added to the explicit method allowlist and a preflight regression test added.
- Commits: `4465ad8dc6a6c63b9b08dc4021caafe281b27507`, `c0cdc82c6eb9aae2951c46175e6d705a7b25b1eb`.

### High — Erlang WebSocket listener is configured as cleartext HTTP
- Evidence: the Cowboy supervisor starts the listener with `cowboy:start_clear`; TLS is not configured in this service.
- Impact: if this listener is reachable directly over an untrusted network, bearer tokens and message envelopes can be observed or modified in transit.
- Required before production: bind the gateway behind a trusted TLS-terminating reverse proxy on a private network, or configure Cowboy TLS with managed certificates. Firewall the cleartext listener so it is never exposed publicly. Verify the public WebSocket URL is `wss://` and test certificate validation end-to-end.

### High — frontend device PIN is not account authentication and has a known recovery bypass
- Evidence: the prototype pre-provisions PIN `1234`; the “forgot PIN” action resets the local lock to that same known PIN. The architecture document correctly labels it a local browser privacy screen only.
- Impact: anyone with access to the browser can bypass the local lock. This is not an account takeover of a real Go account because the prototype has no live account authentication, but it must never protect sensitive or production data.
- Required before real users: replace the demo entry flow with Go-backed authentication and device/session revocation; remove the known PIN reset path. Do not store sensitive data or bearer credentials in browser localStorage.

### Medium — media internal transport must be private and encrypted
- Evidence: Go accepts an HTTP or HTTPS media-service URL and sends the internal bearer token to it; the Rust listener binds to all interfaces.
- Impact: if configured over an untrusted network or plain public HTTP, the internal token and uploaded content could be intercepted, and the media service may be exposed directly.
- Required before production: keep the media service private-network-only, use TLS for any network crossing not protected by a trusted private network, firewall the listener from the public internet, and rotate the internal token if exposure is suspected. Do not publish the media port.

### Medium — queued-message delivery must recheck current block state
- Evidence: the Go API inserts recipient rows into a durable outbox when a message is accepted. The future fanout worker is not implemented yet.
- Impact: a user may block another account after a message is queued but before it is delivered. A worker that blindly drains the outbox could deliver a message after the block.
- Required before fanout: recheck current membership, account status, and both-direction block state immediately before dispatch; suppress blocked deliveries and record a non-sensitive audit event. A queued row is not permanent permission to deliver.

### Low — read-heavy messaging routes previously had unbounded or missing abuse controls
- Evidence: the contacts endpoint had no row limit, and several authenticated read routes did not use the account rate limiter.
- Fix committed to `main`: contacts are capped at 200 rows and messaging read routes share an account-scoped limit of 120 requests per minute.
- Commit: `cccd53fad2c9b71558791662ef1c7c5ac0138f2c`.
- Remaining: add cursor pagination and infrastructure-level/IP-based protection so a fleet of attacker-created accounts cannot overwhelm the API or database.

### Medium — media safety pipeline is incomplete
- Evidence: Rust validates a small set of file signatures and size, then stores original bytes. There is no malware scanning, image/video decoding and re-encoding, content moderation, ownership metadata, or authenticated retrieval authorization in this service.
- Impact: a valid signature does not prove a file is safe; malicious or malformed media could be stored and later become dangerous if served inline or processed by downstream systems.
- Required before public uploads: scan/quarantine uploads, decode/re-encode supported image formats, validate actual container/codec structure, attach ownership and access-control metadata, and serve through a separate authenticated/signed delivery path with safe content headers.

### Medium — messaging abuse controls and block behavior need adversarial tests
- Evidence: contact requests and message sends have account-scoped rate limits; direct-message sending checks both participants' block/disconnect settings. The original contact-request path did not check blocks.
- Impact: a blocked account could create or repeat contact-request records against the blocker, even though direct messages were rejected.
- Fix committed to `main`: contact-request creation now rejects a block in either direction; the pending-request list hides blocked pairs; accepting an old pending request rechecks both directions under the transaction.
- Commit: `6141f96235e7192e15a76de0305a768dea8e5dff`.
- Remaining verification: add PostgreSQL integration tests for both block directions, concurrent block/request races, and pending requests created before a block.

### Medium — message attachment URLs were inserted into HTML attributes without validation
- Evidence: `my-pluits/app.js` interpolated `m.src` directly into image/video `src` and file `href` attributes. Avatar photo URLs were also inserted without an allowlist.
- Impact: if attacker-controlled message/media metadata reaches these fields after backend integration, a `javascript:` URL or quote/attribute payload could become an injection vector. The current prototype has no live remote messaging API, so this is a latent sink rather than proof of a remotely exploitable production path.
- Fix committed to `my-pluits/main`: introduced a strict media URL allowlist for HTTPS, secure blob previews, selected raster image/video data URLs and inert document data URLs; untrusted schemes and attribute injection are rejected. Added Node regression tests.
- Commits: `02f0e66176f39ff31acffeaf5ce8516566c333ac`, `7dee7da591b1c580e44dc99a90140658151af2bc`, `e68ca7aaea519f525a6fa8a98cf60b1a1b232f3b`, `f2107313bfe244917a286bd4dae243c4258b43da`.
- Verification: frontend regression suite is wired into the My PLUITS security workflow; await the latest run.

### Medium — frontend media sources now use a trusted-host allowlist and CSP
- Fix committed to `my-pluits/main`: remote media is restricted to the current static asset hosts; data URLs are limited to supported image/video/document MIME families; unknown media types, script schemes, credentials in URLs, and arbitrary external hosts are rejected.
- Added a Content Security Policy meta tag, a no-referrer policy and regression tests. Inline styles remain allowed because the current UI uses inline media-waveform heights; inline scripts are not allowed.
- GitHub Pages does not provide the full control of response headers needed for all hardening headers (for example `frame-ancestors` via CSP meta is not supported). A production host/reverse proxy must set the complete HTTP security-header policy.
- Commits: `ebaf2d23fc2353d331970318ca1e8800da9e2d18`, `ddab22a9cabe0dc4f00b752f9cb697c99a051388`, `448a78da053dec3812e9036d2cad65d18297f1b6`.
- Verification: media URL regression tests passed on the latest observed security run; later host allowlist/CSP changes triggered another run which must finish before release.

### Medium — attachment previews previously duplicated entire files into base64 strings
- Evidence: the frontend used `FileReader.readAsDataURL` for chat attachments and Story media, which copies the full file into a large base64 string held in JavaScript memory.
- Impact: large media could multiply memory use on low-memory phones, freeze the tab or trigger an out-of-memory crash.
- Fix committed to `my-pluits/main`: use browser object URLs for local previews, release them on page exit, enforce a 25 MiB prototype ceiling, and inline-preview only JPEG/PNG/WebP/GIF and MP4/WebM. Other files remain download-style local previews. No claim of server upload is made.
- Commit: `1b50be474c43f3ab28546a43849d9e97cfa1cff5`.
- Verification: latest frontend deployment and security workflows are running; this is a prototype preview optimization, not a resumable upload implementation.

### High — production frontend currently contains a known local PIN and demo identity
- Evidence: `my-pluits/modules/security/device-lock.js` provisions the local test PIN `1234` when no credential exists and its recovery action resets the lock to `1234`. The UI explicitly describes this as a local test account; the login is not backed by the Go identity API.
- Impact: anyone with access to the prototype can enter the local UI. This is not a bypass of a real account because no real account authentication is connected in this client. It is a release blocker if real user data or production APIs are connected.
- Required before release: remove the demo path from production builds, use Go-backed registration/login/recovery, keep tokens in OS secure storage in native apps, and ensure demo mode cannot reach real user data.

### High — frontend embeds hard-coded sample conversations and user profiles
- Evidence: `my-pluits/app.js` initializes conversation rows, message examples and profile data in the client bundle.
- Impact: demo data can be mistaken for real account data and must not be used as a fallback when the backend is unavailable.
- Required before release: replace demo state with authenticated API responses and explicit empty/error states; ensure production builds fail closed rather than silently falling back to sample content.

### High — WebSocket transport is not TLS within the Erlang listener
- Evidence: `my-pluits/messaging_backend/src/my_pluits_messaging_sup.erl` starts Cowboy using `cowboy:start_clear`.
- Impact: if the cleartext listener is directly exposed, bearer tokens and message envelopes can be observed or modified in transit.
- Required before release: private listener behind a trusted TLS-terminating reverse proxy, firewall direct public access, and verify WSS externally.

### Medium — WebSocket sessions are not periodically revalidated
- Evidence: `my_pluits_ws_handler.erl` validates the token at initial auth and stores it in connection state. It does not periodically introspect session expiry/revocation.
- Impact: once private-message fanout is implemented, an expired/revoked session may remain connected unless delivery checks session status.
- Required before fanout: bounded connection lifetime, periodic session introspection, close on revocation, and delivery-time authorization checks.

### Medium — Rust media upload originally buffered and duplicated the entire file in memory
- Evidence: the handler read a multipart field fully into memory, then copied it into a second `Vec<u8>` before writing it to disk.
- Impact: concurrent 25 MiB uploads could multiply memory pressure and increase the chance of OOM on a small service instance.
- Fix committed to `main`: consume multipart chunks incrementally, enforce the 25 MiB ceiling while streaming to a temporary file, compute SHA-256 incrementally, validate the signature prefix, and atomically finalize the file only after validation. This avoids holding a second full-file copy in RAM.
- Commits: `f7bd2de8781d166690ed09a654fbfbf08c90d0b9`, `c9a29945d53a27e7082df0257b37c070f7ca9d9e`.
- Verification: Rust media CI must pass after this change. The service still has no malware scanning, quarantine, transcoding or ownership-aware retrieval, and remains capped at 25 MiB.

### Medium — media acceptance pipeline is not ready for hostile uploads
- Evidence: Rust Media performs size and limited file-signature checks but does not yet quarantine, malware scan, decode/re-encode, or implement ownership-aware media retrieval.
- Impact: valid-looking signatures do not prove a file is safe or structurally valid.
- Required before public uploads: quarantine, malware scanning, strict decode/re-encode, CPU/memory/time bounds, ownership metadata and authenticated delivery.

### Automated security workflow setup
- Added full-history Gitleaks, Go govulncheck, Rust cargo-audit, Trivy filesystem scanning, JavaScript CodeQL and Dependabot configuration to the two repositories.
- The first My PLUITS run confirmed the full-history Gitleaks scan passed. The Trivy job initially failed because the action tag was invalid; both workflows were updated to the verified `v0.36.0` tag. Recheck the reruns before treating the pipeline as green.
- Automated scanners are triage tools, not proof that no exploitable bug exists.

### High — Go dependency scan found three reachable vulnerability paths
- Evidence: `govulncheck` on the Go Core traced three advisories through the current dependency graph:
  - `GO-2026-6629` in `golang.org/x/text` before v0.41.0: crafted Nickname-profile input can panic.
  - `GO-2026-5970` in `golang.org/x/text` before v0.39.0: malformed UTF-8 can cause an infinite loop.
  - `GO-2026-5004` in `github.com/jackc/pgx/v5` before v5.9.2: SQL injection is possible under the non-default simple protocol with a dollar-quoted SQL literal and attacker-controlled placeholder text.
- Impact: the first two can be used for process-level denial of service when affected parser paths receive attacker-controlled input. The pgx advisory is conditional on use of its non-default simple protocol; the current database opener does not explicitly configure that mode, but the dependency still needed upgrading.
- Fix committed to `main`: pgx upgraded from v5.7.2 to v5.9.2 and x/text pinned to v0.41.0.
- Commit: `1b29acca39c3cfc36ae63f614a19f4b9d428ea5f`.
- Verification: the earlier scan correctly failed and exposed these issues. A new scan and the full Go test/build pipeline are running on the upgraded dependency graph; do not mark this finding closed until the scan passes.
- Advisory references: https://pkg.go.dev/vuln/GO-2026-6629 ; https://pkg.go.dev/vuln/GO-2026-5970 ; https://pkg.go.dev/vuln/GO-2026-5004.

## Controls observed in source

- Opaque cryptographically random access tokens; only token hashes are persisted.
- Protected API routes validate active account, unrevoked session, and expiry against PostgreSQL on each request.
- Password hashing uses Argon2id with bounded parameters and constant-time hash comparison.
- Strict JSON decoding rejects unknown fields and trailing JSON values.
- SQL statements use bound parameters; conversation message reads and receipts are scoped to active membership.
- CORS uses explicit configured origins and does not enable credential cookies.
- Security headers, request IDs, panic recovery, bounded request bodies, HTTP server timeouts, and rate limiting are present.
- Message payloads are stored as opaque ciphertext bytes; the server does not claim to provide end-to-end encryption unless client-side key management and cryptographic verification are independently implemented.
- Rust media upload uses a constant-time comparison for its internal bearer token, random UUID storage names, a file-size ceiling, and basic file-signature checks.

### High — Trivy identified a container hardening gap and older transitive crypto dependencies
- Evidence: Trivy filesystem scanning failed on the Go backend because `backend/Dockerfile` did not contain an explicit `USER` instruction, even though the final distroless stages used the `:nonroot` image variant. It also listed several CVEs in older `golang.org/x/crypto` SSH packages.
- Impact: explicit non-root identity improves defense in depth and makes the container policy verifiable. The SSH advisories were not reported by `govulncheck` as reachable from the current application call paths, but the older module version still expanded the vulnerable package surface.
- Fix committed to `main`: explicit `USER nonroot:nonroot` added to all final Go container targets; Go modules upgraded to pgx v5.13.0, x/crypto v0.59.0 and x/text v0.44.0.
- Commits: `abe6bd5fd193fa7ffa46eddd0e51c7b11c902df8`, `c1c7549517cf1102d2eb4b7353e78cfb89f42fcc`.
- Verification: on the subsequent backend CI run, Trivy passed after the non-root and dependency fixes; govulncheck, CodeQL, Gitleaks, Go unit/PostgreSQL integration tests, API build, migration build and Compose validation also passed. The hardened container build was still completing at the last check.

### Rust media dependency and build audit
- The Rust Media CI completed successfully after the streaming-upload change: `cargo audit`, Rust tests and release build all passed.
- Run: https://github.com/baguskristiansianturi/pluits/actions/runs/46261931817.
- This does not replace malware scanning or hostile-file parser testing; those remain production release blockers.

## Latest automated verification

On 29 November 2026, the backend security workflow for commit `9b11610b20806307a4649ad40b9b53ab5f3fdb` completed these security jobs successfully:
- Full-history Gitleaks scan.
- Go `govulncheck` dependency/symbol scan after upgrading `pgx` and `x/text`.
- Go CodeQL security-extended static analysis.

The Go unit/PostgreSQL integration tests, API build, migration build, Compose validation and hardened container builds all subsequently completed successfully in that run. The full backend CI run passed.

My PLUITS security workflow on commit `e33d91a21610df361528e62389b36ec13c82717c` completed successfully:
- Node media URL regression tests.
- Full-history Gitleaks.
- Trivy filesystem/configuration scan.
- JavaScript CodeQL.

The My PLUITS Pages deployment and Erlang workflow also completed successfully for that commit, including Erlang compilation/EUnit, Docker image build, WebSocket handshake and fail-closed invalid-token smoke test.

### Responsive browser smoke verification
- Added a Chromium-based Playwright viewport smoke test for 11 widths/heights spanning 320 px compact phones through 1280 px desktop/tablet layouts.
- The latest run passed with no horizontal overflow or page-level JavaScript errors at all 11 tested viewport sizes.
- This is a browser-layout smoke test only. It does not replace physical-device tests for iOS safe areas, Android keyboard/gesture insets, fold/unfold continuity, dynamic type, screen readers, battery, memory or native lifecycle.

### Final Go backend verification after dependency and container hardening
- Commit `c1c7549517cf1102d2eb4b7353e78cfb89f42fcc` completed Go unit/PostgreSQL integration tests, API and migration builds, Compose validation, hardened Docker target builds, govulncheck, CodeQL, Gitleaks and Trivy successfully.
- The Trivy failure from the earlier run was corrected by explicit non-root USER directives and updated patched dependency versions.
- The Rust media CI run completed `cargo audit`, tests and release build successfully after the bounded streaming-upload change.

## Required release gates

1. Keep repositories and deployment configuration private where intended; complete a full-history secret scan and rotate exposed credentials.
2. Add automated dependency vulnerability scanning (Go, Rust, Erlang) and secret scanning on every push and scheduled runs.
3. Add WebSocket expiry/revocation enforcement before enabling fanout or notifications.
4. Fix block-aware contact-request creation/acceptance with integration tests.
5. Isolate media service networking and complete malware/content validation and ownership-aware retrieval.
6. Run adversarial integration tests for cross-account access, UUID tampering, session revocation, rate-limit bypass, oversized/chunked uploads, replay/idempotency, and concurrent state changes.
7. Deploy only after TLS, backups, least-privilege database roles, secret rotation, monitoring/alerting, and restore drills are verified.

## CI status at audit time

The Go backend CI for the media-body and CORS regression tests completed successfully (run 46259394769). The next run, covering messaging read-rate limits and bounded contacts (run 46259488621), was still running when this report was updated. An earlier run failed because the new CORS test omitted a standard-library import; that test build issue was corrected and the succeeding run passed. The backend deploy workflow was skipped because production deployment is not enabled/configured. Neither state is evidence of a production deployment or a security certification.
