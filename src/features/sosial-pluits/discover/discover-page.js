import { renderTopTenGrid, mountTopTenGridInteractions } from './top-ten/top-ten-grid.js';
import { renderNewPeopleSection, mountNewPeopleSection } from './people/new-people-section.js';
import { renderDiscoverCategoriesSection } from './categories/discover-categories-section.js';
import { renderExploreDiscoveryHeader, mountExploreDiscoveryHeader } from './explore-discovery-header.js';
import './discover-page.css';

export function mountDiscoverPage({root,user=null,renderShell}={}) {
  if (!root || typeof renderShell !== 'function') return () => {};
  root.__pluitsDiscoverCleanup?.();

  const peopleMode = new URLSearchParams(window.location.search).get('mode') === 'people';
  const topTen = renderTopTenGrid();
  const content = '<div class="social-discover-page" data-social-discover-page>'
    + renderExploreDiscoveryHeader()
    + topTen.html
    + renderNewPeopleSection()
    + renderDiscoverCategoriesSection()
    + '</div>';

  root.innerHTML = renderShell(
    'Jelajah',
    'Temukan teman baru, cerita, tempat, komunitas, dan layanan di PLUITS.',
    'discover',
    content
  );
  root.querySelector('.social-intro')?.remove();
  root.querySelector('.social-shell')?.classList.add('social-shell--discover');

  const page = root.querySelector('[data-social-discover-page]');
  const topTenRoot = page?.querySelector('[data-top-ten-grid]');
  const cleanupHeader = mountExploreDiscoveryHeader(page);
  const cleanupTopTen = mountTopTenGridInteractions({root:topTenRoot,rankedItems:topTen.rankedItems});
  const cleanupPeople = mountNewPeopleSection(page);

  if (peopleMode) {
    requestAnimationFrame(() => page?.querySelector('#people')?.scrollIntoView({block:'start',behavior:'smooth'}));
  }

  const cleanup = () => {
    cleanupHeader();
    cleanupTopTen();
    cleanupPeople();
    if (root.__pluitsDiscoverCleanup === cleanup) delete root.__pluitsDiscoverCleanup;
  };
  root.__pluitsDiscoverCleanup = cleanup;
  return cleanup;
}
