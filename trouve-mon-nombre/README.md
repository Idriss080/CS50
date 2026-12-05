# Bip

Jeu mobile : trouve le nombre secret de Bip, le robot moqueur, en un minimum d'essais.
Né d'un exercice de boucles en C (voir `prototype/devine.c`, version corrigée).

- **Computer** : seul contre Bip, 3 niveaux (1-50, 1-100, 1-1000), record par niveau.
- **Friends** : 2 joueurs sur un téléphone, 3 manches. Chacun cache un nombre et cherche
  celui de l'autre ; le moins d'essais gagne la manche.
- Français, anglais, chinois (langue du téléphone par défaut).
- Bip commente tes coups (désactivable dans les réglages), sons générés par le code,
  vibrations sur Android, installable sur l'écran d'accueil.

## Lancer
Ouvre `index.html` dans un navigateur. Aucune installation.
En ligne : https://idriss080.github.io/CS50/trouve-mon-nombre/

## Tests
```bash
node tests/jeu.test.js
```

## Organisation du code
| Fichier | Rôle |
|---|---|
| `js/jeu.js` | règles d'une partie : essais, trop petit / trop grand, coups bizarres |
| `js/niveaux.js` | niveaux, titres, meilleurs scores |
| `js/amis.js` | règles du mode Friends : tours, manches, score |
| `js/i18n.js` | tous les textes et les répliques de Bip, en 3 langues |
| `js/bip.js` | dessin de Bip et de ses expressions |
| `js/sons.js` | sons et vibrations |
| `js/partage.js` | message « Tu fais mieux ? » |
| `js/app.js` | relie tout à la page : écrans, clavier, boutons |
| `index.html`, `style.css` | les écrans et leur style |
| `mascotte/` | planches de design (Bip, couleurs, propositions d'interface) |

Règle d'or : seul `app.js` touche à la page. Les autres fichiers de logique
ne font que calculer, ce qui permet de les tester sans navigateur.

## Ajouter une réplique ou une langue
Tout est dans `js/i18n.js`. Les listes entre crochets sont tirées au hasard.
Les tests vérifient que chaque langue a bien toutes les clés.
