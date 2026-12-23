'use strict';
// ===================== ÉVÉNEMENTS (CARTES À CHOIX) =====================
const isEmp = () => !!S.job && S.crime.prison <= 0;
const isBoss = () => !!(S.co && S.co.units.length) && S.crime.prison <= 0;
const units = f => S.co ? S.co.units.filter(f || (() => true)) : [];
// ce qui arrive arrive surtout chez toi : dans les autres restos, c'est le directeur qui encaisse
const randUnit = f => { const a = units(f), h = homeU(); return !a.length ? null : h && a.includes(h) && chance(0.62) ? h : pick(a); };
const UN = u => '<b>' + esc(unitName(u)) + '</b>';
const CN = u => CITIES[u.city].n;
const sc = u => Math.max(0.4, KINDS[u.kind].cap / 15500);
const csc = () => Math.max(1, Math.sqrt(S.co ? S.co.units.length : 1));
const mate = () => S.job ? PP(pick(S.job.mates)) : null;
const crewP = t => { const a = homeCrew().filter(p => !t || p.trait === t); return a.length ? pick(a) : null; };
const ownB = () => S.co && S.co.brand;
const prod = () => { const b = ownB(); return b && b.items.length ? pick(b.items) : b ? CONCEPTS[b.cc].n.toLowerCase() : 'menu'; };
const rr = k => RIVALS[k].n;
const otherRival = (not, ct) => { const c = ct || S.ctry || 'fr'; const a = Object.keys(RIVALS).filter(k => k !== not && !S.rivals[k].dead && (RIVALS[k].ctry === c || GLOBAL_CHAINS.includes(k))); return pick(a.length ? a : GLOBAL_CHAINS); };

// Paiements de la boîte (ou de ta poche si la boîte n'existe plus)
function coPay(a) { if (S.co) S.co.cash -= a; else S.cash -= a; }
function coGain(a) { if (S.co) S.co.cash += a; else S.cash += a; }
// Applique des effets et renvoie un petit résumé lisible
function fx(o) {
  const p = [];
  if (o.cash) { S.cash += o.cash; p.push(sfmt(o.cash)); }
  if (o.co && S.co) { coGain(o.co); p.push('boîte ' + sfmt(o.co)); }
  const st = [['health', '❤️'], ['happy', '😊'], ['stress', '😰'], ['rep', '⭐'], ['skill', '🧠'], ['perf', '📊'], ['heat', '🕵️']];
  for (const [k, e] of st) if (o[k]) { S[k] = clamp(S[k] + o[k]); p.push(e + (o[k] > 0 ? '+' : '−') + Math.abs(Math.round(o[k]))); }
  if (o.rel && S.job) S.job.rel = clamp(S.job.rel + o.rel);
  if (o.N && ownB()) { S.co.brand.N = clamp(S.co.brand.N + o.N, 0, 99); p.push('notoriété ' + (o.N > 0 ? '+' : '−') + NF2.format(Math.abs(o.N))); }
  return p.length ? ' (' + p.join(', ') + ')' : '';
}
const ok = (t, o) => t + fx(o || {});

// ---------- Fenêtres système ----------
function promoModal() {
  const j = S.job, nx = nextRank(j);
  return {e: '⬆️', cat: 'job', title: 'Promotion !', text: `Ton directeur te convoque dans son bureau. Il te propose le poste de <b>${nx.n}</b>, payé ${fmt(nx.s * S.eco.infl * (ALLC[S.ctry || 'fr'].w || 1))} net par mois.`,
    choices: [
      {l: 'J’accepte, let’s go', s: 'Salaire en hausse, plus de stress', f: () => { j.rank = nx.l; j.months = 0; j.raise = 0; S.xp.best = Math.max(S.xp.best, j.rank); fx({stress: 6, rep: 3, happy: 8});
        ach('promo1'); if (j.rank >= 4) ach('manager'); if (j.rank >= 6) ach('directeur'); logm('⬆️ Promu ' + nx.n + ' chez ' + rr(j.ch)); return '🎉 Te voilà ' + nx.n + ' !'; }},
      {l: 'Non merci, pas maintenant', s: 'Le boss est un peu vexé', f: () => { j.rel = clamp(j.rel - 5); j.months = Math.max(0, j.months - 6); return 'Tu restes à ton poste.'; }}
    ]};
}
function firedModal(why) {
  return {e: '📦', cat: 'job', big: true, title: 'Licencié', text: esc(why) + ' Tu ranges ton casier, rends ta casquette, et tu repars avec ton dernier bulletin.',
    choices: [{l: 'Ça va aller…', f: () => { if (!S.job) return null; logm('📦 Licencié de chez ' + rr(S.job.ch)); S.flags.are = 18; S.flags.areAmt = Math.round(jobSalary() * 0.57); quitJob(); fx({happy: -15, stress: 8, rep: -4}); return 'Direction Pôle emploi… ou ton propre business ?'; }}]};
}
function franchiseOfferModal() {
  const j = S.job, R = RIVALS[j.ch], kind = R.fr.k.includes('drive') ? 'drive' : R.fr.k[0];
  const city = pick(citiesOf(S.ctry || 'fr'));
  const inv = Math.round(unitCost(kind, city) * 0.6), cost = inv + R.fr.fee * S.eco.infl * 0.5;
  const plan = financePlan(cost, Math.min(S.cash, 30000));
  return {e: '🤝', cat: 'job', title: 'Deviens franchisé !', text: `La direction de ${esc(R.n)} veut récompenser tes résultats : elle te cède son ${KINDS[kind].n.toLowerCase()} de ${CITIES[city].n}, déjà rodé, avec un droit d’entrée divisé par deux.` + planHtml(plan),
    choices: [
      {l: 'Je signe, je deviens patron', s: 'Tu quittes ton poste de salarié', dis: plan.ok ? false : 'Pas assez d’apport', f: () => {
        S.co = S.co || newCompany(); applyPlan(plan, 'Prêt reprise ' + R.n);
        const u = mkUnit(kind, city, 'commerce', j.ch); u.inv = inv; u.fame = 14; u.R = 3.8; autoCrew(u); S.co.units.push(u);
        logm('🤝 Tu reprends le ' + R.n + ' de ' + CITIES[city].n + ' en franchise.'); quitJob(); visit(u); ach('boss'); return '🎉 Te voilà franchisé ' + R.n + ' !'; }},
      {l: 'Pas encore, je reste salarié', f: () => 'L’offre tient… peut-être pas éternellement.'}
    ]};
}
function bankWorryModal() {
  const co = S.co, gap = Math.round(-co.cash + 20000 * csc());
  return {e: '🏦', cat: 'resto', title: 'Ta banque s’inquiète', text: `Ta trésorerie est dans le rouge depuis deux mois (${fmt(co.cash)}). Ton conseiller veut un plan, et vite.`,
    choices: [
      {l: 'Tu renfloues de ta poche', s: fmt(Math.min(gap, Math.max(0, S.cash))), dis: S.cash > 1000 ? false : 'Ta poche est vide', f: () => { const a = Math.min(gap, Math.max(0, S.cash)); S.cash -= a; co.cash += a; return 'Tu remets ' + fmt(a) + ' dans la boîte.'; }},
      {l: 'Prêt de trésorerie d’urgence', s: fmt(gap) + ' à taux majoré', f: () => { addLoan(gap, 'Prêt de trésorerie', 36); co.debts[co.debts.length - 1].r += 0.04 / 12; co.cash += gap; return 'La banque te dépanne, mais ça va coûter cher.'; }},
      {l: 'Tu croises les doigts', s: 'Risque de faillite', f: () => fx({stress: 8}) && 'Ça passe ou ça casse.'}
    ]};
}
function bankruptcyModal() {
  return {e: '⚖️', cat: 'resto', big: true, title: 'Liquidation judiciaire', text: 'Le tribunal de commerce prononce la liquidation de ta boîte. Les restos sont vendus aux enchères, les salariés licenciés. Ton patrimoine perso est protégé, mais ta réputation prend cher.',
    choices: [{l: 'C’est dur…', f: () => {
      dropTeams();
      logm('⚖️ Liquidation judiciaire de ta boîte.'); S.co = null; S.flags.bankrupt = true; S.crime.black = 0; S.crime.noire = 0; S.crime.cut = false;
      fx({rep: -15, happy: -20, stress: 10}); return 'On se relève toujours. Cherche un taf ou relance-toi.'; }}]};
}
function breakupModal() {
  const p = PP(S.partner);
  return {e: '💔', cat: 'life', title: 'C’est fini', text: `${esc(p ? p.n : 'Ta moitié')} fait ses valises. « Tu n’es jamais là, et quand t’es là, tu parles de frites. »` + (S.married && S.cash > 0 ? ` Le divorce va te coûter ${fmt(S.cash * 0.3)}.` : ''),
    choices: [{l: 'Encaisser le choc', f: () => { if (S.married && S.cash > 0) S.cash *= 0.7; S.partner = null; S.married = false; S.wantKid = false; fx({happy: -20, stress: 10}); logm('💔 Rupture avec ' + (p ? p.n : '')); return 'Tu te concentres sur le business.'; }}]};
}
function bailiffModal() {
  return {e: '📬', cat: 'life', title: 'Les huissiers', text: `Ton compte est à ${fmt(S.cash)} depuis des mois. Les huissiers débarquent pour saisir ce qui a de la valeur.`,
    choices: [{l: 'Laisser faire', f: () => {
      let got = Math.round(CARS[S.car].p * 0.4); S.car = 'none';
      for (const k in S.lux) if (S.lux[k]) { got += Math.round(LUX[k].p * 0.4); S.lux[k] = false; }
      if (S.homeOwned) { got += Math.round(HOMES[S.home].buy * S.eco.infl * 0.8); S.homeOwned = false; }
      S.cash += got; let wiped = false;
      if (S.cash < 0) { S.home = 'parents'; S.homeOwned = false; for (const k in S.inv) { S.cash += S.inv[k]; S.inv[k] = 0; } }
      if (S.cash < -5000) { S.cash = -5000; wiped = true; S.flags.surendette = S.t; }
      fx({rep: -6, happy: -10});
      return 'Saisie : ' + fmt(got) + ' récupérés.' + (S.home === 'parents' ? ' Retour chez tes darons.' : '') + (wiped ? ' La commission de surendettement efface le reste de tes dettes.' : ''); }}]};
}
function hospitalModal() {
  return {e: '🏥', cat: 'life', title: 'Hospitalisé', text: 'Ton corps lâche : malaise en plein service, direction les urgences. Le médecin t’impose du repos.',
    choices: [{l: 'Repos forcé', s: 'Santé +, mais tes affaires tournent sans toi', f: () => { if (S.job) S.perf = clamp(S.perf - 8); for (const u of units(x => !x.mgr)) u.clean = clamp(u.clean - 8); return ok('Tu ressors requinqué, avec une liste de légumes à manger.', {health: 28, stress: -20, cash: -Math.round(1200 * S.eco.infl)}); }}]};
}
function deathModal(why) {
  const heirs = S.kids.filter(k => k);
  const ch = heirs.map(k => ({l: 'Continuer avec ' + k.n + ' (' + kidAge(k) + ' ans)', s: 'Héritage après 25 % de droits de succession', f: () => inherit(k)}));
  if (!ch.length) ch.push({l: 'Voir le bilan de ta vie', f: () => { S.over = true; logm('🕯️ Fin de partie à ' + S.age + ' ans.'); return null; }});
  else ch.push({l: 'Terminer la partie ici', f: () => { S.over = true; return null; }});
  return {e: '🕯️', cat: 'life', big: true, title: 'Fin de vie', text: `${esc(why)} ${esc(S.name)} ${esc(S.sur)} s’éteint à ${S.age} ans, avec une fortune de ${fmt(netWorth())}.`, choices: ch};
}
function inherit(k) {
  S.cash = Math.max(0, S.cash) * 0.75; S.inv.livret *= 0.75; S.inv.etf *= 0.75; S.inv.crypto *= 0.75;
  S.name = k.n; S.gen = (S.gen || 1) + 1; S.age = Math.max(18, kidAge(k));
  S.health = 90; S.happy = 50; S.stress = 30; S.rep = Math.max(8, S.rep * 0.5); S.skill = Math.max(18, S.skill * 0.4); S.perf = 55; S.heat = 0; S.addict = 0;
  S.job = null; S.edu = {done: {}, cur: null}; for (const id in S.ppl) if (!['crew', 'mgr', 'zon'].includes(S.ppl[id].role)) delete S.ppl[id]; S.psk = null; S.look = ri(0, LOOKS.length - 1); S.bff = null; S.recs = {}; S.cand = null; if (S.chat) delete S.chat.job; S.partner = null; S.married = false; S.wantKid = false;
  S.kids = []; S.crime = {black: 0, noire: 0, cut: false, mafia: false, lawyer: false, record: 0, prison: 0, fake: 0, gris: true}; S.mil = newMil();
  if (S.co && S.co.pay > 20000) S.co.pay = 20000;
  logm('🧬 ' + k.n + ' reprend le flambeau (génération ' + S.gen + ').'); ach('heir');
  return '🧬 ' + k.n + ' reprend l’empire familial.';
}
function yearModal(d) {
  const co = S.co, y = S.y - 1;
  const ca = co ? sum(co.hist.slice(-12), h => h.ca) : 0, pr = co ? sum(co.hist.slice(-12), h => h.profit) : 0;
  const list = rankingList(S.ctry).slice(0, 6).map((r, i) => `<div class="rk ${r.me ? 'me' : ''}"><span>${i + 1}</span><b>${esc(r.n)}</b><em>${nb(r.u)} restos</em></div>`).join('');
  return {e: '🎆', cat: 'sys', title: 'Bilan ' + y, text: `<div class="plan"><div><span>Ta fortune</span><b>${fmt(netWorth())}</b></div><div><span>Sur l’année</span><b class="${d >= 0 ? 'good' : 'bad'}">${sfmt(d)}</b></div>` +
    (co && co.units.length ? `<div><span>Chiffre d’affaires</span><b>${fmt(ca)}</b></div><div><span>Bénéfice</span><b class="${pr >= 0 ? 'good' : 'bad'}">${sfmt(pr)}</b></div>` : '') +
    (S.job ? `<div><span>Ton poste</span><b>${esc(rankName(S.job.ch, S.job.rank))}</b></div>` : '') + `</div><p class="mut">Le classement des enseignes en France :</p>${list}`,
    choices: [{l: 'Bonne année ' + S.y + ' !', f: () => null}]};
}
function rankingList(ct) {
  ct = ct || 'fr';
  const a = chainsOf(ct).filter(k => !S.rivals[k].dead).map(k => ({n: RIVALS[k].n, u: Math.round(S.rivals[k].u) + (S.co && S.co.subs[k] ? 0 : 0)}));
  if (S.co && S.co.brand) { const home = (S.co.brand.ctry || 'fr') === ct; const n = ownUnits().filter(u => CITIES[u.city].k === ct).length + (home ? (S.co.fr ? S.co.fr.u : 0) : 0) + (S.co.intl[ct] ? S.co.intl[ct].u : 0); if (n || home) a.push({n: S.co.brand.name, u: n, me: true}); }
  return a.sort((x, y) => y.u - x.u);
}

// ---------- Contrôles (magouilles) ----------
function controlModal() {
  const c = S.crime, t = [];
  if (S.co && S.co.units.length) { if (c.black > 0) t.push('urssaf'); if (c.noire > 0) t.push('fisc'); if (c.cut) t.push('dgccrf'); if (c.mafia && S.heat > 45) t.push('pj'); }
  if (!t.length) t.push('police');
  const k = pick(t), law = c.lawyer ? 0.25 : 0;
  const caM = S.co && S.co.last ? S.co.last.ca : 0;
  const prison = goPrison;
  if (k === 'urssaf') {
    const crew = sum(S.co.units, u => u.crew), fine = Math.round(c.black * crew * 2300 * 6 * S.eco.infl);
    return {e: '🧾', cat: 'crime', title: 'Contrôle URSSAF', text: `Les inspecteurs épluchent tes plannings et tes fiches de paie. Ils ont vu qu’une partie de l’équipe bosse au black. Redressement annoncé : <b>${fmt(fine)}</b>.`,
      choices: [{l: 'Payer et tout déclarer', s: 'Fin du travail au black', f: () => { coPay(fine); c.black = 0; S.heat = clamp(S.heat - 15); return ok('Redressement payé.', {rep: -3}); }},
        {l: 'Nier en bloc', s: 'Pari risqué', f: () => { if (chance(0.35 + law)) return ok('Faute de preuves, ils repartent bredouilles.', {stress: 5}); coPay(fine * 1.5); c.black = 0; c.record++; return ok('Mauvaise idée : amende majorée et casier.', {rep: -6, heat: 10}); }}]};
  }
  if (k === 'fisc') {
    const fine = Math.round(c.noire * caM * 12 * 0.6 + 20000);
    return {e: '🔎', cat: 'crime', title: 'Contrôle fiscal', text: `Le fisc compare tes achats de steaks avec ton chiffre d’affaires. Ça ne colle pas du tout. Redressement : <b>${fmt(fine)}</b>.`,
      choices: [{l: 'Payer et arrêter la caisse noire', f: () => { coPay(fine); c.noire = 0; S.heat = clamp(S.heat - 20); return ok('Ça pique, mais c’est réglé.', {rep: -4}); }},
        {l: 'Contester avec ton avocat', s: c.lawyer ? 'Ton avocat est confiant' : 'Sans avocat, c’est chaud', f: () => {
          if (chance(0.25 + law * 1.6)) return ok('Vice de procédure : tu t’en sors !', {stress: 6});
          coPay(fine * 1.4); c.noire = 0;
          if (S.heat > 70 && chance(0.5)) return prison(ri(3, 8), 'fraude fiscale');
          c.record++; return ok('Perdu : pénalités en plus.', {rep: -8}); }}]};
  }
  if (k === 'dgccrf') {
    const fine = Math.round(30000 * csc());
    return {e: '🧪', cat: 'crime', title: 'Répression des fraudes', text: `Des inspecteurs analysent ta viande et ton huile. Les résultats sont… gênants. Amende : <b>${fmt(fine)}</b>, et la presse est au courant.`,
      choices: [{l: 'Payer et revenir à la qualité normale', f: () => { coPay(fine); c.cut = false; return ok('Scandale dans la presse locale.', {N: -5, rep: -5}); }},
        {l: 'Accuser ton fournisseur', s: 'Ça peut passer', f: () => { if (chance(0.5)) { c.cut = false; return ok('Le fournisseur prend tout. Ouf.', {N: -2}); } coPay(fine * 1.5); c.cut = false; c.record++; return ok('Personne n’y croit.', {N: -8, rep: -8}); }}]};
  }
  if (k === 'pj') {
    return {e: '🚔', cat: 'crime', big: true, title: 'Garde à vue', text: 'Six heures du matin, la police judiciaire sonne chez toi. Enquête pour blanchiment : l’argent de Tonton Mario passait par tes caisses.',
      choices: [{l: 'Tu balances Tonton Mario', s: 'Plus de risques… d’un autre genre', f: () => { c.mafia = false; S.heat = clamp(S.heat - 35); if (chance(0.35)) { const loss = Math.round(15000 * csc()); coPay(loss); return ok('Libéré, mais ton resto a été saccagé la nuit suivante (' + fmt(loss) + ').', {stress: 15}); } return ok('Libéré. Tu vas devoir regarder derrière toi un moment.', {stress: 12}); }},
        {l: 'Tu ne dis rien', s: c.lawyer ? 'Ton avocat est là' : 'Sans avocat', f: () => { if (chance(0.3 + law)) return ok('Relâché faute de preuves.', {stress: 10}); c.mafia = false; S.cash = Math.max(0, S.cash * 0.6); return prison(ri(10, 24), 'blanchiment'); }}]};
  }
  return {e: '👮', cat: 'crime', title: 'Interrogatoire', text: 'La police t’interroge sur tes anciennes combines. Tes réponses vont compter.',
    choices: [{l: 'Rester calme et cohérent', f: () => { if (chance(0.7 + law)) return ok('Ils te laissent partir.', {heat: -10}); return prison(ri(2, 5), 'vieilles affaires'); }},
      {l: 'Appeler ton avocat', s: fmt(5000), f: () => ok('Ton avocat règle ça en une heure.', {cash: -5000, heat: -15})}]};
}

// ---------- Les événements aléatoires ----------
const EVENTS = [
  // ===== Salarié =====
  {id: 'rush', w: 2.4, cd: 11, c: isEmp, m: () => { const [t, x] = pick([['Rush du samedi soir', 'Trois bus de supporters débarquent en même temps. Le drive déborde jusqu’au rond-point et la friteuse chauffe à blanc.'], ['Sortie de lycée', 'Deux cents lycéens. Une seule question : « Y’a quoi à moins de deux euros ? » La file fait le tour du parking.'], ['Panne de cuisine en face', 'Le resto d’en face a pris feu. Enfin, sa friteuse. Tous ses clients traversent la rue. Tous.'], ['Mariage au drive', 'Une limousine, une robe blanche de quatre mètres, et 84 menus à emporter. « On est un peu pressés, y’a la mairie. »'], ['Fin de concert', 'Il est 23 h 40. Trois mille personnes ont faim en même temps. Elles chantent encore.']]);
    return {e: '🔥', cat: 'job', title: t, text: x,
    choices: [...(S.job && !S.job.srv && !JAILED() ? [{l: '🔥 Le jouer en direct', s: 'Une journée entière, au doigt', f: () => { setTimeout(() => { if (S && S.job && !GM && !DY) svcOpen('job'); }, 80); return null; }}] : []), {l: 'Mode machine activé', s: 'Perf +, stress +', f: () => ok('Tu as tenu le rush comme un chef, le manager a vu.', {perf: 6, stress: 6, skill: 1, rel: 3})},
      {l: 'Le strict minimum', s: 'Tranquille, mais ça se voit', f: () => ok('Tu survis au rush sans te tuer à la tâche.', {perf: -4, stress: -2, rel: -3})}]}; }},
  {id: 'relou', w: 2.4, cd: 12, c: isEmp, m: () => { const [t, x] = pick([['Client relou au drive', 'Un client hurle parce qu’il manque une sauce. Il a sorti son téléphone et te filme.'], ['« Je connais le patron »', 'Une cliente exige un remboursement pour un burger qu’elle a fini. Il en reste une graine de sésame. Elle te filme.'], ['Le client de 22 h 59', 'Le resto ferme à 23 h. Il commande quatorze menus « bien frais ». Il commence à filmer ta tête.'], ['L’expert', 'Un monsieur t’explique ton métier depuis dix minutes. Il veut parler au chef, au directeur et au clown. Son téléphone tourne.']]);
    return {e: '😤', cat: 'job', title: t, text: x,
    choices: [{l: 'Tu restes pro et tu offres la sauce', s: 'Patience +', f: () => ok('Il repart calmé. Un pro.', {rep: 1, stress: 3, perf: 2})},
      {l: 'Tu lui réponds sèchement', s: 'Ça peut mal finir', f: () => { if (chance(0.4)) { S.job.warn++; return ok('La vidéo tourne sur les réseaux. Avertissement de la direction.', {rel: -8, rep: -2}); } return ok('Ça fait du bien, et personne n’a rien vu.', {stress: -3}); }},
      {l: 'Tu appelles le manager', f: () => ok('Le manager gère, mais soupire.', {rel: -2, stress: -1})}]}; }},
  {id: 'rester', w: 2.2, cd: 10, c: isEmp, m: () => { const b = PP(S.job.boss), N = esc(b ? b.n : 'Ton manager'); return {e: '⏰', cat: 'job', title: pick(['Encore deux heures ?', 'Tu fais quoi ce soir ?', 'Un tout petit service']), text: pick([`${N} te demande de rester deux heures de plus : il manque du monde à la fermeture.`, `Tu as déjà ton manteau. ${N} te bloque la porte avec un sourire que tu connais bien : « T’as deux petites heures ? »`, `Deux absents, un évier bouché et ${N} qui te regarde comme si tu étais le dernier humain sur Terre.`, `« Je ne demande pas ça à n’importe qui. » ${N} l’a dit à tout le monde avant toi.`]),
    choices: [{l: 'OK chef', s: 'Heures sup payées', f: () => ok('Tu fermes le resto à 1 h du mat.', {cash: Math.round(2 * 15.6 * S.eco.infl), rel: 5, stress: 4})},
      {l: 'Non, j’ai une vie', f: () => ok('Tu rentres. Il n’a pas aimé.', {rel: -6, happy: 2})}]}; }},
  {id: 'brulure', w: 1.5, cd: 18, c: isEmp, m: () => ({e: '🩹', cat: 'job', title: 'Aïe, la friteuse', text: 'Une giclée d’huile bouillante sur l’avant-bras. Ça brûle sévère.',
    choices: [{l: 'Tu serres les dents', s: 'Santé −', f: () => ok('Tu finis ton service, le bras en vrac.', {health: -6, perf: 2})},
      {l: 'Infirmerie et trois jours d’arrêt', s: 'Jour de carence', f: () => ok('Tu te soignes tranquille.', {health: -2, cash: -60, perf: -2})}]})},
  {id: 'vol', w: 2, cd: 12, c: () => isEmp() && S.job.mates.length > 0, m: () => { const p = mate(); return {e: '💸', cat: 'job', title: 'Les mains dans la caisse', text: `Tu vois ${esc(p.n)} glisser des billets de la caisse dans sa poche. Il t’a vu le voir.`,
    choices: [{l: 'Tu le dis au manager', s: 'Le boss apprécie', f: () => { S.job.mates = S.job.mates.filter(x => x !== p.id); delete S.ppl[p.id]; S.job.mates.push(mkPerson('mate', {trait: pick(TRAITS).k}).id); return ok(first(p) + ' est viré. Certains collègues te regardent de travers.', {rel: 6, happy: -2}); }},
      {l: 'Tu fermes les yeux', f: () => { if (chance(0.3)) { S.job.warn++; return ok('La caisse est fausse et toute l’équipe prend un avertissement.', {rel: -4}); } return 'Tu n’as rien vu.'; }},
      {l: 'Tu lui parles entre quat’z’yeux', f: () => ok(first(p) + ' arrête. Il te doit une fière chandelle.', {rep: 2})}]}; }},
  {id: 'controle', w: 1.8, cd: 14, c: isEmp, m: () => ({e: '🕴️', cat: 'job', title: 'Le directeur régional débarque', text: 'Visite surprise du directeur régional. Tout le monde transpire, même la chambre froide.',
    choices: [{l: 'Tu fais du zèle', s: 'Selon ta perf', f: () => S.perf > 58 ? ok('Il a retenu ton prénom. Excellent signe.', {perf: 5, rel: 5, rep: 2}) : ok('Il a vu le comptoir collant derrière toi…', {perf: -3, rel: -4})},
      {l: 'Tu te planques en réserve', f: () => ok('Personne ne t’a vu. Ni en bien, ni en mal.', {happy: 1})}]})},
  {id: 'debauche', w: 1.5, cd: 14, c: () => isEmp() && S.job.rank >= 1 && S.skill >= 18, m: () => { const k = pick(jobChainsOf(S.ctry || 'fr').filter(x => x !== S.job.ch && !S.rivals[x].dead)), up = S.skill >= RANKS[Math.min(10, S.job.rank + 1)].sk; const rk = snapRank(k, up ? Math.min(10, S.job.rank + 1) : S.job.rank);
    return {e: '📞', cat: 'job', title: 'On veut te débaucher', text: `${esc(rr(k))} t’appelle : poste de <b>${esc(rankName(k, rk))}</b>, avec 10 % de plus que ton salaire actuel.`,
      choices: [{l: 'Tu signes chez eux', s: 'Nouvelle équipe', f: () => { startJob(k, rk); S.job.raise = 0.1; logm('🔁 Tu passes chez ' + rr(k)); return ok('Nouveau badge, nouvelle casquette.', {happy: 4}); }},
        {l: 'Tu t’en sers pour négocier', s: 'Augmentation ?', f: () => { if (chance(0.45 + S.perf / 250)) { S.job.raise = (S.job.raise || 0) + 0.06; return ok('Ton boss s’aligne : +6 % !', {rel: -2}); } return ok('Ton manager n’a pas aimé le chantage.', {rel: -6}); }},
        {l: 'Tu restes fidèle', f: () => ok('La loyauté, ça compte.', {rel: 4})}]}; }},
  {id: 'glaces', w: 1.6, cd: 15, c: isEmp, m: () => ({e: '🍦', cat: 'job', title: 'La machine à glaces', text: pick(['La machine à glaces est encore en panne. Trois clients sont furieux et l’un d’eux menace d’écrire au siège.', 'La machine à glaces fait un bruit de baleine, puis plus rien. Un enfant de cinq ans te regarde. Sa lèvre tremble.', 'Quelqu’un a allumé une bougie devant la machine à glaces. Il y a une photo d’elle, plus jeune.']),
    choices: [{l: 'Tu la démontes et tu la répares', s: 'Compétence +', f: () => ok('Elle redémarre. Tu es une légende.', {skill: 2, perf: 3, stress: 2})},
      {l: '« Elle est en nettoyage »', f: () => ok('Grand classique. Personne n’est dupe.', {happy: 1})}]})},
  {id: 'pourboire', w: 1.2, cd: 20, c: isEmp, m: () => ({e: '👵', cat: 'job', title: 'Une mamie adorable', text: 'Une mamie te glisse un billet de 20 € « parce que tu as un beau sourire ».',
    choices: [{l: 'Merci madame !', f: () => ok('Ça fait plaisir.', {cash: 20, happy: 3})}]})},
  {id: 'tiktok', w: 1.5, cd: 14, c: isEmp, m: () => { const p = mate(); return {e: '📱', cat: 'job', title: 'Star de TikTok', text: `${esc(p ? p.n : 'Une collègue')} t’a filmé en train de danser en cuisine entre deux commandes. La vidéo fait deux millions de vues.`,
    choices: [{l: 'Tu assumes, t’es une star', f: () => { ach('viral'); if (chance(0.3)) return ok('Le siège n’a pas trouvé ça drôle.', {rep: 3, happy: 4, rel: -5}); return ok('Tout le monde te reconnaît au drive.', {rep: 4, happy: 5}); }},
      {l: 'Tu demandes de la supprimer', f: () => 'La vidéo disparaît. Dommage, elle était drôle.'}]}; }},
  {id: 'greveSal', w: 1, cd: 18, c: isEmp, m: () => ({e: '✊', cat: 'job', title: 'Grève dans le resto', text: 'Les collègues lancent une grève pour les salaires et les plannings du dimanche.',
    choices: [{l: 'Tu suis le mouvement', f: () => { if (chance(0.5)) { S.job.raise = (S.job.raise || 0) + 0.03; return ok('La direction cède : +3 % pour tout le monde !', {happy: 4}); } return ok('Rien obtenu, et une journée de salaire en moins.', {cash: -Math.round(jobSalary() / 22), rel: -5}); }},
      {l: 'Tu continues à bosser', f: () => ok('Le boss apprécie. Les collègues, beaucoup moins.', {rel: 5, happy: -3})}]})},
  {id: 'grippe', w: 2, cd: 12, c: () => isEmp() && S.job.rel < 40, m: () => { const b = PP(S.job.boss); return {e: '😒', cat: 'job', title: 'Ton manager t’a dans le nez', text: `${esc(b ? b.n : 'Ton manager')} te met tous les pires créneaux : fermeture, plonge, nettoyage des toilettes.`,
    choices: [{l: 'Tu t’écrases et tu bosses', f: () => ok('Tu serres les dents.', {perf: 3, stress: 5, rel: 6})},
      {l: 'Tu vas voir le directeur', f: () => { if (chance(0.5)) { const nb2 = mkPerson('boss', {comp: ri(35, 85)}); S.job.boss = nb2.id; S.job.rel = 50; return ok('On change ton manager. Respire.', {stress: -4}); } S.job.warn++; return ok('Le directeur couvre son manager. Avertissement.', {rel: -10}); }},
      {l: 'Tu demandes une mutation', f: () => { const k = S.job.ch, rk = S.job.rank, mo = S.job.months, w = S.job.warn, ra = S.job.raise; startJob(k, rk); Object.assign(S.job, {months: mo, warn: w, raise: ra}); return 'Nouveau resto, nouveau départ.'; }}]}; }},
  {id: 'drague', w: 1.2, cd: 12, c: () => isEmp() && !S.partner && S.age < 45, m: () => { const p = mate(); return {e: '💬', cat: 'life', title: 'Un verre après le service ?', text: `${esc(p ? p.n : 'Une collègue')} te propose d’aller boire un verre après la fermeture.`,
    choices: [{l: 'Pourquoi pas', f: () => { if (p && chance(0.6)) { S.partner = p.id; p.rel = 55; p.role = 'partner'; S.job.mates = S.job.mates.filter(x => x !== p.id); S.job.mates.push(mkPerson('mate', {trait: pick(TRAITS).k}).id); ach('love'); return ok('Le courant passe : vous sortez ensemble !', {happy: 10}); } return ok('Soirée sympa, sans plus.', {happy: 2}); }},
      {l: 'Pas avec les collègues', f: () => 'Règle d’or respectée.'}]}; }},
  // ===== Patron : restos =====
  {id: 'hygiene', w: () => 2 + (units(u => u.clean < 55).length ? 3 : 0), cd: 7, c: isBoss, m: () => {
    const a = units().sort((x, y) => x.clean - y.clean), u = chance(0.6) ? a[0] : pick(a), th = S.edu.done.haccp ? 50 : 58;
    if (u.clean >= th + 12) return {e: '🧼', cat: 'resto', title: 'Contrôle d’hygiène', text: `Les services sanitaires débarquent à ${UN(u)}. Ils passent tout au peigne fin.`, choices: [{l: 'Nickel chrome', f: () => { u.R = clamp(u.R + 0.08, 1, 5); return ok('Aucune remarque. Respect.', {rep: 1}); }}]};
    if (u.clean >= th) return {e: '🧼', cat: 'resto', title: 'Contrôle d’hygiène', text: `Contrôle à ${UN(u)} : quelques remarques sur les joints de la chambre froide.`, choices: [{l: 'On corrige', f: () => { coPay(1500); u.clean = clamp(u.clean + 8); return 'Petite amende de 1 500 €.'; }}]};
    return {e: '🚫', cat: 'resto', title: 'Contrôle d’hygiène raté', text: `À ${UN(u)}, l’inspecteur ouvre la chambre froide et devient tout blanc. Fermeture administrative envisagée.`,
      choices: [{l: 'Accepter la fermeture', s: '1 à 2 mois fermé', f: () => { u.closed = u.clean < 35 ? 2 : 1; u.R = clamp(u.R - 0.2, 1, 5); coPay(5000); return ok('Le resto ferme. Ça fait mal.', {N: -1}); }},
        {l: 'Grand nettoyage express et contre-visite', s: fmt(Math.round(8000 * sc(u))), f: () => { coPay(Math.round(8000 * sc(u))); u.clean = 85; if (chance(0.8)) return 'Contre-visite validée, tu restes ouvert.'; u.closed = 1; return 'Pas suffisant : fermeture d’un mois.'; }},
        {l: 'Glisser une enveloppe', s: '5 000 €, risqué', f: () => { coPay(5000); if (chance(0.62 - S.heat / 300)) return ok('L’inspecteur range l’enveloppe et oublie tout.', {heat: 15}); u.closed = 2; coPay(15000); S.crime.record++; return ok('Inspecteur intègre : tentative de corruption, fermeture et amende.', {heat: 20, rep: -6}); }}]};
  }},
  {id: 'viral', w: 1.6, cd: 8, c: isBoss, m: () => { const u = randUnit(); return {e: '🚀', cat: 'resto', title: 'Ça buzze !', text: `Un TikTokeur a goûté ton ${esc(prod())} à ${UN(u)} et a crié « le meilleur de France ». Trois millions de vues.`,
    choices: [{l: 'Tu repostes et tu remercies', f: () => { u.boost += 0.35; u.fame = clamp(u.fame + 8, 0, 35); ach('viral'); return ok('Queue jusque sur le trottoir !', {rep: 2, N: u.br === 'own' ? 3 : 0}); }},
      {l: 'Tu lui offres un an de menus', s: '2 000 €', f: () => { coPay(2000); u.boost += 0.5; u.fame = clamp(u.fame + 10, 0, 35); ach('viral'); return ok('Il revient filmer chaque semaine.', {rep: 3, N: u.br === 'own' ? 4 : 0}); }}]}; }},
  {id: 'badbuzz', w: 1.6, cd: 8, c: isBoss, m: () => { const u = randUnit(); return {e: '🤢', cat: 'resto', title: 'Un cheveu dans le burger', text: `Un client poste la photo d’un cheveu dans son menu à ${UN(u)}. 500 000 vues et ça commente sec.`,
    choices: [{l: 'Excuses publiques + menus offerts', s: fmt(3000), f: () => { coPay(3000); u.R = clamp(u.R - 0.05, 1, 5); return ok('Les gens apprécient la classe.', {N: -0.5}); }},
      {l: 'Tu ignores, ça va passer', f: () => { u.R = clamp(u.R - 0.3, 1, 5); u.boost -= 0.2; return ok('Ça ne passe pas si vite.', {N: -2}); }},
      {l: 'Tu dis que c’est un fake', s: 'Quitte ou double', f: () => { if (chance(0.35)) { u.R = clamp(u.R + 0.1, 1, 5); return 'Le client avoue : c’était le sien ! Retournement total.'; } u.R = clamp(u.R - 0.5, 1, 5); u.boost -= 0.3; return ok('Effet boule de neige. Gros bad buzz.', {N: -4, rep: -3}); }}]}; }},
  {id: 'influ', w: 1.4, cd: 10, c: isBoss, m: () => ({e: '🤳', cat: 'resto', title: 'Partenariat influenceuse', text: 'Une influenceuse food (800 000 abonnés) propose une vidéo sponsorisée dans tes restos.',
    choices: [{l: 'Deal', s: fmt(6000), f: () => { coPay(6000); if (chance(0.65)) { for (const u of units()) u.boost += 0.1; return ok('Carton plein !', {N: 2}); } return 'Flop : sa vidéo a fait trois likes et un « bof ».'; }},
      {l: 'Non merci', f: () => 'Tu gardes tes sous.'}]})},
  {id: 'enface', w: 1.4, cd: 10, c: isBoss, m: () => { const u = randUnit(), k = otherRival(u.br, CITIES[u.city].k); return {e: '🥊', cat: 'resto', title: 'Concurrent en face', text: `${esc(rr(k))} ouvre un resto juste en face de ${UN(u)}. Leur ouverture : burger gratuit pour les 500 premiers.`,
    choices: [{l: 'Promos agressives', s: fmt(Math.round(10000 * sc(u))), f: () => { coPay(Math.round(10000 * sc(u))); u.cpt += 0.05; u.boost += 0.1; return 'Tu tiens la rue.'; }},
      {l: 'Marketing local renforcé', s: '+' + fmt(u.kind === 'truck' || u.kind === 'snack' ? 1000 : 3000) + '/mois', f: () => { u.mk = Math.max(u.mk, u.kind === 'truck' || u.kind === 'snack' ? 1000 : 3000); u.cpt += 0.08; return 'Affiches, flyers, réseaux sociaux : tu résistes.'; }},
      {l: 'Tu ne bouges pas', f: () => { u.cpt += 0.13; return 'Tu perds des clients au profit du nouveau.'; }}]}; }},
  {id: 'friteuse', w: 2, cd: 6, c: () => isBoss() && units(u => u.eq < 55).length > 0, m: () => { const u = randUnit(v => v.eq < 55); return {e: '🛠️', cat: 'resto', title: 'La friteuse a lâché', text: `En plein service, la friteuse principale de ${UN(u)} rend l’âme dans un nuage de fumée.`,
    choices: [{l: 'Réparation express', s: fmt(Math.round(2500 * sc(u))), f: () => { coPay(Math.round(2500 * sc(u))); u.eq = clamp(u.eq + 8); return 'Ça repart… pour l’instant.'; }},
      {l: 'Tout le matériel à neuf', s: fmt(Math.round(u.inv * 0.12)), f: () => { coPay(Math.round(u.inv * 0.12)); u.eq = 100; return 'Cuisine flambant neuve.'; }},
      {l: 'Système D en attendant', f: () => { u.boost -= 0.2; u.R = clamp(u.R - 0.1, 1, 5); return 'Frites à la poêle pendant deux semaines…'; }}]}; }},
  {id: 'incendie', w: 0.6, cd: 24, c: () => isBoss() && units(u => u.eq < 35).length > 0, m: () => { const u = randUnit(v => v.eq < 35); return {e: '🚒', cat: 'resto', title: 'Le feu en cuisine', text: `Départ de feu dans la hotte de ${UN(u)}. Les pompiers arrivent vite, mais la cuisine est noire de suie.`,
    choices: [{l: 'Faire jouer l’assurance', s: 'Deux mois de fermeture', f: () => { u.closed = 2; u.eq = 100; coPay(Math.round(u.inv * 0.07)); return ok('Personne n’est blessé. Travaux en cours.', {stress: 8}); }}]}; }},
  {id: 'prudhommes', w: () => 1 + S.crime.black * 4, cd: 12, c: () => isBoss() && (avg(units().map(u => u.morale)) < 48 || S.crime.black > 0), m: () => ({e: '⚖️', cat: 'resto', title: 'Les prud’hommes', text: 'Un ancien équipier t’attaque pour heures sup non payées et licenciement abusif.',
    choices: [{l: 'Transiger', s: fmt(Math.round(8000 * S.eco.infl)), f: () => { coPay(Math.round(8000 * S.eco.infl)); return 'Accord signé, dossier clos.'; }},
      {l: 'Aller au procès', s: S.crime.lawyer ? 'Ton avocat est chaud' : S.flags.gontran ? 'Maître Gontran a mis sa robe' : S.flags.nour ? 'Maître Nour te défend' : 'Sans avocat attitré', f: () => { if (chance(hasLaw() ? 0.65 : 0.45)) return 'Procès gagné !'; coPay(Math.round(22000 * S.eco.infl)); return ok('Perdu, et ça se sait.', {rep: -3}); }}]})},
  {id: 'greve', w: 2, cd: 8, c: () => isBoss() && units(u => u.morale < 35).length > 0, m: () => { const u = randUnit(v => v.morale < 35); if (u.live) return strikeModal(u); return {e: '✊', cat: 'resto', title: 'Grève à ' + CN(u), text: `L’équipe de ${UN(u)} débraye : elle réclame de meilleurs salaires et des plannings humains.`,
    choices: [{l: 'Tu augmentes les salaires', s: 'SMIC +6 %', f: () => { u.wage = Math.max(u.wage, 1); u.morale = clamp(u.morale + 15); return 'Le travail reprend dans la bonne humeur.'; }},
      {l: 'Prime de 300 € par équipier', s: fmt(300 * u.crew), f: () => { coPay(300 * u.crew); u.morale = clamp(u.morale + 10); return 'Ça calme le jeu.'; }},
      {l: 'Tu refuses tout', f: () => { u.boost -= 0.5; u.morale = clamp(u.morale - 10); return 'Resto fermé une partie du mois. L’ambiance est glaciale.'; }}]}; }},
  {id: 'mgrDepart', w: 1.5, cd: 8, c: () => isBoss() && managers().some(p => p.loyal < 45 && p.unit), m: () => { const p = pick(managers().filter(x => x.loyal < 45 && x.unit)), u = S.co.units.find(x => x.id === p.unit), k = otherRival(u ? u.br : '');
    return {e: '🚪', cat: 'team', title: 'Ton directeur veut partir', text: `${esc(p.n)}, qui dirige ${u ? UN(u) : 'un de tes restos'}, a une offre de ${esc(rr(k))}.`,
      choices: [{l: 'Contre-offre : +15 %', s: fmt(Math.round(p.sal * 0.15)) + '/mois', f: () => { p.sal = Math.round(p.sal * 1.15); p.loyal = clamp(p.loyal + 25); return first(p) + ' reste !'; }},
        {l: 'Bon vent', f: () => { if (u) u.mgr = null; delete S.ppl[p.id]; return first(p) + ' s’en va. Le resto n’a plus de directeur.'; }}]}; }},
  {id: 'mgrVol', w: 1.5, cd: 10, c: () => isBoss() && managers().some(p => p.honest < 40 && p.unit), m: () => { const p = pick(managers().filter(x => x.honest < 40 && x.unit)), u = S.co.units.find(x => x.id === p.unit), loss = Math.round(9000 * (u ? sc(u) : 1));
    return {e: '🕵️', cat: 'team', title: 'Les comptes ne tombent pas juste', text: `${esc(p.n)} se sert dans la caisse de ${u ? UN(u) : 'son resto'} depuis des mois. Trou estimé : ${fmt(loss)}.`,
      choices: [{l: 'Licenciement pour faute grave', f: () => { coPay(loss); if (u) u.mgr = null; delete S.ppl[p.id]; return 'Dehors.'; }},
        {l: 'Porter plainte', f: () => { if (u) u.mgr = null; delete S.ppl[p.id]; if (chance(0.5)) return 'Le tribunal t’accorde le remboursement.'; coPay(loss); return 'Il est insolvable. L’argent est perdu.'; }},
        {l: 'Fermer les yeux, il est bon', f: () => { coPay(loss); p.honest = clamp(p.honest - 5); return 'Il continue… et toi tu paies.'; }}]}; }},
  {id: 'angel', w: 1, cd: 999, c: () => isBoss() && ownB() && S.co.units.length >= 2 && S.co.units.length <= 9 && S.co.own === 1, m: () => { const amt = Math.round(Math.max(300000, companyValue() * 0.18) / 1000) * 1000;
    return {e: '😇', cat: 'resto', title: 'Un business angel', text: `Un ancien patron de chaîne veut mettre <b>${fmt(amt)}</b> dans ta boîte contre 15 % des parts.`,
      choices: [{l: 'Deal, on accélère', f: () => { coGain(amt); S.co.own *= 0.85; logm('😇 Entrée d’un business angel à 15 %.'); return 'L’argent est sur le compte de la boîte.'; }},
        {l: 'Non, je garde 100 %', f: () => ok('Indépendant jusqu’au bout.', {rep: 1})}]}; }},
  {id: 'rachat', w: 0.6, cd: 36, c: () => isBoss() && ownB() && S.co.units.length >= 3 && companyValue() > 1.5e6, m: () => { const v = Math.round(companyValue() * 1.3 * S.co.own);
    return {e: '💼', cat: 'resto', big: true, title: 'Offre de rachat', text: `Un fonds d’investissement veut racheter toute ta boîte. Ta part vaudrait <b>${fmt(v)}</b> (avant 30 % d’impôts).`,
      choices: [{l: 'Tu vends tout et tu encaisses', s: 'Fin de ta boîte', f: () => { S.cash += v * 0.7; dropTeams(); logm('💼 Tu vends ta boîte pour ' + fmt(v)); S.co = null; return ok('Tu es riche. Et maintenant ?', {happy: 15, rep: 8}); }},
        {l: 'Jamais, c’est mon bébé', f: () => ok('Le fonds repart, impressionné.', {rep: 2})}]}; }},
  {id: 'star', w: 1.2, cd: 10, c: isBoss, m: () => { const u = randUnit(); return {e: '🎤', cat: 'resto', title: 'Une star dans ton resto', text: `Un rappeur très connu débarque à ${UN(u)} avec toute sa team et poste une story avec ton logo.`,
    choices: [{l: 'Tu offres la tournée', f: () => { u.boost += 0.3; u.fame = clamp(u.fame + 5, 0, 35); return ok('Effet garanti.', {N: u.br === 'own' ? 1.5 : 0, rep: 2}); }}]}; }},
  {id: 'collab', w: 1, cd: 14, c: () => isBoss() && ownB() && ownUnits().length >= 2, m: () => ({e: '🎶', cat: 'resto', title: 'Le burger d’un rappeur', text: 'Un rappeur veut son produit signature chez toi, avec son nom sur l’emballage. Il demande 40 000 €.',
    choices: [{l: 'On le fait !', s: fmt(40000), f: () => { coPay(40000); if (chance(0.6)) { for (const u of ownUnits()) u.boost += 0.25; S.co.brand.items.push('Menu du rappeur'); ach('viral'); return ok('Rupture de stock en 48 h !', {N: 4}); } return 'Flop total : son album sort la même semaine et personne ne parle de toi.'; }},
      {l: 'Trop cher', f: () => 'Il ira chez Burger King.'}]})},
  {id: 'rats', w: 2, cd: 8, c: () => isBoss() && units(u => u.clean < 42).length > 0, m: () => { const u = randUnit(v => v.clean < 42); return {e: '🐀', cat: 'resto', title: 'Un rat en salle', text: `Un client a vu un rat traverser la salle de ${UN(u)}. Évidemment, il a filmé.`,
    choices: [{l: 'Dératisation et fermeture une semaine', s: fmt(4000), f: () => { coPay(4000); u.clean = clamp(u.clean + 22); u.boost -= 0.25; return 'Problème réglé à la source.'; }},
      {l: 'Tu nies tout', f: () => { u.R = clamp(u.R - 0.4, 1, 5); return ok('La vidéo, elle, ne ment pas.', {heat: 3, N: -1}); }}]}; }},
  {id: 'livreurs', w: 1, cd: 12, c: () => isBoss() && units(u => u.delivery).length > 0, m: () => ({e: '🛵', cat: 'resto', title: 'Grève des livreurs', text: 'Les livreurs des plateformes font grève dans toute la France. Plus aucune commande en livraison ce mois-ci.',
    choices: [{l: 'On fait avec', f: () => { for (const u of units(x => x.delivery)) u.boost -= 0.13; return 'Les clients du canapé vont devoir se lever.'; }}]})},
  {id: 'concours', w: 1, cd: 12, c: () => isBoss() && ownB() && brandQ() >= 60, m: () => ({e: '🏅', cat: 'resto', title: 'Concours national', text: `Ton ${esc(prod())} est sélectionné au concours du meilleur ${esc(CONCEPTS[S.co.brand.cc].n.toLowerCase())} de France.`,
    choices: [{l: 'Tu participes', s: fmt(5000), f: () => { coPay(5000); if (chance(brandQ() / 135)) { for (const u of ownUnits()) u.boost += 0.15; return ok('Première place ! Tu peux l’afficher partout.', {N: 5, rep: 4}); } return 'Quatrième place. Honorable.'; }},
      {l: 'Pas le temps', f: () => 'Une autre fois.'}]})},
  {id: 'mairie', w: 1, cd: 14, c: () => isBoss() && units(u => u.kind === 'drive').length > 0, m: () => { const u = randUnit(v => v.kind === 'drive'); return {e: '🏛️', cat: 'resto', title: 'Les riverains râlent', text: `Les voisins de ${UN(u)} se plaignent du bruit du drive. La mairie menace de limiter tes horaires.`,
    choices: [{l: 'Mur anti-bruit', s: fmt(30000), f: () => { coPay(30000); return 'Les riverains se calment.'; }},
      {l: 'Avocat spécialisé', s: fmt(8000), f: () => { coPay(8000); if (chance(0.6)) return 'La mairie recule.'; u.late = false; u.boost -= 0.1; return 'Perdu : plus d’ouverture tardive.'; }},
      {l: 'Tu ignores', f: () => { u.late = false; u.cpt += 0.05; return 'Horaires réduits par arrêté municipal.'; }}]}; }},
  {id: 'frBad', w: 1.2, cd: 10, c: () => isBoss() && S.co.fr && S.co.fr.u >= 5, m: () => ({e: '😬', cat: 'resto', title: 'Un franchisé fait n’importe quoi', text: `Un de tes franchisés à ${esc(pick(Object.values(CITIES)).n)} : hygiène limite, accueil glacial, avis à 1★. Ça abîme ta marque.`,
    choices: [{l: 'Tu l’exclus du réseau', f: () => { S.co.fr.u--; return ok('Message envoyé à tout le réseau.', {N: 0.5}); }},
      {l: 'Avertissement officiel', f: () => chance(0.6) ? 'Il se reprend.' : ok('Il s’en fiche. Ta marque trinque.', {N: -2})},
      {l: 'Tu laisses couler', f: () => ok('Les mauvais avis s’accumulent.', {N: -3})}]})},
  {id: 'audit', w: 1.5, cd: 9, c: () => isBoss() && frUnits().length > 0, m: () => { const u = pick(frUnits()), R = RIVALS[u.br];
    if (u.clean >= 62 && u.R >= 3.5) return {e: '📋', cat: 'resto', title: 'Audit ' + R.n, text: `Audit qualité de l’enseigne à ${UN(u)} : note A.`, choices: [{l: 'Trop fort', f: () => ok('L’enseigne te cite en exemple.', {rep: 2})}]};
    return {e: '📋', cat: 'resto', title: 'Audit ' + R.n + ' raté', text: `L’enseigne a audité ${UN(u)} : note D. Elle exige un plan d’action, sinon elle te retire la franchise.`,
      choices: [{l: 'Travaux et remise à niveau', s: fmt(Math.round(u.inv * 0.06)), f: () => { coPay(Math.round(u.inv * 0.06)); u.eq = 100; u.clean = 85; u.flagAudit = 0; return 'Le resto brille comme au premier jour.'; }},
        {l: 'Tu fais le mort', s: 'Risque de retrait', f: () => { u.flagAudit = (u.flagAudit || 0) + 1; if (u.flagAudit >= 2) { const v = Math.round(unitValue(u) * 0.3); coGain(v); S.co.units = S.co.units.filter(x => x !== u); return 'Franchise retirée : l’enseigne te rachète le resto ' + fmt(v) + '.'; } return 'Dernier avertissement.'; }}]};
  }},
  {id: 'redevance', w: 0.8, cd: 36, c: () => isBoss() && frUnits().length > 0 && frUnits().some(u => (S.rivals[u.br].royPlus || 0) < 0.03), m: () => { const k = pick(frUnits()).br; return {e: '📈', cat: 'resto', title: rr(k) + ' serre la vis', text: `${esc(rr(k))} augmente les redevances de ses franchisés d’un point. Pas de discussion possible.`,
    choices: [{l: 'Tu râles mais tu paies', f: () => { S.rivals[k].royPlus = Math.min(0.03, (S.rivals[k].royPlus || 0) + 0.01); return ok('Les marges fondent un peu.', {stress: 3}); }}]}; }},
  {id: 'pricewar', w: 1, cd: 12, c: () => isBoss() && ownB() && ownUnits().length >= 4, m: () => { const k = otherRival(''); return {e: '🏷️', cat: 'resto', title: 'Guerre des prix', text: `${esc(rr(k))} lance des menus à 4,99 € partout en France. Tes clients hésitent.`,
    choices: [{l: 'Tu baisses tes prix d’un cran', f: () => { const i = PRICES.indexOf(S.co.brand.P); if (i > 0) S.co.brand.P = PRICES[i - 1]; return 'Tu t’alignes, la marge en prend un coup.'; }},
      {l: 'Tu tiens tes prix', f: () => { for (const u of ownUnits()) u.boost -= 0.12; return 'Tu perds un peu de monde le temps que ça passe.'; }}]}; }},
  {id: 'idee', w: 1.2, cd: 10, c: () => isBoss() && ownB() && crewP(), m: () => { const p = crewP(); const idea = pick(['tacos au maroilles', 'burger raclette', 'nuggets au piment coréen', 'milkshake Kinder', 'frites truffe', 'wrap merguez-harissa', 'bowl tikka', 'cookie géant fourré']);
    return {e: '💡', cat: 'team', title: 'L’idée de ' + first(p), text: `${esc(p.n)} propose un nouveau produit : le <b>${esc(idea)}</b>. Il jure que ça va tout casser.`,
      choices: [{l: 'On teste', s: fmt(5000), f: () => { coPay(5000); if (chance(0.5 + (S.co.upg.labo ? 0.15 : 0))) { S.co.brand.items.push(cap1(idea)); for (const u of ownUnits()) u.boost += 0.1; p.loyal = clamp(p.loyal + 10); return ok('Carton ! Le ' + idea + ' entre à la carte.', {N: 2}); } return 'Personne n’en veut. Ça finit en repas du personnel.'; }},
        {l: 'Pas maintenant', f: () => { p.loyal = clamp(p.loyal - 6); return first(p) + ' est déçu.'; }}]}; }},
  {id: 'pause', w: 1.4, cd: 10, c: () => isBoss() && crewP('pause'), m: () => { const p = crewP('pause'), u = S.co.units.find(x => x.id === p.unit) || S.co.units[0];
    return {e: '🚬', cat: 'team', title: first(p) + ' est encore en pause', text: `${esc(p.n)}, « le roi de la pause », est dehors depuis 40 minutes. La file d’attente, elle, s’allonge.`,
      choices: [{l: 'Tu le recadres', f: () => { u.morale = clamp(u.morale - 2); u.clean = clamp(u.clean + 3); return 'Il rentre en traînant les pieds.'; }},
        {l: 'Tu le vires', f: () => { delete S.ppl[p.id]; mkPerson('crew', {trait: pick(TRAITS).k, unit: u.id}); u.morale = clamp(u.morale - 5); return 'Un nouveau le remplace dès lundi.'; }},
        {l: 'Laisse, il fait rire tout le monde', f: () => { u.morale = clamp(u.morale + 3); u.clean = clamp(u.clean - 3); return 'L’ambiance est bonne, la cuisine un peu moins.'; }}]}; }},
  {id: 'influcrew', w: 1.2, cd: 10, c: () => isBoss() && crewP('influ'), m: () => { const p = crewP('influ'), u = S.co.units.find(x => x.id === p.unit) || S.co.units[0];
    return {e: '🎬', cat: 'team', title: first(p) + ' filme tout', text: `${esc(p.n)} poste des vidéos « une journée dans un fast-food » tournées dans ta cuisine. Ça fait des millions de vues.`,
      choices: [{l: 'Tu laisses faire', s: 'Pile ou face', f: () => { if (chance(0.55)) { u.boost += 0.25; ach('viral'); return ok('Pub gratuite géniale !', {N: 1.5}); } u.R = clamp(u.R - 0.25, 1, 5); return ok('Une vidéo montre le bac à huile… pas glorieux.', {N: -1}); }},
        {l: 'Interdit de filmer en cuisine', f: () => { p.loyal = clamp(p.loyal - 10); return first(p) + ' boude, mais range son téléphone.'; }}]}; }},
  {id: 'syndicat', w: 1, cd: 14, c: () => isBoss() && crewP('raleur'), m: () => { const p = crewP('raleur'), u = S.co.units.find(x => x.id === p.unit) || S.co.units[0];
    return {e: '📣', cat: 'team', title: 'Section syndicale', text: `${esc(p.n)} veut monter une section syndicale dans ${UN(u)}.`,
      choices: [{l: 'Tu joues le jeu du dialogue', f: () => { u.morale = clamp(u.morale + 6); return 'Réunions mensuelles, ambiance apaisée.'; }},
        {l: 'Tu lui mets la pression', s: 'Illégal', f: () => { u.morale = clamp(u.morale - 8); if (chance(0.4)) { coPay(15000); return ok('Discrimination syndicale : condamné aux prud’hommes.', {rep: -4}); } return ok('Il lâche l’affaire… pour l’instant.', {heat: 3}); }}]}; }},
  {id: 'promoteCrew', w: 1, cd: 12, c: () => isBoss() && crewP('machine') && noDir().some(u => !(u.build > 0)), m: () => { const p = crewP('machine'), u = noDir().find(x => !(x.build > 0));
    return {e: '🌟', cat: 'team', title: first(p) + ' veut monter', text: `${esc(p.n)}, « la machine », te demande de devenir directeur de ${UN(u)}.`,
      choices: [{l: 'Tu lui donnes sa chance', s: fmt(Math.round(3200 * mgrScale(u) * S.eco.infl)) + '/mois', f: () => { leaveTeamSoft(p); p.comp = ri(55, 78); p.loyal = 88; p.honest = ri(70, 95); p.sal = Math.round(3200 * mgrScale(u) * S.eco.infl); p.unit = null; setDir(u, p); return first(p) + ' devient directeur. Fierté dans toute l’équipe !'; }},
        {l: 'Pas encore', f: () => { p.loyal = clamp(p.loyal - 8); return 'Il est déçu, mais il attend son tour.'; }}]}; }},
  {id: 'canicule', w: 1, cd: 12, c: () => isBoss() && S.m >= 5 && S.m <= 7, m: () => ({e: '🥵', cat: 'resto', title: 'Canicule', text: 'Il fait 39 °C. Les gens fuient les cuisines chaudes et se ruent sur les boissons glacées et les food trucks.',
    choices: [{l: 'Clim à fond, boissons en promo', s: fmt(Math.round(1500 * csc())), f: () => { coPay(Math.round(1500 * csc())); for (const u of units()) u.boost += u.kind === 'truck' ? 0.2 : 0.08; return 'Les ventes de boissons explosent.'; }}]})},
  {id: 'pret', w: 0.8, cd: 18, c: () => isBoss() && avgEBE(6) > 0, m: () => { const a = Math.round(Math.min(loanCapacity(), 200000 * csc()) / 1000) * 1000; if (a < 20000) return null;
    return {e: '🏦', cat: 'resto', title: 'Ta banque te drague', text: `Ton conseiller te propose un prêt de <b>${fmt(a)}</b> à taux promo pour financer ton développement.`,
      choices: [{l: 'Tu prends', f: () => { addLoan(a, 'Prêt développement'); S.co.debts[S.co.debts.length - 1].r -= 0.01 / 12; coGain(a); return 'Trésorerie gonflée à bloc.'; }},
        {l: 'Pas besoin', f: () => 'Tu restes prudent.'}]}; }},
  {id: 'penurie', w: 1.2, cd: 10, c: isBoss, m: () => { const u = randUnit(); return {e: '👥', cat: 'team', title: 'Plus personne ne veut bosser le soir', text: `Trois départs d’un coup à ${UN(u)}. Impossible de recruter pour les services du soir.`,
    choices: [{l: 'Tu augmentes les salaires', s: 'SMIC +6 %', f: () => { u.wage = Math.max(u.wage, 1); return 'Les candidatures reviennent.'; }},
      {l: 'Tu fais avec', f: () => { u.crew = Math.max(1, u.crew - 2); u.morale = clamp(u.morale - 6); return 'L’équipe tourne à effectif réduit.'; }}]}; }},
  // ===== Vie perso =====
  {id: 'pote', w: 1, cd: 24, c: () => S.cash > 6000, m: () => ({e: '🌶️', cat: 'life', title: 'Le projet de ton pote', text: 'Ton pote d’enfance lance une marque de sauces piquantes et te demande 5 000 €.',
    choices: [{l: 'Tu investis', s: 'Risqué', f: () => { S.cash -= 5000; if (chance(0.3)) { S.cash += 25000; return '🔥 Ses sauces cartonnent en supermarché : tu touches 25 000 € !'; } return 'Faillite. Adieu les 5 000 €, mais l’amitié reste.'; }},
      {l: 'L’amitié et l’argent, jamais', f: () => ok('Il comprend… à moitié.', {happy: -1})}]})},
  {id: 'heritage', w: 0.4, cd: 999, c: () => true, m: () => { const a = ri(8, 60) * 1000; return {e: '📜', cat: 'life', title: 'Un héritage surprise', text: `Un grand-oncle que tu n’as jamais vu te laisse ${fmt(a)}.`, choices: [{l: 'Paix à son âme', f: () => ok('Le notaire te fait le virement.', {cash: a})}]}; }},
  {id: 'grippe2', w: 1.2, cd: 12, c: () => S.crime.prison <= 0, m: () => ({e: '🤒', cat: 'life', title: 'Grosse grippe', text: 'Fièvre, courbatures, nez qui coule. Tu es KO.',
    choices: [{l: 'Tu bosses quand même', f: () => ok('Tu contamines la moitié de l’équipe.', {health: -8, stress: 4})},
      {l: 'Repos une semaine', s: 'Quelques jours sans paie', f: () => ok('Tu te refais une santé.', S.job ? {health: -2, stress: -4, perf: -3, cash: -Math.round(jobSalary() * 0.1)} : {health: -2, stress: -4})}]})},
  {id: 'burnout', w: 4, cd: 12, c: () => S.stress > 82, m: () => ({e: '🫠', cat: 'life', title: 'Burn-out', text: 'Tu t’effondres d’épuisement. Le médecin est catégorique : il faut t’arrêter.',
    choices: [{l: 'Un mois de repos complet', f: () => { if (S.job) S.perf = clamp(S.perf - 10); for (const u of units(x => !x.mgr)) u.clean = clamp(u.clean - 10); return ok('Tu recharges les batteries.', {stress: -35, happy: 5}); }},
      {l: 'Tu continues, pas le choix', f: () => ok('Ton corps n’a pas dit son dernier mot.', {health: -12, stress: -5})}]})},
  {id: 'rencontre', w: 1.4, cd: 8, c: () => !S.partner && S.age < 62 && S.crime.prison <= 0, m: () => { const p = mkPerson('crush', {age: clamp(S.age + ri(-5, 5), 18, 80)});
    return {e: '💘', cat: 'life', title: 'Coup de cœur', text: `En soirée, tu rencontres ${esc(p.n)}. Le courant passe direct.`,
      choices: [{l: 'Tu prends son numéro', f: () => { if (chance(0.55 + S.rep / 300)) { p.role = 'partner'; p.rel = 55; S.partner = p.id; ach('love'); logm('💘 En couple avec ' + p.n); return ok('Vous sortez ensemble !', {happy: 10}); } delete S.ppl[p.id]; return (p.g === 'f' ? 'Elle' : 'Il') + ' ne t’a jamais rappelé.'; }},
        {l: 'Pas le moment', f: () => { delete S.ppl[p.id]; return 'Le business d’abord.'; }}]}; }},
  {id: 'bebe', w: 1.2, cd: 12, c: () => S.partner && !S.wantKid && S.kids.length < 4 && S.age < 50 && (PP(S.partner) || {rel: 0}).rel > 50, m: () => { const p = PP(S.partner); return {e: '🍼', cat: 'life', title: 'Un bébé ?', text: `${esc(p.n)} aimerait fonder une famille avec toi.`,
    choices: [{l: 'Oui, on se lance !', f: () => { S.wantKid = true; p.rel = clamp(p.rel + 10); return 'L’aventure commence.'; }},
      {l: 'Pas maintenant', f: () => { p.rel = clamp(p.rel - 6); return 'Sujet sensible…'; }}]}; }},
  {id: 'naissance', w: 5, cd: 9, c: () => S.wantKid && S.partner, m: () => { const g = chance(0.5) ? 'h' : 'f', n = g === 'h' ? pick(PRENOMS_H) : pick(PRENOMS_F);
    return {e: '👶', cat: 'life', title: 'C’est un' + (g === 'h' ? ' garçon' : 'e fille') + ' !', text: `Bienvenue à <b>${esc(n)}</b> ! Tu vas découvrir les nuits blanches.`,
      choices: [{l: 'Le plus beau jour de ma vie', f: () => { S.kids.push({id: uid(), n: n + ' ' + S.sur, g, t: S.t}); S.wantKid = chance(0.25); ach('parent'); logm('👶 Naissance de ' + n); return ok('Papa/maman poule activé.', {happy: 15, stress: 6}); }}]}; }},
  {id: 'dispute', w: 2, cd: 6, c: () => S.partner && (PP(S.partner) || {rel: 99}).rel < 45, m: () => { const p = PP(S.partner); return {e: '🗯️', cat: 'life', title: 'Grosse dispute', text: `${esc(p.n)} te reproche de ne jamais être là et de ne penser qu’au business.`,
    choices: [{l: 'Week-end en amoureux', s: fmt(700), f: () => { S.cash -= 700; p.rel = clamp(p.rel + 15); return ok('Ça recolle les morceaux.', {happy: 4}); }},
      {l: 'Tu boudes', f: () => { p.rel = clamp(p.rel - 8); return 'Ambiance glaciale à la maison.'; }}]}; }},
  {id: 'temoin', w: 1, cd: 18, c: () => S.crime.prison <= 0, m: () => ({e: '🤵', cat: 'life', title: 'Témoin de mariage', text: 'Ton meilleur pote se marie et tu es son témoin. Discours, costume, enterrement de vie de garçon…',
    choices: [{l: 'Tu assures', s: fmt(900), f: () => ok('Ton discours a fait pleurer la belle-mère.', {cash: -900, happy: 6})},
      {l: 'Tu trouves une excuse', f: () => ok('Il ne te le pardonnera pas de sitôt.', {happy: -3})}]})},
  {id: 'darons', w: 1, cd: 18, c: () => S.age >= 24, m: () => ({e: '🏚️', cat: 'life', title: 'Tes darons ont besoin d’aide', text: 'Le toit de la maison familiale fuit. Tes parents n’osent pas te demander, mais ils galèrent.',
    choices: [{l: 'Tu paies tout', s: fmt(6000), f: () => ok('Ta mère pleure de joie.', {cash: -6000, happy: 6, rep: 1})},
      {l: 'Tu participes un peu', s: fmt(1500), f: () => ok('Ils sont touchés.', {cash: -1500, happy: 2})},
      {l: 'Pas possible ce mois-ci', f: () => ok('Tu culpabilises.', {happy: -4})}]})},
  {id: 'accroc', w: 1, cd: 14, c: () => S.car !== 'none', m: () => { const c = Math.round(Math.max(400, CARS[S.car].p * 0.04)); return {e: '💥', cat: 'life', title: 'Accrochage', text: 'Quelqu’un a embouti ta caisse sur un parking et s’est barré.',
    choices: [{l: 'Tu répares', s: fmt(c), f: () => ok('Comme neuve.', {cash: -c})}, {l: 'Tu roules comme ça', f: () => ok('Ça fait mauvais genre.', {rep: -1})}]}; }},
  {id: 'casino', w: 1, cd: 10, c: () => S.cash > 2000 && S.crime.prison <= 0, m: () => ({e: '🎰', cat: 'life', title: 'Soirée casino', text: 'Des potes t’invitent au casino pour la soirée.',
    choices: [{l: 'Tu y vas avec 500 €', f: () => { S.addict = clamp(S.addict + 6); const g = chance(0.42) ? ri(500, 2500) : -500; S.cash += g; return g > 0 ? '🎉 Tu repars avec ' + fmt(g) + ' de gains !' : 'Tout perdu en une heure.'; }},
      {l: 'Non, pas pour moi', f: () => 'Sage décision.'}]})},
  // ===== Magouilles =====
  {id: 'mafia', w: 0.7, cd: 30, c: () => isBoss() && !S.crime.mafia && S.t >= 8, m: () => ({e: '🕴️', cat: 'crime', title: 'Tonton Mario', text: 'Un certain « Tonton Mario » passe à ton resto, lunettes noires et costume trop grand. Il propose de faire « transiter » de l’argent par tes caisses. Grosse commission, aucune question.',
    choices: [{l: 'Marché conclu', s: 'Gros cash chaque mois, gros risques', f: () => { S.crime.mafia = true; logm('🕴️ Accord avec Tonton Mario.'); if (!S.mil.on && S.mil.out == null) joinGang('mario'); return ok('Une poignée de main un peu trop longue.', {heat: 10}); }},
      {l: 'Tu refuses poliment', f: () => { if (chance(0.25)) { coPay(4000); return 'Le lendemain, ta vitrine est en miettes (4 000 €).'; } return 'Il sourit et s’en va. Brrr.'; }}]})},
  {id: 'mafia2', w: 1.2, cd: 10, c: () => isBoss() && S.crime.mafia, m: () => ({e: '🕴️', cat: 'crime', title: 'Tonton Mario en veut plus', text: 'Tonton Mario veut faire passer beaucoup plus d’argent. « Tu me dois bien ça, non ? »',
    choices: [{l: 'OK, on augmente', f: () => ok('Une valise de billets t’attend.', {cash: Math.round(40000 * csc()), heat: 15})},
      {l: 'Tu veux arrêter', f: () => { if (chance(0.5)) { S.crime.mafia = false; return 'Il accepte… pour l’instant.'; } S.car = 'none'; return ok('Ta voiture brûle cette nuit-là. Message reçu.', {stress: 15}); }}]})},
  {id: 'maroc', w: 0.8, cd: 999, c: () => isBoss() && ownB() && S.co.brand.N >= 42 && !S.co.intl.ma, m: () => ({e: '🇲🇦', cat: 'resto', title: 'Une offre de Casablanca', text: 'Un groupe marocain veut ouvrir ta marque au Maroc en master franchise. Il paie 500 000 € de droit d’entrée.',
    choices: [{l: 'Deal !', f: () => { S.co.intl.ma = {u: 3, ca: 0, inc: 0, since: S.t}; coGain(500000); ach('intl'); logm('🇲🇦 Ta marque s’exporte au Maroc.'); return '🌍 Ta marque passe la Méditerranée !'; }},
      {l: 'Pas encore', f: () => 'Ils reviendront peut-être.'}]})}
];

function monthEvents() {
  const pool = EVENTS.filter(ev => { try { return ev.c() && (S.seen[ev.id] == null || S.t - S.seen[ev.id] >= (ev.cd || 6)); } catch (e) { return false; } });
  let n = chance(0.8) ? 1 : 0; if (chance(0.3)) n++;
  const W = ev => { const w = typeof ev.w === 'function' ? ev.w() : ev.w; return w > 0 ? w : 0; };
  for (let i = 0; i < n && pool.length; i++) {
    let r = Math.random() * sum(pool, W), ev = pool[pool.length - 1];
    for (const e of pool) { r -= W(e); if (r <= 0) { ev = e; break; } }
    pool.splice(pool.indexOf(ev), 1);
    let m = null; try { m = ev.m(); } catch (e) { m = null; }
    if (m) { S.seen[ev.id] = S.t; m.id = ev.id; pushModal(m); }
  }
}
