import { resolveAuthenticatedRoute, resolveRoute } from './routes.js';
import { restoreInitialSession } from './restore-initial-session.js';
import { routeHref } from '../config/paths.js';
import { renderBottomNavigation } from '../design-system/page-shell.js';
import { mountHomePage } from '../features/sosial-pluits/home/home-page.js';
import { mountBusinessHomePage } from '../features/home/business-home-page.js';
import { mountVenueHomePage } from '../features/venue/venue-home-page.js';
import { mountVenueProviderPage } from '../features/venue/venue-provider-page.js';
import { mountMarketplaceHomePage } from '../features/marketplace/marketplace-home-page.js';
import { mountMarketplaceProductPage } from '../features/marketplace/marketplace-product-detail-page.js';
import { mountMarketplaceCategoryPage } from '../features/marketplace/marketplace-category-page.js';
import { mountMarketplaceCartPage } from '../features/marketplace/marketplace-cart-page.js';
import { mountMarketplaceStorePage } from '../features/marketplace/marketplace-store-page.js';
import { mountMarketplaceLiveRoom } from '../features/marketplace/marketplace-live-room.js';
import { mountBlogPage } from '../features/sosial-pluits/blog/index.js';
import { mountReelsPage } from '../features/sosial-pluits/reels/index.js';
import { mountDiscoverPage, mountProfilePage, mountSettingsPage } from '../features/sosial-pluits/social-pages.js';
import { mountFluidsMessagingPage } from '../features/fluids-messaging/fluids-messaging-page.js';
import { mountDashboardPage } from '../features/dashboard/dashboard-page.js';
import { mountAuthPage } from '../features/auth/auth-page.js';
import { mountPolicyPage } from '../features/legal/policy-page.js';
import { mountPublicInfoPage } from '../features/public-info/public-info-page.js';

export function createApp({ root, authService }) {
  let session = null;
  let ready = false;
  let cleanupPage = null;
  let renderVersion = 0;

  const navigate = (route) => {
    const next = routeHref(route);
    if (window.location.pathname === new URL(next, window.location.origin).pathname) {
      render();
      return;
    }
    window.history.pushState({}, '', next);
    render();
  };

  function mountWithNavigation(active, mount) {
    const cleanup = mount();
    root.querySelectorAll('.global-bottom-nav').forEach((nav) => nav.remove());
    root.insertAdjacentHTML('beforeend', renderBottomNavigation(active));
    return cleanup;
  }

  function mountLazy(loader, mount) {
    const version = renderVersion;
    root.innerHTML = '<main class="app-loading" role="status">Menyiapkan PLUITS…</main>';
    loader().then((module) => {
      if (version !== renderVersion) return;
      cleanupPage = mount(module);
    }).catch((error) => {
      if (version !== renderVersion) return;
      console.error('PLUITS page module failed to load.', error);
      root.innerHTML = '<main class="app-error" role="alert"><p>Halaman belum dapat dimuat.</p><button type="button">Coba lagi</button></main>';
      root.querySelector('button')?.addEventListener('click', render, { once: true });
    });
  }
  function render() {
    renderVersion += 1;
    cleanupPage?.();
    cleanupPage = null;

    if (!ready) {
      root.innerHTML = '<main class="app-loading" role="status">Menyiapkan PLUITS…</main>';
      return;
    }

    const requested = resolveRoute(window.location.pathname, window.location.search);

    // Public profile is intentionally mounted before auth routing. A visitor
    // must be able to inspect a profile even while backend/auth is unavailable.
    if (requested === 'profile') {
      cleanupPage = mountWithNavigation('profile', () => mountProfilePage({ root, user: session?.user || null, accessToken: session?.access_token || null, isOwnProfile: true }));
      return;
    }
    if (requested === 'publicProfile') {
      const pathParts = window.location.pathname.replace(/\/+$/, '').split('/');
      const username = decodeURIComponent(pathParts[pathParts.length - 1] || '');
      const query = new URLSearchParams(window.location.search);
      const publicProfile = {
        username,
        name: query.get('name') || username,
        location: query.get('location') || '',
        avatar: query.get('avatar') || ''
      };
      cleanupPage = mountWithNavigation('profile', () => mountProfilePage({ root, publicProfile, isOwnProfile: false }));
      return;
    }

    const route = resolveAuthenticatedRoute(requested, Boolean(session));
    if (route !== requested) {
      navigate(route);
      return;
    }

    if (route === 'home') { cleanupPage = mountWithNavigation('', () => mountBusinessHomePage({ root, user: session?.user || null })); return; }
    if (route === 'venue') { cleanupPage = mountVenueHomePage({ root, user: session?.user || null }); return; }
    if (route === 'restaurant') { cleanupPage = mountVenueProviderPage({ root, user: session?.user || null }); return; }
    if (route === 'food') { mountLazy(() => import('../features/food/food-page.js'), ({ mountFoodPage }) => mountFoodPage({ root, user: session?.user || null })); return; }
    if (route === 'marketplace') { cleanupPage = mountWithNavigation('discover', () => mountMarketplaceHomePage({ root })); return; }
    if (route === 'accommodation') { mountLazy(() => import('../features/accommodation/accommodation-page.js'), ({ mountAccommodationPage }) => mountWithNavigation('discover', () => mountAccommodationPage({ root }))); return; }
    if (route === 'transportation') { mountLazy(() => import('../features/transportation/transportation-page.js'), ({ mountTransportationPage }) => mountWithNavigation('discover', () => mountTransportationPage({ root }))); return; }
    if (route === 'marketplaceCategory') { const match = window.location.pathname.match(/\/marketplace\/category\/([^/]+)\/?$/); cleanupPage = mountWithNavigation('discover', () => mountMarketplaceCategoryPage({ root, categorySlug: decodeURIComponent(match?.[1] || '') })); return; }
    if (route === 'marketplaceCart') { cleanupPage = mountMarketplaceCartPage({ root, hasSession: Boolean(session) }); return; }
    if (route === 'marketplaceStore') { const match = window.location.pathname.match(/\/marketplace\/store\/([^/]+)\/?$/); cleanupPage = mountMarketplaceStorePage({ root, storeSlug: decodeURIComponent(match?.[1] || '') }); return; }
    if (route === 'marketplaceLive') { const match = window.location.pathname.match(/\/marketplace\/live\/([^/]+)\/?$/); cleanupPage = mountMarketplaceLiveRoom({ root, storeSlug: decodeURIComponent(match?.[1] || '') }); return; }
    if (route === 'marketplaceProductDetail') { const match = window.location.pathname.match(/\/marketplace\/product\/([^/]+)\/?$/); cleanupPage = mountWithNavigation('discover', () => mountMarketplaceProductPage({ root, productId: decodeURIComponent(match?.[1] || '') })); return; }
    if (route === 'social') { cleanupPage = mountWithNavigation('social', () => mountHomePage({ root, user: session?.user || null, accessToken: session?.access_token || null, onSignOut: () => authService.signOut() })); return; }
    if (route === 'blogEditor') { cleanupPage = mountBlogPage({ root, user: session?.user || null }); return; }
    if (route === 'blog') { cleanupPage = mountWithNavigation('social', () => mountBlogPage({ root, user: session?.user || null })); return; }
    if (route === 'reels') { cleanupPage = mountReelsPage({ root }); return; }
    if (route === 'circle') { navigate('social'); return; }
    if (route === 'messages') { cleanupPage = mountFluidsMessagingPage({ root, user: session?.user || null }); return; }
    if (route === 'settings') { cleanupPage = mountWithNavigation('', () => mountSettingsPage({ root, user: session?.user || null, onSignOut: () => authService.signOut() })); return; }
    if (route === 'discover') { cleanupPage = mountWithNavigation('discover', () => mountDiscoverPage({ root, user: session?.user || null })); return; }
    if (route === 'dashboard') { cleanupPage = mountWithNavigation('', () => mountDashboardPage({ root, user: session?.user || null, onSignOut: () => authService.signOut() })); return; }
    if (route === 'terms' || route === 'privacy') { cleanupPage = mountWithNavigation('', () => mountPolicyPage({ root, type: route })); return; }

    if ([
      'about', 'help', 'faq', 'contact', 'guidelines', 'marketplaceInfo',
      'sellerTerms', 'paymentPolicy', 'refundPolicy', 'shippingPolicy',
      'accountDeletion', 'safety', 'cookies', 'privacyChoices', 'complaints',
      'prohibitedItems'
    ].includes(route)) {
      cleanupPage = mountWithNavigation('', () => mountPublicInfoPage({ root, type: route }));
      return;
    }

    cleanupPage = mountWithNavigation('', () => mountAuthPage({
      root,
      mode: route,
      authService,
      hasRecoverySession: Boolean(session),
      onAuthenticated(nextSession) {
        session = nextSession;
        if (window.location.pathname.includes('/marketplace/cart/')) { render(); return; }
        navigate('social');
      }
    }));
  }

  const unsubscribe = authService.subscribe((event, nextSession) => {
    session = nextSession;
    if (event === 'PASSWORD_RECOVERY') {
      const url = new URL(window.location.href);
      url.searchParams.set('auth', 'reset');
      window.history.replaceState(null, '', url);
    }
    if (event === 'SIGNED_OUT' && ready && ['dashboard', 'social', 'messages', 'settings'].includes(resolveRoute())) {
      navigate('home');
      return;
    }
    if (ready && event === 'SIGNED_IN') { const next = new URLSearchParams(window.location.search).get('next'); if (next && next.startsWith('/pluits/')) { window.history.replaceState({}, '', next); render(); return; } }    if (ready && ['INITIAL_SESSION', 'SIGNED_IN', 'SIGNED_OUT', 'PASSWORD_RECOVERY', 'USER_UPDATED'].includes(event)) render();
  });

  const onRouteChange = () => render();
  window.addEventListener('popstate', onRouteChange);

  const initialSession = restoreInitialSession(authService);

  initialSession.then((initial) => {
    session = initial;
    ready = true;
    if (initial && resolveRoute() === 'home') {
      navigate('social');
      return;
    }
    render();
  });

  return () => {
    renderVersion += 1;
    cleanupPage?.();
    unsubscribe();
    window.removeEventListener('popstate', onRouteChange);
  };
}