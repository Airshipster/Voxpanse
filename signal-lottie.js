(() => {
  if (!window.lottie || !window.matchMedia) return;
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const button = document.querySelector('[data-orbit-toggle]');
  const elements = [...document.querySelectorAll('[data-lottie]')];
  const hasObserver = typeof window.IntersectionObserver === 'function';
  const entries = elements.map(element => ({ element, visible: !hasObserver, ready: false, loading: false, animation: null }));
  const byElement = new Map(entries.map(entry => [entry.element, entry]));
  const sync = entry => {
    if (!entry.ready) return;
    if (!motion.matches) {
      entry.animation.goToAndStop(Math.floor(entry.animation.totalFrames * .55), true);
      return;
    }
    if (document.hidden || document.body.classList.contains('signal-motion-paused') || !entry.visible) entry.animation.pause();
    else entry.animation.play();
  };
  const load = entry => {
    if (entry.loading || entry.animation) return;
    entry.loading = true;
    const animation = window.lottie.loadAnimation({
      container: entry.element,
      renderer: 'svg',
      loop: true,
      autoplay: false,
      path: entry.element.dataset.lottie,
      rendererSettings: { progressiveLoad: true, preserveAspectRatio: entry.element.dataset.fit === 'fill' ? 'none' : entry.element.dataset.fit === 'slice' ? 'xMidYMid slice' : 'xMidYMid meet' },
    });
    entry.animation = animation;
    animation.addEventListener('DOMLoaded', () => {
      entry.ready = true;
      entry.animation.setSubframe(true);
      entry.animation.setSpeed(Number(entry.element.dataset.speed || .35));
      sync(entry);
    });
  };
  if (hasObserver) {
    const observer = new window.IntersectionObserver(records => {
      records.forEach(record => {
        const entry = byElement.get(record.target);
        if (!entry) return;
        entry.visible = record.isIntersecting;
        if (entry.visible) load(entry);
        sync(entry);
      });
    }, { rootMargin: '160px 0px', threshold: 0 });
    entries.forEach(entry => observer.observe(entry.element));
  } else {
    entries.forEach(load);
  }
  const syncAll = () => entries.forEach(sync);
  if (button) button.addEventListener('click', syncAll);
  if (motion.addEventListener) motion.addEventListener('change', syncAll);
  document.addEventListener('visibilitychange', syncAll);
})();
