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

Écris un nom entre guillemets pour un grade à une place. Pour un grade collectif, ajoute plusieurs noms séparés par des virgules. Garde les crochets et les virgules JSON. Une liste vide `[]` affiche « À renseigner » ; elle ne signifie pas que le grade est vacant.

Le nom dans `sith.empereur` est également repris dans le serment et les traditions Sith. Les titres des grades, commandes, PV, Force et paies restent définis dans les pages d’origine.

Le site charge les noms depuis `personnages.json`. La modification de ce fichier sur GitHub nécessite les droits d’écriture sur le dépôt.
