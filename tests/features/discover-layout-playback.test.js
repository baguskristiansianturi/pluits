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

test('Jelajah only mounts real video sources and plays one visible video at a time', async () => {
  const page = await read('../../src/features/social/social-pages.js');
  assert.match(page, /const videoUrl=typeof item\[3\]==='string'/);
  assert.match(page, /if\(item\[1\]==='Foto'\|\|!videoUrl\)return '<img/);
  assert.match(page, /data-video-src="\'+videoUrl\+'"/);
  assert.doesNotMatch(page, /interactive-examples\.mdn\.mozilla\.net\/media\/cc0-videos/);
  assert.match(page, /new IntersectionObserver/);
  assert.match(page, /else\{videos\.forEach\(video=>visible\.set\(video,1\)\);sync\(\);\}/);
  assert.match(page, /entry\.intersectionRatio>=0\.5/);
  assert.match(page, /const next=\[\.\.\.visible\.entries\(\)\]\.sort/);
  assert.match(page, /next\.src=next\.dataset\.videoSrc/);
  assert.match(page, /next\.play\(\)\.then/);
  assert.match(page, /video\.removeAttribute\('src'\)/);
  assert.match(page, /document\.addEventListener\('visibilitychange'/);
  assert.match(page, /suspend\(\)\{suspended=true;playToken\+\+;stop\(activeVideo\);\}/);
  assert.match(page, /observer\?\.disconnect\(\)/);
  assert.match(page, /gridVideoManager\?\.destroy\(\)/);
  assert.match(page, /feedVideoManager\?\.destroy\(\)/);
  assert.match(page, /galleryVideoManager\?\.destroy\(\)/);
});
