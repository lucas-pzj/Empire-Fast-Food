'use strict';
// ===================== INTERFACE =====================
const $ = s => document.querySelector(s);
let NG = {ctry: 'fr', start: 'equipier', name: '', sur: '', chain: 'macdollar', concept: 'burger', brandName: '', color: 'rouge', kind: 'snack', city: 'lyon', loc: 'centre', fbrand: 'kwik', fkind: 'resto', fcity: 'lyon', floc: 'commerce'};
let VIEW = 'game';   // 'game' | 'start'

// ---------- Dessin : la devanture ----------
let SCN = 0;
function tree(x, y) { return `<g><rect x="${x - 2}" y="${y - 14}" width="4" height="16" fill="#7a4e2d"/><circle cx="${x}" cy="${y - 20}" r="11" fill="#3f9a57"/><circle cx="${x + 4}" cy="${y - 24}" r="6" fill="#59b56e"/></g>`; }
const PANTS = ['#1f2430', '#39424f', '#5a5048', '#20345c', '#2b2b2b', '#6a6f78'];
// Une personne en pied (boîte 48 × 100, ancrée aux pieds) : la même que dans les autres Empire
function guy(p, x, y, o) {
  o = o || {}; const z = hsh('b' + (p.id || p.n)), top = o.top || TOPS[z % TOPS.length], pant = o.pant || PANTS[(z >>> 5) % PANTS.length], k = o.s || 0.46, f = o.flip ? -1 : 1;
  let s = '';
  if (o.sit) s += `<path d="M12 66h26q4 0 4 5v6h-30z" fill="${pant}"/><rect x="34" y="72" width="8" height="21" rx="3" fill="${pant}"/><rect x="25" y="72" width="8" height="21" rx="3" fill="${pant}"/><path d="M24 92h11q4 0 4 5h-15zM33 92h11q4 0 4 5h-15z" fill="#f3f1ec"/>`;
  else s += `<rect x="14" y="66" width="9" height="28" rx="3" fill="${pant}"/><rect x="25" y="66" width="9" height="28" rx="3" fill="${pant}"/><path d="M11 93h12v5h-14q0-4 2-5zM25 93h12q2 1 2 5h-14z" fill="#f3f1ec"/>`;
  s += `<path d="M8 49c0-7 5-9 16-9s16 2 16 9v19q0 3-3 3H11q-3 0-3-3z" fill="${top}"/>`;
  if ((z >>> 9) % 3 !== 0) s += `<path d="M10.500 47v22M37.500 47v22" stroke="#fff" stroke-width="1.800" opacity=".7"/>`;
  s += o.wave ? `<path class="wv" d="M37 50q9-6 9-20" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M11 50q-6 9-3 17" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/>` : o.phone ? `<path d="M37 50q8 4 1-12" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="34" y="21" width="5" height="10" rx="1.500" fill="#15171c"/><path d="M11 50q-6 9-3 17" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<path d="M37 50q6 9 2 18M11 50q-6 9-2 18" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if (o.bag) s += `<path d="M13 43L34 63" stroke="#1c1d22" stroke-width="2.400"/><rect x="28" y="60" width="13" height="9" rx="2" fill="#1c1d22"/><rect x="31" y="63" width="7" height="1.800" fill="#f0b429"/>`;
  s += faceIn(p, {top, cap: o.cap, mood: o.mood});
  const g = `<g transform="translate(${x} ${y}) scale(${(k * f).toFixed(3)} ${k}) translate(-24 -98)"><g class="${o.still ? '' : 'bobp'}" style="animation-delay:${((z % 17) / 10).toFixed(1)}s">${s}</g></g>`;
  return g;
}
function person(x, i) { const t = ['\u{1F3FB}', '\u{1F3FC}', '\u{1F3FD}', '\u{1F3FE}', '\u{1F3FF}', '\u{1F3FC}'], k = 'cl' + S_SEED() + i, h = hsh(k); return guy({id: k, n: 'x', g: h % 5 < 3 ? 'h' : 'f', e: '👤' + t[(h >>> 4) % 6], age: 18 + (h >>> 8) % 45, mood: 50 + (h >>> 12) % 45, nrj: 70}, x, 162 + (i % 2) * 2, {s: 0.4, flip: i % 3 === 0}); }
const S_SEED = () => S ? S.t % 6 : 0;
// toi derrière la vitre ou le comptoir, coupé à la taille
const meBust = (x, y, cap) => S ? `<svg x="${x - 16}" y="${y - 31}" width="32" height="31" viewBox="0 1.500 48 46.500">${faceIn(me(), {top: '#fffaf0', cap})}</svg>` : '';
function awning(x, y, w, n, c1, c2) {
  const sw = w / n; let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${x + i * sw}" y="${y}" width="${sw + 0.5}" height="12" fill="${i % 2 ? '#fffaf0' : c2}"/><circle cx="${x + i * sw + sw / 2}" cy="${y + 12}" r="${sw / 2}" fill="${i % 2 ? '#fffaf0' : c2}"/>`;
  return s + `<rect x="${x}" y="${y}" width="${w}" height="3" fill="${c1}"/>`;
}
function signText(x, y, w, nm, raw, base, fill) {
  const f = Math.max(8, Math.min(base, w / Math.max(4, raw.length) * 1.8));
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Lilita One',Barlow,sans-serif" font-size="${f.toFixed(1)}" fill="${fill}">${nm}</text>`;
}
const BUILD = {
  truck(c1, c2, nm, raw, me, lg) {
    return `<ellipse cx="215" cy="170" rx="122" ry="6" fill="rgba(0,0,0,.2)"/>
<rect x="96" y="88" width="200" height="70" rx="12" fill="${c1}"/><rect x="96" y="142" width="200" height="16" rx="6" fill="rgba(0,0,0,.18)"/>
<path d="M294 100h30q16 0 21 16l7 26v16h-58z" fill="${c1}"/><path d="M300 106h22q9 0 12 10l4 16h-38z" fill="var(--win)"/>
<rect x="114" y="104" width="124" height="32" rx="4" fill="#2a1610"/>${me ? meBust(176, 135, c2) : ''}<rect x="108" y="134" width="136" height="7" rx="2" fill="#f2e8dc"/>
${awning(108, 92, 136, 6, c1, c2)}
<rect x="118" y="60" width="156" height="28" rx="9" fill="${c2}" stroke="${c1}" stroke-width="3"/>${signText(196, 80, 140, nm, raw, 17, c1)}${lg ? logoAt(lg, raw, 250, 101, 36) : ''}
<circle cx="136" cy="160" r="13" fill="#1d1d1d"/><circle cx="136" cy="160" r="5" fill="#a5a5a5"/><circle cx="312" cy="160" r="13" fill="#1d1d1d"/><circle cx="312" cy="160" r="5" fill="#a5a5a5"/>
<g fill="#fff" opacity=".55"><circle cx="252" cy="52" r="5"/><circle cx="259" cy="42" r="7"/><circle cx="268" cy="30" r="8"/></g>`;
  },
  snack(c1, c2, nm, raw, me, lg) {
    return `<ellipse cx="200" cy="163" rx="108" ry="5" fill="rgba(0,0,0,.16)"/>
<rect x="98" y="62" width="204" height="98" fill="var(--wall)"/><rect x="98" y="62" width="14" height="98" fill="rgba(0,0,0,.08)"/>
<rect x="106" y="68" width="188" height="28" rx="6" fill="${c1}"/>${lg ? logoAt(lg, raw, 109, 68.500, 27) + signText(213, 88, 148, nm, raw, 18, c2) : signText(200, 88, 176, nm, raw, 18, c2)}
${awning(102, 98, 196, 8, c1, c2)}
<rect x="114" y="118" width="106" height="38" rx="3" fill="var(--win)"/><rect x="114" y="142" width="106" height="14" fill="rgba(0,0,0,.12)"/>${me ? meBust(150, 156, c1) : ''}
<rect x="232" y="114" width="50" height="46" rx="3" fill="${c1}"/><rect x="238" y="120" width="38" height="22" rx="2" fill="var(--win)" opacity=".85"/><circle cx="272" cy="148" r="2.5" fill="${c2}"/>
<path d="M300 160l8-28h14l8 28z" fill="#2a1610"/><rect x="306" y="136" width="18" height="2" fill="${c2}"/><rect x="306" y="142" width="18" height="2" fill="#fff" opacity=".7"/>`;
  },
  resto(c1, c2, nm, raw, me, lg) {
    return `<ellipse cx="200" cy="163" rx="148" ry="6" fill="rgba(0,0,0,.16)"/>
<rect x="64" y="74" width="272" height="86" fill="var(--wall)"/><rect x="64" y="74" width="16" height="86" fill="rgba(0,0,0,.08)"/><rect x="58" y="60" width="284" height="16" rx="4" fill="${c1}"/>
<!--S--><rect x="170" y="52" width="5" height="10" fill="#6b6b6b"/><rect x="226" y="52" width="5" height="10" fill="#6b6b6b"/>
<rect x="124" y="20" width="152" height="34" rx="10" fill="${c1}" stroke="${c2}" stroke-width="3"/>${signText(200, 43, 136, nm, raw, 19, c2)}<!--/S-->
<rect x="82" y="88" width="56" height="48" rx="3" fill="var(--win)"/><rect x="148" y="88" width="56" height="48" rx="3" fill="var(--win)"/>
<rect x="82" y="124" width="122" height="12" fill="rgba(0,0,0,.1)"/>${me ? meBust(110, 136, c1) : ''}
${awning(78, 80, 130, 6, c1, c2)}
<rect x="216" y="102" width="50" height="58" rx="3" fill="${c1}"/><rect x="222" y="108" width="38" height="30" rx="2" fill="var(--win)" opacity=".85"/>
${lg ? logoAt(lg, raw, 280, 80, 46) : `<circle cx="304" cy="112" r="22" fill="${c2}"/><text x="304" y="121" text-anchor="middle" font-family="'Lilita One',sans-serif" font-size="24" fill="${c1}">${esc((raw || '?').charAt(0).toUpperCase())}</text>`}`;
  },
  drive(c1, c2, nm, raw, me, lg) {
    // le panneau du drive : une ligne si ça tient, sinon deux
    const w = raw.split(' ').filter(Boolean); let l1 = [raw]; if (raw.length > 10 && w.length > 1) { let m = 99; for (let i = 1; i < w.length; i++) { const x = [w.slice(0, i).join(' '), w.slice(i).join(' ')], n = Math.max(x[0].length, x[1].length); if (n < m) { m = n; l1 = x; } } }
    const sg = l1.length > 1 ? signText(326, 37, 70, esc(l1[0]), l1[0], 16, c2) + signText(326, 55, 70, esc(l1[1]), l1[1], 16, c2) : signText(326, 46, 70, esc(l1[0]), l1[0], 20, c2);
    return `<ellipse cx="122" cy="163" rx="106" ry="6" fill="rgba(0,0,0,.16)"/>
${lg ? `<!--S--><rect x="101" y="58" width="3.500" height="10" fill="#6e6e6e"/><rect x="119" y="58" width="3.500" height="10" fill="#6e6e6e"/>${logoAt(lg, raw, 91, 20, 42)}<!--/S-->` : ''}<rect x="24" y="80" width="190" height="80" fill="var(--wall)"/><rect x="24" y="80" width="14" height="80" fill="rgba(0,0,0,.08)"/><rect x="18" y="66" width="202" height="16" rx="4" fill="${c1}"/>
<rect x="40" y="94" width="52" height="42" rx="3" fill="var(--win)"/><rect x="100" y="94" width="52" height="42" rx="3" fill="var(--win)"/>${me ? meBust(66, 136, c1) : ''}
${awning(36, 86, 120, 6, c1, c2)}
<rect x="162" y="104" width="42" height="56" rx="3" fill="${c1}"/><rect x="167" y="110" width="32" height="26" rx="2" fill="var(--win)" opacity=".85"/>
<rect x="210" y="104" width="10" height="28" rx="2" fill="var(--win)"/>
<rect x="322" y="40" width="8" height="122" fill="#6e6e6e"/><rect x="284" y="16" width="84" height="46" rx="12" fill="${c1}" stroke="${c2}" stroke-width="3"/>${sg}
<rect x="244" y="122" width="28" height="36" rx="3" fill="#2a1610"/><rect x="248" y="128" width="20" height="3" fill="${c2}"/><rect x="248" y="135" width="20" height="3" fill="#fff" opacity=".6"/><rect x="248" y="142" width="14" height="3" fill="#fff" opacity=".6"/><rect x="256" y="158" width="4" height="4" fill="#6e6e6e"/>
<g class="car"><rect x="0" y="174" width="44" height="16" rx="6" fill="${c2}"/><rect x="8" y="166" width="26" height="12" rx="5" fill="${c2}"/><rect x="12" y="168" width="18" height="7" rx="2" fill="var(--win)"/><circle cx="10" cy="191" r="5" fill="#1d1d1d"/><circle cx="34" cy="191" r="5" fill="#1d1d1d"/></g>
<g class="car c2"><rect x="0" y="174" width="44" height="16" rx="6" fill="#3b82c4"/><rect x="8" y="166" width="26" height="12" rx="5" fill="#3b82c4"/><rect x="12" y="168" width="18" height="7" rx="2" fill="var(--win)"/><circle cx="10" cy="191" r="5" fill="#1d1d1d"/><circle cx="34" cy="191" r="5" fill="#1d1d1d"/></g>`;
  },
  flagship(c1, c2, nm, raw, me, lg) {
    let g = ''; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) g += `<rect x="${108 + c * 38}" y="${70 + r * 24}" width="30" height="17" rx="2" fill="var(--win)"/>`;
    return `<polygon points="120,10 150,10 176,120 150,120" fill="${c2}" opacity=".18"/><polygon points="250,10 280,10 250,120 224,120" fill="${c2}" opacity=".18"/>
<ellipse cx="200" cy="163" rx="118" ry="6" fill="rgba(0,0,0,.18)"/>
<rect x="94" y="22" width="212" height="138" fill="var(--wall)"/><rect x="94" y="22" width="16" height="138" fill="rgba(0,0,0,.08)"/>
<rect x="94" y="22" width="212" height="40" fill="${c1}"/>${lg ? logoAt(lg, raw, 99, 23.500, 37) + signText(220, 50, 158, nm, raw, 24, c2) : signText(200, 50, 196, nm, raw, 24, c2)}${g}
<rect x="158" y="124" width="84" height="36" fill="${c1}"/><rect x="166" y="130" width="32" height="30" fill="var(--win)" opacity=".85"/><rect x="202" y="130" width="32" height="30" fill="var(--win)" opacity=".85"/>
${awning(150, 116, 100, 5, c1, c2)}`;
  }
};
function scene(o) {
  const id = 'sk' + (++SCN), k = BUILD[o.kind] ? o.kind : 'resto', c1 = o.c1 || '#d8352a', c2 = o.c2 || '#ffbe2e';
  const raw = String(o.name || '').slice(0, 26), nm = esc(raw);
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs>`;
  s += `<rect width="400" height="220" fill="url(#${id})"/><circle cx="350" cy="36" r="16" fill="var(--sun)"/>`;
  s += `<g fill="var(--far)">${[[0, 104, 40, 70], [34, 92, 30, 82], [60, 118, 44, 56], [292, 96, 34, 78], [324, 112, 40, 62], [360, 86, 40, 88], [196, 120, 38, 54]].map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="3"/>`).join('')}</g>`;
  s += tree(14, 158) + tree(388, 158);
  s += `<rect y="158" width="400" height="14" fill="var(--walk)"/><rect y="172" width="400" height="48" fill="var(--road)"/>`;
  s += `<g fill="#f3e2b0" opacity=".6">${[8, 68, 128, 188, 248, 308, 368].map(x => `<rect x="${x}" y="200" width="30" height="4" rx="2"/>`).join('')}</g>`;
  const bd = BUILD[k](c1, c2, nm, raw, !!o.me, o.lg), sg = o.th && bd.match(/<!--S-->([\s\S]*?)<!--\/S-->/); s += o.th ? (sg ? bd.replace(sg[0], '') : bd) + o.th.sc(MKD.FB[k]) + (sg ? sg[1] : '') : bd;
  const n = o.closed || o.build ? 0 : clamp(Math.round(o.crowd || 0), 0, 9);
  const xs = {truck: [128, 146, 164, 184, 204, 222, 240, 84, 64], snack: [212, 194, 176, 158, 140, 122, 300, 318, 336], resto: [206, 188, 170, 152, 134, 116, 98, 280, 298], drive: [150, 132, 114, 96, 78, 60, 42, 230, 270], flagship: [190, 172, 154, 136, 118, 254, 272, 290, 308]}[k];
  for (let i = 0; i < n; i++) s += person(xs[i], i);
  if (o.ms && !o.closed && !o.build) { const [X, Y, z] = {truck: [84, 169, 0.36], snack: [292, 168, 0.37], resto: [306, 168, 0.32], drive: [234, 168, 0.35], flagship: [274, 168, 0.37]}[k]; s += `<g transform="translate(${(X - 65 * z).toFixed(1)} ${(Y - 170 * z).toFixed(1)}) scale(${z})"><g class="bobp">${mascSvg(o.ms, 0, {raw: 1, pose: 'coucou', L: o.lg, name: raw})}</g></g>`; }
  if (o.build) s += `<g transform="rotate(-6 200 110)"><rect x="96" y="94" width="208" height="32" rx="4" fill="#ffbe2e" stroke="#2a1610" stroke-width="3" stroke-dasharray="14 10"/><text x="200" y="117" text-anchor="middle" font-family="'Lilita One',sans-serif" font-size="19" fill="#2a1610">EN TRAVAUX</text></g>`;
  else if (o.closed) s += `<g transform="rotate(-8 200 110)"><rect x="110" y="96" width="180" height="30" rx="4" fill="#c42d22"/><text x="200" y="118" text-anchor="middle" font-family="'Lilita One',sans-serif" font-size="20" fill="#fff">FERMÉ</text></g>`;
  return `<svg viewBox="0 0 400 220" role="img" aria-label="${nm || 'Restaurant'}${n ? ', ' + n + ' clients devant' : ''}">${s}</svg>`;
}
function spark(arr) {
  const a = arr.slice(-60); if (a.length < 2) return '';
  const mn = Math.min(...a), mx = Math.max(...a), r = mx - mn || 1;
  const pts = a.map((v, i) => [i / (a.length - 1) * 300, 76 - (v - mn) / r * 68]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  const up = a[a.length - 1] >= a[0];
  return `<svg class="spark" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L300 80L0 80Z" fill="${up ? 'var(--good)' : 'var(--bad)'}" opacity=".14"/><path d="${d}" fill="none" stroke="${up ? 'var(--good)' : 'var(--bad)'}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`;
}
function barsHtml(vals) {
  const mx = Math.max(1, ...vals.map(Math.abs));
  return `<div class="bars">${vals.map(v => `<i class="${v < 0 ? 'neg' : ''}" style="height:${Math.max(3, Math.abs(v) / mx * 100)}%" title="${esc(fmt(v))}"></i>`).join('')}</div>`;
}

// ---------- Petits composants ----------
function actBtn(id, label) {
  const a = A[id]; if (!a) return '';
  const can = canDo(id), c = a.cost ? a.cost() : 0, used = S.used[id] || 0, ch = [];
  if (c) ch.push((a.co ? '🏢 ' : '') + fmt(c)); if (used && a.max < 10) ch.push(used + '/' + a.max);
  return `<button class="act" data-a="act" data-id="${id}" ${can === true ? '' : 'disabled'}><span class="t"><b>${esc(label || a.l)}</b><small>${esc(a.d || '')}</small>${can !== true ? `<small class="why">${esc(can)}</small>` : ''}</span><span class="ch">${ch.map(x => `<span>${esc(x)}</span>`).join('')}</span>${a.menu ? '<span class="go">›</span>' : ''}</button>`;
}
const acts = ids => `<div class="acts">${ids.map(i => actBtn(i)).join('')}</div>`;
const card = (t, inner, cls) => `<section class="card ${cls || ''}">${t ? `<h3>${t}</h3>` : ''}${inner}</section>`;
function gaugeRow(l, v, bad) { const c = bad ? (v > 65 ? 'var(--bad)' : v < 35 ? 'var(--good)' : 'var(--mus)') : (v >= 60 ? 'var(--good)' : v < 35 ? 'var(--bad)' : 'var(--mus)'); return `<div class="gauge"><span>${l}</span><i><b style="width:${clamp(v)}%;background:${c}"></b></i><em>${Math.round(v)}</em></div>`; }
function seg(a, k, opts, cur) { return `<div class="seg">${opts.map(([v, l]) => `<button data-a="${a}" data-k="${k}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}" aria-pressed="${String(cur) === String(v)}">${l}</button>`).join('')}</div>`; }
const kpi = (l, v, c) => `<div class="kpi"><span>${l}</span><b class="${c || ''}">${v}</b></div>`;

// ---------- En-tête, barre du bas ----------
function statusLine() {
  if (S.crime.prison > 0) return '🔒 En prison, encore ' + S.crime.prison + ' mois';
  if (S.mil.cav > 0) return '🏃 En cavale';
  const fl = S.ctry && S.ctry !== 'fr' ? ALLC[S.ctry].e + ' ' : '';
  if (S.job) return fl + rankName(S.job.ch, S.job.rank) + ' chez ' + RIVALS[S.job.ch].n;
  if (S.co && S.co.units.length) return 'Patron · ' + S.co.units.length + ' point' + (S.co.units.length > 1 ? 's' : '') + ' de vente';
  if (S.co && S.co.brand) return 'Créateur de ' + S.co.brand.name;
  return 'Sans emploi';
}
function headerHtml() {
  const co = S.co, b = co && co.brand;
  return `<header class="top"><div class="wrap"><div class="row"><button class="ava" data-a="looks" aria-label="Changer de tête">${face(me(), 52, {top: b ? b.c1 : S.job ? RIVALS[S.job.ch].c1 : null})}</button><div class="who"><div class="nm">${esc(S.name)} ${esc(S.sur)}${S.gen > 1 ? ` <span class="gen">G${S.gen}</span>` : ''}</div><div class="sub">${S.age} ans · ${dateStr()} · ${quarter()}</div><div class="sub st">${b || co && co.units.length ? '👑' : S.job ? '🧢' : '🚶'} ${esc(statusLine())}</div></div></div>
<div class="cash ${S.cash < 0 ? 'neg' : ''}">${fmt(S.cash)}<small>en poche</small></div>
<div class="sub2">${co ? `🏢 Boîte : <b>${fmt(co.cash)}</b> · ` : ''}💰 Fortune : <b>${fmt(netWorth())}</b>${S.last && S.last.dNW ? ` <span class="dl">(${sfmt(S.last.dNW)})</span>` : ''}</div></div></header>`;
}
function pillsHtml() {
  const it = [['❤️', 'Santé', S.health], ['😊', 'Moral', S.happy], ['😰', 'Stress', S.stress, 1], ['⭐', 'Répu', S.rep], ['🧠', 'Compét.', S.skill]];
  if (S.job) it.push(['📊', 'Perf', S.perf]);
  if (S.crime.gris) it.push(['🕵️', 'Soupçons', S.heat, 1]);
  return `<div class="pills">${it.map(([e, l, v, bad]) => { const c = bad ? (v > 65 ? 'var(--bad)' : v < 35 ? 'var(--good)' : 'var(--mus)') : (v >= 60 ? 'var(--good)' : v < 35 ? 'var(--bad)' : 'var(--mus)'); return `<div class="pill"><span>${e} ${l}</span><b>${Math.round(v)}</b><i><b style="width:${clamp(v)}%;background:${c}"></b></i></div>`; }).join('')}</div>`;
}
function navItems() {
  const boss = S.co && (S.co.units.length || S.co.brand);
  const n = [['home', '🏠', 'Accueil'], ['work', boss ? '🍔' : '💼', boss ? 'Restos' : 'Taf'], ['team', '👥', 'Équipe'], ['empire', '👑', 'Empire'], ['vie', '🏡', 'Vie']];
  if (S.crime.gris) n.push(['gris', '🕶️', 'Magouilles']);
  n.push(['plus', '☰', 'Plus']);
  return n;
}
function dockHtml() {
  return `<footer class="dock"><div class="row1"><div class="hrs ${S.cash < 0 ? 'neg' : ''}">${fmt(S.cash)} <small>${dateStr()}</small></div><button class="next" data-a="next" ${Q.length || S.over ? 'disabled' : ''}>Mois suivant ▶</button></div>
<nav class="tabs" aria-label="Onglets">${navItems().map(([k, i, l]) => `<button data-a="tab" data-t="${k}" class="${S.tab === k ? 'on' : ''}" ${S.tab === k ? 'aria-current="page"' : ''}><i>${i}</i><span>${l}</span>${k === 'team' ? bdg(teamBadge()) : k === 'work' ? bdg(workBadge()) : k === 'empire' ? bdg(mapBadge()) : ''}</button>`).join('')}</nav></footer>`;
}

// ---------- Onglet Accueil ----------
const bestUnit = () => homeU();   // l'accueil montre toujours ton resto à toi
function homeScene() {
  const u = bestUnit();
  if (u) { const b = unitBrand(u), L = u.last; return {svg: scene({...scOf(u), crowd: L ? Math.min(9, Math.round(L.served / KINDS[u.kind].cap * 9) + 1) : 4, closed: u.closed > 0, build: u.build > 0}), cap: 'Ton resto : ' + unitName(u), id: u.id}; }
  if (S.job) { const R = RIVALS[S.job.ch]; return {svg: scene({kind: R.fr.k.includes('drive') ? 'drive' : R.fr.k.includes('resto') ? 'resto' : 'snack', c1: R.c1, c2: R.c2, name: R.n, crowd: 5, me: true}), cap: 'Ton resto : tu bosses ici comme ' + rankName(S.job.ch, S.job.rank).toLowerCase()}; }
  if (S.co && S.co.brand) return {svg: scene({kind: 'snack', c1: S.co.brand.c1, c2: S.co.brand.c2, name: S.co.brand.name, crowd: 0, lg: (mkOf() || {}).logo}), cap: 'Ta marque attend son premier point de vente'};
  return {svg: scene({kind: 'snack', c1: '#8b7f77', c2: '#e3dbd0', name: 'À LOUER', crowd: 0}), cap: 'Ce local pourrait être le tien un jour'};
}
function alertsHtml() {
  const a = [], co = S.co;
  if (!JAILED()) {
    if (S.job) { const n = decOpen('job'), T = jobTeam().filter(storyDue), c = chatUnread('job'); if (n) a.push(['mid', '⚖️ ' + n + ' chose' + (n > 1 ? 's' : '') + ' à trancher au boulot', 'work']); if (T.length) a.push(['mid', '❗ ' + first(T[0]) + (T.length > 1 ? ' et ' + (T.length - 1) + ' autre' + (T.length > 2 ? 's' : '') + ' veulent' : ' veut') + ' te parler', 't:gens']); else if (c) a.push(['mid', '💬 ' + c + ' message' + (c > 1 ? 's' : '') + ' dans le groupe', 't:chat']); }
    if (co) for (const u of co.units) if (lively(u)) { const n = unitBadge(u), b = brkN(u), T = teamOf(u).filter(storyDue); if (b) a.push(['bad', '💥 ' + b + ' panne' + (b > 1 ? 's' : '') + ' à ' + unitName(u), 'u:' + u.id + ':matos']); if (n > b) a.push(['mid', (T.length ? '❗ ' + first(T[0]) + ' veut te parler' : '👀 ' + (n - b) + ' chose' + (n - b > 1 ? 's' : '') + ' t’attend' + (n - b > 1 ? 'ent' : '')) + ' à ' + unitName(u), 'u:' + u.id + (T.length ? ':eq' : '')]); }
  }
  if (mapBadge()) for (const c in S.map.atk) a.push(['bad', '⚔️ ' + RIVALS[S.map.atk[c].k].n + ' attaque ' + CITIES[c].n, 'empire']);
  if (co && co.cash < 0) a.push(['bad', '🏦 Trésorerie de ta boîte dans le rouge : ' + fmt(co.cash), 'work']);
  { const n = urgN(), G = mgd().filter(u => !(u.build > 0)), bad = G.filter(u => uState(u).s === 0).length; if (n) a.push(['bad', '🚨 ' + n + (n > 1 ? ' urgences' : ' urgence') + ' dans tes autres restos', 'work']); else if (bad) a.push(['mid', '🔴 ' + bad + (bad > 1 ? ' restos sont' : ' resto est') + ' en galère', 'work']); }
  if (co) for (const u of co.units) { if (u.build > 0 || !isMine(u)) continue; if (u.closed > 0) a.push(['bad', '🚫 ' + unitName(u) + ' est fermé (' + u.closed + ' mois)', 'u:' + u.id]); else if (u.clean < 45) a.push(['bad', '🧼 Propreté limite à ' + unitName(u), 'u:' + u.id + ':matos']); else if (u.last && u.last.ebe < 0) a.push(['mid', '📉 ' + unitName(u) + ' perd de l’argent', 'u:' + u.id]); else if (u.last && u.last.load > 1.05) a.push(['mid', '🔥 ' + unitName(u) + ' refuse des clients : renforce l’équipe', 'u:' + u.id + ':eq']); }
  if (S.health < 35) a.push(['bad', '❤️ Ta santé est fragile, lève le pied', 'vie']);
  if (S.stress > 75) a.push(['bad', '😰 Stress au maximum, risque de burn-out', 'vie']);
  if (S.heat > 60) a.push(['bad', '🕵️ Les autorités s’intéressent de près à toi', 'gris']);
  if (S.mil.trial) a.push(['bad', '⚖️ Procès dans ' + S.mil.trial.m + ' mois : prépare ta défense', 'gris']);
  if (S.mil.st >= 3 && !S.mil.trial && S.crime.prison <= 0) a.push(['bad', '🗂️ L’enquête sur toi avance : ' + DOS_ST[S.mil.st].n.toLowerCase(), 'gris']);
  if (S.mil.hit > 0) a.push(['bad', '🎯 Un contrat est posé sur ta tête', 'gris']);
  if (S.cash < 0) a.push(['bad', '💳 Ton compte perso est à découvert', 'vie']);
  if (S.job && S.job.warn) a.push(['mid', '⚠️ ' + S.job.warn + ' avertissement' + (S.job.warn > 1 ? 's' : '') + ' au boulot (3 = dehors)', 'work']);
  if (!a.length) return '';
  return card('À voir', a.slice(0, 7).map(([c, t, go]) => `<button class="alert ${c}" data-a="go" data-go="${esc(go)}">${esc(t)}<span>›</span></button>`).join(''));
}
function tabHome() {
  const sc0 = homeScene(), co = S.co, L = co && co.last;
  let h = `<div class="scene" ${sc0.id ? `data-a="unit" data-id="${sc0.id}" role="button" tabindex="0"` : ''}>${sc0.svg}</div><p class="cap">${esc(sc0.cap)}</p>`;
  h += alertsHtml();
  if (co && co.units.length) {
    const avgR = avg(co.units.map(u => u.R));
    h += card('Le mois dernier', `<div class="kpis">${kpi('Chiffre d’affaires', L ? fmt(L.ca) : '—')}${kpi('Bénéfice', L ? sfmt(L.profit) : '—', L ? (L.profit >= 0 ? 'good' : 'bad') : '')}${kpi('Clients servis', L ? nb(L.clients) : '—')}${kpi('Note moyenne', stars(avgR))}</div>` +
      (co.hist.length > 1 ? `<p class="mut sm">Bénéfice sur ${Math.min(12, co.hist.length)} mois</p>${barsHtml(co.hist.slice(-12).map(x => x.profit))}` : '<p class="mut sm">Les courbes apparaîtront après quelques mois.</p>'));
  } else if (S.job) {
    const j = S.job, nx = nextRank(j);
    h += card('Ton taf', `<div class="kpis">${kpi('Poste', esc(rankName(j.ch, j.rank)))}${kpi('Salaire', fmt(jobSalary()) + '/mois')}</div>${gaugeRow('📊 Ta perf', S.perf)}${gaugeRow('🤝 Ton manager', j.rel)}` +
      (nx ? `<p class="mut sm">Prochain poste : <b>${esc(nx.n)}</b> · il faut ${Math.round(nx.min * (S.edu.done.bts || S.edu.done.ecole ? 0.7 : 1))} mois d’ancienneté (tu en as ${j.months}) et ${nx.sk} de compétence (tu as ${Math.round(S.skill)}), plus une perf d’au moins 62.</p>` : ''));
  } else {
    h += card('Ton avenir', '<p>Tu n’as ni job ni business. Trouve un taf, monte ta marque ou signe une franchise.</p>' + acts(['chercher', 'lancer', 'devenirfr']));
  }
  h += card('Ta fortune', `<div class="big">${fmt(netWorth())}</div>${S.hist.nw.length > 2 ? spark(S.hist.nw) : '<p class="mut sm">La courbe de ta fortune apparaîtra au fil des mois.</p>'}`);
  if (S.news) h += `<section class="card news"><p class="mut sm">📰 À la une · ${esc(S.news.d)}</p><p class="hl">${esc(S.news.t)}</p></section>`;
  return h;
}

// ---------- Onglet Taf / Restos ----------
function unitCardHtml(u) {
  const b = unitBrand(u), L = u.last;
  return `<button class="ucard" data-a="unit" data-id="${u.id}"><span class="ic" style="background:${b.c1}">${KINDS[u.kind].e}</span><span class="t"><b>${esc(unitName(u))}</b><small>${LOCS[u.loc].n} · ${stars(u.R)} · 🧼 ${Math.round(u.clean)} · 💪 ${Math.round(u.morale)}${u.mgr ? ' · 🧑‍💼' : ''}${u.closed > 0 ? ' · <span class="bad">fermé</span>' : ''}</small>${unitBadge(u) ? `<small class="good">👀 ${unitBadge(u)} chose${unitBadge(u) > 1 ? 's' : ''} à voir</small>` : ''}</span><span class="v">${u.build > 0 ? `<b>🏗️</b><small>ouvre dans ${u.build} mois</small>` : `<b class="${L && L.ebe < 0 ? 'bad' : ''}">${L ? sfmt(L.ebe) : 'Nouveau'}</b><small>${L ? fmt(L.ca) + ' CA' : 'ouvre ce mois'}</small>`}</span></button>`;
}
function tabWork() {
  let h = '';
  const co = S.co, vu = viewU(); if (vu) return restoPage(vu); if (mkIn()) return mkPage();
  if (S.crime.prison > 0) h += card('🔒 En prison', `<p>Encore <b>${S.crime.prison} mois</b> derrière les barreaux. Ta boîte tourne sans toi : mieux vaut que chaque resto ait un directeur.</p>`);
  if (co && (co.units.length || co.brand)) {
    if (co.units.length) h += urgCard(urgList()) + homeCard(homeU()) + (mkOf() ? mkBanner() : '') + dirsCard() + card('🏗️ T’agrandir', `${S.story ? '' : `<button class="alert ${mapBadge() ? 'bad' : 'mid'}" data-a="go" data-go="empire">🗺️ ${mapBadge() ? 'Un rival attaque une de tes villes' : 'La carte de tes villes'}<span>›</span></button>`}<div class="acts top">${actBtn('ouvrir')}</div>`);
    else h += card('🏗️ Premier point de vente', '<p>Ta marque existe, il lui faut un toit.</p>' + acts(['ouvrir'])) + (mkOf() ? mkBanner() : '');
    const L = co.last;
    h += card('🏢 Ta boîte', `<div class="kpis">${kpi('Trésorerie', fmt(co.cash), co.cash < 0 ? 'bad' : '')}${kpi('Dettes', fmt(debtTotal()))}${kpi('CA du mois', L ? fmt(L.ca) : '—')}${kpi('Bénéfice', L ? sfmt(L.profit) : '—', L ? (L.profit >= 0 ? 'good' : 'bad') : '')}</div>` +
      (L ? `<details class="det"><summary>Détail du mois</summary><div class="plan"><div><span>Résultat des restos</span><b>${sfmt(L.ebe)}</b></div>${L.fr ? `<div><span>Réseau de franchise</span><b>${sfmt(L.fr)}</b></div>` : ''}${L.intl ? `<div><span>International</span><b>${sfmt(L.intl)}</b></div>` : ''}${L.subs ? `<div><span>Filiales</span><b>${sfmt(L.subs)}</b></div>` : ''}<div><span>Siège</span><b>${sfmt(-L.hq)}</b></div><div><span>Intérêts</span><b>${sfmt(-L.interest)}</b></div><div><span>Ton salaire + charges</span><b>${sfmt(-L.pay)}</b></div><div><span>Impôts</span><b>${sfmt(-L.tax)}</b></div>${L.skim ? `<div><span>Caisse noire</span><b>${sfmt(-L.skim)}</b></div>` : ''}${L.masc ? `<div><span>Mascotte</span><b>${sfmt(-L.masc)}</b></div>` : ''}<div><span>Remboursement des prêts</span><b>${sfmt(-L.principal)}</b></div></div></details>` : '') +
      `<p class="mut sm">Ton salaire : ${fmt(co.pay)}/mois${co.own < 1 ? ` · tu détiens ${Math.round(co.own * 100)} % de la boîte` : ''}</p>` + acts(['salaire', 'divid', 'apport', 'emprunt', 'rembourser']));
    if (co.brand && !mkOf()) {
      const b = co.brand, CC = CONCEPTS[b.cc];
      h += card('🎨 ' + esc(b.name), `<p class="mut sm">${CC.e} ${CC.n} · carte : ${esc(menuOf(b).map(r => r.n).slice(0, 5).join(', '))}</p>${gaugeRow('📣 Notoriété', b.N)}${gaugeRow('🍽️ Qualité', brandQ())}` +
        `<h4>Ta carte</h4>${menuHtml()}<h4>Gamme de produits</h4>${seg('bset', 'tier', Object.keys(TIERS).map(k => [k, TIERS[k].n]), b.tier)}<p class="mut sm">${TIERS[b.tier].d}</p>` +
        `<h4>Prix de ta carte</h4>${seg('bset', 'P', PRICES.map(p => [p, p === 1 ? 'Normal' : (p > 1 ? '+' : '−') + Math.round(Math.abs(p - 1) * 100) + ' %']), b.P)}<p class="mut sm">Menu à ${NFE.format(CC.t * b.P * S.eco.infl)} € en moyenne. Plus cher = plus de marge mais moins de clients, surtout si la qualité ne suit pas.</p>` + acts(['rd', 'pub']));
    }
    if (!S.story) h += mkFranch();
    h += card('🧠 Gérer', acts(['tournee', 'nego', 'compta']));
  } else if (S.job) {
    const j = S.job, nx = nextRank(j), boss = PP(j.boss);
    jobInit(); h += jobPostHtml();
    h += card('💼 ' + esc(rankName(j.ch, j.rank)) + ' chez ' + esc(RIVALS[j.ch].n), `<div class="kpis">${kpi('Salaire net', fmt(jobSalary()))}${kpi('Ancienneté au poste', j.months + ' mois')}</div>${gaugeRow('📊 Ta perf', S.perf)}${gaugeRow('🤝 ' + esc(boss ? first(boss) : 'Ton manager'), j.rel)}${j.warn ? `<p class="bad sm">⚠️ ${j.warn} avertissement${j.warn > 1 ? 's' : ''} : au 3ᵉ, c’est la porte.</p>` : ''}` +
      (nx ? `<p class="mut sm">Prochain poste : <b>${esc(nx.n)}</b> (${fmt(nx.s * S.eco.infl * (ALLC[S.ctry || 'fr'].w || 1))}).</p>` : '<p class="good sm">Tu es au sommet de ' + esc(RIVALS[j.ch].n) + ' !</p>') + acts(['bosser', 'hsup', 'lecher', 'elearn', 'raise', 'askpromo']));
    h += card('🎓 Formations', (S.edu.cur ? `<p>En cours : <b>${EDU[S.edu.cur.k].n}</b> (encore ${S.edu.cur.left} mois)</p>` : '') + acts(['edu']));
    h += card('🚀 Ton avenir', '<p class="mut">Un jour, tu seras le patron. Il te faut un apport : la banque prête 80 % du projet.</p>' + acts(['lancer', 'devenirfr', 'postuler', 'demission']));
  } else {
    h += card('🔎 Sans emploi', '<p>Trouve un job, ou lance-toi directement si tu as un apport.</p>' + acts(['chercher', 'lancer', 'devenirfr', 'edu']));
  }
  return h;
}

// ---------- Onglet Empire ----------
function tabEmpire() {
  let h = '';
  const ec = S.ectry || S.ctry || 'fr', rk = rankingList(ec), mx = Math.max(1, ...rk.map(r => r.u));
  h += `<div class="seg ctry">${Object.keys(ALLC).map(k => `<button data-a="ectry" data-k="${k}" class="${k === ec ? 'on' : ''}" aria-label="${ALLC[k].n}">${ALLC[k].e}</button>`).join('')}</div>`;
  if (GEO[ec]) h += mapCard(ec);
  h += card('🏆 Les géants du burger : ' + ALLC[ec].n, (rk.length ? '' : '<p class="mut">Aucune grande chaîne de burger locale : le terrain est libre, seuls les géants mondiaux sont là.</p>') + rk.map((r, i) => `<div class="rk ${r.me ? 'me' : ''}"><span>${i + 1}</span><span><b>${esc(r.n)}</b><i><b style="width:${Math.max(1, r.u / mx * 100)}%"></b></i></span><em>${nb(r.u)}</em></div>`).join('') + '<p class="mut sm">Nombre de restos dans le pays (estimations pour le jeu).' + (ec !== 'fr' && S.co && S.co.intl[ec] ? ' Concurrence locale : tes restos y font ' + Math.round((S.co.intl[ec].f || 1) * 100) + ' % de leur potentiel.' : '') + '</p>');
  const co = S.co;
  if (co && (co.units.length || co.brand)) {
    h += card('🏗️ Expansion', `<div class="kpis">${kpi('Restos dans ton réseau', nb(networkUnits()))}${kpi('Valeur de ta boîte', fmt(companyValue()))}</div>` + acts(['ouvrir', 'reseau', 'intl']) +
      (Object.keys(co.intl).length ? `<div class="plan">${Object.keys(co.intl).map(k => `<div><span>${COUNTRIES[k].e} ${COUNTRIES[k].n}</span><b>${nb(co.intl[k].u)} restos · ${sfmt(co.intl[k].inc || 0)}/mois</b></div>`).join('')}</div>` : ''));
    h += card('🏭 Investissements du groupe', '<p class="mut sm">Uniquement pour les restos à ta marque.</p>' + Object.keys(UPG).map(k => { const U = UPG[k], has = co.upg[k], n = networkUnits();
      const why = has ? '' : !co.brand ? 'Il te faut ta marque' : n < U.req ? `Il faut ${U.req} restos dans ton réseau` : !financePlan(U.p * S.eco.infl).ok ? 'Financement impossible' : '';
      return `<button class="act" data-a="upg" data-id="${k}" ${has || why ? 'disabled' : ''}><span class="t"><b>${U.e} ${U.n}${has ? ' ✓' : ''}</b><small>${U.d}</small>${why ? `<small class="why">${why}</small>` : ''}</span><span class="ch"><span>${has ? 'En place' : fmt(U.p * S.eco.infl)}</span></span></button>`; }).join(''));
    h += card('📈 Bourse : tes concurrents', '<p class="mut sm">Achète des parts de tes rivaux. À 51 %, tu prends le contrôle.</p>' + chainsOf(ec).filter(k => !S.rivals[k].dead).map(k => { const R = RIVALS[k], r = S.rivals[k], st = co.stakes[k] || 0;
      return `<button class="ucard" data-a="stake" data-id="${k}"><span class="ic" style="background:${R.c1};color:${R.c2}">${CONCEPTS[R.cc].e}</span><span class="t"><b>${esc(R.n)}</b><small>${nb(r.u)} restos · action ${NF2.format(r.sp)} €${st ? ' · tu as ' + Math.round(st * 100) + ' %' : ''}${co.subs[k] ? ' · 🦈 filiale' : ''}</small></span><span class="v"><b>${fmt(rivalCap(k))}</b><small>en bourse</small></span></button>`; }).join(''));
    h += card('🔔 Ta boîte en bourse', co.ipo ? `<p>Ta boîte est cotée. Tu détiens <b>${Math.round(co.own * 100)} %</b> du capital, soit ${fmt(companyValue() * co.own)}.</p>` + acts(['vendreparts']) : acts(['ipo']));
  } else {
    h += card('🚀 Ton futur empire', '<p class="mut">Pour l’instant, tu regardes les géants d’en bas. Lance-toi quand tu as un apport.</p>' + acts(['lancer', 'devenirfr']));
  }
  return h;
}

// ---------- Onglet Vie ----------
function tabVie() {
  const H = HOMES[S.home], C = CARS[S.car], p = PP(S.partner);
  let h = card('🏡 Ta vie', `<div class="pcard">${face(me(), 66)}<div><b>${esc(S.name)} ${esc(S.sur)}</b><small>${S.age} ans · ${esc(statusLine())}</small><button class="mini" data-a="looks" style="margin-top:6px">🪞 Changer de tête</button></div></div><div class="plan"><div><span>Logement</span><b>${H.e} ${H.n}${S.homeOwned ? ' (à toi)' : ''}</b></div><div><span>Voiture</span><b>${C.e} ${C.n}</b></div><div><span>Amour</span><b>${p ? (S.married ? '💍 ' : '💘 ') + esc(p.n) : 'Célibataire'}</b></div><div><span>Enfants</span><b>${S.kids.length ? S.kids.map(k => esc(k.n.split(' ')[0]) + ' (' + kidAge(k) + ' ans)').join(', ') : 'Aucun'}</b></div>${S.flags.cat ? `<div><span>Chat</span><b>🐈 ${esc(S.flags.cat)}</b></div>` : ''}<div><span>Dépenses perso</span><b>${fmt(livingCost())}/mois</b></div><div><span>Placements</span><b>${fmt(invValue())}</b></div></div>` +
    gaugeRow('❤️ Santé', S.health) + gaugeRow('😊 Moral', S.happy) + gaugeRow('😰 Stress', S.stress, true) + (p ? gaugeRow('💞 Couple', p.rel) : '') + (S.addict > 10 ? gaugeRow('🎰 Addiction au jeu', S.addict, true) : ''));
  if (!S.story) h += card('👪 La famille', FAM8.html());
  h += card('🌍 Pays', `<p>Tu vis en ${ALLC[S.ctry || 'fr'].e} <b>${ALLC[S.ctry || 'fr'].n}</b>.</p>` + acts(['expat']));
  h += card('🎉 Se faire du bien', acts(['sport', 'soiree', 'jeux', 'vacances', 'psy', 'casinoA']));
  h += card('💘 Amour et famille', acts(['draguer', 'restoamour', 'famille', 'mariage']));
  h += card('🩺 Santé', acts(['medecin', 'regime']));
  h += card('💎 Train de vie', acts(['logement', 'voiture', 'luxe', 'placements']));
  h += card('🎓 Formations', acts(['edu']));
  if (S.age >= 50) h += card('🌅 La suite', acts(['retraite']));
  return h;
}

// ---------- Onglet Magouilles ----------
function tabGris() { return milHtml(); }
function petitHtml() {
  const c = S.crime; let h = card('🕶️ La zone grise', `${gaugeRow('🕵️ Soupçons', S.heat, true)}<p class="mut sm">Plus les soupçons montent, plus les contrôles tombent : URSSAF, fisc, hygiène… et parfois la police.</p>` + acts(['profilbas', 'avocat']));
  if (S.job) h += card('🍟 Petites combines au taf', acts(['gratter', 'caisse', 'revendre']));
  if (S.co && S.co.units.length) {
    h += card('🧾 Combines de patron', `<h4>Travail au black</h4>${seg('cset', 'black', [[0, 'Personne'], [0.2, '20 % de l’équipe'], [0.4, '40 %']], c.black)}<p class="mut sm">Les salaires non déclarés coûtent 40 % moins cher. L’URSSAF adore ça.</p>` +
      `<h4>Caisse noire</h4>${seg('cset', 'noire', [[0, 'Rien'], [0.08, '8 % du CA'], [0.18, '18 % du CA']], c.noire)}<p class="mut sm">Du liquide dans ta poche chaque mois, sans impôts. Le fisc compare tes achats et tes ventes.</p>` +
      `<h4>Rogner sur la qualité</h4>${seg('cset', 'cut', [[false, 'Non'], [true, 'Viande bas de gamme, huile changée moins souvent']], c.cut)}<p class="mut sm">Coût matière −15 %, qualité −12. Gare à la répression des fraudes.</p>` +
      acts(['fauxavis', 'sabotage', 'rumeur']));
    if (c.mafia) h += card('🕴️ L’argent de Tonton Mario', '<p>Tu fais transiter son argent. Ça rapporte chaque mois, mais les soupçons grimpent vite.</p>' + acts(['stopmario']));
  }
  if (!S.job && !(S.co && S.co.units.length)) h += card('🍟 Petites combines', '<p class="mut">Il te faut un taf ou un resto pour magouiller.</p>');
  return h;
}

// ---------- Onglet Plus ----------
function tabPlus() {
  let h = sgPlusCard() + card('💾 Sauvegardes', `<p class="mut sm">Sauvegarde automatique à chaque mois${CLOUD.state === 'on' ? ', aussi dans ton compte Claude (synchronisée entre tes appareils)' : ' dans ce navigateur'}. Emplacement actuel : ${SLOT}.</p>` + slotsHtml() +
    `<div class="acts top"><button class="act" data-a="export"><span class="t"><b>📋 Copier un code de sauvegarde</b><small>Pour garder une copie de secours ou changer d’appareil</small></span></button><button class="act" data-a="import"><span class="t"><b>📥 Coller un code de sauvegarde</b><small>Remplace la partie de cet emplacement</small></span></button><button class="act" data-a="newgame"><span class="t"><b>✨ Nouvelle partie</b><small>Choisis un emplacement et un départ</small></span></button></div>`);
  const got = ACH.filter(a => S.ach[a[0]]).length;
  h += card('🏆 Succès (' + got + '/' + ACH.length + ')', `<div class="achs">${ACH.map(a => `<div class="achv ${S.ach[a[0]] ? 'on' : ''}"><b>${a[1]} ${esc(a[2])}</b><small>${esc(a[3])}</small></div>`).join('')}</div>`);
  h += card('📜 Chronique', S.log.slice(0, 40).map(l => `<div class="logl"><span>${esc(l.d)}</span>${esc(l.t)}</div>`).join('') || '<p class="mut">Rien encore.</p>');
  h += card('❓ Comment jouer', GUIDE.map(g => `<div class="pp-row"><span class="fc">${g[0]}</span><span><b>${g[1]}</b><small>${g[2]}</small></span></div>`).join(''));
  h += card('🔊 Sons', `<div class="seg">${[[1, 'Avec les sons'], [0, 'Sans']].map(([v, l]) => `<button data-a="son" data-v="${v}" class="${SON.on === !!v ? 'on' : ''}">${l}</button>`).join('')}</div><p class="mut sm">Pendant le service en direct. Ils se mélangent à ta musique.</p>`);
  h += `<div class="share"><claude-share></claude-share></div>`;
  return h;
}
const GUIDE = [
  ['📅', 'Le temps', 'Chaque « Mois suivant » fait tourner le jeu. Entre deux mois, fais tout ce que tu veux : la plupart des actions se font une fois par mois.'],
  ['💼', 'Salarié', 'Choisis ton poste, joue ton service, tranche les petites histoires du mois. Bosse, monte en grade, économise : un bon directeur peut se voir offrir une franchise.'],
  ['👥', 'Les gens', 'Chacun a son caractère, son humeur et sa mémoire. Discute pour découvrir ce qu’il aime. Un ❗ veut dire qu’on a un truc important à te dire. Les proches restent dans ton carnet et peuvent te suivre… ou ouvrir en face.'],
  ['❤️', 'Ton resto', 'Le premier que tu ouvres, tu le gères toi-même, à vie. Dans la vue, tout se touche : gens, clients, matos, taches.'],
  ['🧑‍💼', 'Tes directeurs', 'Tous tes autres restos ont un directeur. Un bon te fait gagner de l’argent, un mauvais fait des bêtises. On t’appelle seulement pour les grosses galères et les grosses dépenses. À partir de quatre restos, prends un directeur régional.'],
  ['🔥', 'Journée en direct', 'Rapide, normale ou longue : tu choisis avant d’ouvrir. Prends un poste quand tu veux et règle les galères. Pas envie ? L’équipe la joue sans toi et tu lis le résumé. Une seule compte par mois.'],
  ['📦', 'Stocks', 'La prévision du mois dit de quoi tu vas manquer. Commande juste, ou laisse la commande type.'],
  ['🎨', 'Ta marque', 'Plus elle est connue, plus tes restos se remplissent. Dans l’onglet Restos, touche ta marque : logo, tenue, déco, mascotte, carte et prix.'],
  ['🎬', 'Tes pubs', 'Une par mois. Choisis trois plans, tes acteurs, un slogan et l’endroit où ça passe. Un ton clair, au bon endroit, c’est la clé. Certains plans vont très bien ensemble : à toi de trouver lesquels.'],
  ['🧸', 'Ta mascotte', 'Quelqu’un de l’équipe est dedans. S’il va mal, ça se voit. Elle vit dans ton resto, joue dans tes pubs et poste sur ses réseaux. Parfois trop.'],
  ['🗺️', 'La carte', 'Chaque ville prend la couleur de celui qui y sert le plus de monde. Touche une ville pour voir ce qu’il te manque et y ouvrir un resto. Une ville à toi remplit mieux tes restos, mais les rivaux contre-attaquent.'],
  ['👑', 'Empire', 'Réseau de franchise, international, rachat des concurrents en bourse, introduction en bourse : vise la place de McDonald’s.'],
  ['🕶️', 'Magouilles', 'Petites combines, ou le vrai milieu : trafic, racket, blanchiment, gangs et quartiers. L’enquête avance dans l’ombre, puis c’est le procès et la prison. Tu peux tout couper ou te ranger quand tu veux.'],
  ['🧬', 'Héritage', 'À ta mort ou à ta retraite, un de tes enfants peut reprendre l’empire.']
];
function slotsHtml() {
  let h = '<div class="slots">';
  for (let n = 1; n <= NSLOT; n++) {
    const o = n === SLOT && S ? S : readSlot(n), s = summary(o);
    h += `<div class="slot ${n === SLOT ? 'on' : ''}"><span class="sn">${n}</span><span class="t">${s ? `<b>${esc(s.name)}${s.over ? ' 🕯️' : ''}</b><small>${esc(s.status)} · ${s.age} ans · ${esc(s.date)} · ${fmt(s.nw)}</small>` : '<b>Emplacement libre</b><small>Aucune partie</small>'}</span>` +
      (n === SLOT && S ? '<em>En cours</em>' : s ? `<button class="mini" data-a="slot" data-n="${n}">Jouer</button><button class="mini" data-a="slotdel" data-n="${n}" aria-label="Supprimer l’emplacement ${n}">🗑️</button>` : `<button class="mini" data-a="slotnew" data-n="${n}">Créer</button>`) + '</div>';
  }
  return h + '</div>';
}

// ---------- Écran de démarrage ----------
function startHtml() {
  const has = [1, 2, 3].map(n => ({n, s: summary(readSlot(n))})).filter(x => x.s);
  const opt = (k, e, t, d) => `<button class="opt ${NG.start === k ? 'on' : ''}" data-a="ngset" data-k="start" data-v="${k}" aria-pressed="${NG.start === k}"><span class="oe">${e}</span><span><b>${t}</b><small>${d}</small></span></button>`;
  const sel = (k, list, cur, lab) => `<label class="fld">${lab}<select data-ng="${k}">${list.map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
  const cities = citiesOf(NG.ctry).map(k => [k, CITIES[k].n]), locs = Object.keys(LOCS).map(k => [k, LOCS[k].n]);
  let more = '';
  if (!cities.some(c => c[0] === NG.city)) NG.city = cities[0][0]; if (!cities.some(c => c[0] === NG.fcity)) NG.fcity = cities[0][0];
  const jc = jobChainsOf(NG.ctry); if (!jc.includes(NG.chain)) NG.chain = jc[0];
  if (NG.start === 'equipier') more = sel('chain', jc.map(k => [k, RIVALS[k].n]), NG.chain, 'Ton premier employeur');
  if (NG.start === 'snack') more = sel('concept', Object.keys(CONCEPTS).map(k => [k, CONCEPTS[k].e + ' ' + CONCEPTS[k].n]), NG.concept, 'Ton concept') +
    `<label class="fld">Nom de ta marque<input type="text" data-ng="brandName" maxlength="24" placeholder="${esc(BRAND_IDEAS[NG.concept][0])}" value="${esc(NG.brandName)}" autocomplete="off"></label>` +
    sel('color', BRAND_COLORS.map(c => [c.k, cap1(c.k)]), NG.color, 'Couleurs') + sel('kind', [['truck', '🚚 Food truck (≈ 50 000 €)'], ['snack', '🏪 Snack (≈ 130 000 €)']], NG.kind, 'Ton premier point de vente') + sel('city', cities, NG.city, 'Ville') + sel('loc', locs, NG.loc, 'Emplacement');
  if (NG.start === 'franchise') {
    const brands = frChainsOf(NG.ctry).filter(k => RIVALS[k].fr.ap <= 185000 && RIVALS[k].fr.k.some(x => x === 'snack' || x === 'resto'));
    if (!brands.includes(NG.fbrand)) NG.fbrand = brands[0];
    const kinds = RIVALS[NG.fbrand].fr.k.filter(k => k === 'snack' || k === 'resto'); if (!kinds.includes(NG.fkind)) NG.fkind = kinds[0];
    more = sel('fbrand', brands.map(k => [k, RIVALS[k].n + ' · apport ' + fmt(RIVALS[k].fr.ap)]), NG.fbrand, 'L’enseigne') + sel('fkind', kinds.map(k => [k, KINDS[k].e + ' ' + KINDS[k].n]), NG.fkind, 'Format') + sel('fcity', cities, NG.fcity, 'Ville') + sel('floc', locs, NG.floc, 'Emplacement');
  }
  return `<div class="startwrap"><div class="wrap"><div class="hero"><div class="scene">${scene({kind: 'resto', c1: '#d8352a', c2: '#ffbe2e', name: 'Empire Fast-Food', crowd: 8})}</div><h1>Empire Fast-Food</h1><p class="tag">Du tablier au trône du burger. Gère tes restos, ton équipe, ta vie… et tes petites combines.</p></div>` +
    sgStartCard() + (has.length ? card('▶️ Continuer', has.map(x => `<button class="ucard" data-a="slot" data-n="${x.n}"><span class="ic">${x.n}</span><span class="t"><b>${esc(x.s.name)}${x.s.over ? ' 🕯️' : ''}</b><small>${esc(x.s.status)} · ${esc(x.s.date)}</small></span><span class="v"><b>${fmt(x.s.nw)}</b></span></button>`).join('')) : '') +
    card('✨ Nouvelle partie', `<div class="two"><label class="fld">Prénom<input type="text" data-ng="name" maxlength="20" placeholder="Momo" value="${esc(NG.name)}" autocomplete="off"></label><label class="fld">Nom<input type="text" data-ng="sur" maxlength="20" placeholder="Lefast" value="${esc(NG.sur)}" autocomplete="off"></label></div>` +
      `<p class="fld">Ta tête</p>${looksHtml('ngset', NG.look || 0)}<label class="fld">Ton pays<select data-ng="ctry">${Object.keys(ALLC).map(k => `<option value="${k}" ${k === NG.ctry ? 'selected' : ''}>${ALLC[k].e} ${esc(ALLC[k].n)}</option>`).join('')}</select></label>` +
      `<h4>Ton point de départ</h4>` + opt('equipier', '🧑‍🍳', 'Équipier', '18 ans, 350 € en poche. Tu commences en cuisine chez un géant et tu gravis les échelons.') +
      opt('snack', '🚚', 'Snack ou food truck', '24 ans, 32 000 € d’économies. Ta marque, ton concept, ton premier point de vente.') +
      opt('franchise', '🏪', 'Franchisé', '32 ans, 185 000 € d’apport. Tu ouvres un resto sous une grande enseigne.') + more +
      `<label class="fld">Emplacement de sauvegarde<select data-ng="slot">${[1, 2, 3].map(n => { const s = summary(readSlot(n)); return `<option value="${n}" ${n === +(NG.slot || (SLOT > NSLOT ? nextFreeSlot() : SLOT)) ? 'selected' : ''}>${n} · ${s ? 'remplace ' + esc(s.name) : 'libre'}</option>`; }).join('')}</select></label>` +
      `<button class="next big" data-a="start">C’est parti ▶</button>`) + `</div></div>`;
}
function endHtml() {
  const got = ACH.filter(a => S.ach[a[0]]).length;
  return `<div class="startwrap"><div class="wrap"><div class="hero"><div class="scene">${scene({kind: S.co && S.co.units.length ? S.co.units[0].kind : 'snack', c1: '#5a4a44', c2: '#d9cbbd', name: 'Merci pour tout', crowd: 0})}</div><h1>Fin de partie</h1><p class="tag">${esc(S.name)} ${esc(S.sur)} · ${S.age} ans · génération ${S.gen}</p></div>` +
    card('Le bilan', `<div class="kpis">${kpi('Fortune finale', fmt(netWorth()))}${kpi('Restos dans le réseau', nb(networkUnits()))}${kpi('Succès', got + '/' + ACH.length)}${kpi('Mois joués', nb(S.t))}</div>`) +
    card('📜 Les grands moments', S.log.slice(0, 25).map(l => `<div class="logl"><span>${esc(l.d)}</span>${esc(l.t)}</div>`).join('')) + `<button class="next big" data-a="newgame">Nouvelle partie ▶</button></div></div>`;
}

// ---------- Rendu ----------
// L'appli tient dans l'écran : seule la zone du milieu défile, la barre du bas reste collée en bas
// (sur iPhone, dans Claude, la page est dans un cadre qui s'étire : position:fixed ne suffit pas).
function scroller() { return $('#app .scroller'); }
function toTop() { const sc = scroller(); if (sc) sc.scrollTop = 0; window.scrollTo(0, 0); }
function render(keepModal) {
  const app = $('#app'); if (!app) return;
  const old = scroller(), y = old ? old.scrollTop : 0;
  sgSync(); if (VIEW === 'story') { app.innerHTML = `<div class="scroller">${sgSetup()}</div>`; typo(app); scroller().scrollTop = y; if (!keepModal) showModal(); return; }
  if (!S || VIEW === 'start') { app.innerHTML = `<div class="scroller">${startHtml()}</div>`; scroller().scrollTop = y; if (!keepModal) showModal(); return; }
  if (S.over) { app.innerHTML = `<div class="scroller">${endHtml()}</div>`; scroller().scrollTop = y; if (!keepModal) showModal(); return; }
  if (!S.story) wake(); const tabs = (S.story ? sgNav() : navItems()).map(n => n[0]); if (!tabs.includes(S.tab)) S.tab = 'home'; if (S.rv && !unitById(S.rv)) S.rv = null; const vu = viewU();
  const sg = S.story, mk = mkIn(), body = (sg ? {home: sgHome, work: sgWork, team: tabTeam, cast: sgCast, plus: sgPlus} : {home: tabHome, work: tabWork, team: tabTeam, empire: tabEmpire, vie: tabVie, gris: tabGris, plus: tabPlus})[S.tab]();
  app.innerHTML = `<div class="scroller">${sg ? sgHeader() : vu ? unitHeader(vu) : mk ? mkHeader() : headerHtml() + pillsHtml()}<main class="wrap">${body}</main></div>` + (sg ? sgDock() : dockHtml());
  typo(app); tapFix(app); lvAttach(); mkAttach();
  scroller().scrollTop = y;
  if (!keepModal) showModal();
}
// ponctuation française : jamais de « ? » ou de guillemet tout seul en début de ligne
const TYPO = /\u00ab | ([?!:;%\u20ac\u00bb])/g;
const nbsp = t => t.replace(TYPO, (m, c) => c ? '\u00a0' + c : '\u00ab\u00a0').replace(/(\d) (?=h\b|\d{3}\b|euros?\b)/g, '$1\u00a0').replace(/(\d\u00a0h) (?=\d)/g, '$1\u00a0');
function typo(el) { if (!el || !document.createTreeWalker) return; const w = document.createTreeWalker(el, 4); let n; while ((n = w.nextNode())) { const t = n.nodeValue; if (t.length > 2 && / [?!:;%\u20ac\u00bb]|\u00ab /.test(t) && n.parentNode.tagName !== 'TEXTAREA') n.nodeValue = nbsp(t); } }
// met en route les nouveautés sur une partie commencée avant
function wake() {
  if (S.job && !S.job.v2) jobInit(); S.recs = S.recs || {};
  if (!S.flags.maj3) { S.flags.maj3 = S.flags.maj4 = 1; if (S.t > 0 && !Q.length) Q.push(majModal()); }
  if (!S.flags.maj4) { S.flags.maj4 = 1; if (S.t > 0 && !Q.length) Q.push(maj4Modal()); }
  if (!S.flags.maj5 && S.t > 0 && !Q.length) { S.flags.maj5 = 1; Q.push(maj5Modal()); }
  if (S.co && !S.story && !S.co.dv) dirsInit();
  if (!S.flags.maj7 && S.flags.maj6 && !S.story && !Q.length && S.co && S.co.units.length && !JAILED()) { S.flags.maj7 = 1; if (S.t > 0) Q.push(maj7Modal()); }
  if (!S.flags.maj8 && S.flags.maj6 && !S.story && !Q.length && (S.flags.maj7 || !(S.co && S.co.units.length)) && !JAILED()) { S.flags.maj8 = 1; if (S.t > 0) Q.push(maj8Modal()); }
  if (!S.flags.maj6 && !S.story && !Q.length && (S.job || (S.co && S.co.units.some(u => !(u.build > 0) && !(u.closed > 0)))) && !JAILED()) { S.flags.maj6 = 1; if (S.t > 0) Q.push(maj6Modal()); }
}
const maj6Modal = () => {
  const u = S.co && S.co.units.find(x => !(x.build > 0) && !(x.closed > 0)); let im = ''; try { im = lvSnap(u); } catch (e) { im = ''; }
  return {e: '👨‍🍳', cat: 'sys', title: 'Ta cuisine est vivante', text: `${im ? `<img class="lvsn" src="${im}" alt="Ton resto en plein service">` : ''}<ul class="mjl"><li><i>👀</i><span><b>Ton resto tourne en vrai</b>Les clients font la queue, ton équipe cuisine, et tes vrais burgers sortent.</span></li><li><i>🔥</i><span><b>Une journée en direct</b>De 11 h à 23 h. Prends un poste quand tu veux. Et surveille les rats.</span></li><li><i>🛠️</i><span><b>Placer tes machines</b>${u ? 'Moins ton équipe marche, plus tu sers de monde.' : 'Dès que tu auras ton propre resto.'}</span></li><li><i>🫶</i><span><b>9 nouveaux habitués</b>Et 28 événements, dont pas mal de galères.</span></li></ul>`, choices: [{l: '👀 Aller voir', f: () => { if (u) openUnit(u.id); else S.tab = 'work'; render(); toTop(); return null; }}, {l: 'Plus tard'}]};
};
const maj5Modal = () => ({e: '📖', cat: 'sys', title: 'Le mode histoire est là', text: `<div class="sgban">${sgBan(['snack'])}<div><small>Cinq chapitres, plusieurs fins</small><h2>La Sauce du daron</h2></div></div><p>Ton père s’effondre en plein service. Son snack croule sous les dettes. Et sa recette, elle, vaut de l’or.</p><p class="mut sm">L’histoire a sa propre sauvegarde. Ta partie en cours ne bouge pas.</p>`, choices: [{l: '📖 Commencer l’histoire', f: () => { H.sgnew(); return null; }}, {l: 'Plus tard', s: 'Elle t’attend dans l’onglet Plus et sur l’écran titre'}]});
const maj4Modal = () => ({e: '🗺️', cat: 'sys', title: 'La carte est là', text: '<p>Dans l’onglet Empire, tu as maintenant une vraie carte. Tes restos sont des points, et chaque ville prend la couleur de celui qui la tient.</p><ul class="maj"><li><b>Touche une ville</b> pour voir qui domine, ce qu’il te manque, et ouvrir un resto directement dedans.</li><li><b>Une ville à toi</b> remplit mieux tes restos : +5 % de clients.</li><li><b>Tes rivaux contre-attaquent</b> : à toi de riposter.</li></ul>', choices: [{l: '🗺️ Voir la carte', f: () => { S.tab = 'empire'; S.rv = null; toTop(); return null; }}, {l: 'Plus tard'}]});
function majModal() {
  const u = S.co && S.co.units.find(x => !(x.build > 0)), ch = [];
  if (u) ch.push({l: '🍔 Entrer dans mon resto', s: unitName(u), f: () => { openUnit(u.id); return null; }});
  if (S.job) ch.push({l: '🔥 Voir mon taf', s: 'Ton poste, tes collègues et le service à jouer', f: () => { S.tab = 'work'; return null; }});
  return {e: '🎁', cat: 'sys', title: 'Grosse mise à jour', text: '<p>Ta partie continue, rien n’est perdu. Ce qui change :</p><ul class="maj"><li><b>Plus d’heures à compter</b> : agis autant que tu veux, dans la limite d’une ou deux fois par mois.</li><li><b>Des équipes vivantes</b> : caractères, humeurs, souvenirs, histoires, groupe de discussion, clans et rumeurs.</li><li><b>Tes restos de l’intérieur</b> : touche les gens, le matos et les taches, invente tes recettes, gère les stocks, les habitués, les soirées, le quartier et le concurrent d’en face.</li><li><b>Le service en direct</b> : une minute de rush à jouer au doigt.</li></ul>', choices: ch.concat([{l: 'On verra ça après'}])};
}
function showModal() {
  const el = $('#modal'), m = Q[0];
  if (!m) { el.hidden = true; el.innerHTML = ''; document.body.classList.remove('lock'); return; }
  el.hidden = false; document.body.classList.add('lock');
  el.innerHTML = `<div class="sheet ${m.wide ? 'wide' : ''} cat-${m.cat || 'sys'}" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="sh-head"><span class="badge">${m.e || '🍔'}</span><h2 id="mt">${esc(m.title).replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')}</h2>${Q.length > 1 ? `<em>+${Q.length - 1}</em>` : ''}</div><div class="sh-body">${m.text || ''}</div><div class="choices">${(m.choices || [{l: 'OK'}]).map((c, i) => `<button data-a="ch" data-i="${i}" ${c.dis ? 'disabled' : ''}><b>${c.raw ? c.l : esc(c.l)}</b>${c.s ? `<small>${esc(c.s)}</small>` : ''}${c.dis && String(c.dis).trim() ? `<small class="why">${esc(c.dis)}</small>` : ''}</button>`).join('')}</div></div>`; typo(el); tapFix(el);
}
let MODAL_SCROLL = 0;
function refreshModal() { const sh = $('#modal .sheet'); MODAL_SCROLL = sh ? sh.scrollTop : 0; showModal(); const sh2 = $('#modal .sheet'); if (sh2) sh2.scrollTop = MODAL_SCROLL; }
function toast(t) {
  const box = $('#toast'); if (!box || !t) return;
  const d = document.createElement('div'); d.className = 'tst'; d.textContent = nbsp(t); box.appendChild(d);
  while (box.children.length > 2) box.firstChild.remove();
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 300); }, 2800);
}
// sans écouteur direct, l'iPhone n'envoie pas de clic sur un dessin
function tapFix(el) { if (el && el.querySelectorAll) el.querySelectorAll('svg.inside,svg.tapm').forEach(s => s.addEventListener && s.addEventListener('click', () => {})); }
function flushNotes() { const n = NOTES.splice(0); n.forEach(toast); }
function handleResult(r) {
  if (r == null) return;
  if (typeof r === 'string') { if (r !== 'keep') toast(r); return; }
  if (typeof r === 'object' && r.title) Q.unshift(r);
}
function collectVals() { const v = {}; document.querySelectorAll('#modal input[data-k],#modal select[data-k],#modal textarea[data-k]').forEach(i => { v[i.dataset.k] = i.value; }); return v; }
function choose(i) {
  const m = Q[0]; if (!m) return; const c = (m.choices || [{l: 'OK'}])[i]; if (!c || c.dis) return;
  if (m.id && (m.cat === 'resto' || m.cat === 'team') && !(S && S.co)) { Q.shift(); toast('Ta boîte n’existe plus, cet événement tombe à l’eau.'); render(); return; }
  let r = null; const had = !!(S && S.co);
  try { r = c.f ? c.f(collectVals()) : null; } catch (e) { console.error(e); toast('⚠️ Oups : ' + e.message); r = null; }
  if (r === 'keep') { if (m.re) Q[0] = m.re(); refreshModal(); render(true); flushNotes(); if (S) save(); return; }
  if (m.cat !== 'sys' && had && !(S && S.co)) Q = Q.filter((x, k) => k === 0 || !['resto', 'team', 'crime'].includes(x.cat));
  if (r && typeof r === 'object' && r.title) { Q[0] = r; }
  else { Q.shift(); if (typeof r === 'string' && r) { toast(r); if (m.id && S) logm(m.e + ' ' + m.title + ' : ' + r); } }
  flushNotes(); if (S) save(); render();
  const sh = $('#modal .sheet'); if (sh) sh.scrollTop = 0;
}

// ---------- Clics ----------
const H = {
  tab: d => { if (S.tab === d.t && d.t === 'work') { S.rv = null; mkClose(); } S.tab = d.t; render(); toTop(); },
  go: d => { const x = d.go.split(':'); if (x[0] === 'u') { openUnit(x[1], x[2]); render(); toTop(); return; } if (x[0] === 't') { S.tab = 'team'; TSUB = x[1]; if (x[2]) S.tu = x[2]; render(); toTop(); if (TSUB === 'chat') toChat(); return; } S.tab = d.go; if (d.go === 'work') { S.rv = null; mkClose(); } render(); toTop(); },
  act: d => { const r = doAct(d.id); flushNotes(); handleResult(r); if (S) save(); render(); },
  unit: d => { if (openUnit(d.id)) { save(); render(); toTop(); } },
  uback: () => { S.rv = null; if (S.story) S.tab = 'home'; render(); toTop(); },
  mgr: d => open1(personModal(d.id)),
  son: d => { sonSet(+d.v === 1); render(); },
  ...LIVE_H(), ...MAP_H, ...SGH, ...DIR_H, ...MK_H,
  stake: d => { Q.unshift(stakeModal(d.id)); showModal(); },
  upg: d => { const r = buyUpg(d.id); toast(r); save(); render(); },
  ch: d => choose(+d.i),
  uset: d => { uset(d.u, d.k, d.v); if (Q[0] && Q[0].re) Q[0] = Q[0].re(); refreshModal(); save(); render(true); },
  frset: d => { frset(d.k, d.v); if (Q[0] && Q[0].re) Q[0] = Q[0].re(); refreshModal(); save(); },
  bset: d => { setBrand(d.k, d.k === 'tier' ? d.v : +d.v); save(); render(); },
  cset: d => { setCrime(d.k, d.v); if (S.heat < 1 && (S.crime.black || S.crime.noire || S.crime.cut)) S.heat = 3; save(); render(); },
  gtab: d => { GSUB = d.k; render(); },
  mset: d => { setMil(d.k, d.v); flushNotes(); save(); render(); },
  mcrew: d => { const m = shadowModal(d.id); if (m) { Q.unshift(m); showModal(); } },
  mturf: d => { Q.unshift(turfModal(d.id)); showModal(); },
  mgang: d => { Q.unshift(gangModal(d.id)); showModal(); },
  next: () => {
    if (S.story) return sgNext(); const r = nextMonth(); if (!r) return;
    const parts = ['📅 ' + dateStr()]; if (r.co && S.co && S.co.units.length) parts.push('boîte ' + sfmt(r.co.profit)); parts.push('poche ' + sfmt(r.dCash));
    toast(parts.join(' · ')); flushNotes(); render();
    if (!Q.length) toTop();
  },
  ngset: d => { NG[d.k] = d.v; render(); },
  ectry: d => { S.ectry = d.k; render(); },
  start: () => {
    const slot = +(NG.slot || (SLOT > NSLOT ? nextFreeSlot() : SLOT));
    const o = {ctry: NG.ctry, name: (NG.name || '').trim() || 'Momo', sur: (NG.sur || '').trim() || 'Lefast', start: NG.start};
    if (NG.start === 'equipier') o.chain = NG.chain;
    if (NG.start === 'snack') Object.assign(o, {concept: NG.concept, brandName: (NG.brandName || '').trim() || BRAND_IDEAS[NG.concept][0], color: NG.color, kind: NG.kind, city: NG.city, loc: NG.loc});
    if (NG.start === 'franchise') Object.assign(o, {fbrand: NG.fbrand, kind: NG.fkind, city: NG.fcity, loc: NG.floc});
    SLOT = slot; Q = []; mkClose(); newGame(o); S.look = +(NG.look || 0); VIEW = 'game'; S.tab = 'home'; save(); render(); toTop();
    Q.push({e: '👋', cat: 'sys', title: 'Bienvenue, ' + S.name + ' !', text: `<p>${NG.start === 'equipier' ? 'Ton premier jour en cuisine commence. Bosse bien, économise, et un jour tu seras le patron.' : NG.start === 'snack' ? 'Ton premier point de vente est prêt. Règle ton équipe et tes prix, puis appuie sur « Mois suivant ».' : 'Ton resto est signé. Une grande enseigne, c’est des clients dès le premier jour… et des redevances.'}</p><p class="mut">Chaque mois : agis, parle à ton équipe, tranche ce qu’il y a à trancher, puis passe au mois suivant. Tout se sauvegarde tout seul.</p>`, choices: [{l: 'Let’s go 🍔'}]});
    showModal();
  },
  slot: d => { const n = +d.n, o = readSlot(n); if (!o) return; mkClose(); if (S && !S.over) save(); SLOT = n; S = o; Q = []; VIEW = 'game'; try { localStorage.setItem(SLOTKEY, String(n)); } catch (e) {} render(); toTop(); },
  slotnew: d => { NG.slot = +d.n; VIEW = 'start'; render(); toTop(); },
  slotdel: d => { const n = +d.n; Q.unshift({e: '🗑️', cat: 'sys', title: 'Supprimer l’emplacement ' + n + ' ?', text: '<p>La partie sera effacée pour de bon.</p>', choices: [{l: 'Oui, supprimer', f: () => { wipeSlot(n); return 'Emplacement ' + n + ' vidé.'; }}, {l: 'Annuler'}]}); showModal(); },
  newgame: () => { if (S && !S.over) save(); NG.slot = S && S.over && SLOT <= NSLOT ? SLOT : nextFreeSlot(); VIEW = 'start'; Q = []; render(); toTop(); },
  export: () => { const code = exportCode(); Q.unshift({e: '📋', cat: 'sys', title: 'Code de sauvegarde', text: `<p class="mut">Garde ce code quelque part (notes, mail à toi-même). Colle-le plus tard avec « Coller un code ».</p><textarea class="code" readonly rows="5">${esc(code)}</textarea>`, choices: [{l: '📋 Copier le code', f: () => { try { navigator.clipboard.writeText(code).then(() => toast('Code copié !'), () => toast('Copie refusée : sélectionne le texte à la main.')); } catch (e) { toast('Copie refusée : sélectionne le texte à la main.'); } return 'keep'; }}, {l: 'Fermer'}]}); showModal(); },
  import: () => { Q.unshift({e: '📥', cat: 'sys', title: 'Coller un code', text: `<p class="mut">La partie de l’emplacement ${SLOT} sera remplacée.</p><textarea class="code" data-k="code" rows="5" placeholder="Colle ton code ici"></textarea>`, choices: [{l: 'Importer', f: v => { const o = importCode(v.code || ''); if (!o) return '⚠️ Code invalide.'; S = o; mkClose(); save(); return '✅ Partie importée !'; }}, {l: 'Annuler'}]}); showModal(); }
};
function nextFreeSlot() { for (let n = 1; n <= NSLOT; n++) if (n !== SLOT && !readSlot(n)) return n; return SLOT > NSLOT ? 1 : SLOT; }
// Mode diagnostic : ajoute ?debug=1 à l'adresse pour voir ce qui se passe à chaque appui
const DEBUG = /[?&]debug=1/.test(location.search);
function dbg(t) { if (!DEBUG) return; let d = document.getElementById('dbg'); if (!d) { d = document.createElement('div'); d.id = 'dbg'; d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;background:#000c;color:#7f7;font:11px/1.3 monospace;padding:4px 6px;max-height:34vh;overflow:auto;pointer-events:none;white-space:pre-wrap'; document.body.appendChild(d); } d.textContent = (t + '\n' + d.textContent).slice(0, 3000); }
if (DEBUG) { window.addEventListener('error', e => dbg('ERREUR ' + e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno)); window.addEventListener('unhandledrejection', e => dbg('PROMESSE ' + (e.reason && e.reason.message || e.reason))); for (const ev of ['touchstart', 'pointerdown']) document.addEventListener(ev, e => dbg(ev + ' sur ' + (e.target.closest('[data-a]') ? e.target.closest('[data-a]').dataset.a : e.target.tagName)), true); }
document.addEventListener('click', e => {
  const b0 = e.target.closest('[data-a]');
  if (DEBUG) dbg('click ' + (b0 ? b0.dataset.a + ' ' + (b0.dataset.id || b0.dataset.t || b0.dataset.i || '') + (b0.disabled ? ' (désactivé)' : '') : e.target.tagName) + ' · Q=' + Q.length + ' · t=' + (S ? S.t : '-'));
  const b = b0; if (!b || b.disabled) return;
  const f = H[b.dataset.a]; if (!f) return;
  e.preventDefault();
  try { f(b.dataset, b); if (DEBUG) dbg('  → ok · Q=' + Q.length + ' · t=' + (S ? S.t : '-')); } catch (err) { console.error(err); dbg('  → ERREUR ' + err.message); toast('⚠️ Oups : ' + err.message); }
});
document.addEventListener('keydown', e => {
  if (SC && !GM && [' ', 'Enter', 'ArrowRight'].includes(e.key) && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') { e.preventDefault(); const el = document.getElementById('scene'); if (el) el.click(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-a]')) { e.preventDefault(); e.target.click(); }
  if (e.key === 'Escape' && Q.length) { const m = Q[0], last = (m.choices || []).length - 1; const c = (m.choices || [])[last]; if (c && !c.f && /Fermer|Annuler|Non|Pas/.test(c.l)) choose(last); }
});
document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.ng) { NG[t.dataset.ng] = t.value; if (t.tagName === 'SELECT') render(); } });
document.addEventListener('input', e => { const t = e.target; if (t.dataset && t.dataset.ng && t.tagName === 'INPUT') NG[t.dataset.ng] = t.value; });
