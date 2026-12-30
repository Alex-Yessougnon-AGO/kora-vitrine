/* ==========================================================================
   KORA — formulaire de demande de devis
   Le formulaire n'envoie et n'enregistre rien : il valide les champs puis
   prépare un message WhatsApp. Aucun backend, aucun stockage local.
   ========================================================================== */

(function () {
  "use strict";

  var form = document.getElementById("devis-form");
  if (!form) {
    return;
  }

  var statusEl = document.getElementById("form-status");
  var photoInput = document.getElementById("photo");
  var photoNote = document.getElementById("photo-note");
  var attempted = false;

  var fields = {
    nom: document.getElementById("nom"),
    telephone: document.getElementById("telephone"),
    commune: document.getElementById("commune"),
    prestation: document.getElementById("prestation"),
    description: document.getElementById("description")
  };

  function errorElement(name) {
    return document.getElementById("erreur-" + name);
  }

  function setError(name, message) {
    var field = fields[name];
    var error = errorElement(name);
    if (!field || !error) {
      return;
    }
    if (message) {
      field.setAttribute("aria-invalid", "true");
      error.textContent = message;
    } else {
      field.removeAttribute("aria-invalid");
      error.textContent = "";
    }
  }

  function validators() {
    var phoneDigits = fields.telephone.value.replace(/\D/g, "");
    var phoneShape = /^\+?[0-9 ().-]+$/.test(fields.telephone.value.trim());
    var description = fields.description.value.trim();

    return {
      nom: fields.nom.value.trim().length >= 2 ? "" : "Indiquez votre nom (2 caractères minimum).",
      telephone:
        phoneShape && phoneDigits.length >= 8 && phoneDigits.length <= 15
          ? ""
          : "Entrez un numéro valide, par exemple +229 01 XX XX XX XX (8 à 15 chiffres).",
      commune: fields.commune.value ? "" : "Choisissez votre commune.",
      prestation: fields.prestation.value ? "" : "Choisissez le type de prestation.",
      description:
        description.length < 10
          ? "Décrivez votre besoin en 10 caractères minimum."
          : description.length > 700
            ? "La description ne doit pas dépasser 700 caractères."
            : ""
    };
  }

  function validateAll() {
    var errors = validators();
    var firstInvalid = null;
    var count = 0;

    Object.keys(errors).forEach(function (name) {
      setError(name, errors[name]);
      if (errors[name]) {
        count += 1;
        if (!firstInvalid) {
          firstInvalid = fields[name];
        }
      }
    });

    return { valid: count === 0, firstInvalid: firstInvalid, count: count };
  }

  function clearStatus() {
    statusEl.textContent = "";
    statusEl.className = "form-status";
  }

  function showStatus(type, text, link) {
    clearStatus();
    statusEl.classList.add(type === "error" ? "form-status--error" : "form-status--success");
    statusEl.setAttribute("role", type === "error" ? "alert" : "status");
    statusEl.appendChild(document.createTextNode(text));
    if (link) {
      statusEl.appendChild(document.createTextNode(" "));
      var anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = link.label;
      statusEl.appendChild(anchor);
      statusEl.appendChild(document.createTextNode("."));
    }
  }

  function describePhoto() {
    if (!photoNote || !photoInput) {
      return;
    }
    var file = photoInput.files && photoInput.files[0];
    if (!file) {
      photoNote.textContent = "";
      return;
    }
    var sizeMo = (file.size / (1024 * 1024)).toFixed(1).replace(".", ",");
    photoNote.textContent =
      "Photo sélectionnée : " + file.name + " (" + sizeMo + " Mo). Elle n'est pas jointe automatiquement : envoyez-la dans WhatsApp après l'ouverture de la conversation.";
    if (file.size > 10 * 1024 * 1024) {
      photoNote.textContent += " Fichier volumineux : préférez une image plus légère.";
    }
  }

  if (photoInput) {
    photoInput.addEventListener("change", describePhoto);
  }

  Object.keys(fields).forEach(function (name) {
    var field = fields[name];
    if (!field) {
      return;
    }

    field.addEventListener("input", function () {
      if (attempted) {
        var errors = validators();
        setError(name, errors[name]);
      }
      if (statusEl.getAttribute("role") === "alert") {
        clearStatus();
      }
    });

    field.addEventListener("blur", function () {
      if (attempted) {
        var errors = validators();
        setError(name, errors[name]);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    attempted = true;

    var result = validateAll();
    if (!result.valid) {
      showStatus(
        "error",
        "Votre demande n'a pas été envoyée. Corrigez " +
          (result.count > 1 ? "les " + result.count + " champs signalés" : "le champ signalé") +
          " ci-dessous."
      );
      if (result.firstInvalid) {
        result.firstInvalid.focus();
      }
      return;
    }

    var wa = window.KoraWA;
    if (!wa || !wa.isConfigured()) {
      showStatus(
        "error",
        "Votre demande n'a pas été envoyée : le numéro WhatsApp professionnel n'est pas encore renseigné. Aucune donnée n'a été enregistrée par ce site."
      );
      statusEl.focus();
      return;
    }

    var message = wa.buildMessage({
      name: fields.nom.value.trim(),
      phone: fields.telephone.value.trim(),
      commune: fields.commune.options[fields.commune.selectedIndex].text,
      service: fields.prestation.options[fields.prestation.selectedIndex].text,
      description: fields.description.value.trim()
    });
    var url = wa.buildUrl(message);

    showStatus(
      "success",
      "Votre message est prêt. WhatsApp s'ouvre dans un nouvel onglet : vérifiez le texte, ajoutez votre photo si besoin, puis appuyez sur Envoyer. Rien n'est transmis tant que vous n'envoyez pas le message.",
      { href: url, label: "Ouvrir la conversation WhatsApp" }
    );

    window.open(url, "_blank", "noopener,noreferrer");
    statusEl.focus();
  });
})();
