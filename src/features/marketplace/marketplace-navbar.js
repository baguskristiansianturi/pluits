import { routeHref } from '../../config/paths.js';
import { renderIcon } from '../../design-system/icons.js';
import './marketplace-navbar.css';
export function renderMarketplaceNavbar(){
 return '<div class="mps-inner"><a class="mps-brand" href="'+routeHref('marketplace')+'" aria-label="PLUITS Marketplace"><img src="/pluits/assets/brand/pluits-logo.svg" alt=""><span>PLUITS</span></a><form class="mps-search" action="'+routeHref('marketplace')+'" method="get" role="search" aria-label="Cari di Marketplace"><input type="search" name="q" placeholder="Cari produk dan kebutuhan" aria-label="Cari produk dan kebutuhan"><button type="submit" aria-label="Cari">'+renderIcon('search')+'</button><button class="mps-search-close" type="button" data-mps-close aria-label="Tutup pencarian">×</button></form><div class="mps-actions"><button class="mps-search-trigger" type="button" data-mps-open aria-label="Buka pencarian" aria-expanded="false">'+renderIcon('search')+'</button><a class="mps-wishlist" href="'+routeHref('login')+'" aria-label="Favorit">'+renderIcon('heart')+'</a><button class="mps-cart" type="button" data-cart aria-label="Keranjang">'+renderIcon('cart')+'<i>0</i></button></div></div>';
}
export function bindMarketplaceNavbar(root,{onSearch}={}){
 const header=root.querySelector('.mps-header'),form=header?.querySelector('.mps-search'),input=form?.querySelector('input'),open=header?.querySelector('[data-mps-open]'),close=header?.querySelector('[data-mps-close]');
 if(!header||!form||!input||!open||!close)return;
 const closeSearch=({restoreFocus=true}={})=>{header.classList.remove('is-search-open');open.setAttribute('aria-expanded','false');if(restoreFocus)open.focus();};
 open.addEventListener('click',()=>{header.classList.add('is-search-open');open.setAttribute('aria-expanded','true');input.focus();});
 close.addEventListener('click',()=>closeSearch());
 input.addEventListener('keydown',event=>{if(event.key==='Escape')closeSearch();});
 if(typeof onSearch==='function')form.addEventListener('submit',event=>{event.preventDefault();closeSearch({restoreFocus:false});onSearch(input.value.trim());});
}
