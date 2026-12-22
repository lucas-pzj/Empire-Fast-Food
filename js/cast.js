'use strict';
// ===================== LES PERSONNAGES DU MODE HISTOIRE =====================
const SK1 = '#f4cfae', SK2 = '#e3b48c', SK3 = '#c68d62', SK4 = '#8a5a3c', GREY = '#b9b2aa', WHIT = '#ece7df';
const CAST = {
  daron: {n: 'Le daron', g: 'h', age: 63, mo: 58, w: 'tab', c: '#e8dccb', c2: '#c9402f', fx: {st: 0, hc: GREY, beard: 'mous', gl: false, long: false, old: true, ear: false}},
  jacky: {n: 'Jacky', g: 'h', age: 59, mo: 40, w: 'tab', c: '#5a6b78', c2: '#3a4650', fx: {st: 5, side: 1, hc: '#8d8680', sk: SK1, beard: 'full', gl: false, long: false, old: true, ear: false}},
  sami: {n: 'Sami', g: 'h', age: 23, mo: 78, w: 'hood', c: '#f0a020', c2: '#c97b06', fx: {st: 2, hc: '#1f1715', sk: SK3, beard: 'stub', gl: false, long: false, frk: false}},
  lila: {n: 'Lila', g: 'f', age: 20, mo: 55, w: 'hood', c: '#7a4bd1', c2: '#5a34a3', fx: {st: 4, hc: '#241814', sk: SK4, gl: true, bangs: true, ear: true}},
  mario: {n: 'Tonton Mario', g: 'h', age: 67, mo: 74, w: 'suit', c: '#efe3cf', c2: '#a3232a', hat: 'fedora', fx: {st: 0, hc: WHIT, sk: SK2, beard: 'mous', gl: false, long: false, old: true}},
  bruno: {n: 'Bruno', g: 'h', age: 31, mo: 48, w: 'suit', c: '#23252d', c2: '#23252d', big: 1.12, fx: {st: 1, hc: '#2b1d18', sk: SK1, beard: 'stub', gl: false, long: false}},
  baron: {n: 'Édouard Baron', g: 'h', age: 41, mo: 84, w: 'suit', c: '#1d2a4a', c2: '#e6c15a', fx: {st: 3, hc: '#c79a4a', sk: SK1, beard: '', gl: false, long: false}},
  clot: {n: 'Clotilde', g: 'f', age: 36, mo: 50, w: 'suit', c: '#5a606b', c2: '#1d2a4a', fx: {st: 2, hc: '#3a251b', sk: SK1, gl: true, bangs: false}},
  paul: {n: 'Monsieur Paul', g: 'h', age: 64, mo: 78, w: 'bow', c: '#7a5a3c', c2: '#2f5a6b', fx: {st: 5, side: 1, hc: WHIT, sk: SK1, beard: '', gl: true, long: false, old: true}},
  perrin: {n: 'Madame Perrin', g: 'f', age: 82, mo: 70, w: 'pearl', c: '#a88bc4', c2: '#fff', fx: {st: 2, hc: WHIT, sk: SK1, gl: true, bangs: false, old: true}},
  fatou: {n: 'Fatou', g: 'f', age: 34, mo: 72, w: 'coat', c: '#dff0f2', c2: '#3b9aa5', fx: {st: 2, hc: '#1c1210', sk: SK4, gl: false, bangs: true}},
  moussa: {n: 'Moussa', g: 'h', age: 47, mo: 62, w: 'tab', c: '#c9d2d5', c2: '#2f6b8a', hat: 'net', fx: {st: 1, hc: '#1c1210', sk: SK4, beard: 'full', gl: false, long: false}},
  kevin: {n: 'Kévin', g: 'h', age: 26, mo: 35, w: 'polo', c: '#1d2a4a', c2: '#e6c15a', hat: 'cap', fx: {st: 1, hc: '#8a5a33', sk: SK1, beard: 'goat', gl: false, long: false, cap: ''}},
  griffe: {n: 'Maître Griffe', g: 'f', age: 48, mo: 45, w: 'suit', c: '#17181d', c2: '#a3232a', fx: {st: 5, hc: '#17100d', sk: SK1, gl: true, bangs: true}},
  anim: {n: 'Freddy Flash', g: 'h', age: 45, mo: 92, w: 'suit', c: '#d6457f', c2: '#ffd36b', fx: {st: 4, hc: '#241814', sk: SK2, beard: '', gl: false, long: false}},
  hawk: {n: 'Madame Vautrin', g: 'f', age: 55, mo: 46, w: 'suit', c: '#2f5a4a', c2: '#fff', fx: {st: 3, hc: '#8d8680', sk: SK1, gl: true, bangs: false, old: true}},
  nais: {n: 'Naïs', g: 'f', age: 25, mo: 66, w: 'suit', c: '#1d2a4a', c2: '#e6c15a', fx: {st: 1, hc: '#3a1f14', sk: SK2, gl: false, bangs: true, ear: true}},
  nael: {n: 'Naël', g: 'h', age: 25, mo: 66, w: 'suit', c: '#1d2a4a', c2: '#e6c15a', fx: {st: 3, hc: '#2b1812', sk: SK2, beard: 'stub', gl: false, ear: true, long: false}}
};
const loveK = () => S.story && S.story.lg === 'h' ? 'nael' : 'nais';
const skinOf = p => faceBits(p).sk;
// un personnage de l'histoire, sous la forme attendue par le dessin des visages
function castP(k) {
  if (k === 'moi') return Object.assign({}, me(), {fxk: 'moi'}); if (k === 'love') k = loveK();
  const c = CAST[k]; if (!c) return null; const fx = Object.assign({}, c.fx); if (k === 'daron') fx.sk = skinOf(me());
  return {id: 'st_' + k, n: c.n, g: c.g, age: c.age, e: '', fx};
}
const castN = k => k === 'moi' ? S.name : k === 'love' ? CAST[loveK()].n : CAST[k] ? CAST[k].n : k;
// ce qu'ils portent, dessiné par-dessus le t-shirt
function wearSvg(w, c, c2) {
  if (w === 'tab') return `<path d="M16.5 37.3q7.5 5 15 0l2.3 10.7H14.2z" fill="${c2}"/><path d="M16.5 37.3l-1.8-1.3M31.5 37.3l1.8-1.3" stroke="${c2}" stroke-width="1.6"/><rect x="20.5" y="43" width="7" height="3.6" rx="1" fill="rgba(0,0,0,.18)"/>`;
  if (w === 'suit') return `<path d="M20 36.4l4 5 4-5 2 2-3.5 9.6h-5L18 38.4z" fill="#fff"/><path d="M23.2 40.6h1.6l1.2 6.4-2 1-2-1z" fill="${c2}"/><path d="M19 36.2l-3.5 3 5.5 8.8M29 36.2l3.5 3-5.5 8.8" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.1"/>`;
  if (w === 'bow') return `<path d="M20 36.4l4 4.6 4-4.6 1.5 2-3 9.6h-5l-3-9.6z" fill="#fff"/><path d="M24 40.5l-4.5-2.2v4.6zM24 40.5l4.5-2.2v4.6z" fill="${c2}"/><circle cx="24" cy="40.5" r="1.1" fill="${c2}"/>`;
  if (w === 'hood') return `<path d="M15 38.5q9 6.5 18 0l1.5 2.5q-10.5 7-21 0z" fill="${c2}"/><path d="M21.5 41.5v4.5M26.5 41.5v4.5" stroke="#fff" stroke-width=".9" stroke-linecap="round"/>`;
  if (w === 'pearl') return Array.from({length: 7}, (_, i) => `<circle cx="${18.3 + i * 1.9}" cy="${37.8 + Math.sin(i / 6 * Math.PI) * 2.8}" r="1.050" fill="#fff" stroke="#d9cfe4" stroke-width=".3"/>`).join('');
  if (w === 'coat') return `<path d="M20 36.4l4 5.5 4-5.5" fill="none" stroke="${c2}" stroke-width="1.5"/><rect x="28" y="42" width="5.5" height="3.6" rx=".8" fill="${c2}"/><path d="M30.7 42.7v2.2M29.6 43.8h2.2" stroke="#fff" stroke-width=".7"/>`;
  if (w === 'polo') return `<path d="M20 36.6l4 4 4-4 1.5 2.4-5.5 4-5.5-4z" fill="${c2}"/><circle cx="31" cy="43.5" r="1.4" fill="${c2}"/>`;
  if (w === 'gown') return `<path d="M19.5 36.6q4.5 4.5 9 0" fill="none" stroke="#7fb6d6" stroke-width="1.3"/>` + Array.from({length: 8}, (_, i) => `<circle cx="${12 + (i % 4) * 8}" cy="${42 + Math.floor(i / 4) * 4}" r=".6" fill="#7fb6d6"/>`).join('');
  return '';
}
function hatSvg(h, c2) {
  if (h === 'fedora') return '<path d="M13.5 15.5c0-9 3-10.5 6-9.5q4.5 1.8 9 0c3-1 6 .5 6 9.5z" fill="#3a2a2a"/><path d="M13.2 12.8h21.6v3.2H13.2z" fill="#a3232a"/><ellipse cx="24" cy="16.4" rx="16.5" ry="2.9" fill="#3a2a2a"/>';
  if (h === 'net') return '<path d="M12 18.5c-1-15 25-15 24 0-6-3.5-18-3.5-24 0z" fill="#eaf4f6" opacity=".92"/><path d="M12 18.5q12-6.5 24 0" fill="none" stroke="#9fc3cc" stroke-width="1.4"/>';
  if (h === 'cap') return `<path d="M12.5 17c0-12 23-12 23 0z" fill="#1d2a4a"/><rect x="11" y="15.6" width="26" height="3.4" rx="1.7" fill="${c2 || '#e6c15a'}"/>`;
  return '';
}
// le portrait : humeur + (content) − (fâché) ! (surpris) ~ (fatigué) * (ému)
const SMO = {'+': 88, '-': 18, '!': 45, '~': 42, '*': 24, '=': null};
function bustIn(k, mo, wear) {
  const p = castP(k), me0 = k === 'moi', c = me0 ? {w: 'hood', c: '#2f9e6a', c2: '#1f7a50', mo: 60} : CAST[k === 'love' ? loveK() : k], w = wear || (S.story && S.story.wear && S.story.wear[k]) || c.w, own = w === c.w;
  const W = w === 'tab' && !own ? ['#e8dccb', '#c9402f'] : w === 'suit' && !own ? ['#2b2f3a', '#c9402f'] : w === 'gown' ? ['#dcecf5', ''] : w === 'net' ? ['#c9d2d5', '#2f6b8a'] : w === 'polo' && !own ? ['#1d2a4a', '#e6c15a'] : [c.c, c.c2];
  if (mo === '~') p.nrj = 10; const hat = w === 'net' ? 'net' : w === 'polo' && !own ? 'cap' : c.hat;
  return faceIn(p, {mood: SMO[mo] == null ? c.mo : SMO[mo], exp: mo === '!' ? 'o' : mo === '*' ? 'tear' : '', top: W[0]}) + wearSvg(w === 'net' ? 'tab' : w, W[0], W[1]) + hatSvg(hat, W[1]);
}
const portrait = (k, mo, wear) => `<svg class="ptr" viewBox="2 -1 44 49" aria-hidden="true">${bustIn(k, mo, wear)}</svg>`;
const bustFace = (k, sz, mo) => `<svg class="face" width="${sz || 46}" height="${sz || 46}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="${k === 'moi' ? '#cdeede' : {baron: '#d5dcec', mario: '#f2d3cf', paul: '#e9dcc4', daron: '#f7dcc0', sami: '#ffe6b8', lila: '#ddd0f5', jacky: '#d7dee3', perrin: '#eadff3', bruno: '#d9d9df', love: '#d3e0f5'}[k] || '#e6e0d8'}"/>${bustIn(k, mo || '')}</svg>`;
