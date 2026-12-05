/*
 * ÉTAPE 1 — LOGIQUE DU JEU
 * ========================
 * Ce fichier contient uniquement les règles du jeu, sans rien d'affichage.
 * C'est l'équivalent direct de ton prototype en C :
 *
 *   C (console)                     JavaScript (ici)
 *   ----------------------------    ---------------------------------
 *   int target = 41;           ->   partie.secret = nombreAleatoire(...)
 *   int counter = 0;           ->   partie.essais = 0
 *   scanf("%d", &input);       ->   le joueur tape dans le champ (app.js)
 *   if / else if / else        ->   fonction proposer()
 *   while (input != target)    ->   pas de boucle ! le navigateur appelle
 *                                   proposer() à chaque clic sur "Valider"
 *
 * Pourquoi séparer la logique de l'affichage ? Parce qu'on peut tester
 * les règles sans interface, et changer l'interface sans casser les règles.
 */

/**
 * Renvoie un entier aléatoire entre min et max (les deux inclus).
 * Math.random() donne un nombre à virgule dans [0, 1[.
 * On le multiplie par la taille de la plage, on arrondit vers le bas,
 * puis on décale de min.
 * Exemple avec min=1, max=100 : 0.734 * 100 = 73.4 -> 73 -> 73 + 1 = 74
 */
function nombreAleatoire(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Crée une nouvelle partie. Une "partie" est un simple objet qui
 * regroupe tout l'état du jeu (comme une struct en C).
 */
function nouvellePartie(min, max) {
  return {
    min: min,
    max: max,
    secret: nombreAleatoire(min, max),
    essais: 0,        // le score : nombre d'essais
    historique: [],   // la liste des nombres proposés (pour l'affichage)
    terminee: false,
  };
}

/**
 * Le joueur propose un nombre. Renvoie un "résultat" parmi :
 *   "invalide"   -> pas un nombre entier, ou hors de la plage (non compté)
 *   "trop-petit" -> le secret est plus grand
 *   "trop-grand" -> le secret est plus petit
 *   "gagne"      -> trouvé !
 *
 * IMPORTANT : correction du bug de ton prototype C.
 * En C, `counter++` était fait APRÈS l'affichage de "Bingo", donc une
 * victoire au 1er essai affichait 0. Ici on incrémente le compteur
 * JUSTE APRÈS avoir validé la saisie, AVANT de comparer.
 */
function proposer(partie, nombre) {
  // Une partie finie n'accepte plus d'essais.
  if (partie.terminee) {
    return "gagne";
  }

  // Validation : un entier dans la plage. Une faute de frappe ne coûte
  // pas d'essai au joueur (le jeu est "relax").
  if (!Number.isInteger(nombre) || nombre < partie.min || nombre > partie.max) {
    return "invalide";
  }

  // 1) On compte l'essai tout de suite (c'est la correction du bug).
  partie.essais++;
  partie.historique.push(nombre);

  // 2) Puis on compare, exactement comme ton if / else if / else en C.
  if (nombre < partie.secret) {
    return "trop-petit";
  } else if (nombre > partie.secret) {
    return "trop-grand";
  } else {
    partie.terminee = true;
    return "gagne";
  }
}

/*
 * Rend ces fonctions utilisables depuis Node.js (pour les tests dans
 * tests/jeu.test.js). Dans le navigateur, `module` n'existe pas, donc
 * ce bloc est simplement ignoré.
 */
if (typeof module !== "undefined") {
  module.exports = { nombreAleatoire, nouvellePartie, proposer };
}
