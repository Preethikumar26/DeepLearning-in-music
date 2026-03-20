/* =============================================================
   THEME — apply before first paint to avoid flash
   ============================================================= */
(function () {
  var t = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", t);
})();

document.addEventListener("DOMContentLoaded", function () {
  /* -----------------------------------------------------------
      HOME SPLASH SCREEN (4 seconds)
  ----------------------------------------------------------- */
  var splash = document.getElementById("splashScreen");
  if (splash) {
    setTimeout(function () {
      splash.classList.add("hide");
      setTimeout(function () {
        splash.remove();
      }, 650);
    }, 4000);
  }

  /* -----------------------------------------------------------
     PROGRESS BAR — inject + update on scroll
  ----------------------------------------------------------- */
  var bar = document.createElement("div");
  bar.id = "progressBar";
  document.body.prepend(bar);

  window.addEventListener(
    "scroll",
    function () {
      var scrolled = window.scrollY;
      var total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + "%";
    },
    { passive: true },
  );

  /* -----------------------------------------------------------
     SIDEBAR OVERLAY — inject
  ----------------------------------------------------------- */
  var overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  overlay.id = "sidebarOverlay";
  document.body.appendChild(overlay);

  /* -----------------------------------------------------------
     DARK MODE TOGGLE — inject into topbar
  ----------------------------------------------------------- */
  var currentTheme =
    document.documentElement.getAttribute("data-theme") || "light";

  document.querySelectorAll(".topbar").forEach(function (topbar) {
    var btn = document.createElement("button");
    btn.className = "dark-toggle";
    btn.setAttribute("aria-label", "Toggle dark mode");
    btn.textContent = currentTheme === "dark" ? "\u2600\uFE0F" : "\uD83C\uDF19";
    topbar.appendChild(btn);

    btn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme");
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      document.querySelectorAll(".dark-toggle").forEach(function (b) {
        b.textContent = next === "dark" ? "\u2600\uFE0F" : "\uD83C\uDF19";
      });
    });
  });

  /* -----------------------------------------------------------
     SIDEBAR TOGGLE + OVERLAY
  ----------------------------------------------------------- */
  var menuBtn = document.getElementById("menuBtn");
  var sidebar = document.getElementById("sidebar");

  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("active");
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  }

  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.contains("open") ? closeSidebar() : openSidebar();
    });
    overlay.addEventListener("click", closeSidebar);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSidebar();
    });
  }

  /* -----------------------------------------------------------
     ACTIVE NAV LINK
  ----------------------------------------------------------- */
  var links = document.querySelectorAll(".nav-link");
  var currentPage = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (!href) return;
    if (href.split("/").pop() === currentPage) {
      links.forEach(function (l) {
        l.classList.remove("active");
      });
      link.classList.add("active");
    }
  });

  /* -----------------------------------------------------------
     SCROLL-IN ANIMATIONS (IntersectionObserver)
  ----------------------------------------------------------- */
  var animTargets = document.querySelectorAll(
    ".card, .chapter-header, .quick-jump, .footer",
  );

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );

    animTargets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    /* Fallback: show everything immediately if no IO support */
    animTargets.forEach(function (el) {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  }

  /* -----------------------------------------------------------
     TOPIC SLIDER
  ----------------------------------------------------------- */
  var sliderWrap = document.getElementById("topicSlider");
  if (sliderWrap) {
    var sliderContainer = sliderWrap.querySelector(".slider-container");
    var upBtn = document.getElementById("sliderUp");
    var downBtn = document.getElementById("sliderDown");
    var amt = 52;

    if (sliderContainer && upBtn && downBtn) {
      upBtn.addEventListener("click", function () {
        sliderContainer.scrollBy({ top: -amt, behavior: "smooth" });
      });
      downBtn.addEventListener("click", function () {
        sliderContainer.scrollBy({ top: amt, behavior: "smooth" });
      });
      sliderContainer.addEventListener("keydown", function (e) {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          sliderContainer.scrollBy({ top: -amt, behavior: "smooth" });
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          sliderContainer.scrollBy({ top: amt, behavior: "smooth" });
        }
      });
    }
  }
}); /* end DOMContentLoaded */
