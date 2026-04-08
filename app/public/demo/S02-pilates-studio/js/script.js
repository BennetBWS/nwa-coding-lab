/* ============================================
   PILATES STUDIO — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Smooth Scroll ---------- */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      const headerHeight = document.querySelector('.header').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top,
        behavior: 'smooth',
      });

      // Close mobile nav if open
      const nav = document.querySelector('.header__nav');
      const hamburger = document.querySelector('.header__hamburger');
      if (nav && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  /* ---------- Mobile Hamburger ---------- */
  const hamburger = document.querySelector('.header__hamburger');
  const nav = document.querySelector('.header__nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      hamburger.classList.toggle('is-active');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  /* ---------- Trial Form Validation ---------- */
  const form = document.getElementById('trial-form');
  if (!form) return;

  const fields = [
    {
      input: document.getElementById('trial-name'),
      error: document.getElementById('error-name'),
      validate(value) {
        if (!value.trim()) return 'お名前を入力してください。';
        return '';
      },
    },
    {
      input: document.getElementById('trial-email'),
      error: document.getElementById('error-email'),
      validate(value) {
        if (!value.trim()) return 'メールアドレスを入力してください。';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return '正しいメールアドレスを入力してください。';
        return '';
      },
    },
    {
      input: document.getElementById('trial-date'),
      error: document.getElementById('error-date'),
      validate(value) {
        if (!value) return 'ご希望日を選択してください。';
        const selected = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) return '本日以降の日付を選択してください。';
        return '';
      },
    },
  ];

  // Real-time validation on blur
  fields.forEach(({ input, error, validate }) => {
    if (!input || !error) return;

    input.addEventListener('blur', () => {
      const message = validate(input.value);
      error.textContent = message;
      input.classList.toggle('is-error', !!message);
    });

    input.addEventListener('input', () => {
      if (input.classList.contains('is-error')) {
        const message = validate(input.value);
        error.textContent = message;
        input.classList.toggle('is-error', !!message);
      }
    });
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    fields.forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      const message = validate(input.value);
      error.textContent = message;
      input.classList.toggle('is-error', !!message);
      if (message) isValid = false;
    });

    if (isValid) {
      const submitBtn = form.querySelector('.trial__submit');
      submitBtn.textContent = '送信しました';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';

      // Reset after 3 seconds (demo)
      setTimeout(() => {
        form.reset();
        submitBtn.textContent = '体験レッスンを予約する';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '';
      }, 3000);
    }
  });
});