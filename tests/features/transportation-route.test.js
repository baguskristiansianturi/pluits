import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('transportation experience is isolated and supports scheduled provider booking preview',async()=>{
 const [page,css,app,header]=await Promise.all([
  readFile(new URL('../../src/features/transportation/transportation-page.js',import.meta.url),'utf8'),
  readFile(new URL('../../src/features/transportation/transportation-page.css',import.meta.url),'utf8'),
  readFile(new URL('../../src/app/create-app.js',import.meta.url),'utf8'),
  readFile(new URL('../../src/features/sosial-pluits/discover/explore-discovery-header.js',import.meta.url),'utf8')
 ]);
 assert.match(app,/route === 'transportation'.*mountTransportationPage/s);
 assert.match(header,/label:'Transportasi',query:'Transportasi',href:routeHref\('transportation'\)/);
 assert.equal((page.match(/id:'(?:bali-drive|island-transfer|scoot-bali|nusa-chauffeur|bali-shuttle)'/g)||[]).length,5);
 assert.match(page,/data-transport-search/);
 assert.match(page,/data-transport-checkout/);
 assert.match(page,/Tanggal mulai/);
 assert.match(page,/Tanggal selesai \/ kembali/);
 assert.match(page,/permintaan belum dikirim/);
 assert.match(page,/data-transport-sort/);
 assert.match(css,/\.pl-transportation-page/);
 assert.ok(!css.includes('body{')&&!css.includes('html{')&&!css.includes(':root'));
});