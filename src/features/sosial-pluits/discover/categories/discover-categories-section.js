import './discover-categories-section.css';

const categories = ['Feed & Reels','Blog','Tempat & Restoran','Produk Lokal','Transportasi & Layanan','Komunitas'];

export function renderDiscoverCategoriesSection() {
  return '<section class="social-discover-categories"><section class="social-home-section"><div class="social-section-heading"><h2>Jelajahi lainnya</h2></div><div class="social-category-grid">' + categories.map(label=>'<article><strong>' + label + '</strong><span>Jelajahi PLUITS</span></article>').join('') + '</div></section></section>';
}
