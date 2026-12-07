import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Jelajah preserves six-card zigzag groups and Top Ten ranking markers', async () => {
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
});

test('Jelajah cards are sourced from user/feed posts rather than repeated gallery placeholders', async () => {
  const page = await read('../../src/features/social/social-pages.js');
  assert.match(page, /demoFeedPosts\.map\(post=>\(\{\.\.\.post,isDemo:true\}\)\)/);
  assert.match(page, /readExploreLocalPosts/);
  assert.doesNotMatch(page, /const exploreItems=\[\s*\[/);
  assert.doesNotMatch(page, /while\(exploreItems\.length<60\)/);
  assert.doesNotMatch(page, /interactive-examples\.mdn\.mozilla\.net/);
});

test('Opening Jelajah content reuses the homepage post renderer and media interactions', async () => {
  const page = await read('../../src/features/social/social-pages.js');
  assert.match(page, /renderSocialPostCard\(\{\.\.\.item,isDemo:true\}\)/);
  assert.match(page, /mountSocialPostInteractions\(feed\)/);
  assert.match(page, /__pluitsPostCleanup/);
  assert.match(page, /data-explore-feed-item/);
  assert.match(page, /const exploreKind=\(post\)=>post\.type==='video'/);
});

test('Jelajah uses one small, unboxed shared play mark for Video and Reel', async () => {
  const [page, styles] = await Promise.all([
    read('../../src/features/social/social-pages.js'),
    read('../../src/features/social/social-pages.css')
  ]);
  assert.ok(page.includes("const exploreMediaMark='<span class=\"social-explore-media-mark\" aria-hidden=\"true\">'+renderIcon('play')+'</span>';")); 
  assert.match(page, /kind==='Foto'\|\|kind==='Blog'\?'':exploreMediaMark/);
  assert.match(styles, /\.social-explore-media-mark\{[^}]*background:transparent/);
  assert.match(styles, /\.social-explore-media-mark \.ui-icon\{[^}]*width:12px;height:12px/);
  assert.match(styles, /filter:drop-shadow\(0 1px 1\.5px/);
  assert.doesNotMatch(styles, /\.social-explore-media-mark\{[^}]*border-radius:50%/);
});
