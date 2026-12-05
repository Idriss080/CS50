/*
 * ÉTAPE 4 — PARTAGE
 * =================
 * Le levier viral : après une victoire, un bouton génère un message
 * prêt à envoyer ("J'ai trouvé en 4 essais sur Difficile 🔥 Bats-moi !").
 */

/** Construit le texte à partager. */
function messagePartage(essais, niveau, titre) {
  const mot = essais === 1 ? "essai" : "essais"; // 1 essai, 2 essais
  return (
    `J'ai trouvé en ${essais} ${mot} sur ${niveau.nom} ` +
    `(1-${niveau.max}) ${niveau.emoji} ${titre.nom} ${titre.emoji} Bats-moi !`
  );
}

/**
 * Partage le message. Deux méthodes, de la meilleure à la plus simple :
 *  1) navigator.share : ouvre le menu de partage natif du téléphone
 *     (WhatsApp, WeChat, Messenger...). Disponible surtout sur mobile.
 *  2) Sinon, on copie le texte dans le presse-papiers.
 * Renvoie (via une Promise) "partage", "annule", "copie" ou "echec".
 *
 * `async` / `await` : ces opérations prennent du temps (le joueur choisit
 * une app), donc on "attend" leur fin sans bloquer la page.
 */
async function partager(texte) {
  const url = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({ text: texte, url: url });
      return "partage";
    } catch (e) {
      // Le joueur a fermé le menu : ce n'est pas une erreur grave.
      if (e.name === "AbortError") return "annule";
      // Sinon on tente la copie ci-dessous.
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
