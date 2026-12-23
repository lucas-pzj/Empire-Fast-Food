'use strict';
// ===================== LES MINI-JEUX DU MODE HISTOIRE =====================
const SAUCE = {to: ['🍅', 'Tomate'], oi: ['🧅', 'Oignon'], co: ['🥒', 'Cornichon'], pi: ['🌶️', 'Piment'], ai: ['🧄', 'Ail'], ci: ['🍋', 'Citron'], mo: ['🟡', 'Moutarde'], fu: ['🪵', 'Fumé']};
Object.assign(GH, {
  simon: {e: '🥄', n: 'La sauce du daron', t: 95, par: 100, mk: gSimon, r: ['Regarde bien dans quel ordre il met les ingrédients.', 'Refais pareil, dans le même ordre.', 'Un ingrédient de plus à chaque tour. Trois erreurs, et il reprend la cuillère.'],
    say: [[90, 'Le geste parfait', '« … T’as vu ça ? Tu l’avais dans les mains depuis toujours. »'], [60, 'C’est presque ça', '« C’est bien. C’est même très bien. Mais goûte. Toujours. »'], [30, 'Ça vient', '« On recommencera. On a le temps. Enfin… oui. On a le temps. »'], [0, 'Intéressant…', '« C’est pas ma sauce, ça. C’est du ciment. Joli, mais du ciment. »']]},
  duel: {e: '🗣️', n: 'La négociation', t: 70, par: 100, mk: gDuel, r: ['Lis ce qu’on te dit, et devine la manœuvre.', 'Menace, flatterie, bluff ou chantage : chacune a sa bonne réponse.', 'Si la barre tombe à zéro, tu te fais plumer.'],
    say: [[80, 'Maître du bluff', 'Un silence. Puis un petit hochement de tête. Du respect.'], [55, 'Bien joué', 'Tu n’as pas tout gagné. Mais tu n’as rien lâché.'], [30, 'Il t’a eu', 'Tu sors en ayant l’impression d’avoir acheté un tapis.'], [0, 'Plumé', 'Tu as dit merci. Plusieurs fois. Tu ne sais pas pourquoi.']]},
  vaiss: {e: '🍽️', n: 'La plonge', t: 45, par: 250, mk: gVaiss, r: ['La vaisselle glisse vers l’évier, sur trois rangées.', 'Touche la bonne rangée pile quand ça passe dans l’eau.', 'Trop tôt ou trop tard : CRAC.'],
    say: [[85, 'Des mains d’or', 'La pile est si propre qu’on se voit dedans. Quelqu’un s’est recoiffé.'], [55, 'Ça brille', 'Deux assiettes cassées. À la plonge, c’est un record.'], [25, 'Aïe, les verres', 'On va dire que c’étaient des vieux.'], [0, 'La casse du siècle', 'Le bruit s’est entendu jusqu’à Villeurbanne.']]},
  infil: {e: '🤫', n: 'Sur la pointe des pieds', t: 50, par: 100, mk: gInfil, r: ['Garde le doigt appuyé pour avancer.', 'Il se retourne ? Lâche tout. Tout de suite.', 'Trois fois repéré, et c’est fini.'],
    say: [[90, 'Un fantôme', 'Personne n’a rien vu. Même toi, tu doutes d’être passé{|e}.'], [50, 'C’était chaud', 'Ton cœur bat si fort qu’on pourrait danser dessus.'], [0, 'Repéré', '« Je… cherchais les toilettes. » Avec une lampe frontale.']]},
  master: {e: '🧪', n: 'Retrouver la sauce', t: 240, par: 100, mk: gMaster, r: ['Quatre ingrédients, dans le bon ordre. Sept essais.', '🟢 bon ingrédient, bonne place. 🟠 bon ingrédient, mauvaise place.', 'Chaque ingrédient ne sert qu’une fois.'],
    say: [[85, 'C’est elle !', 'Un silence dans la cuisine. Quelqu’un renifle. C’est la sauce. Presque.'], [45, 'Enfin…', 'Il a fallu du temps, du pain, et beaucoup de verres d’eau.'], [0, 'Ça pique', 'Ce n’est pas ça. Le chat du voisin a déménagé.']]},
  route: {e: '🚚', n: 'En retard, comme toujours', t: 42, par: 100, mk: gRoute, r: ['Touche la gauche ou la droite pour changer de file.', 'Évite les voitures, les cônes et les vélos en libre-service.', 'Ramasse les tomates tombées du camion. C’est pour la sauce.'],
    say: [[85, 'Pilote', 'Pas une rayure. Sami a pleuré de fierté.'], [50, 'Livré en un morceau', 'Il manque un rétroviseur. Il manquait déjà avant. On va dire ça.'], [0, 'Garé… par terre', 'Le camion est arrivé. Pas tout en même temps.']]},
  comptes: {e: '🔎', n: 'Les livres de comptes', t: 75, par: 100, mk: gComptes, r: ['Sur chaque page, quelque chose cloche.', 'Un montant, une date, un fournisseur… Touche la ligne bizarre.', 'Ne touche pas au hasard : chaque erreur coûte.'],
    say: [[80, 'Œil de lynx', 'Trente ans de factures, et rien ne t’a échappé.'], [45, 'Tu tiens quelque chose', 'Une ligne revient tout le temps. Toujours la même.'], [0, 'Des chiffres, des chiffres…', 'Heureusement, tu n’es pas tout seul sur ce coup.']]}
});
// accords au féminin quand le joueur a choisi une tête de femme : {masculin|féminin}
const stG = t => String(t).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (m, a, b) => S && me().g === 'f' ? b : a);
const gLater = (f, ms) => { const t = GM && GM.tok; setTimeout(() => { if (GM && GM.tok === t && GM.st === 'play') f(); }, ms); };
const gFinish = d => { if (GM) GM.time = Math.min(GM.time, d || 0.7); };

// ---------- La sauce : retenir l'ordre ----------
function gSimon(st) {
  const K = ['to', 'oi', 'co', 'pi', 'ai', 'mo'], F = [262, 294, 330, 392, 440, 523]; let seq = [], pos = 0, lvl = 0, err = 0, mine = false;
  st.innerHTML = `<div class="gh" id="ghi">Regarde bien…</div><div class="xpot"><span class="xst">〰️</span><span id="xpc">🥣</span></div><div class="xdots" id="xdt"></div><div class="xing">${K.map((k, i) => `<button data-g="ing" data-i="${i}"><i>${SAUCE[k][0]}</i><span>${SAUCE[k][1]}</span></button>`).join('')}</div>`;
  const B = [...st.querySelectorAll('.xing button')], dots = () => { gid('xdt').innerHTML = seq.map((_, i) => `<i class="${i < pos ? 'on' : ''}"></i>`).join(''); };
  const lit = (i, ms) => { const b = B[i]; if (!b) return; b.classList.add('lit'); if (SON.c && SON.on) try { sonNote(F[i], 0, 0.28, 0.22, 'triangle'); } catch (e) {} setTimeout(() => b.classList.remove('lit'), ms); };
  const play = () => { mine = false; pos = 0; dots(); gid('ghi').textContent = lvl ? 'Un de plus. Regarde…' : 'Regarde bien…'; const v = Math.max(330, 620 - lvl * 45); seq.forEach((x, i) => gLater(() => lit(x, v * 0.72), 500 + i * v)); gLater(() => { mine = true; gid('ghi').textContent = 'À toi !'; }, 560 + seq.length * v); };
  const next = () => { while (seq.length < 3 + lvl) { let x = ri(0, 5); if (seq.length && seq[seq.length - 1] === x) x = (x + 1) % 6; seq.push(x); } play(); }; next();
  return {step() {}, score: () => clamp(lvl * 17 - err * 6 + (lvl ? 0 : pos * 4)), tap(d, e) {
    if (d.g !== 'ing' || !mine) return; const i = +d.i; lit(i, 180); gid('xpc').animate && gid('xpc').animate([{transform: 'rotate(-8deg)'}, {transform: 'rotate(8deg)'}, {transform: 'none'}], 220);
    if (seq[pos] === i) { pos++; dots(); if (pos >= seq.length) { mine = false; lvl++; sfx('top'); gPop(pick(['Voilà !', 'C’est ça !', 'Le geste !', 'Bien !']), e, '#7dffb0'); if (lvl >= 6) { gid('ghi').textContent = 'La vraie. La seule.'; gFinish(1); } else gLater(next, 620); } return; }
    err++; mine = false; sfx('bad'); gShake(st.querySelector('.xing')); gPop(pick(['Non non non !', 'Malheureux !', 'Pas lui !']), e, '#ff8f7d'); if (err >= 3) { gid('ghi').textContent = 'Il reprend la cuillère.'; gFinish(1); } else gLater(play, 800);
  }};
}

// ---------- Négocier : lire la manœuvre, choisir la réponse ----------
const TACT = {men: ['🧊', 'Rester calme'], fla: ['🤨', 'Se méfier'], blu: ['🔍', '« Prouve-le. »'], cha: ['❤️', 'Répondre avec le cœur']};
const DUELL = {
  mario: {men: ['J’ai un cousin qui collectionne les genoux.', 'Ce serait dommage qu’il arrive quelque chose à cette jolie friteuse.', 'Bruno n’a pas dormi. Quand Bruno ne dort pas, il devient… tactile.', 'Tu nages bien ? Le Rhône est très froid, en ce moment.'], fla: ['Tu as les yeux de ton père. Et son intelligence. Signe ici.', 'Un talent pareil… avec moi, tu aurais déjà dix restos.', 'Je ne fais ça pour personne. Mais toi, c’est différent.', 'Prends un cannoli. Voilà. On est de la famille, maintenant.'], blu: ['Ton père m’a dit : « Double les intérêts, je préfère. »', 'J’ai une autre offre. Un milliardaire. De Dijon.', 'C’est écrit page 40 du contrat. Il fait quatre pages.', 'Mon comptable dit 60 000. Il ne se trompe jamais. C’est moi.'], cha: ['Mon cœur est fragile. Chaque retard me rapproche de la tombe.', 'Et ma nièce Carla ? Qui va payer ses cours de harpe ?', 'Tu me fais de la peine. Regarde Bruno : il pleure.', 'J’ai porté ton père dans mes bras. Il avait trente ans, mais quand même.']},
  baron: {men: ['J’ai onze avocats. Ils s’ennuient.', 'Ce soir, plus un fournisseur ne vous vendra un cornichon.', 'Je peux racheter votre rue. Et la renommer.', 'Un mot de moi, et votre enseigne devient un parking.'], fla: ['Vous me rappelez moi, plus jeune. En moins bien habillé{|e}.', 'Un talent comme le vôtre mérite un bureau. Avec une plante.', 'J’ai pleuré en goûtant votre sauce. Enfin, mon assistante a pleuré.', 'Nous sommes pareils, vous et moi. Signez, et devenons amis.'], blu: ['Votre père a signé en pleine forme. J’y étais. Enfin, presque.', '98 % des gens préfèrent ma sauce. L’étude vient de chez moi.', 'Le tribunal a déjà tranché. À l’oral. Dans un couloir.', 'Toute votre équipe m’a envoyé son CV. Même le grand chauve.'], cha: ['J’ai deux cents restos, et personne avec qui manger.', 'Mon grand-père nous regarde, de là-haut. Il pleure. À cause de vous.', 'Si je perds, des milliers de gens perdent leur casquette.', 'Personne ne m’a jamais fait de sauce, à moi.']},
  hawk: {men: ['Je ferme les dossiers qui ne rapportent pas. Le vôtre est très mince.', 'J’ai liquidé une usine de peluches. Je n’ai rien ressenti.'], fla: ['Vous avez du flair. Laissez-moi la majorité, et gardez le flair.', 'Rarement vu un tel sourire dans un bilan aussi laid.'], blu: ['Tout le monde vend à Baron. J’ai la liste. Je ne peux pas la montrer.', 'Votre marché est mort. C’est un expert qui l’a dit. Mon beau-frère.'], cha: ['Pensez à mes retraités. Ils veulent juste 14 % par an.', 'Si je me trompe, on me retire ma plante verte.']}
};
function gDuel(st) {
  const who = GM.o.who || 'mario', D = DUELL[who] || DUELL.mario, bag = []; for (const k in D) for (const t of D[k]) bag.push([k, t]); bag.sort(() => Math.random() - 0.5); const N = Math.min(9, bag.length); let g = 50, i = 0, cur = null, lt = 0, mt = 8, lock = true, ok = 0;
  st.innerHTML = `<div class="gh" id="ghi">Écoute bien.</div><div class="xduel"><div class="xop" id="xop">${portrait(who)}</div><div class="xsay" id="xsy">…</div><div class="xlt"><i id="xlt"></i></div></div><div class="xgau"><span>Plumé</span><i><b id="xgb" style="width:50%"></b></i><span>Gagné</span></div><div class="xrep">${Object.keys(TACT).map(k => `<button data-g="rep" data-k="${k}"><i>${TACT[k][0]}</i>${TACT[k][1]}</button>`).join('')}</div>`;
  const face = m => { gid('xop').innerHTML = portrait(who, m); }, bar = () => { gid('xgb').style.width = clamp(g) + '%'; gid('xgb').style.background = g < 30 ? '#ff6b5a' : g > 62 ? '#5ee08f' : '#ffbe2e'; };
  const nx = () => { if (i >= N || g <= 0) { gFinish(0.5); return; } cur = bag[i++]; mt = Math.max(4.6, 8.2 - i * 0.35); lt = mt; lock = false; face(''); gid('xsy').textContent = '« ' + stG(cur[1]) + ' »'; typo(gid('xsy')); gid('ghi').textContent = i + ' / ' + N; }; gLater(nx, 700);
  const res = (good, e, t) => { lock = true; g = clamp(g + (good ? 9 : -12), 0, 100); bar(); face(good ? '!' : '+'); if (good) ok++; sfx(good ? 'ok' : 'bad'); gid('xsy').textContent = t; gLater(nx, 1050); };
  return {step(dt) { if (lock || !cur) return; lt -= dt; gid('xlt').style.width = clamp(lt / mt * 100) + '%'; if (lt <= 0) res(false, null, 'Tu n’as rien dit. Un sourire en face.'); }, score: () => clamp(g),
    tap(d, e) { if (d.g !== 'rep' || lock || !cur) return; const good = d.k === cur[0]; e.classList.add(good ? 'gd' : 'bd'); setTimeout(() => e.classList.remove('gd', 'bd'), 500); res(good, e, good ? pick(['Un cil a bougé. Touché.', 'Un silence. Le bon.', 'En face, on ravale sa salive.', 'Petit hochement de tête. Respect.']) : {men: 'Raté : c’était une menace.', fla: 'Raté : c’était de la flatterie.', blu: 'Raté : c’était du bluff.', cha: 'Raté : c’était du chantage affectif.'}[cur[0]]); }};
}

// ---------- La plonge : en rythme ----------
function gVaiss(st) {
  const T = [['🍽️', 'Assiettes'], ['🥛', 'Verres'], ['🍳', 'Poêles']], I = []; let sp = 0.6, tm = 0, n = 0, miss = 0;
  st.innerHTML = `<div class="gh" id="ghi">Ça arrive !</div><div class="xln" id="xln">${T.map((_, i) => `<div data-g="lane" data-i="${i}"><span class="wat"></span></div>`).join('')}</div><div class="xkeys">${T.map((t, i) => `<button data-g="lane" data-i="${i}"><i>${t[0]}</i>${t[1]}</button>`).join('')}</div>`;
  const L = [...gid('xln').children];
  return {step(dt) { tm += dt; sp -= dt; if (sp <= 0 && GM.time > 1.4) { const l = ri(0, 2), e = document.createElement('i'); e.className = 'it'; e.textContent = T[l][0]; L[l].appendChild(e); I.push({l, y: -8, e, v: 34 + Math.min(34, tm * 0.95)}); sp = Math.max(0.42, 0.98 - tm * 0.014) * rnd(0.85, 1.2); }
      for (const o of I.slice()) { o.y += o.v * dt; o.e.style.top = o.y + '%'; if (o.y > 97) { I.splice(I.indexOf(o), 1); o.e.remove(); miss++; GM.combo = 0; gAdd(-3, L[o.l], 'CRAC'); gShake(L[o.l]); } } },
    tap(d) { if (d.g !== 'lane') return; const l = +d.i, o = I.filter(x => x.l === l).sort((a, b) => b.y - a.y)[0], z = L[l]; if (!o || o.y < 52) { sfx('tap'); return; } const q = Math.abs(o.y - 80), v = q < 6 ? 10 : q < 12 ? 7 : q < 20 ? 3 : 0; I.splice(I.indexOf(o), 1); o.e.remove(); if (!v) { GM.combo = 0; gAdd(-2, z, 'CRAC'); return; } GM.combo = v >= 7 ? GM.combo + 1 : 0; n++; gAdd(v + (GM.combo >= 6 ? 2 : 0), z, v === 10 ? (GM.combo >= 6 ? 'Combo ×' + GM.combo : 'Nickel !') : v === 7 ? 'Propre' : 'Bof', v >= 7 ? 'wipe' : null); gid('ghi').textContent = n + ' pièces lavées' + (GM.combo >= 6 ? ' · combo ×' + GM.combo + ' 🔥' : ''); }};
}

// ---------- L'infiltration : un, deux, trois, soleil ----------
function gInfil(st) {
  const gd = GM.o.guard || 'kevin'; let p = 0, mv = false, s = 'dos', t = rnd(1.4, 2.4), hit = 0, inv = 0;
  st.innerHTML = `<div class="gh" id="ghi">Garde le doigt sur « Avancer ».</div><div class="xcor"><div class="xgd dos" id="xgd">${portrait(gd)}<em id="xgt"></em></div><div class="xway"><i id="xpr"></i><span id="xme">${bustFace('moi', 40)}</span><b>🗄️</b></div><div class="xhits" id="xht">👁️ 👁️ 👁️</div></div><button class="fbtn xgo" id="xgo" data-g="fill">👣 Avancer<br><small style="font:13px Barlow,sans-serif">garde le doigt dessus</small></button>`;
  const G = gid('xgd'), set = x => { s = x; G.className = 'xgd ' + x; gid('xgt').textContent = x === 'gaf' ? '…?' : x === 'vu' ? '👀' : '♪'; };
  set('dos');
  return {step(dt) { inv = Math.max(0, inv - dt); t -= dt; if (t <= 0) { if (s === 'dos') { set('gaf'); t = rnd(0.42, 0.72); } else if (s === 'gaf') { set('vu'); t = rnd(0.8, 1.5); sfx('tap'); } else { set('dos'); t = rnd(0.9, 2.5 - p / 90); } }
      if (mv && inv <= 0) { p = Math.min(100, p + 7.4 * dt); if (s === 'vu' && t < 5) { hit++; p = Math.max(0, p - 14); inv = 1.1; mv = false; gid('xgo').classList.remove('dn'); sfx('alarm'); gPop('REPÉRÉ !', G, '#ff8f7d'); gShake(G); gid('xht').textContent = Array.from({length: 3}, (_, i) => i < hit ? '❌' : '👁️').join(' '); if (hit >= 3) { gid('ghi').textContent = '« Hé ! Toi, là ! »'; gFinish(0.9); } } }
      gid('xpr').style.width = p + '%'; gid('xme').style.left = p + '%'; if (p >= 100 && GM.time > 0.8) { gid('ghi').textContent = 'Tu y es.'; sfx('top'); gFinish(0.6); } },
    score: () => Math.round(p >= 100 ? 100 - hit * 14 : p * 0.45), tap(d) { if (d.g === 'fill' && hit < 3) { mv = true; gid('xgo').classList.add('dn'); } }, up() { mv = false; const b = gid('xgo'); if (b) b.classList.remove('dn'); }};
}

// ---------- Retrouver la recette ----------
function gMaster(st) {
  const K = Object.keys(SAUCE), sol = K.slice().sort(() => Math.random() - 0.5).slice(0, 4), MAX = 7; let row = [], tr = [], best = 0, win = false;
  const say = [['jacky', 'C’est du carburant, ça.'], ['jacky', 'Non. Et je suis poli.'], ['sami', 'J’ai plus de langue. On continue ?'], ['jacky', 'Hm. Y a quelque chose. De loin.'], ['lila', 'Statistiquement, on brûle. Moi aussi.'], ['sami', 'Ah. AH. Attends. Refais-la.']];
  st.innerHTML = `<div class="gh" id="ghi">Compose un premier essai.</div><div class="xtry" id="xty"></div><div class="xrow" id="xrw"></div><div class="xing k8">${K.map(k => `<button data-g="ing" data-k="${k}"><i>${SAUCE[k][0]}</i><span>${SAUCE[k][1]}</span></button>`).join('')}</div><div class="xbt"><button class="bigb s" data-g="del">⌫</button><button class="bigb" data-g="try" id="xtr">Goûter</button></div>`;
  const draw = () => { gid('xrw').innerHTML = Array.from({length: 4}, (_, i) => `<span class="${row[i] ? 'f' : ''}">${row[i] ? SAUCE[row[i]][0] : ''}</span>`).join('') + `<em>${MAX - tr.length} essai${MAX - tr.length > 1 ? 's' : ''}</em>`; gid('xty').innerHTML = tr.map(t => `<div><span>${t.r.map(k => SAUCE[k][0]).join(' ')}</span><b>${'🟢'.repeat(t.g)}${'🟠'.repeat(t.o)}${'⚪'.repeat(4 - t.g - t.o)}</b></div>`).join(''); st.querySelectorAll('.xing button').forEach(b => b.classList.toggle('off', row.includes(b.dataset.k))); gid('xtr').style.opacity = row.length === 4 ? '' : '.45'; }; draw();
  return {step() {}, score: () => win ? [100, 100, 96, 88, 78, 66, 52][tr.length - 1] : tr.length >= MAX || GM.time <= 0 ? Math.min(44, best * 10) : 0, tap(d, e) {
    if (win || tr.length >= MAX) return; if (d.g === 'ing') { const i = row.indexOf(d.k); if (i >= 0) row.splice(i, 1); else if (row.length < 4) row.push(d.k); sfx('plop', row.length); draw(); return; } if (d.g === 'del') { row.pop(); sfx('tap'); draw(); return; }
    if (d.g !== 'try' || row.length < 4) return; const g = row.filter((k, i) => sol[i] === k).length, o = row.filter((k, i) => sol[i] !== k && sol.includes(k)).length; tr.push({r: row, g, o}); best = Math.max(best, g + o * 0.5); row = []; draw(); const y = gid('xty'); y.scrollTop = 9999;
    if (g === 4) { win = true; sfx('top'); gid('ghi').textContent = '…'; gPop('C’EST ELLE !', gid('xrw'), '#7dffb0'); gFinish(1.1); return; } const q = g >= 3 ? say[5] : g + o >= 3 ? say[4] : g + o >= 2 ? pick([say[3], say[2]]) : pick([say[0], say[1]]); gid('ghi').textContent = castN(q[0]) + ' : « ' + q[1] + ' »'; sfx(g + o >= 3 ? 'ok' : 'tap'); if (tr.length >= MAX) gFinish(1.2);
  }};
}

// ---------- La course en camion ----------
function gRoute(st) {
  const O = []; let l = 1, sp = 0.8, tm = 0, hit = 0, tom = 0, inv = 0, off = 0; const BAD = ['🚗', '🚕', '🚧', '🚲', '🛴', '🚌'];
  st.innerHTML = `<div class="gh" id="ghi">Le festival commence dans douze minutes !</div><div class="xroad" id="xrd"><div class="ln"></div><span class="xtk" id="xtk">🚚</span><button data-g="lt" aria-label="À gauche"></button><button data-g="rt" aria-label="À droite"></button></div><div class="xarr"><button data-g="lt">◀</button><button data-g="rt">▶</button></div>`;
  const R = gid('xrd'), T = gid('xtk'), X = i => 16.67 + i * 33.33 + '%'; T.style.left = X(1);
  return {step(dt) { tm += dt; inv = Math.max(0, inv - dt); const v = 46 + Math.min(44, tm * 1.25); off = (off + v * dt * 3) % 40; R.querySelector('.ln').style.backgroundPositionY = off + 'px'; sp -= dt; if (sp <= 0 && GM.time > 1.6) { const good = chance(0.27), a = ri(0, 2), put = (i, g) => { const e = document.createElement('i'); e.textContent = g ? '🍅' : pick(BAD); e.style.left = X(i); R.appendChild(e); O.push({i, y: -10, g, e}); }; put(a, good); if (!good && tm > 9 && chance(0.42)) put((a + ri(1, 2)) % 3, false); sp = Math.max(0.5, 1.02 - tm * 0.013); }
      for (const o of O.slice()) { o.y += v * dt; o.e.style.top = o.y + '%'; if (o.y > 74 && o.y < 90 && o.i === l && !o.d) { o.d = 1; if (o.g) { tom++; o.e.remove(); O.splice(O.indexOf(o), 1); sfx('ok'); gPop('+1 🍅', T, '#7dffb0'); } else if (inv <= 0) { hit++; inv = 1; sfx('slip'); gPop(pick(['BING !', 'Pardon !', 'Désolé !', 'Oups !']), T, '#ff8f7d'); gShake(T); } } else if (o.y > 112) { o.e.remove(); O.splice(O.indexOf(o), 1); } }
      T.style.opacity = inv > 0 && Math.floor(inv * 10) % 2 ? '.35' : ''; gid('ghi').textContent = '🍅 ' + tom + '  ·  💥 ' + hit; }, score: () => clamp(Math.round(74 - hit * 15 + tom * 4)),
    tap(d) { if (d.g === 'lt') l = Math.max(0, l - 1); else if (d.g === 'rt') l = Math.min(2, l + 1); else return; T.style.left = X(l); sfx('tap'); }};
}

// ---------- Les comptes : trouver ce qui cloche ----------
const LIVRE = [
  ['Mars 2009', [['3 mars', 'Boulangerie Ferrand', 'Pains', '412 €'], ['5 mars', 'Boucherie des Alpes', 'Viande', '1 180 €'], ['9 mars', 'Rucher du Vercors', 'Miel', '480 €', 1], ['14 mars', 'EDF', 'Électricité', '356 €'], ['21 mars', 'Primeur Gaillard', 'Légumes', '298 €']], 'Du miel ? Il n’y a pas de miel à la carte.'],
  ['Février 2013', [['4 février', 'Boucherie des Alpes', 'Viande', '1 240 €'], ['11 février', 'Boulangerie Ferrand', 'Pains', '430 €'], ['17 février', 'Primeur Gaillard', 'Légumes', '305 €'], ['30 février', 'Conseil en friture', 'Étude', '900 €', 1], ['28 février', 'EDF', 'Électricité', '361 €']], 'Le 30 février. Quelqu’un était très fatigué. Ou très malin.'],
  ['Juin 2016', [['2 juin', 'EDF', 'Électricité', '344 €'], ['7 juin', 'Rucher du Vercors', 'Miel (encore)', '480 €', 1], ['12 juin', 'Boucherie des Alpes', 'Viande', '1 310 €'], ['18 juin', 'Boulangerie Ferrand', 'Pains', '447 €'], ['25 juin', 'Primeur Gaillard', 'Légumes', '312 €']], 'Encore lui. Toujours 480 €. Depuis des années.'],
  ['Octobre 2021', [['3 octobre', 'Boulangerie Ferrand', 'Pains', '468 €'], ['8 octobre', 'Boucherie des Alpes', 'Viande', '1 395 €'], ['8 octobre', 'Primeur Gaillard', 'Légumes', '330 €'], ['16 octobre', 'EDF', 'Électricité', '402 €'], ['16 octobre', 'EDF', 'Électricité', '402 €', 1], ['27 octobre', 'Gaz de Lyon', 'Gaz', '188 €']], 'Payée deux fois. Une fois pour EDF, une fois pour… quelqu’un.'],
  ['Décembre 2026', [['4 décembre', 'Boucherie des Alpes', 'Viande', '1 520 €'], ['9 décembre', 'R. du Vercors', 'Divers', '480 €', 1], ['13 décembre', 'Boulangerie Ferrand', 'Pains', '495 €'], ['19 décembre', 'Primeur Gaillard', 'Légumes', '348 €'], ['22 décembre', 'EDF', 'Électricité', '455 €'], ['29 décembre', 'Gaz de Lyon', 'Gaz', '214 €']], '« R. du Vercors ». Il a même appris à se cacher.']
];
function gComptes(st) {
  let p = 0, err = 0, found = 0, lock = false;
  st.innerHTML = `<div class="gh" id="ghi">Touche la ligne bizarre.</div><div class="xbk" id="xbk"></div>`;
  const draw = () => { const [t, L] = LIVRE[p]; gid('xbk').innerHTML = `<h4>${t}<em>page ${p + 1}/${LIVRE.length}</em></h4>` + L.map((x, i) => `<button data-g="li" data-i="${i}"><small>${x[0]}</small><span><b>${x[1]}</b>${x[2]}</span><em>${x[3]}</em></button>`).join(''); typo(gid('xbk')); lock = false; }; draw();
  return {step() {}, score: () => clamp(Math.round(found / LIVRE.length * 100 - err * 9)), tap(d, e) { if (d.g !== 'li' || lock) return; const [, L, why] = LIVRE[p]; if (L[+d.i][4]) { lock = true; found++; e.classList.add('gd'); sfx('ok'); gid('ghi').textContent = why; typo(gid('ghi')); gLater(() => { if (++p < LIVRE.length) { draw(); gid('ghi').textContent = 'Page suivante…'; } else gFinish(0.5); }, 1500); GM.time += 1.4; } else { err++; e.classList.add('bd'); sfx('bad'); gPop('Rien de bizarre', e, '#ff8f7d'); setTimeout(() => e.classList.remove('bd'), 450); } }};
}
