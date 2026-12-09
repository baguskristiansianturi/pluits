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
  {label:'Kafe',emoji:'🥐',query:'Kafe'},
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
  {title:'Hangout & hiburan',description:'Cari tempat untuk bertemu, bersantai, dan menikmati waktu.',items:['Hangout','Kafe','Makanan & minuman','Acara & hiburan','Taman hiburan','Museum & budaya','Olahraga','Kesehatan & kebugaran','Kecantikan & spa','Keluarga']},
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

function categoryItem(item) {
  return '<a class="pl-discover-category" href="' + hrefFor(item) + '" aria-label="Jelajahi ' + escapeHtml(item.label) + '"><span class="pl-discover-category-icon" aria-hidden="true">' + item.emoji + '</span><span class="pl-discover-category-label">' + escapeHtml(item.label) + '</span></a>';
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
    + '<div class="pl-discover-category-row"><div class="pl-discover-category-track" aria-label="Kategori utama">' + primaryCategories.map(categoryItem).join('') + '</div><button class="pl-discover-all-trigger" type="button" aria-haspopup="dialog" aria-controls="pl-discover-all-modal"><span class="pl-discover-category-icon" aria-hidden="true">✦</span><span class="pl-discover-category-label">Semua</span></button></div>'
    + '</section>'
    + '<section class="pl-discover-highlights" aria-label="Inspirasi Jelajah"><div class="pl-discover-highlights-heading"><h2>Temukan yang menarik</h2><p>Ide, cerita, tempat, dan pilihan menarik dari komunitas serta ekosistem PLUITS.</p></div><div class="pl-discover-highlights-track">' + highlights.map(highlightCard).join('') + '</div></section>'
    + '<div class="pl-discover-modal-backdrop" id="pl-discover-all-modal" hidden><section class="pl-discover-modal" role="dialog" aria-modal="true" aria-labelledby="pl-discover-modal-title"><header class="pl-discover-modal-header"><div><h2 id="pl-discover-modal-title">Semua kategori</h2><p>Jelajahi seluruh pengalaman di PLUITS.</p></div><button class="pl-discover-modal-close" type="button" aria-label="Tutup kategori">×</button></header><label class="pl-discover-modal-search"><span>' + renderIcon('search') + '</span><input type="search" placeholder="Cari kategori..." aria-label="Cari kategori"></label><div class="pl-discover-modal-scroll">' + categoryGroups.map(groupMarkup).join('') + '</div></section></div>';
}

export function mountExploreDiscoveryHeader(root) {
  const form = root?.querySelector('.pl-discover-search');
  const input = form?.querySelector('input');
  const backdrop = root?.querySelector('.pl-discover-modal-backdrop');
  const trigger = root?.querySelector('.pl-discover-all-trigger');
  const close = root?.querySelector('.pl-discover-modal-close');
  const filter = root?.querySelector('.pl-discover-modal-search input');
  if (!form || !input || !backdrop || !trigger || !close || !filter) return () => {};
  let previousOverflow = '';
  let previousFocus = null;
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
  form.addEventListener('submit', submit);
  trigger.addEventListener('click', open);
  close.addEventListener('click', dismiss);
  backdrop.addEventListener('click', outside);
  filter.addEventListener('input', filterGroups);
  document.addEventListener('keydown', keydown);
  return () => {
    form.removeEventListener('submit', submit);
    trigger.removeEventListener('click', open);
    close.removeEventListener('click', dismiss);
    backdrop.removeEventListener('click', outside);
    filter.removeEventListener('input', filterGroups);
    document.removeEventListener('keydown', keydown);
    if (!backdrop.hidden) document.body.style.overflow = previousOverflow;
  };
}
