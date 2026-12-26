'use strict';
// ===================== LA CARTE : conquérir le pays ville par ville =====================
const MKTC = 60000;   // clients de fast-food par mois dans une ville « de taille 1 »
const MAPH = {ninkasi: {lyon: 6, grenoble: 3, valence: 2}, kwik: {lille: 1.9, lehavre: 1.6}, burgerkong: {marseille: 1.5, nice: 1.5}};
const MLAB = {clermont: [-13, 4, 'end'], lyon: [0, -15], grenoble: [14, 4, 'start'], valence: [-14, 5, 'end'], marseille: [4, 21], montpellier: [-2, 20, 'end'], nantes: [-13, 5, 'end'], nice: [2, -14], lehavre: [-4, -13], strasbourg: [-4, 21], casablanca: [-13, 5, 'end'], rabat: [2, -14], lausanne: [14, 4, 'start'], geneve: [6, 21], osaka: [-4, 22], kyoto: [-13, 2, 'end'], tokyo: [14, 5, 'start'], miami: [-13, 5, 'end'], naples: [13, 4, 'start'], barcelone: [-2, -14], newyork: [-6, 21], birmingham: [-13, 5, 'end']};
const MSHORT = {clermont: 'Clermont'};
const MPAL = [[1, 'Un pied à terre', 0], [4, 'Baron régional', 2], [8, 'La moitié du pays', 4], [12, 'Le pays te regarde', 5], [16, 'Roi de France', 8]];
function mapS() { if (!S.map) S.map = {atk: {}, camp: {}, hit: {}, lead: {}, la: null, t: null, pal: 0}; return S.map; }
const mapRivals = ct => chainsOf(ct).concat(ct === 'fr' ? [] : GLOBAL_CHAINS).filter(k => ['burger', 'smash'].includes(RIVALS[k].cc) && S.rivals[k] && !S.rivals[k].dead);
const myCol = () => S.co && S.co.brand ? S.co.brand.c1 : S.co && S.co.units.length ? RIVALS[S.co.units[0].br].c1 : '#d8352a';
// qui tient la ville, et combien il te manque
function cityInfo(c) {
  const C = CITIES[c], ct = C.k, M = mapS(), market = C.p * MKTC, U = S.co ? S.co.units.filter(u => u.city === c) : [];
  let cl = 0; for (const u of U) if (!(u.build > 0) && !(u.closed > 0)) { let v = 0; if (u.last && !u.last.build) v = u.last.served || 0; else try { v = calcUnit(u).served; } catch (e) {} cl += v; }
  let fr = 0; if (S.co && S.co.brand) { const n = ((S.co.brand.ctry || 'fr') === ct && S.co.fr ? S.co.fr.u : 0) + (S.co.intl[ct] ? S.co.intl[ct].u : 0); if (n) fr = n * 4200 * C.p / sum(citiesOf(ct), k => CITIES[k].p); }
  let me = cl + fr > 0 ? clamp((cl + fr) / market + (M.camp[c] > S.t ? 0.05 : 0) - (M.hit[c] > S.t ? 0.05 : 0) - (M.atk[c] ? 0.06 : 0), 0.01, 0.92) : 0;
  let L = mapRivals(ct).map(k => ({k, w: Math.pow(Math.max(1, S.rivals[k].u), 0.5) * (0.4 + 1.2 * (hsh(k + ':' + c) % 1000) / 1000) * ((MAPH[k] || {})[c] || 1) * (M.atk[c] && M.atk[c].k === k ? 1.35 : 1)}));
  const W = sum(L, x => x.w) + 75; let sub = 0; for (const x of L) { x.s = (1 - me) * x.w / W; if (S.co && S.co.subs[x.k]) { sub += x.s; x.sub = 1; } }
  me += sub; L = L.filter(x => !x.sub).sort((a, b) => b.s - a.s); const top = L[0], r = top ? top.w / W : 0;
  return {c, ct, market, U, cl: cl + fr, me, L, top, mine: me > 0 && (!top || me >= top.s), need: top ? Math.max(0, Math.ceil((r / (1 + r) - me) * market / 100) * 100) : 0};
}
// l'effet sur tes restos : une ville à toi remplit mieux, une ville attaquée se vide
function cityMod(c) { const M = S.map; if (!M || S.story) return 1; return (M.lead[c] ? 1.05 : 1) * (M.atk[c] ? 0.92 : 1) * (M.camp[c] > S.t ? 1.07 : 1); }
const citiesMine = ct => citiesOf(ct).filter(c => mapS().lead[c]).length;
const mapBadge = () => S.map && !S.story ? Object.keys(S.map.atk).length : 0;

// ---------- Dessin ----------
const CELLS = {};
// partage le pays en zones : chaque point va à la ville la plus proche
function cells(ct) {
  if (CELLS[ct]) return CELLS[ct]; const g = GEO[ct], K = Object.keys(g.c), out = {};
  for (const a of K) {
    let P = [[0, 0], [360, 0], [360, g.h], [0, g.h]]; const [ax, ay] = g.c[a];
    for (const b of K) {
      if (a === b) continue; const [bx, by] = g.c[b], mx = (ax + bx) / 2, my = (ay + by) / 2, side = p => (p[0] - mx) * (bx - ax) + (p[1] - my) * (by - ay), R = [];
      for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], sp = side(p), sq = side(q); if (sp <= 0) R.push(p); if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) { const t = sp / (sp - sq); R.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }
      P = R;
    }
    out[a] = P.map(p => Math.round(p[0] * 10) / 10 + ',' + Math.round(p[1] * 10) / 10).join(' ');
  }
  return CELLS[ct] = out;
}
function mapSvg(ct, act) {
  const g = GEO[ct], Z = cells(ct), M = mapS(), my = myCol(), id = 'gc' + ct + act; let z = '', d = '';
  for (const c in g.c) {
    const i = cityInfo(c), [x, y] = g.c[c], n = i.U.length, col = i.mine ? my : i.top ? RIVALS[i.top.k].c1 : '#998877', wk = n && i.U.every(u => u.build > 0), at = M.atk[c], [lx, ly, an] = MLAB[c] || [0, n ? -15 : -10], hot = `data-a="${act}" data-k="${c}"`;
    z += `<polygon ${hot} role="button" aria-label="${esc(CITIES[c].n)}${i.mine ? ', à toi' : ''}" points="${Z[c]}" fill="${col}" fill-opacity="${i.mine ? 0.92 : 0.26}" stroke="#fff" stroke-width="1.6"/>`;
    d += `<g ${hot}>` + (at ? `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#d8352a" stroke-width="2.5" stroke-dasharray="5 4" class="atk"/>` : '') +
      (n ? `<circle cx="${x}" cy="${y}" r="10.5" fill="${i.mine ? '#fff' : my}" stroke="${i.mine ? my : '#fff'}" stroke-width="2.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${wk ? 10 : 12}" font-weight="800" fill="${i.mine ? '#2a1610' : '#fff'}">${wk ? '🏗️' : n}</text>` : `<circle cx="${x}" cy="${y}" r="4.2" fill="${i.mine ? my : '#fff'}" stroke="${i.mine ? '#fff' : col}" stroke-width="2.4"/>`) +
      `<text x="${x + lx}" y="${y + ly + (n || !(MLAB[c]) ? 0 : ly < 0 && Math.abs(lx) < 8 ? 4 : 0)}" text-anchor="${an || 'middle'}" font-size="10.5" font-weight="700" fill="#33231b" stroke="#fff" stroke-width="2.8" paint-order="stroke" stroke-linejoin="round">${esc(MSHORT[c] || CITIES[c].n)}</text>` + (at ? `<text x="${x - 27}" y="${y - 7}" font-size="15">⚔️</text>` : '') + '</g>';
  }
  return `<svg class="tapm" viewBox="0 0 360 ${g.h}" role="group" aria-label="Carte : ${esc(ALLC[ct].n)}"><defs><clipPath id="${id}"><path d="${g.d}"/></clipPath></defs><path d="${g.d}" fill="#f6ead3" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#${id})">${z}</g><path d="${g.d}" fill="none" stroke="#8a6f5c" stroke-width="1.6" stroke-linejoin="round" pointer-events="none"/>${d}</svg>`;
}
function mapLeg(ct, n) {
  const cnt = {}; for (const c of citiesOf(ct)) { const i = cityInfo(c); if (!i.mine && i.top) cnt[i.top.k] = (cnt[i.top.k] || 0) + 1; }
  return `<div class="mleg"><span><i style="background:${myCol()}"></i>Toi : <b>${n}</b></span>` + Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 4).map(k => `<span><i style="background:${RIVALS[k].c1};opacity:.45"></i>${esc(RIVALS[k].n)} : <b>${cnt[k]}</b></span>`).join('') + '</div>';
}
function mapCard(ct) {
  const K = citiesOf(ct), n = K.filter(c => cityInfo(c).mine).length, M = mapS(), T = ct === 'fr' ? 'La carte de France' : 'La carte : ' + ALLC[ct].n;
  let t = ''; const A = K.filter(c => M.atk[c]);
  if (!S.co || !S.co.units.length) t = '<p class="mut sm">Pour l’instant, tout est aux autres. Touche une ville pour voir qui la tient.</p>';
  else if (n >= K.length) t = `<p>👑 <b>${esc(ALLC[ct].n)} est entièrement à toi.</b> Il ne reste plus qu’à tenir.</p>`;
  else if (ct === 'fr') { const p = MPAL.find(x => x[0] > n); t = `<p class="mut sm">Touche une ville pour l’attaquer. Tu en as <b>${n} sur ${K.length}</b>. Prochain palier : <b>${p[0]}</b>, « ${esc(p[1])} »${p[2] && S.co.brand ? ` (+${p[2]} de notoriété)` : ''}. Une ville à toi remplit mieux tes restos : +5 % de clients.</p>`; }
  else t = '<p class="mut sm">Touche une ville pour l’attaquer. Une ville à toi remplit mieux tes restos : +5 % de clients.</p>';
  return card('🗺️ ' + T, `<div class="mapw">${mapSvg(ct, 'city')}</div>${mapLeg(ct, n)}${t}` + A.map(c => `<button class="alert bad" data-a="city" data-k="${c}">⚔️ ${esc(RIVALS[M.atk[c].k].n)} attaque ${esc(CITIES[c].n)}, encore ${M.atk[c].t} mois<span>›</span></button>`).join(''));
}

// ---------- La fiche d'une ville ----------
const campCost = c => Math.round(6000 * CITIES[c].p * S.eco.infl / 100) * 100;
function cityModal(c) {
  const i = cityInfo(c), C = CITIES[c], M = mapS(), pc = v => Math.round(v * 100), at = M.atk[c], has = S.co && S.co.units.length;
  const rows = [{n: S.co && S.co.brand ? S.co.brand.name : 'Toi', s: i.me, me: 1, c: myCol()}].concat(i.L.slice(0, 4).map(x => ({n: RIVALS[x.k].n, s: x.s, c: RIVALS[x.k].c1}))).filter(x => x.s > 0 || x.me).sort((a, b) => b.s - a.s), mx = Math.max(0.01, ...rows.map(r => r.s));
  const bar = rows.map(r => `<div class="cb ${r.me ? 'me' : ''}"><span>${esc(r.n)}</span><i><b style="width:${Math.max(2, r.s / mx * 100)}%;background:${r.c}"></b></i><em>${pc(r.s)} %</em></div>`).join('');
  const st = i.mine ? `<p class="good"><b>👑 ${esc(C.n)} est à toi.</b> Tes restos y gagnent 5 % de clients.</p>` : i.top ? `<p><b>${esc(RIVALS[i.top.k].n)}</b> tient la ville.${has || i.me > 0 ? ` Il te manque environ <b>${nb(i.need)} clients</b> par mois pour passer devant.` : ''}</p>` : '';
  const ch = [], okC = S.co && openCountries().includes(i.ct);
  if (at) ch.push({l: '⚔️ Riposter', s: RIVALS[at.k].n + ' attaque encore ' + at.t + ' mois', f: () => atkModal(c)});
  ch.push({l: '🏗️ Ouvrir un resto ici', s: `Clientèle ${'●'.repeat(Math.max(1, Math.round(C.p * 2.5)))} · loyers ${'€'.repeat(Math.max(1, Math.round(C.r * 2)))}`, dis: !S.co ? 'Lance d’abord ton business' : !okC ? 'Ta boîte n’est pas encore dans ce pays' : JAILED() ? 'Impossible depuis ta cellule' : false, f: () => { W.o = {ctry: i.ct, city: c, fix: true}; return openStep1(false); }});
  if (has && i.me > 0) ch.push({l: '📣 Campagne dans toute la ville', s: M.camp[c] > S.t ? 'En cours, encore ' + (M.camp[c] - S.t) + ' mois' : fmt(campCost(c)) + ' · 6 mois', dis: M.camp[c] > S.t ? 'Déjà en cours' : S.co.cash < campCost(c) ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= campCost(c); M.camp[c] = S.t + 6; for (const u of i.U) u.fame = clamp((u.fame || 0) + 3, 0, 35); mapLeads(); return '📣 Ton nom est sur tous les bus de ' + C.n + '. Même sur un camion-poubelle.'; }});
  return {e: '📍', cat: 'resto', title: C.n, text: st + `<div class="cbs">${bar}</div><p class="mut sm">Part des clients de fast-food de la ville. Marché : ${nb(Math.round(i.market / 1000) * 1000)} clients par mois.</p>` + (i.U.length ? `<h4>Tes restos ici</h4><div class="ulist">${i.U.map(unitCardHtml).join('')}</div>` : ''), choices: ch.concat([{l: 'Fermer'}])};
}

// ---------- Les rivaux contre-attaquent ----------
const ATKT = ['Affiches partout, menus à moitié prix, et un gars déguisé en frite devant ta porte. C’est la guerre.', 'Trois mois de promos, juste en face de chez toi. Ils ont même débauché ton ancien livreur.', 'Ils ont collé leur logo sur le tramway. Tout le tramway. Même le conducteur porte une casquette.', 'Ils offrent un burger à chaque nouveau-né de la ville. Les parents sont émus. Toi, moins.'];
function atkEnd(c, win) { const M = mapS(); delete M.atk[c]; if (win) { M.camp[c] = Math.max(M.camp[c] || 0, S.t + 4); S.flags.siege = (S.flags.siege || 0) + 1; ach('siege'); } else M.hit[c] = S.t + 5; mapLeads(); }
function atkModal(c) {
  const M = mapS(), a = M.atk[c]; if (!a) return cityModal(c); const n = RIVALS[a.k].n, C = CITIES[c].n, U = S.co ? S.co.units.filter(u => u.city === c && !(u.build > 0) && !(u.closed > 0)) : [], cost = Math.round(campCost(c) * 1.5 / 100) * 100, u = U[0], R = U.length ? avg(U.map(x => x.R)) : 3;
  if (a.tx == null) a.tx = ri(0, ATKT.length - 1); const tried = a.try === S.t ? 'Tu as déjà tenté ça ce mois-ci' : false;
  return {e: '⚔️', cat: 'resto', title: n + ' attaque ' + C, text: `<p>${ATKT[a.tx]}</p><p class="mut sm">Tant que ça dure, tes restos de ${esc(C)} perdent 8 % de clients.</p>`, choices: [
    {l: 'Riposter avec une grosse promo', s: fmt(cost), dis: S.co.cash < cost ? 'Trésorerie insuffisante' : tried, f: () => { a.try = S.t; S.co.cash -= cost; if (chance(0.78)) { atkEnd(c, true); return 'Leur file s’est vidée dans la tienne. ' + n + ' remballe ses affiches.'; } return 'Ça n’a pas suffi. Leur frite géante danse encore devant chez toi.'; }},
    ...(u && !(u.rs && u.rs.srv && u.rs.srv.t === S.t) ? [{l: '🔥 Gagner la bataille au comptoir', s: 'Une journée en direct, courte ou longue : il faut 60 sur 100', f: () => { visit(u); M.duel = {c, u: u.id}; setTimeout(() => { if (S && S.co && !GM && !DY && unitById(u.id)) svcOpen(u.id); }, 80); return null; }}] : []),
    {l: 'Compter sur tes habitués', s: 'Gratuit · ta note : ' + NF1.format(R) + '/5', dis: tried, f: () => { a.try = S.t; if (chance(clamp((R - 2.9) / 1.9, 0.08, 0.85))) { atkEnd(c, true); return 'Tes habitués ont lancé une pétition. Et mangé deux fois plus. ' + n + ' a compris.'; } return 'Ils t’aiment bien. Mais moitié prix, c’est moitié prix.'; }},
    {l: 'Laisser passer l’orage', s: 'Encore ' + a.t + ' mois'}]};
}
// après un coup de feu joué dans la ville attaquée
function mapDuel(u, s) { const M = S.map, d = M && M.duel; if (!d) return; M.duel = null; if (!u || d.u !== u.id || !M.atk[d.c]) return; const n = RIVALS[M.atk[d.c].k].n; if (s >= 60) { atkEnd(d.c, true); note('⚔️ ' + n + ' bat en retraite : ' + CITIES[d.c].n + ' a choisi son camp.'); } else note('⚔️ Pas assez pour impressionner ' + CITIES[d.c].n + '. ' + n + ' tient bon.'); }
function mapLeads() {
  const M = mapS(), was = M.lead, now = {}, L = S.co ? Object.keys(CITIES).filter(c => was[c] || S.co.units.some(u => u.city === c) || (S.co.brand && ((S.co.brand.ctry || 'fr') === CITIES[c].k ? S.co.fr && S.co.fr.u : S.co.intl[CITIES[c].k])) || Object.keys(S.co.subs).length) : [];
  for (const c of L) if (GEO[CITIES[c].k] && cityInfo(c).mine) now[c] = 1; M.lead = now; return [was, now];
}
function mapMonth() {
  if (S.story || JAILED()) return; const M = mapS(); if (!S.co) { M.lead = {}; M.atk = {}; return; }
  const neu = M.t == null; M.t = S.t; M.duel = null;
  for (const c in M.atk) { const a = M.atk[c]; if (S.rivals[a.k].dead || !S.co.units.some(u => u.city === c)) { delete M.atk[c]; continue; } if (--a.t <= 0) { atkEnd(c, false); note('⚔️ ' + RIVALS[a.k].n + ' a fini son offensive à ' + CITIES[c].n + '. Ça a laissé des traces.'); } }
  const [was, now] = mapLeads();
  if (!neu) {
    for (const c in now) if (!was[c]) { note('🗺️ ' + CITIES[c].n + ' est à toi !'); logm('🗺️ Tu domines ' + CITIES[c].n); S.happy = clamp(S.happy + 2); }
    for (const c in was) if (!now[c]) { const t = cityInfo(c).top; note('🗺️ ' + (t ? RIVALS[t.k].n : 'Un rival') + ' reprend ' + CITIES[c].n + '.'); logm('🗺️ Tu perds ' + CITIES[c].n); }
  }
  const n = citiesMine('fr'); for (let i = M.pal; i < MPAL.length; i++) if (n >= MPAL[i][0]) { M.pal = i + 1; if (i > 0 || !neu) note('🏰 Palier de conquête : « ' + MPAL[i][1] + ' »'); if (S.co.brand) S.co.brand.N = clamp(S.co.brand.N + MPAL[i][2], 0, 99); if (i === 0) ach('ville1'); if (i === 2) ach('ville8'); if (i === 4) { ach('ville16'); pushModal({e: '👑', cat: 'resto', title: 'Roi de France', text: '<p>Seize villes. Seize sur seize. De Lille à Nice, on mange chez toi.</p><p>Quelqu’un a proposé de changer le drapeau. Tu as dit non. Après réflexion.</p>', choices: [{l: 'Savourer', f: () => ok('Tu regardes la carte. Elle te regarde. Elle est belle.', {happy: 15, rep: 10})}]}); } }
  const L = Object.keys(now).filter(c => !M.atk[c] && !(M.hit[c] > S.t) && !(M.camp[c] > S.t) && S.co.units.some(u => u.city === c && !(u.build > 0)));
  if (L.length && !Q.some(m => m.big) && Object.keys(M.atk).length < 2 && S.t - (M.la == null ? -9 : M.la) >= 6 && chance(Math.min(0.3, 0.07 + 0.025 * L.length))) { const c = pick(L), R = cityInfo(c).L.slice(0, 3); if (R.length) { M.atk[c] = {k: pick(R).k, t: 4}; M.la = S.t; pushModal(Object.assign(atkModal(c), {id: 'm_atk'})); } }
}
const MAP_H = {city: d => open1(cityModal(d.k)), mcity: d => { if (!W.o) return; W.o.city = d.k; Q[0] = openStep4(); refreshModal(); const sh = $('#modal .sheet'); if (sh) sh.scrollTop = 0; }};
