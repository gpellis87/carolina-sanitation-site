(function () {
  /* Fade/slide-in on scroll. Only elements that start below the fold are hidden, so
     nothing flashes on load, and without JS (or with reduced motion) everything stays visible. */
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SEL = '.svc-header,.svc-card,.how-header,.step,.gallery-frame,.cta-card,.areas-header,.chips,' +
            '#faq .wrap > div:first-child,.use-case,.feature-card';
  var vh = window.innerHeight || document.documentElement.clientHeight;
  var els = [].slice.call(document.querySelectorAll(SEL)).filter(function (el) {
    return el.getBoundingClientRect().top > vh * 0.92;
  });
  if (!els.length) return;

  var counts = new Map();
  els.forEach(function (el) {
    var n = counts.get(el.parentNode) || 0;
    counts.set(el.parentNode, n + 1);
    el.style.setProperty('--i', Math.min(n, 4));
    el.classList.add('reveal');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add('in');
      /* hand control back to the element's own hover/transition styles */
      setTimeout(function () {
        el.classList.remove('reveal', 'in');
        el.style.removeProperty('--i');
      }, 1100);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
