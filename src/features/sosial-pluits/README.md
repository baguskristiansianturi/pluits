# Sosial PLUITS — Runtime Domain

Sosial PLUITS adalah domain Social Media mandiri di dalam aplikasi PLUITS utama. Domain ini memiliki pengalaman Home, Discover, Profile, dan modul konten dengan ownership masing-masing.

## Modul konten
- `story/` — Story rail/preview dan kelak viewer, authoring, audience, expiry, serta lifecycle Story.
- `post/` — Post foto/video dan interaksi kartu. Home/Feed mengagregasi konten; tidak mengambil alih lifecycle modul sumber.
- `reels/` — eligibility video, media renderer, playback, dan viewer Reels.
- `blog/` — workspace/editor, draft/publish flow, template registry, dan template publik Blog.

Setiap modul memiliki komponen, styles, behavior/state, lifecycle cleanup, kontrak integrasi, dokumentasi, dan pengujian sendiri. Modul berkomunikasi melalui public exports, route, event, API, atau read model yang disetujui.

## Experience surfaces
- `home/` — Social Home dan Feed aggregator.
- `discover/` — Jelajah, Top 10, Kenalan Baru, kategori, dan autoplay lifecycle Jelajah.
- `live/` — preview Live.
- `social-pages.js` / `social-pages.css` — Profile, Messages entry point, Settings, dan experience pages sosial lainnya.
- `profile-*.js` — komponen profil.

## Shared foundation
`shared/platform-ui.js` adalah facade konsumsi komponen platform bersama. Implementasi kanonis logo, ikon, navbar, footer, page shell, token, dan responsive primitives tetap dimiliki `src/design-system/` dan `src/styles/`. Jangan menduplikasi atau memindahkan sumber kanonis ke dalam domain Social.

## CSS and runtime isolation
- Setiap modul wajib menggunakan root boundary miliknya sendiri; CSS tidak boleh menarget elemen generik, `:root`, `body`, host shell, atau sibling module.
- CSS import tetap masuk cascade dokumen; pemisahan folder saja bukan CSS isolation.
- Shared platform CSS hanya berubah melalui audit consumer dan regression checks.
- Mount function wajib mengembalikan cleanup yang menghentikan observer, listener, timer, dan media yang dimiliki modul.
- Migrasi folder ini mempertahankan desain dan behavior yang ada; tidak termasuk redesign.

## Validation
Jalankan `npm test` dan `npm run build`. Browser visual regression lintas ukuran layar tetap menjadi release gate. Deployment hanya dinyatakan berhasil setelah workflow GitHub Pages selesai sukses.
