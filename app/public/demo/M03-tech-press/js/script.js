/**
 * TECH PRESS — JavaScript
 * Tab switching, mobile hamburger menu, search toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  // ============================
  // Tab Switching (新着 / 人気)
  // ============================
  const tabButtons = document.querySelectorAll('.tabs__btn');
  const tabLatest = document.getElementById('tab-latest');
  const tabPopular = document.getElementById('tab-popular');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      tabButtons.forEach((b) => b.classList.remove('tabs__btn--active'));
      // Add active to clicked button
      btn.classList.add('tabs__btn--active');

      const target = btn.getAttribute('data-tab');

      if (target === 'latest') {
        tabLatest.style.display = '';
        tabPopular.style.display = 'none';
      } else if (target === 'popular') {
        tabLatest.style.display = 'none';
        tabPopular.style.display = '';
      }
    });
  });

  // ============================
  // Mobile Hamburger Menu
  // ============================
  const hamburger = document.getElementById('js-hamburger');
  const nav = document.getElementById('js-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('header__hamburger--open');
      nav.classList.toggle('header__nav--open');
      hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
      document.body.classList.toggle('no-scroll', isOpen);
    });

    // Close menu when a nav link is clicked
    const navLinks = nav.querySelectorAll('.header__nav-link');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('header__hamburger--open');
        nav.classList.remove('header__nav--open');
        document.body.classList.remove('no-scroll');
        hamburger.setAttribute('aria-label', 'メニューを開く');
      });
    });
  }

  // ============================
  // Search Icon Toggle
  // ============================
  const searchToggle = document.getElementById('js-search-toggle');
  const searchOverlay = document.getElementById('js-search-overlay');
  const searchClose = document.getElementById('js-search-close');
  const searchInput = searchOverlay ? searchOverlay.querySelector('.header__search-input') : null;

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', () => {
      searchOverlay.classList.add('header__search-overlay--open');
      if (searchInput) {
        setTimeout(() => searchInput.focus(), 100);
      }
    });
  }

  if (searchClose && searchOverlay) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('header__search-overlay--open');
    });
  }

  // Close search on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay) {
      searchOverlay.classList.remove('header__search-overlay--open');
    }
  });
});
