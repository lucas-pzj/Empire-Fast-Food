'use strict';
// ===================== LA VUE INTÉRIEURE : le resto dessiné en direct, tout se touche =====================
let INEDIT = false;   // mode aménagement : montre ce qu'on peut installer
const HAIRS = ['#2b1d18', '#5a3823', '#8a5a33', '#3b2a22', '#d3a54c', '#1f1715', '#b9552b', '#a9a4a0'], TOPS = ['#3b82c4', '#2f9e6a', '#7a4bd1', '#d6457f', '#e0701a', '#4a4a4a', '#c9a227', '#5b8f9e'];
const CUSTE = [['h', '👨🏻'], ['f', '👩🏼'], ['h', '👨🏽'], ['f', '👩🏿'], ['h', '🧔🏻'], ['f', '👩🏽‍🦱'], ['h', '👨🏿'], ['f', '👱🏻‍♀️'], ['h', '👱🏼‍♂️'], ['f', '👩🏻‍🦰'], ['f', '👩🏽'], ['h', '👨🏾']];
const custom = (seed, i, mood) => { const h = hsh('c' + seed + i), [g, e] = CUSTE[h % CUSTE.length]; return {id: 'c' + seed + i, n: 'Client', g, e, age: 18 + h % 47, mood: clamp(mood + (h >>> 5) % 30 - 15), nrj: 80}; };

// ---------- Petits morceaux de dessin ----------
const pill = (x, y, t, bg, fg) => { const w = Math.max(20, t.length * 5.7 + 12); return `<rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="13" rx="6.5" fill="${bg || 'rgba(20,10,6,.72)'}"/><text x="${x}" y="${y + 0.8}" text-anchor="middle" font-size="9.6" font-weight="600" fill="${fg || '#fff'}">${esc(t)}</text>`; };
const bubble = (x, y, t) => `<g transform="translate(${x} ${y})"><g class="ibob"><path d="M-12 -11h24a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-17l-6 6v-6h-1a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z" fill="#fff" stroke="rgba(60,20,10,.25)"/><text y="4" text-anchor="middle" font-size="13">${t}</text></g></g>`;
const steam = (x, y, n, c) => Array.from({length: n || 3}, (_, i) => `<circle class="stm" style="animation-delay:${(i * 0.7).toFixed(1)}s" cx="${x + (i % 2 ? 6 : -5) + i}" cy="${y}" r="${4 + i % 2}" fill="${c || '#fff'}"/>`).join('');
const smoke = (x, y) => `<g class="smk"><circle cx="${x - 8}" cy="${y}" r="9" fill="#4b4441" opacity=".55"/><circle cx="${x + 5}" cy="${y - 9}" r="11" fill="#5d5552" opacity=".5"/><circle cx="${x + 14}" cy="${y - 1}" r="8" fill="#3b3532" opacity=".5"/></g><g transform="translate(${x + 20} ${y + 8})"><circle r="10" fill="#e23b2e"/><text y="4.6" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">!</text></g>`;
const hot = (k, inner, extra) => `<g data-a="in" data-k="${k}" ${extra || ''}>${inner}</g>`;
// un buste (derrière un poste ou une table)
function bust(p, x, y, s, o) { return `<g transform="translate(${(x - 24 * s).toFixed(1)} ${(y - 48 * s).toFixed(1)}) scale(${s})"><g class="${(o && o.cls) || 'pbob'}" style="animation-delay:-${(hsh(p.id) % 30) / 10}s">${faceIn(p, o)}</g></g>`; }
// une personne debout, en entier
function stand(p, x, y, s, o) {
  o = o || {}; const top = o.top || TOPS[hsh(p.id) % TOPS.length], leg = ['#3a3f55', '#2b2b2b', '#5a4632', '#44566b'][hsh(p.id + 'l') % 4];
  return `<g transform="translate(${(x - 24 * s).toFixed(1)} ${(y - 90 * s).toFixed(1)}) scale(${s})"><ellipse cx="24" cy="90" rx="17" ry="4" fill="rgba(0,0,0,.16)"/><rect x="14" y="66" width="8.4" height="23" rx="3" fill="${leg}"/><rect x="25.6" y="66" width="8.4" height="23" rx="3" fill="${leg}"/><g class="${o.cls || 'pbob'}" style="animation-delay:-${(hsh(p.id) % 30) / 10}s"><rect x="8" y="46" width="32" height="26" rx="7" fill="${top}"/>${o.apron ? `<path d="M15 47h18v24q-9 4 -18 0z" fill="#fff" opacity=".9"/><rect x="15" y="57" width="18" height="2" fill="${o.apron}"/>` : ''}${faceIn(p, Object.assign({}, o, {top}))}</g></g>`;
}
// un client vu de dos, dans la file
function fromBack(seed, i, x, y, s) {
  const h = hsh('b' + seed + i), hc = HAIRS[h % HAIRS.length], tp = TOPS[(h >>> 4) % TOPS.length], lg = (h >>> 7) % 2, leg = ['#3a3f55', '#2b2b2b', '#5a4632'][(h >>> 9) % 3];
  return `<g transform="translate(${(x - 24 * s).toFixed(1)} ${(y - 90 * s).toFixed(1)}) scale(${s})"><ellipse cx="24" cy="90" rx="16" ry="4" fill="rgba(0,0,0,.18)"/><rect x="14.5" y="64" width="8" height="25" rx="3" fill="${leg}"/><rect x="25.5" y="64" width="8" height="25" rx="3" fill="${leg}"/><g class="pbob" style="animation-delay:-${(h % 30) / 10}s"><path d="M8 70V50c0-9 7-12 16-12s16 3 16 12v20q-16 5 -32 0z" fill="${tp}"/>${(h >>> 11) % 3 === 0 ? '<rect x="15" y="45" width="18" height="20" rx="5" fill="rgba(0,0,0,.22)"/>' : ''}<rect x="20" y="32" width="8" height="9" rx="3" fill="#d9a27b"/><ellipse cx="24" cy="22" rx="11" ry="${lg ? 13 : 12}" fill="${hc}"/>${lg ? `<path d="M13 22h22l1 16q-12 5 -24 0z" fill="${hc}"/>` : ''}</g></g>`;
}
const SPSH = [['M-13 2q-5-9 5-9q3-6 10-3q10-2 10 6q6 7-4 9q-8 5-14 1q-7 1-7-4z', '#b5641f'], ['M-10 0q0-8 8-8q9-3 13 4q6 8-3 11q-7 4-12 0q-7 0-6-7z', '#c5341f'], ['M-14 1q2-6 9-5q5-7 13-3q9 1 6 8q-3 7-12 5q-13 3-16-5z', '#6e4a2a'], ['M-9-4q8-7 15 0q9 3 5 9q-5 6-12 4q-12 1-8-13z', '#d9a21b'], ['M-12 3q-2-9 7-8q4-7 11-2q9 3 5 9q-9 6-23 1z', '#7b8b34'], ['M-11-2q9-8 18-2q8 6 0 10q-10 5-16 0q-6-3-2-8z', '#8d5a34']];
// emplacements possibles des saletés : jamais sous quelqu'un
const DIRT = {cuisine: [[104, 147], [155, 146], [191, 150], [238, 150], [268, 150], [321, 149], [164, 186], [246, 186], [129, 150]], frigo: [[25, 86], [58, 72], [60, 128], [22, 150], [57, 148], [19, 46], [40, 74], [24, 122], [62, 46]], wc: [[264, 264], [288, 276], [312, 264], [334, 278], [388, 262], [391, 288], [268, 298], [346, 298], [300, 300]]};
const FLOOR = [270, 294, 318, 342, 378, 404, 433].flatMap((y, r) => Array.from({length: 11}, (_, i) => [20 + i * 35 + (r % 2) * 12, y]));

// ---------- La vitrine : saison ----------
function seasonWin(x, y, w, h) {
  const m = S.m, win = m === 11 || m < 2, aut = m >= 8 && m < 11, sum2 = m >= 5 && m < 8, sky = win ? '#bcd6e8' : aut ? '#f3cfa2' : sum2 ? '#7fd0ff' : '#a9e0f5'; let s = `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="4" fill="#7a5236"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${sky}"/>`;
  s += `<rect x="${x}" y="${y + h * 0.72}" width="${w}" height="${h * 0.28}" fill="${win ? '#f4f8fb' : aut ? '#d99a4e' : '#8ecb6b'}"/><circle cx="${x + w * 0.3}" cy="${y + h * 0.5}" r="${h * 0.2}" fill="${win ? '#e8eef2' : aut ? '#dd7a2c' : '#4fae5c'}"/><rect x="${x + w * 0.3 - 1.5}" y="${y + h * 0.55}" width="3" height="${h * 0.25}" fill="#6b4a30"/>`;
  if (sum2) s += `<circle cx="${x + w * 0.78}" cy="${y + h * 0.26}" r="7" fill="#ffd84d"/>`;
  if (win) for (let i = 0; i < 7; i++) s += `<circle class="snw" style="animation-delay:-${i * 0.7}s" cx="${x + 5 + i * (w - 10) / 6}" cy="${y + 4}" r="1.6" fill="#fff"/>`;
  return s + `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="#7a5236" stroke-width="2.4"/>`;
}

// ---------- Le matériel ----------
function drawCold(l, b) {
  return `<rect x="6" y="30" width="68" height="128" rx="5" fill="${l === 1 ? '#a9b0b3' : '#c9d2d6'}"/><rect x="11" y="35" width="58" height="118" rx="3" fill="${l === 1 ? '#bfc6c9' : '#e4ebee'}"/>` + (l === 1 ? '<path d="M16 120q8-6 14 2t12-1" stroke="#a5562f" stroke-width="2" fill="none" opacity=".6"/><rect x="14" y="138" width="20" height="9" rx="2" fill="#a5562f" opacity=".35"/>' : '') +
    `<rect x="59" y="82" width="5" height="26" rx="2.5" fill="#6d7579"/><rect x="${l >= 3 ? 18 : 22}" y="50" width="${l >= 3 ? 34 : 26}" height="15" rx="3" fill="${l >= 3 ? '#0f2433' : '#2d3a40'}"/><text x="35" y="61.4" text-anchor="middle" font-size="9.5" font-weight="700" fill="${b ? '#ff6b5a' : l >= 3 ? '#5fe0ff' : '#9ff0c0'}">${b ? '+11°' : '−18°'}</text><text x="38" y="92" text-anchor="middle" font-size="22" fill="#7fb7d6">❄</text>` + (l >= 3 ? '<rect x="11" y="35" width="58" height="3" fill="#5fe0ff" opacity=".8"/>' : '') + (b ? smoke(38, 34) : '');
}
function drawGrill(l, b, cc) {
  const px = cc === 'pizza', kb = cc === 'kebab'; let s = `<path d="M96 6h64l10 24H86z" fill="${l === 1 ? '#8f979b' : '#b9c2c7'}"/><rect x="117" y="0" width="22" height="7" fill="#7c8488"/><rect x="86" y="29" width="84" height="5" rx="2" fill="#6d7579"/>`;
  s += `<rect x="86" y="112" width="86" height="46" rx="4" fill="${l === 1 ? '#8b9296' : '#aeb8bd'}"/><rect x="92" y="122" width="34" height="30" rx="2" fill="#5f676b"/><rect x="132" y="122" width="34" height="30" rx="2" fill="#5f676b"/><rect x="83" y="106" width="92" height="9" rx="3" fill="#2a2624"/>`;
  if (px) s += `<rect x="92" y="120" width="74" height="32" rx="12" fill="#241a16"/><path class="flm" d="M108 150q-4-12 6-18q0 8 6 10q2-10 9-14q-1 10 8 13q4 6-2 9z" fill="#ff8a1f"/>`;
  else if (kb) s += `<rect x="126" y="62" width="4" height="46" fill="#6d7579"/><path d="M114 66q14-8 28 0l-5 36q-9 5-18 0z" fill="#9a5a34"/><path d="M116 74h24M117 84h22M119 94h18" stroke="#7a4226" stroke-width="2"/>`;
  else s += [98, 118, 139, 159].map((x, i) => `<ellipse cx="${x}" cy="106" rx="8.4" ry="3" fill="${['#8a4a2c', '#6d3a22', '#a8583a', '#7a4226'][i]}"/>`).join('');
  if (l >= 2 && !px && !kb) s += '<rect x="86" y="88" width="42" height="5" rx="2" fill="#dfe6e9"/><rect x="104" y="80" width="5" height="9" fill="#c0392b"/>';
  if (l >= 3) s += '<g class="arm"><rect x="164" y="60" width="5" height="48" fill="#e5e9eb"/><rect x="146" y="60" width="22" height="5" fill="#e5e9eb"/><circle cx="147" cy="64" r="5" fill="#ff9d2e"/></g>';
  return s + (b ? smoke(98, 96) : steam(128, 96, 3));
}
function drawFry(l, b) {
  const n = l === 1 ? 2 : 3, w = 62 / n; let s = `<rect x="180" y="112" width="68" height="46" rx="4" fill="${l === 1 ? '#8b9296' : '#aeb8bd'}"/><rect x="177" y="106" width="74" height="9" rx="3" fill="${l >= 3 ? '#e5e9eb' : '#6d7579'}"/>`;
  for (let i = 0; i < n; i++) { const x = 183 + i * w; s += `<rect x="${x}" y="107" width="${w - 3}" height="7" rx="1.5" fill="#c98a1c"/><rect x="${x + 2}" y="98" width="${w - 7}" height="11" rx="2" fill="none" stroke="#4c5458" stroke-width="1.6"/><g fill="#ffcf4a">${[0, 1, 2, 3].map(j => `<rect x="${x + 3 + j * (w - 10) / 3.4}" y="${97 + j % 2 * 2}" width="2.6" height="9" rx="1" transform="rotate(${j * 9 - 14} ${x + 5 + j * 4} 102)"/>`).join('')}</g><circle cx="${x + w / 2 - 2}" cy="136" r="4" fill="${b ? '#e23b2e' : '#46d07f'}"/>`; }
  return s + (b ? smoke(212, 98) : `<g>${[190, 204, 219, 234].map((x, i) => `<circle class="bbl" style="animation-delay:-${i * 0.4}s" cx="${x}" cy="110" r="1.7" fill="#ffe9a8"/>`).join('')}</g>`);
}
function drawTable(cc) {
  return `<rect x="256" y="114" width="76" height="44" rx="4" fill="#c9b49a"/><rect x="253" y="108" width="82" height="8" rx="3" fill="#efe3d1"/><rect x="262" y="124" width="64" height="4" rx="2" fill="#a8927a"/><rect x="262" y="136" width="64" height="4" rx="2" fill="#a8927a"/>` +
    `<g><path d="M262 108q0-8 9-8t9 8z" fill="#e3a04a"/><rect x="262" y="104" width="18" height="2.4" fill="#59b84f"/></g><rect x="287" y="98" width="11" height="10" rx="2" fill="#6cc24a"/><rect x="301" y="98" width="11" height="10" rx="2" fill="#d8402f"/><rect x="315" y="98" width="11" height="10" rx="2" fill="#ffd35a"/>`;
}
function drawTill(l, b, c1, c2, truck) {
  const one = x => `<rect x="${x}" y="178" width="28" height="18" rx="3" fill="#4a4f57"/><rect x="${x + 4}" y="181" width="20" height="8" rx="1.5" fill="${b ? '#5a1f1a' : '#8ff0c4'}"/><rect x="${x + 7}" y="172" width="14" height="7" rx="1.5" fill="#6a7079"/>`; let s = one(130); if (l >= 3) s += one(212);
  if (l >= 2 && !truck) { const K2 = l >= 3 ? [6, 40, 74] : [6, 40]; s += K2.map(x => `<g><rect x="${x}" y="238" width="26" height="62" rx="5" fill="#2f3238"/><rect x="${x + 3}" y="242" width="20" height="34" rx="2" fill="${b ? '#401815' : '#fff6e2'}"/><rect x="${x + 6}" y="246" width="14" height="8" rx="1.5" fill="${c1}"/><rect x="${x + 6}" y="257" width="6" height="6" rx="1" fill="${c2}"/><rect x="${x + 14}" y="257" width="6" height="6" rx="1" fill="#59b84f"/><rect x="${x + 7}" y="280" width="12" height="3" rx="1.5" fill="#6a7079"/></g>`).join(''); }
  return s + (b ? smoke(146, 172) : '');
}
const drawIce = b => `<g transform="translate(-38 0)"><rect x="208" y="148" width="34" height="48" rx="5" fill="#e9eef0"/><rect x="212" y="153" width="26" height="12" rx="2" fill="#ff8fb5"/><rect x="221" y="166" width="8" height="8" fill="#9aa3a8"/><path d="M219 190l6 5h0l6-5z" fill="#d9a05a"/><path d="M219 189q-1-6 6-7q7 1 6 7z" fill="#fff4dd"/>` + (b ? `<rect x="205" y="175" width="40" height="13" rx="2" fill="#ffd84d" transform="rotate(-7 225 182)"/><text x="225" y="185" text-anchor="middle" font-size="7.4" font-weight="700" fill="#2a1610" transform="rotate(-7 225 182)">EN PANNE</text>` : '') + '</g>';
function drawTv(l, c1) { const sc1 = x => `<rect x="${x}" y="164" width="44" height="28" rx="3" fill="#17181c"/><rect x="${x + 2.5}" y="166.5" width="39" height="23" rx="1.5" fill="#3f9a57"/><path d="M${x + 22} 166v24M${x + 2} 178h4M${x + 38} 178h4" stroke="#fff" stroke-width="1" opacity=".7"/><circle class="ball" cx="${x + 14}" cy="178" r="2" fill="#fff"/>`; return sc1(258) + (l >= 2 ? sc1(306) : ''); }
function drawWc(l) { return `<rect x="352" y="176" width="42" height="72" rx="3" fill="${l === 1 ? '#8a6f58' : l === 2 ? '#4d7f8f' : '#2b2b38'}"/><rect x="356" y="180" width="34" height="64" rx="2" fill="${l === 1 ? '#a4876c' : l === 2 ? '#66a0b2' : '#3b3b4d'}"/><circle cx="385" cy="214" r="2.4" fill="#ffd35a"/><text x="373" y="205" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">WC</text>` + (l === 1 ? '<path d="M358 236q6-4 11 1" stroke="#4a3a2c" stroke-width="2" fill="none"/>' : '') + (l >= 3 ? '<rect x="350" y="172" width="46" height="4" rx="2" fill="#ff7ad1" class="neon"/>' : ''); }
function drawTerr(l) { return `<rect x="256" y="196" width="46" height="52" rx="2" fill="#7a5236"/><rect x="259" y="199" width="19" height="49" fill="#a9e0f5"/><rect x="280" y="199" width="19" height="49" fill="#a9e0f5"/><path d="M262 226q17-20 34 0z" fill="#ff8a1f"/><path d="M279 222v24" stroke="#fff" stroke-width="2"/><rect x="268" y="238" width="22" height="3" fill="#fff"/>` + (l >= 2 ? '<circle cx="263" cy="243" r="5" fill="#3f9a57"/><circle cx="295" cy="243" r="5" fill="#3f9a57"/>' : ''); }
function drawDeco(l, c1, c2, nm) {
  if (!l) return ''; let s = `<rect x="311" y="200" width="30" height="22" rx="2" fill="${c1}"/><rect x="314" y="203" width="24" height="16" fill="${c2}"/><text x="326" y="215" text-anchor="middle" font-size="11">🍔</text><g><path d="M330 248h-12l-2-13h16z" fill="#a5562f"/><path d="M324 236q-12-4-9-15q9 2 9 12q-2-14 6-17q5 9-4 19q6-8 12-6q0 8-12 8z" fill="#3f9a57"/></g>`;
  if (l >= 2) s += `<text x="374" y="168" text-anchor="middle" font-size="14" font-family="'Lilita One',sans-serif" fill="none" stroke="#ff5fa8" stroke-width="1.1" class="neon">MIAM</text>`;
  return s;
}
const drawPlay = b => `<g><rect x="318" y="404" width="76" height="30" rx="9" fill="#3b82c4"/>${[326, 340, 354, 368, 382, 333, 347, 361, 375].map((x, i) => `<circle cx="${x}" cy="${i < 5 ? 410 : 403}" r="7" fill="${['#ffd35a', '#e23b2e', '#46d07f', '#ff8fb5', '#fff'][i % 5]}"/>`).join('')}<path d="M330 340v64M344 340v64M330 352h14M330 366h14M330 380h14" stroke="#d8402f" stroke-width="4" stroke-linecap="round"/><path d="M344 344q30 4 42 58" stroke="#ffbe2e" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M326 340h24l-12-15z" fill="#46d07f"/></g>` + (b ? smoke(350, 342) : '');
const drawSono = l => l ? `<g><rect x="377" y="6" width="20" height="30" rx="3" fill="#24262b"/><circle cx="387" cy="15" r="4" fill="#5b616b"/><circle class="woof" cx="387" cy="27" r="6.4" fill="#5b616b"/></g>` : '';
const ghost = (k, x, y, w, h, t) => hot('e:' + k, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="rgba(255,190,46,.2)" stroke="#e8960a" stroke-width="2" stroke-dasharray="6 4"/>${h > 40 ? `<text x="${x + w / 2}" y="${y + h / 2 + 1}" text-anchor="middle" font-size="19" font-weight="700" fill="#b46a00">＋</text>` : ''}${pill(x + w / 2, h > 40 ? y + h - 9 : y + h / 2 + 3, h > 40 ? t : '＋ ' + t, '#e8960a', '#2a1610')}`, 'class="gho"');

// ---------- La scène complète ----------
// o : kind, c1, c2, name, cc, eq, brk, at {poste: personne|'me'}, more [personnes en renfort], load 0-1, mood, regs, spots, truck, drv, seed, own
function interior(o) {
  const T = o.kind === 'truck', E1 = o.eq || {}, B = o.brk || {}, L = k => E1[k] == null ? 0 : E1[k], un = {top: o.c1, cap: o.c1}, id = 'in' + (++SCN), at = o.at || {}; let s = '';
  s += `<defs><pattern id="${id}t" width="22" height="15" patternUnits="userSpaceOnUse"><rect width="22" height="15" fill="var(--itile)"/><path d="M0 0h22M0 0v15" stroke="var(--itil2)" stroke-width="1.2"/></pattern><pattern id="${id}f" width="56" height="40" patternUnits="userSpaceOnUse"><rect width="56" height="40" fill="var(--ifl1)"/><rect width="28" height="20" fill="var(--ifl2)"/><rect x="28" y="20" width="28" height="20" fill="var(--ifl2)"/></pattern><pattern id="${id}w" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="var(--ifl3)"/><path d="M0 0L24 12L48 0M0 12L24 24L48 12M0 24L24 36M48 24L24 36M24 0v12M0 12v12M48 12v12" stroke="rgba(70,30,10,.28)" stroke-width="1.6" fill="none"/></pattern></defs>`;
  // cuisine
  s += `<rect width="400" height="160" fill="url(#${id}t)"/><rect y="156" width="400" height="44" fill="var(--ikf)"/><path d="M0 170h400M0 184h400" stroke="rgba(0,0,0,.08)"/>`;
  s += `<rect x="184" y="30" width="138" height="4" rx="2" fill="#8a6a50"/>${[190, 203, 216, 236, 250, 264, 284, 300].map((x, i) => i < 3 ? `<path d="M${x} 30l1.5-15h8l1.5 15z" fill="${i % 2 ? o.c2 : o.c1}"/>` : i < 6 ? `<rect x="${x}" y="${18 + i % 2 * 3}" width="12" height="${12 - i % 2 * 3}" rx="1" fill="${i % 2 ? '#e9d3b0' : '#d6b58a'}"/>` : `<rect x="${x}" y="16" width="9" height="14" rx="3" fill="${i % 2 ? '#d8402f' : '#ffd35a'}"/><rect x="${x + 3}" y="12" width="3" height="5" fill="#fff"/>`).join('')}`;
  s += hot('e:froid', drawCold(L('froid') || 1, B.froid) + (o.eom ? `<g transform="rotate(-4 34 128)"><rect x="18" y="106" width="32" height="41" rx="2" fill="#fffdf4" stroke="rgba(0,0,0,.2)"/><rect x="21" y="109" width="26" height="26" fill="#ffe08a"/><svg x="21" y="109" width="26" height="26" viewBox="3 2 42 42">${faceIn(o.eom, {top: o.c1})}</svg><text x="34" y="144" text-anchor="middle" font-size="7.6" fill="#b46a00">★★★</text><circle cx="34" cy="106" r="2.6" fill="#d8402f"/></g>` : ''));
  // le fond à droite : fenêtre du drive ou saison
  if (o.drv) s += `<rect x="342" y="34" width="56" height="58" rx="4" fill="#4c5458"/><rect x="345" y="37" width="50" height="52" fill="#a9d8ee"/><g class="car2"><rect x="350" y="62" width="52" height="22" rx="8" fill="#e0701a"/><path d="M360 63q4-13 16-13h14v13z" fill="#e0701a"/><path d="M364 62q3-8 11-8h10v8z" fill="#d6f0fa"/><circle cx="364" cy="85" r="5.4" fill="#222"/></g>`;
  else s += seasonWin(332, 36, 38, 46);
  s += hot('e:son', drawSono(L('son')));
  // les gens de la cuisine, puis leur poste devant eux
  const PX = {grill: [128, 116], frites: [214, 116], montage: [294, 116], drive: [366, 134]}, who = k => { const p = at[k]; if (!p || p.dup) return ''; const M = p === 'me' || p.me, q = M ? me() : p, [x, y] = PX[k]; let r = bust(q, x, y, 1.28, un); const e = M ? null : mark(p); if (e) r += bubble(Math.min(x + 24, 378), y - 62, e); return hot(M ? 'me' : 'p:' + p.id, r); };
  const tag = (k, x, y) => { const p = at[k]; if (p && p.dup) return hot('p:' + p.dup.id, pill(x, y, first(p.dup).slice(0, 8) + ' ×2', 'rgba(150,40,25,.85)')); const M = p === 'me' || (p && p.me); return p ? hot(M ? 'me' : 'p:' + p.id, pill(x, y, M ? 'Toi' : first(p).slice(0, 11), M ? '#e8960a' : null, M ? '#2a1610' : null)) : ''; };
  s += who('grill') + hot('e:grill', drawGrill(L('grill') || 1, B.grill, o.cc)) + tag('grill', 129, 128) + who('frites') + hot('e:frite', drawFry(L('frite') || 1, B.frite)) + tag('frites', 214, 128) + who('montage') + hot('e:menu', drawTable(o.cc)) + tag('montage', 294, 133);
  if (o.drv) s += who('drive') + `<rect x="338" y="130" width="60" height="28" rx="4" fill="#8b9296"/><rect x="336" y="126" width="64" height="7" rx="3" fill="#dfe6e9"/>` + tag('drive', 368, 148);
  // la salle
  if (T) s += `<rect y="196" width="400" height="244" fill="var(--walk)"/><path d="M0 300h400M0 370h400M130 196v244M270 196v244" stroke="rgba(0,0,0,.08)" stroke-width="2"/><rect y="418" width="400" height="22" fill="var(--road)"/>`;
  else s += `<rect y="246" width="400" height="194" fill="url(#${id}${L('deco') >= 3 ? 'w' : 'f'})"/>${L('deco') >= 3 ? `<rect y="247" width="250" height="16" fill="${o.c2}" opacity=".35"/>` : ''}<rect x="250" y="158" width="150" height="90" fill="${L('deco') >= 2 ? 'var(--iwal2)' : 'var(--iwall)'}"/><rect x="250" y="244" width="150" height="5" fill="rgba(90,50,20,.45)"/>`;
  if (!T) { if (L('ecran')) s += hot('e:ecran', drawTv(L('ecran'), o.c1)); s += hot('e:deco', drawDeco(L('deco'), o.c1, o.c2)); s += hot('e:wc', drawWc(L('wc') || 1)); if (L('terrasse')) s += hot('e:terrasse', drawTerr(L('terrasse'))); }
  // le comptoir et la caisse
  const cw = T ? 400 : 250; { const p = at.caisse; if (p && !p.dup) { const M = p === 'me' || p.me, q = M ? me() : p; let r = bust(q, 100, 200, 1.28, un); const e = M ? null : mark(p); if (e) r += bubble(70, 143, e); s += hot(M ? 'me' : 'p:' + p.id, r); } }
  { const p = o.meFree ? 'me' : (o.more || [])[0]; if (p) { const M = p === 'me', q = M ? me() : p; let r = bust(q, 36, 200, 1.18, un); if (!M && mark(p)) r += bubble(20, 139, mark(p)); s += hot(M ? 'me' : 'p:' + p.id, r); } }
  s += `<rect y="194" width="${cw}" height="9" rx="2" fill="#f0e2cc"/><rect y="202" width="${cw}" height="46" fill="${o.c1}"/><rect y="212" width="${cw}" height="6" fill="${o.c2}"/><rect y="240" width="${cw}" height="8" fill="rgba(0,0,0,.2)"/><text x="${T ? 200 : 125}" y="235" text-anchor="middle" font-family="'Lilita One',Barlow,sans-serif" font-size="${Math.min(17, 215 / Math.max(6, (o.name || '').length) * 1.75).toFixed(1)}" fill="${o.c2}">${esc((o.name || '').slice(0, 22))}</text>`;
  s += hot('e:caisse', drawTill(L('caisse') || 1, B.caisse, o.c1, o.c2, T)) + tag('caisse', 100, 209) + (o.meFree ? hot('me', pill(36, 209, 'Toi', '#e8960a', '#2a1610')) : (o.more || [])[0] ? hot('p:' + o.more[0].id, pill(36, 209, first(o.more[0]).slice(0, 10))) : ''); if (L('glace')) s += hot('e:glace', drawIce(B.glace));
  // les tables et les clients
  const ld = clamp(o.load || 0, 0, 1), md = o.mood || 60, regs = (o.regs || []).slice(0, 4); let sit = Math.round(ld * 8), q = Math.round(ld * ld * 5 + (ld > 0.1 ? 0.6 : 0)), ci = 0;
  if (T) { q = Math.round(ld * 7); sit = L('terrasse') ? Math.round(ld * 6) : Math.min(3, Math.round(ld * 3)); if (L('deco')) s += `<path d="M0 252q60 22 130 4t140 4t130-6" stroke="#4a3a30" stroke-width="1.4" fill="none"/>${[20, 60, 100, 140, 185, 228, 268, 312, 356].map((x, i) => `<circle class="neon" cx="${x}" cy="${262 + Math.sin(i * 1.3) * 4}" r="4" fill="${['#ffd35a', '#ff8fb5', '#8ff0c4'][i % 3]}"/>`).join('')}`; }
  const lv = L('tables') || 1, TB = T ? [[80, 402], [200, 402], [320, 402]] : [[62, 356], [168, 356], [274, 356], [62, 430], [168, 430], [274, 430]], seat = [];
  TB.forEach(([x, y], i) => { if (!T && L('jeux') && i === 5) x -= 10; seat.push([x - 21, y], [x + 21, y]); });
  const ord2 = T ? [0, 3, 4, 1, 2, 5] : [0, 5, 2, 7, 9, 3, 10, 6, 1, 8, 4, 11], pl = {}; regs.forEach((g, i) => { pl[ord2[i]] = {r: g}; }); for (let i = regs.length; i < ord2.length && ci < sit; i++) { pl[ord2[i]] = {c: ci++}; }
  // les saletés, là où il reste de la place
  const nq = Math.min(q, T ? 6 : 4), qx = i => (T ? 64 : 112) + i * (T ? 50 : 38), occ = [], box = (x, y, w, h) => occ.push([x - w / 2 - 10, y - h - 8, x + w / 2 + 10, y + 12]);
  for (let i = 0; i < nq; i++) box(qx(i), 322, 40, 74); for (const k in pl) box(seat[k][0], seat[k][1], 44, 46); for (const [x, y] of TB) box(x, y, 88, 8);
  if (at.salle && !at.salle.dup) box(354, T ? 370 : 344, 68, 96); if (T) box(200, 440, 400, 14); if (o.sur && !o.sur.d) box(316, T ? 300 : 306, 70, 54); if (o.deliv && !T) box(20, L('caisse') >= 2 ? 330 : 296, 34, 26);
  if (!T && L('caisse') >= 2) box(L('caisse') >= 3 ? 53 : 36, 296, L('caisse') >= 3 ? 96 : 60, 54); if (!T && L('jeux')) box(356, 434, 80, 104); else if (!T && L('deco') >= 2) box(361, 432, 50, 64); if (o.meFree || (o.more || [])[0]) box(36, 196, 40, 48); if (at.caisse && !at.caisse.dup) box(100, 196, 44, 48);
  for (const k in pl) if (pl[k].r) box(seat[k][0] + 20, seat[k][1] - 40, 34, 22);
  for (let i = 0; i < nq; i++) s += hot('c:' + (20 + i), fromBack(o.seed, i, qx(i), 318 + (i % 2) * 5, 0.82));
  TB.forEach(([x, y], i) => {
    if (!T && L('jeux') && i === 5) x -= 10; let g = '';
    if (!T && lv === 2) g += `<rect x="${x - 46}" y="${y - 46}" width="92" height="42" rx="10" fill="${o.c1}" opacity=".9"/><path d="M${x - 23} ${y - 44}v36M${x} ${y - 44}v36M${x + 23} ${y - 44}v36" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`;
    if (!T && lv >= 3) g += `<rect x="${x - 44}" y="${y - 40}" width="36" height="36" rx="12" fill="#c9a06a"/><rect x="${x + 8}" y="${y - 40}" width="36" height="36" rx="12" fill="#c9a06a"/>`;
    if (!T && lv === 1) g += `<rect x="${x - 38}" y="${y - 34}" width="24" height="30" rx="3" fill="#9a8b7c"/><rect x="${x + 14}" y="${y - 34}" width="24" height="30" rx="3" fill="#9a8b7c"/>`;
    s += g; for (const d of [0, 1]) { const z = pl[i * 2 + d]; if (!z) continue; const sx = x + (d ? 21 : -21); if (z.r) { const D = REGS[z.r.k]; s += hot('r:' + z.r.k, bust({id: 'reg' + z.r.k, n: D.n, g: D.g, e: D.e, age: D.age, mood: 40 + z.r.rel * 0.55, nrj: 80}, sx, y - 2, 0.94, {}) + (z.r.s < 3 && z.r.at <= S.t ? bubble(sx + 18, y - 46, '❗') : z.r.rel >= 75 ? bubble(sx + 18, y - 46, '❤️') : '')); } else s += hot('c:' + z.c, bust(custom(o.seed, z.c, md), sx, y - 2, 0.94, {})); }
    const busy = pl[i * 2] || pl[i * 2 + 1], w = T ? 34 : 42;
    s += hot(T ? 'e:terrasse' : 'e:tables', (T && !L('terrasse') ? `<rect x="${x - 3}" y="${y - 6}" width="6" height="22" fill="#6d5a4a"/><ellipse cx="${x}" cy="${y - 5}" rx="22" ry="5.5" fill="#d9c7ae"/>` : `<rect x="${x - 4}" y="${y - 2}" width="8" height="14" fill="#6d5a4a"/><g ${lv === 1 && !T && i % 3 === 1 ? `transform="rotate(3 ${x} ${y})"` : ''}><rect x="${x - w}" y="${y - 9}" width="${w * 2}" height="9" rx="${lv >= 3 ? 4.5 : 2.5}" fill="${lv === 1 ? '#c4a884' : lv === 2 ? '#f0e2cc' : '#4a3a30'}"/><rect x="${x - w}" y="${y - 2}" width="${w * 2}" height="3" rx="1.5" fill="rgba(0,0,0,.18)"/></g>`) + (T && L('terrasse') ? `<path d="M${x} ${y - 4}v-66" stroke="#fff" stroke-width="3"/><path d="M${x - 44} ${y - 64}q44-34 88 0z" fill="${i % 2 ? o.c2 : o.c1}"/>` : '') +
      (busy ? `<rect x="${x - 14}" y="${y - 12}" width="28" height="3.4" rx="1.5" fill="#d8402f"/><path d="M${x - 9} ${y - 12}q0-7 7-7t7 7z" fill="#e3a04a"/><path d="M${x + 7} ${y - 12}l1-9h5l1 9z" fill="#fff"/>` : ''));
  });
  if (!T && L('jeux')) s += hot('e:jeux', drawPlay(B.jeux)); else if (!T && L('deco') >= 2) s += `<g><path d="M372 432h-24l-3-24h30z" fill="${o.c1}"/><path d="M360 410q-24-8-18-34q18 6 18 28q-3-32 13-38q11 20-9 42q14-18 28-12q0 18-32 14z" fill="#3f9a57"/></g>`;
  { const p = at.salle; if (p && !p.dup) { const M = p === 'me' || p.me, q2 = M ? me() : p, X = T ? 352 : 350, Y = T ? 356 : 330; let r = `<path d="M${X + 22} ${Y - 58}l12 54" stroke="#8a6a50" stroke-width="3.4" stroke-linecap="round"/><path d="M${X + 24} ${Y - 5}h20l4 8h-28z" fill="#e8eef0"/>` + stand(q2, X, Y, 0.92, Object.assign({apron: o.c2}, un)); const e = M ? null : mark(p); if (e) r += bubble(X + 20, Y - 84, e); s += hot(M ? 'me' : 'p:' + p.id, r + pill(X, Y + 7, M ? 'Toi' : first(p).slice(0, 11), M ? '#e8960a' : null, M ? '#2a1610' : null)); } }
  if (o.deliv && !T) s += hot('c:40', `<g class="hop" style="animation-duration:2.6s"><text x="20" y="${L('caisse') >= 2 ? 330 : 296}" text-anchor="middle" font-size="27">🛵</text></g>`);
  if (o.sur && !o.sur.d && SURP[o.sur.k]) { const X = 306, Y = T ? 300 : 306; s += hot('s:' + o.sur.k, `<ellipse cx="${X}" cy="${Y + 3}" rx="17" ry="4.5" fill="rgba(0,0,0,.18)"/><g class="hop"><text x="${X}" y="${Y}" text-anchor="middle" font-size="37">${SURP[o.sur.k][0]}</text></g>` + bubble(X + 21, Y - 42, '❓')); }
  (o.spots || []).forEach((t, i) => {
    const all = DIRT[t.z] || FLOOR, vf = ([x, y]) => !occ.some(r => x > r[0] && x < r[2] && y > r[1] && y < r[3]); let Z = all.filter(vf); if (Z.length < 5) Z = Z.concat(FLOOR.filter(vf)); if (!Z.length) Z = all; const st = [7, 5, 3, 11].find(v => Z.length % v) || 1, [x, y] = Z[(hsh(o.seed + t.z) + (t.j == null ? i : t.j) * st) % Z.length], [d, c] = SPSH[t.i % 6];
    s += `<g data-a="spot" data-i="${i}" transform="translate(${x} ${y})"><circle r="18" fill="transparent"/><path d="${d}" fill="${c}" opacity=".85"/><path d="${d}" fill="none" stroke="#fff" opacity=".3" transform="scale(.6)"/><g class="fly"><circle cx="9" cy="-11" r="1.6" fill="#1d1715"/></g></g>`;
  });
  if (INEDIT && o.own) { const F = {son: [340, 4, 58, 26, 'Sono'], glace: [166, 150, 42, 44, 'Glaces'], ecran: [254, 162, 62, 28, 'Écran'], terrasse: T ? [276, 330, 90, 60, 'Terrasse'] : [254, 196, 50, 50, 'Terrasse'], deco: [308, 196, 40, 50, 'Déco'], jeux: [318, 350, 76, 78, 'Jeux']}; for (const k in F) if (!L(k) && (o.can || []).includes(k)) s += ghost(k, ...F[k]); }
  if (o.closed) s += `<rect width="400" height="440" fill="rgba(20,10,6,.45)"/><g transform="rotate(-8 200 210)"><rect x="96" y="188" width="208" height="44" rx="6" fill="#c42d22"/><text x="200" y="220" text-anchor="middle" font-family="'Lilita One',sans-serif" font-size="28" fill="#fff">FERMÉ</text></g>`;
  return `<svg viewBox="0 0 400 440" class="inside" role="img" aria-label="Vue intérieure : ${esc(o.name || 'le resto')}">${s}</svg>`;
}
// petit signe au-dessus d'une tête
function mark(p) { if (!p || !p.v2) return null; return storyDue(p) ? '❗' : bdayDue(p) ? '🎂' : p.nrj < 25 ? '💤' : p.mood < 26 ? '💢' : p.fl && p.fl.fault ? '👀' : p.mood >= 84 ? '🎵' : null; }

// ---------- Assemblage pour un vrai resto ----------
function unitInside(u) {
  const R = rs(u), b = unitBrand(u), L = u.last, T = teamOf(u).filter(p => !(p.off > 0)), at = {}, vu = {}; for (const k of postsOf(u)) { const v = u.posts && u.posts[k], p = v === 'me' ? 'me' : PP(v); at[k] = p && p !== 'me' && vu[v] ? {dup: p} : p; vu[v] = 1; }
  const used = Object.values(u.posts || {}), more = T.filter(p => !used.includes(p.id)), kc = KINDS[u.kind].cap;
  return interior({own: 1, kind: u.kind, c1: b.c1, c2: b.c2, cc: b.cc, name: b.name, eq: R.eq, brk: R.brk, at, more, drv: u.kind === 'drive', load: u.closed > 0 ? 0 : L && L.served ? clamp(L.served / kc * 1.05, 0.12, 1) : 0.4, mood: 20 + (u.R - 1) * 18, regs: R.regs, spots: R.sp, sur: R.sur, deliv: u.delivery, eom: R.eom && S.t - R.eom.t <= 1 ? PP(R.eom.id) : null, seed: u.id + S.t, closed: u.closed > 0, can: eqList(u), meFree: bossHere(u) && !used.includes('me')});
}
// ---------- … et pour le resto où tu bosses ----------
function jobInside() {
  const j = S.job, R = RIVALS[j.ch], T = jobTeam(), posts = jobPosts(), at = {}, left = T.slice(), lead = j.lead && j.rank >= 3 && j.rank <= 6;
  if (lead) { const vu = {}; for (const k of posts) { const v = j.lead.posts[k], p = v === 'me' ? 'me' : PP(v); at[k] = p && p !== 'me' && vu[v] ? {dup: p} : p; vu[v] = 1; } } else { at[j.post] = 'me'; for (const k of posts) if (k !== j.post && left.length) { left.sort((a, b) => ((b.sk || {})[k] || 0) - ((a.sk || {})[k] || 0) || (a.id < b.id ? -1 : 1)); at[k] = left.shift(); } }
  const lv = R.N > 70 ? 3 : 2, h = hsh(j.ch), used = Object.values(at).filter(x => x && x.id).map(x => x.id);
  return interior({kind: 'resto', c1: R.c1, c2: R.c2, cc: R.cc, name: R.n, eq: {grill: lv - 1, frite: 2, froid: lv - 1, caisse: lv, tables: 1 + h % 3, wc: 1 + (h >>> 3) % 2, deco: 1 + (h >>> 5) % 2, ecran: (h >>> 7) % 2, glace: 1, son: 0, jeux: R.fr.k.includes('drive') ? 1 : 0}, brk: (S.t + h) % 3 ? {glace: 1} : {}, at, more: T.filter(p => !used.includes(p.id)), drv: posts.includes('drive'), load: 0.45 + (hsh(j.ch + S.t) % 45) / 100, mood: 55, regs: [], spots: [], sur: j.sur, eom: j.eomL === 'me' ? me() : PP(j.eomL), seed: 'j' + S.t, meFree: lead && !Object.values(j.lead.posts).includes('me')});
}
// ce que disent les clients quand on les touche
function custSay(u, i) {
  if (i === 40) return pick(['🛵 « J’attends la commande 212. Depuis la 180. »', '🛵 « Quatrième étage, sans ascenseur, avec un chien. J’y retourne. »', '🛵 « Vos sacs sont les seuls qui ne fuient pas. »']);
  if (!u) return pick(['« Un grand menu, sans rien. — Sans rien ? — Sans rien dedans. »', '« Vous êtes nouveau ? Vous avez l’air perdu. »', '« C’est long. J’ai connu des hivers plus courts. »', '« Je viens pour les toilettes. Mais ça sent bon. »', '« Souriez, c’est contagieux. »', '« Mon numéro, c’est le 84. On en est au 12. »']);
  if (u.br === 'own' && hsh(u.id + S.t + 'mk' + i) % 100 < 34) { const s = mkSay(u); if (s) return /^«/.test(s) ? s : '« ' + s + ' »'; }
  const r = calcUnit(u), F = [['clean', (u.clean - 62) / 22], ['speed', (r.speed - 0.86) * 5], ['food', (r.Q - 52) / 20], ['price', (0.95 - r.P) * 3 + (r.Q - 50) / 60], ['deco', (rs(u).eq.deco || 0) * 0.9 - 0.7]], w = F[hsh(u.id + S.t + i) % F.length]; if (i >= 20) { const q = r.load; return q > 1.02 ? '« Vingt minutes que j’attends. J’ai fait un ami dans la file. »' : q > 0.85 ? '« Ça avance. Doucement, mais ça avance. »' : '« Déjà mon tour ? Je n’ai pas encore choisi ! »'; }
  const a = REVS[w[0]][w[1] > 0 ? 'p' : 'm'].filter(x => !/\{p\}/.test(x)); return '« ' + a[hsh(i + u.id + S.t) % a.length] + ' »';
}
