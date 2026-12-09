import './styles.css';

export function mountWixNaturalTemplate({ root, blogProfile, published, author, authorUsername, escapeHtml, formatDate, routeHref, renderArticleBody }) {
  if (!root) return () => {};
  const stories = Array.isArray(published) ? published : [];
  const blogName = escapeHtml(blogProfile?.name || 'Blog pribadi');
  const description = escapeHtml(blogProfile?.description || 'Cerita, pengalaman, dan hal-hal kecil yang ingin dibagikan.');
  const username = escapeHtml(authorUsername || '');
  const authorName = escapeHtml(author || 'Penulis PLUITS');
  const heroImage = blogProfile?.heroImage || stories[0]?.coverImage || '';
  const heroMarkup = heroImage
    ? '<img class="wix-natural-hero-image" src="' + heroImage + '" alt="" fetchpriority="high">'
    : '<div class="wix-natural-hero-image wix-natural-hero-image--fallback" aria-hidden="true"></div>';
  const display = blogProfile?.identityDisplay || 'logo-name';
  const logo = blogProfile?.logoImage || '';
  const brand = ((display !== 'name' && logo) ? '<img class="wix-natural-brand-logo" src="' + logo + '" alt="' + (display === 'logo' ? 'Logo Blog' : blogName) + '">' : '')
    + (display !== 'logo' || !logo ? '<span class="wix-natural-brand-name">' + blogName + '</span>' : '');
  const storyCard = (story, index) => '<article class="wix-natural-story-card">'
    + '<button type="button" class="wix-natural-story-open" data-natural-open="' + index + '" aria-label="Baca cerita: ' + escapeHtml(story.title || 'Tanpa judul') + '">'
    + (story.coverImage ? '<img class="wix-natural-story-image" src="' + story.coverImage + '" alt="' + escapeHtml(story.title || 'Foto cerita') + '" loading="lazy">' : '<span class="wix-natural-story-image wix-natural-story-image--fallback" aria-hidden="true"></span>')
    + '<span class="wix-natural-story-copy"><time datetime="' + escapeHtml(story.publishedAt || '') + '">' + escapeHtml(formatDate(story.publishedAt)) + '</time>'
    + '<span class="wix-natural-story-title">' + escapeHtml(story.title || 'Cerita tanpa judul') + '</span>'
    + (story.excerpt ? '<span class="wix-natural-story-excerpt">' + escapeHtml(story.excerpt) + '</span>' : '')
    + '<span class="wix-natural-story-more">Baca cerita <span aria-hidden="true">↗</span></span></span></button></article>';
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface wix-natural-blog">'
    + '<div class="wix-natural-site" data-natural-site>'
    + '<section class="wix-natural-hero" id="home" aria-label="Blog ' + blogName + '">'
    + heroMarkup
    + '<div class="wix-natural-hero-shade"></div>'
    + '<header class="wix-natural-header"><a class="wix-natural-brand" href="#home">' + brand + '</a>'
    + '<div class="wix-natural-follow-actions"><button type="button" class="wix-natural-subscribe" data-natural-subscribe aria-pressed="false">Subscribe</button><button type="button" class="wix-natural-bell" data-natural-bell aria-label="Aktifkan notifikasi" aria-pressed="false">🔔</button></div>'
    + '<nav class="wix-natural-nav" id="wix-natural-desktop-nav" aria-label="Navigasi Blog"><a href="#home">Beranda</a><a href="#stories">Cerita</a><a href="#about">Tentang</a></nav>'
    + '<button type="button" class="wix-natural-menu-toggle" aria-label="Buka menu" aria-expanded="false" aria-controls="wix-natural-mobile-nav" data-natural-menu-toggle><span></span><span></span><span></span></button>'
    + '<nav class="wix-natural-mobile-nav" id="wix-natural-mobile-nav" aria-label="Navigasi Blog" hidden><a href="#home">Beranda</a><a href="#stories">Cerita</a><a href="#about">Tentang</a><a href="' + routeHref('profile') + '">Profil penulis ↗</a></nav>'
    + '<a class="wix-natural-author-link" href="' + routeHref('profile') + '">Profil penulis <span aria-hidden="true">↗</span></a></header>'
    + '<a class="wix-natural-scroll-cue" href="#stories">Jelajahi cerita <span aria-hidden="true">↓</span></a></section>'
    + '<main class="wix-natural-content">'
    + '<section class="wix-natural-about" id="about"><div><span class="wix-natural-section-kicker">SELAMAT DATANG</span><h2>' + blogName + '</h2></div><div><p>' + description + '</p><span class="wix-natural-byline">Ditulis oleh ' + authorName + (username ? ' · @' + username : '') + '</span></div></section>'
    + '<section class="wix-natural-stories" id="stories"><div class="wix-natural-stories-heading"><div><span class="wix-natural-section-kicker">DARI JURNAL</span><h2>Cerita pilihan</h2></div><span>' + String(stories.length).padStart(2,'0') + ' cerita</span></div>'
    + (stories.length ? '<button type="button" class="wix-natural-featured" data-natural-open="0"><span class="wix-natural-featured-image">' + (stories[0].coverImage ? '<img src="' + stories[0].coverImage + '" alt="" loading="lazy">' : '') + '</span><span class="wix-natural-featured-copy"><span class="wix-natural-featured-meta">' + escapeHtml(stories[0].category || 'CERITA') + ' · ' + escapeHtml(formatDate(stories[0].publishedAt)) + '</span><span class="wix-natural-featured-title">' + escapeHtml(stories[0].title || 'Cerita tanpa judul') + '</span>' + (stories[0].excerpt ? '<span class="wix-natural-featured-excerpt">' + escapeHtml(stories[0].excerpt) + '</span>' : '') + '<span class="wix-natural-story-more">Baca cerita <span aria-hidden="true">↗</span></span></span></button>'
      + (stories.length > 1 ? '<div class="wix-natural-more-heading"><h3>Jelajahi tulisan lainnya</h3><span>' + String(stories.length-1).padStart(2,'0') + ' tulisan</span></div><div class="wix-natural-story-grid">' + stories.slice(1).map((story,index)=>storyCard(story,index+1)).join('') + '</div>' : '')
      : '<div class="wix-natural-empty"><span class="wix-natural-empty-art" aria-hidden="true">✳</span><h3>Ruang cerita yang baru dimulai.</h3><p>Tulisan pertama akan hadir di sini. Nantikan kisah dan pengalaman dari penulis.</p></div>')
    + '</section><footer class="wix-natural-footer"><a href="#home">' + blogName + '</a><span>Bagian dari PLUITS</span><a href="' + routeHref('profile') + '">Kembali ke profil ↗</a></footer></main></div>'
    + '<section class="wix-natural-reader" data-natural-reader hidden><div class="wix-natural-reader-top"><button type="button" data-natural-back>← Kembali ke cerita</button><a href="' + routeHref('profile') + '">Profil penulis ↗</a></div><article data-natural-reader-content></article></section></div>';

  const blogId=String(blogProfile?.id||blogProfile?.username||'blog');
  const subscribeKey='pluits:blog-subscriptions:v1';
  const bellKey='pluits:blog-notification-settings:v1';
  const readIds=key=>{try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value:[];}catch{return [];}};
  const subscribed=readIds(subscribeKey).includes(blogId);
  const bellOn=readIds(bellKey).includes(blogId);
  const subscribeButton=root.querySelector('[data-natural-subscribe]');
  const bellButton=root.querySelector('[data-natural-bell]');
  if(subscribeButton){subscribeButton.textContent=subscribed?'Mengikuti':'Subscribe';subscribeButton.classList.toggle('is-active',subscribed);subscribeButton.setAttribute('aria-pressed',String(subscribed));}
  if(bellButton){bellButton.classList.toggle('is-active',bellOn);bellButton.setAttribute('aria-pressed',String(bellOn));bellButton.setAttribute('aria-label',bellOn?'Matikan notifikasi':'Aktifkan notifikasi');}
  root.addEventListener('click', event => {
    const subscribe=event.target.closest('[data-natural-subscribe]');
    if(subscribe){const ids=readIds(subscribeKey);const active=ids.includes(blogId);const next=active?ids.filter(id=>id!==blogId):[...ids,blogId];try{localStorage.setItem(subscribeKey,JSON.stringify(next));subscribe.textContent=active?'Subscribe':'Mengikuti';subscribe.classList.toggle('is-active',!active);subscribe.setAttribute('aria-pressed',String(!active));}catch{}return;}
    const bell=event.target.closest('[data-natural-bell]');
    if(bell){const ids=readIds(bellKey);const active=ids.includes(blogId);const next=active?ids.filter(id=>id!==blogId):[...ids,blogId];try{localStorage.setItem(bellKey,JSON.stringify(next));bell.classList.toggle('is-active',!active);bell.setAttribute('aria-pressed',String(!active));bell.setAttribute('aria-label',active?'Aktifkan notifikasi':'Matikan notifikasi');}catch{}return;}
    const menuToggle = event.target.closest('[data-natural-menu-toggle]');
    if (menuToggle) {
      const menu = root.querySelector('[data-natural-mobile-nav]');
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menuToggle.setAttribute('aria-label', expanded ? 'Buka menu' : 'Tutup menu');
      menu.hidden = expanded;
      return;
    }
    const mobileNavLink = event.target.closest('.wix-natural-mobile-nav a');
    if (mobileNavLink) {
      const menu = root.querySelector('[data-natural-mobile-nav]');
      const toggle = root.querySelector('[data-natural-menu-toggle]');
      if (menu) menu.hidden = true;
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Buka menu');
      }
      return;
    }
    const open = event.target.closest('[data-natural-open]');
    if (open) {
      const story = stories[Number(open.dataset.naturalOpen)];
      if (!story) return;
      const reader = root.querySelector('[data-natural-reader]');
      const site = root.querySelector('[data-natural-site]');
      const content = root.querySelector('[data-natural-reader-content]');
      const articleBody = typeof renderArticleBody === 'function'
        ? renderArticleBody(story.body || '')
        : String(story.body || '').split(/\n{2,}/).map(paragraph=>'<p>' + escapeHtml(paragraph).replace(/\n/g,'<br>') + '</p>').join('');
      content.innerHTML = '<header class="wix-natural-article-head"><span class="wix-natural-section-kicker">' + escapeHtml(story.category || 'Cerita') + ' · ' + escapeHtml(formatDate(story.publishedAt)) + '</span><h1>' + escapeHtml(story.title || 'Cerita') + '</h1>'
        + (story.excerpt ? '<p>' + escapeHtml(story.excerpt) + '</p>' : '')
        + '<span class="wix-natural-byline">Ditulis oleh ' + authorName + '</span></header>'
        + (story.coverImage ? '<img class="wix-natural-article-cover" src="' + escapeHtml(story.coverImage) + '" alt="' + escapeHtml(story.title || 'Foto cerita') + '">' : '')
        + '<div class="wix-natural-article-copy">' + articleBody + '</div>';
      const articleCopy = content.querySelector('.wix-natural-article-copy');
      if (articleCopy && story.fontFamily) articleCopy.style.fontFamily = '"' + String(story.fontFamily).replace(/["\\]/g,'') + '",sans-serif';
      site.hidden = true;
      reader.hidden = false;
      const previewScroller = root.closest('[data-phone-scroll]');
      if (previewScroller) previewScroller.scrollTop = 0;
      else window.scrollTo(0,0);
      return;
    }
    if (event.target.closest('[data-natural-back]')) {
      root.querySelector('[data-natural-reader]').hidden = true;
      root.querySelector('[data-natural-site]').hidden = false;
      const previewScroller = root.closest('[data-phone-scroll]');
      if (previewScroller) previewScroller.scrollTop = 0;
      else window.scrollTo(0,0);
    }
  });
  const requestedArticleId = new URLSearchParams(window.location.search).get('article');
  if (requestedArticleId) {
    const requestedIndex = stories.findIndex(story => String(story.id || '') === requestedArticleId);
    if (requestedIndex >= 0) root.querySelector('[data-natural-open="' + requestedIndex + '"]')?.click();
  }
  return () => root.replaceChildren();
}
