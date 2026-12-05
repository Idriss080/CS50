/*
 * NIVEAUX, TITRES ET MEILLEUR SCORE
 * =================================
 * Les noms affichés ("Facile", "Easy", "简单") sont dans i18n.js :
 * ici on ne garde que des identifiants et des nombres.
 */

/*
 * `optimal` = essais qui suffisent toujours avec la meilleure stratégie.
 * (tests/jeu.test.js vérifie que c'est égal à essaisOptimaux(min, max))
 */
const NIVEAUX = {
  facile:    { id: "facile",    min: 1, max: 50,   optimal: 6 },
  moyen:     { id: "moyen",     min: 1, max: 100,  optimal: 7 },
  difficile: { id: "difficile", min: 1, max: 1000, optimal: 10 },
};

/**
 * Titre selon le score ET la taille de la plage. Renvoie une clé de
 * traduction : "legende", "malin" ou "perseverant".
 *   - Légende     : au plus la moitié de l'optimal
 *   - Malin       : au plus l'optimal
 *   - Persévérant : au-delà
 */
function titrePour(essais, optimal) {
  if (essais <= Math.floor(optimal / 2)) return "legende";
  if (essais <= optimal) return "malin";
  return "perseverant";
}

/*
 * MEILLEUR SCORE, mémorisé dans le navigateur (localStorage).
 * try/catch : le stockage peut être bloqué (navigation privée) ;
 * le jeu marche quand même, il ne retient juste pas le record.
 */
const PREFIXE_CLE = "bip-record-";

/** Record du niveau (un nombre), ou null s'il n'y en a pas. */
function lireRecord(niveauId) {
  try {
    const valeur = parseInt(localStorage.getItem(PREFIXE_CLE + niveauId), 10);
    return Number.isNaN(valeur) ? null : valeur;
  } catch (e) {
    return null;
  }
}

/** Enregistre le score s'il bat le record. Renvoie true si nouveau record. */
function enregistrerScore(niveauId, essais) {
  const record = lireRecord(niveauId);
  if (record !== null && essais >= record) return false;
  try {
    localStorage.setItem(PREFIXE_CLE + niveauId, String(essais));
  } catch (e) {
    // stockage indisponible : on ignore
  }
  return true;
}

if (typeof module !== "undefined") {
  module.exports = { NIVEAUX, titrePour, lireRecord, enregistrerScore };
}
