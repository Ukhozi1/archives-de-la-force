# Archives de la Force — Axis Community

## Modifier les noms dans les hiérarchies Jedi et Sith

Ouvre **gestion-hierarchie.html** sur le site, ou clique sur **Modifier les noms des personnages** dans la hiérarchie Jedi ou Sith.

1. Choisis l’ordre Jedi ou Sith et remplace les noms sous les grades concernés.
2. Pour les grades collectifs, écris **un nom par ligne**. Pour un grade à une place, renseigne un seul personnage. Laisse vide pour afficher « À renseigner ».
3. Clique sur **1. Télécharger personnages.json**. Ce fichier contient les deux ordres, y compris les grades que tu n’as pas modifiés.
4. Clique sur **2. Publier sur GitHub**, connecte-toi au compte autorisé à modifier ce dépôt et dépose le fichier **personnages.json** à la racine. Conserve exactement ce nom de fichier : si ton navigateur a ajouté « (1) », renomme-le avant de le déposer.
5. Valide **Commit changes** sur `main`. Si tu passes par une branche ou une pull request, fusionne-la dans `main` pour publier. Attends la fin du déploiement GitHub Pages, puis actualise les hiérarchies.

Le formulaire prépare les changements ; il ne publie pas directement sur le site. Aucun mot de passe ni jeton GitHub n’est demandé par cette page. Les permissions du dépôt GitHub déterminent qui peut publier. Aucun nom n’est enregistré dans le navigateur : télécharge le fichier pour conserver un brouillon ; tu pourras le recharger avec l’option d’import.

### Modification directe, dans un seul fichier

Tu peux aussi modifier [personnages.json](personnages.json) directement avec le crayon de GitHub. Les clés sont les commandes des métiers, sans `/`. Par exemple :

```json
"grandmaitre": ["Nom du Grand Maître"],
"membreconseiljedi": ["Premier membre", "Deuxième membre"]
```

Garde les guillemets, les crochets et les virgules JSON. Une liste vide `[]` signifie qu’aucun nom n’est renseigné ; elle n’affirme pas que le grade est vacant.

Le titulaire `sith.empereur` alimente aussi le nom cité dans le serment et les traditions Sith. Les titres des grades, commandes, PV, Force et paies restent définis dans les pages d’origine.

Les noms non fournis sont laissés vides. **Aegon Vahgar**, déjà cité comme Empereur dans les textes du site, est conservé.

### Vérifier en local

Sers le dossier avec un serveur HTTP, par exemple `python3 -m http.server 8000`, puis ouvre `http://localhost:8000/gestion-hierarchie.html`. L’ouverture directe en `file://` ne permet pas toujours de charger le fichier JSON.
