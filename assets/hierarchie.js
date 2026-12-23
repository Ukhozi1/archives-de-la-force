// Les noms affichés viennent tous du fichier personnages.json à la racine du site.
(function () {
  "use strict";

  function normaliserConseil(membres) {
    return membres.map(function (membre) {
      // Les listes de noms utilisées avant l'ajout des sphères restent compatibles.
      if (typeof membre === "string") return { nom: membre.trim(), sphere: "" };
      if (!membre || typeof membre !== "object" || Array.isArray(membre)
        || typeof membre.nom !== "string"
        || (membre.sphere !== undefined && typeof membre.sphere !== "string")) {
        throw new Error("Chaque membre du Conseil Noir doit avoir un nom et une sphère sous forme de textes.");
      }
      return { nom: membre.nom.trim(), sphere: (membre.sphere || "").trim() };
    }).filter(function (membre, index, liste) {
      return membre.nom && !liste.slice(0, index).some(function (precedent) {
        return precedent.nom === membre.nom && precedent.sphere === membre.sphere;
      });
    });
  }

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
        if (!Array.isArray(noms)) {
          throw new Error("Les personnages du grade « " + grade + " » doivent être une liste.");
        }
        if (ordre === "sith" && grade === "membreconseilnoir") {
          resultat[ordre][grade] = normaliserConseil(noms);
          return;
        }
        if (noms.some(function (nom) { return typeof nom !== "string"; })) {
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

  function afficherConseil(element, membres) {
    element.textContent = "";
    element.classList.add("personnages-conseil");
    element.setAttribute("role", "list");
    membres.forEach(function (membre) {
      var ligne = document.createElement("span");
      ligne.className = "personnage-conseil";
      ligne.setAttribute("role", "listitem");
      var nom = document.createElement("span");
      nom.className = "personnage-nom";
      nom.textContent = membre.nom;
      var sphere = document.createElement("span");
      sphere.className = "personnage-sphere";
      sphere.textContent = membre.sphere ? "Sphère : " + membre.sphere : "Sphère à renseigner";
      ligne.appendChild(nom);
      ligne.appendChild(sphere);
      element.appendChild(ligne);
    });
  }

  function nomPersonnage(personnage) {
    return typeof personnage === "string" ? personnage : personnage.nom;
  }

  function afficher(data) {
    var ordre = document.body.getAttribute("data-ordre");
    document.querySelectorAll("[data-personnages]").forEach(function (element) {
      var grade = element.getAttribute("data-personnages");
      var noms = data[ordre] && data[ordre][grade];
      if (ordre === "sith" && grade === "membreconseilnoir" && noms && noms.length) {
        afficherConseil(element, noms);
      } else {
        element.textContent = noms && noms.length ? noms.map(nomPersonnage).join(" · ") : "À renseigner";
      }
    });
    document.querySelectorAll("[data-personnage-reference]").forEach(function (element) {
      var reference = element.getAttribute("data-personnage-reference").split(".");
      var noms = data[reference[0]] && data[reference[0]][reference[1]];
      element.textContent = noms && noms.length ? noms.map(nomPersonnage).join(" · ") : "[nom à renseigner]";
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
