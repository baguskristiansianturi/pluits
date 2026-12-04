# Social Blog

Owner: Social Media domain. Route: `/blog/`.

## Module boundaries

- `blog-page.js`: private Blog workspace, setup, settings, article editor, and local draft/publish lifecycle.
- `blog-page.css`: styles for the private workspace and editor only.
- `templates/registry.js`: selects the public-facing Blog template by stable template ID.
- `templates/wix-natural/`: isolated implementation of the Wix Personal Blog (Natural) visual reference.
- Future Blog templates must live in their own directory under `templates/` and register through `registry.js`; do not add template-specific CSS to the workspace or global stylesheet.

## Current template

`WIX_PERSONAL_NATURAL` recreates the visual direction of Wix's Personal Blog (Natural) template (Wix template ID 5201): full-bleed photographic hero, overlaid site identity and navigation, natural neutral colors, expressive serif display typography paired with clean sans-serif interface text, and image-led story cards. Desktop uses a three-column story grid; tablet and mobile reflow to two and one full-width columns respectively.

The original Wix template is a visual reference only. Wix assets and proprietary runtime are not imported. PLUITS renders its own HTML/CSS and keeps articles in the existing browser-local storage flow.

## Data and behavior

- Public preview displays only articles with `publishedAt`.
- The first published story becomes the featured hero story; remaining stories appear in the responsive card grid.
- Selecting a story opens a reading view with the article cover and full text.
- Blog setup, settings, editor, and profile surfaces remain separate from the public-facing template.
- Drafts and publications remain device-local until the PLUITS-owned publishing API is implemented. Do not imply browser-local content is available to other users/devices.
