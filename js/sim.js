'use strict';
// ===================== SIMULATION : UN MOIS DE JEU =====================

// ---------- Points de vente ----------
function brandQ() { const co = S.co, b = co.brand; const m = menuMods(), f = supMods(); return clamp(TIERS[b.tier].q + b.rd + (co.upg.cuisine ? 5 : 0) - (S.crime.cut ? 12 : 0) + (m ? m.q : 0) + (f ? f.q : 0), 5, 98); }
function unitBrand(u) {
  if (u.br === 'own') { const b = S.co.brand; return {own: true, N: b.N, Q: brandQ(), P: b.P, cc: b.cc, c1: b.c1, c2: b.c2, name: b.name, roy: 0}; }
  const r = S.rivals[u.br], R = RIVALS[u.br];
  return {own: false, N: r.N, Q: r.Q, P: r.P, cc: R.cc, c1: R.c1, c2: R.c2, name: R.n, roy: R.fr.roy + (r.royPlus || 0)};
}
function crewNeed(u) { return KINDS[u.kind].crew * (u.br === 'own' && S.co.upg.bornes ? 0.92 : 1); }
function unitRent(u) { if (u.walls) return 0; return KINDS[u.kind].rent * CITIES[u.city].r * LOCS[u.loc].r * S.eco.infl * (u.kind === 'truck' ? 0.8 : 1) * (u.rk || 1); }
const cty = u => ALLC[CITIES[u.city].k] || ALLC.fr;
function wageCost(u) { return 2300 * S.eco.infl * (cty(u).w || 1) * [1, 1.06, 1.15][u.wage || 0]; }
function capFactor(u) { return (0.72 + 0.28 * u.eq / 100) * (u.late ? 1.08 : 1); }

// Le patron (sans job, pas en prison) bosse lui-même dans son premier resto, pour toujours : un salaire d'équipier en moins
function bossOnSite(u) {
  return !!S.co && !S.job && !(S.crime.prison > 0) && isMine(u);
}
function calcUnit(u, over) {
  const co = S.co, K = KINDS[u.kind], C = CITIES[u.city], L = LOCS[u.loc], b = unitBrand(u), CC = CONCEPTS[b.cc];
  const crew = over && over.crew != null ? over.crew : u.crew, M = unitMods(u);
  const mgr = u.mgr ? S.ppl[u.mgr] : null;
  const uk = CITIES[u.city].k, home = b.own ? (co.brand.ctry || 'fr') : RIVALS[u.br].ctry;
  const known = uk === home || (b.own && co.intl[uk]) || (!b.own && GLOBAL_CHAINS.includes(u.br)) ? 1 : 0.6;
  const N = Math.min(100, b.N * known + (u.fame || 0) * (1 - b.N * known / 100));
  const Qv = clamp(b.Q + (u.train || 0) * 1.5 + (mgr ? (mgr.comp - 50) * 0.06 : 0) + M.q, 3, 99);
  const P = b.P;
  const nf = 0.4 + 0.8 * N / 100, qf = 0.7 + 0.5 * Qv / 100, rf = 0.6 + 0.12 * u.R;
  const pf = Math.pow(P, -(2.4 - Qv / 100));
  const mkf = 1 + 0.06 * Math.log(1 + (u.mk || 0) / 1000) + (b.own ? (co.brand.camp || 0) / 150 : 0);
  let x = 1;
  if (u.delivery) x *= b.cc === 'pizza' ? 1.32 : 1.16;
  if (u.late) x *= 1.09;
  if (u.kind === 'drive') x *= u.loc === 'peri' ? 1.3 : u.loc === 'commerce' ? 1.12 : 1;
  if ((b.cc === 'tacos' || b.cc === 'kebab') && u.loc === 'etud') x *= 1.15;
  if ((b.cc === 'bowl' || b.cc === 'sandwich' || b.cc === 'smash') && (u.loc === 'centre' || u.loc === 'gare')) x *= 1.12;
  if (b.own && co.upg.appli) x *= 1.06;
  x *= cityMod(u.city);
  const season = u.kind === 'truck' ? TRUCK_SEASON[S.m] : SEASON[S.m];
  const same = co.units.filter(v => v.city === u.city).length;
  const slots = Math.max(3, Math.round(C.p * 8));
  const cann = Math.max(0.55, 1 - 0.35 * Math.max(0, same - 1) / slots);
  const D = u.closed > 0 || u.build > 0 ? 0 : K.base * C.p * L.d * nf * qf * rf * pf * mkf * x * season * S.eco.conf * cann * (1 + (u.boost || 0)) * M.dem / (C.c * (1 + (u.cpt || 0)));
  const need = crewNeed(u);
  const cap = K.cap * Math.min(1.08, crew / need) * capFactor(u) * M.cap;
  const served = Math.min(D, cap);
  const load = cap > 0 ? D / cap : 9;
  const speed = load < 0.85 ? 1 : Math.max(0, 1 - (load - 0.85) * 1.6);
  const ticket = CC.t * P * S.eco.infl * (cty(u).rate || 1) * (1 + 0.025 * (u.train || 0)) * (b.own && co.upg.bornes ? 1.06 : 1) * M.tick;
  const ca = served * ticket;
  let fm = (b.own ? TIERS[co.brand.tier].f : 1) * S.eco.commo * S.eco.infl * (0.4 + 0.6 * (cty(u).rate || 1));
  if (b.own) { if (co.upg.centrale) fm *= 0.93; if (co.upg.cuisine) fm *= 0.95; if (co.upg.usine) fm *= 0.92; if (S.crime.cut) fm *= 0.85; }
  if (co.nego && co.nego.m > 0) fm *= 1 - co.nego.v; fm *= M.food;
  const food = served * CC.t * CC.f * fm;
  const w = wageCost(u);
  const paid = Math.max(0, crew - (bossOnSite(u) || (mgr && !isMine(u) && (u.kind === 'truck' || u.kind === 'snack')) ? 1 : 0));   // dans un petit resto, le directeur met la main à la pâte
  const staff = paid * w * (1 - S.crime.black * 0.4) + crew * [0, 45, 110][u.train || 0] * S.eco.infl + (mgr ? mgr.sal : 0) + (u.late ? paid * w * 0.06 : 0) + M.cost;
  const rent = unitRent(u);
  const other = 0.075 * ca + K.fx * S.eco.infl * (u.closed > 0 || u.build > 0 ? 0.5 : 1) + (u.xc || 0);
  const maint = 0.012 * ca + (100 - u.eq) * 12 * (K.cap / 15500);
  const mk = u.mk || 0;
  const deliv = u.delivery ? 0.3 * (b.cc === 'pizza' ? 0.38 : 0.2) * ca * (u.yass ? 0.6 : 1) : 0;
  const roy = b.roy * ca;
  const cost = u.build > 0 ? rent + K.fx * S.eco.infl * 0.5 : food + staff + rent + other + maint + mk + deliv + roy;
  return {D, cap, served, load, speed, ticket, ca, food, staff, rent, other, maint, mk, deliv, roy, cost, ebe: ca - cost, N, Q: Qv, P, need, M};
}
// Effectif qui sert toute la demande sans surcharger l'équipe
function autoCrew(u) {
  const need = crewNeed(u), r = calcUnit(u, {crew: need});
  const t = Math.ceil(need * r.D / (KINDS[u.kind].cap * capFactor(u) * r.M.cap * 0.86));
  u.crew = clamp(t, 1, Math.ceil(need * 1.08));
  return u.crew;
}
function stepUnit(u, r, solo) {
  if (u.build > 0) { u.build--; if (!u.build) note('🎉 Ouverture de ' + unitName(u) + ' !'); u.last = {D: 0, cap: 0, served: 0, ca: 0, ebe: Math.round(r.ebe), ticket: 0, food: 0, staff: 0, rent: Math.round(r.rent), other: Math.round(r.cost - r.rent), deliv: 0, roy: 0, load: 0, build: true}; u.hist.push({ca: 0, ebe: u.last.ebe}); if (u.hist.length > 12) u.hist.shift(); return; }
  const co = S.co, need = crewNeed(u), mgr = u.mgr ? S.ppl[u.mgr] : null, M = r.M;
  const ratio = Math.min(1.1, u.crew / need);
  const lead = mgr ? mgr.comp * 0.22 : solo ? 12 : -8;
  const easy = Math.min(1, 0.95 / Math.max(0.3, r.load));
  const ct = 42 + 28 * easy + 7 * (u.train || 0) + lead + (co.upg.academie ? 8 : 0) - (r.load > 1 ? 10 : 0) - (S.crime.cut ? 6 : 0) + M.clean;
  u.clean = clamp(u.clean + (ct - u.clean) * 0.25 + rnd(-3, 3));
  u.eq = clamp(u.eq - 0.85 - (r.load > 0.95 ? 0.35 : 0) - (u.late ? 0.2 : 0));
  const mt = 48 + [-6, 4, 13][u.wage || 0] + 5 * (u.train || 0) + (mgr ? (mgr.comp - 50) * 0.2 : solo ? 4 : -6) -
    Math.max(0, r.load - 0.95) * 40 - (ratio < 0.85 && r.load > 0.9 ? 10 : 0) - S.crime.black * 18 + (co.upg.academie ? 6 : 0) + (co.perk || 0) + M.mor;
  u.morale = clamp(u.morale + (mt - u.morale) * 0.2 + rnd(-2, 2));
  const value = clamp(0.5 + (0.7 + 0.6 * r.Q / 100 - r.P) * 1.2, 0, 1);
  const T = 1 + 4 * clamp(0.38 * r.Q / 100 + 0.22 * u.clean / 100 + 0.22 * r.speed + 0.08 * u.morale / 100 + 0.1 * value + M.T, 0, 1);
  if (u.closed <= 0) u.R = clamp(u.R + (T - u.R) * 0.18 + rnd(-0.05, 0.05) + (S.crime.fake > 0 ? 0.05 : 0), 1, 5);
  u.fame = clamp((u.fame || 0) + (u.R - 3.4) * 0.8 + 0.25, 0, 35);
  u.boost = Math.abs(u.boost) < 0.02 ? 0 : u.boost * 0.6;
  u.cpt = Math.max(0, (u.cpt || 0) * 0.97);
  if (u.closed > 0) u.closed--;
  u.last = {D: Math.round(r.D), cap: Math.round(r.cap), served: Math.round(r.served), ca: Math.round(r.ca), ebe: Math.round(r.ebe),
    ticket: +r.ticket.toFixed(2), food: Math.round(r.food), staff: Math.round(r.staff), rent: Math.round(r.rent),
    other: Math.round(r.other + r.maint + r.mk), deliv: Math.round(r.deliv), roy: Math.round(r.roy), load: +r.load.toFixed(2)};
  u.hist.push({ca: u.last.ca, ebe: u.last.ebe}); if (u.hist.length > 12) u.hist.shift();
}

// ---------- Marque, franchise, international, filiales ----------
function brandMonth() {
  const co = S.co, b = co && co.brand; if (!b) return;
  const own = ownUnits();
  const total = own.length + (co.fr ? co.fr.u : 0) + intlUnits() + (b.merged || 0);
  const avgR = own.length ? avg(own.map(u => u.R)) : 3.5;
  const flags = Math.min(4, own.filter(u => u.kind === 'flagship').length);
  const target = clamp(8 + 9 * Math.log(1 + total) + (avgR - 3.4) * 8 + Math.min(8, b.items.length) + flags * 2 + (b.camp || 0) * 0.4 + mkFame(), 0, 97);
  b.N = clamp(b.N + (target - b.N) * 0.05, 0, 99);
  b.camp = b.camp > 0.25 ? b.camp * 0.85 : 0; mkMonth();
}
function frAvgCA() {
  const b = S.co.brand, N = b.N, Qv = brandQ();
  const nf = 0.4 + 0.8 * N / 100, qf = 0.7 + 0.5 * Qv / 100, pf = Math.pow(b.P, -(2.4 - Qv / 100));
  const clients = 12500 * nf * qf * 1.03 * pf * S.eco.conf * SEASON[S.m] * [0.9, 1, 1.05][S.co.fr.sel];
  return clients * CONCEPTS[b.cc].t * b.P * S.eco.infl;
}
function frMonth() {
  const fr = S.co.fr, b = S.co.brand;
  fr.ca = frAvgCA() * fr.u;
  const royal = fr.roy * fr.ca, support = 0.012 * fr.ca + 400 * fr.u * S.eco.infl;
  const sat = Math.max(0, 1 - (fr.u + ownUnits().length) / 2600);
  const lam = Math.min(10, (0.2 + 3.5 * Math.pow(b.N / 100, 2)) * Math.pow(0.07 / fr.roy, 1.2) * [1.3, 1, 0.65][fr.sel] * Math.pow(45000 / Math.max(10000, fr.fee), 0.35) * S.eco.conf * sat);
  const nNew = poisson(lam);
  const pClose = 0.004 + (b.N < 25 ? 0.01 : 0) + [0.006, 0, 0][fr.sel];
  const nClose = Math.min(fr.u, poisson(fr.u * pClose));
  fr.u = Math.max(0, fr.u + nNew - nClose);
  fr.lastNew = nNew; fr.lastClose = nClose;
  fr.net = royal - support;
  return royal - support + nNew * fr.fee * S.eco.infl;
}
function intlMonth() {
  let inc = 0; const b = S.co.brand; if (!b) return 0;
  for (const k in S.co.intl) {
    const c = S.co.intl[k], C = COUNTRIES[k];
    const loc = sum(chainsOf(k), r => S.rivals[r] && !S.rivals[r].dead && !S.co.subs[r] ? S.rivals[r].u * S.rivals[r].N / 100 : 0);
    const f = clamp(1 - loc / (C.pot * 4), 0.45, 1);   // concurrence des enseignes locales
    c.f = f;
    const lam = C.pot * 0.0018 * Math.pow(b.N / 100, 2) * Math.max(0, 1 - c.u / C.pot) * S.eco.conf * f;
    c.u += poisson(lam);
    if (chance(0.005)) c.u = Math.max(0, c.u - ri(1, 3));
    c.ca = c.u * 150000 * C.rate * S.eco.infl * (0.5 + 0.5 * b.N / 100) * f;
    c.inc = c.ca * 0.045 - 100000 * S.eco.infl;
    inc += c.inc;
  }
  return inc;
}
function rivalProfit(k) { const r = S.rivals[k]; return r.u * 165000 * 0.06 * S.eco.infl * (r.N / 80) * (ALLC[RIVALS[k].ctry].rate || 1); }
function subsMonth() { let inc = 0; for (const k in S.co.subs) { const r = S.rivals[k]; if (!r || r.dead) continue; inc += rivalProfit(k) * (S.co.stakes[k] || 0); } return inc; }

// ---------- La boîte ----------
function companyMonth() {
  const co = S.co; if (!co) return null;
  const R = {ca: 0, ebe: 0, clients: 0, n: co.units.length};
  const here = S.crime.prison <= 0;   // le premier resto a son patron, les autres ont (ou pas) leur directeur
  for (const u of co.units) { restoPre(u); if (u.auto !== false && !(u.build > 0)) autoCrew(u); const r = calcUnit(u), bd = u.build > 0; stepUnit(u, r, here && isMine(u)); if (!bd) restoMonth(u, r); R.ca += r.ca; R.ebe += r.ebe; R.clients += r.served; }
  brandMonth();
  if (co.nego && --co.nego.m <= 0) co.nego = null;
  const n = co.units.length + (co.fr ? co.fr.u * 0.15 : 0);
  R.hq = n <= 2 ? 0 : (2500 + 1200 * (n - 2)) * S.eco.infl * (co.upg.logiciel ? 0.7 : 1);
  R.hq += sum(zonL(), p => p.sal);
  R.fr = co.fr ? frMonth() : 0;
  R.intl = intlMonth();
  R.subs = subsMonth();
  let interest = 0, principal = 0;
  for (const d of co.debts) {
    const i = d.p * d.r, pay = d.m <= 1 ? d.p + i : Math.min(d.pay, d.p + i);
    interest += i; principal += pay - i; d.p = Math.max(0, d.p - (pay - i)); d.m--;
  }
  co.debts = co.debts.filter(d => d.p > 1 && d.m > 0);
  R.interest = interest; R.principal = principal;
  R.pay = co.pay * 1.45 * (S.crime.prison > 0 ? 0 : 1);
  R.skim = S.crime.noire * R.ca;
  R.masc = co.mkc || 0; co.mkc = 0;   // la personne dans le costume
  R.amort = sum(co.units, u => u.inv / 120);
  const taxable = R.ebe + R.fr + R.intl + R.subs - R.hq - interest - R.pay - R.amort - R.skim - R.masc;
  R.tax = taxable > 0 ? taxable * 0.25 : 0;
  R.over = co.cash < 0 ? -co.cash * 0.012 : 0;
  R.profit = R.ebe + R.fr + R.intl + R.subs - R.hq - interest - R.pay - R.tax - R.skim - R.masc - R.over;
  R.flow = R.profit - principal;
  co.cash += R.flow;
  if (R.pay > 0) S.cash += co.pay * (S.crime.prison > 0 ? 0 : 1);
  if (R.skim > 0) S.cash += R.skim * 0.85;
  for (const k in R) if (typeof R[k] === 'number') R[k] = Math.round(R[k]);
  co.last = R;
  co.hist.push({ca: R.ca, ebe: R.ebe, profit: R.profit}); if (co.hist.length > 36) co.hist.shift();
  // trésorerie dans le rouge
  if (co.cash < 0) co.neg++; else co.neg = 0;
  if (co.units.length || co.cash < 0) {
    if (co.neg === 2) pushModal(bankWorryModal());
    else if (co.neg >= 5 && co.cash < -(R.ca * 0.4 + 25000)) pushModal(bankruptcyModal());
  }
  dirsMonth();
  return R;
}

// ---------- Concurrents et économie ----------
function rivalsMonth() {
  for (const k in S.rivals) {
    const r = S.rivals[k], R0 = RIVALS[k]; if (r.dead) continue;
    r.g = clamp(r.g + rnd(-0.0006, 0.0006), -0.006, 0.008);
    r.u = Math.max(5, r.u * (1 + r.g + rnd(-0.001, 0.001)));
    r.N = clamp(r.N + rnd(-0.4, 0.4) + (R0.N - r.N) * 0.02, 20, 99);
    const fv = rivalProfit(k) * 12 * 20 / (R0.sh * 1e6);   // valeur « juste » : 20 fois le bénéfice annuel
    r.sp = Math.max(1, r.sp * Math.exp(rnd(-0.045, 0.045) + r.g * 2 + (S.eco.conf - 1) * 0.02) + (fv - r.sp) * 0.03);
  }
}
const SHOCKS = [
  {k:'boeuf', t:'Le prix du bœuf flambe : +15 % en un mois. Les burgers vont piquer.', f:e => { e.commo += 0.12; }},
  {k:'huile', t:'Pénurie d’huile de friture : les fournisseurs rationnent les snacks.', f:e => { e.commo += 0.08; }},
  {k:'grippe', t:'Grippe aviaire : le poulet devient rare et hors de prix.', f:e => { e.commo += 0.09; }},
  {k:'crise', t:'Crise économique : les Français serrent la ceinture, la fréquentation baisse.', f:e => { e.conf -= 0.1; }},
  {k:'reprise', t:'Reprise économique : primes, moral au top, les Français se lâchent au resto.', f:e => { e.conf += 0.08; }},
  {k:'smic', t:'Le SMIC augmente de 3 % : les salaires grimpent, les prix aussi.', f:e => { e.infl *= 1.02; }},
  {k:'taux', t:'La banque centrale remonte ses taux : emprunter coûte plus cher.', f:e => { e.rate += 0.01; }},
  {k:'baisse', t:'La banque centrale baisse ses taux : c’est le moment d’emprunter.', f:e => { e.rate -= 0.01; }},
  {k:'recolte', t:'Récolte record de pommes de terre : les frites ne coûtent plus rien.', f:e => { e.commo -= 0.07; }}
];
function ecoMonth() {
  const e = S.eco;
  e.conf = clamp(e.conf + rnd(-0.012, 0.012) + (1 - e.conf) * 0.05, 0.78, 1.18);
  e.commo = clamp(e.commo + rnd(-0.015, 0.016) + (1 - e.commo) * 0.04, 0.75, 1.6);
  e.infl *= 1 + rnd(0.0005, 0.0032);
  e.rate = clamp(e.rate + rnd(-0.0008, 0.0008), 0.02, 0.09);
  if (e.shock && --e.shock.m <= 0) e.shock = null;
  if (!e.shock && chance(0.06)) {
    const sh = pick(SHOCKS); sh.f(e); e.conf = clamp(e.conf, 0.78, 1.18); e.commo = clamp(e.commo, 0.75, 1.6); e.rate = clamp(e.rate, 0.02, 0.09);
    e.shock = {k: sh.k, m: 4}; S.news = {d: dateStr(), t: sh.t, hot: true}; logm('📰 ' + sh.t);
  } else if (chance(0.55)) {
    S.news = {d: dateStr(), t: pick(NEWS_FLAVOR)};
  }
}

// ---------- Carrière ----------
function jobSalary() { const j = S.job; return RANKS[j.rank].s * S.eco.infl * (1 + (j.raise || 0)) * (ALLC[S.ctry || 'fr'].w || 1); }
function careerMonth() {
  const j = S.job;
  if (!j) {
    if (!(S.co && S.co.units.length) && S.crime.prison <= 0) {
      if ((S.flags.are || 0) > 0) { S.flags.are--; S.cash += S.flags.areAmt || 0; }
      else if (S.age >= 25 && S.cash < 3000) S.cash += Math.round(640 * S.eco.infl);
    }
    return;
  }
  if (S.crime.prison > 0) { pushModal(firedModal('Ton employeur a appris où tu étais. Tu es licencié.')); return; }
  j.months++; S.xp.months++;
  const sal = jobSalary(); S.cash += sal; ach('salaire1');
  S.skill = clamp(S.skill + 0.35 + (j.rank >= 4 ? 0.15 : 0), 0, 100);
  S.perf = clamp(S.perf + (50 - S.perf) * 0.08 + (S.skill - 30) * 0.03 - (S.stress > 70 ? 3 : 0) - (S.health < 40 ? 3 : 0) + rnd(-3, 3));
  if (j.rank >= 4 && S.m % 3 === 2) { const pr = Math.round(sal * 0.15 * clamp(S.perf / 60, 0.3, 1.6)); S.cash += pr; note('💶 Prime trimestrielle : ' + fmt(pr)); }
  const boss = PP(j.boss); if (boss) j.rel = clamp(j.rel + (50 - j.rel) * 0.03 + (S.perf - 55) * 0.04);
  const nx = nextRank(j);
  const fast = S.edu.done.bts || S.edu.done.ecole ? 0.7 : 1;
  if (nx && j.months >= Math.round(nx.min * fast) && S.skill >= nx.sk && S.perf >= 62 && j.rel >= 40 && (nx && (nx.l < 8 || S.rep >= 40)) && chance(0.2 + (S.perf - 62) / 120)) pushModal(promoModal());
  if (j.warn >= 3) pushModal(firedModal('Trois avertissements : la direction te montre la porte.'));
  if (j.rank >= 6 && j.months >= 6 && S.perf >= 66 && !S.flags.frOffer && chance(0.05)) { S.flags.frOffer = true; pushModal(franchiseOfferModal()); }
}
function eduMonth() {
  const c = S.edu.cur; if (!c) return;
  const E = EDU[c.k]; c.left--;
  S.skill = clamp(S.skill + E.sk / E.m, 0, 100); S.stress = clamp(S.stress + 2.5);
  if (E.p && E.monthly) { if (S.cash < 0) { S.edu.cur = null; note('🎓 Plus d’argent pour payer ta formation : tu arrêtes ' + E.n + '.'); return; } S.cash -= E.p / E.m; }
  if (c.left <= 0) { S.edu.done[c.k] = true; S.edu.cur = null; S.rep = clamp(S.rep + (E.rep || 0)); S.happy = clamp(S.happy + 8); note('🎓 Diplôme en poche : ' + E.n); logm('🎓 Tu valides : ' + E.n); }
}

// ---------- Vie perso ----------
function kidAge(k) { return Math.floor((S.t - k.t) / 12); }
function livingCost() {
  if (window.MEGA) return 0;
  const H = HOMES[S.home], C = CARS[S.car];
  const home = S.homeOwned ? H.buy * 0.0009 : H.r;
  const kids = sum(S.kids, k => kidAge(k) < 20 ? 420 : 0);
  const lux = sum(Object.keys(S.lux), k => S.lux[k] ? LUX[k].u : 0);
  return Math.round((home + C.u + 450 * (S.partner ? 0.75 : 1) + kids + lux + (S.crime.lawyer ? 3500 : 0)) * S.eco.infl);
}
function personalMonth() {
  const cost = livingCost(); S.cash -= cost;
  S.inv.livret *= 1.0025;
  S.inv.etf *= Math.exp(rnd(-0.055, 0.062) + 0.002);
  S.inv.crypto *= Math.exp(rnd(-0.27, 0.29));
  const H = HOMES[S.home];
  const units = S.co ? S.co.units.length : 0;
  const load = S.job ? 3 + S.job.rank * 0.6 : units ? 4 + Math.sqrt(units) * 1.2 + (S.co && S.co.cash < 0 ? 6 : 0) : 1;
  S.stress = clamp(S.stress + load - (S.stress - 18) * 0.14 - (S.partner ? 1.5 : 0) - H.h * 0.3 + (S.cash < 0 ? 4 : 0) + (S.crime.prison > 0 ? 6 : 0) + (S.heat > 60 ? 2 : 0));
  const lux = sum(Object.keys(S.lux), k => S.lux[k] ? LUX[k].r : 0);
  const ht = 46 + H.h * 3 + CARS[S.car].r * 0.8 + (S.partner ? 10 : 0) + (S.married ? 3 : 0) + Math.min(9, S.kids.length * 3) + Math.min(10, lux * 0.5) -
    (S.stress > 70 ? 10 : 0) - (S.cash < 0 ? 8 : 0) - (S.home === 'parents' && S.age > 23 ? 6 : 0) - (S.crime.prison > 0 ? 20 : 0) - S.addict * 0.15;
  S.happy = clamp(S.happy + (ht - S.happy) * 0.15 + rnd(-1.5, 1.5));
  S.health = clamp(S.health - 0.1 - Math.max(0, S.age - 45) * 0.025 - (S.stress > 75 ? 0.45 : 0) - S.addict * 0.02 + (S.happy > 70 ? 0.15 : 0) + (S.health < 55 && S.age < 50 ? 0.3 : 0));
  if (S.addict > 0) { S.addict = clamp(S.addict - 1.2); if (S.addict > 40 && chance(0.15)) { const loss = Math.round(Math.max(300, S.cash * 0.05)); S.cash -= loss; note('🎰 Ton addiction au jeu t’a encore coûté ' + fmt(loss)); } }
  const nw = netWorth();
  S.rep = clamp(S.rep + ((8 + 7 * Math.log10(1 + Math.max(0, nw) / 10000)) - S.rep) * 0.02);
  if (S.co && S.co.units.length) S.skill = clamp(S.skill + 0.3, 0, 100);
  if (S.crime.lawyer && S.cash < 0) { S.crime.lawyer = false; note('⚖️ Ton avocat te lâche : tu ne peux plus le payer.'); }
  if (S.health < 22 && S.crime.prison <= 0 && S.t - (S.flags.hosp || -99) > 6) { S.flags.hosp = S.t; pushModal(hospitalModal()); }
  if (S.partner) { const p = PP(S.partner); if (p) { p.rel = clamp(p.rel - 1.2 - (S.stress > 70 ? 1.5 : 0) - (S.crime.prison > 0 ? 4 : 0)); if (p.rel < 12 && chance(0.25)) pushModal(breakupModal()); } }
  if (S.cash < -3000) { S.flags.debtM = (S.flags.debtM || 0) + 1; if (S.flags.debtM >= 3) { S.flags.debtM = 0; pushModal(bailiffModal()); } } else S.flags.debtM = 0;
  // fin de vie
  if (S.health <= 0) pushModal(deathModal('Ta santé a lâché.'));
  else if (S.age >= 68 && chance(0.0012 * Math.pow(S.age - 66, 1.6))) pushModal(deathModal('Tu t’éteins paisiblement.'));
}
function crimeMonth() {
  const c = S.crime;
  if (c.prison > 0) { c.prison--; if (c.prison === 0) { note('🔓 Tu sors de prison. L’air libre, enfin.'); logm('🔓 Sortie de prison.'); } }
  let dh = -1.5 - (c.lawyer ? 1 : 0);
  if (S.co && S.co.units.length) dh += c.black * 15 + c.noire * 25 + (c.cut ? 2 : 0) + (c.mafia ? 5 : 0);
  if (c.fake > 0) c.fake--;
  S.heat = clamp(S.heat + dh);
  if (c.mafia && S.co && S.co.units.length) { const g = Math.round(6000 * Math.sqrt(S.co.units.length) * S.eco.infl); S.cash += g; }
  if (S.heat > 15 && c.prison <= 0 && chance(S.heat / 100 * 0.2)) pushModal(controlModal());
}

// ---------- Fin d'année ----------
function yearly() {
  S.age++;
  for (const k of S.kids) k.age = kidAge(k);
  const nw = netWorth(), d = nw - (S.yearStart || 0);
  S.yearStart = nw;
  if (S.t >= 6) pushModal(yearModal(d));
  if (S.job) { S.job.raise = (S.job.raise || 0) + (S.perf > 65 ? 0.03 : S.perf > 50 ? 0.015 : 0); }
}
function checkAch() {
  const n = networkUnits(), nw = netWorth();
  if (S.co) { const k = S.co.units.length; if (k >= 1) ach('boss'); if (k >= 5) ach('r5'); if (k >= 20) ach('r20'); }
  if (n >= 100) ach('r100'); if (n >= 1000) ach('r1000');
  if (nw >= 1e6) ach('m1'); if (nw >= 1e8) ach('m100'); if (nw >= 1e9) ach('b1');
  if (S.co && S.co.units.some(u => u.R >= 4.6)) ach('note45');
  if (S.partner) ach('love'); if (S.married) ach('mariage'); if (S.kids.length) ach('parent');
  if (S.homeOwned) ach('proprio'); if (S.lux.yacht) ach('yacht');
}

// ---------- Le bouton « Mois suivant » ----------
function nextMonth() {
  if (!S || S.over || Q.length) return null;
  const nw0 = netWorth(), cash0 = S.cash, co0 = S.co ? S.co.cash : 0;
  S.t++; S.m++; if (S.m > 11) { S.m = 0; S.y++; }
  ecoMonth(); rivalsMonth();
  const R = companyMonth();
  careerMonth(); eduMonth(); personalMonth(); crimeMonth(); milieuMonth(); peopleMonth(); mapMonth();
  if (S.m === 0) yearly();
  if (!S.over && !Q.some(m => m.big)) monthEvents();
  checkAch();
  if (!S.crime.gris && (S.t >= 3 || S.heat > 0)) { S.crime.gris = true; note('🕶️ Nouvel onglet : Magouilles. À tes risques et périls…'); }
  S.used = {};
  const nw = netWorth(); S.hist.nw.push(Math.round(nw)); if (S.hist.nw.length > 480) S.hist.nw.shift();
  S.last = {dNW: Math.round(nw - nw0), dCash: Math.round(S.cash - cash0), dCo: S.co ? Math.round(S.co.cash - co0) : 0, co: R};
  save();
  return S.last;
}
