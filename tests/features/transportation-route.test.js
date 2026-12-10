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
 assert.equal((page.match(/id:'(?:bali-drive|island-transfer|scoot-bali|nusa-chauffeur|city-courier|airport-avanza|airport-xenia|airport-reborn|airport-hiace)'/g)||[]).length,9);
 assert.match(page,/data-transport-airport-search/);
 assert.match(page,/Detail kedatangan penerbangan/);
 assert.match(page,/name="flight"/);
 assert.match(page,/name="arrival" type="datetime-local"/);
 assert.match(page,/Jam penjemputan yang Anda inginkan/);
 assert.match(page,/data-booking-review/);
 assert.match(page,/data-review-edit/);
 assert.match(page,/data-review-confirm/);
 assert.match(page,/Bandar Udara Internasional I Gusti Ngurah Rai/);
 assert.match(page,/Domestik/);
 assert.match(page,/Internasional/);
 assert.match(page,/data-place-search/);
 assert.match(page,/photon\.komoot\.io\/api/);
 assert.match(page,/navigator\.geolocation/);
 assert.match(page,/tidak perlu dimasukkan ulang/);
 assert.match(page,/Cari kendaraan/);
 assert.match(page,/searched:'1'/);
 assert.match(page,/name:'Toyota Avanza'/);
 assert.match(page,/name:'Daihatsu Xenia'/);
 assert.match(page,/name:'Toyota Innova Reborn'/);
 assert.match(page,/name:'Toyota Hiace'/);
 assert.match(page,/data-transport-checkout/);
 assert.match(page,/Tanggal mulai/);
 assert.match(page,/Tanggal selesai \/ kembali/);
 assert.match(page,/belum dikirim/);
 assert.match(css,/\.pl-transportation-page/);
 assert.doesNotMatch(css,/(^|})\s*(body|html|:root)\s*\{/);
});