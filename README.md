# S14 Exercice de révision

Vous terminez l'application web du refuge **Caillou-Câlin**, qui fait adopter des cailloux de compagnie. 
Le code fourni fonctionne en partie : vous devez compléter les `TODO` et corriger quelques bogues. Durée prévue : environ 2 h.
Chaque adoptant possède une étagère qui supporte un poids maximal. Un caillou ne peut être adopté que s'il reste assez de place sur l'étagère.

## Avant de commencer
- Ajouter Boostrap et les fichiers scripts appropriés selon les commentaires dans les fichiers HTML
- Voir demo.gif pour un aperçu de la version terminée et corrigée

## Partie A — Débogage (environ 30 min)
Pour trouver les bogues, vérifier :
- Le chargement des données
- Les badges (disponible et adopté)
- La pagination
- L'adoption d'un caillou
- L'affichage d'un caillou à partir de la page des adoptants et de leurs cailloux

## Partie B — Classes Caillou et Adoptant (environ 30 min)
Compléter les Classes à l'aide des TODO

Dans Caillou, compléter :
- get poidsUtilise
- la manipulation du code postal, avec manipulation d'une expression régulière
- l'adoption
- toJSON

## Partie C — API et appariement (environ 15 min)

Compléter la communication avec l'API dans `js/scripts.js`.
Au chargement des données, relier chaque caillou à son adoptant.

## Partie D — Page des cailloux (environ 45 min)

Note : le tri se fait par l'API et non par JavaScript.
Dans `js/index.js` :
- Terminer la gestion des favoris. Les favoris sont stockés localement.
- Terminer le filtre par tempérament.
- Terminer la pagination
- Terminer l'affichage de la fiche du caillou (Exemple : `index.html?id=9` ouvre la fiche du caillou 9)

## Partie E — Page des adoptants (environ 20 min)

Complétez la création d'un adoptant, y compris l'envoi à l'API. Les champs obligatoires et le format du courriel sont déjà vérifiés par le navigateur.
On devrait pouvoir adopter un caillou avec ce nouvel adoptant.

## Partie F — Bootstrap réactif (environ 15 min)

| TODO | Fichier | Mobile | Dès `sm` | Dès `md` | Dès `lg` |
| --- | --- | --- | --- | --- | --- |
| F1 | `index.html`, liste des cailloux | 1 carte par rangée | 2 cartes | 2 cartes | 3 cartes |
| F2 | `adoptants.html`, liste des adoptants | 1 carte par rangée | 1 carte | 2 cartes | 2 cartes |
| F2 | `adoptants.html`, les deux sections | l'une sous l'autre | l'une sous l'autre | l'une sous l'autre | côte à côte (8 et 4 colonnes) |

# Ressources

## API
https://6b0ff91ec997849d0c513f10.mockapi.io/cailloux
https://6b0ff91ec997849d0c513f10.mockapi.io/adoptants

## Documentation pour le tri et la pagination avec MockAPI
https://github.com/mockapi-io/docs/wiki/Code-examples#pagination

## Données
Les données vous sont fournies pour créer votre propre API, au besoin.


Note : cet exercice a été créé à l'aide de Claude.ai Opus 5.5