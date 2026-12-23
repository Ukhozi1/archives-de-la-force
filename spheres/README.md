# Archives des sphères du Conseil Noir

Ces pages s’ouvrent par leur lien direct. Aucun menu, index ou contenu public du site ne les référence. Elles ne se référencent pas entre elles. Le sommaire de chaque page ne contient que ses propres rubriques.

La balise robots demande de ne pas indexer les pages. Ce dispositif n’est pas un contrôle d’accès : toute personne connaissant le lien peut consulter la page et le dépôt reste public.

## Liens à épingler dans Discord

- **Savoirs anciens** : https://ukhozi1.github.io/archives-de-la-force/spheres/savoirs-anciens.html
- **Mystères** : https://ukhozi1.github.io/archives-de-la-force/spheres/mysteres.html
- **Philosophie Sith** : https://ukhozi1.github.io/archives-de-la-force/spheres/philosophie-sith.html
- **Défense de l’Empire** : https://ukhozi1.github.io/archives-de-la-force/spheres/defense-empire.html
- **Offensive militaire** : https://ukhozi1.github.io/archives-de-la-force/spheres/offensive-militaire.html
- **Stratégie militaire** : https://ukhozi1.github.io/archives-de-la-force/spheres/strategie-militaire.html
- **Technologie** : https://ukhozi1.github.io/archives-de-la-force/spheres/technologie.html
- **Sciences biotiques** : https://ukhozi1.github.io/archives-de-la-force/spheres/sciences-biotiques.html
- **Lois et justice** : https://ukhozi1.github.io/archives-de-la-force/spheres/lois-justice.html
- **Renseignement Sith** : https://ukhozi1.github.io/archives-de-la-force/spheres/renseignement-sith.html
- **Expansion et diplomatie** : https://ukhozi1.github.io/archives-de-la-force/spheres/expansion-diplomatie.html
- **Production et logistique** : https://ukhozi1.github.io/archives-de-la-force/spheres/production-logistique.html

## Modifier les contenus

Les onze pages documentaires sont du HTML statique : modifier directement le fichier dans ce dossier. Aucune source bibliographique n’est affichée. Les pages conservent le cadre de la Restauration en 30 AP.TC ; les personnages anciens sont présentés historiquement.

Seule la page Production et logistique charge un script. Les styles propres à ces pages se trouvent dans assets/spheres.css, ceux du reste du site restent inchangés.

## Modifier les routes

Les mouvements sont une illustration RP en boucle et ne lisent aucune donnée du serveur GMod. Les positions sont schématiques. Les relais Aurek et Besh sont des ajouts RP.

Les noms, points, couleurs, cargaisons, chemins SVG et durées d’animation sont dans routes.json. Chaque durée est exprimée en millisecondes d’animation, pas en temps de trajet galactique. Les positions sont exprimées dans le repère SVG 980 × 560. Si un axe est ajouté, retiré ou renommé, mettre aussi à jour les manifestes statiques de production-logistique.html, afin de conserver une lecture sans JavaScript.

Le bouton permet de suspendre et reprendre les mouvements. La préférence système de réduction des animations les suspend au chargement ; une action explicite peut les lancer. L’animation est également suspendue lorsque l’onglet est masqué. En cas d’échec du chargement des routes, les manifestes restent lisibles.
