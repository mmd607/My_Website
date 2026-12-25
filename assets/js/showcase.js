/* Project showcase: moves by itself, stops while the pointer or keyboard is on it, and stays still if the visitor prefers reduced motion. */
(function () {
  var el = document.querySelector('.mh-showcase');
  if (!el || typeof Swiper === 'undefined') return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var s = new Swiper(el, {
    loop: true, centeredSlides: true, slidesPerView: 1.06, spaceBetween: 14, speed: still ? 0 : 900, grabCursor: true,
    autoplay: still ? false : { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
    keyboard: { enabled: true, onlyInViewport: true },
    pagination: { el: '.mh-showcase-dots', clickable: true },
    breakpoints: { 768: { slidesPerView: 1.25, spaceBetween: 24 }, 1400: { slidesPerView: 1.45, spaceBetween: 28 } }
  });
  if (!still) {
    el.addEventListener('focusin', function () { s.autoplay.stop(); });
    el.addEventListener('focusout', function () { s.autoplay.start(); });
  }
})();
