import { routeHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import { marketplaceCatalog } from './marketplace-catalog.js';
import { getCartCount } from '../../services/store/marketplace-cart.js';
import './marketplace-navbar.css';
const HISTORY_KEY='pluits.marketplace.search-history.v1';
function readSearchHistory(){try{return JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]').filter(value=>typeof value==='string').slice(0,8);}catch{return [];}}
function saveSearchHistory(value){const query=String(value||'').trim();if(query.length<2)return;try{localStorage.setItem(HISTORY_KEY,JSON.stringify([query,...readSearchHistory().filter(item=>item.toLowerCase()!==query.toLowerCase())].slice(0,8)));}catch{/* Search remains usable when storage is unavailable. */}}
export function renderMarketplaceNavbar(){
 return '<div class="mps-inner"><a class="mps-brand" href="'+routeHref('marketplace')+'" aria-label="PLUITS Marketplace"><img src="/pluits/assets/brand/pluits-logo.svg" alt=""><span>PLUITS</span></a><form class="mps-search" action="'+routeHref('marketplace')+'" method="get" role="search" aria-label="Cari di Marketplace"><input type="search" name="q" list="mps-search-suggestions" placeholder="Cari produk dan kebutuhan" aria-label="Cari produk dan kebutuhan" autocomplete="off"><datalist id="mps-search-suggestions"></datalist><button type="submit" aria-label="Cari">'+renderIcon('search')+'</button><button class="mps-search-close" type="button" data-mps-close aria-label="Tutup pencarian">×</button></form><div class="mps-actions"><button class="mps-search-trigger" type="button" data-mps-open aria-label="Buka pencarian" aria-expanded="false">'+renderIcon('search')+'</button><a class="mps-wishlist" href="'+routeHref('login')+'" aria-label="Favorit">'+renderIcon('heart')+'</a><a class="mps-cart" href="'+routeHref('marketplaceCart')+'" data-cart aria-label="Keranjang">'+renderIcon('cart')+'<i>'+getCartCount()+'</i></a></div></div>';
}
export function bindMarketplaceNavbar(root,{onSearch}={}){
 const header=root.querySelector('.mps-header'),form=header?.querySelector('.mps-search'),input=form?.querySelector('input'),suggestions=form?.querySelector('datalist'),open=header?.querySelector('[data-mps-open]'),close=header?.querySelector('[data-mps-close]');
 if(!header||!form||!input||!open||!close)return;
 const cartBadge=header.querySelector('[data-cart] i');
 const updateCartBadge=()=>{if(cartBadge)cartBadge.textContent=String(getCartCount());};
 window.addEventListener('pluits:cart-updated',updateCartBadge);
 const closeSearch=({restoreFocus=true}={})=>{header.classList.remove('is-search-open');open.setAttribute('aria-expanded','false');if(restoreFocus)open.focus();};
 const refreshSuggestions=()=>{if(!suggestions)return;const query=input.value.trim().toLocaleLowerCase('id');const recent=readSearchHistory().filter(item=>!query||item.toLocaleLowerCase('id').includes(query));const products=marketplaceCatalog.map(item=>item.name).filter(name=>!query||name.toLocaleLowerCase('id').includes(query));const unique=[...new Set([...recent,...products])].slice(0,8);suggestions.innerHTML=unique.map(value=>'<option value="'+String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))+'"></option>').join('');};
 refreshSuggestions();input.addEventListener('input',refreshSuggestions);form.addEventListener('submit',()=>saveSearchHistory(input.value));
 open.addEventListener('click',()=>{header.classList.add('is-search-open');open.setAttribute('aria-expanded','true');input.focus();refreshSuggestions();});
 close.addEventListener('click',()=>closeSearch());input.addEventListener('keydown',event=>{if(event.key==='Escape')closeSearch();});
 if(typeof onSearch==='function')form.addEventListener('submit',event=>{event.preventDefault();closeSearch({restoreFocus:false});onSearch(input.value.trim());});
}
