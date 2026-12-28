'use strict';
// ===================== LE RESTO VIVANT, 1/4 : le dessin (gens, machines, burgers, décor) sur canvas =====================
// une case fait 40 unités ; tout est préparé une fois puis recopié à chaque image, pour rester fluide sur téléphone
const LVA = (() => {
  let PX = 2; const CA = new Map(), C = 40;
  const setPx = v => { v = Math.min(3, Math.max(1.5, v)); if (Math.abs(v - PX) > 0.2) { PX = v; CA.clear(); } };
  const hiPx = v => { v = Math.min(8, Math.max(1.5, v)); if (Math.abs(v - PX) > 0.2) { PX = v; CA.clear(); } };   // pour les films, vus de près
  function spr(key, w, h, draw) { let s = CA.get(key); if (s) return s; if (CA.size > 520) CA.clear(); const c = document.createElement('canvas'); c.width = Math.ceil(w * PX); c.height = Math.ceil(h * PX); const x = c.getContext('2d'); x.scale(PX, PX); x.lineJoin = 'round'; draw(x, w, h); s = {c, w, h}; CA.set(key, s); return s; }
  const put = (x, s, X, Y, k, fl) => { if (fl) { x.save(); x.translate(X + s.w * (k || 1), Y); x.scale(-1, 1); x.drawImage(s.c, 0, 0, s.w * (k || 1), s.h * (k || 1)); x.restore(); } else x.drawImage(s.c, X, Y, s.w * (k || 1), s.h * (k || 1)); };
  // ---------- Traits de base ----------
  const pth = (x, X, Y, W, H, r) => { x.beginPath(); if (W < 0) { X += W; W = -W; } if (x.roundRect) x.roundRect(X, Y, W, H, r || 0); else x.rect(X, Y, W, H); };
  const R = (x, X, Y, W, H, r, f) => { x.fillStyle = f; pth(x, X, Y, W, H, r); x.fill(); };
  const E = (x, X, Y, a, b, f) => { x.fillStyle = f; x.beginPath(); x.ellipse(X, Y, Math.max(0, a), Math.max(0, b), 0, 0, 7); x.fill(); };
  const P = (x, d, f, o) => { x.save(); if (o != null) x.globalAlpha *= o; x.fillStyle = f; x.fill(new Path2D(d)); x.restore(); };
  const S1 = (x, d, c, w, o) => { x.save(); if (o != null) x.globalAlpha *= o; x.strokeStyle = c; x.lineWidth = w || 1; x.lineCap = 'round'; x.stroke(new Path2D(d)); x.restore(); };
  const T = (x, t, X, Y, sz, c, o) => { o = o || {}; x.fillStyle = c; x.font = (o.w || 400) + ' ' + sz + 'px ' + (o.f || "'Lilita One',Barlow,sans-serif"); x.textAlign = o.a || 'center'; x.textBaseline = 'alphabetic'; x.fillText(t, X, Y, o.max); };
  const emo = (x, e, X, Y, sz) => { x.font = sz + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#000'; x.fillText(e, X, Y); };
  const mix = (a, b, k) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const dk = (c, k) => mix(c, '#1a0a05', k == null ? 0.22 : k), lt = (c, k) => mix(c, '#ffffff', k == null ? 0.25 : k);
  // ---------- Petit lecteur de SVG : réutilise les visages et les burgers déjà dessinés dans le jeu ----------
  const AT = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'font-size', 'text-anchor', 'font-weight', 'font-family'];
  function svgIn(x, n, st) {
    for (const e of n.children) {
      const s = Object.assign({}, st), N = k => +(e.getAttribute(k) || 0); for (const a of AT) if (e.hasAttribute(a)) s[a] = e.getAttribute(a);
      x.save(); const tr = e.getAttribute('transform'); if (tr) for (const m of tr.matchAll(/(\w+)\(([^)]*)\)/g)) { const v = m[2].split(/[\s,]+/).filter(Boolean).map(Number); if (m[1] === 'translate') x.translate(v[0], v[1] || 0); else if (m[1] === 'scale') x.scale(v[0], v[1] == null ? v[0] : v[1]); else if (m[1] === 'rotate') { x.translate(v[1] || 0, v[2] || 0); x.rotate(v[0] * Math.PI / 180); x.translate(-(v[1] || 0), -(v[2] || 0)); } }
      const op = e.getAttribute('opacity'); if (op) x.globalAlpha *= +op; let p = null; const k = e.tagName;
      if (k === 'path') p = new Path2D(e.getAttribute('d')); else if (k === 'circle') { p = new Path2D(); p.arc(N('cx'), N('cy'), N('r'), 0, 7); } else if (k === 'ellipse') { p = new Path2D(); p.ellipse(N('cx'), N('cy'), N('rx'), N('ry'), 0, 0, 7); } else if (k === 'rect') { p = new Path2D(); const r = Math.min(N('rx') || N('ry'), N('width') / 2, N('height') / 2); if (p.roundRect && r) p.roundRect(N('x'), N('y'), N('width'), N('height'), r); else p.rect(N('x'), N('y'), N('width'), N('height')); }
      if (p) { if (s.fill && s.fill !== 'none') { x.fillStyle = s.fill; x.fill(p); } if (s.stroke && s.stroke !== 'none') { x.strokeStyle = s.stroke; x.lineWidth = +s['stroke-width'] || 1; x.lineCap = s['stroke-linecap'] || 'butt'; if (s['stroke-linejoin']) x.lineJoin = s['stroke-linejoin']; if (s['stroke-dasharray']) x.setLineDash(s['stroke-dasharray'].split(/[ ,]+/).map(Number)); x.stroke(p); } }
      else if (k === 'text' && e.textContent) { x.fillStyle = s.fill; x.font = (s['font-weight'] || 400) + ' ' + (s['font-size'] || 16) + 'px ' + (s['font-family'] || 'Barlow,sans-serif'); x.textAlign = {middle: 'center', end: 'right'}[s['text-anchor']] || 'left'; x.textBaseline = 'alphabetic'; x.fillText(e.textContent, N('x'), N('y')); }
      svgIn(x, e, s); x.restore();
    }
  }
  const svg = (x, str) => { const d = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + str + '</svg>', 'image/svg+xml'); svgIn(x, d.documentElement, {fill: '#000', stroke: 'none'}); };

  // ---------- Les têtes ----------
  function headF(p, o) {
    const md = o.mood != null ? o.mood : p.mood == null ? 60 : p.mood, b = md < 30 ? 20 : md < 50 ? 42 : md < 72 ? 62 : 84, ex = o.exp === 'o' ? 'o' : o.exp === 'tear' ? 'tear' : '';
    return spr('hf' + (p.id || p.n) + '|' + (p.fs || '') + b + (o.cap || '') + (o.u ? o.u.k : '') + (p.nrj != null && p.nrj < 25 ? 'z' : '') + ex, 48, 46, x => svg(x, faceIn(Object.assign({}, p, {mood: b}), {cap: o.cap, u: o.u, exp: ex || null}).replace(/<path d="M7 48c0-9[^>]*>/, '').replace(/<g data-ut="1">.*?<\/g>(?=<ellipse cx="24" cy="23")/, '')));
  }
  function headB(p, o) {
    return spr('hb' + (p.id || p.n) + '|' + (p.fs || '') + (o.cap || '') + (o.u ? o.u.k : ''), 48, 46, x => {
      const b = faceBits(p), h = b.hc, st = b.st, sk = b.sk; R(x, 20, 29, 8, 9, 3, sk); E(x, 13.6, 24, 2.2, 2.4, sk); E(x, 34.4, 24, 2.2, 2.4, sk);
      E(x, 24, 22.5, 10.9, 12.2, !b.f && st === 5 ? sk : h);
      if (b.f) { if (st === 0 || st === 5) P(x, 'M12 20c0-13 24-13 24 0l1.6 16q-13.600 5-27.200 0z', h); else if (st === 1) P(x, 'M12 21c0-14 24-14 24 0v11q-12 4-24 0z', h); else if (st === 2) { E(x, 24, 8, 6, 5.6, h); S1(x, 'M20 12q4 2.500 8 0', dk(h, 0.4), 1.4, 0.5); } else if (st === 3) { P(x, 'M20.500 15h7l2.500 20q-6 5-12 0z', dk(h, 0.12)); R(x, 20, 15, 8, 3, 1.5, '#e0443a'); } else for (const [a, c, r] of [[14, 19, 6.5], [34, 19, 6.5], [15, 28, 5.5], [33, 28, 5.5], [24, 14, 8], [24, 27, 8]]) E(x, a, c, r, r, h); }
      else { if (b.long) P(x, 'M12.400 19c-1.800 8-1.400 13 .2 16.500h22.800c1.600-3.500 2-8.500.2-16.500z', h); if (st === 2) for (const [a, c] of [[15, 16], [20, 12], [28, 12], [33, 16], [14, 22], [34, 22], [24, 20]]) E(x, a, c, 5, 5, h); if (st === 5) P(x, 'M13.200 21.500q10.800 5.500 21.600 0 .4 7-3.200 10.300-7.600 3.800-15.200 0-3.600-3.300-3.200-10.300z', h); }
      S1(x, 'M18 30q6 3 12 0', '#000', 1.6, 0.12);
      if (o.cap) { P(x, 'M12.300 20c0-16 23.400-16 23.400 0z', o.cap); P(x, 'M19 20a5 4.200 0 0 1 10 0z', b.f || st !== 5 ? h : sk); R(x, 12.3, 18.4, 23.4, 2.6, 1.2, dk(o.cap, 0.3)); }
      else if (!b.f && st !== 5 && !(o.u && o.u.hat !== 'rien')) S1(x, 'M17 13q7-4.500 14 0', '#fff', 1.5, 0.12);
      if (o.u) { const q = (o.u.hat === 'std' ? '' : uhatSvg(o.u.hat, o.u.hc, o.u.d, 1)) + accSvg(o.u, 1); if (q) svg(x, q); }
    });
  }
  // ---------- Une personne entière. m : x,y pieds ; d direction u/d/l/r ; ph phase de marche ; mv marche ; pose ; top, leg, skin, apron ; h tête ; it objet porté ----------
  function man(x, m, t) {
    const s = m.s || 1, w = m.mv ? Math.sin(m.ph) : 0, side = m.d === 'l' || m.d === 'r', f = m.d === 'l' ? -1 : 1, up = m.d === 'u', sit = m.pose === 'sit', b = sit ? 0 : m.mv ? -Math.abs(w) * 1.7 : Math.sin(t * 2.4 + (m.z || 0)) * 0.55, sk = m.skin || '#efc6a1', U = m.u, top = U ? uniSkin(U) : m.top, tp2 = dk(U ? uniArm(U) : top, 0.16), hd = U && U.acc === 'gants' ? '#fff' : sk, wk = m.pose === 'work' ? Math.sin(t * 11 + (m.z || 0)) : 0;
    x.save(); x.translate(m.x, m.y); if (m.hop) x.translate(0, -Math.abs(Math.sin(t * 9)) * 6); if (m.shk) x.translate(Math.sin(t * 40) * 1.2, 0); x.scale(s, s);
    if (!sit) {
      E(x, 0, 0.5, 11, 3.8, 'rgba(35,14,6,.2)'); const lg = m.leg || '#3a3f55', sh = '#2a1a16';
      if (side) { R(x, -3.2 - w * 4.6, -10, 6.2, 9, 2.4, dk(lg, 0.2)); R(x, -4 - w * 4.6 + f * 1.4, -2.6, 8, 3.2, 1.5, sh); R(x, -3 + w * 4.6, -10, 6.2, 9, 2.4, lg); R(x, -4 + w * 4.6 + f * 1.4, -2.6, 8, 3.2, 1.5, sh); }
      else { const a = Math.max(0, w) * 3, c = Math.max(0, -w) * 3; R(x, -7.6, -10 - a, 6.8, 9.4, 2.4, lg); R(x, 0.8, -10 - c, 6.8, 9.4, 2.4, dk(lg, 0.1)); R(x, -8, -2.8 - a, 7.4, 3.4, 1.6, sh); R(x, 0.6, -2.8 - c, 7.4, 3.4, 1.6, sh); }
    }
    x.translate(0, b);
    const it = m.it, car = !!it || m.pose === 'carry', arm = (ax, ay, bx, by, c) => { x.strokeStyle = c; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke(); E(x, bx, by, 2.5, 2.5, hd); }, item = (X, Y) => { if (it) it(x, X, Y); };
    if (up && car) item(0, -15);
    if (up) { if (car) { arm(-9, -20, -6, -13, tp2); arm(9, -20, 6, -13, tp2); } else if (m.pose === 'cheer') { arm(-9, -21, -13, -31, tp2); arm(9, -21, 13, -31, tp2); } else { arm(-10, -20, -11 - wk * 1.5, -11 - Math.max(0, w) * 3, tp2); arm(10, -20, 11 + wk * 1.5, -11 - Math.max(0, -w) * 3, tp2); } }
    if (side && !car) arm(-f * 1.5, -20, -f * 1.5 - w * 6, -10.5, tp2);
    // torse
    R(x, side ? -7.6 : -9.6, -24.5, side ? 15.2 : 19.2, 17, 6, top); if (m.bag && up) { R(x, -7, -24, 14, 15, 4.5, m.bag); R(x, -4.5, -17, 9, 6, 2, dk(m.bag, 0.2)); }
    if (U) { const v = up ? 'b' : side ? 's' : 'f'; uniTors(x, U, v, f); uniApr(x, U, v, f); uniAcc(x, U, v); uniLogo(x, U, U.L, U.name, v); }
    else if (m.apron) { if (up) { R(x, -9.4, -14.5, 18.8, 2, 1, m.apron); S1(x, 'M0 -13.500l-3 4M0 -13.500l3 4', m.apron, 1.6); } else if (side) { P(x, f > 0 ? 'M0 -22h7.400v14.500h-7.400z' : 'M0 -22h-7.400v14.500h7.400z', '#fff', 0.94); R(x, f > 0 ? 0 : -7.4, -15, 7.4, 1.8, 0, m.apron); } else { P(x, 'M-5.600 -22.500h11.200v3.500q3 .6 3 3v8.500h-17.200v-8.500q0-2.400 3-3z', '#fff', 0.94); R(x, -8.6, -15.4, 17.2, 1.9, 0, m.apron); } }
    else if (m.tie) P(x, 'M-1.600 -23.500h3.200l1.400 9-3 3-3-3z', m.tie);
    // tête
    const H = up ? headB(m.p, m) : headF(m.p, m), hk = 0.8; put(x, H, -19.2 + (side ? f * 1.4 : 0), -51 + (m.nod ? Math.sin(t * 8) * 1.2 : 0), hk, m.d === 'l');
    if (!up) { if (car) { if (side) { item(f * 11, -14); arm(-f * 1, -20, f * 8, -13.5, tp2); } else { arm(-9.4, -20, -7, -13, tp2); arm(9.4, -20, 7, -13, tp2); item(0, -14); } }
      else if (m.pose === 'cheer') { arm(-9.4, -21, -13, -31, tp2); arm(9.4, -21, 13, -31, tp2); } else if (m.pose === 'work') { if (side) arm(0, -20, f * 9, -14 + wk * 2, tp2); else { arm(-9.4, -20, -5 + wk * 2.4, -12.5 + wk, tp2); arm(9.4, -20, 5 + wk * 2.4, -12.5 - wk, tp2); } }
      else if (m.pose === 'phone') { arm(-9.4, -20, -4, -16, tp2); arm(9.4, -20, 4, -16, tp2); R(x, -3, -20.5, 6, 8.4, 1.4, '#1d1b20'); R(x, -2.2, -19.6, 4.4, 6.4, 0.6, '#8fd3ff'); }
      else if (sit) { arm(-9, -19, -5.5, -11, tp2); arm(9, -19, 5.5, -11, tp2); if (m.eat) item(0, -18 + Math.sin(t * 6 + (m.z || 0)) * 1.4); }
      else if (side) arm(f * 1.5, -20, f * 1.5 + w * 6, -10.5, dk(top, 0.08)); else { arm(-10, -20, -11, -11 - Math.max(0, -w) * 3, tp2); arm(10, -20, 11, -11 - Math.max(0, w) * 3, tp2); } }
    x.restore();
  }
  // ---------- Les plats ----------
  function dish(r, cc, w) { const k = r ? [r.base, r.prot, r.from, r.sauce, (r.ext || []).join('.')].join('-') : 'x'; return spr('ds' + cc + k + w, w, w * 1.05, x => { const str = dishSvg(r || {base: 'bun', prot: 'steak', from: 'cheddar', ext: ['salade']}, cc, 200), vb = /viewBox="([^"]+)"/.exec(str)[1].split(' ').map(Number), q = Math.min(w / vb[2], w * 1.05 / vb[3]); x.scale(q, q); x.translate(-vb[0] + (w / q - vb[2]) / 2, -vb[1] + (w * 1.05 / q - vb[3])); svg(x, str.replace(/^<svg[^>]*>|<\/svg>$/g, '')); }); }
  const fries = c => spr('fr' + c, 14, 17, x => { for (const [a, h, r] of [[2.4, 9, -0.1], [4.6, 11, 0.05], [6.8, 10, -0.04], [9, 11.5, 0.08], [11, 9, 0.14]]) { x.save(); x.translate(a, 9); x.rotate(r); R(x, -1, -h * 0.72, 2.3, h, 0.7, a > 6 && a < 8 ? '#ffe08a' : '#ffcb45'); x.restore(); } P(x, 'M1.500 7.500q5.500 3 11 0l-1.300 9h-8.400z', c); P(x, 'M1.500 7.500q5.500 3 11 0l-.2 1.500q-5.300 2.800-10.600 0z', '#fff', 0.3); });
  const drink = c => spr('dr' + c, 11, 18, x => { S1(x, 'M6.500 5L8 .8', '#e0443a', 1.5); R(x, 0.8, 4, 9.4, 2.4, 1, '#fff'); P(x, 'M1.500 6.400h8l-1 11h-6z', c); R(x, 2.3, 10, 6.4, 3, 0, 'rgba(255,255,255,.75)'); });
  const cone = () => spr('cone', 11, 18, x => { P(x, 'M2.500 9h6l-3 8.500z', '#d79a4e'); E(x, 5.5, 8, 4, 2.6, '#fff8ea'); E(x, 5.5, 5.4, 3, 2.4, '#fff8ea'); E(x, 5.6, 3, 1.8, 1.8, '#fff8ea'); });
  const bag = (c, c2) => spr('bag' + c, 15, 18, x => { P(x, 'M1.500 4l1.500-2 2 1.600 2-1.600 2 1.600 2-1.600 2 2v13h-11.500z', '#e3c08a'); R(x, 3.5, 8.5, 8, 5.4, 1.4, c); E(x, 7.5, 11.2, 1.8, 1.8, c2); });
  const tray = c => spr('tray' + c, 26, 10, x => { E(x, 13, 6.4, 12.4, 3.4, 'rgba(40,16,8,.22)'); R(x, 0.6, 1.4, 24.8, 5.6, 2.2, c); R(x, 2.4, 2.4, 21.2, 3, 1.4, lt(c, 0.28)); });
  const patty = (c, k) => { const col = k < 0 ? '#1f1614' : mix('#d9756a', c || '#7a4326', Math.min(1, k)); return col; };

  // ---------- Les machines (origine : coin haut gauche de leur case, 40 par case, hauteur H) ----------
  const box = (x, W, H, top, front, o) => { o = o || {}; const a = o.in == null ? 2 : o.in, w = W * C - a * 2; E(x, W * C / 2, 38, w / 2 + 3, 4.6, 'rgba(35,14,6,.18)'); R(x, a, 38 - H, w, H, [0, 0, 3, 3], front); R(x, a, 34.5, w, 3.5, [0, 0, 3, 3], 'rgba(20,8,4,.3)'); R(x, a, 6 - H, w, 32.5, 3.5, top); R(x, a, 37 - H, w, 1.8, 0, 'rgba(255,255,255,.55)'); };
  const M = {
    grill(x, l) { box(x, 2, 23, '#cfd7db', '#aab5bb'); if (l >= 2) { R(x, 6, -24, 50, 9, 2, '#8d989f'); for (let i = 0; i < 3; i++) R(x, 9 + i * 16, -27, 12, 4, 1.5, '#c9372c'); } R(x, 6, -13, 51, 25, 2.5, '#242326'); R(x, 7.5, -11.5, 48, 22, 2, '#38363a'); for (let i = 0; i < 11; i++) R(x, 9.5 + i * 4.3, -11, 1.1, 21, 0.5, 'rgba(0,0,0,.35)'); R(x, 60, -12, 15, 23, 2.5, '#8d989f'); R(x, 61.5, -10.5, 12, 20, 2, '#5f696f');
      for (let i = 0; i < 4; i++) { E(x, 14 + i * 13, 22, 3.1, 3.1, '#38424a'); R(x, 13.4 + i * 13, 19, 1.3, 3.4, 0.5, '#fff'); } R(x, 60, 18, 14, 9, 1.5, '#7f8b92'); if (l >= 3) { R(x, 3, 28, 74, 2.4, 1.2, '#39d98a'); } },
    grobo(x, t, on) { x.save(); x.translate(68, -8); R(x, -5, -6, 10, 10, 3, '#e8862a'); x.rotate((on ? Math.sin(t * 4) * 0.5 : 0.2) - 1.1); R(x, -2.4, -24, 4.8, 24, 2.4, '#f2a24a'); x.translate(0, -23); x.rotate(1.7 + (on ? Math.cos(t * 4) * 0.4 : 0)); R(x, -2, -16, 4, 16, 2, '#e8862a'); R(x, -5, -19, 10, 4, 1.5, '#5f696f'); x.restore(); },
    frite(x, l) { box(x, 2, 25, '#d5dde0', '#b4bec4'); const n = l + 1, w = 52 / n; for (let i = 0; i < n; i++) { R(x, 5 + i * w, -15, w - 3, 25, 2.5, '#6d777d'); R(x, 6.6 + i * w, -13, w - 6.2, 21.5, 2, '#c98a22'); R(x, 7 + i * w, 17, w - 7, 13, 1.5, '#9aa6ac'); R(x, 8 + i * w, 18.5, w - 9, 2, 1, '#6d777d'); } R(x, 58.5, -15, 17.5, 26, 2.5, '#8d989f'); R(x, 60, -13.2, 14.5, 22.5, 2, '#4d565b'); R(x, 59.5, -27, 2, 12, 1, '#7f8b92'); R(x, 73, -27, 2, 12, 1, '#7f8b92'); R(x, 57.5, -29, 19.5, 4, 2, '#e0443a'); if (l >= 3) { R(x, 60, 17, 14, 9, 1.5, '#1d2b36'); T(x, '180°', 67, 24.5, 6, '#7dffb0', {f: 'Barlow,sans-serif', w: 700}); } },
    montage(x, l, c1) { box(x, 2, 23, '#eef1f2', '#c3ccd0'); R(x, 4, -15.5, 72, 11.5, 2, '#9aa6ac'); [['#6fae3d', '#8fcb57'], ['#d8402f', '#f0705c'], ['#f7b52c', '#ffd35a'], ['#f3ead2', '#fff'], ['#5f8a3a', '#83ad55'], ['#c96a2b', '#e08a4a']].forEach(([a, b], i) => { R(x, 5.6 + i * 11.8, -14, 10, 8.6, 1.5, a); for (const [u, v] of [[2.6, 2.4], [6.2, 3.6], [4, 6]]) E(x, 5.6 + i * 11.8 + u, -14 + v, 1.7, 1.2, b); }); R(x, 24, -1.5, 32, 12.5, 2.5, '#e2bd86'); R(x, 25.5, -0.3, 29, 10, 1.8, '#edcfa0'); R(x, 60, -1, 15, 12, 2, '#d5dde0'); R(x, 4.5, 0, 6, 10.5, 2, '#d8402f'); R(x, 6.3, -3, 2.4, 4, 1, '#fff'); R(x, 12.5, 0, 6, 10.5, 2, '#ffd35a'); R(x, 14.3, -3, 2.4, 4, 1, '#fff'); R(x, 2, 19, 76, 4, 0, c1); R(x, 8, 26, 28, 5, 2, 'rgba(0,0,0,.14)'); R(x, 44, 26, 28, 5, 2, 'rgba(0,0,0,.14)'); },
    boisson(x, l, c1, c2) { box(x, 1, 40, '#e9eef0', '#c3ccd0', {in: 4}); R(x, 5, -34, 30, 12, 3, lt(c1, 0.12)); R(x, 5, -4, 30, 14, 2, c1); R(x, 5, -4, 30, 4, 2, c2); R(x, 7, 10, 26, 15, 2, '#2c3338'); ['#7a3b1c', '#f08a24', '#7ac943'].forEach((c, i) => { R(x, 9.5 + i * 8.2, 10, 4.6, 5, 1, '#dfe6e9'); R(x, 10.8 + i * 8.2, 15, 2, 2.4, 0, c); E(x, 11.8 + i * 8.2, 2.4, 2.6, 2.6, c); }); R(x, 8, 23, 24, 2, 1, '#7f8b92'); for (let i = 0; i < 3; i++) { R(x, 9 + i * 8, -32 + i % 2, 6.4, 8, 1.4, '#fff'); R(x, 9 + i * 8, -29 + i % 2, 6.4, 2, 0, c1); } },
    glace(x) { box(x, 1, 42, '#f6f3ee', '#e6e0d6', {in: 5}); R(x, 6, -2, 28, 12, 2.5, '#ff8fb5'); E(x, 20, 4, 4.4, 2.6, '#fff'); E(x, 20, 1.4, 3, 2, '#fff'); R(x, 9, 11, 22, 14, 2, '#c9c2b6'); R(x, 17, 11, 6, 6, 1.5, '#8d989f'); R(x, 25, 9, 2.4, 8, 1.2, '#e0443a'); E(x, 26.2, 9, 2.4, 2.4, '#e0443a'); },
    plonge(x) { box(x, 1, 23, '#d5dde0', '#aab5bb', {in: 2.5}); R(x, 6, -13, 28, 21, 3, '#8d989f'); R(x, 7.6, -11.4, 24.8, 18, 2.5, '#8fd0ea'); E(x, 15, -6, 5, 2.8, '#fff'); E(x, 24, -3, 6, 3.4, '#fff'); E(x, 17, 1, 4.4, 2.6, 'rgba(255,255,255,.8)'); S1(x, 'M20 -13v-9q0-5 5-5t5 5v3', '#7f8b92', 2.6); for (let i = 0; i < 4; i++) E(x, 12, 22 - i * 2.2, 7, 2, i % 2 ? '#fff' : '#dfe6e9'); },
    stock(x) { E(x, 20, 38, 19, 4.4, 'rgba(35,14,6,.18)'); R(x, 3, -20, 34, 58, 2, '#8a6a50'); for (const y of [-17, 1, 19]) R(x, 5, y, 30, 15.5, 1, '#5d4433'); [[6, -9, 13, 7.5, '#d9a45e'], [20, -12, 14, 10.5, '#c98d47'], [6, 6, 8, 10.5, '#d8402f'], [15, 6, 8, 10.5, '#ffd35a'], [24.5, 8, 9.5, 8.5, '#d9a45e'], [6, 24, 15, 10.5, '#e6bd78'], [22, 26, 12, 8.5, '#c98d47']].forEach(([a, b, w, h, c]) => { R(x, a, b, w, h, 1, c); R(x, a, b, w, 2, 1, 'rgba(255,255,255,.28)'); }); },
    borne(x, l, c1, c2) { E(x, 20, 37, 13, 3.8, 'rgba(35,14,6,.2)'); R(x, 15, 20, 10, 17, 1, '#5a5f66'); R(x, 9, 34, 22, 3.6, 1.6, '#43484e'); R(x, 6.5, -20, 27, 43, 4, '#2a2d33'); R(x, 8.5, -17.5, 23, 36, 2, '#fffaf0'); R(x, 8.5, -17.5, 23, 7, 2, c1); for (let i = 0; i < 4; i++) { const X = 10.5 + i % 2 * 10.4, Y = -8.5 + (i >> 1) * 10; R(x, X, Y, 8.8, 8.4, 1.4, '#f3e2c4'); E(x, X + 4.4, Y + 4, 3, 2, ['#d98b2f', '#ffcb45', '#7a4326', '#6fae3d'][i]); } R(x, 10.5, 12.5, 19.2, 4, 2, c2); },
    plante(x) { E(x, 20, 36, 11, 3.6, 'rgba(35,14,6,.2)'); for (const [a, c] of [[-0.9, '#3f9a57'], [0.9, '#3f9a57'], [-0.45, '#4fb06a'], [0.45, '#4fb06a'], [0, '#62c27d']]) { x.save(); x.translate(20, 22); x.rotate(a); P(x, 'M0 0q-9-15 0-31q9 16 0 31z', c); x.restore(); } P(x, 'M11 20h18l-2.500 16h-13z', '#c9683a'); R(x, 9.5, 18, 21, 4.4, 1.6, '#d97f4c'); },
    poub(x, l, c1) { E(x, 20, 36, 12, 3.6, 'rgba(35,14,6,.2)'); R(x, 9, 4, 22, 32, 4, '#5d6b63'); R(x, 9, 4, 22, 10, 4, '#74857b'); R(x, 13, 7.5, 14, 4, 2, '#23302a'); T(x, 'MERCI', 20, 26, 6, '#fff', {f: 'Barlow,sans-serif', w: 700}); },
    juke(x, l, c1) { E(x, 20, 37, 15, 4, 'rgba(35,14,6,.2)'); R(x, 5, -20, 30, 57, [15, 15, 3, 3], '#8a2a1e'); R(x, 7.5, -17, 25, 52, [12, 12, 2, 2], '#ffb74a'); R(x, 10, -13, 20, 18, [9, 9, 2, 2], '#3a1a2a'); E(x, 20, -4, 6, 6, '#1a0d12'); E(x, 20, -4, 2, 2, '#ffd35a'); R(x, 10, 9, 20, 6, 1.5, '#fff8ea'); R(x, 10, 18, 20, 14, 2, '#5b1f18'); }
  };
  const mach = (k, l, c1, c2) => spr('m' + k + l + c1 + (c2 || ''), ['grill', 'frite', 'montage'].includes(k) ? 80 : 40, 88, x => { x.translate(0, 44); M[k](x, l, c1, c2); });

  return {C, setPx, hiPx, px: () => PX, spr, put, R, E, P, S1, T, emo, mix, dk, lt, svg, headF, headB, man, dish, fries, drink, cone, bag, tray, patty, box, M, mach, pth};
})();
// les flammes des pubs
const LVD = (() => { const {P} = LVA; const flame = (x, X, Y, t, k) => { for (let i = 0; i < 3; i++) { const h = (10 + Math.sin(t * 11 + i * 2) * 4) * k, a = X + (i - 1) * 9 * k; P(x, `M${a - 5 * k} ${Y}q-2-${h * 0.6} ${5 * k}-${h} q${7 * k} ${h * 0.4} ${5 * k} ${h}z`, i % 2 ? '#ffb12e' : '#ff6a2a'); P(x, `M${a - 2.4 * k} ${Y}q-1-${h * 0.3} ${2.6 * k}-${h * 0.55} q${3 * k} ${h * 0.25} ${2.4 * k} ${h * 0.55}z`, '#ffe08a'); } }; return {flame}; })();
