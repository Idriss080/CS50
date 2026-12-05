/*
 * Tests de la logique (sans navigateur). Lancer avec :  node tests/jeu.test.js
 * assert vérifie qu'une condition est vraie ; sinon le programme s'arrête
 * en indiquant quel test a échoué.
 */
const assert = require("assert");
const jeu = require("../js/jeu.js");
const { NIVEAUX, titrePour } = require("../js/niveaux.js");
const amis = require("../js/amis.js");
const i18n = require("../js/i18n.js");

// partage.js utilise t() et nbEssais() comme dans le navigateur.
global.t = i18n.t;
global.nbEssais = i18n.nbEssais;
const { messagePartage } = require("../js/partage.js");

const { nombreAleatoire, essaisOptimaux, nouvellePartie, analyserEssai, estLoin, proposer } = jeu;

/* ---------- Règles de base ---------- */

for (let i = 0; i < 10000; i++) {
  const n = nombreAleatoire(1, 50);
  assert(Number.isInteger(n) && n >= 1 && n <= 50, `hors plage : ${n}`);
}

// Victoire au 1er essai = 1 essai (le bug du prototype C affichait 0).
let p = nouvellePartie(1, 100);
assert.strictEqual(proposer(p, p.secret), "gagne");
assert.strictEqual(p.essais, 1);

// Trop petit / trop grand ; les saisies invalides ne comptent pas.
p = nouvellePartie(1, 100);
p.secret = 62;
assert.strictEqual(proposer(p, 50), "trop-petit");
assert.strictEqual(proposer(p, 75), "trop-grand");
for (const mauvais of [0, 101, 3.5, NaN]) assert.strictEqual(proposer(p, mauvais), "invalide");
assert.strictEqual(p.essais, 2);
assert.strictEqual(proposer(p, 62), "gagne");
assert.strictEqual(p.essais, 3);
assert.deepStrictEqual(p.historique, [50, 75, 62]);

/* ---------- Ce que Bip remarque ---------- */

p = nouvellePartie(1, 100);
p.secret = 62;
assert.strictEqual(analyserEssai(p, 50), null);
proposer(p, 50);                                   // "trop petit" -> secret >= 51
assert.deepStrictEqual(analyserEssai(p, 50), { type: "repete" });
assert.deepStrictEqual(analyserEssai(p, 30), { type: "illogique", sens: "trop-petit" });
proposer(p, 75);                                   // "trop grand" -> secret <= 74
assert.deepStrictEqual(analyserEssai(p, 90), { type: "illogique", sens: "trop-grand" });
assert.strictEqual(analyserEssai(p, 60), null);
assert.strictEqual(estLoin(p, 1), true);           // 61 d'écart sur 99 -> loin
assert.strictEqual(estLoin(p, 70), false);

/* ---------- Niveaux et titres ---------- */

for (const niveau of Object.values(NIVEAUX)) {
  assert.strictEqual(niveau.optimal, essaisOptimaux(niveau.min, niveau.max), niveau.id);
  // La dichotomie trouve toujours en `optimal` essais au maximum.
  for (let secret = niveau.min; secret <= niveau.max; secret++) {
    const partie = nouvellePartie(niveau.min, niveau.max);
    partie.secret = secret;
    let bas = niveau.min, haut = niveau.max, r;
    do {
      const milieu = Math.floor((bas + haut) / 2);
      r = proposer(partie, milieu);
      if (r === "trop-petit") bas = milieu + 1;
      if (r === "trop-grand") haut = milieu - 1;
    } while (r !== "gagne");
    assert(partie.essais <= niveau.optimal, `${niveau.id} secret ${secret}: ${partie.essais}`);
  }
}
assert.strictEqual(titrePour(3, 7), "legende");
assert.strictEqual(titrePour(7, 7), "malin");
assert.strictEqual(titrePour(8, 7), "perseverant");
assert.strictEqual(titrePour(5, 10), "legende");

/* ---------- Mode Friends ---------- */

let m = amis.nouveauMatch(1, 100);
assert.strictEqual(amis.cacheur(m), 1);
assert.strictEqual(amis.chercheur(m), 2);
assert.strictEqual(amis.finirRecherche(m, 5), "tour-suivant"); // Joueur 2 : 5 essais
assert.strictEqual(amis.cacheur(m), 2);
assert.strictEqual(amis.chercheur(m), 1);
assert.strictEqual(amis.finirRecherche(m, 7), "fin-manche");   // Joueur 1 : 7 essais
assert.deepStrictEqual(amis.terminerManche(m), { gagnant: 2, essais: [7, 5] });
assert.deepStrictEqual(m.scores, [0, 1]);
assert.strictEqual(m.manche, 2);
assert.strictEqual(amis.matchTermine(m), false);

// Égalité : personne ne marque.
amis.finirRecherche(m, 4); amis.finirRecherche(m, 4);
assert.strictEqual(amis.terminerManche(m).gagnant, 0);
assert.deepStrictEqual(m.scores, [0, 1]);

// 3e manche : Joueur 1 gagne -> 1-1 après 3 manches, match nul.
amis.finirRecherche(m, 6); amis.finirRecherche(m, 3);
assert.strictEqual(amis.terminerManche(m).gagnant, 1);
assert.strictEqual(amis.matchTermine(m), true);
assert.strictEqual(amis.gagnantMatch(m), 0);

// 2 manches gagnées d'affilée : le match s'arrête tout de suite.
m = amis.nouveauMatch(1, 50);
for (let k = 0; k < 2; k++) { amis.finirRecherche(m, 6); amis.finirRecherche(m, 2); amis.terminerManche(m); }
assert.strictEqual(amis.matchTermine(m), true);
assert.strictEqual(amis.gagnantMatch(m), 1);

/* ---------- Traductions ---------- */

// Chaque langue a exactement les mêmes clés que le français.
const clesFr = Object.keys(i18n.TEXTES.fr).sort();
for (const l of i18n.LANGUES) {
  assert.deepStrictEqual(Object.keys(i18n.TEXTES[l]).sort(), clesFr, `clés différentes en ${l}`);
}

i18n.setLangue("fr");
assert.strictEqual(i18n.nbEssais(1), "1 essai");
assert.strictEqual(i18n.t("jeu.essai", { n: 4 }), "Essai 4");
assert(messagePartage(4, "difficile", 1000, "malin").startsWith("J'ai trouvé le nombre de Bip en 4 essais (Difficile"));
i18n.setLangue("en");
assert.strictEqual(i18n.nbEssais(1), "1 try");
assert(messagePartage(2, "facile", 50, "legende").includes("2 tries (Easy, 1-50). Title: Legend"));
i18n.setLangue("zh");
assert.strictEqual(i18n.nbEssais(6), "6 次");
assert.strictEqual(i18n.t("amis.joueur", { n: 2 }), "玩家 2");

console.log("✅ Tous les tests passent");
