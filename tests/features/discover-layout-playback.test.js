import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path,import.meta.url),'utf8');

test('Jelajah page and each section have independent runtime owners', async () => {
  const [page,topTen,people,categories,legacy,legacyCss] = await Promise.all([
    read('../../src/features/sosial-pluits/discover/discover-page.js'),
    read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.js'),
    read('../../src/features/sosial-pluits/discover/people/new-people-section.js'),
    read('../../src/features/sosial-pluits/discover/categories/discover-categories-section.js'),
    read('../../src/features/sosial-pluits/social-pages.js'),
    read('../../src/features/sosial-pluits/social-pages.css')
  ]);
  assert.match(page,/data-social-discover-page/);
  assert.match(page,/renderTopTenGrid/);
  assert.match(page,/renderNewPeopleSection/);
  assert.match(page,/renderDiscoverCategoriesSection/);
  assert.match(legacy,/mountDiscoverFeature/);
  assert.doesNotMatch(legacy,/social-explore|social-people|social-category-grid/);
  assert.doesNotMatch(legacyCss,/social-explore|social-people|social-category-grid/);
  assert.match(topTen,/data-top-ten-grid/);
  assert.match(people,/data-new-people-section/);
  assert.match(categories,/social-discover-categories/);
});

test('Jelajah autoplay is native, muted, visible-only, and fully scoped to its root', async () => {
  const [playback,grid,page,app] = await Promise.all([
    read('../../src/features/sosial-pluits/discover/top-ten/explore-autoplay.js'),
    read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.js'),
    read('../../src/features/sosial-pluits/discover/discover-page.js'),
    read('../../src/app/create-app.js')
  ]);
  assert.match(grid,/mountExploreAutoplay\(root\)/);
  assert.match(grid,/preload="none"/);
  assert.match(playback,/video\.muted = true/);
  assert.match(playback,/video\.playsInline = true/);
  assert.match(playback,/video\.setAttribute\('autoplay'/);
  assert.match(playback,/connection\?\.saveData === true/);
  assert.match(playback,/const MAX_ACTIVE_VIDEOS = 1/);
  assert.match(playback,/video\.removeAttribute\('autoplay'/);
  assert.match(playback,/root\.contains\(video\)/);
  assert.match(playback,/videos\.forEach\(stop\)/);
  assert.match(playback,/videos\.forEach\(release\)/);
  assert.match(playback,/video\.removeAttribute\('src'\)/);
  assert.match(playback,/video\.load\(\)/);
  assert.match(playback,/mutations\?\.disconnect\(\)/);
  assert.match(playback,/mutations\?\.disconnect\(\)/);
  assert.match(playback,/const attempt = video\.play\(\)/);
  assert.match(playback,/if \(saveData\) \{ stop\(video\); return; \}/);
  assert.doesNotMatch(playback,/createElement\(['"]button['"]\)|Lanjutkan untuk pemutaran/i);
  assert.match(page,/cleanupTopTen\(\)/);
  assert.ok(app.includes("if (route === 'home') { cleanupPage = mountWithNavigation"));
  assert.ok(app.includes("if (route === 'marketplace') { cleanupPage = mountWithNavigation"));
  assert.ok(app.includes("if (route === 'settings') { cleanupPage = mountWithNavigation"));
  assert.ok(app.includes("if (route === 'dashboard') { cleanupPage = mountWithNavigation"));
  assert.match(app,/cleanupPage\?\.\(\)/);
  const reelMedia = await read('../../src/features/sosial-pluits/reels/reel-media.js');
  assert.doesNotMatch(reelMedia,/muted autoplay loop playsinline/);
  assert.match(reelMedia,/connection\?\.saveData === true/);
  assert.match(reelMedia,/Do not retry rejected autoplay/);
});

test('Top Ten preserves six-card zigzag composition without decorative rank badges', async () => {
  const [page,styles] = await Promise.all([
    read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.js'),
    read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.css')
  ]);
  assert.match(page,/for \(let start = 0; start < entries\.length; start \+= 6\)/);
  assert.match(page,/social-explore-group--' \+ side/);
  assert.match(page,/renderExploreGroups\(rankedExploreItems\)/);
  assert.match(styles,/\.social-discover-top-ten \.social-explore-group--left>\.social-explore-tile:nth-child\(1\)\{grid-column:1 \/ span 2;grid-row:1 \/ span 2\}/);
  assert.match(styles,/\.social-discover-top-ten \.social-explore-group--right>\.social-explore-tile:nth-child\(1\)\{grid-column:2 \/ span 2;grid-row:1 \/ span 2\}/);
  assert.doesNotMatch(page + styles,/data-top-ten-rank|data-pool-ball|pool-ball|playing-card/i);
  assert.match(styles,/\.social-discover-top-ten \.social-explore-grid\{[^}]*border-inline:1px solid #fff/);
});

test('Top Ten items remain sourced from saved user posts and the existing Feed fixtures', async () => {
  const page = await read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.js');
  assert.match(page,/demoFeedPosts\.map\(post\s*=>\s*\(\{\.\.\.post,isDemo:true\}\)\)/);
  assert.match(page,/readExploreLocalPosts/);
  assert.match(page,/pluits:bagus-feed-posts:v1/);
  assert.doesNotMatch(page,/const exploreItems=\[\s*\[/);
  assert.doesNotMatch(page,/while\(exploreItems\.length<60\)/);
  assert.doesNotMatch(page,/interactive-examples\.mdn\.mozilla\.net/);
});

test('Opening a Top Ten tile reuses the Feed post renderer and cleans up interactions', async () => {
  const page = await read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.js');
  assert.match(page,/renderSocialPostCard\(\{\.\.\.item,isDemo:true\}\)/);
  assert.match(page,/mountSocialPostInteractions\(feed\)/);
  assert.match(page,/__pluitsPostCleanup/);
  assert.match(page,/data-explore-feed-item/);
  assert.match(page,/const exploreKind = post => post\.type === 'video'/);
  assert.match(page,/cleanupAutoplay\(\)/);
});

test('Top Ten uses one small, unboxed registered play icon for Video and Reel', async () => {
  const [page,styles] = await Promise.all([
    read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.js'),
    read('../../src/features/sosial-pluits/discover/top-ten/top-ten-grid.css')
  ]);
  assert.match(page,/renderIcon\('play'\)/);
  assert.match(page,/kind === 'Foto' \|\| kind === 'Blog'/);
  assert.match(styles,/\.social-discover-top-ten \.social-explore-media-mark\{[^}]*background:transparent/);
  assert.match(styles,/\.social-discover-top-ten \.social-explore-media-mark \.ui-icon\{[^}]*width:12px;height:12px/);
  assert.match(styles,/filter:drop-shadow\(0 1px 1\.5px/);
  assert.doesNotMatch(styles,/\.social-discover-top-ten \.social-explore-media-mark\{[^}]*border-radius:50%/);
});

test('Kenalan Baru owns its own distance preview behavior and scoped CSS', async () => {
  const [page,styles] = await Promise.all([
    read('../../src/features/sosial-pluits/discover/people/new-people-section.js'),
    read('../../src/features/sosial-pluits/discover/people/new-people-section.css')
  ]);
  assert.match(page,/data-people-distance/);
  assert.match(page,/data-distance-note/);
  assert.match(page,/new AbortController/);
  assert.match(styles,/\.social-discover-people \.social-people-tinder-grid/);
  assert.doesNotMatch(styles,/^\s*\.social-people-/m);
});

test('Jelajahi lainnya owns its category markup and scoped presentation', async () => {
  const [page,styles] = await Promise.all([
    read('../../src/features/sosial-pluits/discover/categories/discover-categories-section.js'),
    read('../../src/features/sosial-pluits/discover/categories/discover-categories-section.css')
  ]);
  assert.match(page,/Jelajahi lainnya/);
  assert.match(page,/Feed & Reels/);
  assert.match(styles,/\.social-discover-categories \.social-category-grid/);
  assert.doesNotMatch(styles,/^\s*\.social-category-grid/m);
});
