# Trouve mon nombre 🎯

Jeu web mobile-first : trouve le nombre secret en un minimum d'essais.
Né d'un exercice de boucles en C (voir `prototype/devine.c`, version corrigée).

## Lancer le jeu
Ouvre `index.html` dans un navigateur. Pas d'installation ni de serveur.
Pour le partager par lien : publie le dossier sur GitHub Pages, Netlify ou Vercel (gratuits).

## Lancer les tests
```bash
node tests/jeu.test.js
```

## Organisation du code (dans l'ordre des étapes)
| Étape | Fichier | Rôle |
|---|---|---|
| 1. Logique | `js/jeu.js` | nombre aléatoire, essais, trop petit / trop grand |
| 2. Niveaux & records | `js/niveaux.js` | les 3 niveaux, titres, meilleur score (localStorage) |
| 3. Interface | `index.html`, `style.css`, `js/app.js` | les 3 écrans et les boutons |
| 4. Partage | `js/partage.js` | message « Bats-moi ! » (partage natif ou copie) |

Règle d'or : `jeu.js` et `niveaux.js` ne touchent jamais à la page ;
seul `app.js` lit/écrit le HTML. C'est ce qui rend la logique testable.

## Choix faits pendant le développement
- **Le bug du compteur est corrigé** : l'essai est compté juste après la saisie.
- **Une saisie invalide (hors plage, vide, décimale) ne coûte pas d'essai.**
- **Les titres dépendent du niveau** : 7 essais sur 1-100 est un très bon score
  (c'est le maximum avec la stratégie parfaite), alors que 3 sur 1-1000 est quasi
  impossible. Seuils : Légende ≤ moitié de l'optimal, Malin ≤ optimal, sinon Persévérant.
