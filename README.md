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
