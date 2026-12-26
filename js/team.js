'use strict';
// ===================== ÉQUIPES : fiches, actions, recrutement, sanctions, carnet d'adresses =====================
const unitById = id => S.co ? S.co.units.find(u => u.id === id) || null : null;
const isMate = p => !!(S.job && S.job.mates.includes(p.id));
const isBossP = p => !!(S.job && S.job.boss === p.id);
const contacts = () => Object.values(S.ppl).filter(p => p.role === 'contact');
const usedP = (k, p) => !!S.used[k + ':' + p.id];
const useP = (k, p) => { S.used[k + ':' + p.id] = 1; };
const JAILED = () => S.crime.prison > 0;

// ---------- L'équipe d'un resto ----------
const headsMax = u => HEADS[u.kind] + 2;
function ensureTeam(u) {
  const T = teamOf(u); T.forEach(vivify);
  if (!u.live) { while (T.length < HEADS[u.kind]) { const p = freshPerson('crew', {unit: u.id, t: u.opened || S.t}, T); p.since = u.opened || S.t; T.push(p); } u.live = 1; knit(T); u.posts = null; }
  if (!u.plan) u.plan = 'equi'; if (isMine(u)) u.seen = S.t; if (!u.posts) u.posts = autoPosts(postsOf(u), T); fixPosts(u);
  return T;
}
const bossHere = u => !S.job && !JAILED() && isMine(u);
function fixPosts(u) { const ids = teamOf(u).filter(p => !(p.off > 0) && !inCost(p)).map(p => p.id); for (const k in u.posts) if (u.posts[k] === 'me' ? !bossHere(u) : !ids.includes(u.posts[k])) delete u.posts[k]; if (bossHere(u) && !Object.values(u.posts).includes('me')) { const free = postsOf(u).find(k => !u.posts[k]); if (free) u.posts[free] = 'me'; } }
const meSk = () => 34 + S.skill * 0.55;
function unitBoard(u) { fixPosts(u); return boardFit(postsOf(u), u.posts).map(x => u.posts[x.k] === 'me' ? {k: x.k, me: true, v: meSk() * (1.05 - S.stress / 400)} : x); }
// Effet de l'équipe sur le resto (neutre si tu n'es jamais venu)
function teamMods(u) {
  if (!u.live || !u.posts) return null;
  const b = unitBoard(u), T = teamOf(u).filter(p => !(p.off > 0)), g = k => { const x = b.find(y => y.k === k); return x ? x.v : EXTRA; }, F = avg(b.map(x => x.v)), mood = T.length ? avg(T.map(p => p.mood)) : 55;
  let co = 0, n = 0; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { co += bondOf(T[i], T[j]); n++; } co = n ? co / n : 0;
  const chef = T.some(p => p.grade >= 3), pl = u.plan || 'equi';
  return {F, mood, co, cap: clamp(1 + (F - 46) / 420 + co / 2500 + (chef ? 0.015 : 0) + (pl === 'renta' ? 0.02 : 0), 0.92, 1.13), clean: clamp((g('salle') - 46) * 0.14, -5, 6), mor: clamp((mood - 53) * 0.22 + co * 0.03 + (chef ? 1.5 : 0), -9, 9),
    T: clamp((g('caisse') - 48) / 900 + (g('montage') - 48) / 1300, -0.04, 0.07), cost: sum(T, p => p.bonus || 0) * S.eco.infl, food: pl === 'renta' ? 0.992 : 1};
}
function leaveTeam(p, how, u) {
  if (p.st) return;   // les personnages de l'histoire ne s'en vont que dans l'histoire
  const mate = isMate(p); u = u || unitById(p.unit);
  if (mate) { S.job.mates = S.job.mates.filter(x => x !== p.id); const n = freshPerson('mate', {}, jobTeam()); S.job.mates.push(n.id); joinBonds(n, jobTeam()); }
  if (u && u.posts) for (const k in u.posts) if (u.posts[k] === p.id) delete u.posts[k];
  if (u && u.mgr === p.id) u.mgr = null;
  p.unit = null; p.trial = 0; p.off = 0; p.bonus = 0;
  if (how === 'gone') { delete S.ppl[p.id]; return; }
  p.role = 'contact'; p.met = p.met || (mate ? 'ancien collègue' : 'ancien de ton équipe'); p.sinceC = S.t; trimBook();
  if (how === 'rival') toRival(p, u);
}
function joinBonds(n, T) { for (const x of T) if (x !== n) setBond(n, x, ri(-20, 35)); }
function trimBook() { const a = contacts().filter(p => !p.riv).sort((x, y) => Math.abs((y.rel || 50) - 45) - Math.abs((x.rel || 50) - 45)); for (const p of a.slice(14)) delete S.ppl[p.id]; }
// quand tu quittes un job, les gens restent (ou pas) dans ta vie
function closeJob() {
  if (!S.job) return; const T = jobTeam(), b = PP(S.job.boss);
  for (const p of T) { vivify(p); if ((p.rel >= 55 || p.rel <= 22) && p.id !== S.partner) { p.role = 'contact'; p.met = 'ancien collègue chez ' + RIVALS[S.job.ch].n; p.sinceC = S.t; } else if (p.id !== S.partner) delete S.ppl[p.id]; }
  if (b && b.id !== S.partner) { vivify(b); if (S.job.rel >= 72) { b.rel = S.job.rel; b.role = 'contact'; b.met = 'ton ancien manager chez ' + RIVALS[S.job.ch].n; b.sinceC = S.t; } else delete S.ppl[b.id]; }
  trimBook();
}
function quitJob() { closeJob(); S.job = null; if (S.chat) delete S.chat.job; }
// la boîte disparaît : les proches gardent ton numéro
function dropTeams() { for (const p of crewChars().concat(managers(), Object.values(S.ppl).filter(x => x.role === 'zon'))) if (p.v2 && relOf(p) >= 62) leaveTeam(p, 'contact'); else delete S.ppl[p.id]; if (S.chat) for (const k in S.chat) if (k !== 'job') delete S.chat[k]; S.rv = null; S.tu = null; S.cand = null; }
function toRival(p, u) {
  p.riv = 1; u = u || (S.co && pick(S.co.units.filter(x => !(x.build > 0)))); logm('🥊 ' + p.n + ' devient ton concurrent.');
  if (u) { const r = rs(u); r.face = {k: null, n: 'Chez ' + first(p), e: '😤', pid: p.id, pow: ri(42, 58), price: -1, q: clamp(45 + avg(Object.values(p.sk || {a: 50})) * 0.4, 40, 90), spy: 0, t: S.t}; note('🥊 ' + first(p) + ' ouvre un resto en face de ' + unitName(u) + ' !'); }
}
const ROLE_SH = {machine: 'brute', sportif: 'brute', leader: 'brute', perfect: 'compta', ancien: 'compta', ambi: 'compta', gratteur: 'chauffeur', gaffeur: 'chauffeur', pause: 'guet', timide: 'guet', influ: 'guet', artiste: 'guet', tchatche: 'diplo', comique: 'diplo', drama: 'diplo', raleur: 'diplo'};
function toShadow(p) {
  if (!S.mil.on || S.mil.crew.length >= crewMax()) return false;
  const role = ROLE_SH[p.trait] || 'guet', sk = clamp(1 + Math.round(avg(Object.values(p.sk || {a: 50})) / 24), 1, 4);
  S.mil.crew.push({id: uid(), n: p.n, e: p.e, g: p.g, role, sk, loy: clamp(relOf(p) + 8), sal: Math.round(SHADOW[role].sal * (0.6 + sk * 0.35) / 50) * 50});
  logm('🤫 ' + p.n + ' rejoint ton équipe de l’ombre (' + SHADOW[role].n.toLowerCase() + ').'); leaveTeam(p, 'gone'); ach('bascule'); return true;
}

// ---------- La fiche d'une personne ----------
function personHtml(p) {
  const K = p.know || {}, B = p.role === 'crew', un = uniform(p), f = [];
  const post = B ? Object.entries((unitById(p.unit) || {}).posts || {}).filter(([k, v]) => v === p.id).map(([k]) => POSTS[k].e + ' ' + POSTS[k].n).join(' + ') : '';
  if (K.tr) f.push('🎭 ' + traitN(p)); if (K.hob) f.push(HOBS[p.hob].e + ' ' + cap1(HOBS[p.hob].n)); if (K.sit) f.push(SITS[p.sit].e + ' ' + cap1(SITS[p.sit].n)); if (K.dream) f.push(DREAMS[p.dream].e + ' Rêve : ' + DREAMS[p.dream].n);
  const line = p.off > 0 ? '🏖️ Absent' + (p.g === 'f' ? 'e' : '') + ' encore ' + p.off + ' mois' : B ? gradeN(p) + (p.trial ? ' · 🧪 à l’essai (' + p.trial + ' mois)' : '') + (inCost(p) ? ' · 🧸 dans le costume' : post ? ' · ' + post : ' · en renfort') : isMate(p) ? 'Collègue' + (S.job.fav === p.id ? ' · 👑 chouchou du manager' : '') : isBossP(p) ? 'Ton manager' : p.role === 'contact' ? cap1(p.met || 'contact') : p.id === S.partner ? 'Ta moitié' : p.role === 'mgr' ? (p.g === 'f' ? 'Directrice' : 'Directeur') + ' · ' + esc(unitById(p.unit) ? unitName(unitById(p.unit)) : 'sans affectation') + (K.tr ? '' : ' · ' + traitS(p)) : p.role === 'zon' ? (p.g === 'f' ? 'Directrice régionale' : 'Directeur régional') + ' · ' + zonU(p).length + ' restos' : '';
  return `<div class="pcard">${face(p, 76, un)}<div><b>${esc(p.n)}</b><small>${p.age} ans · ${esc(line)}</small>${f.length ? `<div class="chips">${f.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : '<small class="mut">Tu ne sais pas encore grand-chose sur ' + (p.g === 'f' ? 'elle' : 'lui') + '. Discutez.</small>'}</div></div>` +
    `<div class="gauge"><span>❤️ ${relW(relOf(p))}</span><i><b style="width:${clamp(relOf(p))}%;background:${relOf(p) >= 60 ? 'var(--good)' : relOf(p) < 35 ? 'var(--bad)' : 'var(--mus)'}"></b></i><em>${Math.round(relOf(p))}</em></div>` +
    (p.role === 'contact' && !p.v2 ? '' : `<div class="gauge"><span>😊 ${cap1(moodW(p))}</span><i><b style="width:${clamp(p.mood)}%;background:${p.mood >= 60 ? 'var(--good)' : p.mood < 35 ? 'var(--bad)' : 'var(--mus)'}"></b></i><em>${Math.round(p.mood)}</em></div><div class="gauge"><span>⚡ Énergie</span><i><b style="width:${clamp(p.nrj)}%;background:${p.nrj >= 55 ? 'var(--good)' : p.nrj < 28 ? 'var(--bad)' : 'var(--mus)'}"></b></i><em>${Math.round(p.nrj)}</em></div>`) +
    (p.role === 'mgr' || p.role === 'zon' ? dirSheet(p) : '') + (B || isMate(p) ? `<div class="skl">${(B ? postsOf(unitById(p.unit) || {kind: 'resto'}) : jobPosts()).map(k => `<span title="${POSTS[k].n}"><i>${POSTS[k].e}</i><b style="height:${Math.round(clamp(p.sk[k]))}%"></b><em>${Math.round(p.sk[k])}</em></span>`).join('')}</div>` : '') +
    mentHtml(p) + knownHint(p) + (p.warn ? `<p class="bad sm">⚠️ ${p.warn} avertissement${p.warn > 1 ? 's' : ''}</p>` : '') +
    (p.mem && p.mem.length ? `<details class="det"><summary>🧠 Ce qu’${p.g === 'f' ? 'elle' : 'il'} n’a pas oublié</summary>${p.mem.map(m => `<div class="logl"><span>${agoTxt(m.t)}</span>${m.v >= 0 ? '💚' : '💔'} ${esc(m.x)}</div>`).join('')}</details>` : '');
}
function agoTxt(t) { const d = S.t - t; return d <= 0 ? 'ce mois-ci' : d === 1 ? 'le mois dernier' : d < 12 ? 'il y a ' + d + ' mois' : 'il y a ' + Math.floor(d / 12) + ' an' + (d >= 24 ? 's' : ''); }
function personBtns(p) {
  const B = p.role === 'crew', J = isMate(p), H = isBossP(p), C = p.role === 'contact', r = relOf(p), a = [], u = unitById(p.unit), off = p.off > 0 ? 'Absent en ce moment' : false, U = k => off || (usedP(k, p) ? 'Déjà fait ce mois-ci' : false);
  a.push(['talk', storyDue(p) ? '❗' : '💬', storyDue(p) ? 'Il faut que je te parle' : 'Discuter', storyDue(p) ? off : U('talk')]);
  if (isBday(p) && p.role !== 'mgr') a.push(['bday', '🎂', 'Fêter son anniversaire', U('bday')]);
  a.push(['joke', '😂', 'Vanne', U('joke')]);
  if (J || C) {
    if (!C) a.push(['help', '🤝', 'Rendre service', U('help')]);
    a.push(['drink', '🍻', 'Boire un verre', U('drink') || (r < 45 ? 'Vous n’êtes pas assez proches' : S.cash < 20 ? 'Il te faut 20 €' : false)]);
    a.push(['ask', '🙏', 'Demander un coup de main', U('ask') || (r < 58 ? 'Pas encore assez proches' : false)]);
    if (r < 48) a.push(['peace', '🕊️', 'Crever l’abcès', U('peace')]);
    if (!S.partner && p.age >= 18 && S.age >= 18) a.push(['flirt', '💘', 'Tenter ta chance', U('flirt') || (r < 58 ? 'Apprenez à vous connaître' : p.fl.duo ? 'Déjà en couple' : false)]);
    if (C && S.co && S.co.units.length) a.push(['join', '🤝', 'Recruter dans ta boîte', p.riv ? 'C’est ton concurrent' : p.fl.owner ? 'A déjà son propre resto' : r < 50 ? 'Ne te suivrait pas' : false]);
    if (C && p.fl.owner && !p.riv) a.push(['visit', '🍽️', 'Aller manger chez ' + (p.g === 'f' ? 'elle' : 'lui'), U('visit')]);
    if (C && p.riv) a.push(['truce', '🏳️', 'Proposer la paix', U('truce')]);
  }
  if (H) { a.push(['report', '📈', 'Parler de tes résultats', U('report')]); a.push(['idea', '💡', 'Proposer une idée', U('idea')]); a.push(['favor', '🗓️', 'Demander un aménagement', U('favor') || (r < 50 ? 'Ce n’est pas le moment' : false)]); }
  if (B) {
    a.push(['drink', '🍻', 'Boire un verre', U('drink') || (r < 40 ? 'Vous n’êtes pas assez proches' : S.cash < 20 ? 'Il te faut 20 €' : false)]);
    a.push(['praise', '👏', 'Féliciter', U('praise')], ['scold', '😤', 'Recadrer', U('scold')], ['train', '🎓', 'Former', U('train') || (p.nrj < 20 ? 'Trop fatigué' : S.co.cash < 300 ? 'Trésorerie insuffisante' : false)], ['money', '💶', 'Prime ou augmentation', U('money')]);
    a.push(['promo', '⬆️', 'Faire monter en grade', p.grade >= 4 ? 'Déjà tout en haut' : p.trial ? 'Encore à l’essai' : promoWhy(p) || false], ['rest', '🏖️', 'Offrir un congé', off || (S.t - (p.fl.rest || -99) < 6 ? 'Déjà parti il y a peu' : false)]);
    if (p.grade >= 2 && noDir().length) a.push(['lead', '🧑‍💼', 'Nommer directeur', r < 45 ? 'Ne te fait pas assez confiance' : false]);
    a.push(['ment', '🧑‍🏫', p.g === 'f' ? 'Marraine' : 'Parrain', off || (p.fl.men ? 'Forme déjà quelqu’un' : p.trial ? 'Encore à l’essai' : !mentList(p).T.length ? 'Personne à qui apprendre' : false)]);
    if (S.co.units.length > 1) a.push(['move', '🚚', 'Muter ailleurs', U('move') || (p.trial ? 'Encore à l’essai' : S.t - (p.fl.mov == null ? -99 : p.fl.mov) < 6 ? 'Vient déjà de bouger' : false)]);
    a.push(['warn', '⚠️', 'Avertissement', U('warn')], ['fire', '📦', 'Se séparer', false]);
  }
  if (p.role === 'mgr' || p.role === 'zon') { a.push(['praise', '👏', 'Féliciter', U('praise')]); if (u) a.push(['focus', '🎯', 'Fixer une priorité', false], ['dvis', '🕵️', 'Débarquer sans prévenir', S.used.dvis ? 'Une visite surprise par mois' : false]); if (p.role === 'mgr') a.push(['dform', '🎓', 'Former', S.used['df' + p.id] ? 'Déjà fait ce mois-ci' : false]); else a.push(['zone', '🧭', 'Faire le point', false]); a.push(['contract', '🗂️', 'Contrat', false]); }
  if (S.story) { const ok = p.st ? ['talk', 'bday', 'joke', 'help', 'praise', 'train', 'money', 'peace', 'report', 'idea', 'favor'] : ['talk', 'bday', 'joke', 'help', 'peace', 'drink']; return a.filter(x => ok.includes(x[0])); }
  if ((B || J || C) && S.mil.on) a.push(['shadow', '🕶️', 'Un autre genre de taf', U('shadow') || (r < 60 ? 'Il faut plus de confiance (60)' : S.mil.crew.length >= crewMax() ? 'Équipe de l’ombre au complet' : false)]);
  return a;
}
function personModal(id) {
  const p = vivify(PP(id)); if (!p) return null; const jail = JAILED();
  return {e: '👤', cat: 'talk', title: first(p), wide: true, text: personHtml(p) + `<div class="pgrid">${personBtns(p).map(([k, e, l, d]) => { if (jail && !d) d = 'Impossible depuis ta cellule'; return `<button data-a="pa" data-id="${p.id}" data-k="${k}" class="${d ? 'off' : ''} ${(k === 'talk' && e === '❗') || (k === 'bday' && !d) ? 'hot' : ''}" ${d ? `data-why="${esc(d)}"` : ''}><i>${e}</i><span>${esc(l)}</span></button>`; }).join('')}</div>`,
    choices: [{l: 'Fermer'}], re: () => personModal(id)};
}
function promoWhy(p) { const v = Object.values(p.sk).sort((a, b) => b - a), top = (v[0] + v[1]) / 2, need = [48, 57, 65, 72][p.grade]; return top < need ? 'Il faut ' + need + ' de moyenne sur ses 2 meilleurs postes (' + Math.round(top) + ')' : p.grade >= 2 && relOf(p) < 42 ? 'Il faut une meilleure relation' : null; }

const JOKES = ['Pourquoi le burger est allé à l’école ? Pour devenir un peu plus pain-telligent.', 'Que dit une frite à une autre ? « On se fait une petite dorure ? »', 'J’ai demandé un menu sans stress. Ils m’ont donné la carte des vins.', 'Le ketchup a quitté la mayo. Il voyait rouge.', 'Tu connais la blague de la friteuse ? Non ? Laisse, c’est chaud.', 'Un steak entre dans un bar. Le barman : « On ne sert pas de viande saoule. »', 'Mon horoscope dit que je vais rencontrer quelqu’un. C’était le contrôleur.', 'Pourquoi les nuggets ne se battent jamais ? Ils sont trop poulets.', 'J’ai mis mon CV dans la boîte à idées. On m’a répondu « bonne blague ».', 'La salade a démissionné : elle en avait marre d’être à côté de la plaque.', 'Un client voulait un café « comme à la maison ». Je l’ai laissé refroidir.', 'Le pain a fait une dépression. Il se sentait mie-sérable.', 'J’ai compté les graines de sésame. Il en manque trois. J’ouvre une enquête.', 'Le fromage a raté son audition. Il a fondu en larmes.', 'Tu sais comment on appelle un manager qui rit ? Moi non plus.', 'La machine à glaces et moi, on a un point commun : pas avant 14 h.', 'Le cornichon m’a dit un secret. Il m’a mis dans le bocal.', 'Mon régime ? Je saute un repas. Puis je le rattrape.'];
function jokeModal(p) {
  const J3 = JOKES.slice().sort(() => Math.random() - 0.5).slice(0, 3);
  return {e: '😂', cat: 'talk', title: 'Une vanne pour ' + first(p), text: bub(p, G(p, '[Il/Elle] te regarde. C’est le moment.')), choices: J3.map(j => ({l: j, f: () => {
    useP('joke', p); const v = TR(p).like[0] + rnd(-1.4, 1.6) + (p.mood - 50) / 60, T = teammates(p);
    if (v > 0.9) { for (const x of T) if (x.v2) x.mood = clamp(x.mood + 3); return talkEnd(p, esc(j), Gh(p, pick(['[Il/Elle] est plié[/e] en deux. La blague fait le tour de la cuisine.', '[Il/Elle] s’étouffe avec son café. Succès total.', '« NON. » Puis [il/elle] rit pendant quatre minutes.'])), chips(E(p, {rel: 5, mood: 9, happy: 1, pop: p.role === 'crew' ? 0 : 2}))); }
    if (v > -0.4) return talkEnd(p, esc(j), Gh(p, pick(['Un petit rire par le nez. Honorable.', '« C’est nul. Encore une. »', '[Il/Elle] sourit malgré [lui/elle].'])), chips(E(p, {rel: 2, mood: 4})));
    return talkEnd(p, esc(j), Gh(p, pick(['Silence. Un néon clignote.', '« T’es payé pour ça ? »', '[Il/Elle] s’éloigne lentement, sans te quitter des yeux.'])), chips(E(p, {rel: -3, mood: -1, pop: p.role === 'crew' ? 0 : -1}))); }})).concat([{l: 'Finalement, non', f: () => personModal(p.id)}])};
}
const scn = (p, t, ch) => ({e: '💬', cat: 'talk', title: first(p), text: bub(p, Gh(p, t)), choices: ch});
const opt = (p, l, s, f) => ({l: G(p, l), s: s ? G(p, s) : '', f});
const BARS = [
  p => ['Au bar, un karaoké commence. {p} te tend le micro.', [['Chanter comme si ta vie en dépendait', {rel: 11, mood: 10, happy: 5}, 'Le bar entier chante avec vous. Il y a une vidéo. Il y aura toujours une vidéo.'], ['Faire les chœurs', {rel: 7, mood: 7, happy: 3}, 'Tu fais « ouh ouh » avec beaucoup de conviction.'], ['Filmer', {rel: 3, mood: 3}, 'Tu détiens désormais une preuve très puissante.']]],
  p => ['Deux verres plus tard, {p} devient [sérieux/sérieuse] : « Toi, tu veux quoi, vraiment, dans la vie ? »', [['Dire la vérité', {rel: 12, mood: 7, happy: 3}, 'Tu parles longtemps. Pour une fois, quelqu’un écoute vraiment.'], ['« Un kebab. Là, tout de suite. »', {rel: 6, mood: 8}, 'Vous allez au kebab. Il répond à toutes les questions.'], ['« Et toi ? »', {rel: 9, mood: 9}, '[Il/Elle] attendait que tu demandes.']]],
  p => ['Un type au comptoir se moque de votre uniforme.', [['« On se marre plus que toi, en tout cas. »', {rel: 9, mood: 8, rep: 1}, 'Le bar rit. Avec vous.'], ['Lui offrir un bon de réduction', {rel: 7, mood: 7}, 'Il est venu le lendemain. Il a laissé un pourboire.'], ['Partir', {rel: 2}, 'Vous finissez la soirée sur un banc, avec des chips. C’est mieux.']]],
  p => ['{p} te défie aux fléchettes. Le perdant fait la plonge pendant une semaine.', [['Accepter', null, ''], ['« Je préfère parier un café »', {rel: 5, mood: 5}, 'Tu perds un café. Ça va, c’est supportable.']]],
  p => ['Il est 1 h du matin. {p} propose de finir la soirée à la fête foraine.', [['Faire le grand huit', {rel: 10, mood: 11, happy: 6, nrj: -10}, 'Vous hurlez pendant 94 secondes. Vous recommencez.'], ['Gagner une peluche énorme', {rel: 9, mood: 9, cash: -15}, 'Elle s’appelle Gérard. Elle est désormais dans la réserve.'], ['« Demain, je bosse. »', {rel: 1}, '« T’es vieux dans ta tête. » Peut-être.']]],
  p => ['Vous croisez votre pire client, tout gentil, avec un caniche.', [['Le saluer par son nom', {rel: 7, mood: 9, rep: 1}, '« Bonsoir, monsieur Sans-Oignon. » Il a rougi.'], ['Faire comme si de rien n’était', {rel: 4, mood: 4}, 'Le caniche, lui, vous a reconnus.'], ['Caresser le caniche', {rel: 7, mood: 8, happy: 2}, 'Il s’appelle Burger. Tout s’explique.']]]
];
function drinkModal(p) {
  useP('drink', p); S.cash -= 18; const [t, o] = pick(BARS)(p), K = p.know; K.tr = 1; const nx = ['hob', 'sit', 'dream'].find(k => !K[k]); if (nx) K[nx] = 1;
  return {e: '🍻', cat: 'life', title: 'Un verre avec ' + first(p), text: `<div class="narr">${face(p, 60)}<p>${Gh(p, t)}</p></div>` + (nx ? `<p class="mut sm">💡 Au fil de la soirée, tu apprends : ${esc(nx === 'dream' ? 'son rêve, c’est ' + DREAMS[p.dream].n : nx === 'hob' ? 'sa passion, c’est ' + HOBS[p.hob].n : first(p) + ' ' + SITS[p.sit].n)}.</p>` : ''), choices: o.map(([l, ef, a]) => ({l: G(p, l), f: () => {
    if (!ef) { const w = chance(0.5); ef = w ? {rel: 9, mood: 5, happy: 4, stress: -3} : {rel: 8, mood: 10, stress: 3}; a = w ? 'Triple 20. {p} découvre la plonge.' : 'Ta fléchette est dans le plafond. Bonne plonge.'; }
    ef.stress = (ef.stress || 0) - 3; const c = chips(E(p, Object.assign({mem: 'Une soirée mémorable avec toi'}, ef)));
    if (p.role === 'crew') { const q = teammates(p).find(x => x.v2 && relOf(x) < 55 && chance(0.3)); if (q) { q.mood = clamp(q.mood - 5); a += ' Le lendemain, ' + first(q) + ' lâche un « chouchou » entre ses dents.'; } }
    const best = relOf(p) >= 84 && !S.bff && p.role !== 'crew';
    return talkEnd(p, '', Gh(p, a), c, best ? [{l: '« T’es officiellement [mon meilleur pote/ma meilleure pote]. »'.replace(/\[([^\/]*)\/([^\]]*)\]/, p.g === 'f' ? '$2' : '$1'), f: () => { S.bff = p.id; ach('bff'); logm('🫶 ' + p.n + ' devient ton meilleur ami'); remember(p, 'Meilleurs potes, officiellement', 12); return talkEnd(p, '', Gh(p, '« Enfin ! J’attendais que tu le dises. » Accolade. Longue.'), chips(E(p, {mood: 12, happy: 10, stress: -8}))); }}, {l: 'Rentrer dormir', f: () => null}] : [{l: 'Rentrer dormir', f: () => null}]); }}))};
}
function flirtModal(p) {
  useP('flirt', p); const base = (relOf(p) - 45) / 90 + S.rep / 400 + (p.fl.flt || 0);
  const go = (st, d, okA, noA) => () => { const like = TR(p).like[ST_I[st]]; if (chance(clamp(base + like * 0.09 + d, 0.06, 0.88))) {
    const mate = isMate(p); S.partner = p.id; p.rel = Math.max(58, relOf(p)); ach('love'); logm('💘 En couple avec ' + p.n);
    if (mate) { S.job.mates = S.job.mates.filter(x => x !== p.id); const n = freshPerson('mate', {}, jobTeam()); S.job.mates.push(n.id); joinBonds(n, jobTeam()); }
    p.role = 'partner'; if (S.bff === p.id) S.bff = null;
    return talkEnd(p, '', Gh(p, okA) + (mate ? '</p><p class="mut sm">' + Gh(p, '{p} demande à changer de resto, pour ne pas mélanger le boulot et vous deux.') : ''), chips(E(null, {happy: 14, stress: -8})), [{l: 'Le plus beau service de ta vie'}]); }
    p.fl.flt = (p.fl.flt || 0) - 0.08; return talkEnd(p, '', Gh(p, noA), chips(E(p, {rel: -4, happy: -4}))); };
  return scn(p, 'La fermeture. Les chaises sont sur les tables, la musique est basse. {p} range les plateaux en te regardant du coin de l’œil.', [
    opt(p, 'Lui dire simplement ce que tu ressens', 'La franchise', go('f', 0.05, '« … Ça fait des semaines que j’attends que tu le dises. »', '« T’es quelqu’un de bien. Mais je te vois comme un ami. »')),
    opt(p, 'L’inviter à dîner. Ailleurs qu’ici.', 'L’attention', go('e', 0.05, '« Avec des vraies assiettes ? » [Il/Elle] sourit. « D’accord. »', '« C’est adorable… mais je préfère qu’on reste comme ça. »')),
    opt(p, 'Écrire ton numéro sur une boîte à burger', 'L’humour', go('h', 0, 'Un message, dix minutes plus tard : « Le burger était froid. Toi non. »', '[Il/Elle] a recyclé la boîte. Le tri, c’est important.')),
    opt(p, 'Ne rien dire', '', () => personModal(p.id))]);
}

// ---------- Tout ce que tu peux faire avec quelqu'un ----------
function personAct(id, k, v) {
  const p = vivify(PP(id)); if (!p) return null; const b = personBtns(p).find(x => x[0] === k); if (!b) return null; if (b[3]) return String(b[3]); if (JAILED()) return 'Impossible depuis ta cellule';
  const u = unitById(p.unit), back = () => personModal(id), R = (o, t, mine) => talkEnd(p, mine ? esc(G(p, mine)) : '', Gh(p, t), chips(E(p, o))), L = TR(p).like;
  if (k === 'talk' && p.st && typeof sgTalk === 'function') { useP('talk', p); return sgTalk(p); }
  if (k === 'talk') { if (!storyDue(p)) useP('talk', p); S.flags.talks = (S.flags.talks || 0) + 1; if (S.flags.talks >= 30) ach('bavard'); return talkModal(p); }
  if (k === 'joke') return jokeModal(p); if (k === 'bday') return bdayModal(p);
  if (k === 'help') return scn(p, pick(['« Franchement, là, je suis au bout. »', '« T’aurais pas cinq minutes ? Ou une vie de rechange ? »', '« J’ai encore la plonge et les poubelles… »']), [
    opt(p, 'Prendre ses corvées de la semaine', 'Fatigant pour toi', () => { useP('help', p); return R({rel: 8, mood: 8, nrj: 12, stress: 4, pop: 3, mem: 'Tu as fait ses corvées toute une semaine'}, '« T’es un ange. Avec un tablier sale, mais un ange. »'); }),
    opt(p, 'Couvrir son retard de demain', 'Si le manager s’en rend compte…', () => { useP('help', p); return chance(0.25) ? R({rel: 9, mood: 3, boss: -6, mem: 'Tu t’es fait griller pour [lui/elle]'}, 'Le manager a compris. {p} s’en veut, et te respecte deux fois plus.') : R({rel: 10, mood: 7, pop: 2, mem: 'Tu as couvert son retard'}, 'Pas vu, pas pris. « Je te dois tout. »'); }),
    opt(p, 'Lui payer à manger', '12 €', () => { useP('help', p); return R({rel: 5, mood: 7, nrj: 5, cash: -12}, '« Un vrai repas ? Avec une fourchette ? »'); }), {l: 'Une autre fois', f: back}]);
  if (k === 'drink') return drinkModal(p);
  if (k === 'ask') return scn(p, '« Vas-y, dis-moi. De quoi t’as besoin ? »', isMate(p) ? [
    opt(p, '« Tu peux prendre mon service de samedi ? »', 'Tu souffles', () => { useP('ask', p); return R({rel: -4, nrj: -12, stress: -10, happy: 3}, '« Ok. Mais tu me racontes ta soirée en détail. »'); }),
    opt(p, '« Glisse un mot sur moi au manager. »', 'Manager +', () => { useP('ask', p); return R({rel: -3, boss: 6}, 'Le lendemain, le manager te regarde différemment. En mieux.'); }),
    opt(p, '« Montre-moi ton truc au ' + POSTS[bestPost(p)].n.toLowerCase() + '. »', 'Tu progresses à ce poste', () => { useP('ask', p); const bp = bestPost(p); jsk()[bp] = clamp(jsk()[bp] + 6, 0, 99); return R({rel: 1, skill: 1.5, mood: 4}, 'Le secret, c’est le poignet. Et la patience. Surtout le poignet.'); }), {l: 'Rien, laisse tomber', f: back}] : [
    opt(p, '« T’aurais un peu d’argent à me prêter ? »', 'Relation −', () => { useP('ask', p); const a = Math.round(200 + relOf(p) * 6); return R({rel: -9, cash: a}, '« Tiens. Me fais pas courir après. »'); }),
    opt(p, '« Parle de moi autour de toi. »', 'Réputation +', () => { useP('ask', p); return R({rel: -2, rep: 2}, 'Trois personnes que tu ne connais pas te disent bonjour cette semaine.'); }), {l: 'Rien, laisse tomber', f: back}]);
  if (k === 'peace') return scn(p, '« Quoi ? » L’ambiance est à couper au couteau à pain.', ['e|« Dis-moi ce que je t’ai fait. »|[Il/Elle] parle, enfin. C’était un malentendu. Presque.', 'f|« J’ai merdé, je le reconnais. »|« … Ok. C’est rare, quelqu’un qui le dit. »', 'h|Lui tendre un drapeau blanc en serviette|Un soupir. Un sourire. La serviette passe de main en main.'].map(x => { const [st, l, g] = x.split('|'); return opt(p, l, '', () => { useP('peace', p); const v = L[ST_I[st]] + rnd(-1, 1.6); return v > -0.2 ? R({rel: 13 + L[ST_I[st]] * 2, mood: 7, mem: 'Vous avez crevé l’abcès'}, g) : R({rel: -4, mood: -4}, pick(NEGS[st])); }); }).concat([{l: 'Laisser tomber', f: back}]));
  if (k === 'flirt') return flirtModal(p);
  if (k === 'report') { useP('report', p); return S.perf >= 58 ? R({rel: 6, perf: 2}, pick(['« J’ai vu tes chiffres. Continue comme ça. »', '« C’est propre. Très propre. »']), '« Vous avez vu mon mois ? »') : R({rel: -4, stress: 2}, '« Oui, j’ai vu. Justement, on va en parler. » Aïe.', '« Vous avez vu mon mois ? »'); }
  if (k === 'idea') return scn(p, '« Je t’écoute. T’as deux minutes, le rush arrive. »', [['Un planning affiché deux semaines à l’avance', 'pop', 0.55], ['Un concours de rapidité entre postes', 'perf', 0.6], ['Une boîte à pourboires commune', 'cash', 0.45]].map(([l, w, c]) => opt(p, '« ' + l + '. »', '', () => { useP('idea', p); return chance(c + (S.job.rel - 50) / 150) ? R(Object.assign({rel: 5, skill: 1}, w === 'pop' ? {pop: 9} : w === 'perf' ? {perf: 6} : {cash: 70, pop: 4}), '« Pas bête du tout. On essaie dès lundi. »') : R({rel: -1}, '« Hmm. Le siège ne voudra jamais. » Il n’a pas demandé au siège.'); })).concat([{l: 'Oublier', f: back}]));
  if (k === 'favor') return scn(p, '« Tu veux quoi, cette fois ? »', [
    opt(p, '« Finir à 22 h ce mois-ci. »', 'Stress −', () => { useP('favor', p); return chance(0.4 + (S.job.rel - 45) / 80) ? R({rel: -3, stress: -10, happy: 3, pop: -2}, '« Bon. Mais juste ce mois-ci. » Les autres l’ont vu passer.') : R({rel: -4}, '« Tout le monde veut finir à 22 h. »'); }),
    opt(p, '« Changer de poste. »', 'Ton poste devient libre ce mois-ci', () => { useP('favor', p); S.job.freeP = S.t; return R({rel: -1}, '« Va pour ce mois-ci. Choisis, mais assume. »'); }), {l: 'Rien', f: back}]);
  // --- patron ---
  if (k === 'move') return moveModal(p); if (k === 'ment') return mentModal(p);
  if (k === 'contract') return mgrModal(p.id); if (k === 'dvis') return visModal(p); if (k === 'dform') return formModal(p); if (k === 'zone') return zoneModal(p);
  if (k === 'focus') return {e: '🎯', cat: 'team', title: 'La priorité de ' + first(p), text: `<p class="mut">${esc(first(p))} pousse son resto dans une direction, jusqu’à nouvel ordre.</p>`, choices: [['', 'Équilibre', 'Rien de particulier'], ['clean', 'Propreté', 'Propreté +4'], ['ca', 'Chiffre d’affaires', 'Clients +2 %, moral −3'], ['team', 'Bien-être de l’équipe', 'Moral +5']].map(([f, l, s]) => ({l: ((u.focus || '') === f ? '✓ ' : '') + l, s, f: () => { u.focus = f; return R({rel: 1}, '« Compris. Je m’en occupe. »'); }})).concat([{l: 'Annuler', f: back}])};
  if (k === 'praise') { useP('praise', p); const soon = S.t - (p.fl.pr == null ? -9 : p.fl.pr) <= 1; p.fl.pr = S.t; return R(soon ? {rel: 2, mood: 3} : {rel: 5 + L[3], mood: 8 + L[3] * 3, loyal: 4}, soon ? '« Merci… encore. » Ça perd un peu de sa force, à force.' : L[3] < 0 ? '« C’est normal, c’est mon boulot. » Mais [il/elle] a souri en se retournant.' : pick(['[Il/Elle] ne dit rien, mais [il/elle] a sorti les poubelles en sifflotant.', '« Merci chef. Ça fait plaisir de l’entendre. »', 'Dix centimètres de plus, d’un coup.']), pick(['« T’as géré comme un chef samedi. »', '« Les clients me parlent de toi. En bien. »', '« Je te vois bosser. Merci. »'])); }
  if (k === 'scold') return scn(p, p.fl.fault ? '« Je sais. J’ai déconné. »' : '« J’ai fait quoi ? »', ['f|« Ça ne peut pas continuer comme ça. »|« T’as raison. Ça ne se reproduira pas. »', 'e|« Qu’est-ce qui se passe, en ce moment ? »|[Il/Elle] t’explique. Il y avait une vraie raison.', 'm|« Tu vaux mieux que ça, et tu le sais. »|[Il/Elle] serre les dents. Le lendemain, c’est une autre personne.'].map(x => { const [st, l, g] = x.split('|'); return opt(p, l, '', () => { useP('scold', p); const v = L[ST_I[st]] + rnd(-0.8, 1.2) + (p.fl.fault ? 0.8 : -0.9), had = p.fl.fault; p.fl.calm = S.t + 4; p.fl.fault = 0; const up = {}; up[bestPost(p)] = 2; return v > 0 ? R({rel: had ? 1 : -1, mood: -1, up}, g) : R({rel: -7, mood: -9, mem: had ? 'Tu l’as recadré[/e] durement' : 'Tu l’as recadré[/e] sans raison', mv: -7}, had ? pick(NEGS[st]) : '« Mais j’ai RIEN fait ! » … C’est vrai, en plus.'); }); }).concat([{l: 'Laisser tomber', f: back}]));
  if (k === 'train') { const c = inf(280); return {e: '🎓', cat: 'team', title: 'Former ' + first(p), text: `<p class="mut">Une semaine de formation : ${fmt(c)}. Plus ${p.g === 'f' ? 'elle' : 'il'} est fort${p.g === 'f' ? 'e' : ''} à un poste, plus le service roule.</p>`, choices: postsOf(u || {kind: 'resto'}).map(q => ({l: POSTS[q].e + ' ' + POSTS[q].n + ' : ' + Math.round(p.sk[q]), s: POSTS[q].d, dis: p.sk[q] >= 95 ? 'Déjà au sommet' : false, f: () => { useP('train', p); const g = Math.round(p.sk[q] > 70 ? ri(3, 5) : ri(6, 10)), up = {}; up[q] = g; return R({co: -c, up, nrj: -7, rel: 2, mood: 2, loyal: 3}, pick(['« J’ai appris un truc de fou avec la spatule. »', '« Le formateur a pleuré. De joie, je crois. »', '[Il/Elle] revient avec un classeur et des étoiles dans les yeux.'])); }})).concat([{l: 'Annuler', f: back}])}; }
  if (k === 'money') return {e: '💶', cat: 'team', title: 'Un geste pour ' + first(p), text: `<p class="mut">Primes individuelles en cours : ${fmt((p.bonus || 0) * S.eco.infl)}/mois en plus du salaire de l’équipe.</p>`, choices: [[100, 5, 4], [300, 10, 8], [1000, 18, 16]].map(([a, m, l]) => ({l: 'Prime de ' + fmt(inf(a)), s: 'Une seule fois', dis: S.co.cash < inf(a) ? 'Trésorerie insuffisante' : false, f: () => { useP('money', p); return R({co: -inf(a), mood: m, rel: Math.round(l * 0.6), loyal: l, mem: a >= 1000 ? 'Tu lui as donné une énorme prime' : null}, a >= 1000 ? '[Il/Elle] recompte les zéros. Trois fois.' : '« Oh. Merci chef ! »'); }})).concat([[60, 8, 12], [150, 14, 22]].map(([a, m, l]) => ({l: 'Augmentation de ' + fmt(inf(a)) + '/mois', s: 'Pour toujours', dis: (p.bonus || 0) + a > 700 ? 'Déjà très bien payé' : false, f: () => { useP('money', p); p.bonus = (p.bonus || 0) + a; for (const x of teammates(p)) if (x.v2 && chance(0.25)) x.mood = clamp(x.mood - 3); return R({mood: m, loyal: l, rel: 5, mem: 'Tu l’as augmenté[/e]'}, 'Poignée de main. Longue. Un peu moite. Heureuse.'); }}))).concat([{l: 'Annuler', f: back}])};
  if (k === 'promo') { p.grade++; p.bonus = (p.bonus || 0) + 80; const j = teammates(p).filter(x => x.v2 && (x.grade || 0) < p.grade && ['ambi', 'leader', 'drama'].includes(x.trait)); for (const x of j) { x.mood = clamp(x.mood - 8); setBond(x, p, -18); } logm('⬆️ ' + p.n + ' passe ' + gradeN(p).toLowerCase()); ach('promoeq'); return R({mood: 16, rel: 8, loyal: 16, up: {montage: 2, caisse: 2}, mem: 'Tu l’as fait monter en grade : ' + gradeN(p).toLowerCase()}, '« ' + gradeN(p) + ' ? MOI ? » [Il/Elle] appelle sa mère depuis la réserve.' + (j.length ? ' ' + first(j[0]) + ' fait la tête dans un coin.' : '')); }
  if (k === 'rest') { p.fl.rest = S.t; p.off = 1; if (u) fixPosts(u); return R({mood: 12, rel: 7, loyal: 8, mem: 'Tu lui as offert un mois de repos'}, '« Payé ? Sérieux ? » [Il/Elle] est déjà dans le train.'); }
  if (k === 'lead') return {e: '🧑‍💼', cat: 'team', title: first(p) + ', directeur ?', text: '<p>Quel resto lui confier ?</p>', choices: noDir().slice(0, 8).map(x => ({l: unitName(x), f: () => { const comp = promoComp(p); leaveTeamSoft(p); p.know.tr = 1; p.dirT = S.t; p.trial = 0; p.role = 'mgr'; p.comp = comp; p.loyal = clamp(Math.max(70, p.loyal || 0)); p.honest = p.honest || 70; p.sal = Math.round(dirSal(x, comp) * 0.92); p.unit = x.id; x.mgr = p.id; remember(p, 'Tu lui as confié un resto', 14); logm('🧑‍💼 ' + p.n + ' prend la direction de ' + unitName(x)); ach('maison'); return first(p) + ' prend les clés de ' + unitName(x) + '. Ses mains tremblent un peu.'; }})).concat([{l: 'Annuler', f: back}])};
  if (k === 'warn') { useP('warn', p); const had = p.fl.fault; p.warn++; p.fl.calm = S.t + 6; p.fl.fault = 0; for (const x of teammates(p)) if (x.v2) x.mood = clamp(x.mood - (had ? 1 : 4)); return R({rel: had ? -7 : -15, mood: had ? -9 : -16, loyal: -8, mem: 'Tu lui as mis un avertissement', mv: -8}, had ? '[Il/Elle] signe sans un mot. Le message est passé.' : '« Pour QUOI ? » Toute la cuisine a entendu. Et n’a pas compris non plus.'); }
  if (k === 'fire') { const just = p.warn >= 2 || p.fl.fault || p.trial, cost = Math.round(2300 * (just ? 0.6 : 2.2) * (1 + (S.t - (p.since || 0)) / 60) * S.eco.infl); return {e: '📦', cat: 'team', title: 'Se séparer de ' + first(p) + ' ?', text: `${personHtml(p).split('<div class="gauge">')[0]}<p>${p.trial ? 'En période d’essai, tu peux arrêter à tout moment.' : just ? 'Le dossier tient la route : les indemnités restent légères.' : 'Sans avertissement ni faute, ça coûte cher et ça peut finir aux prud’hommes.'}</p>`, choices: [
    {l: 'Oui, c’est fini', s: 'Indemnités : ' + fmt(p.trial ? 0 : cost), f: () => { const pop = avg(teammates(p).map(x => bondOf(p, x)).concat([0])); if (!p.trial) S.co.cash -= cost; for (const x of teammates(p)) if (x.v2) { x.mood = clamp(x.mood - clamp(4 + pop / 6, -6, 14)); if (bondOf(p, x) > 45) x.rel = clamp(x.rel - 7); } let t = first(p) + ' vide son casier.' + (pop > 25 ? ' L’équipe est sous le choc.' : pop < -15 ? ' Personne ne pleure.' : ''); if (!just && chance(0.35)) { const f = inf(rnd(6000, 16000)); S.co.cash -= f; t += ' Les prud’hommes te condamnent : ' + fmt(f) + '.'; } p.rel = clamp(relOf(p) - 30); remember(p, 'Tu l’as viré' + (p.g === 'f' ? 'e' : ''), -20); logm('📦 ' + p.n + ' quitte l’équipe.'); leaveTeam(p, p.rel < 20 && chance(0.4) ? 'rival' : p.rel < 25 ? 'contact' : 'gone', u); return t; }},
    {l: 'Non, je lui laisse sa chance', f: back}]}; }
  if (k === 'shadow') return scn(p, '« Un autre genre de taf ? … Continue. » [Il/Elle] a baissé la voix.', [
    opt(p, 'Lui expliquer. À demi-mot.', '', () => { useP('shadow', p); const pr = clamp(0.35 + (60 - (p.honest || 50)) / 130 + (relOf(p) - 60) / 120 + (p.dream === 'riche' ? 0.2 : 0), 0.08, 0.9); if (chance(pr)) { const n = first(p); return toShadow(p) ? n + ' rejoint ton équipe de l’ombre.' : 'Ton équipe de l’ombre est au complet.'; } if ((p.honest || 50) > 72 && chance(0.4)) { S.mil.dos = clamp(S.mil.dos + 9); return R({rel: -20, mem: 'Tu lui as proposé un truc louche', mv: -14}, '« Non. Et j’aurais préféré ne rien savoir. » [Il/Elle] a l’air de réfléchir à appeler quelqu’un.'); } return R({rel: -8}, '« Pas pour moi. J’ai rien entendu. »'); }), {l: 'Laisse tomber', f: back}]);
  if (k === 'join') return {e: '🤝', cat: 'team', title: first(p) + ' dans ta boîte ?', text: bub(p, Gh(p, '« Bosser avec toi, comme au bon vieux temps ? Dis-moi où je signe. »')), choices: S.co.units.filter(x => !(x.build > 0) && teamOf(x).length < headsMax(x)).slice(0, 6).map(x => ({l: 'Équipe de ' + unitName(x), f: () => { ensureTeam(x); p.role = 'crew'; p.unit = x.id; p.since = S.t; p.loyal = clamp(Math.max(72, relOf(p))); p.grade = Math.max(p.grade || 0, 1); joinBonds(p, teamOf(x)); x.posts = autoPosts(postsOf(x), teamOf(x)); remember(p, 'Tu l’as fait venir dans ta boîte', 10); logm('🤝 ' + p.n + ', ' + (p.met || 'un ancien') + ', rejoint ton équipe.'); ach('fidele'); if (S.bff === p.id) note('🫶 Ton meilleur pote bosse avec toi !'); return first(p) + ' enfile le tablier. « On va tout casser. »'; }})).concat(noDir().slice(0, 3).map(x => ({l: 'Directeur de ' + unitName(x), s: 'Il faut 60 de relation', dis: relOf(p) < 60 ? 'Pas encore assez de confiance' : false, f: () => { const comp = clamp(Math.round(avg(Object.values(p.sk)) + 14), 38, 82); vivify(p); p.know.tr = 1; p.dirT = S.t; p.role = 'mgr'; p.comp = comp; p.loyal = clamp(Math.max(76, relOf(p))); p.honest = Math.max(55, p.honest || 60); p.sal = Math.round((2400 + comp * 36) * mgrScale(x) * S.eco.infl); p.unit = x.id; x.mgr = p.id; logm('🧑‍💼 ' + p.n + ', un ancien collègue, dirige ' + unitName(x)); ach('fidele'); return first(p) + ' : « Directeur ? Moi ? On est loin de la plonge. »'; }}))).concat([{l: 'Pas maintenant', f: back}])};
  if (k === 'visit') { useP('visit', p); S.cash -= 25; return scn(p, 'Chez {p}. La salle est pleine, ça sent bon. [Il/Elle] vient s’asseoir deux minutes à ta table.', [opt(p, '« C’est délicieux. Je suis jaloux. »', '', () => R({rel: 6, happy: 5}, '« Venant de toi, ça vaut un guide gastronomique. »')), opt(p, 'Donner deux conseils', '', () => R({rel: 4, skill: 1.5}, '[Il/Elle] prend des notes sur la nappe.')), opt(p, 'Voler une idée', 'Pas très élégant', () => { if (ownB()) S.co.brand.rd = Math.min(10, S.co.brand.rd + 0.4); return R({rel: chance(0.5) ? -10 : 0, skill: 2}, 'Le coup du beurre noisette. Tu l’as vu. [Il/Elle] a vu que tu l’avais vu.'); })]); }
  if (k === 'truce') return scn(p, '« T’as du culot de venir ici. »', [
    opt(p, 'Proposer un accord : pas de guerre des prix', '', () => { useP('truce', p); if (chance(0.3 + relOf(p) / 130)) { const x = faceOf(p); if (x) { x.face.pow = Math.min(x.face.pow, 40); x.face.pact = S.t + 12; } return R({rel: 14, stress: -5, mem: 'Vous avez signé la paix des frites'}, 'Vous signez sur un set de table. La « Paix des Frites ».'); } return R({rel: 2}, '« Je préfère gagner. » Au moins, c’est clair.'); }),
    opt(p, 'Racheter son resto', fmt(inf(60000)), () => { if (S.co.cash < inf(60000)) return R({}, '« Reviens quand t’auras l’argent. »'); useP('truce', p); if (!chance(0.45 + relOf(p) / 200)) return R({rel: -3}, '« Jamais de la vie. »'); S.co.cash -= inf(60000); const x = faceOf(p); if (x) { x.face = null; x.faceWin = S.t; } p.riv = 0; p.fl.owner = 0; return R({rel: 16, rep: 2, mem: 'Tu as racheté son resto à un bon prix'}, '« Bon. T’as gagné. Mais tu gardes mon chef. » Marché conclu.'); }), {l: 'Repartir', f: back}]);
  return null;
}
const faceOf = p => { if (!S.co) return null; for (const u of S.co.units) if (u.rs && u.rs.face && u.rs.face.pid === p.id) return u.rs; return null; };
function leaveTeamSoft(p) { const u = unitById(p.unit); if (u && u.posts) for (const k in u.posts) if (u.posts[k] === p.id) delete u.posts[k]; }
const bestPost = p => Object.keys(POSTS).reduce((a, k) => (p.sk[k] || 0) > (p.sk[a] || 0) ? k : a, 'grill');

// ---------- Recruter un équipier ----------
const CVX = {machine: 'Déménageuse, puis plonge dans un hôtel|Déménageur, puis plonge dans un hôtel', pause: 'Surveillante de piscine|Surveillant de piscine', ancien: '22 ans de restauration', influ: 'Vendeuse en parfumerie|Vendeur en parfumerie', gratteur: 'Dégustatrice de nuggets (non rémunérée)|Dégustateur de nuggets (non rémunéré)', raleur: 'Déléguée du personnel|Délégué du personnel', tchatche: 'Vendeuse sur les marchés|Vendeur sur les marchés', perfect: 'Contrôle qualité dans une usine de montres', timide: 'Bibliothèque municipale', drama: 'Trois ans de théâtre', leader: 'Capitaine de son équipe de hand', gaffeur: 'Magasin de vaisselle (deux jours)', sportif: 'Monitrice de sport|Moniteur de sport', artiste: 'Beaux-Arts, puis livreuse|Beaux-Arts, puis livreur', comique: 'Animatrice de colonies|Animateur de colonies', ambi: 'Stage de vente, major de promo'};
const IVQ = [
  ['« Pourquoi vous voulez bosser ici ? »', p => p.dream === 'riche' ? '« Pour l’argent. Je suis honnête, au moins. »' : p.dream === 'resto' ? '« Pour apprendre. Un jour, j’aurai le mien. »' : p.dream === 'chef' ? '« Parce que j’ai envie de grimper. »' : p.dream === 'cdi' ? '« Parce que c’est à côté de chez moi et que l’équipe a l’air sympa. »' : '« Il me faut un boulot sérieux, avec des gens sérieux. Enfin, pas trop sérieux. »', p => { p.know.dream = 1; return 'Son rêve : ' + DREAMS[p.dream].n; }],
  ['« Votre pire erreur au travail ? »', p => p.honest > 60 ? '« J’ai fait tomber un gâteau de mariage. Le jour du mariage. Je l’ai dit tout de suite. »' : '« Moi ? Aucune. Jamais. » [Il/Elle] regarde ailleurs.', p => p.honest > 60 ? 'Plutôt honnête' : 'Quelque chose sonne faux'],
  ['« Un client vous hurle dessus. Vous faites quoi ? »', p => p.sk.caisse > 58 ? '« Je souris, je m’excuse, je lui offre une sauce. Et il revient le lendemain. »' : p.sk.caisse > 42 ? '« Je respire. Beaucoup. »' : '« Je… je vais chercher quelqu’un ? »', p => 'Caisse : ' + (p.sk.caisse > 58 ? 'très à l’aise' : p.sk.caisse > 42 ? 'ça ira' : 'à former')],
  ['« Montrez-moi comment vous tenez une spatule. »', p => p.sk.grill > 58 ? 'Un geste parfait. On dirait un film de samouraï.' : p.sk.grill > 42 ? 'Correct. Un peu raide.' : 'À l’envers. [Il/Elle] la tient à l’envers.', p => 'Grill : ' + (p.sk.grill > 58 ? 'une bête' : p.sk.grill > 42 ? 'correct' : 'à former')],
  ['« Disponible le dimanche ? »', p => p.sit === 'solo' ? '« Un dimanche sur deux. J’ai mon petit. »' : p.sit === 'double' ? '« Oui. Je dormirai plus tard. En 2040. »' : p.sit === 'etud' ? '« Oui, sauf pendant les partiels. »' : '« Sans problème. »', p => { p.know.sit = 1; return cap1(SITS[p.sit].n); }],
  ['« Vous vous entendez bien avec tout le monde ? »', p => ['drama', 'raleur', 'ambi'].includes(p.trait) ? '« Oui ! Enfin, avec ceux qui le méritent. »' : ['tchatche', 'comique', 'gaffeur'].includes(p.trait) ? '« J’ai été témoin à onze mariages. Onze. »' : '« Je crois, oui. »', p => { p.know.tr = 1; return 'Caractère : ' + traitN(p).toLowerCase(); }],
  ['« Vous faites quoi quand vous ne bossez pas ? »', p => '« ' + cap1(HOBS[p.hob].n) + ' ! Vous voulez que je vous en parle ? » (Vingt minutes plus tard…)', p => { p.know.hob = 1; return 'Passion : ' + HOBS[p.hob].n; }],
  ['« Vous vous voyez rester longtemps ? »', p => p.loyal > 58 ? '« Mon dernier boulot, j’y suis resté[/e] six ans. »' : '« On verra ! La vie, c’est des surprises. »', p => p.loyal > 58 ? 'Plutôt fidèle' : 'Risque de partir vite']
];
function candList(u) {
  if (!S.cand || S.cand.t !== S.t) { cleanCands(); S.cand = {t: S.t, l: {}}; }
  if (!S.cand.l[u.id]) S.cand.l[u.id] = [0, 1, 2].map(() => freshPerson('cand', {honest: ri(15, 95), loyal: ri(25, 88)}, teamOf(u)).id);
  return S.cand.l[u.id].map(PP).filter(Boolean);
}
function cleanCands() { for (const id in S.ppl) if (S.ppl[id].role === 'cand') delete S.ppl[id]; S.cand = null; }
const starsN = v => '★★★★★'.slice(0, v) + '☆☆☆☆☆'.slice(0, 5 - v);
function cvModal(u) {
  const L = candList(u), full = teamOf(u).length >= headsMax(u);
  return {e: '🧾', cat: 'team', title: 'Des CV sur ton bureau', wide: true, text: `<p class="mut sm">Trois candidats ce mois-ci pour ${esc(unitName(u))}. Équipe : ${teamOf(u).length}/${headsMax(u)} têtes.${full ? ' <b class="bad">Au complet : sépare-toi de quelqu’un d’abord.</b>' : ''}</p>` + L.map(p => `<div class="cv">${face(p, 56)}<div><b>${esc(p.n)}</b><small>${p.age} ans · ${esc((CVX[p.trait] || '').split('|')[p.g === 'f' || !(CVX[p.trait] || '').includes('|') ? 0 : 1])}</small><small class="stw">${postsOf(u).map(k => `<span>${POSTS[k].e} ${starsN(clamp(Math.round((p.sk[k] + (p.honest < 45 ? 16 : 0)) / 20), 1, 5))}</span>`).join('')}</small>${p.iv ? `<div class="chips">${p.iv.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div></div>`).join(''),
    choices: L.flatMap(p => [{l: (p.ivd ? '✅ Embaucher ' : '🎤 Entretien avec ') + first(p), s: p.ivd ? 'À l’essai pendant 2 mois' : 'Trois questions, pas une de plus', dis: p.ivd && full ? 'Équipe au complet' : false, f: () => p.ivd ? hireCrew(p, u) : ivModal(p, u, 3)}]).concat([{l: 'Fermer'}])};
}
function ivModal(p, u, n, last) {
  if (!p.ivq) p.ivq = IVQ.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, 5);
  if (n <= 0) { p.ivd = 1; const full = teamOf(u).length >= headsMax(u); return {e: '🎤', cat: 'team', title: 'Entretien de ' + first(p), text: (last || '') + `<div class="chips">${(p.iv || []).map(x => `<span>${esc(x)}</span>`).join('')}</div><p>Alors, ton verdict ?</p>`, choices: [{l: '✅ Bienvenue dans l’équipe', s: '2 mois d’essai', dis: full ? 'Équipe au complet' : false, f: () => hireCrew(p, u)}, {l: 'Voir les autres CV', f: () => cvModal(u)}, {l: '« On vous rappellera. »', f: () => { S.cand.l[u.id] = S.cand.l[u.id].filter(x => x !== p.id); delete S.ppl[p.id]; return 'Tu ne rappelleras pas. ' + first(p) + ' le sait.'; }}]}; }
  return {e: '🎤', cat: 'team', title: 'Entretien de ' + first(p), text: (last || bub(p, 'Bonjour ! Je suis très motivé' + (p.g === 'f' ? 'e' : '') + '. Et un peu en avance. De deux heures.')) + `<p class="mut sm">Encore ${n} question${n > 1 ? 's' : ''}.</p>`, choices: p.ivq.slice(0, 5).map(i => ({l: IVQ[i][0], f: () => { p.ivq = p.ivq.filter(x => x !== i); p.iv = (p.iv || []).concat([IVQ[i][2](p)]); return ivModal(p, u, n - 1, bub(p, esc(IVQ[i][0]), true) + bub(p, Gh(p, IVQ[i][1](p)))); }}))};
}
function hireCrew(p, u) {
  ensureTeam(u); S.cand.l[u.id] = S.cand.l[u.id].filter(x => x !== p.id); p.role = 'crew'; p.unit = u.id; p.trial = 2; p.since = S.t; p.rel = ri(52, 64); p.mood = ri(66, 84); joinBonds(p, teamOf(u)); u.posts = autoPosts(postsOf(u), teamOf(u)); delete p.iv; delete p.ivq; delete p.ivd; S.flags.hired = (S.flags.hired || 0) + 1;
  return talkEnd(p, '', Gh(p, pick(['« Je commence quand ? Là ? Maintenant ? J’ai déjà mis le tablier. »', '« Merci. Vraiment. Vous ne le regretterez pas. »', '« Ma mère va pleurer. Dans le bon sens. »'])), `<p class="good sm">${esc(first(p))} rejoint ${esc(unitName(u))}, à l’essai pendant 2 mois.</p>`, [{l: 'Voir sa fiche', f: () => personModal(p.id)}, {l: 'Fermer'}]);
}
function trialModal2(p) {
  const u = unitById(p.unit); return {e: '🧪', cat: 'team', id: 'essai', title: 'Fin d’essai pour ' + first(p), text: personHtml(p) + '<p>Tu [le/la] gardes ?</p>'.replace(/\[([^\/]*)\/([^\]]*)\]/, p.g === 'f' ? '$2' : '$1'), choices: [
    {l: 'Oui, CDI !', f: () => { p.trial = 0; E(p, {mood: 14, rel: 7, loyal: 12, mem: 'Tu lui as signé son CDI'}); return first(p) + ' saute partout. Un plateau est tombé. Peu importe.'; }},
    {l: 'Prolonger d’un mois', s: 'Un peu vexant', f: () => { p.trial = 1; E(p, {mood: -5, rel: -3}); return first(p) + ' serre les dents et retourne bosser.'; }},
    {l: 'Non, on s’arrête là', f: () => { const n = first(p); leaveTeam(p, 'gone', u); return n + ' rend son badge.'; }}]};
}

// ---------- Négocier une grève ----------
function strikeModal(u, o) {
  const T = ensureTeam(u), del = o ? PP(o.id) || T[0] : T.slice().sort((a, b) => (b.trait === 'raleur' ? 60 : 0) + (b.trait === 'leader' ? 40 : 0) - (a.trait === 'raleur' ? 60 : 0) - (a.trait === 'leader' ? 40 : 0))[0]; if (!del) return null;
  o = o || {id: del.id, ang: clamp(100 - u.morale + ri(5, 20), 45, 95), n: 0, cost: 0};
  const head = `<div class="narr">${face(del, 60, uniform(del))}<p>${o.txt ? Gh(del, o.txt) : 'Les tabliers sont accrochés à la porte. <b>' + esc(first(del)) + '</b> parle au nom de l’équipe : « On veut du respect, des plannings humains et un vrai salaire. »'}</p></div>${gaugeRow('😡 Colère', o.ang, true)}<p class="mut sm">Descends la colère sous 25 en 4 tours, sinon le resto ferme une partie du mois.</p>`;
  const end = win => { if (win) { u.morale = clamp(u.morale + 16); for (const p of T) { p.mood = clamp(p.mood + 12); p.rel = clamp(p.rel + 5); } ach('paix'); return 'Accord signé ! ' + first(del) + ' décroche les tabliers. Le grill repart.'; } u.boost -= 0.45; u.morale = clamp(u.morale - 6); return 'Pas d’accord. Le resto tourne au ralenti ce mois-ci.'; };
  if (o.ang < 25) return {e: '✊', cat: 'team', title: 'Fin de la grève', text: head, choices: [{l: 'Signer l’accord', f: () => end(true)}]};
  if (o.n >= 4) return {e: '✊', cat: 'team', title: 'Grève à ' + CN(u), text: head, choices: [{l: 'Constater l’échec', f: () => end(false)}]};
  const mv = (d, txt, f) => () => { if (f) f(); return strikeModal(u, Object.assign(o, {ang: clamp(o.ang + d), n: o.n + 1, txt})); }, L = TR(del).like;
  return {e: '✊', cat: 'team', title: 'Grève à ' + CN(u), text: head, choices: [
    {l: 'Écouter toute la liste, sans couper', dis: o.li ? 'Déjà fait' : false, f: () => { o.li = 1; return mv(-14 - L[1] * 5, 'Il y a onze points. Tu les as tous notés. La salle est surprise.')(); }},
    {l: 'Prime de 200 € pour tout le monde', s: fmt(inf(200) * u.crew), dis: o.pr ? 'Déjà proposé' : S.co.cash < inf(200) * u.crew ? 'Trésorerie insuffisante' : false, f: () => { o.pr = 1; S.co.cash -= inf(200) * u.crew; return mv(-26, '« C’est un début. » Les épaules se relâchent.')(); }},
    {l: 'Augmenter les salaires de l’équipe', s: 'Un cran de plus, pour toujours', dis: u.wage >= 2 ? 'Déjà au maximum' : false, f: () => { u.wage++; return mv(-36, '« Ça, c’est du concret. » Quelqu’un applaudit.')(); }},
    {l: 'Des plannings équitables, écrits noir sur blanc', dis: u.plan === 'equi' ? 'Déjà en place, ça ne suffit pas' : false, f: () => { u.plan = 'equi'; return mv(-22, '« Par écrit ? » Par écrit. Le silence devient plus doux.')(); }},
    {l: 'Une blague pour détendre l’atmosphère', f: () => mv(L[0] > 0 ? -12 : 9, L[0] > 0 ? 'Un rire au fond. Puis deux. La glace se fend.' : 'Quelqu’un a dit « sérieusement ? ». Tout le monde l’a pensé.')()},
    {l: 'Menacer de fermer', f: () => mv(chance(0.25) ? -20 : 18, 'Le mot de trop. Ou presque.')()}]};
}
