// Les noms affichés viennent tous du fichier personnages.json à la racine du site.
(function () {
  "use strict";

  function normaliser(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Le fichier doit contenir les deux ordres Jedi et Sith.");
    }
    var resultat = { jedi: {}, sith: {} };
    ["jedi", "sith"].forEach(function (ordre) {
      var grades = data[ordre];
      if (!grades || typeof grades !== "object" || Array.isArray(grades)) {
        throw new Error("L’ordre « " + ordre + " » est absent ou invalide.");
      }
      Object.keys(grades).forEach(function (grade) {
        var noms = grades[grade];
        if (!Array.isArray(noms) || noms.some(function (nom) { return typeof nom !== "string"; })) {
          throw new Error("Les noms du grade « " + grade + " » doivent être une liste de textes.");
        }
        resultat[ordre][grade] = noms.map(function (nom) { return nom.trim(); })
          .filter(function (nom, index, liste) { return nom && liste.indexOf(nom) === index; });
      });
    });
    return resultat;
  }

  function charger() {
    return fetch("personnages.json", { cache: "no-cache" }).then(function (response) {
      if (!response.ok) throw new Error("Impossible de charger les noms publiés (" + response.status + ").");
      return response.json();
    }).then(normaliser);
  }

  function afficher(data) {
    var ordre = document.body.getAttribute("data-ordre");
    document.querySelectorAll("[data-personnages]").forEach(function (element) {
      var noms = data[ordre] && data[ordre][element.getAttribute("data-personnages")];
      element.textContent = noms && noms.length ? noms.join(" · ") : "À renseigner";
    });
    document.querySelectorAll("[data-personnage-reference]").forEach(function (element) {
      var reference = element.getAttribute("data-personnage-reference").split(".");
      var noms = data[reference[0]] && data[reference[0]][reference[1]];
      element.textContent = noms && noms.length ? noms.join(" · ") : "[nom à renseigner]";
    });
  }

  window.ArchivesHierarchie = { charger: charger, normaliser: normaliser };
  if (document.querySelector("[data-personnages], [data-personnage-reference]")) {
    charger().then(afficher).catch(function () {
      // Ne pas laisser un ancien nom visible comme s’il était encore à jour.
      document.querySelectorAll("[data-personnages], [data-personnage-reference]").forEach(function (element) {
        element.textContent = "Noms temporairement indisponibles";
      });
    });
  }
})();
