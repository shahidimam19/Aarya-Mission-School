/* ==========================================================================
   Aarya Mission School — Interactive Behavior
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Mobile Navigation Drawer */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const primaryNav = document.querySelector("[data-primary-nav]");

  if (navToggle && primaryNav) {
    const closeNav = () => {
      primaryNav.classList.remove("open");
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      document.body.classList.toggle("nav-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a:not(.dropdown-toggle)").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 1080) closeNav();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && primaryNav.classList.contains("open")) {
        closeNav();
      }
    });
  }

  /* 2. Mobile Dropdown Toggles */
  document.querySelectorAll(".nav-item > .dropdown-toggle").forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      if (window.innerWidth <= 1080) {
        e.preventDefault();
        toggle.parentElement.classList.toggle("open");
      }
    });
  });

  /* 3. Gallery Category Filter */
  const filterBtns = document.querySelectorAll("[data-filter]");
  const galleryItems = document.querySelectorAll("[data-category]");

  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryItems.forEach((item) => {
          const cat = item.getAttribute("data-category");
          item.style.display = target === "all" || cat === target ? "" : "none";
        });
      });
    });
  }

  /* 4. Lightbox Viewer */
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = document.querySelector("[data-lightbox-img]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  const lightboxClose = document.querySelector("[data-lightbox-close]");

  if (lightbox && lightboxImg) {
    document.querySelectorAll("[data-lightbox-trigger]").forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const caption = card.querySelector(".gallery-caption");
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption) {
          lightboxCaption.textContent = caption ? caption.textContent : img.alt;
        }
        lightbox.classList.add("open");
      });
    });

    const closeBox = () => lightbox.classList.remove("open");
    if (lightboxClose) lightboxClose.addEventListener("click", closeBox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeBox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeBox();
    });
  }

  /* 5. Admission Popup Modal */
  const promoModal = document.querySelector("[data-admission-popup]");
  const promoClose = document.querySelector("[data-promo-close]");

  if (promoModal) {
    const closePromo = () => promoModal.classList.remove("open");
    if (promoClose) promoClose.addEventListener("click", closePromo);
    promoModal.addEventListener("click", (e) => {
      if (e.target === promoModal) closePromo();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && promoModal.classList.contains("open")) closePromo();
    });
  }

  /* 6. Client-Side Enquiry & Contact Forms */
  document.querySelectorAll("[data-school-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.className = "form-status success";
        status.textContent =
          "Thank you! Your inquiry has been recorded. Our admissions office (+91 9801156969) will reach out shortly.";
      }
      form.reset();
    });
  });
});
