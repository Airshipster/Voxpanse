(() => {
  if (!window.lottie || !window.matchMedia) return;
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const button = document.querySelector('[data-orbit-toggle]');
  const elements = [...document.querySelectorAll('[data-lottie]')];
  const hasObserver = typeof window.IntersectionObserver === 'function';
  const entries = elements.map(element => ({ element, visible: !hasObserver, ready: false, animation: null }));
  const sync = entry => {
    if (!entry.ready) return;
    if (!motion.matches) {
      entry.animation.goToAndStop(Math.floor(entry.animation.totalFrames * .55), true);
      return;
    }
    if (document.hidden || document.body.classList.contains('signal-motion-paused') || !entry.visible) entry.animation.pause();
    else entry.animation.play();
  };
  entries.forEach(entry => {
    entry.animation = window.lottie.loadAnimation({
      container: entry.element,
      renderer: 'svg',
      loop: true,
      autoplay: false,
      path: entry.element.dataset.lottie,
      rendererSettings: { preserveAspectRatio: entry.element.dataset.fit === 'slice' ? 'xMidYMid slice' : 'xMidYMid meet' },
    });
    entry.animation.addEventListener('DOMLoaded', () => {
      entry.ready = true;
      entry.animation.setSpeed(Number(entry.element.dataset.speed || 1));
      sync(entry);
    });
  });
  if (hasObserver) {
    const observer = new window.IntersectionObserver(records => {
      records.forEach(record => {
        const entry = entries.find(item => item.element === record.target);
        if (!entry) return;
        entry.visible = record.isIntersecting;
        sync(entry);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    entries.forEach(entry => observer.observe(entry.element));
  }
  const syncAll = () => entries.forEach(sync);
  if (button) button.addEventListener('click', syncAll);
  if (motion.addEventListener) motion.addEventListener('change', syncAll);
  document.addEventListener('visibilitychange', syncAll);
})();
