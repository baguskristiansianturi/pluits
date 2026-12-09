import { routeHref } from '../../../config/paths.js';
import { renderIcon } from '../../../design-system/icons.js';
import './explore-discovery-header.css';

const primaryCategories = [
  {label:'Hangout',emoji:'🌆',query:'Hangout',href:routeHref('venue')},
  {label:'Belanja',emoji:'🛍️',query:'Belanja',href:routeHref('marketplace')},
  {label:'Destinasi',emoji:'🏝️',query:'Destinasi'},
  {label:'Perjalanan',emoji:'✈️',query:'Perjalanan'},
  {label:'Akomodasi',emoji:'🏨',query:'Akomodasi'},
  {label:'Tiket',emoji:'🎟️',query:'Tiket'},
  {label:'Transportasi',emoji:'🚗',query:'Transportasi'},
  {label:'Kuliner',emoji:'🍜',query:'Kuliner'},
  {label:'Layanan',emoji:'🧰',query:'Layanan'},
  {label:'Belanja lokal',emoji:'🛒',query:'Belanja lokal'},
  {label:'Acara & hiburan',emoji:'🎉',query:'Acara'},
  {label:'Wisata alam',emoji:'🌿',query:'Wisata alam'},
  {label:'Keluarga',emoji:'👨‍👩‍👧',query:'Keluarga'},
  {label:'Kesehatan & kebugaran',emoji:'💪',query:'Kesehatan'},
  {label:'Kecantikan & spa',emoji:'🧖',query:'Kecantikan'},
  {label:'Olahraga',emoji:'⚽',query:'Olahraga'},
  {label:'Sewa kendaraan',emoji:'🚙',query:'Sewa kendaraan'},
  {label:'Tiket atraksi',emoji:'🎫',query:'Tiket atraksi'},
  {label:'Tur & aktivitas',emoji:'🧭',query:'Tur dan aktivitas'},
  {label:'Makanan & minuman',emoji:'🍽️',query:'Makanan'},
    {label:'Hotel & resort',emoji:'🛎️',query:'Hotel'},
  {label:'Villa & penginapan',emoji:'🏡',query:'Villa'},
  {label:'Transportasi umum',emoji:'🚆',query:'Transportasi umum'},
  {label:'Transfer bandara',emoji:'🧳',query:'Transfer bandara'},
  {label:'Kapal & ferry',emoji:'⛴️',query:'Kapal dan ferry'},
  {label:'Taman hiburan',emoji:'🎢',query:'Taman hiburan'},
  {label:'Museum & budaya',emoji:'🏛️',query:'Museum'},
  {label:'Pantai & aktivitas air',emoji:'🏖️',query:'Pantai'},
  {label:'Komunitas',emoji:'🤝',query:'Komunitas'},
  {label:'Teman & kenalan',emoji:'👥',query:'Orang'},
  {label:'Postingan & cerita',emoji:'💬',query:'Cerita'},
  {label:'Reels & video',emoji:'🎬',query:'Reel'},
  {label:'Blog & artikel',emoji:'📰',query:'Blog'},
  {label:'Siaran langsung',emoji:'📡',query:'Live'},
  {label:'Usaha lokal',emoji:'🏪',query:'Usaha lokal'},
  {label:'Jasa profesional',emoji:'🧑‍🔧',query:'Jasa'},
  {label:'Semua kategori lainnya',emoji:'✨',query:'Kategori'}
];

const categoryGroups = [
  {title:'Jelajahi PLUITS',description:'Temukan orang, cerita, dan komunitas.',items:['Teman & kenalan','Komunitas','Postingan & cerita','Reels & video','Blog & artikel','Siaran langsung','Usaha lokal']},
  {title:'Hangout & hiburan',description:'Cari tempat untuk bertemu, bersantai, dan menikmati waktu.',items:['Hangout','Makanan & minuman','Acara & hiburan','Taman hiburan','Museum & budaya','Olahraga','Kesehatan & kebugaran','Kecantikan & spa','Keluarga']},
  {title:'Belanja & layanan',description:'Temukan produk, toko, dan bantuan yang kamu perlukan.',items:['Belanja','Belanja lokal','Layanan','Jasa profesional']},
  {title:'Destinasi & aktivitas',description:'Jelajahi tempat dan pengalaman baru.',items:['Destinasi','Wisata alam','Pantai & aktivitas air','Tur & aktivitas','Tiket','Tiket atraksi']},
  {title:'Perjalanan & transportasi',description:'Rencanakan perjalanan dari awal sampai tujuan.',items:['Perjalanan','Transportasi','Transportasi umum','Transfer bandara','Sewa kendaraan','Kapal & ferry']},
  {title:'Akomodasi',description:'Temukan tempat menginap sesuai kebutuhan.',items:['Akomodasi','Hotel & resort','Villa & penginapan','Semua kategori lainnya']}
];

const highlights = [
  {label:'Cerita dari komunitas',detail:'Lihat momen dan aktivitas yang dibagikan.',query:'Cerita',tone:'stories'},
  {label:'Video pilihan',detail:'Temukan video menarik dari pengguna PLUITS.',query:'Reel',tone:'reels'},
  {label:'Tempat untuk hangout',detail:'Cari tempat seru untuk bertemu dan bersantai.',query:'Hangout',tone:'places'},
  {label:'Inspirasi destinasi',detail:'Temukan tempat baru untuk dijelajahi.',query:'Destinasi',tone:'destinations'},
  {label:'Pilihan belanja',detail:'Jelajahi produk dan toko menarik.',query:'Belanja',tone:'shopping'},
  {label:'Ide perjalanan',detail:'Mulai rencanakan pengalaman berikutnya.',query:'Perjalanan',tone:'travel'}
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
const hrefFor = item => item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query || item.label);
const categoryByLabel = label => primaryCategories.find(item => item.label === label) || {label,emoji:'✨',query:label};

function categoryIcon(item) {
  const label = item.label.toLocaleLowerCase('id');
  if (label.includes('hangout')) return 'hangout';
  if (label.includes('belanja')) return 'shoppingBag';
  if (label.includes('destinasi') || label.includes('wisata') || label.includes('pantai')) return 'compass';
  if (label.includes('perjalanan') || label.includes('bandara') || label.includes('ferry')) return 'plane';
  if (label.includes('transportasi') || label.includes('kendaraan')) return 'car';
  if (label.includes('akomodasi') || label.includes('hotel') || label.includes('villa') || label.includes('penginapan')) return 'bed';
  if (label.includes('tiket') || label.includes('acara') || label.includes('hiburan')) return 'ticket';
  if (label.includes('kuliner') || label.includes('makanan')) return 'plate';
  if (label.includes('layanan') || label.includes('jasa')) return 'briefcase';
  if (label.includes('komunitas') || label.includes('teman')) return 'people';
  if (label.includes('reel') || label.includes('video')) return 'video';
  if (label.includes('blog') || label.includes('artikel')) return 'book';
  if (label.includes('cerita') || label.includes('postingan')) return 'message';
  if (label.includes('live') || label.includes('siaran')) return 'radio';
  if (label.includes('usaha')) return 'store';
  if (label.includes('olahraga') || label.includes('kesehatan')) return 'heart';
  if (label.includes('keluarga') || label.includes('kecantikan')) return 'sparkles';
  return 'grid';
}
const CATEGORY_ICON_SVG = {"hangout":"<path d=\"M24 5c-7 0-12 5.2-12 11.7C12 25 24 42 24 42s12-17 12-25.3C36 10.2 31 5 24 5Z\" fill=\"currentColor\" opacity=\".24\"/><circle cx=\"24\" cy=\"17\" r=\"5.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/>","shoppingBag":"<path d=\"M10 17V13a6 6 0 0 1 12 0v4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M8 16h16l2 20H6l2-20Z\" fill=\"currentColor\" opacity=\".28\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","compass":"<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"currentColor\" opacity=\".2\"/><circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\"/><path d=\"m30 17-4.5 10.5L15 32l4.5-10.5L30 17Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>","plane":"<path d=\"m5 27 15-4 5-15c.7-2 3.5-2 4.1.1l-1.4 13.2 8.5 5.1c1.8 1.1 1.1 3.8-1 4.1l-9.2-1-4.2 8.2c-1 1.8-3.6 1.5-4-.5l-.7-8.2-10.4-1.4C3.5 31.2 3 27.7 5 27Z\" fill=\"currentColor\" opacity=\".28\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/>","bed":"<path d=\"M7 34V14m0 14h34v6M7 23h34a4 4 0 0 1 4 4v7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M12 21v-4a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v6\" fill=\"currentColor\" opacity=\".28\" stroke=\"currentColor\" stroke-width=\"2.5\"/>","ticket":"<path d=\"M8 11h32v8a5 5 0 0 0 0 10v8H8v-8a5 5 0 0 0 0-10v-8Z\" fill=\"currentColor\" opacity=\".24\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M27 14v20\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>","car":"<path d=\"m9 25 3-9a4 4 0 0 1 4-3h12a4 4 0 0 1 4 3l3 9 3 3v8H6v-8l3-3Z\" fill=\"currentColor\" opacity=\".25\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M10 25h24M12 36v3m20-3v3\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"13\" cy=\"30\" r=\"2\" fill=\"currentColor\"/><circle cx=\"31\" cy=\"30\" r=\"2\" fill=\"currentColor\"/>","plate":"<circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"currentColor\" opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"24\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M5 8v13m-3-13v6a3 3 0 0 0 6 0V8m-3 9v19M42 8c-4 4-5 9-5 14h5V8Zm0 14v14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","briefcase":"<rect x=\"6\" y=\"14\" width=\"36\" height=\"25\" rx=\"4\" fill=\"currentColor\" opacity=\".23\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M17 14v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3m-25 9h36m-21 0v5h6v-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","people":"<circle cx=\"18\" cy=\"17\" r=\"7\" fill=\"currentColor\" opacity=\".28\" stroke=\"currentColor\" stroke-width=\"2.3\"/><circle cx=\"34\" cy=\"19\" r=\"5\" fill=\"currentColor\" opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.3\"/><path d=\"M5 39a13 13 0 0 1 26 0m1-10a10 10 0 0 1 12 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>","video":"<rect x=\"6\" y=\"10\" width=\"28\" height=\"28\" rx=\"6\" fill=\"currentColor\" opacity=\".23\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"m34 19 9-5v20l-9-5V19Z\" fill=\"currentColor\" opacity=\".5\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linejoin=\"round\"/><path d=\"m17 18 10 6-10 6V18Z\" fill=\"currentColor\"/>","book":"<path d=\"M7 9a5 5 0 0 1 5-5h27v34H12a5 5 0 0 0-5 5V9Z\" fill=\"currentColor\" opacity=\".22\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M7 9v34m11-30h13m-13 7h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","message":"<path d=\"M7 8a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5H21L10 42v-12a5 5 0 0 1-3-5V8Z\" fill=\"currentColor\" opacity=\".22\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M16 15h16m-16 8h11\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","radio":"<rect x=\"5\" y=\"12\" width=\"38\" height=\"28\" rx=\"5\" fill=\"currentColor\" opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"16\" cy=\"26\" r=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><path d=\"M27 22h10m-10 8h10M9 10l25-7\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","store":"<path d=\"M6 19h36l-3-12H9L6 19Z\" fill=\"currentColor\" opacity=\".25\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M9 19v22h30V19M17 41V28h14v13m-25-22a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","heart":"<path d=\"M24 40S5 28 5 16A9 9 0 0 1 24 12a9 9 0 0 1 19 4c0 12-19 24-19 24Z\" fill=\"currentColor\" opacity=\".3\" stroke=\"currentColor\" stroke-width=\"2.5\"/>","sparkles":"<path d=\"m24 4 4.5 12.5L41 21l-12.5 4.5L24 38l-4.5-12.5L7 21l12.5-4.5L24 4Zm15 27 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z\" fill=\"currentColor\" opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/>","grid":"<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"3\" fill=\"currentColor\" opacity=\".55\"/><rect x=\"25\" y=\"5\" width=\"14\" height=\"14\" rx=\"3\" fill=\"currentColor\" opacity=\".85\"/><rect x=\"5\" y=\"25\" width=\"14\" height=\"14\" rx=\"3\" fill=\"currentColor\" opacity=\".85\"/><rect x=\"25\" y=\"25\" width=\"14\" height=\"14\" rx=\"3\" fill=\"currentColor\" opacity=\".55\"/>"};
function categoryItem(item) {
  const icon = categoryIcon(item);
  const svg = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + (CATEGORY_ICON_SVG[icon] || CATEGORY_ICON_SVG.grid) + '</svg>';
  return '<a class="pl-discover-category" href="' + hrefFor(item) + '" aria-label="Jelajahi ' + escapeHtml(item.label) + '"><span class="pl-discover-category-icon pl-discover-category-icon--' + icon + '" aria-hidden="true">' + svg + '</span><span class="pl-discover-category-label">' + escapeHtml(item.label) + '</span></a>';
}

function groupMarkup(group) {
  return '<section class="pl-discover-modal-group" data-category-group><div class="pl-discover-modal-group-heading"><h3>' + group.title + '</h3><p>' + group.description + '</p></div><div class="pl-discover-modal-grid">' + group.items.map(label => categoryItem(categoryByLabel(label))).join('') + '</div></section>';
}

function highlightCard(item) {
  const href = routeHref('discover') + '?q=' + encodeURIComponent(item.query);
  return '<a class="pl-discover-highlight pl-discover-highlight--' + item.tone + '" href="' + href + '"><span class="pl-discover-highlight-copy"><strong>' + item.label + '</strong><small>' + item.detail + '</small></span><span class="pl-discover-highlight-arrow">' + renderIcon('arrow') + '</span></a>';
}

export function renderExploreDiscoveryHeader() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  return '<section class="pl-discover-intro" aria-label="Pencarian dan kategori Jelajah">'
    + '<form class="pl-discover-search" action="' + routeHref('discover') + '" method="get" role="search"><span class="pl-discover-search-icon">' + renderIcon('search') + '</span><input type="search" name="q" value="' + escapeHtml(query) + '" placeholder="Cari orang, tempat, cerita, dan lainnya..." aria-label="Cari di seluruh PLUITS" autocomplete="off"><button type="submit" aria-label="Cari">' + renderIcon('arrow') + '</button></form>'
    + '<div class="pl-discover-category-heading"><h2>Jelajahi yang kamu suka</h2><p>Temukan tempat, aktivitas, dan berbagai hal menarik di sekitar maupun di mana saja.</p></div>'
    + '<div class="pl-discover-category-row"><div class="pl-discover-category-track" aria-label="Kategori utama">' + primaryCategories.map(categoryItem).join('') + '</div><button class="pl-discover-all-trigger" type="button" aria-haspopup="dialog" aria-controls="pl-discover-all-modal"><span class="pl-discover-category-icon pl-discover-category-icon--all" aria-hidden="true">' + '<svg viewBox="0 0 48 48" aria-hidden="true">' + CATEGORY_ICON_SVG.grid + '</svg>' + '</span><span class="pl-discover-category-label">Semua</span></button></div>'
    + '</section>'
    + '<section class="pl-discover-highlights" aria-label="Inspirasi Jelajah"><div class="pl-discover-highlights-heading"><h2>Temukan yang menarik</h2><p>Ide, cerita, tempat, dan pilihan menarik dari komunitas serta ekosistem PLUITS.</p></div><div class="pl-discover-highlights-track" aria-label="Kartu inspirasi, geser untuk melihat lainnya">' + highlights.map(highlightCard).join('') + '</div></section>'
    + '<div class="pl-discover-modal-backdrop" id="pl-discover-all-modal" hidden><section class="pl-discover-modal" role="dialog" aria-modal="true" aria-labelledby="pl-discover-modal-title"><header class="pl-discover-modal-header"><div><h2 id="pl-discover-modal-title">Semua kategori</h2><p>Jelajahi seluruh pengalaman di PLUITS.</p></div><button class="pl-discover-modal-close" type="button" aria-label="Tutup kategori">×</button></header><label class="pl-discover-modal-search"><span>' + renderIcon('search') + '</span><input type="search" placeholder="Cari kategori..." aria-label="Cari kategori"></label><div class="pl-discover-modal-scroll">' + categoryGroups.map(groupMarkup).join('') + '</div></section></div>';
}

export function mountExploreDiscoveryHeader(root) {
  const form = root?.querySelector('.pl-discover-search');
  const input = form?.querySelector('input');
  const backdrop = root?.querySelector('.pl-discover-modal-backdrop');
  const trigger = root?.querySelector('.pl-discover-all-trigger');
  const close = root?.querySelector('.pl-discover-modal-close');
  const filter = root?.querySelector('.pl-discover-modal-search input');
  const carousel = root?.querySelector('.pl-discover-highlights-track');
  if (!form || !input || !backdrop || !trigger || !close || !filter) return () => {};
  let previousOverflow = '';
  let previousFocus = null;
  let autoplayTimer = null;
  let resumeTimer = null;
  let userInteracting = false;
  const cards = carousel ? Array.from(carousel.children) : [];
  const stopAutoplay = () => { if (autoplayTimer) window.clearInterval(autoplayTimer); autoplayTimer = null; };
  const startAutoplay = () => {
    stopAutoplay();
    if (!carousel || cards.length < 2 || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoplayTimer = window.setInterval(() => {
      if (userInteracting || document.hidden) return;
      const next = carousel.scrollLeft + cards[0].getBoundingClientRect().width + 11;
      if (next >= carousel.scrollWidth - carousel.clientWidth - 4) carousel.scrollTo({left:0,behavior:'smooth'});
      else carousel.scrollTo({left:next,behavior:'smooth'});
    }, 3000);
  };
  const pauseForUser = () => {
    userInteracting = true;
    stopAutoplay();
    if (resumeTimer) window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(() => { userInteracting = false; startAutoplay(); }, 4500);
  };
  const open = () => {
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    backdrop.hidden = false;
    close.focus();
  };
  const dismiss = () => {
    backdrop.hidden = true;
    document.body.style.overflow = previousOverflow;
    filter.value = '';
    root.querySelectorAll('[data-category-group]').forEach(group => { group.hidden = false; });
    previousFocus?.focus?.();
  };
  const submit = event => {
    event.preventDefault();
    const query = input.value.trim();
    window.location.href = routeHref('discover') + (query ? '?q=' + encodeURIComponent(query) : '');
  };
  const filterGroups = () => {
    const value = filter.value.trim().toLocaleLowerCase('id');
    root.querySelectorAll('[data-category-group]').forEach(group => {
      group.hidden = Boolean(value) && !group.textContent.toLocaleLowerCase('id').includes(value);
    });
  };
  const keydown = event => { if (event.key === 'Escape' && !backdrop.hidden) dismiss(); };
  const outside = event => { if (event.target === backdrop) dismiss(); };
  carousel?.addEventListener('pointerdown', pauseForUser, {passive:true});
  carousel?.addEventListener('touchstart', pauseForUser, {passive:true});
  carousel?.addEventListener('wheel', pauseForUser, {passive:true});
  carousel?.addEventListener('keydown', pauseForUser);
  document.addEventListener('visibilitychange', startAutoplay);
  startAutoplay();
  form.addEventListener('submit', submit);
  trigger.addEventListener('click', open);
  close.addEventListener('click', dismiss);
  backdrop.addEventListener('click', outside);
  filter.addEventListener('input', filterGroups);
  document.addEventListener('keydown', keydown);
  return () => {
    stopAutoplay();
    if (resumeTimer) window.clearTimeout(resumeTimer);
    carousel?.removeEventListener('pointerdown', pauseForUser);
    carousel?.removeEventListener('touchstart', pauseForUser);
    carousel?.removeEventListener('wheel', pauseForUser);
    carousel?.removeEventListener('keydown', pauseForUser);
    document.removeEventListener('visibilitychange', startAutoplay);
    form.removeEventListener('submit', submit);
    trigger.removeEventListener('click', open);
    close.removeEventListener('click', dismiss);
    backdrop.removeEventListener('click', outside);
    filter.removeEventListener('input', filterGroups);
    document.removeEventListener('keydown', keydown);
    if (!backdrop.hidden) document.body.style.overflow = previousOverflow;
  };
}
