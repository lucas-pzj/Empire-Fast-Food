'use strict';
// ===================== TON RESTO À VIE, TES DIRECTEURS, LES URGENCES, LE RÉGIONAL =====================
// Un seul resto se gère à la main, pour toujours : le premier. Tous les autres sont confiés à un directeur.
const homeU = () => { const co = S && S.co; if (!co || !co.units.length) return null; let u = co.home && co.units.find(x => x.id === co.home); if (!u) { u = co.units[0]; co.home = u.id; if (co.dv && u.rs) u.seen = -99; } return u; };   // (-99 : à la prochaine visite, tout reprend vie dedans)
const isMine = u => !!u && (!!S.story || u === homeU());
const mgd = () => S.co && !S.story ? S.co.units.filter(u => !isMine(u)) : [];
const dirOf = u => (u && u.mgr && PP(u.mgr)) || null;
const noDir = () => mgd().filter(u => !dirOf(u));
const freeDirs = () => managers().filter(p => !unitById(p.unit));
const homeCrew = () => { const h = homeU(); return h ? teamOf(h) : []; };
const spotN = u => { unitName(u); return CN(u) + (u.no > 1 ? ' ' + u.no : ''); };
const traitS = p => traitN(p).replace(/^(Le|La|L’) ?/, '');   // « roi de la pause », « star de TikTok »
const dK = u => Math.max(0.5, sc(u)) * S.eco.infl * 1000;
const dirSal = (u, comp) => Math.round((2600 + comp * 42) * mgrScale(u) * S.eco.infl);
const NOP = {g: 'h', n: 'Quelqu’un'};

// ---------- Effets d'une décision sur un resto confié ----------
function dfx(u, p, o, dk) {
  const c = []; if (!o) return c; const q = Object.assign({}, o, {u}), R = u.rs, z = PP(u.zon), tag = (e, v) => c.push(e + ' ' + (v > 0 ? '+' : '−') + Math.abs(Math.round(v)));
  if (q.co) q.co = Math.round(q.co * dK(u)); if (q.dem) q.dem *= dk || 1;
  if (o.loy && p) { p.loyal = clamp((p.loyal == null ? 55 : p.loyal) + o.loy); p.rel = clamp((p.rel == null ? 50 : p.rel) + Math.round(o.loy * 0.7)); c.push((o.loy > 0 ? '❤️ +' : '💔 −') + Math.abs(o.loy)); }
  if (o.comp && p) { p.comp = clamp(p.comp + o.comp, 10, 98); tag('🎓', o.comp); }
  if (o.hon && p) p.honest = clamp((p.honest == null ? 50 : p.honest) + o.hon);
  if (o.rloy && z) { z.loyal = clamp((z.loyal || 55) + o.rloy); tag('🧭', o.rloy); }
  if (R && o.mai) { R.hood.mairie = clamp(R.hood.mairie + o.mai); tag('🏛️', o.mai); }
  if (R && o.voi) { R.hood.voisins = clamp(R.hood.voisins + o.voi); tag('🏘️', o.voi); }
  if (R && R.face && o.face) { R.face.pow = clamp(R.face.pow + o.face); tag('🥊', o.face); }
  if (o.fix || o.eq) { const to = x => o.fix ? Math.max(x, o.fix) : clamp(x + o.eq); if (R) { for (const k in R.wr) R.wr[k] = to(R.wr[k]); if (o.fix) R.brk = {}; } u.eq = R ? clamp(avg(Object.values(R.wr))) : to(u.eq); c.push('🛠️ ' + Math.round(u.eq)); }
  if (o.fame) u.fame = clamp((u.fame || 0) + o.fame, 0, 35);
  if (o.wage) u.wage = Math.min(2, (u.wage || 0) + 1);
  if (o.set) u[o.set[0]] = o.set[1];
  for (const k of ['loy', 'comp', 'hon', 'rloy', 'mai', 'voi', 'face', 'eq', 'fix', 'fame', 'wage', 'set']) delete q[k];
  return c.concat(E(null, q));
}
// une ligne dans l'histoire du resto (la dernière s'affiche dans la liste)
function dlog(u, e, x, s, k) { const L = {t: S.t, e, x, s, k: k || 'mois'}; u.drs = u.drs || []; u.drs.unshift(L); if (u.drs.length > 9) u.drs.length = 9; if (!(u.dr && u.dr.t === S.t && u.dr.k !== 'mois' && L.k === 'mois')) u.dr = L; return L; }

// ---------- Mise en place (nouvelle partie, ancienne sauvegarde, premier resto vendu) ----------
function calmU(u, h) {
  u.seen = -99; if (S.chat) delete S.chat[u.id]; const R = u.rs; if (!R) return;
  for (const c of R.ch || []) if (c.ok && CHS[c.k]) S.co.cash += Math.round(CHS[c.k].r * Math.max(0.7, sc(u) * 1.6) * S.eco.infl);
  R.ch = []; R.dec = []; R.sur = null; R.sp = null; R.promo = null; R.auto = true;
  // les habitués les plus attachés te suivent dans ton resto
  const H = h && h.rs; if (H) for (const g of R.regs || []) if (H.regs.length < 8 && (g.s > 0 || g.rel > 58) && !H.regs.some(x => x.k === g.k)) H.regs.push(g); R.regs = [];
}
function fixHome() {
  const h = homeU(); if (!h || S.story) return;
  if (h.mgr) { const p = PP(h.mgr), x = noDir().find(u => u !== h); h.mgr = null; if (p) { p.unit = null; if (x) { x.mgr = p.id; p.unit = x.id; note('🧑‍💼 ' + first(p) + ' prend la direction de ' + unitName(x) + '.'); } } }
  delete h.zon; for (const u of mgd()) if (u.mgr && !PP(u.mgr)) u.mgr = null;
}
function dirsInit() {
  const co = S.co, h = homeU(); if (!h) return; unitName(h); co.dv = 1; co.urg = co.urg || []; co.zon = co.zon || [];
  for (const p of managers()) { vivify(p); p.know.tr = 1; if (p.story && !p.story.s) p.story.at = 1e9; }
  if (!h.rs && !(h.build > 0)) { ensureTeam(h); rs(h); } fixHome(); for (const u of mgd()) calmU(u, h); if (S.tu !== h.id) S.tu = h.id;
}

// ---------- Nommer un directeur ----------
// jamais deux chefs avec le même prénom : on s'y perdrait
function chefName(g, more) { const T = new Set(managers().concat(zonL(), more || []).map(first)); let n = freshName(g); for (let i = 0; i < 20 && T.has(n); i++) n = freshName(g); return n + ' ' + pick(NOMS); }
function mkCand(u, lo, hi, more) {
  const g = chance(0.5) ? 'h' : 'f', comp = ri(lo, hi);
  return {id: 'dc' + uid(), n: chefName(g, more), g, e: pick(g === 'h' ? FACES_H : FACES_F), role: 'mgr', trait: pick(TRAITS).k, comp, honest: ri(15, 98), loyal: ri(42, 80), amb: ri(10, 90), age: ri(24, 58), rel: 50, mood: 66, nrj: 75, t: S.t, sal: dirSal(u, comp) + ri(-150, 220), q: ri(0, 1)};
}
function dirCands(u) {
  if (!S.cdir || S.cdir.t !== S.t) S.cdir = {t: S.t, l: {}};
  if (!S.cdir.l[u.id]) { const L = []; for (const [a, b] of [[28, 48], [48, 68], [66, 92]]) L.push(mkCand(u, a, b, L)); for (let i = 0; i < 9 && new Set(L.map(x => x.trait)).size < 3; i++) L[i % 3].trait = pick(TRAITS).k; S.cdir.l[u.id] = L; }
  return S.cdir.l[u.id];
}
function setDir(u, p) {
  const old = dirOf(u); if (old && old !== p) old.unit = null; const x = unitById(p.unit); if (x && x.mgr === p.id) x.mgr = null;
  S.ppl[p.id] = p; p.role = 'mgr'; p.unit = u.id; u.mgr = p.id; vivify(p); p.know.tr = 1; p.dirT = S.t; if (p.story && !p.story.s) p.story.at = 1e9; delete p.q; u.lossT = Math.max(u.lossT || 0, S.t + 3); return p;
}
function autoDir(u, comp) { const p = mkCand(u, comp, comp); p.honest = Math.max(45, p.honest); return setDir(u, p); }
const refW = p => refLabel(p.honest == null ? 50 : p.honest);
const lvlStars = c => starsN(clamp(Math.round(c / 20), 1, 5));
const firePay = p => Math.round((p.sal || 3000) * 2);
function fireDir(p) { const u = unitById(p.unit); S.co.cash -= firePay(p); if (u && u.mgr === p.id) u.mgr = null; S.co.zon = (S.co.zon || []).filter(x => x !== p.id); if (relOf(p) >= 70) { p.role = 'contact'; p.unit = null; p.met = 'ton ancien directeur'; p.sinceC = S.t; } else delete S.ppl[p.id]; zonSet(); }
// ceux de ton propre resto qui ont l'étoffe d'un chef
const promoComp = p => clamp(Math.round(avg(Object.values(p.sk)) + (p.grade || 0) * 6 + (p.trait === 'leader' ? 6 : 0)), 28, 88);
const promos = () => homeCrew().filter(p => !p.st && !p.trial && !(p.off > 0) && ((p.grade || 0) >= 2 || avg(Object.values(p.sk)) >= 57) && relOf(p) >= 45).sort((a, b) => promoComp(b) - promoComp(a)).slice(0, 2);
const candCard = (p, sub, say) => `<div class="cv dcv">${face(p, 60)}<div><b>${esc(p.n)}</b><small>${esc(traitN(p))} · ${p.age} ans</small><div class="chips"><span>Niv. ${Math.round(p.comp)} ${lvlStars(p.comp)}</span><span>${esc(sub)}</span></div><small>${esc(cap1(refW(p)))}</small><small class="fxl">${esc(DTR[p.trait] ? DTR[p.trait].fx : '')}</small>${say ? `<p class="qt">${Gh(p, say)}</p>` : ''}</div></div>`;
function hireModal(u) {
  if (!u || !S.co) return null; const C = dirCands(u), cur = dirOf(u), F = freeDirs().slice(0, 2), P = promos();
  const take = (p, msg) => { const old = dirOf(u); if (old && old !== p) fireDir(old); setDir(u, p); logm('🧑‍💼 ' + p.n + ' prend la direction de ' + unitName(u)); if (S.cdir) delete S.cdir.l[u.id]; return {e: '🧑‍💼', cat: 'team', title: spotN(u) + ' a un chef', text: `<div class="narr">${face(p, 64, uniform(p))}<p>${Gh(p, msg)}</p></div>`, choices: [{l: 'Parfait'}]}; };
  return {e: '🧑‍💼', cat: 'team', wide: true, title: cur ? 'Remplacer ' + first(cur) + ' ?' : 'Qui dirige ' + spotN(u) + ' ?', text: `<p class="mut sm">${cur ? esc(first(cur)) + ' partira avec ' + fmt(firePay(cur)) + '.' : 'Il tranche, commande, répare et gère l’équipe. Toi, tu gardes ton premier resto.'}</p>` + C.map(p => candCard(p, fmt(p.sal) + '/mois', DTR[p.trait].i[p.q || 0])).join(''),
    choices: C.map(p => ({l: 'Prendre ' + first(p), s: traitN(p) + ' · niveau ' + p.comp + ' · ' + fmt(p.sal) + '/mois', f: () => take(p, pick(['{p} prend les clés. [Il/Elle] les a déjà perdues. Non, c’est bon.', '« Je commence hier. » {p} est déjà en cuisine.', '{p} a serré toutes les mains. Même celle du distributeur de serviettes.', '« Vous ne le regretterez pas. » [Il/Elle] a croisé les doigts dans son dos. Pour la chance.']))}))
      .concat(F.filter(p => p !== cur).map(p => ({l: 'Y envoyer ' + first(p), s: 'Déjà chez toi, sans resto · niveau ' + Math.round(p.comp), f: () => { p.sal = p.sal || dirSal(u, p.comp); return take(p, '{p} attendait près du téléphone. Depuis longtemps.'); }})))
      .concat(P.map(p => ({l: 'Promouvoir ' + first(p) + ', de ton resto', s: traitN(p) + ' · niveau ' + promoComp(p) + ' · très loyal' + (p.g === 'f' ? 'e' : '') + ' · ' + fmt(dirSal(u, promoComp(p)) * 0.92) + '/mois', f: () => { const comp = promoComp(p); leaveTeamSoft(p); p.comp = comp; p.loyal = clamp(Math.max(76, p.loyal || 0)); p.honest = Math.max(50, p.honest || 60); p.sal = Math.round(dirSal(u, comp) * 0.92); p.trial = 0; remember(p, 'Tu lui as confié un resto', 14); ach('maison'); return take(p, '{p} pleure. Toute ta cuisine aussi. Il te manque quelqu’un, maintenant : pense à regarder les CV.'); }})))
      .concat([{l: cur ? 'Garder ' + first(cur) : 'Plus tard', s: cur ? '' : 'Sans chef, la propreté et le moral plongent'}])};
}

// ---------- L'état d'un resto confié : ce qui va, ce qui cloche ----------
function uState(u) {
  const L = u.last, g = [], b = []; if (u.build > 0) return {s: 3, g, b: [['🏗️', 'Ouvre dans ' + u.build + ' mois', 0]]};
  const h = u.hist.slice(-3), old = u.hist.slice(-6, -1).filter(x => x.ca > 0);
  if (u.closed > 0) b.push(['🚫', 'Fermé encore ' + u.closed + ' mois', 3]);
  if (!isMine(u) && !dirOf(u)) b.push(['🪑', 'Pas de directeur', 2]);
  if (L && L.ebe < 0) b.push(['📉', 'Perd de l’argent', h.length > 2 && h.every(x => x.ebe < 0) ? 3 : 2]);
  if (u.clean < 38) b.push(['🧼', 'Dégoûtant', 3]); else if (u.clean < 54) b.push(['🧼', 'Un peu crade', 1]); else if (u.clean >= 80) g.push(['🧼', 'Nickel']);
  if (u.morale < 34) b.push(['😡', 'Équipe à bout', 2]); else if (u.morale < 43) b.push(['😮‍💨', 'Équipe fatiguée', 1]); else if (u.morale >= 64) g.push(['💪', 'Équipe à fond']);
  if (u.R < 3.3) b.push(['⭐', 'Mauvaises notes', 2]); else if (u.R >= 4.1) g.push(['⭐', 'Clients ravis']);
  const k = u.rs && Object.keys(u.rs.brk)[0]; if (k) b.push(['💥', EQS[k].n + ' : en panne', 1]); else if (u.eq < 44) b.push(['🛠️', 'Matos fatigué', 1]);
  const p = isMine(u) ? null : dirOf(u), eo = u.hist.slice(-6, -1).filter(x => x.ca > 0), em = avg(eo.map(x => x.ebe));
  if (p && p.v2 && (p.loyal == null ? 55 : p.loyal) < 38) b.push(['🚪', first(p) + ' pense à partir', 2]);
  if (L && L.ebe >= 0 && eo.length > 3 && em > 0 && L.ebe < em * 0.72) b.push(['📉', L.ebe < em * 0.45 ? 'Gros coup de mou' : 'Petit mois', L.ebe < em * 0.45 ? 2 : 1]);
  if (u.dr && u.dr.t === S.t && u.dr.s < 0 && p) b.push(['🤦', u.dr.k === 'gal' ? 'Mal géré' : 'Une bêtise ce mois-ci', 1]);
  if (L && L.load > 1.06) b.push(['🔥', 'Refuse du monde', 1]); else if (L && L.load > 0 && L.load < 0.45) b.push(['🪑', 'Salle à moitié vide', 1]);
  if (L && old.length > 2 && L.ca > avg(old.map(x => x.ca)) * 1.08) g.push(['📈', 'Les ventes montent']);
  b.sort((x, y) => y[2] - x[2]); const m = b.length ? b[0][2] : 0, tot = sum(b, x => x[2]); return {s: m >= 3 || tot >= 5 ? 0 : tot >= 2 ? 1 : 2, g, b};
}
const loss3 = u => u.hist.length > 2 && u.hist.slice(-3).every(x => x.ebe < 0) && !(u.build > 0) && S.t - u.opened > 3;

// ---------- Le mois d'un directeur ----------
const DUSED = () => (S.co.du = S.co.du || []);
function dirDeed(u, p) {
  const D = DTR[p.trait] || DTR.machine, good = p.comp + rnd(-40, 40) > 51, used = DUSED(), key = x => x[1].slice(0, 26), free = L => L.filter(x => !used.includes(key(x)));
  let pool = chance(0.46) ? free(good ? D.g : D.b) : []; if (!pool.length) pool = free(good ? DGOOD : DBAD); if (!pool.length) pool = good ? DGOOD : DBAD;
  if (!(u.rs && u.rs.face)) pool = pool.filter(x => !x[2].face).concat([]); if (!pool.length) pool = good ? DGOOD : DBAD;
  const x = pick(pool); used.push(key(x)); if (used.length > 46) used.shift(); const c = dfx(u, p, x[2], 0.6); const l = dlog(u, x[0], G(p, x[1]), good ? 1 : -1); l.c = c; return l;
}
function dirMonth(u) {
  const p = dirOf(u); if (!u.rs) rs(u); const R = u.rs;
  if (!p) { cleanAdd(u, -2); dlog(u, '🪑', pick(DVIDE), -1); return; }
  vivify(p); const L = u.last || {}, z = PP(u.zon);
  // il apprend, il s'attache, ou il se lasse
  p.comp = clamp(p.comp + (p.comp < 90 ? 0.2 : 0) + (z ? 0.12 : 0), 10, 98);
  p.loyal = clamp((p.loyal == null ? 55 : p.loyal) + (L.ebe > 0 ? 0.55 : -0.5) + (p.trait === 'ambi' ? -0.6 : 0) + (relOf(p) > 65 ? 0.4 : 0) + (z ? 0.2 : 0));
  p.mood = clamp((p.mood == null ? 60 : p.mood) + ((L.ebe > 0 ? 66 : 48) - p.mood) * 0.2 + rnd(-6, 6)); p.nrj = clamp((p.nrj == null ? 65 : p.nrj) + (66 - p.nrj) * 0.3 + rnd(-6, 6));
  if (S.m === 0) p.age++;
  // un directeur faible laisse traîner les machines, un bon les fait réviser avant la panne
  const lim = 26 + p.comp * 0.48; for (const k in R.wr) if (!R.brk[k] && R.wr[k] < lim) { S.co.cash -= Math.round(eqRepair(u, k) * (p.comp > 70 ? 0.85 : 1)); R.wr[k] = 90; } u.eq = clamp(avg(Object.values(R.wr)));
  if (!(u.closed > 0) && !(u.dr && u.dr.t === S.t) && chance(0.86)) dirDeed(u, p);
}

// ---------- Les appels : grosses galères et grosses dépenses ----------
const galD = k => DGAL[k] || DGALR[k];
const fxScore = o => !o ? 0 : (o.co || 0) + (o.dem || 0) * 34 + (o.R || 0) * 30 + (o.mor || 0) * 0.16 + (o.clean || 0) * 0.1 + (o.rep || 0) * 0.4 - Math.max(0, o.heat || 0) * 0.35 - (o.stress || 0) * 0.1 + (o.loy || 0) * 0.08 + (o.mai || 0) * 0.05 + (o.voi || 0) * 0.05;
const galP = (r, p) => clamp(r[0] + ((p ? p.comp : 40) - 55) / 260, 0.06, 0.96);
function galRes(o, p) { const r = o[2]; if (typeof r[0] === 'string') return [r[0], r[1]]; return chance(galP(r, p)) ? [r[1], r[2]] : [r[3], r[4]]; }
const galV = (o, p) => { const r = o[2]; return (typeof r[0] === 'string' ? fxScore(r[1]) : galP(r, p) * fxScore(r[2]) + (1 - galP(r, p)) * fxScore(r[4])) - o[1]; };
// celui qui décroche règle l'affaire tout seul (le directeur sans réponse de ta part, ou le régional)
function galAuto(x, who, lead) {
  const u = unitById(x.u), D = galD(x.g); if (!u || !D) return null; const p = dirOf(u), hot = o => [o[2][1], o[2][2], o[2][4]].some(f => f && f.heat > 4), L = D.o.map((o, i) => ({o, i, v: galV(o, p)})).filter(y => !y.o[3] && (!hot(y.o) || (who && who.honest < 30))).sort((a, b) => b.v - a.v); if (!L.length) return null;
  const y = who && who.comp + rnd(-32, 32) + (lead || 0) > 50 ? L[0] : L[ri(0, L.length - 1)], [t, f] = galRes(y.o, who && who !== p ? {comp: who.comp} : p); S.co.cash -= Math.round(y.o[1] * dK(u)); dfx(u, p, f, 0.7); return {l: G(p || NOP, y.o[0]), x: G(p || NOP, t), v: fxScore(f) - y.o[1], t: G(p || NOP, D.t), e: D.e};
}
function newCall(L, kind) {
  const co = S.co, busy = u => (co.urg || []).some(x => x.u === u.id), T = L.filter(u => !busy(u) && !(u.closed > 0) && dirOf(u)); if (!T.length) return null;
  const W = T.map(u => { const p = dirOf(u), s = uState(u).s; return [u, kind === 'gal' ? 1.7 - p.comp / 85 + (s === 0 ? 0.7 : s === 1 ? 0.35 : 0) + (p.trait === 'drama' || p.trait === 'gaffeur' ? 0.4 : 0) : 0.6 + p.amb / 130 + (p.trait === 'ambi' ? 0.6 : 0)]; }); let r = Math.random() * sum(W, w => Math.max(0.15, w[1])), u = T[0]; for (const w of W) { r -= Math.max(0.15, w[1]); if (r <= 0) { u = w[0]; break; } }
  const p = dirOf(u), used = (co.gu = co.gu || {});
  if (kind === 'gal') {
    const all = Object.assign({}, DGAL, u.zon && PP(u.zon) ? DGALR : {}), ok = Object.keys(all).filter(k => (!all[k].nt || u.kind !== 'truck') && (!all[k].c || all[k].c(u))); let K = ok.filter(k => used[k] == null); if (!K.length) K = ok.sort((a, b) => used[a] - used[b]).slice(0, 8); if (!K.length) return null;
    const k = pick(K); used[k] = S.t; const x = {id: uid(), k: 'gal', g: k, u: u.id, t: S.t}; co.urg.push(x); return x;
  }
  const done = u.dd = u.dd || {}, K = Object.keys(DDEP).filter(k => { const D = DDEP[k]; return !(D.once && done[k]) && !(done[k] > S.t - 9) && (!D.c || D.c(u)) && (!D.own || (ownB() && u.br === 'own')) && !(co.dl || []).includes(k) && (k !== 'matos' || matK(u)) && (D.mens || typeof D.cost !== 'number' || D.cost * dK(u) >= 1900 * S.eco.infl); }); if (!K.length) return null;   // les petites dépenses, le directeur les règle tout seul
  let q = Math.random() * sum(K, k => DDEP[k].w || 1), k = K[0]; for (const j of K) { q -= DDEP[j].w || 1; if (q <= 0) { k = j; break; } }
  const D = DDEP[k], v = {}; if (k === 'matos') { v.m = matK(u); v.c = eqPrice(u, v.m); } else v.c = Math.round((typeof D.cost === 'function' ? D.cost(u) : D.cost * dK(u)) / 10) * 10; done[k] = S.t; if (k !== 'matos') { co.dl = (co.dl || []).concat(k).slice(-5); }
  const x = {id: uid(), k: 'dep', g: k, u: u.id, t: S.t, v}; co.urg.push(x); return x;
}
const matK = u => { const R = u.rs || rs(u), L = eqList(u).filter(k => (R.eq[k] || 0) < EQS[k].max && !(EQS[k].need && EQS[k].need(u))); return L.length ? L.map(k => [k, (R.eq[k] || 0) * 10 + (EQS[k].b ? 0 : 3) + (hsh(u.id + k + Math.floor(S.t / 5)) % 9)]).sort((a, b) => a[1] - b[1])[0][0] : null; };

function dirsMonth() {
  const co = S.co; if (!co || S.story || !co.units.length) return; if (!co.dv) dirsInit(); fixHome(); co.urg = co.urg || []; zonSet();
  const jail = JAILED();
  // tu n'as pas décroché : le directeur a improvisé
  for (const x of co.urg) { const u = unitById(x.u), p = dirOf(u); if (!u) continue; if (x.k === 'gal' && galD(x.g) && galD(x.g).reg) { S.co.cash -= Math.round(0.6 * dK(u)); dlog(u, '🍢', 'Le snack de ton régional tourne très bien. Avec tes chaises.', -1, 'gal'); } else if (x.k === 'gal') { const r = galAuto(x, p); if (r) { dlog(u, '📵', r.t + '. Tu n’as pas décroché, ' + (p && !galD(x.g).crew ? first(p) : 'l’équipe') + ' a improvisé. ' + r.x, r.v > 0.3 ? 1 : -1, 'gal'); if (p) p.loyal = clamp((p.loyal || 55) - 1); } } else if (p) p.loyal = clamp((p.loyal || 55) - 1.5); }
  co.urg = []; const L = mgd().filter(u => !(u.build > 0)); for (const u of L) { delete u.stk; dirMonth(u); }
  const got = [], O = jail ? [] : L.filter(u => dirOf(u) && !(u.closed > 0)), n = O.length;
  if (n) {
    const ca = avg(O.map(u => dirOf(u).comp)), lam = Math.min(2.2, 0.3 + 0.17 * n) * clamp(1.55 - ca / 105, 0.68, 1.25); let k = Math.min(3, poisson(lam)); if (!k && !co.g1) k = 1; if (k) co.g1 = 1;
    for (let i = 0; i < k; i++) { const x = newCall(L, 'gal'); if (x) got.push(x); }
    const ld = Math.min(1.15, 0.17 + 0.12 * n); if (chance(ld)) { const x = newCall(L, 'dep'); if (x) got.push(x); } if (chance(ld - 1)) { const x = newCall(L, 'dep'); if (x) got.push(x); }
  }
  zonMonth(got); const G2 = got.filter(x => co.urg.includes(x)); if (G2.length) { const u = unitById(G2[0].u), p = dirOf(u); note(G2.length > 1 ? '🚨 ' + G2.length + ' appels de tes directeurs' : '📞 ' + (p ? first(p) : 'L’équipe') + ' t’appelle de ' + spotN(u)); }
  if (!jail) { const D = L.map(dirOf).filter(p => p && p.v2 && p.story); if (D.length && !D.some(storyDue) && chance(0.16)) { const p = pick(D); p.story.at = S.t; } }
  if (L.length >= 5 && L.every(u => uState(u).s === 2)) ach('toutvert');
}

// ---------- Ce qui t'attend : le strict nécessaire ----------
function urgList() {
  const co = S.co, L = []; if (!co || S.story || JAILED()) return L; const Z = u => !!PP(u.zon);
  for (const x of co.urg || []) { const u = unitById(x.u); if (u) L.push({id: 'c:' + x.id, k: x.k, u, x, w: x.k === 'gal' ? 0 : 2}); }
  for (const u of noDir()) if (!(u.build > 1) && !Z(u)) L.push({id: 'v:' + u.id, k: 'vide', u, w: 1});
  for (const u of mgd()) if (loss3(u) && !(u.lossT > S.t) && dirOf(u)) L.push({id: 'p:' + u.id, k: 'perte', u, w: 3});
  return L.sort((a, b) => a.w - b.w);
}
const urgN = () => urgList().length;
const phoneB = p => p ? face(p, 52, uniform(p)) : '<span class="phn">📞</span>';
function urgOpen(id) { const it = urgList().find(x => x.id === id); return !it ? null : it.k === 'gal' ? galModal(it.x) : it.k === 'dep' ? depModal(it.x) : it.k === 'vide' ? hireModal(it.u) : lossModal(it.u); }
const urgDone = x => { S.co.urg = S.co.urg.filter(y => y.id !== x.id); };
const later = {l: 'Rappeler plus tard', s: 'Avant la fin du mois, sinon il se débrouille'};
function galModal(x) {
  const u = unitById(x.u), D = galD(x.g); if (!u || !D) return null; const p = dirOf(u), q = p || NOP, who = D.crew ? null : p, z = D.reg ? PP(u.zon) : null;
  return {e: D.e, cat: 'resto', title: G(q, D.t), text: `<p class="mut sm">📞 ${who ? esc(first(who)) + ', ' : ''}${esc(spotN(u))}</p><div class="bub">${phoneB(z ? null : who)}<p>${Gh(q, D.x)}</p></div>`,
    choices: D.o.map((o, i) => { const c = Math.round(o[1] * dK(u)); return {l: G(q, o[0]), s: c ? fmt(c) : '', dis: c && S.co.cash < c ? 'Trésorerie insuffisante' : false, f: () => galDo(x, i)}; }).concat([later])};
}
function callEnd(D, p, u, l, t, c, s, k) { dlog(u, D.e, G(p || NOP, t), s, k); return {e: D.e, cat: 'resto', title: G(p || NOP, D.t || ''), text: `<div class="bub me"><p>${esc(l)}</p></div><div class="bub">${phoneB(p)}<p>${Gh(p || NOP, t)}</p></div>${chips(c)}`, choices: [{l: '📞 Raccrocher'}]}; }
function galDo(x, i) {
  const u = unitById(x.u), D = galD(x.g), p = dirOf(u), o = D.o[i], c = Math.round(o[1] * dK(u)); S.co.cash -= c; const [t, f] = galRes(o, p), C = (c ? ['🏢 ' + sfmt(-c)] : []).concat(dfx(u, p, f, 0.7)); urgDone(x);
  S.flags.gal = (S.flags.gal || 0) + 1; if (S.flags.gal >= 25) ach('telephone'); logm(D.e + ' ' + spotN(u) + ' : ' + G(p || NOP, D.t).toLowerCase()); return callEnd(D, p, u, G(p || NOP, o[0]), t, C, fxScore(f) - o[1] > 0 ? 1 : -1, 'gal');
}
function depModal(x) {
  const u = unitById(x.u), D = DDEP[x.g]; if (!u || !D) return null; const p = dirOf(u), q = p || NOP, m = x.v.m, c = x.v.c, h = Math.round(c / 2), T = m ? EQS[m].lv[Math.min(EQS[m].max, ((u.rs || rs(u)).eq[m] || 0) + 1)] : D.t, mens = D.mens ? D.mens(u) : 0, poor = v => S.co.cash < v ? 'Trésorerie insuffisante' : false;
  return {e: m ? EQS[m].e : D.e, cat: 'team', title: T, text: `<p class="mut sm">💶 ${p ? esc(first(p)) + ', ' : ''}${esc(spotN(u))}</p><div class="bub">${phoneB(p)}<p>${Gh(q, m ? DMAT[m] : D.x)}</p></div><div class="plan"><div><span>Prix</span><b>${fmt(c)}</b></div>${mens ? `<div><span>Et chaque mois</span><b>≈ ${fmt(mens)}</b></div>` : ''}${m ? `<div><span>Effet</span><b>${esc(EQS[m].d)}</b></div>` : ''}<div><span>Trésorerie</span><b>${fmt(S.co.cash)}</b></div></div>`,
    choices: [{l: '« Vas-y, lance. »', s: fmt(c), dis: poor(c), f: () => depDo(x, 1)}].concat(D.half === 0 || (!D.hf) ? [] : [{l: '« Moitié moins, et tu te débrouilles. »', s: fmt(h) + ' · moins sûr, et moins beau', dis: poor(h), f: () => depDo(x, 0.5)}]).concat([{l: '« Non. »', f: () => depNo(x)}, later])};
}
function depDo(x, k) {
  const u = unitById(x.u), D = DDEP[x.g], p = dirOf(u), m = x.v.m, c = Math.round(x.v.c * k), pr = clamp((D.p + ((p ? p.comp : 45) - 55) / 170) * (k < 1 ? 0.72 : 1), 0.08, 0.98), win = chance(pr), [t, f] = win ? (k < 1 ? D.hf : D.ok) : D.ko; S.co.cash -= c; urgDone(x); u.dd = u.dd || {}; u.dd[x.g] = S.t;
  if (m && win) { const R = u.rs || rs(u); R.eq[m] = Math.min(EQS[m].max, (R.eq[m] || 0) + 1); if (EQS[m].w) { R.wr[m] = k < 1 ? 72 : 100; delete R.brk[m]; } u.eq = clamp(avg(Object.values(R.wr))); u.boost += 0.015; }
  const C = ['🏢 ' + sfmt(-c)].concat(dfx(u, p, f)); return callEnd({e: m ? EQS[m].e : D.e, t: m ? EQS[m].n : D.t}, p, u, k < 1 ? '« Moitié moins, et tu te débrouilles. »' : '« Vas-y, lance. »', t, C, win ? 1 : -1, 'dep');
}
function depNo(x) { const u = unitById(x.u), D = DDEP[x.g], p = dirOf(u); urgDone(x); u.dd = u.dd || {}; u.dd[x.g] = S.t + 15; const C = dfx(u, p, Object.assign({loy: p && p.trait === 'ambi' ? -6 : -3}, D.nof || {})); return callEnd({e: D.e, t: x.v.m ? EQS[x.v.m].n : D.t}, p, u, '« Non. »', D.no, C, 0, 'dep'); }
// trois mois de pertes : on en parle
function lossModal(u) {
  const p = dirOf(u), q = p || NOP, L = u.last || {}, r = calcUnit(u), ca = Math.max(1, L.ca || 1), why = L.load && L.load < 0.55 ? 'Il manque surtout des clients : la salle est à moitié vide.' : L.staff / ca > 0.42 ? 'Les salaires mangent ' + Math.round(L.staff / ca * 100) + ' % des ventes.' : L.rent / ca > 0.2 ? 'Le loyer est trop lourd pour cet emplacement.' : u.R < 3.4 ? 'La note fait fuir les gens.' : 'Rien de dramatique. Mais rien de bon non plus.', k = Math.round(4 * dK(u)), S3 = sum(u.hist.slice(-3), x => x.ebe), wait = n => { u.lossT = S.t + n; }, end = (l, t, f, c) => { wait(6); const C = (c ? ['🏢 ' + sfmt(-c)] : []).concat(dfx(u, p, f)); return callEnd({e: '📉', t: spotN(u)}, p, u, l, t, C, 0, 'dep'); };
  return {e: '📉', cat: 'resto', title: spotN(u) + ' perd de l’argent', text: `<div class="bub">${phoneB(p)}<p>${Gh(q, pick(['« Trois mois dans le rouge. J’ai repeint le rouge en vert. Ça n’a rien changé. »', '« On perd de l’argent, patron. J’ai regardé partout. Même sous le grill. »', '« Trois mois dans le rouge. Je dors plus. Enfin si. Mais mal. »']))}</p></div><div class="plan"><div><span>Sur trois mois</span><b class="bad">${sfmt(S3)}</b></div><div><span>Clients</span><b>${nb(L.served || 0)} pour ${nb(r.cap)} places</b></div></div><p>${esc(why)}</p>`, choices: [
    {l: '📣 Une grosse opération pour remplir', s: fmt(k), dis: S.co.cash < k ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= k; u.mk = Math.max(u.mk || 0, 1000); return end('On remplit cette salle.', 'Ballons, musique, menus à moitié prix. La file est revenue. Elle a ramené des copains.', {dem: 0.5, R: 0.05, mor: 4}, k); }},
    {l: '✂️ Serrer la vis', s: 'Moins de charges, mais ça grince', dis: u.cutT ? 'Déjà serré au maximum' : false, f: () => { u.cutT = S.t; u.late = false; u.mk = 0; u.xc = (u.xc || 0) - Math.round(ca * 0.035); return end('On coupe partout où on peut.', 'Moins de chauffage, moins de serviettes, moins de sourires. Mais les comptes respirent.', {mor: -8, R: -0.05}); }},
    {l: '🧑‍💼 Changer de directeur', s: p ? 'Au revoir ' + first(p) : '', f: () => hireModal(u)},
    {l: '💰 Vendre ce resto', s: '≈ ' + fmt(unitValue(u) * 0.9), f: () => sellAsk(u)},
    {l: 'Lui laisser encore trois mois', f: () => { wait(3); return p ? first(p) + ' : « Merci. Je vais prier. Et compter. »' : 'On verra.'; }}]};
}
function sellAsk(u) {
  const h = isMine(u) && !S.story && S.co.units.length > 1, n = h ? S.co.units.find(x => x !== u) : null;
  return {e: h ? '💔' : '💰', cat: 'resto', title: 'Vendre ' + unitName(u) + ' ?', text: (h ? `<p><b>C’est ton premier resto.</b> Celui où tout a commencé. Si tu le vends, ${esc(unitName(n))} deviendra celui que tu gères toi-même.</p>` : '') + `<p>Un repreneur propose <b>${fmt(unitValue(u) * 0.9)}</b>. L’équipe part avec le resto.</p>`, choices: [{l: h ? 'Vendre quand même' : 'Vendre', f: () => { const r = sellUnit(u); if (h) logm('❤️ ' + unitName(homeU()) + ' devient ton resto à toi.'); fixHome(); zonSet(); return r; }}, {l: 'Non, je garde', f: () => null}]};
}

// ---------- « Tout régler » ----------
const ordOk = u => isMine(u) ? !!(u.rs && u.rs.back) : !!u.stk;
function fixPlan() {
  const P = {rep: 0, repN: 0, cln: 0, clnN: 0, ord: 0, L: []}; if (!S.co) return P;
  for (const u of S.co.units) { if (u.build > 0) continue; const R = u.rs, one = {u, r: 0, c: 0};
    if (R) { for (const k in R.wr) if (R.brk[k] || R.wr[k] < 72) { one.r += eqRepair(u, k); P.repN++; } } else if (u.eq < 72) { one.r += Math.round(u.inv * 0.09 * (100 - u.eq) / 100 + 40); P.repN++; }
    if (u.clean < 78) { one.c = Math.round(1500 * sc(u) * S.eco.infl * (0.35 + (78 - u.clean) / 50) / 10) * 10; P.clnN++; } if (!ordOk(u) && !(u.closed > 0)) P.ord++; P.rep += one.r; P.cln += one.c; P.L.push(one); }
  return P;
}
function fixDo(k) {
  const P = fixPlan(), all = k === 'all', out = [];
  if (all || k === 'rep') { S.co.cash -= P.rep; for (const {u} of P.L) { const R = u.rs; if (R) { for (const q in R.wr) if (R.brk[q] || R.wr[q] < 72) R.wr[q] = 100; R.brk = {}; u.eq = clamp(avg(Object.values(R.wr))); } else if (u.eq < 72) u.eq = 100; } if (P.repN) out.push(P.repN + ' machine' + (P.repN > 1 ? 's réparées' : ' réparée')); }
  if (all || k === 'cln') { S.co.cash -= P.cln; for (const {u, c} of P.L) if (c) { cleanAdd(u, Math.max(18, 90 - u.clean)); if (u.rs && u.rs.sp) u.rs.sp = []; } if (P.clnN) out.push(P.clnN + ' resto' + (P.clnN > 1 ? 's lavés' : ' lavé') + ' de fond en comble'); }
  if (all || k === 'ord') { for (const {u} of P.L) { if (ordOk(u) || u.closed > 0) continue; if (isMine(u)) { const R = u.rs || rs(u), F = R.fore && FORE[R.fore.i]; if (F) { FKEYS.forEach((f, i) => { R.ord[f] = F[1][i]; }); R.auto = false; R.back = 1; } } else u.stk = 1; } if (P.ord) out.push('commandes calées partout'); }
  return out.length ? '🧰 ' + cap1(out.join(', ')) + '.' : 'Rien à régler.';
}
function fixModal() {
  const P = fixPlan(), tot = P.rep + P.cln, poor = c => S.co.cash < c ? 'Trésorerie insuffisante' : false, row = (e, l, n, c) => `<div><span>${e} ${l}</span><b>${n ? (c == null ? n : fmt(c)) : '✓ rien à faire'}</b></div>`; if (!P.repN && !P.clnN && !P.ord) return {e: '🧰', cat: 'resto', title: 'Tout est carré', text: '<p>Rien à réparer, rien à laver, les commandes sont passées partout. Profite.</p>', choices: [{l: 'Impeccable'}]};
  return {e: '🧰', cat: 'resto', title: 'Tout régler d’un coup', text: `<div class="plan">${row('🔧', P.repN ? 'Réparer ' + P.repN + ' machine' + (P.repN > 1 ? 's' : '') : 'Les machines', P.repN, P.rep)}${row('🧼', P.clnN ? 'Laver ' + P.clnN + ' resto' + (P.clnN > 1 ? 's' : '') : 'La propreté', P.clnN, P.cln)}${row('📦', 'Commander partout', P.ord ? 'Gratuit' : 0)}<div><span>Trésorerie</span><b>${fmt(S.co.cash)}</b></div></div><p class="mut sm">Dans tous tes restos, le tien compris. Tes directeurs s’en occupent sinon, chacun à son rythme.</p>`, choices: [{l: '🧰 Tout régler', s: tot ? fmt(tot) : 'Gratuit', dis: poor(tot), f: () => fixDo('all')}].concat(P.repN && (P.clnN || P.ord) ? [{l: '🔧 Juste réparer', s: fmt(P.rep), dis: poor(P.rep), f: () => fixDo('rep')}] : [], P.clnN && (P.repN || P.ord) ? [{l: '🧼 Juste laver', s: fmt(P.cln), dis: poor(P.cln), f: () => fixDo('cln')}] : [], P.ord && (P.repN || P.clnN) ? [{l: '📦 Juste commander', s: 'Gratuit', f: () => fixDo('ord')}] : [], [{l: 'Fermer'}])};
}

// ---------- Débarquer sans prévenir ----------
function visModal(p) {
  const u = unitById(p.unit), D = DTR[p.trait], V = D && D.v; if (!u || !V) return null; S.used.dvis = 1; S.flags.dvis = (S.flags.dvis || 0) + 1;
  return {e: '🕵️', cat: 'team', title: 'Surprise à ' + spotN(u), text: `<div class="narr">${face(p, 64, uniform(p))}<p>${Gh(p, V[0])}</p></div>`, choices: V.slice(1).map(([l, t, f]) => ({l: G(p, l), f: () => { const c = dfx(u, p, Object.assign({}, f, {clean: (f.clean || 0) + 3})); return {e: '🕵️', cat: 'team', title: 'Surprise à ' + spotN(u), text: `<div class="bub me"><p>${Gh(p, l)}</p></div><div class="narr">${face(p, 56, uniform(p))}<p>${Gh(p, t)}</p></div>${chips(c)}`, choices: [{l: 'Repartir comme tu es venu'}]}; }}))};
}
function formModal(p) {
  const c = Math.round(1900 * S.eco.infl); return {e: '🎓', cat: 'team', title: 'Former ' + first(p), text: `<p class="mut">Trois jours de stage pour ${fmt(c)}. Niveau actuel : <b>${Math.round(p.comp)}</b>.</p>`, choices: [['Gérer une équipe', 'Moral de son resto +', {mor: 6}], ['Lire un tableau de chiffres', 'Clients +', {dem: 0.06}], ['Hygiène, niveau militaire', 'Propreté +', {clean: 12}]].map(([l, s, f]) => ({l, s: s + ' · niveau +', dis: S.co.cash < c ? 'Trésorerie insuffisante' : p.comp >= 96 ? 'Il pourrait former le formateur' : false, f: () => { S.used['df' + p.id] = 1; S.co.cash -= c; const u = unitById(p.unit), g = p.comp > 75 ? ri(2, 3) : ri(4, 6); p.comp = clamp(p.comp + g, 10, 98); p.loyal = clamp((p.loyal || 55) + 4); if (u) dfx(u, p, f); return '🎓 ' + first(p) + ' revient avec un diplôme, un classeur et une phrase en anglais. Niveau +' + g + '.'; }})).concat([{l: 'Annuler', f: () => personModal(p.id)}])};
}
// ce que tu sais d'un directeur (dans sa fiche)
function dirSheet(p) { const D = DTR[p.trait], z = p.role === 'zon'; return `${gaugeRow('🎓 Niveau', p.comp)}${gaugeRow('🤝 Loyauté', p.loyal == null ? 55 : p.loyal)}<div class="plan"><div><span>Salaire</span><b>${fmt(p.sal || 0)}/mois</b></div><div><span>Références</span><b>${esc(cap1(refW(p).replace(/^références /, '')))}</b></div>${D && !z ? `<div><span>Son style</span><b>${esc(D.fx)}</b></div>` : ''}</div>`; }

// ---------- Le directeur régional ----------
const zonL = () => ((S.co && S.co.zon) || []).map(PP).filter(Boolean);
const zonMax = () => { const n = mgd().length; return n < 4 ? 0 : Math.ceil(n / 9); };
const zonSal = c => Math.round((3900 + c * 46) * S.eco.infl);
// chaque régional suit une zone : du nord au sud, pays par pays
function zonSet() {
  if (!S.co || S.story) return; S.co.zon = zonL().map(p => p.id); const R = zonL(), U = mgd(); if (!R.length) { for (const u of U) delete u.zon; return; }
  const ks = Object.keys(ALLC), key = u => { const k = CITIES[u.city].k, g = GEO[k] && GEO[k].c[u.city]; return ks.indexOf(k) * 1000 + (g ? g[1] : 0); }, L = U.slice().sort((a, b) => key(a) - key(b)); L.forEach((u, i) => { u.zon = R[Math.min(R.length - 1, Math.floor(i * R.length / L.length))].id; });
}
const zonU = p => mgd().filter(u => u.zon === p.id);
function zonN(p) { const R = zonL(), i = R.indexOf(p); if (R.length < 2) return 'Toute la chaîne'; const fr = mgd().every(u => CITIES[u.city].k === 'fr'); return fr && R.length === 2 ? ['Le Nord', 'Le Sud'][i] : fr && R.length === 3 ? ['Le Nord', 'Le Centre', 'Le Sud'][i] : 'Secteur ' + (i + 1); }
function zonMonth(got) {
  const co = S.co; for (const p of zonL()) {
    vivify(p); p.comp = clamp(p.comp + (p.comp < 92 ? 0.15 : 0), 10, 98); p.loyal = clamp((p.loyal == null ? 60 : p.loyal) + (co.cash > 0 ? 0.3 : -0.4)); p.mood = clamp((p.mood || 62) + rnd(-6, 6) + (64 - (p.mood || 62)) * 0.2); const U = zonU(p), did = [];
    // un resto sans chef : il trouve quelqu'un tout seul
    for (const u of U) if (!dirOf(u) && !(u.build > 1)) { const q = autoDir(u, ri(Math.round(p.comp * 0.6), Math.round(p.comp * 0.98))); did.push(['🧑‍💼', first(q) + ' prend ' + spotN(u) + ' (niveau ' + Math.round(q.comp) + ').']); logm('🧑‍💼 ' + first(p) + ' nomme ' + q.n + ' à ' + spotN(u)); }
    // il décroche avant toi
    for (const x of got) { const u = unitById(x.u); if (x.k !== 'gal' || !u || u.zon !== p.id || !co.urg.includes(x) || DGALR[x.g]) continue; if (p.fl.free || chance(clamp(p.comp / 145, 0.2, 0.62))) { const r = galAuto(x, p, 12); urgDone(x); if (r) { did.push([r.e, spotN(u) + ', « ' + r.t.toLowerCase() + ' » : ' + r.x]); dlog(u, r.e, r.x, r.v > 0.3 ? 1 : -1, 'gal'); } } }
    if (p.fl.free) for (const x of co.urg.slice()) { const u = unitById(x.u); if (x.k !== 'dep' || !u || u.zon !== p.id) continue; const D = DDEP[x.g], ok = D.p > 0.55 && co.cash > x.v.c * 6; if (ok) { const m = depDo(x, 1); did.push([m.e, spotN(u) + ' : oui pour « ' + (x.v.m ? EQS[x.v.m].n : D.t).toLowerCase() + ' » (' + fmt(x.v.c) + ').']); } else { depNo(x); did.push(['✋', spotN(u) + ' : non pour « ' + (x.v.m ? EQS[x.v.m].n : D.t).toLowerCase() + ' ».']); } }
    if (p.camp) { const u = unitById(p.camp); if (u) { cleanAdd(u, 16); u.morale = clamp(u.morale + 11); u.R = clamp(u.R + 0.09, 1, 5); const d = dirOf(u); if (d) d.comp = clamp(d.comp + 2, 10, 98); did.push(['⛺', 'Un mois entier à ' + spotN(u) + '. Ça brille, et ils connaissent tous ses blagues.']); } p.camp = null; }
    const St = U.filter(u => !(u.build > 0)).map(u => [u, uState(u).s]).sort((a, b) => a[1] - b[1]), w = St[0], t = !w || w[1] >= 2 ? 'g' : w[1] === 1 ? 'm' : 'b'; const sd = zonL().map(q => q.sayR), sl = RSAY[t].filter(x => !sd.includes(x)); p.sayR = pick(sl.length ? sl : RSAY[t]); p.say = G(p, p.sayR.replace(/\{v\}/g, w ? spotN(w[0]) : 'la route')); p.did = did.slice(0, 5); p.sayT = S.t;
  }
}
function zonHire() {
  if (!S.czon || S.czon.t !== S.t) { const L = [], mk = (a, b) => { const c = ri(a, b), g = chance(0.5) ? 'h' : 'f'; L.push({id: 'dz' + uid(), n: chefName(g, L), g, e: pick(g === 'h' ? FACES_H : FACES_F), role: 'zon', trait: pick(TRAITS).k, comp: c, honest: ri(30, 98), loyal: ri(50, 82), amb: ri(10, 90), age: ri(31, 59), rel: 50, mood: 66, nrj: 78, t: S.t, sal: zonSal(c) + ri(-200, 250)}); }, q = RINT.slice().sort(() => Math.random() - 0.5); mk(48, 62); mk(60, 76); mk(74, 93); S.czon = {t: S.t, l: L, q: q.slice(0, 3)}; }
  const C = S.czon.l, D = managers().filter(p => p.comp >= 62 && relOf(p) >= 40 && unitById(p.unit)).sort((a, b) => b.comp - a.comp).slice(0, 2);
  const take = (p, u) => { S.ppl[p.id] = p; p.role = 'zon'; p.unit = null; vivify(p); p.know.tr = 1; p.fl = p.fl || {}; if (p.story) p.story.at = 1e9; S.co.zon = (S.co.zon || []).concat(p.id); zonSet(); S.czon = null; ach('regional'); logm('🧭 ' + p.n + ' devient ' + (p.g === 'f' ? 'directrice régionale' : 'directeur régional')); let x = ''; if (u) { const q = autoDir(u, ri(48, 66)); x = ` ${first(q)} reprend ${spotN(u)}.`; } p.say = G(p, '« Je passe prendre les clés, un café et tous les problèmes. »'); p.did = []; p.sayT = S.t;
    return {e: '🧭', cat: 'team', title: first(p) + ' prend le secteur', text: `<div class="narr">${face(p, 64, {top: '#23262d'})}<p>${Gh(p, '« Toi, tu cuisines. Moi, je roule. »')}${esc(x)}</p></div><ul class="maj"><li><b>Un resto sans directeur ?</b> ${p.g === 'f' ? 'Elle' : 'Il'} en trouve un.</li><li><b>Une galère ?</b> ${p.g === 'f' ? 'Elle' : 'Il'} en règle une bonne partie avant que ton téléphone sonne.</li><li><b>Toi ?</b> Tu lui parles une fois par mois, et c’est tout.</li></ul>`, choices: [{l: 'Bienvenue'}]}; };
  return {e: '🧭', cat: 'team', wide: true, title: 'Un directeur régional', text: '<p class="mut sm">Il suit tous tes directeurs, remplace ceux qui partent et décroche avant toi.</p>' + C.map((p, i) => candCard(p, fmt(p.sal) + '/mois', S.czon.q[i])).join('').replace(/<small class="fxl">[^<]*<\/small>/g, ''),
    choices: C.map(p => ({l: 'Prendre ' + first(p), s: 'Niveau ' + p.comp + ' · ' + fmt(p.sal) + '/mois', f: () => take(p)})).concat(D.map(p => ({l: 'Promouvoir ' + first(p) + ', de ' + spotN(unitById(p.unit)), s: 'Niveau ' + Math.round(p.comp) + ' · connaît la maison · ' + fmt(zonSal(p.comp) * 0.93) + '/mois', f: () => { const u = unitById(p.unit); u.mgr = null; p.comp = clamp(p.comp + 3, 10, 98); p.loyal = clamp((p.loyal || 55) + 18); p.sal = Math.round(zonSal(p.comp) * 0.93); return take(p, u); }})), [{l: 'Plus tard'}])};
}
const FOCUS = [['', '⚖️ Équilibre', 'Chacun fait de son mieux'], ['ca', '💰 Faire du chiffre', 'Clients +2 %, moral −3'], ['clean', '🧼 Que ça brille', 'Propreté +4'], ['team', '💪 Chouchouter les équipes', 'Moral +5']];
function zoneModal(p) {
  if (!p || p.role !== 'zon') return null; const U = zonU(p), O = U.filter(u => !(u.build > 0)), St = O.map(u => [u, uState(u).s]), n = s => St.filter(x => x[1] === s).length, by = O.slice().sort((a, b) => ((b.last || {}).ebe || 0) - ((a.last || {}).ebe || 0)), top = by[0], bad = St.slice().sort((a, b) => a[1] - b[1] || ((a[0].last || {}).ebe || 0) - ((b[0].last || {}).ebe || 0))[0], weak = O.filter(dirOf).sort((a, b) => dirOf(a).comp - dirOf(b).comp)[0], cur = U.length && U.every(u => (u.focus || '') === (U[0].focus || '')) ? U[0].focus || '' : null, re = () => zoneModal(p), F = FOCUS.find(f => f[0] === cur);
  const row = (l, v) => `<div><span>${l}</span><b>${v}</b></div>`;
  return {e: '🧭', cat: 'team', wide: true, title: 'Le point avec ' + first(p), text: `<div class="bub">${face(p, 56, {top: '#23262d'})}<p>${esc(p.say || '« Je t’écoute. »')}</p></div><div class="zst"><span class="z2"><b>${n(2)}</b>ça roule</span><span class="z1"><b>${n(1)}</b>à surveiller</span><span class="z0"><b>${n(0)}</b>en galère</span></div>${p.did && p.did.length ? `<h4>Réglé sans toi</h4>${repHtml(p.did.map(x => [x[0], x[1], 0]))}` : ''}<div class="plan">${row('Résultat du secteur', sfmt(sum(O, u => (u.last || {}).ebe || 0)))}${top ? row('Le meilleur', esc(spotN(top)) + ' · ' + sfmt((top.last || {}).ebe || 0)) : ''}${bad && bad[1] < 2 ? row('Le point noir', esc(spotN(bad[0])) + ' · ' + esc((uState(bad[0]).b[0] || ['', ''])[1].toLowerCase())) : ''}</div>`, re, choices: [
    {l: '🎯 La consigne du secteur : ' + (F ? F[1].replace(/^\S+ /, '').toLowerCase() : 'au cas par cas'), s: F ? F[2] : 'Chaque resto a la sienne', f: () => ({e: '🎯', cat: 'team', title: 'La consigne pour ' + zonN(p).toLowerCase(), text: '<p class="mut">Tous les restos du secteur s’y mettent, jusqu’à nouvel ordre.</p>', choices: FOCUS.map(f => ({l: (cur === f[0] ? '✓ ' : '') + f[1], s: f[2], f: () => { for (const u of U) u.focus = f[0]; return zoneModal(p); }})).concat([{l: 'Retour', f: re}])})},
    ...(bad && bad[1] < 2 ? [{l: '⛺ « Va camper à ' + spotN(bad[0]) + '. »', s: p.camp ? 'Le sac est déjà prêt' : 'Un mois sur place pour tout redresser', dis: p.camp ? ' ' : false, f: () => { p.camp = bad[0].id; return zoneModal(p); }}] : []),
    ...(weak && dirOf(weak).comp < p.comp - 14 ? [{l: '🧹 « Trouve-moi mieux que ' + first(dirOf(weak)) + '. »', s: spotN(weak) + ' · niveau ' + Math.round(dirOf(weak).comp) + ' · indemnités ' + fmt(firePay(dirOf(weak))), dis: S.used['zw' + p.id] ? 'Un par mois' : false, f: () => { S.used['zw' + p.id] = 1; const o = dirOf(weak), on = first(o); fireDir(o); const q = autoDir(weak, ri(Math.round(p.comp * 0.78), Math.min(94, Math.round(p.comp)))); p.did = [['🧑‍💼', first(q) + ' remplace ' + on + ' à ' + spotN(weak) + ' (niveau ' + Math.round(q.comp) + ').']].concat(p.did || []).slice(0, 5); p.say = G(q, '« ' + on + ' a pris sa plante et son mug. {p} a déjà commencé. »'); return zoneModal(p); }}] : []),
    {l: p.fl.free ? '🗝️ Carte blanche : oui' : '🗝️ Lui donner carte blanche', s: p.fl.free ? 'Ton téléphone ne sonne plus. Touche pour reprendre la main' : 'Galères et dépenses : tout sans toi, avec ton argent', f: () => { p.fl.free = p.fl.free ? 0 : 1; if (p.fl.free) { const left = (S.co.urg || []).filter(x => { const u = unitById(x.u); return u && u.zon === p.id; }); for (const x of left.filter(y => y.k === 'gal' && !DGALR[y.g])) { const u = unitById(x.u), r = galAuto(x, p, 12); urgDone(x); if (r) dlog(u, r.e, r.x, r.v > 0.3 ? 1 : -1, 'gal'); } } return zoneModal(p); }},
    {l: '👤 Sa fiche', f: () => personModal(p.id)}, {l: 'Fermer'}]};
}

// ===================== L'ÉCRAN =====================
const sDot = ['#e2463a', '#f0a020', '#2fa866', '#9a8f86'];
function urgCard(L, one) {
  if (!L.length) return ''; const Q0 = it => { const p = dirOf(it.u), q = p || NOP, D = it.k === 'gal' ? galD(it.x.g) : it.k === 'dep' ? DDEP[it.x.g] : null, m = it.k === 'dep' && it.x.v.m; return it.k === 'gal' ? [D.e, G(q, D.t), G(q, D.x), D.crew ? null : p] : it.k === 'dep' ? [m ? EQS[m].e : D.e, m ? 'Du matos : ' + EQS[m].n.toLowerCase() : D.t, (D.mens ? '≈ ' + fmt(D.mens(it.u)) + '/mois' : fmt(it.x.v.c)) + ' · ' + G(q, m ? DMAT[m] : D.x), p] : it.k === 'vide' ? ['🪑', 'Personne ne dirige', 'L’équipe a élu un balai. Trouve quelqu’un.', null] : ['📉', 'Trois mois de pertes', sfmt(sum(it.u.hist.slice(-3), x => x.ebe)) + ' en trois mois. Il faut décider.', p]; };
  return `<section class="card urgc"><h3><i>🚨</i> ${one ? 'On t’appelle' : L.length > 1 ? L.length + ' urgences' : 'Une urgence'}</h3>${L.map(it => { const [e, t, x, p] = Q0(it); return `<button class="urg" data-a="urg" data-id="${it.id}"><span class="ic">${p ? face(p, 48, uniform(p)) : `<span class="phn">${it.k === 'vide' ? '🪑' : '📞'}</span>`}<em>${e}</em></span><span class="t"><b>${esc(t)}</b><small>${esc(spotN(it.u))}${p ? ' · ' + esc(first(p)) : ''}</small><p>${esc(x)}</p></span><span class="go">›</span></button>`; }).join('')}${L.some(x => x.k === 'gal') ? '<p class="mut sm">Si tu décroches pas ce mois-ci, le directeur improvise.</p>' : L.some(x => x.k === 'dep') ? '<p class="mut sm">Sans réponse ce mois-ci, c’est non.</p>' : ''}</section>`;
}
function homeCard(u) {
  const b = unitBrand(u), L = u.last, n = unitBadge(u), srv = u.rs && u.rs.srv && u.rs.srv.t === S.t, many = S.co.units.length > 1;
  return `<section class="card hmc"><h3>❤️ Ton resto${many ? ' à toi' : ''}</h3><div class="hms" data-a="unit" data-id="${u.id}" role="button" tabindex="0">${scene({kind: u.kind, c1: b.c1, c2: b.c2, name: b.name, crowd: L && L.served ? Math.min(9, Math.round(L.served / KINDS[u.kind].cap * 9) + 1) : 4, closed: u.closed > 0, build: u.build > 0})}</div><div class="hmt"><b>${esc(unitName(u))}</b><span class="${L && L.ebe < 0 ? 'bad' : ''}">${u.build > 0 ? '🏗️' : L && L.ca ? sfmt(L.ebe) : ''}</span></div><p class="mut sm">${u.build > 0 ? 'Ouvre dans ' + u.build + ' mois' : `${stars(u.R)} · 🧼 ${Math.round(u.clean)} · 💪 ${Math.round(u.morale)}${n ? ` · <b class="good">👀 ${n} chose${n > 1 ? 's' : ''} à voir</b>` : ''}${srv || JAILED() || u.closed > 0 ? '' : ' · 🔥 journée à jouer'}`}</p><button class="next big hmb" data-a="unit" data-id="${u.id}">Entrer dans ton resto</button></section>`;
}
function dirLine(u) {
  const p = dirOf(u), st = uState(u), L = u.last, d = u.dr && u.dr.t === S.t && !(u.build > 0) ? u.dr : null, g = st.g[0], b = st.b[0];
  return `<button class="rsl s${st.s}" data-a="unit" data-id="${u.id}"><span class="df">${p ? face(p, 46, uniform(p)) : `<span class="phn">${u.build > 0 ? '🏗️' : '🪑'}</span>`}</span><span class="t"><b>${KINDS[u.kind].e} ${esc(spotN(u))}</b><small>${p ? esc(first(p)) + ' · ' + esc(traitS(p)) + ' · niv. ' + Math.round(p.comp) : 'Sans directeur'}</small></span><span class="v"><b class="${L && L.ebe < 0 ? 'bad' : ''}">${u.build > 0 ? '' : L && L.ca ? sfmt(L.ebe) : 'Nouveau'}</b><small>${stars(u.R)}</small></span>${g || b ? `<span class="st">${g && !(b && b[2] > 1) ? `<em class="ok">👍 ${esc(g[1])}</em>` : ''}${b ? `<em class="ko">${b[2] ? '👎' : '🏗️'} ${esc(b[1])}</em>` : ''}</span>` : ''}${d ? `<span class="rsp">${d.e} ${esc(d.x)}</span>` : ''}</button>`;
}
function dirLines(U) {
  const L = U.map(u => [u, uState(u).s, (u.last || {}).ebe || 0]).sort((a, b) => a[1] - b[1] || b[2] - a[2]), bad = L.filter(x => x[1] < 2), ok = L.filter(x => x[1] >= 2), n = Math.max(0, (bad.length ? 5 : 6) - bad.length), show = ok.length <= n + 1 ? ok : ok.slice(0, n), rest = ok.slice(show.length);
  return bad.concat(show).map(x => dirLine(x[0])).join('') + (rest.length ? `<details class="det dmore"><summary>Voir les ${rest.length} autres, ça roule</summary>${rest.map(x => dirLine(x[0])).join('')}</details>` : '');
}
const cntBar = U => { const s = [0, 0, 0, 0]; for (const u of U) s[uState(u).s]++; return `<span class="cnt">${[2, 1, 0].filter(i => s[i]).map(i => `<i style="background:${sDot[i]}"></i>${s[i]}`).join(' ')}</span>`; };
function dirsCard() {
  const U = mgd(); if (!U.length) return ''; const Z = zonL(), P = fixPlan(), todo = P.repN || P.clnN || P.ord, eb = sum(U, u => (u.last || {}).ebe || 0), M = zonMax();
  return `<section class="card dcs"><h3>🧑‍💼 ${U.length > 1 ? 'Tes ' + U.length + ' autres restos' : 'Ton autre resto'}</h3><div class="dsum"><b class="${eb < 0 ? 'bad' : ''}">${sfmt(eb)}<small>/mois</small></b>${cntBar(U)}</div><button class="fixb" data-a="fix"><i>🧰</i><span><b>Tout régler</b><small>${todo ? [P.repN ? P.repN + ' à réparer' : '', P.clnN ? P.clnN + ' à laver' : '', P.ord ? 'commandes à passer' : ''].filter(Boolean).join(' · ') : 'Rien à faire, tout est carré'}</small></span><em>${todo ? (P.rep + P.cln ? fmt(P.rep + P.cln) : 'Gratuit') : '✓'}</em></button>` +
    (Z.length ? Z.map(p => { const L = zonU(p), sum2 = `${face(p, 50, {top: '#23262d'})}<span><b>${esc(first(p))}</b><small>${esc(zonN(p))} · ${L.length} resto${L.length > 1 ? 's' : ''}</small>${Z.length > 1 ? cntBar(L) : ''}</span>`; return `<div class="zon"><div class="zh">${sum2}<button class="mini" data-a="zone" data-id="${p.id}">Faire le point</button></div><p class="zs">${esc(p.say || '')}</p><details class="det" ${ZOP[p.id] ? 'open' : ''}><summary data-a="zop" data-id="${p.id}">${ZOP[p.id] ? 'Cacher les restos' : 'Voir ' + (L.length > 1 ? 'ses ' + L.length + ' restos' : 'son resto')}</summary>${ZOP[p.id] ? dirLines(L) : ''}</details></div>`; }).join('') : dirLines(U)) +
    (M > Z.length ? `<button class="act zadd" data-a="zhire"><span class="t"><b>🧭 ${Z.length ? 'Un régional de plus' : 'Prendre un directeur régional'}</b><small>${Z.length ? 'Tes restos sont trop nombreux pour ' + esc(first(Z[0])) : 'Tu ne parles plus qu’à lui. Il gère les directeurs, et une bonne partie des galères.'}</small></span><span class="go">›</span></button>` : '') + '</section>';
}
let ZOP = {};
// ---------- La page d'un resto confié ----------
const MTABS = [['vue', '👀', 'Vue'], ['eq', '👥', 'Équipe'], ['matos', '🛠️', 'Matos'], ['regl', '⚙️', 'Réglages']];
function mgdPage(u) {
  visit(u); const sub = MTABS.some(t => t[0] === RSUB) ? RSUB : 'vue', L = urgList().filter(x => x.u === u), p = dirOf(u), T = {vue: L.length};
  const body = {
    vue: () => (L.length ? urgCard(L, 1) : '') + lvBox(u.id) + `<p class="cap">${p ? `Ici, c’est ${esc(first(p))} qui gère. Toi, tu regardes. Et tu peux parler à qui tu veux.` : 'Personne ne dirige ce resto.'}</p>` + dirBox(u, p) +
      (u.drs && u.drs.length ? card('📋 Ce qui s’est passé', `<ul class="rep drs">${u.drs.map(d => `<li class="${d.s > 0 ? 'p' : d.s < 0 ? 'n' : ''}"><i>${d.e}</i><span>${esc(d.x)}<small>${agoTxt(d.t)}</small></span></li>`).join('')}</ul>`) : '') +
      card('📊 Les chiffres', `<div class="kpis">${kpi('Clients', u.last ? nb(u.last.served) : '—')}${kpi('Chiffre d’affaires', u.last ? fmt(u.last.ca) : '—')}${kpi('Résultat', u.last ? sfmt(u.last.ebe) : '—', u.last ? (u.last.ebe >= 0 ? 'good' : 'bad') : '')}${kpi('Note', stars(u.R))}</div>` + (u.hist.length > 1 ? `<p class="mut sm">Résultat sur ${u.hist.length} mois</p>${barsHtml(u.hist.map(x => x.ebe))}` : '')),
    eq: () => card('👥 L’équipe', team2(teamOf(u)) + `<p class="mut sm">${p ? esc(first(p)) + ' fait les plannings, recrute et règle les histoires.' : 'Sans directeur, chacun fait comme il veut.'}</p>`) + card('💶 Conditions de travail', usetTeam(u)),
    matos: () => card('🛠️ Le matériel', eqGrid(u) + `<p class="mut sm">${p ? esc(first(p)) + ' fait réparer et nettoyer. ' : ''}Toi, tu peux investir : touche une machine.</p>`), regl: () => rRegl(u)
  }[sub]();
  return subTabs('rtab', MTABS.map(t => [...t, T[t[0]] || 0]), sub, 'n4') + body;
}
function dirBox(u, p) {
  if (!p) return card('🧑‍💼 Le directeur', `<p class="mut">Le poste est vide. Sans chef, la propreté et le moral plongent.</p><div class="acts"><button class="act" data-a="dhire" data-id="${u.id}"><span class="t"><b>🧑‍💼 Trouver un directeur</b><small>Trois candidats ce mois-ci</small></span><span class="go">›</span></button></div>`);
  const F = FOCUS.find(f => f[0] === (u.focus || '')) || FOCUS[0], vis = S.used.dvis ? 'Une visite surprise par mois' : JAILED() ? 'Impossible depuis ta cellule' : false;
  return card('🧑‍💼 ' + (p.g === 'f' ? 'La directrice' : 'Le directeur'), `<button class="dbx" data-a="pp" data-id="${p.id}">${face(p, 64, uniform(p))}<span><b>${esc(p.n)}</b><small>${esc(traitN(p))} · niveau ${Math.round(p.comp)} · ${esc(moodW(p))}</small><small class="fxl">${esc(DTR[p.trait] ? DTR[p.trait].fx : '')}</small></span><span class="go">›</span></button><div class="acts"><button class="act" data-a="dvis" data-id="${p.id}" ${vis ? 'disabled' : ''}><span class="t"><b>🕵️ Débarquer sans prévenir</b><small>On ne sait jamais sur quoi on tombe</small>${vis ? `<small class="why">${vis}</small>` : ''}</span><span class="go">›</span></button><button class="act" data-a="dfoc" data-id="${p.id}"><span class="t"><b>🎯 Sa priorité : ${F[1].replace(/^\S+ /, '').toLowerCase()}</b><small>${F[2]}</small></span><span class="go">›</span></button><button class="act" data-a="dhire" data-id="${u.id}"><span class="t"><b>🔁 Changer de ${p.g === 'f' ? 'directrice' : 'directeur'}</b><small>${esc(first(p))} partira avec ${fmt(firePay(p))}</small></span><span class="go">›</span></button></div>`);
}
const maj7Modal = () => {
  const N = noDir().filter(u => !(u.build > 1)), h = homeU(), more = S.co.units.length > 1, cost = sum(N, u => dirSal(u, 60));
  return {e: '🧑‍💼', cat: 'sys', title: 'Fini de courir partout', text: `<ul class="mjl"><li><i>❤️</i><span><b>Ton premier resto, à vie</b>${esc(unitName(h))} : le seul que tu gères à la main.</span></li><li><i>🧑‍💼</i><span><b>Les autres ont un vrai directeur</b>Il tranche, commande, répare. Un bon te fait gagner. Un nul commande 400 kilos de cornichons.</span></li><li><i>🚨</i><span><b>On t’appelle pour deux trucs</b>Les grosses galères et les grosses dépenses. C’est tout.</span></li><li><i>🧰</i><span><b>Un bouton « Tout régler »</b>Réparer, laver et commander partout, d’un coup.</span></li><li><i>🧭</i><span><b>Un directeur régional</b>Dès que tu as quatre autres restos.</span></li></ul>${more ? '' : '<p class="mut sm">Pour l’instant tu as un seul resto : rien ne change. Ça se met en route au deuxième.</p>'}`,
    choices: (N.length ? [{l: '🧑‍💼 Un directeur dans ' + (N.length > 1 ? 'mes ' + N.length + ' restos' : 'mon autre resto'), s: '≈ ' + fmt(cost) + '/mois · on les choisit pour toi', f: () => { for (const u of N) autoDir(u, ri(52, 70)); S.tab = 'work'; S.rv = null; render(); toTop(); return '🧑‍💼 ' + (N.length > 1 ? N.length + ' directeurs prennent leur poste.' : first(dirOf(N[0])) + ' prend son poste.'); }}, {l: 'Je les choisis moi-même', f: () => { S.tab = 'work'; S.rv = null; render(); toTop(); return null; }}] : more ? [{l: '👀 Voir mes restos', f: () => { S.tab = 'work'; S.rv = null; render(); toTop(); return null; }}] : []).concat([{l: N.length || more ? 'Plus tard' : 'Compris'}])};
};
const DIR_H = {
  urg: d => open1(urgOpen(d.id)), fix: () => open1(fixModal()), zhire: () => open1(zonHire()), zone: d => open1(zoneModal(PP(d.id))), dhire: d => open1(hireModal(unitById(d.id))),
  zop: d => { ZOP[d.id] = !ZOP[d.id]; render(); }, dvis: d => { const p = PP(d.id); if (p && !S.used.dvis) { open1(visModal(p)); save(); render(true); } },
  dfoc: d => { const p = PP(d.id), u = p && unitById(p.unit); if (u) open1({e: '🎯', cat: 'team', title: 'La priorité de ' + first(p), text: `<p class="mut">${esc(first(p))} pousse son resto dans cette direction, jusqu’à nouvel ordre.</p>`, choices: FOCUS.map(f => ({l: ((u.focus || '') === f[0] ? '✓ ' : '') + f[1], s: f[2], f: () => { u.focus = f[0]; return '« Compris. Je m’en occupe. »'; }})).concat([{l: 'Annuler'}])}); }
};
