import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Jelajah builds deterministic six-card zigzag groups and preserves Top Ten ranks', async () => {
  const [page, styles] = await Promise.all([
    read('../../src/features/social/social-pages.js'),
    read('../../src/features/social/social-pages.css')
  ]);
  assert.match(page, /const renderExploreGroups=\(entries\)/);
  assert.match(page, /for\(let start=0;start<entries\.length;start\+=6\)/);
  assert.match(page, /social-explore-group--'\+side/);
  assert.match(page, /renderExploreGroups\(rankedExploreItems\)/);
  assert.match(styles, /\.social-explore-group--left>\.social-explore-tile:nth-child\(1\)\{grid-column:1 \/ span 2;grid-row:1 \/ span 2\}/);
  assert.match(styles, /\.social-explore-group--right>\.social-explore-tile:nth-child\(1\)\{grid-column:2 \/ span 2;grid-row:1 \/ span 2\}/);
  assert.match(styles, /\.social-explore-grid \.social-explore-tile\[data-top-ten-rank\]::before/);
  assert.doesNotMatch(styles, /\.social-explore-grid>\.social-explore-tile:nth-child/);
  assert.doesNotMatch(styles, /\.social-explore-tile::after/);
  for (const n of [2,3,4,5,6]) {
    assert.match(styles, new RegExp('social-explore-group--left>\\.social-explore-tile:nth-child\\(' + n + '\\)'));
    assert.match(styles, new RegExp('social-explore-group--right>\\.social-explore-tile:nth-child\\(' + n + '\\)'));
  }
});

test('Jelajah keeps Foto, Video and Reel covers without fake autoplay media', async () => {
  const page = await read('../../src/features/social/social-pages.js');
  const items = page.slice(page.indexOf(' const exploreItems=['), page.indexOf(' // Keep the discovery set'));
  assert.match(items, /,'Foto',/);
  assert.match(items, /,'Video',/);
  assert.match(items, /,'Reel',/);
  assert.match(page, /const exploreMedia=\(item,index,context='grid'\)/);
  assert.match(page, /Sampul '\+item\[1\]\.toLowerCase\(\)/);
  assert.doesNotMatch(page, /interactive-examples\.mdn\.mozilla\.net/);
  assert.doesNotMatch(page, /data-video-src/);
  assert.doesNotMatch(page, /observeExploreVideos|social-explore-autoplay-video|video\.play\(\)/);
  assert.doesNotMatch(page, /gridVideoManager|feedVideoManager|galleryVideoManager/);
});

test('Jelajah uses one small, unboxed shared play mark for Video and Reel', async () => {
  const [page, styles] = await Promise.all([
    read('../../src/features/social/social-pages.js'),
    read('../../src/features/social/social-pages.css')
  ]);
  assert.ok(page.includes("const exploreMediaMark='<span class=\"social-explore-media-mark\" aria-hidden=\"true\">'+renderIcon('play')+'</span>';"));
  assert.match(page, /item\[1\]==='Foto'\?'':exploreMediaMark/);
  assert.match(page, /item\[1\]!=='Foto'\?exploreMediaMark/);
  assert.doesNotMatch(page, /renderIcon\('film'\)/);
  assert.match(styles, /\.social-explore-media-mark\{[^}]*background:transparent/);
  assert.match(styles, /\.social-explore-media-mark \.ui-icon\{[^}]*width:12px;height:12px/);
  assert.match(styles, /filter:drop-shadow\(0 1px 1\.5px/);
  assert.doesNotMatch(styles, /\.social-explore-media-mark\{[^}]*border-radius:50%/);
});
