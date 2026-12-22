'use strict';
// ===================== LE MODE HISTOIRE : chapitres, mois, soirées, indices, accueil =====================
const BARON = {n: 'Noblesse Burger', cc: 'burger', ctry: 'fr', u: 212, N: 72, Q: 48, P: 1, c1: '#1d2a4a', c2: '#e6c15a', sp: 34, sh: 9, fr: {ap: 9e9, fee: 0, k: ['resto'], roy: 0.09}};
// la chaîne inventée n'existe que pendant l'histoire : la partie normale ne la voit jamais
function sgSync() {
  brSync(S);
  if (S && S.story) { RIVALS.baron = BARON; if (!S.rivals.baron) S.rivals.baron = {u: 212, N: 72, Q: 48, P: 1, sp: 34, g: 0, dead: false}; }
  else { if (RIVALS.baron) delete RIVALS.baron; if (S && S.rivals && S.rivals.baron) delete S.rivals.baron; }
}
const SGP = {
  jacky: {trait: 'raleur', hob: 'moto', sit: 'reconv', dream: 'cdi', sk: {grill: 84, frites: 72, montage: 68, caisse: 14, salle: 38, drive: 20}},
  sami: {trait: 'tchatche', hob: 'foot', sit: 'darons', dream: 'riche', sk: {grill: 34, frites: 46, montage: 44, caisse: 66, salle: 42, drive: 70}},
  lila: {trait: 'perfect', hob: 'echecs', sit: 'etud', dream: 'etudes', sk: {grill: 28, frites: 44, montage: 62, caisse: 72, salle: 60, drive: 40}},
  daron: {trait: 'comique', hob: 'cuisine', sit: 'neuf', dream: 'scene', sk: {grill: 78, frites: 74, montage: 86, caisse: 80, salle: 40, drive: 30}},
  bruno: {trait: 'timide', hob: 'cuisine', sit: 'darons', dream: 'resto', sk: {grill: 40, frites: 58, montage: 74, caisse: 18, salle: 66, drive: 20}},
  moussa: {trait: 'ancien', hob: 'echecs', sit: 'double', dream: 'maison', sk: {grill: 52, frites: 56, montage: 58, caisse: 44, salle: 92, drive: 40}},
  kevin: {trait: 'ambi', hob: 'muscu', sit: 'coloc', dream: 'chef', sk: {grill: 40, frites: 42, montage: 46, caisse: 60, salle: 20, drive: 40}}
};
function stCrew(k, role, u) {
  const c = CAST[k], d = SGP[k], st = S.story, id = 'st_' + k; delete S.ppl[id];
  const p = mkPerson(role, {n: k === 'daron' ? 'Dany ' + S.sur : c.n, g: c.g, age: c.age, trait: d.trait, unit: u ? u.id : null}); delete S.ppl[p.id]; p.id = id; p.st = k; p.fx = castP(k).fx; S.ppl[id] = p; vivify(p);
  p.hob = d.hob; p.sit = d.sit; p.dream = d.dream; p.sk = Object.assign({}, (st.sk || {})[k] || d.sk); p.rel = p.r0 = st.val[k] == null ? 40 : st.val[k]; p.mood = 62; p.nrj = 80; p.loyal = 90; p.warn = 0; p.fl = {}; p.story = {k: null, s: 0, at: 1e9}; p.know = {tr: 1, hob: 1, sit: 1, dream: 1};
  return p;
}
// la relation dans la fiche et dans l'histoire, c'est la même chose
function sgRel() { const st = S.story; if (!st) return; for (const id in S.ppl) { const p = S.ppl[id]; if (!p.st) continue; if (st.val[p.st] == null) { p.r0 = p.rel; continue; } const d = (p.rel == null ? 50 : p.rel) - (p.r0 == null ? p.rel : p.r0); st.val[p.st] = clamp(st.val[p.st] + d * 0.5); p.rel = p.r0 = st.val[p.st]; } }
function sgWipe() { const st = S.story; sgRel(); st.sk = st.sk || {}; for (const id in S.ppl) { const p = S.ppl[id]; if (p.st && p.sk) st.sk[p.st] = p.sk; delete S.ppl[id]; } S.job = null; S.co = null; S.chat = {}; S.rv = null; S.tu = null; S.used = {}; }

// ---------- Les lieux de l'histoire ----------
function sgPlace(o) {
  S.co = newCompany(); S.co.pay = 0; S.co.cash = o.cash || 0; S.co.brand = mkBrand(o.name, 'burger', o.color || 'rouge'); S.co.brand.N = o.N;
  const u = mkUnit(o.kind, 'lyon', o.loc, 'own'); Object.assign(u, {clean: o.clean, eq: o.eq, R: o.R, morale: o.mor || 55, rk: o.rk || 1, xc: o.xc || 0, live: 1, plan: 'equi', no: 1, inv: o.inv || u.inv, fame: o.fame || 0}); S.co.units.push(u);
  for (const k of o.crew) stCrew(k, 'crew', u); knit(teamOf(u)); u.posts = autoPosts(postsOf(u), teamOf(u)); visit(u); u.rs.face = null; u.rs.faceWin = 9e6; autoCrew(u); S.rv = u.id; return u;
}
// ce que le texte peut déclencher
const SGNO = ['cheveux', 'vente'];
const SGDO = {
  due: n => { S.story.due = +n; },
  vol: () => { const st = S.story, c = S.co ? Math.max(0, Math.round(S.co.cash)) : 0; sgWipe(); S.cash = Math.round(c * 0.6) + 300; st.due = 0; },
  job: () => { const b = stCrew('kevin', 'boss'); b.rel = 34; S.job = {ch: 'baron', rank: 0, months: 0, raise: 0, warn: 0, rel: 34, boss: b.id, mates: [stCrew('moussa', 'mate').id], post: 'salle'}; S.perf = 48; S.skill = Math.max(S.skill, 26); jobInit(); },
  vire: () => { sgWipe(); },
  nom: () => sgName('truck', 'Comment on l’appelle ?', 'Peint à la main, en grosses lettres, juste au-dessus du pingouin.', ['Le Cornichon Volant', 'La Revanche', 'Pingouin Burger']),
  truck: () => { const st = S.story, c = Math.max(600, Math.round(S.cash)); sgWipe(); S.cash = 0; sgPlace({kind: 'truck', loc: 'centre', name: st.truck || 'Le Cornichon Volant', color: 'orange', N: 34, clean: 72, eq: 66, R: 3.5, cash: c, xc: 5600, inv: 18000, crew: ['jacky', 'sami', 'lila']}); st.due = 1500; },
  nomresto: () => sgName('rest', 'Le nom du resto', 'Le nom « Chez Dany » appartient à Baron, devant la loi. Il t’en faut un autre.', ['La Table 1', 'Chez Pas Dany', 'Chez ' + S.name]),
  resto: loc => { const st = S.story, c = Math.round(clamp((S.co ? S.co.cash : S.cash) * 0.42, 6000, 16000)), N = S.co && S.co.brand ? S.co.brand.N : 40, L = {face: ['etud', 0.8, 25000], vieux: ['centre', 1, 20000], tour: ['gare', 0.9, 28500]}[loc] || ['etud', 0.8, 25000]; sgWipe(); const u = sgPlace({kind: 'resto', loc: L[0], name: st.rest || 'La Table 1', color: 'noir', N: Math.max(38, N), clean: 82, eq: 84, R: 3.7, cash: c, rk: L[1], xc: L[2], inv: 60000, fame: 6, crew: ['jacky', 'sami', 'lila', 'daron'].concat(st.f.brunochef ? ['bruno'] : [])}); st.loc = loc; st.due = 3000; if (st.f.banque) addLoan(40000, 'Prêt travaux', 84); u.rs.face = {k: 'baron', n: 'Noblesse Burger', e: '🏪', pid: null, pow: loc === 'face' ? 72 : 60, price: -1, q: 46, spy: 0, t: S.t}; },
  bruno: () => { const u = sgU(); if (u && u.kind === 'resto' && !PP('st_bruno')) { stCrew('bruno', 'crew', u); knit(teamOf(u)); } },
  solde: () => { const st = S.story; if (S.co) S.co.cash = Math.max(0, S.co.cash - st.debt); st.debt = 0; st.due = 0; },
  voix: () => { const { f, val: v } = S.story; if (v.perrin >= 76) f.vperrin = 1; if (v.moussa >= 70 || (f.invite && v.moussa >= 62)) f.vsal = 1; if (S.story.debt <= 0 && v.mario >= 50) f.vmario = 1; },
  compte: () => { const f = S.story.f; if (f.xbon) { if (!f.vpub) f.vpub = 1; else if (!f.vfonds) f.vfonds = 1; } if (sgPour() > 41) f.gagneag = 1; },
  janvier: () => { S.m = 0; S.y = 2028; },
  fin: k => { const st = S.story; st.end = k; st.f[k] = 1; sgEndSave(k); }
};
// choisir un nom au milieu d'une scène
function sgName(k, t, d, ideas) {
  const st = S.story; st[k] = st[k] || ideas[0]; if (typeof ST === 'undefined' || !ST) return null;
  const o = document.createElement('div'); o.className = 'sovr nm'; o.innerHTML = `<h3>${esc(t)}</h3><p>${esc(d)}</p><input id="sgnm" type="text" maxlength="22" value="${esc(ideas[0])}" autocomplete="off">${`<div class="sgid">${ideas.map(x => `<button data-n="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}<button class="bigb" data-n="">C’est le bon</button>`; scEl().appendChild(o); typo(o);
  o.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const i = gid('sgnm'); if (b.dataset.n) { i.value = b.dataset.n; return; } st[k] = i.value.trim().slice(0, 22) || ideas[0]; o.remove(); ST.bg = ''; scNext(); }); return 'wait';
}

// ---------- Où on en est ----------
const sgCh = () => S.story && SGCH[S.story.ch], sgBeat = () => { const c = sgCh(); return (c && c.b[S.story.b]) || null; };
const CPK = 'empire-fastfood-story-cp-', ENDK = 'empire-fastfood-story-ends';
function sgEnds() { try { return JSON.parse(localStorage.getItem(ENDK) || '[]'); } catch (e) { return []; } }
function sgEndSave(k) { const L = sgEnds(); if (!L.includes(k)) L.push(k); try { localStorage.setItem(ENDK, JSON.stringify(L)); } catch (e) {} }
function sgNew(o) {
  baseState({ctry: 'fr', name: o.name || 'Alex', sur: o.sur || 'Moreau', start: 'story'}); S.look = +(o.look || 0); S.age = 24; S.cash = 400; S.skill = 22; S.home = 'studio'; S.flags.maj3 = S.flags.maj4 = S.flags.maj5 = S.flags.maj6 = 1; S.news = null;
  S.story = {v: 1, ch: 1, b: 0, lg: o.lg === 'h' ? 'h' : 'f', val: {daron: 70, sami: 65, jacky: 40, lila: 50, perrin: 45, mario: 40, bruno: 35, paul: 65, moussa: 40, love: 30, droit: 60}, f: {}, inv: [], clue: [], debt: 48000, due: 0, eve: 0, evd: {}, g: {}, wear: {}, met: [], un: [], sms: {}, truck: '', rest: '', bonbon: 0, sugar: 0, sk: {}, end: null, over: 0};
  sgSync(); sgPlace({kind: 'snack', loc: 'etud', name: 'Chez Dany', N: 17, clean: 42, eq: 47, R: 2.9, mor: 48, cash: 1300, rk: 0.4, xc: 4300, inv: 20000, crew: ['jacky', 'sami', 'lila']}); S.tab = 'home'; sgCp(); return S;
}
function sgCp() { try { localStorage.setItem(CPK + S.story.ch, JSON.stringify(S)); } catch (e) {} }
const sgCpRead = n => { try { const t = localStorage.getItem(CPK + n); return t ? ensure(JSON.parse(t)) : null; } catch (e) { return null; } };
// on passe à l'étape suivante du chapitre
function sgStep() {
  const st = S.story; st.b++; if (st.b >= sgCh().b.length && st.ch < 5) { st.ch++; st.b = 0; sgCp(); }
  while (sgBeat() && sgBeat().if && !scCond(sgBeat().if)) st.b++; if (!sgBeat()) { st.over = 1; return; }
  const B = sgBeat(); if (B && B.m) { st.eve = B.eve == null ? 2 : B.eve; const nu = (B.un || []).filter(k => !st.un.includes(k)); st.un.push(...nu); if (S.co) S.rv = S.co.units[0].id; RSUB = 'vue'; const L = nu.filter(k => SGUN[k]); if (!st.f.tuto) { st.f.tuto = 1; Q.push(sgTuto()); } else if (L.length) Q.push({e: '✨', cat: 'sys', title: L.length > 1 ? 'Du nouveau' : 'Nouveau : ' + SGUN[L[0]][1], text: L.map(k => `<div class="pp-row"><span class="fc">${SGUN[k][0]}</span><span><b>${SGUN[k][1]}</b><small>${SGUN[k][2]}</small></span></div>`).join(''), choices: [{l: 'Compris'}]}); }
}
const sgTuto = () => ({e: '📖', cat: 'sys', title: 'À toi de jouer', text: '<ul class="maj"><li><b>L’accueil</b> te dit quoi faire ce mois-ci, et qui veut te voir le soir.</li><li><b>Le resto</b> : entre dedans, touche les gens, les taches, le matos. Et joue le coup de feu.</li><li><b>Deux soirées par mois.</b> Tu ne pourras pas voir tout le monde : choisis bien.</li><li>Tes choix restent. Les gens aussi. Ou pas.</li></ul>', choices: [{l: 'C’est parti'}]});
const SGUN = {eq: ['👥', 'Équipe', 'Choisis qui fait quoi, et parle-leur. Vraiment.'], matos: ['🛠️', 'Matos', 'Répare et améliore les machines, frotte les zones une par une.'], stock: ['📦', 'Stocks', 'Lis la prévision du mois et commande juste.'], carte: ['🍔', 'Carte', 'Invente tes burgers, règle la gamme et les prix.'], cli: ['🙋', 'Clients', 'Les habitués, les avis, et tes réponses.'], fete: ['🎉', 'Soirées', 'Une animation par mois pour remplir la salle.'], quar: ['🏘️', 'Quartier', 'Mets les voisins de ton côté. Et occupe-toi de celui d’en face.'], def: ['🏆', 'Défis', 'Trois défis à la fois, avec une prime au bout.']};
function sgRun() { const B = sgBeat(); if (!B || !B.sc || SC || GM) return; scPlay(B.sc, () => { (S.story.log = S.story.log || []).push(B.sc); sgStep(); save(); const N = sgBeat(); if (N && N.sc) { sgRun(); return; } S.tab = 'home'; render(); toTop(); }); }
const sgSoon = () => setTimeout(() => { if (S && S.story && !SC && !GM && !Q.length && sgBeat() && sgBeat().sc) sgRun(); }, 60);

// ---------- Les objectifs du mois ----------
const sgSrv = () => S.job ? (S.job.srv ? S.job.srv.s : 0) : (() => { const u = sgU(), r = u && u.rs && u.rs.srv; return r && r.t === S.t ? r.s : 0; })();
const GOALS = {
  clean: n => ['🧼', 'Monter la propreté à ' + n, () => sgU().clean, n, 'matos'], eq: n => ['🔧', 'Monter le matériel à ' + n, () => sgU().eq, n, 'matos'], note: n => ['⭐', 'Une note de ' + NF1.format(n) + '★', () => Math.round(sgU().R * 10) / 10, n, 'vue'],
  srv: n => ['🔥', 'Un coup de feu à ' + n + ' ou plus', sgSrv, n, 'vue'], talk: n => ['💬', 'Discuter avec ' + n + ' personnes de l’équipe', () => Object.keys(S.used).filter(k => k.startsWith('talk:')).length, n, 'eq'],
  cash: n => ['💶', 'Avoir ' + fmt(n) + ' en caisse', () => Math.max(0, S.co ? S.co.cash : S.cash), n, 'vue'], dish: n => ['🍔', n > 1 ? 'Inventer ' + n + ' recettes' : 'Inventer ta propre recette', () => S.co.brand.menu ? S.co.brand.menu.filter(r => r.t != null).length : 0, n, 'carte'],
  dec: n => ['⚖️', 'Trancher ' + n + ' situations', () => { const b = decBox(S.job ? 'job' : sgU().id); return b && b.dec ? b.dec.filter(d => d.r).length : 0; }, n, 'vue'], perf: n => ['📊', 'Une perf de ' + n, () => Math.round(S.perf), n, 'vue'], kev: n => ['🧑‍💼', 'Kévin à ' + n + ' de relation', () => Math.round(S.job ? S.job.rel : 0), n, 'eq'],
  mor: n => ['💪', 'Le moral de l’équipe à ' + n, () => sgU().morale, n, 'eq'], promo: () => ['🎉', 'Programmer une soirée', () => sgU().rs.promo ? 1 : 0, 1, 'fete'], hood: n => ['🏘️', 'Le quartier à ' + n, () => Math.round(avg(Object.values(sgU().rs.hood))), n, 'quar'], face: n => ['🥊', 'Noblesse Burger affaibli à ' + n, () => { const f = sgU().rs.face; return f ? Math.max(0, 100 - f.pow) : 100; }, 100 - n, 'quar'], ord: () => ['📦', 'Passer tes commandes toi-même', () => sgU().rs.auto ? 0 : 1, 1, 'stock']
};
function sgGoals() { const B = sgBeat(); if (!B || !B.g) return []; return B.g.map(x => { const [k, n] = x.split(':'), G0 = GOALS[k](+n || 0); let v = 0; try { v = G0[2]() || 0; } catch (e) {} return {e: G0[0], n: G0[1], v, t: G0[3], ok: v >= G0[3] - 1e-9, go: G0[4]}; }); }

// ---------- Le mois ----------
function sgMonth() {
  const st = S.story, G0 = sgGoals(), all = G0.length > 0 && G0.every(g => g.ok), c0 = S.co ? S.co.cash : S.cash, B = sgBeat(), out = {goals: G0, all, lines: []}; sgRel();
  if (all) st.f.gok = 1; else delete st.f.gok; st.last = {m: S.m, ok: G0.filter(g => g.ok).length, n: G0.length};
  S.t++; S.m++; if (S.m > 11) { S.m = 0; S.y++; }
  if (S.co) { S.co.neg = 0; S.co.pay = 0; const n0 = Q.length, R = companyMonth(); Q.length = n0; S.co.neg = 0; out.R = R; }
  if (S.job) { const j = S.job; j.months++; const sal = 1420; S.cash += sal; S.skill = clamp(S.skill + 0.6); S.perf = clamp(S.perf + (50 - S.perf) * 0.06 + rnd(-1.5, 1.5)); out.lines.push(['💶', 'Ta paie de plongeur : ' + sfmt(sal), 1]); }
  const n1 = Q.length; peopleMonth(); Q.length = Math.min(Q.length, n1); sgRel(); NOTES.length = 0;
  // ce que la soirée d'objectifs rapporte
  if (all && B.rw) sgEff(B.rw); if (all) out.lines.push(['🎯', 'Objectifs tenus : tout le monde a vu que tu assures.', 1]);
  // Tonton Mario passe à la caisse
  if (S.co && st.due && st.debt > 0) { const x = Math.min(st.due, st.debt); if (S.co.cash >= x) { S.co.cash -= x; st.debt = Math.max(0, st.debt - x); delete st.f.retard; out.lines.push(['🎩', 'Bruno est passé prendre l’enveloppe : ' + sfmt(-x) + '.', 0]); if (st.debt <= 0) { st.due = 0; st.f.solde = 1; out.lines.push(['🎉', 'La dette est payée. Toute la dette. Jusqu’au dernier centime.', 1]); } } else { const p = Math.round(st.due * 0.15 / 50) * 50; st.debt += p; st.f.retard = 1; st.val.mario = clamp(st.val.mario - 5); out.lines.push(['🎩', 'Pas assez pour Tonton Mario. « Ce n’est rien. » La dette, elle, prend ' + fmt(p) + '.', -1]); } }
  else if (!S.co && st.debt > 0) { st.debt += 700; out.lines.push(['🎩', 'La dette ne dort jamais : +700 € d’intérêts.', -1]); }
  if (S.co && S.co.cash < 0) { const p = Math.ceil((-S.co.cash + 400) / 100) * 100; S.co.cash += p; st.debt += p; out.lines.push(['🎩', 'La caisse était dans le rouge. Tonton Mario a « dépanné » de ' + fmt(p) + '.', -1]); }
  S.used = {}; S.health = 90; S.happy = clamp(S.happy, 45, 92); S.stress = clamp(S.stress, 8, 50); S.heat = 0; S.crime.gris = false; if (S.co) S.cash = 0; st.sugar = 0; if (st.ch < 5 && !st.f.verite2) st.bonbon = Math.min(5, st.bonbon + 1);
  out.d = Math.round((S.co ? S.co.cash : S.cash) - c0); return out;
}
function sgBilan(o) {
  const st = S.story, R = o.R, m = cap1(MOIS[st.last.m]);
  return {e: '📅', cat: 'sys', title: m + ', c’est plié', wide: true, text: (R ? `<div class="kpis">${kpi('Clients', nb(R.clients))}${kpi('Résultat du resto', sfmt(R.profit), R.profit >= 0 ? 'good' : 'bad')}</div>` : '') + `<ul class="rep">${o.goals.map(g => `<li class="${g.ok ? 'p' : 'n'}"><i>${g.ok ? '✅' : '❌'}</i><span>${esc(g.n)}</span></li>`).join('')}${o.lines.map(([e, t, s]) => `<li class="${s > 0 ? 'p' : s < 0 ? 'n' : ''}"><i>${e}</i><span>${esc(t)}</span></li>`).join('')}</ul>`, choices: [{l: 'La suite ▶', f: () => { sgStep(); sgSoon(); return null; }}]};
}
function sgNext() {
  const B = sgBeat(), st = S.story; if (!B || Q.length || SC) return; if (B.sc) return sgRun(); const left = st.eve > 0 && sgEves().length ? st.eve : 0;
  const go = () => { if (B.hub) { sgStep(); save(); sgSoon(); return null; } const o = sgMonth(); save(); return sgBilan(o); };
  if (left || sgGoals().some(g => !g.ok)) { const G0 = sgGoals().filter(g => !g.ok); open1({e: '🤔', cat: 'sys', title: B.hub ? 'Aller au 8 décembre ?' : 'Passer au mois suivant ?', text: (left ? `<p>Il te reste <b>${left} soirée${left > 1 ? 's' : ''}</b>. Elles ne se gardent pas.</p>` : '') + (G0.length ? `<p>Pas encore fait : ${G0.map(g => g.e + ' ' + esc(g.n.charAt(0).toLowerCase() + g.n.slice(1))).join(', ')}.</p>` : ''), choices: [{l: 'Oui, on avance', f: go}, {l: 'Attends, je reste encore un peu'}]}); return; }
  const m = go(); if (m) open1(m);
}

// ---------- Les soirées ----------
function sgEves() { const st = S.story, B = sgBeat(), by = {}; if (!B || !B.m) return []; for (const id in EVE) { const e = EVE[id]; if (st.evd[id] || by[e.w]) continue; if (e.c > st.ch || (e.z && st.ch > e.z)) continue; if (e.if && !scCond(e.if)) continue; by[e.w] = Object.assign({id}, e); } return Object.values(by); }
function sgEvening(id) { const st = S.story, e = EVE[id]; if (!e || st.eve <= 0 || st.evd[id]) return; scPlay(id, () => { st.eve--; st.evd[id] = 1; sgPull(); save(); render(); }); }
// après une scène, on recopie les relations dans les fiches de l'équipe
function sgPull() { for (const id in S.ppl) { const p = S.ppl[id]; if (p.st && S.story.val[p.st] != null) p.rel = p.r0 = S.story.val[p.st]; } }

// ---------- L'écran d'accueil de l'histoire ----------
// la bannière : on cadre le décor sur ce qui compte
const sgBan = (bg, big) => { const h = big ? 372 : 214, y = big ? {resto: 60, rue: 100, camion: 90, tour: 40, table: 40}[bg[0]] || 0 : {snack: 6, resto: 82, rue: 150, camion: 132, tour: 96, table: 60, vesuve: 30}[bg[0]] || 60; return decor(bg[0], bg[1], sgSign(bg[0], bg[2])).replace('viewBox="0 0 390 520"', `viewBox="0 ${y} 390 ${h}"`); };
const ROLEW = {kevin: 'Manager plastifié', baron: 'Le PDG', clot: 'Son assistante', fatou: 'Infirmière', griffe: 'Son avocate', anim: 'La voix qui transpire', hawk: 'Le fonds'};
const VW = v => v >= 85 ? 'La famille' : v >= 70 ? 'Te suivrait partout' : v >= 55 ? 'T’aime bien' : v >= 40 ? 'Te jauge' : v >= 25 ? 'Méfiance' : 'C’est la guerre froide';
const DRW = v => v >= 80 ? 'Droit comme un cierge' : v >= 60 ? 'Plutôt réglo' : v >= 45 ? 'Ça dépend des jours' : v >= 28 ? 'Un peu tordu' : 'Du côté obscur de la friteuse';
const sgCash = () => S.co ? S.co.cash : S.cash;
function sgHeader() {
  const st = S.story, c = sgCh(); if (st.over) return `<header class="top sgh"><div class="wrap"><div class="row"><div class="logo">${(SGENDS[st.end] || SGENDS.froid).e}</div><div class="who"><div class="nm">La Sauce du daron</div><div class="sub">Fin : ${esc((SGENDS[st.end] || SGENDS.froid).n)} · ${esc(S.name)} ${esc(S.sur)}</div></div></div></div></header>`;
  return `<header class="top sgh"><div class="wrap"><div class="row"><div class="logo">${c.e}</div><div class="who"><div class="nm">Chapitre ${st.ch} · ${esc(c.n)}</div><div class="sub">${dateStr()} · ${esc(S.name)} ${esc(S.sur)}</div></div></div><div class="cash">${fmt(sgCash())}<small>${S.co ? 'en caisse' : 'en poche'}</small></div>${st.debt > 0 ? `<div class="sub2">🎩 Dette à Tonton Mario : <b>${fmt(st.debt)}</b></div>` : '<div class="sub2">🎩 Tonton Mario : <b>tout est remboursé</b></div>'}</div></header>`;
}
const sgNav = () => S.story.over ? [['home', '📖', 'Fin'], ['cast', '🎭', 'Persos'], ['plus', '☰', 'Plus']] : [['home', '📖', 'Histoire'], ['work', S.job ? '🪪' : '🍔', S.job ? 'Taf' : 'Resto'], ...(S.job ? [['team', '👥', 'Équipe']] : []), ['cast', '🎭', 'Persos'], ['plus', '☰', 'Plus']].filter(x => x[0] !== 'work' || S.job || S.co);
function sgDock() {
  const st = S.story, B = sgBeat(), n = sgNav();
  return `<footer class="dock"><div class="row1"><div class="hrs">${st.over ? 'Fin' : B && B.m ? `🌙 ${st.eve} <small>soirée${st.eve > 1 ? 's' : ''}</small>` : dateStr()}</div>${st.over ? '<button class="next" data-a="sgtitle">Écran titre ▶</button>' : `<button class="next" data-a="next" ${Q.length ? 'disabled' : ''}>${B && B.sc ? 'Continuer l’histoire ▶' : B && B.hub ? 'Le 8 décembre ▶' : 'Mois suivant ▶'}</button>`}</div><nav class="tabs" aria-label="Onglets">${n.map(([k, i, l]) => `<button data-a="tab" data-t="${k}" class="${S.tab === k ? 'on' : ''}" ${S.tab === k ? 'aria-current="page"' : ''}><i>${i}</i><span>${l}</span>${k === 'work' ? bdg(sgWorkBadge()) : k === 'team' ? bdg(teamBadge()) : k === 'home' ? bdg(sgSmsOpen().length) : ''}</button>`).join('')}</nav></footer>`;
}
const sgWorkBadge = () => { if (S.job) return workBadge(); const u = sgU(); return u ? unitBadge(u) : 0; };
const sgSmsOpen = () => { const st = S.story, B = sgBeat(); return B && B.sms ? B.sms.filter(k => SMS[k] && st.sms[k] == null && (!SMS[k].if || scCond(SMS[k].if))) : []; };
function sgHome() {
  const st = S.story, c = sgCh(), B = sgBeat(); if (st.over) return sgEndHtml(); const E0 = sgEves(), G0 = sgGoals(), tip = B && B.tip, bg = (B && B.bg) || c.bg;
  let h = `<div class="sgban">${sgBan(bg)}<div><small>Chapitre ${st.ch} sur 5</small><h2>${esc(c.n)}</h2><p>${[1, 2, 3, 4, 5].map(i => `<i class="${i < st.ch ? 'd' : i === st.ch ? 'on' : ''}"></i>`).join('')}</p></div></div>`;
  if (B && B.sc) h += `<button class="sgplay" data-a="next"><i>▶</i><span><b>Continuer l’histoire</b><small>${esc(B.t || 'La suite t’attend')}</small></span></button>`;
  const R = B && B.sc ? (st.log || []).map(k => RECAP[k]).filter(Boolean).slice(-2) : [];
  if (R.length) h += card('📜 Jusqu’ici', `<div class="sglog">${R.map(x => `<p>${esc(scTx(x))}</p>`).join('')}</div>`);
  const op = B && B.sms ? B.sms.filter(k => SMS[k] && (!SMS[k].if || scCond(SMS[k].if))) : [];
  if (op.length) h += card('📱 Messages', op.map(k => { const m = SMS[k], r = st.sms[k]; return `<div class="sgsms">${bustFace(m.k, 46)}<div><b>${esc(castN(m.k))}</b><p>${esc(scTx(m.x))}</p>${r == null ? `<div class="a">${m.r.map((o, i) => `<button data-a="sgsms" data-k="${k}" data-i="${i}">${esc(scTx(o[0]))}</button>`).join('')}</div>` : `<p class="me">${esc(scTx(m.r[r][0]))}</p>${m.r[r][2] ? `<p>${esc(scTx(m.r[r][2]))}</p>` : ''}`}</div></div>`; }).join(''));
  if (G0.length) h += card('🎯 Objectifs ' + (/^[ao]/.test(MOIS[S.m]) ? 'd’' : 'de ') + MOIS[S.m], `<div class="sgoals">${G0.map(g => `<button class="${g.ok ? 'ok' : ''}" data-a="sggo" data-k="${g.go}"><i>${g.ok ? '✅' : g.e}</i><span><b>${esc(g.n)}</b><u><b style="width:${clamp(g.v / g.t * 100)}%"></b></u></span><em>${g.t >= 1000 ? fmt(Math.min(g.v, g.t)) : (g.t < 6 && g.t % 1 ? NF1.format(g.v) : Math.round(g.v)) + '/' + (g.t < 6 && g.t % 1 ? NF1.format(g.t) : g.t)}</em></button>`).join('')}</div>`);
  if (B && B.hub) h += card('🗳️ Les cinq voix', `<p class="lbl">Baron a 41 %. Il t’en faut quatre sur cinq.</p><div class="sgvx">${VOTES.map(v => `<div class="${st.f[v[3]] ? 'y' : ''}">${bustFace(v[0], 44)}<b>${v[1]}</b><em>${v[2]} %</em><small>${st.f[v[3]] ? '✅ Pour toi' : v[3] === 'vpub' ? 'Ça se jouera le 8 décembre' : st.evd[v[3].replace('v', 'v_')] ? '❌ S’abstient' : 'À convaincre'}</small></div>`).join('')}</div>`);
  if (B && B.m) h += card('🌙 Tes soirées', `<p class="lbl">${st.eve ? `Il t’en reste <b>${st.eve}</b> ${B.hub ? 'avant le 8 décembre' : 'ce mois-ci'}. Avec qui tu la passes ?` : B.hub ? 'Plus de soirée. Tout se joue le 8 décembre.' : 'Plus de soirée ce mois-ci. Va dormir.'}</p>` + (st.eve ? E0.map(e => `<button class="sgeve" data-a="sgeve" data-id="${e.id}">${e.w === 'enq' ? '<span class="q">🕵️</span>' : bustFace(e.w, 54)}<span><b>${esc(scTx(e.t))}</b><small>${esc(scTx(e.x))}</small></span><em>›</em></button>`).join('') + `<button class="sgeve" data-a="sgsleep"><span class="q">😴</span><span><b>Dormir huit heures</b><small>Ton prochain coup de feu sera plus facile</small></span><em>›</em></button>` : ''));
  if (tip) h += card('', `<div class="sgtip">${bustFace(B.tipk || (st.f.verite2 ? 'daron' : 'paul'), 60)}<div><b>${B.tipk ? esc(castN(B.tipk)) : st.f.verite2 ? 'Le conseil du daron' : 'Le conseil de Monsieur Paul'}</b><p>« ${esc(scTx(tip))} »</p></div></div>` + (!st.f.verite2 && st.bonbon > 0 ? `<button class="sgbon" data-a="sgcandy" ${st.sugar ? 'disabled' : ''}>🍬 ${st.sugar ? 'Bonbon croqué : tu te sens d’attaque' : 'Croquer un bonbon au miel (' + st.bonbon + ')'}<small>${st.sugar ? 'Ton prochain coup de feu sera plus facile' : 'Rend le prochain coup de feu plus facile'}</small></button>` : ''));
  if (S.co) h += card('💰 L’argent', `<div class="plan"><div><span>En caisse</span><b>${fmt(S.co.cash)}</b></div>${st.due && st.debt > 0 && !B.hub ? `<div><span>À payer à la fin du mois</span><b>${fmt(st.due)}</b></div>` : ''}<div><span>Dette restante</span><b>${fmt(st.debt)}</b></div></div>` + (st.debt > 0 ? `<div class="acts top"><button class="act" data-a="sgpay" ${S.co.cash < 1000 + st.due ? 'disabled' : ''}><span class="t"><b>🎩 Rembourser plus que prévu</b><small>Tonton Mario adore les gens en avance</small>${S.co.cash < 1000 + st.due ? `<small class="why">Garde au moins ${fmt(st.due)} pour ce mois-ci</small>` : ''}</span><span class="go">›</span></button></div>` : ''));
  return h;
}
function sgWork() {
  if (S.job) { const j = S.job; jobInit(); return jobPostHtml() + card('🪪 Camille Martin, plonge et salle', `<p class="mut sm">Pour le siège, c’est ton vrai nom. Souris.</p>${gaugeRow('📊 Ta perf', S.perf)}${gaugeRow('🧑‍💼 Kévin', j.rel)}` + acts(['bosser', 'hsup', 'lecher'])); }
  const u = sgU(); if (!u) return card('🍔 Pas de resto', '<p class="mut">Pour l’instant.</p>'); S.rv = u.id; return restoPage(u);
}
// la fiche d'équipe, sans recrutement ni licenciement : ici, ce sont les tiens
function sgTeam(u) {
  ensureTeam(u); const T = teamOf(u), b = unitBoard(u), m = teamMods(u);
  return card('🎽 Qui fait quoi', postsHtml(b, u.id, 'burger') + `<p class="mut sm">Touche un poste pour changer. Équipe à <b>${Math.round(m.F)}/100</b>.</p><h4>🗓️ Le planning</h4><div class="seg">${Object.keys(PLANS).map(k => `<button data-a="plan" data-k="${k}" data-u="${u.id}" class="${(u.plan || 'equi') === k ? 'on' : ''}">${PLANS[k][0]}</button>`).join('')}</div><p class="mut sm">${PLANS[u.plan || 'equi'][1]}</p>`) + card('👥 Les tiens', '<p class="lbl">Touche quelqu’un pour lui parler.</p>' + team2(T)) +
    card('🤝 Animer l’équipe', `<div class="acts" style="margin-top:0">${uchBtn2('meet', u.id, '📣', 'Réunion d’équipe', 'Chacun réagit selon son caractère', S.used['mt' + u.id] ? 'Déjà faite ce mois-ci' : false)}</div>`);
}

// ---------- Les personnages, les indices, les objets ----------
const CASTL = ['daron', 'jacky', 'sami', 'lila', 'paul', 'perrin', 'mario', 'bruno', 'love', 'moussa', 'kevin', 'baron', 'clot', 'fatou', 'griffe', 'anim', 'hawk'];
function sgCast() {
  const st = S.story, L = CASTL.filter(k => st.met.includes(k));
  let h = card('🎭 Les gens de ton histoire', `<div class="sgcast">${L.map(k => { const v = st.val[k]; return `<button data-a="sgwho" data-k="${k}">${bustFace(k, 62)}<b>${esc(castN(k))}</b>${v == null ? `<small>${ROLEW[k] || ''}</small>` : `<span><u style="width:${clamp(v)}%;background:${barC(v)}"></u></span><small>${VW(v)}</small>`}</button>`; }).join('')}</div>`);
  if (st.clue.length) h += card('🕵️ L’enquête', '<p class="lbl">Quelqu’un vous a vendus. Voilà ce que tu sais.</p>' + sgClues());
  if (st.inv.length) h += card('🎒 Dans tes poches', `<div class="sginv">${st.inv.map(k => ITEMS[k] ? `<div><i>${ITEMS[k][0]}</i><span><b>${esc(ITEMS[k][1])}</b><small>${esc(scTx(ITEMS[k][2]))}</small></span></div>` : '').join('')}</div>`);
  return h + card('⚖️ Toi', gaugeRow('😇 Droiture', st.val.droit) + `<p class="mut sm">${DRW(st.val.droit)}. Ce que tu fais quand personne ne regarde finira par se voir.</p>`);
}
const sgClues = () => `<div class="sgclue">${S.story.clue.map((k, i) => CLUES[k] ? `<div style="--r:${[-1.6, 1.2, -0.7, 1.8][i % 4]}deg"><i>${CLUES[k][0]}</i><b>${esc(CLUES[k][1])}</b><small>${esc(scTx(CLUES[k][2]))}</small></div>` : '').join('')}</div>`;
function sgWho(k) { const st = S.story, v = st.val[k], b = (BIO[k] || []).filter(x => !x[1] || scCond(x[1])).pop(); return {e: '🎭', cat: 'talk', title: castN(k), text: `<div class="sgbig">${portrait(k)}</div>${v == null ? '' : gaugeRow('❤️ ' + VW(v), v)}<p>${esc(scTx(b ? b[0] : ''))}</p>`, choices: [{l: 'Fermer'}]}; }

// ---------- Le menu ----------
function sgPlus() {
  const L = (S.story.log || []).map(k => RECAP[k]).filter(Boolean).slice(-9);
  return card('📖 La Sauce du daron', '<p>Cette histoire a sa propre sauvegarde, automatique. Tes parties normales ne bougent pas.</p><div class="acts top"><button class="act" data-a="sgtitle"><span class="t"><b>🏠 Revenir à l’écran titre</b><small>Pour reprendre une partie normale</small></span><span class="go">›</span></button><button class="act" data-a="sgagain"><span class="t"><b>↺ Recommencer l’histoire</b><small>Tout depuis le premier jour</small></span><span class="go">›</span></button></div>') +
    (L.length ? card('📜 Jusqu’ici', `<div class="sglog">${L.map(x => `<p>${esc(scTx(x))}</p>`).join('')}</div>`) : '') +
    card('🔊 Sons', `<div class="seg">${[[1, 'Avec les sons'], [0, 'Sans']].map(([v, l]) => `<button data-a="son" data-v="${v}" class="${SON.on === !!v ? 'on' : ''}">${l}</button>`).join('')}</div>`) +
    card('❓ Comment ça marche', [['📖', 'L’histoire', 'Cinq chapitres, un an. Chaque choix laisse une trace chez quelqu’un.'], ['🎯', 'Les objectifs', 'Les tenir aide l’équipe, la caisse et la suite. Les rater ne bloque jamais, mais ça se paie.'], ['🌙', 'Les soirées', 'Deux par mois. On apprend beaucoup de choses, le soir.'], ['🎮', 'Les mini-jeux', 'Un raté ? Tu as une deuxième chance. L’histoire continue quand même, autrement.'], ['🏁', 'Les fins', 'Il y en a plusieurs. Après la première, tu peux reprendre au début de n’importe quel chapitre.']].map(g => `<div class="pp-row"><span class="fc">${g[0]}</span><span><b>${g[1]}</b><small>${g[2]}</small></span></div>`).join(''));
}
// ---------- Avant de commencer ----------
function sgSetup() {
  return `<div class="startwrap"><div class="wrap"><div class="sgban big">${sgBan(['snack'], 1)}<div><small>Mode histoire</small><h2>La Sauce du daron</h2></div></div><p class="tag">Lyon, la Guillotière. Un snack, une dette, une recette secrète. Un an pour tout sauver.</p>` +
    card('✨ Qui es-tu ?', `<div class="two"><label class="fld">Prénom<input type="text" data-ng="name" maxlength="14" placeholder="Alex" value="${esc(NG.name)}" autocomplete="off"></label><label class="fld">Nom<input type="text" data-ng="sur" maxlength="16" placeholder="Moreau" value="${esc(NG.sur)}" autocomplete="off"></label></div><p class="fld">Ta tête</p>${looksHtml('ngset', NG.look || 0)}<p class="fld">Si tu tombes amoureux, c’est plutôt…</p><div class="seg">${[['f', 'D’une fille'], ['h', 'D’un gars']].map(([v, l]) => `<button data-a="ngset" data-k="lg" data-v="${v}" class="${(NG.lg || 'f') === v ? 'on' : ''}">${l}</button>`).join('')}</div><p class="mut sm">Le daron aura ta couleur de peau. Le reste, c’est tes choix.</p><button class="next big" data-a="sgstart">Commencer l’histoire ▶</button><button class="act" data-a="sgback" style="margin-top:10px"><span class="t"><b>‹ Retour</b></span></button>`) + '</div></div>';
}
function sgStartCard() {
  const o = readSlot(SGSLOT), st = o && o.story, n = sgEnds().length;
  return `<section class="card sgst"><div class="sgban">${sgBan(['snack'])}<div><small>${st ? (st.over ? 'Histoire terminée' : 'Chapitre ' + st.ch + ' · ' + cap1(MOIS[o.m]) + ' ' + o.y) : 'Nouveau'}</small><h2>📖 Mode histoire</h2></div></div><p><b>La Sauce du daron.</b> ${st ? '' : 'Ton père s’effondre, son snack croule sous les dettes, et sa recette vaut de l’or. Cinq chapitres, des mini-jeux, et des choix qui comptent.'}${n ? ' Fins trouvées : ' + n + ' sur ' + Object.keys(SGENDS).length + '.' : ''}</p>${st ? `<button class="next big" data-a="sgcont">${st.over ? 'Revoir la fin' : 'Continuer l’histoire'} ▶</button>` : ''}<button class="${st ? 'mini' : 'next big'}" data-a="sgnew">${st ? '↺ Recommencer au début' : 'Commencer ▶'}</button></section>`;
}
// l'accès depuis une partie normale
function sgPlusCard() { const o = readSlot(SGSLOT), st = o && o.story; return `<section class="card sgst"><div class="sgban">${sgBan(['snack'])}<div><small>${st ? (st.over ? 'Histoire terminée' : 'Chapitre ' + st.ch + ' en cours') : 'Nouveau'}</small><h2>📖 Mode histoire</h2></div></div><p class="mut sm">Une histoire à part, avec sa propre sauvegarde. Ta partie en cours ne bouge pas.</p><button class="next big" data-a="${st ? 'sgcont' : 'sgnew'}">${st ? (st.over ? 'Revoir la fin' : 'Continuer l’histoire') : 'Commencer'} ▶</button></section>`; }
// ---------- La fin ----------
function sgEndHtml() {
  const st = S.story, e = SGENDS[st.end] || SGENDS.froid, L = sgEnds(), eps = EPI.filter(x => scCond(x[1])).reduce((a, x) => a.some(y => y[0] === x[0]) ? a : a.concat([x]), []);
  return `<div class="sgban big">${sgBan(e.bg, 1)}<div><small>Fin</small><h2>${esc(e.n)}</h2></div></div><p class="sgfin">${esc(scTx(e.t))}</p>` + card('Et après ?', eps.map(x => `<div class="sgsms">${bustFace(x[0], 50, x[3] || '+')}<div><b>${esc(castN(x[0]))}</b><p>${esc(scTx(x[2]))}</p></div></div>`).join('')) +
    card('🏁 Les fins (' + L.length + '/' + Object.keys(SGENDS).length + ')', `<div class="sginv">${Object.keys(SGENDS).map(k => `<div class="${L.includes(k) ? '' : 'no'}"><i>${L.includes(k) ? SGENDS[k].e : '❔'}</i><span><b>${L.includes(k) ? esc(SGENDS[k].n) : 'Pas encore vue'}</b><small>${esc(L.includes(k) ? SGENDS[k].h2 : SGENDS[k].h)}</small></span></div>`).join('')}</div>`) +
    card('↺ Reprendre au début d’un chapitre', `<div class="sgcp">${[1, 2, 3, 4, 5].map(n => { let ok = false; try { ok = !!localStorage.getItem(CPK + n); } catch (x) {} return `<button data-a="sgcp" data-n="${n}" ${ok ? '' : 'disabled'}><i>${SGCH[n].e}</i><b>${n}. ${esc(SGCH[n].n)}</b></button>`; }).join('')}</div><p class="mut sm">Tes choix d’avant sont gardés. Ceux d’après sont à refaire.</p>`);
}
const sgCard = n => `<div class="sgcard"><small>Chapitre ${n}</small><h2>${esc(SGCH[n].n)}</h2><p>${esc(SGCH[n].per)}</p></div>`;
const sgMur = () => `<div class="sgmur"><h3>🕵️ Le mur de Lila</h3>${sgClues()}</div>`;
// le vote, à l'assemblée
const VOTES = [['perrin', 'Madame Perrin', 14, 'vperrin'], ['moussa', 'Les salariés', 11, 'vsal'], ['anim', 'Les petits actionnaires', 12, 'vpub'], ['hawk', 'Le fonds Vautrin', 9, 'vfonds'], ['mario', 'Tonton Mario', 13, 'vmario']];
function sgTally() { const f = S.story.f, P = VOTES.filter(v => f['x' + v[3]]), pour = sum(P.filter(v => f[v[3]]), v => v[2]); return `<div class="sgtal"><h3>Le vote</h3>${P.map(v => `<div class="${f[v[3]] ? 'y' : 'n'}">${bustFace(v[0], 40)}<b>${v[1]}</b><em>${f[v[3]] ? '+' + v[2] + ' %' : 'abstention'}</em></div>`).join('')}<div class="bar"><i style="width:${pour / 0.6}%"></i></div><p>Pour toi : <b>${pour} %</b></p><div class="bar b"><i style="width:${41 / 0.6}%"></i></div><p>Pour Baron : <b>41 %</b></p></div>`; }
const sgWin = () => sum(VOTES.filter(v => S.story.f[v[3]]), v => v[2]) > 41;

// ---------- Les clics ----------
const SGH = {
  sggo: d => { if (S.job) { S.tab = d.k === 'eq' ? 'team' : 'work'; } else { S.tab = 'work'; RSUB = S.story.un.includes(d.k) || d.k === 'vue' ? d.k : 'vue'; } render(); toTop(); },
  sgeve: d => sgEvening(d.id), sgsleep: () => { const st = S.story; if (st.eve <= 0) return; st.eve--; st.sugar = 1; S.skill = clamp(S.skill + 1.5); S.stress = clamp(S.stress - 8); toast(pick(['😴 Huit heures. D’affilée. Ton oreiller n’en revient pas.', '😴 Tu as rêvé d’un cornichon. Il avait des conseils pour toi.', '😴 Personne ne t’a appelé. C’est louche, mais c’est bon.'])); save(); render(); },
  sgsms: d => { const m = SMS[d.k], o = m && m.r[+d.i]; if (!o || S.story.sms[d.k] != null) return; S.story.sms[d.k] = +d.i; sgEff(o[1]); sgPull(); save(); render(); },
  sgcandy: () => { const st = S.story; if (st.sugar || st.bonbon <= 0) return; st.bonbon--; st.sugar = 1; st.eaten = (st.eaten || 0) + 1; toast('🍬 Miel du Vercors. Ça répare tout, il paraît.'); save(); render(); },
  sgpay: () => { const st = S.story, c = S.co.cash - st.due, L = [1000, 3000, 5000, 10000, 20000].filter(x => x <= c && x < st.debt); if (c >= st.debt) L.push(st.debt); open1({e: '🎩', cat: 'sys', title: 'Rembourser Tonton Mario', text: `<p>Il reste <b>${fmt(st.debt)}</b>. Tu as ${fmt(S.co.cash)} en caisse, dont ${fmt(st.due)} déjà promis pour ce mois-ci.</p>`, choices: L.slice(-4).map(x => ({l: x === st.debt ? 'Tout. ' + fmt(x) + '.' : fmt(x), f: () => { S.co.cash -= x; st.debt -= x; st.val.mario = clamp(st.val.mario + Math.min(8, 1 + x / 2500)); if (st.debt <= 0) { st.due = 0; st.f.solde = 1; return 'Il compte deux fois. Il te serre la main. Longtemps. « Tu vois ? La confiance. »'; } return '« Molto bene. » Il a rangé l’enveloppe sous son chapeau.'; }})).concat([{l: 'Annuler'}])}); },
  sgwho: d => open1(sgWho(d.k)), sgtitle: () => { save(); VIEW = 'start'; Q = []; render(); toTop(); }, sgback: () => { VIEW = 'start'; render(); toTop(); },
  sgnew: () => { const has = readSlot(SGSLOT); const go = () => { if (S && !S.over) save(); VIEW = 'story'; Q = []; render(); toTop(); return null; }; if (has) { open1({e: '↺', cat: 'sys', title: 'Recommencer l’histoire ?', text: '<p>L’histoire en cours sera remplacée quand tu appuieras sur « Commencer ». Tes parties normales ne bougent pas.</p>', choices: [{l: 'Oui, depuis le début', f: go}, {l: 'Annuler'}]}); return; } go(); },
  sgagain: () => H.sgnew(), sgcont: () => { const o = readSlot(SGSLOT); if (!o || !o.story) return; if (S && !S.story && !S.over) save(); SLOT = SGSLOT; S = o; Q = []; VIEW = 'game'; S.tab = 'home'; try { localStorage.setItem(SLOTKEY, String(SLOT)); } catch (e) {} render(); toTop(); },
  sgstart: () => { SLOT = SGSLOT; Q = []; for (let n = 2; n < 6; n++) try { localStorage.removeItem(CPK + n); } catch (e) {} sgNew({name: (NG.name || '').trim(), sur: (NG.sur || '').trim(), look: NG.look || 0, lg: NG.lg || 'f'}); VIEW = 'game'; save(); render(); toTop(); sgRun(); },
  sgcp: d => { const n = +d.n, o = sgCpRead(n); if (!o) return; open1({e: '↺', cat: 'sys', title: 'Reprendre au chapitre ' + n + ' ?', text: '<p>Les fins déjà trouvées restent trouvées.</p>', choices: [{l: 'Oui', f: () => { S = o; SLOT = SGSLOT; S.tab = 'home'; save(); sgSoon(); return null; }}, {l: 'Annuler'}]}); }
};
