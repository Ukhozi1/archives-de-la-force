# Archives de la Force — Axis Community

## Modifier les personnages affichés

Les noms se modifient uniquement dans le dépôt GitHub. Le site public affiche les personnages et ne propose aucune page ni aucun bouton de gestion.

1. Ouvre [personnages.json sur GitHub](https://github.com/Ukhozi1/archives-de-la-force/blob/main/personnages.json).
2. Clique sur le crayon **Edit this file**, avec un compte autorisé à modifier le dépôt.
3. Remplace les noms dans la partie `jedi` ou `sith`, sous la clé du grade concerné.
4. Clique sur **Commit changes** et valide sur `main`. Si tu utilises une branche ou une pull request, fusionne-la dans `main`.
5. Attends la fin du déploiement GitHub Pages, puis actualise le site.

Toutes les clés correspondent aux commandes des métiers, sans le `/`. Exemple pour les Jedi :

```json
"grandmaitre": ["Nom du Grand Maître"],
"membreconseiljedi": ["Premier membre", "Deuxième membre"]
```

Écris un nom entre guillemets pour un grade à une place. Pour un grade collectif, ajoute plusieurs noms séparés par des virgules. Le Conseil Noir utilise des objets avec un nom et une sphère, comme expliqué ci-dessous. Garde les crochets et les virgules JSON. Une liste vide `[]` affiche « À renseigner » ; elle ne signifie pas que le grade est vacant.

Les grades **Maître Jedi** (`jedi.maitrejedi`) et **Seigneur Noir** (`sith.seigneurnoir`) acceptent plusieurs personnages : ajoute tous leurs noms dans la liste correspondante, séparés par des virgules. Ils ne sont pas limités à une place.

Le nom dans `sith.empereur` est également repris dans le serment et les traditions Sith. Les titres des grades, commandes, PV, Force et paies restent définis dans les pages d’origine.

Le site charge les noms depuis `personnages.json`. La modification de ce fichier sur GitHub nécessite les droits d’écriture sur le dépôt.

### Associer une sphère à un membre du Conseil Noir

Dans `sith.membreconseilnoir`, renseigne pour chaque personnage un objet avec les champs `nom` et `sphere` :

```json
"membreconseilnoir": [
  {
    "nom": "Nom du premier membre",
    "sphere": "Savoirs anciens"
  },
  {
    "nom": "Nom du deuxième membre",
    "sphere": "Défense de l’Empire"
  }
]
```

La hiérarchie affiche chaque membre sur une ligne, avec sa sphère juste en dessous. Les noms ci-dessus sont des exemples : renseigne les véritables titulaires dans `personnages.json`. Le modèle vide `{ "nom": "", "sphere": "" }` n’affiche aucun personnage. Ajoute un objet par membre, séparé du précédent par une virgule. Pour supprimer tous les membres affichés, utilise `[]`.

Les douze sphères déjà décrites sur la page Sith sont :

- Savoirs anciens
- Mystères
- Philosophie Sith
- Défense de l’Empire
- Offensive militaire
- Stratégie militaire
- Technologie
- Sciences biotiques
- Production et logistique
- Lois et justice
- Renseignement Sith
- Expansion et diplomatie

Le champ `sphere` reste un texte libre pour employer les appellations retenues sur le serveur. Une sphère vide est affichée comme « Sphère à renseigner ». Les anciens membres écrits sous forme de simples noms restent lisibles ; convertis-les en objets pour leur associer une sphère. Les autres grades conservent leurs listes de noms habituelles.

La modification des noms et des sphères se fait uniquement sur GitHub ; aucune interface de gestion n’est publiée sur le site.


## Cadre galactique du RP

Le lore est publié dans [Histoire galactique et lore](histoire.html#ere-restauration). Le présent du RP est fixé à **30 AP.TC**, soit **3 623 avant la bataille de Yavin**, dans une chronologie alternative inspirée de SWTOR.

Le récit retient la mort d’Acina sur Iokath, la succession de Vowrawn, puis l’accession d’**Aegon Vhagar** et la restauration des douze sièges du Conseil Noir. L’Ordre Jedi est réunifié ; Coruscant et Dromund Kaas demeurent les centres de commandement. La reconquête récente de Tython et Korriban explique l’installation progressive des premiers détachements.

La réforme d’Acina en cinq sièges est un événement passé. Les archives anciennes et les sources SWTOR fournissent le contexte historique ; le récit de l’ère de la Restauration définit le présent joué sur Axis.


## Informations légales

Les pages mentions-legales.html et confidentialite.html sont accessibles depuis le pied de toutes les pages. Leurs textes et les coordonnées de l’éditeur se modifient dans ces deux fichiers. Mettre à jour leur date après toute modification de fond.

Les pages des sphères restent hors navigation : les pages légales ne contiennent aucun lien vers elles. Le code du site ne contient ni traceur publicitaire ni outil de mesure d’audience. L’hébergement GitHub Pages peut traiter des données techniques indépendamment du code des pages. Toute nouvelle intégration externe ou collecte doit être réexaminée avant de modifier cette information.
