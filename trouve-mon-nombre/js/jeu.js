/*
 * LOGIQUE DU JEU (aucun affichage ici)
 * ====================================
 * C'est l'équivalent de ton prototype en C :
 *
 *   C (console)                     JavaScript (ici)
 *   ----------------------------    ---------------------------------
 *   int target = 41;           ->   partie.secret = nombreAleatoire(...)
 *   int counter = 0;           ->   partie.essais = 0
 *   scanf("%d", &input);       ->   le joueur tape sur le clavier (app.js)
 *   if / else if / else        ->   fonction proposer()
 *   while (input != target)    ->   pas de boucle ! le navigateur appelle
 *                                   proposer() à chaque appui sur "Valider"
 *
 * Séparer la logique de l'affichage permet de tester les règles sans
 * interface (voir tests/jeu.test.js).
 */

/** Entier aléatoire entre min et max (inclus). */
function nombreAleatoire(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Nombre d'essais qui suffit TOUJOURS avec la meilleure stratégie
 * (viser le milieu à chaque fois = recherche dichotomique).
 * Pour n nombres possibles : partie entière de log2(n), plus 1.
 *   1-50 -> 6   ·   1-100 -> 7   ·   1-1000 -> 10
 */
function essaisOptimaux(min, max) {
  return Math.floor(Math.log2(max - min + 1)) + 1;
}

/** Crée une nouvelle partie (comme une struct en C). */
function nouvellePartie(min, max) {
  return {
    min: min,
    max: max,
    secret: nombreAleatoire(min, max),
    essais: 0,        // le score
    historique: [],   // les nombres proposés
    bas: min,         // ce que le joueur SAIT déjà : le secret est >= bas
    haut: max,        //                               et <= haut
    terminee: false,
  };
}

/**
 * À appeler AVANT proposer() : repère les coups "bizarres" pour que Bip
 * puisse se moquer. Renvoie null si le coup est normal, sinon :
 *   { type: "repete" }                      -> nombre déjà proposé
 *   { type: "illogique", sens: "trop-petit" } -> on lui avait dit "trop petit"
 *                                              et il propose encore plus bas
 *   { type: "illogique", sens: "trop-grand" } -> l'inverse
 */
function analyserEssai(partie, nombre) {
  if (partie.historique.includes(nombre)) {
    return { type: "repete" };
  }
  if (nombre < partie.bas) {
    return { type: "illogique", sens: "trop-petit" };
  }
  if (nombre > partie.haut) {
    return { type: "illogique", sens: "trop-grand" };
  }
  return null;
}

/** Vrai si l'essai est très loin du secret (plus de 35 % de la plage). */
function estLoin(partie, nombre) {
  return Math.abs(nombre - partie.secret) > (partie.max - partie.min) * 0.35;
}

/**
 * Le joueur propose un nombre. Renvoie :
 *   "invalide"   -> pas un entier ou hors plage (l'essai n'est PAS compté)
 *   "trop-petit" -> le secret est plus grand
 *   "trop-grand" -> le secret est plus petit
 *   "gagne"      -> trouvé !
 *
 * Correction du bug du prototype C : le compteur est incrémenté JUSTE
 * APRÈS la saisie, AVANT la comparaison (en C, counter++ était trop tard).
 */
function proposer(partie, nombre) {
  if (partie.terminee) {
    return "gagne";
  }
  if (!Number.isInteger(nombre) || nombre < partie.min || nombre > partie.max) {
    return "invalide";
  }

  partie.essais++;
  partie.historique.push(nombre);

  if (nombre < partie.secret) {
    // Le joueur sait maintenant que le secret est au-dessus de ce nombre.
    partie.bas = Math.max(partie.bas, nombre + 1);
    return "trop-petit";
  } else if (nombre > partie.secret) {
    partie.haut = Math.min(partie.haut, nombre - 1);
    return "trop-grand";
  } else {
    partie.terminee = true;
    return "gagne";
  }
}

if (typeof module !== "undefined") {
  module.exports = { nombreAleatoire, essaisOptimaux, nouvellePartie, analyserEssai, estLoin, proposer };
}
