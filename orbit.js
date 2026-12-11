(() => {
  const figure = document.querySelector('[data-orbit-figure]');
  const button = document.querySelector('[data-orbit-toggle]');
  if (!figure || !button || !window.matchMedia) return;
  const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const orbit = figure.querySelector('.signal-orbit');
  if (orbit) {
    const cuts = [...orbit.querySelectorAll('[data-orbit-cut]')];
    const labels = cuts.map(cut => orbit.querySelector('[data-orbit-label="' + cut.dataset.orbitCut + '"]'));
    const fitCuts = () => {
      const width = orbit.clientWidth;
      if (!width) return;
      cuts.forEach((cut, index) => {
        const label = labels[index];
        if (!label) return;
        const w = (label.offsetWidth + 4) * 1000 / width;
        const h = (label.offsetHeight + 4) * 1000 / width;
        cut.setAttribute('x', String(Number(cut.dataset.cx) - w / 2));
        cut.setAttribute('y', String(Number(cut.dataset.cy) - h / 2));
        cut.setAttribute('width', String(w));
        cut.setAttribute('height', String(h));
      });
    };
    fitCuts();
    if (typeof window.ResizeObserver === 'function') {
      const observer = new window.ResizeObserver(fitCuts);
      observer.observe(orbit);
      labels.filter(Boolean).forEach(label => observer.observe(label));
    } else if (window.addEventListener) {
      window.addEventListener('resize', fitCuts);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCuts);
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
