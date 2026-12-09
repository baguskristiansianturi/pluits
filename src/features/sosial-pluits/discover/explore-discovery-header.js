import { routeHref } from '../../../config/paths.js';
import { renderIcon } from '../../../design-system/icons.js';
import './explore-discovery-header.css';

const categories = [
  {label:'Belanja',icon:'shoppingBag',query:'Belanja',href:routeHref('marketplace'),tone:'mint'},
  {label:'Perjalanan',icon:'map',query:'Perjalanan',tone:'coral'},
  {label:'Akomodasi',icon:'book',query:'Akomodasi',tone:'lavender'},
  {label:'Tiket',icon:'calendarClock',query:'Tiket',tone:'amber'},
  {label:'Transportasi',icon:'mapPin',query:'Transportasi',tone:'sky'},
  {label:'Layanan',icon:'briefcase',query:'Layanan',tone:'rose'},
  {label:'Kuliner',icon:'utensils',query:'Kuliner',tone:'peach'},
  {label:'Lainnya',icon:'sparkles',query:'Lainnya',tone:'aqua'}
];

const highlights = [
  {label:'Cerita & aktivitas',detail:'Lihat yang sedang terjadi',query:'Cerita',tone:'stories'},
  {label:'Reel pilihan',detail:'Video dari komunitas',query:'Reel',tone:'reels'},
  {label:'Tempat menarik',detail:'Temukan sekitar Anda',query:'Tempat',tone:'places'},
  {label:'Inspirasi belanja',detail:'Temukan pilihan baru',query:'Belanja',tone:'shopping'}
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));

function categoryCard(item) {
  const href = item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query);
  return '<a class="pl-discover-service pl-discover-service--' + item.tone + '" href="' + href + '" aria-label="Jelajahi ' + item.label + '"><span class="pl-discover-service-icon">' + renderIcon(item.icon) + '</span><span class="pl-discover-service-label">' + item.label + '</span></a>';
}

function highlightCard(item) {
  const href = routeHref('discover') + '?q=' + encodeURIComponent(item.query);
  return '<a class="pl-discover-highlight pl-discover-highlight--' + item.tone + '" href="' + href + '"><span class="pl-discover-highlight-copy"><strong>' + item.label + '</strong><small>' + item.detail + '</small></span><span class="pl-discover-highlight-arrow">' + renderIcon('arrow') + '</span></a>';
}

export function renderExploreDiscoveryHeader() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  return '<section class="pl-discover-intro" aria-label="Pencarian dan pintasan Jelajah">'
    + '<form class="pl-discover-search" action="' + routeHref('discover') + '" method="get" role="search"><span class="pl-discover-search-icon">' + renderIcon('search') + '</span><input type="search" name="q" value="' + escapeHtml(query) + '" placeholder="Cari apa saja di PLUITS..." aria-label="Cari di seluruh PLUITS" autocomplete="off"><button type="submit" aria-label="Cari">' + renderIcon('arrow') + '</button></form>'
    + '<nav class="pl-discover-services" aria-label="Pintasan kebutuhan">' + categories.map(categoryCard).join('') + '</nav>'
    + '</section>'
    + '<section class="pl-discover-highlights" aria-label="Jelajahi pilihan"><div class="pl-discover-highlights-track">' + highlights.map(highlightCard).join('') + '</div></section>';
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
