import { resolveAuthenticatedRoute, resolveRoute } from './routes.js';
import { restoreInitialSession } from './restore-initial-session.js';
import { routeHref } from '../config/paths.js';
import { renderBottomNavigation } from '../design-system/page-shell.js';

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
      mountLazy(() => import('../features/sosial-pluits/social-pages.js'), ({ mountProfilePage }) => mountWithNavigation('profile', () => mountProfilePage({ root, user: session?.user || null, accessToken: session?.access_token || null, isOwnProfile: true })));
      return;
    }
    if (requested === 'blogThemeDiaryFluids') {
      mountLazy(() => import('../features/sosial-pluits/blog/themes/diary-fluids/preview.js'), ({ mountDiaryFluidsPreview }) => mountDiaryFluidsPreview({ root }));
      return;
    }
    if (requested === 'publicBlog') {
      const parts = window.location.pathname.replace(/\/+$/, '').split('/');
      const username = decodeURIComponent(parts[parts.length - 1] || '');
      mountLazy(() => import('../features/sosial-pluits/blog/public-blog-page.js'), ({ mountPublicBlogPage }) => mountPublicBlogPage({ root, username }));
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
      mountLazy(() => import('../features/sosial-pluits/social-pages.js'), ({ mountProfilePage }) => mountWithNavigation('profile', () => mountProfilePage({ root, publicProfile, isOwnProfile: false })));
      return;
    }

    const route = resolveAuthenticatedRoute(requested, Boolean(session));
    if (route !== requested) {
      navigate(route);
      return;
    }

    if (route === 'home') { mountLazy(() => import('../features/home/business-home-page.js'), ({ mountBusinessHomePage }) => mountWithNavigation('', () => mountBusinessHomePage({ root, user: session?.user || null }))); return; }
    if (route === 'venue') { mountLazy(() => import('../features/venue/venue-home-page.js'), ({ mountVenueHomePage }) => mountVenueHomePage({ root, user: session?.user || null })); return; }
    if (route === 'restaurant') { mountLazy(() => import('../features/venue/venue-provider-page.js'), ({ mountVenueProviderPage }) => mountVenueProviderPage({ root, user: session?.user || null })); return; }
    if (route === 'food') { mountLazy(() => import('../features/food/food-page.js'), ({ mountFoodPage }) => mountFoodPage({ root, user: session?.user || null })); return; }
    if (route === 'marketplace') { mountLazy(() => import('../features/marketplace/marketplace-home-page.js'), ({ mountMarketplaceHomePage }) => mountWithNavigation('discover', () => mountMarketplaceHomePage({ root }))); return; }
    if (route === 'accommodation') { mountLazy(() => import('../features/accommodation/accommodation-page.js'), ({ mountAccommodationPage }) => mountWithNavigation('discover', () => mountAccommodationPage({ root }))); return; }
    if (route === 'transportation') { mountLazy(() => import('../features/transportation/transportation-page.js'), ({ mountTransportationPage }) => mountWithNavigation('discover', () => mountTransportationPage({ root }))); return; }
    if (route === 'marketplaceCategory') { const match = window.location.pathname.match(/\/marketplace\/category\/([^/]+)\/?$/); const categorySlug = decodeURIComponent(match?.[1] || ''); mountLazy(() => import('../features/marketplace/marketplace-category-page.js'), ({ mountMarketplaceCategoryPage }) => mountWithNavigation('discover', () => mountMarketplaceCategoryPage({ root, categorySlug }))); return; }
    if (route === 'marketplaceCart') { mountLazy(() => import('../features/marketplace/marketplace-cart-page.js'), ({ mountMarketplaceCartPage }) => mountMarketplaceCartPage({ root, hasSession: Boolean(session) })); return; }
    if (route === 'marketplaceStore') { const match = window.location.pathname.match(/\/marketplace\/store\/([^/]+)\/?$/); const storeSlug = decodeURIComponent(match?.[1] || ''); mountLazy(() => import('../features/marketplace/marketplace-store-page.js'), ({ mountMarketplaceStorePage }) => mountMarketplaceStorePage({ root, storeSlug })); return; }
    if (route === 'marketplaceLive') { const match = window.location.pathname.match(/\/marketplace\/live\/([^/]+)\/?$/); const storeSlug = decodeURIComponent(match?.[1] || ''); mountLazy(() => import('../features/marketplace/marketplace-live-room.js'), ({ mountMarketplaceLiveRoom }) => mountMarketplaceLiveRoom({ root, storeSlug })); return; }
    if (route === 'marketplaceProductDetail') { const match = window.location.pathname.match(/\/marketplace\/product\/([^/]+)\/?$/); const productId = decodeURIComponent(match?.[1] || ''); mountLazy(() => import('../features/marketplace/marketplace-product-detail-page.js'), ({ mountMarketplaceProductPage }) => mountWithNavigation('discover', () => mountMarketplaceProductPage({ root, productId }))); return; }
    if (route === 'social') { mountLazy(() => import('../features/sosial-pluits/home/home-page.js'), ({ mountHomePage }) => mountWithNavigation('social', () => mountHomePage({ root, user: session?.user || null, accessToken: session?.access_token || null, onSignOut: () => authService.signOut() }))); return; }
    if (route === 'blogEditor') { mountLazy(() => import('../features/sosial-pluits/blog/index.js'), ({ mountBlogPage }) => mountBlogPage({ root, user: session?.user || null })); return; }
    if (route === 'blog') { mountLazy(() => import('../features/sosial-pluits/blog/index.js'), ({ mountBlogPage }) => mountWithNavigation('social', () => mountBlogPage({ root, user: session?.user || null }))); return; }
    if (route === 'reels') { mountLazy(() => import('../features/sosial-pluits/reels/index.js'), ({ mountReelsPage }) => mountReelsPage({ root })); return; }
    if (route === 'circle') { navigate('social'); return; }
    if (route === 'messages') { mountLazy(() => import('../features/fluids-messaging/fluids-messaging-page.js'), ({ mountFluidsMessagingPage }) => mountFluidsMessagingPage({ root, user: session?.user || null })); return; }
    if (route === 'settings') { mountLazy(() => import('../features/sosial-pluits/social-pages.js'), ({ mountSettingsPage }) => mountWithNavigation('', () => mountSettingsPage({ root, user: session?.user || null, onSignOut: () => authService.signOut() }))); return; }
    if (route === 'discover') { mountLazy(() => import('../features/sosial-pluits/social-pages.js'), ({ mountDiscoverPage }) => mountWithNavigation('discover', () => mountDiscoverPage({ root, user: session?.user || null }))); return; }
    if (route === 'dashboard') { mountLazy(() => import('../features/dashboard/dashboard-page.js'), ({ mountDashboardPage }) => mountWithNavigation('', () => mountDashboardPage({ root, user: session?.user || null, onSignOut: () => authService.signOut() }))); return; }
    if (route === 'terms' || route === 'privacy') { mountLazy(() => import('../features/legal/policy-page.js'), ({ mountPolicyPage }) => mountWithNavigation('', () => mountPolicyPage({ root, type: route }))); return; }

    if ([
      'about', 'help', 'faq', 'contact', 'guidelines', 'marketplaceInfo',
      'sellerTerms', 'paymentPolicy', 'refundPolicy', 'shippingPolicy',
      'accountDeletion', 'safety', 'cookies', 'privacyChoices', 'complaints',
      'prohibitedItems'
    ].includes(route)) {
      mountLazy(() => import('../features/public-info/public-info-page.js'), ({ mountPublicInfoPage }) => mountWithNavigation('', () => mountPublicInfoPage({ root, type: route })));
      return;
    }

    mountLazy(() => import('../features/auth/auth-page.js'), ({ mountAuthPage }) => mountWithNavigation('', () => mountAuthPage({
      root,
      mode: route,
      authService,
      hasRecoverySession: Boolean(session),
      onAuthenticated(nextSession) {
        session = nextSession;
        if (window.location.pathname.includes('/marketplace/cart/')) { render(); return; }
        navigate('social');
      }
    })));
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

  const appBasePath = new URL(routeHref('home'), window.location.origin).pathname;
  const onInternalNavigation = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin || !destination.pathname.startsWith(appBasePath)) return;
    if (destination.pathname === window.location.pathname && destination.search === window.location.search && destination.hash) return;
    event.preventDefault();
    window.history.pushState({}, '', destination);
    window.scrollTo(0, 0);
    render();
  };
  root.addEventListener('click', onInternalNavigation);

  const onRouteChange = () => {
    window.scrollTo(0, 0);
    render();
  };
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