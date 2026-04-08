/* ============================================
   P03 Designer Folio — Modal
   ============================================ */

(function () {
  "use strict";

  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");
  const modalCat = document.getElementById("modal-cat");
  const modalYear = document.getElementById("modal-year");
  const closeBtn = modal.querySelector(".modal__close");
  const overlay = modal.querySelector(".modal__overlay");

  function openModal(card) {
    const img = card.querySelector(".works__card-img img");
    const title = card.querySelector(".works__card-title");
    const cat = card.querySelector(".works__card-cat");
    const year = card.querySelector(".works__card-year");
    const index = card.getAttribute("data-index");

    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalIndex.textContent = index;
    modalTitle.textContent = title.textContent;
    modalCat.textContent = cat.textContent;
    modalYear.textContent = year.textContent;

    modal.classList.add("is-active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Bind card clicks
  document.querySelectorAll(".works__card").forEach(function (card) {
    card.addEventListener("click", function () {
      openModal(card);
    });
  });

  // Close handlers
  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
