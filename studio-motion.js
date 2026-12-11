/* Choreography based on the visible-by-default pattern in awwwards-web-design.
   Uses locally vendored GSAP/ScrollTrigger and Lenis; the page works without them. */
(() => {
  if (!window.gsap || !window.ScrollTrigger || !window.matchMedia) return;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  let cleanup = () => {};

  function refreshMotion() {
    cleanup();
    cleanup = () => {};
    if (media.matches) return;

    let lenis = null;
    let ticker = null;
    const listeners = [];
    const ctx = gsap.context(() => {
      const intro = document.querySelectorAll('[data-intro]');
      if (intro.length) gsap.from(intro, { y: 18, duration: 0.85, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' });

      document.querySelectorAll('[data-draw]').forEach((path, index) => {
        const length = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
          strokeDashoffset: 0, delay: 0.18 + index * 0.1, duration: 1.15, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset',
        });
      });
      const rings = document.querySelectorAll('[data-orbit]');
      if (rings.length) gsap.from(rings, { scale: 0.94, duration: 1.1, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' });
      document.querySelectorAll('[data-photo-motion]').forEach(element => {
        gsap.fromTo(element, { scale: 1.06 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        });
      });

      const rising = [...document.querySelectorAll('[data-rise]')];
      if (document.body && document.body.classList.contains('signal')) {
        rising.push(...document.querySelectorAll('.signal .route-heading, .signal .route-choices, .signal .route-result, .signal .availability, .signal .contact-section > div, .signal .lead-form, .signal .footer-info'));
      }
      rising.forEach(element => {
        if (element.getBoundingClientRect().top <= window.innerHeight) return;
        gsap.from(element, {
          y: 20, duration: 0.75, ease: 'power3.out', clearProps: 'transform',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });
      document.querySelectorAll('[data-choice]').forEach(button => {
        const handler = () => gsap.fromTo('.route-steps li', { y: 8 }, { y: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out', clearProps: 'transform' });
        button.addEventListener('click', handler);
        listeners.push(() => button.removeEventListener('click', handler));
      });
    });

    if (window.Lenis && window.matchMedia('(pointer: fine) and (min-width: 900px)').matches) {
      lenis = new window.Lenis({ autoRaf: false, anchors: true, lerp: 0.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      ticker = time => lenis.raf(time * 1000);
      gsap.ticker.add(ticker);
    }
    cleanup = () => {
      listeners.forEach(remove => remove());
      if (ticker) gsap.ticker.remove(ticker);
      if (lenis) lenis.destroy();
      ctx.revert();
    };
  }

  refreshMotion();
  if (media.addEventListener) media.addEventListener('change', refreshMotion);
  window.addEventListener('pagehide', () => cleanup());
  window.addEventListener('pageshow', event => { if (event.persisted) refreshMotion(); });
})();
