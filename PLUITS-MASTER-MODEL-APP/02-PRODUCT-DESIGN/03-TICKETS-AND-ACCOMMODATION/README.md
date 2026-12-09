# Tickets & Accommodation — Product Design

Status: **IN-DESIGN — Accommodation guest discovery/search slice implemented; listing, room inventory and booking remain blocked on approved domain data contracts.**

## Product direction

On 10 December 2026, the product owner directed PLUITS Accommodation to follow the breadth and completeness of the Airbnb guest journey, while retaining PLUITS identity, visual foundation, copy and assets. This is a functional reference, not a pixel-for-pixel or brand-asset copy.

Accommodation is a dedicated customer experience, separate from the general Marketplace product catalog and separate from merchant Store operations.

## Guest journey and page inventory

1. **Accommodation home** — destination search, check-in/check-out dates, guest count, accommodation-type discovery and curated inventory shelves.
2. **Search results** — search summary, available properties, price and relevance sorting, filters, map/list exploration, and date/guest adjustments.
3. **Property detail** — complete photo gallery/photo tour, property title and location, rating/review summary when supported by real data, host/property identity, description, rooms and spaces, amenities, accessibility, house rules, cancellation policy, location context, availability and transparent price breakdown.
4. **Room selection** — room types, occupancy, bed configuration, room-specific amenities, inclusions, per-night pricing, date availability, remaining inventory and selectable room quantity.
5. **Booking review** — stay dates, guest/room details, taxes and fees, discounts, cancellation terms, guest information and payment method.
6. **Booking result and trip detail** — confirmed/pending/failed state, booking reference, property contact and trip information, with cancellation/change policy actions.

## Search and discovery behavior

- Search accepts destination, city, neighborhood or landmark; dates; guest count; and accommodation type.
- Filters must be based on structured listing data: nightly price, property type, amenities, accessibility, rating with sample count, booking method, cancellation flexibility, and other approved listing attributes.
- Search results must only contain active, published, bookable listings whose availability matches the requested dates and occupancy.
- List and map views must use the same result set and filters.
- Empty, loading, error, unavailable and no-date-availability states must be distinct.
- Never fabricate property inventory, ratings, review counts, host verification, room availability or prices.

## Property and room detail

- Photos are primary. Group them by spaces/rooms where host-provided metadata exists.
- Room selection is a first-class step when a property exposes multiple room types; do not treat a property card as a directly bookable room.
- Each room option must state maximum occupancy, bed setup, inclusions, cancellation terms, quantity/availability and price for the selected stay dates.
- The booking summary must recalculate from authoritative server quotes. Client-side values are previews only.

## Booking and trust

- Support instant confirmation and host approval/request-to-book only when the listing's booking policy explicitly allows it.
- Revalidate availability, price, fees, policy and eligibility on the server before payment and final confirmation.
- Do not promise payment channels, refunds, escrow or split settlement until the shared PLUITS Payments policy and provider capabilities permit them.
- Keep guest, host, property and payment data behind first-party API authorization.

## Visual and interaction direction

- Use Airbnb as a reference for information architecture, search-first discovery, photo-led listing presentation, rich property detail, explicit room selection and a clear booking summary.
- Do not copy Airbnb logo, wordmark, proprietary images, text, or exact page artwork. Use PLUITS brand and the canonical design foundation.
- Mobile-first: search controls stack cleanly, type rails scroll horizontally, photo galleries support touch, and booking actions remain reachable without horizontal overflow.
- Use the shared PLUITS shell, tokens and registered icons. Accommodation styles stay inside `.pl-accommodation-page`.

## Current implementation boundary

- Runtime owner: `src/features/accommodation/`.
- Route: `/pluits/accommodation/`; search: `/pluits/accommodation/search/`.
- Implemented in this slice: accommodation landing/search UI, destination/date/guest inputs, date-order validation, accommodation-type navigation, empty search state, isolated styles, and direct route mounting.
- Not implemented: real property search service, property detail data, room inventory, price quote, booking, payment, host approval, and trip management.
- The current repository has no accommodation runtime module, no accommodation-specific backend migration/service, and no approved property/room inventory contract. The UI therefore must not display invented sample listings or enable a fake booking path.

## Acceptance criteria

- [x] Accommodation is a dedicated route and feature module, not a generic Jelajah query.
- [x] Search form accepts destination, dates and guest count with validation.
- [x] Accommodation type navigation preserves the search criteria.
- [x] Search empty state is explicit and user-readable.
- [x] Accommodation styles do not leak into sibling pages.
- [ ] Search results render only server-eligible, date-available properties.
- [ ] Detail page exposes complete property information and photo tour.
- [ ] Room options and availability are server-authoritative.
- [ ] Booking review and confirmation use a validated server quote and payment contract.
- [ ] Mobile and desktop UAT across home, results, detail, rooms and booking.
