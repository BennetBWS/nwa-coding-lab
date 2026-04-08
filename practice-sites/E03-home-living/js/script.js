/**
 * HOME LIVING — Product Image Gallery
 * Thumbnail click swaps the main product image.
 */
document.addEventListener('DOMContentLoaded', () => {
  const mainImage = document.getElementById('js-main-image');
  const thumbs = document.querySelectorAll('.product__thumb');

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const thumbImage = thumb.querySelector('.product__thumb-image');
      if (!thumbImage || !mainImage) return;

      // Update main image src from data-full attribute
      mainImage.src = thumbImage.dataset.full;
      mainImage.alt = thumbImage.alt;

      // Update active state
      thumbs.forEach((t) => t.classList.remove('product__thumb--active'));
      thumb.classList.add('product__thumb--active');
    });
  });
});
