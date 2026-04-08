/* ============================================
   Recipe Box — JavaScript
   Category filter, favorites localStorage, search
   ============================================ */

(function () {
  "use strict";

  /* ----- DOM References ----- */
  const categoryBtns = document.querySelectorAll(".filter__btn");
  const timeBtns = document.querySelectorAll(".filter__time-btn");
  const recipeCards = document.querySelectorAll(".recipe-card");
  const favoriteBtns = document.querySelectorAll(".recipe-card__favorite");
  const searchBtn = document.querySelector(".header__search-btn");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchClose = document.getElementById("searchClose");
  const newsletterForm = document.getElementById("newsletterForm");

  /* ----- State ----- */
  let activeCategory = "all";
  let activeTime = "all";

  /* ============================================
     Favorites — localStorage
     ============================================ */
  const FAVORITES_KEY = "recipe-favorites";

  function getFavorites() {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites(favorites) {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (e) {
      /* localStorage unavailable — silent fail */
    }
  }

  function toggleFavorite(recipeId) {
    const favorites = getFavorites();
    const index = favorites.indexOf(recipeId);
    if (index === -1) {
      favorites.push(recipeId);
    } else {
      favorites.splice(index, 1);
    }
    saveFavorites(favorites);
    return index === -1; /* returns true if now favorited */
  }

  function loadFavorites() {
    const favorites = getFavorites();
    favoriteBtns.forEach(function (btn) {
      const recipeId = btn.getAttribute("data-recipe-id");
      if (favorites.indexOf(recipeId) !== -1) {
        btn.classList.add("recipe-card__favorite--active");
      }
    });
  }

  /* ----- Favorite click handler ----- */
  favoriteBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var recipeId = btn.getAttribute("data-recipe-id");
      var isFavorited = toggleFavorite(recipeId);
      if (isFavorited) {
        btn.classList.add("recipe-card__favorite--active");
      } else {
        btn.classList.remove("recipe-card__favorite--active");
      }
    });
  });

  /* ============================================
     Category Filter
     ============================================ */
  function filterRecipes() {
    recipeCards.forEach(function (card) {
      var cardCategory = card.getAttribute("data-category");
      var cardTime = parseInt(card.getAttribute("data-time"), 10);

      var categoryMatch = activeCategory === "all" || cardCategory === activeCategory;
      var timeMatch = activeTime === "all" || cardTime <= parseInt(activeTime, 10);

      if (categoryMatch && timeMatch) {
        card.classList.remove("recipe-card--hidden");
      } else {
        card.classList.add("recipe-card--hidden");
      }
    });
  }

  categoryBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      categoryBtns.forEach(function (b) {
        b.classList.remove("filter__btn--active");
      });
      btn.classList.add("filter__btn--active");
      activeCategory = btn.getAttribute("data-category");
      filterRecipes();
    });
  });

  timeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      timeBtns.forEach(function (b) {
        b.classList.remove("filter__time-btn--active");
      });
      btn.classList.add("filter__time-btn--active");
      activeTime = btn.getAttribute("data-time");
      filterRecipes();
    });
  });

  /* ============================================
     Search Overlay
     ============================================ */
  function openSearch() {
    if (searchOverlay) {
      searchOverlay.classList.add("header__search-overlay--active");
      if (searchInput) {
        searchInput.focus();
      }
    }
  }

  function closeSearch() {
    if (searchOverlay) {
      searchOverlay.classList.remove("header__search-overlay--active");
      if (searchInput) {
        searchInput.value = "";
      }
    }
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", openSearch);
  }

  if (searchClose) {
    searchClose.addEventListener("click", closeSearch);
  }

  /* Close on Escape key */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
    }
  });

  /* Search input interaction — filter cards by title */
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      var query = searchInput.value.trim().toLowerCase();
      recipeCards.forEach(function (card) {
        var titleEl = card.querySelector(".recipe-card__title");
        if (!titleEl) return;
        var title = titleEl.textContent.toLowerCase();
        if (query === "" || title.indexOf(query) !== -1) {
          card.classList.remove("recipe-card--hidden");
        } else {
          card.classList.add("recipe-card--hidden");
        }
      });
    });
  }

  /* ============================================
     Newsletter Form
     ============================================ */
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector(".newsletter__input");
      if (input && input.value) {
        var submitBtn = newsletterForm.querySelector(".newsletter__submit");
        if (submitBtn) {
          submitBtn.textContent = "登録完了!";
          submitBtn.style.backgroundColor = "#2D5016";
        }
        input.value = "";
        setTimeout(function () {
          if (submitBtn) {
            submitBtn.textContent = "購読する";
            submitBtn.style.backgroundColor = "";
          }
        }, 3000);
      }
    });
  }

  /* ============================================
     Smooth scroll for anchor links
     ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ============================================
     Initialize
     ============================================ */
  loadFavorites();
})();
