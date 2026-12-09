import { renderIcon } from '../../../../design-system/icons.js';
import { demoFeedPosts, renderSocialPostCard, mountSocialPostInteractions } from '../../post/index.js';
import './top-ten-grid.css';

const exploreEscape = value => String(value ?? '').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const exploreKind = post => post.type === 'video'
  ? (post.orientation === 'vertical' && Number(post.durationSeconds || 0) > 0 && Number(post.durationSeconds || 0) <= 60 ? 'Reel' : 'Video')
  : post.type === 'blog' ? 'Blog' : 'Foto';
const exploreCaption = post => post.caption || post.blogTitle || post.authorName || 'Unggahan PLUITS';
const exploreCover = post => post.type === 'video'
  ? (post.poster || post.thumbnail || post.coverImage || post.mediaUrls?.find(url => !/\.(mp4|webm|mov|m4v)(?:[?#]|$)/i.test(url)) || '')
  : (post.mediaUrl || post.mediaUrls?.[0] || '');

function readExploreLocalPosts() {
  try {
    const stored = JSON.parse(localStorage.getItem('pluits:bagus-feed-posts:v1') || '[]');
    if (!Array.isArray(stored)) return [];
    const settings = JSON.parse(localStorage.getItem('pluits:account-settings:v1') || '{}');
    return stored.map((post,index) => {
      const media = [post.mediaUrl,post.videoUrl,post.video,post.image,post.coverImage,...(Array.isArray(post.media)?post.media:[]),...(Array.isArray(post.images)?post.images:[])].filter(value=>typeof value==='string'&&value.trim());
      const type = String(post.type || post.contentType || post.kind || '').toLowerCase();
      const isVideo = type === 'video' || type === 'reel' || Boolean(post.videoUrl || post.video);
      const isBlog = type === 'blog' || type === 'article';
      const cover = post.poster || post.thumbnail || media[0] || '';
      if (!cover) return null;
      return {
        ...post,id:post.id || 'local-upload-' + index,isDemo:true,isPrototype:false,
        type:isBlog?'blog':isVideo?'video':'photo',
        orientation:post.orientation || (post.aspectRatio === 'landscape' ? 'horizontal' : 'vertical'),
        durationSeconds:Number(post.durationSeconds || post.duration || 0),
        authorName:post.authorName || settings.displayName || 'Bagus Kristian Sianturi',
        username:String(post.username || settings.username || 'baguskristian').replace(/^@/,''),
        avatar:post.avatar || settings.avatarUrl || settings.avatar || '',caption:post.caption || '',
        mediaUrl:post.mediaUrl || post.videoUrl || post.video || post.image || media[0],
        poster:post.poster || post.thumbnail || '',
        mediaUrls:media.slice(1),likes:Number(post.likes || post.likeCount || 0),
        likeLabel:String(post.likeLabel || post.likes || post.likeCount || 0),
        views:Number(post.views || post.viewCount || post.videoViews || 0),
        shares:Number(post.shares || post.shareCount || 0),
        giftCount:Number(post.giftCount || post.gifts || 0),
        commentsCount:Number(post.commentsCount || post.comments_count || post.comments?.length || 0),
        comments:Array.isArray(post.comments) ? post.comments : [],
        createdAt:post.createdAt || post.created_at || ''
      };
    }).filter(Boolean);
  } catch {
    return [];
  }
}

function buildExploreItems() {
  const userExploreItems = readExploreLocalPosts();
  const prototypeBase = demoFeedPosts.map(post => ({...post,isDemo:true})).map(post => ({...post,isPrototype:true}));
  const prototypeTarget = Math.max(0,60 - userExploreItems.length);
  const prototypeExploreItems = Array.from({length:prototypeTarget},(_,index) => {
    const base = prototypeBase[index % prototypeBase.length];
    const cycle = Math.floor(index / prototypeBase.length);
    const factor = 0.58 + ((index * 7) % 17) / 20;
    return {
      ...base,id:base.id + '-candidate-' + index,isDemo:true,isPrototype:true,
      likes:Math.max(1,Math.round(Number(base.likes || 0) * factor)),
      views:Math.max(0,Math.round((Number(base.views || base.videoViews || 0) || ((Number(base.likes || 0) * 18) + index * 137)) * factor)),
      shares:Math.max(0,Math.round((Number(base.shares || base.shareCount || 0) || Math.round(Number(base.likes || 0) * 0.12)) * factor)),
      commentsCount:Math.max(0,Math.round(Number(base.commentsCount || base.comments?.length || 0) * factor)),
      caption:cycle ? base.caption + ' · Cerita komunitas ' + (cycle + 1) : base.caption
    };
  });
  return [...userExploreItems,...prototypeExploreItems].filter(post=>post&&(post.mediaUrl||post.poster||post.mediaUrls?.length));
}

function renderExploreCard(post,index) {
  const featured = index % 6 === 0;
  const side = Math.floor(index / 6) % 2 === 0 ? 'left' : 'right';
  const layout = featured ? ' social-explore-tile--feature social-explore-tile--feature-' + side : '';
  const caption = featured ? '<span class="social-explore-tile-caption">' + exploreEscape(exploreCaption(post)) + '</span>' : '';
  const kind = exploreKind(post), cover = exploreCover(post);
  // Jelajah tiles stay poster-only. Starting dozens of media elements while
  // scrolling can trigger Android's cellular-playback prompt and leave native
  // compositor layers behind after SPA navigation. Full playback remains in
  // the opened post viewer, where the user explicitly chooses the content.
  const media = cover
    ? '<img src="' + exploreEscape(cover) + '" alt="' + exploreEscape(exploreCaption(post)) + '" loading="' + (index < 3 ? 'eager' : 'lazy') + '" decoding="async">'
    : '<span class="social-explore-video-poster" aria-hidden="true"></span>';
  const mediaMark = kind === 'Foto' || kind === 'Blog' ? '' : '<span class="social-explore-media-mark" aria-hidden="true">' + renderIcon('play') + '</span>';
  return '<button type="button" class="social-explore-tile' + layout + '" data-explore-open="' + index + '" data-explore-type="' + kind + '" data-explore-caption="' + exploreEscape(exploreCaption(post)) + '" aria-label="Buka ' + kind + ': ' + exploreEscape(exploreCaption(post)) + '">' + media + caption + mediaMark + '</button>';
}

function popularityScore(post) {
  return Number(post.views || post.videoViews || 0)
    + Number(post.likes || post.likeCount || 0) * 10
    + Number(post.shares || post.shareCount || 0) * 20
    + Number(post.commentsCount || post.comments_count || post.comments?.length || 0) * 15;
}

function renderExploreGroups(entries) {
  const groups = [];
  for (let start = 0; start < entries.length; start += 6) {
    const side = Math.floor(start / 6) % 2 === 0 ? 'left' : 'right';
    const cards = entries.slice(start,start + 6).map(({item},offset)=>renderExploreCard(item,start + offset)).join('');
    groups.push('<div class="social-explore-group social-explore-group--' + side + '">' + cards + '</div>');
  }
  return groups.join('');
}

export function renderTopTenGrid() {
  const exploreItems = buildExploreItems();
  const rankedCandidates = exploreItems.map((item,index)=>({item,index,score:popularityScore(item)})).sort((a,b)=>b.score-a.score);
  const topTenEntries = rankedCandidates.slice(0,10);
  const topTenIndexes = new Set(topTenEntries.map(entry=>entry.index));
  const smallEntries = rankedCandidates.filter(entry=>!topTenIndexes.has(entry.index));
  const rankedExploreItems = [];
  topTenEntries.forEach((topEntry,rankIndex) => {
    rankedExploreItems.push({item:topEntry.item});
    smallEntries.slice(rankIndex * 5,(rankIndex + 1) * 5).forEach(entry=>rankedExploreItems.push({item:entry.item}));
  });
  const grid = '<section class="social-explore-section" aria-label="Inspirasi dari pengguna PLUITS"><header class="social-explore-heading"><h2>Inspirasi untuk Anda</h2><p>Lihat cerita, foto, video, Reel, dan artikel dari pengguna lain. Temukan momen, ide, serta pengalaman baru yang bisa menginspirasi Anda.</p></header><div class="social-explore-grid">' + renderExploreGroups(rankedExploreItems) + '</div></section>';
  return {
    html:'<section class="social-discover-top-ten" data-top-ten-grid aria-label="Konten populer Top 10">' + grid + '</section>',
    rankedItems:rankedExploreItems
  };
}

export function mountTopTenGridInteractions({root,rankedItems=[]}={}) {
  if (!root) return () => {};
  const controller = new AbortController();

  const handleClick = event => {
    const more = event.target.closest('[data-explore-more]');
    if (more && root.contains(more)) {
      let gallery = root.querySelector('[data-explore-all-viewer]');
      if (!gallery) {
        gallery = document.createElement('div');
        gallery.className = 'social-explore-all-viewer';
        gallery.dataset.exploreAllViewer = '';
        const gridMarkup = root.querySelector('.social-explore-grid')?.innerHTML || '';
        gallery.innerHTML = '<div class="social-explore-all-backdrop" data-explore-all-close></div><section class="social-explore-all-panel" role="dialog" aria-modal="true" aria-label="Semua konten Jelajah"><header class="social-explore-all-head"><div><strong>Semua Jelajah</strong><span>' + rankedItems.length + ' konten pilihan</span></div><button type="button" data-explore-all-close aria-label="Tutup">×</button></header><div class="social-explore-grid social-explore-all-grid">' + gridMarkup + '</div></section>';
        root.append(gallery);
      }
      gallery.hidden = false;
      gallery.querySelector('[data-explore-all-close]:not(.social-explore-all-backdrop)')?.focus();
      return;
    }
    if (event.target.closest('[data-explore-all-close]')) {
      root.querySelector('[data-explore-all-viewer]')?.remove();
      return;
    }
    const tile = event.target.closest('[data-explore-open]');
    if (tile && root.contains(tile)) {
      let viewer = root.querySelector('[data-explore-viewer]');
      if (!viewer) {
        viewer = document.createElement('div');
        viewer.className = 'social-explore-viewer';
        viewer.dataset.exploreViewer = '';
        viewer.hidden = true;
        viewer.innerHTML = '<section class="social-explore-viewer-panel" role="dialog" aria-modal="true" aria-label="Unggahan pengguna"><header class="social-explore-feed-header"><button type="button" data-explore-close aria-label="Kembali ke grid">‹</button><strong>Jelajah</strong><span></span></header><div class="social-explore-feed-scroll" data-explore-feed-scroll></div></section>';
        root.append(viewer);
      }
      const feed = viewer.querySelector('[data-explore-feed-scroll]');
      if (!feed.dataset.ready) {
        feed.innerHTML = rankedItems.map(({item},index)=>'<div class="social-explore-feed-post" data-explore-feed-item="' + index + '">' + renderSocialPostCard({...item,isDemo:true}) + '</div>').join('');
        viewer.__pluitsPostCleanup = mountSocialPostInteractions(feed);
        feed.dataset.ready = 'true';
      }
      viewer.hidden = false;
      const selected = feed.querySelector('[data-explore-feed-item="' + tile.dataset.exploreOpen + '"]');
      feed.scrollTop = selected ? selected.offsetTop : 0;
      viewer.querySelector('[data-explore-close]')?.focus();
      return;
    }
    if (event.target.closest('[data-explore-close]')) {
      const viewer = root.querySelector('[data-explore-viewer]');
      viewer?.__pluitsPostCleanup?.();
      viewer?.remove();
    }
  };

  root.addEventListener('click',handleClick,{signal:controller.signal});
  const cleanup = () => {
    controller.abort();
    const viewer = root.querySelector('[data-explore-viewer]');
    viewer?.__pluitsPostCleanup?.();
    viewer?.remove();
    root.querySelector('[data-explore-all-viewer]')?.remove();
  };
  return cleanup;
}
