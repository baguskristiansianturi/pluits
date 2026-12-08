import { routeHref } from '../../../config/paths.js';
import '../../../design-system/page-shell.css';
import { renderPageHeader } from '../../../design-system/page-shell.js';
import { renderIcon } from '../../../design-system/icons.js';
import { API_BASE_URL } from '../../../config/runtime.js';
import './home-page.css';
import { renderSocialPostCard as renderPostCard, renderDemoFeed, mountSocialPostInteractions } from '../feed/social-post-card.js';
import { renderStoriesRail } from '../stories/stories-rail.js';
import { renderLivePreview } from '../live/live-preview.js';
import { BAGUSIN_MIGRATED_ARTICLE } from '../blog/blog-content.js';

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

const LOCAL_POSTS_KEY = 'pluits:bagus-feed-posts:v1';
const BLOG_DRAFTS_KEY = 'pluits:bagus-blog-drafts:v1';
const BLOG_PROFILE_KEY = 'pluits:bagus-blog-profile:v1';
const readLocalPosts = () => { try { const value = JSON.parse(localStorage.getItem(LOCAL_POSTS_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
const readStoredValue = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key) || 'null'); return value ?? fallback; } catch { return fallback; } };
let blogOwnerUser = null;
const readBlogOwner = () => {
  const settings = readStoredValue('pluits:account-settings:v1', {});
  const metadata = blogOwnerUser?.user_metadata || {};
  const displayName = String(settings.displayName || metadata.display_name || metadata.full_name || metadata.name || 'Bagus Kristian Sianturi').trim();
  return {
    name: displayName.toLocaleLowerCase('id-ID') === 'bagus' ? 'Bagus Kristian Sianturi' : displayName,
    username: String(settings.username || metadata.username || 'baguskristian').trim().replace(/^@/, '') || 'baguskristian',
    avatar: String(settings.avatarUrl || settings.avatar || metadata.avatar_url || '')
  };
};
const readPublishedBlogPosts = () => {
  const stored = readStoredValue(BLOG_DRAFTS_KEY, []);
  const articles = Array.isArray(stored) ? [...stored] : [];
  if (!articles.some(article => article?.id === BAGUSIN_MIGRATED_ARTICLE.id)) articles.push(BAGUSIN_MIGRATED_ARTICLE);
  const profile = readStoredValue(BLOG_PROFILE_KEY, {});
  const owner = readBlogOwner();
  return articles
    .filter(article => article && article.publishedAt && !article.privateAt && !article.deletedAt && !article.scheduledAt)
    .map(article => ({
      id:article.id,
      isDemo:true,
      type:'blog',
      orientation:'horizontal',
      authorName:owner.name,
      username:owner.username,
      avatar:owner.avatar,
      verification:'unverified',
      membership:'',
      membershipMark:'',
      premium:false,
      time:'',
      feedPostedAt:article.feedPostedAt || article.publishedAt,
      publishedAt:article.publishedAt,
      blogCategory:article.category || 'BLOG',
      blogTitle:article.title || 'Artikel Blog',
      blogExcerpt:article.excerpt || '',
      blogBody:article.body || '',
      readTime:article.readTime || 'Artikel',
      mediaUrl:article.coverImage || '',
      caption:article.excerpt || article.title || '',
      likes:0,
      likeLabel:'0',
      giftCount:0,
      commentsCount:0,
      comments:[],
      publishedAt:article.publishedAt
    }));
};
const localPostCard = (post) => {
  const images = [post.image, ...(Array.isArray(post.images) ? post.images : [])].filter(Boolean);
  const createdAt = post.createdAt || new Date().toISOString();
  const ratio = ['portrait34','portrait45','square','landscape'].includes(post.aspectRatio) ? post.aspectRatio : 'portrait34';
  const orientation = ratio === 'landscape' ? 'horizontal' : 'vertical';
  return renderPostCard({
    id:post.id || 'local-post',
    isDemo:true,
    type:'photo',
    orientation,
    mediaAspectRatio:ratio==='portrait34'?'3:4':ratio==='portrait45'?'4:5':ratio==='square'?'1:1':'1.91:1',
    authorName:'Bagus Kristian Sianturi',
    username:'baguskristian',
    avatar:'',
    verification:'unverified',
    membership:'',
    membershipMark:'',
    premium:false,
    time:'',
    createdAt,
    caption:post.caption || '',
    mediaUrl:images[0] || '',
    mediaUrls:images.slice(1),
    likes:0,
    likeLabel:'0',
    giftCount:0,
    commentsCount:0,
    comments:[]
  });
};
const contentTabs = [{id:'all',icon:'grid',label:'Semua'},{id:'reels',icon:'film',label:'Reel'},{id:'blog',icon:'book',label:'Blog'},{id:'live',icon:'radio',label:'Live'}];
const heading = (title, note, action, href) => '<div class="global-section-heading"><div><h2>' + title + '</h2>' + (note ? '<p>' + note + '</p>' : '') + '</div>' + (action ? '<a href="' + href + '">' + action + ' ' + renderIcon('eye') + '</a>' : '') + '</div>';
function quickSearchSheet() {
  return '<div class="global-search-backdrop" data-quick-search-backdrop hidden><section class="global-search-sheet" role="dialog" aria-modal="true" aria-labelledby="quick-search-title"><header><div><span class="global-kicker">SOCIAL MEDIA PLUITS</span><h2 id="quick-search-title">Temukan orang dan cerita.</h2></div><button type="button" data-close-quick-search aria-label="Tutup pencarian">×</button></header><form data-quick-search-form><label class="global-search-entry"><span class="ui-icon">' + renderIcon('search') + '</span><input type="search" name="q" placeholder="Cari orang, cerita, artikel..." autocomplete="off" autofocus><button type="submit">Cari</button></label></form><p class="global-search-sheet-label">Jelajahi Social Media</p><div class="global-search-category-grid"><a href="' + routeHref('discover') + '?category=people">Orang & komunitas</a><a href="' + routeHref('blog') + '">Artikel Blog</a></div></section></div>';
}
function renderFeedState(message,loading=false) {
  return '<div class="global-feed-state' + (loading?' is-loading':'') + '">' + (loading?'<span class="global-feed-spinner" aria-hidden="true"></span>':'<span class="global-feed-state-icon">' + renderIcon('image') + '</span>') + '<strong>' + message + '</strong>' + (!loading?'<p>Konten publik yang sudah diterbitkan akan muncul di sini.</p>':'') + '</div>';
}
export function mountHomePage({root,user=null,onSignOut,accessToken=null}={}) {
  blogOwnerUser = user;
function renderSocialHeaderRight() {
 return '<form class="social-top-search" action="'+routeHref('discover')+'" method="get" role="search" aria-label="Cari di PLUITS"><input type="search" name="q" placeholder="Cari di PLUITS..." aria-label="Cari di PLUITS" autocomplete="off"><button type="submit" class="social-top-search-submit" aria-label="Cari">'+renderIcon('search')+'</button><button type="button" class="social-top-search-close" data-social-search-close aria-label="Tutup pencarian">×</button></form>'
  +'<div class="social-top-actions"><button type="button" class="social-top-search-trigger" data-social-search-open aria-label="Buka pencarian" aria-expanded="false">'+renderIcon('search')+'</button><a class="social-top-action" href="'+routeHref('messages')+'" aria-label="Notifikasi dan pesan" title="Notifikasi">'+renderIcon('bell')+'</a><a class="social-top-action" href="'+routeHref('marketplace')+'" aria-label="Marketplace" title="Marketplace">'+renderIcon('shoppingBag')+'</a></div>';
}
function bindSocialHeaderSearch(root) {
 const header=root.querySelector('.social-top-header'),form=header?.querySelector('.social-top-search'),input=form?.querySelector('input'),open=header?.querySelector('[data-social-search-open]'),close=header?.querySelector('[data-social-search-close]');
 if(!header||!form||!input||!open||!close)return ()=>{};
 const closeSearch=({restoreFocus=true}={})=>{header.classList.remove('is-search-open');open.setAttribute('aria-expanded','false');if(restoreFocus)open.focus();};
 open.addEventListener('click',()=>{header.classList.add('is-search-open');open.setAttribute('aria-expanded','true');input.focus();});
 close.addEventListener('click',()=>closeSearch());
 input.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeSearch();}});
 form.addEventListener('submit',event=>{event.preventDefault();const query=input.value.trim();window.location.href=routeHref('discover')+(query?'?q='+encodeURIComponent(query):'');});
 return ()=>header.classList.remove('is-search-open');
}
  const discovery = '<section class="global-section global-people-section" id="people"><div class="global-section-heading"><div><h2>Orang yang mungkin Anda kenal</h2><p>Temukan kenalan baru dari sekitar Anda.</p></div><a href="' + routeHref('discover') + '?mode=people">Jelajahi ' + renderIcon('eye') + '</a></div><div class="global-bleed-wrap"><div class="global-people-rail" aria-label="Rekomendasi orang">' + [['Ayu Pratiwi','Bali','photo-1534528741775-53994a69daeb'],['Raka Mahendra','Jakarta','photo-1500648767791-00dcc994a43e'],['Nadia Putri','Bandung','photo-1531123897727-8f129e1688ce'],['Dimas Saputra','Yogyakarta','photo-1506794778202-cad84cf45f1d'],['Sinta Maharani','Surabaya','photo-1544005313-94ddf0286df2']].map((person,i)=>'<a class="global-person-card" href="' + routeHref('discover') + '?mode=people"><img src="https://images.unsplash.com/' + person[2] + '?auto=format&fit=crop&w=480&q=80" alt="Foto profil ' + person[0] + '" loading="lazy"><span class="global-person-overlay"><strong>' + person[0] + '</strong><small>' + person[1] + '</small></span><span class="global-person-add" aria-hidden="true">+</span></a>').join('') + '</div></div></section>';
  const streams = '<section class="global-content-section" id="content-all" data-content-stream><div class="global-post-list" data-live-feed>' + renderDemoFeed('feed') + '</div>' + renderLivePreview() + '</section>';
  const pageHeaderMarkup=renderPageHeader({brandHref:routeHref('home'),rightContent:renderSocialHeaderRight(),className:'global-header social-top-header',dataGlobalHeader:true});
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content home-page global-home-page">' +
    pageHeaderMarkup +
    '<main class="pl-page-main home-main global-home-main"><button type="button" class="global-home-search-entry" data-open-quick-search><span>' + renderIcon('search') + '</span><span><strong>Cari di Social Media</strong></span><b>' + renderIcon('arrow') + '</b></button>' +
        '<div class="global-social-area">' + discovery +
    '<section class="global-section global-stories" id="stories">' + heading('Cerita dari circle Anda','Momen terbaru dari orang-orang di circle Anda.') + renderStoriesRail() + '</section>' +
    '<nav class="global-content-tabs" data-content-tabs aria-label="Filter konten">' + contentTabs.map((tab,i)=>'<button type="button" data-content-tab="' + tab.id + '" class="' + (i===0?'is-active':'') + '" aria-label="' + tab.label + '" aria-pressed="' + (i===0?'true':'false') + '" title="' + tab.label + '">' + renderIcon(tab.id==='all'?'sparkles':tab.id==='reels'?'play':tab.id==='blog'?'book':'radio') + (tab.id==='all'?'':'<span>' + tab.label + '</span>') + '</button>').join('') + '<button type="button" class="global-content-refresh" data-feed-refresh aria-label="Perbarui feed" title="Perbarui feed">' + renderIcon('refresh') + '<span>Perbarui</span></button></nav>' +
    streams + '</div>' +
    '</main>' +
    quickSearchSheet() + '</div>';
  const unmountSocialHeaderSearch=bindSocialHeaderSearch(root);
  const unmountSocialPostInteractions=mountSocialPostInteractions(root);
  const searchBackdrop=root.querySelector('[data-quick-search-backdrop]');
  const searchInput=root.querySelector('[data-quick-search-form] input[name="q"]');
  const closeQuickSearch=()=>{if(searchBackdrop)searchBackdrop.hidden=true;document.body.classList.remove('global-search-open');};
  root.querySelector('[data-open-quick-search]')?.addEventListener('click',()=>{if(searchBackdrop){searchBackdrop.hidden=false;document.body.classList.add('global-search-open');searchInput?.focus();}});
  root.querySelector('[data-close-quick-search]')?.addEventListener('click',closeQuickSearch);
  searchBackdrop?.addEventListener('click',event=>{if(event.target===searchBackdrop)closeQuickSearch();});
  root.querySelector('[data-quick-search-form]')?.addEventListener('submit',event=>{event.preventDefault();const query=searchInput?.value.trim()||'';window.location.href=routeHref('discover')+(query?'?q='+encodeURIComponent(query):'');});
  root.addEventListener('keydown',event=>{if(event.key==='Escape'&&searchBackdrop&&!searchBackdrop.hidden)closeQuickSearch();});
  root.addEventListener('click',event=>{const more=event.target.closest('[data-feed-more]');if(!more||!root.contains(more))return;if(more.dataset.exhausted==='true'){window.location.href=routeHref('discover');return;}const hidden=[...root.querySelectorAll('[data-feed-page-hidden]')].filter(card=>card.hidden&&(activeContentFilter==='all'||(activeContentFilter==='reels'&&card.dataset.contentKind==='reel')||(activeContentFilter==='blog'&&card.dataset.contentKind==='blog')));hidden.slice(0,6).forEach(card=>{card.removeAttribute('data-feed-page-hidden');});applyContentFilter(activeContentFilter);if(!root.querySelector('[data-feed-page-hidden]')){more.textContent='Jelajahi lagi';more.dataset.exhausted='true';}});
  const buttons=[...root.querySelectorAll('[data-content-tab]')];
  const stream=root.querySelector('[data-content-stream]');
  let activeContentFilter='all';
  const applyContentFilter=(filter='all')=>{
    activeContentFilter=filter;
    buttons.forEach(button=>{const active=button.dataset.contentTab===filter;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
    stream?.querySelectorAll('[data-content-kind]').forEach(item=>{item.hidden=filter!=='all'&&item.dataset.contentKind!==filter;});
    stream?.querySelectorAll('[data-post-card]').forEach(card=>{const kind=card.dataset.contentKind||'photo',matches=filter==='all'||(filter==='reels'&&kind==='reel')||(filter==='blog'&&kind==='blog');card.hidden=card.hasAttribute('data-feed-page-hidden')||!matches;});
    const feed=stream?.querySelector('[data-live-feed]');
    if(feed)feed.hidden=filter==='live';
    const moreButton=stream?.querySelector('[data-feed-more]');
    if(moreButton){const hasMore=[...(stream.querySelectorAll('[data-feed-page-hidden]'))].some(card=>filter==='all'||(filter==='reels'&&card.dataset.contentKind==='reel')||(filter==='blog'&&card.dataset.contentKind==='blog'));moreButton.hidden=false;moreButton.dataset.exhausted=String(!hasMore);moreButton.textContent=hasMore?'Tampilkan postingan lainnya':'Jelajahi lagi';}
    stream?.querySelectorAll('.pl-post-demo-stream-heading').forEach(heading=>heading.hidden=filter!=='all');
  };
  buttons.forEach(button=>button.addEventListener('click',()=>applyContentFilter(button.dataset.contentTab)));
  const controller=new AbortController();
  const feedTarget=root.querySelector('[data-live-feed]');

  const renderLocalFeedPosts = () => [
      ...readLocalPosts().map(post => ({ at:post.createdAt || '', markup:localPostCard(post) })),
      ...readPublishedBlogPosts().map(post => ({ at:post.publishedAt || '', markup:renderPostCard(post) }))
    ].sort((a,b)=>String(b.at).localeCompare(String(a.at))).map(item=>item.markup).join('');
  const loadFeed = async () => {
    if (!feedTarget) return;
    const localMarkup = renderLocalFeedPosts();
    if (!API_BASE_URL) {
      feedTarget.innerHTML=localMarkup+renderDemoFeed('feed');
      applyContentFilter(activeContentFilter);
      return;
    }
    feedTarget.innerHTML=localMarkup+renderFeedState('Memuat postingan publik…',true);
    try {
      const response=await fetch(API_BASE_URL+'/v1/social/feed?limit=20',{headers:{Accept:'application/json'},mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal});
      if(!response.ok)throw new Error('Feed belum dapat dimuat.');
      const payload=await response.json();
      const posts=Array.isArray(payload.posts)?payload.posts:[];
      feedTarget.innerHTML=renderLocalFeedPosts()+(posts.length?posts.map(post=>renderPostCard({authorName:post.author_name,username:post.username,caption:post.caption,content_kind:post.content_kind,created_at:post.created_at})).join(''):'')+renderDemoFeed('feed');
      applyContentFilter(activeContentFilter);
    } catch(error) {
      if(error.name!=='AbortError'){feedTarget.innerHTML=renderLocalFeedPosts()+renderDemoFeed('feed');applyContentFilter(activeContentFilter);}
    }
  };
  const pageShell=root.querySelector('.global-home-page');
  const pageHeader=root.querySelector('[data-global-header]');
  const contentTabsNav=root.querySelector('[data-content-tabs]');
  const stickySentinel=document.createElement('span');
  stickySentinel.className='global-content-tabs-sentinel';
  stickySentinel.setAttribute('aria-hidden','true');
  contentTabsNav?.parentNode?.insertBefore(stickySentinel,contentTabsNav);
  let stickyObserver=null;
  const setupStickyHandoff=()=>{
    stickyObserver?.disconnect();
    stickyObserver=null;
    if(!pageShell||!pageHeader||!contentTabsNav)return;
    if(!window.matchMedia('(max-width: 767px)').matches){
      pageShell.classList.remove('has-content-tabs-pinned');
      return;
    }
    if(!('IntersectionObserver' in window))return;
    const headerHeight=Math.ceil(pageHeader.getBoundingClientRect().height);
    stickyObserver=new IntersectionObserver(([entry])=>{
      pageShell.classList.toggle('has-content-tabs-pinned',!entry.isIntersecting);
    },{root:null,rootMargin:'-'+headerHeight+'px 0px 0px 0px',threshold:0});
    stickyObserver.observe(stickySentinel);
  };
  window.addEventListener('resize',setupStickyHandoff);
  setupStickyHandoff();
  loadFeed();
  const refreshPublishedContent = event => { if (event.key === null || event.key === LOCAL_POSTS_KEY || event.key === BLOG_DRAFTS_KEY || event.key === BLOG_PROFILE_KEY) loadFeed(); };
  window.addEventListener('storage', refreshPublishedContent);
  root.querySelector('[data-feed-refresh]')?.addEventListener('click',async()=>{const refresh=root.querySelector('[data-feed-refresh]');if(refresh?.classList.contains('is-refreshing'))return;refresh?.classList.add('is-refreshing');refresh?.setAttribute('aria-busy','true');try{await loadFeed();}finally{refresh?.classList.remove('is-refreshing');refresh?.removeAttribute('aria-busy');}});
  return ()=>{controller.abort();stickyObserver?.disconnect();window.removeEventListener('storage',refreshPublishedContent);window.removeEventListener('resize',setupStickyHandoff);stickySentinel.remove();pageShell?.classList.remove('has-content-tabs-pinned');unmountSocialPostInteractions();unmountSocialHeaderSearch();document.body.classList.remove('global-search-open');};
}
