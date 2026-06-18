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
  const animateBars = () => {
    const items = document.querySelectorAll(".learning-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const item = entry.target;
          const fill = item.querySelector(".learning-fill");
          const text = item.querySelector(".learning-percent");
          const target = Number(item.dataset.percent);

          if (entry.isIntersecting) {
            fill.style.width = target + "%";
            let count = 0;
            const interval = setInterval(() => {
              if (count >= target) {
                clearInterval(interval);
              } else {
                count++;
                if (text) text.textContent = count + "%";
              }
            }, 15);
          } else {
            // Reset jika ingin animasi berulang saat di-scroll lagi
            fill.style.width = "0%";
            if (text) text.textContent = "0%";
          }
        });
      },
      { threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
  };

  // Jalankan fungsi
  animateBars();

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
          const item = entry.target;
          const fill = item.querySelector(".learning-fill");
          const text = item.querySelector(".learning-percent");
          const target = Number(item.dataset.percent);

          if (entry.isIntersecting) {
            // JIKA TERLIHAT: Jalankan Animasi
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
          } else {
            // JIKA TIDAK TERLIHAT: Reset jadi 0 lagi
            fill.style.width = "0%";
            text.textContent = "0%";
            item.classList.remove("show");
          }
        });
      },
      { threshold: 0.2 } // Lebih sensitif biar cepat muncul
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
