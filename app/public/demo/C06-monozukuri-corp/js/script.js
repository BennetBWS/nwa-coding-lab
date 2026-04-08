/* ==========================================================
   C06 株式会社モノづくり — Script
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ----------------------------------------------------------
  // Mobile Mega Menu Toggle (Hamburger)
  // ----------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const globalNav = document.getElementById('globalNav');

  if (hamburgerBtn && globalNav) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = globalNav.classList.toggle('header__nav--open');
      hamburgerBtn.classList.toggle('header__hamburger--active');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a nav link is clicked
    globalNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        globalNav.classList.remove('header__nav--open');
        hamburgerBtn.classList.remove('header__hamburger--active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Mobile accordion toggle for mega menu items
    const megaMenuParents = document.querySelectorAll('.mega-menu__item--has-children');
    megaMenuParents.forEach((item) => {
      const link = item.querySelector('.mega-menu__link');
      if (link) {
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 768) {
            e.preventDefault();
            item.classList.toggle('is-open');
          }
        });
      }
    });
  }

  // ----------------------------------------------------------
  // Language Toggle Button State
  // ----------------------------------------------------------
  const langToggle = document.getElementById('langToggle');

  if (langToggle) {
    const options = langToggle.querySelectorAll('.lang-toggle__option');

    langToggle.addEventListener('click', () => {
      options.forEach((opt) => {
        opt.classList.toggle('lang-toggle__option--active');
      });
    });
  }

  // ----------------------------------------------------------
  // Smooth Scroll to Sections
  // ----------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });
});