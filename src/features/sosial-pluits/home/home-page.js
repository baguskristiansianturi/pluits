import { routeHref } from '../../../config/paths.js';
import '../../../design-system/page-shell.css';
import { renderPageHeader } from '../../../design-system/page-shell.js';
import { renderIcon } from '../../../design-system/icons.js';
import { API_BASE_URL } from '../../../config/runtime.js';
import './home-page.css';
import { renderSocialPostCard as renderPostCard, renderDemoFeed, mountSocialPostInteractions } from '../post/index.js';
import { renderStoriesRail } from '../story/index.js';
import { renderLivePreview } from '../live/live-preview.js';
import { BAGUSIN_MIGRATED_ARTICLE } from '../blog/index.js';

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

function renderFeedState(message,loading=false) {
  return '<div class="global-feed-state' + (loading?' is-loading':'') + '">' + (loading?'<span class="global-feed-spinner" aria-hidden="true"></span>':'<span class="global-feed-state-icon">' + renderIcon('image') + '</span>') + '<strong>' + message + '</strong>' + (!loading?'<p>Konten publik yang sudah diterbitkan akan muncul di sini.</p>':'') + '</div>';
}
export function mountHomePage({root,user=null,onSignOut,accessToken=null}={}) {
  blogOwnerUser = user;
function renderSocialHeaderRight() {
 return '<form class="social-top-search" action="'+routeHref('discover')+'" method="get" role="search" aria-label="Cari di PLUITS"><input type="search" name="q" placeholder="Cari orang, cerita, artikel..." aria-label="Cari orang, cerita, artikel" data-search-scope="home" autocomplete="off"><button type="submit" class="social-top-search-submit" aria-label="Cari">'+renderIcon('search')+'</button><button type="button" class="social-top-search-close" data-social-search-close aria-label="Tutup pencarian">×</button></form>'
  +'<div class="social-top-actions"><button type="button" class="social-top-search-trigger" data-social-search-open aria-label="Buka pencarian" aria-expanded="false">'+renderIcon('search')+'</button><a class="social-top-action" href="'+routeHref('messages')+'" aria-label="Notifikasi dan pesan" title="Notifikasi">'+renderIcon('bell')+'</a><a class="social-top-action" href="'+routeHref('food')+'" aria-label="PLUITS Food" title="PLUITS Food">'+renderIcon('utensils')+'</a><a class="social-top-action" href="'+routeHref('marketplace')+'" aria-label="Marketplace" title="Marketplace">'+renderIcon('shoppingBag')+'</a></div>';
}
function bindSocialHeaderSearch(root) {
 const header=root.querySelector('.social-top-header'),form=header?.querySelector('.social-top-search'),input=form?.querySelector('input'),open=header?.querySelector('[data-social-search-open]'),close=header?.querySelector('[data-social-search-close]');
 if(!header||!form||!input||!open||!close)return ()=>{};
 const closeSearch=({restoreFocus=true}={})=>{header.classList.remove('is-search-open');open.setAttribute('aria-expanded','false');if(restoreFocus)open.focus();};
 open.addEventListener('click',()=>{header.classList.add('is-search-open');open.setAttribute('aria-expanded','true');input.focus();});
 close.addEventListener('click',()=>closeSearch());
 input.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeSearch();}});
 form.addEventListener('submit',event=>{event.preventDefault();const query=input.value.trim();window.location.href=routeHref('discover')+(query?'?scope=home&q='+encodeURIComponent(query):'?scope=home');});
 return ()=>header.classList.remove('is-search-open');
}
  const interestItems = [
    {title:'Tempat & suasana',eyebrow:'JELAJAH TEMPAT',image:'photo-1517248135467-4c7edcad34c4',query:'tempat'},
    {title:'Kuliner pilihan',eyebrow:'JELAJAH RASA',image:'photo-1504674900247-0877df9cc836',query:'kuliner'},
    {title:'Seafood',eyebrow:'MINAT KULINER',image:'photo-1559737558-2f5a35f4523b',query:'seafood'},
    {title:'Kafe & kopi',eyebrow:'TEMPAT FAVORIT',image:'photo-1445116572660-236099ec97a0',query:'kafe kopi'},
    {title:'Pantai & alam',eyebrow:'ALAM TERBUKA',image:'photo-1507525428034-b723cf961d3e',query:'pantai alam'},
    {title:'Aktivitas',eyebrow:'COBA SESUATU',image:'photo-1533174072545-7a4b6ad7a6c3',query:'aktivitas'},
    {title:'Wellness',eyebrow:'WAKTU UNTUK DIRI',image:'photo-1540555700478-4be289fbeafa',query:'wellness'},
    {title:'Budaya & seni',eyebrow:'CERITA LOKAL',image:'photo-1518998053901-5348d3961a04',query:'budaya seni'}
  ];
  const interestCarousel = '<section class="global-section global-interest-section" id="interest-discovery"><div class="global-section-heading"><div><h2>Jelajahi minat Anda</h2><p>Temukan tempat, rasa, dan aktivitas yang sesuai dengan hal yang Anda sukai.</p></div><a href="' + routeHref('discover') + '">Jelajahi ' + renderIcon('eye') + '</a></div><div class="global-bleed-wrap"><div class="global-interest-rail" aria-label="Rekomendasi minat">' + interestItems.map(item=>'<a class="global-interest-card" href="' + routeHref('discover') + '?interest=' + encodeURIComponent(item.query) + '"><img src="https://images.unsplash.com/' + item.image + '?auto=format&fit=crop&w=720&q=80" alt="" loading="lazy"><span class="global-interest-card-shade"></span><span class="global-interest-card-copy"><small>' + item.eyebrow + '</small><strong>' + item.title + '</strong></span></a>').join('') + '</div></div></section>';
  const discovery = '<section class="global-section global-people-section" id="people"><div class="global-section-heading"><div><h2>Orang yang mungkin Anda kenal</h2><p>Temukan kenalan baru dari sekitar Anda.</p></div><a href="' + routeHref('discover') + '?mode=people">Jelajahi ' + renderIcon('eye') + '</a></div><div class="global-bleed-wrap"><div class="global-people-rail" aria-label="Rekomendasi orang">' + [['Ayu Pratiwi','Bali','photo-1534528741775-53994a69daeb'],['Raka Mahendra','Jakarta','photo-1500648767791-00dcc994a43e'],['Nadia Putri','Bandung','photo-1531123897727-8f129e1688ce'],['Dimas Saputra','Yogyakarta','photo-1506794778202-cad84cf45f1d'],['Sinta Maharani','Surabaya','photo-1544005313-94ddf0286df2']].map((person,i)=>'<a class="global-person-card" href="' + routeHref('discover') + '?mode=people"><img src="https://images.unsplash.com/' + person[2] + '?auto=format&fit=crop&w=480&q=80" alt="Foto profil ' + person[0] + '" loading="lazy"><span class="global-person-overlay"><strong>' + person[0] + '</strong><small>' + person[1] + '</small></span><span class="global-person-add" aria-hidden="true">+</span></a>').join('') + '</div></div></section>';
  const streams = '<section class="global-content-section" id="content-all" data-content-stream><div class="global-post-list" data-live-feed>' + renderDemoFeed('feed') + '</div>' + renderLivePreview() + '</section>';
  const pageHeaderMarkup=renderPageHeader({brandHref:routeHref('home'),rightContent:renderSocialHeaderRight(),className:'global-header social-top-header',dataGlobalHeader:true});
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content home-page global-home-page">' +
    pageHeaderMarkup +
    '<main class="pl-page-main home-main global-home-main">' +
        '<div class="global-social-area">' + interestCarousel + discovery +
    '<section class="global-section global-stories" id="stories">' + heading('Cerita dari circle Anda','Momen terbaru dari orang-orang di circle Anda.') + renderStoriesRail() + '</section>' +
    '<nav class="global-content-tabs" data-content-tabs aria-label="Filter konten">' + contentTabs.map((tab,i)=>'<button type="button" data-content-tab="' + tab.id + '" class="' + (i===0?'is-active':'') + '" aria-label="' + tab.label + '" aria-pressed="' + (i===0?'true':'false') + '" title="' + tab.label + '">' + renderIcon(tab.id==='all'?'sparkles':tab.id==='reels'?'play':tab.id==='blog'?'book':'radio') + (tab.id==='all'?'':'<span>' + tab.label + '</span>') + '</button>').join('') + '<button type="button" class="global-content-refresh" data-feed-refresh aria-label="Perbarui feed" title="Perbarui feed">' + renderIcon('refresh') + '<span>Perbarui</span></button></nav>' +
    streams + '</div>' +
    '</main>' +
    '</div>';
  const unmountSocialHeaderSearch=bindSocialHeaderSearch(root);
  const unmountSocialPostInteractions=mountSocialPostInteractions(root);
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
