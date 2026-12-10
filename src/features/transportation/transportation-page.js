import { routeHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import { renderPageFooter, renderPageHeader } from '../../design-system/page-shell.js';
import '../../design-system/page-shell.css';
import './transportation-page.css';

const base = routeHref('transportation');
const categories = [
  { id:'all', label:'Semua layanan', icon:'grid' },
  { id:'airport', label:'Antar-jemput bandara', icon:'calendarClock' },
  { id:'car', label:'Sewa mobil', icon:'map' },
  { id:'motor', label:'Rental motor', icon:'mapPin' },
  { id:'chauffeur', label:'Mobil + sopir', icon:'user' },
  { id:'courier', label:'Kurir', icon:'package' }
];
const providers = [
  {id:'bali-drive',name:'Drive & Go Rental',person:'Made Wirawan',initials:'MW',rating:'4,9',reviews:128,area:'Lokasi layanan mengikuti area penyedia',type:'car',seats:6,transmission:'Otomatis',vehicle:'Toyota Avanza Veloz',class:'MPV · Otomatis · 6 penumpang',price:425000,unit:'hari',features:['Lepas kunci','Asuransi dasar','Antar kendaraan'],badge:'Respons cepat',color:'mint',vehicleCode:'AV'},
  {id:'island-transfer',name:'Island Transfer',person:'Komang Aditya',initials:'KA',rating:'4,9',reviews:96,area:'Lokasi layanan mengikuti area penyedia',type:'airport',seats:5,transmission:'Otomatis',vehicle:'Toyota Innova Zenix',class:'Premium MPV · 5 penumpang',price:350000,unit:'perjalanan',features:['Pantau penerbangan','Meet & greet','Bagasi 4 koper'],badge:'Favorit pelanggan',color:'sand',vehicleCode:'IZ'},
  {id:'scoot-bali',name:'Scoot Bali Rental',person:'Putu Mahendra',initials:'PM',rating:'4,8',reviews:214,area:'Lokasi layanan mengikuti area penyedia',type:'motor',seats:2,transmission:'Matic',vehicle:'Honda Vario 160',class:'Matic · 160 cc · 2 helm',price:95000,unit:'hari',features:['2 helm','Jas hujan','Antar ke hotel'],badge:'Pilihan populer',color:'coral',vehicleCode:'V160'},
  {id:'nusa-chauffeur',name:'Nusa Chauffeur',person:'I Gede Surya',initials:'GS',rating:'5,0',reviews:74,area:'Lokasi layanan mengikuti area penyedia',type:'chauffeur',seats:6,transmission:'Manual',vehicle:'Toyota Innova Reborn',class:'Dengan sopir · 6 penumpang',price:850000,unit:'10 jam',features:['Sopir profesional','BBM termasuk','Dalam area layanan penyedia'],badge:'Layanan premium',color:'navy',vehicleCode:'IR'},
  {id:'city-courier',name:'City Courier',person:'Mitra Kurir',initials:'CK',rating:'4,8',reviews:183,area:'Area layanan ditentukan mitra kurir',type:'courier',seats:1,transmission:'Matic',vehicle:'Motor Kurir',class:'Kurir motor · Paket hingga 20 kg',price:25000,unit:'perjalanan',features:['Antar paket langsung','Pelacakan status','Konfirmasi penerima'],badge:'Antar paket',color:'blue',vehicleCode:'CR'}
];

const vehicles = [
 {id:'avanza',name:'Toyota Avanza Veloz',kind:'MPV keluarga',seats:6,bags:3,price:425000,unit:'hari',image:'https://img3.icarcdn.com/1243537/gallery_new-car-mobil123-toyota-avanza-g-mpv-indonesia_000001243537_6af7418d_9d05_4340_97a5_0423e8249cc6.jpg?smia=xTM',providers:['bali-drive'],includes:['Kendaraan dan pengemudi','BBM sesuai paket','Asuransi dasar'],excludes:['Parkir','Tol','Tiket masuk objek wisata'],wait:'Waktu tunggu sesuai kesepakatan penyedia',service:'car'},
 {id:'zenix',name:'Toyota Innova Zenix',kind:'Premium MPV',seats:5,bags:4,price:350000,unit:'perjalanan',image:'https://wijayatoyota.co.id/wp-content/uploads/2025/09/METALIC-3.png',providers:['island-transfer'],includes:['Kendaraan ber-AC','Pengemudi','Meet & greet untuk bandara'],excludes:['Parkir','Tol','Biaya tambahan di luar rute'],wait:'Antar-jemput bandara: gratis tunggu maksimal 60 menit sejak estimasi kedatangan',service:'airport'},
 {id:'vario',name:'Honda Vario 160',kind:'Skuter matic',seats:2,bags:1,price:95000,unit:'hari',image:'https://imgcdn.oto.com/large/gallery/color/73/2569/honda-vario-160-color-362371.jpg',providers:['scoot-bali'],includes:['2 helm','Jas hujan','Antar kendaraan sesuai area'],excludes:['BBM','Parkir','Denda lalu lintas'],wait:'Waktu serah-terima mengikuti kesepakatan penyedia',service:'motor'},
 {id:'innova-reborn',name:'Toyota Innova Reborn',kind:'MPV dengan sopir',seats:6,bags:4,price:850000,unit:'10 jam',image:'https://toyotanasmocojogja.com/wp-content/uploads/2023/01/Toyota-kijang-innova-zenix-683x400.png',providers:['nusa-chauffeur'],includes:['Pengemudi profesional','BBM dalam paket','Layanan hingga 10 jam'],excludes:['Parkir','Tol','Biaya lembur setelah paket'],wait:'Waktu tunggu dan biaya lembur dikonfirmasi sebelum pemesanan',service:'chauffeur'},
 {id:'courier-bike',name:'Motor Kurir',kind:'Pengiriman paket',seats:1,bags:1,price:25000,unit:'perjalanan',image:'https://imgcdn.oto.com/large/gallery/color/73/2569/honda-vario-160-color-362371.jpg',providers:['city-courier'],includes:['Pengambilan dan pengantaran paket','Pembaruan status pengiriman','Konfirmasi penerima'],excludes:['Biaya parkir khusus','Biaya tambahan untuk barang di luar batas ukuran/berat'],wait:'Estimasi dan batas tunggu ditampilkan sebelum konfirmasi',service:'courier'}
];
function vehicleCard(x,v){
 const providerUrl=base+'providers/'+x.id+'/?'+new URLSearchParams(v).toString();
 return '<article class="transport-vehicle-card"><div class="transport-vehicle-photo"><img src="'+x.image+'" alt="'+esc(x.name)+'" loading="lazy"></div><div class="transport-vehicle-content"><span class="transport-provider-badge">'+x.kind+'</span><h3>'+x.name+'</h3><div class="transport-vehicle-facts"><span>♙ '+x.seats+' penumpang</span><span>Bagasi '+x.bags+' koper</span></div><div class="transport-card-price"><strong>'+money(x.price)+'</strong><small>/ '+x.unit+'</small></div><a class="transport-see-providers" href="'+providerUrl+'">Lihat penyedia <span>→</span></a><details class="transport-vehicle-details"><summary>Lihat rincian lengkap <span aria-hidden="true">⌄</span></summary><div class="transport-inclusions"><div><strong>Termasuk</strong><p>'+x.includes.map(esc).join(' · ')+'</p></div><div><strong>Tidak termasuk</strong><p>'+x.excludes.map(esc).join(' · ')+'</p></div><small>'+esc(x.wait)+'</small></div></details></div></article>';
}
function vehicleCatalog(v){
 const list=vehicles.filter(x=>x.service===v.category || v.category==='all');
 return '<section class="transport-vehicle-catalog"><div class="transport-list-heading"><div><span class="transport-eyebrow">PILIH KENDARAAN</span><h2>Kendaraan yang sesuai kebutuhan</h2><p>'+list.length+' pilihan kendaraan</p></div></div><div class="transport-vehicle-grid">'+(list.length?list.map(x=>vehicleCard(x,v)).join(''):'<div class="transport-no-results">Belum ada kendaraan untuk layanan ini.</div>')+'</div></section>';
}
function providerDirectory(vehicleId,v){
 const vehicle=vehicles.find(x=>x.id===vehicleId);
 if(!vehicle)return '<main class="transport-main"><p>Kendaraan tidak ditemukan.</p></main>';
 const available=providers.filter(p=>vehicle.providers.includes(p.id));
 return '<main class="transport-main"><a class="transport-back" href="'+searchHref(v)+'">← Kembali ke pilihan kendaraan</a><div class="transport-results-heading"><div><span class="transport-eyebrow">PENYEDIA TERSEDIA</span><h1>'+esc(vehicle.name)+'</h1><p>'+vehicle.seats+' penumpang · Mulai '+money(vehicle.price)+' / '+vehicle.unit+'</p></div></div><div class="transport-provider-grid">'+available.map(p=>providerCard(p,v)).join('')+'</div></main>';
}

const money = value => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => { const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
const dateOffset = n => { const d=new Date(); d.setDate(d.getDate()+n); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
function params(){const q=new URLSearchParams(location.search);return {category:q.get('category')||'all',pickup:q.get('pickup')||'',destination:q.get('destination')||'',start:q.get('start')||dateOffset(1),end:q.get('end')||dateOffset(2),time:q.get('time')||'10:00',returnTime:q.get('returnTime')||'10:00',people:Math.max(1,Number(q.get('people')||2)),sort:q.get('sort')||'recommended',maxPrice:q.get('maxPrice')||'',seats:q.get('seats')||'',transmission:q.get('transmission')||'',minRating:q.get('minRating')||'',provider:q.get('provider')||'',flight:q.get('flight')||'',arrival:q.get('arrival')||''};}
function searchHref(v){const q=new URLSearchParams();Object.entries(v).forEach(([k,val])=>{if(val!==''&&val!=null)q.set(k,String(val));});return base+'search/?'+q.toString();}
function vehicleArt(p){const x=vehicles.find(v=>v.providers.includes(p.id));return '<div class="transport-vehicle-art"><img src="'+(x?.image||'')+'" alt="'+esc(x?.name||p.vehicle)+'" loading="lazy"></div>';}
function searchForm(v,compact=false){return '';}
function categoryRail(){return '<nav class="transport-category-rail transport-service-choices" aria-label="Pilih layanan transportasi">'+categories.filter(c=>c.id!=='all').map(c=>'<a href="'+searchHref({...params(),category:c.id})+'" class="transport-category transport-service-choice"><span class="transport-category-icon">'+renderIcon(c.icon)+'</span><span>'+c.label+'</span><span class="transport-choice-arrow">'+renderIcon('arrow')+'</span></a>').join('')+'</nav>';}
function renderFilters(v){
 const activeCount=[v.maxPrice,v.seats,v.transmission,v.minRating].filter(Boolean).length;
 return '<details class="transport-filter-panel" '+(activeCount?'open':'')+'><summary>'+renderIcon('settings')+'<span>Filter kendaraan</span><small>'+(activeCount?activeCount+' filter aktif':'Harga, kapasitas, transmisi, rating')+'</small><i aria-hidden="true"></i></summary><form data-transport-filters class="transport-filter-fields">'
 + '<label><span>Harga maksimum</span><input name="maxPrice" type="number" min="0" inputmode="numeric" placeholder="Tanpa batas" value="'+esc(v.maxPrice)+'"></label>'
 + '<label><span>Kapasitas minimum</span><select name="seats"><option value="">Semua kapasitas</option>'+[1,2,4,5,6,7,8,10,12].map(n=>'<option value="'+n+'"'+(v.seats===String(n)?' selected':'')+'>'+n+' orang / kursi</option>').join('')+'</select></label>'
 + '<label><span>Transmisi</span><select name="transmission"><option value="">Semua transmisi</option><option value="Otomatis"'+(v.transmission==='Otomatis'?' selected':'')+'>Otomatis</option><option value="Manual"'+(v.transmission==='Manual'?' selected':'')+'>Manual</option><option value="Matic"'+(v.transmission==='Matic'?' selected':'')+'>Matic</option></select></label>'
 + '<label><span>Rating minimum</span><select name="minRating"><option value="">Semua rating</option><option value="4.5"'+(v.minRating==='4.5'?' selected':'')+'>4,5 ke atas</option><option value="4.8"'+(v.minRating==='4.8'?' selected':'')+'>4,8 ke atas</option><option value="5"'+(v.minRating==='5'?' selected':'')+'>5,0</option></select></label>'
 + '<div class="transport-filter-actions"><a href="'+searchHref({...v,maxPrice:'',seats:'',transmission:'',minRating:''})+'">Hapus semua filter</a><button type="submit">Tampilkan hasil</button></div></form></details>';
}
function providerCard(p,v){return '<article class="transport-provider-card">'+vehicleArt(p)+'<div class="transport-provider-body"><div class="transport-provider-info"><span class="transport-provider-badge">'+p.badge+'</span><h3>'+p.vehicle+'</h3><p class="transport-vehicle-meta">'+p.class+'</p><div class="transport-provider-name"><span class="transport-avatar">'+p.initials+'</span><span><strong>'+p.name+'</strong><small>'+p.area+'</small></span></div><div class="transport-feature-list">'+p.features.map(x=>'<span>'+x+'</span>').join('')+'</div></div><aside class="transport-provider-offer"><div class="transport-rating">★ '+p.rating+' <small>('+p.reviews+' ulasan)</small></div><div class="transport-offer-price"><strong>'+money(p.price)+'</strong><small>/ '+p.unit+'</small></div><a href="'+base+'provider/'+p.id+'/?'+new URLSearchParams(v).toString()+'">Pilih kendaraan '+renderIcon('arrow')+'</a></aside></div></article>';}
function selectedProvider(id){return providers.find(p=>p.id===id)||providers[0];}
function summary(p,v){const days=Math.max(1,Math.round((new Date(v.end+'T12:00:00')-new Date(v.start+'T12:00:00'))/86400000));const quantity=p.type==='airport'||p.type==='courier'?1:p.type==='chauffeur'?Math.max(1,days):days;const label=p.type==='airport'?'1 perjalanan':p.type==='courier'?'1 perjalanan':p.type==='chauffeur'?quantity+' paket 10 jam':quantity+' hari';const total=p.price*quantity*(1);return {days,quantity,label,total};}
function header(){return renderPageHeader({label:'PLUITS',note:'TRANSPORTASI',brandHref:routeHref('home'),items:[{id:'transport',label:'Transportasi',href:base},{id:'discover',label:'Jelajah',route:'discover'}],active:'transport'});}
function footer(){return renderPageFooter({groups:[{title:'Transportasi',items:[{label:'Antar-jemput bandara',href:searchHref({...params(),category:'airport'})},{label:'Sewa mobil',href:searchHref({...params(),category:'car'})},{label:'Rental motor',href:searchHref({...params(),category:'motor'})}]},{title:'Bantuan',items:[{label:'Pusat Bantuan',route:'help'},{label:'Hubungi Kami',route:'contact'}]}],legalLinks:[{label:'Privasi',route:'privacy'},{label:'Ketentuan',route:'terms'}]});}
function renderDetail(p,v){return '<main class="transport-main transport-detail"><a class="transport-back" href="'+base+'providers/'+(vehicles.find(x=>x.providers.includes(p.id))?.id||'')+'/?'+new URLSearchParams(v).toString()+'">← Kembali ke daftar penyedia</a><div class="transport-detail-grid"><section>'+vehicleArt(p)+'<div class="transport-detail-heading"><span class="transport-provider-badge">'+p.badge+'</span><h1>'+p.name+'</h1><p>'+p.area+'</p></div><div class="transport-detail-panel"><h2>Kendaraan yang ditawarkan</h2><h3>'+p.vehicle+'</h3><p>'+p.class+'</p><div class="transport-feature-list">'+p.features.map(x=>'<span>'+x+'</span>').join('')+'</div></div><div class="transport-detail-panel"><h2>Profil penyedia</h2><div class="transport-provider-name"><span class="transport-avatar">'+p.initials+'</span><span><strong>'+p.name+'</strong><small>'+p.person+' · '+p.area+'</small></span></div><p class="transport-muted">Informasi profil, area layanan, dan ketentuan penyedia ditampilkan di sini. Ketersediaan jadwal akan terhubung ke PLUITS Partner.</p></div><div class="transport-detail-panel"><h2>Ulasan pelanggan</h2><div class="transport-rating">★ '+p.rating+' <small>'+p.reviews+' ulasan</small></div><p class="transport-muted">Ringkasan ulasan dan pengalaman pelanggan akan ditampilkan pada bagian ini setelah data ulasan terhubung.</p></div></section><aside class="transport-booking-card"><span class="transport-eyebrow">TARIF KENDARAAN</span><h2>'+money(p.price)+' <small>/ '+p.unit+'</small></h2><p>'+p.vehicle+' · '+p.class+'</p><a class="transport-primary-button" href="'+base+'checkout/'+p.id+'/?'+new URLSearchParams(v).toString()+'">Lanjutkan pemesanan '+renderIcon('arrow')+'</a><small class="transport-muted">Tanggal, lokasi, dan detail perjalanan diisi pada tahap pemesanan.</small></aside></div></main>';}
function renderCheckout(p,v){const s=summary(p,v);return '<main class="transport-main transport-checkout"><a class="transport-back" href="'+base+'provider/'+p.id+'/?'+new URLSearchParams(v).toString()+'">← Kembali ke detail kendaraan</a><div class="transport-checkout-heading"><span class="transport-eyebrow">PEMESANAN TERJADWAL</span><h1>Periksa detail perjalanan</h1><p>Lengkapi kontak dan pastikan jadwal sebelum mengirim permintaan.</p></div><div class="transport-checkout-grid"><form class="transport-checkout-form" data-transport-checkout><section class="transport-detail-panel"><h2>1. Jadwal dan lokasi</h2><div class="transport-contact-grid"><label>Lokasi penjemputan<input name="pickup" required value="'+esc(v.pickup)+'"></label><label>Tujuan<input name="destination" value="'+esc(v.destination)+'"></label><label>Tanggal mulai<input name="start" type="date" min="'+today()+'" required value="'+esc(v.start)+'"></label><label>Tanggal selesai / kembali<input name="end" type="date" min="'+esc(v.start)+'" required value="'+esc(v.end)+'"></label><label>Jam penjemputan<input name="time" type="time" required value="'+esc(v.time)+'"></label><label>Jumlah penumpang<select name="people">'+[1,2,3,4,5,6,7,8,9,10,12,15].map(n=>'<option value="'+n+'"'+(v.people===n?' selected':'')+'>'+n+' orang</option>').join('')+'</select></label></div></section>'+(p.type==='airport'?'<section class="transport-detail-panel"><h2>2. Detail penerbangan</h2><div class="transport-contact-grid"><label>Nomor penerbangan<input name="flight" required value="'+esc(v.flight)+'" placeholder="Contoh: GA 412"></label><label>Estimasi kedatangan<input name="arrival" type="datetime-local" required value="'+esc(v.arrival)+'"></label></div><p class="transport-muted">Waktu tunggu gratis maksimal 60 menit sejak estimasi kedatangan. Setelah itu, biaya tunggu tambahan mengikuti tarif penyedia yang harus ditampilkan dan disetujui sebelum pemesanan.</p></section>':'')+'<section class="transport-detail-panel"><h2>2. Informasi pemesan</h2><div class="transport-contact-grid"><label>Nama lengkap<input name="customer" required placeholder="Nama sesuai identitas"></label><label>Nomor WhatsApp<input name="phone" type="tel" required placeholder="+62 8xx xxxx xxxx"></label><label class="transport-contact-full">Catatan untuk penyedia <small>(opsional)</small><textarea name="note" rows="3" placeholder="Contoh: nomor penerbangan, titik temu, kebutuhan kursi anak..."></textarea></label></div></section><section class="transport-detail-panel"><h2>3. Pembayaran</h2><label class="transport-payment-choice"><input type="radio" name="payment" value="confirm" checked><span><strong>Konfirmasi harga dan pembayaran dengan penyedia</strong><small>Belum ada pembayaran yang diproses di tahap prototipe ini.</small></span></label></section><label class="transport-terms"><input type="checkbox" name="agree" required><span>Saya sudah memeriksa jadwal dan memahami bahwa permintaan ini belum menjadi reservasi terkonfirmasi.</span></label><button class="transport-primary-button" type="submit">Kirim permintaan pemesanan '+renderIcon('arrow')+'</button><p class="transport-form-note" data-checkout-status aria-live="polite">Prototipe alur: data tidak dikirim ke penyedia dan tidak membuat transaksi nyata.</p></form><aside class="transport-booking-card transport-order-summary">'+vehicleArt(p)+'<h2>'+p.vehicle+'</h2><p>'+p.name+' · ★ '+p.rating+'</p><dl><div><dt>Lokasi</dt><dd>'+esc(v.pickup)+'</dd></div><div><dt>Tanggal mulai</dt><dd>'+esc(v.start)+' · '+esc(v.time)+'</dd></div><div><dt>Selesai / kembali</dt><dd>'+esc(v.end)+'</dd></div><div><dt>Penumpang</dt><dd>'+v.people+' orang</dd></div><div><dt>Durasi</dt><dd>'+s.label+'</dd></div></dl><div class="transport-total"><span>Estimasi total</span><strong>'+money(s.total)+'</strong></div><small class="transport-muted">Belum termasuk biaya tambahan yang belum dikonfirmasi.</small></aside></div></main>';}
export function mountTransportationPage({root}={}){
 if(!root)return()=>{};
 const v=params();
 const path=location.pathname.replace(/\/+$/,'');
 const providerMatch=path.match(/\/transportation\/provider\/([^/]+)$/);
 const checkoutMatch=path.match(/\/transportation\/checkout\/([^/]+)$/);
 const isSearch=path.includes('/transportation/search');
 const providerDirectoryMatch=path.match(/\/transportation\/providers\/([^/]+)$/);
 const p=selectedProvider((providerMatch||checkoutMatch||{} )[1]||v.provider);
 let content='';
 if(checkoutMatch){content=renderCheckout(p,v);}
 else if(providerMatch){content=renderDetail(p,v);}
 else if(providerDirectoryMatch){content=providerDirectory(providerDirectoryMatch[1],v);}
 else if(!isSearch){
  content='<main class="transport-main"><section class="transport-hero"><div class="transport-hero-copy"><span class="transport-eyebrow">TRANSPORTASI PLUITS</span><h1>Pilih layanan perjalanan</h1></div><div class="transport-hero-art" aria-hidden="true"><span class="transport-hero-road"></span><span class="transport-hero-car"></span></div></section><section class="transport-category-section transport-service-section"><div class="transport-section-title"><span class="transport-eyebrow">LAYANAN TRANSPORTASI</span><h2>Apa yang Anda butuhkan?</h2></div>'+categoryRail()+'</section></main>';
 }else{
  content='<main class="transport-main"><div class="transport-results-heading"><div><span class="transport-eyebrow">KATALOG KENDARAAN</span><h1>'+esc(categories.find(c=>c.id===v.category)?.label||'Pilihan kendaraan')+'</h1><p>Bandingkan jenis kendaraan, kapasitas, harga, dan satuan tarif. Pilih kendaraan untuk melihat penyedianya.</p></div><a class="transport-filter-link" href="'+base+'">Ganti layanan</a></div>'+vehicleCatalog(v)+'</main>';
 }
 root.innerHTML='<div class="pl-transportation-page">'+header()+content+footer()+'</div>';
 const listeners=[];
 root.querySelectorAll('[data-transport-search]').forEach(form=>{
  const submit=e=>{
   e.preventDefault();
   const d=new FormData(form);
   const next={...v,pickup:String(d.get('pickup')||''),destination:String(d.get('destination')||''),start:String(d.get('start')||''),end:String(d.get('end')||''),time:String(d.get('time')||''),people:Number(d.get('people')||1),flight:String(d.get('flight')||''),arrival:String(d.get('arrival')||'')};
   if(next.end<next.start){form.elements.end.setCustomValidity('Tanggal selesai harus sama atau setelah tanggal mulai.');form.elements.end.reportValidity();return;}
   location.href=searchHref(next);
  };
  form.addEventListener('submit',submit);listeners.push(()=>form.removeEventListener('submit',submit));
 });
 const sort=root.querySelector('[data-transport-sort]');
 if(sort){const change=()=>location.href=searchHref({...v,sort:sort.value});sort.addEventListener('change',change);listeners.push(()=>sort.removeEventListener('change',change));}
 const filterForm=root.querySelector('[data-transport-filters]');
 if(filterForm){const apply=e=>{e.preventDefault();const d=new FormData(filterForm);location.href=searchHref({...v,maxPrice:String(d.get('maxPrice')||''),seats:String(d.get('seats')||''),transmission:String(d.get('transmission')||''),minRating:String(d.get('minRating')||'')});};filterForm.addEventListener('submit',apply);listeners.push(()=>filterForm.removeEventListener('submit',apply));}
 const checkout=root.querySelector('[data-transport-checkout]');
 if(checkout){
  const submit=e=>{
   e.preventDefault();if(!checkout.reportValidity())return;
   const data=new FormData(checkout);
   const start=String(data.get('start')||v.start),end=String(data.get('end')||v.end);
   if(end<start){checkout.elements.end.setCustomValidity('Tanggal selesai harus sama atau setelah tanggal mulai.');checkout.elements.end.reportValidity();return;}
   checkout.elements.end.setCustomValidity('');
   const next={...v,start,end,time:String(data.get('time')||v.time),pickup:String(data.get('pickup')||v.pickup),destination:String(data.get('destination')||''),people:Number(data.get('people')||1),flight:String(data.get('flight')||v.flight||''),arrival:String(data.get('arrival')||v.arrival||'')};
   const s=summary(p,next),summaryRoot=root.querySelector('.transport-order-summary');
   const rows=summaryRoot.querySelectorAll('dl dd');
   if(rows[0])rows[0].textContent=next.pickup;if(rows[1])rows[1].textContent=next.start+' · '+next.time;if(rows[2])rows[2].textContent=next.end;if(rows[3])rows[3].textContent=next.people+' orang';if(rows[4])rows[4].textContent=s.label;
   const total=summaryRoot.querySelector('.transport-total strong');if(total)total.textContent=money(s.total);
   const status=checkout.querySelector('[data-checkout-status]');status.classList.add('is-warning');status.textContent='Rincian berhasil diperiksa. Permintaan belum dikirim karena koneksi pemesanan penyedia belum diaktifkan.';
  };
  checkout.addEventListener('submit',submit);listeners.push(()=>checkout.removeEventListener('submit',submit));
 }
 return()=>listeners.forEach(fn=>fn());
}
