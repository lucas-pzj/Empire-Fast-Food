'use strict';
// ===================== LA VIE AU BOULOT : poste, popularité, clans, rumeurs, employé du mois, mois des équipes =====================
function jsk() { if (!S.psk) { S.psk = {}; for (const k in POSTS) S.psk[k] = clamp(Math.round(24 + S.skill * 0.45 + rnd(-5, 5)), 10, 90); } return S.psk; }
function popAdd(v) { if (S.job) S.job.pop = clamp((S.job.pop == null ? 48 : S.job.pop) + v); }
const CLANS = {a: {n: 'Les Anciens', e: '🧓', d: 'Ils connaissent les secrets et tiennent les bons horaires'}, j: {n: 'Les Jeunes', e: '🎧', d: 'Ils font la fête, les vannes et les vidéos'}, d: {n: 'Le Clan du Manager', e: '👔', d: 'Ils visent la promotion et rapportent tout'}};
const clanOf = p => p.clan || (p.clan = ['ancien', 'raleur', 'perfect', 'machine'].includes(p.trait) || p.age > 34 ? 'a' : ['ambi', 'leader', 'drama'].includes(p.trait) ? 'd' : 'j');
// Les sujets qui divisent l'équipe
const ISSUES = {
  planning: ['📅 Qui choisit ses jours de repos en premier ? Les Anciens disent « à l’ancienneté », les Jeunes disent « au tirage au sort ».', [['À l’ancienneté', {a: 12, j: -9}], ['Au tirage au sort', {j: 12, a: -9}], ['Au mérite, le manager décide', {d: 12, a: -4, j: -5}]]],
  musique: ['🎵 Guerre de la playlist : variété des années 80 ou rap ? Le manager propose « le silence ».', [['Années 80', {a: 10, j: -7}], ['Rap', {j: 10, a: -7}], ['Le silence', {d: 8, a: -6, j: -8}]]],
  pourboires: ['🪙 Les pourboires : chacun pour soi, ou pot commun ?', [['Chacun pour soi', {j: 7, d: 4, a: -7}], ['Pot commun', {a: 10, j: 2, d: -5}], ['Le manager les gère', {d: 11, a: -9, j: -9}]]],
  pause: ['☕ Le manager veut réduire la pause de cinq minutes « pour essayer ».', [['Dire non, tous ensemble', {a: 11, j: 9, d: -14}, -6], ['Accepter si c’est payé', {a: 4, j: 3, d: 3}, 1], ['Applaudir l’idée', {d: 12, a: -12, j: -11}, 6]]],
  casiers: ['🔐 Il n’y a que quatre casiers qui ferment, et vous êtes six.', [['Roulement chaque semaine', {a: 3, j: 6, d: 1}], ['Aux plus anciens', {a: 11, j: -8}], ['Au clan du manager', {d: 10, a: -8, j: -8}]]],
  fermeture: ['🌙 Qui ferme le samedi ? Les Jeunes ont « un truc », les Anciens ont « déjà donné ».', [['Les Jeunes', {a: 9, j: -9}], ['Les Anciens', {j: 9, a: -9}], ['Toi, pour calmer tout le monde', {a: 6, j: 6, d: 2}, 2]]],
  delation: ['👀 Quelqu’un raconte au manager tout ce qui se dit en salle de pause. Les regards se tournent vers le clan du manager.', [['Chercher qui c’est', {a: 8, j: 6, d: -11}], ['« On s’en fiche, on fait bien notre taf. »', {d: 3, a: 1, j: 1}, 1], ['Dire de fausses infos exprès', {j: 10, a: 3, d: -7}, -2]]],
  uniforme: ['🧢 Nouvelle casquette obligatoire, avec une petite hélice. Les Jeunes refusent, le manager insiste.', [['La porter avec fierté', {d: 9, j: -4}, 4], ['Faire grève de casquette', {j: 12, a: 3, d: -9}, -5], ['Couper l’hélice, discrètement', {j: 6, a: 6, d: -2}]]]
};
const RUMS = [
  '{p} aurait raté exprès son dernier service pour ne pas fermer.', '{p} chercherait du boulot chez le concurrent.', '{p} aurait un sosie qui bosse en face.', '{p} aurait pleuré devant une pub pour des yaourts.', '{p} serait en couple avec quelqu’un de l’équipe.',
  '{p} aurait gagné 3 000 € au grattage et ne dit rien.', '{p} mangerait les frites des clients qui partent.', '{p} aurait été vu[/e] en train de parler à la machine à glaces.', '{p} aurait refusé une promotion.', '{p} dormirait parfois dans la réserve.',
  '{p} écrirait des poèmes sur les cartons.', '{p} serait le cousin caché du directeur régional.', '{p} aurait un diplôme d’astronomie.', '{p} aurait renversé la sauce sur le costume du manager. Exprès.', '{p} préparerait un énorme coup contre {2}.'
];
function rumorDo(i) {
  const j = S.job, r = j && j.rum && j.rum; if (!r || r.r) return; const p = PP(r.p), p2 = PP(r.q); if (!p) { j.rum = null; return; } vivify(p);
  const o = [
    () => { popAdd(3); p.mood = clamp(p.mood - 8); const g = chance(0.35); if (g) { E(p, {rel: -13, mem: 'Tu as répandu une rumeur sur [lui/elle]'}); } return g ? 'Ça fait le tour du resto en onze minutes. {p} a su que ça venait de toi.' : 'Ça fait le tour du resto en onze minutes. Personne ne sait d’où ça vient.'; },
    () => { E(p, {rel: 9, mood: 4, mem: 'Tu as démenti une rumeur sur [lui/elle]'}); popAdd(1); return 'Tu coupes court devant tout le monde. {p} l’apprend dans l’heure.'; },
    () => { const v = r.v; E(p, {rel: 6}); p.know.tr = 1; return v ? '« … C’est vrai. Mais comment tu sais ? » Vous riez. Le secret restera entre vous.' : '« N’IMPORTE QUOI ! C’est qui qui raconte ça ?! » {p} mène l’enquête. Tu es de son côté.'; },
    () => 'Tu as mieux à faire. La rumeur meurt toute seule, un mardi.'][i]();
  r.r = G(p, o, p2); if (r.mem) r.mem = null; S.flags.rums = (S.flags.rums || 0) + 1;
}
function issueDo(i) {
  const j = S.job, s = j && j.iss; if (!s || s.r) return; const o = ISSUES[s.k][1][i], c = [];
  for (const k in o[1]) { j.clan[k] = clamp(j.clan[k] + o[1][k]); c.push(CLANS[k].e + ' ' + (o[1][k] > 0 ? '+' : '−') + Math.abs(o[1][k])); for (const p of jobTeam()) if (clanOf(p) === k) { p.rel = clamp((p.rel || 50) + o[1][k] / 3); } }
  if (o[2]) { j.rel = clamp(j.rel + o[2]); c.push('🧑‍💼 ' + (o[2] > 0 ? '+' : '−') + Math.abs(o[2])); }
  s.r = o[0]; s.c = c; popAdd(Object.values(o[1]).reduce((a, b) => a + b, 0) / 8);
}
const canPickPost = () => S.job.rel >= 38 || S.job.freeP === S.t || S.job.rank >= 3;
const PEFF = {grill: 'Perf +, un peu de stress', frites: 'Régulier, sans surprise', montage: 'Perf et compétence +', caisse: 'Pourboires et réputation +', drive: 'Perf ++, stress ++', salle: 'Tranquille : stress −, popularité +'};

// ---------- Mettre la vie au boulot en route ----------
function jobInit() {
  const j = S.job; if (!j) return; j.mates = j.mates.filter(id => PP(id)); while (j.mates.length < 5) j.mates.push(freshPerson('mate', {}, jobTeam()).id);
  jobTeam().forEach(vivify); const b = PP(j.boss); if (b) vivify(b); if (!j.v2) { j.v2 = 1; surNew(j); knit(jobTeam()); j.pop = j.pop == null ? 48 : j.pop; j.clan = {a: 48, j: 52, d: 42}; j.eom = 0; j.post = j.post || pick(['frites', 'montage', 'salle']); j.dec = decPick('job', JDEC, jobTeam(), null, 3); chatNew('job', jobTeam(), false); chatNew('job', jobTeam(), false); newRumor(); if (S.job.rank >= 3) leadInit(); }
  if (!jobPosts().includes(j.post)) j.post = 'montage'; for (const p of jobTeam()) clanOf(p);
}
function leadInit() { S.job.lead = S.job.lead || {posts: autoPosts(jobPosts(), jobTeam()), sc: null}; }
function leadBoard() { const L = S.job.lead, ids = S.job.mates; for (const k in L.posts) if (L.posts[k] !== 'me' && !ids.includes(L.posts[k])) delete L.posts[k]; return boardFit(jobPosts(), L.posts).map(x => L.posts[x.k] === 'me' ? {k: x.k, me: true, v: jsk()[x.k]} : x); }
function newRumor() { const T = jobTeam(); if (T.length < 2) return; const s = T.slice().sort(() => Math.random() - 0.5); S.job.rum = {i: ri(0, RUMS.length - 1), p: s[0].id, q: s[1].id, v: chance(0.4), r: null}; }
function jobLife() {
  const j = S.job; if (!j) return; jobInit(); const T = jobTeam(), sk = jsk();
  // ton poste
  if (!canPickPost() && chance(0.6)) { j.post = pick(['salle', 'frites', 'salle']); note('🧑‍💼 Le manager t’a mis au poste : ' + POSTS[j.post].n.toLowerCase() + '.'); }
  const P = j.post; sk[P] = clamp(sk[P] + rnd(1.2, 2.6) * (sk[P] > 75 ? 0.5 : 1), 0, 99);
  const pe = {grill: {perf: 2, stress: 1.5}, frites: {perf: 0.5}, montage: {perf: 1.5, skill: 0.4}, caisse: {rep: 0.3}, drive: {perf: 3, stress: 3}, salle: {stress: -2.5}}[P]; for (const k in pe) S[k] = clamp(S[k] + pe[k]); if (P === 'caisse') S.cash += ri(15, 60); if (P === 'salle') popAdd(1);
  // ambiance
  const ha = avg(T.map(p => p.rel)); S.happy = clamp(S.happy + (ha - 50) * 0.03); if (j.pop > 70) S.stress = clamp(S.stress - 1.5); j.pop = clamp(j.pop + (50 - j.pop) * 0.03);
  for (const k in CLANS) j.clan[k] = clamp(j.clan[k] + (48 - j.clan[k]) * 0.04);
  if (j.clan.d > 72) j.rel = clamp(j.rel + 1); if (j.clan.a > 72) S.stress = clamp(S.stress - 1.5); if (j.clan.j > 72) S.happy = clamp(S.happy + 1);
  for (const p of T) { driftPerson(p, {post: pick(jobPosts()), target: 50 + (j.fav === p.id ? 8 : 0) + (p.fl.duo ? 6 : 0) + (p.rel - 50) * 0.12, tired: rnd(-6, 5)}); storyMonth(p); }
  driftBonds(T);
  // ta zone, si tu diriges
  if (j.rank >= 3 && j.rank <= 6) { leadInit(); const b = leadBoard(), F = avg(b.map(x => x.v)), m = avg(T.map(p => p.mood)); j.lead.sc = Math.round(clamp(F * 0.7 + m * 0.3)); S.perf = clamp(S.perf + (j.lead.sc - 50) * 0.1); for (const x of b) if (x.p) x.p.sk[x.k] = clamp(x.p.sk[x.k] + 0.6); }
  // employé du mois
  const ys = S.perf * 0.6 + (j.srv ? j.srv.s * 0.35 : 14) + j.rel * 0.14 + j.pop * 0.1 + (j.camp || 0), ms = T.map(p => ({p, v: avg(Object.values(p.sk)) * 0.75 + p.mood * 0.25 + (j.fav === p.id ? 14 : 0) + rnd(-4, 16)})).sort((a, b) => b.v - a.v);
  if (j.rank < 6) { if (ms.length && ys > ms[0].v) { j.eom = (j.eom || 0) + 1; j.eomL = 'me'; S.cash += Math.round(80 * S.eco.infl); E(null, {rep: 1, perf: 2, happy: 4}); note('🏅 Tu es l’employé du mois ! +' + fmt(80 * S.eco.infl)); if (j.eom === 1) logm('🏅 Employé du mois chez ' + RIVALS[j.ch].n); ach('eom'); for (const x of T) if (['ambi', 'drama'].includes(x.trait)) x.rel = clamp(x.rel - 4); } else if (ms.length) { j.eomL = ms[0].p.id; ms[0].p.mood = clamp(ms[0].p.mood + 9); } }
  j.camp = 0; j.srv = null;
  if (!j.fav || !j.mates.includes(j.fav) || chance(0.06)) j.fav = chance(0.75) ? pick(T.filter(p => clanOf(p) === 'd').concat(T)).id : null;
  j.dec = decPick('job', JDEC, T, null, chance(0.5) ? 3 : 2); chatNew('job', T, false); if (chance(0.75)) chatNew('job', T, false); if (chance(0.3)) chatNew('job', T, false);
  surNew(j); newRumor(); j.iss = !j.iss || j.iss.r || S.t - j.iss.t >= 2 ? (chance(0.55) ? {k: pick(Object.keys(ISSUES).filter(k => !j.iss || k !== j.iss.k)), t: S.t, r: null} : null) : j.iss;
  // départs naturels
  const gone = T.find(p => !p.st && p.mood < 16 && p.rel < 60 && chance(0.25)) || (chance(0.025) ? pick(T.filter(p => !p.st && p.rel < 70)) : null); if (gone) { note('🚪 ' + first(gone) + ' quitte le resto.'); logm('🚪 ' + gone.n + ' quitte ' + RIVALS[j.ch].n + '.'); leaveTeam(gone, 'contact'); }
}

// ---------- Le mois des équipes de tes restos ----------
function quitModal(p, u) {
  const k = otherRival(u.br), a = inf(120);
  return {e: '🚪', cat: 'team', id: 'crewquit', title: first(p) + ' veut partir', text: bub(p, Gh(p, '« J’en peux plus. J’ai une place chez ' + rr(k) + '. Je voulais te le dire en face. »')), choices: [
    {l: 'L’écouter jusqu’au bout', f: () => { if (chance(0.35 + relOf(p) / 160)) { E(p, {rel: 9, mood: 18, loyal: 14, mem: 'Tu l’as écouté' + (p.g === 'f' ? 'e' : '') + ' quand ' + (p.g === 'f' ? 'elle' : 'il') + ' voulait partir'}); return first(p) + ' reste. « Personne ne m’avait posé la question. »'; } leaveTeam(p, 'contact', u); return first(p) + ' part quand même, mais en bons termes.'; }},
    {l: 'Augmentation : ' + fmt(a) + '/mois', f: () => { p.bonus = (p.bonus || 0) + 120; E(p, {mood: 20, loyal: 18, rel: 3}); return first(p) + ' range sa lettre de démission. Pour l’instant.'; }},
    {l: '« Bonne route. »', f: () => { for (const x of teammates(p)) if (x.v2 && bondOf(p, x) > 30) x.mood = clamp(x.mood - 6); leaveTeam(p, relOf(p) < 25 && chance(0.4) ? 'rival' : 'contact', u); return first(p) + ' s’en va.'; }}]};
}
function crewMonth(u, L) {
  const T = teamOf(u); if (!u.live || !T.length || u.build > 0) return; T.forEach(vivify); fixPosts(u);
  const load = L ? L.load || 0 : 0, mgr = PP(u.mgr), cnt = {}; for (const k in u.posts) cnt[u.posts[k]] = (cnt[u.posts[k]] || 0) + 1; const chef = T.some(p => p.grade >= 3), rk = T.slice().sort((a, b) => Math.max(...Object.values(b.sk)) - Math.max(...Object.values(a.sk)));
  for (const p of T) {
    const mine = Object.keys(u.posts).filter(k => u.posts[k] === p.id), pos = rk.indexOf(p) / Math.max(1, T.length - 1);
    driftPerson(p, {post: mine.length ? mine[S.t % mine.length] : null, train: u.train, target: 52 + [-5, 4, 11][u.wage || 0] + (S.co.perk || 0) * 0.8 + (p.rel - 50) * 0.16 - Math.max(0, load - 0.95) * 28 + (u.plan === 'equi' ? 4 : u.plan === 'renta' ? -7 : pos < 0.5 ? 7 : -5) + Math.min(9, (p.bonus || 0) / 28) + (mgr ? (mgr.comp - 50) * 0.08 : 0) + (p.fl.duo && PP(p.fl.duo) ? 5 : 0) - S.crime.black * 16 + (chef ? 1.5 : 0) + (u.rs && u.rs.pause ? 2 : 0),
      tired: (u.plan === 'renta' ? -8 : 1) - (load > 0.95 ? 7 : 0) - (u.late ? 3 : 0) - (cnt[p.id] > 1 ? 5 : 0) + (u.clim && [5, 6, 7].includes(S.m) ? 3 : 0)});
    storyMonth(p); if (!p.fl.fault && !(p.fl.calm > S.t) && chance({pause: 0.14, gratteur: 0.1, gaffeur: 0.1, drama: 0.07}[p.trait] || 0.03)) p.fl.fault = 1;
    if (p.trial > 0 && --p.trial === 0) { if (S.t - (u.seen || 0) <= 3) pushModal(trialModal2(p)); }
  }
  mentMonth(u, T); driftBonds(T); const act = isMine(u) && S.t - (u.seen || -9) <= 2 && !JAILED();
  if (act) { chatNew(u.id, T, true); if (chance(0.5)) chatNew(u.id, T, true); const q = T.find(p => !p.st && p.mood < 20 && !(p.off > 0) && (p.loyal || 50) < 46 && chance(0.3)); if (q && !Q.some(m => m.id === 'crewquit')) pushModal(quitModal(q, u)); }
  else { const q = T.find(p => !p.st && p.mood < 14 && chance(0.12)); if (q) { leaveTeam(q, 'contact', u); if (isMine(u)) note('🚪 ' + first(q) + ' a quitté ' + unitName(u) + '.'); } }
  if (teamOf(u).length < 2) { const n = freshPerson('crew', {unit: u.id}, teamOf(u)); joinBonds(n, teamOf(u)); } fixPosts(u);
}
function peopleMonth() {
  S.chat = S.chat || {}; bdayForgot();
  if (S.job) uniq(jobTeam()); if (S.job && !JAILED()) jobLife();
  if (S.co) {
    const live = S.co.units.filter(u => u.live).sort((a, b) => isMine(b) - isMine(a) || (b.seen || 0) - (a.seen || 0));
    for (const u of live) { uniq(teamOf(u)); crewMonth(u, u.last); }
    for (const u of live.slice(14)) { for (const p of teamOf(u)) if (!(p.grade >= 3) && relOf(p) < 72) delete S.ppl[p.id]; u.live = 0; u.posts = null; delete S.chat[u.id]; }
  }
  for (const k in S.chat) if (k !== 'job' && !unitById(k)) delete S.chat[k]; if (!S.job) delete S.chat.job;
  // le carnet d'adresses
  for (const p of contacts()) { vivify(p); p.nrj = clamp(p.nrj + (65 - p.nrj) * 0.2); p.mood = clamp(p.mood + (60 - p.mood) * 0.15 + rnd(-5, 5)); p.rel = clamp(p.rel - (p.rel > 50 ? 0.7 : 0)); if (S.m === 0) p.age++; if (storyDue(p) && relOf(p) < 60) p.story.at = S.t + 6; storyMonth(p); }
  const b = PP(S.bff); if (S.bff && !b) S.bff = null; else if (b) { S.happy = clamp(S.happy + 1.2); S.stress = clamp(S.stress - 1); if (S.cash < -400 && S.t - (S.flags.bffL || -99) > 10) { S.flags.bffL = S.t; S.cash += 600; note('🫶 ' + first(b) + ' te dépanne de 600 €. « Me rembourse pas. »'); } }
  if (S.cand && S.cand.t < S.t) cleanCands();
}
// ce qui t'attend quelque part (pastilles)
function teamBadge() {
  let n = 0; if (JAILED()) return 0;
  if (S.job) { n += chatUnread('job') + jobTeam().filter(p => storyDue(p) || bdayDue(p)).length + (S.job.iss && !S.job.iss.r ? 1 : 0); }
  if (S.co) for (const u of S.co.units) if (u.live && S.t - (u.seen || -9) <= 2) n += chatUnread(u.id) + teamOf(u).filter(p => storyDue(p) || bdayDue(p)).length;
  return n + contacts().filter(p => storyDue(p) && relOf(p) >= 60).length;
}
// ---------- Nouvelles situations surprises avec tes gens ----------
const TV = (id, w, cd, c, m) => EVENTS.push({id, w, cd, c, m: () => { const x = m(); if (!x) return null; x.cat = x.cat || 'team'; return x; }});
// les histoires d'équipe arrivent dans ton resto à toi
const liveU = () => S.co ? S.co.units.filter(u => isMine(u) && u.live && teamOf(u).length >= 2 && !(u.build > 0)) : [];
TV('t_chambre', 1.2, 16, () => isBoss() && liveU().length, () => { const u = pick(liveU()), T = teamOf(u), a = pick(T), b = pick(T.filter(x => x !== a)); vivify(a); vivify(b); return {e: '🧊', title: 'Enfermés dans la chambre froide', text: `<p>${esc(first(a))} et ${esc(first(b))} sont coincés dans la chambre froide depuis vingt minutes. On les entend… chanter ?</p>`, choices: [{l: 'Ouvrir tout de suite', f: () => { setBond(a, b, 18); a.rel = clamp(relOf(a) + 4); b.rel = clamp(relOf(b) + 4); return 'Ils sortent bleus, hilares, et meilleurs amis.'; }}, {l: 'Attendre la fin de la chanson', f: () => { setBond(a, b, 34); a.nrj = clamp(a.nrj - 10); b.nrj = clamp(b.nrj - 10); return 'Quatre couplets. Une amitié pour la vie. Un petit rhume aussi.'; }}, {l: 'Les filmer par le hublot', f: () => { for (const p of [a, b]) p.rel = clamp(relOf(p) - 5); u.boost += 0.06; return 'La vidéo cartonne. Eux, un peu moins contents.'; }}]}; });
TV('t_tcouple', 1, 18, () => isBoss() && homeCrew().some(p => p.v2 && p.fl.duo && PP(p.fl.duo)), () => { const a = homeCrew().find(p => p.v2 && p.fl.duo && PP(p.fl.duo)), b = PP(a.fl.duo), n = [a, b].map(first).join(' et '); return {e: '💑', title: 'Scène de ménage au comptoir', text: `<p>${esc(n)} se disputent devant les clients. Une histoire de lave-vaisselle et de « ta mère ».</p>`, choices: [{l: 'Les envoyer dehors dix minutes', f: () => { setBond(a, b, 10); return 'Ils reviennent main dans la main. Personne ne comprend rien au couple.'; }}, {l: 'Lancer un vote dans la salle', f: () => { if (chance(0.5)) { const u = unitById(a.unit); if (u) u.boost += 0.05; return 'La salle vote. ' + first(a) + ' gagne 14 à 9. Tout le monde rit.'; } setBond(a, b, -60); a.mood = clamp(a.mood - 14); b.mood = clamp(b.mood - 14); return 'Mauvaise idée. Silence. Rupture. Au milieu des plateaux.'; }}, {l: 'Changer un des deux d’horaire', f: () => { a.mood = clamp(a.mood - 4); b.mood = clamp(b.mood - 4); return 'Ils se croisent à 15 h. Ça leur suffit.'; }}]}; });
TV('t_deb', 1.3, 14, () => isBoss() && homeCrew().some(p => p.v2 && avg(Object.values(p.sk)) > 52), () => { const p = homeCrew().filter(x => x.v2).sort((a, b) => avg(Object.values(b.sk)) - avg(Object.values(a.sk)))[0], u = unitById(p.unit), k = otherRival(u ? u.br : ''); return {e: '🎣', title: 'On veut te piquer ' + first(p), text: bub(p, Gh(p, '« ' + rr(k) + ' m’a appelé[/e]. Ils me proposent 200 € de plus. Je voulais t’en parler d’abord. »')), choices: [{l: 'S’aligner', s: fmt(inf(200)) + '/mois', f: () => { p.bonus = (p.bonus || 0) + 200; E(p, {loyal: 22, rel: 6, mood: 12, mem: 'Tu t’es aligné pour [le/la] garder'.replace('[le/la]', p.g === 'f' ? 'la' : 'le')}); return first(p) + ' déchire l’offre. En tout petits morceaux.'; }}, {l: 'Jouer la carte de l’équipe', s: 'Selon votre relation', f: () => { if (chance(relOf(p) / 110)) { E(p, {rel: 6, loyal: 10}); return '« T’as raison. On est bien, ici. »'; } leaveTeam(p, 'contact', u); return first(p) + ' part. « Désolé. C’est 200 €. »'; }}, {l: '« Vas-y, je ne te retiens pas. »', f: () => { leaveTeam(p, relOf(p) < 35 ? 'gone' : 'contact', u); return 'Le grill est un peu plus silencieux.'; }}]}; });
TV('t_ancien', 1.1, 20, () => isBoss() && contacts().some(p => relOf(p) >= 60 && !p.riv && !p.fl.owner), () => { const p = pick(contacts().filter(x => relOf(x) >= 60 && !x.riv && !x.fl.owner)), u = S.co.units.find(x => teamOf(x).length < headsMax(x) && !(x.build > 0)); if (!u) return null; vivify(p); return {e: '📞', title: 'Un ancien au bout du fil', text: bub(p, Gh(p, '« Salut… J’ai perdu mon boulot. Tu cherches pas quelqu’un, par hasard ? »')), choices: [{l: 'L’embaucher à ' + unitName(u), f: () => { const m = personAct(p.id, 'join'); const c = m && m.choices && m.choices[0]; return c && c.f ? c.f() : 'Il faut d’abord faire de la place dans l’équipe.'; }}, {l: 'L’aider à trouver ailleurs', f: () => { E(p, {rel: 9, mem: 'Tu l’as aidé' + (p.g === 'f' ? 'e' : '') + ' à retrouver un boulot'}); return 'Trois coups de fil plus tard, c’est réglé.'; }}, {l: '« Désolé, on est complets. »', f: () => { E(p, {rel: -8}); return '« Pas grave. » C’était un peu grave.'; }}]}; });
TV('t_bff', 1, 26, () => S.bff && PP(S.bff) && S.crime.prison <= 0, () => { const p = PP(S.bff); return {e: '🫶', cat: 'life', title: first(p) + ' a besoin de toi', text: bub(p, Gh(p, pick(['« Je me marie. Tu serais mon témoin ? Dis oui. DIS OUI. »', '« J’ai fait une bêtise. Tu peux venir me chercher ? Je suis… dans un arbre. »', '« J’ai deux billets pour la mer. Demain. Tu viens et tu poses pas de questions. »']))), choices: [{l: 'J’arrive', f: () => { E(p, {rel: 8, happy: 9, stress: -9, mem: 'Tu es venu tout de suite'}); return 'Le genre de journée qu’on raconte pendant vingt ans.'; }}, {l: '« Là, je peux vraiment pas. »', f: () => { E(p, {rel: -14, happy: -5}); if (relOf(p) < 60) S.bff = null; return '« … Ok. » Ce « ok » pèse une tonne.'; }}]}; });
TV('t_rivalc', 1.4, 12, () => isBoss() && contacts().some(p => p.riv), () => { const p = pick(contacts().filter(x => x.riv)), r = faceOf(p); return {e: '😤', title: first(p) + ' te provoque', text: `<div class="narr">${face(p, 60)}<p>${Gh(p, 'Sur la vitrine de {p}, une affiche : « Ici, le patron sait cuisiner. » Avec une flèche vers chez toi.')}</p></div>`, choices: [{l: 'Répondre avec humour', f: () => { if (chance(0.6)) { if (r) r.face.pow = clamp(r.face.pow - 6); return ok('Ton affiche : « Ici, le patron sait lire. » La rue a choisi son camp.', {rep: 2, happy: 4}); } return ok('Ta blague est tombée à plat. Avec l’affiche.', {rep: -1}); }}, {l: 'Aller lui parler', f: () => { E(p, {rel: 8}); return 'Un café. Un peu tendu. Mais un café.'; }}, {l: 'Ignorer', f: () => { if (r) r.face.pow = clamp(r.face.pow + 4); return 'La flèche est toujours là. Elle clignote, maintenant.'; }}]}; });
TV('t_photoeq', 0.9, 24, () => (isBoss() && liveU().length) || (isEmp() && jobTeam().length > 3), () => ({e: '📸', cat: 'talk', title: 'La photo d’équipe', text: '<p>Tout le monde est là, pour une fois. Quelqu’un propose une photo. Le retardateur est réglé sur dix secondes.</p>', choices: [{l: 'Tout le monde fait une grimace', f: () => { for (const p of (S.job ? jobTeam() : crewChars())) if (p.v2) { p.mood = clamp(p.mood + 6); p.rel = clamp((p.rel || 50) + 3); } return ok('Elle est affreuse. Elle est parfaite. Elle est affichée partout.', {happy: 5}); }}, {l: 'Une photo sérieuse, bras croisés', f: () => { for (const p of (S.job ? jobTeam() : crewChars())) if (p.v2) p.mood = clamp(p.mood + 3); return ok('On dirait la pochette d’un album de rock.', {rep: 1}); }}, {l: 'Rater le retardateur', f: () => ok('On ne voit que ton dos qui court. C’est ta préférée.', {happy: 6})}]}));
