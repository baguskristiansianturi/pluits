import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Profile tabs keep ordinary posts, Reels, Trips and Blog content separated', async () => {
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  const styles = await read('../../src/features/sosial-pluits/social-pages.css');

  assert.match(profile, /profilePosts=published\.filter\(post=>postKind\(post\)==='feed'\)/);
  assert.match(profile, /profileReels=published\.filter\(post=>postKind\(post\)==='reels'\)/);
  assert.match(profile, /profileTrips=published\.filter\(post=>postKind\(post\)==='trips'\)/);
  assert.match(profile, /data-profile-post-type=/);
  assert.match(profile, /data-profile-tab="blog"/);
  assert.match(styles, /data-profile-panel="blog"\]:not\(\[hidden\]\)/);
});

test('Every published Blog card links directly to a standalone article while the Blog template keeps its own deep links', async () => {
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  const template = await read('../../src/features/sosial-pluits/blog/templates/wix-natural/index.js');
  const reader = await read('../../src/features/sosial-pluits/blog/blog-page.js');

  assert.match(profile, /<a class="social-profile-post pl-profile-blog-card" href="'\+routeHref\('blog'\)\+'\?article='/);
  assert.match(profile, /!item\.privateAt&&!item\.deletedAt&&!item\.scheduledAt/);
  assert.match(template, /get\('article'\)/);
  assert.match(template, /stories\.findIndex\(story => String\(story\.id \|\| ''\) === requestedArticleId\)/);
  assert.match(template, /data-natural-open="' \+ requestedIndex \+ '"/);
  assert.match(reader, /routeQuery\.get\('article'\)/);
  assert.match(reader, /sm-blog-article-content/);
  assert.match(reader, /Semua artikel Blog/);
});
