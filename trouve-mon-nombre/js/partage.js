/*
 * PARTAGE DU SCORE
 * ================
 * Le levier viral : après une victoire, un bouton envoie un message
 * de défi. 1) menu de partage du téléphone (WhatsApp, WeChat...)
 *           2) sinon, copie dans le presse-papiers.
 */

/** Construit le message dans la langue du joueur. */
function messagePartage(essais, niveauId, max, titreCle) {
  return t("partage.message", {
    essais: nbEssais(essais),
    niveau: t("niveau." + niveauId),
    max: max,
    titre: t("titre." + titreCle),
  });
}

/**
 * Partage le texte. Renvoie "partage", "annule", "copie" ou "echec".
 * `async` / `await` : on attend la fin de l'action sans bloquer la page.
 */
async function partager(texte) {
  // L'adresse de la page d'accueil du jeu (sans le "#..." éventuel).
  const url = window.location.href.split("#")[0];

  if (navigator.share) {
    try {
      await navigator.share({ text: texte, url: url });
      return "partage";
    } catch (e) {
      if (e.name === "AbortError") return "annule"; // menu fermé
    }
  }
  try {
    await navigator.clipboard.writeText(texte + " " + url);
    return "copie";
  } catch (e) {
    return "echec";
  }
}

if (typeof module !== "undefined") {
  module.exports = { messagePartage };
}
