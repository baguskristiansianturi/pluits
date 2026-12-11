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

test('Profile Blog tab starts empty while the new Blog module owns setup and dashboard entry', async () => {
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  const blog = await read('../../src/features/sosial-pluits/blog/blog-page.js');
  assert.match(profile, /data-profile-tab="blog"/);
  assert.match(profile, /data-profile-panel="blog"/);
  assert.match(profile, /renderLocalBlogPanel=\(\)=>emptyPanel\('Belum ada artikel'/);
  assert.match(blog, /export function mountBlogPage/);
  assert.match(blog, /Buat Blog Baru/);
  assert.match(blog, /Dashboard Blog/);
  assert.match(blog, /\.pluits\.com/);
});
