(() => {
  const blocks = document.querySelectorAll('[data-motion-block]');
  if (!('IntersectionObserver' in window)) {
    blocks.forEach(block => block.classList.add('motion-active'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('motion-active', entry.isIntersecting));
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  blocks.forEach(block => observer.observe(block));
})();
