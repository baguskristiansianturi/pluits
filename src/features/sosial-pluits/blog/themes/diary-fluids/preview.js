import './styles.css';

export function mountDiaryFluidsPreview({ root } = {}) {
  if (!root) return () => {};
  const stories = [
    { title: 'Menemukan jeda di antara kesibukan', category: 'JURNAL HARIAN', date: '12 DESEMBER 2026', excerpt: 'Tentang memberi ruang untuk bernapas, memperhatikan hal-hal kecil, dan kembali mendengar diri sendiri.', image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1100&auto=format&fit=crop&q=85' },
    { title: 'Pagi yang selalu punya cerita', category: 'KESEHARIAN', date: '08 DESEMBER 2026', excerpt: 'Secangkir kopi, cahaya yang masuk dari jendela, dan awal hari yang tidak perlu terburu-buru.', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&auto=format&fit=crop&q=85' },
    { title: 'Catatan kecil dari sebuah perjalanan', category: 'PERJALANAN', date: '02 DESEMBER 2026', excerpt: 'Menyimpan potongan perjalanan yang mungkin terlihat sederhana, tetapi selalu ingin dikenang.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&auto=format&fit=crop&q=85' },
    { title: 'Merawat ruang untuk bertumbuh', category: 'REFLEKSI', date: '26 NOVEMBER 2026', excerpt: 'Belajar menerima proses dan merayakan kemajuan kecil yang sering luput dari perhatian.', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&auto=format&fit=crop&q=85' }
  ];
  root.innerHTML = `
    <main class="diary-fluids-blog diary-fluids-preview-page">
      <div class="diary-fluids-site">
        <section class="diary-fluids-hero diary-fluids-preview-hero" aria-label="Diary Fluids blog theme">
          <img class="diary-fluids-hero-image" src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=2000&auto=format&fit=crop&q=90" alt="">
          <div class="diary-fluids-hero-shade"></div>
          <header class="diary-fluids-header">
            <a class="diary-fluids-brand" href="#home"><span class="diary-fluids-brand-name">DIARY FLUIDS</span></a>
            <nav class="diary-fluids-nav"><a href="#featured">Unggulan</a><a href="#stories">Cerita</a><a href="#about">Tentang</a></nav>
            <div class="diary-fluids-follow-actions"><button class="diary-fluids-subscribe" type="button">＋ Subscribe</button><button class="diary-fluids-bell" type="button" aria-label="Notifikasi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg></button><button class="diary-fluids-bell diary-fluids-share" type="button" aria-label="Bagikan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7"/></svg></button></div>
          </header>
          <div class="diary-fluids-profile">
            <div class="diary-fluids-avatar"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=85" alt="Profil penulis"></div>
            <span class="diary-fluids-preview-eyebrow">A PERSONAL JOURNAL</span>
            <h1>Diary Fluids</h1>
            <p class="diary-fluids-description">Ruang untuk cerita, perjalanan, dan hal-hal sederhana yang membuat hidup terasa lebih berarti.</p>
            <span class="diary-fluids-byline">Sebuah jurnal personal · Lifestyle & Stories</span>
            <div class="diary-fluids-preview-social"><span>♡ &nbsp; 1.2k pembaca</span><span>•</span><span>Terbit setiap minggu</span></div>
          </div>
          <a class="diary-fluids-scroll-cue" href="#featured">SCROLL TO EXPLORE <span>↓</span></a>
        </section>
        <main class="diary-fluids-content diary-fluids-preview-content">
          <section class="diary-fluids-featured-section" id="featured">
            <div class="diary-fluids-section-heading"><div><small>CURATED STORIES</small><h2>Stories worth keeping.</h2></div><span>Geser untuk menjelajah</span></div>
            <div class="diary-fluids-carousel">
              ${stories.slice(0,3).map((s,n)=>`<article class="diary-fluids-carousel-card"><img class="diary-fluids-carousel-image" src="${s.image}" alt=""><span class="diary-fluids-carousel-copy"><small>${s.category}</small><strong>${s.title}</strong><span>Read story ↗</span></span></article>`).join('')}
            </div>
          </section>
          <section class="diary-fluids-latest" id="stories">
            <div class="diary-fluids-section-heading"><div><small>THE JOURNAL</small><h2>Latest stories</h2></div><span>04 tulisan</span></div>
            <div class="diary-fluids-story-list">
              ${stories.map((s,n)=>`<article class="diary-fluids-story-card"><div class="diary-fluids-story-open"><img class="diary-fluids-story-image" src="${s.image}" alt=""><span class="diary-fluids-story-copy"><time>${s.date} · ${s.category}</time><span class="diary-fluids-story-title">${s.title}</span><span class="diary-fluids-story-excerpt">${s.excerpt}</span><span class="diary-fluids-story-more">Baca artikel <span>↗</span></span></span></div><div class="diary-fluids-related"><span>SELanjutnya UNTUK ANDA</span><a href="#stories">${stories[(n+1)%stories.length].title} <b>→</b></a></div></article>`).join('')}
            </div>
          </section>
          <section class="diary-fluids-preview-about" id="about"><span>ABOUT THIS JOURNAL</span><h2>A little space for everything that matters.</h2><p>Diary Fluids menghadirkan pengalaman membaca yang tenang, hangat, dan personal. Setiap cerita punya ruangnya sendiri.</p></section>
          <footer class="diary-fluids-footer"><div class="diary-fluids-footer-brand"><strong>Diary Fluids</strong><span>A personal journal of everyday stories.</span></div><nav class="diary-fluids-footer-menu"><a href="#home">Home</a><a href="#featured">Featured</a><a href="#stories">Journal</a><a href="#about">About</a></nav><div class="diary-fluids-footer-credit"><span>Made for stories</span><strong>PLUITS</strong><small>© 2026 Diary Fluids</small></div></footer>
        </main>
      </div>
      <aside class="diary-fluids-preview-toolbar"><a href="/pluits/">← Kembali ke PLUITS</a><span>PREVIEW TEMPLATE</span><strong>Diary Fluids</strong><small>Contoh tampilan tema. Identitas dan artikel dapat disesuaikan saat digunakan.</small></aside>
    </main>`;
  return () => root.replaceChildren();
}
