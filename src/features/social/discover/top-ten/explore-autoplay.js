// Jelajah-only native autoplay controller. The browser's media engine owns
// playback; this module only enables autoplay for the most visible tiles.
// It never creates playback prompts, controls, overlays, or global page UI.
export function mountExploreAutoplay(root) {
  if (!root || typeof window === 'undefined') return () => {};
  const videos = new Set();
  let frame = 0;
  let destroyed = false;
  const MAX_ACTIVE_RATIO = 0.6;
  const MIN_VISIBLE_RATIO = 0.18;

  const stop = (video) => {
    video.removeAttribute('autoplay');
    video.autoplay = false;
    if (!video.paused) video.pause();
    video.preload = 'none';
    video.dataset.explorePlaying = 'false';
  };

  const start = (video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.controls = false;
    video.removeAttribute('controls');
    video.preload = 'auto';
    // Native muted autoplay avoids a JavaScript play-prompt or click-to-play UI.
    video.autoplay = true;
    video.setAttribute('autoplay', '');
    video.dataset.explorePlaying = 'true';
  };

  const schedule = () => {
    if (frame || destroyed) return;
    frame = window.requestAnimationFrame(update);
  };

  function update() {
    frame = 0;
    if (destroyed) return;
    if (document.visibilityState === 'hidden') {
      videos.forEach(stop);
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const visible = [];
    videos.forEach((video) => {
      if (!video.isConnected || !root.contains(video)) {
        stop(video);
        videos.delete(video);
        return;
      }
      const rect = video.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
      const ratio = rect.height > 0 ? visibleHeight / rect.height : 0;
      video.dataset.exploreInView = visibleHeight > 0 ? 'true' : 'false';
      if (ratio >= MIN_VISIBLE_RATIO) visible.push({ video, ratio });
      else stop(video);
    });

    visible.sort((a, b) => b.ratio - a.ratio);
    const activeLimit = visible.length ? Math.max(1, Math.ceil(visible.length * MAX_ACTIVE_RATIO)) : 0;
    const active = new Set(visible.slice(0, activeLimit).map(entry => entry.video));
    visible.forEach(({ video }) => {
      if (active.has(video)) {
        if (video.paused || video.dataset.explorePlaying !== 'true') start(video);
      } else {
        stop(video);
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
    schedule();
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
    videos.forEach(stop);
    videos.clear();
  };
}
