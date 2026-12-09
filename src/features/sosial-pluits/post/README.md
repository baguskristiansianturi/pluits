# Post — Social PLUITS

Owner: Sosial PLUITS / Post.

- `social-post-card.js`: render kartu Post foto/video, fixtures yang sudah ada, dan interaksi kartu.
- `social-post-card.css`: presentasi kartu Post.
- Post mengonsumsi helper media dari modul Reels melalui import kontrak yang sudah ada; Post tidak memiliki playback lifecycle Reels.
- Social Home/Feed mengagregasi Post dan konten lain. Modul Post tidak mengambil alih draft, publish, expiry, atau lifecycle milik Story, Reels, dan Blog.

Perubahan visual/behavior hanya boleh menyentuh Post-owned files kecuali ada perubahan kontrak bersama yang telah diaudit.
