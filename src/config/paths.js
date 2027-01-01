export const APP_ROUTES = Object.freeze({
  venue: 'hangout-leisure',
  restaurant: 'restaurant',
  food: 'food',
  home: '',
  marketplace: 'marketplace',
  accommodation: 'accommodation',
  transportation: 'transportation',
  marketplaceCart: 'marketplace/cart',
  marketplaceStore: 'marketplace/store',
  marketplaceLive: 'marketplace/live',
  social: 'social',
  blog: 'blog',
  reels: 'reels',
  circle: 'circle',
  discover: 'discover',
  dashboard: 'dashboard',
  messages: 'messages',
  profile: 'profile',
  settings: 'settings',
  register: 'register',
  login: 'login',
  forgot: 'forgot',
  reset: 'reset',
  terms: 'syarat-dan-ketentuan',
  privacy: 'kebijakan-privasi',
  about: 'about',
  help: 'bantuan',
  faq: 'faq',
  contact: 'kontak-kami',
  guidelines: 'guidelines',
  marketplaceInfo: 'marketplace-info',
  sellerTerms: 'seller-terms',
  paymentPolicy: 'payment-policy',
  refundPolicy: 'refund-policy',
  shippingPolicy: 'shipping-policy',
  accountDeletion: 'account-deletion',
  safety: 'safety',
  cookies: 'cookies',
  privacyChoices: 'privacy-choices',
  complaints: 'complaints',
  prohibitedItems: 'prohibited-items'
});

const PUBLIC_BASE_URL = import.meta.env?.BASE_URL || '/pluits/';
const BASE_PATH = PUBLIC_BASE_URL.endsWith('/') ? PUBLIC_BASE_URL : PUBLIC_BASE_URL + '/';

export function routeHref(route) {
  if (!Object.prototype.hasOwnProperty.call(APP_ROUTES, route)) {
    throw new TypeError('Unknown PLUITS route: ' + route);
  }
  const slug = APP_ROUTES[route];
  return BASE_PATH + (slug ? slug + '/' : '');
}
export function blogPublicHref(username) {
  return routeHref('blog') + 'public/' + encodeURIComponent(String(username || '').trim()) + '/';
}
export function marketplaceStoreSlug(storeName) {
  return String(storeName || 'toko').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'toko';
}
export function marketplaceStoreHref(storeName) {
  return routeHref('marketplace') + 'store/' + encodeURIComponent(marketplaceStoreSlug(storeName)) + '/';
}
export function marketplaceLiveHref(storeName) {
  return routeHref('marketplace') + 'live/' + encodeURIComponent(marketplaceStoreSlug(storeName)) + '/';
}
export function marketplaceCategorySlug(category) {
  return String(category || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export function marketplaceCategoryHref(category) {
  return routeHref('marketplace') + 'category/' + encodeURIComponent(marketplaceCategorySlug(category)) + '/';
}
export function marketplaceProductHref(productId) {
  const id = encodeURIComponent(String(productId));
  return routeHref('marketplace') + 'product/' + id + '/';
}
