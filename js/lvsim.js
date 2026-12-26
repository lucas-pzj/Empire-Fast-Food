'use strict';
// ===================== LE RESTO VIVANT, 3/4 : la cuisine tourne, l'équipe bosse, les clients vivent leur vie =====================
const LVS = (() => {
  const {C, WALL} = LVM, A = LVA, {R, E, T, emo, put} = A, rn = (a, b) => a + Math.random() * (b - a), pk = L => L[Math.floor(Math.random() * L.length)], CX = c => (c + 0.5) * C, CY = r => WALL + r * C + 26;
  const MEATN = {grill: [0, 4, 6, 8], frite: [0, 2, 3, 4]}, COOK = [0, 2.5, 2.1, 1.7], FRY = [0, 3.4, 3.1, 2.7];
  const KIDS = ['#ff8fb5', '#7cc7ff', '#ffd35a', '#8ff0c4'], LEGS = ['#3a3f55', '#2b2b2b', '#5a4632', '#44566b', '#7a6a52'];
  let NID = 1;
  // ---------- Création. o : {W, brand, menu, staff, load, mode, regs, spots, patK, arr, nPlan...} ----------
  function make(o) {
    const W = o.W, B = k => (o.brk || {})[k] ? 1 : 0, gl = W.by.grill.l || 1, fl = W.by.frite.l || 1;
    const Z = {W, o, t: 0, E: [], C: [], O: [], FX: [], CAR: [], SP: [], TB: {}, Q: [], WQ: [], on: 1, boost: 0, slow: 1, arr: 0, nO: 1, res: {}, load: o.load, mode: o.mode || 'vit', dark: 0, freeze: 0, patK: o.patK || 1, wantD: o.wantD || 1,
      gr: {n: MEATN.grill[gl], sl: Array(MEATN.grill[gl]).fill(null), ok: [], raw: 8, k: 1 / COOK[gl], brk: B('grill')}, fr: {n: MEATN.frite[fl], bk: Array(MEATN.frite[fl]).fill(null), raw: 6, hot: 0, k: 1 / FRY[fl], brk: B('frite')},
      mo: {q: [], meat: [], veg: 12, done: [], cu: {}}, ps: {b: [], f: 0}, ic: {brk: B('glace')}, ti: {brk: B('caisse')}, co: {brk: B('froid')}, door: 0, fdoor: 0,
      n: {in: 0, ok: 0, lost: 0, cash: 0, star: 0, stars: 0, wait: 0, burn: 0, perf: 0}, log: [], ev: {}};
    for (const i of W.items) if (i.k === 'table') Z.TB[i.id] = {i, seats: LVM.seats(W, i), by: null, dirty: 0, food: null}; else if (i.k === 'borne') Z.Q.push({b: i, q: []});
    Z.line = LVM.queue(W); Z.line.q = []; Z.fl = Z.mode === 'day' ? clamp((LVM.fluid(W).v - 60) / 100, -0.45, 0.4) : 0; Z.kk = (1 + 0.24 * Z.fl) * (Z.mode === 'day' ? {truck: 1, snack: 1.04, resto: 1.3, drive: 1.26, flagship: 1.42}[W.kind] || 1 : 1);
    Z.wz = []; for (let y = W.sr; y <= Math.min(W.er, W.sr + 2); y++) for (let x = 0; x < W.cols; x++) if (LVM.free(W, x, y, 'c') && x !== W.by.caisse.x && !(W.wcD && x === W.K.wc) && x !== W.K.gate && !Z.Q.some(q => q.b.x === x && y === q.b.y + 1) && !(y === W.sr && x >= W.by.passe.x && x < W.by.passe.x + W.by.passe.w)) Z.wz.push([x, y, Math.abs(x - W.by.passe.x - 0.5) + (y - W.sr) * 0.8 + ((x + y) % 2) * 2.1]); Z.wz.sort((a, b) => a[2] - b[2]);
    (o.staff || []).forEach((s, i) => addE(Z, s, i)); for (const s of o.spots || []) addSpot(Z, s);
    if (o.brand && o.brand.masc) mlInit(Z); return Z;
  }
  function addE(Z, s, i) {
    const W = Z.W, k = s.post, it = {grill: 'grill', frites: 'frite', montage: 'montage', caisse: 'caisse'}[k]; let c = null, a = it && LVM.acc(W, it)[0]; if (a) c = [a[0], a[1]]; else if (k === 'drive') c = [W.cols - 1, W.cr - 1]; else if (k === 'salle') c = [W.K.gate, W.sr]; else if (s.me && W.kind !== 'truck') c = [W.K.gate, W.cr]; else c = [Math.min(W.cols - 1, 2 + i % 4), W.kind === 'truck' ? 1 : W.cr - 1];
    const b = Z.o.brand, e = {id: s.id, p: s.p, me: !!s.me, post: k, sk: s.sk || (() => 44), x: CX(c[0]), y: CY(c[1]), c, d: 'd', ph: rn(0, 6), z: rn(0, 9), top: s.top || b.c1, cap: s.nocap ? null : b.uni ? (b.uni.hat === 'std' ? b.uni.hc : null) : b.c1, u: b.uni && !s.me && !s.tie ? b.uni : null, apron: s.tie ? null : b.c2, tie: s.tie || null, leg: '#2f3344', skin: faceBits(s.p).sk, nrj: s.p.nrj == null ? 70 : s.p.nrj, mood: s.p.mood == null ? 60 : s.p.mood, idle: 0, job: null, path: null, it: null, cmd: []};
    Z.E.push(e); return e;
  }
  const eff = (Z, e, k) => { const v = e.me ? 62 : e.sk(k); return (0.6 + v / 100 * 0.78) * (0.72 + 0.28 * clamp(e.nrj) / 100) * (0.9 + 0.14 * clamp(e.mood) / 100) * (Z.boost > 0 ? 1.5 : 1) * (e.slow > 0 ? 0.55 : 1) * Z.kk; };

  // ---------- Se déplacer ----------
  function goto(Z, m, cell, end, who) { const p = LVM.path(Z.W, m.c, cell, who || 'e'); m.path = p ? p.slice(1).map(q => [CX(q[0]), CY(q[1]), q]) : [[CX(cell[0]), CY(cell[1]), cell]]; if (end) { if (m.path.length) m.path[m.path.length - 1] = [end[0], end[1], cell]; else m.path.push([end[0], end[1], cell]); } }
  function walk(m, sp, dt) {
    if (!m.path || !m.path.length) { m.mv = 0; return true; } let q = m.path[0], dx = q[0] - m.x, dy = q[1] - m.y, d = Math.hypot(dx, dy), go = sp * dt;
    while (d <= go) { m.x = q[0]; m.y = q[1]; if (q[2]) m.c = q[2]; go -= d; m.path.shift(); if (!m.path.length) { m.mv = 0; return true; } q = m.path[0]; dx = q[0] - m.x; dy = q[1] - m.y; d = Math.hypot(dx, dy); }
    m.x += dx / d * go; m.y += dy / d * go; m.mv = 1; m.ph += sp * dt * 0.13; if (Math.abs(dx) > Math.abs(dy) * 1.15) m.d = dx > 0 ? 'r' : 'l'; else if (Math.abs(dy) > 2) m.d = dy > 0 ? 'd' : 'u'; return false;
  }
  // l'endroit où se tenir pour une machine, au plus court
  function spot(Z, m, id) { let best = null; for (const a of LVM.acc(Z.W, id)) { const p = LVM.path(Z.W, m.c, a, 'e'); if (!p) continue; const d = p.d + (a[2] === 's' && id !== 'froid' && id !== 'plonge' && id !== 'stock' ? 0.7 : 0); if (!best || d < best.d) best = {a, d}; } if (!best) return null; const [x, y, s] = best.a, i = Z.W.by[id]; if (id === 'froid') return {c: [x, y], e: [x ? 58 : 34, WALL + 14], f: 'u', d: best.d}; return {c: [x, y], e: [CX(x), s === 'n' ? WALL + i.y * C - 3 : WALL + (i.y + i.h) * C + 15], f: s === 'n' ? 'd' : 'u', d: best.d}; }
  const cellSpot = (Z, c, f) => ({c, e: [CX(c[0]), CY(c[1])], f});

  // ---------- Le travail : une liste d'étapes {où, durée, pose, effet} ----------
  const need = Z => Z.mo.q.length - Z.mo.meat.length - Z.gr.ok.length - Z.gr.sl.filter(Boolean).length - (Z.car || 0), needF = Z => sum(Z.O.filter(o => o.st === 'wait'), o => o.f - o.fd);
  const step1 = (at, dur, fn, o) => Object.assign({at, dur, fn}, o || {});
  const mkB = (Z, k) => { let q = null; const M = Z.mo; return step1('montage', 1, () => { delete M.cu[k]; if (!q) return false; const j = M.q.indexOf(q); if (j >= 0) M.q.splice(j, 1); M.meat.shift(); M.veg--; q.w = 0; M.done.push(q); }, {pose: 'work', st: () => { q = M.q.find(z => !z.w); if (!q || !M.meat.length) return false; q.w = 1; M.cu[k] = {q, t: 0}; }, ab: () => { if (q) q.w = 0; delete M.cu[k]; }, cu: k, len: () => 0.5 + 0.085 * (q && q.r ? 2 + (q.r.ext || []).length : 3)}); };
  // la voiture à la fenêtre : la seule qu'on peut servir
  const win = Z => Z.CAR.find(c => c.st !== 'out');
  function jobsFor(Z, e) {
    const W = Z.W, G = Z.gr, F = Z.fr, M = Z.mo, L = [], r = Z.res, vit = Z.mode === 'vit', free = k => !r[k] || r[k] === e.id, add = (post, p, key, steps) => { if (free(key)) L.push({post, p, key, steps}); };
    if (!G.brk && free('grill')) {
      const ready = G.sl.findIndex(s => s && s.f && s.t >= 1), fl = G.sl.findIndex(s => s && !s.f && s.t >= 1), n = need(Z), emp = G.sl.indexOf(null);
      if (ready >= 0) add('grill', 9, 'grill', [step1('grill', 0.26, () => { const s = G.sl[ready]; G.sl[ready] = null; if (!s) return; if (s.t > 2.1) { Z.n.burn++; fx(Z, 'smoke', e.x, e.y - 40); } else if (G.ok.length < 10) G.ok.push(s.r); }, {pose: 'work'})]);
      else if (fl >= 0) add('grill', 8.5, 'grill', [step1('grill', 0.24, () => { const s = G.sl[fl]; if (s && !s.f) { s.f = 1; s.t = 0; } }, {pose: 'work'})]);
      else if ((n > 0 || (n > -2 && M.q.length > 0 && G.ok.length < 2)) && emp >= 0 && G.raw > 0) add('grill', 7, 'grill', [step1('grill', 0.26, () => { const j = G.sl.indexOf(null); if (j >= 0 && G.raw > 0) { G.raw--; G.sl[j] = {t: 0, f: 0, r: (M.q[G.ok.length + M.meat.length] || M.q[0] || {}).r}; snd(Z, 'sizz', 0.3); } }, {pose: 'work'})]);
      if (G.raw <= 1 && (n > 0 || G.raw === 0)) add('grill', G.raw === 0 ? 8.2 : 6.6, 'graw', [step1('froid', 0.5, () => { e.it = 'box'; Z.fdoor = 0.6; }, {pose: 'work'}), step1('grill', 0.3, () => { e.it = null; G.raw += 8; }, {pose: 'work'})]);
    }
    if (!free('montage') && free('montage2') && M.meat.length > sum(M.q, q => q.w ? 1 : 0) && M.q.filter(q => !q.w).length >= 3 && M.veg > 0) add('montage', 6.8, 'montage2', [mkB(Z, 'b')]);
    if (free('montage')) {
      if (M.meat.length > sum(M.q, q => q.w ? 1 : 0) && M.q.some(q => !q.w) && M.veg > 0) add('montage', 7, 'montage', [mkB(Z, 'a')]);
      else if (!M.meat.length && G.ok.length && M.q.length) add('montage', 8, 'montage', [step1('grill', 0.28, () => { const k = Math.min(6, G.ok.length, Math.max(1, M.q.length)); if (!k) return false; e.it = 'meat'; e.hold = G.ok.splice(0, k); Z.car = (Z.car || 0) + k; }), step1('montage', 0.2, () => { e.it = null; M.meat.push(...(e.hold || [])); Z.car -= (e.hold || []).length; e.hold = null; })]);
      if (M.done.length && (M.done.length >= 3 || (M.done.length && (!M.meat.length || !M.q.some(q => !q.w))))) add('montage', 7.6, 'mpass', [step1('montage', 0.16, () => { const k = M.done.splice(0, 5); if (!k.length) return false; e.hold = k; e.it = 'burger'; }), step1('passe', 0.22, () => { for (const q of e.hold || []) dropB(Z, q); e.hold = null; e.it = null; })]);
      if (M.veg <= 1 && !Z.noveg) add('montage', M.veg ? 6.2 : 8.1, 'mveg', [step1(W.by.stock ? 'stock' : 'froid', 0.5, () => { e.it = 'veg'; }, {pose: 'work'}), step1('montage', 0.3, () => { e.it = null; M.veg += 12; }, {pose: 'work'})]);
    }
    if (!F.brk && free('frite')) {
      const li = F.bk.findIndex(b => b && b.t >= 1), nf = needF(Z), inB = F.bk.filter(Boolean).length * 4, wt = nf - Z.ps.f;
      if (li >= 0) add('frites', 9, 'frite', [step1('frite', 0.3, () => { const b = F.bk[li]; F.bk[li] = null; if (!b) return; if (b.t > 2.2) { Z.n.burn++; fx(Z, 'smoke', e.x, e.y - 40); } else F.hot = Math.min(12, F.hot + 4); }, {pose: 'work'})]);
      else if (wt - F.hot - inB > -2 && nf > 0 && F.bk.includes(null) && F.raw > 0) add('frites', 7.2, 'frite', [step1('frite', 0.3, () => { const j = F.bk.indexOf(null); if (j >= 0) { F.raw--; F.bk[j] = {t: 0}; snd(Z, 'sizz', 0.3); } }, {pose: 'work'})]);
      if (F.hot > 0 && wt > 0) add('frites', 7.8, 'fpass', [step1('frite', 0.16 * Math.min(5, F.hot, wt), () => { const k = Math.min(5, F.hot, Math.max(1, needF(Z) - Z.ps.f)); if (!k) return false; F.hot -= k; e.hold = k; e.it = 'fries'; }, {pose: 'work'}), step1('passe', 0.2, () => { Z.ps.f += e.hold || 0; e.hold = null; e.it = null; })]);
      if (F.raw <= 1) add('frites', F.raw ? 5.8 : 8.1, 'fraw', [step1('froid', 0.5, () => { e.it = 'box'; Z.fdoor = 0.6; }, {pose: 'work'}), step1('frite', 0.3, () => { e.it = null; F.raw += 6; }, {pose: 'work'})]);
    }
    { const c = Z.line.q[0]; if (c && c.st === 'ask' && !c.asked && !Z.ti.brk) add('caisse', 8 + (c.pat < 0.4 ? 0.8 : 0), 'caisse', [step1('caisse', 1 + 0.22 * c.n, () => { order(Z, c, 'till'); snd(Z, 'cash', 0.35); }, {pose: 'work', st: () => { if (Z.line.q[0] !== c || c.asked) return false; c.asked = 1; c.talk = 1; }, ab: () => { c.asked = 0; c.talk = 0; }})]); }
    for (const o of Z.O) { if (o.st !== 'wait' || o.bd < o.b.length || Z.ps.f < o.f || r['o' + o.id]) continue; const drv = o.src === 'drive'; if (drv && o.c !== win(Z)) continue; const S1 = [step1('passe', 0.16 * (o.b.length + o.f), () => { if (Z.ps.f < o.f || o.st !== 'wait') return false; Z.ps.f -= o.f; o.fd = o.f; Z.ps.b = Z.ps.b.filter(q => q.o !== o); o.st = 'tray'; e.it = drv ? 'bag' : 'tray'; e.hold = o; })]; if (o.d) S1.push(step1('boisson', 0.36 * o.d, () => { o.dd = o.d; }, {pose: 'work'})); if (o.g && W.by.glace && !Z.ic.brk) S1.push(step1('glace', 0.5 * o.g, () => { o.gd = o.g; }, {pose: 'work'})); S1.push(drv ? {at: 'win', dur: 0.3, fn: () => { e.it = null; e.hold = null; give(Z, o, e); }} : step1('passe', 0.12, () => { e.it = null; e.hold = null; give(Z, o, e); })); add(drv ? 'drive' : 'caisse', 8.6 + Math.min(1, (Z.t - o.t0) / 30), 'o' + o.id, S1); break; }
    { const c = Z.CAR.find(q => q.st === 'ask' && !q.asked); if (c) add('drive', 8.2, 'drive', [{at: 'win', dur: 1.15 + 0.2 * c.n, pose: 'work', st: () => { if (c.asked) return false; c.asked = 1; c.talk = 1; }, ab: () => { c.asked = 0; c.talk = 0; }, fn: () => order(Z, c, 'drive')}]); }
    if (!vit || e.post === 'salle') { for (const id in Z.TB) { const t = Z.TB[id]; if (t.dirty && !t.by) { add('salle', 7, 't' + id, [step1(id, 1.15, () => { t.dirty = 0; fx(Z, 'spark', CX(t.i.x + 1), WALL + t.i.y * C); }, {pose: 'work', it: 'cloth'})]); break; } }
      const s = Z.SP.find(q => !r['s' + q.id] && !(vit && q.n)); if (s) add('salle', 7.4, 's' + s.id, [{at: s.c, near: [s.x, s.y + 6], dur: 0.9, pose: 'work', it: 'mop', fn: () => unspot(Z, s)}]); }
    return L;
  }
  // chacun tient son poste ; les autres ne filent un coup de main que sur les allers-retours, quand le titulaire est occupé
  const HLP = /^(graw|montage2|mpass|mveg|fpass|fraw|caisse|drive|o\d|t|s\d)/;
  const owns = (Z, e, post) => e.post === post || e.help === post || ((Z.cov || {})[post] || []).includes(e.id);
  function choose(Z, e) {
    const L = jobsFor(Z, e), rush = Z.mode === 'day' && Z.O.length + Z.line.q.length + Z.CAR.length > 1; let best = null;
    for (const j of L) {
      let v = j.p; if (owns(Z, e, j.post)) v += e.post === j.post ? 3 : 2.5;
      else { if (rush && /^[ts]/.test(j.key) && e.idle < 2.5) continue; const ow = Z.E.find(q => q !== e && !q.away && !(q.stop > 0) && (q.me && Z.mode === 'day' ? q.stn === j.post : owns(Z, q, j.post))); if (ow ? !HLP.test(j.key) || !ow.job || ow.job.key === j.key || e.idle < 0.6 : e.idle < 0.25) continue; v -= 1.2; }
      const a = j.steps[0].at, s = typeof a === 'string' && a !== 'win' ? spot(Z, e, a) : null; v -= s ? s.d * 0.13 : 0; if (!best || v > best.v) best = {j, v};
    }
    return best && best.j;
  }
  const place = (Z, e, s) => { const W = Z.W; if (s.at === 'win') return {c: [W.cols - 1, W.cr - 1], e: [W.cols * C - 13, CY(W.cr - 1) - 4], f: 'r'}; if (Array.isArray(s.at)) return {c: s.at, e: s.near || [CX(s.at[0]), CY(s.at[1])], f: 'd'}; return spot(Z, e, s.at); };
  function start(Z, e, j) { e.job = j; e.si = 0; Z.res[j.key] = e.id; nextStep(Z, e); }
  function nextStep(Z, e) { const s = e.job.steps[e.si]; if (!s) return finish(Z, e); const p = place(Z, e, s); if (!p) return abort(Z, e); e.face2 = p.f; e.wt = -1; goto(Z, e, p.c, p.e); }
  function finish(Z, e) { const j = e.job; e.job = null; if (j) e.jobs = (e.jobs || 0) + 1; e.pose = null; e.tool = null; if (j && Z.res[j.key] === e.id) delete Z.res[j.key]; if (j && j.done) j.done(); }
  function abort(Z, e) { const j = e.job; if (j) { const s = j.steps[e.si]; if (s && s.ab && e.wt >= 0) s.ab(); } if (e.hold && e.it === 'meat') { Z.gr.ok.push(...e.hold); Z.car -= e.hold.length; } if (e.hold && e.it === 'burger') Z.mo.done.push(...e.hold); if (e.hold && e.it === 'fries') Z.fr.hot += e.hold; if (e.hold && (e.it === 'tray' || e.it === 'bag')) { const o = e.hold; o.st = 'wait'; o.fd = 0; Z.ps.f += o.f; for (const r of o.b) Z.ps.b.push({o, r}); } e.hold = null; e.it = null; finish(Z, e); }
  function stepE(Z, e, dt) {
    if (e.away) return; if (e.sayT > 0) { e.sayT -= dt; if (e.sayT <= 0) e.say = null; } if (e.stop > 0) { e.stop -= dt; e.mv = 0; e.pose = e.stopP || null; if (e.stop <= 0) e.pose = null; return; } if (e.slow > 0) e.slow -= dt;
    const sp = 138 * (1 + 0.3 * Z.fl) * (e.me ? 1.35 : 0.86 + 0.26 * (e.sk(e.post) || 44) / 100) * (Z.boost > 0 ? 1.4 : 1) * (e.slow > 0 ? 0.6 : 1) * (0.86 + 0.14 * clamp(e.nrj) / 100);
    if (e.job) {
      const s = e.job.steps[e.si]; if (!walk(e, sp, dt)) { e.pose = null; return; }
      if (e.wt < 0) { e.d = e.face2 || e.d; if (s.st && s.st() === false) return abort(Z, e); e.wt = 0; e.pose = s.pose || null; e.tool = s.it || null; }
      const du = s.len ? s.len() : s.dur; e.wt += dt * eff(Z, e, e.job.post); if (s.cu && Z.mo.cu[s.cu]) Z.mo.cu[s.cu].t = clamp(e.wt / du, 0, 1); e.pr = du > 0.8 && !s.cu ? e.wt / du : 0;
      if (e.wt >= du) { e.pr = 0; e.tool = null; if (s.fn && s.fn() === false) return abort(Z, e); e.si++; if (!e.job) return; nextStep(Z, e); } return;
    }
    if (!walk(e, sp, dt)) return; e.pose = null;
    if (e.me) { if (e.cmd.length) { const j = e.cmd.shift(); if (!j.ok || j.ok()) start(Z, e, j); return; } if (e.stn) { e.d = e.sface || 'd'; return; } if (Z.mode === 'day') { e.idle += dt; return; } }
    const j = choose(Z, e); if (j) { e.idle = 0; start(Z, e, j); return; }
    e.idle += dt; if (e.idle > 1.2 && !e.hm) { e.hm = 1; const h = home(Z, e); if (h) { goto(Z, e, h.c, h.e); e.face2 = h.f; } } else if (e.idle > 1.2 && !e.mv) e.d = e.face2 || 'd'; if (e.idle > 6 && Math.random() < dt * 0.12) { e.hm = 0; e.idle = 1; if (Math.random() < 0.4) { e.pose = 'phone'; e.stop = 2; e.stopP = 'phone'; } }
  }
  function home(Z, e) { const id = {grill: 'grill', frites: 'frite', montage: 'montage', caisse: 'caisse'}[e.post]; if (id && !(Z.res[id] && Z.res[id] !== e.id)) return spot(Z, e, id); if (e.post === 'drive') return place(Z, e, {at: 'win'}); if (e.post === 'salle') return cellSpot(Z, pk([[Z.W.K.gate, Z.W.sr], [Z.W.K.gate, Z.W.sr + 1], ...Z.wz.slice(4, 9)]), 'd'); return null; }

  // ---------- Commandes ----------
  function dropB(Z, q) { if (!Z.O.includes(q.o)) { const o = Z.O.find(z => z.st === 'wait' && Z.mo.q.some(w => w.o === z && !w.w)); if (!o) { Z.n.burn++; return; } const i = Z.mo.q.findIndex(w => w.o === o && !w.w); Z.mo.q.splice(i, 1); q = {o, r: q.r}; } Z.ps.b.push(q); q.o.bd++; }
  function pickR(Z) { const m = Z.o.menu; if (!m || !m.length) return null; let v = Math.random() * sum(m, r => r.w || 1); for (const r of m) { v -= r.w || 1; if (v <= 0) return r; } return m[0]; }
  function order(Z, c, src, w) {
    const b = w && w.b && w.b.length ? w.b : Array.from({length: c.n > 2 ? c.n - 1 : c.n}, () => pickR(Z)), o = {id: NID++, no: Z.nO++, b, bd: 0, f: w ? w.f : Math.max(1, c.n - (Math.random() < 0.3 ? 1 : 0)), fd: 0, d: w ? w.d : Math.max(c.n > 1 ? 1 : 0, Math.round(c.n * (Math.random() < 0.85 ? 1 : 0) * Z.wantD)), dd: 0, g: Z.W.by.glace && !Z.ic.brk && Math.random() < 0.22 ? 1 : 0, gd: 0, c, t0: Z.t, st: 'wait', src};
    if (o.d > 4) o.d = 4; Z.O.push(o); for (const r of b) Z.mo.q.push({o, r}); c.o = o; c.talk = 0; c.pat = Math.min(1, c.pat + 0.16); Z.ev.order && Z.ev.order(o);
    if (src === 'till') { Z.line.q.shift(); toWait(Z, c); } else if (src === 'borne') toWait(Z, c); else c.st = 'wait'; return o;
  }
  function toWait(Z, c) { c.st = 'wait'; const used = Z.C.filter(q => q !== c && q.st === 'wait' && q.wi != null).map(q => q.wi); let i = 0; while (used.includes(i)) i++; c.wi = i; const w = Z.wz[i % Math.max(1, Z.wz.length)] || [Z.W.by.passe.x, Z.W.sr]; goto(Z, c, [w[0], w[1]], [CX(w[0]) + rn(-7, 7) + (i >= Z.wz.length ? 10 : 0), CY(w[1]) + rn(-5, 6)], 'c'); }
  function give(Z, o, e) {
    o.st = 'ok'; const c = o.c; Z.O.splice(Z.O.indexOf(o), 1); if (c.gone) { Z.n.burn++; return; } snd(Z, 'bip', 0.25); const w = Z.t - c.t0; Z.n.wait += w; c.srv = w; const tk = Z.o.tick || 11, v = c.n * tk * rn(0.85, 1.15); Z.n.cash += v; Z.n.ok += c.n; fx(Z, 'txt', c.x, c.y - 56, '+' + Math.round(v) + ' €', '#1f8a4c');
    if (o.src === 'drive') { c.st = 'out'; rate(Z, c); return; }
    c.st = 'pick'; c.wi = null; const px = Z.W.by.passe.x + (Z.W.by.passe.w > 1 ? Math.floor(rn(0, 2)) : 0); goto(Z, c, [px, Z.W.sr], [CX(px), WALL + Z.W.sr * C + 17], 'c');
  }
  function rate(Z, c) { const q = (Z.o.Q || 55) / 100, s = clamp(1.6 + c.pat * 1.3 + clamp(1.15 - (c.srv || 18) / 26, 0, 1) * 1.7 + q * 1.4 - Math.min(1.2, Z.SP.length * 0.13) + (c.bonus || 0) + rn(-0.35, 0.35), 1, 5); c.star = s; Z.n.star += s * c.n; Z.n.stars += c.n; Z.ev.rate && Z.ev.rate(c, s); return s; }

  // ---------- Les clients ----------
  function cust(Z, o) {
    o = o || {}; const id = 'k' + NID++, h = hsh(id + Math.random()), [g, em] = CUSTE[h % CUSTE.length], n = o.n || (Math.random() < 0.52 ? 1 : Math.random() < 0.62 ? 2 : Math.random() < 0.7 ? 3 : 4), W = Z.W;
    const mk = (i, kid) => { const q = hsh(id + i), [g2, e2] = CUSTE[q % CUSTE.length]; return {p: {id: id + i, n: 'Client', g: g2, e: e2, age: kid ? 9 : 17 + q % 52, mood: 66, nrj: 80}, s: kid ? 0.76 : 0.96 + (q >>> 4) % 9 / 100, top: kid ? KIDS[q % 4] : TOPS[(q >>> 5) % TOPS.length], leg: LEGS[(q >>> 9) % LEGS.length], bag: (q >>> 12) % 4 === 0 ? TOPS[(q >>> 14) % TOPS.length] : null}; };
    const kids = n >= 3 && !o.adult, c = Object.assign({id, n, m: Array.from({length: n}, (_, i) => mk(i, kids && i >= 2 || o.kids && i > 0)), st: 'in', pat: 1, pk: rn(0.85, 1.2), t0: Z.t, ph: 0, z: rn(0, 9), d: 'u', go: rn(0.92, 1.12)}, o); c.n = c.m.length; if (o.p) Object.assign(c.m[0], {p: o.p, s: 1, bag: null}, o.look || {}); if (o.dress) dress(c, o.dress); for (const m of c.m) m.skin = faceBits(m.p).sk;
    const L = Math.random() < 0.5 ? -1 : W.cols; if (W.kind === 'truck') { c.c = [L < 0 ? 0 : W.cols - 1, W.er]; c.x = L < 0 ? -24 : W.w + 20; c.y = CY(W.er); } else { c.c = [clamp(L, 0, W.cols - 1), W.fr + 1]; c.x = L < 0 ? -24 : W.cols * C + 24; c.y = CY(W.fr + 1); } c.tr = Array.from({length: 40}, () => [c.x, c.y, 'u', 0]);
    Z.C.push(c); if (!c.vis) { Z.n.in += c.n; join(Z, c); } return c;
  }
  // la tenue du jour : maillots, chapeaux, déguisements
  function dress(c, t) { const H1 = t.foot ? (Math.random() < 0.72 ? '#1f4fbf' : '#c8201c') : null; c.m.forEach((m, i) => { if (H1) { m.top = H1; m.bag = null; } if (t.hats && Math.random() < (t.foot ? 0.3 : 0.5)) m.hat = pk(t.hats); if (t.k === 'marathon' && i === 0) { m.top = pk(['#ff7a3d', '#46d07f', '#ff5aa5']); m.leg = '#1f1a1a'; m.bag = null; } if (t.k === 'canicule' && Math.random() < 0.35) m.hat = '🕶️'; if (t.k === 'noel' && Math.random() < 0.35) m.hat = '🎅'; }); }
  function join(Z, c) {
    let b = null; for (const q of Z.Q) if (q.q.length < 3 && (!b || q.q.length < b.q.length)) b = q; const lw = Z.line.q.length * 1.3 + (Z.ti.brk ? 8 : 0); if (b && !c.till && (b.q.length * 2 + 0.4 < lw || Math.random() < 0.3)) { c.bo = b; b.q.push(c); c.st = 'bq'; bpos(Z, c); return; }
    Z.line.q.push(c); c.st = 'q'; qpos(Z, c);
  }
  function qpos(Z, c) { const i = Z.line.q.indexOf(c), L = Z.line, p = L[Math.min(i, L.length - 1)] || L[0], ex = i >= L.length ? (i - L.length + 1) * 12 : 0; c.qi = i; goto(Z, c, p, [CX(p[0]) - ex, i === 0 ? WALL + Z.W.sr * C + 19 : CY(p[1])], 'c'); }
  function bpos(Z, c) { const q = c.bo, i = q.q.indexOf(c), x = q.b.x, y = Math.min(Z.W.er, q.b.y + 1 + i); c.qi = i; const ok = LVM.free(Z.W, x, y, 'c') ? [x, y] : [x, q.b.y + 1]; goto(Z, c, ok, [CX(x) + (ok[1] === y ? 0 : i * 13), i ? CY(ok[1]) + 4 : WALL + (q.b.y + 1) * C + 15], 'c'); }
  function leave(Z, c, mad) {
    c.gone = 1; c.st = mad === 2 ? 'flee' : 'out'; for (const L of [Z.line.q, ...Z.Q.map(q => q.q)]) { const i = L.indexOf(c); if (i >= 0) L.splice(i, 1); } for (const id in Z.TB) if (Z.TB[id].by === c) { Z.TB[id].by = null; }
    if (c.o && c.o.st !== 'ok') { const o = c.o; Z.mo.q = Z.mo.q.filter(q => q.o !== o); Z.ps.b = Z.ps.b.filter(q => q.o !== o); if (o.st === 'wait') { Z.O.splice(Z.O.indexOf(o), 1); } }
    const W = Z.W, k = c.x > W.w / 2 ? W.cols - 1 : 0; goto(Z, c, W.kind === 'truck' ? [k, W.er] : [k, W.fr + 1], null, 'c'); c.path.push([k ? W.cols * C + 30 : -30, CY(W.kind === 'truck' ? W.er : W.fr + 1), null]);
  }
  function sit(Z, c) { const L = Object.values(Z.TB).filter(t => !t.by && t.seats.length >= c.n && !t.dirty); const D = Object.values(Z.TB).filter(t => !t.by && t.seats.length >= c.n); const t = L.length ? pk(L) : D.length && Math.random() < 0.6 ? pk(D) : null; if (!t || c.away || Math.random() < 0.16) return false; t.by = c; c.tb = t; c.st = 'gos'; if (t.dirty) { c.pat = Math.max(0.05, c.pat - 0.2); c.bonus = (c.bonus || 0) - 0.5; } goto(Z, c, t.seats[0].at, null, 'c'); return true; }
  function stepC(Z, c, dt) {
    const vit = Z.mode === 'vit', wait = ['q', 'ask', 'bq', 'bo', 'wait'].includes(c.st); if (c.sayT > 0) { c.sayT -= dt; if (c.sayT <= 0) c.say = null; } if (c.stop > 0) { c.stop -= dt; c.mv = 0; return; }
    if (wait && !c.calm) { c.pat -= dt / (35 * c.pk * Z.patK) * (c.talk ? 0.2 : 1) * (vit ? 0.12 : 1); if (c.pat <= 0) { c.pat = 0; if (!vit && !c.vip) { Z.n.lost += c.n; Z.n.star += c.n; Z.n.stars += c.n; c.say = '😡'; c.sayT = 2; fx(Z, 'txt', c.x, c.y - 56, '−' + c.n, '#d8352a'); Z.ev.lost && Z.ev.lost(c); leave(Z, c, 1); return; } } }
    const sp = (c.st === 'flee' ? 190 : (vit ? 64 : 88) * c.go), arr = walk(c, sp, dt); if (c.mv) { c.tr.unshift([c.x, c.y, c.d, c.ph]); c.tr.pop(); }
    if (!arr) return;
    if (c.st === 'q') { c.d = 'u'; const i = Z.line.q.indexOf(c); if (i !== c.qi) qpos(Z, c); else if (i === 0) c.st = 'ask'; }
    else if (c.st === 'bq') { c.d = 'u'; const i = c.bo.q.indexOf(c); if (i !== c.qi) bpos(Z, c); else if (i === 0) { c.st = 'bo'; c.bt = 2.4 + 0.5 * c.n; } }
    else if (c.st === 'bo') { c.bt -= dt; c.pose = 'work'; if (c.bt <= 0) { c.pose = null; c.bo.q.shift(); order(Z, c, 'borne'); } }
    else if (c.st === 'wait') { if (!c.mv) c.d = c.wi % 5 === 3 ? 'd' : 'u'; if (Math.random() < dt * 0.05) c.pose = c.pose ? null : 'phone'; if (c.pose === 'phone') c.d = 'd'; }
    else if (c.st === 'pick') { c.pose = null; c.pk2 = (c.pk2 || 0) + dt; if (c.pk2 > 0.35) { c.tray = 1; rate(Z, c); if (!sit(Z, c)) { c.tray = 0; c.bagd = 1; leave(Z, c); c.gone = 0; c.st = 'out'; } } }
    else if (c.st === 'gos') { c.st = 'eat'; c.et = c.e0 = rn(7, 11) * (vit ? 1.5 : 1); c.tray = 0; c.tb.food = c; }
    else if (c.st === 'eat') { c.et -= dt; if (c.et <= 0) { const t = c.tb; t.food = null; t.by = null; if (Math.random() < (vit ? 0.35 : 0.62)) t.dirty = 1 + Math.floor(Math.random() * 3); const s = c.star || 3; if (s >= 4.3) { c.say = pk(['😋', '❤️', '😍', '👍']); c.sayT = 2; } c.tb = null; const a = t.seats[0].at; c.x = CX(a[0]); c.y = CY(a[1]); c.c = a; for (const q of c.tr) { q[0] = c.x; q[1] = c.y; } leave(Z, c); c.gone = 0; } }
    else if (c.st === 'out' || c.st === 'flee') c.dead = 1; else if (c.vis) c.vis(Z, c, dt);
  }
  // ---------- Le drive ----------
  const carY = i => WALL + 3 * C + 6 + i * 96;
  function addCar(Z, o) { if (!Z.W.lane || Z.CAR.length >= 5) return null; const h = hsh('car' + NID++ + Math.random()), [g, em] = CUSTE[h % CUSTE.length], c = Object.assign({id: 'v' + NID, n: 1 + (h >>> 4) % 3, y: Z.W.h + 60, col: ['#d8402f', '#3b82c4', '#f2b63a', '#5f8f6a', '#8a8f99', '#e8e2d6', '#7a4bd1', '#2f3a4a'][(h >>> 6) % 8], st: 'in', pat: 1, pk: rn(0.9, 1.2), t0: Z.t, car: 1, x: Z.W.cols * C + Z.W.lane / 2 + 1, p: {id: 'v' + h, n: 'Client', g, e: em, age: 20 + h % 40, mood: 60, nrj: 80}}, o || {}); Z.CAR.push(c); Z.n.in += c.n; return c; }
  function stepCar(Z, c, i, dt) { const ty = c.st === 'out' ? -120 : carY(i), sp = c.st === 'out' ? 230 : 170; if (Math.abs(c.y - ty) > 2) { c.y += Math.sign(ty - c.y) * Math.min(Math.abs(ty - c.y), sp * dt); c.mv = 1; } else { c.mv = 0; if (i <= 1 && c.st === 'in') c.st = 'ask'; } if (c.st !== 'out') { c.pat -= dt / (41 * c.pk * Z.patK) * (Z.mode === 'vit' ? 0.1 : 1); if (c.pat <= 0 && Z.mode !== 'vit') { Z.n.lost += c.n; Z.n.star += c.n; Z.n.stars += c.n; fx(Z, 'txt', c.x, c.y - 10, '−' + c.n, '#d8352a'); snd(Z, 'horn', 0.5); if (c.o && c.o.st === 'wait') { const o = c.o; Z.mo.q = Z.mo.q.filter(q => q.o !== o); Z.ps.b = Z.ps.b.filter(q => q.o !== o); Z.O.splice(Z.O.indexOf(o), 1); } c.gone = 1; c.st = 'out'; } } if (c.y < -100) c.dead = 1; }

  // ---------- Saletés et effets ----------
  function addSpot(Z, o) { const W = Z.W; o = o || {}; let c = o.c; for (let i = 0; !c && i < 40; i++) { const x = Math.floor(rn(0, W.cols)), y = Math.floor(o.z === 'k' ? rn(0, W.cr) : rn(W.sr, W.er + 1)); if (LVM.free(W, x, y, 'e') && !Z.SP.some(s => s.c[0] === x && s.c[1] === y)) c = [x, y]; } if (!c) return null; const s = {id: NID++, c, x: CX(c[0]) + rn(-8, 8), y: WALL + c[1] * C + rn(16, 30), k: o.k == null ? Math.floor(rn(0, 6)) : o.k, i: o.i, n: o.n, big: o.big || 0}; Z.SP.push(s); return s; }
  function unspot(Z, s) { const i = Z.SP.indexOf(s); if (i >= 0) { Z.SP.splice(i, 1); fx(Z, 'spark', s.x, s.y); snd(Z, 'wipe', 0.5); Z.ev.spot && Z.ev.spot(s); } }
  function fx(Z, k, x, y, t, c) { if (Z.FX.length > 60) Z.FX.shift(); Z.FX.push({k, x, y, t, c, a: 0, z: rn(0, 6)}); }
  const snd = (Z, k, p) => { if (Z.mode === 'day' && Math.random() < p) sfx(k); };

  // ---------- Une tranche de temps ----------
  function step(Z, dt) {
    if (!Z.on) return; Z.t += dt; const G = Z.gr, F = Z.fr; if (Z.boost > 0) Z.boost -= dt; if (Z.fdoor > 0) Z.fdoor -= dt; const cold = Z.freeze > 0; if (cold) Z.freeze -= dt;
    if (!G.brk && !cold) for (const s of G.sl) if (s) s.t += dt * G.k * 1.9 * (s.t > 1 ? 0.55 : 1); if (!F.brk && !cold) for (const b of F.bk) if (b) b.t += dt * F.k * (b.t > 1 ? 0.5 : 1);
    // une viande oubliée finit par brûler toute seule
    G.sl.forEach((s, i) => { if (s && s.t > 2.6) { G.sl[i] = null; Z.n.burn++; fx(Z, 'smoke', CX(Z.W.by.grill.x) + i * 8, WALL + Z.W.by.grill.y * C - 20); } }); F.bk.forEach((b, i) => { if (b && b.t > 2.8) { F.bk[i] = null; Z.n.burn++; fx(Z, 'smoke', CX(Z.W.by.frite.x) + i * 10, WALL + Z.W.by.frite.y * C - 20); } });
    for (const e of Z.E) { if (!cold || e.me) stepE(Z, e, dt); if (Z.mode === 'day' && !e.me) e.nrj = clamp(e.nrj - dt * (e.job ? 0.24 : -0.35) * (Z.tire || 1), 3, 100); }
    if (Z.M) mlStep(Z, dt); for (const c of Z.C) stepC(Z, c, dt); Z.C = Z.C.filter(c => !c.dead); let k = 0; for (const c of Z.CAR) { stepCar(Z, c, c.st === 'out' ? 0 : k, dt); if (c.st !== 'out') k++; } Z.CAR = Z.CAR.filter(c => !c.dead);
    if (Z.lam > 0) { Z.arr -= dt * Z.lam; if (Z.arr <= 0) { Z.arr += rn(0.55, 1.45); if (Z.C.length < (Z.max || 16)) { if (Z.W.lane && Math.random() < 0.36 && Z.CAR.filter(c => c.st !== 'out').length < 4) addCar(Z); else cust(Z, Z.mk ? Z.mk(Z) : null); } } }
    for (const f of Z.FX) f.a += dt; Z.FX = Z.FX.filter(f => f.a < (f.k === 'txt' ? 1.3 : f.k === 'smoke' ? 1.5 : 0.8));
  }
  // mise en route : on fait tourner un peu avant de montrer, pour ouvrir sur un resto déjà vivant
  function warm(Z, s) { const m = Z.mode; Z.warm = 1; for (let i = 0; i < s * 12; i++) step(Z, 1 / 12); Z.warm = 0; Z.mode = m; Z.FX = []; }
  return {dropB, make, step, warm, cust, addCar, addSpot, unspot, addE, fx, snd, order, give, leave, join, start, finish, abort, spot, goto, walk, eff, need, needF, step1, cellSpot, CX, CY, rn, pk, carY, rate, sit, win, qpos, bpos};
})();
