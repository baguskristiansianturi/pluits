import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Create Post accepts text-only or photo posts and stores them in the shared local feed', async () => {
  const dashboard = await read('../../src/features/dashboard/dashboard-page.js');
  const socialHome = await read('../../src/features/sosial-pluits/home/home-page.js');
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  assert.match(dashboard, /name="postImage" accept="image\\/\\*"/);
  assert.doesNotMatch(dashboard, /name="postImage" accept="image\\/\\*" required/);
  assert.match(dashboard, /if \\(!caption && !image\\)/);
  assert.match(dashboard, /pluits:bagus-feed-posts:v1/);
  assert.match(socialHome, /readLocalPosts\\(\\)\\.map\\(post => \\(\\{ at:post\\.createdAt/);
  assert.match(socialHome, /const readPublishedBlogPosts = \\(\\) => \\[\\]/);
  assert.match(socialHome, /\\.sort\\(\\(a,b\\)=>String\\(b\\.at\\)\\.localeCompare\\(String\\(a\\.at\\)\\)\\)/);
  assert.match(socialHome, /feedTarget\\.innerHTML=renderLocalFeedPosts\\(\\)\\+/);
  assert.match(profile, /pluits:bagus-feed-posts:v1/);
});

test('Blog creation collects a separate blog name and globally unique-style address before opening its dashboard', async () => {
  const blog = await read('../../src/features/sosial-pluits/blog/blog-page.js');
  const app = await read('../../src/app/create-app.js');
  const dashboard = await read('../../src/features/dashboard/dashboard-page.js');
  assert.match(app, /route === 'blog'.*mountBlogPage/s);
  assert.match(dashboard, /id:'blog', label:hasBlog\?'Kelola Blog':'Blog'/);
  assert.match(dashboard, /data-create-action="\' \+ item\\.id/);
  assert.match(dashboard, /routeHref\\('blog'\\)/);
  assert.match(blog, /Buat Blog Baru/);
  assert.match(blog, /name="name"/);
  assert.match(blog, /name="username"/);
  assert.match(blog, /\\.pluits\\.com/);
  assert.match(blog, /data-status/);
  assert.match(blog, /data-blog-form/);
  assert.match(blog, /Dashboard Blog/);
  assert.match(blog, /ownerId/);
  assert.match(blog, /RESERVED/);
  assert.match(blog, /localStorage/);
});

test('Legacy Blog articles are no longer injected into the feed or profile during the restart', async () => {
  const home = await read('../../src/features/sosial-pluits/home/home-page.js');
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  assert.match(home, /const readPublishedBlogPosts = \\(\\) => \\[\\]/);
  assert.doesNotMatch(home, /BAGUSIN_MIGRATED_ARTICLE|pluits:bagus-blog-drafts:v1|pluits:bagus-blog-profile:v1/);
  assert.match(profile, /renderLocalBlogPanel=\\(\\)=>emptyPanel\\('Belum ada artikel'/);
  assert.match(profile, /Belum ada artikel/);
});

test('Legacy Blog publications are excluded from the home mixed stream during the Blog restart', async () => {
  const socialHome = await read('../../src/features/sosial-pluits/home/home-page.js');
  assert.match(socialHome, /const readPublishedBlogPosts = \\(\\) => \\[\\]/);
  assert.doesNotMatch(socialHome, /BAGUSIN_MIGRATED_ARTICLE|pluits:bagus-blog-drafts:v1|pluits:bagus-blog-profile:v1/);
  assert.match(socialHome, /data-content-tab=\\"' \+ tab\\.id/);
});
