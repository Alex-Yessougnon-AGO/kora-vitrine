/* ==========================================================================
   KORA — initialisation générale : coordonnées configurables, année
   ========================================================================== */

(function () {
  "use strict";

  var cfg = window.KORA_CONFIG || {};
  var placeholder = cfg.placeholderText || "À compléter";

  function nonEmpty(value) {
    return typeof value === "string" && value.trim() !== "";
  }

  var contactValues = {
    whatsapp: {
      text: nonEmpty(cfg.whatsappDisplay) ? cfg.whatsappDisplay : nonEmpty(cfg.whatsappNumber) ? "+" + cfg.whatsappNumber : "",
      href: function () {
        return "";
      }
    },
    phone: {
      text: nonEmpty(cfg.phoneDisplay) ? cfg.phoneDisplay : nonEmpty(cfg.phone) ? cfg.phone : "",
      href: function (value) {
        return "tel:" + value.replace(/[^+\d]/g, "");
      }
    },
    email: {
      text: nonEmpty(cfg.email) ? cfg.email : "",
      href: function (value) {
        return "mailto:" + value;
      }
    },
    address: {
      text: nonEmpty(cfg.address) ? cfg.address : "",
      href: function () {
        return "";
      }
    },
    hours: {
      text: nonEmpty(cfg.hours) ? cfg.hours : "",
      href: function () {
        return "";
      }
    }
  };

  Array.prototype.forEach.call(document.querySelectorAll("[data-contact]"), function (el) {
    var key = el.getAttribute("data-contact");
    var config = contactValues[key];
    if (!config) {
      return;
    }

    if (!config.text) {
      el.textContent = placeholder;
      return;
    }

    el.textContent = config.text;
    el.classList.remove("placeholder");

    /* Le lien WhatsApp est configuré par whatsapp.js : ne pas l'écraser ici. */
    if (el.tagName === "A" && key !== "whatsapp") {
      var href = config.href(config.text);
      if (href) {
        el.href = href;
        el.removeAttribute("aria-disabled");
        el.removeAttribute("data-contact-fallback");
      } else {
        el.removeAttribute("href");
        el.setAttribute("role", "text");
        el.removeAttribute("aria-disabled");
        el.style.textDecoration = "none";
      }
    }
  });

  /* Les liens de contact sans valeur ne doivent pas simuler un appel. */
  Array.prototype.forEach.call(document.querySelectorAll("a[data-contact][aria-disabled='true']"), function (el) {
    if (el.getAttribute("aria-disabled") === "true") {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        if (window.KoraWA && typeof window.KoraWA.showToast === "function") {
          window.KoraWA.showToast(
            "Cette coordonnée n'est pas encore renseignée. Utilisez le formulaire ou WhatsApp pour préparer votre demande."
          );
        }
      });
    }
  });

  var yearEls = document.querySelectorAll("[data-year]");
  Array.prototype.forEach.call(yearEls, function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
