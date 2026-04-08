/**
 * Forest Tea — Category Tab Switching & Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
  // ========== Category Tabs ==========
  const tabButtons = document.querySelectorAll('.category-tabs__btn');
  const productCards = document.querySelectorAll('.product-card');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active tab
      tabButtons.forEach((b) => {
        b.classList.remove('category-tabs__btn--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('category-tabs__btn--active');
      btn.setAttribute('aria-selected', 'true');

      // Filter products
      const category = btn.dataset.category;

      productCards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // ========== Mobile Menu Toggle ==========
  const menuBtn = document.querySelector('.header__menu-btn');
  const nav = document.querySelector('.header__nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', isOpen);
      menuBtn.setAttribute(
        'aria-label',
        isOpen ? 'メニューを閉じる' : 'メニューを開く'
      );
    });

    // Close menu when a nav link is clicked
    nav.querySelectorAll('.header__nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'メニューを開く');
      });
    });
  }

  // ========== Newsletter Form ==========
  const newsletterForm = document.querySelector('.newsletter__form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter__input');
      if (input && input.value) {
        alert('ご登録ありがとうございます。');
        input.value = '';
      }
    });
  }
});