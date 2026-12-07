import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Jelajah keeps one zigzag grid with ten large ranked cards and five small cards between them', async () => {
  const [page, styles] = await Promise.all([
    read('../../src/features/social/social-pages.js'),
    read('../../src/features/social/social-pages.css')
  ]);
  assert.match(page, /const rankedExploreItems=\[\]/);
  assert.match(page, /rankedExploreItems\.push\(\{item,rank:rankIndex\+1\}\)/);
  assert.match(page, /smallItems\.slice\(rankIndex\*5,\(rankIndex\+1\)\*5\)/);
  assert.match(page, /const featured=index%6===0/);
  assert.match(page, /Math\.floor\(index\/6\)%2===0\?'left':'right'/);
  assert.match(page, /class="social-explore-grid">'\+exploreCards/);
  assert.doesNotMatch(page, /social-explore-top-ten-grid|social-top-ten-heading/);
  assert.match(styles, /nth-child\(12n \+ 1\)\{grid-column:1 \/ span 2;grid-row:span 2\}/);
  assert.match(styles, /\.social-explore-grid\{box-sizing:border-box;border-inline:1px solid #fff\}/);
  assert.match(styles, /nth-child\(12n \+ 7\)\{grid-column:2 \/ span 2;grid-row:span 2\}/);
  assert.match(styles, /nth-child\(12n \+ 2\)[\s\S]*?nth-child\(12n \+ 3\)/);
  assert.match(styles, /nth-child\(12n \+ 8\)[\s\S]*?nth-child\(12n \+ 9\)/);
  assert.doesNotMatch(styles, /EXPLORE-GRID-FLOW-005|TOP-TEN-001/);
});

test('Jelajah video and Reel cards autoplay silently in a loop whenever visible', async () => {
  const [page, app] = await Promise.all([
    read('../../src/features/social/social-pages.js'),
    read('../../src/app/create-app.js')
  ]);
  assert.match(page, /<video class="social-explore-autoplay-video" autoplay loop muted playsinline/);
  assert.match(page, /video\.muted=true;video\.defaultMuted=true;video\.playsInline=true;video\.loop=true;video\.autoplay=true/);
  assert.match(page, /new IntersectionObserver/);
  assert.match(page, /entry\.intersectionRatio>=0\.25/);
  assert.match(page, /await video\.play\(\)/);
  assert.match(page, /suspend\(\)\{suspended=true;videos\.forEach\(stop\);\}/);
  assert.match(page, /resume\(\)\{if\(destroyed\)return;suspended=false;sync\(\);\}/);
  assert.match(page, /observer\?\.disconnect\(\)/);
  assert.match(page, /removeAttribute\('src'\)/);
  assert.match(page, /feedVideoManager\?\.destroy\(\)/);
  assert.match(page, /galleryVideoManager\?\.destroy\(\)/);
  assert.match(page, /root\.querySelector\('\[data-explore-viewer\]'\)\?\.remove\(\)/);
  assert.match(page, /root\.addEventListener\('click',handleExploreClick,\{signal:discoverController\.signal\}\)/);
  assert.match(app, /route === 'discover'\) \{ cleanupPage = mountWithNavigation\('discover'/);
});
