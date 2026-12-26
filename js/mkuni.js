'use strict';
// ===================== MA MARQUE, 2/7 : l'uniforme, pièce par pièce =====================
// s style, c confort, p sérieux, r ridicule (de 0 à 10), h chaleur dedans
const UHAT = {
  std: {n: 'Casquette, chacun la sienne', s: 5, c: 6, p: 5, r: 0}, cap: {n: 'Casquette droite', s: 5, c: 6, p: 6, r: 0}, back: {n: 'Casquette à l’envers', s: 6, c: 6, p: 2, r: 1}, visor: {n: 'Visière', s: 4, c: 7, p: 4, r: 1},
  calot: {n: 'Calot en papier', s: 7, c: 5, p: 7, r: 2}, toque: {n: 'Toque de chef', s: 6, c: 3, p: 9, r: 3}, bandana: {n: 'Bandana', s: 7, c: 7, p: 3, r: 1}, bonnet: {n: 'Bonnet', s: 6, c: 4, p: 2, r: 1, h: 1}, bob: {n: 'Bob', s: 5, c: 8, p: 1, r: 4},
  charlotte: {n: 'Charlotte', s: 0, c: 4, p: 8, r: 6}, melon: {n: 'Chapeau melon', s: 8, c: 3, p: 6, r: 4}, burger: {n: 'Chapeau burger', s: 2, c: 2, p: 0, r: 10, h: 1}, rien: {n: 'Rien', s: 5, c: 9, p: 1, r: 0}
};
const UTOP = {
  tee: {n: 'T-shirt', s: 4, c: 8, p: 3, r: 0}, polo: {n: 'Polo', s: 4, c: 7, p: 6, r: 0}, chemise: {n: 'Chemise', s: 6, c: 4, p: 8, r: 0}, raglan: {n: 'T-shirt bicolore', s: 7, c: 8, p: 3, r: 0}, raye: {n: 'Marinière', s: 7, c: 7, p: 4, r: 1},
  hawai: {n: 'Chemise à fleurs', s: 6, c: 7, p: 1, r: 5}, salo: {n: 'Salopette', s: 7, c: 6, p: 3, r: 3}, gilet: {n: 'Gilet de serveur', s: 9, c: 3, p: 10, r: 0, h: 1}, foot: {n: 'Maillot de foot', s: 5, c: 8, p: 1, r: 2}, sweat: {n: 'Sweat à capuche', s: 7, c: 8, p: 1, r: 0, h: 1}
};
const UAPR = {
  blanc: {n: 'Tablier blanc', s: 4, c: 6, p: 8, r: 0}, plein: {n: 'Tablier de couleur', s: 6, c: 6, p: 7, r: 0}, demi: {n: 'Demi-tablier', s: 6, c: 8, p: 6, r: 0}, cuir: {n: 'Tablier en cuir', s: 9, c: 3, p: 7, r: 0, h: 1}, jean: {n: 'Tablier en jean', s: 8, c: 5, p: 5, r: 0}, bavoir: {n: 'Bavoir géant', s: 0, c: 6, p: 0, r: 9}, rien: {n: 'Pas de tablier', s: 5, c: 8, p: 1, r: 0}
};
const UACC = {
  rien: {n: 'Rien', s: 0, c: 0, p: 0, r: 0}, noeud: {n: 'Nœud papillon', s: 2, c: -1, p: 2, r: 1}, cravate: {n: 'Cravate', s: 1, c: -2, p: 3, r: 1}, badge: {n: 'Badge avec le prénom', s: 0, c: 0, p: 2, r: 0}, chaine: {n: 'Chaîne en or', s: 2, c: 0, p: -2, r: 2},
  lunettes: {n: 'Lunettes noires', s: 2, c: -1, p: -2, r: 2}, foulard: {n: 'Foulard', s: 2, c: 0, p: 0, r: 1}, micro: {n: 'Casque micro', s: 1, c: -1, p: 2, r: 0}, gants: {n: 'Gants blancs', s: 1, c: -1, p: 3, r: 2}, oreilles: {n: 'Oreilles de vache', s: -1, c: -1, p: -3, r: 7}
};
const uniDef = b => ({hat: 'std', top: 'tee', apr: 'blanc', acc: 'rien', hc: b.c1, tc: b.c1, d: b.c2, ac: b.c2, lg: 0});
const uniKey = u => [u.hat, u.top, u.apr, u.acc, u.hc, u.tc, u.d, u.ac, u.lg ? 1 : 0].join('');
// ce que la tenue a dans le ventre
function uniVal(u) {
  const H = UHAT[u.hat] || UHAT.std, T = UTOP[u.top] || UTOP.tee, A = UAPR[u.apr] || UAPR.blanc, C = UACC[u.acc] || UACC.rien, m = k => (H[k] + T[k] * 1.3 + A[k]) / 3.3 + C[k] * 0.8;
  const ct = mkCtr(u.tc, u.d), cl = [u.hc, u.tc, u.d, u.ac].filter((x, i, a) => a.indexOf(x) === i).length; let s = m('s') + clamp((ct - 2.2) * 0.5, -1.2, 1.2) + (cl === 4 ? -1.2 : cl === 1 ? -0.8 : 0.5) + (u.lg ? 0.4 : 0), r = Math.max(H.r, T.r * 0.9, A.r, C.r * 0.8) * 0.75 + (H.r + T.r + A.r + C.r) * 0.12 + (cl === 4 ? 0.8 : 0);
  return {s: clamp(s, 0, 10), c: clamp(m('c'), 0, 10), p: clamp(m('p') + (u.lg ? 0.4 : 0), 0, 10), r: clamp(r, 0, 10), h: (H.h || 0) + (T.h || 0) + (A.h || 0)};
}

// ---------- Le portrait (boîte 48 × 48) ----------
const U_DARK = 'rgba(0,0,0,.2)';
function uhatSvg(k, c, d, bk) {
  if (k === 'cap') return `<path d="M12.500 17c0-12 23-12 23 0z" fill="${c}"/>` + (bk ? `<path d="M19 17a5 4.200 0 0 1 10 0z" fill="${d}" opacity=".5"/>` : `<rect x="11" y="15.600" width="26" height="3.400" rx="1.700" fill="${mkDk(c, 0.28)}"/><circle cx="24" cy="10.800" r="2.900" fill="${d}"/>`);
  if (k === 'back') return `<path d="M12.500 17c0-12 23-12 23 0z" fill="${c}"/>` + (bk ? `<rect x="11" y="15.600" width="26" height="3.400" rx="1.700" fill="${mkDk(c, 0.28)}"/>` : `<path d="M18 17h12" stroke="${d}" stroke-width="2.200"/><path d="M15 9q9-5 18 0" stroke="${d}" stroke-width="1.300" fill="none" opacity=".7"/>`);
  if (k === 'visor') return `<path d="M12.300 17.200q11.700-4.400 23.400 0v-3.200q-11.700-4.400-23.400 0z" fill="${c}"/>` + (bk ? '' : `<path d="M10.600 18.900q13.400-6 26.800 0-13.400-2.600-26.800 0z" fill="${d}"/>`);
  if (k === 'calot') return `<path d="M12.800 14.500q.2-8.500 3.200-10 8-2.400 16 0 3 1.500 3.200 10-11.200-3.600-22.400 0z" fill="${c}"/><path d="M12.200 16.600q11.800-4.400 23.600 0v-4.400q-11.800-4-23.600 0z" fill="${mkLt(c, 0.22)}"/><path d="M12.300 14.900q11.700-4.100 23.400 0" stroke="${d}" stroke-width="1.500" fill="none"/>`;
  if (k === 'toque') return `<path d="M14.200 12.500c-4.600-1.200-4.600-8.600.6-8.800 1.600-4.400 7-4.800 9.200-2 3-2.600 8.400-1.600 9.400 2.200 5 .6 5 7.600.4 8.600z" fill="${c === '#ffffff' ? '#fff' : mkLt(c, 0.12)}"/><path d="M19.500 11v-4M28.500 11v-4M24 11v-4.500" stroke="${U_DARK}" stroke-width="1"/><rect x="13" y="11.600" width="22" height="5.600" rx="1.600" fill="${d}"/>`;
  if (k === 'bandana') return `<path d="M12.500 17.600c0-13.200 23-13.200 23 0-7.600-3.800-15.400-3.800-23 0z" fill="${c}"/><g fill="${d}"><circle cx="18" cy="12" r="1"/><circle cx="24" cy="9.500" r="1"/><circle cx="30" cy="12" r="1"/><circle cx="21" cy="14.200" r=".9"/><circle cx="27" cy="14.200" r=".9"/></g>` + (bk ? `<path d="M24 17l-4 5 3 .6 1-3 1 3 3-.6z" fill="${mkDk(c)}"/>` : `<path d="M35 16l5-1.500-1.500 3 2 2.500-5.500-1.500z" fill="${mkDk(c)}"/>`);
  if (k === 'bonnet') return `<circle cx="24" cy="3.400" r="2.900" fill="${d}"/><path d="M12.300 17c-.6-14.500 24-14.500 23.400 0z" fill="${c}"/><rect x="11.400" y="13.600" width="25.200" height="5.200" rx="2.600" fill="${d}"/><path d="M15 14.500v3.400M19.500 14.500v3.400M24 14.500v3.400M28.500 14.500v3.400M33 14.500v3.400" stroke="${U_DARK}" stroke-width=".9"/>`;
  if (k === 'bob') return `<path d="M14.500 13.500c0-11 19-11 19 0z" fill="${c}"/><path d="M8.800 20q3.200-7.400 6-7.800h18.400q2.800.4 6 7.800-15.200-4.400-30.400 0z" fill="${mkDk(c, 0.1)}"/><path d="M14.400 12.400h19.200" stroke="${d}" stroke-width="1.900"/>`;
  if (k === 'charlotte') return `<path d="M11.200 17.800c-3-17.300 28.600-17.300 25.600 0-3.800 1.900-21.800 1.900-25.600 0z" fill="#dff1f8" opacity=".9"/><path d="M12 16.800q3-3 4 0t4 0 4 0 4 0 4 0 4 0" stroke="#9cc6d8" stroke-width="1.100" fill="none"/><path d="M16 9q3-3 5-4M32 9q-3-3-5-4" stroke="#fff" stroke-width="1.200" fill="none"/>`;
  if (k === 'melon') return `<path d="M14.500 13.500c0-12.600 19-12.600 19 0z" fill="${c}"/><rect x="14.400" y="11" width="19.200" height="3" fill="${d}"/><path d="M8.600 14.200q15.400 4 30.800 0 .8 3-3 3.400-12.400 2-24.800 0-3.800-.4-3-3.400z" fill="${mkDk(c, 0.14)}"/>`;
  if (k === 'burger') return `<path d="M9.500 9.500C9.500-2.500 38.500-2.500 38.500 9.500z" fill="#e0a04a"/><g fill="#fff3d6"><ellipse cx="18" cy="4.600" rx="1.300" ry=".8"/><ellipse cx="24" cy="2.800" rx="1.300" ry=".8"/><ellipse cx="30" cy="4.600" rx="1.300" ry=".8"/><ellipse cx="21" cy="7" rx="1.300" ry=".8"/><ellipse cx="27" cy="7" rx="1.300" ry=".8"/></g><path d="M8.600 9.300h30.800v1.800q-2.500 2.600-5 0-2.500 2.600-5.200 0-2.600 2.600-5.200 0-2.600 2.600-5.200 0-2.600 2.600-5.200 0-2.500 2.600-5 0z" fill="#5fae3d"/><rect x="9.600" y="12.200" width="28.800" height="3" rx="1.500" fill="#6b3a20"/><path d="M9.800 15.400h28.400q0 3-4 3H13.800q-4 0-4-3z" fill="#d8943a"/>`;
  return '';
}
function topSvg(u) {
  const c = u.tc, d = u.d, k = u.top; let s = '';
  if (k === 'tee') s = `<path d="M17.600 36.400q6.400 5.600 12.800 0" stroke="${d}" stroke-width="1.800" fill="none"/>`;
  else if (k === 'polo') s = `<path d="M16.800 36.400l7.200 6.200 7.200-6.200 3 2.200-6.600 7.400-3.600-3.400-3.600 3.400-6.600-7.400z" fill="${d}"/><circle cx="24" cy="46.300" r=".8" fill="${d}"/>`;
  else if (k === 'chemise') s = `<path d="M24 42v6" stroke="${U_DARK}" stroke-width="1"/><path d="M17.400 35.800l6.600 6.400-4.600 4.600-5.200-8.800zM30.600 35.800L24 42.200l4.600 4.600 5.200-8.800z" fill="${d}"/><circle cx="24" cy="45.600" r=".8" fill="${d}"/>`;
  else if (k === 'raglan') s = `<path d="M7 48c0-9 6.600-11.900 11.500-12L14.800 48zM41 48c0-9-6.600-11.900-11.500-12L33.200 48z" fill="${d}"/><path d="M17.600 36.400q6.400 5.600 12.800 0" stroke="${d}" stroke-width="1.800" fill="none"/>`;
  else if (k === 'raye') s = `<path d="M10.800 40.300q5-1.800 8.600-1.900M28.600 38.400q3.600.1 8.600 1.900M8 44.300q16-3.600 32 0M7.300 47.500q16.700-3 33.400 0" stroke="${d}" stroke-width="1.700" fill="none"/>`;
  else if (k === 'hawai') s = [[12.500, 42.500], [18, 46], [30.500, 45.500], [35.800, 42], [24, 45.500]].map(([a, b], i) => `<g fill="${i % 2 ? mkLt(d, 0.4) : d}"><circle cx="${a}" cy="${b - 1.300}" r="1.200"/><circle cx="${a - 1.300}" cy="${b}" r="1.200"/><circle cx="${a + 1.300}" cy="${b}" r="1.200"/><circle cx="${a}" cy="${b + 1.300}" r="1.200"/></g><circle cx="${a}" cy="${b}" r=".8" fill="#ffe27a"/>`).join('') + `<path d="M17.400 35.800l6.600 6.800-5.600 2-3.600-6.800zM30.600 35.800L24 42.600l5.600 2 3.600-6.800z" fill="${mkLt(c, 0.2)}"/>`;
  else if (k === 'salo') s = `<path d="M13.800 37.600l1.600 7M34.200 37.600l-1.600 7" stroke="${c}" stroke-width="3.600"/><rect x="13.600" y="43.200" width="20.800" height="6" rx="1.400" fill="${c}"/><circle cx="15.800" cy="44.800" r="1.200" fill="#ffe27a"/><circle cx="32.200" cy="44.800" r="1.200" fill="#ffe27a"/>`;
  else if (k === 'gilet') s = `<path d="M7 48c0-9 6-11.400 10.400-12L24 46.500 30.600 36C35 36.600 41 39 41 48z" fill="${c}"/><path d="M17.400 36L24 46.500 30.600 36" stroke="${mkDk(c, 0.3)}" stroke-width="1" fill="none"/>`;
  else if (k === 'foot') s = `<path d="M20 36.200q4 2.600 8 0V48h-8z" fill="${d}"/><path d="M7 48c.200-4.600 2-7.400 4.600-9.200L13.500 48zM41 48c-.2-4.600-2-7.400-4.600-9.200L34.500 48z" fill="${d}"/>`;
  else if (k === 'sweat') s = `<path d="M13 38.200q11 9.600 22 0l3 2.200q-14 11.600-28 0z" fill="${mkDk(c, 0.2)}"/><path d="M20.500 42.800v4.600M27.500 42.800v4.600" stroke="${d}" stroke-width="1.300" stroke-linecap="round"/>`;
  const A = u.apr, ac = u.ac; if (A !== 'rien') {
    if (A === 'demi') s += `<path d="M9.500 46.600h29V48h-29z" fill="${ac}"/>`; else if (A === 'bavoir') s += `<path d="M15.500 37q8.500 7 17 0 3 11-8.500 11t-8.500-11z" fill="#fff" stroke="${ac}" stroke-width="1.300"/><path d="M20.500 43.500q3.500-4 7 0z" fill="#e0a04a"/><rect x="20.500" y="43.800" width="7" height="1.300" fill="#6b3a20"/>`;
    else { const f = A === 'blanc' ? '#ffffff' : A === 'cuir' ? '#7a4a2a' : A === 'jean' ? '#41608a' : ac, r = A === 'blanc' ? ac : A === 'cuir' ? '#4e2f1b' : A === 'jean' ? '#2f4767' : mkDk(ac); s += `<path d="M16.500 37.200l1.700 7M31.500 37.200l-1.700 7" stroke="${r}" stroke-width="2"/><rect x="15.600" y="43" width="16.800" height="6" rx="1.200" fill="${f}"/>` + (A === 'jean' ? '<path d="M16.800 44.200h14.400" stroke="#f0c070" stroke-width=".8" stroke-dasharray="1.500 1"/>' : A === 'cuir' ? '<circle cx="18" cy="44.600" r=".9" fill="#e6c15a"/><circle cx="30" cy="44.600" r=".9" fill="#e6c15a"/>' : ''); }
  }
  const C = u.acc; if (C === 'noeud') s += `<path d="M24 38.600l-5.400-2.700v5.400zM24 38.600l5.400-2.700v5.400z" fill="${d}" stroke="${U_DARK}" stroke-width=".6"/><circle cx="24" cy="38.600" r="1.400" fill="${mkDk(d, 0.3)}"/>`;
  else if (C === 'cravate') s += `<path d="M22.200 37h3.600l1.800 9-3.600 2.500-3.600-2.500z" fill="${d}" stroke="${U_DARK}" stroke-width=".6"/>`; else if (C === 'badge') s += '<rect x="29" y="40.500" width="7.500" height="3.800" rx="1" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width=".5"/><path d="M30.400 42.400h4.700" stroke="#2a1610" stroke-width="1"/>';
  else if (C === 'chaine') s += '<path d="M17 37q7 11 14 0" stroke="#f0c030" stroke-width="1.900" fill="none"/><circle cx="24" cy="43.500" r="2.200" fill="#ffd84a" stroke="#b8860b" stroke-width=".6"/>'; else if (C === 'foulard') s += `<path d="M15.800 36.500q8.200 5 16.400 0l1 2.800-9.200 6.200-9.200-6.200z" fill="${d}"/><path d="M24 43.500l-2.200 4.500M24 43.500l2.200 4.500" stroke="${mkDk(d)}" stroke-width="1.600"/>`;
  return `<g data-ut="1">${s}</g>`;
}
// ce qui se pose sur la tête ou sur le nez
function accSvg(u, bk) {
  if (u.acc === 'lunettes' && !bk) return '<path d="M14 21.500h20" stroke="#17151b" stroke-width="1.300"/><rect x="15.200" y="20.700" width="8" height="5.600" rx="2.400" fill="#17151b"/><rect x="24.800" y="20.700" width="8" height="5.600" rx="2.400" fill="#17151b"/><path d="M17 22.200l2-.4M26.600 22.200l2-.4" stroke="#fff" stroke-width=".9" opacity=".7"/>';
  if (u.acc === 'micro') return `<path d="M13.600 23c-1.500-17 22.300-17 20.800 0" stroke="#2a2d33" stroke-width="1.700" fill="none"/><rect x="11.400" y="21.500" width="3.800" height="6.400" rx="1.900" fill="#2a2d33"/><rect x="32.800" y="21.500" width="3.800" height="6.400" rx="1.900" fill="#2a2d33"/>` + (bk ? '' : '<path d="M13 27.500q1.500 5.500 7.500 5" stroke="#2a2d33" stroke-width="1.200" fill="none"/><circle cx="20.800" cy="32.300" r="1.500" fill="#d8352a"/>');
  if (u.acc === 'oreilles') return '<g><ellipse cx="9.200" cy="15.500" rx="5" ry="3" fill="#fff" transform="rotate(24 9.200 15.500)"/><ellipse cx="38.800" cy="15.500" rx="5" ry="3" fill="#fff" transform="rotate(-24 38.800 15.500)"/><ellipse cx="9.400" cy="15.700" rx="2.800" ry="1.500" fill="#f7a8c8" transform="rotate(24 9.400 15.700)"/><ellipse cx="38.600" cy="15.700" rx="2.800" ry="1.500" fill="#f7a8c8" transform="rotate(-24 38.600 15.700)"/><path d="M15 9.500q-3.500-1-3-5 3 .5 5 3.500zM33 9.500q3.500-1 3-5-3 .5-5 3.500z" fill="#e2c391"/></g>';
  return '';
}

// ---------- La même tenue, en entier, dans le resto vivant ----------
// v : f de face, b de dos, s de profil ; f1 : sens du profil
const uniSkin = u => u.top === 'salo' ? u.d : u.top === 'gilet' ? '#ffffff' : u.tc;               // le tissu du dessous
const uniArm = u => u.top === 'raglan' ? u.d : uniSkin(u);
function uniTors(x, u, v, f) {
  const {R, E, P, S1, pth} = LVA, c = u.tc, d = u.d, k = u.top, sd = v === 's', bk = v === 'b'; x.save(); pth(x, sd ? -7.6 : -9.6, -24.5, sd ? 15.2 : 19.2, 17, 6); x.clip();
  if (k === 'raye') for (const y of [-21.6, -17.4, -13.2, -9]) R(x, -10, y, 20, 1.8, 0, d);
  else if (k === 'raglan') { if (!sd) { P(x, 'M-10 -25h6l-2.800 18h-3.200zM10 -25h-6l2.800 18h3.200z', d); } else R(x, -8, -25, 16, 5, 0, d); }
  else if (k === 'hawai') { for (const [a, b, q] of [[-6, -20, 0], [5.5, -17, 1], [-3, -12, 1], [7, -10, 0], [0.5, -20.5, 0], [-8, -11, 0]]) { E(x, a, b, 2.3, 2.3, q ? mkLt(d, 0.4) : d); E(x, a, b, 0.9, 0.9, '#ffe27a'); } }
  else if (k === 'salo') { if (sd) { R(x, -8, -14, 16, 8, 0, c); R(x, f > 0 ? 0 : -7.6, -20, 7.6, 8, 1, c); S1(x, 'M0 -25v6', c, 2.6); } else { R(x, -10, -14.5, 20, 8, 0, c); if (bk) S1(x, 'M-6 -25l6 7 6 -7M0 -18v5', c, 2.6); else { R(x, -5.8, -20, 11.6, 8, 1.2, c); S1(x, 'M-5.4 -25v6M5.4 -25v6', c, 2.6); E(x, -4.6, -18.800, 0.9, 0.9, '#ffe27a'); E(x, 4.6, -18.800, 0.9, 0.9, '#ffe27a'); } } }
  else if (k === 'gilet') { if (bk || sd) R(x, -10, -25, 20, 19, 0, c); else { P(x, 'M-10 -25h6.200l3.800 9.500 3.800-9.500h6.200v19h-20z', c); E(x, 0, -13, 0.7, 0.7, d); E(x, 0, -10, 0.7, 0.7, d); } }
  else if (k === 'foot') { if (sd) R(x, -8, -25, 16, 4, 0, d); else R(x, -3, -25, 6, 19, 0, d); }
  else if (k === 'sweat') { if (bk) P(x, 'M-6.500 -25h13q0 9-6.500 9t-6.500-9z', mkDk(c, 0.2)); else if (!sd) { P(x, 'M-7 -25.500q7 6.500 14 0l1.400 2.600q-8.400 6-16.800 0z', mkDk(c, 0.2)); P(x, 'M-5.500 -12.500h11l2 6h-15z', mkDk(c, 0.13)); S1(x, 'M-1.800 -20.500v3.400M1.800 -20.500v3.400', d, 0.9); } }
  else if (!bk && !sd) { if (k === 'tee') S1(x, 'M-4.6 -24.500q4.600 3.800 9.200 0', d, 1.7); else if (k === 'polo') P(x, 'M-5.200 -25l5.200 5 5.200 -5 1.800 1.600-4.600 5.600-2.400-2.200-2.400 2.200-4.600-5.600z', d); else if (k === 'chemise') { S1(x, 'M0 -20v14', U_DARK, 0.8); P(x, 'M-5 -25l5 5-3.400 3.400-3.600-6.400zM5 -25l-5 5 3.400 3.400 3.600-6.400z', d); } }
  x.restore();
}
function uniApr(x, u, v, f) {
  const {R, E, P, S1} = LVA, A = u.apr, ac = u.ac; if (A === 'rien') return; const cl = A === 'blanc' ? '#fff' : A === 'cuir' ? '#7a4a2a' : A === 'jean' ? '#41608a' : ac, rb = A === 'blanc' ? ac : A === 'cuir' ? '#4e2f1b' : A === 'jean' ? '#2f4767' : mkDk(ac);
  if (A === 'bavoir') { if (v === 'f') { E(x, 0, -19.5, 6.4, 5.2, '#fff'); x.strokeStyle = ac; x.lineWidth = 1; x.beginPath(); x.ellipse(0, -19.5, 6.4, 5.2, 0, 0, 7); x.stroke(); P(x, 'M-2.600 -19.500q2.600-3.400 5.200 0z', '#e0a04a'); R(x, -2.6, -19.2, 5.2, 1.2, 0, '#6b3a20'); } else if (v === 's') P(x, f > 0 ? 'M2 -24h5.600v8q-5.600 0-5.600-8z' : 'M-2 -24h-5.600v8q5.600 0 5.600-8z', '#fff'); else S1(x, 'M-4 -24.500h8', ac, 1.6); return; }
  if (A === 'demi') { if (v === 'b') { R(x, -9.4, -14.5, 18.8, 2, 1, rb); S1(x, 'M0 -13.500l-3 4M0 -13.500l3 4', rb, 1.6); } else if (v === 's') { P(x, f > 0 ? 'M-1 -14.500h8.600v8.500h-8.600z' : 'M1 -14.500h-8.600v8.500h8.600z', cl); R(x, f > 0 ? -1 : -7.6, -15, 8.6, 1.8, 0, rb); } else { R(x, -8.6, -14.8, 17.2, 9, 1.4, cl); R(x, -8.6, -15.4, 17.2, 1.9, 0, rb); } return; }
  if (v === 'b') { R(x, -9.4, -14.5, 18.8, 2, 1, rb); S1(x, 'M0 -13.500l-3 4M0 -13.500l3 4', rb, 1.6); if (A !== 'blanc') S1(x, 'M-5 -24.500l5 5 5 -5', rb, 1.4); }
  else if (v === 's') { P(x, f > 0 ? 'M0 -22h7.400v14.500h-7.400z' : 'M0 -22h-7.400v14.500h7.400z', cl, 0.94); R(x, f > 0 ? 0 : -7.4, -15, 7.4, 1.8, 0, rb); }
  else { P(x, 'M-5.600 -22.500h11.200v3.500q3 .6 3 3v8.500h-17.200v-8.500q0-2.400 3-3z', cl, A === 'blanc' ? 0.94 : 1); R(x, -8.6, -15.4, 17.2, 1.9, 0, rb); if (A !== 'blanc') S1(x, 'M-5 -22.500l-1.500 -2.500M5 -22.500l1.500 -2.500', rb, 1.6); if (A === 'jean') S1(x, 'M-7.500 -8.800h15', '#f0c070', 0.7); }
}
function uniAcc(x, u, v) {
  const {R, E, P, S1} = LVA, C = u.acc, d = u.d; if (v !== 'f') return;
  if (C === 'noeud') { P(x, 'M0 -23l-4.200-2.200v4.400zM0 -23l4.200-2.200v4.400z', d); E(x, 0, -23, 1.2, 1.2, mkDk(d, 0.3)); } else if (C === 'cravate') P(x, 'M-1.600 -23.500h3.200l1.400 9-3 3-3-3z', d); else if (C === 'badge') { R(x, 3, -21.5, 5.4, 3, 0.7, '#fff'); R(x, 4, -20.4, 3.4, 0.9, 0, '#2a1610'); }
  else if (C === 'chaine') { S1(x, 'M-4.800 -24q4.800 9 9.600 0', '#f0c030', 1.5); E(x, 0, -18.6, 1.7, 1.7, '#ffd84a'); } else if (C === 'foulard') P(x, 'M-5.600 -25q5.600 4 11.200 0l.8 2.200-6.400 5.200-6.400-5.200z', d);
}
// le logo sur la poitrine (ou sur le tablier)
function uniLogo(x, u, L, name, v) { if (!u.lg || !L || v !== 'f') return; const ap = !['rien', 'demi', 'bavoir'].includes(u.apr), z = ap ? 8.4 : 6.4; LVA.put(x, mkSpr(L, name, 24), ap ? -z / 2 : -8.2, ap ? -21.6 : -21.8, z / 24); }
// le logo en petite image, prêt à être collé n'importe où
const mkSpr = (L, name, z) => LVA.spr('lgo' + z + logoKey(L) + (L.ic === 'lettre' || L.ic === 'init' ? name : ''), z, z, x => { const k = z / 102; x.scale(k, k); x.translate(1, 1); LVA.svg(x, logoIn(L, name)); });
