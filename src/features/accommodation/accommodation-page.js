import { routeHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import { renderPageFooter, renderPageHeader } from '../../design-system/page-shell.js';
import '../../design-system/page-shell.css';
import './accommodation-page.css';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const accommodationHref = routeHref('accommodation');
const types = [
  { id:'all', label:'Semua', icon:'grid' },
  { id:'hotel', label:'Hotel', icon:'briefcase' },
  { id:'villa', label:'Villa', icon:'map' },
  { id:'apartment', label:'Apartemen', icon:'grid' },
  { id:'guesthouse', label:'Guesthouse', icon:'coffee' },
  { id:'resort', label:'Resort', icon:'sparkles' }
];

function queryFromLocation() {
  const params = new URLSearchParams(window.location.search);
  return {
    destination: params.get('destination') || '',
    checkIn: params.get('checkin') || '',
    checkOut: params.get('checkout') || '',
    guests: Number.isFinite(Number(params.get('guests'))) && params.get('guests') !== null ? Math.min(20, Math.max(1, Number(params.get('guests')))) : 2,
    type: params.get('type') || 'all'
  };
}

function searchUrl(values) {
  const params = new URLSearchParams();
  if (values.destination.trim()) params.set('destination', values.destination.trim());
  if (values.checkIn) params.set('checkin', values.checkIn);
  if (values.checkOut) params.set('checkout', values.checkOut);
  params.set('guests', String(values.guests));
  if (values.type && values.type !== 'all') params.set('type', values.type);
  return accommodationHref + 'search/?' + params.toString();
}

function renderSearchForm(values, compact = false) {
  return '<form class="accommodation-search' + (compact ? ' accommodation-search--compact' : '') + '" data-accommodation-search>'
    + '<label class="accommodation-search-field accommodation-search-destination"><span>Lokasi</span><span class="accommodation-search-control">' + renderIcon('mapPin') + '<input name="destination" type="search" value="' + escapeHtml(values.destination) + '" placeholder="Cari kota, area, atau properti" autocomplete="off"></span></label>'
    + '<label class="accommodation-search-field"><span>Check-in</span><input name="checkin" type="date" value="' + escapeHtml(values.checkIn) + '"></label>'
    + '<label class="accommodation-search-field"><span>Check-out</span><input name="checkout" type="date" value="' + escapeHtml(values.checkOut) + '"></label>'
    + '<label class="accommodation-search-field accommodation-search-guests"><span>Tamu</span><span class="accommodation-guest-control"><button type="button" data-guest-step="-1" aria-label="Kurangi tamu">−</button><input name="guests" type="number" min="1" max="20" value="' + values.guests + '" aria-label="Jumlah tamu"><button type="button" data-guest-step="1" aria-label="Tambah tamu">+</button></span></label>'
    + '<button class="accommodation-search-submit" type="submit" aria-label="Cari penginapan">' + renderIcon('search') + '<span>Cari</span></button>'
    + '</form>';
}

function renderTypeRail(active) {
  return '<nav id="accommodation-type-filter" class="accommodation-type-rail" aria-label="Jenis penginapan">' + types.map(type =>
    '<a class="accommodation-type' + (active === type.id ? ' is-active' : '') + '" href="' + (type.id === 'all' ? accommodationHref : searchUrl({...queryFromLocation(),type:type.id})) + '"' + (active === type.id ? ' aria-current="page"' : '') + '><span>' + renderIcon(type.icon) + '</span><small>' + type.label + '</small></a>'
  ).join('') + '</nav>';
}

function renderEmptyState(isSearch, values) {
  return '<section class="accommodation-empty" aria-live="polite"><span class="accommodation-empty-icon">' + renderIcon('search') + '</span>'
    + '<h2>' + (isSearch ? 'Belum ada daftar penginapan yang dapat ditampilkan' : 'Pilihan penginapan segera hadir') + '</h2>'
    + '<p>' + (isSearch ? 'Coba ubah lokasi, tanggal, atau jumlah tamu untuk pencarian berikutnya.' : 'Temukan hotel, villa, apartemen, guesthouse, dan resort dalam satu tempat.') + '</p>'
    + (isSearch ? '<a href="' + accommodationHref + '">Ubah pencarian</a>' : '<span class="accommodation-empty-note">Akomodasi PLUITS</span>')
    + '</section>';
}

function renderUnavailable(title, description) {
  return '<main class="accommodation-main accommodation-main--state"><a class="accommodation-back" href="' + accommodationHref + '">' + renderIcon('chevronDown') + ' Akomodasi</a><section class="accommodation-empty"><span class="accommodation-empty-icon">' + renderIcon('mapPin') + '</span><h1>' + title + '</h1><p>' + description + '</p><a href="' + accommodationHref + '">Kembali ke Akomodasi</a></section></main>';
}

export function mountAccommodationPage({ root } = {}) {
  if (!root) return () => {};
  const basePath = new URL(accommodationHref, window.location.origin).pathname;
  const relativePath = window.location.pathname.startsWith(basePath) ? window.location.pathname.slice(basePath.length).replace(/\/+$/, '') : '';
  const values = queryFromLocation();
  const isSearch = relativePath === 'search';
  const isRooms = relativePath.endsWith('/rooms');
  const isDetail = relativePath.startsWith('stay/') && !isRooms;
  const isCheckout = relativePath === 'checkout';
  const header = renderPageHeader({
    label:'PLUITS',
    note:'AKOMODASI',
    items:[{id:'stays',label:'Penginapan',href:accommodationHref},{id:'discover',label:'Jelajah',route:'discover'}],
    active:'stays',
    brandHref:routeHref('home')
  });
  const footer = renderPageFooter({
    groups:[
      {title:'Akomodasi',items:[{label:'Cari penginapan',href:accommodationHref},{label:'Jelajahi PLUITS',route:'discover'}]},
      {title:'Bantuan',items:[{label:'Pusat Bantuan',route:'help'},{label:'Hubungi Kami',route:'contact'}]}
    ],
    legalLinks:[{label:'Privasi',route:'privacy'},{label:'Ketentuan',route:'terms'}]
  });

  let content = '';
  if (isDetail || isRooms || isCheckout) {
    const title = isCheckout ? 'Pemesanan belum tersedia' : isRooms ? 'Pilihan kamar belum tersedia' : 'Detail penginapan belum tersedia';
    const description = isCheckout ? 'Pilih penginapan dan kamar yang tersedia sebelum melanjutkan pemesanan.' : isRooms ? 'Pilih penginapan terlebih dahulu untuk melihat pilihan kamar dan ketersediaannya.' : 'Periksa kembali tautan atau pilih penginapan dari hasil pencarian.';
    content = renderUnavailable(title, description);
  } else if (isSearch) {
    content = '<main class="accommodation-main accommodation-main--results"><div class="accommodation-results-heading"><div><span class="accommodation-eyebrow">AKOMODASI PLUITS</span><h1>Temukan tempat menginap</h1><p>' + (values.destination ? 'Pencarian di ' + escapeHtml(values.destination) : 'Penginapan untuk perjalanan Anda') + '</p></div><a class="accommodation-filter-button" href="#accommodation-type-filter">' + renderIcon('grid') + '<span>Jenis</span></a></div>'
      + renderSearchForm(values, true) + renderTypeRail(values.type)
      + '<div class="accommodation-results-meta"><strong>Penginapan</strong><span>Daftar penginapan</span></div>'
      + renderEmptyState(true, values) + '</main>';
  } else {
    content = '<main class="accommodation-main"><section class="accommodation-hero"><div class="accommodation-hero-copy"><span class="accommodation-eyebrow">AKOMODASI PLUITS</span><h1>Temukan tempat untuk merasa seperti di rumah.</h1><p>Hotel, villa, apartemen, dan penginapan pilihan untuk setiap perjalanan.</p></div><div class="accommodation-hero-art" aria-hidden="true"><span class="accommodation-art-sun"></span><span class="accommodation-art-hill accommodation-art-hill--back"></span><span class="accommodation-art-hill accommodation-art-hill--front"></span><span class="accommodation-art-building"></span></div></section>'
      + '<section class="accommodation-search-section"><div class="accommodation-section-heading"><span class="accommodation-eyebrow">MULAI PERJALANAN</span><h2>Mau menginap di mana?</h2></div>' + renderSearchForm(values) + '</section>'
      + '<section class="accommodation-types-section"><div class="accommodation-section-heading"><span class="accommodation-eyebrow">PILIHAN MENGINAP</span><h2>Temukan jenis penginapan</h2></div>' + renderTypeRail('all') + '</section>'
      + '<section class="accommodation-discovery-section"><div class="accommodation-section-heading"><span class="accommodation-eyebrow">JELAJAHI</span><h2>Penginapan untuk setiap perjalanan</h2></div>' + renderEmptyState(false, values) + '</section></main>';
  }

  root.innerHTML = '<div class="pl-accommodation-page">' + header + content + footer + '</div>';

  const form = root.querySelector('[data-accommodation-search]');
  const onSubmit = event => {
    event.preventDefault();
    const data = new FormData(form);
    const next = {
      destination:String(data.get('destination') || ''),
      checkIn:String(data.get('checkin') || ''),
      checkOut:String(data.get('checkout') || ''),
      guests:Math.max(1,Math.min(20,Number(data.get('guests') || 1))),
      type:values.type
    };
    if (next.checkIn && next.checkOut && next.checkOut <= next.checkIn) {
      form.querySelector('[name="checkout"]').setCustomValidity('Tanggal check-out harus setelah check-in.');
      form.querySelector('[name="checkout"]').reportValidity();
      return;
    }
    window.location.href = searchUrl(next);
  };
  const onGuestStep = event => {
    const button = event.target.closest('[data-guest-step]');
    if (!button || !form) return;
    const input = form.querySelector('[name="guests"]');
    input.value = String(Math.max(1,Math.min(20,Number(input.value || 1) + Number(button.dataset.guestStep))));
  };
  const onDateChange = event => { if (event.target.name === 'checkout') event.target.setCustomValidity(''); };
  form?.addEventListener('submit', onSubmit);
  form?.addEventListener('click', onGuestStep);
  form?.addEventListener('change', onDateChange);
  return () => {
    form?.removeEventListener('submit', onSubmit);
    form?.removeEventListener('click', onGuestStep);
    form?.removeEventListener('change', onDateChange);
  };
}
