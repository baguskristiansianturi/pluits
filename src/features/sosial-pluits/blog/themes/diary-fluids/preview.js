import './styles.css';

export function mountDiaryFluidsPreview({ root } = {}) {
  if (!root) return () => {};
  root.innerHTML = `
    <main class="diary-fluids-blog diary-fluids-preview-page">
      <div class="diary-fluids-site">
        <section class="diary-fluids-hero diary-fluids-preview-hero" aria-label="Pratinjau kerangka tema Diary Fluids">
          <div class="diary-fluids-hero-image diary-fluids-hero-image--fallback"></div>
          <div class="diary-fluids-hero-shade"></div>
          <div class="diary-fluids-profile">
            <div class="diary-fluids-avatar diary-fluids-preview-avatar" aria-label="Area foto profil kosong"><span class="diary-fluids-preview-avatar-mark">+</span></div>
            <span class="diary-fluids-preview-placeholder diary-fluids-preview-blog-name">Nama Blog</span>
            <span class="diary-fluids-preview-placeholder diary-fluids-preview-description">Deskripsi singkat blog akan tampil di sini.</span>
            <span class="diary-fluids-preview-byline">Oleh <span>Nama Penulis</span></span>
            <div class="diary-fluids-actions">
              <span><b>＋</b><small>Subscribe</small></span>
              <span><b>♧</b><small>Notifikasi</small></span>
              <span><b>↗</b><small>Bagikan</small></span>
            </div>
          </div>
        </section>
        <section class="diary-fluids-content diary-fluids-preview-content">
          <div class="diary-fluids-featured-section">
            <div class="diary-fluids-section-heading"><div><small>RUANG UNGGULAN</small><h2>Konten pilihan</h2></div><span>Geser untuk melihat</span></div>
            <div class="diary-fluids-carousel" aria-label="Kerangka carousel konten">
              <article class="diary-fluids-carousel-card"><span class="diary-fluids-carousel-image diary-fluids-preview-image"></span><span class="diary-fluids-carousel-copy"><small>KATEGORI</small><strong>Judul konten unggulan</strong><span>Ringkasan singkat</span></span></article>
              <article class="diary-fluids-carousel-card"><span class="diary-fluids-carousel-image diary-fluids-preview-image diary-fluids-preview-image--two"></span><span class="diary-fluids-carousel-copy"><small>KATEGORI</small><strong>Judul konten unggulan</strong><span>Ringkasan singkat</span></span></article>
              <article class="diary-fluids-carousel-card"><span class="diary-fluids-carousel-image diary-fluids-preview-image diary-fluids-preview-image--three"></span><span class="diary-fluids-carousel-copy"><small>KATEGORI</small><strong>Judul konten unggulan</strong><span>Ringkasan singkat</span></span></article>
            </div>
          </div>
          <section class="diary-fluids-latest">
            <div class="diary-fluids-section-heading"><div><small>ARSIP TULISAN</small><h2>Semua cerita</h2></div><span>Daftar artikel</span></div>
            <div class="diary-fluids-story-list">
              <article class="diary-fluids-story-card"><div class="diary-fluids-story-open"><span class="diary-fluids-story-image diary-fluids-preview-image"></span><span class="diary-fluids-story-copy"><time>TANGGAL PUBLIKASI</time><span class="diary-fluids-story-title">Judul artikel akan tampil di sini</span><span class="diary-fluids-story-excerpt">Ringkasan singkat artikel ditampilkan pada area ini.</span><span class="diary-fluids-story-more">Baca selengkapnya ↗</span></span></div></article>
              <article class="diary-fluids-story-card"><div class="diary-fluids-story-open"><span class="diary-fluids-story-image diary-fluids-preview-image diary-fluids-preview-image--two"></span><span class="diary-fluids-story-copy"><time>TANGGAL PUBLIKASI</time><span class="diary-fluids-story-title">Judul artikel akan tampil di sini</span><span class="diary-fluids-story-excerpt">Ringkasan singkat artikel ditampilkan pada area ini.</span><span class="diary-fluids-story-more">Baca selengkapnya ↗</span></span></div></article>
              <article class="diary-fluids-story-card"><div class="diary-fluids-story-open"><span class="diary-fluids-story-image diary-fluids-preview-image diary-fluids-preview-image--three"></span><span class="diary-fluids-story-copy"><time>TANGGAL PUBLIKASI</time><span class="diary-fluids-story-title">Judul artikel akan tampil di sini</span><span class="diary-fluids-story-excerpt">Ringkasan singkat artikel ditampilkan pada area ini.</span><span class="diary-fluids-story-more">Baca selengkapnya ↗</span></span></div></article>
            </div>
          </section>
          <footer class="diary-fluids-footer">
            <div class="diary-fluids-footer-brand"><strong>Nama Blog</strong><span>Deskripsi atau tagline blog</span></div>
            <nav class="diary-fluids-footer-menu" aria-label="Navigasi footer"><a href="#home">Beranda</a><a href="#unggulan">Unggulan</a><a href="#cerita">Semua cerita</a><a href="#penulis">Tentang penulis</a><a href="/pluits/">PLUITS</a></nav>
            <div class="diary-fluids-footer-credit"><span>Powered by</span><strong>PLUITS</strong><small>Tempat cerita menemukan pembacanya</small></div>
          </footer>
        </section>
      </div>
      <aside class="diary-fluids-preview-toolbar"><a href="/pluits/">← Kembali</a><span>PRATINJAU TEMA</span><strong>Diary Fluids</strong><small>Ini kerangka desain. Konten dan identitas diisi setelah tema digunakan.</small></aside>
    </main>`;
  return () => root.replaceChildren();
}
