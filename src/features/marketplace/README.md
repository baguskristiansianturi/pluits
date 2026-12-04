# Marketplace Feature Modules

Marketplace homepage and product-detail behavior are split by ownership. This README is the entry point for the current frontend module map.

## Customer-facing modules

- `marketplace-home-page.js` — homepage composition, section assembly, search/filter state, and interactions.
- `marketplace-home.css` — homepage layout, hero, discovery shelves, promotional areas, and footer.
- `marketplace-category-discovery.js` / `marketplace-category-discovery.css` — isolated “Jelajah Lebih Jauh” taxonomy, subcategory rail, category cards, and expand/collapse interaction.
- `marketplace-product-card.js` / `marketplace-product-card.css` — product-card markup and its isolated responsive presentation. Card changes must stay in these files.
- `marketplace-catalog.js` — current catalog fixture source; store coordinates are not present in the current records.
- `marketplace-product-detail-page.js` / `marketplace-product-detail.css` — dedicated product detail page and its owned presentation.
- `marketplace-promo.css` — promotional band presentation only.

## Shared dependencies

- Icons are consumed from `src/design-system/icons.js`; reuse registered icon names rather than drawing or replacing icon artwork inside Marketplace.
- Location and distance calculations are owned by `src/services/location/marketplace-location-service.js`. This service contains no page markup or CSS.
- Feature CSS remains scoped to `.mp-home` or `.mpd-page`. Do not add Marketplace-specific rules to global styles.

## Distance data contract

- A browser location is requested only after the visitor taps the location control.
- Store coordinates are read from `product.storeLocation.latitude` and `product.storeLocation.longitude`.
- Distance is calculated with the Haversine formula and shared by product cards and product detail.
- Missing user or store coordinates produce the neutral state “Jarak belum tersedia”; do not use old static distance strings or guessed store coordinates.
- The current catalog has no store coordinate records. Accurate distance display therefore remains pending verified store-location data. Manual area selection and location persistence are not implemented in this pass.

## Change procedure

1. Change card structure in `marketplace-product-card.js`.
2. Change card appearance/responsive rules in `marketplace-product-card.css`.
3. Keep home composition in `marketplace-home-page.js` and `marketplace-home.css`.
4. Keep detail-only presentation in the product-detail pair.
5. Reuse the shared icon registry and distance service.
6. Run `npm test` and `npm run build`; verify the Pages workflow and perform mobile UAT separately.
