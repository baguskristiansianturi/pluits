import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Post creation stays in the Create workspace and stores browser-local media for the feed', async () => {
  const home = await readFile(new URL('../../src/features/social/home/home-page.js', import.meta.url), 'utf8');
  const dashboard = await readFile(new URL('../../src/features/dashboard/dashboard-page.js', import.meta.url), 'utf8');
  assert.match(home, /API_BASE_URL\s*\+\s*'\/v1\/social\/feed/);
  assert.match(home, /pluits:bagus-feed-posts:v1/);
  assert.match(home, /localPostCard/);
  assert.match(dashboard, /id:'post', label:'Post'/);
  assert.match(dashboard, /id="dashboard-post-file-input"[^>]*type="file"[^>]*data-post-file/);
  assert.match(dashboard, /pluits:bagus-feed-posts:v1/);
  assert.match(dashboard, /localStorage\.setItem\(key,JSON\.stringify\(posts\)\)/);
});

test('authenticated session token is passed only to the social home feature', async () => {
  const source = await readFile(new URL('../../src/app/create-app.js', import.meta.url), 'utf8');
  assert.match(source, /mountHomePage\(\{\s*root,\s*user:\s*session\?\.user\s*\|\|\s*null,\s*accessToken:\s*session\?\.access_token/);
});


test('authenticated profile loads only the current account posts from the Go API', async () => {
  const profile = await readFile(new URL('../../src/features/social/social-pages.js', import.meta.url), 'utf8');
  const app = await readFile(new URL('../../src/app/create-app.js', import.meta.url), 'utf8');
  assert.match(profile, /API_BASE_URL\s*\+\s*'\/v1\/social\/posts\/me'/);
  assert.match(profile, /Authorization:\s*'Bearer '\s*\+\s*accessToken/);
  assert.match(profile, /post\.visibility\s*===\s*'private'/);
  assert.match(profile, /controller\.abort\(\)/);
  assert.match(app, /mountProfilePage\(\{\s*root,\s*user:\s*session\?\.user\s*\|\|\s*null,\s*accessToken:\s*session\?\.access_token/);
});


test('new local photo posts reuse the exact Home demo post-card renderer', async () => {
  const home = await readFile(new URL('../../src/features/social/home/home-page.js', import.meta.url), 'utf8');
  assert.match(home, /const localPostCard = \(post\) => \{/);
  assert.match(home, /return renderPostCard\(\{/);
  assert.match(home, /isDemo:true/);
  assert.match(home, /mediaUrl:images\[0\]/);
  assert.match(home, /comments:\[\]/);
  assert.doesNotMatch(home, /global-local-post-gallery/);
});
