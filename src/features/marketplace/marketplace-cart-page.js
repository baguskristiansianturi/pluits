import { routeHref, marketplaceProductHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import { renderMarketplaceNavbar, bindMarketplaceNavbar } from './marketplace-navbar.js';
import { getCartItems, updateCartQuantity, removeCartItem, resolveCartProducts } from '../../services/store/marketplace-cart.js';
import './marketplace-cart.css';

const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value||0);
const photo=id=>String(id||'').startsWith('/')?id:'https://images.unsplash.com/'+id+'?w=240&h=240&fit=crop&fm=jpg&q=85';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function mountMarketplaceCartPage({root,hasSession=false}={}){
 const checkoutRequested=new URLSearchParams(window.location.search).get('checkout')==='1';
 const render=()=>{
  const items=resolveCartProducts();
  const count=items.reduce((sum,item)=>sum+item.quantity,0);
  const total=items.reduce((sum,item)=>sum+(Number(item.product.price)||0)*item.quantity,0);
  root.innerHTML='<div class="mpc-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><main class="mpc-main"><a class="mpc-back" href="'+routeHref('marketplace')+'">← Lanjutkan belanja</a><div class="mpc-heading"><div><small>PLUITS MARKETPLACE</small><h1>Keranjang Anda</h1><p>'+count+' item dalam keranjang</p></div></div>'+(items.length?'<div class="mpc-layout"><section class="mpc-items" aria-label="Produk dalam keranjang">'+items.map(item=>'<article class="mpc-item" data-cart-item="'+esc(item.key)+'"><a class="mpc-item-image" href="'+marketplaceProductHref(item.product.id)+'"><img src="'+photo(item.product.image)+'" alt="'+esc(item.product.alt||item.product.name)+'"></a><div class="mpc-item-copy"><small>'+esc(item.product.category)+'</small><a class="mpc-item-name" href="'+marketplaceProductHref(item.product.id)+'">'+esc(item.product.name)+'</a>'+(item.variantLabel?'<span class="mpc-item-variant">'+esc(item.variantLabel)+'</span>':'')+'<strong>'+money(item.product.price)+'</strong><div class="mpc-item-controls"><div class="mpc-qty"><button type="button" data-qty="-1" aria-label="Kurangi jumlah">−</button><output>'+item.quantity+'</output><button type="button" data-qty="1" aria-label="Tambah jumlah">+</button></div><button type="button" class="mpc-remove" data-remove>Hapus</button></div></div><strong class="mpc-line-total">'+money((Number(item.product.price)||0)*item.quantity)+'</strong></article>').join('')+'</section><aside class="mpc-summary"><h2>Ringkasan pesanan</h2><div><span>Total item</span><strong>'+count+'</strong></div><div class="mpc-total"><span>Subtotal</span><strong>'+money(total)+'</strong></div><p>Ongkos kirim dan rincian akhir akan dihitung pada tahap checkout.</p><button type="button" data-checkout>Checkout '+renderIcon('arrow-right')+'</button><small>Anda akan diminta masuk sebelum melanjutkan checkout.</small></aside></div>':'<section class="mpc-empty"><span>'+renderIcon('shopping-cart')+'</span><h2>Keranjang masih kosong</h2><p>Tambahkan produk yang Anda sukai, lalu produk tersebut akan muncul di sini.</p><a href="'+routeHref('marketplace')+'">Jelajahi Marketplace</a></section>')+'</main><div class="mpc-toast" role="status" aria-live="polite" hidden></div></div>';
  bindMarketplaceNavbar(root);
 };
 render();
 if(checkoutRequested&&!hasSession){const next=routeHref('marketplaceCart')+'?checkout=1';window.location.replace(routeHref('login')+'?next='+encodeURIComponent(next));}
 root.addEventListener('click',event=>{
  if(event.target.closest('[data-checkout]')){const next=routeHref('marketplaceCart')+'?checkout=1';if(!hasSession){window.location.href=routeHref('login')+'?next='+encodeURIComponent(next);return;}const toast=root.querySelector('.mpc-toast');if(toast){toast.textContent='Anda sudah masuk. Keranjang siap dilanjutkan ke tahap checkout.';toast.hidden=false;}return;}
  const row=event.target.closest('[data-cart-item]');if(!row)return;const key=row.dataset.cartItem;
  const qty=event.target.closest('[data-qty]');if(qty){const current=getCartItems().find(item=>item.key===key);if(current)updateCartQuantity(key,current.quantity+Number(qty.dataset.qty));render();return;}
  if(event.target.closest('[data-remove]')){removeCartItem(key);render();return;}

 });
 return ()=>{};
}
