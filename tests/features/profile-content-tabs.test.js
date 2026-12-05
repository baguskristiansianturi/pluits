import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Profile tabs keep ordinary posts, Reels, Trips and Blog content separated', async () => {
  const profile = await read('../../src/features/social/social-pages.js');
  const styles = await read('../../src/features/social/social-pages.css');

  assert.match(profile, /profilePosts=published\.filter\(post=>postKind\(post\)==='feed'\)/);
  assert.match(profile, /profileReels=published\.filter\(post=>postKind\(post\)==='reels'\)/);
  assert.match(profile, /profileTrips=published\.filter\(post=>postKind\(post\)==='trips'\)/);
  assert.match(profile, /data-profile-post-type="\'+kind\+'"/);
  assert.match(profile, /data-profile-tab="blog"/);
  assert.match(styles, /data-profile-panel="blog"\]:not\(\[hidden\]\)/);
});

test('Every published Blog card links to its article detail and the Blog template opens deep links', async () => {
  const profile = await read('../../src/features/social/social-pages.js');
  const template = await read('../../src/features/social/blog/templates/wix-natural/index.js');

  assert.match(profile, /<a class="social-profile-post pl-profile-blog-card" href="'\+routeHref\('blog'\)\+'\?preview=1&article='/);
  assert.match(profile, /!item\.privateAt&&!item\.deletedAt&&!item\.scheduledAt/);
  assert.match(template, /get\('article'\)/);
  assert.match(template, /stories\.findIndex\(story => String\(story\.id \|\| ''\) === requestedArticleId\)/);
  assert.match(template, /data-natural-open="' \+ requestedIndex \+ '"/);
});
