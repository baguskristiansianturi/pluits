# Tickets & Accommodation — Application Modularization

Status: **IN-DESIGN — frontend guest discovery/search route isolated; backend and booking contracts not yet implemented.**

## Ownership boundaries

- Frontend feature owner: `src/features/accommodation/`.
- Route registry: `src/config/paths.js`.
- Route matching: `src/app/routes.js`.
- Route mounting: `src/app/create-app.js`.
- Page-scoped styles: `src/features/accommodation/accommodation-page.css`.
- Shared visual dependencies: `src/design-system/tokens.css`, `icons.js`, `page-shell.js`, and `page-shell.css`.
- General Marketplace product catalog, product cards, Store and Restaurant & Café remain separate owners. Do not reuse their product/stock model as accommodation inventory.

## Planned frontend modules

- `accommodation-page.js`: route-level composition and guest navigation.
- `accommodation-search.js`: destination/date/guest state, filters, sorting and URL serialization.
- `accommodation-results.js`: eligible listing results and list/map presentation.
- `accommodation-property-detail.js`: property overview, photo tour, amenities, location, host, policies and reviews.
- `accommodation-room-selector.js`: room type and date-specific availability selection.
- `accommodation-booking.js`: server quote, guest details, review, payment handoff and booking result.
- Each module must have a matching scoped stylesheet only when it owns visual presentation; keep shared styles in the design system.

The initial implementation currently composes home and search states in `accommodation-page.js`. Split the file only when the actual data contracts and flows are ready; avoid speculative abstraction.

## Planned first-party backend domains

1. Property and host profile, publication/moderation state.
2. Property spaces, photos/media, amenities, accessibility and house rules.
3. Room types, occupancy, bed configuration, room-level amenities and inclusions.
4. Availability calendar, inventory holds, minimum/maximum stay and booking cut-off.
5. Rate plans, nightly pricing, taxes, fees, discounts and cancellation terms.
6. Search/query service and ranking inputs.
7. Booking quote, reservation, payment intent/result, host approval and lifecycle events.
8. Guest/host messaging and trip support, subject to approved communication contracts.

## Critical data and security rules

- Search results must be filtered by publication state, service area, requested dates, occupancy, booking rules and available inventory.
- A room is not bookable merely because its parent property is published.
- Prevent double booking through transactional inventory holds/locking and expiry; revalidate before confirmation.
- The server owns price calculation, taxes/fees, cancellation eligibility, payment state and booking confirmation. Never trust client totals.
- Do not invent ratings, reviews, host badges, inventory or availability.
- Guest personal data and payment references require server-side authorization, audit logging and retention rules.
- Payment integration follows the shared PLUITS Payments policy. Do not add a third-party backend/database SDK or provider-specific schema.

## API contracts required before real listing and booking UI

- Search request/response with destination resolution, dates, guest occupancy, filters, pagination and optional map bounds.
- Property detail response with stable property ID, host identity, media, structured amenities, policies, location and reviews.
- Availability query and room inventory response keyed by property, dates and occupancy.
- Quote endpoint returning an immutable quote ID, itemized price, taxes/fees, discounts, currency and expiry.
- Reservation create/confirm endpoints with idempotency, concurrency handling, payment state and host approval policy.
- Booking read/change/cancel endpoints with authorization and policy enforcement.

## Current implementation and release gate

- Dedicated public accommodation route and isolated UI module exist.
- Search controls currently serialize user criteria to the URL; they do not claim to query live property inventory.
- No accommodation backend schema/service, inventory source, quote endpoint or booking/payment implementation was found in the current repository audit.
- Detail, room and checkout paths must remain unavailable until a real property and inventory source is approved and integrated. Do not ship seeded or synthetic listings as production inventory.
- Required next gate: approve domain model and first-party API contracts, implement PostgreSQL migrations/Go services with concurrency and authorization tests, then connect the results/detail/rooms/booking modules.
