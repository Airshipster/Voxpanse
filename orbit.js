(() => {
  const figure = document.querySelector('[data-orbit-figure]');
  const button = document.querySelector('[data-orbit-toggle]');
  if (!figure || !button || !window.matchMedia) return;
  const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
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
