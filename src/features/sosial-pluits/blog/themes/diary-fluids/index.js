import './styles.css';

export function mountDiaryFluidsTemplate({ root, blogProfile, layoutConfig = {}, published, author, authorUsername, escapeHtml, formatDate, routeHref, renderArticleBody }) {
  if (!root) return () => {};
  const stories = Array.isArray(published) ? published : [];
  const blogName = escapeHtml(blogProfile?.name || 'Blog pribadi');
  const description = escapeHtml(blogProfile?.description || 'Cerita, pengalaman, dan hal-hal kecil yang ingin dibagikan.');
  const username = escapeHtml(authorUsername || '');
  const authorName = escapeHtml(author || 'Penulis PLUITS');
  const heroImage = blogProfile?.heroImage || stories[0]?.coverImage || '';
  const heroMarkup = heroImage
    ? '<img class="diary-fluids-hero-image" src="' + heroImage + '" alt="" fetchpriority="high">'
    : '<div class="diary-fluids-hero-image diary-fluids-hero-image--fallback" aria-hidden="true"></div>';
  const display = blogProfile?.identityDisplay || 'logo-name';
  const logo = blogProfile?.logoImage || '';
  const brand = ((display !== 'name' && logo) ? '<img class="diary-fluids-brand-logo" src="' + logo + '" alt="' + (display === 'logo' ? 'Logo Blog' : blogName) + '">' : '')
    + (display !== 'logo' || !logo ? '<span class="diary-fluids-brand-name">' + blogName + '</span>' : '');
  const storyCard = (story, index) => '<article class="diary-fluids-story-card">'
    + '<button type="button" class="diary-fluids-story-open" data-natural-open="' + index + '" aria-label="Baca cerita: ' + escapeHtml(story.title || 'Tanpa judul') + '">'
    + (story.coverImage ? '<img class="diary-fluids-story-image" src="' + story.coverImage + '" alt="' + escapeHtml(story.title || 'Foto cerita') + '" loading="lazy">' : '<span class="diary-fluids-story-image diary-fluids-story-image--fallback" aria-hidden="true"></span>')
    + '<span class="diary-fluids-story-copy"><time datetime="' + escapeHtml(story.publishedAt || '') + '">' + escapeHtml(formatDate(story.publishedAt)) + '</time>'
    + '<span class="diary-fluids-story-title">' + escapeHtml(story.title || 'Cerita tanpa judul') + '</span>'
    + (story.excerpt ? '<span class="diary-fluids-story-excerpt">' + escapeHtml(story.excerpt) + '</span>' : '')
    + '<span class="diary-fluids-story-more">Baca cerita <span aria-hidden="true">↗</span></span></span></button></article>';
  let ownerSettings = {};
  try { ownerSettings = JSON.parse(localStorage.getItem('pluits:account-settings:v1') || '{}') || {}; } catch {}
  const avatarImage = blogProfile?.avatarImage || blogProfile?.profileImage || blogProfile?.ownerAvatar || ownerSettings.avatarUrl || ownerSettings.avatar || '';
  const avatarMarkup = avatarImage
    ? '<img class="diary-fluids-avatar-image" src="' + escapeHtml(avatarImage) + '" alt="' + authorName + '">'
    : '<span class="diary-fluids-avatar-fallback" aria-hidden="true">' + escapeHtml((author || blogProfile?.name || 'P').slice(0,1).toUpperCase()) + '</span>';
  const featuredIds = Array.isArray(layoutConfig.featuredIds) ? layoutConfig.featuredIds : [];
  const featuredSource = featuredIds.length ? stories.filter(story => featuredIds.includes(String(story.id))) : stories;
  const carouselStories = featuredSource.slice(0,5);
  const latestStories = stories;
  const carouselMarkup = carouselStories.length
    ? carouselStories.map((story,index) => '<button type="button" class="diary-fluids-carousel-card" data-natural-open="' + index + '">'
      + '<span class="diary-fluids-carousel-image">' + (story.coverImage ? '<img src="' + escapeHtml(story.coverImage) + '" alt="" loading="lazy">' : '') + '</span>'
      + '<span class="diary-fluids-carousel-copy"><small>' + escapeHtml(story.category || 'CERITA') + ' · ' + escapeHtml(formatDate(story.publishedAt)) + '</small><strong>' + escapeHtml(story.title || 'Cerita tanpa judul') + '</strong><span>Baca cerita ↗</span></span></button>').join('')
    : '<div class="diary-fluids-carousel-empty">Cerita unggulan akan tampil di sini.</div>';
  const latestMarkup = latestStories.length
    ? latestStories.map((story,index) => storyCard(story,index)).join('')
    : '<div class="diary-fluids-empty"><span class="diary-fluids-empty-art" aria-hidden="true">✳</span><h3>Ruang cerita yang baru dimulai.</h3><p>Tulisan pertama akan hadir di sini. Nantikan kisah dan pengalaman dari penulis.</p></div>';
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface diary-fluids-blog">'
    + '<div class="diary-fluids-site" data-natural-site>'
    + '<section class="diary-fluids-hero" aria-hidden="true"></section>'
    + '<header class="diary-fluids-header">'
    + '<a class="diary-fluids-brand" href="' + routeHref('home') + '">' + brand + '</a>'
    + '<nav class="diary-fluids-nav" aria-label="Navigasi Fluids"><a href="' + routeHref('home') + '">Beranda sosial</a><a href="#featured">Unggulan</a><a href="#stories">Cerita</a><a href="' + routeHref('profile') + '">Profil</a></nav>'
    + '<button type="button" class="diary-fluids-menu-toggle" data-natural-menu-toggle aria-label="Buka menu" aria-expanded="false"><span></span><span></span></button>'
    + '<nav class="diary-fluids-mobile-nav" data-natural-mobile-nav hidden aria-label="Navigasi Fluids"><a href="' + routeHref('home') + '">Beranda sosial</a><a href="#featured">Unggulan</a><a href="#stories">Cerita</a><a href="' + routeHref('profile') + '">Profil</a></nav>'
    + '</header>'
    + '<div class="diary-fluids-profile">'
    + '<div class="diary-fluids-avatar">' + avatarMarkup + '</div>'
    + '<h1>' + blogName + '</h1><p class="diary-fluids-description">' + description + '</p>'
    + '<span class="diary-fluids-byline">Oleh ' + authorName + (username ? ' · @' + username : '') + '</span>'
    + '<div class="diary-fluids-actions" aria-label="Aksi blog">'
    + '<button class="diary-fluids-bell" type="button" data-natural-bell aria-label="Aktifkan notifikasi" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg></button>'
    + '<button class="diary-fluids-subscribe" type="button" data-natural-subscribe aria-pressed="false">＋ Subscribe</button>'
    + '<button class="diary-fluids-bell diary-fluids-share" type="button" data-natural-share aria-label="Bagikan blog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7"/></svg></button>'
    + '</div><div class="diary-fluids-social-counts"><span><strong data-subscriber-count>0</strong><small>subscriber</small></span><span><strong data-share-count>0</strong><small>dibagikan</small></span></div>'
    + '</div>'
    + '<main class="diary-fluids-content">'
    + '<section class="diary-fluids-featured-section" id="featured"><div class="diary-fluids-section-heading"><div><small>JANGAN LEWATKAN</small><h2>Unggulan & terbaru</h2></div><span>' + String(carouselStories.length).padStart(2,'0') + ' cerita</span></div>'
    + '<div class="diary-fluids-carousel" aria-label="Cerita unggulan">' + carouselMarkup + '</div></section>'
    + '<section class="diary-fluids-latest" id="stories"><div class="diary-fluids-section-heading"><div><small>JURNAL</small><h2>Semua cerita</h2></div><span>' + String(stories.length).padStart(2,'0') + ' tulisan</span></div>'
    + '<div class="diary-fluids-story-list">' + latestMarkup + '</div></section>'
    + '<footer class="diary-fluids-footer"><div class="diary-fluids-footer-brand"><strong>' + blogName + '</strong><span>Ruang untuk menyimpan cerita dan pengalaman.</span></div>'
    + '<nav class="diary-fluids-footer-menu" aria-label="Menu footer"><a href="#home">Beranda</a><a href="#featured">Unggulan</a><a href="#stories">Semua cerita</a><a href="' + routeHref('profile') + '">Profil penulis</a><a href="' + routeHref('home') + '">Beranda PLUITS</a></nav>'
    + '<div class="diary-fluids-footer-credit"><span>Made for stories</span><strong>PLUITS</strong><small>© ' + new Date().getFullYear() + ' PLUITS. All rights reserved.</small></div></footer>'
    + '</main></div>'
    + '<section class="diary-fluids-reader" data-natural-reader hidden><header class="diary-fluids-reader-top"><div class="diary-fluids-reader-identity"><a class="diary-fluids-reader-author" href="' + routeHref('profile') + '" aria-label="Buka akun sosial Fluids: ' + authorName + '">' + (avatarImage ? '<img src="' + escapeHtml(avatarImage) + '" alt="">' : '<span>' + escapeHtml((author || 'P').slice(0,1).toUpperCase()) + '</span>') + '<strong>' + authorName + '</strong></a><button type="button" class="diary-fluids-reader-blog" data-natural-reader-blog>' + blogName + '</button></div><button type="button" class="diary-fluids-reader-search-toggle" data-natural-search-toggle aria-label="Cari postingan" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg></button><div class="diary-fluids-reader-search" data-natural-search hidden><input type="search" data-natural-search-input placeholder="Cari postingan di blog ini..." aria-label="Cari postingan di blog ini"><div class="diary-fluids-reader-search-results" data-natural-search-results></div></div></header><article data-natural-reader-content></article></section></div>';

  const blogId=String(blogProfile?.id||blogProfile?.username||'blog');
  const subscribeKey='pluits:blog-subscriptions:v1';
  const bellKey='pluits:blog-notification-settings:v1';
  const readIds=key=>{try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value:[];}catch{return [];}};
  const subscribed=readIds(subscribeKey).includes(blogId);
  const bellOn=readIds(bellKey).includes(blogId);
  const subscribeButton=root.querySelector('[data-natural-subscribe]');
  const bellButton=root.querySelector('[data-natural-bell]');
  const subscriberCount=root.querySelector('[data-subscriber-count]');
  const shareCount=root.querySelector('[data-share-count]');
  const subscriberCountKey='pluits:blog-subscriber-count:'+blogId;
  const shareCountKey='pluits:blog-share-count:'+blogId;
  const readCount=key=>{const value=Number(localStorage.getItem(key));return Number.isFinite(value)&&value>0?Math.floor(value):0;};
  const renderCounts=()=>{if(subscriberCount)subscriberCount.textContent=String(readCount(subscriberCountKey));if(shareCount)shareCount.textContent=String(readCount(shareCountKey));};
  renderCounts();
  if(subscribeButton){subscribeButton.textContent=subscribed?'Mengikuti':'＋ Subscribe';subscribeButton.classList.toggle('is-active',subscribed);subscribeButton.setAttribute('aria-pressed',String(subscribed));}
  if(bellButton){bellButton.classList.toggle('is-active',bellOn);bellButton.setAttribute('aria-pressed',String(bellOn));bellButton.setAttribute('aria-label',bellOn?'Matikan notifikasi':'Aktifkan notifikasi');}
  root.addEventListener('click', event => {
    const share=event.target.closest('[data-natural-share]');
    if(share){const url=window.location.href;const data={title:blogProfile?.name||'PLUITS Diary',text:blogProfile?.description||'Baca cerita di PLUITS',url};const count=readCount(shareCountKey)+1;try{localStorage.setItem(shareCountKey,String(count));}catch{}renderCounts();if(navigator.share){navigator.share(data).catch(()=>{});}else if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>share.classList.add('is-active')).catch(()=>{});}return;}
    const subscribe=event.target.closest('[data-natural-subscribe]');
    if(subscribe){const ids=readIds(subscribeKey);const active=ids.includes(blogId);const next=active?ids.filter(id=>id!==blogId):[...ids,blogId];try{localStorage.setItem(subscribeKey,JSON.stringify(next));subscribe.textContent=active?'＋ Subscribe':'Mengikuti';subscribe.classList.toggle('is-active',!active);subscribe.setAttribute('aria-pressed',String(!active));const count=Math.max(0,readCount(subscriberCountKey)+(active?-1:1));localStorage.setItem(subscriberCountKey,String(count));renderCounts();}catch{}return;}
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
    const mobileNavLink = event.target.closest('.diary-fluids-mobile-nav a');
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
    const searchToggle = event.target.closest('[data-natural-search-toggle]');
    if (searchToggle) {
      const panel = root.querySelector('[data-natural-search]');
      const expanded = searchToggle.getAttribute('aria-expanded') === 'true';
      searchToggle.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      if (!expanded) root.querySelector('[data-natural-search-input]')?.focus();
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
      content.innerHTML = '<header class="diary-fluids-article-head"><span class="diary-fluids-section-kicker">' + escapeHtml(story.category || 'Cerita') + ' · ' + escapeHtml(formatDate(story.publishedAt)) + '</span><h1>' + escapeHtml(story.title || 'Cerita') + '</h1>'
        + (story.excerpt ? '<p>' + escapeHtml(story.excerpt) + '</p>' : '')
        + '<a class="diary-fluids-article-author" href="' + routeHref('profile') + '">' + (avatarImage ? '<img src="' + escapeHtml(avatarImage) + '" alt="">' : '<span>' + escapeHtml((author || 'P').slice(0,1).toUpperCase()) + '</span>') + '<span>Ditulis oleh <strong>' + authorName + '</strong></span></a></header>'
        + (story.coverImage ? '<img class="diary-fluids-article-cover" src="' + escapeHtml(story.coverImage) + '" alt="' + escapeHtml(story.title || 'Foto cerita') + '">' : '')
        + '<div class="diary-fluids-article-copy">' + articleBody + '</div>'
        + (stories.length > 1 ? '<section class="diary-fluids-article-related"><span class="diary-fluids-section-kicker">KEEP READING</span><h2>Continue your reading</h2><div class="diary-fluids-article-related-grid">' + stories.map((related, relatedIndex) => ({ related, relatedIndex })).filter(item => item.relatedIndex !== Number(open.dataset.naturalOpen)).slice(0,3).map(item => '<button type="button" class="diary-fluids-article-related-card" data-natural-open="' + item.relatedIndex + '">' + (item.related.coverImage ? '<img src="' + escapeHtml(item.related.coverImage) + '" alt="" loading="lazy">' : '<span class="diary-fluids-article-related-fallback"></span>') + '<span><small>' + escapeHtml(item.related.category || 'CERITA') + '</small><strong>' + escapeHtml(item.related.title || 'Cerita lainnya') + '</strong><em>Baca selanjutnya ↗</em></span></button>').join('') + '</div></section>' : '');
      const articleCopy = content.querySelector('.diary-fluids-article-copy');
      if (articleCopy && story.fontFamily) articleCopy.style.fontFamily = '"' + String(story.fontFamily).replace(/["\\]/g,'') + '",sans-serif';
      site.hidden = true;
      reader.hidden = false;
      const previewScroller = root.closest('[data-phone-scroll]');
      if (previewScroller) previewScroller.scrollTop = 0;
      else window.scrollTo(0,0);
      return;
    }
    if (event.target.closest('.diary-fluids-reader-blog')) {
      root.querySelector('[data-natural-reader]').hidden = true;
      root.querySelector('[data-natural-site]').hidden = false;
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
  root.addEventListener('input', event => {
    const input = event.target.closest('[data-natural-search-input]');
    if (!input) return;
    const query = input.value.trim().toLocaleLowerCase();
    const results = root.querySelector('[data-natural-search-results]');
    if (!results) return;
    if (!query) { results.innerHTML = ''; return; }
    const matches = stories.map((story,index)=>({story,index})).filter(({story}) => [story.title,story.excerpt,story.category,story.body].some(value => String(value || '').toLocaleLowerCase().includes(query))).slice(0,8);
    results.innerHTML = matches.length
      ? matches.map(({story,index}) => '<button type="button" data-natural-open="' + index + '"><strong>' + escapeHtml(story.title || 'Cerita tanpa judul') + '</strong><small>' + escapeHtml(story.category || 'Cerita') + ' · ' + escapeHtml(formatDate(story.publishedAt)) + '</small></button>').join('')
      : '<p class="diary-fluids-search-empty">Tidak ada postingan yang cocok.</p>';
  });
  const requestedArticleId = new URLSearchParams(window.location.search).get('article');
  if (requestedArticleId) {
    const requestedIndex = stories.findIndex(story => String(story.id || '') === requestedArticleId);
    if (requestedIndex >= 0) root.querySelector('[data-natural-open="' + requestedIndex + '"]')?.click();
  }
  return () => root.replaceChildren();
}
