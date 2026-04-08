/**
 * 山田税理士事務所 — Minimal JS Enhancements
 * - FAQ smooth height animation for <details> elements
 * - Header scroll shadow
 * - Mobile menu toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  // =============================================
  // FAQ: Smooth animation for details/summary
  // =============================================
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach((details) => {
    const summary = details.querySelector('summary');
    const answer = details.querySelector('.faq__answer');

    if (!summary || !answer) return;

    summary.addEventListener('click', (e) => {
      e.preventDefault();

      if (details.open) {
        // Closing: animate height to 0, then remove open
        const startHeight = details.offsetHeight;
        const endHeight = summary.offsetHeight;

        const anim = details.animate(
          { height: [`${startHeight}px`, `${endHeight}px`] },
          { duration: 250, easing: 'ease-out' }
        );

        anim.onfinish = () => {
          details.open = false;
          details.style.height = '';
          details.style.overflow = '';
        };

        details.style.overflow = 'hidden';
      } else {
        // Opening: set open, then animate from collapsed to full height
        details.open = true;

        const startHeight = summary.offsetHeight;
        const endHeight = details.offsetHeight;

        details.animate(
          { height: [`${startHeight}px`, `${endHeight}px`] },
          { duration: 250, easing: 'ease-out' }
        );
      }
    });
  });

  // =============================================
  // Header: Add shadow on scroll
  // =============================================
  const header = document.querySelector('.header');

  if (header) {
    const onScroll = () => {
      if (window.scrollY > 10) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // =============================================
  // Mobile menu toggle
  // =============================================
  const menuBtn = document.querySelector('.header__menu-btn');
  const nav = document.querySelector('.header__nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('header__nav--open');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a nav link is clicked
    nav.querySelectorAll('.header__nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('header__nav--open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
