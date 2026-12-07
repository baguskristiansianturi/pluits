// Jelajah-only playback scheduler. Uses viewport geometry and passive scroll/resize
// scheduling instead of the shared IntersectionObserver controller used by Feed/Reels.
export function mountExploreAutoplay(root) {
  if (!root || typeof window === 'undefined') return () => {};
  const videos = new Set();
  let frame = 0;
  let destroyed = false;

  const start = (video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.removeAttribute('controls');
    const result = video.play();
    if (result && typeof result.catch === 'function') {
      result.catch(() => {
        // Retry when the media becomes playable or the page becomes active.
        if (!destroyed && video.dataset.exploreInView === 'true' && !video.error) {
          video.addEventListener('canplay', () => {
            if (!destroyed && video.dataset.exploreInView === 'true') video.play().catch(() => {});
          }, { once: true });
        }
      });
    }
  };

  const schedule = () => {
    if (frame || destroyed) return;
    frame = window.requestAnimationFrame(update);
  };

  function update() {
    frame = 0;
    if (destroyed || document.visibilityState === 'hidden') return;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    videos.forEach((video) => {
      if (!video.isConnected) { videos.delete(video); return; }
      const rect = video.getBoundingClientRect();
      const intersects = rect.bottom > 0 && rect.top < viewportHeight;
      const near = rect.bottom > -viewportHeight * 0.75 && rect.top < viewportHeight * 1.75;
      video.dataset.exploreInView = intersects ? 'true' : 'false';
      if (near) {
        video.preload = 'auto';
        if (video.readyState === 0) video.load();
      } else {
        video.preload = 'metadata';
      }
      if (intersects) {
        if (video.paused) start(video);
      } else if (!video.paused) {
        video.pause();
      }
    });
  }

  const collect = (scope) => {
    if (scope.matches?.('video[data-video-autoplay]')) videos.add(scope);
    scope.querySelectorAll?.('video[data-video-autoplay]').forEach((video) => videos.add(video));
    schedule();
  };

  collect(root);
  const mutations = typeof MutationObserver === 'undefined' ? null : new MutationObserver((records) => {
    records.forEach((record) => record.addedNodes.forEach((node) => {
      if (node.nodeType === 1) collect(node);
    }));
  });
  mutations?.observe(root, { childList: true, subtree: true });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('pageshow', schedule);
  window.addEventListener('focus', schedule);
  schedule();

  return () => {
    destroyed = true;
    if (frame) window.cancelAnimationFrame(frame);
    mutations?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', schedule);
    window.removeEventListener('pageshow', schedule);
    window.removeEventListener('focus', schedule);
    videos.forEach((video) => video.pause());
    videos.clear();
  };
}
