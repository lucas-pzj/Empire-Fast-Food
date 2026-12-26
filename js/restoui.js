'use strict';
// ===================== LA PAGE D'UN RESTO =====================
let RSUB = 'vue', HOP = 'club';
const RTABS = [['vue', '👀', 'Vue'], ['eq', '👥', 'Équipe'], ['carte', '🍔', 'Carte'], ['stock', '📦', 'Stocks'], ['matos', '🛠️', 'Matos'], ['cli', '🙋', 'Clients'], ['fete', '🎉', 'Soirées'], ['quar', '🏘️', 'Quartier'], ['def', '🏆', 'Défis'], ['regl', '⚙️', 'Réglages']];
const bdg = n => n > 0 ? `<em class="bdg">${n > 9 ? '9+' : n}</em>` : '';
const subTabs = (a, L, cur, cls) => `<div class="subt ${cls || ''}">${L.map(([k, e, l, n]) => `<button data-a="${a}" data-k="${k}" class="${cur === k ? 'on' : ''}" aria-pressed="${cur === k}"><i>${e}</i><span>${l}</span>${bdg(n)}</button>`).join('')}</div>`;
const barC = v => v >= 60 ? 'var(--good)' : v < 35 ? 'var(--bad)' : 'var(--mus)';
function openUnit(id, sub) { const u = unitById(id); if (!u) return false; mkClose(); S.tab = 'work'; S.rv = id; RSUB = sub || 'vue'; INEDIT = false; return true; }
const viewU = () => S.tab === 'work' && S.rv ? unitById(S.rv) : null;
const regDue = u => u.rs ? u.rs.regs.filter(g => g.s < REGS[g.k].s.length && g.at <= S.t).length : 0;
const revOpen = u => u.rs ? u.rs.rev.filter(v => !v.r && S.t - v.t <= 2).length : 0;
const surN = u => u.rs && u.rs.sur && !u.rs.sur.d ? 1 : 0;
const chOk = u => u.rs ? u.rs.ch.filter(c => c.ok).length : 0;
const brkN = u => u.rs ? Object.keys(u.rs.brk).length : 0;
const lively = u => isMine(u) && u.live && !(u.build > 0) && S.t - (u.seen == null ? -9 : u.seen) <= 2;
function unitBadge(u) { return lively(u) && !JAILED() ? surN(u) + decOpen(u.id) + regDue(u) + chOk(u) + brkN(u) + teamOf(u).filter(storyDue).length + chatUnread(u.id) : 0; }
function workBadge() { if (JAILED()) return 0; if (S.job) return decOpen('job') + (S.job.sur && !S.job.sur.d ? 1 : 0); return S.co ? sum(S.co.units, u => lively(u) ? surN(u) + decOpen(u.id) + regDue(u) + chOk(u) + brkN(u) : 0) + urgN() + netTodo() : 0; }

function unitHeader(u) {
  if (S.story) return sgHeader();
  const b = unitBrand(u), U = S.co.units, i = U.indexOf(u);
  return `<header class="top uh"><div class="wrap"><div class="row"><button class="hb" data-a="uback" aria-label="Retour à tous les restos">‹</button>${mkU(u) ? `<div class="mklg">${logoSvg(mkU(u).logo, b.name, 44)}</div>` : `<div class="logo" style="background:${b.c2};color:${b.c1}">${KINDS[u.kind].e}</div>`}<div class="who"><div class="nm">${esc(unitName(u))}</div><div class="sub">${stars(u.R)} · 🧼 ${Math.round(u.clean)} · 💪 ${Math.round(u.morale)}</div></div>${U.length > 1 ? `<button class="hb" data-a="unit" data-id="${U[(i + 1) % U.length].id}" aria-label="Resto suivant">⇥</button>` : ''}</div><div class="sub2">🏢 Boîte : <b>${fmt(S.co.cash)}</b>${u.last && u.last.ca ? ` · 📈 Le mois : <b>${sfmt(u.last.ebe)}</b>` : ''}</div></div></header>`;
}
function restoPage(u) {
  if (u.build > 0) return `<div class="scene">${scene({...scOf(u), build: true})}</div>` + card('🏗️ En travaux', `<p>Ouverture dans <b>${u.build} mois</b>. Dès le premier jour, tu pourras entrer dedans, parler à l’équipe et tout toucher.</p>`) + card('⚙️ Réglages', ucheHtml(u));
  if (!isMine(u)) return mgdPage(u);
  visit(u); chCheck(u); const R = u.rs, T = [0, 0, 0, 0, brkN(u), regDue(u) + revOpen(u), 0, 0, chOk(u), 0]; T[0] = decOpen(u.id) + surN(u); T[1] = teamOf(u).filter(storyDue).length + chatUnread(u.id);
  const body = {vue: rVue, eq: x => S.story ? sgTeam(x) : unitTeamHtml(x), carte: rCarte, stock: rStock, matos: rMatos, cli: rCli, fete: rFete, quar: rQuar, def: rDef, regl: rRegl}[RSUB] || rVue;
  return subTabs('rtab', RTABS.map((t, i) => [...t, T[i]]).filter(t => !S.story || S.story.un.includes(t[0])), RSUB, S.story ? 'n' + S.story.un.length : '') + body(u);
}
// ---------- Vue ----------
function rushBtn(k) {
  const J = k === 'job', o = J ? S.job.srv : (unitById(k).rs.srv && unitById(k).rs.srv.t === S.t ? unitById(k).rs.srv : null), rec = J ? (S.recs || {})[S.job.post] || 0 : unitById(k).rs.rec.srv || 0;
  return `<button class="rushb ${o ? 'done' : ''}" data-a="srv" data-k="${k}"><i>${o ? '✅' : '🔥'}</i><span><b>${o ? 'Journée faite : ' + o.s + '/100' : J ? 'Faire ta journée' : 'Lancer une journée en direct'}</b><small>${o ? 'Tu peux rejouer pour battre ton record (' + rec + ')' : dayTheme(J ? null : unitById(k)).e + ' ' + esc(dayTheme(J ? null : unitById(k)).n) + (J ? ' · compte sur ta perf' : ' · compte sur le mois')}</small></span></button>`;
}
const repHtml = L => `<ul class="rep">${L.map(([e, t, s]) => `<li class="${s > 0 ? 'p' : s < 0 ? 'n' : ''}"><i>${e}</i><span>${esc(t)}</span></li>`).join('')}</ul>`;
function rVue(u) {
  const R = u.rs, L = u.last, n = (R.sp || []).length, op = decOpen(u.id), jail = JAILED();
  return `${lvBox(u.id)}<p class="cap">${surN(u) ? '❓ Un drôle de visiteur est là. ' : ''}Touche les gens, les clients, le matos${n ? ' et les taches (' + n + ' à nettoyer)' : ''}.</p><div class="inbar">${S.story && !S.story.un.includes('matos') ? '' : `<button data-a="amen">🛠️ Placer mes machines</button>`}<button data-a="rtab" data-k="matos">🧼 Propreté ${Math.round(u.clean)}</button></div>` +
    (jail || u.closed > 0 ? '' : rushBtn(u.id)) +
    card(op ? '⚖️ À trancher ce mois-ci' : '⚖️ Tranché ce mois-ci', decHtml(u.id)) +
    (R.rep && R.rep.length ? card('📋 Le mois dernier dans ton resto', repHtml(R.rep)) : '') +
    card('📊 Les chiffres', `<div class="kpis">${kpi('Clients', L ? nb(L.served) : '—')}${kpi('Chiffre d’affaires', L ? fmt(L.ca) : '—')}${kpi('Résultat', L ? sfmt(L.ebe) : '—', L ? (L.ebe >= 0 ? 'good' : 'bad') : '')}${kpi('Note', stars(u.R))}</div>` + (u.hist.length > 1 ? `<p class="mut sm">Résultat sur ${u.hist.length} mois</p>${barsHtml(u.hist.map(x => x.ebe))}` : ''));
}
// ---------- Carte ----------
const HLS = {maxi: ['Les menus maxi', '🥤', 'Ticket moyen +1,5 %'], prix: ['Les petits prix', '🏷️', 'Clients +2 %, ticket −1 %'], matin: ['Le petit déj', '🥐', 'Clients +1 %, coût matière −1 %']};
function rCarte(u) {
  if (u.br === 'own') { const b = S.co.brand, CC = CONCEPTS[b.cc]; return card('🍔 Ta carte', '<p class="lbl">La même dans tous tes restos ' + esc(b.name) + '.</p>' + menuHtml()) + card('💶 Gamme et prix', `<h4>Gamme de produits</h4>${seg('bset', 'tier', Object.keys(TIERS).map(k => [k, TIERS[k].n]), b.tier)}<p class="mut sm">${TIERS[b.tier].d}</p><h4>Niveau des prix</h4>${seg('bset', 'P', PRICES.map(p => [p, p === 1 ? 'Normal' : (p > 1 ? '+' : '−') + Math.round(Math.abs(p - 1) * 100) + ' %']), b.P)}<p class="mut sm">Menu à ${NFE.format(CC.t * b.P * S.eco.infl)} € en moyenne.</p>`); }
  const R = RIVALS[u.br], r = S.rivals[u.br], h = u.rs.hl;
  return card('🍔 La carte ' + esc(R.n), `<p>La carte et les prix sont décidés par la marque. Toi, tu choisis ce que tu mets en avant.</p><div class="kpis">${kpi('Qualité de l’enseigne', Math.round(r.Q) + '/100')}${kpi('Notoriété', Math.round(r.N) + '/100')}</div><h4>En vitrine ce mois-ci</h4>${seg('hl', 'hl', [['', 'Rien']].concat(Object.keys(HLS).map(k => [k, HLS[k][1] + ' ' + HLS[k][0]])), h || '')}<p class="mut sm">${h ? HLS[h][2] + '.' : 'Choisis une mise en avant, c’est gratuit.'}</p>`) + (S.co.brand ? '' : card('🎨 Ta propre carte', '<p class="mut">Avec ta marque à toi, tu inventes les recettes, tu dessines tes burgers et tu fixes les prix.</p>' + acts(['creermarque'])));
}
// ---------- Stocks ----------
function rStock(u) {
  const R = u.rs, own = u.br === 'own', F = R.fore ? FORE[R.fore.i] : null;
  return card('📦 Tes commandes', (F ? `<div class="fore">🔮 ${esc(F[0])}</div>` : '') + `<div class="seg"><button data-a="oauto" data-v="1" class="${R.auto ? 'on' : ''}">🤖 Commande type</button><button data-a="oauto" data-v="0" class="${R.auto ? '' : 'on'}">✋ Je commande</button></div><p class="mut sm">${R.auto ? 'Commande moyenne : ni gros gaspillage, ni bonne surprise. Commande toi-même pour faire mieux.' : 'Lis la prévision et commande juste. Pile bon : matières −3,5 % et clients +. Trop peu : rupture. Trop : poubelle.'}</p>` +
    FKEYS.map(f => `<div class="fam"><div class="hd"><b>${FAMS[f][1]} ${FAMS[f][0]}</b><small>${R.auto ? 'Normal' : ORDL[R.ord[f]]}</small></div>${R.auto ? '' : `<div class="seg">${ORDL.map((l, i) => `<button data-a="ord" data-k="${f}" data-v="${i}" class="${R.ord[f] === i ? 'on' : ''}">${l}</button>`).join('')}</div>`}</div>`).join('') + (R.perf ? `<p class="good sm">🎯 ${R.perf} commande${R.perf > 1 ? 's' : ''} parfaite${R.perf > 1 ? 's' : ''} jusqu’ici.</p>` : '')) +
    card('🚚 Tes fournisseurs', own ? '<p class="lbl">Les mêmes pour tous les restos à ta marque.</p>' + FKEYS.map(f => { const k = supOf()[f], s = SUPS[f][k], rel = (S.co.supR || {})[k] || 0; return `<button class="ucard" data-a="sup" data-k="${f}"><span class="ic fc">${face({id: 'sup' + k, n: s.who, e: s.e, g: /👩/u.test(s.e) ? 'f' : 'h', age: 45, mood: 66}, 46)}</span><span class="t"><b>${FAMS[f][1]} ${esc(s.n)}</b><small>${esc(s.who)}${rel ? ' · remise ' + Math.round(rel * 100) + ' %' : ''}</small></span><span class="v"><b>${Math.round(s.p * (1 - rel) * 100)} %</b><small>du prix</small></span></button>`; }).join('') : `<p class="mut">${esc(RIVALS[u.br].n)} impose sa centrale d’achat. Avec ta marque, tu choisis et tu négocies.</p>`);
}
// ---------- Matos et propreté ----------
const ZN = {cuisine: ['Cuisine', '👨‍🍳'], salle: ['Salle', '🪑'], wc: ['Toilettes', '🚽'], frigo: ['Chambre froide', '🧊']};
const eqGrid = u => { const R = u.rs; return `<div class="eqg">${eqList(u).map(k => { const q = EQS[k], l = R.eq[k] || 0, w = R.wr[k], b = R.brk[k]; return `<button data-a="eqm" data-k="${k}" class="${b ? 'brk' : ''} ${l ? '' : 'no'}"><i>${q.e}</i><span class="lv">${Array.from({length: q.max}, (_, i) => `<u class="${i < l ? 'y' : ''}"></u>`).join('')}</span><b>${q.n}</b><small>${b ? '💥 En panne !' : esc(q.lv[l])}</small>${w != null ? `<span class="w"><b style="display:block;width:${clamp(w)}%;background:${barC(w)}"></b></span>` : ''}</button>`; }).join('')}</div>`; };
function rMatos(u) {
  const R = u.rs, zs = Object.keys(R.z).filter(k => !(u.kind === 'truck' && k === 'wc')), nmnt = (u.inv || 0) * 0.0011;
  return card('🛠️ Ton matériel', eqGrid(u) +
    `<h4>🔧 Contrat d’entretien</h4><div class="seg"><button data-a="mnt" data-v="0" class="${R.mnt ? '' : 'on'}">Aucun</button><button data-a="mnt" data-v="1" class="${R.mnt ? 'on' : ''}">Actif · ${fmt(nmnt)}/mois</button></div><p class="mut sm">Deux fois moins d’usure et de pannes.</p>`) +
    card('🧼 Propreté', zs.map(k => { const us = S.used['zc' + u.id + k]; return `<div class="zone">${gaugeRow(ZN[k][1] + ' ' + ZN[k][0], R.z[k])}<button class="mini" data-a="zclean" data-k="${k}" ${us ? 'disabled' : ''}>${us ? '✓ Fait' : 'Frotter'}</button></div>`; }).join('') + `<div class="acts">${uchBtn('hyg', '📋', 'Check-list hygiène', 'Trois questions, et un resto prêt pour les contrôles', S.used['hyg' + u.id] ? 'Déjà fait ce mois-ci' : false)}${uchBtn('gnet', '🧽', 'Grand nettoyage par des pros', fmt(2000 * sc(u)), S.co.cash < 2000 * sc(u) ? 'Trésorerie insuffisante' : u.clean > 96 ? 'Tout brille déjà' : false)}</div>`);
}
const uchBtn = (a, e, l, s, why) => `<button class="act" data-a="${a}" ${why ? 'disabled' : ''}><span class="t"><b>${e} ${esc(l)}</b><small>${esc(s || '')}</small>${why ? `<small class="why">${esc(why)}</small>` : ''}</span><span class="go">›</span></button>`;
// ---------- Clients ----------
function rCli(u) {
  const R = u.rs;
  return card('🫶 Les habitués', (R.regs.length ? `<div class="regs">${R.regs.map(g => { const D = REGS[g.k]; return `<button data-a="reg" data-k="${g.k}">${face({id: 'reg' + g.k, n: D.n, g: D.g, e: D.e, age: D.age, mood: 40 + g.rel * 0.55}, 56)}<b>${esc(D.n)}</b><span class="bar"><b style="width:${clamp(g.rel)}%"></b></span><small>${g.s >= D.s.length ? 'Histoire finie' : 'Histoire ' + g.s + '/' + D.s.length}</small>${g.s < D.s.length && g.at <= S.t ? '<em class="bdg">!</em>' : ''}</button>`; }).join('')}</div>` : '<p class="mut">Pas encore d’habitué. Une bonne note en fait venir.</p>') + '<p class="mut sm">À 75 de fidélité, un habitué ramène du monde tous les mois.</p>') +
    card('💬 Les avis', `<p class="lbl">Note actuelle : <b>${stars(u.R)}</b></p>` + (R.rev.length ? R.rev.map((v, i) => `<div class="rv"><div class="h"><span>${esc(v.n)} · ${agoTxt(v.t)}</span><b>${'★'.repeat(v.s)}${'☆'.repeat(5 - v.s)}</b></div><p>« ${esc(v.x)} »</p>${v.r ? `<p class="an"><b>${esc(v.l)}</b><br>${esc(v.r)}</p>` : `<div class="a">${REVA[v.s >= 4 ? 'p' : 'm'].map((a, j) => `<button data-a="rvr" data-i="${i}" data-o="${j}">${esc(a[0])}</button>`).join('')}</div>`}</div>`).join('') : '<p class="mut">Les premiers avis arrivent à la fin du mois.</p>'));
}
// ---------- Soirées ----------
function rFete(u) {
  const R = u.rs;
  return card('🎉 La soirée du mois', `<p class="mut sm">Choisis une animation : elle aura lieu quand tu passeras au mois suivant. Répéter la même lasse les clients.</p><div class="promo">${Object.keys(PROMOS).map(k => { const P = PROMOS[k], n = R.prf[k] || 0, bon = P.b(u), c = Math.round(P.c * Math.max(1, sc(u) * 2.2) * S.eco.infl); return `<button data-a="promo" data-k="${k}" class="${R.promo === k ? 'on' : ''}"><i>${P.e}</i><b>${R.promo === k ? '✓ ' : ''}${P.n}</b><small>${esc(P.x)}</small><small>${fmt(c)} · ${n > 1.5 ? '😴 déjà-vu' : n > 0.4 ? 'un peu usé' : bon > 0.035 ? '🔥 parfait ici' : bon > 0.012 ? '👍 bien ici' : bon < -0.005 ? '👎 pas l’idéal' : 'nouveau'}</small></button>`; }).join('')}</div>${R.promo ? '<p class="good sm">' + PROMOS[R.promo].e + ' ' + PROMOS[R.promo].n + ' : c’est au programme.</p>' : ''}`);
}
// ---------- Quartier ----------
function rQuar(u) {
  const R = u.rs, f = R.face, p = f && f.pid ? PP(f.pid) : null;
  return card('🥊 En face', f ? `<div class="narr">${p ? face(p, 56) : '<span style="font-size:42px">🏪</span>'}<p><b>${esc(f.n)}</b><br><span class="mut sm">${p ? esc(p.n) + (p.g === 'f' ? ', une ancienne' : ', un ancien') + ' de ton équipe' : 'Ils ont ouvert juste en face de chez toi'}${f.pact > S.t ? ' · 🕊️ trêve signée' : ''}</span></p></div>${gaugeRow('💪 Leur force', f.pow, true)}<p class="mut sm">${f.pow > 60 ? 'Ils te prennent des clients tous les mois.' : f.pow < 30 ? 'Ils vacillent. Encore un effort.' : 'La rue se partage entre vous.'}</p><div class="acts">${uchBtn('facem', '🎯', 'T’occuper d’eux', 'Espionner, attaquer, blaguer ou faire la paix', S.used['fc' + u.id] ? 'Déjà un coup ce mois-ci' : false)}</div>` : '<p class="good">Personne en face : la rue est à toi. Pour l’instant.</p>') +
    card('🏘️ La vie du quartier', Object.keys(HOOD).map(k => { const D = HOOD[k], v = R.hood[k], us = S.used['hd' + u.id + k]; const op = HOP === k; return `<div class="hood"><div class="h" data-a="hopen" data-k="${k}" role="button" tabindex="0" aria-expanded="${op}"><i>${D.e}</i><span><b>${D.n}</b><small>${hoodW(v)} · ${esc(D.d)}</small></span><em>${Math.round(v)}</em><u class="cv1">${op ? '▴' : '▾'}</u></div><div class="gauge" style="grid-template-columns:1fr"><i><b style="width:${clamp(v)}%;background:${barC(v)}"></b></i></div>${us ? '<p class="mut sm">✓ Tu t’en es occupé ce mois-ci.</p>' : !op ? '' : `<div class="a">${D.a.map((a, i) => { const c = Math.round(a[1] * Math.max(0.6, sc(u)) * S.eco.infl); return `<button data-a="hood" data-k="${k}" data-i="${i}" ${S.co.cash < c ? 'disabled' : ''}><span>${esc(a[0])}</span><small>${c ? fmt(c) : 'gratuit'} · +${a[2]}</small></button>`; }).join('')}</div>`}</div>`; }).join(''));
}
// ---------- Défis ----------
function rDef(u) {
  const R = u.rs;
  return card('🏆 Tes défis', R.ch.map((c, i) => { const D = CHS[c.k], [v, g] = D.v(u, c.s), pc = clamp(v / g * 100), r = D.r * Math.max(0.7, sc(u) * 1.6) * S.eco.infl; return `<div class="chg"><i>${D.e}</i><span><b>${D.n}</b><small>${D.d}</small><span class="bar" style="display:block"><u style="width:${c.ok ? 100 : pc}%"></u></span></span>${c.ok ? `<button data-a="chg" data-i="${i}">${fmt(r)}</button>` : `<em>${fmt(r)}</em>`}</div>`; }).join('') + `<p class="mut sm">Trois défis à la fois. Réussis ici : <b>${R.cup || 0}</b>.</p>`) +
    card('📈 Records du resto', `<div class="kpis">${kpi('Meilleur CA', R.rec.ca ? fmt(R.rec.ca) : '—')}${kpi('Plus de clients', R.rec.cl ? nb(R.rec.cl) : '—')}${kpi('Meilleure note', stars(R.rec.R || u.R))}${kpi('Meilleur service', R.rec.srv ? R.rec.srv + '/100' : '—')}</div>`);
}
// ---------- Réglages ----------
function ucheHtml(u) { const m = unitModal(u.id); return `<div class="acts">${m.choices.map((c, i) => c.l === 'Fermer' ? '' : `<button class="act" data-a="uch" data-i="${i}" ${c.dis ? 'disabled' : ''}><span class="t"><b>${esc(c.l)}</b>${c.s ? `<small>${esc(c.s)}</small>` : ''}${c.dis ? `<small class="why">${esc(c.dis)}</small>` : ''}</span><span class="go">›</span></button>`).join('')}</div>`; }
function rRegl(u) { return card('📊 Le détail', unitInfo(u)) + card('⚙️ Réglages', usetOps(u) + ucheHtml(u)); }
