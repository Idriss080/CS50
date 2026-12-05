/*
 * ÉTAPE 3 — INTERFACE (le "chef d'orchestre")
 * ===========================================
 * Ce fichier relie les boutons de la page (index.html) à la logique
 * (jeu.js, niveaux.js, partage.js). Il ne contient aucune règle du jeu :
 * il lit ce que tape le joueur, appelle proposer(), et affiche le résultat.
 */

// ---------------------------------------------------------------
// 1. On récupère les éléments HTML dont on aura besoin.
//    document.getElementById("x") trouve la balise qui a id="x".
// ---------------------------------------------------------------
const ecrans = {
  niveaux:  document.getElementById("ecran-niveaux"),
  jeu:      document.getElementById("ecran-jeu"),
  victoire: document.getElementById("ecran-victoire"),
};

const el = {
  badgeNiveau:     document.getElementById("badge-niveau"),
  consigne:        document.getElementById("consigne"),
  indice:          document.getElementById("indice"),
  nbEssais:        document.getElementById("nb-essais"),
  recordJeu:       document.getElementById("record-jeu"),
  formulaire:      document.getElementById("formulaire"),
  saisie:          document.getElementById("saisie"),
  historique:      document.getElementById("historique"),
  titreEmoji:      document.getElementById("titre-emoji"),
  victoireMessage: document.getElementById("victoire-message"),
  victoireTitre:   document.getElementById("victoire-titre"),
  victoireRecord:  document.getElementById("victoire-record"),
  infoPartage:     document.getElementById("info-partage"),
};

// ---------------------------------------------------------------
// 2. L'état de l'application : quel niveau, quelle partie en cours.
// ---------------------------------------------------------------
let niveauActuel = null; // un des objets de NIVEAUX
let partie = null;       // l'objet créé par nouvellePartie()

// Textes et emojis pour chaque indice.
const INDICES = {
  "trop-petit": "📈 Trop petit !",
  "trop-grand": "📉 Trop grand !",
};

// ---------------------------------------------------------------
// 3. Navigation entre les écrans.
// ---------------------------------------------------------------
function afficherEcran(nom) {
  // On cache tous les écrans, puis on montre celui demandé.
  for (const cle in ecrans) {
    ecrans[cle].hidden = (cle !== nom);
  }
}

/** Met à jour le "Record : X" sous chaque carte de niveau. */
function afficherRecordsAccueil() {
  for (const id in NIVEAUX) {
    const record = lireRecord(id);
    const zone = document.querySelector(`[data-record="${id}"]`);
    zone.textContent = record === null ? "Pas encore joué" : `🏆 Record : ${record}`;
  }
}

// ---------------------------------------------------------------
// 4. Démarrer une partie.
// ---------------------------------------------------------------
function demarrerPartie(niveauId) {
  niveauActuel = NIVEAUX[niveauId];
  partie = nouvellePartie(niveauActuel.min, niveauActuel.max);

  // Réinitialise l'affichage.
  el.badgeNiveau.textContent = `${niveauActuel.emoji} ${niveauActuel.nom}`;
  el.consigne.textContent = `J'ai choisi un nombre entre ${niveauActuel.min} et ${niveauActuel.max}.`;
  el.indice.textContent = "🤔 À toi de jouer !";
  el.indice.className = "indice";
  el.nbEssais.textContent = "0";
  el.historique.innerHTML = "";
  el.saisie.value = "";
  el.saisie.min = niveauActuel.min;
  el.saisie.max = niveauActuel.max;

  const record = lireRecord(niveauId);
  el.recordJeu.textContent = record === null ? "" : `· Record : ${record}`;

  afficherEcran("jeu");
  el.saisie.focus(); // le curseur est directement dans le champ
}

// ---------------------------------------------------------------
// 5. Le joueur valide un nombre (clic sur "Valider" ou touche Entrée).
// ---------------------------------------------------------------
function quandLeJoueurPropose(evenement) {
  // Par défaut, un <form> recharge la page quand on le valide.
  // preventDefault() empêche ça : on gère tout nous-mêmes.
  evenement.preventDefault();

  // La saisie est du texte ("42") : on la convertit en nombre (42).
  const nombre = Number(el.saisie.value);
  const resultat = proposer(partie, nombre);

  if (resultat === "invalide") {
    afficherIndice(`⚠️ Entre un nombre entre ${partie.min} et ${partie.max}`, "invalide");
    el.saisie.select();
    return; // on s'arrête là : l'essai n'est pas compté
  }

  // L'essai est compté : on met le compteur à jour.
  el.nbEssais.textContent = partie.essais;
  ajouterHistorique(nombre, resultat);

  if (resultat === "gagne") {
    afficherVictoire();
    return;
  }

  afficherIndice(INDICES[resultat], resultat);
  // On vide le champ pour l'essai suivant.
  el.saisie.value = "";
  el.saisie.focus();
}

/** Affiche l'indice avec une petite animation (relancée à chaque fois). */
function afficherIndice(texte, type) {
  el.indice.textContent = texte;
  el.indice.className = "indice"; // retire l'ancienne classe
  void el.indice.offsetWidth;     // astuce : force le navigateur à relancer l'animation
  el.indice.className = `indice indice-${type} anim`;
}

/** Ajoute l'essai en haut de la liste "42 📈". */
function ajouterHistorique(nombre, resultat) {
  const li = document.createElement("li");
  const fleche = resultat === "trop-petit" ? "📈" : resultat === "trop-grand" ? "📉" : "🎯";
  li.textContent = `${nombre} ${fleche}`;
  li.className = `puce puce-${resultat}`;
  el.historique.prepend(li); // prepend = ajoute au début
}

// ---------------------------------------------------------------
// 6. Écran de victoire.
// ---------------------------------------------------------------
function afficherVictoire() {
  const essais = partie.essais;
  const ancienRecord = lireRecord(niveauActuel.id);
  const nouveauRecord = enregistrerScore(niveauActuel.id, essais);
  const titre = titrePour(essais, niveauActuel);
  const mot = essais === 1 ? "essai" : "essais";

  el.titreEmoji.textContent = titre.emoji;
  el.victoireMessage.textContent = `🔥 Bingo ! C'était ${partie.secret} !`;
  el.victoireTitre.textContent = `Tu as trouvé en ${essais} ${mot} · ${titre.nom}`;

  if (nouveauRecord && ancienRecord !== null) {
    el.victoireRecord.textContent = `🎉 Nouveau record ! (avant : ${ancienRecord})`;
  } else if (nouveauRecord) {
    el.victoireRecord.textContent = `🏆 Premier record sur ${niveauActuel.nom} : ${essais}`;
  } else {
    el.victoireRecord.textContent = `Meilleur score : ${ancienRecord} ${ancienRecord === 1 ? "essai" : "essais"}`;
  }

  el.infoPartage.textContent = "";
  afficherEcran("victoire");
  document.getElementById("btn-rejouer").focus();
}

// ---------------------------------------------------------------
// 7. On branche les boutons sur les fonctions ("écouteurs d'événements").
// ---------------------------------------------------------------
document.querySelectorAll(".carte-niveau").forEach((bouton) => {
  bouton.addEventListener("click", () => demarrerPartie(bouton.dataset.niveau));
});

el.formulaire.addEventListener("submit", quandLeJoueurPropose);

// Rejouer = même niveau, nouveau nombre secret, sans recharger la page.
document.getElementById("btn-rejouer").addEventListener("click", () => {
  demarrerPartie(niveauActuel.id);
});

function retourAccueil() {
  afficherRecordsAccueil();
  afficherEcran("niveaux");
}
document.getElementById("btn-niveaux").addEventListener("click", retourAccueil);
document.getElementById("btn-retour").addEventListener("click", retourAccueil);

document.getElementById("btn-partager").addEventListener("click", async () => {
  const titre = titrePour(partie.essais, niveauActuel);
  const texte = messagePartage(partie.essais, niveauActuel, titre);
  const resultat = await partager(texte);
  const messages = {
    partage: "Merci d'avoir partagé ! 🙌",
    copie:   "Message copié ✅ Colle-le à tes amis !",
    annule:  "",
    echec:   `Copie ce message : ${texte}`,
  };
  el.infoPartage.textContent = messages[resultat];
});

// ---------------------------------------------------------------
// 8. Au chargement de la page : on affiche l'accueil.
// ---------------------------------------------------------------
retourAccueil();
