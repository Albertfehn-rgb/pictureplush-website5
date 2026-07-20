(() => {
  const items = Array.from(document.querySelectorAll('[data-hero-switcher] .hero-switcher-item'));
  if (!items.length) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  function setActive(index){
    items.forEach((item, i) => item.classList.toggle('is-active', i === index));
  }
  setActive(activeIndex);
  if (reduceMotion || items.length < 2) return;
  window.setInterval(() => {
    activeIndex = (activeIndex + 1) % items.length;
    setActive(activeIndex);
  }, 2200);
})();
