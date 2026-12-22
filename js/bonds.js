'use strict';
// ===================== LA VIE D'ÉQUIPE : affinités, réunions, employé du mois, anniversaires =====================
// ---------- Qui s'entend avec qui ----------
const bondW = v => v > 65 ? 'Inséparables' : v > 38 ? 'Bons potes' : v > 12 ? 'S’entendent bien' : v > -12 ? 'Se croisent' : v > -38 ? 'Se cherchent' : v > -65 ? 'Ne se parlent plus' : 'C’est la guerre';
function bondPairs(T) { const L = []; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) L.push({a: T[i], b: T[j], v: Math.round(bondOf(T[i], T[j]))}); return L.sort((x, y) => y.v - x.v); }
function bondsHtml(T, key) {
  const L = bondPairs(T); if (!L.length) return ''; const good = L.filter(x => x.v > 12).slice(0, 2), bad = L.filter(x => x.v < -12).slice(-2).reverse(), row = (x, k) => `<div class="bnd"><span class="duo">${face(x.a, 40, uniform(x.a))}${face(x.b, 40, uniform(x.b))}</span><span><b>${esc(first(x.a))} et ${esc(first(x.b))}</b><small>${x.a.fl.duo === x.b.id ? '💑 En couple' : (k ? '🤝 ' : '⚡ ') + bondW(x.v)}</small></span>${k ? '' : `<button class="mini" data-a="medi" data-x="${x.a.id}" data-y="${x.b.id}" ${S.used['md' + key] ? 'disabled' : ''}>${S.used['md' + key] ? '✓ Fait' : 'Médiation'}</button>`}</div>`;
  return card('🔗 Affinités', (good.length || bad.length ? good.map(x => row(x, 1)).join('') + bad.map(x => row(x, 0)).join('') : '<p class="mut">Tout le monde se croise poliment. Pour l’instant.</p>') + '<p class="mut sm">Des potes au même service vont plus vite. Des ennemis, beaucoup moins.</p>');
}
const MEDI = [
  ['☕ Un café, tous les trois', 1, ['{p} commence une phrase. {2} la termine. Ils se regardent.', 'Le café refroidit. L’ambiance, elle, se réchauffe.'], ['Trois cafés. Zéro mot. Un record.']],
  ['🎯 Une mission commune : ranger la réserve', 3, ['Quatre heures plus tard, la réserve brille, et ils ont un surnom l’un pour l’autre.', 'Ils ont retrouvé un nugget de 2019. Ça crée des liens.'], ['Deux moitiés de réserve rangées. Avec une ligne au milieu. Tracée au ketchup.']],
  ['😂 Les faire rire de leur dispute', 0, ['Tu imites leur engueulade avec deux frites. Ils craquent en même temps.', 'Ils rient tellement qu’ils oublient pourquoi ils s’étaient fâchés.'], ['« C’est nous, les frites ? » Personne n’a ri.']],
  ['🗣️ Tout mettre sur la table', 2, ['Ça crie. Ça s’excuse. Ça sort les poubelles ensemble.', '« Je croyais que TU avais dit ça ! » … C’était quelqu’un d’autre. Depuis le début.'], ['Tout est sorti. Même ce qui date de l’école primaire.']]
];
function mediModal(ia, ib) {
  const a = PP(ia), b = PP(ib); if (!a || !b) return null; const key = a.unit || 'job';
  return {e: '🕊️', cat: 'talk', title: first(a) + ' contre ' + first(b), text: `<div class="narr"><span class="duo big">${face(a, 62, uniform(a))}${face(b, 62, uniform(b))}</span></div><p>${Gh(a, pick(['{p} ne passe plus les plateaux à {2}. {2} ne passe plus le sel à {p}.', 'Tout est parti d’une histoire de tablier. Ou de sauce. Plus personne ne sait.', '{p} dit « bonjour » à tout le monde. Sauf à {2}. Très fort.']), b)}</p>`, choices: MEDI.map(([l, i, okA, noA]) => ({l, f: () => {
    S.used['md' + key] = 1; const v = (TR(a).like[i] + TR(b).like[i]) / 2 + rnd(-1.1, 1.5) + (S.job ? S.job.pop - 50 : S.skill - 30) / 120, win = v > -0.05, d = win ? ri(26, 44) : -ri(4, 12); setBond(a, b, d); if (win) { S.flags.medi = (S.flags.medi || 0) + 1; if (S.flags.medi >= 5) ach('casque'); }
    const o = win ? {mood: 6, rel: 4, mem: 'Tu as fait la paix entre {p} et '.replace('{p}', first(a)) + first(b)} : {mood: -3}; E(b, Object.assign({}, o)); const c = E(a, o); c.unshift('🔗 ' + (win ? '+' : '−') + Math.abs(d));
    return {e: '🕊️', cat: 'talk', title: win ? 'Ça va mieux' : 'Raté', text: `<div class="narr"><span class="duo big">${face(a, 62, uniform(a))}${face(b, 62, uniform(b))}</span><p>${Gh(a, pick(win ? okA : noA), b)}</p></div>${chips(c)}`, choices: [{l: 'Continuer'}]}; }})).concat([{l: 'Les laisser se débrouiller'}])};
}
// ---------- La réunion d'équipe : chacun réagit selon son caractère ----------
const MEET = [
  ['📣 Le discours de vestiaire', 3, '« On n’est pas ici pour servir des frites. On est ici pour ÉCRIRE DES FRITES. »', {perf: 3}],
  ['👂 « Dites-moi ce qui ne va pas. »', 1, 'Un silence. Puis tout sort. La clim, les plannings, la playlist, Dieu.', {skill: 1}],
  ['📊 Les chiffres, sans filtre', 2, 'Tu affiches les vrais résultats. Les bons, et les autres.', {skill: 1}],
  ['🎤 Un quiz débile avec des lots', 0, 'Question 1 : « Combien de graines sur un bun ? » Réponse : 178. Quelqu’un avait juste.', {happy: 4}]
];
const REACT = {p: ['Applaudit debout', '« On y va ! »', 'A les yeux qui brillent', 'Prend des notes. Des vraies.', '« Meilleur chef. »'], o: ['Hoche la tête', 'Regarde l’heure', '« Mouais. Pourquoi pas. »', 'Sourit poliment'], n: ['Lève les yeux au ciel', 'Dort. Debout.', '« Je peux y aller ? »', 'Fait semblant de tousser']};
function meetModal(key) {
  const J = key === 'job', u = J ? null : unitById(key), T = (J ? jobTeam() : teamOf(u)).filter(p => !(p.off > 0)); if (!T.length) return null;
  return {e: '📣', cat: 'team', title: 'Réunion d’équipe', text: `<div class="duo row">${T.map(p => face(p, 48, uniform(p))).join('')}</div><p>Dix minutes avant l’ouverture. Tout le monde est là, à peu près réveillé. Tu dis quoi ?</p>`, choices: MEET.map(([l, i, t, me2]) => ({l, f: () => {
    S.used['mt' + key] = 1; const same = (u ? u.rs : S.job).meetL === i; (u ? u.rs : S.job).meetL = i; const R = T.map(p => { const v = TR(p).like[i] + rnd(-0.9, 0.9) + (relOf(p) - 50) / 60 - (same ? 1 : 0), k = v > 0.7 ? 'p' : v > -0.7 ? 'o' : 'n', d = {p: 9, o: 3, n: -5}[k]; p.mood = clamp((p.mood || 50) + d); p.rel = clamp((p.rel || 50) + (k === 'p' ? 2 : k === 'n' ? -1 : 0)); if (p.know) p.know['l' + ['h', 'e', 'f', 'm'][i]] = TR(p).like[i] > 0 ? 1 : TR(p).like[i] < 0 ? -1 : p.know['l' + ['h', 'e', 'f', 'm'][i]]; return [p, k, d]; });
    const n = R.filter(x => x[1] === 'p').length; const c = E(null, Object.assign(u ? {u, mor: Math.round(avg(R.map(x => x[2])) / 2)} : {pop: n * 2 - R.filter(x => x[1] === 'n').length}, J ? me2 : me2.perf ? {happy: 2} : me2));
    return {e: '📣', cat: 'team', title: n === T.length ? 'Ovation' : n >= T.length / 2 ? 'Bien reçu' : 'Réunion terminée', text: `<p>${esc(t)}${same ? ' <span class="mut">(Encore la même qu’au dernier coup…)</span>' : ''}</p>` + R.map(([p, k, d]) => `<div class="cm">${face(p, 40, uniform(p))}<div><small>${esc(first(p))} · 😊 ${d > 0 ? '+' : '−'}${Math.abs(d)}</small><p>${esc(REACT[k][hsh(p.id + S.t) % REACT[k].length])}</p></div></div>`).join('') + chips(c), choices: [{l: 'Au boulot !'}]}; }})).concat([{l: 'Annuler la réunion'}])};
}
// ---------- L'employé du mois (dans tes restos) ----------
function eomModal(u) {
  const R = u.rs, T = teamOf(u).filter(p => !(p.off > 0)), last = R.eom && R.eom.id;
  return {e: '🏅', cat: 'team', title: 'L’employé du mois', text: '<p>Sa photo sera sur la porte du frigo. C’est l’endroit le plus regardé du resto.</p>', choices: T.map(p => ({l: first(p), s: gradeN(p) + ' · ' + moodW(p) + (last === p.id ? ' · déjà élu' + (p.g === 'f' ? 'e' : '') + ' la dernière fois' : ''), f: () => {
    S.used['em' + u.id] = 1; const rep = last === p.id; R.eom = {id: p.id, t: S.t}; const c = E(p, {mood: rep ? 5 : 11, rel: 4, loyal: 5, mem: 'Employé[/e] du mois, avec la photo sur le frigo'}); const j = T.filter(x => x !== p && (rep || ['ambi', 'drama', 'leader'].includes(x.trait)) && chance(0.7)); for (const x of j) { x.mood = clamp(x.mood - 5); setBond(x, p, -8); }
    return {e: '🏅', cat: 'team', title: first(p) + ', bravo', text: bub(p, Gh(p, pick(['« Ma mère va l’imprimer en A3. »', '« Je dédie ce frigo à ma famille. »', '« J’ai les yeux fermés sur la photo ! … Laissez-la quand même. »', '« Est-ce que ça vient avec une couronne ? »']))) + (j.length ? `<p class="mut sm">${esc(j.map(first).join(' et '))} ${j.length > 1 ? 'font' : 'fait'} la tête.</p>` : '') + chips(c), choices: [{l: 'Accrocher la photo'}]}; }})).concat([{l: 'Plus tard'}])};
}
// ---------- Anniversaires ----------
const bdayM = p => hsh(p.id + 'anniv') % 12, isBday = p => p.v2 && bdayM(p) === S.m;
const bdayDue = p => isBday(p) && !usedP('bday', p);
const BDAYS = [
  ['🎂 Un gâteau surprise en réserve', '30 €', {cash: -30, rel: 9, mood: 14, happy: 2, mem: 'Tu as organisé une surprise pour son anniversaire'}, ['« VOUS SAVIEZ ?! » [Il/Elle] souffle les bougies, puis le détecteur de fumée se déclenche.', '[Il/Elle] pleure dans le gâteau. Le gâteau est salé, maintenant. Personne ne dit rien.']],
  ['🎁 Un petit cadeau bien choisi', '45 €', {cash: -45, rel: 11, mood: 11, mem: 'Tu lui as fait un vrai cadeau d’anniversaire'}, ['C’est pile ce qu’[il/elle] voulait. « Mais comment tu sais ? » Tu écoutes, c’est tout.', '[Il/Elle] déballe très lentement, pour garder le papier.']],
  ['🎶 Faire chanter toute la salle', 'Gratuit', {rel: 6, mood: 9, happy: 3}, ['Cent dix personnes, quatre tonalités différentes. Magnifique.', '[Il/Elle] a disparu sous le comptoir. On voit juste un pouce levé.']],
  ['💬 Un simple « bon anniversaire »', 'Gratuit', {rel: 3, mood: 5}, ['« Merci ! T’es le premier à y penser. »', 'Un sourire. Un vrai. Pour deux mots.']]
];
function bdayModal(p) {
  const age = p.age + 1; return {e: '🎂', cat: 'life', title: 'L’anniversaire de ' + first(p), text: `<div class="narr">${face(p, 62, uniform(p))}<p>${Gh(p, '{p} fête ses ' + age + ' ans ce mois-ci. [Il/Elle] fait semblant que ce n’est pas important.')}</p></div>`, choices: BDAYS.map(([l, s, o, A]) => ({l, s, dis: o.cash && S.cash < -o.cash ? 'Pas assez d’argent en poche' : false, f: () => { useP('bday', p); S.flags.bday = (S.flags.bday || 0) + 1; if (S.flags.bday >= 8) ach('bougies'); return talkEnd(p, '', Gh(p, pick(A)), chips(E(p, Object.assign({}, o)))); }})).concat([{l: 'Plus tard dans le mois', f: () => personModal(p.id)}])};
}
// un oubli, ça se retient (seulement quand tu es dans les parages)
function bdayForgot() { const L = (S.job ? jobTeam() : []).concat(S.co ? S.co.units.filter(u => u.live && S.t - (u.seen == null ? -9 : u.seen) <= 1).flatMap(teamOf) : []); for (const p of L) if (p.v2 && bdayM(p) === (S.m + 11) % 12 && !usedP('bday', p) && relOf(p) >= 62 && S.t - (p.since || 0) > 3) { p.mood = clamp(p.mood - 5); remember(p, 'Tu as oublié son anniversaire', -4); } }
// ---------- Quand ça explose entre deux personnes ----------
EVENTS.push({id: 't_clash', w: 2.2, cd: 9, c: () => clashPairs().length > 0, m: () => {
  const x = pick(clashPairs()), a = x.a, b = x.b, J = isMate(a), u = J ? null : unitById(a.unit), D = pick(['une spatule', 'le dernier tablier propre', 'la playlist', 'une histoire de pourboires', 'un « bonjour » pas dit']);
  return {e: '💥', cat: 'talk', title: 'Ça explose en cuisine', text: `<div class="narr"><span class="duo big">${face(a, 62, uniform(a))}${face(b, 62, uniform(b))}</span></div><p>${Gh(a, '{p} et {2} se hurlent dessus en plein service, pour ' + D + '. Un client filme.', b)}</p>`, choices: [
    {l: 'T’interposer', s: 'Et tenter une médiation', f: () => mediModal(a.id, b.id)},
    J ? {l: 'Appeler le manager', f: () => { E(a, {rel: -7}); E(b, {rel: -7}); return ok('Le manager règle ça en deux phrases. Eux ne te parlent plus.', {rel: 5, perf: 2}); }} : {l: 'Les mettre sur deux horaires différents', s: 'Radical, mais efficace', f: () => { setBond(a, b, 18); a.mood = clamp(a.mood - 4); b.mood = clamp(b.mood - 4); if (u) u.morale = clamp(u.morale - 1); return 'Ils se croisent à 15 h, dans le silence. Ça marche.'; }},
    {l: 'Encourager les paris', s: 'Mauvaise idée. Très drôle, mais mauvaise.', f: () => { setBond(a, b, -14); if (u) { u.boost += 0.03; u.R = clamp(u.R - 0.03, 1, 5); } else popAdd(4); return ok('Trois contre un sur ' + first(chance(0.5) ? a : b) + '. La vidéo tourne. L’ambiance aussi. Au vinaigre.', {happy: 4}); }}]}; }});
function clashPairs() { const out = [], add = T => { for (const x of bondPairs(T)) if (x.v < -45 && x.a.v2 && x.b.v2 && !(x.a.off > 0) && !(x.b.off > 0)) out.push(x); }; if (S.job && isEmp()) add(jobTeam()); if (S.co && isBoss()) for (const u of S.co.units) if (u.live && S.t - (u.seen == null ? -9 : u.seen) <= 2) add(teamOf(u)); return out; }
