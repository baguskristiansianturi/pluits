# Discover — Isolated Page and Section Ownership

Jelajah is a page surface owned by Social Media. The page composes independent sections; it does not own their internal ranking, card rendering, distance control, or section-specific CSS.

## Runtime ownership

- `discover-page.js` — page composition, existing Social shell handoff, query-mode scroll, and page cleanup.
- `top-ten/top-ten-grid.js` — current Top Ten grid data preparation, existing preview scoring/order, six-card zigzag rendering, tile viewer, Feed-card reuse, and Top Ten video autoplay lifecycle.
- `top-ten/top-ten-grid.css` — Top Ten grid, tile, viewer, and responsive geometry. Every selector is scoped below `.social-discover-top-ten`.
- `people/new-people-section.js` — Kenalan Baru cards, profile links, distance preview control, and its listener cleanup.
- `people/new-people-section.css` — people-section presentation. Every selector is scoped below `.social-discover-people`.
- `categories/discover-categories-section.js` — Jelajahi lainnya category section.
- `categories/discover-categories-section.css` — category presentation. Every selector is scoped below `.social-discover-categories`.

## Shared contracts deliberately retained

- The existing Social page shell/header/footer/bottom navigation are provided by the existing Social shell renderer. Discover does not clone or redefine them.
- Existing platform tokens, icon registry, page-shell styles, and global reset remain unchanged.
- The Top Ten viewer reuses the Feed post-card renderer and interaction controller; it does not fork Feed behavior.
- The six-card zigzag geometry, media type labels, image/video rendering, viewer behavior, and current item ordering are retained by this extraction.

## Boundaries and change rules

1. A change to Top Ten composition, ordering presentation, tile geometry, or viewer behavior belongs only in `top-ten/`.
2. A change to Kenalan Baru cards, profile links, distance selection, or responsive layout belongs only in `people/`.
3. A change to Jelajahi lainnya categories belongs only in `categories/`.
4. Page-level order, page query handling, and section mounting belong in `discover-page.js`.
5. Keep CSS selectors under the owning section root. Do not add Discover selectors to `social-pages.css`, global CSS, or the shared mobile layout contract.
6. Do not change the Social shell or sibling page modules to fix a Discover-only issue. If a shared contract truly needs changing, map all consumers and add sibling-route regression coverage first.

## Ranking status

The existing preview score and prototype content assembly were moved without changing their calculation. This is not the final fair-popularity algorithm. The separately maintained Top 10 algorithm discussion and its proposed weights/time windows remain undecided until explicitly approved.

## Verification boundary

Automated source tests and the production build must pass. Browser visual regression on mobile/tablet/desktop and founder UAT remain separate checks. This module extraction does not claim the entire Social Media domain or all Social pages are fully isolated.
