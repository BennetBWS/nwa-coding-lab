/**
 * GLOW Serum — Sticky CTA & Smooth Scroll
 */
(function () {
  'use strict';

  const stickyCta = document.getElementById('sticky-cta');
  const hero = document.getElementById('hero');
  const footer = document.querySelector('.footer');

  if (!stickyCta || !hero) return;

  /**
   * Show / hide the sticky CTA bar based on scroll position.
   * - Show after scrolling past the hero section
   * - Hide when near the footer
   */
  function handleScroll() {
    const heroBottom = hero.getBoundingClientRect().bottom;
    const footerTop = footer
      ? footer.getBoundingClientRect().top
      : Infinity;
    const windowHeight = window.innerHeight;

    const pastHero = heroBottom < 0;
    const nearFooter = footerTop < windowHeight + 80;

    if (pastHero && !nearFooter) {
      stickyCta.classList.add('is-visible');
      stickyCta.setAttribute('aria-hidden', 'false');
    } else {
      stickyCta.classList.remove('is-visible');
      stickyCta.setAttribute('aria-hidden', 'true');
    }
  }

  // Throttle scroll events for performance
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  handleScroll();

  /**
   * Smooth scroll for CTA button clicks within the sticky bar.
   */
  stickyCta.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    targetEl.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
})();
