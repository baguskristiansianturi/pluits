import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('accommodation experience is isolated and uses the shared PLUITS foundation',async()=>{
 const [page,css,app,header]=await Promise.all([
  readFile(new URL('../../src/features/accommodation/accommodation-page.js',import.meta.url),'utf8'),
  readFile(new URL('../../src/features/accommodation/accommodation-page.css',import.meta.url),'utf8'),
  readFile(new URL('../../src/app/create-app.js',import.meta.url),'utf8'),
  readFile(new URL('../../src/features/sosial-pluits/discover/explore-discovery-header.js',import.meta.url),'utf8')
 ]);
 assert.match(app,/route === 'accommodation'.*mountAccommodationPage/s);
 assert.match(page,/renderPageHeader/);
 assert.match(page,/renderPageFooter/);
 assert.match(page,/data-accommodation-search/);
 assert.match(page,/checkIn/);
 assert.match(page,/checkOut/);
 assert.match(page,/data-guest-step/);
 assert.match(css,/\.pl-accommodation-page/);
 assert.ok(!css.includes('body{')&&!css.includes('html{')&&!css.includes(':root'));
 assert.match(header,/tone:'accommodation',href:routeHref\('accommodation'\)/);
 assert.doesNotMatch(header,/pl-discover-highlight-arrow/);
 assert.match(page,/Informasi properti dan ketersediaan kamar akan ditampilkan setelah data penginapan terhubung/);
});
