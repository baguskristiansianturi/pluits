import { routeHref, marketplaceStoreHref, marketplaceStoreSlug } from '../../config/paths.js';
import { renderMarketplaceNavbar, bindMarketplaceNavbar } from './marketplace-navbar.js';
import { marketplaceCatalog } from './marketplace-catalog.js';
import { renderIcon } from '../../design-system/icons.js';
import { isMarketplaceStoreLive } from './marketplace-live-state.js';
import './marketplace-live-room.css';

const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const photo=item=>String(item?.image||'').startsWith('/')?item.image:'https://images.unsplash.com/'+item.image+'?w=1200&h=900&fit=crop&fm=jpg&q=85';
const sellerFor=product=>product.seller||({Fashion:'Atelier Gaya',Beauty:'Lumière Beauty',Food:'Dapur Pilihan','Rumah & Living':'Ruang Rumah'}[product.category]||'PLUITS Partner Store');

export function mountMarketplaceLiveRoom({root,storeSlug}={}) {
 const products=marketplaceCatalog.filter(item=>marketplaceStoreSlug(sellerFor(item))===storeSlug);
 const storeName=products.length?sellerFor(products[0]):'Toko tidak ditemukan';
 if(!products.length||!isMarketplaceStoreLive(storeName)){
  root.innerHTML='<div class="mplr-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><main class="mplr-unavailable"><span class="mplr-unavailable-icon">'+renderIcon('radio')+'</span><h1>Siaran tidak tersedia</h1><p>Toko ini sedang tidak menayangkan siaran langsung.</p><a href="'+marketplaceStoreHref(storeName)+'">Kunjungi halaman toko</a></main></div>';
  bindMarketplaceNavbar(root);
  return ()=>{};
 }
 const cover=products[0];
 root.innerHTML='<div class="mplr-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><main class="mplr-main"><nav class="mplr-breadcrumb"><a href="'+routeHref('marketplace')+'">Marketplace</a><span>›</span><a href="'+marketplaceStoreHref(storeName)+'">'+esc(storeName)+'</a><span>›</span><strong>Siaran langsung</strong></nav><section class="mplr-room"><div class="mplr-stage" style="--room-cover:url(&quot;'+esc(photo(cover))+'&quot;)"><div class="mplr-stage-top"><span class="mplr-live-pill"><i></i> LIVE</span><span class="mplr-stage-caption">Siaran langsung toko</span></div><div class="mplr-stage-center"><span class="mplr-broadcast-icon">'+renderIcon('radio-tower')+'</span><strong>'+esc(storeName)+'</strong><span>Sedang terhubung dengan pengunjung</span></div><div class="mplr-stage-bottom"><span>'+renderIcon('store')+' '+esc(storeName)+'</span><span>'+renderIcon('users')+' Siaran toko</span></div></div><aside class="mplr-side"><div class="mplr-store-row"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=160&h=160&fit=crop&fm=jpg&q=85" alt=""><div><strong>'+esc(storeName)+'</strong><span>Sedang Live</span></div></div><p>Anda sedang melihat siaran langsung dari toko ini.</p><a href="'+marketplaceStoreHref(storeName)+'">Lihat halaman toko '+renderIcon('arrow-up-right')+'</a></aside></section></main></div>';
 bindMarketplaceNavbar(root);
 return ()=>{};
}
