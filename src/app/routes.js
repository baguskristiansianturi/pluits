import { APP_ROUTES } from '../config/paths.js';

const ROUTE_KEYS_BY_PATH = new Map(
  Object.entries(APP_ROUTES).map(([key, path]) => [path, key])
);
const PUBLIC_BASE_URL = import.meta.env?.BASE_URL || '/pluits/';
const BASE_PATH = new URL(PUBLIC_BASE_URL, 'https://pluits.invalid').pathname;

export function resolveRoute(pathname = window.location.pathname, search = window.location.search) {
  const query = new URLSearchParams(String(search || '').replace(/^\?/, ''));
  if (query.get('auth') === 'reset') return 'reset';
  if (query.get('auth') === 'verify') return 'verify';

  let path = String(pathname || '/');
  if (path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length);
  path = path.replace(/^\/+|\/+$/g, '');

  if (!path) return 'home';
  // Keep previously shared English URLs resolving while all new links use Indonesian slugs.
  const legacyPublicRoutes = { help: 'help', contact: 'contact', terms: 'terms', privacy: 'privacy' };
  if (Object.hasOwn(legacyPublicRoutes, path)) return legacyPublicRoutes[path];
  if (path === 'blog/editor') return 'blogEditor';
  if (path === 'blog/themes/diary-fluids') return 'blogThemeDiaryFluids';
  if (/^blog\/public\/[^/]+$/.test(path)) return 'publicBlog';
  if (path === 'accommodation' || path.startsWith('accommodation/')) return 'accommodation';
  if (path === 'transportation' || path.startsWith('transportation/')) return 'transportation';
  if (/^profile\/[^/]+$/.test(path)) return 'publicProfile';
  if (/^marketplace\/category\/[^/]+$/.test(path)) return 'marketplaceCategory';
  if (/^marketplace\/product\/[^/]+$/.test(path)) return 'marketplaceProductDetail';
  if (/^marketplace\/store\/[^/]+$/.test(path)) return 'marketplaceStore';
  if (/^marketplace\/live\/[^/]+$/.test(path)) return 'marketplaceLive';
  if (path === 'marketplace/cart') return 'marketplaceCart';
  return ROUTE_KEYS_BY_PATH.get(path) || 'register';
}

// Public pages remain directly accessible without an account session.
// Signed-in visitors are directed away from account-entry pages.
export function resolveAuthenticatedRoute(route, hasSession) {
  if (route === 'circle') return 'social';
  if (hasSession && ['register', 'login', 'forgot'].includes(route)) return 'social';
  return route;
}
