/* ==========================================================================
   KORA — navigation : tiroir mobile accessible, en-tête au défilement
   ========================================================================== */

(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var scrim = document.querySelector("[data-nav-scrim]");
  var label = document.querySelector("[data-nav-label]");
  var desktop = window.matchMedia("(min-width: 1080px)");
  var isOpen = false;

  if (!header || !toggle || !nav) {
    return;
  }

  function focusableItems() {
    var items = [toggle];
    var navItems = nav.querySelectorAll("a[href], button:not([disabled])");
    Array.prototype.forEach.call(navItems, function (item) {
      items.push(item);
    });
    return items;
  }

  function setOpen(next, options) {
    var settings = options || {};
    isOpen = Boolean(next);

    toggle.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    if (label) {
      label.textContent = isOpen ? "Fermer" : "Menu";
    }
    if (scrim) {
      scrim.hidden = !isOpen;
    }

    if (isOpen) {
      var firstLink = nav.querySelector("a[href]");
      if (firstLink) {
        firstLink.focus();
      }
    } else if (settings.restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen);
  });

  if (scrim) {
    scrim.addEventListener("click", function () {
      setOpen(false, { restoreFocus: true });
    });
  }

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a[href]") && isOpen) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!isOpen) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false, { restoreFocus: true });
      return;
    }

    if (event.key === "Tab") {
      var items = focusableItems();
      var first = items[0];
      var last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  function handleBreakpoint(event) {
    if (event.matches && isOpen) {
      setOpen(false);
    }
  }

  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", handleBreakpoint);
  } else if (typeof desktop.addListener === "function") {
    desktop.addListener(handleBreakpoint);
  }

  var ticking = false;

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateHeader();
})();
