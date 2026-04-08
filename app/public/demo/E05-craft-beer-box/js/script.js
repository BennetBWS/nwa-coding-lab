/* ============================================
   CRAFT BEER BOX — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initPlanSelect();
  initFaqAccordion();
  initCounterAnimation();
  initProgressBar();
  initSmoothScrollClose();
});

/* ---------- Mobile Hamburger Menu ---------- */
function initMobileMenu() {
  const menuBtn = document.querySelector('.header__menu-btn');
  const nav = document.querySelector('.header__nav');

  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuBtn.classList.toggle('is-active');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when clicking a nav link
  nav.querySelectorAll('.header__nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuBtn.classList.remove('is-active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (
      nav.classList.contains('is-open') &&
      !nav.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      nav.classList.remove('is-open');
      menuBtn.classList.remove('is-active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ---------- Plan Card Select Interaction ---------- */
function initPlanSelect() {
  const planCards = document.querySelectorAll('.plan-card');

  planCards.forEach((card) => {
    const ctaBtn = card.querySelector('.plan-card__cta');
    if (!ctaBtn) return;

    ctaBtn.addEventListener('click', (e) => {
      e.preventDefault();

      // Remove selection from all cards
      planCards.forEach((c) => c.classList.remove('is-selected'));

      // Select clicked card
      card.classList.add('is-selected');

      // Visual feedback on button
      const originalText = ctaBtn.textContent;
      ctaBtn.textContent = '選択済み';
      setTimeout(() => {
        ctaBtn.textContent = originalText;
      }, 2000);
    });
  });
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach((item) => {
    const summary = item.querySelector('.faq__question');
    if (!summary) return;

    summary.addEventListener('click', (e) => {
      e.preventDefault();

      // Close other open items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.hasAttribute('open')) {
          otherItem.removeAttribute('open');
        }
      });

      // Toggle current item
      if (item.hasAttribute('open')) {
        item.removeAttribute('open');
      } else {
        item.setAttribute('open', '');
      }
    });
  });
}

/* ---------- Counter Animation on Scroll ---------- */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.trust__number[data-target]');

  if (counters.length === 0) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const startTime = performance.now();

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const current = Math.floor(easedProgress * target);

      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------- Progress Bar Animation ---------- */
function initProgressBar() {
  const progressFill = document.querySelector('.trust__progress-fill');

  if (!progressFill) return;

  const targetWidth = progressFill.getAttribute('data-width');
  progressFill.style.setProperty('--progress-width', targetWidth + '%');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          progressFill.classList.add('is-animated');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(progressFill);
}

/* ---------- Close Mobile Menu on Smooth Scroll ---------- */
function initSmoothScrollClose() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const headerHeight = document.querySelector('.header')?.offsetHeight || 72;

      window.scrollTo({
        top: targetEl.offsetTop - headerHeight,
        behavior: 'smooth',
      });
    });
  });
}
