import { routeHref, marketplaceProductHref, marketplaceStoreSlug } from '../../config/paths.js';
import { renderMarketplaceNavbar, bindMarketplaceNavbar } from './marketplace-navbar.js';
import { marketplaceCatalog } from './marketplace-catalog.js';
import { renderIcon } from '../../design-system/icons.js';
import './marketplace-store-page.css';

const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const photo=item=>String(item?.image||'').startsWith('/')?item.image:'https://images.unsplash.com/'+item.image+'?w=640&h=640&fit=crop&fm=jpg&q=85';
const sellerFor=product=>product.seller||({Fashion:'Atelier Gaya',Beauty:'Lumière Beauty',Food:'Dapur Pilihan','Rumah & Living':'Ruang Rumah'}[product.category]||'PLUITS Partner Store');

export function mountMarketplaceStorePage({root,storeSlug}={}) {
 const products=marketplaceCatalog.filter(item=>marketplaceStoreSlug(sellerFor(item))===storeSlug);
 const storeName=products.length?sellerFor(products[0]):'Toko tidak ditemukan';
 if(!products.length){
  root.innerHTML='<div class="mpsp-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><main class="mpsp-empty"><h1>Toko tidak ditemukan</h1><p>Toko ini belum tersedia di Marketplace.</p><a href="'+routeHref('marketplace')+'">Kembali ke Marketplace</a></main></div>';
  bindMarketplaceNavbar(root);
  return ()=>{};
 }
 const productCards=products.map(item=>'<a class="mpsp-product" href="'+marketplaceProductHref(item.id)+'"><div class="mpsp-product-image"><img src="'+photo(item)+'" alt="'+esc(item.alt||item.name)+'" loading="lazy"></div><div class="mpsp-product-copy"><small>'+esc(item.category)+'</small><strong>'+esc(item.name)+'</strong><b>'+(item.price?money(item.price):'Lihat informasi')+'</b></div></a>').join('');
 const liveItems=products.slice(0,3);
 const liveStrip=liveItems.length?'<section class="mpsp-live-section" aria-label="Pratinjau toko sedang live"><div class="mpsp-live-heading"><div><span class="mpsp-live-dot"></span><strong>Sedang Live</strong></div><small>Cuplikan siaran toko</small></div><div class="mpsp-live-list">'+liveItems.map((item,index)=>'<a class="mpsp-live-tile" href="'+marketplaceProductHref(item.id)+'" aria-label="Pratinjau live '+esc(item.name)+'"><img src="'+photo(item)+'" alt="'+esc(item.alt||item.name)+'" loading="lazy"><span class="mpsp-live-label"><i></i> LIVE</span><span class="mpsp-live-caption">'+esc(item.name)+'</span></a>').join('')+'</div></section>':'';
 root.innerHTML='<div class="mpsp-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><nav class="mpsp-breadcrumb"><a href="'+routeHref('marketplace')+'">Marketplace</a><span>›</span><strong>'+esc(storeName)+'</strong></nav><main class="mpsp-main"><section class="mpsp-profile"><img class="mpsp-avatar" src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=240&h=240&fit=crop&fm=jpg&q=85" alt="Profil '+esc(storeName)+'"><div class="mpsp-profile-copy"><div class="mpsp-name-row"><h1>'+esc(storeName)+'</h1><span>New</span></div><p>'+renderIcon('map-pin')+' Denpasar, Bali</p><div class="mpsp-stats"><span><b>'+products.length+'</b> produk</span><i></i><span><b>250</b> ulasan</span><i></i><span class="mpsp-rating">'+renderIcon('star')+' <b>4+</b></span></div></div></section>'+liveStrip+'<section class="mpsp-catalog"><div class="mpsp-catalog-heading"><div><small>KOLEKSI TOKO</small><h2>Produk dari '+esc(storeName)+'</h2></div><span>'+products.length+' produk</span></div><div class="mpsp-product-grid">'+productCards+'</div></section></main><footer class="mpsp-footer"><a href="'+routeHref('marketplace')+'">← Kembali ke Marketplace</a><span>© PLUITS</span></footer></div>';
 bindMarketplaceNavbar(root);
 return ()=>{};
}
