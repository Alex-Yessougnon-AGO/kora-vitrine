/* ==========================================================================
   KORA — FAQ : accordéon accessible, une seule réponse ouverte à la fois
   ========================================================================== */

(function () {
  "use strict";

  var groups = document.querySelectorAll("[data-faq]");

  Array.prototype.forEach.call(groups, function (group) {
    var triggers = Array.prototype.slice.call(group.querySelectorAll(".faq__trigger"));

    triggers.forEach(function (trigger) {
      var panelId = trigger.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      if (!panel) {
        return;
      }

      function close(btn, target) {
        btn.setAttribute("aria-expanded", "false");
        target.hidden = true;
      }

      function open(btn, target) {
        /* Fermer les autres réponses pour garder une lecture nette. */
        triggers.forEach(function (other) {
          if (other !== btn) {
            var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
            if (otherPanel) {
              close(other, otherPanel);
            }
          }
        });
        btn.setAttribute("aria-expanded", "true");
        target.hidden = false;
      }

      /* État initial : tout est replié, mais le contenu reste présent dans
         le HTML pour les lecteurs d'écran et les moteurs de recherche. */
      trigger.setAttribute("aria-expanded", "false");
      panel.hidden = true;

      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        if (expanded) {
          close(trigger, panel);
        } else {
          open(trigger, panel);
        }
      });
    });
  });
})();
