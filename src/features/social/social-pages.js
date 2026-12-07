import { routeHref } from '../../config/paths.js';
import '../../design-system/page-shell.css';
import { renderPageHeader } from '../../design-system/page-shell.js';
import { renderIcon } from '../../design-system/icons.js';
import { renderSocialPostCard, mountSocialPostInteractions, demoFeedPosts } from './feed/social-post-card.js';
import { mountExploreAutoplay } from './explore-autoplay.js';
import { API_BASE_URL } from '../../config/runtime.js';
import './social-pages.css';
import { renderProfileCoverMenu, renderProfileCoverMenuTrigger, mountProfileCoverControls } from './profile-cover-controls.js';
import { getMessagingPricingPolicy, renderMessagingPricingSettings } from './messaging-pricing-settings.js';
import { renderProfileWalletPreview, mountProfileWalletPreview } from './profile-wallet-preview.js';

// Short-lived in-memory cache prevents repeated profile navigation from
// re-fetching the same business-presence data on every mount.

function bottomNav(active){
 return '<nav class="global-bottom-nav" aria-label="Navigasi aplikasi">'
 + '<a href="'+routeHref('social')+'" class="'+(active==='social'?'is-active':'')+'">'+renderIcon('book')+'<span>Beranda</span></a>'
 + '<a href="'+routeHref('discover')+'" class="'+(active==='discover'?'is-active':'')+'">'+renderIcon('eye')+'<span>Jelajah</span></a>'
 + '<a class="social-plus" href="'+routeHref('dashboard')+'" aria-label="Buka Ruang Kerja"><span class="social-plus-disc">'+renderIcon('plus')+'</span></a>'
 + '<a href="'+routeHref('messages')+'" class="'+(active==='messages'?'is-active':'')+'">'+renderIcon('message')+'<span>Pesan</span></a>'
 + '<a href="'+routeHref('profile')+'" class="'+(active==='profile'?'is-active':'')+'">'+renderIcon('user')+'<span>Profil</span></a></nav>';
}
function shell(title,subtitle,active,content){
 const header=renderPageHeader({brandHref:routeHref('home'),rightContent:'<div class="social-header-tools"><span>'+title+'</span><a href="'+routeHref('profile')+'">Profil</a></div>',className:'social-header'});
 return '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content social-shell">'+header+'<main class="pl-page-main social-main"><section class="social-intro"><span class="social-kicker">PLUITS · '+title.toUpperCase()+'</span><h1>'+title+'</h1><p>'+subtitle+'</p></section>'+content+'</main>'+bottomNav(active)+'</div>';
}
function emptyPanel(title,text){return '<section class="social-empty-panel"><span>'+renderIcon('eye')+'</span><strong>'+title+'</strong><p>'+text+'</p></section>';}
export function mountCircleHomePage({root}={}){root.innerHTML=shell('Beranda Circle','Ruang personal yang mengikuti Circle, minat, dan konteks lokasi Anda.','social','<section class="social-home-section"><div class="social-section-heading"><h2>Circle Anda</h2><a href="'+routeHref('discover')+'">Temukan akun →</a></div>'+emptyPanel('Belum ada aktivitas Circle','Postingan dan pembaruan dari akun dalam Circle Anda akan muncul di sini.')+'</section><section class="social-home-section"><div class="social-section-heading"><h2>Di sekitar Anda</h2><span>Berbasis lokasi</span></div>'+emptyPanel('Rekomendasi lokasi belum tersedia','Aktifkan izin lokasi jika ingin melihat rekomendasi yang lebih akurat. Anda tetap dapat menggunakan PLUITS tanpa memberikan izin lokasi.')+'</section>');}
export function mountDiscoverPage({root}={}) {
 root.__pluitsDiscoverCleanup?.();
 const peopleMode=new URLSearchParams(window.location.search).get('mode')==='people';
 const people=[["Ayu Pratiwi","Denpasar, Bali","Travel & budaya","photo-1534528741775-53994a69daeb","1,2 km"],["Raka Mahendra","Jakarta","Fotografi","photo-1500648767791-00dcc994a43e","3,5 km"],["Nadia Putri","Bandung","Kuliner & lifestyle","photo-1531123897727-8f129e1688ce","2,8 km"],["Dimas Saputra","Yogyakarta","Kreatif & desain","photo-1506794778202-cad84cf45f1d","4,1 km"],["Sinta Maharani","Surabaya","Komunitas & musik","photo-1544005313-94ddf0286df2","5,6 km"],["Kevin Wijaya","Badung, Bali","Teknologi","photo-1507003211169-0a1dd7228f2d","2,4 km"],["Maya Lestari","Gianyar, Bali","Seni & budaya","photo-1524504388940-b1c1722653e1","8,2 km"],["Arif Pratama","Denpasar, Bali","Olahraga","photo-1506794778202-cad84cf45f1d","900 m"],["Clara Anindya","Jakarta","Fashion","photo-1524250502761-1ac6f2e30d43","12 km"],["Fajar Ramadhan","Tabanan, Bali","Alam & hiking","photo-1500648767791-00dcc994a43e","18 km"],["Nina Kartika","Malang","Buku & film","photo-1534528741775-53994a69daeb","21 km"],["Bima Aditya","Semarang","Bisnis lokal","photo-1507003211169-0a1dd7228f2d","35 km"],["Laras Wulandari","Ubud, Bali","Fotografi","photo-1531123897727-8f129e1688ce","14 km"],["Rizky Ananda","Makassar","Musik","photo-1506794778202-cad84cf45f1d","42 km"],["Dewi Anggraini","Canggu, Bali","Yoga & wellness","photo-1544005313-94ddf0286df2","6,3 km"],["Andi Kurniawan","Bogor","Kuliner","photo-1500648767791-00dcc994a43e","55 km"],["Putri Amelia","Medan","Desain & kreatif","photo-1524504388940-b1c1722653e1","68 km"],["Yoga Prasetyo","Kuta, Bali","Pantai & surfing","photo-1507003211169-0a1dd7228f2d","3,1 km"],["Sarah Monica","Yogyakarta","Travel","photo-1534528741775-53994a69daeb","75 km"],["Rendi Saputro","Bekasi","Otomotif","photo-1506794778202-cad84cf45f1d","81 km"],["Vina Oktavia","Jimbaran, Bali","Kuliner & kopi","photo-1531123897727-8f129e1688ce","7,4 km"],["Gilang Permana","Solo","Komunitas","photo-1500648767791-00dcc994a43e","96 km"],["Tasya Rahma","Lombok","Seni & perjalanan","photo-1524250502761-1ac6f2e30d43","112 km"],["Rafi Hidayat","Surakarta","Teknologi","photo-1507003211169-0a1dd7228f2d","128 km"],["Citra Puspita","Nusa Penida, Bali","Alam & laut","photo-1544005313-94ddf0286df2","32 km"]];
 const profileHref=(person,username)=>routeHref('profile')+encodeURIComponent(username)+'/?name='+encodeURIComponent(person[0])+'&location='+encodeURIComponent(person[1])+'&avatar='+encodeURIComponent(person[3]);
 const photoCard=(person,index)=>{const username=person[0].toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.+|\.+$/g,'');const imageUrl='https://images.unsplash.com/'+person[3]+'?auto=format&fit=crop&w=800&q=82';const isOnline=[true,false,true,false,true,false,false,true,false,true,false,false,true,false,false,true,false,false,true,false,true,false,false,true,false][index]===true;const presence=isOnline?'online':'offline';return '<article class="social-people-card social-people-card--tinder" data-people-card="'+index+'"><a class="social-people-profile-link" href="'+profileHref(person,username)+'" aria-label="Lihat profil '+person[0]+'"><img src="'+imageUrl+'" alt="Foto profil '+person[0]+'" loading="'+(index<4?'eager':'lazy')+'" decoding="async"><span class="social-people-card-shade"></span><span class="social-people-status social-people-status--'+presence+'" role="img" aria-label="'+(isOnline?'Sedang online':'Sedang offline')+'" title="'+(isOnline?'Online':'Offline')+'"><i></i></span><span class="social-people-card-copy"><strong>'+person[0]+'</strong><span class="social-people-card-meta"><span class="social-people-username">@'+username+'</span><span class="social-people-card-location">'+person[4]+' dari Anda</span></span></span></a></article>';};
 const peopleDeck='<div class="social-people-tinder-grid" data-people-grid>'+people.map(photoCard).join('')+'</div>';
 const readExploreLocalPosts=()=>{
  try{
   const stored=JSON.parse(localStorage.getItem('pluits:bagus-feed-posts:v1')||'[]');
   if(!Array.isArray(stored))return [];
   const settings=JSON.parse(localStorage.getItem('pluits:account-settings:v1')||'{}');
   return stored.map((post,index)=>{
    const media=[post.mediaUrl,post.videoUrl,post.video,post.image,post.coverImage,...(Array.isArray(post.media)?post.media:[]),...(Array.isArray(post.images)?post.images:[])].filter(value=>typeof value==='string'&&value.trim());
    const type=String(post.type||post.contentType||post.kind||'').toLowerCase();
    const isVideo=type==='video'||type==='reel'||Boolean(post.videoUrl||post.video);
    const isBlog=type==='blog'||type==='article';
    const cover=post.poster||post.thumbnail||media[0]||'';
    if(!cover)return null;
    return {
     ...post,id:post.id||'local-upload-'+index,isDemo:true,isPrototype:false,
     type:isBlog?'blog':isVideo?'video':'photo',
     orientation:post.orientation||(post.aspectRatio==='landscape'?'horizontal':'vertical'),
     durationSeconds:Number(post.durationSeconds||post.duration||0),
     authorName:post.authorName||settings.displayName||'Bagus Kristian Sianturi',
     username:String(post.username||settings.username||'baguskristian').replace(/^@/,''),
     avatar:post.avatar||settings.avatarUrl||settings.avatar||'',caption:post.caption||'',
     mediaUrl:post.mediaUrl||post.videoUrl||post.video||post.image||media[0],
     poster:post.poster||post.thumbnail||'',
     mediaUrls:media.slice(1),likes:Number(post.likes||post.likeCount||0),
     likeLabel:String(post.likeLabel||post.likes||post.likeCount||0),
     views:Number(post.views||post.viewCount||post.videoViews||0),
     shares:Number(post.shares||post.shareCount||0),
     giftCount:Number(post.giftCount||post.gifts||0),
     commentsCount:Number(post.commentsCount||post.comments_count||post.comments?.length||0),
     comments:Array.isArray(post.comments)?post.comments:[],
     createdAt:post.createdAt||post.created_at||''
    };
   }).filter(Boolean);
  }catch{return [];}
 };
 const userExploreItems=readExploreLocalPosts();
 const prototypeBase=demoFeedPosts.map(post=>({...post,isDemo:true})).map(post=>({...post,isPrototype:true}));
 // Keep a complete 60-card competition on the prototype: ten large ranking slots,
 // each surrounded by five smaller contenders. Real posts replace prototypes one-for-one.
 const prototypeTarget=Math.max(0,60-userExploreItems.length);
 const prototypeExploreItems=Array.from({length:prototypeTarget},(_,index)=>{
  const base=prototypeBase[index%prototypeBase.length];
  const cycle=Math.floor(index/prototypeBase.length);
  const factor=0.58+((index*7)%17)/20;
  return {
   ...base,
   id:base.id+'-candidate-'+index,
   isDemo:true,
   isPrototype:true,
   likes:Math.max(1,Math.round(Number(base.likes||0)*factor)),
   views:Math.max(0,Math.round((Number(base.views||base.videoViews||0)||((Number(base.likes||0)*18)+index*137))*factor)),
   shares:Math.max(0,Math.round((Number(base.shares||base.shareCount||0)||Math.round(Number(base.likes||0)*0.12))*factor)),
   commentsCount:Math.max(0,Math.round(Number(base.commentsCount||base.comments?.length||0)*factor)),
   caption:cycle?base.caption+' · Cerita komunitas '+(cycle+1):base.caption
  };
 });
 const exploreItems=[...userExploreItems,...prototypeExploreItems]
  .filter(post=>post&&(post.mediaUrl||post.poster||post.mediaUrls?.length));
 const exploreEscape=(value)=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 const exploreKind=(post)=>post.type==='video'?(post.orientation==='vertical'&&Number(post.durationSeconds||0)>0&&Number(post.durationSeconds||0)<=60?'Reel':'Video'):post.type==='blog'?'Blog':'Foto';
 const exploreCaption=(post)=>post.caption||post.blogTitle||post.authorName||'Unggahan PLUITS';
 const exploreCover=(post)=>post.type==='video'?(post.poster||post.mediaUrl):(post.mediaUrl||post.mediaUrls?.[0]||'');
 const exploreMediaMark='<span class="social-explore-media-mark" aria-hidden="true">'+renderIcon('play')+'</span>';
 const exploreCard=(post,index,rank=null,poolBall=null)=>{
  const featured=index%6===0;
  const side=(Math.floor(index/6)%2===0?'left':'right');
  const layout=featured?' social-explore-tile--feature social-explore-tile--feature-'+side:'';
  const cardRank=rank||poolBall;
  const cardLabel=cardRank===1?'A':String(cardRank||'');
  const cardSuits=['♥','♠','♦','♣'];
  const cardSuit=cardSuits[(Math.max(1,cardRank)-1)%4]||'♥';
  const cardColor=cardSuit==='♥'||cardSuit==='♦'?'red':'black';
  const rankAttribute=cardRank?' data-card-rank="'+cardRank+'" data-card-label="'+cardLabel+'" data-card-suit="'+cardSuit+'" data-card-color="'+cardColor+'"'+(rank?' data-top-ten-rank="'+rank+'"':''):'';
  const rankCard=cardRank?'<span class="social-explore-playing-card" aria-hidden="true"><span class="social-explore-playing-card-corner"><b>'+cardLabel+'</b><i>'+cardSuit+'</i></span><span class="social-explore-playing-card-center">'+cardSuit+'</span><span class="social-explore-playing-card-opposite"><b>'+cardLabel+'</b><i>'+cardSuit+'</i></span></span>':'';
  const caption=featured?'<span class="social-explore-tile-caption">'+exploreEscape(exploreCaption(post))+'</span>':'';
  const kind=exploreKind(post),cover=exploreCover(post);
   const media=kind==='Video'||kind==='Reel'
    ?'<video class="social-explore-tile-video" data-video-autoplay muted loop playsinline preload="none" src="'+exploreEscape(post.mediaUrl)+'" poster="'+exploreEscape(post.poster||cover)+'" aria-hidden="true"></video>'
    :'<img src="'+exploreEscape(cover)+'" alt="'+exploreEscape(exploreCaption(post))+'" loading="'+(index<3?'eager':'lazy')+'" decoding="async">';
   return '<button type="button" class="social-explore-tile'+layout+'" data-explore-open="'+index+'" data-explore-type="'+kind+'" data-explore-caption="'+exploreEscape(exploreCaption(post))+'"'+rankAttribute+' aria-label="Buka '+kind+': '+exploreEscape(exploreCaption(post))+'">'+media+rankCard+caption+(kind==='Foto'||kind==='Blog'?'':exploreMediaMark)+'</button>';
 };
 const popularityScore=(post)=>Number(post.views||post.videoViews||0)
  +Number(post.likes||post.likeCount||0)*10
  +Number(post.shares||post.shareCount||0)*20
  +Number(post.commentsCount||post.comments_count||post.comments?.length||0)*15;
 // Every post competes in the same ranking. No permanent privilege for a prototype
 // or for the first account: engagement determines which ten cards grow large.
 const rankedCandidates=exploreItems.map((item,index)=>({item,index,score:popularityScore(item)}))
  .sort((a,b)=>b.score-a.score);
 const topTenEntries=rankedCandidates.slice(0,10);
 const topTenIndexes=new Set(topTenEntries.map(entry=>entry.index));
 const topTenItems=topTenEntries.map(entry=>entry.item);
 const smallEntries=rankedCandidates.filter(entry=>!topTenIndexes.has(entry.index));
 // Only the five strongest posts outside the Top Ten receive contender balls.
 // Map by the original post index so each ball number appears exactly once.
 const contenderEntries=smallEntries.slice(0,5);
 const contenderBallByIndex=new Map(contenderEntries.map((entry,index)=>[entry.index,11+index]));
 const rankedExploreItems=[];
 topTenEntries.forEach((topEntry,rankIndex)=>{
  rankedExploreItems.push({item:topEntry.item,rank:rankIndex+1,poolBall:null});
  smallEntries.slice(rankIndex*5,(rankIndex+1)*5).forEach(entry=>rankedExploreItems.push({
   item:entry.item,
   rank:null,
   poolBall:contenderBallByIndex.get(entry.index)||null
  }));
 });
 const renderExploreGroups=(entries)=>{
  const groups=[];
  for(let start=0;start<entries.length;start+=6){
   const side=(Math.floor(start/6)%2===0?'left':'right');
   const cards=entries.slice(start,start+6).map(({item,rank,poolBall},offset)=>exploreCard(item,start+offset,rank,poolBall)).join('');
   groups.push('<div class="social-explore-group social-explore-group--'+side+'">'+cards+'</div>');
  }
  return groups.join('');
 };
 const exploreCards=renderExploreGroups(rankedExploreItems);
 const explore='<section class="social-explore-section" aria-label="Jelajahi konten populer"><div class="social-explore-grid">'+exploreCards+'</div></section>';
 const content=explore+'<section class="social-home-section social-people-discovery" id="people"><div class="social-section-heading"><div><h2>Kenalan Baru</h2><p>Temukan orang yang mungkin cocok dengan Anda.</p></div><span>Untuk Anda</span></div><div class="social-people-featured">'+peopleDeck+'</div><div class="social-section-heading social-people-recommend-heading"><div><h2>Rekomendasi lainnya</h2><p>Atur jarak untuk menemukan orang di sekitar atau lebih jauh.</p></div></div><div class="social-people-distance"><label for="people-distance">Jarak pencarian</label><select id="people-distance" data-people-distance><option value="100m">100 meter</option><option value="500m">500 meter</option><option value="1km">1 kilometer</option><option value="5km">5 kilometer</option><option value="10km">10 kilometer</option><option value="25km">25 kilometer</option><option value="50km">50 kilometer</option><option value="100km">100 kilometer</option><option value="250km">250 kilometer</option><option value="500km">500 kilometer</option><option value="1000km">1.000 kilometer</option><option value="indonesia">Seluruh Indonesia</option><option value="global">Global</option></select></div><p class="social-people-distance-note" data-distance-note>Pratinjau pilihan jarak. Rekomendasi aktual memerlukan izin lokasi dan layanan pencarian pengguna.</p></section><section class="social-home-section"><div class="social-section-heading"><h2>Jelajahi lainnya</h2></div><div class="social-category-grid">'+['Feed & Reels','Blog','Tempat & Restoran','Produk Lokal','Transportasi & Layanan','Komunitas'].map(label=>'<article><strong>'+label+'</strong><span>Jelajahi PLUITS</span></article>').join('')+'</div></section>';
 root.innerHTML=shell('Jelajah','Temukan teman baru, cerita, tempat, komunitas, dan layanan di PLUITS.','discover',content);
 const cleanupExploreVideos=mountExploreAutoplay(root);
const discoverController=new AbortController();
 root.querySelector('.social-intro')?.remove();
 if(peopleMode)requestAnimationFrame(()=>root.querySelector('#people')?.scrollIntoView({block:'start',behavior:'smooth'}));
 const distance=root.querySelector('[data-people-distance]');
 const note=root.querySelector('[data-distance-note]');
 distance?.addEventListener('change',()=>{const label=distance.selectedOptions[0]?.textContent||'';if(note)note.textContent='Cakupan dipilih: '+label+'. Hasil aktual akan mengikuti lokasi dan layanan rekomendasi setelah terhubung.';},{signal:discoverController.signal});
 const handleExploreClick=(event)=>{
  const more=event.target.closest('[data-explore-more]');
  if(more&&root.contains(more)){
   let gallery=root.querySelector('[data-explore-all-viewer]');
   if(!gallery){
    gallery=document.createElement('div');
    gallery.className='social-explore-all-viewer';
    gallery.dataset.exploreAllViewer='';
    gallery.innerHTML='<div class="social-explore-all-backdrop" data-explore-all-close></div><section class="social-explore-all-panel" role="dialog" aria-modal="true" aria-label="Semua konten Jelajah"><header class="social-explore-all-head"><div><strong>Semua Jelajah</strong><span>'+exploreItems.length+' konten pilihan</span></div><button type="button" data-explore-all-close aria-label="Tutup">×</button></header><div class="social-explore-grid social-explore-all-grid">'+renderExploreGroups(rankedExploreItems)+'</div></section>';
    root.append(gallery);
   }
   gallery.hidden=false;
   gallery.querySelector('[data-explore-all-close]:not(.social-explore-all-backdrop)')?.focus();
   return;
  }
  if(event.target.closest('[data-explore-all-close]')){
   const gallery=root.querySelector('[data-explore-all-viewer]');
   gallery?.remove();
   return;
  }
  const tile=event.target.closest('[data-explore-open]');
  if(tile&&root.contains(tile)){
   let viewer=root.querySelector('[data-explore-viewer]');
   if(!viewer){
    viewer=document.createElement('div');
    viewer.className='social-explore-viewer';
    viewer.dataset.exploreViewer='';
    viewer.hidden=true;
    viewer.innerHTML='<section class="social-explore-viewer-panel" role="dialog" aria-modal="true" aria-label="Unggahan pengguna"><header class="social-explore-feed-header"><button type="button" data-explore-close aria-label="Kembali ke grid">‹</button><strong>Jelajah</strong><span></span></header><div class="social-explore-feed-scroll" data-explore-feed-scroll></div></section>';
    root.append(viewer);
   }
   const feed=viewer.querySelector('[data-explore-feed-scroll]');
   if(!feed.dataset.ready){
    feed.innerHTML=rankedExploreItems.map(({item},index)=>'<div class="social-explore-feed-post" data-explore-feed-item="'+index+'">'+renderSocialPostCard({...item,isDemo:true})+'</div>').join('');
    viewer.__pluitsPostCleanup=mountSocialPostInteractions(feed);
    feed.dataset.ready='true';
   }
   viewer.hidden=false;
   const selected=feed.querySelector('[data-explore-feed-item="'+tile.dataset.exploreOpen+'"]');
   feed.scrollTop=selected?selected.offsetTop:0;
   viewer.querySelector('[data-explore-close]')?.focus();
   return;
  }
  if(event.target.closest('[data-explore-close]')){
   const viewer=root.querySelector('[data-explore-viewer]');
   viewer?.__pluitsPostCleanup?.();
   viewer?.remove();
  }
 };
 root.addEventListener('click',handleExploreClick,{signal:discoverController.signal});
 const cleanup=()=>{
  discoverController.abort();
   cleanupExploreVideos();
  const activeViewer=root.querySelector('[data-explore-viewer]');
  activeViewer?.__pluitsPostCleanup?.();
  activeViewer?.remove();
  root.querySelector('[data-explore-all-viewer]')?.remove();
  if(root.__pluitsDiscoverCleanup===cleanup)delete root.__pluitsDiscoverCleanup;
 };
 root.__pluitsDiscoverCleanup=cleanup;
 return cleanup;
}

export function mountMessagesPage({root}={}) {
 const content='<section class="social-home-section social-messages-home">'
  +'<nav class="social-message-overview" aria-label="Ringkasan komunikasi">'
  +'<button type="button" data-message-overview="contacts" aria-pressed="false"><strong>Kontak</strong><span aria-label="Jumlah kontak belum tersedia">—</span></button>'
  +'<button type="button" data-message-overview="requests" aria-pressed="false"><strong>Permintaan</strong><span aria-label="Jumlah permintaan belum tersedia">—</span></button>'
  +'<button type="button" class="is-active" data-message-overview="chats" aria-pressed="true"><strong>Chat aktif</strong></button>'
  +'</nav>'
  +'<section class="social-message-overview-panel is-active" data-message-panel="chats"><div class="social-section-heading"><h2>Chat aktif</h2></div>'+emptyPanel('Belum ada percakapan','Percakapan Anda akan tampil di sini setelah layanan pesan PLUITS terhubung.')+'</section>'
  +'<section class="social-message-overview-panel" data-message-panel="contacts" hidden><div class="social-section-heading"><h2>Kontak Anda</h2></div>'+emptyPanel('Daftar kontak belum tersedia','Kontak yang sudah menerima permintaan Anda atau mengonfirmasi permintaan mereka akan tercatat di sini.')+'</section>'
  +'<section class="social-message-overview-panel" data-message-panel="requests" hidden><div class="social-section-heading"><h2>Permintaan kontak</h2></div>'+emptyPanel('Belum ada data permintaan','Permintaan kontak masuk akan muncul di sini agar dapat Anda terima atau tolak.')+'</section>'
  +'<p class="social-message-overview-note">Jumlah kontak dan permintaan akan ditampilkan dari data akun setelah layanan kontak PLUITS aktif.</p>'
  +'</section>';
 root.innerHTML=shell('Pesan','Pusat percakapan dan komunikasi Anda di PLUITS.','messages',content);
 root.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-message-overview]');
  if(!trigger||!root.contains(trigger))return;
  const selected=trigger.dataset.messageOverview;
  root.querySelectorAll('[data-message-overview]').forEach(button=>{
   const active=button===trigger;
   button.classList.toggle('is-active',active);
   button.setAttribute('aria-pressed',String(active));
  });
  root.querySelectorAll('[data-message-panel]').forEach(panel=>{
   const active=panel.dataset.messagePanel===selected;
   panel.classList.toggle('is-active',active);
   panel.hidden=!active;
  });
 });
}
export function mountProfilePage({root,user=null,accessToken=null,isOwnProfile=Boolean(user?.id),publicProfile=null}={}) {
 const safe=value=>String(value??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const localBlogProfile=(()=>{try{const value=JSON.parse(localStorage.getItem('pluits:bagus-blog-profile:v1')||'null');return value&&typeof value==='object'?value:null;}catch{return null;}})();
 const renderLocalBlogPanel=(publicUsername=null)=>{try{const items=JSON.parse(localStorage.getItem('pluits:bagus-blog-drafts:v1')||'[]');const articles=Array.isArray(items)?items.filter(item=>item&&item.publishedAt&&!item.privateAt&&!item.deletedAt&&!item.scheduledAt&&(!publicUsername||[item.authorUsername,item.author_username,item.username].some(value=>String(value||'').toLowerCase()===String(publicUsername).toLowerCase()))).sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt))):[];return articles.map(article=>'<a class="social-profile-post pl-profile-blog-card" href="'+routeHref('blog')+'?article='+encodeURIComponent(String(article.id||''))+'&slug='+encodeURIComponent(String(article.slug||''))+'" aria-label="Buka artikel '+safe(article.title)+'">'+(article.coverImage?'<img class="pl-profile-blog-cover" src="'+safe(article.coverImage)+'" alt="'+safe(article.title)+'" loading="lazy">':'')+'<div class="social-profile-post-meta"><time>'+safe(new Date(article.publishedAt).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}))+'</time></div><h3>'+safe(article.title)+'</h3><p>'+safe(article.excerpt||article.body||'')+'</p><span class="pl-profile-blog-read">Baca artikel ↗</span></a>').join('')||emptyPanel('Belum ada artikel','Artikel yang sudah dipublikasikan akan tampil di sini.');}catch{return emptyPanel('Belum ada artikel','Artikel yang sudah dipublikasikan akan tampil di sini.');}};
 const metadata=user?.user_metadata||{};
 let localAccountSettings={};
 try{localAccountSettings=JSON.parse(localStorage.getItem('pluits:account-settings:v1')||'{}')||{};}catch{}
 const profileSetupMode=!user&&!publicProfile;
 const guestPreview=Boolean(publicProfile);
 const savedDisplayName=publicProfile?.name||localAccountSettings.displayName||metadata.display_name||metadata.full_name||metadata.name||'';
 const name=safe(savedDisplayName.trim().toLocaleLowerCase('id-ID')==='bagus'?'Bagus Kristian Sianturi':(savedDisplayName||(profileSetupMode?'Bagus Kristian Sianturi':'Pengguna PLUITS')));
 const username=safe(publicProfile?.username||localAccountSettings.username||metadata.username||(profileSetupMode?'baguskristian':'nama_pengguna'));
 const location=safe(publicProfile?.location||metadata.location||metadata.city||'Bali, Indonesia');
 const followers=Number(metadata.followers_count||0);
 const following=Number(metadata.following_count||0);
 const gradeSource=publicProfile||metadata;
 const gradeValue=(...values)=>{const value=values.find(item=>item!==undefined&&item!==null&&item!=='');return Math.max(0,Math.floor(Number(value)||0));};
 const gradeA=gradeValue(gradeSource.grade_a_count,gradeSource.gradeACount,gradeSource.achievement_a_count,gradeSource.achievements?.A);
 const gradeB=gradeValue(gradeSource.grade_b_count,gradeSource.gradeBCount,gradeSource.achievement_b_count,gradeSource.achievements?.B);
 const gradeC=gradeValue(gradeSource.grade_c_count,gradeSource.gradeCCount,gradeSource.achievement_c_count,gradeSource.achievements?.C);
 const profileLevel=safe(gradeSource.profile_level||gradeSource.pluits_level||gradeSource.level||'—');

 let ownedStores=[];
 let professionalServices=[];
 const businessTabs=()=>{
  const tabs=[];
  if(ownedStores.length)tabs.push('<button type="button" role="tab" id="profile-tab-store" aria-controls="profile-panel-store" aria-selected="false" data-profile-tab="store">'+renderIcon('store')+'<span>Toko</span></button>');
  if(professionalServices.length)tabs.push('<button type="button" role="tab" id="profile-tab-service" aria-controls="profile-panel-service" aria-selected="false" data-profile-tab="service">'+renderIcon('briefcase')+'<span>Layanan</span></button>');
  return tabs.join('');
 };
 const businessPanels=()=>{
  const panels=[];
  if(ownedStores.length){
   const listClass=ownedStores.length>3?'social-profile-entity-list is-carousel':'social-profile-entity-list';
   panels.push('<section class="social-profile-tab-panel" role="tabpanel" id="profile-panel-store" aria-labelledby="profile-tab-store" data-profile-panel="store" hidden><div class="'+listClass+'">'+ownedStores.map(store=>'<article class="social-profile-business-card"><span class="social-profile-business-icon">'+renderIcon('store')+'</span><div><strong>'+safe(store.name)+'</strong><p>'+safe([store.public_area,store.public_city].filter(Boolean).join(', '))+'</p><small>'+safe(store.description||'Toko aktif dan terverifikasi di PLUITS')+'</small></div></article>').join('')+'</div>'+emptyPanel('Produk unggulan belum dipilih','Bagian ini hanya menampilkan produk yang dipilih pemilik sebagai unggulan. Katalog lengkap tetap berada di homepage toko.')+'</section>');
  }
  if(professionalServices.length){
   const listClass=professionalServices.length>3?'social-profile-entity-list is-carousel':'social-profile-entity-list';
   panels.push('<section class="social-profile-tab-panel" role="tabpanel" id="profile-panel-service" aria-labelledby="profile-tab-service" data-profile-panel="service" hidden><div class="'+listClass+'">'+professionalServices.map(service=>'<article class="social-profile-business-card"><span class="social-profile-business-icon">'+renderIcon('briefcase')+'</span><div><strong>'+safe(service.display_name||service.username)+'</strong><p>'+safe(service.headline||service.profession_category||'Layanan profesional')+'</p><small>'+safe(service.bio||'Profil layanan aktif dan publik')+'</small></div></article>').join('')+'</div></section>');
  }
  return panels.join('');
 };
 const profileContent='<section class="social-profile-page">'
  +'<section class="social-profile-card" aria-label="Identitas profil">'
  +(profileSetupMode?'<div class="social-profile-preview-label">Penyiapan profil pribadi · perubahan tampilan belum tersimpan ke akun</div>':'')
  +'<a class="social-profile-gear" href="'+routeHref('settings')+'" aria-label="Buka Pusat Pengaturan Akun" title="Pusat Pengaturan Akun"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg></a>'
  +'<div class="social-profile-cover-region"><div class="social-profile-cover"><span class="social-profile-cover-label">PLUITS · PROFILE</span><span class="social-profile-cover-glow" aria-hidden="true"></span></div>'+renderProfileCoverMenuTrigger()+'</div>'
  +renderProfileCoverMenu()
  +'<div class="social-profile-identity-row"><div class="social-profile-avatar-wrap"><a class="social-profile-avatar-story-link" href="'+routeHref('dashboard')+'" aria-label="Buat Story melalui Create" title="Buat Story"><div class="social-profile-avatar" role="img" aria-label="Foto profil '+name+'">'+(publicProfile?.avatar?'<img src="https://images.unsplash.com/'+safe(publicProfile.avatar)+'?auto=format&fit=crop&w=320&q=82" alt="Foto profil '+name+'">':'<svg class="social-profile-avatar-placeholder" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle cx="60" cy="39" r="21" fill="currentColor"/><path d="M19 111c2-25 18-41 41-41s39 16 41 41" fill="currentColor"/></svg>')+'</div><span class="social-profile-story-plus" aria-hidden="true">+</span></a></div>'
  +'<div class="social-profile-identity"><h1>'+name+'</h1><p>@'+username+'</p><div class="social-profile-meta-row"><span class="social-profile-location"><span class="social-profile-country-flag" role="img" aria-label="Bendera Indonesia">🇮🇩</span><span>'+location+'</span></span><div class="social-profile-follow-stats"><span><strong>'+followers.toLocaleString('id-ID')+'</strong><small>Followers</small></span><span><strong>'+following.toLocaleString('id-ID')+'</strong><small>Following</small></span></div></div></div></div>'


  +'</section>'
  +'<section class="social-profile-achievements" aria-label="Level dan pencapaian"><div class="social-profile-achievements-heading"><div><span>LEVEL PROFIL</span><strong>'+(profileLevel==='—'?'Belum ditetapkan':'Level '+profileLevel)+'</strong></div><span class="social-profile-achievements-mark">PLUITS</span></div><div class="social-profile-grade-list"><div class="social-profile-grade social-profile-grade--a"><strong>A</strong><span>'+gradeA.toLocaleString('id-ID')+'</span><small>Kali mendapat A</small></div><div class="social-profile-grade social-profile-grade--b"><strong>B</strong><span>'+gradeB.toLocaleString('id-ID')+'</span><small>Kali mendapat B</small></div><div class="social-profile-grade social-profile-grade--c"><strong>C</strong><span>'+gradeC.toLocaleString('id-ID')+'</span><small>Kali mendapat C</small></div></div></section>'
  +(isOwnProfile?renderProfileWalletPreview():'')
  +'<div class="social-profile-tabs" role="tablist" aria-label="Konten profil">'
  +'<button type="button" class="is-active" role="tab" id="profile-tab-feed" aria-label="Semua" title="Semua" aria-controls="profile-panel-feed" aria-selected="true" data-profile-tab="feed">'+renderIcon('grid')+'<span>Semua</span></button>'
  +'<button type="button" role="tab" id="profile-tab-reels" aria-controls="profile-panel-reels" aria-selected="false" data-profile-tab="reels">'+renderIcon('film')+'<span>Reel</span></button>'
  +'<button type="button" role="tab" id="profile-tab-trips" aria-controls="profile-panel-trips" aria-selected="false" data-profile-tab="trips">'+renderIcon('map')+'<span>Trips</span></button>'
  +'<button type="button" role="tab" id="profile-tab-blog" aria-controls="profile-panel-blog" aria-selected="false" data-profile-tab="blog">'+renderIcon('fileText')+'<span>Blog</span></button>'
  +businessTabs()
  +'</div>'
  +'<section class="social-profile-tab-panel is-active" role="tabpanel" id="profile-panel-feed" aria-labelledby="profile-tab-feed" data-profile-panel="feed">'+(guestPreview?emptyPanel('Belum ada postingan publik','Foto dan video yang dibagikan secara publik akan tampil di sini.'):emptyPanel('Memuat postingan Anda','Profil sedang mengambil Feed dari server PLUITS.',true))+'</section>'
  +'<section class="social-profile-tab-panel" role="tabpanel" id="profile-panel-reels" aria-labelledby="profile-tab-reels" data-profile-panel="reels" hidden>'+emptyPanel('Belum ada Reel','Reel yang Anda publikasikan akan tampil di sini.')+'</section>'
  +'<section class="social-profile-tab-panel" role="tabpanel" id="profile-panel-trips" aria-labelledby="profile-tab-trips" data-profile-panel="trips" hidden>'+emptyPanel('Belum ada Trip','Postingan perjalanan yang Anda publikasikan akan tampil di sini.')+'</section>'
  +'<section class="social-profile-tab-panel" role="tabpanel" id="profile-panel-blog" aria-labelledby="profile-tab-blog" data-profile-panel="blog" hidden>'+(guestPreview?renderLocalBlogPanel(publicProfile.username):renderLocalBlogPanel())+'</section>'
  +businessPanels()
  +'</section>';
 root.innerHTML='<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content social-shell social-profile-shell'+(publicProfile?' is-public-profile':'')+'">'+renderPageHeader({brandHref:routeHref('home'),label:'PLUITS — Profil',rightContent:'<div class="social-header-tools"><span>'+(profileSetupMode?'Profil Saya':'Profil')+'</span><a href="'+routeHref('settings')+'">Pengaturan</a></div>',className:'social-header'})+'<main class="pl-page-main social-main">'+profileContent+'</main>'+bottomNav('profile')+'</div>';
 const unmountCoverControls=isOwnProfile?mountProfileCoverControls({root,profileKey:user?.id||username}):()=>{};
 const unmountWalletPreview=isOwnProfile?mountProfileWalletPreview({root}):()=>{};
 const controller=new AbortController();
 const refreshProfileBlog=event=>{if(event.key!==null&&event.key!=='pluits:bagus-blog-drafts:v1')return;const panel=root.querySelector('[data-profile-panel="blog"]');if(panel)panel.innerHTML=renderLocalBlogPanel();};
 window.addEventListener('storage',refreshProfileBlog,{signal:controller.signal});
 root.addEventListener('click',event=>{
  const closeViewer=event.target.closest('[data-profile-view-close]');
  if(closeViewer){const viewer=root.querySelector('[data-profile-post-viewer]');if(viewer)viewer.hidden=true;unmountViewerInteractions();unmountViewerInteractions=()=>{};return;}
  const postTile=event.target.closest('[data-profile-post-index]');
  if(postTile&&root.contains(postTile)){openProfilePost(Number(postTile.dataset.profilePostIndex),postTile.dataset.profilePostType||'feed');return;}
  const tab=event.target.closest('[data-profile-tab]');
  if(tab&&root.contains(tab)){
   const selected=tab.dataset.profileTab;
   root.querySelectorAll('[data-profile-tab]').forEach(item=>{
    const active=item===tab;
    item.classList.toggle('is-active',active);
    item.setAttribute('aria-selected',String(active));
   });
   root.querySelectorAll('[data-profile-panel]').forEach(panel=>{
    const active=panel.dataset.profilePanel===selected;
    panel.classList.toggle('is-active',active);
    panel.hidden=!active;
   });
   return;
  }
  const share=event.target.closest('[data-profile-share]');
  if(share&&root.contains(share)){
   const shareUrl=window.location.href;
   if(navigator.share){navigator.share({title:name+' · PLUITS',text:'Lihat profil '+name+' di PLUITS',url:shareUrl}).catch(()=>{});}
   else if(navigator.clipboard?.writeText){navigator.clipboard.writeText(shareUrl).then(()=>{share.textContent='Tautan tersalin';}).catch(()=>{share.textContent='Salin tautan: '+shareUrl;});}
   else {share.textContent='Tautan: '+shareUrl;}
   return;
  }
 });
  if (new URLSearchParams(window.location.search).get('tab') === 'blog') root.querySelector('[data-profile-tab="blog"]')?.click();

 const feedPanel=root.querySelector('[data-profile-panel="feed"]');
 let profilePosts=[];
 let profileReels=[];
 let profileTrips=[];
 let unmountViewerInteractions=()=>{};
 let activeProfilePost=0;
 const showFeedState=(title,description)=>emptyPanel(title,description);
 const renderProfileFeedPost=(post,index)=>{
  const images=[post.image,post.image_url,post.media_url,...(Array.isArray(post.images)?post.images:[])].filter(Boolean);
  const createdAt=post.createdAt||post.created_at||post.published_at||'';
  const timestamp=createdAt?new Date(createdAt):null;
  const authorName=post.authorName||post.author_name||post.user?.display_name||name.replace(/&amp;/g,'&');
  const postUsername=post.username||post.author_username||post.user?.username||username.replace(/&amp;/g,'&');
  const ratio=['portrait34','portrait45','square','landscape'].includes(post.aspectRatio)?post.aspectRatio:'portrait34';
  const mediaAspectRatio=ratio==='portrait34'?'3:4':ratio==='portrait45'?'4:5':ratio==='square'?'1:1':'1.91:1';
  const orientation=ratio==='landscape'?'horizontal':'vertical';
  const time=post.time||post.relative_time||(timestamp&&!Number.isNaN(timestamp.getTime())?timestamp.toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Makassar'})+' WITA':'');
  const comments=Array.isArray(post.comments)?post.comments:[];
  const count=Number(post.likes_count||post.likes||0);
  return renderSocialPostCard({
   id:post.id||'profile-post-'+index,isDemo:true,type:post.type||'photo',orientation,mediaAspectRatio,
   authorName,username:postUsername,avatar:post.avatar||post.avatar_url||'',
   verification:post.verification||'unverified',membership:post.membership||'',membershipMark:post.membershipMark||'',
   premium:Boolean(post.premium),time,caption:post.caption||post.content||'',
   mediaUrl:images[0]||post.poster_url||post.thumbnail_url||'',mediaUrls:images.slice(1),mediaType:post.mediaType||post.media_type||'image',
   likes:count,likeLabel:String(count),giftCount:Number(post.gift_count||post.giftCount||0),
   commentsCount:Number(post.comments_count||post.commentsCount||comments.length),comments
  });
 };
 const postKind=(post)=>{
  const kinds=[post?.content_type,post?.content_kind,post?.post_type,post?.type,post?.media_type,post?.mediaType,post?.format]
   .filter(Boolean).map(value=>String(value).toLowerCase().replace(/[ _-]+/g,''));
  if(post?.is_blog===true||kinds.some(kind=>['blog','article','blogpost'].includes(kind)))return 'blog';
  if(post?.is_trip===true||kinds.some(kind=>['trip','trips','travel','travelpost'].includes(kind)))return 'trips';
  if(post?.is_reel===true||kinds.some(kind=>['reel','reels','shortvideo'].includes(kind)))return 'reels';
  return 'feed';
 };
 const renderProfileGrid=(panel,posts,kind,emptyTitle,emptyDescription)=>{
  if(!panel)return;
  panel.innerHTML=posts.length
   ?'<div class="social-profile-post-grid">'+posts.map((post,index)=>{
     const image=post.image||post.image_url||post.media_url||(Array.isArray(post.images)?post.images[0]:'')||post.poster_url||post.thumbnail_url||'';
     const label=post.caption||post.content||'Postingan PLUITS';
     const stack=Array.isArray(post.images)&&post.images.length>1;
     const video=String(post.type||post.media_type||post.mediaType||'').toLowerCase().includes('video')||post.is_reel===true;
     return '<button type="button" class="social-profile-grid-item" data-profile-post-type="'+kind+'" data-profile-post-index="'+index+'" aria-label="Buka '+(kind==='reels'?'reel':kind==='trips'?'trip':'postingan')+' '+(index+1)+'">'+(image?'<img src="'+safe(image)+'" alt="'+safe(label)+'" loading="lazy">':'<span class="social-profile-grid-text"><span>'+safe(label)+'</span></span>')+(stack?'<span class="social-profile-grid-stack" aria-label="Beberapa foto">▧</span>':'')+(video?'<span class="social-profile-grid-video" aria-label="Video">▶</span>':'')+'</button>';
    }).join('')+'</div>'
   :showFeedState(emptyTitle,emptyDescription);
 };
 const renderProfileFeed=(posts)=>{
  if(!feedPanel)return;
  const published=Array.isArray(posts)?posts:[];
  profilePosts=published.filter(post=>postKind(post)==='feed');
  profileReels=published.filter(post=>postKind(post)==='reels');
  profileTrips=published.filter(post=>postKind(post)==='trips');
  renderProfileGrid(feedPanel,profilePosts,'feed','Belum ada postingan','Postingan biasa yang Anda publikasikan akan tampil di tab Semua.');
  renderProfileGrid(root.querySelector('[data-profile-panel="reels"]'),profileReels,'reels','Belum ada Reel','Reel yang Anda publikasikan akan tampil di sini.');
  renderProfileGrid(root.querySelector('[data-profile-panel="trips"]'),profileTrips,'trips','Belum ada Trip','Postingan perjalanan yang Anda publikasikan akan tampil di sini.');
 };
 const openProfilePost=(index,kind='feed')=>{
  const selectedPosts=kind==='reels'?profileReels:kind==='trips'?profileTrips:profilePosts;
  if(!selectedPosts.length)return;
  activeProfilePost=Math.max(0,Math.min(selectedPosts.length-1,index));
  let viewer=root.querySelector('[data-profile-post-viewer]');
  if(!viewer){
   viewer=document.createElement('div');
   viewer.className='social-profile-post-viewer';
   viewer.dataset.profilePostViewer='';
   viewer.hidden=true;
   viewer.innerHTML='<section class="social-profile-post-viewer-panel" role="dialog" aria-modal="true" aria-label="Feed postingan profil"><header class="social-profile-post-viewer-header"><button type="button" data-profile-view-close aria-label="Tutup Feed">×</button><strong>Feed Profil</strong><span data-profile-view-count></span></header><div class="social-profile-post-viewer-scroll" data-profile-view-scroll><div class="social-profile-post-viewer-content" data-profile-view-content></div></div></section>';
   root.append(viewer);
  }
  const content=viewer.querySelector('[data-profile-view-content]');
  content.innerHTML=selectedPosts.map((post,postIndex)=>'<div class="social-profile-view-post" data-profile-view-post="'+postIndex+'">'+renderProfileFeedPost(post,postIndex)+'</div>').join('');
  viewer.querySelector('[data-profile-view-count]').textContent=(activeProfilePost+1)+' / '+selectedPosts.length;
  viewer.querySelector('.social-profile-post-viewer-header strong').textContent=kind==='reels'?'Reel Profil':kind==='trips'?'Trip Profil':'Semua Postingan';
  viewer.hidden=false;
  const scroll=viewer.querySelector('[data-profile-view-scroll]');
  const selected=content.querySelector('[data-profile-view-post="'+activeProfilePost+'"]');
  scroll.scrollTop=selected?selected.offsetTop:0;
  unmountViewerInteractions();
  unmountViewerInteractions=mountSocialPostInteractions(content);
  viewer.querySelector('[data-profile-view-close]').focus();
 };
 const loadOwnFeed=async()=>{
  if(!feedPanel)return;
  if(publicProfile&&API_BASE_URL){
   try{
    const response=await fetch(API_BASE_URL+'/v1/social/feed?limit=50',{headers:{Accept:'application/json'},mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal});
    if(response.ok){
     const payload=await response.json();
     const posts=Array.isArray(payload.posts)?payload.posts:[];
     renderProfileFeed(posts.filter(post=>String(post.username||'').toLowerCase()===String(publicProfile.username).toLowerCase()));
     return;
    }
   }catch(error){if(error.name==='AbortError')return;}
  }
  if(!API_BASE_URL||!accessToken){
   if(publicProfile){feedPanel.innerHTML=showFeedState('Belum ada postingan publik','Foto dan video yang dibagikan secara publik akan tampil di sini.');return;}
   let localPosts=[];
   try{const value=JSON.parse(localStorage.getItem('pluits:bagus-feed-posts:v1')||'[]');localPosts=Array.isArray(value)?value:[];}catch{}
   if(publicProfile)localPosts=localPosts.filter(post=>[post.username,post.author_username,post.user?.username].some(value=>String(value||'').toLowerCase()===String(publicProfile.username).toLowerCase()));
   renderProfileFeed(localPosts);
   return;
  }
  try{
   const response=await fetch(API_BASE_URL+'/v1/social/posts/me',{headers:{Accept:'application/json',Authorization:'Bearer '+accessToken},mode:'cors',credentials:'omit',cache:'no-store',signal:controller.signal});
   if(!response.ok)throw new Error('Feed pribadi belum dapat dimuat.');
   const payload=await response.json();
   renderProfileFeed(Array.isArray(payload.posts)?payload.posts:[]);
  }catch(error){
   if(error.name!=='AbortError')feedPanel.innerHTML=showFeedState('Feed belum dapat dimuat','Periksa koneksi lalu buka kembali halaman Profil.');
  }
 };
 loadOwnFeed();
 return ()=>{controller.abort();unmountViewerInteractions();unmountCoverControls();unmountWalletPreview();};

}
export function mountSettingsPage({root,user=null,onSignOut}={}) {
 const safe=value=>String(value??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const email=safe(user?.email||'Email tidak tersedia');
 const storageKey='pluits:account-settings:v1';
 const readSettings=()=>{
  try{return JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch{return {};}
 };
 const saved=readSettings();
 const storedDisplayName=String(saved.displayName||user?.user_metadata?.display_name||user?.user_metadata?.full_name||user?.user_metadata?.name||'');
 const initialName=storedDisplayName.trim().toLocaleLowerCase('id-ID')==='bagus'?'Bagus Kristian Sianturi':(storedDisplayName||'Bagus Kristian Sianturi');
 const initialUsername=String(saved.username||user?.user_metadata?.username||'baguskristian');
 const initialPrivacy=['public','private','friends'].includes(saved.privacy)?saved.privacy:'public';
 const accountLevel=String(user?.user_metadata?.account_level||user?.user_metadata?.tier||saved.accountLevel||'regular').toLowerCase();
 let messagingPricing=saved.messagingPricing&&typeof saved.messagingPricing==='object'?saved.messagingPricing:{};
 const sections=[
  {id:'privacy',label:'Privasi',icon:'lock',title:'Privasi profil',desc:'Tentukan siapa yang dapat melihat profil dan aktivitas publik Anda.'},
  {id:'displayName',label:'Nama Profil',icon:'user',title:'Atur nama profil',desc:'Nama yang akan ditampilkan pada halaman profil Anda.'},
  {id:'username',label:'Nama Pengguna',icon:'user',title:'Atur nama pengguna',desc:'Nama unik yang digunakan sebagai identitas @username Anda.'},
  {id:'account',label:'Akun',icon:'mail',title:'Akun & keamanan',desc:'Informasi akun yang digunakan untuk masuk ke PLUITS.'},
  {id:'notifications',label:'Notifikasi',icon:'bell',title:'Notifikasi',desc:'Preferensi pemberitahuan dari aktivitas PLUITS.'},
  {id:'communication',label:'Tarif Komunikasi',icon:'message',title:'Pengaturan tarif komunikasi',desc:'Atur tarif pesan dan panggilan untuk pengguna yang belum menjadi kontak Anda.'},
  {id:'cover',label:'Tema Profil',icon:'image',title:'Tema & sampul profil',desc:'Pengaturan tampilan dan sampul profil Anda.'},
  {id:'app',label:'Aplikasi',icon:'book',title:'Preferensi aplikasi',desc:'Pengaturan pengalaman penggunaan aplikasi PLUITS.'}
 ];
 let active='privacy';
 const renderField=(label,id,value,hint,maxlength=40)=>'<label class="social-settings-field" for="'+id+'"><span>'+label+'</span><input id="'+id+'" name="'+id+'" type="text" value="'+safe(value)+'" maxlength="'+maxlength+'" autocomplete="off" /><small>'+hint+'</small></label>';
 const localNote='<div class="social-settings-note">Mode pratinjau frontend: perubahan saat ini disimpan di browser/perangkat ini. Pengaturan belum disinkronkan ke server dan belum menjadi aturan akses privasi lintas pengguna.</div>';
 const render=()=>{
  const selected=sections.find(item=>item.id===active)||sections[0];
  let detail='';
  if(active==='privacy'){
   detail='<form class="social-settings-form" data-settings-form="privacy"><fieldset class="social-settings-choice-group"><legend>Siapa yang dapat melihat profil Anda?</legend>'
    +'<label class="social-settings-choice"><input type="radio" name="privacy" value="public" '+(saved.privacy==='public'||!saved.privacy?'checked':'')+' /><span><strong>Publik</strong><small>Semua orang dapat melihat profil dan konten yang Anda bagikan secara publik.</small></span></label>'
    +'<label class="social-settings-choice"><input type="radio" name="privacy" value="private" '+(saved.privacy==='private'?'checked':'')+' /><span><strong>Privat</strong><small>Profil dibatasi; orang lain perlu mendapatkan persetujuan untuk mengikuti Anda.</small></span></label>'
    +'<label class="social-settings-choice"><input type="radio" name="privacy" value="friends" '+(saved.privacy==='friends'?'checked':'')+' /><span><strong>Hanya Teman</strong><small>Profil dan konten dibatasi untuk akun yang sudah menjadi teman Anda.</small></span></label>'
    +'</fieldset><button class="social-settings-save" type="submit">Simpan pengaturan privasi</button></form>'+localNote;
  }else if(active==='displayName'){
   detail='<form class="social-settings-form" data-settings-form="displayName">'+renderField('Nama profil','settings-display-name',initialName,'Nama ini tampil sebagai nama utama di profil.',60)+'<button class="social-settings-save" type="submit">Simpan nama profil</button></form>'+localNote;
  }else if(active==='username'){
   detail='<form class="social-settings-form" data-settings-form="username">'+renderField('Nama pengguna','settings-username',initialUsername,'Gunakan huruf kecil, angka, titik, atau garis bawah. Tanpa simbol @.',30)+'<div class="social-settings-username-preview">PLUITS / <strong>@<span data-username-preview>'+safe(initialUsername||'nama_pengguna')+'</span></strong></div><button class="social-settings-save" type="submit">Simpan nama pengguna</button></form>'+localNote;
  }else if(active==='account'){
   detail='<div class="social-settings-detail-row"><span>Email akun</span><strong>'+email+'</strong></div><div class="social-settings-detail-row"><span>Metode masuk</span><strong>Email & kata sandi</strong></div><div class="social-settings-note">Perubahan email dan kata sandi dikelola melalui alur keamanan akun. Kata sandi tidak ditampilkan di halaman ini.</div>';
  }else if(active==='notifications'){
   detail='<div class="social-settings-detail-row"><span>Notifikasi aplikasi</span><strong>Belum terhubung</strong></div><div class="social-settings-note">Preferensi notifikasi akan tersedia setelah layanan notifikasi PLUITS diaktifkan.</div>';
  }else if(active==='communication'){
   detail=renderMessagingPricingSettings({level:accountLevel,pricing:messagingPricing})+localNote;
  }else if(active==='cover'){
   detail='<div class="social-settings-detail-row"><span>Desain sampul profil</span><strong>Tetap tersedia</strong></div><div class="social-settings-note">Pengaturan sampul tetap dikelola melalui kontrol sampul pada halaman profil.</div>';
  }else{
   detail='<div class="social-settings-detail-row"><span>Pengalaman aplikasi</span><strong>Versi aplikasi web</strong></div><div class="social-settings-note">Pengaturan bahasa dan tampilan lanjutan belum diaktifkan.</div>';
  }
  root.innerHTML=shell('Pengaturan','Pusat pengaturan akun dan pengalaman Anda di PLUITS.','profile',
   '<section class="social-settings-layout"><nav class="social-settings-menu" role="tablist" aria-label="Pusat Pengaturan Akun">'+sections.map(item=>'<button type="button" role="tab" id="settings-tab-'+item.id+'" aria-controls="settings-panel-'+item.id+'" aria-selected="'+(active===item.id?'true':'false')+'" tabindex="'+(active===item.id?'0':'-1')+'" data-settings-tab="'+item.id+'" class="'+(active===item.id?'is-active':'')+'">'+renderIcon(item.icon)+'<span>'+item.label+'</span><b aria-hidden="true">›</b></button>').join('')+'</nav>'
   +'<section class="social-settings-panel" role="tabpanel" id="settings-panel-'+selected.id+'" aria-labelledby="settings-tab-'+selected.id+'"><div class="social-settings-panel-heading"><span class="social-kicker">PUSAT PENGATURAN AKUN</span><h2>'+selected.title+'</h2><p>'+selected.desc+'</p></div>'+detail+'</section>'
   +'<section class="social-settings-account"><div><strong>Keluar dari PLUITS</strong><p>Akhiri sesi akun pada perangkat ini.</p></div><button type="button" class="social-signout-button" data-sign-out>'+renderIcon('logout')+'<span>Keluar</span></button></section>'
   +'<a class="social-settings-back" href="'+routeHref('profile')+'">Kembali ke profil</a></section>');
 };
 const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(saved));return true;}catch{return false;}};
 render();
 root.addEventListener('keydown',event=>{
  const tab=event.target.closest('[data-settings-tab]');
  if(tab&&root.contains(tab)){
   const current=sections.findIndex(item=>item.id===tab.dataset.settingsTab);
   let next=current;
   if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(current+1)%sections.length;
   else if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(current-1+sections.length)%sections.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=sections.length-1;
   else return;
   event.preventDefault();active=sections[next].id;render();root.querySelector('[data-settings-tab="'+active+'"]')?.focus();
   return;
  }
  if(event.target?.id==='settings-username'&&event.target.matches('input')){
   const preview=root.querySelector('[data-username-preview]');if(preview)preview.textContent=event.target.value.toLowerCase().replace(/[^a-z0-9._]/g,'');
  }
 });
 root.addEventListener('input',event=>{
  if(event.target?.id==='settings-username'){
   const preview=root.querySelector('[data-username-preview]');if(preview)preview.textContent=event.target.value.toLowerCase().replace(/[^a-z0-9._]/g,'');
  }
 });
 root.addEventListener('submit',event=>{
  const form=event.target.closest('[data-settings-form]');
  if(!form||!root.contains(form))return;
  event.preventDefault();
  const type=form.dataset.settingsForm;
  if(type==='privacy'){
   saved.privacy=form.querySelector('input[name="privacy"]:checked')?.value||'public';
  }else if(type==='displayName'){
   const value=form.querySelector('#settings-display-name')?.value.trim()||'';
   if(!value){window.alert('Masukkan nama profil terlebih dahulu.');return;}
   saved.displayName=value;
  }else if(type==='username'){
   const value=(form.querySelector('#settings-username')?.value||'').trim().toLowerCase();
   if(!/^[a-z0-9._]{3,30}$/.test(value)){window.alert('Nama pengguna harus 3–30 karakter dan hanya boleh berisi huruf kecil, angka, titik, atau garis bawah.');return;}
   saved.username=value;
  }else if(type==='communication'){
   const formData=new FormData(form);
   const policy=getMessagingPricingPolicy(accountLevel);
   const messageMin=policy.messageMin??500;
   const values={message:Number(formData.get('message')),voiceMessage:Number(formData.get('voiceMessage')),voiceCallPerMinute:Number(formData.get('voiceCallPerMinute')),videoCallPerMinute:Number(formData.get('videoCallPerMinute'))};
   const valid=Number.isInteger(values.message)&&values.message>=messageMin&&values.message<=policy.messageMax&&Number.isInteger(values.voiceMessage)&&values.voiceMessage>=messageMin&&values.voiceMessage<=policy.messageMax&&Number.isInteger(values.voiceCallPerMinute)&&values.voiceCallPerMinute>=policy.voiceCallMin&&values.voiceCallPerMinute<=policy.voiceCallMax&&Number.isInteger(values.videoCallPerMinute)&&values.videoCallPerMinute>=policy.videoCallMin&&values.videoCallPerMinute<=policy.videoCallMax;
   if(!valid){window.alert('Periksa kembali tarif sesuai batas minimum level akun dan rentang panggilan.');return;}
   saved.messagingPricing={...values,messageAccess:formData.get('messageAccess'),callAccess:formData.get('callAccess')};
   messagingPricing=saved.messagingPricing;
  }
  if(!persist()){window.alert('Pengaturan tidak dapat disimpan di browser ini.');return;}
  const button=form.querySelector('button[type="submit"]');
  if(button){const original=button.textContent;button.textContent='Tersimpan di perangkat ini';button.disabled=true;window.setTimeout(()=>{if(button.isConnected){button.textContent=original;button.disabled=false;}},1800);}
 });
 root.addEventListener('click',async event=>{
  const tab=event.target.closest('[data-settings-tab]');
  if(tab&&root.contains(tab)){active=tab.dataset.settingsTab;render();return;}
  const signout=event.target.closest('[data-sign-out]');
  if(signout&&root.contains(signout)){
   if(!onSignOut||!window.confirm('Keluar dari akun PLUITS pada perangkat ini?'))return;
   signout.disabled=true;signout.textContent='Memproses…';
   try{const result=await onSignOut();if(result?.error)throw result.error;}
   catch(error){signout.disabled=false;signout.textContent='Keluar';window.alert(error?.message||'Tidak dapat keluar. Silakan coba lagi.');}
  }
 });
}
