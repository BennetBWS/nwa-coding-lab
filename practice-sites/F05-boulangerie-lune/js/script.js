/* ============================================
   F05 Boulangerie Lune
   - Swiper hero slider
   - Intersection Observer fade-in
   ============================================ */

(function () {
  "use strict";

  // Swiper
  new Swiper(".hero-swiper", {
    loop: true,
    speed: 1200,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    effect: "fade",
    fadeEffect: { crossFade: true },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  // Scroll fade-in (Intersection Observer)
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced) {
    var targets = document.querySelectorAll(
      ".product-card, .story__image, .story__text, .access__dl, .access__photo, .intro__text"
    );

    targets.forEach(function (el) {
      el.classList.add("fade-in");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
