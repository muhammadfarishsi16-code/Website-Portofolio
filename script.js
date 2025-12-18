/* =====================================================
   PORTFOLIO SCRIPT — FINAL UNIFIED & UPGRADED
   Author: Muhammad Fariz Ritonga
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* =====================================================
     1. MOBILE NAV TOGGLE
  ===================================================== */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.style.display = expanded ? "" : "flex";
    });
  }

  /* =====================================================
     2. GLOBAL SCROLL REVEAL
  ===================================================== */
  const revealItems = document.querySelectorAll("[data-reveal], .reveal");

  if (revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("inview", "active");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* =====================================================
     3. MY SKILLS SECTION
     - Bar glow
     - Count up %
     - Scroll trigger
  ===================================================== */
  const skillCards = document.querySelectorAll(".skill-card");

  if (skillCards.length) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const card = entry.target;
          const target = Number(card.dataset.percent);
          const fill = card.querySelector(".bar-fill");
          const text = card.querySelector(".percent");

          if (!fill || !text) return;

          card.classList.add("show");
          fill.style.width = target + "%";

          let value = 0;
          const counter = setInterval(() => {
            if (value >= target) {
              clearInterval(counter);
            } else {
              value++;
              text.textContent = value + "%";
            }
          }, 15);

          skillObserver.unobserve(card);
        });
      },
      { threshold: 0.4 }
    );

    skillCards.forEach((card) => skillObserver.observe(card));
  }

  /* =====================================================
     4. MY LEARNING SECTION (FIXED & UPGRADED)
     - Bar WARNA TETAP MUNCUL
     - Count up %
     - Scroll animation
  ===================================================== */
  const learningItems = document.querySelectorAll(".learning-item");

  if (learningItems.length) {
    const learningObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const item = entry.target;
          const target = Number(item.dataset.percent);
          const fill = item.querySelector(".learning-fill");
          const text = item.querySelector(".learning-percent");

          if (!fill || !text) return;

          item.classList.add("show");
          fill.style.width = target + "%";

          let count = 0;
          const interval = setInterval(() => {
            if (count >= target) {
              clearInterval(interval);
            } else {
              count++;
              text.textContent = count + "%";
            }
          }, 20);

          learningObserver.unobserve(item);
        });
      },
      { threshold: 0.4 }
    );

    learningItems.forEach((item) => learningObserver.observe(item));
  }

  /* =====================================================
     5. DARK – LIGHT MODE TOGGLE
  ===================================================== */
  const themeToggle = document.querySelector(".theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("light-mode") ? "light" : "dark"
      );
    });

    if (localStorage.getItem("theme") === "light") {
      document.body.classList.add("light-mode");
    }
  }

  /* =====================================================
     6. ACCESSIBILITY — TAB MODE
  ===================================================== */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      document.body.classList.add("user-is-tabbing");
    }
  });
});
