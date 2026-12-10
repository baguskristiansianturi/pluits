# Transportation — Application Modularization

ID: TRN-FRONTEND-MODULE-001
Status: FRONTEND PROTOTYPE IMPLEMENTED; BACKEND NOT CONNECTED

## Ownership

- Route key: transportation; path base: /transportation/.
- Route resolver: src/app/routes.js.
- Route registration and mount lifecycle: src/app/create-app.js.
- URL registry: src/config/paths.js.
- Page owner: src/features/transportation/transportation-page.js.
- Scoped styles: src/features/transportation/transportation-page.css.
- Jelajah category entry: src/features/sosial-pluits/discover/explore-discovery-header.js.
- Route coverage: tests/routes.test.js; feature behavior test: tests/features/transportation-route.test.js.

## Route contract

- /transportation/ — discovery and category overview.
- /transportation/search/?category=...&pickup=...&destination=...&start=...&end=...&time=...&people=... — results.
- /transportation/provider/:providerId/?... — provider/service detail.
- /transportation/checkout/:providerId/?... — scheduled checkout preview.

Query parameters are presentation/search state only. Never trust client-provided price, provider identity, availability, quote, or booking status.

## Current frontend state

The five provider records are local fixtures inside the feature module for visual and interaction prototyping. They are not production provider records. Sorting and category selection are client-side. Checkout validates required contact/schedule fields and recalculates an illustrative total in the browser; it does not send data, persist a booking, reserve inventory, or process payment.

## Future PLUITS-owned backend boundary

Create a transportation domain in the PLUITS Go API and PostgreSQL. Proposed entities: provider_profiles, provider_service_areas, vehicles, vehicle_features, service_products, service_rate_rules, availability_calendars, availability_blocks, booking_quotes, booking_holds, bookings, booking_status_events, cancellation_policies, provider_documents, and provider_reviews. Keep identity and provider permissions server-side. Store money as integer minor units/currency, use explicit timezone-aware service start/end timestamps, and retain quote snapshots on bookings.

Required API capabilities: search providers/services by service type, geospatial area, schedule interval, capacity, and price; fetch provider/service detail and terms; quote selected service using server-owned rates and current availability; create an expiring booking hold with idempotency key; provider accept/reject and booking state transitions; payment intent/status and refund integration only after payment architecture is approved; cancellation and audit history.

Availability must be rechecked atomically when creating a hold/booking to prevent double-booking. Provider acceptance and payment policy must be explicit per service. Do not create a frontend-only authorization boundary.

## Change isolation

Do not move transportation styles into global CSS or change shared tokens/shell to solve local layout issues. The only cross-module wiring is the new route key, route resolver, app mount, and Jelajah links. No accommodation or Marketplace source is changed.

## Validation and release

Run npm test and npm run build; test direct navigation to all nested routes and mobile viewport overflow. Inspect GitHub Actions Pages workflow after commits to main. Prototype completion is not production booking readiness; backend, provider onboarding, verified data, payment, cancellation, security, and end-to-end booking tests remain pending.