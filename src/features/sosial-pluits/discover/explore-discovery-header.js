import { routeHref } from '../../../config/paths.js';
import { renderIcon } from '../../../design-system/icons.js';
import './explore-discovery-header.css';

const primaryCategories = [
  {label:'Hangout',query:'Hangout',href:routeHref('venue')},
  {label:'Belanja',query:'Belanja',href:routeHref('marketplace')},
  {label:'Destinasi',query:'Destinasi'},
  {label:'Perjalanan',query:'Perjalanan'},
  {label:'Akomodasi',query:'Akomodasi'},
  {label:'Tiket',query:'Tiket'},
  {label:'Transportasi',query:'Transportasi',href:routeHref('transportation')},
  {label:'Kuliner',query:'Kuliner'},
  {label:'Layanan',query:'Layanan'},
  {label:'Belanja lokal',query:'Belanja lokal'},
  {label:'Acara & hiburan',query:'Acara'},
  {label:'Wisata alam',query:'Wisata alam'},
  {label:'Keluarga',query:'Keluarga'},
  {label:'Kesehatan & kebugaran',query:'Kesehatan'},
  {label:'Kecantikan & spa',query:'Kecantikan'},
  {label:'Olahraga',query:'Olahraga'},
  {label:'Sewa kendaraan',query:'Sewa kendaraan',href:routeHref('transportation')},
  {label:'Tiket atraksi',query:'Tiket atraksi'},
  {label:'Tur & aktivitas',query:'Tur dan aktivitas'},
  {label:'Makanan & minuman',query:'Makanan'},
    {label:'Hotel & resort',query:'Hotel'},
  {label:'Villa & penginapan',query:'Villa'},
  {label:'Transportasi umum',query:'Transportasi umum',href:routeHref('transportation')},
  {label:'Transfer bandara',query:'Transfer bandara',href:routeHref('transportation')},
  {label:'Kapal & ferry',query:'Kapal dan ferry',href:routeHref('transportation')},
  {label:'Taman hiburan',query:'Taman hiburan'},
  {label:'Museum & budaya',query:'Museum'},
  {label:'Pantai & aktivitas air',query:'Pantai'},
  {label:'Komunitas',query:'Komunitas'},
  {label:'Teman & kenalan',query:'Orang'},
  {label:'Postingan & cerita',query:'Cerita'},
  {label:'Reels & video',query:'Reel'},
  {label:'Blog & artikel',query:'Blog'},
  {label:'Siaran langsung',query:'Live'},
  {label:'Usaha lokal',query:'Usaha lokal'},
  {label:'Jasa profesional',query:'Jasa'},

];

const categoryGroups = [
  {title:'Hangout & hiburan',description:'Tempat berkumpul, menikmati hiburan, dan mengisi waktu.',items:['Hangout','Kuliner','Makanan & minuman','Acara & hiburan','Taman hiburan','Museum & budaya','Olahraga','Kesehatan & kebugaran','Kecantikan & spa','Keluarga']},
  {title:'Belanja & layanan',description:'Produk, toko lokal, dan berbagai layanan.',items:['Belanja','Belanja lokal','Layanan','Usaha lokal','Jasa profesional']},
  {title:'Destinasi & aktivitas',description:'Tempat menarik dan pengalaman untuk dijelajahi.',items:['Destinasi','Wisata alam','Pantai & aktivitas air','Tur & aktivitas','Tiket','Tiket atraksi']},
  {title:'Perjalanan & transportasi',description:'Pilihan perjalanan dan transportasi menuju tujuan.',items:['Perjalanan','Transportasi','Transportasi umum','Transfer bandara','Sewa kendaraan','Kapal & ferry']},
  {title:'Akomodasi',description:'Pilihan tempat menginap untuk berbagai kebutuhan.',items:['Akomodasi','Hotel & resort','Villa & penginapan']},
  {title:'Komunitas & sosial',description:'Temukan orang, komunitas, dan konten dari pengguna PLUITS.',items:['Komunitas','Teman & kenalan','Postingan & cerita','Reels & video','Blog & artikel','Siaran langsung']}
];

const highlights = [
  {label:'Akomodasi',detail:'Temukan hotel, villa, dan tempat menginap.',query:'Akomodasi',tone:'accommodation',href:routeHref('accommodation')},
  {label:'Transportasi',detail:'Cari kendaraan dan perjalanan menuju tujuan.',query:'Transportasi',tone:'transport',href:routeHref('transportation')},
  {label:'Tiket atraksi',detail:'Jelajahi tiket wisata dan aktivitas menarik.',query:'Tiket atraksi',tone:'attractions'},
  {label:'Tempat hangout',detail:'Temukan cafe, restoran, dan tempat berkumpul.',query:'Hangout',tone:'hangout'},
  {label:'Belanja produk lokal',detail:'Temukan produk lokal pilihan di PLUITS.',query:'Belanja lokal',tone:'local'}
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
const hrefFor = item => item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query || item.label);
const categoryByLabel = label => primaryCategories.find(item => item.label === label) || {label,query:label};

const CATEGORY_ICON_BY_LABEL = Object.freeze({
  'Hangout':'mapPin',
  'Belanja':'shoppingBag',
  'Destinasi':'mapPin',
  'Perjalanan':'map',
  'Akomodasi':'mapPin',
  'Tiket':'calendarClock',
  'Transportasi':'mapPin',
  'Kuliner':'utensils',
  'Layanan':'briefcase',
  'Belanja lokal':'store',
  'Acara & hiburan':'play',
  'Wisata alam':'map',
  'Keluarga':'user',
  'Kesehatan & kebugaran':'heart',
  'Kecantikan & spa':'sparkles',
  'Olahraga':'play',
  'Sewa kendaraan':'mapPin',
  'Tiket atraksi':'calendarClock',
  'Tur & aktivitas':'map',
  'Makanan & minuman':'utensils',
  'Hotel & resort':'mapPin',
  'Villa & penginapan':'mapPin',
  'Transportasi umum':'mapPin',
  'Transfer bandara':'mapPin',
  'Kapal & ferry':'map',
  'Taman hiburan':'sparkles',
  'Museum & budaya':'book',
  'Pantai & aktivitas air':'map',
  'Komunitas':'user',
  'Teman & kenalan':'user',
  'Postingan & cerita':'fileText',
  'Reels & video':'film',
  'Blog & artikel':'book',
  'Siaran langsung':'radio',
  'Usaha lokal':'store',
  'Jasa profesional':'briefcase',
  'Semua kategori lainnya':'grid'
});

function categoryIcon(item) {
  return CATEGORY_ICON_BY_LABEL[item.label] || 'grid';
}

function categoryItem(item) {
  const icon = categoryIcon(item);
  return '<a class="pl-discover-category" href="' + hrefFor(item) + '" aria-label="Jelajahi ' + escapeHtml(item.label) + '"><span class="pl-discover-category-icon pl-discover-category-icon--' + icon + '" aria-hidden="true">' + renderIcon(icon) + '</span><span class="pl-discover-category-label">' + escapeHtml(item.label) + '</span></a>';
}

function groupMarkup(group) {
  return '<section class="pl-discover-modal-group" data-category-group><div class="pl-discover-modal-group-heading"><h3>' + group.title + '</h3><p>' + group.description + '</p></div><div class="pl-discover-modal-grid">' + group.items.map(label => '<div data-category-item>' + categoryItem(categoryByLabel(label)) + '</div>').join('') + '</div></section>';
}

function highlightCard(item) {
  const href = item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query);
  return '<a class="pl-discover-highlight pl-discover-highlight--' + item.tone + '" href="' + href + '"><span class="pl-discover-highlight-copy"><strong>' + item.label + '</strong><small>' + item.detail + '</small></span></a>';
}

export function renderExploreDiscoveryHeader() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  return '<section class="pl-discover-intro" aria-label="Pencarian dan kategori Jelajah">'
    + '<form class="pl-discover-search" action="' + routeHref('discover') + '" method="get" role="search"><span class="pl-discover-search-icon">' + renderIcon('search') + '</span><input type="search" name="q" value="' + escapeHtml(query) + '" placeholder="Cari orang, tempat, cerita, dan lainnya..." aria-label="Cari di seluruh PLUITS" autocomplete="off"><button type="submit" aria-label="Cari">' + renderIcon('arrow') + '</button></form>'
    + '<div class="pl-discover-category-row"><div class="pl-discover-category-track" aria-label="Kategori utama">' + primaryCategories.map(categoryItem).join('') + '</div><button class="pl-discover-all-trigger" type="button" aria-haspopup="dialog" aria-controls="pl-discover-all-modal"><span class="pl-discover-category-icon pl-discover-category-icon--all" aria-hidden="true">' + renderIcon('grid') + '</span><span class="pl-discover-category-label">Lihat semua</span></button></div>'
    + '</section>'
    + '<section class="pl-discover-highlights" aria-label="Inspirasi Jelajah"><header class="pl-discover-highlights-heading"><h2>Jelajahi pilihan di PLUITS</h2><p>Akomodasi, transportasi, tiket atraksi, tempat hangout, dan produk lokal.</p></header><div class="pl-discover-highlights-track" aria-label="Pilihan layanan dan produk di PLUITS, geser untuk melihat lainnya">' + highlights.map(highlightCard).join('') + '</div></section>'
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
    root.querySelectorAll('[data-category-item]').forEach(item => { item.hidden = false; });
    root.querySelectorAll('[data-category-group]').forEach(group => { group.hidden = false; });
    previousFocus?.focus?.();
  };
  const submit = event => {
    event.preventDefault();
    const query = input.value.trim();
    window.location.href = routeHref('discover') + (query ? '?q=' + encodeURIComponent(query) : '');
  };
  const filterCategories = () => {
    const value = filter.value.trim().toLocaleLowerCase('id');
    root.querySelectorAll('[data-category-item]').forEach(item => {
      item.hidden = Boolean(value) && !item.textContent.toLocaleLowerCase('id').includes(value);
    });
    root.querySelectorAll('[data-category-group]').forEach(group => {
      group.hidden = !group.querySelector('[data-category-item]:not([hidden])');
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
  filter.addEventListener('input', filterCategories);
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
    filter.removeEventListener('input', filterCategories);
    document.removeEventListener('keydown', keydown);
    if (!backdrop.hidden) document.body.style.overflow = previousOverflow;
  };
}
