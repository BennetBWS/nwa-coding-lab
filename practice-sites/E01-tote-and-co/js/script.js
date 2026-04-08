/**
 * TOTE & CO — Product Page Interactions
 * - Thumbnail click to swap main image
 * - Size button active toggle
 * - Color swatch active toggle
 * - Accordion open/close
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Thumbnail Image Swap ----
  const mainImage = document.getElementById('js-main-image');
  const thumbnails = document.querySelectorAll('.product__thumb');

  thumbnails.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      // Update main image src
      const newSrc = thumb.getAttribute('data-image');
      if (mainImage && newSrc) {
        mainImage.src = newSrc;
      }

      // Toggle active class
      thumbnails.forEach((t) => t.classList.remove('product__thumb--active'));
      thumb.classList.add('product__thumb--active');
    });
  });

  // ---- Size Button Toggle ----
  const sizeButtons = document.querySelectorAll('.product__size-btn');

  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach((b) => b.classList.remove('product__size-btn--active'));
      btn.classList.add('product__size-btn--active');
    });
  });

  // ---- Color Swatch Toggle ----
  const colorSwatches = document.querySelectorAll('.product__color-swatch');
  const colorNameEl = document.getElementById('js-color-name');

  colorSwatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      colorSwatches.forEach((s) => s.classList.remove('product__color-swatch--active'));
      swatch.classList.add('product__color-swatch--active');

      // Update color name display
      if (colorNameEl) {
        colorNameEl.textContent = swatch.getAttribute('data-color') || '';
      }
    });
  });

  // ---- Accordion ----
  const accordionTriggers = document.querySelectorAll('.accordion__trigger');

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      trigger.setAttribute('aria-expanded', String(!isOpen));
      content.classList.toggle('accordion__content--open');
    });
  });
});
