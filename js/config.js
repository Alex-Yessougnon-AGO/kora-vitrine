/* ==========================================================================
   KORA — configuration centrale
   --------------------------------------------------------------------------
   C'EST LE SEUL FICHIER À MODIFIER POUR VOS COORDONNÉES.
   Les valeurs vides restent affichées « À compléter » : aucun faux numéro
   n'est utilisé et aucun appel WhatsApp n'est envoyé tant que le numéro
   professionnel n'est pas renseigné.

   whatsappNumber : chiffres uniquement, format international sans « + ».
                    Exemple : "22901XXXXXXXX" (à adapter à votre numéro réel).
   whatsappDisplay: le numéro tel que vous souhaitez l'afficher.
   phone / phoneDisplay, email, address, hours : facultatifs.
   ========================================================================== */

(function () {
  "use strict";

  window.KORA_CONFIG = {
    brandName: "KORA",
    whatsappNumber: "",          // Ex. : "22901XXXXXXXX" — à renseigner avant mise en ligne
    whatsappDisplay: "",         // Ex. : "+229 01 XX XX XX XX"
    phone: "",                   // Ex. : "+229 01 XX XX XX XX"
    phoneDisplay: "",
    email: "",                   // Ex. : "contact@votre-domaine.bj"
    address: "",                 // Ex. : "Quartier, Cotonou, Bénin"
    hours: "",                   // Ex. : "Lundi–Samedi : 08h–19h"
    placeholderText: "À compléter",
    siteUrl: "https://kora-electricite.example"
  };
})();
