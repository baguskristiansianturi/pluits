import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Post creation stays in the Create workspace and stores browser-local media for the feed', async () => {
  const home = await readFile(new URL('../../src/features/sosial-pluits/home/home-page.js', import.meta.url), 'utf8');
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
  const profile = await readFile(new URL('../../src/features/sosial-pluits/social-pages.js', import.meta.url), 'utf8');
  const app = await readFile(new URL('../../src/app/create-app.js', import.meta.url), 'utf8');
  assert.match(profile, /API_BASE_URL\s*\+\s*'\/v1\/social\/posts\/me'/);
  assert.match(profile, /Authorization:\s*'Bearer '\s*\+\s*accessToken/);
  assert.match(profile, /renderProfileFeed\(Array\.isArray\(payload\.posts\)\?payload\.posts:\[\]\)/);
  assert.match(profile, /controller\.abort\(\)/);
  assert.match(app, /mountProfilePage\(\{\s*root,\s*user:\s*session\?\.user\s*\|\|\s*null,\s*accessToken:\s*session\?\.access_token/);
});


test('new local photo posts reuse the exact Home demo post-card renderer', async () => {
  const home = await readFile(new URL('../../src/features/sosial-pluits/home/home-page.js', import.meta.url), 'utf8');
  assert.match(home, /const localPostCard = \(post\) => \{/);
  assert.match(home, /return renderPostCard\(\{/);
  assert.match(home, /isDemo:true/);
  assert.match(home, /mediaUrl:images\[0\]/);
  assert.match(home, /comments:\[\]/);
  assert.doesNotMatch(home, /global-local-post-gallery/);
});


test('local Feed posts use Instagram Feed frames and the profile uses the shared post card renderer', async () => {
  const dashboard = await readFile(new URL('../../src/features/dashboard/dashboard-page.js', import.meta.url), 'utf8');
  const home = await readFile(new URL('../../src/features/sosial-pluits/home/home-page.js', import.meta.url), 'utf8');
  const profile = await readFile(new URL('../../src/features/sosial-pluits/social-pages.js', import.meta.url), 'utf8');
  assert.match(dashboard, /portrait34:\{label:'3:4',ratio:3\/4,width:1080,height:1440/);
  assert.match(dashboard, /portrait45:\{label:'4:5',ratio:4\/5,width:1080,height:1350/);
  assert.match(dashboard, /square:\{label:'1:1',ratio:1,width:1080,height:1080/);
  assert.match(dashboard, /landscape:\{label:'1\.91:1',ratio:1080\/566,width:1080,height:566/);
  assert.match(home, /mediaAspectRatio:/);
  assert.match(profile, /renderSocialPostCard\(/);
  assert.match(profile, /social-profile-post-grid/);
  assert.match(profile, /mountSocialPostInteractions\(content\)/);
});


test('profile Feed keeps the three-column grid and opens a scrollable stream of posts', async () => {
  const profile = await readFile(new URL('../../src/features/sosial-pluits/social-pages.js', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../../src/features/sosial-pluits/social-pages.css', import.meta.url), 'utf8');
  assert.match(profile, /social-profile-post-grid/);
  assert.match(styles, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(profile, /data-profile-post-index/);
  assert.match(profile, /data-profile-post-viewer/);
  assert.match(profile, /selectedPosts\.map\(\(post,postIndex\)=>/);
  assert.match(profile, /mountSocialPostInteractions\(content\)/);
  assert.match(profile, /scroll\.scrollTop=selected\?selected\.offsetTop:0/);
  assert.match(styles, /social-profile-post-viewer-scroll[^{]*\{[^}]*overflow-y:auto/s);
  assert.doesNotMatch(profile, /social-profile-feed-stream/);
});


test('multi-image posts render a horizontal swipe carousel in the shared post card', async () => {
  const card = await readFile(new URL('../../src/features/sosial-pluits/post/social-post-card.js', import.meta.url), 'utf8');
  const home = await readFile(new URL('../../src/features/sosial-pluits/home/home-page.js', import.meta.url), 'utf8');
  const profile = await readFile(new URL('../../src/features/sosial-pluits/social-pages.js', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../../src/features/sosial-pluits/post/social-post-card.css', import.meta.url), 'utf8');
  assert.match(card, /data-post-carousel-track/);
  assert.match(home, /mediaUrls:images\.slice\(1\)/);
  assert.match(profile, /mediaUrls:images\.slice\(1\)/);
  assert.match(styles, /scroll-snap-type:x mandatory/);
});


test('Blog public preview uses the isolated Wix Personal Blog Natural template', async () => {
  const blog = await readFile(new URL('../../src/features/sosial-pluits/blog/blog-page.js', import.meta.url), 'utf8');
  const registry = await readFile(new URL('../../src/features/sosial-pluits/blog/templates/registry.js', import.meta.url), 'utf8');
  const template = await readFile(new URL('../../src/features/sosial-pluits/blog/templates/wix-natural/index.js', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../../src/features/sosial-pluits/blog/templates/wix-natural/styles.css', import.meta.url), 'utf8');
  const profile = await readFile(new URL('../../src/features/sosial-pluits/social-pages.js', import.meta.url), 'utf8');
  assert.match(blog, /const BLOG_TEMPLATE = 'WIX_PERSONAL_NATURAL'/);
  assert.match(blog, /mountBlogTemplate/);
  assert.match(registry, /WIX_PERSONAL_NATURAL/);
  assert.match(template, /wix-natural-hero/);
  assert.match(template, /data-natural-menu-toggle/);
  assert.match(template, /wix-natural-mobile-nav/);
  assert.match(template, /aria-expanded/);
  assert.match(template, /wix-natural-story-grid/);
  assert.match(template, /data-natural-open/);
  assert.match(styles, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(styles, /@media\(max-width:767px\)/);
  assert.match(styles, /grid-template-columns:minmax\(0,1fr\)/);
  assert.doesNotMatch(blog, /ARUNARA|AURELIA|STAVERO|BREWNOX|ROVANTA|LUNELLE/);
  assert.match(blog, /sm-blog-control-panel/);
  assert.match(blog, /data-open-blog-settings/);
  assert.match(blog, /data-blog-settings-form/);
  assert.doesNotMatch(blog, /Template Blog<select|data-blog-template-preview/);
  assert.match(blog, /const BLOG_CATEGORIES = \['Cerita','Perjalanan','Keluarga','Pemikiran','Informasi'\]/);
  assert.match(profile, /data-profile-panel="blog"/);
});


test('Blog articles retain the approved shared Blog card composition and account byline', async () => {
  const home = await readFile(new URL('../../src/features/sosial-pluits/home/home-page.js', import.meta.url), 'utf8');
  const card = await readFile(new URL('../../src/features/sosial-pluits/post/social-post-card.js', import.meta.url), 'utf8');
  assert.match(home, /authorName:owner\.name/);
  assert.match(home, /username:owner\.username/);
  assert.match(home, /return renderPostCard\(\{/);
  assert.match(card, /const blog=post\.type==='blog'/);
  assert.doesNotMatch(card, /pl-post-blog-publication/);
});

test('Blog dashboard opens articles only from the cover and title, preserves menu controls, and uses the selected template for owner reading', async () => {
  const blog = await readFile(new URL('../../src/features/sosial-pluits/blog/blog-page.js', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../../src/features/sosial-pluits/blog/blog-page.css', import.meta.url), 'utf8');
  assert.match(blog, /sm-blog-card-open--image/);
  assert.match(blog, /sm-blog-card-title-link/);
  assert.match(blog, /const articleHref = status === 'deleted' \? '' : routeHref\('blog'\)/);
  assert.doesNotMatch(blog, /data-open-owner-article/);
  assert.match(blog, /if \(ownerPreview\)\s*\{\s*return mountBlogTemplate\(/);
  assert.match(blog, /templateId: templateIdFor\(profile\)/);
  assert.match(blog, /root\.querySelectorAll\('\[data-close-editor\]'\)\.forEach/);
  assert.match(blog, /renderPageHeader\(\{ brandHref: routeHref\('social'\), label: 'PLUITS Blog'/);
  assert.match(styles, /\.sm-blog-card-title-link/);
});
