// Owns autoplay only for videos rendered inside the Jelajah Top Ten grid.
// Playback is muted and initiated directly on the video element; no prompt,
// custom play button, controls, backdrop, or document-level UI is created.
export function mountExploreAutoplay(root) {
  if (!root || typeof window === 'undefined') return () => {};
  const videos = new Set();
  const retryCleanup = new WeakMap();
  let frame = 0;
  let destroyed = false;
  const MIN_VISIBLE_RATIO = 0.18;
  const MAX_ACTIVE_VIDEOS = 1;
  // Android Chrome can display a native cellular-data playback prompt for every video.
  // Respect the browser's explicit Data Saver preference and keep the poster visible.
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = connection?.saveData === true || ['slow-2g', '2g'].includes(connection?.effectiveType);

  const clearRetry = (video) => {
    retryCleanup.get(video)?.();
    retryCleanup.delete(video);
  };

  const stop = (video) => {
    clearRetry(video);
    video.removeAttribute('autoplay');
    video.autoplay = false;
    if (!video.paused) video.pause();
    video.preload = 'none';
    video.dataset.explorePlaying = 'false';
  };

  // A route teardown must release the browser's native media/compositor resources,
  // not merely pause playback. This prevents a decoded video layer from lingering
  // visually after the Jelajah page has been replaced by another route.
  const release = (video) => {
    stop(video);
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.removeAttribute('data-video-autoplay');
    delete video.dataset.explorePlaying;
    delete video.dataset.exploreInView;
    video.load();
  };

  const start = (video) => {
    if (saveData) { stop(video); return; }
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    video.controls = false;
    video.removeAttribute('controls');
    video.preload = 'auto';
    video.autoplay = true;
    video.setAttribute('autoplay', '');
    video.dataset.explorePlaying = 'true';

    if (!video.paused) return;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        if (destroyed || saveData || !root.contains(video) || video.dataset.exploreInView !== 'true') return;
        clearRetry(video);
        const retry = () => {
          clearRetry(video);
          if (!destroyed && root.contains(video) && video.dataset.exploreInView === 'true') start(video);
        };
        video.addEventListener('canplay', retry, { once: true });
        video.addEventListener('loadeddata', retry, { once: true });
        retryCleanup.set(video, () => {
          video.removeEventListener('canplay', retry);
          video.removeEventListener('loadeddata', retry);
        });
      });
    }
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
      video.dataset.exploreInView = ratio >= MIN_VISIBLE_RATIO ? 'true' : 'false';
      if (ratio >= MIN_VISIBLE_RATIO) visible.push({ video, ratio });
      else stop(video);
    });

    visible.sort((a, b) => b.ratio - a.ratio);
    const active = new Set(visible.slice(0, MAX_ACTIVE_VIDEOS).map(entry => entry.video));
    visible.forEach(({ video }) => {
      if (active.has(video)) start(video);
      else stop(video);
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
    if (destroyed) return;
    destroyed = true;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    mutations?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', schedule);
    window.removeEventListener('pageshow', schedule);
    window.removeEventListener('focus', schedule);
    videos.forEach(release);
    videos.clear();
  };
}
