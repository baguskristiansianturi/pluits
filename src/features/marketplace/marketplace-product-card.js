import { marketplaceProductHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import { getMarketplaceProductDistanceLabel } from '../../services/location/marketplace-location-service.js';
import './marketplace-product-card.css';

const photo = id => String(id).startsWith('/') ? id : 'https://images.unsplash.com/' + id + '?w=900&h=900&fit=clip&fm=jpg&q=90&bg=ffffff';
const money = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export function renderMarketplaceProductCard(product) {
  const cardType = ['Fashion', 'Beauty', 'Aksesori'].includes(product.category) ? 'fashion'
    : product.category === 'Elektronik' ? 'electronics'
    : product.category === 'Food' ? 'food'
    : product.kind === 'Layanan' ? 'service' : 'general';
  const sku = 'PLUITS-SAMPLE-' + String(product.id).padStart(5, '0');
  const discount = product.old > product.price ? Math.round((1 - product.price / product.old) * 100) : 0;
  const distance = getMarketplaceProductDistanceLabel(product);
  return '<article class="mp-card mp-card--' + cardType + '" itemscope itemtype="https://schema.org/Product" data-sku="' + sku + '" data-product-id="' + product.id + '">'
    + '<div class="mp-card-image"><a class="mp-card-photo-link" href="' + marketplaceProductHref(product.id) + '" aria-label="Lihat ' + esc(product.name) + '">'
    + '<img class="mp-product-photo" src="' + photo(product.image) + '" alt="' + esc(product.alt) + '" loading="lazy" decoding="async" itemprop="image"></a>'
    + '<button class="mp-wish" type="button" aria-label="Simpan ' + esc(product.name) + '" aria-pressed="false">' + renderIcon('heart') + '</button></div>'
    + '<div class="mp-card-body"><a class="mp-card-open" href="' + marketplaceProductHref(product.id) + '">'
    + '<div class="mp-card-kicker" aria-label="Jarak ke toko"><span class="mp-distance-icon">' + renderIcon('mapPin') + '</span><small data-product-distance="' + product.id + '">' + esc(distance || 'Jarak belum tersedia') + '</small></div>'
    + '<strong class="mp-card-title" itemprop="name">' + esc(product.name) + '</strong></a>'
    + '<div class="mp-price-line"><div class="mp-price-stack">' + (discount ? '<del>' + money(product.old) + '</del>' : '')
    + '<b><span itemprop="offers" itemscope itemtype="https://schema.org/Offer"><meta itemprop="priceCurrency" content="IDR"><meta itemprop="availability" content="https://schema.org/InStock"><span itemprop="price" content="' + product.price + '">' + money(product.price) + '</span></span></b></div>'
    + (discount ? '<span class="mp-price-discount">-' + discount + '%</span>' : '') + '</div></div></article>';
}

export function refreshMarketplaceProductDistances(root, products) {
  root.querySelectorAll('[data-product-distance]').forEach(node => {
    const product = products.find(item => String(item.id) === node.dataset.productDistance);
    const distance = product ? getMarketplaceProductDistanceLabel(product) : null;
    node.textContent = distance || 'Jarak belum tersedia';
  });
}
