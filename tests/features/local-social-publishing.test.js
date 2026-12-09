import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Create Post accepts text-only or photo posts and stores them in the shared local feed', async () => {
  const dashboard = await read('../../src/features/dashboard/dashboard-page.js');
  const socialHome = await read('../../src/features/sosial-pluits/home/home-page.js');
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  assert.match(dashboard, /name="postImage" accept="image\/\*"/);
  assert.doesNotMatch(dashboard, /name="postImage" accept="image\/\*" required/);
  assert.match(dashboard, /if \(!caption && !image\)/);
  assert.match(dashboard, /pluits:bagus-feed-posts:v1/);
  assert.match(socialHome, /readLocalPosts\(\)\.map\(post => \(\{ at:post\.createdAt/);
  assert.match(socialHome, /readPublishedBlogPosts\(\)\.map\(post => \(\{ at:post\.publishedAt/);
  assert.match(socialHome, /\.sort\(\(a,b\)=>String\(b\.at\)\.localeCompare\(String\(a\.at\)\)\)/);
  assert.match(socialHome, /feedTarget\.innerHTML=renderLocalFeedPosts\(\)\+/);
  assert.match(profile, /pluits:bagus-feed-posts:v1/);
});

test('Blog setup, draft saving, publishing and same-browser profile display are connected', async () => {
  const blog = await read('../../src/features/sosial-pluits/blog/blog-page.js');
  const profile = await read('../../src/features/sosial-pluits/social-pages.js');
  const app = await read('../../src/app/create-app.js');
  assert.match(app, /route === 'blog'.*mountBlogPage/s);
  assert.match(blog, /data-blog-setup-form/);
  assert.match(blog, /localStorage\.setItem\(BLOG_PROFILE_KEY/);
  assert.match(blog, /data-blog-editor-form/);
  assert.match(blog, /data-publish-article/);
  assert.match(blog, /publishedAt,feedPostedAt:publishedAt/);
  assert.match(blog, /data-editor-mode/);
  assert.match(blog, /data-format="bold"/);
  assert.match(blog, /metaDescription/);
  assert.match(blog, /data-word-count/);
  assert.match(blog, /wordCount>1000/);
  assert.match(blog, /scheduledAt/);
  assert.match(blog, /localStorage\.setItem\(STORAGE_KEY/);
  assert.match(profile, /pluits:bagus-blog-profile:v1/);
  assert.match(profile, /pluits:bagus-blog-drafts:v1/);
  assert.match(profile, /item\.publishedAt/);
});


test('Home Blog tab filters the combined public feed and published articles join the mixed stream', async () => {
  const socialHome = await read('../../src/features/sosial-pluits/home/home-page.js');
  assert.match(socialHome, /BLOG_DRAFTS_KEY = 'pluits:bagus-blog-drafts:v1'/);
  assert.match(socialHome, /readPublishedBlogPosts/);
  assert.match(socialHome, /BAGUSIN_MIGRATED_ARTICLE/);
  assert.match(socialHome, /\.sort\(\(a,b\)=>String\(b\.at\)\.localeCompare\(String\(a\.at\)\)\)/);
  assert.match(socialHome, /data-content-tab=\"' \+ tab\.id/);
  assert.doesNotMatch(socialHome, /tab\.id==='blog'\?<a class=\"global-content-tab-link\"/);
  assert.match(socialHome, /article && article.publishedAt && !article.privateAt && !article.deletedAt && !article.scheduledAt/);
});
