import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Create Post accepts text-only or photo posts and stores them in the shared local feed', async () => {
  const dashboard = await read('../../src/features/dashboard/dashboard-page.js');
  const socialHome = await read('../../src/features/social/home/home-page.js');
  const profile = await read('../../src/features/social/social-pages.js');
  assert.match(dashboard, /name="postImage" accept="image/publishedAt:now///publishedAt:now/*"/);
  assert.doesNotMatch(dashboard, /name="postImage" accept="image/publishedAt:now///publishedAt:now/*" required/);
  assert.match(dashboard, /if /publishedAt:now/(!caption && !image/publishedAt:now/)/);
  assert.match(dashboard, /pluits:bagus-feed-posts:v1/);
  assert.match(socialHome, /readLocalPosts/publishedAt:now/(/publishedAt:now/)/publishedAt:now/.map/publishedAt:now/(post => /publishedAt:now/(/publishedAt:now/{ at:post/publishedAt:now/.createdAt/);
  assert.match(socialHome, /readPublishedBlogPosts/publishedAt:now/(/publishedAt:now/)/publishedAt:now/.map/publishedAt:now/(post => /publishedAt:now/(/publishedAt:now/{ at:post/publishedAt:now/.publishedAt/);
  assert.match(socialHome, //publishedAt:now/.sort/publishedAt:now/(/publishedAt:now/(a,b/publishedAt:now/)=>String/publishedAt:now/(b/publishedAt:now/.at/publishedAt:now/)/publishedAt:now/.localeCompare/publishedAt:now/(String/publishedAt:now/(a/publishedAt:now/.at/publishedAt:now/)/publishedAt:now/)/publishedAt:now/)/);
  assert.match(socialHome, /feedTarget/publishedAt:now/.innerHTML=renderLocalFeedPosts/publishedAt:now/(/publishedAt:now/)/publishedAt:now/+/);
  assert.match(profile, /pluits:bagus-feed-posts:v1/);
});

test('Blog setup, draft saving, publishing and same-browser profile display are connected', async () => {
  const blog = await read('../../src/features/social/blog/blog-page.js');
  const profile = await read('../../src/features/social/social-pages.js');
  const app = await read('../../src/app/create-app.js');
  assert.match(app, /route === 'blog'.*mountBlogPage/s);
  assert.match(blog, /data-blog-setup-form/);
  assert.match(blog, /localStorage/publishedAt:now/.setItem/publishedAt:now/(BLOG_PROFILE_KEY/);
  assert.match(blog, /data-blog-editor-form/);
  assert.match(blog, /data-publish-article/);
  assert.match(blog, /publishedAt:now/|/publishedAt:now/|/publishedAt:now/);
  assert.match(blog, /localStorage/publishedAt:now/.setItem/publishedAt:now/(STORAGE_KEY/);
  assert.match(profile, /pluits:bagus-blog-profile:v1/);
  assert.match(profile, /pluits:bagus-blog-drafts:v1/);
  assert.match(profile, /item/publishedAt:now/.publishedAt/);
});


test('Home Blog tab filters the combined public feed and published articles join the mixed stream', async () => {
  const socialHome = await read('../../src/features/social/home/home-page.js');
  assert.match(socialHome, /BLOG_DRAFTS_KEY = 'pluits:bagus-blog-drafts:v1'/);
  assert.match(socialHome, /readPublishedBlogPosts/);
  assert.match(socialHome, /BAGUSIN_MIGRATED_ARTICLE/);
  assert.match(socialHome, //publishedAt:now/.sort/publishedAt:now/(/publishedAt:now/(a,b/publishedAt:now/)=>String/publishedAt:now/(b/publishedAt:now/.at/publishedAt:now/)/publishedAt:now/.localeCompare/publishedAt:now/(String/publishedAt:now/(a/publishedAt:now/.at/publishedAt:now/)/publishedAt:now/)/publishedAt:now/)/);
  assert.match(socialHome, /data-content-tab=/publishedAt:now/"' /publishedAt:now/+ tab/publishedAt:now/.id/);
  assert.doesNotMatch(socialHome, /tab/publishedAt:now/.id==='blog'/publishedAt:now/?<a class=/publishedAt:now/"global-content-tab-link/publishedAt:now/"/);
  assert.match(socialHome, /article && article.publishedAt && !article.privateAt && !article.deletedAt && !article.scheduledAt/);
});
