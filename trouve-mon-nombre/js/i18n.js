/*
 * TRADUCTIONS (français, anglais, chinois)
 * ========================================
 * Tous les textes de l'app sont ici, rangés par "clé".
 * Dans le HTML :   <b data-t="accueil.salut"></b>  -> rempli automatiquement
 * Dans le JS   :   t("jeu.essai", { n: 4 })         -> "Essai 4"
 *
 * {n}, {min}... sont des "trous" remplacés par des valeurs.
 * Une valeur entre crochets [ ... ] est une LISTE de répliques :
 * Bip en tire une au hasard (fonction tAlea).
 *
 * Pour ajouter une langue : copier le bloc "en", traduire, et ajouter
 * son code dans LANGUES.
 */

const LANGUES = ["fr", "en", "zh"];
const NOMS_LANGUES = { fr: "Français", en: "English", zh: "中文" };

const TEXTES = {
  /* ======================= FRANÇAIS ======================= */
  fr: {
    "accueil.salut": "Salut.",
    "accueil.intro": "J'ai un nombre en tête. À toi de le trouver.",
    "accueil.mode": "Mode de jeu",
    "accueil.computer": "Computer",
    "accueil.computerDesc": "Joue seul contre Bip",
    "accueil.friends": "Friends",
    "accueil.friendsDesc": "Affronte tes amis",
    "accueil.meilleur": "Meilleur score",
    "accueil.aucun": "Pas encore de record",
    "accueil.meilleurValeur": "{essais} · {niveau}",

    "niveau.facile": "Facile",
    "niveau.moyen": "Moyen",
    "niveau.difficile": "Difficile",
    "niveaux.titre": "Choisis ton niveau",
    "niveaux.record": "Record : {essais}",
    "niveaux.jamais": "Pas encore joué",
    "commencer": "Commencer",

    "jeu.essai": "Essai {n}",
    "jeu.tropPetit": "Trop petit",
    "jeu.tropGrand": "Trop grand",
    "jeu.invalide": "Entre un nombre entre {min} et {max}",

    "victoire.titre": "Trouvé en {essais}",
    "victoire.etait": "Le nombre était {n}",
    "victoire.titreLabel": "Titre",
    "victoire.record": "Record",
    "victoire.nouveauRecord": "Nouveau record !",
    "rejouer": "Rejouer",
    "defier": "Défier un ami",
    "changerNiveau": "Changer de niveau",

    "titre.legende": "Légende",
    "titre.malin": "Malin",
    "titre.perseverant": "Persévérant",

    "partage.message": "J'ai trouvé le nombre de Bip en {essais} ({niveau}, 1-{max}). Titre : {titre}. Tu fais mieux ?",
    "partage.copie": "Message copié ! Colle-le à tes amis.",
    "partage.merci": "Merci d'avoir partagé !",
    "partage.echec": "Copie ce message : {texte}",

    "amis.plageTitre": "Choisis la plage",
    "amis.regles": "3 manches. À chaque manche, chacun cache un nombre et cherche celui de l'autre. Le moins d'essais gagne la manche.",
    "amis.lancer": "Lancer la partie",
    "amis.manche": "Manche {n} / 3",
    "amis.joueur": "Joueur {n}",
    "amis.cacheTitre": "Joueur {n}, choisis ton nombre",
    "amis.cacheAide": "Joueur {m} ne doit pas regarder",
    "amis.cache": "Caché",
    "amis.passeTitre": "Passe le téléphone au Joueur {n}",
    "amis.passeDesc": "Joueur {n}, à toi de trouver le nombre secret.",
    "amis.pret": "Je suis prêt",
    "amis.trouve": "Joueur {n} a trouvé en {essais}",
    "amis.auTour": "Au tour du Joueur {n} de cacher son nombre.",
    "amis.continuer": "Continuer",
    "amis.mancheGagnee": "Joueur {n} gagne la manche !",
    "amis.mancheNulle": "Égalité !",
    "amis.detail": "Joueur 1 : {a} · Joueur 2 : {b}",
    "amis.suivante": "Manche suivante",
    "amis.voirResultat": "Voir le résultat",
    "amis.finGagnant": "Joueur {n} gagne la partie !",
    "amis.finNulle": "Match nul !",
    "amis.revanche": "Revanche",
    "accueil": "Accueil",

    "reglages.titre": "Réglages",
    "reglages.langue": "Langue",
    "reglages.son": "Sons et vibrations",
    "reglages.piquant": "Commentaires piquants",
    "reglages.piquantDesc": "Bip se moque gentiment de toi",
    "reglages.fermer": "Fermer",

    "sens.trop-petit": "trop petit",
    "sens.trop-grand": "trop grand",

    /* Répliques de Bip, version piquante */
    "bip.debut": ["J'ai choisi mon nombre. Bonne chance, tu en auras besoin.", "Prêt à perdre ? Moi oui… enfin, toi.", "Allez, devine. Je ne vais pas t'aider."],
    "bip.debutAmis": ["Joueur {n}, montre-moi ce que tu sais faire.", "Joueur {n}, ton adversaire compte sur ton échec."],
    "bip.trop-petit": ["Plus haut !", "Monte un peu.", "Trop petit. Comme ta chance."],
    "bip.trop-grand": ["Plus bas !", "Redescends.", "Trop grand. Calme-toi."],
    "bip.loin-petit": ["{n} ? Tu cherches au sous-sol ?", "Même pas proche. Monte, et beaucoup.", "Froid. Glacial. Antarctique."],
    "bip.loin-grand": ["{n} ? Tu vises la Lune ou quoi ?", "Même pas proche. Redescends sur Terre.", "Froid. Glacial. Antarctique."],
    "bip.illogique": ["Je t'ai dit {sens}. Tu lis ce que j'écris ?", "ERREUR 404 : logique introuvable.", "Tu joues les yeux fermés ?"],
    "bip.repete": ["Tu l'as déjà tapé. Ta mémoire de poisson rouge m'impressionne.", "{n}, encore ? La réponse n'a pas changé."],
    "bip.lent": ["Réveille-moi quand tu auras trouvé…", "Je commence à rouiller, là.", "Prends ton temps. Vraiment. Tout ton temps."],
    "bip.gagneVite": ["Tu as triché. Avoue.", "Quoi ?! Tu as regardé dans mon code ?"],
    "bip.gagne": ["Bon… OK. Bien joué. Ne t'habitue pas.", "Pas mal. Pour un humain."],
    "bip.gagneLent": ["Enfin ! J'ai failli m'endormir.", "Bravo… il était temps."],
    /* Version douce (commentaires piquants désactivés) */
    "doux.debut": ["J'ai choisi un nombre. À toi !"],
    "doux.debutAmis": ["Joueur {n}, à toi de jouer !"],
    "doux.trop-petit": ["Plus haut !", "Un peu plus grand."],
    "doux.trop-grand": ["Plus bas !", "Un peu plus petit."],
    "doux.gagne": ["Bravo, bien joué !", "Trouvé, félicitations !"],
  },

  /* ======================= ENGLISH ======================= */
  en: {
    "accueil.salut": "Hi.",
    "accueil.intro": "I'm thinking of a number. Try to find it.",
    "accueil.mode": "Game mode",
    "accueil.computer": "Computer",
    "accueil.computerDesc": "Play solo against Bip",
    "accueil.friends": "Friends",
    "accueil.friendsDesc": "Challenge your friends",
    "accueil.meilleur": "Best score",
    "accueil.aucun": "No record yet",
    "accueil.meilleurValeur": "{essais} · {niveau}",

    "niveau.facile": "Easy",
    "niveau.moyen": "Medium",
    "niveau.difficile": "Hard",
    "niveaux.titre": "Choose your level",
    "niveaux.record": "Record: {essais}",
    "niveaux.jamais": "Not played yet",
    "commencer": "Start",

    "jeu.essai": "Try {n}",
    "jeu.tropPetit": "Too low",
    "jeu.tropGrand": "Too high",
    "jeu.invalide": "Enter a number from {min} to {max}",

    "victoire.titre": "Found in {essais}",
    "victoire.etait": "The number was {n}",
    "victoire.titreLabel": "Title",
    "victoire.record": "Record",
    "victoire.nouveauRecord": "New record!",
    "rejouer": "Play again",
    "defier": "Challenge a friend",
    "changerNiveau": "Change level",

    "titre.legende": "Legend",
    "titre.malin": "Smart",
    "titre.perseverant": "Persistent",

    "partage.message": "I found Bip's number in {essais} ({niveau}, 1-{max}). Title: {titre}. Can you beat me?",
    "partage.copie": "Copied! Paste it to your friends.",
    "partage.merci": "Thanks for sharing!",
    "partage.echec": "Copy this message: {texte}",

    "amis.plageTitre": "Choose the range",
    "amis.regles": "3 rounds. Each round, both players hide a number and guess the other's. Fewer tries wins the round.",
    "amis.lancer": "Start the match",
    "amis.manche": "Round {n} / 3",
    "amis.joueur": "Player {n}",
    "amis.cacheTitre": "Player {n}, pick your number",
    "amis.cacheAide": "Player {m} must not look",
    "amis.cache": "Hidden",
    "amis.passeTitre": "Pass the phone to Player {n}",
    "amis.passeDesc": "Player {n}, your turn to find the secret number.",
    "amis.pret": "I'm ready",
    "amis.trouve": "Player {n} found it in {essais}",
    "amis.auTour": "Player {n}'s turn to hide a number.",
    "amis.continuer": "Continue",
    "amis.mancheGagnee": "Player {n} wins the round!",
    "amis.mancheNulle": "It's a tie!",
    "amis.detail": "Player 1: {a} · Player 2: {b}",
    "amis.suivante": "Next round",
    "amis.voirResultat": "See the result",
    "amis.finGagnant": "Player {n} wins the match!",
    "amis.finNulle": "It's a draw!",
    "amis.revanche": "Rematch",
    "accueil": "Home",

    "reglages.titre": "Settings",
    "reglages.langue": "Language",
    "reglages.son": "Sounds and vibrations",
    "reglages.piquant": "Spicy comments",
    "reglages.piquantDesc": "Bip teases you (nicely)",
    "reglages.fermer": "Close",

    "sens.trop-petit": "too low",
    "sens.trop-grand": "too high",

    "bip.debut": ["I picked my number. Good luck, you'll need it.", "Ready to lose? I am… I mean, you are.", "Go on, guess. I won't help."],
    "bip.debutAmis": ["Player {n}, show me what you've got.", "Player {n}, your opponent is counting on you to fail."],
    "bip.trop-petit": ["Higher!", "Go up a bit.", "Too low. Like your luck."],
    "bip.trop-grand": ["Lower!", "Come back down.", "Too high. Calm down."],
    "bip.loin-petit": ["{n}? Looking in the basement?", "Not even close. Go way up.", "Cold. Freezing. Antarctica."],
    "bip.loin-grand": ["{n}? Aiming for the Moon?", "Not even close. Come back down to Earth.", "Cold. Freezing. Antarctica."],
    "bip.illogique": ["I said {sens}. Do you even read what I write?", "ERROR 404: logic not found.", "Are you playing with your eyes closed?"],
    "bip.repete": ["You already tried that. Goldfish memory, impressive.", "{n} again? The answer hasn't changed."],
    "bip.lent": ["Wake me up when you find it…", "I'm starting to rust here.", "Take your time. Really. All of it."],
    "bip.gagneVite": ["You cheated. Admit it.", "What?! Did you read my code?"],
    "bip.gagne": ["Fine… OK. Well played. Don't get used to it.", "Not bad. For a human."],
    "bip.gagneLent": ["Finally! I almost fell asleep.", "Congrats… about time."],
    "doux.debut": ["I picked a number. Your turn!"],
    "doux.debutAmis": ["Player {n}, your turn!"],
    "doux.trop-petit": ["Higher!", "A bit bigger."],
    "doux.trop-grand": ["Lower!", "A bit smaller."],
    "doux.gagne": ["Well done!", "You found it, congrats!"],
  },

  /* ======================= 中文 ======================= */
  zh: {
    "accueil.salut": "你好。",
    "accueil.intro": "我心里有一个数字，来猜猜看吧。",
    "accueil.mode": "游戏模式",
    "accueil.computer": "Computer",
    "accueil.computerDesc": "单人挑战 Bip",
    "accueil.friends": "Friends",
    "accueil.friendsDesc": "和朋友对战",
    "accueil.meilleur": "最佳成绩",
    "accueil.aucun": "还没有纪录",
    "accueil.meilleurValeur": "{essais} · {niveau}",

    "niveau.facile": "简单",
    "niveau.moyen": "中等",
    "niveau.difficile": "困难",
    "niveaux.titre": "选择难度",
    "niveaux.record": "纪录：{essais}",
    "niveaux.jamais": "还没玩过",
    "commencer": "开始",

    "jeu.essai": "第 {n} 次",
    "jeu.tropPetit": "太小了",
    "jeu.tropGrand": "太大了",
    "jeu.invalide": "请输入 {min} 到 {max} 之间的数字",

    "victoire.titre": "{essais}猜中！",
    "victoire.etait": "答案是 {n}",
    "victoire.titreLabel": "称号",
    "victoire.record": "纪录",
    "victoire.nouveauRecord": "新纪录！",
    "rejouer": "再来一局",
    "defier": "挑战朋友",
    "changerNiveau": "换难度",

    "titre.legende": "传奇",
    "titre.malin": "机灵鬼",
    "titre.perseverant": "坚持者",

    "partage.message": "我只用了{essais}就猜中了 Bip 的数字（{niveau}，1-{max}）。称号：{titre}。你能比我更快吗？",
    "partage.copie": "已复制！发给你的朋友吧。",
    "partage.merci": "谢谢分享！",
    "partage.echec": "复制这段话：{texte}",

    "amis.plageTitre": "选择数字范围",
    "amis.regles": "共 3 局。每局里，每个人藏一个数字，再猜对方的数字。用的次数少的人赢下这一局。",
    "amis.lancer": "开始对战",
    "amis.manche": "第 {n} / 3 局",
    "amis.joueur": "玩家 {n}",
    "amis.cacheTitre": "玩家 {n}，选一个数字",
    "amis.cacheAide": "玩家 {m} 不许偷看",
    "amis.cache": "已隐藏",
    "amis.passeTitre": "把手机交给玩家 {n}",
    "amis.passeDesc": "玩家 {n}，轮到你来猜了。",
    "amis.pret": "我准备好了",
    "amis.trouve": "玩家 {n} 用了{essais}猜中",
    "amis.auTour": "轮到玩家 {n} 藏数字。",
    "amis.continuer": "继续",
    "amis.mancheGagnee": "玩家 {n} 赢下这一局！",
    "amis.mancheNulle": "平局！",
    "amis.detail": "玩家 1：{a} · 玩家 2：{b}",
    "amis.suivante": "下一局",
    "amis.voirResultat": "查看结果",
    "amis.finGagnant": "玩家 {n} 获胜！",
    "amis.finNulle": "平局！",
    "amis.revanche": "再战一次",
    "accueil": "首页",

    "reglages.titre": "设置",
    "reglages.langue": "语言",
    "reglages.son": "音效和振动",
    "reglages.piquant": "毒舌模式",
    "reglages.piquantDesc": "Bip 会（友好地）吐槽你",
    "reglages.fermer": "关闭",

    "sens.trop-petit": "太小了",
    "sens.trop-grand": "太大了",

    "bip.debut": ["我选好数字了。祝你好运，你会需要的。", "准备好输了吗？", "猜吧，我可不会帮你。"],
    "bip.debutAmis": ["玩家 {n}，让我看看你的实力。", "玩家 {n}，你的对手就等着你失败呢。"],
    "bip.trop-petit": ["往上！", "再大一点。", "太小了，就像你的运气。"],
    "bip.trop-grand": ["往下！", "小一点。", "太大了，冷静点。"],
    "bip.loin-petit": ["{n}？你在地下室找吗？", "差得远呢，往上猜，多猜一点。", "冷，冰冷，南极那么冷。"],
    "bip.loin-grand": ["{n}？你是想猜到月球上去吗？", "差得远呢，快回到地球上来。", "冷，冰冷，南极那么冷。"],
    "bip.illogique": ["我都说了{sens}，你有在看吗？", "错误 404：找不到逻辑。", "你是闭着眼睛玩的吗？"],
    "bip.repete": ["这个你已经猜过了。金鱼的记忆力？", "又是 {n}？答案没变哦。"],
    "bip.lent": ["猜到了再叫醒我……", "我都快生锈了。", "你慢慢来，不着急……才怪。"],
    "bip.gagneVite": ["你作弊了吧？老实交代。", "什么？！你偷看我的代码了？"],
    "bip.gagne": ["好吧……猜得不错。别太得意。", "还行，作为人类来说。"],
    "bip.gagneLent": ["终于！我差点睡着了。", "恭喜……总算猜到了。"],
    "doux.debut": ["我选好数字了，轮到你啦！"],
    "doux.debutAmis": ["玩家 {n}，轮到你啦！"],
    "doux.trop-petit": ["往上！", "再大一点。"],
    "doux.trop-grand": ["往下！", "再小一点。"],
    "doux.gagne": ["恭喜，猜对了！", "猜中了，真棒！"],
  },
};

/* ---------- Choix de la langue ---------- */

/** Langue du téléphone si on la connaît, sinon anglais. */
function langueParDefaut() {
  const l = (navigator.language || "en").toLowerCase();
  if (l.startsWith("zh")) return "zh";
  if (l.startsWith("fr")) return "fr";
  return "en";
}

let langue = langueParDefaut();

/** Remplace {cle} par vars.cle dans un texte. */
function remplir(texte, vars) {
  return texte.replace(/\{(\w+)\}/g, (_, cle) => (vars && cle in vars ? vars[cle] : "{" + cle + "}"));
}

/** Texte traduit. Si la clé manque dans la langue, on prend le français. */
function t(cle, vars) {
  let valeur = TEXTES[langue][cle];
  if (valeur === undefined) valeur = TEXTES.fr[cle];
  if (valeur === undefined) return cle;
  if (Array.isArray(valeur)) valeur = valeur[0];
  return remplir(valeur, vars);
}

/*
 * Réplique au hasard dans une liste, en évitant de répéter
 * deux fois de suite la même.
 */
const dernierTirage = {};
function tAlea(cle, vars) {
  const liste = TEXTES[langue][cle] || TEXTES.fr[cle] || [cle];
  let i = Math.floor(Math.random() * liste.length);
  if (liste.length > 1 && i === dernierTirage[cle]) i = (i + 1) % liste.length;
  dernierTirage[cle] = i;
  return remplir(liste[i], vars);
}

/** "1 essai" / "6 essais" / "6 tries" / "6 次" */
function nbEssais(n) {
  if (langue === "zh") return n + " 次";
  if (langue === "en") return n + (n === 1 ? " try" : " tries");
  return n + (n === 1 ? " essai" : " essais");
}

/** Remplit tous les éléments qui ont un attribut data-t. */
function appliquerTraductions() {
  document.documentElement.lang = langue === "zh" ? "zh-CN" : langue;
  document.querySelectorAll("[data-t]").forEach((el) => {
    el.textContent = t(el.dataset.t);
  });
}

if (typeof module !== "undefined") {
  module.exports = {
    TEXTES, LANGUES,
    t, tAlea, nbEssais,
    setLangue: (l) => { langue = l; },
  };
}
