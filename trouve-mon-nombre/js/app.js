/*
 * APP — le chef d'orchestre
 * =========================
 * Relie la page (index.html) aux règles (jeu.js, amis.js, niveaux.js),
 * à Bip (bip.js), aux sons (sons.js) et aux traductions (i18n.js).
 * Aucune règle du jeu ici : on lit ce que fait le joueur, on appelle
 * les fonctions de logique, et on affiche le résultat.
 *
 * Sommaire :
 *   1. Réglages du joueur (langue, son, commentaires piquants)
 *   2. Outils (navigation entre écrans, Bip qui parle...)
 *   3. Clavier intégré
 *   4. Accueil et niveaux
 *   5. Partie (Computer et Friends)
 *   6. Victoire Computer et partage
 *   7. Mode Friends
 *   8. Fenêtre des réglages
 *   9. Branchement des boutons et démarrage
 */

const $ = (id) => document.getElementById(id);

/* ============================================================
 * 1. RÉGLAGES DU JOUEUR (mémorisés dans le navigateur)
 * ============================================================ */
const prefs = { langue: langue, son: true, piquant: true };

function chargerPrefs() {
  try {
    const sauvegarde = JSON.parse(localStorage.getItem("bip-prefs"));
    if (sauvegarde) Object.assign(prefs, sauvegarde);
  } catch (e) { /* rien de sauvegardé, ou stockage bloqué */ }
  if (!LANGUES.includes(prefs.langue)) prefs.langue = langueParDefaut();
  langue = prefs.langue;   // variable de i18n.js
  Sons.actif = prefs.son;
}

function sauverPrefs() {
  try { localStorage.setItem("bip-prefs", JSON.stringify(prefs)); } catch (e) { /* ignoré */ }
}

/* ============================================================
 * 2. ÉTAT DE L'APP ET OUTILS
 * ============================================================ */
let ecranActif = "accueil";
let niveauChoisi = "moyen";   // niveau sélectionné en mode Computer
let mode = "computer";        // "computer" ou "amis"
let partie = null;            // partie en cours (voir jeu.js)
let saisie = "";              // ce que le joueur tape pendant la partie
let dernierEssai = null;      // dernier nombre validé (affiché en gris)
let dernierResultat = null;   // pour le message de partage

let plageAmis = 100;          // mode Friends : 50, 100 ou 1000
let match = null;             // match en cours (voir amis.js)
let saisieCache = "";         // nombre secret en cours de saisie
let secretAmis = null;        // nombre caché, en attente du chercheur
let actionMessage = null;     // que faire au clic sur le bouton de l'écran message
let actionMessage2 = null;

/** Affiche un écran (et cache tous les autres), avec une petite animation. */
function afficherEcran(nom) {
  document.querySelectorAll(".ecran").forEach((e) => {
    e.hidden = e.id !== "e-" + nom;
    e.classList.remove("entree");
  });
  const ecran = $("e-" + nom);
  void ecran.offsetWidth; // relance l'animation
  ecran.classList.add("entree");
  ecranActif = nom;
  window.scrollTo(0, 0);
}

/** Clé de réplique : version piquante ("bip.") ou douce ("doux."). */
function cle(categorie) {
  return (prefs.piquant ? "bip." : "doux.") + categorie;
}

/** Bip change d'expression et dit quelque chose dans sa bulle. */
function direBip(expression, texte) {
  afficherBip($("jeu-bip"), expression);
  const bulle = $("jeu-bulle");
  bulle.textContent = texte;
  bulle.classList.remove("anime");
  void bulle.offsetWidth;
  bulle.classList.add("anime");
}

/** Fait trembler un élément (saisie refusée). */
function secouer(el) {
  el.classList.remove("secoue");
  void el.offsetWidth;
  el.classList.add("secoue");
}

const FLECHE_HAUT = `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
const FLECHE_BAS = `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>`;

/** Met à jour tous les textes (après un changement de langue). */
function appliquerLangue() {
  appliquerTraductions();
  document.querySelectorAll("[data-t-joueur]").forEach((el) => {
    el.textContent = t("amis.joueur", { n: el.dataset.tJoueur });
  });
  document.querySelectorAll(".code-langue").forEach((el) => {
    el.textContent = langue === "zh" ? "中文" : langue.toUpperCase();
  });
  rafraichirAccueil();
  rafraichirNiveaux();
  if (partie && ecranActif === "jeu") majInfosJeu();
}

/** Icône du son barrée ou non. */
function majIconeSon() {
  document.body.classList.toggle("son-coupe", !prefs.son);
}

/* ============================================================
 * 3. CLAVIER INTÉGRÉ
 * Le clavier du téléphone cacherait la moitié de l'écran :
 * on dessine donc notre propre pavé numérique.
 * ============================================================ */
const ICONE_EFFACER = `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12z"/><path d="M17 9l-5 5M12 9l5 5"/></svg>`;
const ICONE_OK = `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>`;

function construireClaviers() {
  const touches = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "effacer", "0", "ok"];
  document.querySelectorAll("[data-clavier]").forEach((clavier) => {
    clavier.innerHTML = touches.map((k) => {
      if (k === "effacer") return `<button class="touche" data-touche="effacer" aria-label="⌫">${ICONE_EFFACER}</button>`;
      if (k === "ok") return `<button class="touche touche-ok" data-touche="ok" aria-label="OK">${ICONE_OK}</button>`;
      return `<button class="touche" data-touche="${k}">${k}</button>`;
    }).join("");

    clavier.addEventListener("click", (evenement) => {
      const touche = evenement.target.closest("[data-touche]");
      if (touche) appuyer(clavier.dataset.clavier, touche.dataset.touche);
    });
  });
}

/** Ajoute ou efface un chiffre, sans dépasser le nombre de chiffres du max. */
function modifierSaisie(texte, touche, max) {
  if (touche === "effacer") return texte.slice(0, -1);
  if (texte.length >= String(max).length) return texte; // trop de chiffres
  if (texte === "" && touche === "0") return texte;      // pas de 0 au début
  return texte + touche;
}

/** Une touche a été appuyée sur le clavier "jeu" ou "cache". */
function appuyer(cible, touche) {
  if (touche !== "ok") Sons.jouer("touche");

  if (cible === "jeu") {
    if (touche === "ok") return validerEssai();
    saisie = modifierSaisie(saisie, touche, partie.max);
    majAfficheurJeu();
  } else if (cible === "cache") {
    if (touche === "ok") return validerCache();
    saisieCache = modifierSaisie(saisieCache, touche, match.max);
    $("cache-saisie").textContent = "•".repeat(saisieCache.length);
    $("cache-erreur").textContent = "";
  }
}

/** Le vrai clavier marche aussi (ordinateur) : chiffres, Retour, Entrée. */
function gererClavierPhysique(evenement) {
  if (!$("reglages").hidden) return;
  const cible = ecranActif === "jeu" ? "jeu" : ecranActif === "amis-cache" ? "cache" : null;
  if (!cible) return;
  if (/^[0-9]$/.test(evenement.key)) appuyer(cible, evenement.key);
  else if (evenement.key === "Backspace") appuyer(cible, "effacer");
  else if (evenement.key === "Enter") { evenement.preventDefault(); appuyer(cible, "ok"); }
}

/* ============================================================
 * 4. ACCUEIL ET NIVEAUX
 * ============================================================ */
function allerAccueil() {
  rafraichirAccueil();
  afficherEcran("accueil");
  afficherBip($("accueil-bip"), "neutre");
}

/** "Meilleur score" : le record du niveau le plus difficile déjà joué. */
function rafraichirAccueil() {
  let texte = t("accueil.aucun");
  for (const id of ["difficile", "moyen", "facile"]) {
    const record = lireRecord(id);
    if (record !== null) {
      texte = t("accueil.meilleurValeur", { essais: nbEssais(record), niveau: t("niveau." + id) });
      break;
    }
  }
  $("accueil-meilleur").textContent = texte;
}

function rafraichirNiveaux() {
  document.querySelectorAll(".carte-niveau").forEach((carte) => {
    const id = carte.dataset.niveau;
    carte.classList.toggle("actif", id === niveauChoisi);
    const record = lireRecord(id);
    carte.querySelector(".record").textContent =
      record === null ? t("niveaux.jamais") : t("niveaux.record", { essais: nbEssais(record) });
  });
}

function afficherNiveaux() {
  rafraichirNiveaux();
  afficherEcran("niveaux");
}

/* ============================================================
 * 5. PARTIE (commune aux modes Computer et Friends)
 * ============================================================ */
function demarrerComputer() {
  mode = "computer";
  const niveau = NIVEAUX[niveauChoisi];
  partie = nouvellePartie(niveau.min, niveau.max);
  preparerEcranJeu();
  direBip("neutre", tAlea(cle("debut")));
}

/** Remet l'écran de jeu à zéro et l'affiche. */
function preparerEcranJeu() {
  saisie = "";
  dernierEssai = null;
  $("jeu-historique").innerHTML = "";
  $("jeu-indice").hidden = true;
  majAfficheurJeu();
  majInfosJeu();
  afficherEcran("jeu");
}

/** Les pastilles du haut : niveau (ou manche) et numéro d'essai. */
function majInfosJeu() {
  $("jeu-contexte").textContent = mode === "computer"
    ? t("niveau." + niveauChoisi) + " · 1–" + partie.max
    : t("amis.manche", { n: match.manche });
  $("jeu-essai").textContent = t("jeu.essai", { n: partie.essais + 1 });
}

/** Le grand nombre : ce que le joueur tape, sinon son dernier essai en gris. */
function majAfficheurJeu() {
  const el = $("jeu-saisie");
  if (saisie !== "") {
    el.textContent = saisie;
    el.style.color = "";
  } else {
    el.textContent = dernierEssai === null ? "" : dernierEssai;
    el.style.color = "#b5b0c7";
  }
}

function afficherIndice(classe, html) {
  const tag = $("jeu-indice");
  tag.hidden = false;
  tag.className = "tag " + classe;
  tag.innerHTML = html;
  tag.classList.remove("anime");
  void tag.offsetWidth;
  tag.classList.add("anime");
}

/** Le joueur appuie sur OK : c'est ici que tout se joue. */
function validerEssai() {
  if (saisie === "") {
    secouer($("jeu-afficheur"));
    Sons.jouer("invalide");
    return;
  }

  const nombre = Number(saisie);
  // On analyse AVANT proposer() (qui modifie l'historique).
  const remarque = analyserEssai(partie, nombre);
  const loin = estLoin(partie, nombre);
  const resultat = proposer(partie, nombre);
  saisie = "";

  if (resultat === "invalide") {
    secouer($("jeu-afficheur"));
    afficherIndice("tag-rouge", t("jeu.invalide", { min: partie.min, max: partie.max }));
    Sons.jouer("invalide");
    Sons.vibrer(60);
    majAfficheurJeu();
    return;
  }

  dernierEssai = nombre;
  majAfficheurJeu();
  ajouterHistorique(nombre, resultat);

  if (resultat === "gagne") {
    Sons.jouer("victoire");
    Sons.vibrer([30, 60, 30]);
    if (mode === "computer") afficherVictoireComputer();
    else finRechercheAmis();
    return;
  }

  // Indice : trop petit / trop grand
  if (resultat === "trop-petit") afficherIndice("tag-bleu", FLECHE_HAUT + t("jeu.tropPetit"));
  else afficherIndice("tag-orange", FLECHE_BAS + t("jeu.tropGrand"));
  majInfosJeu();

  // Réaction de Bip (du plus vexant au plus banal)
  const optimal = essaisOptimaux(partie.min, partie.max);
  const tropLong = partie.essais > optimal + 2 && (partie.essais - optimal) % 3 === 0;
  let expression = "neutre";
  let texte;

  if (prefs.piquant && remarque && remarque.type === "repete") {
    expression = "bug";
    texte = tAlea("bip.repete", { n: nombre });
  } else if (prefs.piquant && remarque && remarque.type === "illogique") {
    expression = "bug";
    texte = tAlea("bip.illogique", { sens: t("sens." + remarque.sens) });
  } else if (prefs.piquant && loin) {
    expression = "moqueur";
    // la blague dépend du sens : trop bas ("sous-sol") ou trop haut ("Lune")
    texte = tAlea(resultat === "trop-petit" ? "bip.loin-petit" : "bip.loin-grand", { n: nombre });
  } else if (prefs.piquant && tropLong) {
    expression = "ennui";
    texte = tAlea("bip.lent");
  } else {
    expression = prefs.piquant && Math.random() < 0.4 ? "moqueur" : "neutre";
    texte = tAlea(cle(resultat));
  }

  Sons.jouer(expression === "bug" ? "bug" : resultat);
  Sons.vibrer(20);
  direBip(expression, texte);
}

/** Ajoute "42 ↑" au début de la liste des essais. */
function ajouterHistorique(nombre, resultat) {
  const li = document.createElement("li");
  li.textContent = nombre + (resultat === "trop-petit" ? " ↑" : resultat === "trop-grand" ? " ↓" : " ✓");
  $("jeu-historique").prepend(li);
}

function quitterJeu() {
  if (mode === "computer") afficherNiveaux();
  else allerAccueil();
}

/* ============================================================
 * 6. VICTOIRE (Computer) ET PARTAGE
 * ============================================================ */
function afficherVictoireComputer() {
  const niveau = NIVEAUX[niveauChoisi];
  const essais = partie.essais;
  const ancienRecord = lireRecord(niveau.id);
  const nouveauRecord = enregistrerScore(niveau.id, essais);
  const titreCle = titrePour(essais, niveau.optimal);
  dernierResultat = { essais: essais, titreCle: titreCle };

  // Bip soupçonne la triche si c'est trop rapide, s'endort si c'est trop long.
  let expression = "fete";
  let categorie = "gagne";
  if (titreCle === "legende") { expression = "soupcon"; categorie = "gagneVite"; }
  else if (essais > niveau.optimal + 2) { categorie = "gagneLent"; }

  $("victoire-titre").textContent = t("victoire.titre", { essais: nbEssais(essais) });
  $("victoire-etait").textContent = t("victoire.etait", { n: partie.secret });
  $("victoire-nom-titre").textContent = t("titre." + titreCle);
  $("victoire-record").textContent = nbEssais(lireRecord(niveau.id));
  $("victoire-commentaire").textContent = "« " + (prefs.piquant ? tAlea("bip." + categorie) : tAlea("doux.gagne")) + " »";
  $("victoire-nouveau").hidden = !(nouveauRecord && ancienRecord !== null);
  $("victoire-info").textContent = "";

  afficherEcran("victoire");
  afficherBip($("victoire-bip"), expression);
}

async function partagerScore() {
  const niveau = NIVEAUX[niveauChoisi];
  const texte = messagePartage(dernierResultat.essais, niveau.id, niveau.max, dernierResultat.titreCle);
  const resultat = await partager(texte);
  const messages = {
    partage: t("partage.merci"),
    copie: t("partage.copie"),
    annule: "",
    echec: t("partage.echec", { texte: texte }),
  };
  $("victoire-info").textContent = messages[resultat];
}

/* ============================================================
 * 7. MODE FRIENDS
 * ============================================================ */
function afficherChoixPlage() {
  document.querySelectorAll("[data-plage]").forEach((b) => {
    const choisi = Number(b.dataset.plage) === plageAmis;
    b.classList.toggle("on", choisi);
    b.setAttribute("aria-checked", choisi);
  });
  afficherEcran("amis-plage");
}

function lancerMatch() {
  match = nouveauMatch(1, plageAmis);
  montrerCache();
}

/** Écran où un joueur tape son nombre secret (affiché en points). */
function montrerCache() {
  saisieCache = "";
  $("cache-saisie").textContent = "";
  $("cache-erreur").textContent = "";
  $("cache-manche").textContent = t("amis.manche", { n: match.manche });
  $("cache-score-1").textContent = match.scores[0];
  $("cache-score-2").textContent = match.scores[1];
  $("cache-titre").textContent = t("amis.cacheTitre", { n: cacheur(match) });
  $("cache-aide").textContent = t("amis.cacheAide", { m: chercheur(match) });
  afficherEcran("amis-cache");
}

function validerCache() {
  const nombre = Number(saisieCache);
  if (saisieCache === "" || nombre < match.min || nombre > match.max) {
    secouer($("cache-afficheur"));
    $("cache-erreur").textContent = t("jeu.invalide", { min: match.min, max: match.max });
    Sons.jouer("invalide");
    return;
  }
  secretAmis = nombre;
  saisieCache = "";
  $("cache-saisie").textContent = "";
  Sons.jouer("valide");

  const joueur = chercheur(match);
  montrerMessage({
    expression: "cache",
    titre: t("amis.passeTitre", { n: joueur }),
    texte: t("amis.passeDesc", { n: joueur }),
    score: false,
    bouton: t("amis.pret"),
    action: demarrerRechercheAmis,
  });
}

function demarrerRechercheAmis() {
  mode = "amis";
  partie = nouvellePartie(match.min, match.max);
  partie.secret = secretAmis; // le nombre choisi par l'autre joueur
  secretAmis = null;
  preparerEcranJeu();
  direBip("neutre", tAlea(cle("debutAmis"), { n: chercheur(match) }));
}

/** Le chercheur vient de trouver. */
function finRechercheAmis() {
  const joueur = chercheur(match);
  const essais = partie.essais;
  const etape = finirRecherche(match, essais);

  if (etape === "tour-suivant") {
    montrerMessage({
      expression: "fete",
      titre: t("amis.trouve", { n: joueur, essais: nbEssais(essais) }),
      texte: t("amis.auTour", { n: cacheur(match) }),
      score: true,
      bouton: t("amis.continuer"),
      action: montrerCache,
    });
    return;
  }

  // Les deux joueurs ont cherché : on compare.
  const manche = terminerManche(match);
  const fini = matchTermine(match);
  montrerMessage({
    expression: manche.gagnant ? "fete" : "soupcon",
    titre: manche.gagnant ? t("amis.mancheGagnee", { n: manche.gagnant }) : t("amis.mancheNulle"),
    texte: t("amis.detail", { a: nbEssais(manche.essais[0]), b: nbEssais(manche.essais[1]) }),
    score: true,
    bouton: fini ? t("amis.voirResultat") : t("amis.suivante"),
    action: fini ? montrerFinMatch : montrerCache,
  });
}

function montrerFinMatch() {
  const gagnant = gagnantMatch(match);
  Sons.jouer("victoire");
  montrerMessage({
    expression: "fete",
    titre: gagnant ? t("amis.finGagnant", { n: gagnant }) : t("amis.finNulle"),
    texte: "",
    score: true,
    bouton: t("amis.revanche"),
    action: lancerMatch,
    bouton2: t("accueil"),
    action2: allerAccueil,
  });
}

/** Écran générique du mode Friends : Bip, un titre, un texte, un ou deux boutons. */
function montrerMessage(o) {
  $("message-titre").textContent = o.titre;
  $("message-texte").textContent = o.texte;
  $("message-texte").hidden = !o.texte;

  $("message-score").hidden = !o.score;
  if (o.score) {
    const [s1, s2] = match.scores;
    $("message-score-1").textContent = s1;
    $("message-score-2").textContent = s2;
    $("message-score-1").parentElement.classList.toggle("gagne", s1 > s2);
    $("message-score-2").parentElement.classList.toggle("gagne", s2 > s1);
  }

  $("message-bouton").textContent = o.bouton;
  actionMessage = o.action;
  $("message-bouton-2").hidden = !o.bouton2;
  $("message-bouton-2").textContent = o.bouton2 || "";
  actionMessage2 = o.action2 || null;

  afficherEcran("amis-message");
  afficherBip($("message-bip"), o.expression);
}

/* ============================================================
 * 8. FENÊTRE DES RÉGLAGES
 * ============================================================ */
function ouvrirReglages() {
  $("choix-langue").innerHTML = LANGUES.map((l) =>
    `<button data-langue="${l}" class="${l === langue ? "on" : ""}">${NOMS_LANGUES[l]}</button>`
  ).join("");
  $("opt-son").checked = prefs.son;
  $("opt-piquant").checked = prefs.piquant;
  $("reglages").hidden = false;
}

function fermerReglages() {
  $("reglages").hidden = true;
}

function changerLangue(nouvelle) {
  prefs.langue = nouvelle;
  langue = nouvelle;
  sauverPrefs();
  appliquerLangue();
  document.querySelectorAll("[data-langue]").forEach((b) => b.classList.toggle("on", b.dataset.langue === nouvelle));
}

/* ============================================================
 * 9. BRANCHEMENT DES BOUTONS ET DÉMARRAGE
 * ============================================================ */

// Chaque bouton qui a data-action="xxx" appelle ACTIONS.xxx
const ACTIONS = {
  accueil: allerAccueil,
  computer: afficherNiveaux,
  friends: afficherChoixPlage,
  niveaux: afficherNiveaux,
  commencer: demarrerComputer,
  rejouer: demarrerComputer,
  "quitter-jeu": quitterJeu,
  partager: partagerScore,
  "lancer-match": lancerMatch,
  reglages: ouvrirReglages,
  "fermer-reglages": fermerReglages,
  son: () => {
    prefs.son = !prefs.son;
    Sons.actif = prefs.son;
    sauverPrefs();
    majIconeSon();
    Sons.jouer("valide");
  },
};

document.addEventListener("click", (evenement) => {
  const cible = evenement.target;

  const bouton = cible.closest("[data-action]");
  if (bouton && ACTIONS[bouton.dataset.action]) {
    ACTIONS[bouton.dataset.action]();
    return;
  }

  const carteNiveau = cible.closest("[data-niveau]");
  if (carteNiveau) {
    niveauChoisi = carteNiveau.dataset.niveau;
    rafraichirNiveaux();
    Sons.jouer("touche");
    return;
  }

  const boutonPlage = cible.closest("[data-plage]");
  if (boutonPlage) {
    plageAmis = Number(boutonPlage.dataset.plage);
    afficherChoixPlage();
    return;
  }

  const boutonLangue = cible.closest("[data-langue]");
  if (boutonLangue) {
    changerLangue(boutonLangue.dataset.langue);
    return;
  }

  // Clic sur le fond sombre (hors de la fenêtre) : on ferme les réglages.
  if (cible.id === "reglages") fermerReglages();
});

$("message-bouton").addEventListener("click", () => actionMessage && actionMessage());
$("message-bouton-2").addEventListener("click", () => actionMessage2 && actionMessage2());

$("opt-son").addEventListener("change", (e) => {
  prefs.son = e.target.checked;
  Sons.actif = prefs.son;
  sauverPrefs();
  majIconeSon();
});
$("opt-piquant").addEventListener("change", (e) => {
  prefs.piquant = e.target.checked;
  sauverPrefs();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("reglages").hidden) fermerReglages();
  else gererClavierPhysique(e);
});

// Sur iPhone, le son doit être "débloqué" par un premier appui.
document.addEventListener("pointerdown", () => { if (prefs.son) Sons.preparer(); }, { once: true });

// Démarrage
chargerPrefs();
construireClaviers();
majIconeSon();
appliquerLangue();
allerAccueil();
