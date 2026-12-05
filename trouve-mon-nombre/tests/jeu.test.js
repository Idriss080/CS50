/*
 * Tests de la logique (sans navigateur). Lancer avec :  node tests/jeu.test.js
 * assert vérifie qu'une condition est vraie ; sinon le programme s'arrête
 * avec une erreur qui indique quel test a échoué.
 */
const assert = require("assert");
const { nombreAleatoire, nouvellePartie, proposer } = require("../js/jeu.js");
const { NIVEAUX, titrePour } = require("../js/niveaux.js");
const { messagePartage } = require("../js/partage.js");

// Le nombre aléatoire reste toujours dans la plage.
for (let i = 0; i < 10000; i++) {
  const n = nombreAleatoire(1, 50);
  assert(Number.isInteger(n) && n >= 1 && n <= 50, `hors plage : ${n}`);
}

// Victoire au 1er essai = 1 essai (le bug du prototype C affichait 0).
let p = nouvellePartie(1, 100);
assert.strictEqual(proposer(p, p.secret), "gagne");
assert.strictEqual(p.essais, 1);

// Trop petit / trop grand, et les saisies invalides ne comptent pas.
p = nouvellePartie(1, 100);
p.secret = 62;
assert.strictEqual(proposer(p, 50), "trop-petit");
assert.strictEqual(proposer(p, 75), "trop-grand");
assert.strictEqual(proposer(p, 0), "invalide");
assert.strictEqual(proposer(p, 101), "invalide");
assert.strictEqual(proposer(p, 3.5), "invalide");
assert.strictEqual(proposer(p, NaN), "invalide");
assert.strictEqual(p.essais, 2);
assert.strictEqual(proposer(p, 62), "gagne");
assert.strictEqual(p.essais, 3);
assert.deepStrictEqual(p.historique, [50, 75, 62]);

// La dichotomie trouve toujours en `optimal` essais au maximum.
for (const niveau of Object.values(NIVEAUX)) {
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
    assert(partie.essais <= niveau.optimal, `${niveau.nom} secret ${secret}: ${partie.essais}`);
  }
}

// Titres selon le niveau.
assert.strictEqual(titrePour(3, NIVEAUX.moyen).nom, "Légende");
assert.strictEqual(titrePour(7, NIVEAUX.moyen).nom, "Malin");
assert.strictEqual(titrePour(8, NIVEAUX.moyen).nom, "Persévérant");
assert.strictEqual(titrePour(5, NIVEAUX.difficile).nom, "Légende");

// Message de partage (singulier / pluriel).
assert(messagePartage(1, NIVEAUX.facile, titrePour(1, NIVEAUX.facile)).includes("1 essai "));
assert(messagePartage(4, NIVEAUX.difficile, titrePour(4, NIVEAUX.difficile)).startsWith("J'ai trouvé en 4 essais sur Difficile"));

console.log("✅ Tous les tests passent");
