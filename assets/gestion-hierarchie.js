(function () {
  "use strict";
  var formulaire = document.getElementById("gestion-personnages");
  if (!formulaire) return;
  var champs = Array.prototype.slice.call(formulaire.querySelectorAll("[data-grade]"));
  var contenu = document.getElementById("gestion-contenu");
  var statut = document.getElementById("gestion-statut");
  var telecharger = document.getElementById("telecharger-personnages");
  var importer = document.getElementById("importer-personnages");
  var ordre = document.getElementById("gestion-ordre");
  var modification = false;
  var sourcePubliee;

  function message(texte, erreur) {
    statut.textContent = texte;
    statut.classList.toggle("gestion-erreur", !!erreur);
  }

  function verifier(data) {
    data = window.ArchivesHierarchie.normaliser(data);
    ["jedi", "sith"].forEach(function (faction) {
      var attendus = champs.filter(function (champ) { return champ.getAttribute("data-faction") === faction; });
      if (Object.keys(data[faction]).length !== attendus.length) {
        throw new Error("Le fichier doit contenir les " + attendus.length + " grades de l’ordre " + faction + ".");
      }
      attendus.forEach(function (champ) {
        var grade = champ.getAttribute("data-grade");
        var noms = data[faction][grade];
        if (!Array.isArray(noms)) throw new Error("Le grade « " + grade + " » est absent.");
        if (champ.hasAttribute("data-single") && noms.length > 1) {
          throw new Error("Le grade « " + grade + " » n’accepte qu’un personnage.");
        }
      });
    });
    return data;
  }

  function remplir(data) {
    champs.forEach(function (champ) {
      champ.value = data[champ.getAttribute("data-faction")][champ.getAttribute("data-grade")].join("\n");
    });
  }

  function lire() {
    var data = { jedi: {}, sith: {} };
    champs.forEach(function (champ) {
      data[champ.getAttribute("data-faction")][champ.getAttribute("data-grade")] = champ.value.split(/\r?\n/);
    });
    return verifier(data);
  }

  ordre.addEventListener("change", function () {
    document.querySelectorAll("[data-gestion-ordre]").forEach(function (section) {
      section.hidden = section.getAttribute("data-gestion-ordre") !== ordre.value;
    });
  });

  formulaire.addEventListener("submit", function (event) { event.preventDefault(); });
  formulaire.addEventListener("input", function () {
    modification = true;
    message("Modifications en cours. Télécharge le fichier, puis publie-le sur GitHub pour mettre le site à jour.");
  });
  window.addEventListener("beforeunload", function (event) {
    if (modification) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  telecharger.addEventListener("click", function () {
    var data;
    try { data = lire(); } catch (error) { message(error.message, true); return; }
    telecharger.disabled = true;
    message("Vérification des noms publiés avant le téléchargement…");
    // Éviter qu’un formulaire resté ouvert écrase une mise à jour publiée entre-temps.
    window.ArchivesHierarchie.charger().then(verifier).then(function (actuel) {
      if (JSON.stringify(actuel) !== sourcePubliee) {
        throw new Error("Les noms publiés ont changé depuis l’ouverture de ce formulaire. Conserve tes modifications, puis recharge la page pour repartir de la version actuelle.");
      }
      var texte = JSON.stringify(data, null, 2) + "\n";
      var blob = new Blob([texte], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var lien = document.createElement("a");
      lien.href = url;
      lien.download = "personnages.json";
      document.body.appendChild(lien);
      lien.click();
      lien.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      modification = JSON.stringify(lire()) !== JSON.stringify(data);
      message(modification
        ? "Fichier téléchargé, mais des noms ont changé pendant sa préparation. Télécharge à nouveau pour inclure ces dernières modifications."
        : "Fichier prêt. Clique sur « 2. Publier sur GitHub », dépose personnages.json à la racine du dépôt, puis valide « Commit changes ». Les noms en ligne restent inchangés jusqu’à cette publication.");
    }).catch(function (error) {
      message(error.message, true);
    }).then(function () { telecharger.disabled = false; });
  });

  importer.addEventListener("change", function () {
    var fichier = importer.files[0];
    if (!fichier) return;
    var lecteur = new FileReader();
    lecteur.onload = function () {
      try {
        var data = verifier(JSON.parse(lecteur.result));
        remplir(data);
        modification = true;
        message("Fichier chargé dans le formulaire. Vérifie les noms, puis télécharge et publie le fichier sur GitHub.");
      } catch (error) { message("Import impossible : " + error.message, true); }
      importer.value = "";
    };
    lecteur.onerror = function () { message("Impossible de lire ce fichier.", true); importer.value = ""; };
    lecteur.readAsText(fichier);
  });

  window.ArchivesHierarchie.charger().then(verifier).then(function (data) {
    sourcePubliee = JSON.stringify(data);
    remplir(data);
    contenu.disabled = false;
    telecharger.disabled = false;
    importer.disabled = false;
    message("Noms publiés chargés. Choisis l’ordre Jedi ou Sith pour commencer.");
  }).catch(function (error) {
    message(error.message + " Recharge la page ou utilise le lien de modification directe sur GitHub.", true);
  });
})();
