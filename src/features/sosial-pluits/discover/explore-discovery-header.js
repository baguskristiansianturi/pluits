import { routeHref } from '../../../config/paths.js';
import { renderIcon } from '../../../design-system/icons.js';
import './explore-discovery-header.css';

const primaryCategories = [
  {label:'Hangout',icon:'coffee',query:'Hangout',href:routeHref('venue')},
  {label:'Belanja',icon:'shoppingBag',query:'Belanja',href:routeHref('marketplace')},
  {label:'Destinasi',icon:'mapPin',query:'Destinasi'},
  {label:'Perjalanan',icon:'map',query:'Perjalanan'},
  {label:'Akomodasi',icon:'store',query:'Akomodasi'},
  {label:'Tiket',icon:'calendarClock',query:'Tiket'},
  {label:'Transportasi',icon:'map',query:'Transportasi'},
  {label:'Kuliner',icon:'utensils',query:'Kuliner'},
  {label:'Layanan',icon:'briefcase',query:'Layanan'},
  {label:'Belanja lokal',icon:'shoppingBag',query:'Belanja lokal'},
  {label:'Acara & hiburan',icon:'radio',query:'Acara'},
  {label:'Wisata alam',icon:'sparkles',query:'Wisata alam'},
  {label:'Keluarga',icon:'user',query:'Keluarga'},
  {label:'Kesehatan & kebugaran',icon:'heart',query:'Kesehatan'},
  {label:'Kecantikan & spa',icon:'sparkles',query:'Kecantikan'},
  {label:'Olahraga',icon:'play',query:'Olahraga'},
  {label:'Sewa kendaraan',icon:'map',query:'Sewa kendaraan'},
  {label:'Tiket atraksi',icon:'calendarClock',query:'Tiket atraksi'},
  {label:'Tur & aktivitas',icon:'mapPin',query:'Tur dan aktivitas'},
  {label:'Makanan & minuman',icon:'utensils',query:'Makanan'},
  {label:'Kafe',icon:'coffee',query:'Kafe'},
  {label:'Hotel & resort',icon:'store',query:'Hotel'},
  {label:'Villa & penginapan',icon:'store',query:'Villa'},
  {label:'Transportasi umum',icon:'map',query:'Transportasi umum'},
  {label:'Transfer bandara',icon:'map',query:'Transfer bandara'},
  {label:'Kapal & ferry',icon:'map',query:'Kapal dan ferry'},
  {label:'Taman hiburan',icon:'sparkles',query:'Taman hiburan'},
  {label:'Museum & budaya',icon:'book',query:'Museum'},
  {label:'Pantai & aktivitas air',icon:'mapPin',query:'Pantai'},
  {label:'Komunitas',icon:'user',query:'Komunitas'},
  {label:'Teman & kenalan',icon:'user',query:'Orang'},
  {label:'Postingan & cerita',icon:'story',query:'Cerita'},
  {label:'Reels & video',icon:'film',query:'Reel'},
  {label:'Blog & artikel',icon:'book',query:'Blog'},
  {label:'Siaran langsung',icon:'radio',query:'Live'},
  {label:'Usaha lokal',icon:'store',query:'Usaha lokal'},
  {label:'Jasa profesional',icon:'briefcase',query:'Jasa'},
  {label:'Semua kategori lainnya',icon:'grid',query:'Kategori'}
];

const categoryGroups = [
  {title:'Jelajahi PLUITS',description:'Temukan orang, cerita, dan komunitas.',items:[ 'Teman & kenalan','Komunitas','Postingan & cerita','Reels & video','Blog & artikel','Siaran langsung','Usaha lokal' ]},
  {title:'Hangout & hiburan',description:'Cari tempat untuk bertemu, bersantai, dan menikmati waktu.',items:['Hangout','Kafe','Makanan & minuman','Acara & hiburan','Taman hiburan','Museum & budaya','Olahraga','Kesehatan & kebugaran','Kecantikan & spa','Keluarga']},
  {title:'Belanja & layanan',description:'Temukan produk, toko, dan bantuan yang kamu perlukan.',items:['Belanja','Belanja lokal','Layanan','Jasa profesional']},
  {title:'Destinasi & aktivitas',description:'Jelajahi tempat dan pengalaman baru.',items:['Destinasi','Wisata alam','Pantai & aktivitas air','Tur & aktivitas','Tiket','Tiket atraksi']},
  {title:'Perjalanan & transportasi',description:'Rencanakan perjalanan dari awal sampai tujuan.',items:['Perjalanan','Transportasi','Transportasi umum','Transfer bandara','Sewa kendaraan','Kapal & ferry']},
  {title:'Akomodasi',description:'Temukan tempat menginap sesuai kebutuhan.',items:['Akomodasi','Hotel & resort','Villa & penginapan','Semua kategori lainnya']}
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
const hrefFor = item => item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query || item.label);
const categoryByLabel = label => primaryCategories.find(item => item.label === label) || {label,icon:'sparkles',query:label};

function categoryItem(item) {
  return '<a class="pl-discover-category" href="' + hrefFor(item) + '" aria-label="Jelajahi ' + escapeHtml(item.label) + '"><span class="pl-discover-category-icon">' + renderIcon(item.icon) + '</span><span class="pl-discover-category-label">' + escapeHtml(item.label) + '</span></a>';
}

function groupMarkup(group, index) {
  return '<section class="pl-discover-modal-group" data-category-group><div class="pl-discover-modal-group-heading"><h3>' + group.title + '</h3><p>' + group.description + '</p></div><div class="pl-discover-modal-grid">' + group.items.map(label => categoryItem(categoryByLabel(label))).join('') + '</div></section>';
}

export function renderExploreDiscoveryHeader() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  const visible = primaryCategories;
  return '<section class="pl-discover-intro" aria-label="Pencarian dan kategori Jelajah">'
    + '<form class="pl-discover-search" action="' + routeHref('discover') + '" method="get" role="search"><span class="pl-discover-search-icon">' + renderIcon('search') + '</span><input type="search" name="q" value="' + escapeHtml(query) + '" placeholder="Cari orang, tempat, cerita, dan lainnya..." aria-label="Cari di seluruh PLUITS" autocomplete="off"><button type="submit" aria-label="Cari">' + renderIcon('arrow') + '</button></form>'
    + '<div class="pl-discover-category-heading"><h2>Jelajahi yang kamu suka</h2><p>Temukan tempat, aktivitas, dan berbagai hal menarik di sekitar maupun di mana saja.</p></div>'
    + '<div class="pl-discover-category-row"><div class="pl-discover-category-track" aria-label="Kategori utama">' + visible.map(categoryItem).join('') + '</div><button class="pl-discover-all-trigger" type="button" aria-haspopup="dialog" aria-controls="pl-discover-all-modal"><span class="pl-discover-category-icon">' + renderIcon('grid') + '</span><span class="pl-discover-category-label">Semua</span></button></div>'
    + '</section>'
    + '<div class="pl-discover-modal-backdrop" id="pl-discover-all-modal" hidden><section class="pl-discover-modal" role="dialog" aria-modal="true" aria-labelledby="pl-discover-modal-title"><header class="pl-discover-modal-header"><div><h2 id="pl-discover-modal-title">Semua kategori</h2><p>Jelajahi seluruh pengalaman di PLUITS.</p></div><button class="pl-discover-modal-close" type="button" aria-label="Tutup kategori">' + renderIcon('plus') + '</button></header><label class="pl-discover-modal-search"><span>' + renderIcon('search') + '</span><input type="search" placeholder="Cari kategori..." aria-label="Cari kategori"></label><div class="pl-discover-modal-scroll">' + categoryGroups.map(groupMarkup).join('') + '</div></section></div>';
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
    const query = filter.value.trim().toLocaleLowerCase('id');
    root.querySelectorAll('[data-category-group]').forEach(group => {
      const text = group.textContent.toLocaleLowerCase('id');
      group.hidden = Boolean(query) && !text.includes(query);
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
