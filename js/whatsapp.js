/* ==========================================================================
   KORA — WhatsApp Click to Chat
   Construit les liens wa.me et les messages préremplis, sans backend.
   ========================================================================== */

(function () {
  "use strict";

  var cfg = window.KORA_CONFIG || {};

  function digits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function isConfigured() {
    var number = digits(cfg.whatsappNumber);
    return number.length >= 8 && number.length <= 15 && !/^0+$/.test(number);
  }

  function buildMessage(options) {
    var data = options || {};
    var service = data.service || "Renseignement général";
    var commune = data.commune || "À préciser";
    var description = data.description || "Je souhaite échanger sur mon besoin.";
    var lines = [
      "Bonjour, je viens de consulter votre site KORA.",
      "",
      "Je souhaite obtenir des renseignements concernant vos prestations.",
      "Type de besoin : " + service,
      "Commune : " + commune,
      "Description : " + description
    ];

    if (data.name) {
      lines.push("Nom : " + data.name);
    }
    if (data.phone) {
      lines.push("Téléphone : " + data.phone);
    }

    lines.push(
      "",
      "Pouvez-vous me renseigner sur les modalités d'intervention et le devis ?",
      "",
      "Merci."
    );

    return lines.join("\n");
  }

  function buildUrl(message) {
    if (!isConfigured()) {
      return "";
    }
    return "https://wa.me/" + digits(cfg.whatsappNumber) + "?text=" + encodeURIComponent(message);
  }

  /* Message d'information discret, réutilisé par les liens et le formulaire. */
  var toastTimer = null;

  function showToast(message) {
    var toast = document.querySelector("[data-toast]");
    if (!toast) {
      return;
    }
    var text = toast.querySelector("[data-toast-text]");
    if (text) {
      text.textContent = message;
    }
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 7000);
  }

  function hideToast() {
    var toast = document.querySelector("[data-toast]");
    if (toast) {
      toast.hidden = true;
    }
    window.clearTimeout(toastTimer);
  }

  function messageForLink(link) {
    var service = link.getAttribute("data-service") || "Renseignement général";
    var commune = link.getAttribute("data-commune") || "À préciser";
    var description = link.getAttribute("data-description");

    if (!description) {
      if (service === "Vérification de zone d'intervention") {
        description = "Je souhaite savoir si ma commune fait partie de vos zones d'intervention.";
      } else if (service !== "Renseignement général") {
        description = "Je souhaite obtenir un devis pour cette prestation.";
      } else {
        description = "Je souhaite échanger sur mon besoin.";
      }
    }

    return buildMessage({
      service: service,
      commune: commune,
      description: description
    });
  }

  function enhanceLinks() {
    var links = document.querySelectorAll("[data-whatsapp]");

    Array.prototype.forEach.call(links, function (link) {
      if (link.getAttribute("data-wa-ready") === "true") {
        return;
      }
      link.setAttribute("data-wa-ready", "true");

      if (!isConfigured()) {
        link.setAttribute("data-wa-state", "unconfigured");
        /* Le lien de secours reste utile sans JavaScript ; avec JavaScript,
           on explique clairement que le numéro n'est pas encore renseigné. */
        link.addEventListener("click", function (event) {
          event.preventDefault();
          showToast(
            "Le numéro WhatsApp professionnel n'est pas encore renseigné. La conversation ne peut pas s'ouvrir pour le moment."
          );
        });
        return;
      }

      link.setAttribute("data-wa-state", "ready");
      link.href = buildUrl(messageForLink(link));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function hideToastOnLoad() {
    var toast = document.querySelector("[data-toast]");
    if (!toast) {
      return;
    }
    var close = toast.querySelector("[data-toast-close]");
    if (close) {
      close.addEventListener("click", hideToast);
    }
  }

  window.KoraWA = {
    isConfigured: isConfigured,
    buildMessage: buildMessage,
    buildUrl: buildUrl,
    showToast: showToast,
    hideToast: hideToast,
    enhanceLinks: enhanceLinks
  };

  /* Les scripts sont chargés avec defer : le DOM est déjà analysé. */
  hideToastOnLoad();
  enhanceLinks();
})();
