/* =========================================================
   Maison Économe – Scripts principaux
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. Navigation mobile
     --------------------------------------------------------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");

  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var isOpen = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------------------------------------------------------
     2. Année dans le pied de page
     --------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------------------------------------------------------
     3. Bannière de consentement aux cookies (version simple)
        ---------------------------------------------------------
        IMPORTANT : Ezoic fournit sa propre plateforme de
        consentement (CMP) via les scripts d'en-tête. Pour
        éviter d'avoir deux bannières, passez la constante
        ci-dessous à false si la CMP Ezoic est activée dans
        votre tableau de bord Ezoic.
     --------------------------------------------------------- */
  var ACTIVER_BANNIERE_COOKIES = true;
  var CLE_CONSENTEMENT = "maison_econome_consentement";

  function lireConsentement() {
    try {
      return window.localStorage.getItem(CLE_CONSENTEMENT);
    } catch (e) {
      return null;
    }
  }

  function ecrireConsentement(valeur) {
    try {
      window.localStorage.setItem(CLE_CONSENTEMENT, valeur);
    } catch (e) {
      /* Stockage indisponible : la bannière réapparaîtra. */
    }
  }

  function afficherBanniereCookies() {
    if (!ACTIVER_BANNIERE_COOKIES || lireConsentement()) {
      return;
    }

    var banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Consentement aux cookies");
    banner.innerHTML =
      '<p>Nous utilisons des cookies pour faire fonctionner le site, mesurer son audience et afficher des publicités personnalisées ou non. ' +
      'Vous pouvez accepter, refuser ou consulter notre <a href="cookies.html">politique cookies</a>.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="btn btn-secondary" data-cookie="refuse">Refuser</button>' +
      '<button type="button" class="btn" data-cookie="accept">Tout accepter</button>' +
      "</div>";

    document.body.appendChild(banner);

    banner.addEventListener("click", function (event) {
      var bouton = event.target.closest("[data-cookie]");
      if (!bouton) {
        return;
      }
      var choix = bouton.getAttribute("data-cookie");
      if (choix === "accept") {
        ecrireConsentement("accepte");
      } else {
        ecrireConsentement("refuse");
      }
      banner.remove();

      /* Événement personnalisé : branchez ici votre CMP / votre script
         de mesure d'audience ou d'annonces si nécessaire. */
      document.dispatchEvent(
        new CustomEvent("maison-econome:consentement", { detail: choix })
      );
    });
  }

  afficherBanniereCookies();

  /* ---------------------------------------------------------
     4. Formulaire newsletter (démonstration)
        Remplacez l'action du <form> par celle de votre outil
        (Brevo, MailerLite, Kit, etc.) puis supprimez le bloc
        "demo" ci-dessous.
     --------------------------------------------------------- */
  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      var email = form.querySelector('input[type="email"]');
      if (!email || !email.checkValidity() || !email.value.trim()) {
        return;
      }

      /* Formulaire de démonstration : aucun envoi réel. */
      if (form.getAttribute("action").indexOf("VOTRE_FORMULAIRE") !== -1) {
        event.preventDefault();
        form.innerHTML =
          '<p class="form-success" role="status">Merci ! Votre inscription est bien enregistrée (démonstration). Connectez votre outil d\u2019e-mailing pour recevoir les inscriptions.</p>';
      }
    });
  });

  /* ---------------------------------------------------------
     5. Formulaire de contact (démonstration Formspree)
     --------------------------------------------------------- */
  document.querySelectorAll("form[data-contact]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      var action = form.getAttribute("action") || "";
      if (action.indexOf("VOTRE_ID_FORMSPREE") !== -1) {
        event.preventDefault();
        var msg = form.querySelector(".form-message");
        if (msg) {
          msg.hidden = false;
          msg.textContent =
            "Formulaire de démonstration : remplacez l'action du formulaire par votre propre endpoint (Formspree, Web3Forms, etc.) pour recevoir les messages.";
          msg.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    });
  });
})();
