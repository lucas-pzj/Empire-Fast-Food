'use strict';
// ===================== MA MARQUE, 5/12 : le kit de la marque, où il se voit, ce qu'il coûte et ce qu'il rapporte =====================
// b.mk : logo, uni (uniforme), ms (mascotte), who (qui la porte), slog (slogan), ads (pubs), net (réseaux de la mascotte), f (petits drapeaux)
function mkKit(b) { if (!b.mk) b.mk = {v: 1, logo: logoDef(b), uni: uniDef(b), ms: null, who: null, slog: '', ads: [], net: null, f: {}}; return b.mk; }
const mkOf = () => S && S.co && S.co.brand && !S.story ? mkKit(S.co.brand) : null;
const mkU = u => u && u.br === 'own' ? mkOf() : null;                 // le kit qui s'applique à ce resto
const thOf = u => mkU(u) ? dthOf(u.th) : null;
const mascOn = u => { const K = mkU(u); return K && K.ms && isMine(u) ? K.ms : null; };   // elle vit dans ton resto à toi
function uniLive(K, b) { const u = K.uni, k = uniKey(u) + (u.lg ? logoKey(K.logo) + b.name : ''); if (!K._u || K._u.k !== k) Object.defineProperty(K, '_u', {value: Object.assign({}, u, {k, L: K.logo, name: b.name}), enumerable: false, configurable: true, writable: true}); return K._u; }
// qui est dans le costume : quelqu'un de l'équipe, sinon un intérimaire
const MKEXT = {id: 'mkext', n: 'Intérim', g: 'h', e: '👨🏼', age: 24, mood: 40, nrj: 60, ext: 1};
const mascWho = K => { const p = K.who && PP(K.who), h = homeU(); return p && p.role === 'crew' && !(p.off > 0) && h && p.unit === h.id ? p : null; };
// celui qui est dans le costume n'est plus à son poste
const inCost = p => { const K = p && p.role === 'crew' && mkOf(); return !!(K && K.ms && K.who === p.id && !(p.off > 0) && homeU() && p.unit === homeU().id); };
// ce qu'il faut au dessin du resto vivant
function mkLive(u) { const K = mkU(u); if (!K) return {}; const b = S.co.brand, o = {logo: K.logo, uni: uniLive(K, b), th: thOf(u)}; if (mascOn(u)) o.masc = {m: K.ms, p: mascWho(K) || MKEXT, L: K.logo, name: b.name}; return o; }
const mkSig = u => { const K = mkU(u); return K ? logoKey(K.logo) + S.co.brand.c1 + S.co.brand.c2 + (u.th || '') + uniKey(K.uni) + (K.uni.lg ? 'L' : '') + (K.ms && isMine(u) ? mascKey(K.ms) + K.ms.tr + (K.who || '') : '') : ''; };
// ce qu'il faut à la devanture
function scOf(u) { const b = unitBrand(u), K = mkU(u), o = {kind: u.kind, c1: b.c1, c2: b.c2, name: b.name}; if (K) { o.lg = K.logo; o.th = thOf(u); if (K.ms && isMine(u)) o.ms = K.ms; } return o; }

// ---------- Ce que ça coûte ----------
const MKW = {truck: 0.4, snack: 0.7, resto: 1, drive: 1.2, flagship: 3}, THC = {truck: 3800, snack: 8500, resto: 24000, drive: 30000, flagship: 90000};
const mkR = v => v < 1000 ? Math.round(v / 10) * 10 : v < 20000 ? Math.round(v / 100) * 100 : Math.round(v / 1000) * 1000;
const mkNet = () => sum(ownUnits(), u => MKW[u.kind]) + (S.co.fr ? S.co.fr.u * 0.3 : 0) + intlUnits() * 0.25;
const logoCost = () => { const K = mkOf(); return !K || !K.f.lg || !ownUnits().length ? 0 : mkR(1800 * Math.pow(Math.max(0.4, mkNet()), 0.85) * S.eco.infl); };
const uniCost = () => mkR(55 * Math.max(2, sum(ownUnits(), u => u.crew)) * S.eco.infl);
const thCost = (u, k) => mkR(THC[u.kind] * (k ? MKD[k].c : 0.2) * S.eco.infl);
const mascCost = () => { const K = mkOf(); return mkR((K && K.ms ? 650 : 1200) * S.eco.infl); };
const mkPay = c => { S.co.cash -= c; };
const mkPoor = c => S.co.cash < c ? 'Il te manque ' + fmt(c - S.co.cash) : false;

// ---------- Ce que ça change dans un resto (petits effets : ça aide, ça ne fait pas tout) ----------
const thFx = (u, k) => { const T = k && MKD[k], e = T && T.eff; if (!T) return {dem: 0, tick: 0, mor: 0, N: 0}; const s = e.ete ? (S.m >= 4 && S.m <= 8 ? e.ete : -1) / 100 : 0; return {dem: (e.dem || 0) + (e.loc[u.loc] || -1) * 0.007 + s + (e.soir && u.late ? 0.02 : 0), tick: (e.tick || 0) * 0.7, mor: e.mor || 0, N: e.N || 0}; };
function mkMods(u, m) {
  const K = mkU(u); if (!K) return; const v = uniVal(K.uni), hot = S.m >= 5 && S.m <= 7 ? v.h : 0;
  m.mor += (v.c - 5.8) * 0.6 - v.r * 0.4 - hot * 1.4 + (K.f.um || 0); m.dem *= 1 + (v.s - 5) * 0.0035 + v.r * 0.001; m.clean += (v.p - 5) * 0.3;
  if (u.th) { const e = thFx(u, u.th), nw = clamp(1 - (S.t - (u.tht == null ? S.t : u.tht)) / 12, 0, 1); m.dem *= 1 + e.dem + 0.04 * nw; m.tick *= 1 + e.tick; m.mor += e.mor; }
  if (K.ms) { const T = MTR[K.ms.tr] || MTR.gentille; if (isMine(u)) { const p = mascWho(K); m.dem *= 1 + 0.012 + T.dem + (p ? (p.mood - 50) * 0.0002 : -0.006); m.clean += T.clean || 0; m.mor += T.mor || 0; } else m.dem *= 1.004; }
  if (K.f.buzz > 0) m.dem *= 1 + K.f.buzz; else if (K.f.buzz < 0) m.dem *= 1 + K.f.buzz * 0.8;
}
// ce que la marque ajoute à la notoriété visée
function mkFame() { const K = mkOf(); if (!K) return 0; const f = K.net ? K.net.f : 0, th = ownUnits().filter(u => u.th).length / Math.max(1, ownUnits().length); return (logoNote(K.logo).v - 60) * 0.045 + (f > 10 ? Math.min(8, 1.5 * Math.log10(1 + f)) : 0) + th * 1.5 + (K.slog && K.f.sl ? (K.f.sl - 50) * 0.04 : 0); }

// ---------- Le caractère de la mascotte ----------
const MTR = {
  gentille: {n: 'Gentille', e: '🥰', d: 'Des câlins. Beaucoup. Même à ceux qui n’en veulent pas.', dem: 0.012, mor: 1.5},
  flippante: {n: 'Flippante', e: '😶', d: 'Elle fixe les gens. Sans cligner. Internet adore.', dem: 0.004, net: 1.7},
  star: {n: 'Diva', e: '💅', d: 'Elle veut une loge, une eau à bulles et ton bureau.', dem: 0.01, net: 1.6, mor: -1},
  jalouse: {n: 'Jalouse', e: '😤', d: 'Personne d’autre qu’elle sur les photos. Personne.', dem: 0.006, net: 1.25},
  fetarde: {n: 'Fêtarde', e: '🪩', d: 'Elle danse sur les tables. Quand elle arrive à y monter.', dem: 0.014, mor: 1, net: 1.2},
  voleuse: {n: 'Voleuse de frites', e: '🍟', d: 'Compte tes frites. Compte tes doigts.', dem: 0.006, net: 1.3},
  philo: {n: 'Philosophe', e: '🧐', d: '« Sommes-nous le menu, ou les mangeurs ? »', dem: 0.005, net: 1.1, mor: 0.5},
  maladroite: {n: 'Maladroite', e: '🤕', d: 'Elle tombe. Elle se relève. Elle retombe.', dem: 0.008, net: 1.4, clean: -1}
};
const mNm = K => K.ms ? K.ms.n || 'La mascotte' : '';

// ---------- La tenue : ce que l'équipe en pense ----------
const UOP = {
  hat: {
    cap: ['Une casquette. Ma tête dit merci, mes cheveux portent plainte.', 'Classique. Au moins, personne ne va pleurer.'], back: ['À l’envers ? On a quel âge, là ? J’adore.', 'Le soleil dans les yeux, mais le style dans la nuque.'], visor: ['Une visière. On dirait que je vais distribuer des cartes.', 'C’est une casquette qui a démissionné du haut.'],
    calot: ['Le calot en papier, ça tient deux heures. Après, c’est une crêpe.', 'Je ressemble à un marchand de glaces des années cinquante. Je valide.'], toque: ['Elle touche la hotte. Elle a déjà pris feu deux fois.', 'Avec ça, ma mère dit à tout le monde que je suis chef.'], bandana: ['Le bandana, ça éponge et ça donne un air dangereux.', 'Je fais pirate. Un pirate du cornichon.'],
    bonnet: ['Un bonnet. Devant un grill. À deux cents degrés.', 'J’ai chaud, mais j’ai du style. Enfin, surtout chaud.'], bob: ['Le bob. Pour aller à la pêche entre deux menus.', 'Avec le bob, je ne vois plus les clients. C’est parfait.'], charlotte: ['Une charlotte. Je ressemble à un champignon à l’hôpital.', 'On va opérer quelqu’un ou on fait des burgers ?'],
    melon: ['Le melon, c’est la classe. Je dis « very good » à tout le monde.', 'Un chapeau melon. J’ai commandé la moustache.'], burger: ['J’ai un burger sur la tête. Un vrai client a essayé de le croquer.', 'Mon fils m’a vu avec le chapeau. Il a demandé à changer de nom.'], rien: ['Rien sur la tête ? Tu vas en trouver, des cheveux.', 'Enfin ! Mon brushing va servir à quelque chose.'], std: ['Ma casquette à moi, je la garde. On a vécu des choses.', 'Chacun sa casquette. La démocratie.']
  },
  top: {
    tee: ['Un t-shirt. Simple. Il aura des taches dans quatre minutes.', 'On respire dedans. C’est tout ce que je demande.'], polo: ['Le polo, ça fait vendeur de téléphones.', 'Avec le col relevé, je suis carrément le patron.'], chemise: ['Une chemise. Je vais devoir la repasser. Apprends-moi.', 'Ma grand-mère va croire que je travaille à la banque.'], raglan: ['Deux couleurs. Mon côté gauche aime bien, mon côté droit aussi.', 'Ça fait équipe de baseball. On perd avec le sourire.'],
    raye: ['La marinière. Il manque le bateau.', 'Les rayures me grossissent. Ou alors c’est les frites.'], hawai: ['Des fleurs partout. Une abeille me suit depuis midi.', 'Je suis en vacances toute la journée. Sauf que non.'], salo: ['La salopette. Pour aller aux toilettes, il faut un plan.', 'Je me sens prêt à réparer un tuyau ou une princesse.'], gilet: ['Le gilet ! Je dis « monsieur » même aux pigeons.', 'Trop classe pour tenir une barquette. Mais classe.'],
    foot: ['Un maillot. J’ai demandé le numéro dix. J’ai eu le trente-sept.', 'À chaque commande prête, je lève les bras.'], sweat: ['Un sweat à capuche. Je dors debout, c’est merveilleux.', 'La capuche a trempé dans la sauce. Elle est meilleure, maintenant.']
  },
  apr: {
    blanc: ['Un tablier blanc. Blanc. Dans une friterie.', 'Le tablier blanc, c’est un journal intime. On y lit toute ma journée.'], plein: ['Le tablier de couleur cache les taches. Quelqu’un a réfléchi.'], demi: ['Le demi-tablier protège mes genoux. Mon ventre se débrouille.'], cuir: ['Le tablier en cuir ! Je forge des steaks.', 'Ça pèse quatre kilos. Mes épaules t’écrivent une lettre.'],
    jean: ['Le jean, ça ne se lave jamais. C’est la règle.'], bavoir: ['Un bavoir géant. J’ai un diplôme, moi.', 'Mon ex est passée. J’avais le bavoir. Voilà.'], rien: ['Sans tablier ? Mon pantalon est devenu un plat du jour.']
  },
  acc: {
    noeud: ['Le nœud papillon m’étrangle, mais avec élégance.'], cravate: ['La cravate a pris feu. Trois fois. Je te préviens.'], badge: ['Mon prénom sur la poitrine. Un client m’a tutoyé jusqu’au parking.'], chaine: ['La chaîne en or ? Elle déteint. J’ai le cou vert.', 'Je sers des nuggets avec une chaîne. Je suis au sommet.'], lunettes: ['Les lunettes noires. Je n’ai pas vu un client de la journée.'],
    foulard: ['Le foulard me va bien. J’ai pris soixante selfies.'], micro: ['J’ai un casque micro. Il n’est branché à rien. Je parle quand même.'], gants: ['Les gants blancs. Je me sens comme un magicien. Ou un mime.'], oreilles: ['Des oreilles de vache. Au-dessus d’un grill. Tu vois le problème ?', 'Un enfant m’a caressé. J’ai aimé. On n’en parle plus.']
  }
};
const UTRL = {   // la petite phrase de chaque caractère : [content, pas content]
  machine: ['Ça ne me ralentit pas. Validé.', 'Ça me ralentit de deux secondes par burger. Deux.'], pause: ['On peut dormir dedans ? Alors oui.', 'Il n’y a même pas de poche pour mon téléphone.'], ancien: ['J’en ai porté neuf, des tenues. Celle-là passe.', 'La tenue de 2009, elle, avait une âme.'], influ: ['Lumière, story, trois mille vues. Merci qui ?', 'Je ne peux pas poster ça. J’ai une communauté.'],
  gratteur: ['On garde la tenue si on part ? Je demande.', 'On est payés plus, avec ça ? Non ? Bon.'], raleur: ['Bon. C’est moins pire que toi.', 'C’est moche, ça gratte et il pleut.'], tchatche: ['Sept clientes m’ont fait un compliment. Huit, avec ma mère.', 'Même moi, je ne peux pas vendre ça.'], perfect: ['Les coutures sont droites. Je suis ému.', 'La couture de gauche fait trois millimètres de plus.'],
  timide: ['… C’est bien. On me voit moins.', '… Tout le monde me regarde. C’est horrible.'], drama: ['J’ai pleuré en l’enfilant. De joie. De tout.', 'Tu veux m’humilier. Dis-le. DIS-LE.'], leader: ['Avec ça, on ressemble à une équipe. Enfin.', 'Je dois donner des ordres habillé comme ça ?'], gaffeur: ['Je l’ai mise à l’endroit du premier coup ! Presque.', 'Je l’ai déjà déchirée. Pardon.'],
  sportif: ['Je peux faire des pompes dedans. J’en ai fait quarante.', 'Impossible de lever les bras. Regarde. Tu vois ?'], artiste: ['Il y a une intention. Une vraie. Bravo.', 'Ces couleurs ensemble, c’est une agression.'], comique: ['Je suis ridicule. C’est mon rêve depuis tout petit.', 'Même pas drôle. Juste triste. Dommage.'], ambi: ['Bien. Je garderai la même quand je prendrai ta place.', 'Je ne deviendrai pas directeur dans cette tenue.']
};
function uniOpin(p, u, used) {
  const v = uniVal(u), k = TR(p).k, j = hsh(p.id + uniKey(u)) % 21 / 10 - 1; let s = (v.s - 5) * (k === 'influ' || k === 'artiste' ? 0.55 : 0.28) + (v.c - 5.6) * (k === 'sportif' || k === 'pause' ? 0.6 : 0.36) - v.r * (k === 'comique' ? -0.32 : k === 'timide' || k === 'ambi' ? 0.42 : 0.2) + (k === 'perfect' || k === 'leader' ? (v.p - 5) * 0.28 : 0) - (k === 'raleur' ? 1 : 0) - (k === 'ancien' ? 0.5 : 0) + j;
  s = clamp(s, -3, 3); const good = s >= 0, pool = []; const add = (t, w) => { if (t && !used.includes(t)) for (let i = 0; i < w; i++) pool.push(t); };
  for (const [g, key] of [['hat', u.hat], ['top', u.top], ['apr', u.apr], ['acc', u.acc]]) for (const t of (UOP[g][key] || [])) add(t, g === 'hat' ? 2 : 1); const L = UTRL[k]; if (L) add(L[good ? 0 : 1], 4);
  const x = pool.length ? pick(pool) : good ? 'Ça va.' : 'Bof.'; used.push(x); return {p, s, x};
}
const uopW = s => s > 1.4 ? ['😍', 'adore', 'good'] : s > 0.2 ? ['🙂', 'aime bien', 'good'] : s > -0.9 ? ['😐', 'bof', 'mut'] : ['😤', 'déteste', 'bad'];

// ---------- Chaque mois ----------
function mkMonth() {
  const K = mkOf(), b = S.co.brand; if (!K) return; if (K.f.um) K.f.um = Math.abs(K.f.um) < 0.4 ? 0 : K.f.um * 0.86; if (K.f.buzz) K.f.buzz = Math.abs(K.f.buzz) < 0.004 ? 0 : K.f.buzz * 0.62;
  for (const u of ownUnits()) if (u.th && !(u.build > 0)) b.N = clamp(b.N + thFx(u, u.th).N * 0.25 / Math.max(1, ownUnits().length / 6), 0, 99);
  if (K.ms) mascMonth(K, b); adMonth(K, b);
}
// ce que disent les clients de ta marque
function mkSay(u) {
  const K = mkU(u); if (!K) return null; const L = [], b = S.co.brand, A = K.ads.filter(a => S.t - a.t < 7 && a.on), T = thOf(u);
  if (K.slog) L.push('« ' + K.slog + ' » Ça me trotte dans la tête depuis mardi.', 'Mon fils répète « ' + K.slog + ' » à l’école. On est convoqués.'); if (A.length) { const a = pick(A); L.push(...adSay(a)); }
  if (K.ms) L.push(mNm(K) + ' m’a fait un câlin. Je crois que j’en avais besoin.', 'C’est normal que ' + mNm(K) + ' me regarde comme ça ?', 'Ma fille veut épouser ' + mNm(K) + '. On en discute.');
  if (T) L.push(...(THSAY[u.th] || [])); if (K.uni.r > 6 || uniVal(K.uni).r > 5) L.push('Ils ont perdu un pari, les employés ?', 'J’ai pris une photo de votre tenue. C’est pour ma sœur. Elle déprime.'); if (K.f.lg && S.t - K.f.lg < 5) L.push('Vous avez changé de logo ? J’ai cru que je m’étais trompé de rue.');
  return L.length ? pick(L) : null;
}
const THSAY = {
  diner: ['J’ai commandé un milk-shake et un divorce. Ça va avec le décor.', 'Mon père a dansé. On ne l’avait pas vu danser depuis 1987.'], street: ['Le graffiti, il était déjà là ou c’est vous ?', 'Ma bombe de peinture est restée dans mon sac. Par respect.'], jungle: ['Le perroquet m’a traité de radin. Il a raison.', 'Une plante a mangé ma frite. Je vous jure.'],
  gaming: ['Mon fils a levé la tête de son écran. Il a dit « bonjour ». On a pleuré.', 'Je n’y vois rien. J’ai mordu dans ma serviette.'], plage: ['J’ai du sable dans mon burger. J’adore. C’est comme en vacances.', 'Le crabe a pris ma place. Je n’ai rien osé dire.'], chateau: ['J’ai demandé une fourchette. On m’a montré la porte. Quel réalisme.', 'L’armure a bougé. Je le sais. Elle le sait.'],
  espace: ['Vous captez quoi, ici, comme réseau ? Moi, j’ai « Mars ».', 'Le sol est gelé. C’est normal, dans l’espace ?'], tokyo: ['Le tabouret mesure trente centimètres. Je suis coincé.', 'J’ai dit « arigato » au caissier. Il s’appelle Thierry.'], western: ['J’ai poussé la porte d’un coup d’épaule. Elle s’ouvrait vers moi.', 'Quelqu’un a dit « cette ville est trop petite ». C’était pour la queue.'],
  disco: ['Je suis venu manger, je repars avec une entorse.', 'La boule m’a mis un reflet dans l’œil. J’ai vu ma jeunesse.'], luxe: ['On m’a tiré ma chaise. J’ai cru qu’on me volait.', 'J’ai mis une cravate pour des nuggets. Je ne regrette rien.'], ferme: ['La poule m’a jugé. Longuement.', 'Mon burger est arrivé avec une plume. C’est du frais.']
};
