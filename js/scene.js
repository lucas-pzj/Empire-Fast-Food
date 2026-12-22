'use strict';
// ===================== LE MOTEUR DE SCÈNES DU MODE HISTOIRE =====================
// Le texte est écrit dans un petit langage :  « perso+ réplique »  « * narration »  « ? choix :: effets -> suite »  « @décor… »
const SCRIPT = {};
function scAdd(t) { for (const b of t.split(/^=== /m).slice(1)) { const i = b.indexOf('\n'); SCRIPT[b.slice(0, i).trim()] = b.slice(i + 1); } }
const SPARSE = {};
function scParse(id) {
  if (SPARSE[id]) return SPARSE[id]; const src = SCRIPT[id]; if (src == null) throw new Error('scène inconnue : ' + id); const N = [], L = {};
  for (let ln of src.split('\n')) {
    ln = ln.trim(); if (!ln || ln.startsWith('//')) continue; let cond = null, m;
    if ((m = ln.match(/^\[([^\]]+)\]\s*(.*)$/))) { cond = m[1]; ln = m[2]; }
    let n;
    if (ln[0] === '#') { L[ln.slice(1).trim()] = N.length; const z = N[N.length - 1]; if (z && z.t === 'ch') z.end = 1; continue; }
    if (ln.startsWith('->')) n = {t: 'go', n: ln.slice(2).trim()};
    else if (ln[0] === '*') n = {t: 'nar', x: ln.slice(1).trim()};
    else if (ln[0] === '?') { let c2 = null, r = ln.slice(1).trim(); if (r[0] === '?') { const p = r.slice(1).split('::'); c2 = p.shift().trim(); r = p.join('::').trim(); } let go = null; const k = r.lastIndexOf('->'); if (k >= 0) { go = r.slice(k + 2).trim(); r = r.slice(0, k).trim(); } const p = r.split('::').map(x => x.trim()), ic = p[0].match(/^@(\w+)\s+/); if (ic) p[0] = p[0].slice(ic[0].length); const o = {ic: ic && ic[1], l: p[0], s: p.length > 2 ? p[1] : '', eff: p.length > 2 ? p[2] : p[1] || '', go, cond: c2}, last = N[N.length - 1]; if (last && last.t === 'ch' && !last.end) { last.L.push(o); continue; } n = {t: 'ch', L: [o]}; }
    else if (ln[0] === '!') n = {t: 'eff', x: ln.slice(1).trim()};
    else if (ln[0] === '@') { const p = ln.slice(1).split(/\s+/); n = {t: p[0], a: p.slice(1), x: ln.slice(1 + p[0].length).trim()}; }
    else if ((m = ln.match(/^([a-z]+)([+\-!~*=])?\s+(.+)$/)) && (m[1] === 'moi' || m[1] === 'love' || CAST[m[1]])) n = {t: 'say', k: m[1], mo: m[2] || '', x: m[3]};
    else throw new Error(id + ' : ligne incomprise « ' + ln + ' »');
    if (cond) n.if = cond; N.push(n);
  }
  return SPARSE[id] = {N, L};
}
// l'enseigne qu'on voit dans le décor : celle du joueur, ou celle de Baron
const sgSign = (k, v) => k === 'camion' ? (S.story.truck || 'LE CAMION').toUpperCase() : k === 'resto' ? (v === 'baron' ? 'NOBLESSE BURGER' : (S.story.rest || 'LA TABLE 1').toUpperCase()) : v || undefined;
const sgPour = () => sum(VOTES.filter(v => S.story.f[v[3]]), v => v[2]);
// ---------- Valeurs, conditions, effets ----------
const VNAME = {daron: 'Le daron', sami: 'Sami', jacky: 'Jacky', lila: 'Lila', perrin: 'Madame Perrin', mario: 'Tonton Mario', bruno: 'Bruno', paul: 'Monsieur Paul', moussa: 'Moussa', love: '', droit: 'Droiture'};
const sgU = () => S.co && S.co.units.length ? S.co.units[0] : null;
function sgVal(k) {
  const st = S.story; if (k.startsWith('g.')) return st.g[k.slice(2)] || 0; if (k in st.val) return st.val[k]; if (k === 'cash') return S.co ? S.co.cash : S.cash; if (k === 'debt') return st.debt; if (k === 'ch') return st.ch; if (k === 'clues') return st.clue.length; if (k === 'bonbon') return st.bonbon || 0;
  if (/^[ev]_/.test(k)) return st.evd[k] || 0; return st.f[k] || st.clue.includes(k) || st.inv.includes(k) ? 1 : 0;
}
function scCond(c) { return c.split('&').every(x => { const m = x.trim().match(/^(!?)([\w.]+)(?:([<>])(-?\w+))?$/); if (!m) throw new Error('condition illisible : ' + c); let v = sgVal(m[2]); const w = m[4] == null ? 0 : isNaN(+m[4]) ? sgVal(m[4]) : +m[4]; v = m[3] === '>' ? v > w : m[3] === '<' ? v < w : !!v; return m[1] ? !v : v; }); }
// renvoie ce qui doit s'afficher : [[personnage, sens]]
function sgEff(x) {
  const st = S.story, out = []; for (const w of String(x || '').split(/\s+/)) {
    if (!w) continue; let m; if ((m = w.match(/^(-?)f:([\w]+)$/))) { if (m[1]) delete st.f[m[2]]; else st.f[m[2]] = 1; continue; } if ((m = w.match(/^clue:(\w+)$/))) { if (!st.clue.includes(m[1])) st.clue.push(m[1]); continue; }
    m = w.match(/^([a-z]+)([+-])(\d+)$/); if (!m) throw new Error('effet illisible : ' + w); const k = m[1], d = (m[2] === '-' ? -1 : 1) * +m[3], u = sgU();
    if (k === 'cash') { if (S.co) S.co.cash += d; else S.cash = Math.max(0, S.cash + d); out.push(['€', d]); } else if (k === 'debt') { st.debt = Math.max(0, st.debt + d); if (!st.debt) st.due = 0; out.push(['dette', d]); } else if (k === 'dem') { if (u) u.boost = (u.boost || 0) + d / 100; out.push(['clients', d]); } else if (k === 'mor') { if (u) u.morale = clamp(u.morale + d); out.push(['équipe', d]); } else if (k === 'note') { if (u) u.R = clamp(u.R + d / 100, 1, 5); }
    else if (k === 'fame') { if (S.co && S.co.brand) S.co.brand.N = clamp(S.co.brand.N + d, 0, 99); out.push(['notoriété', d]); } else if (k === 'perf') { S.perf = clamp(S.perf + d); out.push(['perf', d]); } else if (k === 'bonbon') st.bonbon = (st.bonbon || 0) + d;
    else if (k in st.val) { st.val[k] = clamp(st.val[k] + d); out.push([k, d]); } else throw new Error('valeur inconnue : ' + k);
  }
  return out;
}
const scTx = t => stG(String(t).replace(/\{nom\}/g, S.name).replace(/\{sur\}/g, S.sur).replace(/\{love\}/g, castN('love')).replace(/\{camion\}/g, S.story.truck || 'le camion').replace(/\{rest\}/g, S.story.rest || 'le resto').replace(/\{voix\}/g, sgPour()).replace(/\{dette\}/g, fmt(S.story.debt)).replace(/\{L:([^{}|]*)\|([^{}|]*)\}/g, (m, a, b) => CAST[loveK()].g === 'f' ? b : a));

// ---------- La lecture, sans affichage (sert aussi aux tests) ----------
let SC = null;
function scOpen(id, cb) { const P = scParse(id); SC = {id, N: P.N, L: P.L, i: 0, bg: ['noir'], who: {}, spk: null, cb, chips: []}; SC.snap = JSON.stringify(S); return SC; }
const scJump = l => { if (l === 'fin') { SC.i = SC.N.length; return; } if (SC.L[l] == null) throw new Error(SC.id + ' : étiquette absente #' + l); SC.i = SC.L[l]; };
// avance jusqu'au prochain moment où il faut attendre le joueur
function scStep() {
  for (let guard = 0; guard < 4000; guard++) {
    const n = SC.N[SC.i++]; if (!n) return {t: 'fin'}; if (n.if && !scCond(n.if)) continue;
    if (n.t === 'say') { SC.spk = n.k; sgMet(n.k); if (!Object.values(SC.who).some(w => w && w.k === n.k)) scPut([n.k], true); for (const p in SC.who) if (SC.who[p] && SC.who[p].k === n.k) SC.who[p].mo = n.mo; return n; }
    if (n.t === 'nar') { SC.spk = null; return n; }
    if (n.t === 'ch') { const L = n.L.filter(o => !o.cond || scCond(o.cond)); if (!L.length) continue; return {t: 'ch', L}; }
    if (n.t === 'go') { scJump(n.n); continue; }
    if (n.t === 'eff') { SC.chips.push(...sgEff(n.x)); continue; }
    if (n.t === 'bg') { const v = n.a.slice(1).filter(x => x !== 'nuit' && x !== 'pluie').join(' '); SC.rain = n.a.includes('pluie'); SC.bg = [n.a[0], n.a.includes('nuit') ? 1 : 0, sgSign(n.a[0], v)]; SC.who = {}; SC.spk = null; continue; }
    if (n.t === 'in') { scPut(n.a); continue; }
    if (n.t === 'out') { for (const p in SC.who) if (SC.who[p] && n.a.includes(SC.who[p].k)) delete SC.who[p]; continue; }
    if (n.t === 'wear') { S.story.wear[n.a[0]] = n.a[1] === 'normal' ? undefined : n.a[1]; continue; }
    if (n.t === 'fx') return n;
    if (['black', 'item', 'clue', 'game', 'card', 'do', 'mur', 'tally'].includes(n.t)) return n;
    if (n.t === 'end') return {t: 'fin'};
    throw new Error(SC.id + ' : commande inconnue @' + n.t);
  }
  throw new Error(SC.id + ' : boucle sans fin');
}
const sgMet = k => { if (k !== 'moi' && !S.story.met.includes(k)) S.story.met.push(k); };
function scPut(L, add) {
  const keep = add ? Object.values(SC.who).filter(Boolean) : [], all = keep.concat(L.map(x => { const m = x.match(/^([a-z]+)([+\-!~*=])?$/); return {k: m[1], mo: m[2] || ''}; }).filter(w => !keep.some(z => z.k === w.k))); if (all.length > 3) all.splice(all.findIndex(w => w.k !== 'moi'), all.length - 3);
  const me1 = all.filter(w => w.k === 'moi'), ot = all.filter(w => w.k !== 'moi'); SC.who = {};
  if (all.length === 1) SC.who.c = all[0]; else if (me1.length) { SC.who.g = me1[0]; SC.who.d = ot[ot.length - 1]; if (ot.length > 1) SC.who.c = ot[0]; } else { SC.who.g = ot[0]; SC.who.d = ot[1]; if (ot[2]) SC.who.c = ot[2]; }
}
function scChoose(o) { const c = sgEff(o.eff); SC.chips.push(...c); if (o.go) scJump(o.go); return c; }

// ---------- L'affichage ----------
const ITEMS = {bonbon: ['🍬', 'Un bonbon au miel', 'Monsieur Paul en a toujours plein les poches.'], tablier: ['👕', 'Le tablier du daron', 'Trop grand. Il sent l’oignon et 1989.'], cle: ['🗝️', 'La clé de « Chez Dany »', 'Elle ouvre la porte, le rideau de fer, et une vieille boîte à biscuits.'], badge: ['🪪', 'Un badge Noblesse Burger', 'Au nom de « Camille Martin ». La photo est floue. Exprès.'], carnet: ['📓', 'Le carnet de 1989', 'Des taches de sauce, deux écritures, et la recette. Entière.'], boite: ['🍪', 'La boîte à biscuits', 'Trois sablés, un bouton, et un papier jauni qui vaut très cher.'], coupe: ['🏆', 'La coupe du festival', 'Elle est lourde, moche, et tu l’adores.'], moto: ['🏍️', 'Une photo de moto', 'Au dos : « Vendue. Jacky. »'], lettre: ['✉️', 'Une lettre', 'L’écriture du daron. Elle penche un peu.']};
const SVOICE = {daron: 150, jacky: 118, sami: 235, lila: 330, mario: 128, bruno: 98, baron: 196, clot: 300, paul: 180, perrin: 385, fatou: 292, moussa: 140, kevin: 225, griffe: 262, anim: 270, hawk: 240, nais: 312, nael: 170, moi: 210, love: 260};
let ST = null;   // l'état de l'écran : texte en cours d'écriture
const scEl = () => gid('scene');
function scPlay(id, cb) { scOpen(id, cb); const el = scEl(); if (!el) return; el.hidden = false; document.body.classList.add('lock'); el.innerHTML = `<div class="sbg" id="sbg"></div><div class="swho" id="swho"></div><div class="stp"><button data-s="son" aria-label="Son">${SON.on ? '🔊' : '🔇'}</button><span id="stag"></span><button data-s="skip" aria-label="Avancer vite">⏩</button></div><div class="stoast" id="stoast"></div><div class="sbot"><div class="schs" id="schs"></div><div class="sbox" id="sbox"></div></div>`; ST = {bg: '', busy: false, skip: false}; scNext(); }
function scDraw() {
  const b = SC.bg.join('|') + (SC.rain ? '|r' : ''); if (ST.bg !== b) { ST.bg = b; const e = gid('sbg'); e.innerHTML = decor(...SC.bg) + (SC.rain ? '<div class="rain"></div><div class="rain b"></div>' : ''); e.classList.toggle('wet', !!SC.rain); e.classList.remove('fd'); void e.offsetWidth; e.classList.add('fd'); }
  const w = SC.who, key = JSON.stringify(w) + SC.spk; if (ST.key === key) return; ST.key = key; const old = ST.pos || {}; ST.pos = {};
  gid('swho').innerHTML = ['c', 'g', 'd'].filter(p => w[p]).map(p => { ST.pos[w[p].k] = p; const big = (CAST[w[p].k === 'love' ? loveK() : w[p].k] || {}).big; return `<div class="sp p${p} ${SC.spk === w[p].k ? 'spk' : SC.spk ? 'dim' : ''} ${old[w[p].k] ? '' : 'new'}"${big ? ` style="--k:${big}"` : ''}>${portrait(w[p].k, w[p].mo)}</div>`; }).join(''); gid('swho').className = 'swho n' + Object.values(w).filter(Boolean).length;
}
function scChips() {
  const L = SC.chips.splice(0); if (!L.length) return; const el = gid('stoast'); if (!el) return; const seen = {};
  for (const [k, d] of L) { if (!d || seen[k]) continue; seen[k] = 1; const e = document.createElement('span'); e.className = (k === 'dette' ? d < 0 : d > 0) ? 'up' : 'dn'; const n = k === 'love' ? castN('love') : VNAME[k]; if (k === '€') e.textContent = (d > 0 ? '+' : '−') + fmt(Math.abs(d)); else if (k === 'dette') e.textContent = 'Dette ' + (d > 0 ? '+' : '−') + fmt(Math.abs(d)); else if (n) { if (k === 'droit') e.textContent = d > 0 ? '😇 Droiture ▲' : '😈 Droiture ▼'; else e.innerHTML = bustFace(k, 26) + `<b>${esc(n)}</b>` + (Math.abs(d) >= 9 ? (d > 0 ? ' s’en souviendra' : ' n’oubliera pas') : d > 0 ? ' apprécie' : ' n’aime pas'); } else e.textContent = cap1(k) + (d > 0 ? ' ▲' : ' ▼'); el.appendChild(e); setTimeout(() => { e.classList.add('out'); setTimeout(() => e.remove(), 400); }, 2600); }
  while (el.children.length > 3) el.firstChild.remove();
}
// quand les choix s'affichent, les personnages montent pour rester visibles
function scLift() { const w = gid('swho'), c = gid('schs'), e = scEl(); if (!w || !c || !e) return; const h = c.innerHTML ? c.offsetHeight + 22 : 0, p = w.querySelector('.sp'), top = p ? p.offsetTop : 0; w.style.transform = h ? `translateY(-${Math.max(0, Math.min(h, top - 56))}px)` : ''; e.classList.toggle('cho', !!h); }
function scSay(n) {
  const x = scTx(n.x), box = gid('sbox'), nm = n.t === 'say'; gid('schs').innerHTML = ''; scLift(); box.className = 'sbox' + (nm ? (n.k === 'moi' ? ' me' : '') : ' nar'); box.innerHTML = (nm ? `<div class="snm">${esc(castN(n.k))}</div>` : '') + '<p id="stx"></p><i class="snx">▼</i>'; const full = nbsp(x), p = gid('stx');
  if (ST.skip) { p.textContent = full; ST.full = null; box.classList.add('ok'); return; }
  ST.full = full; ST.pos1 = 0; clearInterval(ST.tm); const f = SVOICE[n.k === 'love' ? loveK() : n.k] || 0; let c = 0;
  ST.tm = setInterval(() => { if (!ST || ST.full == null) return clearInterval(ST && ST.tm); ST.pos1 = Math.min(full.length, ST.pos1 + 2); p.textContent = full.slice(0, ST.pos1); if (f && SON.on && SON.c && ++c % 3 === 1 && /\S/.test(full[ST.pos1 - 1] || '')) try { sonNote(f * (0.94 + Math.random() * 0.12), 0, 0.045, 0.045, 'triangle'); } catch (e) {} if (ST.pos1 >= full.length) { clearInterval(ST.tm); ST.full = null; box.classList.add('ok'); } }, 26);
}
function scNext() {
  if (!SC) return; let n; try { n = scStep(); } catch (e) { console.error(e); toast('⚠️ ' + e.message); return scClose(); } scDraw(); scChips(); ST.cur = n;
  if (n.t === 'say' || n.t === 'nar') { scSay(n); if (ST.skip) { ST.sk2 = setTimeout(scNext, 30); } return; }
  if (n.t !== 'fx') ST.skip = false;
  if (n.t === 'ch') { const c = gid('schs'); c.innerHTML = n.L.map((o, i) => `<button data-s="ch" data-i="${i}"${o.ic ? ' class="ic"' : ''}>${o.ic ? bustFace(o.ic, 38) : ''}${esc(scTx(o.l))}${o.s ? `<small>${esc(scTx(o.s))}</small>` : ''}</button>`).join(''); typo(c); scLift(); if (!gid('sbox').innerHTML) gid('sbox').className = 'sbox nar vide'; return; }
  if (n.t === 'fx') { const el = scEl(), k = n.a[0]; if (k === 'shake') { gShake(el); sfx('slip'); } else if (k === 'flash') { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); sfx('alarm'); } else sfx(k); return scNext(); }
  if (n.t === 'black') { scOver(`<p class="sblk">${esc(scTx(n.x))}</p>`); return; }
  if (n.t === 'item' || n.t === 'clue') { const I = n.t === 'item' ? ITEMS[n.a[0]] : CLUES[n.a[0]]; if (n.t === 'clue') sgEff('clue:' + n.a[0]); else if (!S.story.inv.includes(n.a[0])) S.story.inv.push(n.a[0]); if (n.a[0] === 'bonbon') S.story.bonbon = (S.story.bonbon || 0) + 1; sfx('top'); scOver(`<div class="sitm">${n.t === 'clue' ? '<small>🕵️ Nouvel indice</small>' : ''}<span>${I[0]}</span><h3>${esc(I[1])}</h3><p>${esc(scTx(I[2]))}</p></div>`); return; }
  if (n.t === 'game') { const [k, th, ok1, ko] = n.a, o = Object.assign({th: +th}, GAMEO[k] || {}); scEl().classList.add('off'); const done = v => { S.story.g[k] = Math.max(v, 0); scEl().classList.remove('off'); scJump(v >= +th ? ok1 : ko); scNext(); }; stGame((GAMEO[k] || {}).g || k, o, done); return; }
  if (n.t === 'do') { const f = SGDO[n.a[0]]; if (f && f(...n.a.slice(1)) === 'wait') return; return scNext(); }
  if (n.t === 'card') { scOver(sgCard(+n.a[0])); return; } if (n.t === 'mur') { scOver(sgMur()); return; } if (n.t === 'tally') { sfx('marteau'); scOver(sgTally()); return; }
  if (n.t === 'fin') scClose();
}
function scOver(h) { const d = document.createElement('div'); d.className = 'sovr'; d.innerHTML = h + '<i class="snx on">touche pour continuer</i>'; scEl().appendChild(d); typo(d); }
function scClose() { const el = scEl(), cb = SC && SC.cb; if (ST) { clearInterval(ST.tm); clearTimeout(ST.sk2); } SC = null; ST = null; if (el) { el.hidden = true; el.innerHTML = ''; el.className = ''; } if (!Q.length && !GM) document.body.classList.remove('lock'); if (cb) cb(); }
{
  const el = gid('scene');
  if (el && el.addEventListener) el.addEventListener('click', e => {
    if (!SC || !ST) return; const b = e.target.closest && e.target.closest('[data-s]'); sonGo();
    if (b) { const k = b.dataset.s; if (k === 'son') { sonSet(!SON.on); b.textContent = SON.on ? '🔊' : '🔇'; return; } if (k === 'skip') { if (ST.cur && (ST.cur.t === 'say' || ST.cur.t === 'nar')) { ST.skip = true; clearInterval(ST.tm); ST.full = null; scNext(); } return; } if (k === 'ch') { if (!ST.cur || ST.cur.t !== 'ch') return; const o = ST.cur.L[+b.dataset.i]; ST.cur = null; sfx('tap'); try { scChoose(o); } catch (x) { console.error(x); } gid('schs').innerHTML = ''; scLift(); scNext(); return; } }
    const ov = el.querySelector('.sovr'); if (ov) { ov.remove(); scNext(); return; } if (!ST.cur || ST.cur.t === 'ch' || ST.cur.t === 'game') return; if (ST.skip) return;
    if (ST.full != null) { clearInterval(ST.tm); const p = gid('stx'); if (p) p.textContent = ST.full; ST.full = null; gid('sbox').classList.add('ok'); return; } scNext();
  });
}
