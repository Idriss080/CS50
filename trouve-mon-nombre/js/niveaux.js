/*
 * ÉTAPE 2 — NIVEAUX, TITRES ET MEILLEUR SCORE
 * ===========================================
 */

/*
 * Les niveaux de difficulté.
 * `optimal` = le nombre d'essais qui suffit TOUJOURS si on joue parfaitement
 * (recherche dichotomique : on vise toujours le milieu de ce qui reste).
 * À chaque essai, la plage est coupée en deux, donc :
 *   1-50   -> 6 essais  (2^6  = 64   >= 50)
 *   1-100  -> 7 essais  (2^7  = 128  >= 100)
 *   1-1000 -> 10 essais (2^10 = 1024 >= 1000)
 * On s'en sert pour donner des titres justes selon le niveau.
 */
const NIVEAUX = {
  facile:    { id: "facile",    nom: "Facile",    min: 1, max: 50,   optimal: 6,  emoji: "🌱" },
  moyen:     { id: "moyen",     nom: "Moyen",     min: 1, max: 100,  optimal: 7,  emoji: "⚡" },
  difficile: { id: "difficile", nom: "Difficile", min: 1, max: 1000, optimal: 10, emoji: "🔥" },
};

/**
 * Donne un titre selon le score ET le niveau.
 * Trouver en 5 essais sur 1-1000, c'est exceptionnel ; sur 1-50, c'est
 * normal. Les seuils sont donc calculés à partir de `optimal` :
 *   - Légende : au plus la moitié de l'optimal (il faut de la chance + du talent)
 *   - Malin   : au plus l'optimal (tu as joué comme un pro de la dichotomie)
 *   - sinon   : Persévérant (et c'est très bien aussi !)
 */
function titrePour(essais, niveau) {
  if (essais <= Math.floor(niveau.optimal / 2)) {
    return { nom: "Légende", emoji: "👑" };
  }
  if (essais <= niveau.optimal) {
    return { nom: "Malin", emoji: "🧠" };
  }
  return { nom: "Persévérant", emoji: "😅" };
}

/*
 * MEILLEUR SCORE (stockage local)
 * -------------------------------
 * localStorage est un petit "carnet" du navigateur : on y range du texte
 * sous une clé, et il reste là même après avoir fermé l'onglet.
 * Une clé par niveau : "tmn-record-facile", "tmn-record-moyen", ...
 *
 * On entoure chaque accès d'un try/catch car localStorage peut être
 * bloqué (navigation privée sur certains téléphones). Dans ce cas, le jeu
 * marche quand même, il ne retient juste pas le record.
 */
const PREFIXE_CLE = "tmn-record-";

/** Renvoie le record du niveau (un nombre), ou null s'il n'y en a pas. */
function lireRecord(niveauId) {
  try {
    const texte = localStorage.getItem(PREFIXE_CLE + niveauId);
    const valeur = parseInt(texte, 10); // "4" -> 4, null -> NaN
    return Number.isNaN(valeur) ? null : valeur;
  } catch (e) {
    return null;
  }
}

/**
 * Enregistre le score s'il bat le record (moins d'essais = mieux).
 * Renvoie true si c'est un nouveau record.
 */
function enregistrerScore(niveauId, essais) {
  const record = lireRecord(niveauId);
  if (record !== null && essais >= record) {
    return false; // pas mieux que l'ancien record
  }
  try {
    localStorage.setItem(PREFIXE_CLE + niveauId, String(essais));
  } catch (e) {
    // stockage indisponible : on ignore, le jeu continue
  }
  return true;
}

if (typeof module !== "undefined") {
  module.exports = { NIVEAUX, titrePour, lireRecord, enregistrerScore };
}
