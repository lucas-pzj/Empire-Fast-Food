'use strict';
// ===================== LE RESTO VIVANT, 2/4 : le plan (cases, machines, chemins, fluidité) et le décor =====================
const LVM = (() => {
  const {R, E, P, S1, T, emo, dk, lt, mix, spr, put, C} = LVA, WALL = 60;
  // w, h : cases occupées ; z : k cuisine, c comptoir, s salle ; mv : le joueur peut le déplacer
  const IT = {
    grill: {w: 2, h: 1, z: 'k', n: 'Le grill', e: '🔥', H: 23}, frite: {w: 2, h: 1, z: 'k', n: 'Les friteuses', e: '🍟', H: 25}, montage: {w: 2, h: 1, z: 'k', n: 'La table de montage', e: '🍔', H: 23},
    boisson: {w: 1, h: 1, z: 'kc', n: 'Les boissons', e: '🥤', H: 40}, glace: {w: 1, h: 1, z: 'kc', n: 'La machine à glaces', e: '🍦', H: 42}, plonge: {w: 1, h: 1, z: 'k', n: 'La plonge', e: '🧽', H: 23}, stock: {w: 1, h: 1, z: 'k', n: 'L’étagère', e: '📦', H: 20},
    passe: {w: 2, h: 1, z: 'c', n: 'Le passe-plat', e: '🛎️', H: 24}, caisse: {w: 1, h: 1, z: 'c', n: 'La caisse', e: '🧾', H: 24},
    table: {w: 3, h: 1, z: 's', n: 'Une table', e: '🪑', H: 16}, borne: {w: 1, h: 1, z: 's', n: 'Une borne', e: '📱', H: 20}, plante: {w: 1, h: 1, z: 's', n: 'Une plante', e: '🪴', H: 0}, poub: {w: 1, h: 1, z: 's', n: 'La poubelle', e: '🗑️', H: 0}, juke: {w: 1, h: 1, z: 's', n: 'La sono', e: '🎵', H: 20}, jeux: {w: 3, h: 2, z: 's', n: 'L’aire de jeux', e: '🛝', H: 20}
  };
  // cols : largeur ; cr : ligne du comptoir ; er : dernière ligne de salle ; nc : cases de comptoir ; gate : portillon ; wc : colonne de la porte des toilettes
  const KD = {
    truck: {cols: 9, cr: 2, er: 8, nc: 8, gate: 8, wc: -1, door: -1, D: {grill: [0, 2], montage: [2, 2], frite: [4, 2], passe: [6, 2], caisse: [7, 2], boisson: [4, 0], glace: [3, 0], plonge: [7, 0], stock: [6, 0]}, tb: [[0, 5], [0, 7], [3, 8]], bo: [], pl: [], poub: [5, 4]},
    snack: {cols: 7, cr: 4, er: 9, nc: 5, gate: 5, wc: 6, door: 3, D: {grill: [0, 2], montage: [3, 2], frite: [5, 2], passe: [0, 4], boisson: [2, 4], caisse: [3, 4], glace: [3, 0], plonge: [5, 0], stock: [6, 0]}, tb: [[0, 7], [4, 7], [0, 9], [4, 9]], bo: [[4, 5], [2, 5]], pl: [[6, 6]], poub: [6, 8]},
    resto: {cols: 9, cr: 4, er: 11, nc: 6, gate: 6, wc: 8, door: 4, D: {grill: [1, 2], montage: [4, 2], frite: [7, 2], passe: [0, 4], boisson: [2, 4], caisse: [3, 4], glace: [4, 0], plonge: [7, 0], stock: [8, 0]}, tb: [[0, 7], [6, 7], [0, 9], [6, 9], [0, 11], [6, 11]], bo: [[5, 5], [7, 5], [4, 5]], pl: [[5, 11], [3, 11]], poub: [5, 9], juke: [5, 7], jeux: [6, 10]},
    flagship: {cols: 11, cr: 4, er: 13, nc: 8, gate: 8, wc: 10, door: 5, D: {grill: [1, 2], montage: [5, 2], frite: [8, 2], passe: [0, 4], boisson: [2, 4], caisse: [4, 4], glace: [5, 0], plonge: [9, 0], stock: [10, 0]}, tb: [[0, 7], [8, 7], [0, 9], [8, 9], [0, 11], [8, 11], [0, 13], [8, 13]], bo: [[6, 5], [7, 5], [5, 5]], pl: [[7, 13], [3, 13], [10, 6]], poub: [7, 9], juke: [7, 7], jeux: [8, 12]}
  };
  KD.drive = Object.assign({}, KD.resto, {lane: 58});

  // ---------- Construire le plan d'un resto. o : {kind, eq, plan, terr} ----------
  function build(o) {
    const K = KD[o.kind] || KD.resto, eq = o.eq || {}, L = k => eq[k] == null ? 0 : eq[k], W = {kind: o.kind, K, cols: K.cols, cr: K.cr, sr: K.cr + 1, er: K.er, fr: K.er + 1, rows: K.er + 3, items: [], by: {}, lane: K.lane || 0, w: K.cols * C + (K.lane || 0) + (o.kind === 'truck' ? 34 : 0), eq};
    W.h = WALL + (W.rows - (o.kind === 'truck' ? 1 : 0)) * C - 10; W.gate = [K.gate, K.cr]; W.door = K.door < 0 ? null : [K.door, W.fr]; W.wcD = K.wc < 0 ? null : [K.wc, K.cr];
    const L2 = [], add = (id, k, p, w, h) => L2.push({id, k, x: p[0], y: p[1], w: w || IT[k].w, h: h || IT[k].h, l: 1});
    for (const k of ['grill', 'montage', 'frite', 'passe', 'caisse', 'boisson', 'plonge', 'stock']) add(k, k, K.D[k], k === 'passe' && o.kind === 'truck' ? 1 : 0); if (L('glace')) add('glace', 'glace', K.D.glace);
    const nb = o.kind === 'truck' ? 0 : L('caisse') >= 3 ? Math.min(3, K.bo.length) : L('caisse') === 2 ? Math.min(o.kind === 'snack' ? 1 : 2, K.bo.length) : 0; for (let i = 0; i < nb; i++) add('b' + i, 'borne', K.bo[i]);
    const jx = L('jeux') && K.jeux; if (jx) add('jeux', 'jeux', K.jeux); if (L('son') && K.juke) add('juke', 'juke', K.juke); add('poub', 'poub', K.poub); if (L('deco') >= 1 || o.th) K.pl.forEach((p, i) => add('p' + i, 'plante', p));
    K.tb.forEach((p, i) => { if (jx && p[0] === K.jeux[0] && p[1] >= K.jeux[1] - 0 && p[1] <= K.jeux[1] + 1) return; add('t' + i, 'table', p); });
    // d'abord ce que le joueur a placé lui-même, puis le reste là où il reste de la place
    const pl = o.plan || {}; W.bl = grid(W); const order = L2.filter(i => pl[i.id]).concat(L2.filter(i => !pl[i.id]));
    for (const i of order) { const p = pl[i.id]; if (p && fits(W, i, p[0], p[1])) { i.x = p[0]; i.y = p[1]; } else if (!fits(W, i, i.x, i.y)) { const q = near(W, i); if (!q) { if (['table', 'plante', 'juke', 'borne', 'poub'].includes(i.k)) continue; } else { i.x = q[0]; i.y = q[1]; } } W.items.push(i); W.by[i.id] = i; mark(W, i, 1); }
    for (const i of W.items) i.l = ({grill: L('grill'), frite: L('frite'), table: L('tables'), borne: L('caisse'), caisse: L('caisse')})[i.k] || 1;
    W.pc = new Map(); W.flu = null; return W;
  }
  const grid = W => Array.from({length: W.rows + 1}, () => new Uint8Array(W.cols));
  function mark(W, i, v) { for (let y = i.y; y < i.y + i.h; y++) for (let x = i.x; x < i.x + i.w; x++) if (W.bl[y]) W.bl[y][x] = v; }
  // zone d'une case : k cuisine, c comptoir, g portillon, m mur, w toilettes, s salle, v vitrine, d porte, o dehors
  function zone(W, x, y) { if (x < 0 || y < 0 || x >= W.cols || y > W.rows - 1) return ''; if (y < W.cr) return 'k'; if (y === W.cr) return x === W.K.gate ? 'g' : x < W.K.nc ? 'c' : W.K.wc >= 0 && x === W.K.wc ? 'w' : 'm'; if (y <= W.er) return 's'; if (W.kind === 'truck') return 's'; if (y === W.fr) return x === W.K.door ? 'd' : 'v'; return 'o'; }
  // cases à garder libres : porte du frigo, allée des caisses, portillon, porte, toilettes
  function keep(W, x, y) { const K = W.K; if (y === 0 && x <= 1) return true; if (W.kind === 'truck' ? y === 1 : y === W.cr - 1) return true; if (x === K.gate && (y === W.cr + 1 || y === W.cr)) return true; if (K.door >= 0 && x === K.door && y >= W.er) return true; if (K.wc >= 0 && x === K.wc && y === W.sr) return true; return y === W.sr && W.by && ((W.by.caisse && x === W.by.caisse.x) || (W.by.passe && x >= W.by.passe.x && x < W.by.passe.x + W.by.passe.w)); }
  function fits(W, i, x, y) {
    const z = i.k === 'grill' || i.k === 'frite' || i.k === 'montage' ? (W.kind === 'truck' ? 'c' : 'k') : IT[i.k].z;
    for (let b = y; b < y + i.h; b++) for (let a = x; a < x + i.w; a++) { const q = zone(W, a, b); if (!q || !z.includes(q) || W.bl[b][a] || (q !== 'c' && keep(W, a, b)) || (W.kind === 'truck' && b > W.er)) return false; }
    if (z.includes('c') && y === W.cr && x + i.w > W.K.nc) return false; return true;
  }
  function near(W, i) { let best = null; for (let y = 0; y <= W.er; y++) for (let x = 0; x < W.cols; x++) if (fits(W, i, x, y)) { const d = Math.abs(x - i.x) + Math.abs(y - i.y) * 1.2; if (!best || d < best[2]) best = [x, y, d]; } return best; }
  // ---------- Chemins ----------
  const free = (W, x, y, who) => { const z = zone(W, x, y); return !!z && !W.bl[y][x] && (who === 'e' ? 'kgsdo'.includes(z) : 'sdo'.includes(z)); };
  function path(W, a, b, who) {
    const key = who + a[0] + ',' + a[1] + '>' + b[0] + ',' + b[1], c = W.pc.get(key); if (c !== undefined) return c; const N = W.cols, id = (x, y) => y * N + x, D = new Float64Array((W.rows + 1) * N).fill(1e9), Pv = new Int16Array((W.rows + 1) * N).fill(-1), Q0 = [[0, a[0], a[1]]]; D[id(a[0], a[1])] = 0; let ok = false;
    while (Q0.length) { let m = 0; for (let i = 1; i < Q0.length; i++) if (Q0[i][0] < Q0[m][0]) m = i; const [d, x, y] = Q0.splice(m, 1)[0]; if (d > D[id(x, y)]) continue; if (x === b[0] && y === b[1]) { ok = true; break; }
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!dx && !dy) continue; const u = x + dx, v = y + dy; if (!free(W, u, v, who) && !(u === b[0] && v === b[1])) continue; if (dx && dy && (!free(W, x, v, who) || !free(W, u, y, who))) continue; const nd = d + (dx && dy ? 1.414 : 1); if (nd < D[id(u, v)] - 1e-6) { D[id(u, v)] = nd; Pv[id(u, v)] = id(x, y); Q0.push([nd, u, v]); } } }
    let r = null; if (ok) { r = []; let k = id(b[0], b[1]); while (k >= 0) { r.unshift([k % N, (k / N) | 0]); k = Pv[k]; } r.d = D[id(b[0], b[1])]; } W.pc.set(key, r); return r;
  }
  // où se tient-on pour utiliser une machine ? [case x, case y, côté] : n derrière (on voit la tête), s devant
  function acc(W, id) {
    if (id === 'froid') return [[0, 0, 's'], [1, 0, 's']]; const i = W.by[id]; if (!i) return []; const out = [], mid = i.w === 1 ? [0] : i.w === 2 ? [0, 1] : [0, 1, 2];
    if (i.k === 'table' || i.k === 'jeux') { for (const y of [i.y - 1, i.y + i.h]) for (const a of mid) if (free(W, i.x + a, y, 'e')) out.push([i.x + a, y, y < i.y ? 'n' : 's']); return out; }
    const cust = i.k === 'borne' || i.k === 'poub' || i.k === 'juke' || i.k === 'plante'; if (!cust && i.y > 0) for (const a of mid) if (zone(W, i.x + a, i.y - 1) === 'k' && free(W, i.x + a, i.y - 1, 'e')) out.push([i.x + a, i.y - 1, 'n']);
    if (i.y !== W.cr) for (const a of mid) if (free(W, i.x + a, i.y + i.h, 'e')) out.push([i.x + a, i.y + i.h, 's']); return out;
  }
  function trip(W, a, b) { let m = null; for (const p of acc(W, a)) for (const q of acc(W, b)) { const r = path(W, p, q, 'e'); if (r) { const d = r.d + (q[2] === 's' && b !== 'froid' ? 0.6 : 0); if (m == null || d < m.d) m = {d, r}; } } return m; }
  // ---------- Fluidité : la longueur des trajets que ton équipe refait toute la journée ----------
  const FL = [['froid', 'grill', 0.9, 'La viande'], ['grill', 'montage', 2, 'Les steaks'], ['froid', 'montage', 0.5, 'Le frais'], ['montage', 'passe', 2, 'Les burgers'], ['froid', 'frite', 0.6, 'Les frites surgelées'], ['frite', 'passe', 1.7, 'Les barquettes'], ['boisson', 'passe', 1.3, 'Les boissons'], ['caisse', 'passe', 1.2, 'Les plateaux'], ['plonge', 'passe', 0.3, 'La vaisselle'], ['stock', 'montage', 0.4, 'Les pains'], ['glace', 'passe', 0.5, 'Les glaces']];
  const FB = {truck: [1.37, 2.4], snack: [1.1, 4.45], resto: [0.86, 6.7], drive: [0.86, 6.7], flagship: [0.86, 8.7]};
  function fluid(W) { let s = 0, w = 0, bad = 0; const L = []; for (const [a, b, k, n] of FL) { if (a !== 'froid' && !W.by[a]) continue; const t = trip(W, a, b); if (!t) { bad++; s += k * 14; w += k; L.push({a, b, n, d: 99}); continue; } s += k * t.d; w += k; L.push({a, b, n, d: t.d, r: t.r, k}); } const [lo, hi] = FB[W.kind] || FB.resto, m = s / w; return W.flu = {v: Math.round(clamp(100 - (m - lo) / (hi - lo) * 100)), m, L, bad}; }
  // tout le monde peut-il encore passer ?
  function valid(W) {
    for (const k of ['grill', 'montage', 'frite', 'passe', 'caisse', 'boisson', 'plonge', 'stock', 'glace']) if (W.by[k] && !trip(W, 'froid', k)) return IT[k].n + ' : personne ne peut y accéder';
    if (W.kind !== 'truck' && !path(W, [W.K.gate, W.cr - 1], [W.K.gate, W.sr], 'e')) return 'Le passage vers la salle est bouché';
    const s = W.door || [W.cols - 2, W.er], g = [[W.by.caisse.x, W.sr, 'La caisse'], [W.by.passe.x, W.sr, 'Le passe-plat']]; if (W.wcD) g.push([W.K.wc, W.sr, 'Les toilettes']); for (const [x, y, n] of g) if (!path(W, s, [x, y], 'c')) return n + ' : les clients ne peuvent plus y aller';
    for (const i of W.items) if (i.k === 'table' && !seats(W, i).length) return 'Une table est inaccessible'; else if (i.k === 'borne' && !path(W, s, [i.x, i.y + 1], 'c')) return 'Une borne est inaccessible'; return '';
  }
  // places assises d'une table : gauche, droite, et deux derrière
  function seats(W, i) { const s = W.door || [W.cols - 2, W.er], can = (x, y) => zone(W, x, y) && free(W, x, y, 'c') && path(W, s, [x, y], 'c'); const at = [[i.x, i.y - 1], [i.x + 2, i.y - 1], [i.x, i.y + 1], [i.x + 2, i.y + 1], [i.x + 1, i.y - 1], [i.x + 1, i.y + 1]].find(p => can(p[0], p[1])); return at ? [{dx: 0.42, dy: 0, d: 'r', at}, {dx: 2.58, dy: 0, d: 'l', at}, {dx: 1.12, dy: -0.42, d: 'd', at}, {dx: 1.88, dy: -0.42, d: 'd', at}] : []; }
  // la file : tout droit sous la caisse, puis la porte, puis le trottoir
  function queue(W) { const L = [], c = W.by.caisse.x; for (let y = W.sr; y <= W.er; y++) if (free(W, c, y, 'c')) L.push([c, y]); else break; if (W.door) { L.push([W.K.door, W.fr]); for (let x = W.K.door - 1; x >= 0; x--) L.push([x, W.fr + 1]); } return L; }

  // ---------- Décor fixe (dessiné une seule fois) ----------
  const SKY = {jour: ['#8fd3ff', '#d8f1ff'], soir: ['#ff9a5a', '#ffd3a0'], nuit: ['#141c3a', '#2b3566']};
  function bg(W, o) {
    const w = W.w, h = W.h, x0 = W.cols * C, L = k => W.eq[k] || 0; return spr('bg' + o.key, w, h, x => {
      const T0 = W.kind === 'truck', yk = WALL, yc = WALL + W.cr * C, ys = WALL + W.sr * C, yf = WALL + W.fr * C;
      // dehors, partout où il n'y a rien d'autre
      R(x, 0, 0, w, h, 0, '#b9b3ab'); for (let j = 0; j * 26 < h; j++) for (let i = -1; i * 44 < w; i++) { R(x, i * 44 + (j % 2) * 22 + 1, j * 26 + 1, 42, 24, 2, (i + j) % 3 ? '#c4beb5' : '#bcb6ad'); }
      if (T0) {
        // la carrosserie, coupée pour voir dedans
        R(x, -8, -6, x0 + 30, yc + C + 8, 16, dk(o.c1, 0.12)); R(x, x0 - 2, 26, 32, yc + C - 28, [0, 18, 10, 0], o.c1); R(x, x0 + 8, 40, 20, 46, [2, 10, 4, 2], '#bfe6f7'); R(x, x0 + 11, 44, 5, 38, 2, 'rgba(255,255,255,.55)');
      } else if (W.lane) { R(x, x0, 0, W.lane, h, 0, '#5d5a58'); R(x, x0, 0, 4, h, 0, '#d9d3c8'); for (let y = 16; y < h; y += 44) P(x, `M${x0 + 26} ${y}h8v18h7l-11 12-11-12h7z`, '#fff', 0.28); R(x, w - 3, 0, 3, h, 0, '#8d8880'); }
      // mur du fond
      const ww = x0; x.save(); LVA.pth(x, 0, 0, ww, WALL, 0); x.clip(); R(x, 0, 0, ww, WALL, 0, '#e8f0f2'); for (let y = 0; y < WALL; y += 12) for (let i = -1; i * 22 < ww; i++) R(x, i * 22 + (y / 12 % 2) * 11 + 0.6, y + 0.6, 20.8, 10.8, 1, y > 34 ? '#dbe6ea' : '#eef5f7'); R(x, 0, 0, ww, 6, 0, o.c1); R(x, 0, 6, ww, 2, 0, o.c2); R(x, 0, WALL - 5, ww, 5, 0, '#9fb0b7'); x.restore();
      // chambre froide
      R(x, 5, 9, 70, 50, 3, '#8d989f'); R(x, 8, 12, 64, 47, 2, L('froid') >= 3 ? '#e8eef0' : L('froid') === 2 ? '#cfd8dc' : '#b9c4c9'); R(x, 11, 15, 22, 11, 2, '#12262e'); T(x, '−18°', 22, 23.6, 8, '#7dffd0', {f: 'Barlow,sans-serif', w: 700}); T(x, '❄', 54, 40, 18, '#7ec8e8', {f: 'sans-serif'}); R(x, 64, 28, 4, 18, 2, '#5f696f'); if (L('froid') < 2) S1(x, 'M14 46q8-6 16 0t14-3M46 52h14', '#7a4a2a', 1.6, 0.45);
      // étagère, horloge, fenêtre
      const sx = 86; R(x, sx, 30, 66, 3.5, 1, '#8a6a50'); [0, 1, 2, 3, 4, 5].forEach(i => i < 3 ? P(x, `M${sx + 4 + i * 11} 30l1.300-13h6.500l1.300 13z`, i % 2 ? o.c2 : o.c1) : R(x, sx + 8 + i * 9.6, 19 + i % 2 * 3, 8.6, 11 - i % 2 * 3, 1, i % 2 ? '#e9d3b0' : '#d6b58a'));
      R(x, ww - 74, 12, 40, 38, 3, '#7a5236'); const G = x.createLinearGradient(0, 15, 0, 47), sk = SKY[o.sky || 'jour']; G.addColorStop(0, sk[0]); G.addColorStop(1, sk[1]); R(x, ww - 71, 15, 34, 32, 1, G); if (o.sky === 'nuit') { E(x, ww - 46, 22, 4, 4, '#fff6c8'); for (const [a, b] of [[-66, 20], [-60, 30], [-52, 36], [-66, 40]]) E(x, ww + a, b, 0.9, 0.9, '#fff'); } else E(x, ww - 45, 24, 5, 5, '#fff3a8'); R(x, ww - 55.5, 15, 3, 32, 0, '#7a5236'); R(x, ww - 71, 29, 34, 2.6, 0, '#7a5236');
      if (o.eom) { x.save(); x.translate(sx + 82, 12); R(x, 0, 0, 24, 32, 1.5, '#fffdf4'); R(x, 2, 2, 20, 20, 1, '#ffe08a'); LVA.put(x, LVA.headF(o.eom, {cap: o.c1}), 1, 1.5, 0.46); T(x, '★★★', 12, 29.5, 7, '#b46a00', {f: 'sans-serif'}); x.restore(); }
      // sol de la cuisine
      R(x, 0, yk, x0, yc + C - yk, 0, '#cbd5da'); for (let j = 0; j * 20 < yc + C - yk; j++) for (let i = 0; i * 20 < x0; i++) if ((i + j) % 2) R(x, i * 20, yk + j * 20, 20, 20, 0, '#bfcbd1'); R(x, 0, yk, x0, 9, 0, 'rgba(40,20,10,.14)');
      if (!T0) {
        // sol de la salle
        const d = L('deco'), H2 = yf - ys, TH = o.th; if (TH) { x.save(); LVA.pth(x, 0, ys, x0, H2, 0); x.clip(); TH.fl(x, 0, ys, x0, H2, o); x.restore(); }
        const [a1, a2] = d >= 2 ? ['#f1e7da', '#d9c3ab'] : d === 1 ? ['#f7ead6', '#ecd6b6'] : ['#efe6da', '#e3d6c4'];
        if (TH) {} else if (d >= 3) { R(x, 0, ys, x0, H2, 0, '#c08a55'); x.save(); LVA.pth(x, 0, ys, x0, H2, 0); x.clip(); for (let j = -1; j * 16 < H2 + 20; j++) for (let i = 0; i * 40 < x0 + 40; i++) { P(x, `M${i * 40} ${ys + j * 16}l20 14v14l-20-14z`, '#b57d48'); P(x, `M${i * 40 + 20} ${ys + j * 16 + 14}l20-14v14l-20 14z`, '#cb965f'); } x.restore(); }
        else { R(x, 0, ys, x0, H2, 0, a1); for (let j = 0; j * 20 < H2; j++) for (let i = 0; i * 20 < x0; i++) if ((i + j) % 2) R(x, i * 20, ys + j * 20, 20, Math.min(20, H2 - j * 20), 0, a2); }
        R(x, 0, ys, x0, 8, 0, 'rgba(40,20,10,.12)');
        // paillasson, vitrine, trottoir et route
        R(x, 0, yf + 22, x0, 18, 0, '#aba49b'); const dx = W.K.door * C; R(x, dx + 1, yf - 8, 38, 20, 3, dk(o.c1, 0.35)); T(x, 'MIAM', dx + 20, yf + 5, 9, o.c2);
        R(x, 0, yf + 58 + (W.kind === 'flagship' ? 0 : 0), x0, 4, 0, '#8f8a82'); R(x, 0, yf + 62, x0, h - yf - 62, 0, '#55514f'); for (let i = 0; i < 12; i++) R(x, i * 46 + 8, yf + 66, 22, 2, 1, 'rgba(255,255,255,.5)');
      } else { for (const [a, b, r] of [[x0 - 26, W.h - 60, 24]]) { E(x, a, b + 14, r, r * 0.45, 'rgba(35,14,6,.2)'); } if (o.th) { x.save(); LVA.pth(x, 0, WALL + 4 * C - 6, x0 - 2 * C - 6, 5 * C + 8, 8); x.clip(); o.th.fl(x, 0, WALL + 4 * C - 6, x0 - 2 * C - 6, 5 * C + 8, o); x.restore(); } else if (L('terrasse')) { R(x, 0, WALL + 4 * C - 6, 3 * C + 8, 5 * C + 6, 6, '#c08a55'); for (let i = 0; i < 7; i++) R(x, 4 + i * 18, WALL + 4 * C - 3, 16, 5 * C, 2, i % 2 ? '#c99660' : '#bb8450'); } }
    });
  }
  // le devant du comptoir, posé entre l'équipe et les clients
  function counter(W, o) { const w = W.K.nc * C; return spr('ct' + o.key, w + 4, 74, x => { x.translate(0, 34); const T0 = W.kind === 'truck'; E(x, w / 2, 38.5, w / 2, 3.4, 'rgba(35,14,6,.2)'); R(x, 0, 14, w, 24, [0, 0, 3, 3], o.c1); R(x, 0, 19, w, 3.4, 0, o.c2); R(x, 0, 34, w, 4, [0, 0, 3, 3], 'rgba(20,8,4,.3)'); if (o.th) o.th.ct(x, w, o); R(x, 0, -18, w, 33, 2, '#f4e8d2'); R(x, 0, -18, w, 5, 2, '#e4d3b5'); R(x, 0, 13, w, 2, 0, 'rgba(255,255,255,.6)'); const n = o.name || '', lg = o.logo && w >= 150, tw = lg ? w - 62 : w - 16, z = Math.min(13, (lg ? w - 46 : w) * 0.9 / Math.max(5, n.length) * 1.7); T(x, n, w / 2, o.th ? 30.2 : 32.5, z, o.th ? o.th.name : o.c2, {max: o.th ? Math.min(tw, w * 0.66) : tw}); if (lg) for (const a of [5, w - 26]) put(x, mkSpr(o.logo, o.name, 21), a, 15.5); if (T0) { E(x, 50, 40, 15, 13, '#1f1a1a'); E(x, 50, 40, 7, 6, '#9aa5ab'); E(x, w - 46, 40, 15, 13, '#1f1a1a'); E(x, w - 46, 40, 7, 6, '#9aa5ab'); } }); }
  // le bout de mur avec la porte des toilettes et la télé
  function wall2(W, o) { const a = W.K.gate + 1, n = W.cols - a, L = k => W.eq[k] || 0; return spr('w2' + o.key, n * C, 66, x => { const w = n * C, TH = o.th; R(x, 0, 0, w, 66, 0, '#d9c7ad'); if (TH) { x.save(); LVA.pth(x, 0, 0, w, 66, 0); x.clip(); TH.wl(x, w, o); x.restore(); } else R(x, 0, 8, w, 58, 0, L('deco') >= 2 ? mix(o.c1, '#ffffff', 0.72) : '#f3e3c8'); R(x, 0, 0, w, 8, 0, '#8a6a50'); R(x, 0, 61, w, 5, 0, '#b08a63'); const dx = (W.K.wc - a) * C, l = L('wc') || 1; R(x, dx + 5, 14, 30, 50, 2, l === 1 ? '#8a6f58' : l === 2 ? '#4d7f8f' : '#2b2b38'); R(x, dx + 8, 17, 24, 44, 1.5, l === 1 ? '#a0836a' : l === 2 ? '#5f98aa' : '#3b3b4c'); T(x, 'WC', dx + 20, 34, 11, '#fff'); E(x, dx + 29, 42, 1.8, 1.8, '#ffd35a');
    if (n > 1) { if (L('ecran')) { R(x, 4, 18, n > 2 ? 60 : 32, 24, 2, '#17181c'); R(x, 6, 20, n > 2 ? 56 : 28, 20, 1, '#2f7d4a'); S1(x, `M${n > 2 ? 34 : 20} 20v20`, '#fff', 1, 0.6); E(x, n > 2 ? 34 : 20, 30, 4, 4, 'rgba(255,255,255,.35)'); } else if (L('deco') && !TH) { R(x, 6, 16, 26, 32, 1.5, '#7a5236'); R(x, 8, 18, 22, 28, 1, o.logo ? '#fffaf0' : o.c2); if (o.logo) put(x, mkSpr(o.logo, o.name, 21), 8.5, 21); else LVA.put(x, LVA.dish(null, 'burger', 18), 10, 22); } } }); }
  // la vitrine du bas : on la coupe à mi-hauteur pour voir dedans
  function front(W, o) { return spr('fr2' + o.key, W.cols * C, 40, x => { const w = W.cols * C, dx = W.K.door * C; for (const [a, b] of [[0, dx], [dx + C, w - dx - C]]) { if (b <= 0) continue; R(x, a, 6, b, 16, 1, dk(o.c1, 0.2)); R(x, a, 4, b, 4, 1, o.c1); for (let i = 0; i < Math.floor(b / 40); i++) { R(x, a + i * 40 + 4, 9.500, 32, 10.500, 1.500, '#bfe6f7'); P(x, `M${a + i * 40 + 10} 19.500l6-9.500h6l-6 9.500z`, '#fff', 0.5); } } R(x, dx - 2, 0, 4, 24, 1, dk(o.c1, 0.35)); R(x, dx + C - 2, 0, 4, 24, 1, dk(o.c1, 0.35)); }); }
  // table et chaises. l : niveau
  function chairs(W, o, l) { return spr('ch' + l + o.c1 + (o.th ? o.th.k : '') + (W.kind === 'truck' ? 't' : ''), 120, 60, x => { x.translate(0, 20); if (W.kind === 'truck') return; if (o.th) { const [cc, st] = o.th.ch, sm = st === 'tab' || st === 'pouf'; for (const a of [35, 65]) if (sm) { E(x, a + 10, 2, 10, 5.5, dk(cc, 0.22)); E(x, a + 10, -0.5, 10, 5.5, cc); } else { R(x, a, -14, 20, 18, st === 'caisse' || st === 'foin' ? 2 : 7, dk(cc, 0.18)); R(x, a + 1.5, -12.5, 17, 11, st === 'caisse' || st === 'foin' ? 1 : 5, cc); } for (const a of [3, 91]) { E(x, a + 13, 35, 15, 4, 'rgba(35,14,6,.16)'); MKD.seat(LVA, x, a, 0, cc, st); } return; } const c = l >= 3 ? '#c9a06a' : l === 2 ? o.c1 : '#a59a8e', d = dk(c, 0.2); for (const a of [3, 91]) { E(x, a + 13, 35, 15, 4, 'rgba(35,14,6,.16)'); R(x, a, 2, 26, 30, l >= 3 ? 10 : 4, c); R(x, a + 3, 14, 20, 17, l >= 3 ? 8 : 3, lt(c, 0.12)); R(x, a, 26, 26, 8, l >= 3 ? 6 : 3, d); } if (l === 2) R(x, 34, -14, 52, 22, 5, c); else { for (const a of [35, 65]) { R(x, a, -14, 20, 18, l >= 3 ? 8 : 3, c); } } }); }
  function tabletop(W, o, l) { return spr('tt' + l + o.c1 + (o.th ? o.th.k : '') + (W.kind === 'truck' ? 't' : ''), 70, 56, x => { x.translate(0, 18); if (o.th) { MKD.top(LVA, x, ...o.th.tt); return; } if (W.kind === 'truck') { E(x, 35, 34, 15, 4, 'rgba(35,14,6,.2)'); R(x, 32, 0, 6, 34, 2, '#6d5a4a'); E(x, 35, 33, 11, 3, '#54443a'); E(x, 35, 2, 26, 11, dk('#e7d6bb', 0.2)); E(x, 35, -1, 26, 11, '#efe0c6'); return; } E(x, 35, 34, 26, 4.500, 'rgba(35,14,6,.2)'); if (l >= 3) { R(x, 30, 8, 10, 25, 3, '#2a1f1b'); E(x, 35, 33, 14, 3.500, '#2a1f1b'); E(x, 35, 6, 32, 14, '#2a1f1b'); E(x, 35, 3, 32, 14, '#4a3a30'); E(x, 35, 3, 28, 11.500, '#5a483c'); } else { R(x, 10, 12, 5, 21, 1, '#6d5a4a'); R(x, 55, 12, 5, 21, 1, '#6d5a4a'); R(x, 3, -8, 64, 26, 4, dk(l === 2 ? '#e7d6bb' : '#b8946a', 0.22)); R(x, 3, -11, 64, 25, 4, l === 2 ? '#f4e8d2' : '#c4a27a'); if (l === 2) { x.strokeStyle = o.c1; x.lineWidth = 2; LVA.pth(x, 7, -7, 56, 17, 3); x.stroke(); } else for (const y of [-5, 1, 7]) R(x, 5, y, 60, 1, 0, 'rgba(90,50,20,.22)'); } }); }
  const till = (o, l) => spr('ti' + l + o.c1, 40, 60, x => { x.translate(0, 30); R(x, 9, -4, 22, 10, 2, '#5a5f66'); R(x, 6, -22, 28, 19, 2.500, '#2a2d33'); R(x, 8, -20, 24, 15, 1.500, l >= 2 ? o.c1 : '#3a4046'); T(x, l >= 2 ? '♥' : '€', 20, -8.500, 10, l >= 2 ? o.c2 : '#7dffb0', {f: 'Barlow,sans-serif', w: 700}); });
  const lampP = (w, c) => spr('lp' + w + c, w * C, 60, x => { const W2 = w * C; for (const a of [3, W2 - 6]) R(x, a, 14, 3, 34, 1, '#8d989f'); R(x, 1, 10, W2 - 2, 7, 3, c); R(x, 4, 16, W2 - 8, 2.500, 1, '#ffd78a'); });
  const play = o => spr('pl' + o.c1, 120, 126, x => { x.translate(0, 40); E(x, 60, 76, 58, 8, 'rgba(35,14,6,.18)'); R(x, 4, 14, 112, 60, 14, '#2f6fb8'); R(x, 9, 18, 102, 44, 11, '#1f4f8a'); const B = ['#ff6b5a', '#ffd35a', '#7ed37a', '#7cc7ff', '#ff9ad0']; for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) E(x, 14 + i * 8.6 + (j % 2) * 4, 23 + j * 8.4, 5, 5, B[(i * 3 + j * 2) % 5]); R(x, 66, -34, 8, 70, 3, '#d8402f'); R(x, 98, -34, 8, 70, 3, '#d8402f'); R(x, 64, -38, 44, 10, 4, '#ffd35a'); P(x, 'M66 -26q-30 6-40 48h20q6-26 24-34z', '#ffb12e'); P(x, 'M66 -26q-30 6-40 48h5q8-36 36-42z', '#fff', 0.35); });
  const tree = () => spr('tree', 60, 86, x => { E(x, 30, 80, 18, 5, 'rgba(35,14,6,.2)'); R(x, 26, 48, 8, 32, 3, '#7a5236'); for (const [a, b, r, c] of [[18, 38, 15, '#3f8a4f'], [42, 38, 15, '#3f8a4f'], [30, 26, 19, '#4fa062'], [24, 20, 9, '#69b87a']]) E(x, a, b, r, r, c); });
  const scoot = c => spr('sc' + c, 44, 40, x => { E(x, 22, 36, 18, 3.6, 'rgba(35,14,6,.2)'); E(x, 9, 32, 6, 6, '#1f1a1a'); E(x, 35, 32, 6, 6, '#1f1a1a'); E(x, 9, 32, 2.4, 2.4, '#9aa5ab'); E(x, 35, 32, 2.4, 2.4, '#9aa5ab'); P(x, 'M7 30q2-10 12-10h6l5-14h4l-4 24h-6l-2-4h-8q-3 0-4 4z', c); R(x, 3, 6, 17, 14, 2, '#2a2d33'); R(x, 5, 9, 13, 8, 1, '#ffd35a'); S1(x, 'M29 7l7-2', '#2a2d33', 2.4); });
  const car = c => spr('car' + c, 46, 84, x => { E(x, 23, 76, 21, 6, 'rgba(20,8,4,.3)'); for (const [a, b] of [[2, 18], [38, 18], [2, 56], [38, 56]]) R(x, a, b, 6, 14, 2, '#1c1716'); R(x, 4, 6, 38, 70, 10, c); R(x, 4, 60, 38, 16, [2, 2, 10, 10], dk(c, 0.18)); R(x, 8, 20, 30, 14, 4, '#22333d'); R(x, 10, 22, 26, 9, 3, '#9ed0e6'); R(x, 9, 35, 28, 16, 3, lt(c, 0.16)); R(x, 8, 52, 30, 9, 3, '#22333d'); R(x, 7, 66, 7, 4, 1.4, '#ff5a4a'); R(x, 32, 66, 7, 4, 1.4, '#ff5a4a'); R(x, 17, 66, 12, 5, 1, '#fff'); });
  const parasol = (c, c2) => spr('pa' + c, 96, 60, x => { P(x, 'M4 40q44-56 88 0q-44 14-88 0z', c); P(x, 'M48 12q-16 10-20 32 20 3 40 0-4-22-20-32z', c2); R(x, 46.500, 8, 3, 6, 1.500, '#7a5236'); });

  return {C, WALL, IT, KD, build, zone, keep, fits, near, mark, free, path, acc, trip, fluid, valid, seats, queue, bg, counter, wall2, front, chairs, tabletop, till, lampP, play, tree, scoot, car, parasol, FL, FB};
})();
