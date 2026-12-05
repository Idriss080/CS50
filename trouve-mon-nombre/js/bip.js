/*
 * BIP, LA MASCOTTE
 * ================
 * Bip est dessiné en SVG (une image décrite par du code) : il reste net
 * sur tous les écrans et ne pèse presque rien.
 * Le corps est toujours le même ; seuls changent l'écran (yeux, bouche),
 * les bras et quelques décorations (?, zzz, confettis).
 */

const COULEURS_BIP = {
  corps: "#6c3cf0",
  ombre: "#5427d6",
  ecran: "#1b1535",
  oeil: "#4ff0ff",
  antenne: "#ff4f8b",
  bouton: "#ff9f1c",
};

/* Ce qui s'affiche sur l'écran de Bip, pour chaque expression. */
const ECRANS_BIP = {
  neutre: `<g class="bip-cligne"><ellipse cx="84" cy="86" rx="8" ry="12" stroke="none"/><ellipse cx="116" cy="86" rx="8" ry="12" stroke="none"/></g>
           <path d="M90 108 q10 7 20 0" fill="none" stroke-width="4"/>`,
  moqueur: `<rect x="74" y="84" width="20" height="6" rx="3" stroke="none"/><path d="M108 88 q10 -12 20 0" fill="none" stroke-width="5"/>
            <path d="M84 108 q16 10 32 -4" fill="none" stroke-width="4"/>`,
  bug: `<g class="bip-glitch"><path d="M74 78 l16 16 M90 78 l-16 16" fill="none" stroke-width="5"/>
        <path d="M110 78 l16 16 M126 78 l-16 16" fill="none" stroke-width="5"/>
        <path d="M80 112 l6 -5 l6 5 l6 -5 l6 5 l6 -5 l6 5" fill="none" stroke-width="3.5"/></g>`,
  ennui: `<path d="M74 90 q9 6 18 0" fill="none" stroke-width="4.5"/><path d="M108 90 q9 6 18 0" fill="none" stroke-width="4.5"/>
          <ellipse cx="100" cy="110" rx="5" ry="6" fill="none" stroke-width="3.5"/>`,
  soupcon: `<path d="M70 72 l24 6" fill="none" stroke-width="4"/><rect x="74" y="86" width="20" height="7" rx="3.5" stroke="none"/>
            <path d="M106 70 l22 -4" fill="none" stroke-width="4"/><ellipse cx="117" cy="88" rx="8" ry="11" stroke="none"/>
            <path d="M90 112 l22 -3" fill="none" stroke-width="4"/>`,
  fete: `<path d="M74 92 l9 -10 l9 10" fill="none" stroke-width="5"/><path d="M108 92 l9 -10 l9 10" fill="none" stroke-width="5"/>
         <path d="M82 104 h36 q0 14 -18 14 q-18 0 -18 -14 z" stroke-width="2"/>`,
  cache: `<path d="M70 86 h60" fill="none" stroke-width="5"/><path d="M74 96 h52" fill="none" stroke-width="3" opacity=".5"/>
          <circle cx="100" cy="112" r="4" stroke="none"/>`,
};

/* Décorations autour de Bip. */
const DECOS_BIP = {
  ennui: `<g font-family="system-ui,sans-serif" font-weight="900" fill="${COULEURS_BIP.antenne}">
            <text class="bip-zzz" x="152" y="44" font-size="16">z</text>
            <text class="bip-zzz" x="160" y="36" font-size="20">z</text>
            <text class="bip-zzz" x="170" y="26" font-size="24">Z</text></g>`,
  fete: `<g class="bip-confettis">
           <rect x="18" y="40" width="9" height="9" rx="2" fill="${COULEURS_BIP.antenne}" transform="rotate(20 22 44)"/>
           <circle cx="180" cy="58" r="5" fill="${COULEURS_BIP.bouton}"/>
           <rect x="172" y="168" width="9" height="9" rx="2" fill="${COULEURS_BIP.oeil}" transform="rotate(-15 176 172)"/>
           <circle cx="22" cy="166" r="5" fill="${COULEURS_BIP.oeil}"/>
           <rect x="150" y="16" width="8" height="8" rx="2" fill="${COULEURS_BIP.bouton}" transform="rotate(35 154 20)"/>
           <circle cx="44" cy="18" r="4" fill="${COULEURS_BIP.antenne}"/></g>`,
};

let numeroFiltre = 0; // chaque dessin a besoin d'un identifiant unique

/** Renvoie le code SVG de Bip avec l'expression demandée. */
function svgBip(expression) {
  const C = COULEURS_BIP;
  const id = "bip-lueur-" + numeroFiltre++;
  const brasHaut = expression === "fete";
  const bras = (x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.corps}" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="${x2}" cy="${y2}" r="9" fill="${C.ombre}"/>`;
  const lesBras = brasHaut
    ? bras(62, 160, 34, 128) + bras(138, 160, 166, 128)
    : bras(62, 160, 44, 192) + bras(138, 160, 156, 192);

  return `<svg class="bip-svg" viewBox="0 0 200 240" role="img" aria-label="Bip">
    <defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.2" result="f"/>
      <feMerge><feMergeNode in="f"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <ellipse cx="100" cy="230" rx="50" ry="7" fill="#000" opacity=".1"/>
    <g class="bip-corps">
      ${lesBras}
      <rect x="70" y="204" width="24" height="16" rx="8" fill="${C.ombre}"/>
      <rect x="106" y="204" width="24" height="16" rx="8" fill="${C.ombre}"/>
      <rect x="60" y="144" width="80" height="66" rx="24" fill="${C.corps}"/>
      <circle cx="100" cy="176" r="11" fill="${C.bouton}"/>
      <circle cx="96" cy="172" r="3" fill="#fff" opacity=".6"/>
      <rect x="88" y="136" width="24" height="12" rx="4" fill="${C.ombre}"/>
      <line x1="100" y1="42" x2="100" y2="20" stroke="${C.ombre}" stroke-width="5" stroke-linecap="round"/>
      <circle class="bip-antenne" cx="100" cy="15" r="8" fill="${C.antenne}"/>
      <rect x="24" y="76" width="14" height="30" rx="6" fill="${C.ombre}"/>
      <rect x="162" y="76" width="14" height="30" rx="6" fill="${C.ombre}"/>
      <rect x="34" y="40" width="132" height="100" rx="34" fill="${C.corps}"/>
      <rect x="48" y="54" width="104" height="72" rx="22" fill="${C.ecran}"/>
      <rect x="58" y="60" width="40" height="6" rx="3" fill="#fff" opacity=".08"/>
      <g filter="url(#${id})" fill="${C.oeil}" stroke="${C.oeil}" stroke-linecap="round" stroke-linejoin="round">
        ${ECRANS_BIP[expression] || ECRANS_BIP.neutre}
      </g>
    </g>
    ${DECOS_BIP[expression] || ""}
  </svg>`;
}

/**
 * Dessine Bip dans un conteneur HTML, avec un petit sursaut
 * pour montrer qu'il réagit.
 */
function afficherBip(conteneur, expression) {
  conteneur.innerHTML = svgBip(expression);
  conteneur.classList.remove("bip-reagit");
  void conteneur.offsetWidth; // relance l'animation CSS
  conteneur.classList.add("bip-reagit");
}
