/* ==========================================================================
   KORA — galerie : filtres accessibles + visionneuse clavier
   ========================================================================== */

(function () {
  "use strict";

  var grid = document.querySelector("[data-gallery]");
  if (!grid) {
    return;
  }

  var items = Array.prototype.slice.call(grid.querySelectorAll("[data-gallery-item]"));
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var countEl = document.querySelector("[data-gallery-count]");
  var emptyEl = document.querySelector("[data-gallery-empty]");
  var dialog = document.getElementById("lightbox");
  var currentFilter = "tous";
  var visibleItems = items.slice();
  var currentIndex = 0;
  var lastTrigger = null;

  function updateCount() {
    if (countEl) {
      countEl.textContent =
        visibleItems.length + (visibleItems.length > 1 ? " visuels indicatifs" : " visuel indicatif");
    }
    if (emptyEl) {
      emptyEl.hidden = visibleItems.length !== 0;
    }
  }

  function applyFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === filter));
    });

    visibleItems = [];
    items.forEach(function (item) {
      var show = filter === "tous" || item.getAttribute("data-category") === filter;
      item.hidden = !show;
      if (show) {
        visibleItems.push(item);
      }
    });

    updateCount();
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter") || "tous");
    });
  });

  applyFilter(currentFilter);

  if (!dialog) {
    return;
  }

  var imageEl = dialog.querySelector("[data-lightbox-image]");
  var catEl = dialog.querySelector("[data-lightbox-category]");
  var titleEl = dialog.querySelector("[data-lightbox-title]");
  var descEl = dialog.querySelector("[data-lightbox-description]");
  var counterEl = dialog.querySelector("[data-lightbox-counter]");
  var prevBtn = dialog.querySelector("[data-lightbox-prev]");
  var nextBtn = dialog.querySelector("[data-lightbox-next]");
  var closeBtn = dialog.querySelector("[data-lightbox-close]");

  function supportsDialog() {
    return typeof dialog.showModal === "function";
  }

  function renderLightbox() {
    var item = visibleItems[currentIndex];
    if (!item) {
      return;
    }
    var img = item.querySelector("img");
    var source = img ? img.getAttribute("data-full") || img.currentSrc || img.src : "";
    var srcset = img ? img.getAttribute("data-full-srcset") || "" : "";

    imageEl.src = source;
    if (srcset) {
      imageEl.srcset = srcset;
    } else {
      imageEl.removeAttribute("srcset");
    }
    imageEl.alt = img ? img.alt : "";
    catEl.textContent = (item.getAttribute("data-category-label") || "Illustration") + " — visuel indicatif";
    titleEl.textContent = item.getAttribute("data-title") || "";
    descEl.textContent = item.getAttribute("data-description") || "";
    counterEl.textContent =
      String(currentIndex + 1).padStart(2, "0") + " / " + String(visibleItems.length).padStart(2, "0");

    var multiple = visibleItems.length > 1;
    prevBtn.hidden = !multiple;
    nextBtn.hidden = !multiple;
  }

  function step(direction) {
    if (visibleItems.length < 2) {
      return;
    }
    currentIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length;
    renderLightbox();
  }

  function openLightbox(item, trigger) {
    var index = visibleItems.indexOf(item);
    if (index === -1) {
      return;
    }
    currentIndex = index;
    lastTrigger = trigger || null;
    renderLightbox();

    if (supportsDialog()) {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("lightbox-open");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    if (supportsDialog() && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      finishClose();
    }
  }

  function finishClose() {
    document.body.classList.remove("lightbox-open");
    imageEl.removeAttribute("src");
    imageEl.removeAttribute("srcset");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  items.forEach(function (item) {
    var trigger = item.querySelector("[data-lightbox-open]");
    if (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(item, trigger);
      });
    }
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", function () {
    step(-1);
  });
  nextBtn.addEventListener("click", function () {
    step(1);
  });

  /* Clic sur le fond uniquement (pas sur l'image ou les boutons). */
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      closeLightbox();
    }
  });

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    closeLightbox();
  });

  if ("close" in dialog) {
    dialog.addEventListener("close", finishClose);
  } else {
    /* Repli pour les navigateurs sans <dialog> natif. */
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!dialog.open) {
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });
})();
