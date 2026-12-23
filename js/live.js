'use strict';
// ===================== LES CLICS DES NOUVELLES PAGES =====================
const looksModal = () => ({e: '🪞', cat: 'life', title: 'Ta tête', text: '<p class="mut sm">C’est elle qu’on voit en cuisine, au comptoir et pendant le rush.</p>' + looksHtml('look', S.look || 0), re: () => looksModal(), choices: [{l: 'Parfait'}]});
function open1(m) { if (m) { Q.unshift(m); showModal(); } }
const curU = () => S.tab === 'team' ? unitById(S.tu) : unitById(S.rv);
const eqToast = {grill: 'Le grill ronronne. Ne touche pas, c’est chaud.', frite: 'Trois paniers, un seul rêve : le doré parfait.', froid: '−18 °C. Quelqu’un a écrit « aidez-moi » dans le givre. C’est une blague. Sûrement.', caisse: 'La caisse fait « bip ». Elle fait toujours « bip ».', tables: 'Table 4 : trois serviettes, un ticket, un petit mot d’amour.', wc: 'Tu n’es pas prêt à y aller.', deco: 'Une affiche « Souriez, vous êtes nourris ».', ecran: 'Ça parle foot. Ça parle toujours foot.', glace: 'EN PANNE. Personne n’a jamais vu cette machine marcher.', jeux: 'Il manque une balle. Un enfant est peut-être encore dedans.', menu: 'Pain, sauce, salade, steak, fromage, pain. La poésie, quoi.', son: 'La radio passe la même chanson depuis 2019.', terrasse: 'Le parasol a vu des choses.'};
function LIVE_H() {
  const done = r => { flushNotes(); if (typeof r === 'string' && r && r !== 'keep') toast(r); save(); render(); };
  const lab = () => { Q[0] = rbModal(); refreshModal(); };
  return {
    // gens
    pp: d => open1(personModal(d.id)), looks: () => open1(looksModal()), look: d => { S.look = +d.v; Q[0] = looksModal(); refreshModal(); save(); render(true); },
    pa: d => { if (d.why) { toast(d.why); return; } const r = personAct(d.id, d.k); if (r && typeof r === 'object' && r.title) Q[0] = r; else { if (r) toast(r); if (PP(d.id)) Q[0] = personModal(d.id); else Q.shift(); } flushNotes(); save(); render(); const sh = $('#modal .sheet'); if (sh) sh.scrollTop = 0; },
    tsub: d => { TSUB = d.k; render(); subTop(); if (d.k === 'chat') toChat(); }, tunit: d => { S.tu = d.id; render(); }, tchat: d => { S.tab = 'team'; TSUB = 'chat'; S.tu = d.id; render(); toTop(); toChat(); },
    chat: d => { chatReply(d.k, +d.i, +d.o); done(); }, dec: d => { decDo(d.k, +d.i, +d.o); done(); }, rum: d => { rumorDo(+d.i); done(); }, iss: d => { issueDo(+d.i); done(); }, camp: d => done(campDo(d.k)),
    medi: d => open1(mediModal(d.x, d.y)), meet: d => open1(meetModal(d.id)), eom: d => open1(eomModal(unitById(d.id))),
    post: d => open1(postModal(d.u, d.k)), plan: d => { const u = unitById(d.u); if (u) u.plan = d.k; done(); }, jpost: d => { S.job.post = d.k; done(); }, cvs: d => open1(cvModal(unitById(d.id))), recm: d => open1(hireModal(unitById(d.id))),
    // resto
    rtab: d => { RSUB = d.k; render(); subTop(); }, amen: () => edOpen(curU()), lvbig: () => { LVB.big = !LVB.big; render(true); },
    in: d => { const i = d.k.indexOf(':'), t = i < 0 ? d.k : d.k.slice(0, i), v = d.k.slice(i + 1), u = viewU(); if (t === 'p') return open1(personModal(v)); if (t === 'c') return toast(custSay(u, +v)); if (t === 's') return open1(surModal(u)); if (t === 'r') { open1(regModal(u, v)); return; }
      if (t === 'me') { if (u && u.closed > 0) return toast('Le resto est fermé. Tu fais les vitres.'); return svcOpen(u ? u.id : 'job'); }
      if (t === 'e') { if (!u) return toast(eqToast[v] || 'Rien à signaler.'); if (v === 'menu') { RSUB = 'carte'; render(); subTop(); return; } if (EQS[v]) open1(eqModal(u, v)); } },
    spot: d => { const u = viewU(); if (u) { spotDo(u, +d.i); done(); } },
    eqm: d => open1(eqModal(curU(), d.k)), mnt: d => { curU().rs.mnt = +d.v; done(); }, zclean: d => { const u = curU(), R = u.rs; S.used['zc' + u.id + d.k] = 1; R.z[d.k] = clamp(R.z[d.k] + 16); u.clean = clamp(zAvg(R)); R.sp = (R.sp || []).filter(x => x.z !== d.k); S.stress = clamp(S.stress + 0.5); done('🧼 ' + ZN[d.k][0] + ' : ça brille.'); },
    hyg: () => open1(hygModal(curU(), 0, 0)), gnet: () => { const u = curU(); S.co.cash -= Math.round(2000 * sc(u)); cleanAdd(u, 25); u.rs.sp = (u.rs.sp || []).slice(0, 1); done('🧽 Une équipe de six personnes et zéro pitié. Impeccable.'); },
    oauto: d => { const R = curU().rs; R.auto = d.v === '1'; R.back = 0; done(); }, ord: d => { const R = curU().rs; R.ord[d.k] = +d.v; R.back = 0; done(); }, sup: d => open1(supModal(d.k)), hl: d => { curU().rs.hl = d.v || null; done(); },
    reg: d => open1(regModal(curU(), d.k)), rvr: d => { revReply(curU(), +d.i, +d.o); done(); }, promo: d => { const R = curU().rs; R.promo = R.promo === d.k ? null : d.k; done(); }, facem: () => open1(faceModal(curU())), hood: d => done(hoodDo(curU(), d.k, +d.i)), hopen: d => { HOP = HOP === d.k ? null : d.k; render(); }, chg: d => done(chClaim(curU(), +d.i)),
    uch: d => { const u = curU(), c = unitModal(u.id).choices[+d.i]; if (!c || c.dis) return; const r = c.f(); if (r && typeof r === 'object' && r.title) Q.unshift(r); done(typeof r === 'string' ? r : ''); },
    // carte
    dish: d => open1(dishModal(d.id)), newdish: () => open1(rbStart()), dprice: d => { const r = menuOf().find(x => x.id === d.id); if (r) r.m = +d.v; Q[0] = dishModal(d.id); refreshModal(); save(); render(true); },
    rbtab: d => { rbName(collectVals()); RB.tab = d.k; lab(); }, ing: d => { rbName(collectVals()); rbSet(d.k); flushNotes(); lab(); },
    // service
    srv: d => svcOpen(d.k)
  };
}
// le groupe s'ouvre sur le premier message auquel répondre
function toChat() { const s = scroller(), e = document.getElementById('chn'); if (s && e && e.getBoundingClientRect) { const y = e.getBoundingClientRect().top - s.getBoundingClientRect().top + s.scrollTop; s.scrollTop = Math.max(0, y - 70); } }
// quand on change de sous-onglet, on revient en haut de la page (sans perdre les onglets de vue)
function subTop() { const sc2 = scroller(), t = sc2 && sc2.querySelector('.subt'); if (t) { const y = t.getBoundingClientRect().top - sc2.getBoundingClientRect().top + sc2.scrollTop - 10; if (sc2.scrollTop > y) sc2.scrollTop = Math.max(0, y); } }
