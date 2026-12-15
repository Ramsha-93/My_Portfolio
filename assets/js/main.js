/*
 * Ramsha Saleem - site scripts
 * Small, plain JavaScript: mobile menu, scroll helpers, animations and the contact form.
 */
(function () {
  "use strict";

  /* ---- Mobile menu ---- */
  const header = document.querySelector("#header");
  const menuButton = document.querySelector(".header-toggle");

  function toggleMenu() {
    header.classList.toggle("header-show");
    menuButton.classList.toggle("bi-list");
    menuButton.classList.toggle("bi-x");
  }

  menuButton.addEventListener("click", toggleMenu);

  // close the menu after tapping a link
  document.querySelectorAll("#navmenu a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (header.classList.contains("header-show")) toggleMenu();
    });
  });

  /* ---- Preloader ---- */
  const preloader = document.querySelector("#preloader");
  window.addEventListener("load", function () {
    if (preloader) preloader.remove();
  });

  /* ---- Back to top button ---- */
  const scrollTopButton = document.querySelector("#scroll-top");

  function updateScrollTop() {
    scrollTopButton.classList.toggle("active", window.scrollY > 100);
  }

  scrollTopButton.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("load", updateScrollTop);
  document.addEventListener("scroll", updateScrollTop, { passive: true });

  /* ---- Highlight the current section in the menu ---- */
  const navLinks = document.querySelectorAll("#navmenu a");

  function updateActiveLink() {
    const position = window.scrollY + 200;

    navLinks.forEach(function (link) {
      const section = link.hash && document.querySelector(link.hash);
      if (!section) return;

      const inside = position >= section.offsetTop &&
                     position <= section.offsetTop + section.offsetHeight;
      link.classList.toggle("active", inside);
    });
  }
  window.addEventListener("load", updateActiveLink);
  document.addEventListener("scroll", updateActiveLink, { passive: true });

  /* ---- Scroll animations ---- */
  window.addEventListener("load", function () {
    AOS.init({ duration: 600, easing: "ease-in-out", once: true, mirror: false });
  });

  /* ---- Typing text in the hero ---- */
  const typedEl = document.querySelector(".typed");
  if (typedEl) {
    new Typed(".typed", {
      strings: typedEl.dataset.typedItems.split(","),
      loop: true,
      typeSpeed: 80,
      backSpeed: 40,
      backDelay: 2000
    });
  }

  /* ---- Number counters ---- */
  new PureCounter();

  /* ---- Project previews and layout ---- */
  GLightbox({ selector: ".glightbox" });

  document.querySelectorAll(".isotope-layout").forEach(function (wrapper) {
    const container = wrapper.querySelector(".isotope-container");
    imagesLoaded(container, function () {
      new Isotope(container, {
        itemSelector: ".isotope-item",
        layoutMode: wrapper.dataset.layout || "masonry",
        filter: wrapper.dataset.defaultFilter || "*",
        sortBy: wrapper.dataset.sort || "original-order"
      });
    });
  });

  /* ---- Contact form ---- */
  // There's no server behind this site, so the form builds an email
  // and opens it in the visitor's mail app.
  const form = document.querySelector("#contact-form");
  const hint = document.querySelector("#form-hint");
  const myEmail = "ramshasaleem93@gmail.com";

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = new FormData(form);
    const body =
      data.get("message") + "\n\n" +
      "From: " + data.get("name") + " (" + data.get("email") + ")";

    window.location.href =
      "mailto:" + myEmail +
      "?subject=" + encodeURIComponent(data.get("subject")) +
      "&body=" + encodeURIComponent(body);

    hint.textContent = "Opening your email app. If nothing opens, write to " + myEmail + " directly.";
    form.reset();
  });

  /* ---- Footer year ---- */
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

})();
