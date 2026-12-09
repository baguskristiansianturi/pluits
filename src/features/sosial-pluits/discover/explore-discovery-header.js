import { routeHref } from '../../../../config/paths.js';
import { renderIcon } from '../../../../design-system/icons.js';
import './explore-discovery-header.css';

const categories = [
  {label:'Transportasi',icon:'map',tone:'mint',query:'Transportasi'},
  {label:'Tiket',icon:'calendarClock',tone:'amber',query:'Tiket'},
  {label:'Akomodasi',icon:'book',tone:'blue',query:'Akomodasi'},
  {label:'Belanja',icon:'shoppingBag',tone:'rose',query:'Belanja',href:routeHref('marketplace')},
  {label:'Kuliner',icon:'coffee',tone:'orange',query:'Kuliner'},
  {label:'Wisata',icon:'mapPin',tone:'violet',query:'Wisata'},
  {label:'Layanan',icon:'briefcase',tone:'teal',query:'Layanan'},
  {label:'Lainnya',icon:'grid',tone:'slate',query:'Layanan lainnya'}
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));

function categoryCard(item) {
  const href = item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query);
  return '<a class="pl-discover-service pl-discover-service--' + item.tone + '" href="' + href + '" aria-label="Jelajahi ' + item.label + '"><span class="pl-discover-service-icon">' + renderIcon(item.icon) + '</span><span>' + item.label + '</span></a>';
}

export function renderExploreDiscoveryHeader() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  return '<section class="pl-discover-intro" aria-label="Pencarian dan kategori Jelajah">'
    + '<div class="pl-discover-heading"><div><span class="pl-discover-eyebrow">DISCOVER MORE</span><h2>Temukan hal menarik</h2><p>Orang, cerita, tempat, dan pengalaman baru.</p></div><span class="pl-discover-heading-mark">' + renderIcon('sparkles') + '</span></div>'
    + '<form class="pl-discover-search" action="' + routeHref('discover') + '" method="get" role="search"><span class="pl-discover-search-icon">' + renderIcon('search') + '</span><input type="search" name="q" value="' + escapeHtml(query) + '" placeholder="Cari orang, tempat, tiket, layanan..." aria-label="Cari di seluruh PLUITS" autocomplete="off"><button type="submit" aria-label="Cari">' + renderIcon('arrow') + '</button></form>'
    + '<div class="pl-discover-service-heading"><strong>Jelajahi layanan</strong><span>Satu tempat, banyak pengalaman</span></div>'
    + '<nav class="pl-discover-services" aria-label="Kategori layanan">' + categories.map(categoryCard).join('') + '</nav>'
    + '<a class="pl-discover-feature" href="' + routeHref('discover') + '?q=' + encodeURIComponent('Wisata') + '"><span class="pl-discover-feature-copy"><small>INSPIRASI PILIHAN</small><strong>Selalu ada cerita baru untuk ditemukan.</strong><span>Jelajahi sekarang ' + renderIcon('arrow') + '</span></span><span class="pl-discover-feature-image" role="img" aria-label="Pemandangan pesisir tropis"></span></a>'
    + '</section>';
}

export function mountExploreDiscoveryHeader(root) {
  const form = root?.querySelector('.pl-discover-search');
  const input = form?.querySelector('input');
  if (!form || !input) return () => {};
  const submit = event => {
    event.preventDefault();
    const query = input.value.trim();
    window.location.href = routeHref('discover') + (query ? '?q=' + encodeURIComponent(query) : '');
  };
  form.addEventListener('submit', submit);
  return () => form.removeEventListener('submit', submit);
}
