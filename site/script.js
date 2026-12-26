(function () {
  "use strict";

  const root = document.documentElement;
  const THEME_KEY = "amezine-theme";

  /* ---------- Theme Toggle ---------- */
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  function getTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (_) {
        // Ignore storage errors in restricted browsing contexts.
      }
    }
    if (themeBtn && sunIcon && moonIcon) {
      const isDark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to navy dark theme"
      );
      themeBtn.setAttribute(
        "title",
        isDark ? "Switch to light theme" : "Switch to navy dark theme"
      );
      sunIcon.style.display = isDark ? "block" : "none";
      moonIcon.style.display = isDark ? "none" : "block";
    }
  }

  applyTheme(getTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(getTheme() === "dark" ? "light" : "dark", true);
    });
  }

  /* ---------- Print / Save CV as PDF ---------- */
  const printButtons = document.querySelectorAll("[data-print-cv]");
  printButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  /* ---------- Mobile Navigation Drawer ---------- */
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    if (!menuBtn || !drawer) return;
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      setDrawerOpen(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- Publication Filter ---------- */
  const filterButtons = document.querySelectorAll("[data-pub-filter]");
  const pubItems = document.querySelectorAll("[data-pub-category]");
  const filterCount = document.getElementById("pub-filter-count");

  function applyPublicationFilter(category) {
    let visible = 0;
    pubItems.forEach(function (item) {
      const match = category === "all" || item.getAttribute("data-pub-category") === category;
      item.classList.toggle("is-hidden", !match);
      if (match) visible += 1;
    });

    filterButtons.forEach(function (btn) {
      const isSelected = btn.getAttribute("data-pub-filter") === category;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (filterCount) {
      filterCount.textContent =
        visible === pubItems.length
          ? "Showing all " + visible + " publications & posters"
          : "Showing " + visible + " of " + pubItems.length + " entries";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyPublicationFilter(btn.getAttribute("data-pub-filter") || "all");
    });
  });

  /* ---------- Scroll-Spy Navigation ---------- */
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  const sections = navLinks
    .map(function (link) {
      const href = link.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
