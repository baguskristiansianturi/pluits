import { routeHref, marketplaceProductHref, marketplaceStoreHref, marketplaceLiveHref, marketplaceCategoryHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import { renderMarketplaceNavbar, bindMarketplaceNavbar } from './marketplace-navbar.js';
import { renderMarketplaceCategoryDiscovery } from './marketplace-category-discovery.js';
import { renderMarketplaceProductCard } from './marketplace-product-card.js';
import { marketplaceCatalog } from './marketplace-catalog.js';
import { getMarketplaceProductDistanceLabel } from '../../services/location/marketplace-location-service.js';
import { addToCart } from '../../services/store/marketplace-cart.js';
import { isMarketplaceStoreLive } from './marketplace-live-state.js';
import './marketplace-live.css';
import './marketplace-product-detail.css';
import './marketplace-category-discovery.css';

const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);
const photo=id=>String(id).startsWith('/')?id:'https://images.unsplash.com/'+id+'?w=1100&fit=contain&fm=jpg&q=90&bg=ffffff';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const categories=[['Fashion','Gaya dan kebutuhan sehari-hari'],['Beauty','Perawatan diri dan kecantikan'],['Food','Makanan dan minuman pilihan'],['Rumah & Living','Lengkapi ruang dan kebutuhan rumah'],['Elektronik','Perangkat dan aksesori'],['Oleh-oleh','Pilihan khas dari berbagai daerah']];

function mediaSource(item){const src=item?.src||item?.image||'';return String(src).startsWith('/')||/^https?:\/\//i.test(String(src))?src:photo(src);}
function productMedia(product,variant,selectedOptions={}){const color=product.optionGroups?.find(group=>group.key==='color')?.options.find(option=>option.value===selectedOptions.color);const source=color?.media?.length?color.media:(variant?.media?.length?variant.media:(variant?.image?[{type:'image',src:variant.image,alt:variant.alt||product.alt}]:null));return source?.length?source:(product.media?.length?product.media:[{type:'image',src:product.image,alt:product.alt}]);}
function renderVariantPicker(product,selectedOptions={}){
 if(product.optionGroups?.length){
  const groups=product.optionGroups;
  const model=groups.find(group=>group.key==='model');
  const size=groups.find(group=>group.key==='size');
  const color=groups.find(group=>group.key==='color');
  const renderSimple=group=>!group?'':'<section class="mpd-option-group mpd-option-group--'+esc(group.key)+'" data-option-group="'+esc(group.key)+'"><div class="mpd-variant-heading"><strong>'+esc(group.label==='Model celana'?'Model':group.label)+'</strong></div><div class="mpd-variant-options">'+group.options.map(option=>'<button type="button" class="mpd-variant-option'+(selectedOptions[group.key]===option.value?' is-active':'')+'" data-option-key="'+esc(group.key)+'" data-option-value="'+esc(option.value)+'" aria-pressed="'+(selectedOptions[group.key]===option.value)+'"><span class="mpd-option-label">'+esc(option.label)+'</span></button>').join('')+'</div></section>';
  const renderColors=group=>!group?'':'<section class="mpd-option-group mpd-option-group--color" data-option-group="color"><div class="mpd-variant-heading"><strong>Warna</strong></div><div class="mpd-color-rail" aria-label="Pilihan warna"><div class="mpd-variant-options">'+group.options.map(option=>'<button type="button" class="mpd-variant-option'+(selectedOptions.color===option.value?' is-active':'')+'" data-option-key="color" data-option-value="'+esc(option.value)+'" aria-pressed="'+(selectedOptions.color===option.value)+'" aria-label="'+esc(option.label)+'"><span class="mpd-color-swatch" style="--swatch:'+esc(option.swatch||'#ddd')+'"></span><span class="mpd-option-label">'+esc(option.label)+'</span></button>').join('')+'</div></div></section>';
  const selectedModel=model?.options.find(option=>option.value===selectedOptions.model);
  const modelPicker=model?'<section class="mpd-option-group mpd-option-group--model" data-option-group="model"><div class="mpd-variant-heading"><strong>Model</strong></div><button type="button" class="mpd-model-select" data-model-toggle aria-expanded="false"><span>'+esc(selectedModel?.label||'Pilih')+'</span>'+renderIcon('chevron-down')+'</button><div class="mpd-model-menu" data-model-menu hidden>'+model.options.map(option=>'<button type="button" data-option-key="model" data-option-value="'+esc(option.value)+'" class="'+(selectedOptions.model===option.value?'is-active':'')+'">'+esc(option.label)+'</button>').join('')+'</div></section>':'';
  const stockColumn='<section class="mpd-option-group mpd-option-group--stock" aria-label="Stok"><div class="mpd-variant-heading"><strong>Stok</strong></div><div class="mpd-stock-value" data-variant-stock>—</div></section>';
  return '<div class="mpd-variant-picker mpd-color-picker">'+renderColors(color)+'</div><div class="mpd-variant-picker mpd-purchase-variants"><div class="mpd-purchase-variants-heading">Pilih model dan ukuran</div><div class="mpd-variant-top-row">'+modelPicker+renderSimple(size)+stockColumn+'</div></div>';
 }
 if(!product.variants?.length)return '';
 return '<div class="mpd-variant-picker"><div class="mpd-variant-heading"><strong>Pilih warna</strong><span data-variant-label>'+esc(product.variants[0].label)+'</span></div><div class="mpd-variant-options">'+product.variants.map((variant,index)=>'<button type="button" class="mpd-variant-option'+(index===0?' is-active':'')+'" data-variant="'+index+'" aria-pressed="'+(index===0?'true':'false')+'" aria-label="'+esc(variant.label)+'"><span class="mpd-color-swatch" style="--swatch:'+esc(variant.swatch)+'"></span><span>'+esc(variant.label)+'</span></button>').join('')+'</div></div>';
}
function renderGallery(root,product,variant,activeIndex=0,selectedOptions={}){const media=productMedia(product,variant,selectedOptions);const main=root.querySelector('[data-main-media]');if(!main)return;const index=Math.max(0,Math.min(activeIndex,media.length-1));const item=media[index];main.innerHTML=item.type==='video'?'<video src="'+esc(mediaSource(item))+'" poster="'+esc(item.poster?mediaSource({src:item.poster}):'')+'" controls playsinline preload="metadata" aria-label="'+esc(item.alt||product.name)+'"></video>':'<img src="'+esc(mediaSource(item))+'" alt="'+esc(item.alt||product.alt)+'">';main.insertAdjacentHTML('beforeend','<span class="mpd-media-type">'+renderIcon(item.type==='video'?'video':'image')+' '+(item.type==='video'?'Video':'Foto')+' '+(index+1)+'/'+media.length+'</span>');const discount=product.old>product.price?Math.round((1-product.price/product.old)*100):0;if(discount)main.insertAdjacentHTML('beforeend','<span class="mpd-image-discount">-'+discount+'%</span>');}


export function mountMarketplaceProductPage({root,productId}={}){
 const product=marketplaceCatalog.find(item=>String(item.id)===String(productId));
 if(!product){
  root.innerHTML='<div class="mpd-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><main class="mpd-not-found"><span>Produk tidak ditemukan</span><p>Produk yang Anda cari belum tersedia.</p><a href="'+routeHref('marketplace')+'">Kembali ke Marketplace</a></div></main>';
  bindMarketplaceNavbar(root);
  return ()=>{};
 }
 const discount=product.old>product.price?Math.round((1-product.price/product.old)*100):0;
 const physicalProducts=marketplaceCatalog.filter(item=>item.id!==product.id&&item.kind==='Barang'&&item.category!=='Food');
 const relatedByCategory=physicalProducts.filter(item=>item.category===product.category);
 const related=(relatedByCategory.length?relatedByCategory:physicalProducts).slice(0,8);
 const relatedIds=new Set(related.map(item=>item.id));
 const recommendations=physicalProducts.filter(item=>!relatedIds.has(item.id)).slice(0,8);
 const distanceLabel=getMarketplaceProductDistanceLabel(product);
 const sellerName=product.seller||({Fashion:'Atelier Gaya',Beauty:'Lumière Beauty',Food:'Dapur Pilihan', 'Rumah & Living':'Ruang Rumah'}[product.category]||'PLUITS Partner Store');
 const storeHref=marketplaceStoreHref(sellerName);
 const storeIsLive=isMarketplaceStoreLive(sellerName);
 const avatarHref=storeIsLive?marketplaceLiveHref(sellerName):storeHref;
 const seller='<section class="mpd-provider-section" aria-label="Penyedia produk"><div class="mpd-provider-heading"><h2>Penyedia</h2><a href="'+storeHref+'" class="mpd-provider-view">Lihat Toko '+renderIcon('store')+'</a></div><div class="mpd-provider-card"><a class="mpd-provider-avatar-link'+(storeIsLive?' is-live':'')+'" href="'+avatarHref+'" aria-label="'+(storeIsLive?'Masuk ke siaran langsung '+esc(sellerName):'Kunjungi toko '+esc(sellerName))+'"><img class="mpd-provider-photo" src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=240&h=240&fit=crop&fm=jpg&q=85" alt="Logo toko '+esc(sellerName)+'">'+(storeIsLive?'<span class="mpd-provider-live-indicator"><i></i></span>':'')+'</a><a class="mpd-provider-main mpd-provider-main-link" href="'+storeHref+'"><span class="mpd-provider-name-row"><strong class="mpd-provider-name">'+esc(sellerName)+'</strong>'+(storeIsLive?'<span class="mpd-provider-live-label"><i></i>Sedang Live</span>':'<span class="mpd-provider-status">New</span>')+'</span><span class="mpd-provider-location">'+renderIcon('map-pin')+' <span>Denpasar, Bali</span></span><span class="mpd-provider-stats"><span><b>450</b> produk</span><i></i><span><b>250</b> ulasan</span><i></i><span class="mpd-provider-rating">'+renderIcon('star')+' <b>4+</b></span></span></a></div></section>';
 const distance=distanceLabel?'<div class="mpd-fact"><span>Lokasi penyedia</span><strong>'+esc(distanceLabel)+' dari Anda</strong></div>':'';
 const price=product.price>0?'<div class="mpd-price">'+(discount?'<del>'+money(product.old)+'</del>':'')+'<strong>'+money(product.price)+'</strong>'+(discount?'<span class="mpd-discount">'+renderIcon('wallet')+'<span>Kamu hemat <b>'+money(product.old-product.price)+'</b></span></span>':'')+'</div>':'<div class="mpd-price"><strong>Harga menyesuaikan layanan</strong></div>';
 const purchase=product.kind==='Layanan'?'<button class="mpd-primary-action" type="button" data-select-service>Pilih layanan</button>':'<div class="mpd-buy-row"><button class="mpd-primary-action mpd-add-cart-action" type="button" data-add-cart>'+renderIcon('shoppingCartPlus')+'<span>Tambah Keranjang</span></button><button class="mpd-primary-action mpd-buy-now-action" type="button" data-buy-now>'+renderIcon('shoppingBag')+'<span>Beli Sekarang</span></button></div>';
 root.innerHTML='<div class="mpd-page"><header class="mps-header">'+renderMarketplaceNavbar()+'</header><nav class="mpd-breadcrumb" aria-label="Breadcrumb"><a href="'+routeHref('marketplace')+'">Marketplace</a><span>›</span><a href="'+routeHref('marketplace')+'#all-products">'+esc(product.category)+'</a><span>›</span><strong>'+esc(product.name)+'</strong></nav><main class="mpd-main"><section class="mpd-product-overview"><div class="mpd-gallery"><div class="mpd-main-image" data-main-media></div><div class="mpd-image-meta"><span>'+renderIcon('tag')+' '+esc(product.category)+'</span><span>'+renderIcon('layers')+' '+esc(product.kind)+'</span></div></div><div class="mpd-product-summary"><div class="mpd-category-labels" aria-label="Kategori produk"><span class="mpd-category-label">'+esc(product.category)+'</span><span class="mpd-category-label mpd-category-label--kind">'+esc(product.kind)+'</span></div><div class="mpd-title-row"><h1>'+esc(product.name)+'</h1><div class="mpd-title-actions" aria-label="Aksi produk"><button class="mpd-title-action" type="button" data-share-product aria-label="Bagikan produk" title="Bagikan">'+renderIcon('share')+'</button><button class="mpd-title-action" type="button" data-wishlist-product aria-label="Tambahkan ke wishlist" aria-pressed="false" title="Wishlist">'+renderIcon('heart')+'</button></div></div><p class="mpd-tagline">'+esc((product.caption||product.shortDescription||product.tag+'. Pilihan produk tersedia di PLUITS.').slice(0,120))+'</p>'+price+(product.optionGroups?.some(group=>group.key==='color')?renderVariantPicker(product).split('<div class="mpd-variant-picker mpd-purchase-variants">')[0]:'')+'<div class="mpd-rule"></div><div class="mpd-facts"><div class="mpd-fact"><span>Kategori</span><strong>'+esc(product.category)+'</strong></div><div class="mpd-fact"><span>Jenis</span><strong>'+esc(product.kind)+'</strong></div>'+distance+'<div class="mpd-fact"><span>Ketersediaan</span><strong>Konfirmasi dari penyedia saat pemesanan</strong></div></div><div class="mpd-rule"></div>'+(product.optionGroups?.some(group=>group.key==='model'||group.key==='size')?'<div class="mpd-variant-picker mpd-purchase-variants">'+renderVariantPicker(product).split('<div class="mpd-variant-picker mpd-purchase-variants">')[1]:'')+purchase+'<p class="mpd-assurance">'+renderIcon('shield-check')+' Informasi pesanan dan ketersediaan akan dikonfirmasi sebelum transaksi.</p></div></section>'+seller+'<nav class="mpd-detail-nav" role="tablist" aria-label="Informasi produk"><button type="button" class="is-active" role="tab" aria-selected="true" data-detail-tab="description">Deskripsi</button><button type="button" role="tab" aria-selected="false" data-detail-tab="reviews">Ulasan</button><button type="button" role="tab" aria-selected="false" data-detail-tab="information">Spesifikasi</button></nav><section class="mpd-info-section is-active" role="tabpanel" data-detail-panel="description" id="mpd-description"><div class="mpd-section-heading"><small>INFORMASI PRODUK</small><h2>Deskripsi</h2></div><p>'+esc(product.description||product.tag+'. Produk ini termasuk kategori '+product.category+'. Informasi pilihan, spesifikasi, dan ketersediaan ditampilkan di sini.')+'</p></section><section class="mpd-info-section" role="tabpanel" data-detail-panel="information" id="mpd-information" hidden><div class="mpd-section-heading"><small>RINCIAN</small><h2>Informasi produk</h2></div><div class="mpd-spec-grid"><div><span>Nama produk</span><strong>'+esc(product.name)+'</strong></div><div><span>Kategori</span><strong>'+esc(product.category)+'</strong></div><div><span>Jenis</span><strong>'+esc(product.kind)+'</strong></div><div><span>Penjual</span><strong>'+esc(product.seller||'Informasi penyedia')+'</strong></div>'+(Array.isArray(product.information)?product.information.map(item=>'<div><span>'+esc(item.label)+'</span><strong>'+esc(item.value)+'</strong></div>').join(''):'')+'</div></section><section class="mpd-info-section mpd-review-section" role="tabpanel" data-detail-panel="reviews" id="mpd-reviews" hidden><div class="mpd-section-heading"><small>PENGALAMAN PELANGGAN</small><h2>Ulasan produk</h2></div><div class="mpd-review-summary"><div><strong>4,9</strong><span>★★★★★</span><small>128 ulasan · Contoh tampilan</small></div><p>Penilaian dan pengalaman pelanggan membantu Anda memilih dengan lebih yakin.</p></div><div class="mpd-review-list" data-review-list><article class="mpd-review-item"><div class="mpd-review-avatar">AN</div><div class="mpd-review-content"><div class="mpd-review-top"><strong>Adelia N.</strong><span>★★★★★</span></div><p>Bahannya terasa nyaman dan tampilannya sesuai foto. Pengemasan juga rapi.</p><small>Pembelian terverifikasi · 2 hari lalu</small></div></article><article class="mpd-review-item"><div class="mpd-review-avatar">RP</div><div class="mpd-review-content"><div class="mpd-review-top"><strong>Rina P.</strong><span>★★★★★</span></div><p>Warna bagus, detailnya rapi. Ukurannya juga sesuai informasi produk.</p><small>Pembelian terverifikasi · 5 hari lalu</small></div></article><article class="mpd-review-item" hidden><div class="mpd-review-avatar">MS</div><div class="mpd-review-content"><div class="mpd-review-top"><strong>Maya S.</strong><span>★★★★☆</span></div><p>Produk bagus dan nyaman dipakai. Pengiriman sesuai perkiraan.</p><small>Pembelian terverifikasi · 1 minggu lalu</small></div></article><article class="mpd-review-item" hidden><div class="mpd-review-avatar">DW</div><div class="mpd-review-content"><div class="mpd-review-top"><strong>Dewi W.</strong><span>★★★★★</span></div><p>Suka dengan kualitasnya. Akan melihat koleksi lainnya dari toko ini.</p><small>Pembelian terverifikasi · 2 minggu lalu</small></div></article></div><button class="mpd-all-reviews" type="button" data-reviews-toggle>Lihat semua 128 ulasan <span>→</span></button></section>'+(related.length?'<section class="mpd-shelf"><div class="mpd-shelf-heading"><div><small>MASIH DARI KATEGORI INI</small><h2>Produk serupa</h2><p>Pilihan lain yang mungkin sesuai dengan kebutuhan Anda.</p></div><a href="'+routeHref('marketplace')+'#all-products">Lihat semua produk →</a></div><div class="mpd-related-carousel" data-similar-carousel aria-label="Carousel produk serupa">'+related.map(renderMarketplaceProductCard).join('')+'</div></section>':'')+'<section class="mpd-shelf"><div class="mpd-shelf-heading"><div><small>UNTUK ANDA</small><h2>Mungkin Anda suka</h2><p>Temukan pilihan produk lainnya.</p></div><a href="'+routeHref('marketplace')+'#all-products">Lihat semua produk →</a></div><div class="mpd-related-grid">'+recommendations.map(renderMarketplaceProductCard).join('')+'</div></section>'+renderMarketplaceCategoryDiscovery()+'</main><footer class="mpd-footer"><a href="'+routeHref('marketplace')+'">← Kembali ke Marketplace</a><span>© PLUITS</span></footer><div class="mpd-toast" role="status" aria-live="polite" hidden></div></div>';
 const toast=root.querySelector('.mpd-toast');
 const similarCarousel=root.querySelector('[data-similar-carousel]');
 let carouselTimer=null,carouselResumeTimer=null;
 const stopSimilarAutoplay=()=>{if(carouselTimer){clearTimeout(carouselTimer);carouselTimer=null;}};
 const scheduleSimilarAutoplay=()=>{
  stopSimilarAutoplay();
  if(!similarCarousel||similarCarousel.children.length<2||document.hidden||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  carouselTimer=setTimeout(()=>{
   const cards=[...similarCarousel.querySelectorAll('.mp-card')];
   if(!cards.length)return;
   const atEnd=similarCarousel.scrollLeft+similarCarousel.clientWidth>=similarCarousel.scrollWidth-8;
   if(atEnd)similarCarousel.scrollTo({left:0,behavior:'smooth'});
   else{
    const gap=parseFloat(getComputedStyle(similarCarousel).columnGap||getComputedStyle(similarCarousel).gap)||0;
    similarCarousel.scrollBy({left:cards[0].getBoundingClientRect().width+gap,behavior:'smooth'});
   }
   scheduleSimilarAutoplay();
  },2000);
 };
 const pauseSimilarAutoplay=()=>{
  stopSimilarAutoplay();
  if(carouselResumeTimer)clearTimeout(carouselResumeTimer);
  carouselResumeTimer=setTimeout(scheduleSimilarAutoplay,5000);
 };
 if(similarCarousel){
  ['pointerdown','touchstart','wheel','keydown','focusin'].forEach(type=>similarCarousel.addEventListener(type,pauseSimilarAutoplay,{passive:type!=='keydown'}));
  similarCarousel.addEventListener('pointerenter',stopSimilarAutoplay);
  similarCarousel.addEventListener('pointerleave',scheduleSimilarAutoplay);
  document.addEventListener('visibilitychange',scheduleSimilarAutoplay);
  scheduleSimilarAutoplay();
 }
 const wishlistButton=root.querySelector('[data-wishlist-product]');
 try{const saved=JSON.parse(localStorage.getItem('pluits-marketplace-wishlist')||'[]');const active=Array.isArray(saved)&&saved.includes(String(product.id));if(wishlistButton){wishlistButton.classList.toggle('is-active',active);wishlistButton.setAttribute('aria-pressed',String(active));wishlistButton.setAttribute('aria-label',active?'Hapus dari wishlist':'Tambahkan ke wishlist');}root.querySelectorAll('.mp-wish').forEach(button=>{const id=String(button.closest('.mp-card')?.dataset.productId||'');const selected=Array.isArray(saved)&&saved.includes(id);button.classList.toggle('is-saved',selected);button.setAttribute('aria-pressed',String(selected));button.setAttribute('aria-label',selected?'Hapus dari wishlist':'Simpan ke wishlist');});}catch{}
 const showToast=message=>{toast.textContent=message;toast.hidden=false;};
 bindMarketplaceNavbar(root);
 let selectedVariant=product.variants?.[0]||null;let activeMediaIndex=0;let selectedOptions=Object.fromEntries((product.optionGroups||[]).map(group=>[group.key,group.key==='model'?'':group.options[0].value]));renderGallery(root,product,selectedVariant,activeMediaIndex,selectedOptions);const syncVariantState=()=>{const matrix=product.variantMatrix?.find(item=>Object.entries(selectedOptions).every(([key,value])=>Boolean(value)&&item.options[key]===value));const stock=root.querySelector('[data-variant-stock]');if(stock)stock.textContent=matrix?String(matrix.stock):'—';const priceNode=root.querySelector('.mpd-price strong');if(priceNode&&matrix)priceNode.textContent=money(matrix.price);const savingsNode=root.querySelector('.mpd-discount');if(savingsNode&&matrix)savingsNode.innerHTML=renderIcon('wallet')+'<span>Kamu hemat <b>'+money(Math.max(0,product.old-matrix.price))+'</b></span>';};syncVariantState();
 const mainMedia=root.querySelector('[data-main-media]');let swipeStart=null;
 const showMedia=(next)=>{const list=productMedia(product,selectedVariant,selectedOptions);if(list.length<2)return;activeMediaIndex=(next+list.length)%list.length;renderGallery(root,product,selectedVariant,activeMediaIndex,selectedOptions);};
 mainMedia?.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'||event.target.closest('video,button'))return;swipeStart={x:event.clientX,y:event.clientY};},{passive:true});
 mainMedia?.addEventListener('pointerup',event=>{if(!swipeStart)return;const dx=event.clientX-swipeStart.x;const dy=event.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.25)showMedia(activeMediaIndex+(dx<0?1:-1));},{passive:true});
 mainMedia?.addEventListener('pointercancel',()=>{swipeStart=null;},{passive:true});
 root.addEventListener('click',event=>{
  const shareButton=event.target.closest('[data-share-product]');
  if(shareButton){
    const shareData={title:product.name,text:'Lihat produk ini di PLUITS Marketplace',url:window.location.href};
    if(navigator.share){navigator.share(shareData).catch(()=>{});}
    else if(navigator.clipboard?.writeText){navigator.clipboard.writeText(shareData.url).then(()=>showToast('Tautan produk berhasil disalin.')).catch(()=>showToast('Tautan produk belum dapat disalin.'));}
    else showToast('Fitur berbagi belum tersedia di browser ini.');
    return;
  }
  const cardWishlistButton=event.target.closest('.mp-wish');
  const wishlistButton=event.target.closest('[data-wishlist-product]');
  if(cardWishlistButton){
    event.preventDefault();event.stopPropagation();
    const cardId=String(cardWishlistButton.closest('.mp-card')?.dataset.productId||'');if(!cardId)return;
    let saved=[];try{saved=JSON.parse(localStorage.getItem('pluits-marketplace-wishlist')||'[]');if(!Array.isArray(saved))saved=[];}catch{}
    const exists=saved.includes(cardId);saved=exists?saved.filter(item=>item!==cardId):[...saved,cardId];
    try{localStorage.setItem('pluits-marketplace-wishlist',JSON.stringify(saved));}catch{}
    cardWishlistButton.classList.toggle('is-saved',!exists);cardWishlistButton.setAttribute('aria-pressed',String(!exists));cardWishlistButton.setAttribute('aria-label',exists?'Hapus dari wishlist':'Simpan ke wishlist');
    showToast(exists?'Produk dihapus dari wishlist.':'Produk ditambahkan ke wishlist.');return;
  }
  if(wishlistButton){
    let saved=[];
    try{saved=JSON.parse(localStorage.getItem('pluits-marketplace-wishlist')||'[]');if(!Array.isArray(saved))saved=[];}catch{saved=[];}
    const id=String(product.id),exists=saved.includes(id);
    saved=exists?saved.filter(item=>item!==id):[...saved,id];
    try{localStorage.setItem('pluits-marketplace-wishlist',JSON.stringify(saved));}catch{}
    wishlistButton.classList.toggle('is-active',!exists);
    wishlistButton.setAttribute('aria-pressed',String(!exists));
    wishlistButton.setAttribute('aria-label',exists?'Tambahkan ke wishlist':'Hapus dari wishlist');
    showToast(exists?'Produk dihapus dari wishlist.':'Produk ditambahkan ke wishlist.');
    return;
  }
  const tabButton=event.target.closest('[data-detail-tab]');if(tabButton){const target=tabButton.dataset.detailTab;root.querySelectorAll('[data-detail-tab]').forEach(button=>{const active=button===tabButton;button.classList.toggle('is-active',active);button.setAttribute('aria-selected',String(active));});root.querySelectorAll('[data-detail-panel]').forEach(panel=>{const active=panel.dataset.detailPanel===target;panel.hidden=!active;panel.classList.toggle('is-active',active);});return;}const modelToggle=event.target.closest('[data-model-toggle]');if(modelToggle){const menu=root.querySelector('[data-model-menu]');const opening=menu?.hidden; if(menu)menu.hidden=!opening;modelToggle.setAttribute('aria-expanded',String(Boolean(opening)));return;}const optionButton=event.target.closest('[data-option-key][data-option-value]');if(optionButton){const key=optionButton.dataset.optionKey;selectedOptions[key]=optionButton.dataset.optionValue;root.querySelectorAll('[data-option-key][data-option-value]').forEach(button=>{const active=button.dataset.optionKey===key&&button.dataset.optionValue===selectedOptions[key];button.classList.toggle('is-active',active);if(button.hasAttribute('aria-pressed'))button.setAttribute('aria-pressed',String(active));});if(key==='model'){const selectedModel=product.optionGroups?.find(group=>group.key==='model')?.options.find(option=>option.value===selectedOptions.model);const modelLabel=root.querySelector('[data-model-toggle] span');if(modelLabel&&selectedModel)modelLabel.textContent=selectedModel.label;const menu=root.querySelector('[data-model-menu]');if(menu)menu.hidden=true;const toggle=root.querySelector('[data-model-toggle]');if(toggle)toggle.setAttribute('aria-expanded','false');}syncVariantState();if(key==='color'){activeMediaIndex=0;renderGallery(root,product,selectedVariant,activeMediaIndex,selectedOptions);}return;}const variantButton=event.target.closest('[data-variant]');if(variantButton){const index=Number(variantButton.dataset.variant);selectedVariant=product.variants?.[index]||null;activeMediaIndex=0;root.querySelectorAll('[data-variant]').forEach(button=>{const active=button===variantButton;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});const label=root.querySelector('[data-variant-label]');if(label&&selectedVariant)label.textContent=selectedVariant.label;renderGallery(root,product,selectedVariant,activeMediaIndex,selectedOptions);return;}
  const mediaButton=event.target.closest('[data-media]');if(mediaButton){activeMediaIndex=Number(mediaButton.dataset.media);renderGallery(root,product,selectedVariant,activeMediaIndex,selectedOptions);return;}
  if(event.target.closest('[data-add-cart]')){const optionLabels=(product.optionGroups||[]).map(group=>{const option=group.options.find(item=>item.value===selectedOptions[group.key]);return option?group.label+': '+option.label:'';}).filter(Boolean);const variantLabel=product.variants?.length?selectedVariant?.label||'':optionLabels.join(' · ');addToCart(product,{quantity:1,options:selectedOptions,variantLabel});showToast('Produk berhasil ditambahkan ke keranjang.');return;}
  if(event.target.closest('[data-buy-now]')){const optionLabels=(product.optionGroups||[]).map(group=>{const option=group.options.find(item=>item.value===selectedOptions[group.key]);return option?group.label+': '+option.label:'';}).filter(Boolean);const variantLabel=product.variants?.length?selectedVariant?.label||'':optionLabels.join(' · ');addToCart(product,{quantity:1,options:selectedOptions,variantLabel});window.location.href=routeHref('marketplaceCart')+'?checkout=1';return;}
  if(event.target.closest('[data-select-service]'))showToast('Layanan ditambahkan ke pilihan Anda.');
  const categoryCard=event.target.closest('[data-category-card]');
  const categoryChip=event.target.closest('[data-category-interest]');
  if(categoryCard||categoryChip){const value=categoryChip?.dataset.categoryInterest||categoryCard?.dataset.categoryCard||'';window.location.href=marketplaceCategoryHref(value);return;}
  const categoryExpand=event.target.closest('[data-category-expand]');
  if(categoryExpand){const expanded=categoryExpand.getAttribute('aria-expanded')==='true';categoryExpand.setAttribute('aria-expanded',String(!expanded));root.querySelectorAll('[data-category-extra]').forEach(item=>{item.hidden=expanded;});categoryExpand.textContent=expanded?'Lihat Semua Kategori':'Tampilkan Lebih Sedikit';return;}
  const reviewsToggle=event.target.closest('[data-reviews-toggle]');
  if(reviewsToggle){const items=[...root.querySelectorAll('.mpd-review-item')];const expanded=reviewsToggle.dataset.expanded==='true';items.forEach((item,index)=>{if(index>1)item.hidden=expanded;});reviewsToggle.dataset.expanded=String(!expanded);reviewsToggle.innerHTML=expanded?'Lihat semua 128 ulasan <span>→</span>':'Tampilkan lebih sedikit <span>↑</span>';}
 });
 return ()=>{stopSimilarAutoplay();if(carouselResumeTimer)clearTimeout(carouselResumeTimer);if(similarCarousel)document.removeEventListener('visibilitychange',scheduleSimilarAutoplay);};
}
