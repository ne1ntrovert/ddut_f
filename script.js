(function () {
  "use strict";

  var toggle = document.getElementById("nav-toggle");
  var panel = document.getElementById("mobile-nav");
  var iconMenu = toggle ? toggle.querySelector(".icon-menu") : null;
  var iconClose = toggle ? toggle.querySelector(".icon-close") : null;
  var navOpen = false;

  function setNavOpen(open) {
    navOpen = open;
    if (panel) panel.classList.toggle("is-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    }
    if (iconMenu) iconMenu.hidden = open;
    if (iconClose) iconClose.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setNavOpen(!navOpen);
    });
  }

  if (panel) {
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
  }

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNavOpen(false);
  });

    var frame = document.getElementById("compare-frame");
  var beforeWrap = document.getElementById("compare-before-wrap");
  var beforeImg = document.getElementById("compare-before-img");
  var handle = document.getElementById("compare-handle");

  function setCompareValue(value) {
    value = Math.min(96, Math.max(4, value));
    beforeWrap.style.width = value + "%";
    beforeImg.style.width = (100 / value) * 100 + "%";
    handle.style.left = value + "%";
    frame.setAttribute("aria-valuenow", String(Math.round(value)));
    return value;
  }

  function valueFromClientX(clientX) {
    var rect = frame.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  if (frame && beforeWrap && beforeImg && handle) {
    frame.addEventListener("pointerdown", function (e) {
      frame.setPointerCapture(e.pointerId);
      setCompareValue(valueFromClientX(e.clientX));
    });

    frame.addEventListener("pointermove", function (e) {
      if (!frame.hasPointerCapture(e.pointerId)) return;
      setCompareValue(valueFromClientX(e.clientX));
    });

    frame.addEventListener("keydown", function (e) {
      var current = parseFloat(frame.getAttribute("aria-valuenow") || "52");
      if (e.key === "ArrowLeft") setCompareValue(current - 4);
      if (e.key === "ArrowRight") setCompareValue(current + 4);
    });
  }

    var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  }
})();
