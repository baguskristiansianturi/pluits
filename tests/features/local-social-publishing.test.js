import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Create Post accepts text-only or photo posts and stores them in the shared local feed', async () => {
  const dashboard = await read('../../src/features/dashboard/dashboard-page.js');
  const socialHome = await read('../../src/features/sosial-pluits/home/home-page.js');
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  assert.ok(dashboard.includes('name="postImage" accept="image/*"'));
  assert.ok(!dashboard.includes('name="postImage" accept="image/*" required'));
  assert.ok(dashboard.includes('pluits:bagus-feed-posts:v1'));
  assert.ok(socialHome.includes('const readPublishedBlogPosts = () => []'));
  assert.ok(profile.includes('pluits:bagus-feed-posts:v1'));
});

test('Blog creation and management route are connected and label changes after a blog is saved', async () => {
  const blog = await read('../../src/features/sosial-pluits/blog/blog-page.js');
  const app = await read('../../src/app/create-app.js');
  const dashboard = await read('../../src/features/dashboard/dashboard-page.js');
  assert.ok(app.includes("if (route === 'blog')"));
  assert.ok(app.includes('mountBlogPage({ root, user: session?.user || null })'));
  assert.ok(dashboard.includes("label:hasBlog?'Kelola Blog':'Blog'"));
  assert.ok(dashboard.includes("window.location.href = routeHref('blog')"));
  assert.ok(blog.includes('Buat Blog Baru'));
  assert.ok(blog.includes('name="name"'));
  assert.ok(blog.includes('name="username"'));
  assert.ok(blog.includes('.pluits.com'));
  assert.ok(blog.includes('data-blog-form'));
  assert.ok(blog.includes('Dashboard Blog'));
  assert.ok(blog.includes('localStorage'));
});

test('Legacy Blog articles remain excluded from the feed during the Blog restart', async () => {
  const home = await read('../../src/features/sosial-pluits/home/home-page.js');
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  assert.ok(home.includes('const readPublishedBlogPosts = () => []'));
  assert.ok(!home.includes('BAGUSIN_MIGRATED_ARTICLE'));
  assert.ok(profile.includes('Belum ada artikel'));
});

test('Legacy Blog publications are excluded from the home mixed stream during the Blog restart', async () => {
  const socialHome = await read('../../src/features/sosial-pluits/home/home-page.js');
  assert.ok(socialHome.includes('const readPublishedBlogPosts = () => []'));
  assert.ok(socialHome.includes('data-content-tab='));
});
