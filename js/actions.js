'use strict';
// ===================== ACTIONS DU JOUEUR, MENUS ET ASSISTANTS =====================
const A = {};
function act(id, o) { A[id] = Object.assign({id, max: 1}, o); }
function hourly() { return S.job ? jobSalary() / 151.67 : 12; }
function canDo(id) {
  const a = A[id]; if (!a || !S) return 'Indisponible';
  if (S.over) return 'Partie terminée';
  if (Q.length) return 'Règle d’abord l’événement en cours';
  if (S.crime.prison > 0 && !a.jail) return 'Impossible depuis ta cellule';
  if (a.ok) { const r = a.ok(); if (r !== true) return r || 'Indisponible'; }
  if ((S.used[id] || 0) >= a.max) return a.max === 1 ? 'Déjà fait ce mois-ci' : 'Déjà fait ' + a.max + ' fois ce mois-ci';
  const c = a.cost ? a.cost() : 0;
  if (c > 0 && (a.co ? (S.co ? S.co.cash : 0) : S.cash) < c) return a.co ? 'Pas assez de trésorerie dans la boîte' : 'Pas assez d’argent';
  return true;
}
function doAct(id, vals) {
  if (canDo(id) !== true) return null;
  const a = A[id], c = a.cost ? a.cost() : 0;
  if (!a.menu) { S.used[id] = (S.used[id] || 0) + 1; if (c) { if (a.co) S.co.cash -= c; else S.cash -= c; } }
  return a.f(vals);
}
const isJob = () => S.job ? true : 'Tu n’as pas de job salarié';
const hasCo = () => S.co && S.co.units.length ? true : 'Il te faut au moins un resto';
const hasBrand = () => S.co && S.co.brand ? true : 'Crée d’abord ta propre marque';

// ---------- Carrière salariée ----------
act('bosser', {l: 'Tout donner au taf', d: 'Perf +, compétence +, un peu de stress', ok: isJob, f: () => ok('Tu enchaînes les commandes comme un robot.', {perf: 9, skill: 1.5, stress: 5, rel: 2})});
act('hsup', {l: 'Faire des heures sup', d: 'Payées 25 % de plus', max: 2, ok: isJob, f: () => { const g = Math.round(18 * hourly() * 1.25); return ok('Fiche de paie bien remplie.', {cash: g, perf: 3, stress: 6, health: -1}); }});
act('lecher', {l: 'Te faire bien voir du manager', d: 'Relation avec ton boss +', ok: isJob, f: () => chance(0.2) ? ok('Il te trouve un peu lèche-bottes…', {rel: -3}) : ok('Il apprécie ton implication.', {rel: 9})});
act('aider', {l: 'Aider les collègues', d: 'Réputation +, ambiance +', ok: isJob, f: () => ok('L’équipe t’adore.', {rep: 1, happy: 2, rel: 3})});
act('elearn', {l: 'Formation interne', d: 'Modules e-learning de l’enseigne', ok: isJob, f: () => ok('Tu connais les procédures par cœur.', {skill: 4, stress: 1})});
act('raise', {l: 'Demander une augmentation', d: 'Selon ta perf et ton boss', max: 1, ok: () => { if (!S.job) return 'Tu n’as pas de job'; if (S.t - (S.job.ask || -99) < 6) return 'Attends au moins 6 mois entre deux demandes'; return true; },
  f: () => { S.job.ask = S.t; if (chance(0.25 + (S.perf - 55) / 100 + (S.job.rel - 50) / 200)) { S.job.raise = (S.job.raise || 0) + 0.05; return ok('Accordé : +5 % !', {happy: 5}); } return ok('Refusé. « La conjoncture, tu comprends… »', {rel: -4}); }});
act('askpromo', {l: 'Demander une promotion', d: 'Il faut l’ancienneté et la compétence', max: 1, ok: isJob, f: () => {
  const j = S.job, nx = nextRank(j); if (!nx) return 'Tu es déjà tout en haut de ' + rr(j.ch) + '.';
  const fast = S.edu.done.bts || S.edu.done.ecole ? 0.7 : 1, mo = Math.round(nx.min * fast);
  if (j.months < mo) return `Pas encore : il te faut ${mo} mois d’ancienneté (tu en as ${j.months}).`;
  if (S.skill < nx.sk) return `Pas encore : il te faut ${nx.sk} de compétence (tu as ${Math.round(S.skill)}).`;
  if (nx.l >= 8 && S.rep < 40) return 'Il te faut plus de réputation (40) pour ce niveau.';
  if (chance(0.35 + (S.perf - 60) / 80 + (j.rel - 50) / 150)) return promoModal();
  return ok('« On en reparle dans quelques mois. »', {rel: -2}); }});
act('postuler', {l: 'Postuler ailleurs', d: 'Voir les offres des autres enseignes', max: 1, ok: () => S.crime.record > 1 ? 'Ton casier fait peur aux recruteurs' : true, f: () => jobOffersModal()});
act('chercher', {l: 'Chercher un taf dans le fast-food', d: 'Les enseignes recrutent toute l’année', max: 3, ok: () => S.job ? 'Tu as déjà un job' : S.co && S.co.units.length ? 'Tu es déjà patron' : true, f: () => jobOffersModal()});
act('demission', {l: 'Démissionner', d: 'Rendre ton tablier', menu: true, max: 99, ok: isJob, f: () => ({e: '🚪', cat: 'job', title: 'Démissionner ?', text: `Tu quittes ton poste de ${rankName(S.job.ch, S.job.rank)} chez ${esc(rr(S.job.ch))}. Plus de salaire à partir du mois prochain.`,
  choices: [{l: 'Oui, je pars', f: () => { logm('🚪 Démission de chez ' + rr(S.job.ch)); quitJob(); return 'Libre comme l’air.'; }}, {l: 'Non, je reste'}]})});
function jobOffersModal() {
  const lvl = Math.max(0, Math.min(S.xp.best, Math.floor(S.skill / 9)) - (S.job ? 0 : 1));
  const offers = jobChainsOf(S.ctry || 'fr').filter(k => (!S.job || k !== S.job.ch) && !S.rivals[k].dead).sort(() => Math.random() - 0.5).slice(0, 3).map(k => ({k, rk: snapRank(k, clamp(lvl + (chance(0.3) ? 1 : 0), 0, 10))}));
  return {e: '📰', cat: 'job', title: 'Offres d’emploi', text: '<p class="mut">Les enseignes qui recrutent près de chez toi.</p>',
    choices: offers.map(o => ({l: RIVALS[o.k].n + ' : ' + rankName(o.k, o.rk), s: fmt(RANKS[o.rk].s * S.eco.infl * (ALLC[S.ctry || 'fr'].w || 1)) + ' net/mois',
      f: () => { if (!chance(0.55 + S.rep / 200 + S.skill / 300)) return 'Candidature refusée. Retente le mois prochain.'; startJob(o.k, o.rk); logm('🧾 Embauché chez ' + RIVALS[o.k].n + ' (' + rankName(o.k, o.rk) + ')'); return '🎉 Embauché chez ' + RIVALS[o.k].n + ' !'; }})).concat([{l: 'Fermer'}])};
}
act('edu', {l: 'Formations et diplômes', d: 'Monter en compétence', menu: true, max: 99, f: () => eduModal()});
function eduModal() {
  const cur = S.edu.cur;
  return {e: '🎓', cat: 'job', title: 'Formations', text: cur ? `<p>En cours : <b>${EDU[cur.k].n}</b>, encore ${cur.left} mois.</p>` : '<p class="mut">Une formation à la fois. Elle ajoute un peu de stress chaque mois pendant sa durée.</p>',
    choices: Object.keys(EDU).filter(k => !S.edu.done[k]).map(k => { const E = EDU[k];
      const why = cur ? 'Une formation est déjà en cours' : E.emp && !S.job ? 'Réservé aux salariés (alternance)' : E.req && S.skill < E.req ? 'Il faut ' + E.req + ' de compétence' : (E.monthly ? 0 : E.p) > S.cash ? 'Pas assez d’argent' : false;
      return {l: E.e + ' ' + E.n, s: (E.p ? fmt(E.p) + ' · ' : 'Gratuit · ') + E.m + ' mois · ' + E.d, dis: why, f: () => { if (!E.monthly) S.cash -= E.p; S.edu.cur = {k, left: E.m}; logm('🎓 Début : ' + E.n); return 'C’est parti pour : ' + E.n + '.'; }}; })
      .concat(Object.keys(S.edu.done).length ? [{l: 'Diplômes : ' + Object.keys(S.edu.done).map(k => EDU[k].n).join(', '), dis: ' '}] : []).concat([{l: 'Fermer'}])};
}

// ---------- Lancer son business ----------
const W = {};   // état des assistants
act('lancer', {l: 'Lancer ton business', d: 'Ta marque : snack ou food truck', menu: true, max: 99, ok: () => S.co && S.co.brand ? 'Tu as déjà ta marque' : true, f: () => { W.b = {}; return brandWizard(true); }});
act('creermarque', {l: 'Créer ta propre marque', d: 'Ton enseigne, tes règles, tes prix', menu: true, max: 99, ok: () => S.co && S.co.brand ? 'Tu as déjà ta marque' : true, f: () => brandWizard(false)});
act('devenirfr', {l: 'Devenir franchisé', d: 'Ouvrir un resto sous une grande enseigne', menu: true, max: 99, f: () => { W.o = {br: null, ctry: S.ctry || 'fr'}; return openStep1(true); }});
function brandWizard(withUnit) {
  W.b = {unit: withUnit};
  return {e: '🎨', cat: 'resto', title: 'Ta marque : le concept', text: '<p class="mut">Qu’est-ce que tu vas vendre ?</p>',
    choices: Object.keys(CONCEPTS).map(k => ({l: CONCEPTS[k].e + ' ' + CONCEPTS[k].n, s: 'Ticket moyen ' + NF1.format(CONCEPTS[k].t) + ' € · ' + CONCEPTS[k].d, f: () => { W.b.cc = k; return brandName(); }})).concat([{l: 'Annuler'}])};
}
function brandName() {
  const sug = pick(BRAND_IDEAS[W.b.cc]);
  return {e: '✍️', cat: 'resto', title: 'Ta marque : le nom', text: `<label class="fld">Nom de ta marque<input type="text" id="bname" data-k="name" maxlength="24" value="${esc(sug)}" autocomplete="off"></label><p class="mut">Idées : ${BRAND_IDEAS[W.b.cc].map(esc).join(' · ')}</p>`,
    choices: [{l: 'Valider ce nom', f: v => { const n = String(v && v.name || '').trim().slice(0, 24); W.b.name = n || sug; return brandColor(); }}, {l: 'Annuler'}]};
}
function brandColor() {
  return {e: '🎨', cat: 'resto', title: 'Ta marque : les couleurs', text: `<p class="mut">Les couleurs de ${esc(W.b.name)} sur l’enseigne, les tabliers et les emballages.</p>`,
    choices: BRAND_COLORS.map(c => ({l: '<i class="sw" style="background:' + c.c1 + '"></i><i class="sw" style="background:' + c.c2 + '"></i> ' + cap1(c.k), raw: true, f: () => { W.b.color = c.k;
      if (!S.co) S.co = newCompany();
      S.co.brand = mkBrand(W.b.name, W.b.cc, c.k); ach('brand'); logm('🎨 Naissance de la marque ' + W.b.name);
      if (W.b.unit) { W.o = {br: 'own', ctry: S.ctry || 'fr'}; return openStep2(); }
      return '🎨 ' + W.b.name + ' est née !'; }})).concat([{l: 'Annuler'}])};
}

// ---------- Ouvrir un point de vente (assistant) ----------
act('ouvrir', {l: 'Ouvrir un nouveau point de vente', d: 'Choisis le pays, le format, la ville et l’emplacement', menu: true, max: 99, f: () => { W.o = {}; return openStep0(false); }});
function openCountries() {
  const a = [S.ctry || 'fr'];
  if (S.co) { for (const k in S.co.intl) if (!a.includes(k)) a.push(k); for (const u of S.co.units) { const k = CITIES[u.city].k; if (!a.includes(k)) a.push(k); } }
  return a;
}
function openStep0(onlyFr) {
  const cs = openCountries();
  if (cs.length < 2) { W.o.ctry = cs[0]; return openStep1(onlyFr); }
  return {e: '🌍', cat: 'resto', title: 'Dans quel pays ?', text: '<p class="mut">Tu peux ouvrir là où tu vis, et dans les pays où ta marque est déjà présente.</p>',
    choices: cs.map(k => ({l: ALLC[k].e + ' ' + ALLC[k].n + (k === S.ctry ? ' (tu vis ici)' : ''), f: () => { W.o.ctry = k; return openStep1(onlyFr); }})).concat([{l: 'Annuler'}])};
}
function openStep1(onlyFr) {
  const ch = [];
  if (!onlyFr && S.co && S.co.brand) ch.push({l: '🎨 Sous ta marque : ' + S.co.brand.name, s: 'Notoriété ' + Math.round(S.co.brand.N) + '/100 · tu fixes prix et qualité', f: () => { W.o.br = 'own'; return openStep2(); }});
  for (const k of frChainsOf(W.o.ctry || S.ctry || 'fr')) {
    if (S.rivals[k].dead) continue;
    const R = RIVALS[k], has = S.co && S.co.units.some(u => u.br === k), need = has ? 0 : R.fr.ap * S.eco.infl;
    ch.push({l: '🤝 Franchise ' + R.n, s: `Notoriété ${Math.round(S.rivals[k].N)} · redevances ${Math.round((R.fr.roy + (S.rivals[k].royPlus || 0)) * 100)} % du CA · droit d’entrée ${fmt(R.fr.fee * S.eco.infl)}` + (need ? ' · apport perso exigé ' + fmt(need) : ''),
      dis: S.co && S.co.subs[k] ? 'C’est ta filiale' : need > S.cash ? 'Apport perso insuffisant (' + fmt(need) + ')' : false, f: () => { W.o.br = k; return openStep2(); }});
  }
  return {e: '🏗️', cat: 'resto', title: 'Ouvrir : sous quelle enseigne ?', text: '<p class="mut">Ta propre marque rapporte plus mais il faut la faire connaître. Une franchise connue remplit la salle tout de suite, mais tu reverses des redevances.</p>', choices: ch.concat([{l: 'Annuler'}])};
}
function kindOk(k) {
  const own = W.o.br === 'own', n = S.co ? S.co.units.length : 0;
  if (!own && !RIVALS[W.o.br].fr.k.includes(k)) return 'Format non proposé par l’enseigne';
  if (own && k === 'resto' && n < 1) return 'Commence par un snack ou un truck';
  if (own && k === 'drive' && n < 2) return 'Il te faut 2 points de vente avant';
  if (own && k === 'flagship' && (n < 8 || S.co.brand.N < 40)) return 'Il te faut 8 restos et 40 de notoriété';
  return false;
}
function openStep2() {
  return {e: '🏗️', cat: 'resto', title: 'Quel format ?', text: '<p class="mut">Prix indicatif pour une ville moyenne. Le loyer et les travaux varient selon la ville.</p>',
    choices: KIND_ORDER.map(k => ({l: KINDS[k].e + ' ' + KINDS[k].n, s: `≈ ${fmt(KINDS[k].inv * S.eco.infl)} · jusqu’à ${nb(KINDS[k].cap)} clients/mois · ${KINDS[k].crew} équipiers`, dis: kindOk(k), f: () => { W.o.kind = k; return W.o.fix ? openStep4() : openStep3(); }})).concat([{l: 'Annuler'}])};
}
function openStep3() {
  const ch = citiesOf(W.o.ctry || S.ctry || 'fr').map(k => { const C = CITIES[k], n = S.co ? S.co.units.filter(u => u.city === k).length : 0;
    return {l: C.n + (n ? ' · ' + n + ' déjà' : ''), s: `Clientèle ${'●'.repeat(Math.round(C.p * 2.5))} · loyers ${'€'.repeat(Math.max(1, Math.round(C.r * 2)))} · coût ≈ ${fmt(unitCost(W.o.kind, k))}`, f: () => { W.o.city = k; return openStep4(); }}; });
  const ct = W.o.ctry || S.ctry || 'fr'; return {e: '📍', cat: 'resto', title: 'Dans quelle ville ?', text: GEO[ct] && !S.story ? `<div class="mapw">${mapSvg(ct, 'mcity')}</div>${mapLeg(ct, citiesOf(ct).filter(c => cityInfo(c).mine).length)}<p class="mut sm">Touche une ville sur la carte, ou choisis dans la liste.</p>` : '', choices: ch.concat([{l: 'Annuler'}])};
}
function openStep4() {
  const ch = Object.keys(LOCS).map(k => { const L = LOCS[k];
    const dis = W.o.kind === 'drive' && !L.drive ? 'Pas de drive ici' : W.o.kind === 'flagship' && !(k === 'centre' || k === 'gare') ? 'Un flagship se met au centre ou en gare' : false;
    return {l: L.n, s: `Passage ×${NF1.format(L.d * (W.o.kind === 'drive' ? (k === 'peri' ? 1.3 : k === 'commerce' ? 1.12 : 1) : 1))} · loyer ×${NF1.format(L.r)}`, dis, f: () => { W.o.loc = k; return openConfirm(); }}; });
  return {e: '📍', cat: 'resto', title: 'Quel emplacement à ' + CITIES[W.o.city].n + ' ?', text: '', choices: ch.concat([{l: 'Annuler'}])};
}
function openConfirm() {
  const o = W.o, own = o.br === 'own', R = own ? null : RIVALS[o.br];
  const hadCo = !!S.co; if (!S.co) S.co = newCompany();
  const u = mkUnit(o.kind, o.city, o.loc, o.br);
  const fee = own ? 0 : R.fr.fee * S.eco.infl;
  const cost = u.inv + fee;
  const has = S.co.units.some(x => x.br === o.br);
  const p = financePlan(cost, own || has ? 0 : Math.min(S.cash, R.fr.ap * S.eco.infl * 0.4));
  S.co.units.push(u); autoCrew(u); const r = calcUnit(u); S.co.units.pop();
  if (!hadCo) S.co = null;
  const jobWarn = S.job ? '<p class="bad">Tu vas quitter ton job de salarié pour te consacrer à ton business.</p>' : '';
  return {e: KINDS[o.kind].e, cat: 'resto', title: 'Récap du projet', text: `<p><b>${esc(own ? S.co.brand.name : R.n)}</b> · ${KINDS[o.kind].n} · ${CITIES[o.city].n}, ${LOCS[o.loc].n.toLowerCase()}</p>` +
    `<div class="plan"><div><span>Clients estimés</span><b>${nb(r.D)}/mois</b></div><div><span>CA estimé</span><b>${fmt(r.ca)}/mois</b></div><div><span>Résultat estimé</span><b class="${r.ebe >= 0 ? 'good' : 'bad'}">${sfmt(r.ebe)}/mois</b></div><div><span>Équipiers</span><b>${u.crew}</b></div></div>` +
    (fee ? `<p class="mut">Dont droit d’entrée ${fmt(fee)}.</p>` : '') + planHtml(p) + jobWarn,
    choices: [{l: '✅ Signer et ouvrir', dis: p.ok ? false : 'Financement impossible', f: () => {
      if (!S.co) S.co = newCompany();
      applyPlan(p, 'Prêt ' + KINDS[o.kind].n + ' ' + CITIES[o.city].n);
      u.opened = S.t + BUILD_M[o.kind]; u.build = BUILD_M[o.kind]; S.co.units.push(u);
      if (S.job) { logm('🚪 Tu quittes ' + rr(S.job.ch) + ' pour ton business.'); quitJob(); }
      ach('boss'); logm(`🎉 Ouverture : ${unitName(u)}`);
      return '🏗️ Chantier lancé : ' + unitName(u) + ' ouvre dans ' + u.build + ' mois.'; }},
      {l: 'Changer de ville', f: () => openStep3()}, {l: 'Annuler'}]};
}

// ---------- Gestion d'un point de vente ----------
const usSeg = (u, k, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<button data-a="uset" data-u="${u.id}" data-k="${k}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
// les chiffres
function unitInfo(u) {
  const r = calcUnit(u), L = u.last;
  const row = (l, v, c) => `<div><span>${l}</span><b class="${c || ''}">${v}</b></div>`;
  const gauge = (l, v, inv) => `<div class="gauge"><span>${l}</span><i><b style="width:${clamp(v)}%;background:${(inv ? v < 40 : v > 60) ? 'var(--good)' : (inv ? v > 70 : v < 35) ? 'var(--bad)' : 'var(--mus)'}"></b></i><em>${Math.round(v)}</em></div>`;
  return `<p class="mut">${KINDS[u.kind].n} · ${CITIES[u.city].n}, ${LOCS[u.loc].n.toLowerCase()} · ${u.build > 0 ? '<b>en travaux, ouverture dans ' + u.build + ' mois</b>' : 'ouvert depuis ' + Math.max(0, S.t - u.opened) + ' mois'}${u.walls ? ' · murs à toi' : ''}${u.closed > 0 ? ' · <b class="bad">fermé encore ' + u.closed + ' mois</b>' : ''}</p>` +
    `<div class="plan">${row('Clients le mois dernier', L ? nb(L.served) + ' / ' + nb(L.D) + ' demandés' : '—')}${row('Chiffre d’affaires', L ? fmt(L.ca) : '—')}${row('Résultat du resto', L ? sfmt(L.ebe) : '—', L ? (L.ebe >= 0 ? 'good' : 'bad') : '')}${row('Ticket moyen', NFE.format(r.ticket) + ' €')}${row('Note clients', stars(u.R))}</div>` +
    (L ? `<div class="costs">${[['🥩 Matières', L.food], ['👥 Salaires', L.staff], ['🏠 Loyer', L.rent], ['⚙️ Charges', L.other], ['🛵 Livraison', L.deliv], ['🤝 Redevances', L.roy]].filter(c => c[1] > 0).map(c => `<div><span>${c[0]}</span><i><b style="width:${clamp(c[1] / Math.max(1, L.ca) * 100)}%"></b></i><em>${Math.round(c[1] / Math.max(1, L.ca) * 100)} %</em></div>`).join('')}</div>` : '') +
    gauge('🧼 Propreté', u.clean) + gauge('🛠️ Équipement', u.eq) + gauge('💪 Moral', u.morale) + gauge('🔥 Charge de travail', Math.min(100, r.load * 75), true);
}
// effectif, salaires, formation
function usetTeam(u) {
  const need = Math.ceil(crewNeed(u));
  return `<h4>👥 Effectif : ${u.crew} équipiers${bossOnSite(u) ? ' dont toi' : ''} <small>(${need} pour tourner à fond)</small></h4>${usSeg(u, 'auto', [[true, '🤖 Plannings auto'], [false, '✋ Je gère']], u.auto !== false)}` +
    (u.auto === false ? `<div class="seg">${[['-5', '−5'], ['-1', '−1'], ['+1', '+1'], ['+5', '+5']].map(([v, l]) => `<button data-a="uset" data-u="${u.id}" data-k="crew" data-v="${v}">${l}</button>`).join('')}</div>` : '<p class="mut sm">Le nombre d’équipiers s’ajuste chaque mois pour servir tout le monde sans surcharger l’équipe.</p>') +
    `<h4>💶 Salaires</h4>${usSeg(u, 'wage', [[0, 'SMIC'], [1, 'SMIC +6 %'], [2, 'SMIC +15 %']], u.wage)}` +
    `<h4>🎓 Formation</h4>${usSeg(u, 'train', [[0, 'Aucune'], [1, 'Normale'], [2, 'Poussée']], u.train)}`;
}
// pub, livraison, horaires, directeur
function usetOps(u) {
  const mgr = PP(u.mgr);
  return `<h4>📣 Pub locale</h4>${usSeg(u, 'mk', [[0, '0 €'], [1000, '1 k€'], [3000, '3 k€'], [8000, '8 k€']], u.mk)}` +
    `<h4>🛵 Livraison</h4>${usSeg(u, 'delivery', [[false, 'Sans livraison'], [true, 'Livraison']], u.delivery)}<h4>🌙 Horaires</h4>${usSeg(u, 'late', [[false, 'Ferme à 23 h'], [true, 'Ouvert tard']], u.late)}` +
    `<h4>🧑‍💼 Directeur</h4><p>${mgr ? `${mgr.e} <b>${esc(mgr.n)}</b> · compétence ${Math.round(mgr.comp)} · ${fmt(mgr.sal)}/mois` : '<span class="mut">Personne : c’est toi qui gères' + (S.co.units.filter(x => !x.mgr).length > 2 ? ', mais tu ne peux pas être partout (propreté et moral en baisse).' : '.') + '</span>'}</p>`;
}
function unitModal(id) {
  const u = S.co && S.co.units.find(x => x.id === id); if (!u) return null;
  const b = unitBrand(u), r = calcUnit(u), mgr = PP(u.mgr);
  const html = `<div class="uscene">${typeof scene === 'function' ? scene({kind: u.kind, c1: b.c1, c2: b.c2, name: b.name, crowd: Math.min(9, Math.round(r.served / KINDS[u.kind].cap * 9)), closed: u.closed > 0, build: u.build > 0}) : ''}</div>` + unitInfo(u) + usetTeam(u) + usetOps(u);
  const ch = [];
  ch.push({l: '🧽 Grand nettoyage', s: fmt(Math.round(2000 * sc(u))), dis: S.co.cash < 2000 * sc(u) ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= Math.round(2000 * sc(u)); cleanAdd(u, 25); if (u.rs) u.rs.spT = -1; return 'keep'; }});
  ch.push({l: '🔧 Rénover le resto', s: fmt(Math.round(u.inv * 0.15)) + ' · équipement à neuf, note +', dis: u.eq > 85 ? 'Le matos est encore bon' : S.co.cash < u.inv * 0.15 ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= Math.round(u.inv * 0.15); renov(u); u.R = clamp(u.R + 0.15, 1, 5); u.boost -= 0.2; return 'keep'; }});
  if (!mgr) ch.push({l: '🧑‍💼 Recruter un directeur', f: () => recruitModal(u.id)});
  else ch.push({l: '🧑‍💼 Retirer ' + first(mgr) + ' de ce resto', f: () => { mgr.unit = null; u.mgr = null; return 'keep'; }});
  if (u.kind !== 'truck' && !u.walls) { const p = financePlan(wallsPrice(u)); ch.push({l: '🔑 Acheter les murs', s: fmt(wallsPrice(u)) + ' · plus de loyer à payer', dis: p.ok ? false : 'Financement impossible', f: () => { applyPlan(p, 'Prêt immobilier ' + CITIES[u.city].n); u.walls = true; return 'keep'; }}); }
  if (u.kind === 'truck') ch.push({l: '🚚 Déplacer le truck', s: fmt(1500), f: () => truckMove(u.id)});
  ch.push({l: '💰 Vendre ce point de vente', s: '≈ ' + fmt(unitValue(u) * 0.9), f: () => ({e: '💰', cat: 'resto', title: 'Vendre ' + unitName(u) + ' ?', text: `Un repreneur propose <b>${fmt(unitValue(u) * 0.9)}</b>. L’équipe part avec le resto.`,
    choices: [{l: 'Vendre', f: () => sellUnit(u)}, {l: 'Non, je garde', f: () => null}]})});
  ch.push({l: 'Fermer'});
  return {e: KINDS[u.kind].e, cat: 'resto', title: unitName(u), text: html, choices: ch, wide: true, re: () => unitModal(id)};
}
// Vendre : les plus proches gardent ton numéro, les autres restent avec le resto
function sellUnit(u) {
  const v = Math.round(unitValue(u) * 0.9), n = unitName(u); S.co.cash += v; if (u.mgr) delete S.ppl[u.mgr];
  for (const p of teamOf(u)) if (p.v2 && relOf(p) >= 62) leaveTeam(p, 'contact', u); else delete S.ppl[p.id];
  S.co.units = S.co.units.filter(x => x !== u); if (S.chat) delete S.chat[u.id]; if (S.rv === u.id) S.rv = null;
  logm('💰 Vente de ' + n + ' pour ' + fmt(v)); return 'Vendu ' + fmt(v) + '.';
}
function uset(id, k, v) {
  const u = S.co && S.co.units.find(x => x.id === id); if (!u) return;
  if (k === 'crew') { u.auto = false; if (v === 'auto') autoCrew(u); else u.crew = clamp(u.crew + (+v), 1, Math.ceil(crewNeed(u) * 1.3)); }
  else if (k === 'auto') { u.auto = v === 'true'; if (u.auto) autoCrew(u); }
  else if (k === 'wage' || k === 'train' || k === 'mk') u[k] = +v;
  else if (k === 'delivery' || k === 'late') u[k] = v === 'true';
}
function truckMove(id) {
  const u = S.co.units.find(x => x.id === id);
  return {e: '🚚', cat: 'resto', title: 'Déplacer le truck', text: '<p class="mut">Le truck se gare où tu veux. Il garde sa réputation locale à moitié.</p>',
    choices: citiesOf(CITIES[u.city].k).map(k => ({l: CITIES[k].n, f: () => ({e: '📍', cat: 'resto', title: 'Quel emplacement ?', text: '', choices: Object.keys(LOCS).map(l => ({l: LOCS[l].n, f: () => { S.co.cash -= 1500; u.city = k; u.loc = l; u.fame = (u.fame || 0) / 2; return unitModal(u.id); }})).concat([{l: 'Annuler'}])})})).concat([{l: 'Annuler'}])};
}

// ---------- Ta marque ----------
act('rd', {l: 'Lancer un programme de recherche', d: 'Un produit test et la qualité de toute ta carte monte', max: 1, co: true, ok: () => { const h = hasBrand(); if (h !== true) return h; const w = 4 - (S.t - (S.co.lastRd ?? -99)); return w > 0 ? 'Ta cuisine planche encore : reviens dans ' + w + ' mois' : true; }, cost: () => Math.round(15000 * csc()), f: () => {
  const p = 0.45 + (S.co.upg.labo ? 0.25 : 0) + S.skill / 400;
  const name = pick(['Le Double Boss', 'Le Volcan', 'Le Montagnard', 'Le Crousti-Miel', 'La Bombe Coréenne', 'Le Big Raclette', 'L’Andalou', 'Le Méga Cheesy', 'Le Truffe & Co', 'Le Sriracha Fire', 'Le Kids Royal', 'Le Végé Gourmand', 'Le Smash Signature', 'Le Brunch Box']);
  S.co.lastRd = S.t;
  if (chance(p)) { S.co.brand.items.push(name); S.co.brand.rd = Math.min(10, S.co.brand.rd + 1); for (const u of ownUnits()) u.boost += 0.12; logm('🍔 Nouveau produit : ' + name); return ok('« ' + name + ' » cartonne au test !', {N: 2.5}); }
  return 'Le panel de dégustation a grimacé. Retour en cuisine.'; }});
const CAMPAIGNS = [
  {k: 'tiktok', n: 'Campagne TikTok', e: '📱', p: 20000, b: 3}, {k: 'affiche', n: 'Affichage en ville', e: '🪧', p: 90000, b: 6},
  {k: 'radio', n: 'Spots radio', e: '📻', p: 250000, b: 9}, {k: 'tv', n: 'Pub à la télé', e: '📺', p: 700000, b: 14}, {k: 'foot', n: 'Sponsor d’un club de foot', e: '⚽', p: 2500000, b: 20}];
act('pub', {l: 'Lancer une campagne de pub', d: 'Notoriété et clients en plus', menu: true, max: 99, ok: hasBrand, f: () => ({e: '📣', cat: 'resto', title: 'Campagne de pub', text: `<p class="mut">Notoriété actuelle de ${esc(S.co.brand.name)} : ${Math.round(S.co.brand.N)}/100. L’effet d’une campagne s’estompe en quelques mois.</p>`,
  choices: CAMPAIGNS.map(c => ({l: c.e + ' ' + c.n, s: fmt(c.p * S.eco.infl), dis: S.co.cash < c.p * S.eco.infl ? 'Trésorerie insuffisante' : S.t - (S.co.lastCamp ?? -99) < 3 ? 'Une campagne tous les 3 mois maximum' : false, f: () => {
    S.co.lastCamp = S.t; S.co.cash -= c.p * S.eco.infl; let b = c.b; if (c.k === 'tiktok' && chance(0.25)) { b += 6; ach('viral'); }
    S.co.brand.camp = Math.max(S.co.brand.camp || 0, b); S.co.brand.N = clamp(S.co.brand.N + b * 0.1, 0, 99); logm('📣 ' + c.n + ' lancée'); return c.k === 'tiktok' && b > 3 ? '🚀 Ta campagne TikTok est devenue virale !' : c.n + ' lancée !'; }})).concat([{l: 'Fermer'}])})});
function setBrand(k, v) { if (!S.co || !S.co.brand) return; if (k === 'tier') S.co.brand.tier = v; if (k === 'P') S.co.brand.P = +v; }

// ---------- La boîte : argent ----------
act('salaire', {l: 'Ton salaire de patron', d: 'Payé chaque mois par ta boîte', menu: true, max: 99, ok: hasCo, f: () => payModal()});
function payModal() {
  const opts = [0, 1500, 3000, 5000, 8000, 15000, 30000, 60000, 120000];
  return {e: '💼', cat: 'resto', title: 'Ton salaire de patron', text: `<p class="mut">Net dans ta poche. La boîte paie aussi 45 % de charges en plus. Actuellement : <b>${fmt(S.co.pay)}</b>/mois.</p>`,
    choices: opts.map(v => ({l: (v === S.co.pay ? '✓ ' : '') + fmt(v) + ' par mois', s: 'Coût pour la boîte : ' + fmt(v * 1.45), f: () => { S.co.pay = v; return 'Salaire fixé à ' + fmt(v) + '/mois.'; }})).concat([{l: 'Fermer'}])};
}
act('divid', {l: 'Te verser des dividendes', d: '30 % de flat tax', menu: true, max: 99, ok: () => { const h = hasCo(); if (h !== true) return h; if (S.co.ipo) return 'Ta boîte est en bourse : passe par la vente d’actions'; return S.co.cash > 20000 ? true : 'Pas assez de trésorerie'; }, f: () => {
  const base = S.co.cash - 15000 * csc();
  return {e: '💸', cat: 'resto', title: 'Dividendes', text: `<p class="mut">La boîte a ${fmt(S.co.cash)} en trésorerie. Garde un matelas pour les coups durs.${S.co.own < 1 ? ' Tes associés touchent leur part (' + Math.round((1 - S.co.own) * 100) + ' %).' : ''}</p>`,
    choices: [0.1, 0.25, 0.5, 0.9].map(p => { const a = Math.round(Math.max(0, base) * p); return {l: 'Sortir ' + fmt(a), s: 'Tu touches ' + fmt(a * S.co.own * 0.7) + ' net', dis: a < 1000 ? 'Trop peu' : false, f: () => { S.co.cash -= a; S.cash += a * S.co.own * 0.7; logm('💸 Dividendes : ' + fmt(a * S.co.own * 0.7)); return 'Virement reçu : ' + fmt(a * S.co.own * 0.7) + '.'; }}; }).concat([{l: 'Fermer'}])}; }});
act('apport', {l: 'Remettre de l’argent dans la boîte', d: 'Apport en compte courant', menu: true, max: 99, ok: () => S.co ? (S.cash > 500 ? true : 'Ta poche est vide') : 'Pas de boîte', f: () => ({e: '🏦', cat: 'resto', title: 'Apport dans ta boîte', text: `<p class="mut">Tu as ${fmt(S.cash)} sur ton compte perso.</p>`,
  choices: [0.1, 0.25, 0.5, 1].map(p => { const a = Math.round(S.cash * p); return {l: 'Mettre ' + fmt(a), f: () => { S.cash -= a; S.co.cash += a; return 'Trésorerie renflouée de ' + fmt(a) + '.'; }}; }).concat([{l: 'Fermer'}])})});
act('emprunt', {l: 'Emprunter à la banque', d: 'Taux du moment, sur 7 ans', menu: true, max: 99, ok: () => S.co ? true : 'Pas de boîte', f: () => { const c = loanCapacity();
  return {e: '🏦', cat: 'resto', title: 'Emprunter', text: `<p class="mut">Capacité d’emprunt : <b>${fmt(c)}</b> · taux ${NF1.format(loanRate() * 100)} % sur 7 ans.</p>`,
    choices: [0.1, 0.25, 0.5, 1].map(p => { const a = Math.round(c * p / 1000) * 1000; return {l: 'Emprunter ' + fmt(a), dis: a < 5000 ? 'Trop peu' : false, f: () => { addLoan(a, 'Prêt de trésorerie'); S.co.cash += a; return fmt(a) + ' sur le compte de la boîte.'; }}; }).concat([{l: 'Fermer'}])}; }});
act('rembourser', {l: 'Rembourser un prêt', d: 'Moins d’intérêts', menu: true, max: 99, ok: () => S.co && S.co.debts.length ? true : 'Aucun prêt en cours', f: () => ({e: '🏦', cat: 'resto', title: 'Tes prêts', text: '',
  choices: S.co.debts.map(d => ({l: d.n + ' : ' + fmt(d.p), s: fmt(d.pay) + '/mois · encore ' + d.m + ' mois', dis: S.co.cash < d.p ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= d.p; S.co.debts = S.co.debts.filter(x => x !== d); return 'Prêt soldé !'; }})).concat([{l: 'Fermer'}])})});
act('tournee', {l: 'Tournée des restos', d: 'Propreté et moral en hausse là où tu passes', ok: hasCo, f: () => { const a = S.co.units.slice().sort((x, y) => x.clean - y.clean).slice(0, 6); for (const u of a) { u.clean = clamp(u.clean + 10); u.morale = clamp(u.morale + 6); } return ok('Tu passes dans ' + a.length + ' resto' + (a.length > 1 ? 's' : '') + ', tout le monde se tient droit.', {stress: 2}); }});
act('nego', {l: 'Négocier avec les fournisseurs', d: 'Coût matière en baisse pendant 6 mois', max: 1, ok: () => { const h = hasCo(); if (h !== true) return h; return S.co.nego ? 'Accord déjà en cours' : true; }, f: () => { if (chance(0.55 + S.skill / 250)) { S.co.nego = {v: 0.02 + Math.min(0.04, S.skill / 2500), m: 6}; return ok('Accord signé : −' + Math.round(S.co.nego.v * 100) + ' % sur tes achats.', {skill: 1}); } return ok('Le fournisseur ne lâche rien.', {stress: 2}); }});
act('compta', {l: 'Éplucher les comptes', d: 'Traquer les dépenses inutiles', ok: hasCo, f: () => { if (chance(0.35)) { const g = Math.round(2500 * csc()); S.co.cash += g; return ok('Tu résilies des abonnements oubliés : ' + fmt(g) + ' économisés.', {skill: 1.5}); } return ok('Rien d’anormal.', {skill: 1.5}); }});

// ---------- Équipe ----------
function mgrScale(u) { return u ? {truck: 0.7, snack: 0.8, resto: 1, drive: 1.15, flagship: 1.4}[u.kind] : 1; }
function candidates(u) {
  return [0, 1, 2].map(() => { const c = ri(30, 92); return {comp: c, honest: ri(15, 98), loyal: ri(30, 85), sal: Math.round((2600 + c * 42 + ri(-200, 300)) * mgrScale(u) * S.eco.infl)}; });
}
function refLabel(h) { return h > 75 ? 'références en béton' : h > 45 ? 'références correctes' : 'références floues'; }
function recruitModal(unitId) {
  const cs = candidates(S.co.units.find(x => x.id === unitId) || S.co.units.find(x => !x.mgr));
  return {e: '🧑‍💼', cat: 'team', title: 'Recruter un directeur', text: '<p class="mut">Un bon directeur fait tourner le resto sans toi : propreté, moral, qualité. Un mauvais peut se servir dans la caisse.</p>',
    choices: cs.map(c => { const p = {g: chance(0.5) ? 'h' : 'f'}; const n = (p.g === 'h' ? pick(PRENOMS_H) : pick(PRENOMS_F)) + ' ' + pick(NOMS);
      return {l: n + ' · compétence ' + c.comp, s: fmt(c.sal) + '/mois · ' + refLabel(c.honest), f: () => {
        const m = mkPerson('mgr', Object.assign({n, g: p.g, e: p.g === 'h' ? pick(FACES_H) : pick(FACES_F)}, c));
        const u = S.co.units.find(x => x.id === unitId) || S.co.units.find(x => !x.mgr);
        if (u) { if (u.mgr && PP(u.mgr)) PP(u.mgr).unit = null; u.mgr = m.id; m.unit = u.id; }
        return unitId ? unitModal(unitId) : first(m) + ' rejoint l’équipe' + (u ? ' à ' + CITIES[u.city].n : '') + '.'; }}; }).concat([{l: 'Aucun ne me plaît'}])};
}
act('recruter', {l: 'Recruter un directeur', d: 'Pour un resto qui n’en a pas', menu: true, max: 99, ok: () => { const h = hasCo(); if (h !== true) return h; return S.co.units.some(u => !u.mgr) ? true : 'Tous tes restos ont un directeur'; }, f: () => recruitModal(null)});
function mgrModal(id) {
  const m = PP(id); if (!m) return null; const u = S.co.units.find(x => x.id === m.unit);
  const free = S.co.units.filter(x => !x.mgr);
  return {e: m.e, cat: 'team', title: m.n, text: `<div class="plan"><div><span>Poste</span><b>${u ? 'Directeur · ' + esc(unitName(u)) : 'Sans affectation'}</b></div><div><span>Compétence</span><b>${m.comp}</b></div><div><span>Loyauté</span><b>${Math.round(m.loyal)}</b></div><div><span>Salaire</span><b>${fmt(m.sal)}/mois</b></div><div><span>Réputation</span><b>${refLabel(m.honest)}</b></div></div>`,
    choices: free.slice(0, 6).map(x => ({l: 'Affecter à ' + unitName(x), f: () => { if (u) u.mgr = null; x.mgr = m.id; m.unit = x.id; return mgrModal(id); }}))
      .concat([{l: 'Augmentation de 10 %', s: '+' + fmt(m.sal * 0.1) + '/mois · loyauté +15', f: () => { m.sal = Math.round(m.sal * 1.1); m.loyal = clamp(m.loyal + 15); return mgrModal(id); }},
        {l: 'Le virer', s: 'Indemnités : ' + fmt(m.sal * 2), f: () => { S.co.cash -= m.sal * 2; if (u) u.mgr = null; delete S.ppl[m.id]; return first(m) + ' quitte la boîte.'; }}, {l: 'Fermer'}])};
}
act('prime', {l: 'Prime pour toute l’équipe', d: '250 € par équipier, moral en flèche', max: 1, co: true, ok: hasCo, cost: () => 250 * sum(S.co.units, u => u.crew) * S.eco.infl, f: () => { for (const u of S.co.units) u.morale = clamp(u.morale + 10); return 'Ambiance de folie dans les cuisines !'; }});
act('soireeteam', {l: 'Soirée d’équipe', d: 'Bowling, pizza… chez la concurrence', max: 1, co: true, ok: hasCo, cost: () => 40 * sum(S.co.units, u => u.crew) * S.eco.infl, f: () => { for (const u of S.co.units) u.morale = clamp(u.morale + 5); return ok('Karaoké mémorable.', {happy: 3, stress: -3}); }});
act('seminaire', {l: 'Séminaire des directeurs', d: 'Compétence et loyauté de tes directeurs', max: 1, co: true, ok: () => managers().length ? true : 'Tu n’as pas de directeur', cost: () => 3000 * managers().length * S.eco.infl, f: () => { for (const m of managers()) { m.comp = clamp(m.comp + 4); m.loyal = clamp(m.loyal + 5); } return 'Deux jours de team building et de tableaux Excel.'; }});
act('mutuelle', {l: 'Mutuelle premium pour tous', d: '35 € par équipier et par mois, moral +', menu: true, max: 99, ok: hasCo, f: () => { S.co.perk = S.co.perk ? 0 : 5; return S.co.perk ? 'Mutuelle premium activée : l’équipe apprécie.' : 'Mutuelle premium arrêtée.'; }});

// ---------- Empire : améliorations, franchise, international, bourse ----------
function buyUpg(k) {
  const U = UPG[k], p = financePlan(U.p * S.eco.infl); if (!p.ok || S.co.upg[k]) return 'Financement impossible.';
  applyPlan(p, 'Prêt ' + U.n); S.co.upg[k] = true; logm('🏗️ Investissement : ' + U.n); return U.e + ' ' + U.n + ' en place !';
}
function frModal() {
  const b = S.co.brand, fr = S.co.fr;
  const seg = (k, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<button data-a="frset" data-k="${k}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  return {e: '🤝', cat: 'resto', title: 'Ton réseau de franchise', text: (fr ? `<div class="plan"><div><span>Franchisés</span><b>${nb(fr.u)} restos</b></div><div><span>CA du réseau</span><b>${fmt(fr.ca || 0)}/mois</b></div><div><span>Redevances nettes</span><b>${fmt(fr.net || 0)}/mois</b></div><div><span>Le mois dernier</span><b>+${fr.lastNew || 0} / −${fr.lastClose || 0}</b></div></div>` : `<p>D’autres entrepreneurs ouvrent des restos ${esc(b.name)} avec leur argent. Toi, tu touches un droit d’entrée et des redevances sur leur chiffre d’affaires.</p>`) +
    `<h4>Redevances</h4>${seg('roy', [[0.04, '4 %'], [0.05, '5 %'], [0.06, '6 %'], [0.07, '7 %'], [0.08, '8 %']], fr ? fr.roy : W.fr.roy)}<p class="mut">Plus c’est cher, moins tu attires de candidats.</p>` +
    `<h4>Droit d’entrée</h4>${seg('fee', [[15000, '15 k€'], [30000, '30 k€'], [50000, '50 k€']], fr ? fr.fee : W.fr.fee)}` +
    `<h4>Sélection des candidats</h4>${seg('sel', [[0, 'Souple'], [1, 'Normale'], [2, 'Stricte']], fr ? fr.sel : W.fr.sel)}<p class="mut">Souple : ça ouvre vite mais ça ferme aussi. Stricte : moins d’ouvertures, des restos solides.</p>`,
    choices: (fr ? [] : [{l: '🚀 Lancer le réseau', s: 'Frais juridiques : ' + fmt(80000 * S.eco.infl), dis: S.co.cash < 80000 * S.eco.infl ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= 80000 * S.eco.infl; S.co.fr = {roy: W.fr.roy, fee: W.fr.fee, sel: W.fr.sel, u: 0, ca: 0, net: 0}; ach('franchise'); logm('🤝 Lancement du réseau de franchise ' + b.name); return '🤝 Les premiers candidats vont arriver !'; }}]).concat([{l: 'Fermer'}]), re: () => frModal()};
}
function frset(k, v) { const t = S.co.fr || W.fr; if (!t) return; t[k] = +v; }
act('reseau', {l: 'Réseau de franchise', d: 'D’autres ouvrent des restos à ta marque', menu: true, max: 99, ok: () => { const h = hasBrand(); if (h !== true) return h; if (S.co.fr) return true; return ownUnits().length >= 5 && S.co.brand.N >= 30 ? true : 'Il faut 5 restos à ta marque et 30 de notoriété'; }, f: () => { W.fr = {roy: 0.06, fee: 30000, sel: 1}; return frModal(); }});
function countryModal() {
  return {e: '🌍', cat: 'resto', title: 'Partir à l’international', text: `<p class="mut">Tu signes avec un partenaire local qui ouvre les restos. Tu touches des redevances. Plus ta marque est connue, plus ça décolle.</p>`,
    choices: Object.keys(COUNTRIES).map(k => { const C = COUNTRIES[k], c = S.co.intl[k];
      return {l: C.e + ' ' + C.n + (c ? ' · ' + nb(c.u) + ' restos' : ''), s: c ? 'Revenus : ' + fmt(c.inc || 0) + '/mois' : 'Ticket d’entrée ' + fmt(C.cost * S.eco.infl) + ' · potentiel ' + nb(C.pot) + ' restos',
        dis: c ? ' ' : S.co.cash < C.cost * S.eco.infl ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= C.cost * S.eco.infl; S.co.intl[k] = {u: 3, ca: 0, inc: 0, since: S.t}; ach('intl'); logm(C.e + ' Ta marque arrive : ' + C.n); return C.e + ' Premiers restos en ' + C.n + ' !'; }}; }).concat([{l: 'Fermer'}])};
}
act('intl', {l: 'Partir à l’international', d: 'Master franchises à l’étranger', menu: true, max: 99, ok: () => { const h = hasBrand(); if (h !== true) return h; return networkUnits() >= 30 && S.co.brand.N >= 50 ? true : 'Il faut 30 restos dans ton réseau et 50 de notoriété'; }, f: () => countryModal()});
function stakeModal(k) {
  const R = RIVALS[k], r = S.rivals[k], st = S.co.stakes[k] || 0, capV = rivalCap(k), chunk = capV * 0.05 * (1 + st);
  const opa = Math.max(0, 0.51 - st) * capV * 1.25;
  const ctl = S.co.subs[k];
  return {e: '📈', cat: 'resto', title: R.n, text: `<div class="plan"><div><span>Restos en France</span><b>${nb(r.u)}</b></div><div><span>Notoriété</span><b>${Math.round(r.N)}</b></div><div><span>Cours de l’action</span><b>${NF2.format(r.sp)} €</b></div><div><span>Valeur en bourse</span><b>${fmt(capV)}</b></div><div><span>Ta participation</span><b>${Math.round(st * 100)} %${ctl ? ' · filiale' : ''}</b></div></div>` +
    (ctl ? `<p class="good">Tu contrôles ${esc(R.n)} : tu touches ${fmt(rivalProfit(k) * st)} de bénéfices par mois.</p>` : '<p class="mut">À 51 %, tu prends le contrôle et ses bénéfices remontent dans ta boîte.</p>'),
    choices: [
      {l: 'Acheter 5 %', s: fmt(chunk), dis: ctl || st >= 0.95 ? (ctl ? 'Déjà sous contrôle' : 'Maximum') : S.co.cash < chunk ? 'Trésorerie insuffisante' : false, f: () => { S.co.cash -= chunk; S.co.stakes[k] = st + 0.05; r.sp *= 1.02; if (S.co.stakes[k] >= 0.51) return takeControl(k); return stakeModal(k); }},
      {l: '🦈 Lancer une OPA (51 %)', s: fmt(opa) + ' avec prime de 25 %', dis: ctl ? 'Déjà sous contrôle' : st < 0.15 ? 'Il faut d’abord 15 % du capital' : false, f: () => { const p = financePlan(opa); if (!p.ok) return 'Même avec un prêt, tu n’as pas les moyens (' + fmt(opa) + ').'; applyPlan(p, 'Prêt OPA ' + R.n); S.co.stakes[k] = 0.51; return takeControl(k); }},
      {l: 'Vendre 5 %', s: fmt(capV * 0.05), dis: st < 0.05 ? 'Rien à vendre' : false, f: () => { S.co.cash += capV * 0.05; S.co.stakes[k] = Math.max(0, st - 0.05); if (S.co.stakes[k] < 0.51) delete S.co.subs[k]; r.sp *= 0.98; return stakeModal(k); }},
      {l: '🔀 Fusionner sous ta marque', s: 'Ses restos passent à ton enseigne', dis: !ctl ? 'Il faut contrôler l’entreprise' : !S.co.brand ? 'Il te faut ta propre marque' : st < 0.9 ? 'Il faut 90 % du capital' : false, f: () => { const n = Math.round(r.u * 0.8); S.co.brand.merged = (S.co.brand.merged || 0) + n; if (!S.co.fr) S.co.fr = {roy: 0.06, fee: 30000, sel: 1, u: 0, ca: 0, net: 0}; S.co.fr.u += n; r.dead = true; delete S.co.subs[k]; delete S.co.stakes[k]; logm('🔀 ' + R.n + ' disparaît : ' + n + ' restos passent sous ' + S.co.brand.name); ach('franchise'); return '🔀 ' + R.n + ' n’existe plus. ' + nb(n) + ' restos passent à ta marque !'; }},
      {l: 'Fermer'}]};
}
function takeControl(k) { S.co.subs[k] = true; ach('opa'); if (k === 'macdollar') ach('macdo'); logm('🦈 Prise de contrôle de ' + RIVALS[k].n); return '🦈 ' + RIVALS[k].n + ' est sous ton contrôle !'; }
act('ipo', {l: 'Introduction en bourse', d: 'Lever des fonds en vendant 25 % de ta boîte', menu: true, max: 99, ok: () => { if (!S.co) return 'Pas de boîte'; if (S.co.ipo) return 'Déjà en bourse'; return networkUnits() >= 60 && companyValue() >= 1.5e8 ? true : 'Il faut 60 restos et une valeur de 150 M€'; }, f: () => {
  const v = companyValue();
  return {e: '🔔', cat: 'resto', big: true, title: 'Introduction en bourse', text: `<p>Les banques valorisent ta boîte <b>${fmt(v)}</b>. En vendant 25 % de nouvelles actions, la boîte lève <b>${fmt(v * 0.25)}</b>. Ta part passe de ${Math.round(S.co.own * 100)} % à ${Math.round(S.co.own * 75)} %.</p>`,
    choices: [{l: '🔔 Faire sonner la cloche', f: () => { S.co.cash += v * 0.25; S.co.own *= 0.75; S.co.ipo = {since: S.t, mood: 1}; ach('ipo'); logm('🔔 Introduction en bourse : ' + fmt(v * 0.25) + ' levés'); return ok('Champagne à la Bourse de Paris !', {rep: 10}); }}, {l: 'Pas encore'}]}; }});
act('vendreparts', {l: 'Vendre 5 % de tes parts', d: 'Encaisser sans toucher à la boîte', menu: true, max: 99, ok: () => S.co && S.co.ipo ? (S.co.own > 0.3 ? true : 'Garde au moins 25 % pour rester aux manettes') : 'Ta boîte n’est pas en bourse', f: () => { const a = companyValue() * 0.05; S.co.own -= 0.05; S.cash += a * 0.7; return 'Tu encaisses ' + fmt(a * 0.7) + ' net.'; }});

// ---------- Vie perso ----------
act('sport', {l: 'Faire du sport', d: 'Santé +, stress −', jail: true, f: () => ok(S.crime.prison > 0 ? 'Pompes et tractions en cellule.' : 'Salle, footing, tu te sens revivre.', {health: 5, stress: -8, happy: 2})});
act('soiree', {l: 'Soirée entre potes', d: 'Moral +, stress −', max: 2, cost: () => Math.round(80 * S.eco.infl), f: () => chance(0.12) ? ok('Grosse soirée… et grosse gueule de bois.', {happy: 6, stress: -6, health: -2}) : ok('Une soirée comme on les aime.', {happy: 6, stress: -6})});
act('jeux', {l: 'Session jeux vidéo', d: 'Moral +', f: () => ok('Encore une partie et je dors.', {happy: 5, stress: -6})});
act('famille', {l: 'Du temps en famille', d: 'Couple et enfants', ok: () => S.partner || S.kids.length ? true : 'Personne à la maison', f: () => { const p = PP(S.partner); if (p) p.rel = clamp(p.rel + 12); return ok('Des moments qui comptent.', {happy: 6, stress: -5}); }});
act('draguer', {l: 'Sortir pour faire des rencontres', d: 'Trouver l’amour', max: 2, ok: () => S.partner ? 'Tu es déjà en couple' : true, f: () => { if (chance(0.3 + S.rep / 250 + CARS[S.car].r / 60)) { const p = mkPerson('partner', {age: clamp(S.age + ri(-6, 6), 18, 85), rel: 55}); S.partner = p.id; ach('love'); logm('💘 En couple avec ' + p.n); return ok('Tu rencontres ' + p.n + '. Ça matche !', {happy: 10}); } return ok('Pas de coup de cœur ce soir.', {happy: 1}); }});
act('restoamour', {l: 'Dîner en amoureux', d: 'Couple +', cost: () => Math.round(120 * S.eco.infl), ok: () => S.partner ? true : 'Tu es célibataire', f: () => { const p = PP(S.partner); p.rel = clamp(p.rel + 10); return ok('Pas dans un fast-food, pour une fois.', {happy: 3}); }});
act('mariage', {l: 'Demander en mariage', d: 'Le grand jour', menu: true, max: 99, ok: () => !S.partner ? 'Tu es célibataire' : S.married ? 'Déjà marié' : (PP(S.partner) || {rel: 0}).rel < 62 ? 'Votre couple n’est pas assez solide' : true, f: () => { const p = PP(S.partner);
  return {e: '💍', cat: 'life', title: 'Le mariage', text: `<p>${esc(p.n)} dit oui ! Quel mariage vous faites ?</p>`, choices: [[3000, 'À la mairie, simple et beau'], [25000, 'Le mariage classique'], [150000, 'Le mariage de rêve']].map(([c, l]) => ({l, s: fmt(c * S.eco.infl), dis: S.cash < c * S.eco.infl ? 'Pas assez d’argent' : false, f: () => { S.cash -= c * S.eco.infl; S.married = true; p.rel = clamp(p.rel + 20); ach('mariage'); logm('💍 Mariage avec ' + p.n); return ok('Vive les mariés !', {happy: 15, rep: c > 100000 ? 4 : 0}); }})).concat([{l: 'Finalement, plus tard'}])}; }});
act('vacances', {l: 'Partir en vacances', d: 'Recharger les batteries', menu: true, max: 99, f: () => ({e: '🏖️', cat: 'life', title: 'Les vacances', text: '<p class="mut">Une fois par mois maximum. Si tu n’as pas de directeur, tes restos perdent un peu en propreté pendant ton absence.</p>',
  choices: VACS.map(v => ({l: v.e + ' ' + v.n, s: fmt(v.p * S.eco.infl) + ' · stress −' + v.s, dis: (S.used.vac || 0) >= 1 ? 'Déjà parti ce mois-ci' : S.cash < v.p * S.eco.infl ? 'Pas assez d’argent' : S.crime.prison > 0 ? 'En prison…' : false,
    f: () => { S.used.vac = 1; S.cash -= v.p * S.eco.infl; for (const u of units(x => !x.mgr)) u.clean = clamp(u.clean - 5); const p = PP(S.partner); if (p) p.rel = clamp(p.rel + 12); return ok('Souvenirs inoubliables.', {stress: -v.s, happy: v.s / 2, health: 2}); }})).concat([{l: 'Fermer'}])})});
act('medecin', {l: 'Check-up chez le médecin', d: 'Santé +', max: 1, cost: () => 30, f: () => ok(S.health < 50 ? 'Le médecin te prescrit du repos et des légumes.' : 'Tout va bien, docteur.', {health: 4})});
act('regime', {l: 'Manger autre chose que des frites', d: 'Santé +', f: () => ok('Une salade. Une vraie.', {health: 5, happy: -1})});
act('psy', {l: 'Séance chez le psy', d: 'Stress −', cost: () => Math.round(70 * S.eco.infl), jail: false, f: () => ok('Ça fait du bien de vider son sac.', {stress: -14, happy: 3})});
act('casinoA', {l: 'Casino', d: 'Quitte ou double', menu: true, max: 99, ok: () => S.cash > 100 ? true : 'Pas un centime à miser', f: () => ({e: '🎰', cat: 'life', title: 'Casino', text: `<p class="mut">La maison gagne toujours… presque. Attention à l’addiction (${Math.round(S.addict)}/100).</p>`,
  choices: [0.02, 0.1, 0.3].map(p => { const b = Math.max(50, Math.round(S.cash * p)); return {l: 'Miser ' + fmt(b), dis: (S.used.casino || 0) >= 3 ? 'Ça suffit pour ce mois' : false, f: () => { S.used.casino = (S.used.casino || 0) + 1; S.addict = clamp(S.addict + 5 + p * 20); if (chance(0.46)) { S.cash += b; return ok('🎉 Gagné ! +' + fmt(b), {happy: 4}); } S.cash -= b; return ok('Perdu. −' + fmt(b), {happy: -3, stress: 2}); }}; }).concat([{l: 'Partir'}])})});
act('logement', {l: 'Déménager', d: 'Louer ou acheter', menu: true, max: 99, f: () => homeModal()});
function homeModal() {
  const cur = HOMES[S.home];
  return {e: '🏠', cat: 'life', title: 'Logement', text: `<p>Actuellement : <b>${cur.e} ${cur.n}</b>${S.homeOwned ? ' (à toi)' : cur.r ? ' · loyer ' + fmt(cur.r * S.eco.infl) + '/mois' : ''}.</p>`,
    choices: HOME_ORDER.filter(k => k !== S.home).flatMap(k => { const H = HOMES[k], r = [];
      r.push({l: H.e + ' Louer : ' + H.n, s: H.r ? fmt(H.r * S.eco.infl) + '/mois' : 'Gratuit', dis: S.cash < H.r * S.eco.infl * 2 ? 'Il faut 2 mois de caution' : false, f: () => { if (S.homeOwned) { S.cash += HOMES[S.home].buy * S.eco.infl * 0.95; S.homeOwned = false; } S.cash -= H.r * S.eco.infl; S.home = k; return 'Déménagement : ' + H.n + '.'; }});
      if (H.buy) r.push({l: H.e + ' Acheter : ' + H.n, s: fmt(H.buy * S.eco.infl), dis: S.cash < H.buy * S.eco.infl ? 'Pas assez d’argent' : false, f: () => { if (S.homeOwned) S.cash += HOMES[S.home].buy * S.eco.infl * 0.95; S.cash -= H.buy * S.eco.infl; S.home = k; S.homeOwned = true; ach('proprio'); logm('🔑 Achat : ' + H.n); return '🔑 Tu es chez toi : ' + H.n + '.'; }});
      return r; }).concat([{l: 'Fermer'}])};
}
act('voiture', {l: 'Changer de voiture', d: 'Style et réputation', menu: true, max: 99, f: () => ({e: '🚗', cat: 'life', title: 'Ta voiture', text: `<p>Actuellement : <b>${CARS[S.car].e} ${CARS[S.car].n}</b>. Reprise de ton véhicule : ${fmt(CARS[S.car].p * 0.45)}.</p>`,
  choices: CAR_ORDER.filter(k => k !== S.car).map(k => { const C = CARS[k], price = C.p - CARS[S.car].p * 0.45; return {l: C.e + ' ' + C.n, s: (price > 0 ? fmt(price) : 'Tu récupères ' + fmt(-price)) + ' · entretien ' + fmt(C.u) + '/mois', dis: price > S.cash ? 'Pas assez d’argent' : false, f: () => { S.cash -= price; S.car = k; return ok('Nouvelle caisse : ' + C.n + ' !', {happy: 3, rep: C.r > CARS[S.car].r ? 1 : 0}); }}; }).concat([{l: 'Fermer'}])})});
act('luxe', {l: 'Le luxe', d: 'Montres, art, yacht, jet', menu: true, max: 99, f: () => ({e: '💎', cat: 'life', title: 'Le luxe', text: '<p class="mut">Ça en jette, ça coûte, et certaines choses coûtent aussi en entretien.</p>',
  choices: Object.keys(LUX).map(k => { const L = LUX[k], has = S.lux[k];
    return has ? {l: L.e + ' Revendre : ' + L.n, s: 'Tu récupères ' + fmt(L.p * 0.6), f: () => { S.lux[k] = false; S.cash += L.p * 0.6; return L.n + ' revendu.'; }}
      : {l: L.e + ' ' + L.n, s: fmt(L.p) + (L.u ? ' · ' + fmt(L.u) + '/mois' : ''), dis: S.cash < L.p ? 'Pas assez d’argent' : false, f: () => { S.cash -= L.p; S.lux[k] = true; if (k === 'yacht') ach('yacht'); logm(L.e + ' Achat : ' + L.n); return ok('Tu t’offres : ' + L.n, {happy: 5, rep: L.r / 2}); }}; }).concat([{l: 'Fermer'}])})});
act('placements', {l: 'Placer ton argent', d: 'Livret, actions, crypto', menu: true, max: 99, f: () => invModal()});
function invModal() {
  const I = S.inv, rows = [['livret', '🏦 Livret', 'Sans risque, 3 % par an'], ['etf', '📈 ETF Monde', 'Environ 7 % par an, ça bouge'], ['crypto', '🪙 Crypto', 'Montagnes russes']];
  return {e: '📈', cat: 'life', title: 'Tes placements', text: `<div class="plan">${rows.map(r => `<div><span>${r[1]}</span><b>${fmt(I[r[0]])}</b></div>`).join('')}</div><p class="mut">Sur ton compte : ${fmt(S.cash)}.</p>`,
    choices: rows.flatMap(r => [{l: r[1] + ' : placer 25 % de ton cash', s: r[2], dis: S.cash < 100 ? 'Pas de cash' : false, f: () => { const a = Math.round(S.cash * 0.25); S.cash -= a; I[r[0]] += a; return invModal(); }},
      {l: r[1] + ' : tout retirer', dis: I[r[0]] < 1 ? 'Rien placé' : false, f: () => { S.cash += I[r[0]]; I[r[0]] = 0; return invModal(); }}]).concat([{l: 'Fermer'}]), re: () => invModal()};
}
act('retraite', {l: 'Prendre ta retraite', d: 'Passer le flambeau à ton enfant', menu: true, max: 99, ok: () => S.age < 55 ? 'Trop jeune pour la retraite' : S.kids.some(k => kidAge(k) >= 18) ? true : 'Il te faut un enfant majeur', f: () => ({e: '🌅', cat: 'life', title: 'La retraite', text: '<p>Tu passes la main. Qui reprend l’empire ?</p>',
  choices: S.kids.filter(k => kidAge(k) >= 18).map(k => ({l: k.n + ' (' + kidAge(k) + ' ans)', f: () => inherit(k)})).concat([{l: 'Pas encore'}])})});

// ---------- Magouilles ----------
act('gratter', {l: 'Manger gratos sur le stock', d: 'Personne ne compte les nuggets… si ?', ok: isJob, f: () => { if (chance(0.1)) { S.job.warn++; return ok('Le manager t’a vu. Avertissement.', {heat: 2}); } return ok('Miam.', {happy: 2, health: -1, heat: 2}); }});
act('caisse', {l: 'Taper dans la caisse', d: 'Gros risque de te faire virer', max: 1, ok: isJob, f: () => { if (chance(0.12 + S.heat / 300)) { S.crime.record += chance(0.5) ? 1 : 0; pushModal(firedModal('Les caméras t’ont filmé la main dans la caisse.')); return ok('Pris la main dans le sac !', {heat: 15, rep: -8}); } return ok('Personne n’a rien vu.', {cash: ri(150, 450), heat: 8}); }});
act('revendre', {l: 'Revendre des menus au black', d: 'Sur Snap, à moitié prix', max: 1, ok: isJob, f: () => { if (chance(0.1)) { S.job.warn += 2; return ok('Un collègue t’a balancé. Double avertissement.', {heat: 6}); } return ok('Petit business du soir.', {cash: Math.round(300 * S.eco.infl), heat: 6}); }});
act('fauxavis', {l: 'Acheter des faux avis 5★', d: 'Les notes montent pendant 4 mois', max: 1, co: true, ok: hasCo, cost: () => Math.round(3000 * csc()), f: () => { S.crime.fake = 4; if (chance(0.15)) { for (const u of S.co.units) u.R = clamp(u.R - 0.3, 1, 5); return ok('Un journaliste a repéré tes faux avis. La honte.', {heat: 8, N: -4, rep: -5}); } return ok('Les étoiles pleuvent.', {heat: 6}); }});
act('sabotage', {l: 'Faux avis 1★ chez les concurrents', d: 'Ils perdent des clients', max: 1, co: true, cost: () => 2000, ok: hasCo, f: () => { for (const u of S.co.units) u.cpt = Math.max(0, u.cpt - 0.03); return ok('Leurs notes chutent mystérieusement.', {heat: 5}); }});
act('rumeur', {l: 'Lancer une rumeur sur un concurrent', d: '« J’ai trouvé un doigt dans mon tacos »', max: 1, co: true, cost: () => 5000, ok: hasCo, f: () => { const k = otherRival(''); if (chance(0.2)) return ok('La rumeur remonte jusqu’à toi. Scandale.', {heat: 10, N: -5, rep: -6}); S.rivals[k].N = clamp(S.rivals[k].N - 3, 20, 99); for (const u of S.co.units) u.boost += 0.08; return ok(rr(k) + ' perd des clients.', {heat: 6}); }});
act('profilbas', {l: 'Faire profil bas', d: 'Soupçons en baisse', jail: true, f: () => ok('Tu rases les murs.', {heat: -12})});
act('avocat', {l: 'Avocat attitré', d: '3 500 €/mois : amendes réduites, meilleures chances au tribunal', menu: true, max: 99, jail: true, f: () => { S.crime.lawyer = !S.crime.lawyer; return S.crime.lawyer ? '⚖️ Maître Dupuis, ténor du barreau, te représente désormais.' : 'Plus d’avocat attitré.'; }});
function setCrime(k, v) { if (k === 'cut') S.crime.cut = v === 'true'; else S.crime[k] = +v; }
act('bonnecond', {l: 'Bonne conduite', d: 'Une chance de sortir plus tôt', max: 1, jail: true, ok: () => S.crime.prison > 0 ? true : 'Tu n’es pas en prison', f: () => { if (chance(0.3) && S.crime.prison > 1) { S.crime.prison--; if (S.mil.jail) S.mil.jail.tens = clamp(S.mil.jail.tens - 6); return 'Le juge réduit ta peine d’un mois.'; } return 'Tu files droit. Ça finira par payer.'; }});
act('lire', {l: 'Lire des bouquins de business', d: 'Compétence +', jail: true, f: () => ok('Tu dévores une bio de Ray Kroc.', {skill: 3})});

// ---------- Partir vivre à l'étranger ----------
act('stopmario', {l: 'Arrêter avec Tonton Mario', d: 'Il n’aime pas trop les adieux', menu: true, max: 99, f: () => { S.crime.mafia = false; S.mil.gangs.mario.rel = clamp(S.mil.gangs.mario.rel - 15); return chance(0.3) ? (coPay(4000), 'C’est fini, mais une vitrine y passe (4 000 €).') : 'Il hausse les épaules. C’est fini.'; }});
act('expat', {ok: () => S.mil.trial ? 'Contrôle judiciaire : interdit de quitter le pays' : S.mil.cav > 0 ? 'En cavale, pas d’aéroport' : true, l: 'Partir vivre dans un autre pays', d: 'Nouveaux jobs, nouvelles enseignes, nouvelles villes', menu: true, max: 99, f: () => ({e: '✈️', cat: 'life', title: 'Changer de pays', text: `<p>Tu vis en ${ALLC[S.ctry || 'fr'].e} <b>${ALLC[S.ctry || 'fr'].n}</b>. Déménager coûte ${fmt(5000)}.${S.job ? ' Tu vas devoir quitter ton job.' : ''}${S.co && S.co.units.length ? ' Tes restos restent ouverts là où ils sont.' : ''}</p><p class="mut">Les salaires et les prix changent selon le pays. Tout reste compté en euros.</p>`,
  choices: Object.keys(ALLC).filter(k => k !== (S.ctry || 'fr')).map(k => ({l: ALLC[k].e + ' ' + ALLC[k].n, s: 'Salaires ×' + NF2.format(ALLC[k].w || 1) + ' · ' + chainsOf(k).length + ' enseigne' + (chainsOf(k).length > 1 ? 's' : '') + ' locale' + (chainsOf(k).length > 1 ? 's' : ''), dis: S.cash < 5000 ? 'Il te faut 5 000 €' : S.crime.prison > 0 ? 'En prison…' : false,
    f: () => { S.cash -= 5000; if (S.job) { logm('🚪 Tu quittes ' + rr(S.job.ch) + ' pour partir à l’étranger.'); quitJob(); } S.ctry = k; if (S.home !== 'parents') S.home = S.homeOwned ? S.home : 'studio'; logm(ALLC[k].e + ' Nouvelle vie : ' + ALLC[k].n); return ok(ALLC[k].e + ' Bienvenue en ' + ALLC[k].n + ' !', {happy: 5, stress: 4}); }})).concat([{l: 'Je reste ici'}])})});
