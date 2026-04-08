/* ================================================
   TRIP LOG — script.js
   TOC active state highlighting + smooth scroll
   Section reveal on scroll
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------
     Table of Contents — Active State
     Uses IntersectionObserver to track
     which section is currently in view.
     ---------------------------------------- */
  const tocLinks = document.querySelectorAll('[data-toc-link]');
  const sections = document.querySelectorAll('.article__section[id]');

  if (sections.length > 0 && tocLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const tocObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          setActiveTocLink(id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      tocObserver.observe(section);
    });

    function setActiveTocLink(activeId) {
      tocLinks.forEach((link) => {
        const href = link.getAttribute('href');
        if (href === `#${activeId}`) {
          link.classList.add('is-active');
        } else {
          link.classList.remove('is-active');
        }
      });
    }
  }

  /* ----------------------------------------
     TOC — Smooth Scroll on Click
     ---------------------------------------- */
  tocLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - headerHeight - 32;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ----------------------------------------
     Section Reveal on Scroll
     Adds .is-visible class when sections
     enter the viewport.
     ---------------------------------------- */
  const revealSections = document.querySelectorAll('.article__section');

  if (revealSections.length > 0) {
    const revealOptions = {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, revealOptions);

    revealSections.forEach((section) => {
      revealObserver.observe(section);
    });
  }

});