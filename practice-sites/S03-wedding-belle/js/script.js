/* ============================================================
   Wedding Belle — Script
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* --------------------------------------------------------
     Scroll-triggered Fade-in (IntersectionObserver)
     -------------------------------------------------------- */
  const fadeElements = document.querySelectorAll(".fade-in");

  if ("IntersectionObserver" in window) {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    fadeElements.forEach((el) => fadeObserver.observe(el));
  } else {
    // Fallback: show all immediately
    fadeElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------
     Header Scroll State
     -------------------------------------------------------- */
  const header = document.getElementById("header");

  const updateHeaderState = () => {
    if (window.scrollY > 80) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* --------------------------------------------------------
     Hero Load Animation
     -------------------------------------------------------- */
  const hero = document.getElementById("hero");
  if (hero) {
    window.addEventListener("load", () => {
      hero.classList.add("is-loaded");
    });
  }

  /* --------------------------------------------------------
     Mobile Navigation
     -------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("is-active");
      nav.classList.toggle("is-open");
      document.body.style.overflow = nav.classList.contains("is-open")
        ? "hidden"
        : "";
    });

    // Close nav on link click
    const navLinks = nav.querySelectorAll(".header__nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("is-active");
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* --------------------------------------------------------
     Smooth Scroll for Anchor Links
     -------------------------------------------------------- */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  /* --------------------------------------------------------
     Form Interaction
     -------------------------------------------------------- */
  const form = document.getElementById("consultationForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const date = form.querySelector("#date").value;

      if (!name || !email || !date) {
        alert("必須項目をご入力ください。");
        return;
      }

      // Simple email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("正しいメールアドレスをご入力ください。");
        return;
      }

      alert(
        "ご予約ありがとうございます。\n確認メールをお送りいたしますので、しばらくお待ちください。"
      );
      form.reset();
    });

    // Focus animation for inputs
    const inputs = form.querySelectorAll(
      ".consultation__input, .consultation__select, .consultation__textarea"
    );

    inputs.forEach((input) => {
      input.addEventListener("focus", () => {
        input.parentElement.classList.add("is-focused");
      });

      input.addEventListener("blur", () => {
        input.parentElement.classList.remove("is-focused");
      });
    });
  }
});