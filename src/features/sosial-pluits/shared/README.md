# Shared — Sosial PLUITS

Folder ini berisi facade dan kontrak lintas modul Social Media, bukan salinan design system.

- Platform logo, icon registry, navbar, footer, page shell, tokens, typography, breakpoints, dan primitives tetap canonical di `src/design-system/` serta `src/styles/`.
- Modul Story, Post, Reels, Blog, dan experience surfaces dapat mengonsumsi fondasi melalui facade publik.
- Jangan letakkan CSS halaman atau lifecycle fitur ke shared.
- Setiap penambahan shared API wajib mencatat consumer dan regression coverage.
