/**
 * Eikaiwa First — Script
 * FAQ accordion, smooth scroll, hamburger menu, trial CTA pulse interaction
 */

document.addEventListener('DOMContentLoaded', () => {

  // ===== Smooth Scroll =====
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Close mobile nav if open
      const nav = document.getElementById('nav');
      const hamburger = document.getElementById('hamburger');
      if (nav.classList.contains('header__nav--open')) {
        nav.classList.remove('header__nav--open');
        hamburger.classList.remove('header__hamburger--active');
        document.body.classList.remove('no-scroll');
      }
    });
  });

  // ===== Hamburger Menu =====
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('header__nav--open');
      hamburger.classList.toggle('header__hamburger--active');
      document.body.classList.toggle('no-scroll', isOpen);
      hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    });
  }

  // ===== FAQ Accordion =====
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const summary = item.querySelector('.faq__question');
    const icon = item.querySelector('.faq__icon');

    item.addEventListener('toggle', () => {
      if (item.open) {
        // Close other open items
        faqItems.forEach(other => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
      // Update icon
      if (icon) {
        icon.textContent = item.open ? '\u2212' : '+';
      }
    });
  });

  // ===== Header scroll effect =====
  const header = document.getElementById('header');
  let lastScrollY = 0;

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY > 80) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    lastScrollY = scrollY;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ===== Trial CTA pulse interaction =====
  const ctaButtons = document.querySelectorAll('.btn--pulse, .btn--pulse-cta');

  ctaButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.classList.add('btn--hover-active');
    });

    btn.addEventListener('mouseleave', () => {
      btn.classList.remove('btn--hover-active');
    });
  });

  // ===== Intersection Observer for scroll animations =====
  const animatedElements = document.querySelectorAll(
    '.course-card, .teacher-card, .pricing-card, .testimonial, .faq__item'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    animatedElements.forEach(el => {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
    });
  }

});
