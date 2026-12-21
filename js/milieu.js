'use strict';
// ===================== LE MILIEU : business illégaux, équipe de l'ombre, gangs, enquête, procès, prison, sortie =====================
const MIL_R = [
  {n: 'Petite main', e: '🧤', r: 0}, {n: 'Homme de confiance', e: '🤝', r: 50}, {n: 'Lieutenant', e: '🎖️', r: 180},
  {n: 'Caïd', e: '😎', r: 450}, {n: 'Boss', e: '🦁', r: 950}, {n: 'Parrain', e: '👑', r: 1800}
];
const GANGS = {
  mario: {n: 'La Famille de Tonton Mario', c: 'Tonton Mario', e: '🕴️', d: 'Costumes trop grands, poignées de main trop longues', b: 'Blanchiment moins cher (commission −5 %)', pow: 62},
  veuve: {n: 'Le clan de la Veuve Moutarde', c: 'la Veuve Moutarde', e: '🕶️', d: 'Trois maris, trois enterrements, zéro question', b: 'Trafic +15 %', pow: 55},
  frangins: {n: 'Les Frangins Cornichon', c: 'les Frangins Cornichon', e: '👬', d: 'Deux jumeaux qui finissent les phrases l’un de l’autre, et les gens aussi', b: 'Racket +20 %', pow: 48},
  minuit: {n: 'La Bande de Minuit', c: 'la Bande de Minuit', e: '🏍️', d: 'Des motards qui mangent des kebabs à 4 h du mat', b: 'Coups moins risqués', pow: 42}
};
const TURF = {
  gare: {n: 'La Gare', e: '🚉', v: 1.4, g: 'veuve'}, docks: {n: 'Les Docks', e: '⚓', v: 1.5, g: 'mario'},
  centre: {n: 'Le Vieux Centre', e: '⛪', v: 1.6, g: 'mario'}, halles: {n: 'Les Halles', e: '🥬', v: 1.1, g: 'frangins'},
  zone: {n: 'La Zone Commerciale', e: '🛒', v: 1.2, g: 'frangins'}, tours: {n: 'Les Grandes Tours', e: '🏢', v: 1, g: 'veuve'},
  stade: {n: 'Le Quartier du Stade', e: '🏟️', v: 0.9, g: 'minuit'}, noctis: {n: 'La Rue des Boîtes', e: '🪩', v: 1.3, g: 'minuit'}
};
const SHADOW = {
  compta: {n: 'Comptable véreux', e: '🧮', d: 'Blanchit plus, prend moins de commission', sal: 1800},
  brute: {n: 'Gros bras', e: '💪', d: 'Ta force : quartiers, guerres, protection', sal: 1200},
  chauffeur: {n: 'Chauffeur', e: '🏎️', d: 'Coups moins risqués', sal: 1100},
  guet: {n: 'Guetteur', e: '👀', d: 'Le dossier des flics monte moins vite', sal: 900},
  diplo: {n: 'Négociateur', e: '🗣️', d: 'Les gangs t’aiment un peu plus chaque mois', sal: 1400}
};
const DOS_ST = [
  {n: 'Inconnu au bataillon', d: 'La police ne sait même pas que tu existes.', v: 0}, {n: 'Un nom dans un carnet', d: 'On a parlé de toi. Rien de concret.', v: 15},
  {n: 'Filature', d: 'Une voiture grise revient souvent dans ta rue.', v: 35}, {n: 'Sur écoute', d: 'Ton téléphone fait un petit clic bizarre.', v: 55},
  {n: 'Perquisition imminente', d: 'Le juge a signé des papiers. Ça sent le roussi.', v: 75}, {n: 'Mandat d’arrêt', d: 'Ils arrivent.', v: 90}
];
const TRAF = [0, 2500, 7000, 18000], RACK = [0, 1500, 3800], LAVP = [0, 0.06, 0.14, 0.28], FRAU = [0, 0.05, 0.12];

function newMil() {
  const g = {}, t = {};
  for (const k in GANGS) g[k] = {pow: GANGS[k].pow, rel: 45, war: false, ally: false, dead: false};
  for (const k in TURF) t[k] = TURF[k].g;
  return {on: false, out: null, pat: null, rank: 0, res: 0, sale: 0, off: 0, offOn: false, ecran: false, traf: 0, rack: 0, lav: 0, frau: 0, flic: false, elu: false,
    dos: 0, st: 0, crew: [], cand: null, gangs: g, turf: t, debt: null, hit: 0, trial: null, gel: 0, jail: null, cav: 0, last: null};
}
function ensureMil(o) {
  const d = newMil(), m = Object.assign({}, d, o || {});
  m.gangs = Object.assign(d.gangs, m.gangs); m.turf = Object.assign(d.turf, m.turf); m.crew = m.crew || [];
  return m;
}
// ---------- Outils ----------
const M = () => S.mil;
const inMil = () => S.mil.on && S.crime.prison <= 0;
const myTurf = () => Object.keys(TURF).filter(k => S.mil.turf[k] === 'me');
const crewOf = r => S.mil.crew.filter(p => p.role === r);
const best = r => crewOf(r).reduce((a, p) => Math.max(a, p.sk), 0);
const liveGangs = () => Object.keys(GANGS).filter(k => !S.mil.gangs[k].dead);
const gangPow = k => { const g = S.mil.gangs[k]; return g.pow * 0.75 + Object.values(S.mil.turf).filter(x => x === k).length * 4; };
const milForce = () => Math.round(8 + S.mil.rank * 9 + sum(crewOf('brute'), p => p.sk * 5) + S.mil.crew.length * 2 + liveGangs().filter(k => S.mil.gangs[k].ally).length * 10);
const milCan = a => S.mil.sale + Math.max(0, S.cash) >= a;
function milPay(a) { a = Math.round(a); const d = Math.min(S.mil.sale, a); S.mil.sale -= d; S.cash -= a - d; }
const poor = a => milCan(a) ? false : 'Il te manque du liquide';
const inf = a => Math.round(a * S.eco.infl);
// effets : sale (argent sale), res (respect), dos (dossier) + tous les effets classiques
function mok(t, o) {
  o = Object.assign({}, o); const m = S.mil, p = [];
  if (o.sale) { m.sale = Math.max(0, m.sale + o.sale); p.push('💼 ' + sfmt(o.sale)); }
  if (o.res) { m.res = Math.max(0, m.res + o.res); p.push('respect ' + (o.res > 0 ? '+' : '−') + Math.abs(Math.round(o.res))); }
  if (o.dos) m.dos = clamp(m.dos + o.dos);
  delete o.sale; delete o.res; delete o.dos;
  return t + (p.length ? ' (' + p.join(', ') + ')' : '') + fx(o);
}
function pauseAll() { const m = S.mil, c = S.crime; m.traf = m.rack = m.lav = m.frau = 0; c.black = 0; c.noire = 0; c.cut = false; c.mafia = false; }
const milBusy = () => S.mil.traf || S.mil.rack || S.mil.lav || S.mil.frau || S.crime.black || S.crime.noire || S.crime.cut || S.crime.mafia;
function maybeDie(p, why, alive) { if (chance(p)) { pushModal(deathModal(why)); return '…'; } return alive; }
const riskTxt = p => p < 0.03 ? 'Risque de mort : très faible' : p < 0.08 ? 'Risque de mort : faible' : p < 0.16 ? '☠️ Risque de mort : réel' : '☠️ Risque de mort : élevé';

// ---------- Entrer dans le milieu ----------
function joinGang(k) {
  const m = S.mil; m.on = true; m.out = null; m.pat = k; m.gangs[k].rel = Math.max(65, m.gangs[k].rel); m.rank = Math.min(m.rank, 2); m.res = Math.max(m.res, MIL_R[m.rank].r);
  S.crime.gris = true; ach('milieu'); logm('🕶️ Tu entres dans le milieu, sous l’aile de : ' + GANGS[k].n + '.');
  return mok('Bienvenue dans la famille. Ton patron touche 20 % de ce que tu gagnes.', {heat: 4, res: 5});
}
act('entrer', {l: 'Entrer dans le milieu', d: 'Choisis qui te prend sous son aile', menu: true, max: 99, ok: () => S.mil.on ? 'Tu y es déjà' : S.mil.out != null && S.t - S.mil.out < 6 ? 'Tu viens de te ranger. Laisse passer 6 mois' : true,
  f: () => ({e: '🕶️', cat: 'mil', title: 'Qui te parraine ?', text: '<p>Tu commences tout en bas : petite main. Au grade de caïd, tu pourras prendre ton indépendance. Et tu pourras te ranger quand tu veux, mais plus tu montes, plus la sortie coûte cher.</p>',
    choices: liveGangs().map(k => ({l: GANGS[k].e + ' ' + GANGS[k].n, s: GANGS[k].d + '. ' + GANGS[k].b, f: () => joinGang(k)})).concat([{l: 'Non, je reste clean'}])})});

// ---------- Les coups ----------
function coupRisk(b) { return clamp(b - best('chauffeur') * 0.015 - (S.mil.pat === 'minuit' ? 0.03 : 0) + S.mil.dos / 500 + S.heat / 600, 0.02, 0.85); }
const okRank = r => () => !S.mil.on ? 'Entre d’abord dans le milieu' : S.mil.rank < r ? 'Il faut être ' + MIL_R[r].n.toLowerCase() : S.mil.cav > 0 && r > 0 ? 'Trop risqué en cavale' : true;
function coup(id, o) {
  act(id, {l: o.l, d: o.d, h: o.h, max: o.max || 1, ok: okRank(o.r), f: () => {
    if (!chance(coupRisk(o.risk))) return mok(pick(o.win), {sale: inf(rnd(o.g[0], o.g[1])), res: o.res, dos: o.dos, heat: o.heat, stress: 3});
    return {e: '🚨', cat: 'mil', title: 'Ça tourne mal', text: `<p>${pick(o.lose)}</p>`, choices: [
      {l: 'Tout lâcher et courir', s: 'Tu perds le butin, mais tu limites la casse', f: () => mok('Tu cours comme si le drive fermait dans deux minutes.', {dos: o.dos + 3, stress: 8, health: -2, res: -2})},
      {l: 'Finir le coup quand même', s: 'Une chance sur deux', f: () => chance(0.5) ? mok('Au culot. Ça passe, et on en parle déjà.', {sale: inf(rnd(o.g[0], o.g[1])), res: o.res * 1.5, dos: o.dos * 2, heat: 6}) : mok('Mauvais choix. On t’a vu, et bien vu.', {dos: 14 + o.dos, heat: 14, stress: 12, health: -6})},
      {l: 'Dire que t’es juste le livreur', s: 'Sur un malentendu…', f: () => chance(0.35) ? mok('« Et les frites, elles sont pour qui ? » Ils t’ont cru.', {res: 3, stress: 5}) : mok('Personne n’a commandé de pizza.', {dos: o.dos + 9, heat: 8, stress: 8})}]};
  }});
}
coup('course', {l: 'Faire une course discrète', d: 'Un sac, une adresse, zéro question', h: 7, max: 3, r: 0, risk: 0.07, g: [350, 900], res: 4, dos: 1, heat: 2, win: ['Sac livré, pourboire encaissé.', 'Livré en 12 minutes. Mieux qu’une appli.'], lose: ['Deux agents contrôlent la rue pile à ton arrivée.', 'Le client a déménagé. Au commissariat.']});
coup('guetter', {l: 'Tenir la porte d’une salle clandestine', d: 'Poker dans une arrière-cuisine', h: 9, max: 2, r: 0, risk: 0.05, g: [500, 1100], res: 5, dos: 1, heat: 2, win: ['Nuit calme. Un joueur t’a même filé ses jetons.', 'Tu as recalé un type louche. Le patron apprécie.'], lose: ['Descente surprise, tout le monde se cache dans la chambre froide.']});
coup('camion', {l: 'Le camion de steaks', d: '900 kg de bœuf qui changent de propriétaire', h: 14, r: 1, risk: 0.2, g: [7000, 18000], res: 14, dos: 4, heat: 6, win: ['Tout le quartier fait des barbecues ce week-end.', 'Steaks revendus avant même d’avoir décongelé.'], lose: ['Le camion transporte en fait 900 kg de salade. Et l’alarme marche.', 'Le chauffeur du camion est ceinture noire.']});
coup('entrepot', {l: 'Vider un entrepôt de friteuses', d: 'Du matos pro, revendu sous le manteau', h: 16, r: 2, risk: 0.25, g: [20000, 48000], res: 24, dos: 7, heat: 8, win: ['Douze friteuses neuves, zéro facture.'], lose: ['Le vigile fait sa ronde avec trois chiens, dont un qui court vite.']});
act('siecle', {l: 'Le coup du siècle : la recette secrète', d: 'Un coffre, une sauce, un concurrent très énervé', h: 24, max: 1, menu: true, ok: () => { const r = okRank(3)(); return r !== true ? r : S.hours < 24 ? 'Il te faut 24 h de temps libre' : S.t - (S.seen.siecle == null ? -99 : S.seen.siecle) < 18 ? 'Un coup pareil, c’est tous les 18 mois' : S.mil.crew.length < 2 ? 'Il te faut au moins 2 personnes dans ton équipe' : true; },
  f: () => { const k = otherRival(''), base = coupRisk(0.5), go = (cost, dr, mul) => () => {
      S.hours -= 24; S.seen.siecle = S.t; milPay(cost);
      if (chance(base + dr)) { const p = pick(S.mil.crew); p.loy = clamp(p.loy - 20); return mok('Fiasco. L’alarme joue le jingle de ' + rr(k) + ' à fond. ' + first(p) + ' t’en veut à mort.', {dos: 28, heat: 20, stress: 15, res: -10}); }
      S.rivals[k].N = clamp(S.rivals[k].N - 4, 20, 99); logm('🧪 Le coup du siècle : la recette de ' + rr(k) + ' s’est envolée.'); ach('siecle');
      return mok('La recette est à toi, puis à un acheteur anonyme.', {sale: inf(rnd(120000, 260000) * mul), res: 70, dos: 12, heat: 12, happy: 8}); };
    return {e: '🧪', cat: 'mil', title: 'La recette de ' + rr(k), text: `<p>La sauce mythique de <b>${esc(rr(k))}</b> dort dans un coffre au siège. Un acheteur est prêt à payer une fortune. Comment tu la joues ?</p>`, choices: [
      {l: 'À l’arrache, ce soir', s: 'Gratuit · risque ' + Math.round(clamp(base + 0.12, 0, 0.95) * 100) + ' %', f: go(0, 0.12, 1)},
      {l: 'Préparé proprement', s: fmt(inf(15000)) + ' · risque ' + Math.round(clamp(base - 0.08, 0.05, 0.95) * 100) + ' %', dis: poor(inf(15000)), f: go(inf(15000), -0.08, 1)},
      {l: 'La totale, avec un complice sur place', s: fmt(inf(45000)) + ' · risque ' + Math.round(clamp(base - 0.22, 0.05, 0.95) * 100) + ' %', dis: poor(inf(45000)), f: go(inf(45000), -0.22, 1.2)},
      {l: 'Laisser tomber'}]}; }});
act('intimider', {l: 'Intimider un concurrent', d: 'Tes gros bras vont « goûter » chez lui', h: 6, max: 1, ok: () => { const r = okRank(1)(); return r !== true ? r : hasCo() !== true ? hasCo() : crewOf('brute').length ? true : 'Il te faut un gros bras'; }, f: () => {
  if (chance(0.18)) return mok('Un client a tout filmé. Tes gars font 2 millions de vues.', {dos: 9, heat: 12, N: -4, rep: -5});
  for (const u of S.co.units) u.boost += 0.12; return mok('Le concurrent baisse le rideau quelques semaines. Ses clients viennent chez toi.', {res: 6, dos: 3, heat: 5}); }});
act('menage', {l: 'Faire le ménage', d: 'Tu fais oublier ton nom : le dossier baisse', h: 12, max: 2, ok: () => S.mil.dos > 3 ? true : 'Rien à nettoyer', f: () => mok('Tu ranges, tu te fais discret, tu souris aux voisins.', {dos: -7, heat: -4, stress: 2})});

// ---------- Réglages des business ----------
function setMil(k, v) {
  const m = S.mil; v = +v;
  if (k === 'traf' && v > Math.min(3, m.rank + 1)) return toastMil('Ton grade est trop bas pour ce niveau.');
  if (k === 'rack' && v && !myTurf().length) return toastMil('Il te faut d’abord un quartier.');
  if (k === 'lav' && v === 3 && m.rank < 2 && !best('compta')) return toastMil('Il faut un comptable véreux ou le grade de lieutenant.');
  if ((k === 'lav' || k === 'frau') && v && !(S.co && S.co.units.length)) return toastMil('Il te faut au moins un resto.');
  if (['traf', 'rack', 'lav', 'frau'].includes(k)) m[k] = v;
}
function toastMil(t) { note(t); return null; }
act('pause', {l: 'Tout mettre en pause', d: 'Coupe tous les business illégaux d’un coup, tu restes dans le milieu', menu: true, max: 99, jail: true, ok: () => milBusy() ? true : 'Tout est déjà à l’arrêt', f: () => { pauseAll(); return 'Tout est coupé. Le dossier va redescendre tout doucement.'; }});
act('ecran', {l: 'Monter une société écran', d: 'Le dossier monte 25 % moins vite', cost: () => inf(25000), max: 1, ok: () => S.mil.ecran ? 'Déjà en place' : S.mil.on ? (S.mil.rank < 1 ? 'Il faut être homme de confiance' : true) : 'Entre d’abord dans le milieu', f: () => { S.mil.ecran = true; return mok('« Holding Cornichon & Associés » voit le jour.', {dos: 2}); }});
act('offshore', {l: 'Compte aux îles Ketchup', d: 'À l’abri des saisies, et ça ressort propre', menu: true, max: 99, ok: () => S.mil.offOn || (S.mil.on && S.mil.rank >= 2) ? (S.mil.gel > 0 ? 'Tes comptes sont gelés' : true) : 'Il faut être lieutenant', f: () => offModal()});
const pressing = () => Math.min(S.mil.sale, inf(2500 + S.mil.rank * 2500));
act('pressing', {l: 'Le pressing du cousin', d: 'Petites sommes, sans resto, commission de 40 %', h: 3, max: 1, ok: () => S.mil.gel > 0 ? 'Tes comptes sont gelés' : S.mil.sale < 100 ? 'Pas d’argent sale' : true, f: () => { const a = pressing(); ach('blanchi'); return mok('Il ressort repassé, plié, et propre.', {sale: -a, cash: Math.round(a * 0.6), dos: 1}); }});
function offModal() {
  const m = S.mil;
  if (!m.offOn) return {e: '🏝️', cat: 'mil', title: 'Les îles Ketchup', text: `<p>Un banquier bronzé t’ouvre un compte sans nom. Frais d’ouverture : ${fmt(inf(40000))}.</p>`, choices: [{l: 'Ouvrir le compte', dis: poor(inf(40000)), f: () => { milPay(inf(40000)); m.offOn = true; return offModal(); }}, {l: 'Annuler'}]};
  const dep = p => ({l: 'Déposer ' + (p === 1 ? 'tout' : 'la moitié de') + ' ton argent sale', s: fmt(m.sale * p) + ' · frais 10 %', dis: m.sale < 100 ? 'Pas d’argent sale' : false, f: () => { const a = m.sale * p; m.sale -= a; m.off += a * 0.9; return 'Valise partie au soleil : ' + fmt(a * 0.9) + '.'; }});
  const used = S.used.rapat ? 'Déjà fait ce mois-ci' : m.off < 100 ? 'Compte vide' : false, cap = Math.min(m.off, inf(60000 * (m.rank + 1)));
  return {e: '🏝️', cat: 'mil', title: 'Compte aux îles Ketchup', text: `<div class="plan"><div><span>Sur le compte</span><b>${fmt(m.off)}</b></div><div><span>Argent sale chez toi</span><b>${fmt(m.sale)}</b></div></div><p class="mut sm">Le rapatriement finit propre sur ton compte perso, une fois par mois, avec un plafond selon ton grade.</p>`,
    choices: [dep(0.5), dep(1), {l: 'Rapatrier ' + fmt(cap), s: 'Frais 15 % · fait monter le dossier', dis: used, f: () => { S.used.rapat = 1; m.off -= cap; ach('blanchi'); return mok('L’argent rentre par la grande porte.', {cash: Math.round(cap * 0.85), dos: 3 + cap / inf(60000)}); }}, {l: 'Fermer'}]};
}
act('flic', {l: 'Un ami au commissariat', d: '4 000 €/mois : tu vois ton dossier et il monte moins vite', menu: true, max: 99, ok: () => S.mil.flic ? true : okRank(1)(), f: () => { S.mil.flic = !S.mil.flic; return S.mil.flic ? 'Le brigadier adore tes menus XL.' : 'Plus d’enveloppe, plus d’infos.'; }});
act('elu', {l: 'Un ami à la mairie', d: '10 000 €/mois : procès plus doux, saisies divisées par deux', menu: true, max: 99, ok: () => S.mil.elu ? true : okRank(3)(), f: () => { S.mil.elu = !S.mil.elu; return S.mil.elu ? 'L’adjoint au maire inaugure ton resto avec un grand sourire.' : 'Il ne te connaît plus.'; }});

// ---------- L'équipe de l'ombre ----------
const crewMax = () => S.mil.rank + 1;
act('ombre', {l: 'Recruter dans l’ombre', d: 'Trois candidats par mois', menu: true, max: 99, ok: () => !inMil() ? 'Entre d’abord dans le milieu' : S.mil.crew.length >= crewMax() ? 'Équipe au complet pour ton grade (' + crewMax() + ')' : true, f: () => {
  const m = S.mil;
  if (!m.cand || m.cand.t !== S.t) m.cand = {t: S.t, l: [0, 1, 2].map(() => { const role = pick(Object.keys(SHADOW)), g = chance(0.5) ? 'h' : 'f', sk = clamp(ri(1, 3) + Math.floor(m.rank / 2), 1, 5); return {id: uid(), n: pick(g === 'h' ? PRENOMS_H : PRENOMS_F) + ' ' + pick(NOMS), e: pick(g === 'h' ? FACES_H : FACES_F), role, sk, loy: ri(35, 80), sal: Math.round(SHADOW[role].sal * (0.6 + sk * 0.35) / 50) * 50}; })};
  return {e: '🤫', cat: 'mil', title: 'Des profils discrets', text: '<p>Payés en liquide chaque mois. Un membre mal payé ou maltraité peut te balancer.</p>',
    choices: m.cand.l.map(p => ({l: p.e + ' ' + p.n + ' · ' + SHADOW[p.role].n, s: 'Talent ' + '★'.repeat(p.sk) + ' · ' + (p.loy > 65 ? 'a l’air fiable' : p.loy > 48 ? 'difficile à lire' : 'regard fuyant') + ' · ' + fmt(inf(p.sal)) + '/mois · ' + SHADOW[p.role].d, f: () => { m.crew.push(p); m.cand.l = m.cand.l.filter(x => x !== p); return first(p) + ' rejoint l’équipe.'; }})).concat([{l: 'Personne ce mois-ci'}])}; }});
function shadowModal(id) {
  const m = S.mil, p = m.crew.find(x => x.id === id); if (!p) return null;
  const once = 'sh' + id, used = S.used[once] ? 'Déjà fait ce mois-ci' : S.crime.prison > 0 ? 'Impossible depuis ta cellule' : false, a = inf(p.sal * 2);
  return {e: p.e, cat: 'mil', title: p.n, text: `<p>${SHADOW[p.role].e} <b>${SHADOW[p.role].n}</b> · ${'★'.repeat(p.sk)} · ${fmt(inf(p.sal))}/mois</p>${gaugeRow('🫱 Loyauté', p.loy)}<p class="mut sm">${SHADOW[p.role].d}.</p>`, choices: [
    {l: 'Lui glisser une prime', s: fmt(a) + ' · loyauté +', dis: used || poor(a), f: () => { S.used[once] = 1; milPay(a); p.loy = clamp(p.loy + 14); return first(p) + ' t’offre un café. Première fois.'; }},
    {l: 'Lui rappeler qui commande', s: 'Quitte ou double', dis: used, f: () => { S.used[once] = 1; if (chance(0.55)) { p.loy = clamp(p.loy + 8); return first(p) + ' a compris le message.'; } p.loy = clamp(p.loy - 16); return first(p) + ' hoche la tête, mais ses yeux disent autre chose.'; }},
    {l: 'Le former', s: fmt(a * 2) + ' · talent +1', dis: used || (p.sk >= 5 ? 'Déjà au top' : poor(a * 2)), f: () => { S.used[once] = 1; milPay(a * 2); p.sk++; p.sal = Math.round(p.sal * 1.25 / 50) * 50; return first(p) + ' passe au niveau supérieur.'; }},
    {l: 'S’en séparer', s: p.loy < 40 ? 'Il risque de parler' : 'Ça devrait bien se passer', f: () => { m.crew = m.crew.filter(x => x !== p); if (chance((60 - p.loy) / 100)) return mok(first(p) + ' est parti direct au commissariat.', {dos: 15}); return first(p) + ' s’en va avec un carton et un grand silence.'; }},
    {l: 'Fermer'}]};
}

// ---------- Quartiers ----------
function turfModal(k) {
  const m = S.mil, T = TURF[k], o = m.turf[k];
  if (o === 'me') return {e: T.e, cat: 'mil', title: T.n, text: `<p>Ce quartier est à toi. Valeur ×${NF1.format(T.v)}.</p>`, choices: [{l: 'Le céder à un gang', s: 'Tu lâches le quartier et tu gagnes un ami', f: () => { const g = pick(liveGangs()); if (!g) return 'Il n’y a plus aucun gang pour le reprendre.'; m.turf[k] = g; m.gangs[g].rel = clamp(m.gangs[g].rel + 25); m.gangs[g].war = false; if (!myTurf().length) m.rack = 0; return mok(GANGS[g].n + ' récupère ' + T.n + '.', {sale: inf(12000 * T.v), res: -10}); }}, {l: 'Fermer'}]};
  const G = GANGS[o], g = m.gangs[o], f = milForce(), gp = gangPow(o), p = clamp(0.5 + (f - gp) / 90, 0.06, 0.93), price = inf(38000 * T.v), d = clamp(0.02 + (gp - f) / 700, 0.01, 0.12);
  const block = !m.on ? 'Entre d’abord dans le milieu' : S.crime.prison > 0 ? 'Impossible depuis ta cellule' : m.rank < 1 ? 'Il faut être homme de confiance' : m.pat === o ? 'C’est ton patron. Prends d’abord ton indépendance' : g.ally ? 'C’est ton allié' : S.used.turf ? 'Un seul mouvement par mois' : false;
  return {e: T.e, cat: 'mil', title: T.n, text: `<p>Tenu par <b>${esc(G.n)}</b>. Valeur ×${NF1.format(T.v)}.</p>${gaugeRow('💪 Ta force', f)}${gaugeRow('🥊 Leur force', gp)}`, choices: [
    {l: 'Le prendre de force', s: '12 h · ' + Math.round(p * 100) + ' % de réussite · ' + riskTxt(d), dis: block || (S.hours < 12 ? 'Pas assez de temps libre' : false), f: () => {
      S.used.turf = 1; S.hours -= 12; g.rel = clamp(g.rel - 25);
      if (chance(p)) { m.turf[k] = 'me'; g.pow = clamp(g.pow - 8); ach('quartier'); logm('🗺️ ' + T.n + ' est à toi.'); return mok(T.n + ' change de main.', {res: 25, dos: 5, heat: 8, stress: 6}); }
      for (const b of crewOf('brute')) b.loy = clamp(b.loy - 6);
      return maybeDie(d, 'Une bataille de quartier de trop.', mok('Repoussés. Tes gars rentrent en boitant.', {health: -14, res: -6, dos: 5, heat: 8, stress: 10})); }},
    {l: 'Le racheter', s: fmt(price) + ' · personne ne saigne', dis: block || (g.war ? 'Vous êtes en guerre' : g.rel < 45 ? 'Ils ne t’aiment pas assez (il faut 45)' : poor(price)), f: () => { S.used.turf = 1; milPay(price); m.turf[k] = 'me'; ach('quartier'); logm('🗺️ Tu rachètes ' + T.n + '.'); return mok('Une poignée de main, une valise, un quartier.', {res: 15, dos: 2}); }},
    {l: 'Fermer'}]};
}

// ---------- Gangs ----------
function gangModal(k) {
  const m = S.mil, g = m.gangs[k], G = GANGS[k];
  if (g.dead) return {e: G.e, cat: 'mil', title: G.n, text: '<p>Ce gang n’existe plus.</p>', choices: [{l: 'Fermer'}]};
  const jl = S.crime.prison > 0 ? 'Impossible depuis ta cellule' : !m.on ? 'Tu n’es plus dans le milieu' : false, gift = inf(4000 + m.rank * 3000), loan = inf(20000 * (m.rank + 1)), peace = inf(15000 + g.pow * 600), pat = m.pat === k;
  const ch = [{l: 'Offrir un cadeau', s: fmt(gift) + ' · relation +', dis: jl || (S.used['gf' + k] ? 'Déjà fait ce mois-ci' : poor(gift)), f: () => { S.used['gf' + k] = 1; milPay(gift); g.rel = clamp(g.rel + 11); return 'Un jambon entier et une enveloppe. Ça fait toujours plaisir.'; }}];
  if (g.war) ch.push({l: 'Négocier la paix', s: fmt(peace), dis: jl || poor(peace), f: () => { milPay(peace); g.war = false; g.rel = 35; return mok('La paix est signée sur une nappe en papier.', {stress: -6}); }});
  else if (!pat) {
    ch.push(g.ally ? {l: 'Rompre l’alliance', s: 'Ils vont mal le prendre', dis: jl, f: () => { g.ally = false; g.rel = clamp(g.rel - 35); return 'Vous n’êtes plus amis.'; }} : {l: 'Proposer une alliance', s: 'Force +10, il faut 70 de relation', dis: jl || (g.rel < 70 ? 'Relation trop basse' : m.rank < 2 ? 'Il faut être lieutenant' : false), f: () => { g.ally = true; return mok('Alliance conclue autour d’un kebab.', {res: 10}); }});
    ch.push({l: 'Leur déclarer la guerre', s: 'Quartiers attaqués, danger pour toi', dis: jl || (g.ally ? 'Romps d’abord l’alliance' : m.rank < 2 ? 'Il faut être lieutenant' : false), f: () => { startWar(k); return 'C’est la guerre avec ' + G.c + '.'; }});
  }
  if (pat) ch.push({l: 'Prendre ton indépendance', s: 'Fini les 20 %, mais il va l’avoir mauvaise', dis: jl || (m.rank < 3 ? 'Il faut être caïd' : false), f: () => { m.pat = null; g.rel = clamp(g.rel - 40); if (chance(0.4)) startWar(k); logm('😎 Tu prends ton indépendance.'); return mok('Tu roules pour toi maintenant.' + (g.war ? ' Ton ancien patron sort les crocs.' : ''), {res: 30}); }});
  if (!m.debt) ch.push({l: 'Leur emprunter de l’argent', s: fmt(loan) + ' en liquide, +6 % par mois', dis: jl || (g.rel < 40 ? 'Ils ne te font pas confiance' : g.war ? 'Vous êtes en guerre' : false), f: () => { m.debt = {g: k, a: loan, t: 0}; return mok('Ils comptent les billets devant toi. Lentement.', {sale: loan}); }});
  else if (m.debt.g === k) ch.push({l: 'Rembourser ta dette', s: fmt(m.debt.a), dis: poor(m.debt.a), f: () => { milPay(m.debt.a); m.debt = null; g.rel = clamp(g.rel + 12); return 'Dette effacée. Tout le monde respire.'; }});
  ch.push({l: 'Fermer'});
  return {e: G.e, cat: 'mil', title: G.n, text: `<p>${esc(G.d)}.</p>${gaugeRow('🤝 Relation', g.rel)}${gaugeRow('🥊 Puissance', g.pow)}<p class="mut sm">${pat ? 'C’est ton patron : il prend 20 % du trafic et du racket. ' + G.b + '.' : g.war ? '⚔️ En guerre contre toi.' : g.ally ? '🤝 Allié.' : 'Neutre.'}</p>`, choices: ch};
}
function startWar(k) { const g = S.mil.gangs[k]; g.war = true; g.ally = false; g.rel = Math.min(g.rel, 10); logm('⚔️ Guerre avec ' + GANGS[k].n + '.'); }
function killGang(k) {
  const m = S.mil, g = m.gangs[k]; g.dead = true; g.war = false; g.ally = false; if (m.pat === k) m.pat = null; if (m.debt && m.debt.g === k) m.debt = null;
  for (const t in m.turf) if (m.turf[t] === k) m.turf[t] = 'me'; m.res += 80; logm('🏳️ ' + GANGS[k].n + ' : c’est fini. Leurs quartiers sont à toi.'); note('🏳️ ' + GANGS[k].n + ' dépose les armes !');
}

// ---------- Arrestation et procès ----------
function arrestModal() {
  const m = S.mil, law = S.crime.lawyer ? 1 : 0;
  const charge = pick([m.lav ? 'blanchiment' : null, m.traf ? 'trafic' : null, m.rack ? 'extorsion' : null, m.frau ? 'fraude en bande organisée' : null].filter(Boolean).concat(['association de malfaiteurs']));
  const open = str => { m.trial = {m: 3, str: clamp(str, 15, 100), def: 0, ch: charge, wit: false}; m.dos = 45; m.st = 2; pauseAll(); S.heat = clamp(S.heat - 25); logm('🚔 Mis en examen pour ' + charge + '.'); };
  const bail = inf(12000 + m.rank * 15000);
  return {e: '🚔', cat: 'mil', big: true, title: '6 h du matin : la police', text: `<p>La porte vole. Tu es placé en garde à vue pour <b>${charge}</b>. L’inspecteur pose un dossier épais sur la table, à côté d’un café froid.</p>`, choices: [
    {l: 'Garder le silence', s: law ? 'Ton avocat arrive en courant' : 'Sans avocat, c’est long', f: () => { open(m.dos - 8 - law * 12); return mok('Mis en examen, libre en attendant le procès dans 3 mois. Prépare ta défense.', {stress: 14, rep: -5}); }},
    {l: 'Raconter n’importe quoi', s: 'Tu accuses la mascotte', f: () => { const w = chance(0.35); open(m.dos + (w ? -20 : 10)); return mok(w ? 'Ton histoire est si absurde qu’ils perdent le fil. Procès dans 3 mois.' : 'La mascotte avait un alibi. Procès dans 3 mois.', {stress: 10, rep: -6}); }},
    {l: 'Payer une caution et sortir vite', s: fmt(bail) + ' · dossier un peu plus léger', dis: S.cash < bail ? 'Il faut de l’argent propre' : false, f: () => { S.cash -= bail; open(m.dos - 18); return mok('Dehors avant le déjeuner. Procès dans 3 mois.', {stress: 8, rep: -4}); }},
    {l: 'Balancer tout le monde', s: 'Pas de procès, mais le milieu n’oublie pas', f: () => snitch()}]};
}
function snitch() {
  const m = S.mil; m.trial = null; m.dos = 0; m.st = 0; for (const k of liveGangs()) { m.gangs[k].rel = 0; m.gangs[k].ally = false; }
  const t = leaveMil(); m.hit = 12; logm('🐀 Tu as balancé tout le milieu.');
  return mok('Tu signes 40 pages d’aveux et tu es libre. ' + t + ' Un contrat est posé sur ta tête pendant un an.', {stress: 20, heat: -40, res: -200});
}
function defPower() { const t = S.mil.trial; return Math.round(22 + (S.crime.lawyer ? 20 : 0) + (S.mil.elu ? 14 : 0) + t.def + S.rep * 0.12 - S.crime.record * 5); }
const winP = () => clamp((defPower() - S.mil.trial.str * 0.55 + 28) / 100, 0.04, 0.88);
const hasTrial = () => S.mil.trial ? true : 'Pas de procès en vue';
act('defense', {l: 'Préparer ta défense', d: 'Relire le dossier, trouver les failles', h: 14, max: 2, ok: hasTrial, f: () => { S.mil.trial.def += 7; return ok('Tu as trouvé une date qui ne colle pas.', {stress: 3, skill: 1}); }});
act('expert', {l: 'Payer un grand avocat', d: 'Il plaide en alexandrins', cost: () => inf(18000), max: 1, ok: () => S.mil.trial ? (S.mil.trial.ex ? 'Déjà engagé' : true) : 'Pas de procès en vue', f: () => { S.mil.trial.ex = 1; S.mil.trial.def += 20; return 'Il a déjà fait acquitter une friteuse.'; }});
act('temoin', {l: 'Acheter un témoin', d: 'Ça peut tout changer, ou tout empirer', menu: true, max: 99, ok: () => S.mil.trial ? (S.mil.trial.wit ? 'Déjà tenté' : poor(inf(12000)) || true) : 'Pas de procès en vue', f: () => { const t = S.mil.trial; milPay(inf(12000)); t.wit = true; if (chance(0.6)) { t.def += 24; return 'Le témoin souffre soudain d’amnésie.'; } t.str = clamp(t.str + 16); return ok('Il portait un micro. Aïe.', {stress: 10, heat: 10}); }});
function trialModal() {
  const m = S.mil, t = m.trial, p = winP(), base = Math.round(6 + m.rank * 7 + t.str / 100 * 26);
  const seize = r => {
    const k = r * (m.elu ? 0.5 : 1), d = m.sale * Math.min(1, 0.9 * k), c = Math.max(0, S.cash) * 0.35 * k; m.sale -= d; S.cash -= c; m.gel = 6; let tx = 'Saisies : ' + fmt(d + c);
    if (S.co) { const a = Math.max(0, S.co.cash) * 0.25 * k; S.co.cash -= a; tx += ' + ' + fmt(a) + ' sur la boîte'; const us = S.co.units.filter(u => !(u.build > 0)), n = Math.min(us.length, Math.ceil(us.length * 0.25 * k)); for (let i = 0; i < n; i++) us[i].closed = Math.max(us[i].closed, 4); if (n) tx += ', ' + n + ' resto' + (n > 1 ? 's' : '') + ' sous scellés 4 mois'; }
    return tx + '. Comptes gelés 6 mois.';
  };
  const guilty = (mo, r) => { const why = t.ch; m.trial = null; m.dos = 10; m.st = 0; const s = seize(r); return goPrison(Math.max(2, Math.round(mo)), why) + ' ' + s; };
  return {e: '⚖️', cat: 'mil', big: true, title: 'Ton procès', text: `<p>Le tribunal est plein. Tu es jugé pour <b>${t.ch}</b>. Le procureur réclame <b>${base} mois</b>.</p>${gaugeRow('📁 L’accusation', t.str, true)}${gaugeRow('⚖️ Ta défense', clamp(defPower()))}`, choices: [
    {l: 'Plaider non coupable', s: Math.round(p * 100) + ' % de chances d’acquittement', f: () => { if (chance(p)) { m.trial = null; m.dos = 5; m.st = 0; ach('acquitte'); logm('⚖️ Acquitté !'); return mok('ACQUITTÉ ! Ton avocat pleure, le procureur aussi.', {happy: 20, stress: -15, res: 40, rep: 3}); } return guilty(base, 1); }},
    {l: 'Plaider coupable', s: 'Peine réduite : ' + Math.max(2, Math.round(base * 0.55)) + ' mois, saisies limitées', f: () => guilty(base * 0.55, 0.6)},
    {l: 'Négocier : tu balances le milieu', s: 'Libre, mais contrat sur ta tête', f: () => snitch()},
    {l: 'T’enfuir avant le verdict', s: 'Cavale de 12 mois, au moindre faux pas c’est pire', f: () => { m.trial = null; m.cav = 12; m.dos = 70; m.st = 4; logm('🏃 En cavale !'); return mok('Tu files par la porte des cuisines.', {stress: 20, rep: -12, res: 15, heat: 20}); }}]};
}
function goPrison(mo, why) {
  const c = S.crime; c.prison = Math.max(c.prison, mo); c.record++; S.heat = clamp(S.heat - 40); S.mil.cav = 0; S.mil.dos = Math.min(S.mil.dos, 40); ach('prison'); logm('🔒 Prison : ' + mo + ' mois (' + why + ')');
  if (S.partner) { const p = PP(S.partner); if (p) p.rel -= 20; } startJail(); S.hours = Math.min(S.hours, monthHours());
  return '🔒 Condamné à ' + mo + ' mois de prison ferme.';
}

// ---------- La prison ----------
function startJail() { if (!S.mil.jail) { const g = chance(0.5) ? 'h' : 'f'; S.mil.jail = {resp: 15 + S.mil.rank * 9, tens: 30, prot: null, biz: 0, stash: 0, esc: 0, tel: 0, codet: {n: pick(PRENOMS_H), k: pick(['un faux-monnayeur qui se trompe toujours de couleur', 'un ancien critique gastronomique très remonté', 'un braqueur de boulangeries', 'un pirate informatique allergique au wifi']), rel: 45}}; } }
const J = (o, t) => { const j = S.mil.jail; if (!j) return t; for (const k of ['resp', 'tens', 'esc']) if (o[k]) j[k] = clamp(j[k] + o[k]); if (o.rel) j.codet.rel = clamp(j.codet.rel + o.rel); if (o.stash) j.stash = Math.max(0, j.stash + o.stash); const p = {}; for (const k of ['health', 'happy', 'stress', 'skill', 'heat']) if (o[k]) p[k] = o[k]; return t + fx(p); };
const inJail = () => S.crime.prison > 0 && S.mil.jail ? true : 'Tu n’es pas en prison';
act('codet', {l: 'Discuter avec ton codétenu', d: 'Un allié en cellule, ça change la vie', h: 5, max: 2, jail: true, ok: inJail, f: () => J({rel: 9, stress: -3}, pick(['Il te raconte son procès. Pour la neuvième fois.', 'Vous refaites la carte des burgers de ta marque.', 'Il ronfle, mais c’est un bon gars.']))});
act('gamelle', {l: 'Monter « Le Burger de la cellule 12 »', d: 'Un réchaud, du pain rassis, beaucoup d’amour', h: 10, max: 1, jail: true, ok: () => inJail() !== true ? inJail() : S.mil.jail.biz >= 3 ? 'Business déjà au maximum' : true, f: () => { S.mil.jail.biz++; return J({resp: 9, tens: 4}, S.mil.jail.biz === 1 ? 'Les premiers clients font la queue après la promenade.' : 'Tu ouvres une deuxième cellule. Enfin, un deuxième point de vente.'); }});
act('respectj', {l: 'Te faire respecter', d: 'Respect +, tension +', h: 6, max: 1, jail: true, ok: inJail, f: () => chance(0.65) ? J({resp: 12, tens: 8}, 'Plus personne ne touche à ton dessert.') : J({resp: -5, tens: 10, health: -10, stress: 6}, 'Tu as mal choisi ton adversaire.')});
act('protec', {l: 'Demander la protection d’un gang', d: 'Finies les bagarres, mais tu leur devras un service', menu: true, max: 99, jail: true, ok: () => inJail() !== true ? inJail() : S.mil.jail.prot ? 'Tu es déjà protégé' : true, f: () => ({e: '🛡️', cat: 'mil', title: 'Qui te protège ?', text: '<p>Dans la cour, chacun a son banc.</p>', choices: liveGangs().map(k => ({l: GANGS[k].e + ' ' + GANGS[k].n, s: 'Relation ' + Math.round(S.mil.gangs[k].rel), dis: S.mil.gangs[k].rel < 35 ? 'Ils te détestent' : false, f: () => { S.mil.jail.prot = k; S.mil.gangs[k].rel = clamp(S.mil.gangs[k].rel - 10); return 'Ton nouveau banc est au soleil.'; }})).concat([{l: 'Je me débrouille seul'}])})});
act('teleph', {l: 'Gérer tes affaires depuis la cellule', d: 'Tes business tournent presque normalement ce mois-ci', h: 8, max: 1, jail: true, ok: () => inJail() !== true ? inJail() : S.mil.on ? true : 'Tu n’es pas dans le milieu', f: () => { S.mil.jail.tel = 1; return chance(0.12) ? J({tens: 10, stress: 5}, 'Le gardien te confisque le téléphone, mais tes ordres sont passés.') : 'Tes gars ont bien reçu le message.'; }});
act('parloir', {l: 'Parloir en famille', d: 'Moral + et ton couple tient le coup', h: 4, max: 1, jail: true, ok: () => inJail() !== true ? inJail() : S.partner || S.kids.length ? true : 'Personne ne vient te voir', f: () => { const p = PP(S.partner); if (p) p.rel = clamp(p.rel + 7); return J({happy: 7, stress: -5}, (p ? first(p) : S.kids[0].n) + ' t’a apporté des chaussettes.'); }});
act('evasion', {l: 'Préparer ton évasion', d: 'Long, risqué, légendaire', h: 14, max: 1, jail: true, menu: true, ok: () => inJail() !== true ? inJail() : S.hours < 14 ? 'Pas assez de temps libre ce mois-ci' : S.used.evasion ? 'Déjà fait ce mois-ci' : true, f: () => {
  const m = S.mil, j = m.jail; S.used.evasion = 1; S.hours -= 14;
  if (j.esc < 100) { if (chance(0.12)) return J({esc: -30, tens: 15, stress: 8}, 'Fouille surprise ! Une partie du plan tombe à l’eau.'); return J({esc: 18 + (j.codet.rel > 65 ? 10 : 0) + (j.resp > 60 ? 6 : 0)}, 'Le plan avance.') + ' Préparation : ' + Math.round(j.esc) + ' %'; }
  const p = clamp(0.4 + j.codet.rel / 400 + j.resp / 500, 0.3, 0.75);
  return {e: '🌙', cat: 'mil', title: 'La grande évasion', text: '<p>Tout est prêt. C’est cette nuit, déguisé en chariot de cantine.</p>', choices: [{l: 'On y va', s: Math.round(p * 100) + ' % de réussite. Échec : +8 mois', f: () => {
    if (chance(p)) { S.crime.prison = 0; m.sale += j.stash; m.jail = null; m.cav = 12; m.dos = 72; m.st = 4; S.hours = 20; ach('evade'); logm('🌙 Évadé de prison !'); return mok('Tu respires l’air frais, avec une charlotte sur la tête. Te voilà en cavale.', {res: 60, stress: 10, happy: 10}); }
    j.esc = 0; S.crime.prison += 8; return J({tens: 20, stress: 15, resp: 8}, 'Repris à 12 mètres du mur. +8 mois.'); }}, {l: 'Pas ce soir'}]}; }});
const JEV = [
  () => ({e: '🥊', title: 'Bagarre au réfectoire', text: 'Un type t’accuse d’avoir pris le dernier yaourt.', choices: [
    {l: 'Te battre', f: () => chance(0.35 + S.mil.jail.resp / 200) ? J({resp: 10, tens: 6, health: -4}, 'Le yaourt est à toi. Le respect aussi.') : J({resp: -4, tens: 6, health: -14}, 'Le yaourt était périmé, en plus.')},
    {l: 'Partager le yaourt', f: () => J({resp: -2, tens: -6}, 'Un geste de paix à la fraise.')},
    {l: 'Laisser ton codétenu gérer', dis: S.mil.jail.codet.rel < 60 ? 'Vous n’êtes pas assez proches' : false, f: () => J({rel: -5, resp: 3}, 'Il s’en occupe. Il est très convaincant.')}]}),
  () => ({e: '👮', title: 'Le gardien a faim', text: 'Un surveillant a senti l’odeur de tes burgers. Il en veut un. Tous les jours.', choices: [
    {l: 'Un burger contre sa bienveillance', f: () => J({tens: -8, stash: -150, resp: -2}, 'Il ferme les yeux. Et mâche fort.')},
    {l: 'Refuser', f: () => { S.mil.jail.biz = Math.max(0, S.mil.jail.biz - 1); return J({resp: 6, tens: 8}, 'Ton réchaud est confisqué, mais la cour t’applaudit.'); }}]}),
  () => ({e: '📖', title: 'Atelier cuisine', text: 'La prison lance un atelier cuisine. Le chef a rendu son tablier, on te propose de le remplacer.', choices: [
    {l: 'Accepter', s: 'Bien vu par le juge', f: () => { if (S.crime.prison > 2 && chance(0.5)) S.crime.prison--; return J({skill: 3, happy: 6, tens: -5}, 'Ton gratin fait l’unanimité. Le juge note l’effort.'); }},
    {l: 'Pas ton délire', f: () => J({resp: 2}, 'Tu gardes tes recettes secrètes.')}]}),
  () => ({e: '🔥', title: 'Mutinerie !', text: 'Le menu du soir est du chou, pour la 14e fois. Le bâtiment B explose de colère.', choices: [
    {l: 'Prendre la tête du mouvement', f: () => { if (chance(0.5)) return J({resp: 20, tens: 10}, 'Le chou est banni. Tu es une légende.'); S.crime.prison += 2; return J({resp: 12, tens: 15, health: -8}, 'Le chou reste. Toi aussi : +2 mois.'); }},
    {l: 'Calmer tout le monde', f: () => { if (S.crime.prison > 2) S.crime.prison--; return J({resp: -6, tens: -15}, 'Le directeur te remercie : −1 mois.'); }},
    {l: 'Te cacher sous ton lit', f: () => J({stress: 5}, 'Vue imprenable sur les moutons de poussière.')}]}),
  () => ({e: '🕊️', title: 'Demande de libération conditionnelle', text: 'Le juge examine ton dossier. Il te demande ce que tu as appris.', choices: [
    {l: 'Parler avec le cœur', f: () => { if (chance(S.mil.jail.tens < 40 ? 0.6 : 0.25)) { const r = Math.max(1, Math.round(S.crime.prison * 0.3)); S.crime.prison = Math.max(1, S.crime.prison - r); return J({happy: 10}, 'Peine réduite de ' + r + ' mois !'); } return J({happy: -6}, 'Il a déjà entendu ce discours ce matin.'); }},
    {l: 'Lui offrir un burger', f: () => { if (chance(0.3)) { S.crime.prison = Math.max(1, S.crime.prison - 3); return J({resp: 5}, 'Il croque. Il sourit. −3 mois.'); } return J({tens: 6}, 'Il est végétarien.'); }}]}),
  () => ({e: '🐀', title: 'Une rumeur circule', text: 'On raconte que tu parles aux gardiens. Dans la cour, les regards changent.', choices: [
    {l: 'Trouver celui qui a lancé la rumeur', f: () => chance(0.5) ? J({resp: 10, tens: 4}, 'C’était le gars du yaourt.') : J({resp: -6, tens: 10, health: -10}, 'Mauvaise personne. Mauvaise soirée.')},
    {l: 'Faire une tournée générale de burgers', dis: S.mil.jail.stash < 200 ? 'Il te faut 200 € de côté' : false, f: () => J({stash: -200, resp: 4, tens: -14}, 'Difficile d’en vouloir à quelqu’un la bouche pleine.')},
    {l: 'Ignorer', f: () => J({tens: 12}, 'Le silence, c’est pesant.')}]})
];
function jailMonth() {
  const m = S.mil, j = m.jail;
  if (j.biz) { const g = Math.round(260 * j.biz * (0.6 + j.resp / 100)); j.stash += g; }
  j.tens = clamp(j.tens + rnd(-6, 5) - (j.prot ? 5 : 0)); j.codet.rel = clamp(j.codet.rel - 1);
  if (chance(0.75) && !Q.some(q => q.big)) { const l = JEV.filter((_, i) => i !== j.lastE), f = pick(l); j.lastE = JEV.indexOf(f); const e = f(); e.cat = 'mil'; e.id = 'jail'; e.text = '<p>' + e.text + '</p>'; pushModal(e); }
  else if (j.tens > 75 && !j.prot && chance(0.3)) pushModal({e: '🌑', cat: 'mil', title: 'On t’attend dans le couloir', text: '<p>La tension est à son maximum et personne ne te couvre.</p>', choices: [
    {l: 'Faire face', s: riskTxt(0.05), f: () => maybeDie(0.05, 'Une bagarre en prison a mal fini.', J({health: -18, resp: 14, tens: -25}, 'Tu tiens debout. À peine. Mais debout.'))},
    {l: 'Appeler les gardiens', s: 'Sans danger, respect −', f: () => J({resp: -18, tens: -20}, 'Isolement pour une semaine. Au moins c’est calme.')}]});
}

// ---------- Contrat sur ta tête, dettes ----------
function hitModal() {
  const m = S.mil, f = milForce(), c1 = inf(8000 + m.rank * 5000), pay = inf(50000 + m.rank * 30000);
  return {e: '🎯', cat: 'mil', big: true, title: 'On veut ta peau', text: '<p>Une moto passe et repasse devant chez toi. Il va falloir décider vite.</p>', choices: [
    {l: 'Te planquer à la campagne', s: fmt(c1) + ' · sans danger', dis: poor(c1), f: () => { milPay(c1); S.hours = Math.max(0, S.hours - 25); return mok('Une semaine avec des chèvres. Elles, au moins, ne posent pas de questions.', {stress: 8}); }},
    {l: 'Compter sur tes gars', s: riskTxt(clamp(0.12 - f / 900, 0.015, 0.12)), f: () => maybeDie(clamp(0.12 - f / 900, 0.015, 0.12), 'Règlement de comptes devant ton resto.', mok('Ils tombent sur tes gars et repartent à pied.', {res: 12, stress: 12, heat: 8}))},
    {l: 'Payer pour lever le contrat', s: fmt(pay), dis: poor(pay), f: () => { milPay(pay); m.hit = 0; return mok('Le contrat est déchiré. Tu gardes les morceaux.', {stress: -10}); }},
    {l: 'Demander la protection de la police', s: 'Sans danger, mais ton dossier grossit', f: () => mok('Deux agents dorment dans ton canapé.', {dos: m.on ? 16 : 0, stress: 6, res: -8})}]};
}
function debtModal() {
  const m = S.mil, d = m.debt, G = GANGS[d.g];
  return {e: '💸', cat: 'mil', title: 'Ta dette traîne', text: `<p>${cap1(G.c)} s’impatiente : tu dois <b>${fmt(d.a)}</b>.</p>`, choices: [
    {l: 'Payer tout de suite', s: fmt(d.a), dis: poor(d.a), f: () => { milPay(d.a); m.debt = null; m.gangs[d.g].rel = clamp(m.gangs[d.g].rel + 8); return 'Compte soldé.'; }},
    {l: 'Demander un délai', f: () => { d.t = 2; d.a *= 1.15; m.gangs[d.g].rel = clamp(m.gangs[d.g].rel - 12); return mok('Quatre mois de plus, et 15 % en prime.', {stress: 8}); }},
    {l: 'Les envoyer balader', s: 'La guerre, probablement', f: () => { m.debt = null; startWar(d.g); return mok('Tu ne paieras pas. Eux non plus ne vont pas laisser passer.', {stress: 12, res: 8}); }}]};
}

// ---------- Se ranger ----------
function leaveMil() {
  const m = S.mil, n = m.crew.length; pauseAll();
  for (const t in m.turf) if (m.turf[t] === 'me') { const g = liveGangs(); m.turf[t] = g.length ? pick(g) : TURF[t].g; }
  for (const k in m.gangs) { m.gangs[k].war = false; m.gangs[k].ally = false; if (m.gangs[k].dead) { m.gangs[k].dead = false; m.gangs[k].pow = 40; m.gangs[k].rel = 30; } }
  Object.assign(m, {on: false, out: S.t, pat: null, crew: [], flic: false, elu: false, cand: null}); ach('range'); logm('🌅 Tu quittes le milieu.');
  return n ? 'Ton équipe se disperse.' : 'La page est tournée.';
}
act('ranger', {l: 'Te ranger pour de bon', d: 'Quitter le milieu : plusieurs façons de sortir', menu: true, max: 99, jail: true, ok: () => S.mil.on ? true : 'Tu n’es pas dans le milieu', f: () => {
  const m = S.mil, price = inf([1500, 8000, 30000, 90000, 220000, 500000][m.rank]), heir = m.crew.slice().sort((a, b) => b.loy - a.loy)[0], g = m.pat || liveGangs()[0];
  return {e: '🌅', cat: 'mil', title: 'Se ranger', text: `<p>Tu es <b>${MIL_R[m.rank].n.toLowerCase()}</b>. Plus on est haut, plus la porte de sortie est lourde.</p><p class="mut sm">Dans tous les cas, tes business illégaux s’arrêtent, tu perds tes quartiers et ton équipe. Tu gardes ton argent sale, que tu peux finir de blanchir.${m.trial ? ' Ton procès aura quand même lieu, sauf si tu parles à la police.' : ''}${m.debt ? ' Ta dette de ' + fmt(m.debt.a) + ' reste à payer.' : ''}</p>`, choices: [
    {l: 'Payer ta sortie', s: fmt(price) + ' · propre, sans rancune', dis: poor(price), f: () => { milPay(price); const t = leaveMil(); for (const k in m.gangs) m.gangs[k].rel = Math.max(50, m.gangs[k].rel); m.hit = 0; return mok('Une dernière poignée de main. ' + t, {stress: -15, happy: 10}); }},
    {l: 'Passer la main à ' + (heir ? first(heir) : 'ton bras droit'), s: heir ? 'Gratuit, avec un petit cadeau d’adieu' : '', dis: !heir ? 'Tu n’as pas d’équipe' : m.rank < 2 ? 'Il faut être au moins lieutenant' : heir.loy < 60 ? 'Pas assez loyal (il faut 60)' : false, f: () => { const nm = first(heir), t = inf(6000 * m.rank * (1 + myTurf().length)); leaveMil(); m.hit = 0; return mok(nm + ' reprend la maison et te remet une enveloppe.', {sale: t, stress: -12, happy: 8}); }},
    {l: 'Tout raconter à la police', s: 'Dossier et procès effacés, mais contrat sur ta tête', dis: S.crime.prison > 0 ? 'Trop tard, tu es déjà condamné' : false, f: () => snitch()},
    {l: 'Disparaître sans rien dire', s: 'Gratuit · ' + Math.round((0.3 + m.rank * 0.08) * 100) + ' % de risque qu’ils posent un contrat sur toi', f: () => { const t = leaveMil(); if (chance(0.3 + m.rank * 0.08)) { m.hit = 6; if (g) m.gangs[g].rel = 5; return mok('Tu changes de numéro. ' + t + ' Mais quelqu’un te cherche.', {stress: 12}); } return mok('Tu changes de numéro et personne ne rappelle. ' + t, {stress: -6}); }},
    {l: 'Finalement, je reste'}]}; }});

// ---------- Événements du milieu ----------
const cm = () => pick(S.mil.crew), mEv = (id, w, cd, c, m) => EVENTS.push({id, w, cd, c, m: () => { const x = m(); if (!x) return null; x.cat = 'mil'; x.text = '<p>' + x.text + '</p>'; const on = S.mil.on, pat = S.mil.pat; for (const h of x.choices) if (h.f) { const f = h.f; h.f = v => S.mil.on !== on || S.mil.pat !== pat ? 'La situation a changé entre-temps, l’affaire tombe à l’eau.' : f(v); } return x; }});
mEv('m_recrue', 1.4, 24, () => !S.mil.on && S.mil.out == null && S.t >= 4 && S.crime.prison <= 0, () => { const k = pick(liveGangs()), G = GANGS[k]; return {e: G.e, title: 'Une proposition', text: `Un type t’attend près des poubelles du resto. Il bosse pour <b>${esc(G.n)}</b>. « On cherche quelqu’un de sérieux. T’as l’air sérieux. »`, choices: [{l: 'Accepter', s: 'Tu entres dans le milieu', f: () => joinGang(k)}, {l: 'Refuser poliment', f: () => ok('« Dommage. Et mets plus de sauce, la prochaine fois. »', {rep: 1})}]}; });
mEv('m_test', 1.3, 14, () => inMil() && S.mil.pat, () => ({e: '✉️', title: 'Ton patron te teste', text: `Tu trouves une enveloppe oubliée par ${GANGS[S.mil.pat].c}. Dedans : ${fmt(inf(6000))}. Personne n’a rien vu.`, choices: [{l: 'La rapporter', f: () => { S.mil.gangs[S.mil.pat].rel = clamp(S.mil.gangs[S.mil.pat].rel + 12); return mok('C’était un test. Réussi.', {res: 12}); }}, {l: 'La garder', f: () => chance(0.5) ? mok('Pas vu, pas pris.', {sale: inf(6000)}) : (S.mil.gangs[S.mil.pat].rel = clamp(S.mil.gangs[S.mil.pat].rel - 25), mok('C’était un test. Raté.', {sale: inf(6000), res: -15, health: -6}))}]}));
mEv('m_colis', 1.2, 10, () => inMil() && S.mil.traf > 0, () => ({e: '🛵', title: 'Erreur de commande', text: 'Un livreur a inversé deux sacs. Madame Lopez, 78 ans, a reçu la mauvaise commande. Elle demande « c’est quoi cette sauce ».', choices: [{l: 'Foncer chez elle avec un menu gratuit', f: () => { S.hours = Math.max(0, S.hours - 6); return mok('Elle te garde deux heures et te montre ses photos.', {stress: 5}); }}, {l: 'Envoyer le livreur s’excuser', f: () => chance(0.55) ? 'Échange réussi. Elle veut une carte de fidélité.' : mok('Elle a appelé son petit-fils. Il est gendarme.', {dos: 14, heat: 8})}]}));
mEv('m_balance', 1.3, 10, () => inMil() && S.mil.crew.some(p => p.loy < 38), () => { const p = S.mil.crew.slice().sort((a, b) => a.loy - b.loy)[0], a = inf(p.sal * 4); return {e: p.e, title: first(p) + ' hésite', text: `On a vu <b>${esc(p.n)}</b> parler longuement avec un inspecteur, à la terrasse d’un café.`, choices: [{l: 'Acheter son silence', s: fmt(a), dis: poor(a), f: () => { milPay(a); p.loy = clamp(p.loy + 25); return first(p) + ' retrouve la mémoire courte.'; }}, {l: 'Lui parler franchement', f: () => chance(0.5) ? (p.loy = clamp(p.loy + 15), 'Il avait juste besoin qu’on l’écoute.') : (S.mil.crew = S.mil.crew.filter(x => x !== p), mok('Trop tard : il a déjà signé sa déposition.', {dos: 18}))}, {l: 'Le virer sur-le-champ', f: () => { S.mil.crew = S.mil.crew.filter(x => x !== p); return chance(0.45) ? mok('Il part directement témoigner.', {dos: 16}) : 'Il part, et se tait.'; }}]}; });
mEv('m_attaque', 1.7, 5, () => inMil() && myTurf().length && liveGangs().some(k => k !== S.mil.pat && !S.mil.gangs[k].ally && S.mil.gangs[k].rel < 45), () => { const m = S.mil, k = pick(liveGangs().filter(k => k !== m.pat && !m.gangs[k].ally && m.gangs[k].rel < 45)), t = pick(myTurf()), p = clamp(0.55 + (milForce() - gangPow(k)) / 90, 0.1, 0.92), a = inf(14000 * TURF[t].v); return {e: '⚔️', title: 'Attaque sur ' + TURF[t].n, text: `<b>${esc(GANGS[k].n)}</b> débarque dans ton quartier.`, choices: [{l: 'Défendre', s: Math.round(p * 100) + ' % de réussite · ' + riskTxt(0.02), f: () => { if (chance(p)) { m.gangs[k].pow = clamp(m.gangs[k].pow - 9); return mok('Ils repartent plus vite qu’ils ne sont venus.', {res: 16, heat: 6, dos: 3}); } m.turf[t] = k; if (!myTurf().length) m.rack = 0; return maybeDie(0.02, 'Tu es tombé en défendant ton quartier.', mok(TURF[t].n + ' est perdu.', {health: -12, res: -12, stress: 10})); }}, {l: 'Payer pour qu’ils partent', s: fmt(a), dis: poor(a), f: () => { milPay(a); m.gangs[k].rel = clamp(m.gangs[k].rel + 8); return mok('Ils comptent, ils sourient, ils partent.', {res: -6}); }}, {l: 'Leur laisser le quartier', f: () => { m.turf[t] = k; if (!myTurf().length) m.rack = 0; m.gangs[k].rel = clamp(m.gangs[k].rel + 15); return mok('Tu recules. Tout le monde l’a vu.', {res: -15}); }}]}; });
mEv('m_commercant', 1.2, 9, () => inMil() && S.mil.rack > 0 && myTurf().length, () => ({e: '🥖', title: 'Le boulanger ne peut plus payer', text: `À ${TURF[pick(myTurf())].n}, un vieux boulanger te supplie : il ne peut plus payer sa « protection ».`, choices: [{l: 'Effacer sa dette', f: () => mok('Il t’offre des croissants à vie. Le quartier t’adore.', {res: 6, happy: 5, dos: -3})}, {l: 'Exiger quand même', f: () => chance(0.65) ? mok('Il paie, les larmes aux yeux.', {sale: inf(2500), happy: -5, res: 3}) : mok('Il porte plainte, et tout le quartier avec lui.', {dos: 15, res: -5})}, {l: 'Prendre des parts dans sa boulangerie', f: () => mok('Tu deviens associé. Tes buns n’ont jamais été aussi bons.', {res: 4, dos: 3, sale: inf(1200)})}]}));
mEv('m_reunion', 1, 16, () => inMil() && S.mil.rank >= 2, () => ({e: '🍝', title: 'La réunion des chefs', text: 'Tous les gangs se retrouvent dans l’arrière-salle d’un resto. Il fait chaud, personne ne quitte son manteau.', choices: [{l: 'Jouer l’apaisement', f: () => { for (const k of liveGangs()) S.mil.gangs[k].rel = clamp(S.mil.gangs[k].rel + 9); return mok('On trinque. Les dents grincent moins.', {stress: -4}); }}, {l: 'Montrer les muscles', f: () => { for (const k of liveGangs()) S.mil.gangs[k].rel = clamp(S.mil.gangs[k].rel - 8); return mok('Le silence dure quatre minutes. Ils ont compris.', {res: 22}); }}, {l: 'Semer la zizanie', f: () => { if (chance(0.55)) { for (const k of liveGangs()) S.mil.gangs[k].pow = clamp(S.mil.gangs[k].pow - rnd(3, 10)); return mok('Deux gangs se fâchent pour une histoire de parmesan.', {res: 10}); } const k = pick(liveGangs()); S.mil.gangs[k].rel = clamp(S.mil.gangs[k].rel - 30); return cap1(GANGS[k].c) + ' a compris ton petit jeu.'; }}]}));
mEv('m_planque', 1.1, 12, () => inMil() && S.mil.sale > 15000, () => ({e: '🐭', title: 'Problème de planque', text: `Tu gardes ${fmt(S.mil.sale)} en liquide dans des seaux de cornichons. Des souris ont trouvé les seaux.`, choices: [{l: 'Tout déménager cette nuit', f: () => { S.hours = Math.max(0, S.hours - 10); return mok('Quarante seaux, trois étages. Ton dos s’en souvient.', {health: -3, sale: -Math.round(S.mil.sale * 0.02)}); }}, {l: 'Adopter un chat', f: () => chance(0.6) ? mok('Il s’appelle Bacon. Il est redoutable.', {happy: 6}) : mok('Le chat est copain avec les souris.', {sale: -Math.round(S.mil.sale * 0.2)})}, {l: 'Laisser faire', f: () => mok('Les souris sont désormais plus riches que toi.', {sale: -Math.round(S.mil.sale * 0.25)})}]}));
mEv('m_journal', 0.9, 14, () => inMil() && S.mil.dos > 25, () => { const a = inf(15000); return {e: '📰', title: 'Une journaliste fouine', text: 'Elle prépare un papier : « Les frites de la honte ». Ton nom apparaît quatorze fois.', choices: [{l: 'Lui donner une interview', f: () => chance(0.5) ? mok('Ton charme opère. Le papier parle de ta recette de sauce.', {rep: 5, N: 3}) : mok('Elle a tout enregistré, même les blancs.', {dos: 12, rep: -6})}, {l: 'Acheter toute la pub du journal', s: fmt(a), dis: poor(a), f: () => { milPay(a); return 'L’article devient un quiz sur les légumes.'; }}, {l: 'Ne rien faire', f: () => mok('Le papier sort en page 3.', {dos: 7, heat: 8, rep: -4, res: 4})}]}; });
mEv('m_gosse', 0.9, 20, () => inMil() && S.mil.rank >= 1, () => ({e: '🧢', title: 'Il veut faire comme toi', text: 'Un jeune équipier de 18 ans te regarde comme une star. Il veut bosser « dans l’autre business ».', choices: [{l: 'Le renvoyer à ses études', f: () => mok('Il boude. Dans dix ans, il te dira merci.', {happy: 6, rep: 2})}, {l: 'Lui donner sa chance', f: () => chance(0.6) ? mok('Il est doué. Trop doué.', {res: 6, sale: inf(1500)}) : mok('Il s’est vanté de tout sur les réseaux.', {dos: 13})}]}));
mEv('m_bouffe', 0.9, 18, () => inMil() && S.co && S.co.units.length, () => ({e: '🍽️', title: 'Tournage dans ton resto', text: 'Une équipe télé veut tourner une émission de cuisine… dans la cuisine où dorment tes affaires.', choices: [{l: 'Accepter, sourire et transpirer', f: () => chance(0.65) ? mok('Personne n’a ouvert le frigo du fond. Carton d’audience.', {N: 6, stress: 8}) : mok('« Et ici, qu’est-ce qu’on a ? » Coupure pub.', {dos: 15, N: 3, stress: 14})}, {l: 'Refuser', f: () => 'Ils tournent chez un concurrent.'}]}));
mEv('m_passe', 2.2, 12, () => !S.mil.on && S.mil.out != null && S.t - S.mil.out < 40 && S.crime.prison <= 0, () => { const k = pick(liveGangs()), a = inf(20000); return {e: '👤', title: 'Le passé frappe à la porte', text: `Une vieille connaissance de ${GANGS[k].c} commande un café et ne le boit pas. « On a besoin de toi, une dernière fois. »`, choices: [{l: 'Non. C’est fini.', f: () => { if (chance(0.25)) { coPay(inf(5000)); return ok('Il part. Une vitrine casse dans la nuit, puis plus rien.', {stress: 8}); } return ok('Il hoche la tête. « Respect. »', {happy: 5, rep: 2}); }}, {l: 'Un dernier service', s: fmt(a) + ' en liquide', f: () => mok('Toujours une dernière fois, hein.', {sale: a, dos: 14, heat: 8, stress: 8})}, {l: 'Replonger pour de vrai', f: () => { S.mil.out = null; return joinGang(k); }}]}; });
mEv('m_fete', 0.8, 18, () => inMil() && S.mil.crew.length >= 2, () => { const p = cm(), a = inf(4000); return {e: '🎂', title: 'L’anniversaire de ' + first(p), text: 'Toute l’équipe attend un geste du chef.', choices: [{l: 'Grosse fête au resto', s: fmt(a), dis: poor(a), f: () => { milPay(a); for (const x of S.mil.crew) x.loy = clamp(x.loy + 9); return mok('Karaoké jusqu’à 5 h. Le gros bras chante divinement.', {happy: 5}); }}, {l: 'Un SMS avec un gâteau', f: () => { p.loy = clamp(p.loy - 6); return first(p) + ' a répondu « ok ».'; }}]}; });

// ---------- Étapes de l'enquête ----------
function stageModal(i) {
  const m = S.mil, D = DOS_ST[i], w = o => Object.assign({cat: 'mil', title: D.n, text: '<p>' + D.d + '</p>'}, o);
  if (i === 2) return w({e: '🚗', choices: [{l: 'Tout mettre en pause', s: 'Zéro revenu illégal, le dossier baisse', f: () => { pauseAll(); return mok('Tu deviens l’homme le plus ennuyeux de la ville.', {dos: -8}); }}, {l: 'Leur apporter des burgers dans la voiture', f: () => chance(0.5) ? mok('Ils rougissent et changent de planque.', {dos: -10, res: 6}) : mok('Ils ont gardé l’emballage. Avec tes empreintes.', {dos: 6})}, {l: 'Continuer comme si de rien n’était', f: () => mok('Business as usual.', {stress: 5, dos: 3})}]});
  if (i === 3) return w({e: '📞', choices: [{l: 'Ne parler que de recettes au téléphone', f: () => mok('Les policiers connaissent maintenant ta sauce par cœur.', {dos: -9})}, {l: 'Leur raconter une fausse affaire', f: () => chance(0.5) ? mok('Ils perquisitionnent une ferme à concombres.', {dos: -16, res: 10}) : mok('Ils ont compris, et ils sont vexés.', {dos: 10})}, {l: 'Ignorer', f: () => mok('Clic. Clic. Clic.', {dos: 5, stress: 6})}]});
  const lose = r => { const a = Math.round(m.sale * r); m.sale -= a; return a; };
  return w({e: '🔦', big: true, title: 'Perquisition', text: `<p>Ils frappent. Il y a ${fmt(m.sale)} en liquide chez toi.${m.flic ? ' Ton ami au commissariat t’a prévenu dix minutes avant.' : ''}</p>`, choices: [
    {l: 'Cacher l’argent en urgence', f: () => { if (chance(m.flic ? 0.8 : 0.45)) return mok('Ils repartent avec trois sachets de ketchup.', {dos: -12, stress: 10}); const a = lose(0.7); return mok('Ils trouvent la cachette : ' + fmt(a) + ' saisis.', {dos: 8, stress: 14}); }},
    {l: 'Coopérer', f: () => { const a = lose(0.5); return mok('Ils saisissent ' + fmt(a) + ' et repartent presque polis.', {dos: -18, stress: 6}); }},
    {l: 'Laisser ton avocat gérer', dis: S.crime.lawyer ? false : 'Tu n’as pas d’avocat attitré', f: () => { const a = lose(0.2); return mok('Vice de forme sur le mandat. ' + (a ? fmt(a) + ' saisis seulement.' : 'Ils repartent les mains vides.'), {dos: -14}); }}]});
}

// ---------- Le mois du milieu ----------
function milieuMonth() {
  const m = S.mil, c = S.crime, n = S.co ? S.co.units.length : 0, L = {traf: 0, rack: 0, trib: 0, pay: 0, lav: 0, frau: 0};
  if (c.prison > 0) startJail();
  if (m.jail && c.prison <= 0) { const st = m.jail.stash; m.sale += st; m.jail = null; pushModal({e: '🔓', cat: 'mil', title: 'La sortie', text: `<p>Le portail claque derrière toi. Dans ta poche : un ticket de bus${st ? ' et ' + fmt(st) + ' gagnés avec tes burgers de cellule' : ''}. Tu fais quoi maintenant ?</p>`, choices: [{l: m.on ? 'Reprendre les affaires' : 'Reprendre ta vie', f: () => ok('Premier burger dehors. Il a un goût de liberté.', {happy: 15, stress: -10})}].concat(m.on ? [{l: 'Te ranger', s: 'Voir comment sortir du milieu', f: () => A.ranger.f()}] : [])}); }
  if (m.jail) jailMonth();
  if (m.gel > 0) m.gel--;
  if (m.on) {
    const k = c.prison > 0 ? (m.jail && m.jail.tel ? 0.85 : 0.45) : m.cav > 0 ? 0.55 : 1; if (m.jail) m.jail.tel = 0;
    const turfs = myTurf(), cover = n ? Math.min(2.6, 0.7 + 0.4 * Math.sqrt(n)) : S.job ? 0.6 : 0.4;
    if (m.traf) L.traf = inf(TRAF[m.traf] * cover * (0.7 + 0.3 * turfs.length) * rnd(0.8, 1.2) * k * (m.pat === 'veuve' ? 1.15 : 1));
    if (m.rack) L.rack = inf(RACK[m.rack] * sum(turfs, t => TURF[t].v) * rnd(0.85, 1.15) * k * (m.pat === 'frangins' ? 1.2 : 1));
    if (m.pat) L.trib = -Math.round((L.traf + L.rack) * 0.2);
    if (m.rank >= 5) L.trib += inf(2500 * liveGangs().filter(g => !m.gangs[g].war && g !== m.pat).length);
    m.sale += L.traf + L.rack + L.trib;
    const wages = sum(m.crew, p => inf(p.sal)) + (m.flic ? inf(4000) : 0) + (m.elu ? inf(10000) : 0);
    if (wages && milCan(wages)) { milPay(wages); L.pay = -wages; for (const p of m.crew) p.loy = clamp(p.loy + (58 - p.loy) * 0.04 + rnd(-2, 2)); }
    else if (wages) { m.flic = m.elu = false; for (const p of m.crew) p.loy = clamp(p.loy - 14); note('💸 Tu n’as pas pu payer ton équipe de l’ombre : la loyauté chute.'); }
    m.res += turfs.length * 1.2 + m.traf + m.rack;
  }
  // blanchiment (possible même rangé, pour finir de nettoyer ce qui reste)
  if (m.lav && n && m.gel <= 0 && S.co.last) {
    const cap = Math.max(0, S.co.last.ca) * LAVP[m.lav] * (1 + best('compta') * 0.12), a = Math.min(m.sale, cap), fee = 0.27 - best('compta') * 0.025 - (m.pat === 'mario' ? 0.05 : 0);
    if (a > 1) { m.sale -= a; L.lav = Math.round(a * (1 - fee)); S.co.cash += L.lav; ach('blanchi'); }
  } else if (m.lav && !n) m.lav = 0;
  if (m.frau && n && S.co.last) { const a = Math.max(0, S.co.last.ca) * FRAU[m.frau]; if (S.co.cash > a) { S.co.cash -= a * 0.75; L.frau = Math.round(a * 0.9); m.sale += L.frau; } } else if (m.frau && !n) m.frau = 0;
  // l'enquête avance
  let g = [0, 2, 5, 10][m.traf] + [0, 2, 5][m.rack] + [0, 1, 2.5, 5][m.lav] * (L.lav ? 1 : 0) + [0, 1.5, 4][m.frau] + (c.mafia ? 2 : 0) + (m.on ? m.rank * 0.4 : 0) + liveGangs().filter(x => m.gangs[x].war).length * 1.5;
  g *= (1 - best('guet') * 0.07) * (m.ecran ? 0.75 : 1) * (0.75 + S.heat / 200);
  m.dos = clamp(m.dos + g - (milBusy() ? 1.8 : m.on ? 3 : 4.5) - (m.flic ? 2.5 : 0));
  S.heat = clamp(S.heat + (m.on ? m.traf * 0.9 + m.rack * 0.9 : 0));
  let st = 0; DOS_ST.forEach((d, i) => { if (m.dos >= d.v) st = i; });
  if (c.prison <= 0 && m.cav <= 0 && !m.trial) {
    if ((m.dos >= 90 && chance(0.6)) || (m.dos >= 75 && chance(0.12))) pushModal(arrestModal());
    else if (st > m.st && st >= 2 && st <= 4) pushModal(stageModal(st));
    else if (st > m.st && st === 1) note('🗂️ Ton nom circule au commissariat.');
  }
  m.st = st;
  if (m.trial && c.prison <= 0) { m.trial.m--; if (m.trial.m <= 0) pushModal(trialModal()); else note('⚖️ Procès dans ' + m.trial.m + ' mois.'); }
  if (m.cav > 0 && c.prison <= 0) {
    m.cav--; S.stress = clamp(S.stress + 4);
    if (chance(0.1 - best('guet') * 0.01)) { const mo = 14 + m.rank * 5; m.cav = 0; pushModal({e: '🚔', cat: 'mil', big: true, title: 'Fin de cavale', text: '<p>Tu as craqué pour un menu au drive. L’équipier t’a reconnu.</p>', choices: [{l: 'Lever les mains (et finir tes frites)', f: () => goPrison(mo, 'cavale')}]}); }
    else if (m.cav === 0) { m.dos = 25; m.st = 1; note('🌅 Plus personne ne te cherche : la cavale est finie !'); logm('🌅 Fin de cavale, les poursuites tombent.'); }
  }
  if (m.hit > 0) { m.hit--; if (c.prison <= 0 && chance(0.28)) pushModal(hitModal()); if (m.hit === 0) note('🎯 Le contrat sur ta tête est oublié.'); }
  if (m.debt) { m.debt.a *= 1.06; m.debt.t++; if (m.debt.t >= 6 && c.prison <= 0) pushModal(debtModal()); }
  // les gangs vivent leur vie
  for (const k of liveGangs()) {
    const x = m.gangs[k]; x.pow = clamp(x.pow + rnd(-1.6, 1.9) - (x.war ? 1 + milForce() / 60 : 0), 5, 95); x.rel = clamp(x.rel + (45 - x.rel) * 0.015 + (m.on ? best('diplo') * 0.6 : 0));
    if (m.on && x.war && x.pow <= 14) killGang(k);
    else if (m.on && m.rank >= 2 && k !== m.pat && !x.war && !x.ally && x.rel < 14 && chance(0.12)) { startWar(k); note('⚔️ ' + GANGS[k].n + ' te déclare la guerre !'); }
    else if (m.on && x.war && c.prison <= 0 && m.hit <= 0 && chance(0.05)) pushModal(hitModal());
  }
  if (m.on && m.rank < 5 && m.res >= MIL_R[m.rank + 1].r && c.prison <= 0) {
    m.rank++; const R = MIL_R[m.rank], up = ['', 'le racket, les quartiers et le camion de steaks', 'le blanchiment à fond, les alliances et les îles Ketchup', 'ton indépendance, le coup du siècle et un ami à la mairie', 'une équipe plus grande', 'un tribut des autres gangs chaque mois'][m.rank];
    logm(R.e + ' Dans le milieu, tu deviens ' + R.n.toLowerCase() + '.'); if (m.rank === 5) ach('parrain');
    pushModal({e: R.e, cat: 'mil', title: 'Tu es ' + R.n.toLowerCase(), text: `<p>On te regarde autrement dans la rue. Débloqué : <b>${up}</b>.</p>`, choices: [{l: m.rank === 5 ? 'Embrassez la friteuse' : 'Normal'}]});
  }
  m.last = L;
}

// ---------- Affichage de l'onglet ----------
let GSUB = 'biz';
function milHtml() {
  const m = S.mil, c = S.crime, co = S.co && S.co.units.length, tabs = [['biz', '💼 Business'], ['terr', '🗺️ Quartiers'], ['gens', '🤫 Équipe'], ['loi', '⚖️ Police'], ['petit', '🍟 Combines']];
  let h = '';
  if (c.prison > 0) startJail();
  if (m.jail && c.prison > 0) h += jailHtml();
  const D = DOS_ST[m.st] || DOS_ST[0], nx = MIL_R[m.rank + 1];
  if (m.on || m.sale > 0 || m.off > 0) h += card(m.on ? MIL_R[m.rank].e + ' ' + MIL_R[m.rank].n : '🌅 Rangé des voitures', `<div class="kpis">${kpi('Argent sale', fmt(m.sale))}${kpi('Îles Ketchup', m.offOn ? fmt(m.off) : '—')}</div>` +
    (m.on ? (nx ? `<div class="gauge"><span>🫡 Respect</span><i><b style="width:${clamp((m.res - MIL_R[m.rank].r) / (nx.r - MIL_R[m.rank].r) * 100)}%;background:var(--mus)"></b></i><em>${Math.round(m.res)}</em></div><p class="mut sm">Prochain grade : <b>${nx.n}</b> à ${nx.r} de respect.${m.pat ? ' Tu roules pour ' + GANGS[m.pat].c + '.' : ' Tu es indépendant.'}</p>` : '<p class="mut sm">Tout en haut. Tout le monde te doit quelque chose.</p>') : '<p class="mut sm">Tu as quitté le milieu. Il te reste à nettoyer ton argent, si tu veux.</p>') +
    `<p class="sm">🗂️ Enquête : <b>${D.n}</b>${m.flic ? ' (' + Math.round(m.dos) + '/100)' : ''}</p>` +
    (m.cav > 0 ? `<p class="bad sm">🏃 En cavale encore ${m.cav} mois.</p>` : '') + (m.hit > 0 ? `<p class="bad sm">🎯 Contrat sur ta tête, encore ${m.hit} mois.</p>` : '') + (m.trial ? `<p class="bad sm">⚖️ Procès dans ${m.trial.m} mois.</p>` : '') + (m.debt ? `<p class="bad sm">💸 Tu dois ${fmt(m.debt.a)} à ${GANGS[m.debt.g].c}.</p>` : '') + (m.gel > 0 ? `<p class="bad sm">🧊 Comptes gelés encore ${m.gel} mois.</p>` : ''));
  else h += card('🕶️ Le milieu', `<p>Blanchiment, trafic, racket, fraude : le gros business commence ici. Avec les gangs, les flics et la prison qui vont avec.</p>` + acts(['entrer']));
  h += `<div class="seg gsub">${tabs.map(([k, l]) => `<button data-a="gtab" data-k="${k}" class="${GSUB === k ? 'on' : ''}" aria-pressed="${GSUB === k}">${l}</button>`).join('')}</div>`;
  if (GSUB === 'biz') {
    if (!m.on && !(m.out != null)) return h + card('💼 Business', '<p class="mut">Rien à gérer tant que tu n’es pas entré dans le milieu.</p>');
    const L = m.last;
    if (m.on) {
      h += card('🎯 Les coups', acts(['course', 'guetter', 'camion', 'entrepot', 'siecle', 'intimider']));
      h += card('🛵 Trafic', seg('mset', 'traf', [[0, 'Rien'], [1, 'Discret'], [2, 'Soutenu'], [3, 'À fond']], m.traf) + `<p class="mut sm">Tes livreurs et ton drive servent de couverture. Plus tu as de restos et de quartiers, plus ça rapporte.</p>`);
      h += card('🥊 Racket', seg('mset', 'rack', [[0, 'Rien'], [1, 'Protection polie'], [2, 'Protection ferme']], m.rack) + `<p class="mut sm">Rapporte selon tes quartiers (tu en as ${myTurf().length}).</p>`);
    }
    h += card('🧼 Blanchiment', seg('mset', 'lav', [[0, 'Rien'], [1, 'Un peu'], [2, 'Pas mal'], [3, 'À fond']], m.lav) + `<p class="mut sm">Ton argent sale passe dans les caisses de tes restos et en ressort propre, moins une commission de ${Math.round((0.27 - best('compta') * 0.025 - (m.pat === 'mario' ? 0.05 : 0)) * 100)} %. Plus ta boîte vend, plus tu peux en passer. Sans resto, il reste le pressing.</p>` + acts(['pressing', 'offshore']));
    if (m.on) h += card('🧾 Fraude en col blanc', `<h4>Fausses factures</h4>` + seg('mset', 'frau', [[0, 'Aucune'], [1, '5 % du CA'], [2, '12 % du CA']], m.frau) + `<p class="mut sm">Ta boîte paie des prestataires qui n’existent pas. L’argent revient chez toi en liquide.</p>` + acts(['ecran']));
    if (L && m.on) h += card('📒 Le carnet du mois', `<div class="plan">${[['Trafic', L.traf], ['Racket', L.rack], ['Fausses factures', L.frau], [L.trib < 0 ? 'Part du patron' : 'Tribut des gangs', L.trib], ['Équipe et enveloppes', L.pay]].map(([a, b]) => `<div><span>${a}</span><b class="${b < 0 ? 'bad' : ''}">${b ? sfmt(b) : '—'}</b></div>`).join('')}<div><span>Blanchi vers ta boîte</span><b class="good">${L.lav ? sfmt(L.lav) : '—'}</b></div></div>`);
  } else if (GSUB === 'terr') {
    h += card('🗺️ Les quartiers', `<p class="mut sm">Ta force : <b>${milForce()}</b>. Un seul mouvement par mois.</p><div class="ulist">${Object.keys(TURF).map(k => { const T = TURF[k], o = m.turf[k]; return `<button class="ucard" data-a="mturf" data-id="${k}"><span class="ic" style="background:${o === 'me' ? 'var(--mus)' : 'var(--line)'}">${T.e}</span><span class="t"><b>${T.n}</b><small>${o === 'me' ? 'À toi' : esc(GANGS[o].n)}</small></span><span class="v"><b>×${NF1.format(T.v)}</b><small>valeur</small></span></button>`; }).join('')}</div>`);
    h += card('🥊 Les gangs', `<div class="ulist">${Object.keys(GANGS).map(k => { const g = m.gangs[k], G = GANGS[k]; return `<button class="ucard" data-a="mgang" data-id="${k}"><span class="ic">${G.e}</span><span class="t"><b>${esc(G.n)}</b><small>${g.dead ? 'Hors jeu' : (m.pat === k ? 'Ton patron · ' : g.war ? '<span class="bad">En guerre</span> · ' : g.ally ? 'Allié · ' : '') + 'relation ' + Math.round(g.rel)}</small></span><span class="v"><b>${g.dead ? '—' : Math.round(g.pow)}</b><small>puissance</small></span></button>`; }).join('')}</div>`);
  } else if (GSUB === 'gens') {
    h += card('🤫 L’équipe de l’ombre (' + m.crew.length + '/' + (m.on ? crewMax() : 0) + ')', (m.crew.length ? `<div class="ulist">${m.crew.map(p => `<button class="ucard" data-a="mcrew" data-id="${p.id}"><span class="ic">${p.e}</span><span class="t"><b>${esc(p.n)}</b><small>${SHADOW[p.role].n} · ${'★'.repeat(p.sk)}</small></span><span class="v"><b class="${p.loy < 40 ? 'bad' : ''}">${Math.round(p.loy)}</b><small>loyauté</small></span></button>`).join('')}</div>` : '<p class="mut">Personne pour l’instant. Comptable, gros bras, chauffeur, guetteur, négociateur : chacun aide à sa façon.</p>') + acts(['ombre']));
    h += card('✉️ Les amis bien placés', acts(['flic', 'elu']) + (m.flic ? '<p class="good sm">👮 Ton ami au commissariat t’informe.</p>' : '') + (m.elu ? '<p class="good sm">🏛️ Ton ami à la mairie veille.</p>' : ''));
  } else if (GSUB === 'loi') {
    h += card('🗂️ L’enquête', `<p><b>${D.n}</b><br>${D.d}</p>${m.flic ? gaugeRow('🗂️ Dossier', m.dos, true) : '<p class="mut sm">Il te faudrait un ami au commissariat pour connaître l’épaisseur exacte du dossier.</p>'}` + acts(['menage', 'profilbas', 'avocat']) + (c.lawyer ? '<p class="good sm">⚖️ Ton avocat attitré veille sur toi.</p>' : ''));
    if (m.trial) h += card('⚖️ Ton procès dans ' + m.trial.m + ' mois', `${gaugeRow('📁 Accusation', m.trial.str, true)}${gaugeRow('⚖️ Défense', clamp(defPower()))}<p class="mut sm">Chances d’acquittement aujourd’hui : <b>${Math.round(winP() * 100)} %</b>.</p>` + acts(['defense', 'expert', 'temoin']));
    if (c.record) h += card('📋 Casier', `<p>${c.record} condamnation${c.record > 1 ? 's' : ''}. Les banques et les recruteurs n’aiment pas trop.</p>`);
  } else h += petitHtml();
  if (m.on || milBusy()) h += card('🌅 Arrêter', `<p class="mut sm">Tu peux couper chaque business séparément avec « Rien », tout mettre en pause, ou quitter le milieu pour de bon.</p>` + acts(m.on ? ['pause', 'ranger'] : ['pause']));
  return h;
}
function jailHtml() {
  const j = S.mil.jail;
  return card('🔒 En cellule', `<p>Encore <b>${S.crime.prison} mois</b>. Ton codétenu, ${esc(j.codet.n)}, est ${j.codet.k}.</p>${gaugeRow('🫡 Respect', j.resp)}${gaugeRow('🔥 Tension', j.tens, true)}${gaugeRow('🛏️ Codétenu', j.codet.rel)}${j.esc ? gaugeRow('🌙 Évasion', j.esc) : ''}<p class="mut sm">${j.biz ? '🍔 Burgers de cellule niveau ' + j.biz + ' · ' + fmt(j.stash) + ' de côté. ' : ''}${j.prot ? '🛡️ Protégé par ' + GANGS[j.prot].c + '.' : 'Personne ne te protège.'}</p>` + acts(['codet', 'gamelle', 'respectj', 'protec', 'parloir', 'teleph', 'bonnecond', 'lire', 'sport', 'evasion']));
}
