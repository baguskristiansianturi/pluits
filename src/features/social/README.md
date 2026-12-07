# Social Media Runtime

Social Media is an independently owned product domain inside PLUITS. Its pages, components, state, behavior and feature CSS live under this directory. External domains are reached only through explicit user-initiated interactions or documented public contracts. Sibling domains may be opened only through documented user-initiated interactions or public integration contracts.

## Runtime ownership
- `home/`: Social Home composition, its page CSS, product specification and active carousel inventory.
- `feed/`: Feed post-card rendering, demo fixtures and social post interactions. Feed aggregates approved content; it does not own Blog/Reels/Stories/Live publishing lifecycles.
- `blog/`: standalone Blog route and Blog-owned page/CSS. Current articles are frontend preview fixtures only.
- `stories/`: Stories rail renderer and its own stylesheet; story lifecycle remains preview-only.
- `live/`: Live preview renderer and its own stylesheet; broadcast/session lifecycle is not active.
- `reels/`: short-video classification and media renderer/CSS consumed by Feed; authoring/transcoding/publishing lifecycle is not active.
- `discover/`: isolated Jelajah page composition with independently owned Top 10, Kenalan Baru, and category sections; each section owns its scoped CSS and lifecycle.
- `social-pages.js` / `social-pages.css`: remaining Messages, Profile and Settings surfaces. Their further page-level decomposition and CSS isolation remain tracked work.

## Platform contracts
Only approved shared primitives may be imported from `src/design-system/`: brand/page shell, icon registry, tokens, accessibility primitives and documented layout contracts. Do not import sibling feature CSS or private runtime modules. Keep feature selectors inside each page/module root; no sibling DOM, state, storage or lifecycle access.

## Validation and status
Run `npm test` and `npm run build`. Browser visual regression across mobile/tablet/desktop remains a separate release gate. See the canonical Social Media model and runtime audit under `PLUITS-MASTER-MODEL-APP/01-ECOSYSTEM-MODELS/01-SOCIAL-MEDIA/`.

## Profile Koin & Digital Wallet preview
- `profile-wallet-preview.js` owns the owner-only Koin top-up preview, in-memory transaction history, and locked Digital Wallet entry.
- The module is mounted only for the current user's own profile (including the guest personal-profile setup preview); public/other-user profile rendering must pass `isOwnProfile: false`.
- Its presentation is scoped under `.social-profile-wallet` in `social-pages.css`.
- Product behavior: `PLUITS-MASTER-MODEL-APP/02-PRODUCT-DESIGN/06-DIGITAL-WALLET/WALLET-GIFT-PROFILE-PREVIEW-001.md`.

## CSS ownership progress
Social Home now retains only active Social-owned selectors and shared interaction primitives. Obsolete product, merchant, local-service, feature, calendar, old story, old Live and Blog-demo style rules have been removed from the Home stylesheet. Stories, Live and Reels now import their own stylesheets. Full root namespace cleanup and browser verification remain open.
