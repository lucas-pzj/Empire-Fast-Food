'use strict';
// ===================== TON RESTO DE L'INTÉRIEUR : état, effets, mois du resto =====================
const FKEYS = Object.keys(FAMS);
function mkFace(u) { const k = otherRival(u.br, CITIES[u.city].k); return {k, n: rr(k), e: '🏪', pid: null, pow: ri(36, 62), price: pick([-1, 0, 0, 1]), q: Math.round(RIVALS[k].Q + rnd(-8, 8)), spy: 0, t: S.t}; }
function newFore(R) { const i = ri(0, FORE.length - 1); R.fore = {i: i === (R.fore || {}).i ? (i + 1) % FORE.length : i, w: chance(0.2) ? ri(0, 3) : -1}; }
function newCh(u) { const R = u.rs, used = R.ch.map(c => c.k), pool = Object.keys(CHS).filter(k => !used.includes(k) && R.lastCh !== k && (!CHS[k].c || CHS[k].c(u))); for (let i = 0; i < 6; i++) { const k = pick(pool); if (!k) return; const s0 = CHS[k].s ? CHS[k].s(u) : 0, [v, g] = CHS[k].v(u, s0); if (v >= g && i < 5) continue; R.ch.push({k, s: s0, t: S.t, ok: 0}); return; } }
function chCheck(u) { for (const c of u.rs.ch) if (!c.ok) { const [v, g] = CHS[c.k].v(u, c.s); if (v >= g) c.ok = 1; } }
function rs(u) {
  if (u.rs) return u.rs;
  const eq = {}, wr = {}; for (const k of Object.keys(EQS).filter(k => (!EQS[k].k || EQS[k].k.includes(u.kind)) && !(u.kind === 'truck' && ['tables', 'wc', 'ecran', 'jeux'].includes(k)))) { eq[k] = EQS[k].b; if (EQS[k].w && EQS[k].b) wr[k] = clamp(u.eq + ri(-7, 7), 15, 100); }
  const z = {}; for (const k of ['cuisine', 'salle', 'wc', 'frigo']) z[k] = clamp(u.clean + ri(-6, 6));
  const R = u.rs = {eq, wr, brk: {}, z, auto: true, ord: {viande: 1, pain: 1, frites: 1, frais: 1}, fore: null, regs: [], rev: [], dec: [], decS: {}, face: null, hood: {club: ri(36, 46), lycee: ri(36, 46), mairie: ri(38, 48), voisins: ri(40, 52), comm: ri(38, 48)}, promo: null, prf: {}, ch: [], rec: {ca: 0, cl: 0, srv: 0, R: u.R}, srv: null, sp: null, cup: 0, open: S.t};
  newFore(R); if (chance(0.72)) R.face = mkFace(u); if (isMine(u)) { addReg(u); addReg(u); } return R;
}
function addReg(u) { const R = u.rs, all = S.co ? S.co.units.flatMap(x => x.rs ? x.rs.regs.map(r => r.k) : []) : [], pool = Object.keys(REGS).filter(k => !all.includes(k)); if (!pool.length || R.regs.length >= 8) return; const k = pick(pool); R.regs.push({k, rel: ri(38, 52), s: 0, at: S.t + ri(0, 2)}); return REGS[k]; }
// première visite : tout prend vie
function visit(u) {
  if (u.build > 0) return; if (!isMine(u)) { const n = !u.rs; ensureTeam(u); rs(u); if (!n) syncU(u); if (u.br === 'own') menuOf(); return; }   // un resto confié : on regarde, on ne ramasse rien
  const first1 = !u.rs, away = S.t - (u.seen == null ? S.t : u.seen); ensureTeam(u); const R = rs(u); u.seen = S.t; if (!first1) syncU(u);
  if (!first1 && away > 2) { while (R.regs.length < 2 && addReg(u)); if (!R.dec.length) R.dec = decPick(u.id, RDEC, teamOf(u), u, 2); chatNew(u.id, teamOf(u), true); while (R.ch.length < 3) { const b = R.ch.length; newCh(u); if (R.ch.length === b) break; } }
  if (first1) { R.dec = decPick(u.id, RDEC, teamOf(u), u, 3); for (let i = 0; i < 3; i++) newCh(u); surNew(R); chatNew(u.id, teamOf(u), true); chatNew(u.id, teamOf(u), true); }
  if (!R.sp || R.spT !== S.t) mkSpots(u); if (u.br === 'own') menuOf();
}
function mkSpots(u) { const R = u.rs, n = clamp(Math.round((88 - u.clean) / 8), 0, 9), Z = Object.keys(R.z); R.spT = S.t; R.sp = []; const nb = {}; for (let i = 0; i < n; i++) { const z = Z.map(k => [k, R.z[k] + rnd(0, 22) + (nb[k] || 0) * 6]).sort((a, b) => a[1] - b[1])[0][0]; nb[z] = (nb[z] || 0) + 1; R.sp.push({z, i: ri(0, 5), j: nb[z] - 1}); } }
const zAvg = R => avg(Object.values(R.z));
// un événement a pu changer l'état global : on répercute sur chaque zone et chaque machine
function syncU(u) { const R = u.rs, de = u.eq - avg(Object.values(R.wr)), dz = u.clean - zAvg(R); if (Math.abs(de) > 1) { if (u.eq >= 99.5) renov(u); else for (const k in R.wr) R.wr[k] = clamp(R.wr[k] + de); } if (Math.abs(dz) > 1) for (const k in R.z) R.z[k] = clamp(R.z[k] + dz); }
function cleanAdd(u, v) { u.clean = clamp(u.clean + v); if (u.rs) for (const k in u.rs.z) u.rs.z[k] = clamp(u.rs.z[k] + v); }
function eqRepair(u, k) { const inv = u.inv || unitCost(u.kind, u.city); return Math.round(inv * EQS[k].c * 0.24 * (100 - (u.rs.wr[k] || 0)) / 100 * (u.rs.brk[k] ? 1.5 : 1) + 40); }
const eqPrice = (u, k) => Math.round((u.inv || unitCost(u.kind, u.city)) * EQS[k].c * (1 + 0.35 * (u.rs.eq[k] || 0)) / 50) * 50;
function renov(u) { u.eq = 100; if (u.rs) { for (const k in u.rs.wr) u.rs.wr[k] = 100; u.rs.brk = {}; } }
const supOf = () => { const co = S.co; co.sup = co.sup || Object.assign({}, SUPDEF); co.supR = co.supR || {}; return co.sup; };
function supMods() { if (!S.co || !S.co.sup) return null; let p = 0, q = 0; for (const f of FKEYS) { const k = S.co.sup[f] || SUPDEF[f], s = SUPS[f][k], rel = (S.co.supR || {})[k] || 0; p += FAMS[f][2] * s.p * (1 - rel); q += FAMS[f][2] * s.q; } return {food: p, q}; }

// ---------- Tous les effets réunis (1 = neutre) ----------
function unitMods(u) {
  const m = {dem: 1, cap: 1, tick: 1, food: 1, q: 0, clean: 0, mor: 0, T: 0, cost: 0};
  if (u.br === 'own') { const k = menuMods(); if (k) { m.dem *= k.dem; m.tick *= k.tick; m.food *= k.food; m.cap *= k.cap; } const s = supMods(); if (s) m.food *= s.food; mkMods(u, m); }
  const t = teamMods(u); if (t) { m.cap *= t.cap; m.clean += t.clean; m.mor += t.mor; m.T += t.T; m.cost += t.cost; m.food *= t.food; }
  // un resto confié : le niveau et le caractère du directeur. Personne aux commandes : ça se dégrade vite
  if (!isMine(u) && !(u.build > 0)) { const d = dirOf(u), D = d && DTR[d.trait]; if (!d) { m.dem *= 0.93; m.cap *= 0.95; m.food *= 1.06; } else { m.food *= 1 - (d.comp - 55) * 0.0012; m.dem *= 1 + (d.comp - 55) * 0.0016; if (D) { const x = D.m; m.dem *= x.dem || 1; m.cap *= x.cap || 1; m.food *= x.food || 1; m.tick *= x.tick || 1; m.mor += x.mor || 0; m.clean += x.clean || 0; m.T += x.T || 0; } if (u.stk) { m.food *= 0.985; m.dem *= 1.008; } const z = u.zon && PP(u.zon); if (z) { m.dem *= 1 + (z.comp - 40) * 0.0004; m.clean += 2; m.mor += 1.5; } } }
  if (u.focus && u.mgr) { if (u.focus === 'clean') m.clean += 4; if (u.focus === 'ca') { m.dem *= 1.02; m.mor -= 3; } if (u.focus === 'team') m.mor += 5; }
  const R = u.rs; if (!R) return m; const L = k => R.eq[k] || 0, B = k => R.brk[k];
  m.cap *= 1 + 0.04 * (L('grill') - 1) - (B('grill') ? 0.12 : 0); m.cap *= 1 + 0.03 * (L('frite') - 1) - (B('frite') ? 0.09 : 0); m.q += (L('frite') - 1) * 0.6 - (B('frite') ? 3 : 0);
  m.food *= 1 - 0.013 * (L('froid') - 1) + (B('froid') ? 0.05 : 0); m.tick *= 1 + 0.016 * (L('caisse') - 1); if (B('caisse')) m.cap *= 0.92; if (R.flu != null) m.cap *= 1 + (R.flu - 60) * 0.0022;
  if (L('tables')) m.dem *= 1 + 0.03 * (L('tables') - 1); if (L('wc')) { m.T += 0.007 * (L('wc') - 1); m.clean += 1.2 * (L('wc') - 1); }
  m.dem *= 1 + 0.02 * L('deco') + 0.01 * L('ecran') + 0.03 * L('jeux') + (S.m >= 3 && S.m <= 8 ? 0.04 * L('terrasse') : 0); m.T += 0.008 * L('deco'); if (L('glace')) m.tick *= B('glace') ? 0.99 : 1.026; if (L('son')) m.mor += 1.5;
  if (R.face && !(R.face.pact > S.t)) m.dem *= 1 - clamp((R.face.pow - 42) / 100 * 0.11, -0.04, 0.06);
  m.dem *= 1 + (avg(Object.values(R.hood)) - 42) / 100 * 0.06 + 0.006 * Math.min(6, R.regs.filter(r => r.rel >= 75).length);
  if (R.hl === 'maxi') m.tick *= 1.015; if (R.hl === 'prix') { m.dem *= 1.02; m.tick *= 0.99; } if (R.hl === 'matin') { m.dem *= 1.01; m.food *= 0.99; }
  if (R.mnt) m.cost += R.mnt * (u.inv || 0) * 0.0011; if (R.mm) { m.dem *= R.mm.dem; m.cap *= R.mm.cap; m.food *= R.mm.food; m.T += R.mm.T; m.mor += R.mm.mor; }
  return m;
}
// ---------- Juste avant de simuler le mois ----------
function restoPre(u) {
  const R = u.rs; if (!R || u.build > 0) return; const mm = {dem: 1, cap: 1, food: 1, T: 0, mor: 0}, rep = [];
  syncU(u);
  // stocks
  const F = R.fore ? FORE[R.fore.i] : null; if (F) { mm.dem *= 1 + F[2]; if (!R.auto) { let sh = 0, ov = 0; FKEYS.forEach((f, i) => { let need = F[1][i]; if (R.fore.w === i) need = clamp(need + (need > 1 ? -1 : 1), 0, 3); const d = R.ord[f] - need; if (d < 0) sh -= d * FAMS[f][2]; else ov += d * FAMS[f][2]; });
    mm.dem *= 1 - 0.045 * sh; mm.T -= 0.012 * sh; mm.food *= 1 + 0.035 * ov; if (sh + ov < 0.05) { mm.food *= 0.965; mm.dem *= 1.01; R.perf = (R.perf || 0) + 1; rep.push(['📦', 'Stocks parfaits : zéro rupture, zéro gaspillage.', 1]); if (R.perf >= 6) ach('stock'); } else { if (sh >= 0.2) rep.push(['📦', 'Rupture : ' + FKEYS.filter((f, i) => R.ord[f] < F[1][i]).map(f => FAMS[f][0].toLowerCase()).join(', ') + '. Des clients repartent.', -1]); if (ov >= 0.2) rep.push(['🗑️', 'Trop commandé : ' + FKEYS.filter((f, i) => R.ord[f] > F[1][i]).map(f => FAMS[f][0].toLowerCase()).join(', ') + '. Ça finit à la poubelle.', -1]); if (sh < 0.2 && ov < 0.2) rep.push(['📦', 'Stocks presque parfaits.', 1]); } } }
  // fournisseur en retard
  if (u.br === 'own' && S.co.sup) for (const f of FKEYS) { const s = SUPS[f][S.co.sup[f]]; if (chance((1 - s.f) * 0.55)) { mm.dem *= 0.965; rep.push(['🚚', s.n + ' a livré en retard.', -1]); break; } }
  // soirée du mois
  if (R.promo && PROMOS[R.promo]) { const P = PROMOS[R.promo], c = Math.round(P.c * Math.max(1, sc(u) * 2.2) * S.eco.infl), n = R.prf[R.promo] || 0, bon = P.b(u), v = (P.d + bon) * Math.pow(0.78, n) * rnd(0.55, 1.1), good = chance(clamp(0.74 + bon * 2, 0.3, 0.94)), T = teamOf(u), p = T.length ? pick(T) : null; S.co.cash -= c; mm.dem *= 1 + (good ? v : v * 0.2 - 0.005); if (good) { R.pok = (R.pok || 0) + 1; mm.T += 0.006; for (const x of T) if (x.v2) x.mood = clamp(x.mood + 2); } R.prf[R.promo] = n + 1.6; R.promo = null; rep.push([P.e, P.n + ' : ' + G(p || {g: 'h', n: 'Quelqu’un'}, pick(good ? P.ok : P.ko)) + ' (' + fmt(-c) + ')', good ? 1 : -1]); }
  for (const k in R.prf) R.prf[k] = Math.max(0, R.prf[k] - 0.6);
  // service joué en direct
  if (R.srv && R.srv.t === S.t - 1) { const s = R.srv.s; mm.dem *= 1 + (s - 50) / 50 * 0.06; mm.T += (s - 50) / 50 * 0.03; mm.mor += (s - 50) / 50 * 5; rep.push(['🔥', 'Ton service en direct (' + s + '/100) ' + (s >= 60 ? 'a marqué les esprits.' : s >= 40 ? 'n’a rien changé.' : 'a refroidi des clients.'), s >= 60 ? 1 : s >= 40 ? 0 : -1]); }
  R.mm = mm; R.rep = rep;
}
// ---------- Juste après ----------
function restoMonth(u, r) {
  const R = u.rs; if (!R || u.build > 0) return; const T = teamOf(u), L = u.last || {}, M1 = isMine(u), act = M1 && S.t - (u.seen == null ? -9 : u.seen) <= 2 && !JAILED(), d0 = M1 ? null : dirOf(u); R.mm = null; if (R.back) { R.auto = true; R.back = 0; }
  // usure et pannes
  for (const k in R.brk) { const c = Math.round(eqRepair(u, k) * 1.25); S.co.cash -= c; R.wr[k] = 80; delete R.brk[k]; if (act) R.rep.push(['🔧', EQS[k].n + ' : le réparateur est passé (' + fmt(-c) + ').', 0]); }
  for (const k in R.wr) { if (R.brk[k]) continue; R.wr[k] = clamp(R.wr[k] - (EQS[k].w || 2) * rnd(0.6, 1.35) * (L.load > 0.95 ? 1.35 : 1) * (R.mnt ? 0.45 : 1)); const p = clamp((44 - R.wr[k]) / 150, 0, 0.32) + (k === 'glace' ? 0.09 : 0); if (chance(p * (R.mnt ? 0.5 : 1))) { R.brk[k] = 1; if (act) note('💥 ' + EQS[k].n + ' en panne à ' + CITIES[u.city].n + ' !'); R.rep.push(['💥', EQS[k].n + ' : en panne.', -1]); } }
  if (!act && (M1 || (d0 && d0.comp >= 46))) for (const k in R.brk) { S.co.cash -= eqRepair(u, k); R.wr[k] = 85; delete R.brk[k]; } if (!act && M1) for (const k in R.wr) if (R.wr[k] < 50) { S.co.cash -= eqRepair(u, k); R.wr[k] = 85; } u.eq = clamp(avg(Object.values(R.wr)));
  // propreté par zone
  const d = u.clean - zAvg(R); for (const k in R.z) R.z[k] = clamp(R.z[k] + d + rnd(-5, 5) + (k === 'wc' ? (R.eq.wc || 1) * 1.5 - 3 : 0)); u.clean = clamp(zAvg(R)); if (act) mkSpots(u); else R.sp = null;
  // records et trophées
  const rc = R.rec; if (L.ca > rc.ca) { if (rc.ca && act && L.ca > rc.ca * 1.02) R.rep.push(['🏆', 'Record de chiffre d’affaires : ' + fmt(L.ca) + ' !', 1]); rc.ca = L.ca; } if (L.served > rc.cl) rc.cl = L.served; if (u.R > rc.R) rc.R = u.R;
  // voisinage, concurrent
  for (const k in R.hood) R.hood[k] = clamp(R.hood[k] + (42 - R.hood[k]) * 0.018); if (u.late) R.hood.voisins = clamp(R.hood.voisins - 1.6); if (u.clean < 45) R.hood.voisins = clamp(R.hood.voisins - 1);
  if (R.hood.voisins < 18 && u.late && chance(0.2)) { u.late = false; R.rep.push(['🏘️', 'Les voisins ont gagné : fini l’ouverture tardive.', -1]); }
  if (R.face) { const f = R.face; f.pow = clamp(f.pow + rnd(-2.2, 2.8) + (52 - f.pow) * 0.03 - (u.R - 3.7) * 1.6, 0, 95); if (f.pow <= 12) { R.rep.push(['🏳️', f.n + ' ferme boutique. La rue est à toi !', 1]); u.boost += 0.16; if (f.pid && PP(f.pid)) { const p = PP(f.pid); p.riv = 0; p.fl.owner = 0; remember(p, 'Son resto a coulé face au tien', -10); p.rel = clamp((p.rel || 40) - 8); } R.face = null; R.faceWin = S.t; ach('goliath'); logm('🏳️ Le concurrent en face de ' + unitName(u) + ' met la clé sous la porte.'); } }
  else if (S.t - (R.faceWin == null ? -99 : R.faceWin) > 10 && chance(0.09)) { R.face = mkFace(u); R.rep.push(['🏪', R.face.n + ' s’installe juste en face.', -1]); }
  // habitués
  for (const g of R.regs) g.rel = clamp(g.rel + (u.R - 3.6) * 1.2 - 0.6); const lost = R.regs.find(g => g.rel < 8); if (lost) { R.regs = R.regs.filter(g => g !== lost); R.rep.push(['👋', REGS[lost.k].n + ' ne vient plus.', -1]); } if (M1 && R.regs.length < 6 && u.R >= 3.5 && chance(0.17)) { const g = addReg(u); if (g) R.rep.push(['🙋', 'Un nouveau visage revient souvent : ' + g.n + '.', 1]); }
  // avis
  const n = act ? ri(1, 2) + (chance(0.3) ? 1 : 0) : 1; for (let i = 0; i < n; i++) mkReview(u, r); if (R.rev.length > 7) R.rev = R.rev.slice(0, 7);
  // défis
  chCheck(u); R.ch = R.ch.filter(c => c.ok || S.t - c.t < 9); if (act) while (R.ch.length < 3 && R.ch.length < Object.keys(CHS).length) { const b = R.ch.length; newCh(u); if (R.ch.length === b) break; }
  if (act) { R.dec = decPick(u.id, RDEC, T, u, chance(0.55) ? 3 : 2); surNew(R); } else { R.dec = []; R.sur = null; } newFore(R); if (!R.auto && !act) R.auto = true;
}
function mkReview(u, r) {
  const R = u.rs, T = teamOf(u).filter(p => p.v2), mood = T.length ? avg(T.map(p => p.mood)) : 55, F = [['clean', (u.clean - 62) / 22], ['speed', r ? (r.speed - 0.86) * 5 : 0], ['food', r ? (r.Q - 52) / 20 : 0], ['price', r ? (0.95 - r.P) * 3 + (r.Q - 50) / 60 : 0], ['staff', (mood - 56) / 16], ['deco', (R.eq.deco || 0) * 0.9 - 0.7]].map(([k, v]) => [k, v + rnd(-0.7, 0.7)]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
  const pos = F[1] > 0, p = T.length ? pick(T) : null, L = REVS[F[0]][pos ? 'p' : 'm'].filter(x => !R.rev.some(y => y.x0 === x)), x = pick(L.length ? L : REVS[F[0]][pos ? 'p' : 'm']); if (!p && /\{p\}/.test(x)) return;
  R.rev.unshift({n: pick(REVN), s: pos ? (F[1] > 0.9 ? 5 : 4) : (F[1] < -1 ? 1 : F[1] < -0.5 ? 2 : 3), x: G(p, x), x0: x, t: S.t, r: null, k: F[0]});
}
const REVA = {p: [['🙏 Merci', 'Un petit cœur en retour.'], ['😂 Une vanne', 'Ta réponse a plus de likes que l’avis.'], ['☕ Un café offert', 'Le client revient le lendemain. Avec sa famille.']], m: [['🙇 Excuses et menu', 'L’avis passe à 4 étoiles. « Au moins, ils écoutent. »'], ['😂 Humour', ''], ['😤 Répondre sec', '']]};
function revReply(u, i, j) {
  const v = u.rs.rev[i]; if (!v || v.r) return; const pos = v.s >= 4, c = Math.round(12 * S.eco.infl); u.rs.nrep = (u.rs.nrep || 0) + 1; let t = REVA[pos ? 'p' : 'm'][j][1], d = 0;
  if (pos) { d = [0.004, 0.008, 0.012][j]; if (j === 2) S.co.cash -= c; if (j === 1 && chance(0.12)) { u.boost += 0.05; t = 'Ta réponse devient virale. 200 000 personnes rient avec toi.'; } }
  else if (j === 0) { S.co.cash -= c; d = 0.022; v.s = Math.max(v.s, 4); } else if (j === 1) { const w = chance(0.6); d = w ? 0.018 : -0.016; t = w ? 'Le client a ri. Il a modifié son avis : « Bon, OK, 4 étoiles. »' : '« Ça vous fait rire ? » Il a pris une capture d’écran.'; if (w) v.s = 4; } else { const w = chance(0.25); d = w ? 0.01 : -0.028; t = w ? 'Trois habitués prennent ta défense. Le client se tait.' : 'Ta réponse tourne sur les réseaux. Pas dans le bon sens.'; if (!w && chance(0.3)) u.boost -= 0.04; }
  u.R = clamp(u.R + d, 1, 5); v.r = t; v.l = REVA[pos ? 'p' : 'm'][j][0]; v.d = d;
}
// ---------- Le visiteur surprise du mois ----------
function surModal(u) {
  const box = u ? u.rs : S.job, x = box && box.sur; if (!x || x.d || !SURP[x.k]) return null; const [e, t, d, ch] = SURP[x.k];
  return {e, cat: 'life', title: t, text: `<div class="narr"><span style="font-size:54px;line-height:1">${e}</span><p>${esc(d)}</p></div>`, choices: ch.map(([l, a, ou, oj]) => ({l, s: u && ou.co < 0 ? fmt(-ou.co * S.eco.infl * Math.max(1, sc(u))) : '', f: () => { x.d = 1; const o = Object.assign({}, u ? ou : oj); if (u) { o.u = u; if (o.co) o.co = Math.round(o.co * S.eco.infl * Math.max(1, sc(u))); } S.flags.surs = (S.flags.surs || 0) + 1; if (S.flags.surs >= 10) ach('curieux'); return {e, cat: 'life', title: t, text: `<div class="bub me"><p>${esc(l)}</p></div><p>${esc(a)}</p>${chips(E(null, o))}`, choices: [{l: 'Reprendre le service'}]}; }}))};
}
const surNew = box => { box.sur = Math.random() < 0.62 ? {k: surPick(box.sur && box.sur.k), t: S.t} : null; };
// ---------- Habitués ----------
const REGT = ['Tout va bien. La vie est belle, les frites aussi.', 'On parle de la pluie. Surtout de la pluie.', 'Son plateau est vide avant que tu finisses ta phrase.', '« La même chose que d’habitude. » Tu l’avais déjà préparée.', 'Une photo de ses vacances. Puis quarante autres.', 'Vous refaites le monde. Il reste à peu près pareil.', '« Vous avez changé quelque chose ? » Non. Mais tu dis oui.'];
function regModal(u, k) {
  const R = u.rs, g = R.regs.find(x => x.k === k), D = REGS[k]; if (!g) return null; const P = {id: 'reg' + k, n: D.n, g: D.g, e: D.e, age: D.age, mood: 40 + g.rel * 0.55}, due = g.s < D.s.length && g.at <= S.t, used = S.used['rg' + u.id + k];
  const head = `<div class="pcard">${face(P, 70)}<div><b>${esc(D.n)}</b><small>${D.age} ans · ${esc(D.x)}</small></div></div>${gaugeRow('🫶 Fidélité', g.rel)}${g.rel >= 75 ? '<p class="good sm">Ambassadeur : ramène du monde chaque mois.</p>' : ''}`;
  if (due) return {e: '🙋', cat: 'life', title: D.n, text: head + `<div class="bub">${face(P, 52)}<p>${esc(D.s[g.s][0])}</p></div>`, choices: D.s[g.s][1].map(([l, a, o]) => ({l, s: o.co < 0 ? fmt(-o.co * S.eco.infl) : '', f: () => { g.s++; g.at = S.t + (D.s.length > 3 ? ri(1, 3) : ri(2, 5)); g.rel = clamp(g.rel + o.rel); const q = Object.assign({}, o, {u}); delete q.rel; if (q.co) q.co = Math.round(q.co * S.eco.infl); if (q.hood) R.hood[q.hood] = clamp(R.hood[q.hood] + q.hv); if (q.face && R.face) R.face.pow = clamp(R.face.pow + q.face); if (q.spy && R.face) R.face.spy = 3; if (o.f === 'nour') S.flags.nour = 1; if (o.f === 'gontran') S.flags.gontran = 1; if (o.f === 'yass') u.yass = 1; delete q.f; if (g.s === D.s.length) { S.flags.regs = (S.flags.regs || 0) + 1; if (S.flags.regs >= 3) ach('habitue'); } const c = E(null, q); c.unshift('🫶 ' + (o.rel > 0 ? '+' : '−') + Math.abs(o.rel)); return {e: '🙋', cat: 'life', title: D.n, text: `<div class="bub me"><p>${esc(l)}</p></div><div class="bub">${face(P, 52)}<p>${esc(a)}</p></div>${chips(c)}`, choices: [{l: 'Continuer'}]}; }}))};
  return {e: '🙋', cat: 'life', title: D.n, text: head + `<p>${esc(REGT[hsh(k + S.t) % REGT.length])}</p>`, choices: [{l: '☕ Offrir un café et discuter', s: fmt(2) + ' · fidélité +', dis: used ? 'Déjà fait ce mois-ci' : false, f: () => { S.used['rg' + u.id + k] = 1; S.co.cash -= 2; g.rel = clamp(g.rel + ri(4, 8)); return regModal(u, k); }}, {l: 'Fermer'}]};
}
// ---------- Hygiène : vrai ou faux ----------
const HYG = [['Un plat chaud se garde à 63 °C minimum.', 1], ['Les surgelés se stockent à −18 °C.', 1], ['On peut recongeler un steak décongelé le matin même.', 0], ['Un steak haché doit atteindre 70 °C à cœur.', 1], ['Cinq secondes de lavage de mains suffisent.', 0, 'Il faut environ 30 secondes, avec du savon.'], ['On utilise d’abord les produits les plus anciens.', 1, 'Premier entré, premier sorti.'], ['Le cru et le cuit peuvent partager une planche si on l’essuie.', 0, 'Deux planches, toujours.'], ['Dans une cuisine, le propre ne croise jamais le sale.', 1, 'C’est la marche en avant.'], ['Un produit à la DLC dépassée d’un jour peut être servi s’il sent bon.', 0, 'DLC dépassée : poubelle.'], ['Un produit à la DDM dépassée peut encore se consommer.', 1, 'La DDM concerne le goût, pas la sécurité.'], ['Chaque produit entamé doit porter sa date d’ouverture.', 1], ['Un plat cuit doit passer de 63 °C à 10 °C en moins de deux heures.', 1], ['Les bijoux sont autorisés en cuisine s’ils sont petits.', 0, 'Ni bague, ni bracelet, ni montre.'], ['On peut poser un carton de livraison sur le plan de travail.', 0, 'Les cartons ont traîné partout : jamais sur le plan de travail.']];
function hygModal(u, n, good, last) {
  if (n >= 3) { S.used['hyg' + u.id] = 1; const v = good * 3; cleanAdd(u, v); if (good === 3) S.skill = clamp(S.skill + 1); return {e: '📋', cat: 'resto', title: good + ' sur 3', text: (last || '') + `<p>${['Hmm. Un inspecteur t’attend peut-être au tournant.', 'Des bases, mais fragiles.', 'Solide. Il manque un petit rien.', 'Parfait ! Tu pourrais former l’équipe.'][good]}</p>${chips(['🧼 +' + v].concat(good === 3 ? ['🧠 +1'] : []))}`, choices: [{l: 'OK'}]}; }
  const i = ri(0, HYG.length - 1), [q, a, w] = HYG[i], go = x => () => hygModal(u, n + 1, good + (x === a ? 1 : 0), `<p class="${x === a ? 'good' : 'bad'} sm">${x === a ? '✅ Bien vu.' : '❌ Raté.'} ${esc(w || (a ? 'C’était vrai.' : 'C’était faux.'))}</p>`);
  return {e: '📋', cat: 'resto', title: 'Check-list hygiène ' + (n + 1) + '/3', text: (last || '<p class="mut sm">Chaque bonne réponse rend le resto plus propre et mieux préparé aux contrôles.</p>') + `<p class="hygq">${esc(q)}</p>`, choices: [{l: '✅ Vrai', f: go(1)}, {l: '❌ Faux', f: go(0)}]};
}
// ---------- Le concurrent d'en face ----------
function faceModal(u) {
  const R = u.rs, f = R.face; if (!f) return null; const p = f.pid ? PP(f.pid) : null, us = S.used['fc' + u.id] ? 'Déjà un coup ce mois-ci' : false, K = Math.max(0.5, sc(u)), done = (t, dp, o) => { S.used['fc' + u.id] = 1; f.pow = clamp(f.pow + dp); const c = E(null, Object.assign({u}, o)); c.unshift('🥊 ' + (dp > 0 ? '+' : '−') + Math.abs(Math.round(dp))); return {e: '🥊', cat: 'resto', title: f.n, text: `<p>${esc(t)}</p>${chips(c)}`, choices: [{l: 'Continuer', f: () => u.rs.face ? faceModal(u) : null}]}; };
  const c1 = Math.round(900 * K * S.eco.infl), c2 = Math.round(1600 * K * S.eco.infl);
  return {e: '🥊', cat: 'resto', title: 'En face : ' + f.n, text: (p ? `<div class="narr">${face(p, 56)}<p>${esc(p.n)} t’attend au tournant. ${relOf(p) > 50 ? 'Au fond, vous vous respectez.' : 'Et ce n’est pas que du business.'}</p></div>` : '') + gaugeRow('💪 Leur force', f.pow, true) + (f.spy >= 1 ? `<div class="plan"><div><span>Prix</span><b>${['Moins chers que toi', 'Comme toi', 'Plus chers que toi'][f.price + 1]}</b></div><div><span>Qualité</span><b>${Math.round(f.q)}/100</b></div>${f.spy >= 2 ? `<div><span>Point faible</span><b>${esc(faceWeak(f))}</b></div>` : ''}</div>` : '<p class="mut sm">Tu ne sais presque rien d’eux. Va goûter.</p>') + (f.pact > S.t ? '<p class="good sm">🕊️ Vous avez un accord de paix.</p>' : ''), choices: [
    {l: '🕵️ Aller manger chez eux, incognito', s: fmt(14), dis: us || (f.spy >= 2 ? 'Tu connais déjà tout' : false), f: () => { S.cash -= 14; if (chance(0.2)) return done('« Bonjour, {me} ! » Ils ont ta photo derrière la caisse. Avec une moustache dessinée.'.replace('{me}', S.name), 2, {happy: 1}); f.spy++; return done(pick(['Lunettes noires, faux accent, vrai burger. Tu as tout vu.', 'Le steak est sec. Tu souris jusqu’à la sortie.', 'Leur sauce est bonne. Très bonne. Tu en rapportes dans ta poche.']), -1, {skill: 1}); }},
    {l: '🏷️ Offre choc pendant une semaine', s: fmt(c1), dis: us || (S.co.cash < c1 ? 'Trésorerie insuffisante' : false), f: () => { const w = f.spy >= 1 && f.price >= 0; return done(w ? 'Tu frappes où ça fait mal : ils sont trop chers. Leur file change de trottoir.' : 'Bataille de prix. Tout le monde y laisse des plumes, eux un peu plus.', -(w ? ri(9, 14) : ri(4, 8)), {co: -c1, dem: 0.04}); }},
    {l: '🎯 Attaquer leur point faible', s: f.spy >= 2 ? faceWeak(f) : 'Il faut mieux les connaître', dis: us || (f.spy < 2 ? 'Va d’abord les espionner deux fois' : S.co.cash < c2 ? 'Trésorerie insuffisante' : false), f: () => { f.spy = 1; return done(['Tu affiches ton temps d’attente en vitrine. En direct. Le leur fait mal à voir.', 'Tu ouvres tes cuisines aux clients. Eux ferment les rideaux.', 'Dégustation à l’aveugle sur le trottoir : 41 à 3.'][hsh(f.n + f.t) % 3], -ri(13, 20), {co: -c2, rep: 1, dem: 0.05}); }},
    {l: '🎣 Leur piquer un cuistot', s: fmt(c2), dis: us || (S.co.cash < c2 ? 'Trésorerie insuffisante' : teamOf(u).length >= headsMax(u) ? 'Ton équipe est au complet' : false), f: () => { if (chance(0.62)) { const n = freshPerson('crew', {unit: u.id}, teamOf(u)); const b = pick(postsOf(u)); n.sk[b] = ri(68, 86); n.sk[pick(postsOf(u))] += 14; for (const k in n.sk) n.sk[k] = clamp(n.sk[k], 5, 95); joinBonds(n, teamOf(u)); u.posts = autoPosts(postsOf(u), teamOf(u)); return done(first(n) + ' traverse la rue avec ses couteaux. Et trois recettes.', -ri(8, 13), {co: -c2}); } return done('« Je suis bien, ici. » Et il a tout raconté à son patron.', 3, {co: -Math.round(c2 * 0.2)}); }},
    {l: '🤡 Une petite blague de voisinage', s: 'Quitte ou double', dis: us, f: () => chance(0.6) ? done(pick(['Tu as commandé 60 burgers chez eux au nom de « Monsieur Moinscher ». Ils les ont criés pendant une heure.', 'Ta mascotte danse devant leur vitrine. La leur a fondu en larmes.', 'Tu leur as offert un ventilateur. « Pour l’odeur. » La rue a adoré.']), -ri(4, 8), {happy: 4, rep: 1}) : done('La blague se retourne contre toi. Elle a sa propre page de fans. Pas la tienne.', 4, {rep: -1})},
    {l: '🕊️ Proposer une trêve', s: 'Un an de paix', dis: us || (f.pact > S.t ? 'Déjà signée' : false), f: () => { const pr = 0.25 + (60 - f.pow) / 120 + (p ? relOf(p) / 200 : 0); if (chance(pr)) { f.pact = S.t + 12; return done('Poignée de main au milieu de la rue. Les voitures klaxonnent. C’est beau.', 0, {stress: -5, rep: 1}); } return done('« Une trêve ? Quand on gagne ? » Bon.', 1, {}); }}, {l: 'Fermer'}]};
}
const faceWeak = f => ['Une attente interminable', 'Une cuisine douteuse', 'Un goût très moyen'][hsh(f.n + f.t) % 3];
// ---------- Fournisseurs ----------
function supModal(f) {
  const cur = supOf()[f], N = FAMS[f];
  return {e: N[1], cat: 'resto', title: 'Fournisseur : ' + N[0].toLowerCase(), wide: true, text: '<p class="mut sm">Le même pour tous les restos à ta marque.</p>' + Object.keys(SUPS[f]).map(k => { const s = SUPS[f][k], rel = (S.co.supR || {})[k] || 0; return `<div class="cv ${cur === k ? 'on' : ''}">${face({id: 'sup' + k, n: s.who, e: s.e, g: /👩/u.test(s.e) ? 'f' : 'h', age: 45, mood: 66}, 52)}<div><b>${esc(s.n)}${cur === k ? ' ✓' : ''}</b><small>${esc(s.who)} · ${esc(s.d)}</small><div class="chips"><span>💶 ${Math.round(s.p * (1 - rel) * 100)} % du prix</span><span>🍽️ qualité ${s.q > 0 ? '+' : s.q < 0 ? '−' : '±'}${NF2.format(Math.abs(s.q))}</span><span>🚚 ${Math.round(s.f * 100)} % fiable</span></div></div></div>`; }).join(''),
    choices: Object.keys(SUPS[f]).filter(k => k !== cur).map(k => ({l: 'Passer chez ' + SUPS[f][k].n, f: () => { S.co.sup[f] = k; return SUPS[f][k].who.split(',')[0] + ' : « Première livraison lundi, à l’aube. »'; }})).concat([{l: '🤝 Négocier avec ' + SUPS[f][cur].n, dis: S.t - ((S.co.supT || {})[cur] == null ? -99 : S.co.supT[cur]) < 6 ? 'Pas plus d’une fois tous les 6 mois' : (S.co.supR[cur] || 0) >= 0.08 ? 'Déjà au meilleur prix' : false, f: () => supNego(f, cur, 0, 0)}, {l: 'Fermer'}])};
}
function supNego(f, k, n, sc2, txt) {
  const s = SUPS[f][k], P = {id: 'sup' + k, n: s.who, e: s.e, g: /👩/u.test(s.e) ? 'f' : 'h', age: 45, mood: 55 + sc2 * 12}; S.co.supT = S.co.supT || {};
  if (n >= 3) { S.co.supT[k] = S.t; const g = sc2 >= 2 ? 0.04 : sc2 >= 1 ? 0.02 : 0; S.co.supR[k] = Math.min(0.08, (S.co.supR[k] || 0) + g); return {e: '🤝', cat: 'resto', title: s.n, text: `<div class="bub">${face(P, 56)}<p>${esc(txt)}</p></div><p>${g ? '<b class="good">Accord : −' + Math.round(g * 100) + ' % sur tes factures.</b>' : 'Rien du tout. Mais tu as gardé la tête haute.'}</p>`, choices: [{l: 'OK'}]}; }
  const like = hsh(k + n) % 3, O = [['« Je connais les prix d’à côté. »', '« Alors allez à côté. » Puis, plus bas : « Bon. Attendez. »', '« Moi aussi. Ils sont plus chers. »'], ['Goûter le produit et se taire', 'Ton silence l’inquiète. C’est parfait.', '« Alors ? » … « Alors ? » Tu as mangé tout l’échantillon.'], ['Parler de sa famille', 'Trois enfants, un chien, une remise.', '« On n’est pas venus pour ça. »']];
  return {e: '🤝', cat: 'resto', title: 'Négociation ' + (n + 1) + '/3', text: `<div class="bub">${face(P, 56)}<p>${esc(txt || '« Mes prix sont mes prix. Mais asseyez-vous. »')}</p></div>`, choices: O.map(([l, a, b], i) => ({l, f: () => { const w = chance(i === like ? 0.8 : 0.35) || chance(S.skill / 400); return supNego(f, k, n + 1, sc2 + (w ? 1 : 0), w ? a : b); }}))};
}
// ---------- Actions de la page ----------
function spotDo(u, i) { const R = u.rs, s = R.sp && R.sp[i]; if (!s) return; R.sp.splice(i, 1); R.z[s.z] = clamp(R.z[s.z] + 9); u.clean = clamp(zAvg(R)); if (!R.sp.length) toast('✨ Tout brille !'); }
function eqModal(u, k) {
  const R = u.rs, q = EQS[k], lv = R.eq[k] || 0, w = R.wr[k], nx = lv < q.max, pr = nx ? eqPrice(u, k) : 0, need = q.need ? q.need(u) : null, rp = w != null ? eqRepair(u, k) : 0;
  return {e: q.e, cat: 'resto', title: q.n, text: `<p><b>${esc(q.lv[lv])}</b> · niveau ${lv}/${q.max}</p>${w != null ? gaugeRow('🔧 État', w) : ''}${R.brk[k] ? '<p class="bad"><b>En panne !</b></p>' : ''}<p class="mut sm">${q.d}.</p>`, re: () => eqModal(u, k), choices: [
    ...(nx ? [{l: '⬆️ ' + (lv ? 'Passer à : ' : 'Installer : ') + q.lv[lv + 1], s: fmt(pr), dis: need || (S.co.cash < pr ? 'Trésorerie insuffisante' : false), f: () => { S.co.cash -= pr; R.eq[k] = lv + 1; if (q.w) { R.wr[k] = 100; delete R.brk[k]; } u.eq = clamp(avg(Object.values(R.wr))); u.boost += 0.015; if (Object.keys(R.eq).every(x => R.eq[x] >= EQS[x].max)) ach('palace'); return 'keep'; }}] : [{l: 'Niveau maximum', dis: ' '}]),
    ...(w != null ? [{l: '🔧 ' + (R.brk[k] ? 'Dépanner en urgence' : 'Réviser'), s: fmt(rp), dis: w > 94 && !R.brk[k] ? 'En parfait état' : S.co.cash < rp ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= rp; R.wr[k] = 100; delete R.brk[k]; u.eq = clamp(avg(Object.values(R.wr))); return 'keep'; }}] : []),
    ...(R.brk[k] ? [{l: '🪛 Bricoler toi-même', s: 'Gratuit, une chance sur deux', dis: S.used['br' + u.id + k] ? 'Déjà essayé ce mois-ci' : false, f: () => { S.used['br' + u.id + k] = 1; if (chance(0.4 + S.skill / 300)) { delete R.brk[k]; R.wr[k] = Math.max(R.wr[k], 48); u.eq = clamp(avg(Object.values(R.wr))); return 'Un coup de pied, deux vis, une prière : ça repart !'; } return ok('Il te reste une pièce dans la main. Elle avait l’air importante.', {health: -1, stress: 3}); }}] : []), {l: 'Fermer'}]};
}
function hoodDo(u, k, i) { const H = HOOD[k], a = H.a[i], key = 'hd' + u.id + k, c = Math.round(a[1] * Math.max(0.6, sc(u)) * S.eco.infl); if (S.used[key]) return 'Déjà fait ce mois-ci'; if (S.co.cash < c) return 'Trésorerie insuffisante'; S.used[key] = 1; S.co.cash -= c; const d = Math.round(a[2] * (u.rs.hood[k] > 75 ? 0.6 : 1)); u.rs.hood[k] = clamp(u.rs.hood[k] + d); if (Object.values(u.rs.hood).every(v => v >= 70)) ach('quartierco'); return H.e + ' +' + d + ' · ' + a[3]; }
function chClaim(u, i) { const R = u.rs, c = R.ch[i]; if (!c || !c.ok) return null; const g = Math.round(CHS[c.k].r * Math.max(0.7, sc(u) * 1.6) * S.eco.infl); S.co.cash += g; R.lastCh = c.k; R.ch.splice(i, 1); R.cup++; S.flags.cups = (S.flags.cups || 0) + 1; if (S.flags.cups >= 10) ach('defis'); S.rep = clamp(S.rep + 0.5); newCh(u); return '🏆 Défi « ' + CHS[c.k].n + ' » réussi : ' + fmt(g) + ' !'; }
