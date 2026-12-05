/*
 * MODE FRIENDS (logique seulement)
 * ================================
 * Deux joueurs, un seul téléphone. Une manche se joue en 2 tours :
 *   tour 0 : le Joueur 1 cache un nombre, le Joueur 2 le cherche
 *   tour 1 : le Joueur 2 cache un nombre, le Joueur 1 le cherche
 * Celui qui a trouvé en MOINS d'essais gagne la manche (égalité possible).
 * Le match se joue en 3 manches ; il s'arrête dès qu'un joueur en a
 * gagné 2, car l'autre ne peut plus le rattraper.
 */

const MANCHES = 3;
const MANCHES_POUR_GAGNER = 2;

function nouveauMatch(min, max) {
  return {
    min: min,
    max: max,
    manche: 1,          // numéro de la manche en cours (1, 2 ou 3)
    tour: 0,            // 0 ou 1 (voir plus haut)
    scores: [0, 0],     // manches gagnées par Joueur 1 et Joueur 2
    essais: [null, null], // essais de chaque joueur dans la manche en cours
  };
}

/** Le joueur qui cache son nombre pendant ce tour (1 ou 2). */
function cacheur(match) {
  return match.tour === 0 ? 1 : 2;
}

/** Le joueur qui cherche pendant ce tour (1 ou 2). */
function chercheur(match) {
  return match.tour === 0 ? 2 : 1;
}

/**
 * Le chercheur a trouvé en `essais` essais.
 * Renvoie "tour-suivant" (l'autre joueur doit encore chercher)
 * ou "fin-manche" (les deux ont joué).
 */
function finirRecherche(match, essais) {
  match.essais[chercheur(match) - 1] = essais;
  if (match.tour === 0) {
    match.tour = 1;
    return "tour-suivant";
  }
  return "fin-manche";
}

/**
 * Termine la manche : compte le point et prépare la suivante.
 * Renvoie { gagnant: 1 | 2 | 0 (égalité), essais: [j1, j2] }.
 */
function terminerManche(match) {
  const [a, b] = match.essais;
  let gagnant = 0;
  if (a < b) gagnant = 1;
  if (b < a) gagnant = 2;
  if (gagnant !== 0) match.scores[gagnant - 1]++;

  match.manche++;
  match.tour = 0;
  match.essais = [null, null];
  return { gagnant: gagnant, essais: [a, b] };
}

/** Le match est-il fini ? */
function matchTermine(match) {
  const [s1, s2] = match.scores;
  return s1 >= MANCHES_POUR_GAGNER || s2 >= MANCHES_POUR_GAGNER || match.manche > MANCHES;
}

/** Gagnant du match : 1, 2, ou 0 en cas d'égalité. */
function gagnantMatch(match) {
  const [s1, s2] = match.scores;
  if (s1 > s2) return 1;
  if (s2 > s1) return 2;
  return 0;
}

if (typeof module !== "undefined") {
  module.exports = { MANCHES, nouveauMatch, cacheur, chercheur, finirRecherche, terminerManche, matchTermine, gagnantMatch };
}
