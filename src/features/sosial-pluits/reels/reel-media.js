import './reel-media.css';
export function isReelPost(post) {
  const orientation = String(post?.orientation || post?.mediaOrientation || post?.media_orientation || '').toLowerCase();
  const duration = Number(post?.durationSeconds ?? post?.duration_seconds ?? 0);
  return post?.type === 'video' && orientation === 'vertical' && duration > 0 && duration <= 60;
}
export function getVideoContentKind(post) { return isReelPost(post) ? 'reel' : 'video'; }
export function renderVideoMedia(post, escapeHtml) {
  const reel = isReelPost(post);
  return '<video class="pl-post-media pl-post-video sm-reel-video' + (reel ? ' is-reel-autoplay' : ' is-long-video') + '" data-social-video data-video-autoplay' + (reel ? ' data-reel-candidate data-reel-autoplay' : '') + ' muted loop playsinline preload="none" aria-label="Video postingan ' + escapeHtml(post.authorName) + '" src="' + escapeHtml(post.mediaUrl) + '" poster="' + escapeHtml(post.poster || '') + '"></video>'
    + (reel ? '' : '<span class="sm-reel-video-note">Video · ' + Number(post.durationSeconds ?? post.duration_seconds ?? 0) + ' detik</span>');
}
function markAsNonReel(video) {
  video.pause(); video.removeAttribute('data-reel-autoplay'); video.removeAttribute('data-reel-candidate');
  video.classList.remove('is-reel-autoplay'); video.classList.add('is-long-video');
  const card = video.closest('[data-post-card]');
  if (card) { card.classList.remove('is-reel'); card.dataset.contentKind = 'video'; }
}
function validatePortraitVideo(video) {
  if (!video.videoWidth || !video.videoHeight) return false;
  const isPortrait = video.videoHeight > video.videoWidth;
  if (!isPortrait) markAsNonReel(video); else video.dataset.reelValidated = 'true';
  const item = video.closest('[data-reel-item]');
  if (item && !isPortrait) {
    item.hidden = true;
    const viewer = item.parentElement;
    if (viewer && !viewer.querySelector('[data-reel-item]:not([hidden])')) { const empty = viewer.querySelector('[data-reels-empty]'); if (empty) empty.hidden = false; }
  }
  return isPortrait;
}
// prefers-reduced-motion does not disable video playback: all videos must autoplay as requested.
// Every visible feed/Jelajah video autoplays silently and loops. Videos resume
// automatically whenever they re-enter view; no manual continue action is needed.
export function mountReelPlayback(root) {
  if (!root || typeof window === 'undefined') return () => {};
  const observed = new Set();
  const visible = new Set();
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = connection?.saveData === true || ['slow-2g', '2g'].includes(connection?.effectiveType);
  let activeVideo = null;
  const startVideo = (video) => {
    if (saveData) { video.pause(); return; }
    if (activeVideo && activeVideo !== video) activeVideo.pause();
    activeVideo = video;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    const playback = video.play();
    if (playback && typeof playback.catch === 'function') playback.catch(() => {
      // Do not retry rejected autoplay: on Android Chrome this can repeatedly
      // trigger its native cellular-data confirmation overlay.
      if (activeVideo === video) activeVideo = null;
    });
  };
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (!entry.isIntersecting || entry.intersectionRatio < 0.35) {
        visible.delete(video);
        video.pause();
        if (activeVideo === video) activeVideo = null;
        return;
      }
      visible.add(video);
      startVideo(video);
    });
  }, { threshold: [0, 0.35, 0.65, 0.9] }) : null;
  const observeVideos = (scope) => scope.querySelectorAll?.('video[data-video-autoplay]').forEach((video) => {
    if (observed.has(video)) return;
    observed.add(video);
    if (video.hasAttribute('data-reel-candidate')) {
      video.addEventListener('loadedmetadata', () => validatePortraitVideo(video), { once: true });
      if (video.readyState >= 1) validatePortraitVideo(video);
    }
    video.addEventListener('error', () => { visible.delete(video); }, { once: true });
    if (observer) observer.observe(video);
    else { visible.add(video); startVideo(video); }
  });
  observeVideos(root);
  const mutations = typeof MutationObserver === 'undefined' ? null : new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
    if (node.nodeType !== 1) return;
    if (node.matches?.('video[data-video-autoplay]')) observeVideos({ querySelectorAll: () => [node] }); else observeVideos(node);
  })));
  mutations?.observe(root, { childList: true, subtree: true });
  return () => { mutations?.disconnect(); observer?.disconnect(); observed.forEach((video) => video.pause()); activeVideo = null; observed.clear(); visible.clear(); };
}
