'use strict';
// ===================== LES GENS : postes, caractères, humeurs, relations, souvenirs, visages =====================
const POSTS = {
  grill: {n: 'Grill', e: '🥩', d: 'Le cœur de la cuisine : chaud, physique, respecté'},
  frites: {n: 'Frites', e: '🍟', d: 'Trois bains, un seul but : le doré parfait'},
  montage: {n: 'Montage', e: '🍔', d: 'Assembler vite et bien, sans oublier la sauce'},
  caisse: {n: 'Caisse', e: '🧾', d: 'Le sourire, la tchatche, et les clients relous'},
  drive: {n: 'Drive', e: '🚗', d: 'Le casque, la pression, et « vous pouvez répéter ? »'},
  salle: {n: 'Salle', e: '🧽', d: 'Tables, plateaux, toilettes : les héros de l’ombre'}
};
const ST_N = {h: 'l’humour', e: 'l’écoute', f: 'la franchise', m: 'la motivation'}, ST_I = {h: 0, e: 1, f: 2, m: 3};
const HOBS = {
  foot: {n: 'le foot du dimanche', e: '⚽'}, manga: {n: 'les mangas', e: '📚'}, rap: {n: 'le rap', e: '🎤'}, muscu: {n: 'la muscu', e: '🏋️'},
  cuisine: {n: 'la vraie cuisine', e: '👨‍🍳'}, jeux: {n: 'les jeux vidéo', e: '🎮'}, moto: {n: 'les motos', e: '🏍️'}, danse: {n: 'la danse', e: '💃'},
  photo: {n: 'la photo', e: '📷'}, plantes: {n: 'les plantes vertes', e: '🪴'}, echecs: {n: 'les échecs', e: '♟️'}, voyage: {n: 'les voyages', e: '🧳'}
};
const SITS = {
  etud: {n: 'étudie à côté', e: '🎒'}, solo: {n: 'élève un enfant en solo', e: '🧸'}, double: {n: 'cumule deux boulots', e: '⏰'}, coloc: {n: 'vit en coloc à cinq', e: '🛋️'},
  darons: {n: 'vit encore chez ses parents', e: '🏠'}, loin: {n: 'fait 50 minutes de bus pour venir', e: '🚌'}, neuf: {n: 'vient d’arriver en ville', e: '📦'}, reconv: {n: 'a changé de vie pour être ici', e: '🔄'}
};
const DREAMS = {
  resto: {n: 'ouvrir son propre resto', e: '🍽️'}, chef: {n: 'passer manager', e: '🎖️'}, etudes: {n: 'finir ses études', e: '🎓'}, monde: {n: 'faire le tour du monde', e: '🌍'},
  scene: {n: 'monter sur scène', e: '🎭'}, maison: {n: 'acheter une maison pour sa mère', e: '🏡'}, cdi: {n: 'juste être tranquille', e: '😌'}, riche: {n: 'devenir riche, vite', e: '💸'}
};
const GRADES = ['Équipier', 'Polyvalent', 'Formateur', 'Chef d’équipe', 'Adjoint'], GRADES_F = ['Équipière', 'Polyvalente', 'Formatrice', 'Cheffe d’équipe', 'Adjointe'];

const TR = p => TRAITS.find(t => t.k === p.trait) || TRAITS[0];
const traitN = p => p.g === 'f' ? TR(p).nf : TR(p).n;
const gradeN = p => (p.g === 'f' ? GRADES_F : GRADES)[p.grade || 0];
const postN = (k, cc) => k === 'grill' && cc === 'pizza' ? 'Four' : k === 'grill' && cc === 'kebab' ? 'Broche' : POSTS[k].n;
// Accords : [lui/elle] selon la personne, [[lui/elle]] selon la deuxième, {p} {2} prénoms, {me} toi
function G(p, s, p2) {
  return String(s).replace(/\[\[([^\[\]\/]*)\/([^\[\]]*)\]\]/g, (_, a, b) => p2 && p2.g === 'f' ? b : a)
    .replace(/\[([^\[\]\/]*)\/([^\[\]]*)\]/g, (_, a, b) => p && p.g === 'f' ? b : a)
    .replace(/\{p\}/g, first(p) || 'quelqu’un').replace(/\{2\}/g, p2 ? first(p2) : 'un collègue').replace(/\{me\}/g, S.name);
}
const Gh = (p, s, p2) => esc(G(p, s, p2));
function hsh(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; }

// ---------- Donner vie à une personne ----------
function vivify(p) {
  if (!p) return p;
  if (!p.v2) {
    p.v2 = 1; if (!p.trait) p.trait = pick(TRAITS).k; if (!(p.age >= 18)) p.age = ri(18, 24);
    const T = TR(p); p.sk = {};
    for (const k in POSTS) p.sk[k] = clamp(ri(26, 54) + (T.aff[k] || 0) + (p.role === 'mgr' ? 14 : 0), 8, 92);
    p.mood = ri(52, 74); p.nrj = ri(60, 88); if (p.role === 'crew' || p.role === 'mate') p.rel = clamp((p.rel == null ? 50 : p.rel) + ri(-8, 6));
    p.hob = pick(Object.keys(HOBS)); p.sit = p.age > 30 ? pick(['solo', 'double', 'loin', 'neuf', 'reconv']) : pick(['etud', 'double', 'coloc', 'darons', 'loin', 'neuf']); p.dream = pick(Object.keys(DREAMS));
    p.know = {}; p.mem = []; p.bonds = {}; p.fl = {}; p.done = []; p.grade = p.grade || 0; p.warn = 0; p.bonus = 0; p.since = p.t || S.t;
    p.story = {k: null, s: 0, at: S.t + ri(1, 6)};
  }
  if (!(p.age >= 18)) p.age = 18;
  return p;
}
const relOf = p => S.job && S.job.boss === p.id ? S.job.rel : (p.rel == null ? 50 : p.rel);
function setRel(p, v) { v = clamp(v); if (S.job && S.job.boss === p.id) S.job.rel = v; else p.rel = v; }
const relW = v => v < 15 ? 'Te déteste' : v < 30 ? 'Tendu' : v < 45 ? 'Distant' : v < 60 ? 'Cordial' : v < 75 ? 'Bon contact' : v < 88 ? 'Pote' : 'Comme la famille';
const moodW = p => (p.nrj != null && p.nrj < 25) ? G(p, 'épuisé[/e]') : p.mood >= 78 ? 'au top' : p.mood >= 60 ? 'en forme' : p.mood >= 45 ? 'ça va' : p.mood >= 28 ? 'à cran' : 'au bout du rouleau';
function remember(p, x, v) { p.mem = p.mem || []; p.mem.unshift({t: S.t, x, v: v || 0}); if (p.mem.length > 5) p.mem.pop(); }
const bondOf = (a, b) => (a.bonds && a.bonds[b.id]) || 0;
function setBond(a, b, d) { a.bonds = a.bonds || {}; b.bonds = b.bonds || {}; const v = clamp(bondOf(a, b) + d, -100, 100); a.bonds[b.id] = v; b.bonds[a.id] = v; return v; }

// Applique un paquet d'effets à quelqu'un et à toi. Renvoie des petites étiquettes à afficher.
function E(p, o) {
  const c = []; if (!o) return c;
  if (p) {
    if (o.rel) { const v = Math.round(o.rel); setRel(p, relOf(p) + v); c.push((v > 0 ? '❤️ +' : '💔 −') + Math.abs(v)); }
    if (o.mood) { p.mood = clamp((p.mood == null ? 55 : p.mood) + o.mood); c.push((o.mood > 0 ? '😊 +' : '😞 −') + Math.abs(Math.round(o.mood))); }
    if (o.nrj) { p.nrj = clamp((p.nrj == null ? 60 : p.nrj) + o.nrj); c.push((o.nrj > 0 ? '⚡ +' : '🥱 −') + Math.abs(Math.round(o.nrj))); }
    if (o.loyal) p.loyal = clamp((p.loyal || 50) + o.loyal);
    if (o.up) { p.sk = p.sk || {}; for (const k in o.up) { p.sk[k] = clamp((p.sk[k] || 40) + o.up[k], 5, 99); c.push(POSTS[k].e + (o.up[k] > 0 ? ' +' : ' −') + Math.abs(o.up[k])); } }
    if (o.mem) remember(p, G(p, o.mem), o.mv == null ? (o.rel || o.mood || 0) : o.mv);
    if (o.fl) Object.assign(p.fl = p.fl || {}, o.fl);
  }
  if (o.cash) { S.cash += Math.round(o.cash); c.push('💶 ' + sfmt(o.cash)); }
  if (o.co) { coGain(Math.round(o.co)); c.push('🏢 ' + sfmt(o.co)); }
  const st = {health: '🫀', happy: '🙂', stress: '😰', rep: '⭐', skill: '🧠', perf: '📊', heat: '🕵️'};
  for (const k in st) if (o[k]) { S[k] = clamp(S[k] + o[k]); if (k !== 'perf' || S.job) c.push(st[k] + (o[k] > 0 ? ' +' : ' −') + Math.abs(Math.round(o[k]))); }
  if (o.boss && S.job) { S.job.rel = clamp(S.job.rel + o.boss); c.push('🧑‍💼 ' + (o.boss > 0 ? '+' : '−') + Math.abs(o.boss)); }
  if (o.pop && S.job) { popAdd(o.pop); c.push('🗣️ ' + (o.pop > 0 ? '+' : '−') + Math.abs(o.pop)); }
  const u = o.u || (p && p.unit && S.co ? S.co.units.find(x => x.id === p.unit) : null);
  if (u) {
    if (o.mor) { u.morale = clamp(u.morale + o.mor); c.push('💪 ' + (o.mor > 0 ? '+' : '−') + Math.abs(o.mor)); }
    if (o.clean) { cleanAdd(u, o.clean); c.push('🧼 ' + (o.clean > 0 ? '+' : '−') + Math.abs(o.clean)); }
    if (o.R) { u.R = clamp(u.R + o.R, 1, 5); c.push('★ ' + (o.R > 0 ? '+' : '−') + NF2.format(Math.abs(o.R))); }
    if (o.dem) { const d = o.dem * 0.4; u.boost += d; c.push('🚶 ' + (d > 0 ? '+' : '−') + NF2.format(Math.round(Math.abs(d) * 1000) / 10) + ' %'); }
  }
  if (o.N && ownB()) { const d = o.N * 0.45; S.co.brand.N = clamp(S.co.brand.N + d, 0, 99); c.push('📣 ' + (d > 0 ? '+' : '−') + NF1.format(Math.abs(d))); }
  if (o.log) logm(p ? G(p, o.log) : o.log);
  if (o.f) o.f(p);
  return c;
}
const chips = a => a && a.length ? `<div class="chips">${a.map(x => `<span class="${/[−💔😞🥱]/u.test(x) && !/😰 −|🕵️ −/u.test(x) || /😰 \+|🕵️ \+/u.test(x) ? 'neg' : 'pos'}">${esc(x)}</span>`).join('')}</div>` : '';

// ---------- Qui est où ----------
const hasDrive = u => u.kind === 'drive';
function postsOf(u) { return u.kind === 'truck' ? ['grill', 'frites', 'caisse'] : u.kind === 'snack' ? ['grill', 'frites', 'montage', 'caisse', 'salle'] : hasDrive(u) ? ['grill', 'frites', 'montage', 'caisse', 'drive', 'salle'] : ['grill', 'frites', 'montage', 'caisse', 'salle']; }
const HEADS = {truck: 2, snack: 3, resto: 5, drive: 6, flagship: 7};
const teamOf = u => crewChars().filter(p => p.unit === u.id).map(vivify);
const jobTeam = () => S.job ? S.job.mates.map(PP).filter(Boolean).map(vivify) : [];
function jobPosts() { const R = S.job && RIVALS[S.job.ch]; return R && R.fr.k.includes('drive') ? ['grill', 'frites', 'montage', 'caisse', 'drive', 'salle'] : ['grill', 'frites', 'montage', 'caisse', 'salle']; }
// prénom pas déjà pris dans l'équipe
function freshPerson(role, o, team) {
  let p; for (let i = 0; i < 8; i++) { p = mkPerson(role, Object.assign({trait: pick(TRAITS).k, age: chance(0.8) ? ri(18, 32) : ri(33, 56)}, o)); if (!(team || []).some(x => first(x) === first(p))) break; delete S.ppl[p.id]; p = null; }
  p = p || mkPerson(role, Object.assign({trait: pick(TRAITS).k, age: ri(18, 32)}, o));
  return uniq(team || [], vivify(p));
}
// liens de départ entre collègues
function knit(team) { uniq(team); for (let i = 0; i < team.length; i++) for (let j = i + 1; j < team.length; j++) if (bondOf(team[i], team[j]) === 0) setBond(team[i], team[j], ri(-35, 55)); }

// ---------- Efficacité d'une équipe à ses postes ----------
const EXTRA = 44;   // niveau d'un renfort anonyme
function postFit(p, k, n) { if (!p) return EXTRA; return (p.sk ? p.sk[k] || 40 : 45) * (0.62 + 0.38 * (p.nrj == null ? 70 : p.nrj) / 100) * (0.8 + 0.26 * (p.mood == null ? 60 : p.mood) / 100) * (n > 1 ? 0.84 : 1); }
function boardFit(posts, map) { const cnt = {}; for (const k of posts) if (map[k]) cnt[map[k]] = (cnt[map[k]] || 0) + 1; return posts.map(k => ({k, p: PP(map[k]), v: postFit(PP(map[k]), k, cnt[map[k]] || 0)})); }
function autoPosts(posts, team) {
  const map = {}, load = {}, free = posts.slice(), T = team.filter(p => !(p.off > 0) && !inCost(p)); if (!T.length) return map;
  const all = []; for (const k of posts) for (const p of T) all.push([postFit(p, k, 1), k, p.id]); all.sort((a, b) => b[0] - a[0]);
  for (const round of [1, 2]) for (const [v, k, id] of all) if (free.includes(k) && (load[id] || 0) < round && v > (round === 1 ? 0 : EXTRA)) { map[k] = id; load[id] = (load[id] || 0) + 1; free.splice(free.indexOf(k), 1); }
  return map;
}

// ---------- Visages dessinés ----------
const SKIN = {'\u{1F3FB}': '#f7d9c0', '\u{1F3FC}': '#efc6a1', '\u{1F3FD}': '#d19c6e', '\u{1F3FE}': '#9c6643', '\u{1F3FF}': '#6e462e'};
const BGS = ['#ffd58a', '#a9d8ff', '#ffc2b5', '#c9e8b4', '#d9c8ff', '#ffe08a', '#b6ece0', '#ffcfe3'];
// tout ce qui rend une tête unique ; p.fs change le tirage quand deux collègues se ressemblent trop
function faceBits(p) {
  const id = (p.id || p.n) + (p.fs || ''), h = hsh(id), z = hsh('z' + id), m = /[\u{1F3FB}-\u{1F3FF}]/u.exec(p.e || ''), tone = m ? m[0] : '\u{1F3FC}', dark = /[\u{1F3FE}\u{1F3FF}]/u.test(tone), light = /[\u{1F3FB}\u{1F3FC}]/u.test(tone) && !!m;
  const f = p.g === 'f', age = p.age || 25, st = p.fx && p.fx.st != null ? p.fx.st : (h >>> 7) % 6, full = !f && (h >>> 11) % 4 === 0;
  const r = {h, z, f, st, sk: SKIN[tone], bg: BGS[h % BGS.length],
    hc: age > 52 ? '#a9a4a0' : /👱/u.test(p.e || '') ? '#e0b24f' : /🦰/u.test(p.e || '') ? '#b9552b' : dark ? '#211815' : light ? ['#2b1d18', '#5a3823', '#8a5a33', '#3b2a22', '#d3a54c'][h % 5] : ['#1f1715', '#3a251b', '#2b1d18'][h % 3],
    beard: f || age < 20 ? '' : full ? 'full' : ['mous', 'goat', 'stub', '', '', '', ''][(z >>> 3) % 7],
    long: !f && st !== 1 && st !== 5 && z % 6 === 0, bangs: f && (z >>> 15) % 3 === 0,
    gl: (h >>> 14) % 5 === 0, frk: light && (z >>> 7) % 5 === 0, ear: (z >>> 11) % (f ? 3 : 7) === 0, cap: ['back', 'visor', '', '', '', ''][(z >>> 19) % 6], old: age > 46};
  return p.fx ? Object.assign(r, p.fx) : r;   // les persos de l'histoire ont une tête choisie
}
const faceSig = p => { const x = faceBits(p); return [p.g, x.sk, x.f ? ([0, 1, 5].includes(x.st) ? 'l' : x.st) + (x.bangs ? 'b' : '') : x.long ? 'L' : x.st, x.beard, x.gl].join(); };
// pas de sosies dans la même équipe
function uniq(T, p) { const list = p ? [p] : T; for (const q of list) for (let i = 0; i < 14 && T.some(x => x !== q && x.id !== q.id && (p || T.indexOf(x) < T.indexOf(q)) && faceSig(x) === faceSig(q)); i++) q.fs = (q.fs || 0) + 1; return p || T; }
// dessin dans une boîte 48×48 ; o.cap couleur de casquette, o.top couleur du t-shirt
function faceIn(p, o) {
  o = o || {}; const x = faceBits(p), {h, f, st, sk, hc} = x;
  const mood = o.mood != null ? o.mood : p.mood == null ? 60 : p.mood, top = o.u ? uniSkin(o.u) : o.top || ['#3b82c4', '#2f9e6a', '#7a4bd1', '#d6457f', '#e0701a', '#4a4a4a'][(h >>> 4) % 6];
  let s = '';
  if (f) s += [`<path d="M11 24c-1-14 27-14 26 0l2 15H9z" fill="${hc}"/>`, `<path d="M12 24c-1-13 25-13 24 0v9H12z" fill="${hc}"/>`, `<circle cx="24" cy="7" r="5.5" fill="${hc}"/>`, `<path d="M34 14c9 2 7 16 3 22l-5-9z" fill="${hc}"/>`, `<circle cx="13" cy="20" r="7" fill="${hc}"/><circle cx="35" cy="20" r="7" fill="${hc}"/><circle cx="14" cy="29" r="5.5" fill="${hc}"/><circle cx="34" cy="29" r="5.5" fill="${hc}"/>`, `<path d="M11 24c-1-14 27-14 26 0l1 11H10z" fill="${hc}"/>`][st];
  else if (x.long) s += `<path d="M12.4 19c-1.8 8-1.4 13 .2 16.5h22.8c1.6-3.5 2-8.5.2-16.5z" fill="${hc}"/>`;
  s += `<path d="M7 48c0-9 7-12 17-12s17 3 17 12z" fill="${top}"/><rect x="20" y="31" width="8" height="8" rx="3" fill="${sk}"/><path d="M20 36q4 3 8 0v1.5q-4 3-8 0z" fill="rgba(0,0,0,.12)"/>` + (o.u ? topSvg(o.u) : '');
  s += `<ellipse cx="24" cy="23" rx="10.5" ry="12" fill="${sk}"/><circle cx="13.6" cy="24" r="2.2" fill="${sk}"/><circle cx="34.4" cy="24" r="2.2" fill="${sk}"/>`;
  if (x.ear) s += `<circle cx="13.2" cy="27" r="1.2" fill="#f4c531" stroke="#a87b0c" stroke-width=".4"/>` + (f ? `<circle cx="34.8" cy="27" r="1.2" fill="#f4c531" stroke="#a87b0c" stroke-width=".4"/>` : '');
  // ce qui dépasse sur les côtés, même sous une casquette
  if (!f) s += [`<path d="M13.3 16.5v7l1.9-1.6.7-5.4zM34.7 16.5v7l-1.9-1.6-.7-5.4z" fill="${hc}"/>`, `<path d="M13.4 16.5v5.5l1.5-1 .5-4.5zM34.6 16.5v5.5l-1.5-1-.5-4.5z" fill="${hc}" opacity=".45"/>`, `<g fill="${hc}"><circle cx="13.3" cy="18.3" r="2.9"/><circle cx="12.9" cy="22" r="2.3"/><circle cx="34.7" cy="18.3" r="2.9"/><circle cx="35.1" cy="22" r="2.3"/></g>`, `<path d="M14.3 16v2.4q2.3 3.5 5 .9 1.9 2.6 4.3.3 2.2 2.3 4.5-.1 3 2.4 5.6-1.1V16z" fill="${hc}"/>`, `<path d="M13.3 16.5v11.7l2.3 1.6.4-13.3zM34.7 16.5v11.7l-2.3 1.6-.4-13.3z" fill="${hc}"/>`, ''][st];
  else if (x.bangs) s += `<path d="M13.8 16v4.2q3.7 1.6 6.2 0 4 2 8 0 3.3 1.6 6.2 0V16z" fill="${hc}"/>`;
  if (x.beard === 'full') s += `<path d="M13.6 24c0 14 20.8 14 20.8 0-1 5-4 4.5-6 4.5h-8.8c-2 0-5 .5-6-4.5z" fill="${hc}" opacity=".92"/>`;
  else if (x.beard === 'stub') s += `<path d="M13.6 24c0 14 20.8 14 20.8 0-1 5-4 3-6 3h-8.8c-2 0-5 2-6-3z" fill="${hc}" opacity=".26"/>`;
  else if (x.beard === 'goat') s += `<path d="M20.2 31.8q3.8 2 7.6 0l-1 2.9q-2.8 2-5.6 0z" fill="${hc}"/>`;
  const hair = f ? `<path d="M13 21c0-13 22-13 22 0-3-5-6-6.5-11-6.5S16 16 13 21z" fill="${hc}"/>` : [`<path d="M13 20c-1-13 23-13 22 0-2-5-5-6-11-6s-9 1-11 6z" fill="${hc}"/>`, `<path d="M13.5 18c1-9 20-9 21 0-3-3-18-3-21 0z" fill="${hc}" opacity=".85"/>`, `<g fill="${hc}"><circle cx="16" cy="14" r="4.5"/><circle cx="21" cy="11" r="5"/><circle cx="27" cy="11" r="5"/><circle cx="32" cy="14" r="4.5"/></g>`, `<path d="M13 19c-1-14 24-13 22 1-1-4-3-6-6-6-6 3-13 1-16 5z" fill="${hc}"/>`, `<path d="M13.4 18.5c-.8-4-.6-8 .6-10.3q1-2.2 3.6-2.7 6.400-1.300 12.8 0 2.600.5 3.6 2.7c1.200 2.300 1.400 6.300.6 10.3-1.400-3.6-3-5-5-5.300q-5.6-.8-11.2 0c-2 .3-3.6 1.700-5 5.300z" fill="${hc}"/>`, ''][st];
  if (o.u && o.u.hat !== 'std') s += (['calot', 'visor', 'rien'].includes(o.u.hat) ? hair : '') + uhatSvg(o.u.hat, o.u.hc, o.u.d);
  else if (o.cap && x.cap === 'visor') s += hair + `<path d="M12.3 17.2q11.7-4.4 23.4 0v2.3q-11.7-3.6-23.4 0z" fill="${o.cap}"/><path d="M11.2 18.7q12.8-5 25.6 0-12.8-1.8-25.6 0z" fill="rgba(0,0,0,.3)"/>`;
  else if (o.cap) s += `<path d="M12.5 17c0-12 23-12 23 0z" fill="${o.cap}"/>` + (x.cap === 'back' ? `<path d="M18.8 17a5.2 4.3 0 0 1 10.4 0z" fill="${f || st !== 5 ? hc : sk}"/><path d="M18 17h12" stroke="${o.cap}" stroke-width="2"/><path d="M18 17h12" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` : `<rect x="11" y="15.6" width="26" height="3.4" rx="1.7" fill="${o.cap}"/><rect x="11" y="15.6" width="26" height="3.4" rx="1.7" fill="rgba(0,0,0,.28)"/>`) + `<path d="M12.5 17c0-12 23-12 23 0z" fill="none" stroke="rgba(255,255,255,.25)"/>`;
  else s += hair;
  const y = 23.5, br = o.exp === 'o' ? ['M17 17.6q2.5-1.9 5 0', 'M26 17.6q2.5-1.9 5 0'] : o.exp === 'tear' ? ['M17 20.4l5-1.5', 'M31 20.4l-5-1.5'] : mood < 30 ? ['M17 19.5l5 1.8', 'M31 19.5l-5 1.8'] : mood > 74 ? ['M17 19.4q2.5-1.6 5 0', 'M26 19.4q2.5-1.6 5 0'] : ['M17 19.8h5', 'M26 19.8h5'];
  if (x.bangs || (!f && st === 3)) { br[0] = br[0].replace(/M(\S+) 19\.\d/, 'M$1 21'); br[1] = br[1].replace(/M(\S+) 19\.\d/, 'M$1 21'); }
  s += `<path d="${br[0]}${br[1]}" stroke="${hc === '#a9a4a0' ? '#7b7672' : hc}" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
  s += (p.nrj != null && p.nrj < 25) ? `<path d="M17.5 ${y}h4M26.5 ${y}h4" stroke="#2a1a14" stroke-width="1.6" stroke-linecap="round"/>` : `<g class="eye"><circle cx="19.6" cy="${y}" r="1.6" fill="#2a1a14"/><circle cx="28.4" cy="${y}" r="1.6" fill="#2a1a14"/></g>`;
  if (x.old) s += `<path d="M15.6 26.4l1.9 .7M32.4 26.4l-1.9 .7" stroke="rgba(60,30,20,.35)" stroke-width=".8" stroke-linecap="round"/>`;
  if (x.frk) s += `<g fill="#b5683c" opacity=".7"><circle cx="17" cy="26.6" r=".55"/><circle cx="18.8" cy="27.4" r=".55"/><circle cx="20.3" cy="26.5" r=".55"/><circle cx="27.7" cy="26.5" r=".55"/><circle cx="29.2" cy="27.4" r=".55"/><circle cx="31" cy="26.6" r=".55"/></g>`;
  if (x.gl) s += `<g fill="none" stroke="#3a2a24" stroke-width="1.1"><circle cx="19.6" cy="${y}" r="3.9"/><circle cx="28.4" cy="${y}" r="3.9"/><path d="M23.5 ${y}h1"/></g>`;
  if (x.beard === 'mous') s += `<path d="M18.3 28q2.7-2.5 5.7-1 3-1.5 5.7 1-3 .9-5.7 0-2.7.9-5.7 0z" fill="${hc}"/>`;
  const dy = x.beard === 'mous' ? 1.2 : 0, mo = o.exp === 'o' ? '<ellipse cx="24" cy="30" rx="2.7" ry="3.3" fill="#7a2e22"/>' : mood >= 72 ? '<path d="M19 28.5q5 5.5 10 0z" fill="#fff" stroke="#7a2e22" stroke-width="1"/>' : mood >= 50 ? '<path d="M20 29.2q4 2.8 8 0" stroke="#7a2e22" stroke-width="1.5" fill="none" stroke-linecap="round"/>' : mood >= 32 ? '<path d="M20.5 30h7" stroke="#7a2e22" stroke-width="1.5" stroke-linecap="round"/>' : '<path d="M20 31.2q4-3.4 8 0" stroke="#7a2e22" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  if (x.side) s += `<g fill="${hc}"><circle cx="13.4" cy="20.5" r="2.7"/><circle cx="13" cy="24" r="2.2"/><circle cx="34.6" cy="20.5" r="2.7"/><circle cx="35" cy="24" r="2.2"/></g>`;
  s += `<g class="mth"${dy ? ` transform="translate(0 ${dy})"` : ''}>${mo}</g>`;
  if (o.exp === 'tear') s += '<path class="tear" d="M17.3 26q-2.300 3.700 0 5 2.300-1.300 0-5z" fill="#7cc7ff"/>'.replace(/2\.300/g, '2.3').replace('3.700', '3.7');
  if (mood >= 80) s += '<circle cx="16.5" cy="27.5" r="1.8" fill="#ff7a6b" opacity=".35"/><circle cx="31.5" cy="27.5" r="1.8" fill="#ff7a6b" opacity=".35"/>';
  if (o.u) s += accSvg(o.u);
  return s;
}
function face(p, sz, o) { sz = sz || 46; return `<svg class="face" width="${sz}" height="${sz}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="${faceBits(p).bg}"/>${faceIn(p, o)}</svg>`; }
// t-shirt et casquette aux couleurs de l'enseigne
function uniform(p) {
  if (p.role === 'zon') return {top: '#23262d'};
  if (p.unit && S.co) { const u = S.co.units.find(x => x.id === p.unit); if (u) { const b = unitBrand(u), K = mkU(u); if (K && p.role === 'crew') { const q = uniLive(K, b); return {u: q, top: q.tc, cap: q.hat === 'std' ? q.hc : null}; } return {top: b.c1, cap: p.role === 'crew' ? b.c1 : null}; } }
  if (S.job && (S.job.mates.includes(p.id) || S.job.boss === p.id)) { const R = RIVALS[S.job.ch]; return {top: R.c1, cap: S.job.boss === p.id ? null : R.c1}; }
  return {};
}
// ta tête, au choix
const LOOKS = [['h', '👨🏽', 9], ['h', '👨🏻', 4], ['h', '🧔🏻', 8], ['h', '👨🏿', 2], ['h', '👨🏾', 297], ['h', '👱🏼‍♂️', 272], ['f', '👩🏽', 1], ['f', '👩🏼', 2], ['f', '👩🏿', 3], ['f', '👩🏻‍🦰', 4], ['f', '👩🏾', 5], ['f', '👱🏻‍♀️', 6]];
const lookP = i => { const l = LOOKS[i] || LOOKS[0]; return {id: 'look' + l[0] + l[2], n: 'Toi', g: l[0], e: l[1], age: 25, mood: 70, nrj: 80}; };
const me = () => Object.assign(lookP(S.look || 0), {n: S.name + ' ' + S.sur, age: S.age, mood: S.happy, nrj: 100 - S.stress * 0.8});
const looksHtml = (a, cur) => `<div class="looks">${LOOKS.map((_, i) => `<button data-a="${a}" data-k="look" data-v="${i}" class="${+cur === i ? 'on' : ''}" aria-label="Visage ${i + 1}" aria-pressed="${+cur === i}">${face(lookP(i), 50)}</button>`).join('')}</div>`;

// ---------- Le mois des gens ----------
function driftPerson(p, o) {
  // o : {post, train, target, tired}
  vivify(p);
  if (p.off > 0) { p.off--; p.nrj = clamp(p.nrj + 14); if (p.off === 0) note('👋 ' + first(p) + ' est de retour.'); return; }
  if (o.post) p.sk[o.post] = clamp(p.sk[o.post] + rnd(0.5, 1.4) * (1 + 0.45 * (o.train || 0)) * (p.sk[o.post] > 75 ? 0.45 : 1), 5, 99);
  p.nrj = clamp(p.nrj + (o.tired != null ? o.tired : 0) + (62 - p.nrj) * 0.18 + rnd(-5, 5));
  p.mood = clamp(p.mood + (o.target - p.mood) * 0.22 + rnd(-4, 4) - (p.nrj < 25 ? 5 : 0));
  const r = relOf(p); if (!(S.job && S.job.boss === p.id)) p.rel = clamp(r + (r > 60 ? -0.8 : r < 40 ? 0.5 : 0));
  if (p.loyal != null) p.loyal = clamp(p.loyal + ((p.rel * 0.6 + p.mood * 0.4) - p.loyal) * 0.08);
  if (S.m === 0) p.age++;
}
function driftBonds(team) { for (let i = 0; i < team.length; i++) for (let j = i + 1; j < team.length; j++) setBond(team[i], team[j], rnd(-3, 3.4) + (TR(team[i]).k === TR(team[j]).k ? 0.6 : 0) - (['drama', 'raleur'].includes(team[i].trait) ? 0.7 : 0)); }
// histoires personnelles : une envie de parler arrive toute seule
function storyDue(p) { return p.v2 && p.story && p.story.at <= S.t && !(p.off > 0); }
function storyMonth(p) {
  if (!p.story) p.story = {k: null, s: 0, at: S.t + ri(2, 7)};
  if (storyDue(p) && S.t - p.story.at >= 4) { p.rel = clamp((p.rel || 50) - 4); remember(p, 'Tu n’as jamais pris le temps de l’écouter', -4); p.story.at = S.t + ri(3, 7); }
}
