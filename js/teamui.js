'use strict';
// ===================== L'ONGLET ÉQUIPE =====================
let TSUB = 'gens';
const miniB = (l, v) => `<span>${l}<i><b style="width:${clamp(v)}%;background:${barC(v)}"></b></i></span>`;
function postOfP(p) {
  if (p.role === 'crew') { const u = unitById(p.unit); return u && u.posts ? Object.keys(u.posts).filter(k => u.posts[k] === p.id) : []; }
  if (isMate(p) && S.job.lead && S.job.rank >= 3 && S.job.rank <= 6) return Object.keys(S.job.lead.posts).filter(k => S.job.lead.posts[k] === p.id); return [];
}
function tcard(p, sub) {
  vivify(p); const due = (storyDue(p) || (bdayDue(p) && p.role !== 'mgr')) && !(p.role === 'contact' && relOf(p) < 60), ps = postOfP(p).map(k => POSTS[k].e).join(' '), s = sub || (p.off > 0 ? '🏖️ En congé' : p.role === 'crew' ? gradeN(p) + (p.trial ? ' · 🧪 essai' : '') : p.know.tr ? traitN(p) : relW(relOf(p))), m = mark(p);
  return `<button class="tcard ${due ? 'due' : ''} ${p.off > 0 ? 'off' : ''}" data-a="pp" data-id="${p.id}">${face(p, 54, uniform(p))}<span><b>${esc(first(p))}</b><small>${esc(s)}</small><small>${ps ? ps + ' ' : ''}${esc(cap1(moodW(p)))}${m && m !== '❗' && m !== '🎂' ? ' ' + m : ''}</small></span><span class="mb">${miniB('❤️', relOf(p))}${miniB('😊', p.mood)}${miniB('⚡', p.nrj)}</span>${due ? `<em class="bdg">${storyDue(p) ? '!' : '🎂'}</em>` : ''}</button>`;
}
const team2 = L => `<div class="team">${L.map(p => tcard(p)).join('')}</div>`;
// ---------- Les postes ----------
function postsHtml(b, key, ctx) {
  return `<div class="posts">${b.map(x => { const M = x.me, p = x.p, q = M ? me() : p; return `<button data-a="post" data-u="${key}" data-k="${x.k}" class="${M ? 'mei' : p ? '' : 'emp'}"><b>${POSTS[x.k].e} ${postN(x.k, ctx)}</b>${q ? face(q, 46, M ? {} : uniform(p)) : '<span class="vac">？</span>'}<span>${M ? 'Toi' : p ? esc(first(p)) : 'Renfort'}</span><span class="fit"><b style="width:${clamp(x.v)}%;background:${barC(x.v * 1.05)}"></b></span></button>`; }).join('')}</div>`;
}
function postModal(key, k) {
  const J = key === 'job', u = J ? null : unitById(key), T = (J ? jobTeam() : teamOf(u)).filter(p => !(p.off > 0)), map = J ? S.job.lead.posts : u.posts, set = v => () => { const c = Object.keys(map).filter(q => map[q] === v && q !== k); if (v !== 'me' && c.length >= 2) delete map[c[0]]; if (v === 'me') for (const q of c) delete map[q]; if (v) map[k] = v; else delete map[k]; return null; };
  const meOk = J || bossHere(u), sk = J ? jsk()[k] : meSk(), txt = q => { const c = Object.keys(map).filter(z => map[z] === q.id && z !== k); return (c.length ? 'Déjà : ' + c.map(z => POSTS[z].n).join(', ') + ' (fera les deux) · ' : '') + cap1(moodW(q)); };
  return {e: POSTS[k].e, cat: 'team', title: 'Qui au poste ' + POSTS[k].n.toLowerCase() + ' ?', text: `<p class="mut">${POSTS[k].d}.</p>`, choices: T.slice().sort((a, b) => b.sk[k] - a.sk[k]).map(p => ({l: (map[k] === p.id ? '✓ ' : '') + first(p) + ' : ' + Math.round(p.sk[k]) + '/100', s: txt(p), f: set(p.id)})).concat(meOk ? [{l: (map[k] === 'me' ? '✓ ' : '') + 'Toi : ' + Math.round(sk) + '/100', s: 'Le patron met les mains dans le cambouis', f: set('me')}] : []).concat([{l: 'Un renfort au hasard : ' + EXTRA + '/100', f: set(null)}, {l: '🤖 Placer tout le monde au mieux', f: () => { const n = autoPosts(J ? jobPosts() : postsOf(u), T); for (const q in map) delete map[q]; Object.assign(map, n); if (u) fixPosts(u); return 'Chacun à sa meilleure place.'; }}])};
}
const PLANS = {equi: ['⚖️ Équitable', 'Tout le monde tourne. L’humeur monte doucement.'], merit: ['🏅 Au mérite', 'Les meilleurs ont les bons horaires. Les autres râlent.'], renta: ['💰 Rentable', 'Capacité +2 %, matières −1 %, mais l’équipe s’épuise.']};
function unitTeamHtml(u) {
  ensureTeam(u); const T = teamOf(u), b = unitBoard(u), m = teamMods(u), mg = PP(u.mgr), cc = unitBrand(u).cc, n = chatUnread(u.id);
  return card('🎽 Qui fait quoi', postsHtml(b, u.id, cc) + `<p class="mut sm">Touche un poste pour changer. Équipe à <b>${Math.round(m.F)}/100</b> : capacité ${m.cap >= 1 ? '+' : '−'}${NF1.format(Math.abs(m.cap - 1) * 100)} %.</p><h4>🗓️ Le planning</h4>${`<div class="seg">${Object.keys(PLANS).map(k => `<button data-a="plan" data-k="${k}" data-u="${u.id}" class="${(u.plan || 'equi') === k ? 'on' : ''}">${PLANS[k][0]}</button>`).join('')}</div>`}<p class="mut sm">${PLANS[u.plan || 'equi'][1]}</p>`) +
    card('👥 L’équipe (' + T.length + '/' + headsMax(u) + ')', team2(T) + `<div class="acts top">${uchBtnK('cvs', u.id, '🧾', 'Voir les CV', T.length >= headsMax(u) ? 'Équipe au complet, mais tu peux regarder' : 'Trois candidats ce mois-ci')}${S.tab === 'work' ? uchBtnK('tchat', u.id, '💬', 'Le groupe de l’équipe', n ? n + ' message' + (n > 1 ? 's' : '') + ' en attente' : 'Tout est calme') : ''}</div>`) +
    bondsHtml(T.filter(p => !(p.off > 0)), u.id) + card('🤝 Animer l’équipe', `<div class="acts" style="margin-top:0">${uchBtn2('meet', u.id, '📣', 'Réunion d’équipe', 'Chacun réagit selon son caractère', S.used['mt' + u.id] ? 'Déjà faite ce mois-ci' : false)}${uchBtn2('eom', u.id, '🏅', 'Élire l’employé du mois', u.rs && u.rs.eom && PP(u.rs.eom.id) ? 'Le dernier : ' + first(PP(u.rs.eom.id)) : 'Sa photo finit sur le frigo', S.used['em' + u.id] ? 'Déjà élu ce mois-ci' : false)}</div>`) +
    card('🧑‍💼 À la tête du resto', mg ? team2([mg]) : `<p>${bossHere(u) ? 'C’est <b>toi</b> qui tiens la boutique, au milieu de l’équipe.' : '<span class="mut">Personne ne dirige ce resto sur place.</span>'}</p><div class="acts">${uchBtnK('recm', u.id, '🧑‍💼', 'Recruter un directeur', 'Ou fais monter un chef d’équipe depuis sa fiche')}</div>`) +
    card('💶 Conditions de travail', usetTeam(u));
}
const uchBtnK = (a, id, e, l, s) => `<button class="act" data-a="${a}" data-id="${id}"><span class="t"><b>${e} ${esc(l)}</b><small>${esc(s || '')}</small></span><span class="go">›</span></button>`;
const uchBtn2 = (a, id, e, l, s, why) => `<button class="act" data-a="${a}" data-id="${id}" ${why ? 'disabled' : ''}><span class="t"><b>${e} ${esc(l)}</b><small>${esc(s || '')}</small>${why ? `<small class="why">${esc(why)}</small>` : ''}</span><span class="go">›</span></button>`;
// ---------- Le carnet ----------
const rowP = (p, sub) => { vivify(p); const due = storyDue(p) && relOf(p) >= 60; return `<button class="ucard" data-a="pp" data-id="${p.id}"><span class="ic fc">${face(p, 46, uniform(p))}</span><span class="t"><b>${esc(p.n)}${due ? ' <em class="bdg">!</em>' : ''}</b><small>${esc(sub)}</small><small>${relW(relOf(p))} · ${esc(moodW(p))}</small></span><span class="v"><b style="color:${barC(relOf(p))}">${Math.round(relOf(p))}</b><small>relation</small></span></button>`; };
function bookHtml() {
  const C = contacts(), bf = PP(S.bff), riv = C.filter(p => p.riv), am = C.filter(p => !p.riv && p !== bf && relOf(p) >= 45).sort((a, b) => relOf(b) - relOf(a)), fro = C.filter(p => !p.riv && p !== bf && relOf(p) < 45), sub = p => cap1(p.met || 'contact');
  if (!C.length && !bf) return card('📒 Ton carnet', '<p class="mut">Vide pour l’instant. Les collègues dont tu es proche y restent quand vos chemins se séparent : ils peuvent te suivre dans ta boîte, devenir tes potes… ou ouvrir en face de chez toi.</p>');
  return (bf ? card('🫶 ' + (bf.g === 'f' ? 'Ta meilleure pote' : 'Ton meilleur pote'), rowP(bf, sub(bf))) : '') + (am.length ? card('📒 Tes contacts', am.map(p => rowP(p, sub(p))).join('')) : '') + (riv.length ? card('🥊 Tes rivaux', riv.map(p => rowP(p, 'Resto en face du tien')).join('')) : '') + (fro.length ? card('🧊 En froid', fro.map(p => rowP(p, sub(p))).join('')) : '');
}
// ---------- Salarié : coulisses ----------
function backHtml() {
  const j = S.job, r = j.rum, i = j.iss, eom = j.eomL === 'me' ? 'Toi ! 🎉' : PP(j.eomL) ? first(PP(j.eomL)) : 'Pas encore élu', rp = r && PP(r.p), us = S.used.camp;
  return (r && rp ? card('🤫 La rumeur du mois', `<div class="rum"><div class="narr">${face(rp, 46, uniform(rp))}<p>« ${Gh(rp, RUMS[r.i], PP(r.q))} »</p></div>${r.r ? `<p class="mut">${esc(r.r)}</p>` : `<div class="a">${['📣 La répandre', '🛑 La démentir', '👂 Aller lui en parler', '🙄 L’ignorer'].map((t, k) => `<button data-a="rum" data-i="${k}">${t}</button>`).join('')}</div>`}</div>`) : '') +
    (i ? card('🔥 Le sujet qui fâche', `<div class="dec ${i.r ? 'done' : ''}"><p>${esc(ISSUES[i.k][0])}</p>${i.r ? `<div class="deca"><b>${esc(i.r)}</b>${`<div class="chips">${(i.c || []).map(x => `<span>${esc(x)}</span>`).join('')}</div>`}</div>` : `<div class="deco">${ISSUES[i.k][1].map((o, k) => `<button data-a="iss" data-i="${k}"><b>${esc(o[0])}</b></button>`).join('')}</div>`}</div>`) : '') +
    card('🗣️ Les clans', gaugeRow('⭐ Ta popularité', j.pop) + Object.keys(CLANS).map(k => `<div style="margin-top:8px">${gaugeRow(CLANS[k].e + ' ' + CLANS[k].n.replace('Le Clan du Manager', 'Clan du manager'), j.clan[k])}<p class="mut sm" style="margin:0">${CLANS[k].d}. ${jobTeam().filter(p => clanOf(p) === k).map(first).map(esc).join(', ') || 'Personne en ce moment'}.</p></div>`).join('')) +
    card('🏅 Employé du mois', `<p>Le mois dernier : <b>${esc(eom)}</b>${j.eom ? ` · tu l’as été ${j.eom} fois` : ''}</p><p class="mut sm">Compte : ta perf, ton service en direct, le manager et ta popularité.</p>${j.camp ? '<p class="good sm">Ta campagne est lancée.</p>' : ''}<div class="seg">${[['cro', '🥐 Croissants (25 €)'], ['plo', '🧽 Prendre la plonge'], ['aff', '🪧 Affiche « Votez moi »']].map(([k, l]) => `<button data-a="camp" data-k="${k}" ${us ? 'disabled' : ''}>${l}</button>`).join('')}</div>`);
}
function campDo(k) {
  const j = S.job; if (!j || S.used.camp) return null; if (k === 'cro' && S.cash < 25) return 'Il te faut 25 €'; S.used.camp = 1;
  if (k === 'cro') { E(null, {cash: -25, pop: 5}); j.camp = 7; for (const p of jobTeam()) p.mood = clamp(p.mood + 4); return '🥐 Partis en quatre minutes. Il reste une miette. On se bat pour elle.'; }
  if (k === 'plo') { E(null, {stress: 4, pop: 3, boss: 3}); j.camp = 8; return '🧽 Tes doigts ressemblent à des cornichons. Le manager a vu.'; }
  if (chance(0.5)) { E(null, {pop: 6, happy: 3}); j.camp = 10; return '🪧 « VOTEZ POUR LA FRITE QUI MONTE. » Tout le monde rit, tout le monde vote.'; } E(null, {pop: -4}); j.camp = 2; return '🪧 Quelqu’un a dessiné une moustache sur ton affiche. Et des cornes.';
}
function leadHtml() {
  leadInit(); const j = S.job, b = leadBoard(), F = avg(b.map(x => x.v)), T = jobTeam();
  return card('🎽 Ta zone', postsHtml(b, 'job', RIVALS[j.ch].cc) + `<p class="mut sm">Tu diriges ${T.length} personnes. Place-les bien et garde-les de bonne humeur : leur niveau compte sur ta perf.</p><div class="kpis">${kpi('Niveau de l’équipe', Math.round(F) + '/100', F >= 55 ? 'good' : '')}${kpi('Le mois dernier', j.lead.sc != null ? j.lead.sc + '/100' : '—')}</div>`) + (JAILED() ? '' : `<div class="acts">${uchBtn2('meet', 'job', '📣', 'Réunion d’équipe', 'Chacun réagit selon son caractère', S.used.mtjob ? 'Déjà faite ce mois-ci' : false)}</div><button class="rushb" data-a="srv" data-k="lead"><i>📣</i><span><b>Diriger le rush</b><small>Une minute à la tête de l’équipe, au lieu de tenir un poste</small></span></button>`);
}
// ---------- L'onglet ----------
function tabTeam() {
  const J = !!S.job, C = !!(S.co && S.co.units.length), nBook = contacts().filter(p => storyDue(p) && relOf(p) >= 60).length;
  if (!J && !C) return card('👥 Équipe', '<p class="mut">Pas encore d’équipe. Trouve un job ou ouvre ton premier point de vente.</p>') + bookHtml();
  if (J) {
    jobInit(); const j = S.job, T = jobTeam(), b = PP(j.boss), lead = j.rank >= 3 && j.rank <= 6, tabs = [['gens', '👥', 'Collègues', T.filter(storyDue).length + (b && storyDue(b) ? 1 : 0)], ['chat', '💬', 'Groupe', chatUnread('job')], ['cou', '🤫', 'Coulisses', j.iss && !j.iss.r ? 1 : 0]].concat(lead ? [['lead', '📣', 'Diriger', 0]] : [], S.story ? [] : [['book', '📒', 'Carnet', nBook]]); if (!tabs.some(t => t[0] === TSUB)) TSUB = 'gens';
    return subTabs('tsub', tabs, TSUB, lead ? '' : S.story ? 'n3' : 'n4') + (TSUB === 'chat' ? `<div style="margin-top:12px">${chatHtml('job')}</div>` : TSUB === 'cou' ? backHtml() : TSUB === 'lead' ? leadHtml() : TSUB === 'book' ? bookHtml() :
      card('👥 Tes collègues', '<p class="lbl">Touche quelqu’un pour lui parler.</p>' + team2(T) + acts(['aider'])) + (b ? card('🧑‍💼 Ton manager', team2([b]) + acts(['lecher'])) : '') + bondsHtml(T, 'job'));
  }
  const U = S.co.units; let u = unitById(S.tu); if (!u || u.build > 0) u = U.find(x => !(x.build > 0)) || null; if (u) S.tu = u.id; const M = managers();
  const tabs = [['gens', '👥', 'Équipe', u && lively(u) ? teamOf(u).filter(storyDue).length : 0], ['chat', '💬', 'Groupe', u && lively(u) ? chatUnread(u.id) : 0], ['dir', '🧑‍💼', 'Directeurs', 0], ['book', '📒', 'Carnet', nBook]]; if (!tabs.some(t => t[0] === TSUB)) TSUB = 'gens';
  let h = subTabs('tsub', tabs, TSUB, 'n4'); const needU = TSUB === 'gens' || TSUB === 'chat';
  if (needU && U.length > 1) h += `<div class="uchips">${U.filter(x => !(x.build > 0)).slice(0, 40).map(x => `<button data-a="tunit" data-id="${x.id}" class="${u === x ? 'on' : ''}">${KINDS[x.kind].e} ${esc(CITIES[x.city].n)}${lively(x) && teamOf(x).filter(storyDue).length + chatUnread(x.id) ? ' 🔴' : ''}</button>`).join('')}</div>`;
  if (needU && !u) return h + card('👥 Équipe', '<p class="mut">Ton resto est encore en travaux : l’équipe arrive à l’ouverture.</p>');
  if (needU) visit(u);
  if (TSUB === 'gens') h += unitTeamHtml(u);
  else if (TSUB === 'chat') h += `<div style="margin-top:12px">${chatHtml(u.id)}</div>`;
  else if (TSUB === 'book') h += bookHtml();
  else { const crew = sum(U, x => x.crew), mor = avg(U.map(x => x.morale)), cost = sum(U, x => (x.last && x.last.staff) || 0);
    h += card('👥 Tous tes restos', `<div class="kpis">${kpi('Équipiers', nb(crew))}${kpi('Moral moyen', Math.round(mor), mor < 40 ? 'bad' : mor > 60 ? 'good' : '')}${kpi('Masse salariale', fmt(cost) + '/mois')}${kpi('Directeurs', M.length)}</div>` + acts(['prime', 'soireeteam', 'mutuelle'])) +
      card('🧑‍💼 Tes directeurs', (M.length ? `<div class="team">${M.map(m => { const x = unitById(m.unit); return tcard(m, x ? CITIES[x.city].n + ' · niv. ' + Math.round(m.comp) : 'Sans affectation'); }).join('')}</div>` : '<p class="mut">Aucun directeur : c’est toi qui fais tout. Au-delà de 2 points de vente sans directeur, la qualité s’effondre.</p>') + acts(['recruter', 'seminaire'])); }
  return h;
}
// ---------- Salarié : le poste et le service ----------
function jobPostHtml() {
  const j = S.job, sk = jsk(), can = canPickPost(), lead = j.rank >= 3 && j.rank <= 6;
  return `<div class="inwrap">${jobInside()}</div><p class="cap">${j.sur && !j.sur.d ? '❓ Un drôle de visiteur est là. ' : 'Ton resto, en plein service. '}Touche tes collègues pour leur parler.</p>${JAILED() ? '' : rushBtn('job')}` +
    card(decOpen('job') ? '⚖️ À trancher ce mois-ci' : '⚖️ Tranché ce mois-ci', decHtml('job')) +
    card('🎽 Ton poste', (can ? '' : '<p class="bad sm">Le manager choisit pour toi (relation de 38 requise). Fais-toi bien voir ou demande un aménagement.</p>') + `<div class="posts">${jobPosts().map(k => `<button data-a="jpost" data-k="${k}" class="${j.post === k ? 'mei' : ''}" ${can || j.post === k ? '' : 'disabled'}><b>${POSTS[k].e}</b><span>${postN(k, RIVALS[j.ch].cc)}</span><span class="fit"><b style="width:${clamp(sk[k])}%;background:${barC(sk[k])}"></b></span></button>`).join('')}</div><p class="mut sm"><b>${POSTS[j.post].n}</b> (${Math.round(sk[j.post])}/100) : ${PEFF[j.post]}.</p>`);
}
