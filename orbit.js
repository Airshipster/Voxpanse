(() => {
  const figure = document.querySelector('[data-orbit-figure]');
  const button = document.querySelector('[data-orbit-toggle]');
  if (!figure || !button || !window.matchMedia) return;
  const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const orbit = figure.querySelector('.signal-orbit');
  if (orbit) {
    const tracks = ['a', 'b', 'c'].map(name => ({ name, element: orbit.querySelector('.orbit-track-' + name) })).filter(track => track.element);
    const fitDiscs = () => {
      tracks.forEach(track => {
        const labels = [...track.element.querySelectorAll('[data-orbit-label]')];
        const sizes = labels.map(label => Math.hypot(label.offsetWidth, label.offsetHeight)).filter(Boolean);
        if (sizes.length) orbit.style.setProperty('--orbit-disc-size-' + track.name, Math.ceil(Math.max(...sizes) + 4) + 'px');
      });
    };
    fitDiscs();
    if (typeof window.ResizeObserver === 'function') {
      const observer = new window.ResizeObserver(fitDiscs);
      observer.observe(orbit);
      tracks.forEach(track => track.element.querySelectorAll('[data-orbit-label]').forEach(label => observer.observe(label)));
    } else {
      window.addEventListener('resize', fitDiscs);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitDiscs);
  }
  let paused = false;
  function sync() {
    figure.classList.toggle('orbit-enabled', media.matches);
    figure.classList.toggle('orbit-paused', paused);
    document.body.classList.toggle('signal-motion-enabled', media.matches);
    document.body.classList.toggle('signal-motion-paused', paused);
    button.hidden = !media.matches;
    const label = paused ? 'Продолжить вращение' : 'Остановить вращение';
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(paused));
  }
  button.addEventListener('click', () => { paused = !paused; sync(); });
  if (media.addEventListener) media.addEventListener('change', sync);
  sync();
})();
