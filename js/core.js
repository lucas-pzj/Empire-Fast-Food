'use strict';
// ===================== CŒUR : OUTILS, ÉTAT, VALEURS, SAUVEGARDES =====================
let S = null;          // la partie en cours
let SLOT = 1;          // emplacement de sauvegarde actif
let Q = [];            // file des fenêtres (événements, menus)
let NOTES = [];        // messages courts à afficher (toasts)

const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const chance = p => Math.random() < p;
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const avg = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
const sum = (a, f) => a.reduce((s, x) => s + (f ? f(x) : x), 0);
const uid = () => Math.random().toString(36).slice(2, 9);
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function poisson(l) { if (l <= 0) return 0; if (l > 30) return Math.max(0, Math.round(l + Math.sqrt(l) * (Math.random() + Math.random() + Math.random() - 1.5) * 2)); let L = Math.exp(-l), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }

const NF0 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 0});
const NF2 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 2});
const NFE = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 2, minimumFractionDigits: 2});
const NF1 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 1, minimumFractionDigits: 1});
function fmt(n) {
  n = +n || 0; const a = Math.abs(n), s = n < 0 ? '−' : '';
  if (a >= 1e9) return s + NF2.format(a / 1e9) + ' Md€';
  if (a >= 1e6) return s + NF2.format(a / 1e6) + ' M€';
  return s + NF0.format(Math.round(a)) + ' €';
}
const sfmt = n => (n >= 0 ? '+' : '') + fmt(n);
const nb = n => NF0.format(Math.round(n || 0));
const stars = r => NF1.format(r) + '★';
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
function dateStr() { return cap1(MOIS[S.m]) + ' ' + S.y; }
function quarter() { return 'T' + (Math.floor(S.m / 3) + 1); }
function note(t) { NOTES.push(t); }
function logm(t) { S.log.unshift({d: dateStr(), t}); if (S.log.length > 150) S.log.pop(); }
function ach(k) {
  if (!S || S.story || S.ach[k]) return; const a = ACH.find(x => x[0] === k); if (!a) return;
  S.ach[k] = S.t + 1; note('🏆 Succès débloqué : ' + a[2]); logm('🏆 Succès : ' + a[2]);
}
function pushModal(m) { if (m) Q.push(m); }
function infl() { return S.eco.infl; }
// un vrai avocat, ou un habitué qui te défend gratis
const hasLaw = () => !!(S.crime.lawyer || S.flags.nour || S.flags.gontran);

// ---------- Personnages ----------
// dans l'histoire, personne ne porte le prénom d'un personnage déjà pris
function freshName(g) { const L = g === 'h' ? PRENOMS_H : PRENOMS_F; if (!S || !S.story) return pick(L); const N = L.filter(x => x !== S.name && !['Moussa', 'Fatou', 'Kevin', 'Samir', 'Samia', 'Camille'].includes(x)); return pick(N); }
function mkPerson(role, o) {
  const g = (o && o.g) || (chance(0.5) ? 'h' : 'f');
  const p = {id: uid(), g, n: freshName(g) + ' ' + pick(NOMS),
    e: g === 'h' ? pick(FACES_H) : pick(FACES_F), role, comp: ri(25, 80), honest: ri(20, 95), loyal: ri(30, 85),
    amb: ri(10, 90), sal: 0, trait: null, unit: null, rel: 50, age: ri(19, 45), t: S ? S.t : 0};
  Object.assign(p, o || {});
  if (S) S.ppl[p.id] = p;
  return p;
}
const PP = id => (S && id && S.ppl[id]) || null;
const first = p => p ? p.n.split(' ')[0] : '';
function crewChars() { return Object.values(S.ppl).filter(p => p.role === 'crew'); }
function managers() { return Object.values(S.ppl).filter(p => p.role === 'mgr'); }

// ---------- Société, marque, points de vente ----------
function newCompany() {
  return {cash: 0, debts: [], brand: null, units: [], pay: 1500, upg: {}, fr: null, intl: {}, stakes: {}, subs: {},
    ipo: null, own: 1, last: null, hist: [], neg: 0, perk: 0, founded: S.t};
}
function mkBrand(name, cc, color) {
  const bc = BRAND_COLORS.find(b => b.k === color) || BRAND_COLORS[0];
  return {name, cc, ctry: S.ctry || 'fr', c1: bc.c1, c2: bc.c2, color: bc.k, tier: 'std', P: 1, N: 8, rd: 0, camp: 0, items: [], created: S.t};
}
function unitCost(kind, city) { return Math.round(KINDS[kind].inv * (0.7 + 0.3 * CITIES[city].r) * S.eco.infl); }
function mkUnit(kind, city, loc, br) {
  const K = KINDS[kind];
  return {id: uid(), kind, city, loc, br, opened: S.t, build: 0, auto: true, crew: Math.max(1, Math.round(K.crew * 0.85)), wage: 0, train: 0, mk: 0,
    delivery: false, late: false, clean: 86, eq: 100, morale: 62, R: 3.6, fame: 0, walls: false, mgr: null, closed: 0,
    boost: 0, cpt: 0, inv: unitCost(kind, city), last: null, hist: []};
}
function unitName(u) {
  const same = x => x !== u && x.br === u.br && x.city === u.city && (x.kind === 'truck') === (u.kind === 'truck');
  // deux restos dans la même ville : le deuxième prend un numéro, et le garde
  if (!u.no && S.co && S.co.units.includes(u)) { const L = S.co.units.filter(x => x.no && same(x)).map(x => x.no); let n = 1; while (L.includes(n)) n++; u.no = n; }
  const b = u.br === 'own' ? (S.co.brand ? S.co.brand.name : 'Ta marque') : RIVALS[u.br].n;
  return b + ' ' + CITIES[u.city].n + (u.kind === 'truck' ? ' (truck)' : '') + (u.no > 1 ? ' ' + u.no : '');
}
function ownUnits() { return S.co ? S.co.units.filter(u => u.br === 'own') : []; }
function frUnits() { return S.co ? S.co.units.filter(u => u.br !== 'own') : []; }
function intlUnits() { return S.co ? sum(Object.values(S.co.intl), c => c.u) : 0; }
function subsUnits() { return S.co ? sum(Object.keys(S.co.subs), k => S.rivals[k] && !S.rivals[k].dead ? S.rivals[k].u : 0) : 0; }
// nombre total de restos dans ton réseau (les tiens + franchisés de ta marque + international + filiales)
function networkUnits() { if (!S.co) return 0; return S.co.units.length + (S.co.fr ? S.co.fr.u : 0) + intlUnits() + Math.round(subsUnits()); }
function debtTotal() { return S.co ? sum(S.co.debts, d => d.p) : 0; }
function avgEBE(n) { if (!S.co || !S.co.hist.length) return 0; return avg(S.co.hist.slice(-n).map(h => h.ebe)); }
function wallsPrice(u) { const K = KINDS[u.kind]; return Math.round(K.rent * CITIES[u.city].r * LOCS[u.loc].r * S.eco.infl * 150); }
function unitValue(u) {
  const e = u.hist.length ? avg(u.hist.slice(-6).map(h => h.ebe)) : 0;
  return Math.max(0.35 * u.inv, 28 * e) + (u.walls ? wallsPrice(u) : 0);
}
function rivalCap(k) { const r = S.rivals[k], R = RIVALS[k]; return r.sp * R.sh * 1e6; }
function stakesValue() { if (!S.co) return 0; return sum(Object.keys(S.co.stakes), k => S.rivals[k] && !S.rivals[k].dead ? S.co.stakes[k] * rivalCap(k) : 0); }
function companyValue() {
  const co = S.co; if (!co) return 0;
  const units = sum(co.units, unitValue);
  const fr = co.fr ? 100 * Math.max(0, co.fr.net || 0) : 0;
  const intl = 100 * sum(Object.values(co.intl), c => Math.max(0, c.inc || 0));
  return co.cash - debtTotal() + units + fr + intl + stakesValue();
}
function homeValue() { return S.homeOwned ? HOMES[S.home].buy * S.eco.infl : 0; }
function luxValue() { return sum(Object.keys(S.lux), k => S.lux[k] ? LUX[k].p * 0.6 : 0) + CARS[S.car].p * 0.45; }
function invValue() { return S.inv.livret + S.inv.etf + S.inv.crypto; }
function netWorth() { return S.cash + Math.max(0, companyValue()) * (S.co ? S.co.own : 0) + homeValue() + luxValue() + invValue() - bkDue(); }
function loanCapacity() {
  const ebe12 = Math.max(0, avgEBE(12) * 12);
  const equity = S.co ? S.co.cash - debtTotal() : 0;   // la trésorerie empruntée ne compte pas
  let base = 150000 + 3.5 * ebe12 + 2 * Math.max(0, S.cash) + Math.max(0, equity);
  if (S.edu.done.gestion) base *= 1.2;
  if (S.crime.record) base *= 0.6;
  if (S.flags.bankrupt) base *= 0.5;
  return Math.max(0, Math.round(base - debtTotal()));
}
function loanRate() { return S.eco.rate + 0.015 + (S.crime.record ? 0.02 : 0) - (S.edu.done.gestion ? 0.003 : 0); }
function addLoan(amount, label, months) {
  const r = loanRate() / 12, n = months || 84;
  const pay = amount * r / (1 - Math.pow(1 + r, -n));
  S.co.debts.push({id: uid(), n: label, p: amount, r, pay, m: n});
}
// Plan de financement d'un achat de la société : trésorerie d'abord, puis prêt (max 80 %), puis ta poche
function financePlan(cost, persoMin) {
  const co = S.co, capa = loanCapacity();
  const fromCo = co ? Math.min(Math.max(0, co.cash - 3000), cost) : 0;
  const rest = cost - fromCo;
  let loan = Math.max(0, Math.min(rest, 0.8 * cost, capa));
  let fromPerso = rest - loan;
  if (persoMin && fromPerso < persoMin) { const d = Math.min(persoMin - fromPerso, loan); fromPerso += d; loan -= d; }
  const extra = loan > 0 ? Math.round(Math.min(0.08 * cost, Math.max(0, capa - loan))) : 0;   // la banque ajoute un peu de trésorerie
  return {cost, fromCo, loan: Math.round(loan), extra, fromPerso: Math.round(fromPerso), ok: fromPerso <= S.cash + 1, capa};
}
function applyPlan(p, label) {
  if (!S.co) S.co = newCompany();
  S.co.cash -= p.fromCo; S.cash -= p.fromPerso;
  if (p.loan + p.extra > 0) { addLoan(p.loan + p.extra, label); S.co.cash += p.extra; }
}
function planHtml(p) {
  return `<div class="plan"><div><span>Coût total</span><b>${fmt(p.cost)}</b></div>` +
    (p.fromCo ? `<div><span>Trésorerie de ta boîte</span><b>${fmt(p.fromCo)}</b></div>` : '') +
    (p.loan ? `<div><span>Prêt bancaire (${NF1.format(loanRate() * 100)} %, 7 ans)</span><b>${fmt(p.loan + p.extra)}</b></div>` : '') +
    (p.fromPerso ? `<div><span>De ta poche</span><b class="${p.ok ? '' : 'bad'}">${fmt(p.fromPerso)}</b></div>` : '') +
    (p.ok ? '' : `<p class="bad">Il te manque ${fmt(p.fromPerso - S.cash)} : la banque ne prête que 80 % du projet (capacité restante ${fmt(p.capa)}).</p>`) + '</div>';
}

// ---------- Nouvelle partie ----------
function baseState(o) {
  S = {v: VERSION, ctry: o.ctry || 'fr', name: o.name || 'Momo', sur: o.sur || 'Lefast', start: o.start, y: START_YEAR, m: 0, t: 0, age: 18, gen: 1,
    cash: 0, health: 88, happy: 62, stress: 22, rep: 5, skill: 6, perf: 55, heat: 0, addict: 0,
    used: {}, job: null, xp: {best: -1, months: 0}, edu: {done: {}, cur: null},
    co: null, home: 'parents', homeOwned: false, car: 'none', lux: {}, inv: {livret: 0, etf: 0, crypto: 0},
    partner: null, married: false, kids: [], wantKid: false,
    crime: {black: 0, noire: 0, cut: false, mafia: false, lawyer: false, record: 0, prison: 0, fake: 0, gris: false},
    mil: newMil(), ppl: {}, eco: {conf: 1, commo: 1, infl: 1, rate: 0.045, shock: null}, rivals: {}, news: null,
    hist: {nw: []}, log: [], ach: {}, flags: {maj8: 1, maj9: 1}, seen: {}, over: false, savedAt: 0, last: null, tab: 'home', yearStart: 0};
  for (const k in RIVALS) { const r = RIVALS[k]; S.rivals[k] = {u: r.u, N: r.N, Q: r.Q, P: r.P, sp: r.sp, g: rnd(-0.0005, 0.003), dead: false}; }
}
function startJob(chain, rank) {
  const boss = mkPerson('boss', {comp: ri(35, 85)});
  if (S.job) closeJob();
  S.job = {ch: chain, rank: snapRank(chain, rank || 0), months: 0, raise: 0, warn: 0, rel: 55, boss: boss.id, mates: []};
  S.xp.best = Math.max(S.xp.best, rank || 0); jobInit();
}
function newGame(o) {
  delete RIVALS.baron; brSync(null); baseState(o);
  if (o.start === 'equipier') {
    S.age = 18; S.cash = 350; S.skill = 6; S.rep = 4;
    startJob(o.chain || 'macdollar', 0);
    logm(`🧑‍🍳 Premier jour chez ${RIVALS[S.job.ch].n} : tablier, casquette et sourire forcé.`);
  } else if (o.start === 'snack') {
    S.age = 24; S.cash = 32000; S.skill = 18; S.rep = 8; S.home = 'studio'; S.car = 'vieille'; S.edu.done.haccp = true;
    S.co = newCompany();
    S.co.brand = mkBrand(o.brandName || pick(BRAND_IDEAS[o.concept || 'burger']), o.concept || 'burger', o.color || 'rouge');
    const u = mkUnit(o.kind || 'snack', o.city || 'lyon', o.loc || 'centre', 'own');
    const p = financePlan(u.inv); applyPlan(p, 'Prêt ' + KINDS[u.kind].n);
    if (u.kind === 'truck') S.co.pay = 1200;
    S.co.units.push(u); autoCrew(u); ach('boss'); ach('brand');
    logm(`🚀 Tu lances ${S.co.brand.name} : ${KINDS[u.kind].n.toLowerCase()} à ${CITIES[u.city].n}.`);
  } else {
    S.age = 32; S.cash = 185000; S.skill = 30; S.rep = 14; S.home = 't3'; S.car = 'citadine'; S.edu.done.haccp = true; S.edu.done.gestion = true;
    S.co = newCompany();
    const br = o.fbrand || 'kwik', R = RIVALS[br];
    const kind = o.kind && R.fr.k.includes(o.kind) ? o.kind : R.fr.k[0];
    const u = mkUnit(kind, o.city || 'lyon', o.loc || 'commerce', br);
    const cost = u.inv + R.fr.fee * S.eco.infl;
    const p = financePlan(cost, Math.min(S.cash, R.fr.ap * 0.4)); applyPlan(p, 'Prêt franchise ' + R.n);
    S.co.units.push(u); autoCrew(u); S.co.pay = 3000; ach('boss');
    logm(`🤝 Tu signes avec ${R.n} : ton premier resto ouvre à ${CITIES[u.city].n}.`);
  }
  // l'équipe de départ (persos récurrents)
  if (S.co) visit(S.co.units[0]);
  S.flags.maj3 = S.flags.maj4 = S.flags.maj5 = S.flags.maj6 = S.flags.maj7 = 1; S.yearStart = netWorth();
  S.news = {d: dateStr(), t: 'Le marché du fast-food français pèse plus de 24 milliards d’euros. Il reste de la place pour un nouveau roi.'};
  S.hist.nw.push(Math.round(netWorth()));
  return S;
}

// ---------- Compatibilité des sauvegardes ----------
function ensure(o) {
  if (!o || typeof o !== 'object' || !o.name || o.y == null) return null;
  const d = {crime: {black: 0, noire: 0, cut: false, mafia: false, lawyer: false, record: 0, prison: 0, fake: 0, gris: false},
    edu: {done: {}, cur: null}, inv: {livret: 0, etf: 0, crypto: 0}, lux: {}, ppl: {}, flags: {}, seen: {}, ach: {}, log: [], hist: {nw: []}, used: {}, kids: [], xp: {best: -1, months: 0}};
  for (const k in d) { if (o[k] == null) o[k] = d[k]; else if (typeof d[k] === 'object' && !Array.isArray(d[k])) o[k] = Object.assign({}, d[k], o[k]); }
  o.mil = ensureMil(o.mil);
  if (!o.ctry) o.ctry = 'fr'; if (o.co && o.co.brand && !o.co.brand.ctry) o.co.brand.ctry = 'fr';
  if (!o.story) delete o.rivals.baron;
  brSync(o); if (o.co) for (const u of o.co.units || []) if (u.rs && u.rs.face && !RIVALS[u.rs.face.k] && u.rs.face.k !== 'baron') u.rs.face = null;
  for (const k in RIVALS) if (!o.rivals[k] && (k !== 'baron' || o.story)) o.rivals[k] = {u: RIVALS[k].u, N: RIVALS[k].N, Q: RIVALS[k].Q, P: RIVALS[k].P, sp: RIVALS[k].sp, g: 0.001, dead: false};
  if (o.co) { o.co = Object.assign(newCompanyShape(), o.co); for (const u of o.co.units) { u.hist = u.hist || []; if (u.rs && u.rs.ch) u.rs.ch = u.rs.ch.filter(c => CHS[c.k]); } }
  return o;
}
function newCompanyShape() { return {cash: 0, debts: [], brand: null, units: [], pay: 0, upg: {}, fr: null, intl: {}, stakes: {}, subs: {}, ipo: null, own: 1, last: null, hist: [], neg: 0, perk: 0, founded: 0}; }

// ---------- Sauvegardes (navigateur + cloud) ----------
const SKEY = n => 'empire-fastfood-slot-' + n, SLOTKEY = 'empire-fastfood-slot';
const CLOUD = {db: null, id: null, state: 'off', timer: null, saves: {}};
try { SLOT = Math.min(SGSLOT, Math.max(1, +localStorage.getItem(SLOTKEY) || 1)); } catch (e) {}
// pendant une scène de l'histoire, on garde l'état du début de la scène : un rechargement ne fait jamais compter un choix deux fois
const sjson = () => typeof SC !== 'undefined' && SC && SC.snap ? SC.snap : JSON.stringify(S);
function summary(o) {
  if (!o) return null;
  let nw = 0; const prev = S; try { S = o; nw = netWorth(); } catch (e) {} S = prev;
  const status = o.co && o.co.units.length ? (o.co.brand ? o.co.brand.name : BR(o.co.units[0].br).n) + ' · ' + o.co.units.length + ' resto' + (o.co.units.length > 1 ? 's' : '') :
    o.job ? rankName(o.job.ch, o.job.rank, o.ctry) + ' chez ' + BR(o.job.ch).n : 'Sans emploi';
  return {name: o.name + ' ' + o.sur, age: o.age, date: cap1(MOIS[o.m]) + ' ' + o.y, nw, status, savedAt: o.savedAt || 0, over: !!o.over, gen: o.gen || 1};
}
function localRead(n) { try { const t = localStorage.getItem(SKEY(n)); return t ? ensure(JSON.parse(t)) : null; } catch (e) { return null; } }
function readSlot(n) {
  const a = localRead(n), b = CLOUD.saves[n] || null;
  if (a && b) return (b.savedAt || 0) > (a.savedAt || 0) ? b : a;
  return a || b;
}
function save() {
  if (!S) return; S.savedAt = Date.now();
  const json = sjson();
  try { localStorage.setItem(SKEY(SLOT), json); localStorage.setItem(SLOTKEY, String(SLOT)); } catch (e) {}
  CLOUD.saves[SLOT] = null;   // la version locale est la plus récente
  if (CLOUD.db && CLOUD.id) {
    clearTimeout(CLOUD.timer);
    const slot = SLOT;
    CLOUD.timer = setTimeout(() => cloudWrite(slot, json), 1200);
  }
}
function cloudWrite(slot, json) {
  if (!CLOUD.db || !CLOUD.id) return;
  try { CLOUD.db.doc('data/users/' + CLOUD.id + '/slot' + slot).set({json, t: Date.now()}).then(() => { CLOUD.state = 'on'; }).catch(() => { CLOUD.state = 'err'; }); } catch (e) { CLOUD.state = 'err'; }
}
function wipeSlot(n) {
  try { localStorage.removeItem(SKEY(n)); } catch (e) {}
  CLOUD.saves[n] = null;
  if (CLOUD.db && CLOUD.id) { try { CLOUD.db.doc('data/users/' + CLOUD.id + '/slot' + n).delete().catch(() => {}); } catch (e) {} }
}
function exportCode() { const j = JSON.stringify(S); return btoa(unescape(encodeURIComponent(j))); }
function importCode(code) {
  try { const o = ensure(JSON.parse(decodeURIComponent(escape(atob(String(code).trim()))))); return o; } catch (e) { return null; }
}
