import { routeHref, marketplaceCategoryHref, marketplaceCategorySlug } from '../../config/paths.js';
import { marketplaceCatalog } from './marketplace-catalog.js';
import { renderMarketplaceProductCard } from './marketplace-product-card.js';
import { renderMarketplaceNavbar, bindMarketplaceNavbar } from './marketplace-navbar.js';
import './marketplace-category-page.css';

const categoryInfo = [
  ['Fashion','Koleksi pakaian, sepatu, dan aksesori untuk melengkapi gaya sehari-hari.'],
  ['Beauty','Perawatan wajah, tubuh, rambut, dan perlengkapan kecantikan.'],
  ['Rumah & Living','Perlengkapan dan dekorasi untuk membuat ruang lebih nyaman dan tertata.'],
  ['Elektronik','Perangkat elektronik rumah dan hiburan untuk kebutuhan sehari-hari.'],
  ['Gadget','Perangkat digital dan aksesori untuk komunikasi, produktivitas, dan hiburan.'],
  ['Konstruksi','Perkakas, tools, dan material untuk pekerjaan bangunan serta perbaikan.'],
  ['Otomotif','Aksesori, perlengkapan, dan kebutuhan perawatan kendaraan.'],
  ['Olahraga & Hobi','Perlengkapan olahraga, kebugaran, dan aktivitas hobi.'],
  ['Food','Makanan dan minuman, termasuk produk kemasan untuk persediaan.'],
  ['Kesehatan','Perlengkapan pemantauan dan kebutuhan kesehatan sehari-hari.'],
  ['Ibu & Anak','Perlengkapan keluarga, bayi, dan anak untuk kebutuhan harian.'],
  ['Buku & Alat Tulis','Buku, alat tulis, dan perlengkapan belajar maupun bekerja.'],
  ['Hewan Peliharaan','Aksesori dan perlengkapan perawatan hewan kesayangan.'],
  ['Perlengkapan Kantor','Perangkat dan aksesori untuk ruang kerja yang rapi dan produktif.'],
  ['Peralatan Usaha','Peralatan operasional untuk toko, layanan, dan usaha kecil.'],
  ['Pertanian & Perkebunan','Perkakas dan kebutuhan untuk perawatan tanaman serta lahan.']
];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function productsFor(category) {
  if (category === 'Food') return marketplaceCatalog.filter(p => p.category === 'Food' || p.kind === 'Makanan' || p.kind === 'Makanan & minuman');
  return marketplaceCatalog.filter(p => p.kind === 'Barang' && p.category === category);
}
export function mountMarketplaceCategoryPage({ root, categorySlug } = {}) {
  const category = categoryInfo.find(([name]) => marketplaceCategorySlug(name) === categorySlug)?.[0];
  if (!category) { window.location.replace(routeHref('marketplace')); return () => {}; }
  const info = categoryInfo.find(([name]) => name === category);
  const products = productsFor(category).sort((a,b) => b.id-a.id);
  const chips = categoryInfo.map(([name]) => '<a href="' + marketplaceCategoryHref(name) + '" class="' + (name === category ? 'is-active' : '') + '"' + (name === category ? 'aria-current="page"' : '') + '>' + esc(name === 'Food' ? 'Food & Minuman' : name) + '</a>').join('');
  root.innerHTML = '<div class="mpc-page"><header class="mps-header">' + renderMarketplaceNavbar() + '</header><main class="mpc-main"><nav class="mpc-breadcrumb" aria-label="Breadcrumb"><a href="' + routeHref('marketplace') + '">Marketplace</a><span>›</span><strong>' + esc(category === 'Food' ? 'Food & Minuman' : category) + '</strong></nav><section class="mpc-intro"><small>JELAJAHI PLUITS</small><h1>' + esc(category === 'Food' ? 'Food & Minuman' : category) + '</h1><p>' + esc(info[1]) + '</p><span>' + products.length + ' produk tersedia</span></section><nav class="mpc-category-nav" aria-label="Kategori Marketplace">' + chips + '</nav><section class="mpc-results"><div class="mpc-results-heading"><div><small>KOLEKSI KATEGORI</small><h2>' + esc(category === 'Food' ? 'Pilihan Food' : 'Pilihan ' + category) + '</h2></div><span>' + products.length + ' produk</span></div>' + (products.length ? '<div class="mpc-grid">' + products.map(renderMarketplaceProductCard).join('') + '</div>' : '<p class="mpc-empty">Pilihan produk sedang disiapkan.</p>') + '</section></main><footer class="mpc-footer"><a href="' + routeHref('marketplace') + '">← Kembali ke Marketplace</a><span>© PLUITS</span></footer></div>';
  bindMarketplaceNavbar(root);
  return () => {};
}
