/* ============================================
   C05 Sakura不動産 — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Tab Switching (売買 / 賃貸) ---------- */
  const tabs = document.querySelectorAll('.search__tab');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('search__tab--active'));
      tab.classList.add('search__tab--active');
    });
  });

  /* ---------- Search Button Feedback ---------- */
  const searchBtn = document.getElementById('search-btn');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      searchBtn.textContent = '検索中...';
      setTimeout(() => {
        searchBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          検索する
        `;
      }, 1200);
    });
  }

  /* ---------- Mobile Menu Toggle ---------- */
  const menuBtn = document.querySelector('.header__menu-btn');
  const nav = document.querySelector('.header__nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.style.display === 'flex';
      nav.style.display = isOpen ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '60px';
      nav.style.left = '0';
      nav.style.width = '100%';
      nav.style.background = '#fff';
      nav.style.padding = '16px 24px';
      nav.style.borderBottom = '1px solid #E8E2DC';
      nav.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)';

      const navList = nav.querySelector('.header__nav-list');
      if (navList) {
        navList.style.flexDirection = 'column';
        navList.style.gap = '16px';
      }
    });
  }

  /* ---------- Header Search Icon Toggle ---------- */
  const headerSearchBtn = document.querySelector('.header__search-btn');

  if (headerSearchBtn) {
    headerSearchBtn.addEventListener('click', () => {
      const searchSection = document.getElementById('search');
      if (searchSection) {
        searchSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header')?.offsetHeight || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile nav if open
        if (nav) {
          nav.style.display = '';
        }
      }
    });
  });

});
