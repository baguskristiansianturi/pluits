import { routeHref } from '../../config/paths.js';
import '../../design-system/page-shell.css';
import { renderPageHeader } from '../../design-system/page-shell.js';
import { renderIcon } from '../../design-system/icons.js';
import './dashboard-page.css';

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const LAYOUT_KEY = 'pluits-dashboard-layout-v1';
const TABS = Object.freeze([
  { id:'dashboard', label:'Dashboard', closable:false },
  { id:'profile', label:'Profil Sosial' },
  { id:'business', label:'Akun Bisnis' },
  { id:'transactions', label:'Transaksi' },
  { id:'settings', label:'Pengaturan' },
  { id:'social', label:'Social Media' },
]);
const MODULE_GROUPS = [
  { label:'UTAMA', items:[{ id:'dashboard', label:'Dashboard', icon:'book' }] },
  { label:'AKUN', items:[
    { id:'profile', label:'Profil Sosial', icon:'eye' },
    { id:'business', label:'Akun Bisnis', icon:'book' },
    { id:'transactions', label:'Transaksi', icon:'arrow' },
    { id:'settings', label:'Pengaturan', icon:'lock' }
  ] },
  { label:'EKOSISTEM PLUITS', items:[
    { id:'social', label:'Social Media', icon:'message', status:'Tampilan awal' },
    { id:'marketplace', label:'Marketplace', icon:'book', status:'Belum tersedia' },
    { id:'tickets', label:'Tickets & Accommodation', icon:'book', status:'Belum tersedia' },
    { id:'geo', label:'Geo Directory', icon:'eye', status:'Belum tersedia' },
    { id:'logistics', label:'Logistics & Transportation', icon:'arrow', status:'Belum tersedia' },
    { id:'wallet', label:'Digital Wallet', icon:'lock', status:'Belum tersedia' }
  ] }
];
const BLOG_TEMPLATES = ['AURELIA','STAVERO','BREWNOX','ROVANTA','LUNELLE'];
const PARTNER_CATEGORIES = Object.freeze([
  { id:'transportation', label:'Transportasi', icon:'arrow', subcategories:[
    ['car-rental','Sewa Mobil','Harian, mingguan, bulanan; dengan atau tanpa pengemudi.'],
    ['motorcycle-rental','Sewa Motor','Penyewaan motor untuk kebutuhan perjalanan.'],
    ['courier','Kurir & Pengiriman','Dokumen, paket, dan pengiriman barang.'],
    ['passenger-transport','Transportasi Penumpang','Antar-jemput, shuttle, travel, dan transfer.'],
    ['freight-transport','Transportasi Barang','Angkutan barang, pindahan, dan logistik.'],
    ['public-transport','Transportasi Umum','Layanan bus dan transportasi publik.']
  ]},
  { id:'commerce', label:'Toko & Perdagangan', icon:'store', subcategories:[
    ['general-retail','Toko Umum & Retail','Toko umum, retail, minimarket, dan toko khusus.'],
    ['fashion','Fashion','Butik, toko pakaian, outlet, pakaian muslim, dan aksesori.'],
    ['electronics','Elektronik & Gadget','HP, komputer, perangkat elektronik, dan aksesori.'],
    ['beauty','Kecantikan','Kosmetik, skincare, dan perlengkapan kecantikan.'],
    ['home-living','Rumah & Perlengkapan','Furnitur, dekorasi, dan kebutuhan rumah.'],
    ['daily-needs','Kebutuhan Harian','Sembako, minimarket, dan toko kelontong.'],
    ['automotive','Otomotif','Suku cadang dan perlengkapan kendaraan.'],
    ['sports','Olahraga','Pakaian, sepatu, dan peralatan olahraga.'],
    ['crafts','Kerajinan & Suvenir','Produk handmade dan kerajinan lokal.'],
    ['other-stores','Toko Lainnya','Jenis perdagangan yang belum tercakup.']
  ]},
  { id:'accommodation', label:'Akomodasi', icon:'mapPin', subcategories:[
    ['hotel','Hotel','Hotel berbintang maupun nonbintang.'],
    ['villa','Villa','Private villa dan akomodasi keluarga.'],
    ['homestay','Homestay','Penginapan rumahan.'],
    ['guest-house','Guest House','Penginapan skala kecil.'],
    ['hostel','Hostel','Dormitory dan penginapan bersama.'],
    ['apartment','Apartemen','Sewa harian maupun jangka panjang.'],
    ['resort','Resort','Resort dan properti liburan.'],
    ['camping','Camping & Glamping','Area camping dan glamping.']
  ]},
  { id:'ticketing-travel','label':'Ticketing & Perjalanan',icon:'fileText',subcategories:[
    ['flight-tickets','Tiket Pesawat','Penerbangan domestik dan internasional.'],
    ['ship-tickets','Tiket Kapal','Ferry dan kapal penumpang.'],
    ['bus-tickets','Tiket Bus','Antarkota dan antarprovinsi.'],
    ['train-tickets','Tiket Kereta','Perjalanan kereta.'],
    ['attraction-tickets','Tiket Atraksi','Tempat wisata dan rekreasi.'],
    ['activity-tickets','Tiket Aktivitas','Aktivitas wisata dan rekreasi.'],
    ['tour-packages','Paket Perjalanan','Paket tour dan perjalanan.']
  ]},
  { id:'professional-services',label:'Layanan Profesional',icon:'briefcase',subcategories:[
    ['creative-design','Desain & Kreatif','Desain grafis, UI/UX, fotografi, dan video.'],
    ['technology-services','Teknologi','Website, aplikasi, dan sistem digital.'],
    ['marketing-services','Pemasaran','Digital marketing, iklan, dan SEO.'],
    ['writing-services','Penulisan','Copywriting, penerjemahan, dan konten.'],
    ['consulting','Konsultan','Bisnis, manajemen, dan konsultasi profesional.'],
    ['education','Pendidikan & Pelatihan','Kursus, les privat, dan pelatihan.'],
    ['maintenance','Perawatan & Pemeliharaan','Kebersihan, perawatan rumah, dan gedung.'],
    ['personal-services','Jasa Personal','Makeup artist, stylist, dan layanan personal.']
  ]},
  { id:'food-beverage',label:'Makanan & Minuman',icon:'coffee',subcategories:[
    ['cafes','Kafe & Coffee Shop','Kafe, coffee shop, dan tempat penyajian minuman.'],
    ['restaurants','Restoran','Restoran, rumah makan, dan penyedia hidangan.'],
    ['catering','Katering','Katering acara dan makanan harian.'],
    ['bakery','Bakery & Pastry','Roti, kue, dan pastry.'],
    ['food-stalls','Kedai & Warung','Penyedia makanan dan minuman.'],
    ['food-producers','Produsen Makanan','Dapur produksi dan makanan siap saji.'],
    ['beverage-providers','Penyedia Minuman','Jus dan minuman kemasan atau racikan.']
  ]},
  { id:'property-space',label:'Properti & Ruang',icon:'map',subcategories:[
    ['property-sale','Jual Properti','Rumah, tanah, dan apartemen.'],
    ['property-rent','Sewa Properti','Rumah, apartemen, dan properti sewa.'],
    ['office-space','Ruang Kantor','Kantor dan ruang kerja.'],
    ['coworking','Co-working Space','Ruang kerja bersama.'],
    ['event-venues','Ruang Acara','Ballroom, aula, dan venue.'],
    ['commercial-space','Ruang Komersial','Ruko, kios, dan ruang usaha.']
  ]},
  { id:'other-partners',label:'Mitra Lainnya',icon:'moreVertical',subcategories:[
    ['event-organizers','Event Organizer','Penyelenggara acara.'],
    ['staffing-providers','Penyedia Tenaga Kerja','Penyedia dan penyalur tenaga kerja.'],
    ['wellness-services','Kesehatan & Kebugaran','Layanan kebugaran dan wellness.'],
    ['communities','Komunitas & Organisasi','Komunitas dan organisasi mitra.'],
    ['other-partner-types','Bidang Lainnya','Bidang mitra yang belum tercakup.']
  ]}
]);

const CLASSIFIED_CATEGORIES = Object.freeze([
  ['job-vacancies','Lowongan Kerja','Full-time, part-time, kontrak, dan freelance.'],
  ['job-seekers','Pencari Kerja','Profil kandidat dan pencarian pekerjaan.'],
  ['classified-property','Iklan Properti','Jual dan sewa properti.'],
  ['classified-vehicles','Iklan Kendaraan','Jual dan sewa kendaraan.'],
  ['used-goods','Barang Bekas','Elektronik, furnitur, dan barang lainnya.'],
  ['classified-services','Penawaran Jasa','Jasa dan kebutuhan tenaga profesional.'],
  ['business-opportunities','Bisnis & Peluang Kemitraan','Jual beli usaha dan peluang kerja sama.'],
  ['other-classifieds','Iklan Lainnya','Iklan yang belum masuk kategori lain.']
]);


function readLayout() {
  try {
    const value = JSON.parse(localStorage.getItem(LAYOUT_KEY) || '{}');
    return {
      leftWidth: Math.min(340, Math.max(190, Number(value.leftWidth) || 238)),
      rightWidth: Math.min(440, Math.max(250, Number(value.rightWidth) || 318)),
      leftOpen: value.leftOpen !== false,
      rightOpen: value.rightOpen !== false
    };
  } catch {
    return { leftWidth:238, rightWidth:318, leftOpen:true, rightOpen:true };
  }
}

function renderEmpty(title, description, icon = 'book') {
  return '<div class="dashboard-empty"><span class="dashboard-empty-icon">' + renderIcon(icon) + '</span><strong>' + title + '</strong><p>' + description + '</p></div>';
}

function renderTabContent(tab, context) {
  const { name, email, initial, selectedBusinessType, selectedTemplate, transactionMode, transactionStatus, settingsSection } = context;
  if (tab === 'profile') {
    return '<section class="dashboard-view" aria-labelledby="view-title">' +
      '<div class="dashboard-view-heading"><div><span class="dashboard-kicker">IDENTITAS PERSONAL</span><h1 id="view-title">Profil Sosial</h1><p>Identitas yang digunakan untuk berinteraksi, membuat konten, dan bertransaksi di PLUITS.</p></div><span class="dashboard-profile-avatar">' + initial + '</span></div>' +
      '<div class="dashboard-panel dashboard-profile-card"><div class="dashboard-profile-identity"><span class="dashboard-profile-avatar dashboard-profile-avatar--large">' + initial + '</span><div><strong>' + name + '</strong><span>' + email + '</span><small>Profil akun PLUITS</small></div></div>' +
      '<div class="dashboard-field-grid"><label>Nama tampilan<input type="text" value="' + name + '" disabled></label><label>Email akun<input type="email" value="' + email + '" disabled></label><label>Username<input type="text" placeholder="Username belum tersedia" disabled></label><label>Bio<input type="text" placeholder="Tambahkan deskripsi singkat" disabled></label></div>' +
      '<div class="dashboard-inline-note">Pengaturan profil akan dihubungkan ke layanan profil PLUITS. Informasi di atas hanya menampilkan identitas akun yang tersedia saat ini.</div></div>' +
      '<div class="dashboard-panel"><div class="dashboard-panel-heading"><div><h2>Konten profil</h2><p>Permukaan publikasi yang terhubung dengan identitas personal.</p></div></div><div class="dashboard-feature-grid">' +
      '<article><span>FEED</span><strong>Postingan</strong><p>Konten dan interaksi personal.</p></article><article><span>REELS</span><strong>Video pendek</strong><p>Video yang dipublikasikan melalui akun sosial.</p></article><article><span>STORY</span><strong>Story</strong><p>Konten sementara dan momen harian.</p></article><article><span>BLOG</span><strong>Personal Blog</strong><p>Artikel dengan template yang disediakan PLUITS.</p></article>' +
      '</div></div></section>';
  }
  if (tab === 'business') {
    return '<section class="dashboard-view" aria-labelledby="view-title"><div class="dashboard-view-heading"><div><span class="dashboard-kicker">IDENTITAS USAHA</span><h1 id="view-title">Akun Bisnis</h1><p>Buat identitas bisnis yang terhubung dengan akun personal PLUITS Anda.</p></div></div>' +
      '<div class="dashboard-panel"><div class="dashboard-panel-heading"><div><h2>Buat akun bisnis</h2><p>Pilih jenis akun sesuai aktivitas usaha. Satu akun bisnis hanya memiliki satu jenis.</p></div><span class="dashboard-status-pill">Rancangan awal</span></div>' +
      '<div class="dashboard-business-options">' +
      [{id:'store',label:'Toko',icon:'store',description:'Untuk usaha yang menjual produk fisik atau digital.'},{id:'cafe',label:'Kafe',icon:'coffee',description:'Untuk usaha kafe dan tempat penyajian minuman.'},{id:'restaurant',label:'Restoran',icon:'utensils',description:'Untuk usaha restoran dan penyedia makanan.'},{id:'service',label:'Layanan Profesional',icon:'briefcase',description:'Untuk penyedia jasa, layanan, dan keahlian profesional.'},{id:'other',label:'Bisnis, Layanan & Tempat Lainnya',icon:'grid',description:'Untuk kategori usaha lain yang belum tercantum.'}].map((item) => '<button type="button" class="dashboard-business-option' + (selectedBusinessType === item.id ? ' is-selected' : '') + '" data-business-type="' + item.id + '" aria-pressed="' + (selectedBusinessType === item.id) + '"><span class="dashboard-option-symbol">' + renderIcon(item.icon) + '</span><strong>' + item.label + '</strong><p>' + item.description + '</p><span>Pilih ' + item.label + '</span></button>').join('') +
      '</div>' +
      '<div class="dashboard-business-next"><span>' + (selectedBusinessType ? 'Pilihan sementara: ' + ({store:'Toko',cafe:'Kafe',restaurant:'Restoran',service:'Layanan Profesional',other:'Bisnis, Layanan & Tempat Lainnya'}[selectedBusinessType] || 'Belum dipilih') : 'Pilih jenis akun bisnis untuk melihat langkah berikutnya.') + '</span><button type="button" disabled>Pengaturan pembuatan belum tersedia</button></div><div class="dashboard-inline-note">Pembuatan akun bisnis menunggu API PLUITS dan pemeriksaan hak akses. Tidak ada data simulasi yang disimpan.</div>' +
      '</div></section>';
  }
  if (tab === 'transactions') {
    return '<section class="dashboard-view" aria-labelledby="view-title"><div class="dashboard-view-heading"><div><span class="dashboard-kicker">PUSAT TRANSAKSI</span><h1 id="view-title">Transaksi</h1><p>Pantau aktivitas pembelian maupun penjualan dari satu akun PLUITS.</p></div></div>' +
      '<div class="dashboard-panel"><div class="dashboard-transaction-switch" role="tablist" aria-label="Jenis transaksi"><button type="button" data-transaction-mode="purchase" class="' + (transactionMode === 'purchase' ? 'is-active' : '') + '" role="tab" aria-selected="' + (transactionMode === 'purchase') + '">Pembelian</button><button type="button" data-transaction-mode="sales" class="' + (transactionMode === 'sales' ? 'is-active' : '') + '" role="tab" aria-selected="' + (transactionMode === 'sales') + '">Penjualan</button></div>' +
      '<div class="dashboard-order-filters">' + [{id:'all',label:'Semua'},{id:'waiting',label:'Menunggu pembayaran'},{id:'processing',label:'Diproses'},{id:'shipping',label:'Dikirim'},{id:'completed',label:'Selesai'},{id:'cancelled',label:'Dibatalkan'}].map((item) => '<button type="button" data-transaction-status="' + item.id + '" class="' + (transactionStatus === item.id ? 'is-current' : '') + '">' + item.label + '</button>').join('') + '</div>' +
      renderEmpty(transactionMode === 'purchase' ? 'Belum ada pembelian' : 'Belum ada penjualan', transactionMode === 'purchase' ? 'Pesanan yang Anda lakukan di PLUITS akan tercatat dan dapat dipantau dari sini.' : 'Pesanan dari pelanggan pada akun bisnis Anda akan tercatat dan dapat dikelola dari sini.','arrow') +
      '</div><div class="dashboard-inline-note">Status pembayaran, konfirmasi pesanan, pengiriman, dan penyelesaian transaksi akan menggunakan data transaksi sebenarnya. Belum ada data contoh yang ditampilkan.</div></section>';
  }
  if (tab === 'settings') {
    const sections = [
      { id:'account', label:'Akun & keamanan', title:'Akun & keamanan', desc:'Informasi login, keamanan akun, dan pengelolaan sesi.' },
      { id:'privacy', label:'Privasi', title:'Privasi', desc:'Kontrol visibilitas profil, interaksi, dan preferensi privasi.' },
      { id:'addresses', label:'Alamat', title:'Alamat', desc:'Alamat pribadi dan alamat tujuan untuk kebutuhan transaksi.' },
      { id:'bank', label:'Rekening', title:'Rekening', desc:'Informasi rekening untuk kebutuhan pembayaran dan pencairan.' },
      { id:'notifications', label:'Notifikasi', title:'Preferensi notifikasi', desc:'Pengaturan pemberitahuan lintas modul PLUITS.' }
    ];
    const active = sections.find((item) => item.id === settingsSection) || sections[0];
    return '<section class="dashboard-view" aria-labelledby="view-title"><div class="dashboard-view-heading"><div><span class="dashboard-kicker">PREFERENSI PENGGUNA</span><h1 id="view-title">Pengaturan</h1><p>Kelola preferensi akun personal dan pengaturan lintas PLUITS.</p></div></div>' +
      '<div class="dashboard-settings-layout"><nav class="dashboard-settings-nav" aria-label="Kategori pengaturan">' + sections.map((item) => '<button type="button" data-settings-section="' + item.id + '" class="' + (item.id === active.id ? 'is-active' : '') + '">' + item.label + '</button>').join('') + '</nav>' +
      '<div class="dashboard-panel dashboard-settings-content"><span class="dashboard-kicker">PENGATURAN AKUN</span><h2>' + active.title + '</h2><p>' + active.desc + '</p>' +
      (active.id === 'account' ? '<div class="dashboard-field-grid"><label>Email akun<input type="email" value="' + email + '" disabled></label><label>Kata sandi<input type="password" value="••••••••••" disabled></label></div>' : '') +
      (active.id === 'addresses' ? '<div class="dashboard-field-grid"><label>Alamat utama<input placeholder="Belum ada alamat tersimpan" disabled></label><label>Nomor telepon<input placeholder="Belum tersedia" disabled></label></div>' : '') +
      (active.id === 'bank' ? '<div class="dashboard-field-grid"><label>Nama pemilik rekening<input placeholder="Belum ada rekening tersimpan" disabled></label><label>Nomor rekening<input placeholder="Belum tersedia" disabled></label></div>' : '') +
      '<div class="dashboard-inline-note">Pengaturan ini merupakan kerangka antarmuka. Penyimpanan dan perubahan data belum diaktifkan.</div></div></div></section>';
  }
  if (tab === 'social') {
    return '<section class="dashboard-view" aria-labelledby="view-title"><div class="dashboard-view-heading"><div><span class="dashboard-kicker">PENERBITAN & INTERAKSI</span><h1 id="view-title">' + (tab === 'blog' ? 'Blog Studio' : 'Social Media') + '</h1><p>Kelola format konten sosial dari satu identitas personal PLUITS.</p></div></div>' +
      '<div class="dashboard-panel"><div class="dashboard-panel-heading"><div><h2>Jenis konten</h2><p>Setiap format memiliki alur pembuatan dan pengelolaan tersendiri.</p></div><button type="button" class="dashboard-text-action" data-open-tab="blog">Buka Blog Studio</button></div><div class="dashboard-content-types">' +
      '<article><span>01</span><strong>Feed</strong><p>Postingan foto, video, dan teks.</p></article><article><span>02</span><strong>Story</strong><p>Konten sementara.</p></article><article><span>03</span><strong>Reels</strong><p>Video pendek vertikal.</p></article><article><span>04</span><strong>Live</strong><p>Siaran langsung dan interaksi real-time.</p></article><article><span>05</span><strong>Blog</strong><p>Artikel dan publikasi editorial.</p></article>' +
      '</div></div><div class="dashboard-panel"><div class="dashboard-panel-heading"><div><h2>Template Personal Blog</h2><p>Pilih rancangan tampilan blog yang disediakan PLUITS.</p></div><span class="dashboard-status-pill">5 template</span></div><div class="dashboard-template-grid">' + BLOG_TEMPLATES.map((template) => '<button type="button" data-blog-template="' + template + '" class="dashboard-template' + (selectedTemplate === template ? ' is-selected' : '') + '" aria-pressed="' + (selectedTemplate === template) + '"><span class="dashboard-template-preview"><i></i><i></i><i></i></span><strong>' + template + '</strong><small>' + (selectedTemplate === template ? 'Dipilih untuk pratinjau' : 'Lihat pilihan') + '</small></button>').join('') + '</div><div class="dashboard-inline-note">Pemilihan template hanya pratinjau. Artikel, template aktif, dan publikasi tidak diubah dari dashboard ini.</div></div></section>';
  }
  const unavailableModule = MODULE_GROUPS[2].items.find((item) => item.id === tab);
  if (unavailableModule) {
    return '<section class="dashboard-view" aria-labelledby="view-title"><div class="dashboard-view-heading"><div><span class="dashboard-kicker">EKOSISTEM PLUITS</span><h1 id="view-title">' + unavailableModule.label + '</h1><p>Modul ini akan dibuka dari satu dashboard ketika halaman pengelolaannya siap.</p></div></div><div class="dashboard-panel">' + renderEmpty('Modul belum tersedia','Struktur navigasi sudah disiapkan. Pengelolaan operasional belum diaktifkan dan tidak ada data contoh yang ditampilkan.',unavailableModule.icon) + '</div></section>';
  }
  const ecosystem = MODULE_GROUPS[2].items;
  return '<section class="dashboard-view dashboard-overview" aria-labelledby="view-title"><div class="dashboard-view-heading"><div><span class="dashboard-kicker">PUSAT KENDALI PLUITS</span><h1 id="view-title">Selamat datang, ' + name + '.</h1><p>Satu akun untuk mengelola identitas, pekerjaan, transaksi, dan aktivitas sosial Anda.</p></div><span class="dashboard-overview-avatar">' + initial + '</span></div>' +
    '<div class="dashboard-overview-grid"><section class="dashboard-panel dashboard-project-panel"><div class="dashboard-panel-heading"><div><span class="dashboard-kicker">AKTIVITAS PROFESIONAL</span><h2>Proyek aktif</h2><p>Ruang untuk pekerjaan dan proyek yang sedang Anda kelola.</p></div><span class="dashboard-status-pill">Pusat pekerjaan</span></div>' + renderEmpty('Belum ada proyek aktif','Proyek dan pekerjaan dari modul yang terhubung akan tampil di sini.','book') + '</section>' +
    '<section class="dashboard-panel dashboard-account-panel"><div class="dashboard-panel-heading"><div><span class="dashboard-kicker">AKUN ANDA</span><h2>Pengaturan utama</h2><p>Kelola akun personal dan bisnis.</p></div></div><div class="dashboard-shortcuts"><button type="button" data-open-tab="profile">' + renderIcon('eye') + '<span><strong>Profil Sosial</strong><small>Identitas personal</small></span></button><button type="button" data-open-tab="business">' + renderIcon('book') + '<span><strong>Akun Bisnis</strong><small>Store atau Service</small></span></button><button type="button" data-open-tab="transactions">' + renderIcon('arrow') + '<span><strong>Transaksi</strong><small>Pembelian dan penjualan</small></span></button><button type="button" data-open-tab="settings">' + renderIcon('lock') + '<span><strong>Pengaturan</strong><small>Privasi, alamat, rekening</small></span></button></div></section></div>' +
    '<section class="dashboard-panel dashboard-applications"><div class="dashboard-panel-heading"><div><span class="dashboard-kicker">EKOSISTEM PLUITS</span><h2>Modul aplikasi</h2><p>Pilih modul untuk membuka ruang pengelolaannya.</p></div></div><div class="dashboard-application-list">' + ecosystem.map((item) => '<button type="button" data-open-tab="' + item.id + '" class="dashboard-application-item"><span class="dashboard-application-icon">' + renderIcon(item.icon) + '</span><span><strong>' + item.label + '</strong><small>' + item.status + '</small></span><span class="dashboard-application-arrow">›</span></button>').join('') + '</div></section></section>';
}

const POST_MEDIA_FORMATS = Object.freeze({
  portrait34:{label:'3:4',ratio:3/4,width:1080,height:1440,cssRatio:'3 / 4'},
  portrait45:{label:'4:5',ratio:4/5,width:1080,height:1350,cssRatio:'4 / 5'},
  square:{label:'1:1',ratio:1,width:1080,height:1080,cssRatio:'1 / 1'},
  landscape:{label:'1.91:1',ratio:1080/566,width:1080,height:566,cssRatio:'1.91 / 1'}
});

function openLocalPostComposer(root) {
  root.querySelector('[data-local-post-composer]')?.remove();
  const layer = document.createElement('div');
  layer.className = 'dashboard-post-composer-layer';
  layer.setAttribute('data-local-post-composer', '');
  layer.innerHTML = '<section class="dashboard-post-composer" role="dialog" aria-modal="true" aria-labelledby="dashboard-post-title">'
    + '<header><button type="button" data-post-close aria-label="Tutup">×</button><h2 id="dashboard-post-title">Postingan baru</h2><button type="button" class="dashboard-post-next" data-post-next disabled>Selanjutnya</button></header>'
    + '<form id="dashboard-local-post-form" data-local-post-form>'
    + '<div class="dashboard-post-step dashboard-post-step--media" data-post-step="media">'
    + '<div class="dashboard-post-library-bar"><span>Terbaru</span><label class="dashboard-post-multi" for="dashboard-post-file-input">' + renderIcon('image') + ' Pilih beberapa</label></div>'
    + '<input id="dashboard-post-file-input" class="dashboard-post-file-input" type="file" data-post-file name="postImage" accept="image/*" multiple><div class="dashboard-post-media" data-post-preview><label class="dashboard-post-add-media" for="dashboard-post-file-input"><span class="dashboard-post-add-icon">' + renderIcon('image') + '</span><strong>Pilih foto</strong><small>Ambil dari galeri perangkat</small></label></div>'
    + '<div class="dashboard-post-selection" data-post-selection hidden></div>'
    + '<div class="dashboard-post-media-tools"><label class="dashboard-post-add-more" for="dashboard-post-file-input">' + renderIcon('plus') + ' Tambah foto</label><span data-post-media-count>0/20</span></div></div>'
    + '<div class="dashboard-post-step dashboard-post-step--edit" data-post-step="edit" hidden>'
    + '<div class="dashboard-post-edit-preview" data-post-edit-preview></div>'
    + '<div class="dashboard-post-edit-controls"><div class="dashboard-post-control-group"><span>Ukuran</span><div class="dashboard-post-choice-row"><button type="button" data-post-ratio="portrait34" class="is-active">3:4</button><button type="button" data-post-ratio="portrait45">4:5</button><button type="button" data-post-ratio="square">1:1</button><button type="button" data-post-ratio="landscape">1.91:1</button></div></div>'
    + '<div class="dashboard-post-control-group"><span>Filter</span><div class="dashboard-post-filter-row"><button type="button" data-post-filter="none" class="is-active"><i class="filter-none"></i>Asli</button><button type="button" data-post-filter="warm"><i class="filter-warm"></i>Hangat</button><button type="button" data-post-filter="mono"><i class="filter-mono"></i>Mono</button><button type="button" data-post-filter="vivid"><i class="filter-vivid"></i>Cerah</button></div></div></div></div>'
    + '<div class="dashboard-post-step dashboard-post-step--details" data-post-step="details" hidden>'
    + '<div class="dashboard-post-details-top"><div class="dashboard-post-details-preview" data-post-details-preview></div><label class="dashboard-post-caption"><textarea name="caption" rows="5" maxlength="2200" placeholder="Tulis keterangan..."></textarea><span data-post-caption-count>0/2.200</span></label></div>'
    + '<div class="dashboard-post-detail-list"><button type="button" data-post-detail="people">' + renderIcon('user') + '<span>Tag orang</span>' + renderIcon('arrow') + '</button><div class="dashboard-post-inline-field" data-post-people hidden><input type="text" name="taggedPeople" placeholder="Nama atau @username, pisahkan dengan koma"></div>'
    + '<button type="button" data-post-detail="location">' + renderIcon('mapPin') + '<span>Tambahkan lokasi</span>' + renderIcon('chevron-right') + '</button><div class="dashboard-post-inline-field" data-post-location hidden><input type="text" name="location" placeholder="Cari lokasi"></div>'
    + '<button type="button" data-post-detail="accessibility">' + renderIcon('eye') + '<span>Teks alternatif</span>' + renderIcon('chevron-right') + '</button><div class="dashboard-post-inline-field" data-post-accessibility hidden><textarea name="altText" rows="2" placeholder="Deskripsikan foto untuk aksesibilitas"></textarea></div>'
    + '<button type="button" data-post-detail="advanced">' + renderIcon('settings') + '<span>Pengaturan lanjutan</span>' + renderIcon('chevron-right') + '</button><div class="dashboard-post-advanced" data-post-advanced hidden><label><span>Izinkan komentar</span><input type="checkbox" name="allowComments" checked></label><label><span>Sembunyikan jumlah suka</span><input type="checkbox" name="hideLikes"></label></div></div>'
    + '<p class="dashboard-post-status" data-post-status role="status" aria-live="polite"></p></div>'
    + '</form></section>';
  root.append(layer);
  const form = layer.querySelector('[data-local-post-form]');
  const fileInput = form.querySelector('[data-post-file]');
  const submit = layer.querySelector('[data-post-next]');
  const status = layer.querySelector('[data-post-status]');
  const selection = layer.querySelector('[data-post-selection]');
  const preview = layer.querySelector('[data-post-preview]');
  const editPreview = layer.querySelector('[data-post-edit-preview]');
  const detailsPreview = layer.querySelector('[data-post-details-preview]');
  const captionInput = form.querySelector('[name="caption"]');
  const state = { files:[], step:'media', ratio:'portrait34', filter:'none', urls:[] };
  const filters = { none:'none', warm:'saturate(1.12) sepia(.12)', mono:'grayscale(1)', vivid:'saturate(1.45) contrast(1.05)' };
  const updateNext = () => { submit.disabled = state.step==='media' ? !state.files.length : false; };
  const renderSelection = () => {
    selection.hidden = !state.files.length;
    selection.innerHTML = state.files.map((item,index)=>'<button type="button" class="dashboard-post-thumb'+(index===0?' is-active':'')+'" data-post-select="'+index+'" aria-label="Pilih foto '+(index+1)+'"><img src="'+item.url+'" alt=""><span>'+(index+1)+'</span><i data-post-remove="'+index+'" aria-label="Hapus foto">×</i></button>').join('');
    layer.querySelector('[data-post-media-count]').textContent=state.files.length+'/20';
    const first=state.files[0];
    preview.innerHTML=first?'<img src="'+first.url+'" alt="Pratinjau postingan" style="aspect-ratio:'+POST_MEDIA_FORMATS[state.ratio].cssRatio+';filter:'+filters[state.filter]+'"><button type="button" class="dashboard-post-preview-add" data-post-add-media aria-label="Tambah foto">+</button>':'<label class="dashboard-post-add-media" for="dashboard-post-file-input"><span class="dashboard-post-add-icon">'+renderIcon('image')+'</span><strong>Pilih foto</strong><small>Ambil dari galeri perangkat</small></label>';
    editPreview.innerHTML=state.files.map((item,index)=>'<button type="button" data-post-edit-select="'+index+'" class="'+(index===0?'is-active':'')+'"><img src="'+item.url+'" alt="" style="filter:'+filters[state.filter]+'"></button>').join('');
    detailsPreview.innerHTML=first?'<img src="'+first.url+'" alt="" style="aspect-ratio:'+POST_MEDIA_FORMATS[state.ratio].cssRatio+';filter:'+filters[state.filter]+'">':'';
    updateNext();
  };
  const addFiles = (files) => {
    [...files].filter(file=>file.type.startsWith('image/')).slice(0,20-state.files.length).forEach(file=>state.files.push({file,url:URL.createObjectURL(file)}));
    renderSelection();
    if(!state.files.length&&files.length)status.textContent='Pilih file foto yang valid.';
  };
  const compress = (file) => new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error('Foto tidak dapat dibaca.'));
    reader.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(new Error('Foto tidak dapat dibuka.'));
      img.onload=()=>{
        const format=POST_MEDIA_FORMATS[state.ratio];
        const ratio=format.ratio;
        let sx=0,sy=0,sw=img.width,sh=img.height;
        if(img.width/img.height>ratio){sw=img.height*ratio;sx=(img.width-sw)/2;}else{sh=img.width/ratio;sy=(img.height-sh)/2;}
        const canvas=document.createElement('canvas');
        canvas.width=format.width;canvas.height=format.height;
        const ctx=canvas.getContext('2d');if(!ctx){reject(new Error('Foto gagal diproses.'));return;}
        ctx.filter=state.filter==='warm'?'saturate(1.12) sepia(.12)':state.filter==='mono'?'grayscale(1)':state.filter==='vivid'?'saturate(1.45) contrast(1.05)':'none';
        ctx.drawImage(img,sx,sy,sw,sh,0,0,canvas.width,canvas.height);
        resolve(canvas.toDataURL('image/webp',.66));
      };img.src=String(reader.result);
    };reader.readAsDataURL(file);
  });
  const goTo = (step) => {
    state.step=step;
    layer.querySelectorAll('[data-post-step]').forEach(panel=>panel.hidden=panel.dataset.postStep!==step);
    layer.querySelector('#dashboard-post-title').textContent=step==='media'?'Postingan baru':step==='edit'?'Edit':'Postingan baru';
    submit.textContent=step==='details'?'Bagikan':'Selanjutnya';
    submit.classList.toggle('is-share',step==='details');
    if(step==='details')captionInput.focus();
    updateNext();
  };
  fileInput.addEventListener('change',()=>{addFiles(fileInput.files||[]);fileInput.value='';});
  layer.addEventListener('click',event=>{
    const target=event.target.closest('button');
    if(!target)return;
    if(target.matches('[data-post-close]')){state.files.forEach(item=>URL.revokeObjectURL(item.url));layer.remove();return;}
    if(target.matches('[data-post-add-media]')){fileInput.click();return;}
    const remove=event.target.closest('[data-post-remove]');
    if(remove){const index=Number(remove.dataset.postRemove);const item=state.files.splice(index,1)[0];if(item)URL.revokeObjectURL(item.url);renderSelection();return;}
    const selected=target.closest('[data-post-select]');
    if(selected){const index=Number(selected.dataset.postSelect);const item=state.files.splice(index,1)[0];state.files.unshift(item);renderSelection();return;}
    const ratio=target.dataset.postRatio;
    if(ratio){state.ratio=ratio;layer.querySelectorAll('[data-post-ratio]').forEach(button=>button.classList.toggle('is-active',button===target));renderSelection();return;}
    const filter=target.dataset.postFilter;
    if(filter){state.filter=filter;layer.querySelectorAll('[data-post-filter]').forEach(button=>button.classList.toggle('is-active',button===target));renderSelection();return;}
    const detail=target.dataset.postDetail;
    if(detail){const panel=layer.querySelector('[data-post-'+(detail==='people'?'people':detail==='location'?'location':detail==='accessibility'?'accessibility':'advanced')+']');if(panel)panel.hidden=!panel.hidden;return;}
    const editSelect=target.dataset.postEditSelect;
    if(editSelect!==undefined){const item=state.files.splice(Number(editSelect),1)[0];state.files.unshift(item);renderSelection();}
  });
  captionInput.addEventListener('input',()=>{layer.querySelector('[data-post-caption-count]').textContent=captionInput.value.length.toLocaleString('id-ID')+'/2.200';});
  submit.addEventListener('click',async()=>{
    if(state.step==='media'){goTo('edit');return;}
    if(state.step==='edit'){goTo('details');return;}
    const caption=String(captionInput.value||'').trim();
    const image=state.files.length>0;
    if (!caption && !image) return;
    submit.disabled=true;submit.textContent='Membagikan…';status.textContent='';
    try{
      const images=[];
      for(const item of state.files)images.push(await compress(item.file));
      const post={id:'post-'+Date.now().toString(36),caption,image:images[0]||'',images:images.slice(1),createdAt:new Date().toISOString(),authorId:'pluits-first-user-bagus',visibility:'public',taggedPeople:form.elements.taggedPeople.value.trim(),location:form.elements.location.value.trim(),altText:form.elements.altText.value.trim(),allowComments:form.elements.allowComments.checked,hideLikes:form.elements.hideLikes.checked,aspectRatio:state.ratio,filter:state.filter};
      const key='pluits:bagus-feed-posts:v1';
      let posts=[];try{const stored=JSON.parse(localStorage.getItem(key)||'[]');posts=Array.isArray(stored)?stored:[];}catch{}
      posts.unshift(post);
      localStorage.setItem(key,JSON.stringify(posts));
      submit.textContent='Dibagikan';
      window.setTimeout(()=>layer.remove(),450);
    }catch(error){status.textContent=error.message||'Postingan belum berhasil disimpan.';submit.disabled=false;submit.textContent='Bagikan';}
  });
  layer.addEventListener('keydown',event=>{if(event.key==='Escape'){state.files.forEach(item=>URL.revokeObjectURL(item.url));layer.remove();}});
  renderSelection();
  goTo('media');
}
function renderMobileCreate(displayName, state) {
  let hasBlog = false;
  try { const blogs = JSON.parse(localStorage.getItem('pluits:blogs:v1') || '[]'); hasBlog = Array.isArray(blogs) && blogs.length > 0; } catch {}
  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam';
  const firstName = escapeHtml(String(displayName || 'Pengguna').trim().split(/\s+/)[0]);
  const actions = [
    { id:'story', label:'Story', icon:'plus', description:'Bagikan momen yang sedang berlangsung' },
    { id:'post', label:'Post', icon:'image', description:'Bagikan foto, video, atau cerita' },
    { id:'reel', label:'Reel', icon:'film', description:'Bagikan video pendek vertikal' },
    { id:'live', label:'Live', icon:'play', description:'Mulai siaran langsung' },
    { id:'blog', label:hasBlog?'Kelola Blog':'Blog', icon:'fileText', description:hasBlog?'Kelola blog dan tulisan Anda':'Tulis dan publikasikan artikel' }
  ];
  return '<section class="dashboard-mobile-create" aria-labelledby="mobile-create-title">' +
    '<div class="dashboard-mobile-create-heading"><span class="dashboard-kicker">CREATE</span><h1 id="mobile-create-title">' + greeting + ', ' + firstName + '</h1><p>Apa yang ingin Anda bagikan hari ini?</p></div>' +
    '<section class="dashboard-mobile-social" aria-label="Buat konten sosial"><div class="dashboard-mobile-create-list">' +
      actions.map((item) => '<button type="button" class="dashboard-mobile-create-action" data-create-action="' + item.id + '"><span class="dashboard-mobile-create-icon">' + renderIcon(item.icon) + '</span><span class="dashboard-mobile-create-copy"><strong>' + item.label + '</strong><small>' + item.description + '</small></span></button>').join('') +
    '</div></section><div class="dashboard-mobile-create-divider" role="separator"></div>' +
    '<section class="dashboard-fluid-partner"><div class="dashboard-mobile-business-heading"><div><span class="dashboard-kicker">BUSINESS PARTNER</span><h2>Fluid Partner</h2><p>Bangun dan kelola kehadiran usaha atau layanan Anda.</p></div></div>' +
    '<button type="button" class="dashboard-create-tile" data-open-partner aria-haspopup="dialog"><span class="dashboard-create-tile-icon">' + renderIcon('plus') + '</span><span><strong>Buat</strong><small>Daftarkan usaha atau layanan sebagai partner</small></span></button></section>' +
    '<section class="dashboard-location-section"><div class="dashboard-section-heading"><div><span class="dashboard-kicker">GEO DIRECTORY</span><h2>Tambahkan dan klaim lokasi</h2><p>Cari lokasi yang sudah terdaftar sebelum membuat lokasi baru.</p></div></div>' +
    '<form class="dashboard-location-search" data-location-search-form><label class="dashboard-location-search-field">' + renderIcon('search') + '<input type="search" name="location" value="' + escapeHtml(state.locationSearchQuery || '') + '" placeholder="Cari nama tempat atau alamat" aria-label="Cari lokasi yang sudah terdaftar"></label><button type="submit">Cari</button></form>' +
    (state.locationSearchNotice ? '<p class="dashboard-location-notice" role="status">' + escapeHtml(state.locationSearchNotice) + '</p>' : '') +
    '<div class="dashboard-location-owned"><button type="button" class="dashboard-create-tile dashboard-create-tile--location" data-create-location><span class="dashboard-create-tile-icon">' + renderIcon('plus') + '</span><span><strong>Tambah lokasi</strong><small>Buat lokasi atau lanjutkan klaim melalui Geo Directory</small></span></button><div class="dashboard-location-empty"><span class="dashboard-location-empty-icon">' + renderIcon('mapPin') + '</span><span><strong>Lokasi Anda</strong><small>Lokasi yang telah terhubung ke akun akan tampil di sini.</small></span></div></div></section>' +
    '<section class="dashboard-classifieds-section"><div class="dashboard-section-heading"><div><span class="dashboard-kicker">CLASSIFIEDS</span><h2>Iklan Baris</h2><p>Buat iklan untuk menawarkan atau mencari sesuatu.</p></div></div>' +
    '<button type="button" class="dashboard-create-tile" data-open-classifieds aria-haspopup="dialog"><span class="dashboard-create-tile-icon">' + renderIcon('plus') + '</span><span><strong>Buat iklan</strong><small>Pilih jenis iklan yang ingin Anda buat</small></span></button></section></section>';
}

function renderPartnerLayers(state) {
  const parents = ['parents','subcategories'].includes(state.partnerLayer)
    ? '<div class="dashboard-layer-backdrop" data-layer-backdrop><section class="dashboard-layer-panel" role="dialog" aria-modal="true" aria-labelledby="partner-layer-title"><div class="dashboard-layer-grabber"></div><header class="dashboard-layer-header"><div><span class="dashboard-kicker">FLUID PARTNER</span><h2 id="partner-layer-title">Buat partner</h2><p>Pilih kategori utama usaha atau layanan Anda.</p></div><button type="button" class="dashboard-layer-close" data-close-layer aria-label="Tutup">×</button></header><div class="dashboard-layer-content"><div class="dashboard-parent-category-list">' +
      PARTNER_CATEGORIES.map((item) => '<button type="button" class="dashboard-parent-category" data-partner-parent="' + item.id + '"><span class="dashboard-parent-category-icon">' + renderIcon(item.icon) + '</span><span><strong>' + item.label + '</strong><small>' + item.subcategories.length + ' kategori tersedia</small></span><span class="dashboard-parent-category-arrow">' + renderIcon('arrow') + '</span></button>').join('') +
    '</div></div></section></div>' : '';
  const selected = PARTNER_CATEGORIES.find((item) => item.id === state.selectedPartnerCategory);
  const subs = state.partnerLayer === 'subcategories' && selected
    ? '<div class="dashboard-layer-backdrop dashboard-layer-backdrop--nested" data-layer-backdrop><section class="dashboard-layer-panel dashboard-layer-panel--nested" role="dialog" aria-modal="true" aria-labelledby="partner-subcategory-title"><div class="dashboard-layer-grabber"></div><header class="dashboard-layer-header"><button type="button" class="dashboard-layer-back" data-layer-back>‹ <span>Kategori utama</span></button><button type="button" class="dashboard-layer-close" data-close-layer aria-label="Tutup">×</button></header><div class="dashboard-layer-subheading"><span class="dashboard-kicker">FLUID PARTNER / ' + selected.label.toUpperCase() + '</span><h2 id="partner-subcategory-title">' + selected.label + '</h2><p>Subkategori yang belum dirilis tetap ditampilkan dengan tanda kunci.</p></div><div class="dashboard-layer-content"><div class="dashboard-partner-subcategory-grid">' +
      selected.subcategories.map((item) => '<article class="dashboard-partner-subcategory-card" aria-label="' + item[1] + ', terkunci"><span class="dashboard-partner-lock" aria-label="Terkunci">' + renderIcon('lock') + '</span><strong>' + item[1] + '</strong><small>' + item[2] + '</small></article>').join('') +
    '</div><p class="dashboard-partner-catalog-note">Kategori dibuka secara bertahap setelah modul terkait selesai disiapkan dan disetujui.</p></div></section></div>' : '';
  const classified = state.partnerLayer === 'classifieds'
    ? '<div class="dashboard-layer-backdrop" data-layer-backdrop><section class="dashboard-layer-panel" role="dialog" aria-modal="true" aria-labelledby="classified-layer-title"><div class="dashboard-layer-grabber"></div><header class="dashboard-layer-header"><div><span class="dashboard-kicker">IKLAN BARIS</span><h2 id="classified-layer-title">Apa yang ingin Anda buat?</h2><p>Pilih jenis iklan yang paling sesuai.</p></div><button type="button" class="dashboard-layer-close" data-close-layer aria-label="Tutup">×</button></header><div class="dashboard-layer-content"><div class="dashboard-classified-category-list">' +
      CLASSIFIED_CATEGORIES.map((item) => '<button type="button" class="dashboard-classified-category' + (state.selectedClassifiedCategory === item[0] ? ' is-selected' : '') + '" data-classified-category="' + item[0] + '" aria-pressed="' + (state.selectedClassifiedCategory === item[0]) + '"><strong>' + item[1] + '</strong><small>' + item[2] + '</small></button>').join('') +
    '</div>' + (state.selectedClassifiedCategory ? '<p class="dashboard-classified-note" role="status">Kategori dipilih. Alur penerbitan iklan dan penyimpanan masih menunggu modul Iklan Baris.</p>' : '') + '</div></section></div>' : '';
  return parents + subs + classified;
}
function renderSocialPanel(view) {
  const story = '<section class="dashboard-social-section"><div class="dashboard-social-heading"><strong>Story</strong><span>Lingkaran sosial</span></div>' + renderEmpty('Belum ada Story','Story dari koneksi Anda akan muncul di sini.','eye') + '</section>';
  const feed = '<section class="dashboard-social-section"><div class="dashboard-social-heading"><strong>Aktivitas sosial</strong><span>Feed</span></div>' + renderEmpty('Belum ada aktivitas','Postingan dan pembaruan dari koneksi Anda akan tampil di sini.','message') + '</section>';
  const inbox = '<section class="dashboard-social-section"><div class="dashboard-social-heading"><strong>Inbox</strong><span>Pesan pribadi</span></div>' + renderEmpty('Inbox belum terhubung','Percakapan lintas aktivitas PLUITS akan dapat diakses dari panel ini.','mail') + '</section>';
  if (view === 'stories') return story + feed + inbox;
  if (view === 'inbox') return inbox + story + feed;
  return feed + story + inbox;
}

export function mountDashboardPage({ root, user, onSignOut } = {}) {
  if (!root) return;
  root.__dashboardAbort?.abort();
  const controller = new AbortController();
  root.__dashboardAbort = controller;
  const signal = controller.signal;
  const displayName = String(user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Pengguna').trim();
  const name = escapeHtml(displayName);
  const email = escapeHtml(user?.email || 'Email akun tidak tersedia');
  const initial = escapeHtml(displayName.slice(0, 1).toUpperCase() || 'P');
  const layout = readLayout();
  const state = {
    tabs:[{ id:'dashboard', label:'Dashboard', closable:false }],
    activeTab:'dashboard',
    leftOpen:layout.leftOpen,
    rightOpen:layout.rightOpen,
    leftWidth:layout.leftWidth,
    rightWidth:layout.rightWidth,
    socialView:'feed',
    notificationsOpen:false,
    selectedBusinessType:'',
    selectedTemplate:'AURELIA',
    transactionMode:'purchase',
    transactionStatus:'all',
    settingsSection:'account',
    partnerLayer:'',
    selectedPartnerCategory:'',
    selectedClassifiedCategory:'',
    locationSearchQuery:'',
    locationSearchNotice:''
  };

  const saveLayout = () => {
    try {
      localStorage.setItem(LAYOUT_KEY, JSON.stringify({ leftWidth:state.leftWidth, rightWidth:state.rightWidth, leftOpen:state.leftOpen, rightOpen:state.rightOpen }));
    } catch { /* Layout preferences remain usable for this session. */ }
  };
  const openTab = (id) => {
    const module = MODULE_GROUPS.flatMap((group) => group.items).find((item) => item.id === id);
    const definition = TABS.find((item) => item.id === id);
    const tab = definition || (module ? { id, label:module.label, closable:true } : null);
    if (!tab) return;
    if (!state.tabs.some((item) => item.id === id)) state.tabs.push(tab);
    state.activeTab = id;
    state.notificationsOpen = false;
    render();
  };
  const closeTab = (id) => {
    if (id === 'dashboard') return;
    state.tabs = state.tabs.filter((tab) => tab.id !== id);
    if (state.activeTab === id) state.activeTab = state.tabs[state.tabs.length - 1]?.id || 'dashboard';
    render();
  };

  function render() {
    const headerActions =
      '<div class="dashboard-header-actions">' +
        '<button type="button" class="dashboard-header-action dashboard-desktop-notification" data-notifications aria-expanded="' + state.notificationsOpen + '">' + renderIcon('mail') + '<span>Notifikasi</span></button>' +
        '<button type="button" class="dashboard-header-action dashboard-desktop-inbox" data-open-inbox>' + renderIcon('message') + '<span>Inbox</span></button>' +
        '<nav class="dashboard-mobile-utility-nav" aria-label="Akses cepat akun">' +
          '<span class="dashboard-mobile-utility-item" role="img" aria-label="Wishlist" title="Wishlist">' + renderIcon('heart') + '</span>' +
          '<span class="dashboard-mobile-utility-item" role="img" aria-label="Keranjang belanja" title="Keranjang belanja">' + renderIcon('cart') + '</span>' +
          '<span class="dashboard-mobile-utility-item" role="img" aria-label="Notifikasi" title="Notifikasi">' + renderIcon('bell') + '</span>' +
        '</nav>' +
        '<span class="dashboard-header-user"><span class="dashboard-header-avatar">' + initial + '</span><span class="dashboard-header-name">' + name + '</span></span>' +
        '<button class="dashboard-signout" type="button" data-sign-out>' + renderIcon('logout') + '<span>Keluar</span></button>' +
      '</div>';
    const tabMarkup = state.tabs.map((tab) => '<div class="dashboard-tab' + (tab.id === state.activeTab ? ' is-active' : '') + '">' +
      '<button type="button" class="dashboard-tab-select" data-select-tab="' + tab.id + '" aria-current="' + (tab.id === state.activeTab ? 'page' : 'false') + '">' + escapeHtml(tab.label) + '</button>' +
      (tab.closable !== false ? '<button type="button" class="dashboard-tab-close" data-close-tab="' + tab.id + '" aria-label="Tutup ' + escapeHtml(tab.label) + '">×</button>' : '') + '</div>').join('');
    const moduleMarkup = MODULE_GROUPS.map((group) => '<section class="dashboard-module-group"><h2>' + group.label + '</h2><div>' + group.items.map((item) =>
      '<button type="button" data-open-tab="' + item.id + '" class="dashboard-module-link' + (state.activeTab === item.id ? ' is-active' : '') + '">' +
      '<span class="dashboard-module-link-icon">' + renderIcon(item.icon) + '</span><span class="dashboard-module-link-label">' + item.label + '</span>' +
      (item.status ? '<small>' + item.status + '</small>' : '') + '</button>'
    ).join('') + '</div></section>').join('');
    const center = renderTabContent(state.activeTab, { name, email, initial, selectedBusinessType:state.selectedBusinessType, selectedTemplate:state.selectedTemplate, transactionMode:state.transactionMode, transactionStatus:state.transactionStatus, settingsSection:state.settingsSection });
    root.innerHTML =
      '<div class="pl-page-shell dashboard-page">' +
        renderPageHeader({ label:'PLUITS Dashboard', brandHref:routeHref('home'), note:'PUSAT KENDALI PENGGUNA', rightContent:headerActions, variant:'workspace' }) +
        '<main class="pl-page-main dashboard-main">' +
          '<div class="dashboard-toolbar"><div class="dashboard-toolbar-title"><span class="dashboard-kicker">RUANG KERJA PERSONAL</span><strong><span class="dashboard-desktop-title">Dashboard</span><span class="dashboard-mobile-title">Create</span></strong></div>' +
            '<div class="dashboard-toolbar-controls"><button type="button" data-toggle-left aria-expanded="' + state.leftOpen + '">' + (state.leftOpen ? 'Sembunyikan modul' : 'Tampilkan modul') + '</button><button type="button" data-toggle-right aria-expanded="' + state.rightOpen + '">' + (state.rightOpen ? 'Sembunyikan sosial' : 'Tampilkan sosial') + '</button></div></div>' +
          '<div class="dashboard-tabs" role="tablist" aria-label="Halaman yang sedang terbuka">' + tabMarkup + '</div>' +
          renderMobileCreate(displayName, state) +
          '<div class="dashboard-layout' + (state.leftOpen ? '' : ' is-left-hidden') + (state.rightOpen ? '' : ' is-right-hidden') + '" style="--dashboard-left-width:' + state.leftWidth + 'px;--dashboard-right-width:' + state.rightWidth + 'px">' +
            '<aside class="dashboard-sidebar" aria-label="Daftar modul"><div class="dashboard-sidebar-heading"><strong>Modul PLUITS</strong><span>Semua akses dalam satu akun</span></div>' + moduleMarkup + '<div class="dashboard-sidebar-footer"><span class="dashboard-sidebar-avatar">' + initial + '</span><span><strong>' + name + '</strong><small>Akun personal</small></span></div></aside>' +
            '<div class="dashboard-resizer dashboard-resizer--left" data-resize="left" role="separator" aria-label="Ubah lebar daftar modul" aria-orientation="vertical" tabindex="0"></div>' +
            '<section class="dashboard-center" aria-label="Area pekerjaan"><div class="dashboard-center-scroll" id="dashboard-center-content">' + center + '</div></section>' +
            '<div class="dashboard-resizer dashboard-resizer--right" data-resize="right" role="separator" aria-label="Ubah lebar panel sosial" aria-orientation="vertical" tabindex="0"></div>' +
            '<aside class="dashboard-social-panel" aria-label="Aktivitas sosial"><div class="dashboard-social-panel-header"><div><strong>Social PLUITS</strong><span>Tetap terhubung saat bekerja</span></div><button type="button" data-social-focus aria-label="Buka Inbox">' + renderIcon('message') + '</button></div>' +
              '<div class="dashboard-social-tabs"><button type="button" data-social-view="feed" class="' + (state.socialView === 'feed' ? 'is-active' : '') + '">Feed</button><button type="button" data-social-view="stories" class="' + (state.socialView === 'stories' ? 'is-active' : '') + '">Story</button><button type="button" data-social-view="inbox" class="' + (state.socialView === 'inbox' ? 'is-active' : '') + '">Inbox</button></div>' +
              '<div class="dashboard-social-scroll">' + renderSocialPanel(state.socialView) + '</div></aside>' +
          '</div>' +
          (state.notificationsOpen ? '<div class="dashboard-notification-popover" role="status"><div><strong>Notifikasi PLUITS</strong><button type="button" data-close-notifications aria-label="Tutup notifikasi">×</button></div>' + renderEmpty('Belum ada notifikasi','Pemberitahuan dari seluruh modul akan dikumpulkan di sini.','mail') + '</div>' : '') +
        '</main>' +
        renderPartnerLayers(state) +
      '</div>';
  }

  root.addEventListener('input', (event) => {
    if (event.target.matches('[name="location"]')) state.locationSearchQuery = event.target.value;
  }, { signal });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.partnerLayer) { state.partnerLayer = ''; state.selectedPartnerCategory = ''; render(); }
  }, { signal });
  root.addEventListener('submit', (event) => {
    if (!event.target.matches('[data-location-search-form]')) return;
    event.preventDefault();
    const query = String(new FormData(event.target).get('location') || '').trim();
    state.locationSearchQuery = query;
    state.locationSearchNotice = query ? 'Pencarian belum terhubung ke Geo Directory. Belum ada hasil yang dapat diverifikasi.' : 'Masukkan nama tempat atau alamat untuk mencari.';
    render();
  }, { signal });

  root.addEventListener('click', async (event) => {
    if (event.target.matches('[data-layer-backdrop]')) { state.partnerLayer = ''; state.selectedPartnerCategory = ''; render(); return; }
    const target = event.target.closest('button');
    if (!target || !root.contains(target)) return;
    if (target.matches('[data-create-action]')) {
      if (target.dataset.createAction === 'blog') {
        window.location.href = routeHref('blog');
      } else if (target.dataset.createAction === 'post') {
        openLocalPostComposer(root);
      } else {
        openTab('social');
      }
      return;
    }
    if (target.matches('[data-open-partner]')) { state.partnerLayer = 'parents'; state.selectedPartnerCategory = ''; render(); return; }
    if (target.matches('[data-partner-parent]')) { state.selectedPartnerCategory = target.dataset.partnerParent; state.partnerLayer = 'subcategories'; render(); return; }
    if (target.matches('[data-layer-back]')) { state.partnerLayer = 'parents'; render(); return; }
    if (target.matches('[data-close-layer]')) { state.partnerLayer = ''; state.selectedPartnerCategory = ''; render(); return; }
    if (target.matches('[data-open-classifieds]')) { state.partnerLayer = 'classifieds'; state.selectedClassifiedCategory = ''; render(); return; }
    if (target.matches('[data-classified-category]')) { state.selectedClassifiedCategory = target.dataset.classifiedCategory; render(); return; }
    if (target.matches('[data-create-location]')) { openTab('geo'); return; }
    if (target.matches('[data-open-tab]')) {
      if (target.dataset.openTab === 'blog') { window.location.href = routeHref('blog'); return; }
      openTab(target.dataset.openTab); return;
    }
    if (target.matches('[data-select-tab]')) { state.activeTab = target.dataset.selectTab; state.notificationsOpen = false; render(); return; }
    if (target.matches('[data-close-tab]')) { closeTab(target.dataset.closeTab); return; }
    if (target.matches('[data-toggle-left]')) { state.leftOpen = !state.leftOpen; saveLayout(); render(); return; }
    if (target.matches('[data-toggle-right]')) { state.rightOpen = !state.rightOpen; saveLayout(); render(); return; }
    if (target.matches('[data-open-inbox],[data-social-focus]')) { state.socialView = 'inbox'; state.rightOpen = true; saveLayout(); render(); return; }
    if (target.matches('[data-notifications]')) { state.notificationsOpen = !state.notificationsOpen; render(); return; }
    if (target.matches('[data-close-notifications]')) { state.notificationsOpen = false; render(); return; }
    if (target.matches('[data-social-view]')) { state.socialView = target.dataset.socialView; render(); return; }
    if (target.matches('[data-business-type]')) { state.selectedBusinessType = target.dataset.businessType; render(); return; }
    if (target.matches('[data-transaction-mode]')) { state.transactionMode = target.dataset.transactionMode; state.transactionStatus = 'all'; render(); return; }
    if (target.matches('[data-transaction-status]')) { state.transactionStatus = target.dataset.transactionStatus; render(); return; }
    if (target.matches('[data-settings-section]')) { state.settingsSection = target.dataset.settingsSection; render(); return; }
    if (target.matches('[data-blog-template]')) { state.selectedTemplate = target.dataset.blogTemplate; render(); return; }
    if (target.matches('[data-sign-out]')) {
      target.disabled = true;
      target.textContent = 'Keluar…';
      try { await onSignOut?.(); }
      catch {
        target.disabled = false;
        target.textContent = 'Keluar';
        const notice = document.createElement('p');
        notice.className = 'dashboard-signout-error';
        notice.textContent = 'Belum berhasil keluar. Periksa koneksi lalu coba lagi.';
        root.querySelector('.pl-page-header')?.after(notice);
      }
    }
  }, { signal });

  root.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('[data-resize]');
    if (!handle) return;
    event.preventDefault();
    const direction = handle.dataset.resize;
    const layoutElement = root.querySelector('.dashboard-layout');
    const rect = layoutElement.getBoundingClientRect();
    const move = (moveEvent) => {
      if (direction === 'left') state.leftWidth = Math.min(340, Math.max(190, moveEvent.clientX - rect.left));
      else state.rightWidth = Math.min(440, Math.max(250, rect.right - moveEvent.clientX));
      layoutElement.style.setProperty(direction === 'left' ? '--dashboard-left-width' : '--dashboard-right-width', (direction === 'left' ? state.leftWidth : state.rightWidth) + 'px');
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      saveLayout();
    };
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    document.addEventListener('pointermove', move, { signal });
    document.addEventListener('pointerup', up, { once:true, signal });
  }, { signal });

  root.addEventListener('keydown', (event) => {
    const handle = event.target.closest('[data-resize]');
    if (!handle || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = handle.dataset.resize;
    if (direction === 'left') state.leftWidth = Math.min(340, Math.max(190, state.leftWidth + (event.key === 'ArrowRight' ? 16 : -16)));
    else state.rightWidth = Math.min(440, Math.max(250, state.rightWidth + (event.key === 'ArrowLeft' ? 16 : -16)));
    const layoutElement = root.querySelector('.dashboard-layout');
    layoutElement.style.setProperty(direction === 'left' ? '--dashboard-left-width' : '--dashboard-right-width', (direction === 'left' ? state.leftWidth : state.rightWidth) + 'px');
    saveLayout();
  }, { signal });

  render();
}
