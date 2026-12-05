/*
 * SONS ET VIBRATIONS
 * ==================
 * Les sons ne sont pas des fichiers : ils sont fabriqués par le code avec
 * la "Web Audio API". Un oscillateur produit une onde à une certaine
 * fréquence (en Hz) : 440 Hz = la note La. Plus c'est haut, plus c'est aigu.
 * Avantages : aucun fichier à télécharger, aucun problème de droits,
 * et un vrai son de robot.
 *
 * Limites : sur iPhone, le son ne démarre qu'après un premier appui
 * du joueur, et la vibration n'existe pas pour les sites web.
 */

const Sons = {
  actif: true,
  contexte: null,

  /** Crée le "studio audio" au premier son (exigé par les navigateurs). */
  preparer() {
    if (!this.contexte) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.contexte = new AudioCtx();
    }
    if (this.contexte.state === "suspended") this.contexte.resume();
    return this.contexte;
  },

  /**
   * Joue une note : fréquence (Hz), départ et durée (secondes), forme d'onde
   * ("sine" = doux, "square" = robot, "triangle" = flûte, "sawtooth" = buzz).
   */
  note(frequence, depart, duree, forme = "square", volume = 0.05) {
    const ctx = this.contexte;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = forme;
    osc.frequency.setValueAtTime(frequence, depart);
    // Le volume monte vite puis redescend : évite les "clics" désagréables.
    gain.gain.setValueAtTime(0.0001, depart);
    gain.gain.exponentialRampToValueAtTime(volume, depart + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, depart + duree);
    osc.connect(gain).connect(ctx.destination);
    osc.start(depart);
    osc.stop(depart + duree + 0.02);
  },

  /** Joue un son par son nom. */
  jouer(nom) {
    if (!this.actif) return;
    const ctx = this.preparer();
    if (!ctx) return;
    const t = ctx.currentTime;

    switch (nom) {
      case "touche":   // appui sur une touche du clavier
        this.note(760, t, 0.05, "sine", 0.03);
        break;
      case "trop-petit": // deux notes qui montent : "va plus haut"
        this.note(440, t, 0.09);
        this.note(660, t + 0.09, 0.12);
        break;
      case "trop-grand": // deux notes qui descendent : "va plus bas"
        this.note(660, t, 0.09);
        this.note(440, t + 0.09, 0.12);
        break;
      case "bug":      // buzz grave quand Bip se moque
        this.note(220, t, 0.12, "sawtooth", 0.04);
        this.note(150, t + 0.12, 0.18, "sawtooth", 0.04);
        break;
      case "invalide":
        this.note(180, t, 0.15, "square", 0.04);
        break;
      case "valide":   // nombre caché, "je suis prêt"...
        this.note(880, t, 0.08, "sine", 0.05);
        break;
      case "victoire": // petit arpège joyeux (do, mi, sol, do)
        [523, 659, 784, 1047].forEach((f, i) => this.note(f, t + i * 0.1, 0.18, "triangle", 0.07));
        break;
    }
  },

  /** Vibration (Android). Ex. : vibrer(40) ou vibrer([30, 50, 30]). */
  vibrer(motif) {
    if (this.actif && navigator.vibrate) navigator.vibrate(motif);
  },
};
