import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Jelajah builds deterministic six-card zigzag groups', async () => {
  const [page, styles] = await Promise.all([
    read('../../src/features/social/social-pages.js'),
    read('../../src/features/social/social-pages.css')
  ]);
  assert.match(page, /const renderExploreGroups=\(entries\)/);
  assert.match(page, /for\(let start=0;start<entries\.length;start\+=6\)/);
  assert.match(page, /social-explore-group--'\+side/);
  assert.match(page, /renderExploreGroups\(rankedExploreItems\)/);
  assert.match(styles, /\.social-explore-group--left>\.social-explore-tile:nth-child\(1\)\{grid-column:1 \/ span 2;grid-row:1 \/ span 2\}/);\n  assert.doesNotMatch(styles, /\.social-explore-grid>\.social-explore-tile:nth-child/);\n  assert.doesNotMatch(styles, /\.social-explore-tile::after/);\n  assert.match(styles, /social-explore-poster-fallback/);
  assert.match(styles, /\.social-explore-group--right>\.social-explore-tile:nth-child\(1\)\{grid-column:2 \/ span 2;grid-row:1 \/ span 2\}/);
  for (const n of [2,3,4,5,6]) {
    assert.match(styles, new RegExp('social-explore-group--left>\\.social-explore-tile:nth-child\\(' + n + '\\)'));
    assert.match(styles, new RegExp('social-explore-group--right>\\.social-explore-tile:nth-child\\(' + n + '\\)'));
  }
  assert.match(styles, /\.social-explore-grid \.social-explore-tile\[data-top-ten-rank\]::before/);
});

test('Jelajah preserves Foto, Video, Reel and one-at-a-time autoplay', async () => {
  const page = await read('../../src/features/social/social-pages.js');
  const items = page.slice(page.indexOf(' const exploreItems=['), page.indexOf(' // Keep the discovery set'));
  assert.match(items, /,'Foto',/);
  assert.match(items, /,'Video',/);
  assert.match(items, /,'Reel',/);
  assert.match(page, /data-video-src=/);\n  assert.match(page, /startVideo=\(poster,ratio\)/);\n  assert.match(page, /poster\.dataset\.autoplayBlocked==='true'/);
  assert.match(page, /new IntersectionObserver/);
  assert.match(page, /entry\.intersectionRatio>=0\.35/);
  assert.match(page, /const next=\[\.\.\.visible\.entries\(\)\]/);
  assert.match(page, /next\.src=next\.dataset\.videoSrc/);
  assert.match(page, /const result=video\.play\(\)/);
  assert.match(page, /const restorePoster=\(video,blocked=false,watch=true\)/);
  assert.match(page, /video\.removeAttribute\('src'\)/);
  assert.match(page, /video\.muted=true;video\.defaultMuted=true;video\.volume=0/);
  assert.match(page, /video\.removeAttribute\('controls'\)/);
  assert.match(page, /video\.addEventListener\('canplay',onCanPlay\)/);
  assert.match(page, /if\(activeVideo===video&&token===playToken\)fallbackToPoster\(video\)/);\n  assert.match(page, /video\.replaceWith\(image\)/);\n  assert.match(page, /video\.addEventListener\('error',onVideoError\)/);
  assert.doesNotMatch(page, /catch\(\)=>\{if\(activeVideo===next&&token===playToken\)stop\(next\);\}/);
});
