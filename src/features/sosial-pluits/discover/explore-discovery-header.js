import { routeHref } from '../../../config/paths.js';
import { renderIcon } from '../../../design-system/icons.js';
import './explore-discovery-header.css';

const categories = [
  {label:'Belanja',icon:'shoppingBag',query:'Belanja',href:routeHref('marketplace')},
  {label:'Perjalanan',icon:'map',query:'Perjalanan'},
  {label:'Akomodasi',icon:'book',query:'Akomodasi'},
  {label:'Tiket',icon:'calendarClock',query:'Tiket'},
  {label:'Transportasi',icon:'mapPin',query:'Transportasi'},
  {label:'Layanan',icon:'briefcase',query:'Layanan'},
  {label:'Kuliner',icon:'utensils',query:'Kuliner'},
  {label:'Lainnya',icon:'grid',query:'Lainnya'}
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));

function categoryCard(item) {
  const href = item.href || routeHref('discover') + '?q=' + encodeURIComponent(item.query);
  return '<a class="pl-discover-service" href="' + href + '" aria-label="Jelajahi ' + item.label + '"><span class="pl-discover-service-icon">' + renderIcon(item.icon) + '</span><span>' + item.label + '</span></a>';
}

export function renderExploreDiscoveryHeader() {
  const query = new URLSearchParams(window.location.search).get('q') || '';
  return '<section class="pl-discover-intro" aria-label="Pencarian dan pintasan Jelajah">'
    + '<div class="pl-discover-heading"><h2>Jelajah</h2></div>'
    + '<form class="pl-discover-search" action="' + routeHref('discover') + '" method="get" role="search"><span class="pl-discover-search-icon">' + renderIcon('search') + '</span><input type="search" name="q" value="' + escapeHtml(query) + '" placeholder="Cari apa saja di PLUITS..." aria-label="Cari di seluruh PLUITS" autocomplete="off"><button type="submit" aria-label="Cari">' + renderIcon('arrow') + '</button></form>'
    + '<nav class="pl-discover-services" aria-label="Pintasan kebutuhan">' + categories.map(categoryCard).join('') + '</nav>'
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
