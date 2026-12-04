# PLUITS Marketplace — Module Ownership & Isolation Map

This document is the working contract for anyone changing Marketplace UI, behavior, or styles. Read it before editing. The goal is to let each page and component evolve without accidental visual or functional regressions elsewhere.

## 1. Route and page ownership

| Route/page | Entry module | Page stylesheet | Main responsibility |
|---|---|---|---|
| Marketplace homepage | `marketplace-home-page.js` | `marketplace-home.css` + `marketplace-promo.css` | Homepage composition, hero, discovery, recommendations, product listing, footer, search/filter state |
| Product detail | `marketplace-product-detail-page.js` | `marketplace-product-detail.css` | Product gallery, product information/purchase panel, provider, tabs, reviews, related products |
| Category listing | `marketplace-category-page.js` | `marketplace-category-page.css` | Category intro, category navigation, category product grid |
| Cart | `marketplace-cart-page.js` | `marketplace-cart.css` | Cart rows, quantities, remove item, order summary |
| Store profile | `marketplace-store-page.js` | `marketplace-store-page.css` | Store identity, live preview, store product listing |
| Live room | `marketplace-live-room.js` | `marketplace-live-room.css` + `marketplace-live.css` | Live-room presentation and state |
| Shared Marketplace navbar | `marketplace-navbar.js` | `marketplace-navbar.css` | Brand/search/wishlist/cart header used by multiple Marketplace routes |
| Category discovery | `marketplace-category-discovery.js` | `marketplace-category-discovery.css` | “Jelajah Lebih Jauh”, category cards, subcategory rail and expand/collapse; currently rendered by product detail |

Route mounting is registered in `src/app/create-app.js`. Product detail is mounted through `mountWithNavigation('discover', ...)`, which appends the global bottom navigation from `src/design-system/page-shell.js`. Do not create a second bottom navigation inside a Marketplace page.

## 2. Page composition and section ownership

### Homepage — top to bottom

1. `mps-header`: shared Marketplace navbar. Owned by `marketplace-navbar.*`.
2. `mp-nav`: homepage-only secondary navigation. Owned by homepage module/CSS.
3. `mp-hero`: main promo/hero slider, image, copy, dots, swipe/timer behavior. Homepage-only.
4. `mp-discovery-strip`: location/distance context and explore action. Homepage-only; distance calculation is a shared service.
5. `mp-needs` / `mp-entry-track`: needs-based entry cards (hangout, food, wellness, activity, shopping). Homepage-only.
6. `mp-recommendations`: recommendation product grid. Uses the shared product-card renderer.
7. `mp-promo-band`: special-offer visual. Structure is in homepage markup; appearance is owned by `marketplace-promo.css`.
8. `#all-products`: sort controls, category rail, count, product grid, progressive loading. Uses the shared product-card renderer.
9. `mp-footer`: homepage directory/footer. Homepage-only.

Do not edit the homepage composition to change a detail-page section. Do not edit the shared card to change only hero, promo, or entry cards.

### Product detail — top to bottom

1. `mps-header`: shared Marketplace navbar.
2. `mpd-breadcrumb`: detail-only breadcrumb.
3. `mpd-product-overview`: gallery + product summary (category labels, title/share/wishlist, tagline, price, options/variants, facts, purchase actions).
4. `mpd-provider-section`: provider/store identity card and store link.
5. `mpd-product-information`: “Informasi Produk” heading and tabs (Deskripsi, Spesifikasi, Ulasan).
6. `mpd-info-section[data-detail-panel]`: active tab content. Keep each panel's content inside its matching panel; do not add duplicate section headings inside the panel.
7. `mpd-shelf`: related/similar product recommendations. Uses the shared product-card renderer.
8. `mp-category-discovery`: “Jelajah Lebih Jauh” category cards, below related products.
9. `mpd-footer`: detail page footer on layouts where it is shown. Mobile bottom navigation is supplied by the app shell, not this page.

For changes to detail-page section order, edit the composition in `marketplace-product-detail-page.js` and only the related `.mpd-*` rules in `marketplace-product-detail.css`. Category discovery internals belong in their own module/CSS pair.

## 3. Shared components and their actual reuse

### Product card — one shared card renderer today

- Markup/behavior: `marketplace-product-card.js` → `renderMarketplaceProductCard(product)`.
- Appearance: `marketplace-product-card.css`.
- Current consumers: homepage recommendations, homepage all-products grid, product detail related-product shelves, category listing.
- Card variants are selected by data/category modifiers: `.mp-card--fashion`, `.mp-card--electronics`, `.mp-card--food`, `.mp-card--service`, `.mp-card--general`.
- These are variants of the same card contract, not separate homepage/detail cards. A change to base `.mp-card`, image, title, wishlist, or price styling can affect every consumer above.
- If a future context truly needs a different card structure or interaction, create a separately named renderer and stylesheet (for example `renderMarketplaceRelatedCard`) rather than adding route-specific exceptions to the shared card. Do not duplicate the current card just for a different section heading or grid placement.

### Shared navbar

- Markup/behavior: `marketplace-navbar.js`.
- Appearance: `marketplace-navbar.css`.
- Used by homepage, detail, category, cart, store and live-room pages.
- Changes to `.mps-*` are shared changes. Test all routes, especially mobile search-open state and cart badge.

### Other shared building blocks

- Icons: `src/design-system/icons.js` via `renderIcon()`. Reuse registry icons; do not draw a second copy in page CSS.
- Design tokens: `src/design-system/tokens.css`. These are app-wide; Marketplace-specific values should remain local unless intentionally promoted to a documented global token.
- Global bottom navigation: `src/design-system/page-shell.js` and `page-shell.css`; app shell owns it.
- Product data: `marketplace-catalog.js` is the shared catalog source for homepage, detail, category and store experiences.
- Cart state: `src/services/store/marketplace-cart.js` is shared behavior; UI remains owned by the relevant page.
- Distance/location: `src/services/location/marketplace-location-service.js` is shared behavior; UI remains owned by the consuming page.
- Live state: `marketplace-live-state.js` is shared live-state behavior.

## 4. CSS isolation rules

1. Page-level CSS must be rooted in its page namespace: homepage `.mp-home`, detail `.mpd-page`, cart/category `.mpc-page` (note: category and cart currently share this page root and therefore require more specific child selectors), store `.mpsp-page`, live room `.mplr-page`.
2. Shared component CSS may use its component namespace only when that component is intentionally shared: `.mp-card`, `.mps-header`, `.mp-category-discovery`.
3. Never write broad selectors such as `img`, `button`, `h2`, `.card`, `.product`, or `footer` in a Marketplace stylesheet without a page/component root.
4. Do not put Marketplace rules in `src/styles/global.css`, `src/design-system/page-shell.css`, or global tokens unless the change is intentionally app-wide and reviewed for other features.
5. Avoid `!important` override appendages as a default fix. Edit the owning rule in place. If a one-off override is unavoidable, document why and keep it inside the correct page root and media query.
6. A shared stylesheet import means its rules are loaded by every consumer importing that component. Do not assume a file is “page-only” just because the current visual bug appears on one route.
7. Keep breakpoints aligned with the design-system contract: mobile <=767px, tablet 768–1023px, desktop >=1024px. Do not redefine shared shell geometry from a page stylesheet.

## 5. Change impact / blast-radius checklist

| If you change… | It can affect… | Required regression checks |
|---|---|---|
| `.mp-card` base, card renderer, product image, title, price, wishlist | Homepage recommendation + all-products, detail related shelves, category grid | All four consumers at mobile and desktop |
| `.mp-card--*` variant | Products in that category wherever the shared card is rendered | Matching category in homepage, detail shelf and category page |
| `.mps-*` navbar | Every Marketplace route | Home, detail, category, cart, store, live; search closed/open on mobile |
| `marketplace-catalog.js` | Home, detail, category, store, navbar suggestions, related products | Product count/data, product route resolution, category/store filtering |
| `marketplace-product-detail-page.js` composition | Detail section order, tab panels, wishlist/cart/share, provider, shelves, category discovery | Detail route desktop/mobile; verify tab switching and purchase actions |
| `marketplace-product-detail.css` | Detail page and any intentionally scoped category-discovery styles imported by detail | Detail page only plus category discovery at mobile |
| `marketplace-category-discovery.*` | “Jelajah Lebih Jauh” where that module is mounted | Detail bottom section, complete final card, expand/collapse |
| cart/location/live services | Multiple consumers, not just the current page | All listed consumers of that service |

Before editing, search for the class/function being changed and enumerate all imports/usages. If the class is shared, decide whether the request is global to all its consumers or requires a new contextual variant. Do not silently change a shared component to satisfy a single-page request.

## 6. Safe implementation workflow for every future task

1. Identify the exact route, section, component, and target viewport from the request.
2. Trace its renderer, stylesheet, imports, and all consumers (search class/function names across the repository).
3. Classify the target as page-owned, shared, or a shared component with a page-specific variant.
4. Record the expected blast radius before touching code.
5. Make the smallest change in the owning module. Prefer component props/modifiers or a new isolated component over cross-page CSS overrides.
6. Run the relevant tests, then `npm test` and `npm run build`.
7. Inspect the diff and confirm no unrelated files/sections changed.
8. Verify the GitHub Pages workflow reaches `success`.
9. Treat build/deploy success as code publication only—not proof of visual correctness. Verify the target route and all affected shared consumers on mobile and desktop.

## 7. Known isolation gaps to address in a controlled follow-up

- `marketplace-home-page.js` is a large composition module containing hero, needs, promo, recommendation, listing, footer and multiple interactions. Its sections are identifiable but not yet each extracted into their own renderer/controller.
- `marketplace-product-detail-page.js` owns many distinct areas in one large module. Gallery, summary/purchase, provider, tabs/reviews, related shelves and category discovery should eventually become small render/controller modules with explicit inputs.
- Cart and category pages currently both use `.mpc-page`; their CSS should be given distinct root namespaces in a separate, tested migration.
- Product card and navbar are genuinely shared today. They should stay shared until a verified design/behavior difference requires a separate component.
- Do not perform a mass file move or rename as the first step. First add ownership boundaries and regression coverage, then extract one component at a time while preserving existing public renderer functions and routes.

## 8. Current non-goals

This map documents and governs ownership; it does not authorize redesigning the UI, changing card dimensions, changing page order, or changing app-wide tokens. Any structural extraction must preserve the current rendered output and interactions before visual work proceeds.
