'use strict';
// ===================== TA CARTE : recettes ingrédient par ingrédient, dégustation, prix =====================
// c : coût, q : qualité (1-10), tg : saveurs, sh : forme dessinée, col : couleur, k : concepts (vide = tous)
const ING = {
  // bases
  bun: {t: 'base', n: 'Bun au sésame', c: 0.32, q: 5, tg: ['doux'], col: '#e0a04a', k: ['burger', 'smash', 'poulet']},
  brioche: {t: 'base', n: 'Bun brioché', c: 0.55, q: 7, tg: ['doux', 'gourmand'], col: '#d98b2f', k: ['burger', 'smash', 'poulet']},
  pretzel: {t: 'base', n: 'Bun bretzel', c: 0.7, q: 7, tg: ['fume', 'gourmand'], col: '#9a5a26', k: ['burger', 'smash', 'poulet']},
  noir: {t: 'base', n: 'Bun noir au charbon', c: 0.75, q: 6, tg: ['fun'], col: '#3a3431', k: ['burger', 'smash', 'poulet']},
  complet: {t: 'base', n: 'Pain complet', c: 0.45, q: 6, tg: ['leger'], col: '#a8743f', k: ['burger', 'smash', 'poulet', 'sandwich']},
  baguette: {t: 'base', n: 'Baguette tradition', c: 0.5, q: 8, tg: ['croquant'], col: '#d79a4e', k: ['sandwich', 'kebab']},
  pita: {t: 'base', n: 'Pain pita', c: 0.35, q: 6, tg: ['doux'], col: '#e8c48a', k: ['kebab', 'sandwich']},
  durum: {t: 'base', n: 'Galette dürüm', c: 0.4, q: 7, tg: ['doux'], col: '#ecd2a0', k: ['kebab', 'tacos', 'sandwich']},
  galette: {t: 'base', n: 'Galette de blé grillée', c: 0.38, q: 6, tg: ['doux'], col: '#e6bd78', k: ['tacos', 'poulet']},
  pateF: {t: 'base', n: 'Pâte fine', c: 0.6, q: 7, tg: ['croquant'], col: '#e5b871', k: ['pizza']},
  pateE: {t: 'base', n: 'Pâte épaisse', c: 0.7, q: 6, tg: ['gourmand'], col: '#dba456', k: ['pizza']},
  pateN: {t: 'base', n: 'Pâte napolitaine 48 h', c: 0.95, q: 9, tg: ['premium'], col: '#edc88c', k: ['pizza']},
  riz: {t: 'base', n: 'Riz vinaigré', c: 0.45, q: 6, tg: ['leger'], col: '#f7f3e6', k: ['bowl']},
  quinoa: {t: 'base', n: 'Quinoa', c: 0.8, q: 7, tg: ['leger', 'premium'], col: '#d9c79a', k: ['bowl']},
  nouilles: {t: 'base', n: 'Nouilles sautées', c: 0.6, q: 7, tg: ['gourmand'], col: '#e4b95c', k: ['bowl']},
  // protéines
  steak: {t: 'prot', n: 'Steak haché', c: 0.95, q: 5, tg: ['classique'], sh: 'pat', col: '#7a4326'},
  double: {t: 'prot', n: 'Double steak', c: 1.8, q: 7, tg: ['classique', 'gourmand'], sh: 'pat2', col: '#7a4326'},
  smashe: {t: 'prot', n: 'Bœuf smashé, bords croustillants', c: 1.45, q: 8, tg: ['croquant', 'classique'], sh: 'pat', col: '#5f3219'},
  mature: {t: 'prot', n: 'Bœuf maturé 40 jours', c: 2.9, q: 10, tg: ['premium', 'classique'], sh: 'pat', col: '#6a2f22'},
  poulet: {t: 'prot', n: 'Poulet croustillant', c: 1.1, q: 6, tg: ['croquant'], sh: 'cripat', col: '#d08a35'},
  grille: {t: 'prot', n: 'Poulet grillé mariné', c: 1.25, q: 7, tg: ['leger', 'fume'], sh: 'pat', col: '#d9a05a'},
  effiloche: {t: 'prot', n: 'Bœuf effiloché 12 h', c: 2.1, q: 9, tg: ['fume', 'gourmand'], sh: 'pull', col: '#6d3520'},
  poisson: {t: 'prot', n: 'Poisson pané', c: 1.3, q: 6, tg: ['iode', 'croquant'], sh: 'cripat', col: '#e0aa4e'},
  vege: {t: 'prot', n: 'Galette de pois chiches', c: 0.9, q: 6, tg: ['vege', 'leger'], sh: 'pat', col: '#a98a3d'},
  halloumi: {t: 'prot', n: 'Halloumi grillé', c: 1.5, q: 8, tg: ['vege', 'gourmand'], sh: 'pat', col: '#f0dba6'},
  // fromages
  cheddar: {t: 'from', n: 'Cheddar', c: 0.24, q: 5, tg: ['classique'], sh: 'ch', col: '#f7a823'},
  raclette: {t: 'from', n: 'Raclette', c: 0.55, q: 8, tg: ['gourmand', 'montagne'], sh: 'ch', col: '#f4dc8c'},
  bleu: {t: 'from', n: 'Bleu', c: 0.5, q: 8, tg: ['fort', 'premium'], sh: 'ch', col: '#dfe6e2'},
  chevre: {t: 'from', n: 'Chèvre', c: 0.55, q: 8, tg: ['doux', 'premium'], sh: 'ch', col: '#fbf8ef'},
  mozza: {t: 'from', n: 'Mozzarella', c: 0.4, q: 7, tg: ['doux'], sh: 'ch', col: '#fffaf0'},
  sansfro: {t: 'from', n: 'Sans fromage', c: 0, q: 3, tg: ['leger'], sh: '', col: ''},
  // sauces
  ketchup: {t: 'sauce', n: 'Ketchup', c: 0.05, q: 3, tg: ['sucre', 'classique'], sh: 'sau', col: '#c8281d'},
  mayo: {t: 'sauce', n: 'Mayo maison', c: 0.12, q: 6, tg: ['doux', 'classique'], sh: 'sau', col: '#f6e9b8'},
  bbq: {t: 'sauce', n: 'Barbecue fumée', c: 0.14, q: 6, tg: ['fume', 'sucre'], sh: 'sau', col: '#5a2214'},
  samourai: {t: 'sauce', n: 'Samouraï', c: 0.14, q: 6, tg: ['epice'], sh: 'sau', col: '#e8793a'},
  blanche: {t: 'sauce', n: 'Sauce blanche', c: 0.1, q: 6, tg: ['leger', 'frais'], sh: 'sau', col: '#fdfdf8'},
  moutmiel: {t: 'sauce', n: 'Moutarde-miel', c: 0.18, q: 7, tg: ['sucre', 'doux'], sh: 'sau', col: '#dca127'},
  coreen: {t: 'sauce', n: 'Coréenne épicée', c: 0.26, q: 8, tg: ['epice', 'sucre'], sh: 'sau', col: '#b5271a'},
  truffe: {t: 'sauce', n: 'Mayo à la truffe', c: 0.7, q: 9, tg: ['premium', 'fort'], sh: 'sau', col: '#d8c9a2'},
  pesto: {t: 'sauce', n: 'Pesto', c: 0.35, q: 8, tg: ['frais', 'premium'], sh: 'sau', col: '#4f7d2a'},
  mamie: {t: 'sauce', n: 'La sauce de Mamie', c: 0.2, q: 10, tg: ['gourmand', 'doux'], sh: 'sau', col: '#c96a2b', lock: () => S.co && S.co.brand && S.co.brand.secret || S.flags.mamie},
  // extras
  salade: {t: 'ext', n: 'Salade', c: 0.1, q: 4, tg: ['frais', 'croquant'], sh: 'leaf', col: '#6fae3c'},
  tomate: {t: 'ext', n: 'Tomate', c: 0.14, q: 5, tg: ['frais'], sh: 'tom', col: '#d8402c'},
  oignon: {t: 'ext', n: 'Oignon rouge', c: 0.06, q: 5, tg: ['fort', 'frais'], sh: 'on', col: '#a4557d'},
  oicara: {t: 'ext', n: 'Oignons caramélisés', c: 0.2, q: 8, tg: ['sucre', 'gourmand'], sh: 'on', col: '#9a5520'},
  frits: {t: 'ext', n: 'Oignons frits', c: 0.12, q: 6, tg: ['croquant'], sh: 'cri', col: '#d9962f'},
  cornichon: {t: 'ext', n: 'Cornichons', c: 0.08, q: 5, tg: ['fort', 'croquant', 'classique'], sh: 'pic', col: '#7d9a35'},
  bacon: {t: 'ext', n: 'Bacon grillé', c: 0.4, q: 7, tg: ['fume', 'croquant'], sh: 'bac', col: '#a83c2a'},
  oeuf: {t: 'ext', n: 'Œuf au plat', c: 0.3, q: 7, tg: ['gourmand'], sh: 'egg', col: '#fffdf5'},
  avocat: {t: 'ext', n: 'Avocat', c: 0.55, q: 8, tg: ['frais', 'leger', 'premium'], sh: 'leaf', col: '#9fbf4f'},
  jalapeno: {t: 'ext', n: 'Jalapeños', c: 0.12, q: 6, tg: ['epice'], sh: 'pic', col: '#4c8a2c'},
  chips: {t: 'ext', n: 'Chips écrasées', c: 0.12, q: 6, tg: ['croquant', 'fun'], sh: 'cri', col: '#f0c04a'},
  poire: {t: 'ext', n: 'Poire rôtie', c: 0.35, q: 8, tg: ['sucre', 'premium'], sh: 'tom', col: '#e6c97a'},
  roquette: {t: 'ext', n: 'Roquette', c: 0.2, q: 7, tg: ['frais', 'premium'], sh: 'leaf', col: '#3f7d2f'},
  ananas: {t: 'ext', n: 'Ananas grillé', c: 0.25, q: 6, tg: ['sucre', 'fun'], sh: 'tom', col: '#f4c430'},
  champi: {t: 'ext', n: 'Champignons poêlés', c: 0.28, q: 7, tg: ['gourmand', 'montagne'], sh: 'on', col: '#a98a63'},
  frites2: {t: 'ext', n: 'Frites à l’intérieur', c: 0.18, q: 6, tg: ['gourmand', 'fun'], sh: 'cri', col: '#f2b63c'},
  chou: {t: 'ext', n: 'Chou mariné', c: 0.16, q: 7, tg: ['croquant', 'frais', 'epice'], sh: 'leaf', col: '#b9d08a'}
};
const SLOTS = [['base', 'La base'], ['prot', 'La protéine'], ['from', 'Le fromage'], ['sauce', 'La sauce'], ['ext', 'Les extras (4 max)']];
const PAIRS = [
  ['raclette', 'oicara', 8, 'Raclette et oignons confits : un câlin.'], ['bleu', 'poire', 11, 'Bleu et poire, c’est du génie.'], ['bacon', 'bbq', 7, 'Bacon et barbecue : le duo qui ne déçoit jamais.'], ['bacon', 'oeuf', 6, 'Bacon et œuf, le brunch s’invite.'],
  ['poulet', 'coreen', 9, 'Poulet croustillant et sauce coréenne, ça claque.'], ['poulet', 'moutmiel', 6, 'Le miel sur le poulet, évident et délicieux.'], ['cheddar', 'cornichon', 5, 'Cheddar-cornichon, la vieille école.'], ['chevre', 'moutmiel', 9, 'Chèvre-miel : on a fermé les yeux.'],
  ['effiloche', 'chou', 9, 'Le chou réveille l’effiloché, parfait.'], ['effiloche', 'bbq', 7, 'Fumé sur fumé. Oui.'], ['truffe', 'mature', 9, 'Truffe et bœuf maturé : table étoilée.'], ['truffe', 'champi', 7, 'La forêt entière est dans le pain.'], ['mozza', 'pesto', 8, 'Mozza-pesto : bonjour l’Italie.'], ['mozza', 'tomate', 5, 'Tomate-mozza, l’été en bouche.'],
  ['poisson', 'blanche', 7, 'Le poisson et la sauce blanche s’entendent à merveille.'], ['avocat', 'grille', 6, 'Avocat et poulet grillé : léger et malin.'], ['smashe', 'cheddar', 7, 'Le smash qui fond dans le cheddar… magique.'], ['smashe', 'oignon', 4, 'L’oignon écrasé dans le smash, bien vu.'], ['jalapeno', 'cheddar', 6, 'Ça pique, puis ça fond.'], ['halloumi', 'pesto', 7, 'Halloumi-pesto : même les carnivores en veulent.'],
  ['chou', 'coreen', 7, 'Chou et sauce coréenne, un aller simple pour Séoul.'], ['raclette', 'champi', 6, 'Un chalet, un feu, une bouchée.'], ['roquette', 'chevre', 5, 'Roquette et chèvre : élégant.'], ['mamie', 'double', 8, 'La sauce de Mamie sur un double steak. On appelle Mamie.'], ['chips', 'steak', 4, 'Les chips dedans ? Régressif et génial.'], ['vege', 'blanche', 6, 'Le pois chiche avait besoin de cette sauce.'], ['samourai', 'frites2', 7, 'Frites et samouraï dedans : minuit, dehors, heureux.'], ['ananas', 'bacon', 5, 'L’ananas et le bacon… honteux, mais bon.']
];
const CLASH = [
  ['poisson', 'raclette', -13, 'Poisson et raclette. Pourquoi. POURQUOI.'], ['poisson', 'bacon', -7, 'La mer et la fumée se disputent.'], ['ananas', 'bleu', -12, 'Ananas et bleu : la table 3 a quitté la salle.'], ['truffe', 'ketchup', -11, 'Du ketchup sur de la truffe. Un jury a pleuré.'], ['mature', 'ketchup', -6, 'Ce bœuf méritait mieux que du ketchup.'], ['truffe', 'samourai', -8, 'Le piment a assassiné la truffe.'],
  ['bleu', 'coreen', -9, 'Bleu et piment coréen : un accident.'], ['pesto', 'bbq', -8, 'Pesto et barbecue ne se parlent pas.'], ['poire', 'cornichon', -9, 'La poire et le cornichon demandent le divorce.'], ['oeuf', 'ananas', -7, 'Œuf-ananas. Non.'], ['chevre', 'bbq', -5, 'La barbecue écrase le chèvre.'], ['avocat', 'bbq', -4, 'L’avocat disparaît sous la barbecue.'], ['poisson', 'bbq', -6, 'Le poisson ne voulait pas de barbecue.'], ['raclette', 'coreen', -5, 'Le chalet a pris feu.']
];
const TRENDS = [['epice', 'ça pique'], ['croquant', 'le croustillant'], ['vege', 'le végétal'], ['montagne', 'la montagne'], ['premium', 'le haut de gamme'], ['fume', 'le fumé'], ['frais', 'le frais'], ['fun', 'le n’importe quoi assumé'], ['gourmand', 'le très gourmand'], ['sucre', 'le sucré-salé'], ['leger', 'le léger']];
const DISHN = {burger: ['Le', ''], smash: ['Le Smash', ''], poulet: ['Le Crousti', ''], tacos: ['Le Tacos', ''], kebab: ['Le Grec', ''], pizza: ['La', ''], bowl: ['Le Bowl', ''], sandwich: ['Le Club', '']};
const NAMEW = ['Patron', 'Costaud', 'Volcan', 'Minuit', 'Titan', 'Secret', 'Bandit', 'Royal', 'Fou Furieux', 'Doudou', 'Tonnerre', 'Canaille', 'Boss Final', 'Sans Pitié', 'Grand Frère', 'Gourmand', 'Rebelle', 'Dimanche', 'Braqueur', 'Légende'];
const allIng = r => [r.base, r.prot, r.from, r.sauce].concat(r.ext || []).filter(x => x && ING[x]);
const rCost = r => sum(allIng(r), k => ING[k].c) + 0.35;
function trendNow() { const q = Math.floor(S.t / 4); return TRENDS[(hsh('tr' + q + (S.ctry || 'fr') + S.name) % TRENDS.length)]; }
function rEval(r) {
  const I = allIng(r), G2 = k => ING[r[k]] || {q: 0, tg: []}, ex = (r.ext || []).map(k => ING[k]), tags = {}, notes = []; for (const k of I) for (const t of ING[k].tg) tags[t] = (tags[t] || 0) + 1;
  let s = 11 + G2('base').q * 1.4 + G2('prot').q * 2 + G2('from').q * 1.2 + G2('sauce').q * 1.3 + (ex.length ? avg(ex.map(x => x.q)) * 1.3 : 0) + [-7, 1, 6, 6, 1][Math.min(4, ex.length)];
  let syn = 0; for (const [a, b, v, t] of PAIRS) if (I.includes(a) && I.includes(b)) { syn += v; notes.push([v, t]); } s += Math.min(23, syn);
  for (const [a, b, v, t] of CLASH) if (I.includes(a) && I.includes(b)) { s += v; notes.push([v, t]); }
  if (tags.croquant) s += 4; else notes.push([-4, 'Ça manque de croquant.']); if (tags.frais) s += 3; else notes.push([-3, 'Un peu de fraîcheur ne ferait pas de mal.']);
  if ((tags.sucre || 0) >= 3) { s -= 7; notes.push([-7, 'C’est un dessert ou un plat ?']); } if ((tags.gourmand || 0) >= 4) { s -= 6; notes.push([-6, 'Il faut une sieste après la deuxième bouchée.']); } if ((tags.fort || 0) >= 3) { s -= 6; notes.push([-6, 'Tout le monde parle en même temps dans ma bouche.']); }
  const w = Object.entries({base: G2('base').q, prot: G2('prot').q, sauce: G2('sauce').q}).sort((a, b) => a[1] - b[1])[0]; if (w[1] <= 5) notes.push([-2, w[0] === 'base' ? 'Le pain est un peu triste.' : w[0] === 'prot' ? 'La viande est correcte, sans plus.' : 'La sauce est… timide.']);
  const T = trendNow(); if (tags[T[0]]) { s += 6; notes.push([6, 'C’est pile dans la tendance : ' + T[1] + ' !']); }
  s += (hsh(I.slice().sort().join()) % 9) - 4 + S.skill * 0.05 + (S.co && S.co.upg.labo ? 3 : 0);
  return {s: Math.round(clamp(s, 4, 98)), notes, tags};
}
// coût de référence = la carte de départ, qui est donc neutre
const REFC = {}, refCost = cc => REFC[cc] || (REFC[cc] = avg(defaultMenu(cc).map(rCost)));
const advRaw = (r, cc) => (rCost(r) * 2.4 + CONCEPTS[cc].t * 0.28) * (1 + ((r.s || 55) - 55) / 260);
const advPrice = (r, cc) => Math.round(advRaw(r, cc) * S.eco.infl * 10) / 10;
const REFP = {}, refPrice = cc => REFP[cc] || (REFP[cc] = avg(defaultMenu(cc).map(r => advRaw(r, cc))));
function dishName(cc) { return (DISHN[cc] || DISHN.burger)[0] + ' ' + pick(NAMEW); }
function defaultMenu(cc) {
  const mk = (n, base, prot, from, sauce, ext) => ({id: uid(), n, base, prot, from, sauce, ext, m: 1});
  const B = {burger: ['bun'], smash: ['brioche'], poulet: ['bun'], tacos: ['galette'], kebab: ['pita'], pizza: ['pateF'], bowl: ['riz'], sandwich: ['baguette']}[cc] || ['bun'], p1 = {smash: 'smashe', poulet: 'poulet', bowl: 'grille', kebab: 'grille', tacos: 'steak'}[cc] || 'steak', p2 = cc === 'poulet' ? 'grille' : 'poulet';
  const L = [mk('Le Classique', B[0], p1, cc === 'bowl' || cc === 'kebab' ? 'sansfro' : 'cheddar', cc === 'kebab' ? 'blanche' : 'ketchup', ['salade', 'oignon', 'cornichon']), mk('Le Généreux', B[0], cc === 'bowl' ? 'poisson' : p1 === 'smashe' ? 'smashe' : 'double', cc === 'pizza' ? 'mozza' : 'cheddar', 'mayo', ['tomate', 'salade']), mk('Le Croustillant', B[0], p2, 'cheddar', 'mayo', ['salade', 'tomate'])];
  for (const r of L) r.s = rEval(r).s; return L;
}
function menuOf(b) { b = b || S.co.brand; if (!b.menu) b.menu = defaultMenu(b.cc); return b.menu; }
// une création finit par lasser : la retoucher la relance (les classiques de départ, eux, ne lassent jamais)
const effS = r => r.t == null ? r.s : r.s - clamp((S.t - r.t - 10) * 0.35, 0, 14);
function menuMods() {
  const b = S.co && S.co.brand; if (!b || !b.menu || !b.menu.length) return null;
  let W2 = 0, s = 0, m = 0, c = 0, p = 0; const ref = refCost(b.cc); for (const r of b.menu) { const es = effS(r), w = Math.pow(es / 55, 2) * Math.pow(r.m || 1, -1.7) * (b.sig === r.id ? 1.4 : 1); r.w = w; W2 += w; s += w * es; m += w * (r.m || 1); c += w * rCost(r); p += w * advRaw(r, b.cc) * (r.m || 1); }
  s /= W2; m /= W2; c /= W2; p = clamp(p / W2 / refPrice(b.cc), 0.6, 2.2); for (const r of b.menu) r.w /= W2; const n = b.menu.length;
  return {s, m, c, n, q: clamp((s - 57) * 0.13, -5, 5.5), dem: clamp(1 + (s - 60) * 0.004 + (n >= 4 ? 0.012 : n < 3 ? -0.03 : 0), 0.85, 1.17) * Math.pow(p, -0.55) * Math.pow(m, -0.5 + clamp((s - 57) * 0.006, -0.15, 0.2)) * Math.exp(-0.6 * Math.log(m) * Math.log(m)), tick: 1 + 0.45 * (p - 1), food: 1 + 0.45 * (clamp(c / ref, 0.6, 2) - 1), cap: n > 6 ? 1 - 0.012 * (n - 6) : 1};
}
// ---------- Dessin du plat ----------
function layer(sh, y, col, x, w) {
  const dk = 'rgba(0,0,0,.14)';
  if (sh === 'pat') return [`<rect x="${x + 4}" y="${y - 17}" width="${w - 8}" height="17" rx="8" fill="${col}"/><g fill="${dk}"><circle cx="${x + 30}" cy="${y - 10}" r="2"/><circle cx="${x + 62}" cy="${y - 7}" r="2.4"/><circle cx="${x + 95}" cy="${y - 11}" r="2"/></g>`, 15];
  if (sh === 'pat2') { const a = layer('pat', y, col, x, w); return [a[0] + `<rect x="${x + 2}" y="${y - 21}" width="${w - 4}" height="5" rx="2" fill="#f7a823"/>` + layer('pat', y - 19, col, x, w)[0], 34]; }
  if (sh === 'cripat') { let d = `M${x + 3} ${y}`; for (let i = 0; i <= 12; i++) d += `Q${x + 3 + i * (w - 6) / 12 - 4} ${y - 20 - (i % 2) * 4} ${x + 3 + i * (w - 6) / 12} ${y - 16}`; return [`<path d="${d}L${x + w - 3} ${y}z" fill="${col}"/><g fill="#fff" opacity=".22">${[24, 47, 70, 92, 112].map((q, i) => `<circle cx="${x + q}" cy="${y - 8 - i % 3 * 3}" r="2"/>`).join('')}</g>`, 16]; }
  if (sh === 'pull') { let s = `<rect x="${x + 5}" y="${y - 12}" width="${w - 10}" height="12" rx="5" fill="${col}"/>`; for (let i = 0; i < 13; i++) s += `<path d="M${x + 8 + i * 9.4} ${y - 4}q5 -${10 + i % 4 * 3} 10 -4" stroke="${i % 2 ? col : '#8a4a2c'}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`; return [s, 15]; }
  if (sh === 'ch') return [`<path d="M${x} ${y - 6}h${w}v5l-9 1-6 7-8-7h-24l-7 9-9-9h-30l-6 6-8-6H${x}z" fill="${col}"/><path d="M${x} ${y - 6}h${w}v2H${x}z" fill="#fff" opacity=".25"/>`, 6];
  if (sh === 'sau') return [`<path d="M${x + 5} ${y - 4}q${w / 2} -5 ${w - 10} 0v3q-7 2 -9 7t-7 0q-2 -6 -10 -6h-36q-6 0 -8 7t-8 0q-1 -7 -9 -7h-20z" fill="${col}"/><path d="M${x + 14} ${y - 4}q${w / 2 - 10} -3 ${w - 34} 0" stroke="#fff" stroke-width="1.4" opacity=".4" fill="none"/>`, 5];
  if (sh === 'leaf') { let d = `M${x - 4} ${y - 2}`; const n = 9, st = (w + 8) / n; for (let i = 0; i < n; i++) d += `q${st / 2} ${i % 2 ? -11 : 9} ${st} 0`; return [`<path d="${d}v-5H${x - 4}z" fill="${col}"/><path d="${d}" fill="none" stroke="#fff" opacity=".22" stroke-width="1.4"/>`, 8]; }
  if (sh === 'tom') return [[0, 1, 2].map(i => `<rect x="${x + 5 + i * (w - 10) / 3}" y="${y - 8}" width="${(w - 14) / 3}" height="8" rx="4" fill="${col}"/><rect x="${x + 11 + i * (w - 10) / 3}" y="${y - 6}" width="${(w - 38) / 3}" height="3" rx="1.5" fill="#fff" opacity=".28"/>`).join(''), 7];
  if (sh === 'on') return [[0, 1, 2, 3].map(i => `<path d="M${x + 6 + i * (w - 8) / 4} ${y - 2}q${w / 8} -9 ${w / 4 - 5} 0" stroke="${col}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M${x + 11 + i * (w - 8) / 4} ${y - 2}q${w / 11} -5 ${w / 5 - 8} 0" stroke="#fff" opacity=".45" stroke-width="1.6" fill="none"/>`).join(''), 5];
  if (sh === 'pic') return [[0, 1, 2, 3].map(i => `<ellipse cx="${x + 20 + i * (w - 40) / 3}" cy="${y - 3}" rx="13" ry="4" fill="${col}"/><ellipse cx="${x + 20 + i * (w - 40) / 3}" cy="${y - 4}" rx="8" ry="2" fill="#fff" opacity=".3"/>`).join(''), 6];
  if (sh === 'bac') { let d = `M${x - 3} ${y - 4}`; for (let i = 0; i < 7; i++) d += `q${w / 14} ${i % 2 ? 7 : -7} ${(w + 6) / 7} 0`; return [`<path d="${d}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#f3c3ae" stroke-width="2" fill="none"/>`, 8]; }
  if (sh === 'egg') return [`<path d="M${x + 2} ${y}q-6 -9 16 -8q30 -6 60 -1q32 -4 46 2q12 6 -4 8q-10 6 -18 0h-70q-14 6 -30 -1z" fill="${col}"/><path d="M${x + 48} ${y - 6}q16 -20 34 0z" fill="#f7a81b"/>`, 9];
  if (sh === 'cri') { let s = ''; for (let i = 0; i < 12; i++) s += `<rect x="${x + 4 + i * (w - 16) / 11}" y="${y - 9 + i % 3 * 2}" width="13" height="4.6" rx="2" fill="${col}" transform="rotate(${[-22, 14, 31, -9][i % 4]} ${x + 10 + i * (w - 16) / 11} ${y - 6})"/>`; return [s, 9]; }
  return ['', 0];
}
function dishSvg(r, cc, w) {
  const b = ING[r.base] || {col: '#e0a04a'}, fam = cc === 'pizza' ? 'pizza' : cc === 'bowl' ? 'bowl' : ['sandwich', 'kebab', 'tacos'].includes(cc) ? 'long' : 'burger', seq = [r.prot, r.from, ...(r.ext || []), r.sauce].filter(k => ING[k] && ING[k].sh);
  let s = '', H = 170;
  if (fam === 'burger') {
    const x = 32, W3 = 136; let y = 148; s += `<ellipse cx="100" cy="156" rx="84" ry="7" fill="rgba(0,0,0,.14)"/><path d="M${x} ${y - 14}h${W3}q3 18 -14 18h-${W3 - 28}q-17 0 -14 -18z" fill="${b.col}"/><path d="M${x} ${y - 14}h${W3}v4H${x}z" fill="#fff" opacity=".28"/>`; y -= 13;
    const order = [r.sauce && null, r.prot, r.from, ...(r.ext || []), r.sauce].filter(k => k && ING[k] && ING[k].sh); for (const k of order) { const [g, h] = layer(ING[k].sh, y, ING[k].col, x, W3); s += g; y -= h; }
    H = 170; const top = y; s += `<path d="M${x - 2} ${top}q2 -46 ${W3 / 2 + 2} -46t${W3 / 2 + 2} 46z" fill="${b.col}"/><path d="M${x + 16} ${top - 18}q14 -20 40 -22" stroke="#fff" stroke-width="5" opacity=".28" fill="none" stroke-linecap="round"/>` + (r.base === 'bun' || r.base === 'complet' || r.base === 'noir' ? [[66, 32], [86, 38], [106, 37], [126, 30], [76, 24], [97, 27], [116, 23], [142, 18], [56, 19]].map(([a, d]) => `<ellipse cx="${a + 3}" cy="${top - d}" rx="3" ry="1.7" fill="#fff3d6" transform="rotate(${a % 40 - 20} ${a + 3} ${top - d})"/>`).join('') : '');
    const minY = top - 52; return `<svg viewBox="16 ${Math.min(0, minY)} 168 ${170 - Math.min(0, minY)}" width="${w || 200}" class="dish" role="img" aria-label="${esc(r.n || 'Ton plat')}">${s}</svg>`;
  }
  if (fam === 'long') {
    s += `<ellipse cx="100" cy="126" rx="92" ry="8" fill="rgba(0,0,0,.14)"/><path d="M14 92q-4 34 26 34h120q30 0 26 -34z" fill="${b.col}"/>`; let y = 98; for (const k of seq) { const [g, h] = layer(ING[k].sh, y, ING[k].col, 22, 156); s += g; y -= Math.min(h, 9); }
    s += `<path d="M18 ${y}q-2 -34 34 -36h96q36 2 34 36q-82 -10 -164 0z" fill="${b.col}"/><g stroke="rgba(120,60,10,.35)" stroke-width="3" stroke-linecap="round">${[52, 82, 112, 142].map(a => `<path d="M${a} ${y - 26}l12 14"/>`).join('')}</g>`; return `<svg viewBox="6 ${y - 44} 188 ${182 - y}" width="${w || 200}" class="dish" role="img" aria-label="${esc(r.n || 'Ton plat')}">${s}</svg>`;
  }
  const spots = [[72, 62], [118, 54], [138, 92], [96, 84], [62, 98], [108, 118], [84, 40], [134, 70], [76, 122], [124, 112]];
  if (fam === 'pizza') s += `<ellipse cx="100" cy="92" rx="88" ry="82" fill="rgba(0,0,0,.12)"/><circle cx="100" cy="86" r="80" fill="${b.col}"/><circle cx="100" cy="86" r="69" fill="${(ING[r.sauce] || {}).col || '#c8281d'}"/><circle cx="100" cy="86" r="65" fill="${ING[r.from] && ING[r.from].sh ? ING[r.from].col : '#e9b25a'}" opacity=".85"/>`;
  else s += `<path d="M14 74h172q-6 84 -58 88h-56q-52 -4 -58 -88z" fill="#3b82c4"/><ellipse cx="100" cy="74" rx="86" ry="26" fill="${b.col}"/><path d="M40 122q60 18 120 0" stroke="#fff" opacity=".3" stroke-width="4" fill="none"/>`;
  const tp = [r.prot, ...(r.ext || [])].concat(fam === 'bowl' ? [r.from] : []).filter(k => ING[k] && ING[k].col); tp.forEach((k, i) => { for (let j = 0; j < 3; j++) { const [a, c] = spots[(i * 3 + j) % spots.length], yy = fam === 'bowl' ? 58 + (c % 34) : c; s += `<ellipse cx="${a}" cy="${yy}" rx="${fam === 'bowl' ? 15 : 13}" ry="${fam === 'bowl' ? 8 : 9}" fill="${ING[k].col}" stroke="rgba(0,0,0,.12)" transform="rotate(${(i * 37 + j * 61) % 90 - 45} ${a} ${yy})"/>`; } });
  if (fam === 'bowl') s += `<path d="M40 66q30 14 60 0t60 2" stroke="${(ING[r.sauce] || {}).col || '#fff'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="8 0 184 ${fam === 'pizza' ? 176 : 170}" width="${w || 200}" class="dish" role="img" aria-label="${esc(r.n || 'Ton plat')}">${s}</svg>`;
}
// ---------- Le labo à recettes ----------
let RB = null;
function rbStart(edit) { const b = S.co.brand, d = defaultMenu(b.cc)[0]; RB = edit ? Object.assign({}, edit, {ext: edit.ext.slice(), edit: edit.id}) : {n: dishName(b.cc), base: d.base, prot: d.prot, from: d.from, sauce: d.sauce, ext: ['salade'], m: 1}; RB.tab = 'prot'; RB.tst = null; return rbModal(); }
function rbSet(k) {
  const I = ING[k]; if (!RB || !I) return; if (I.t === 'ext') { if (RB.ext.includes(k)) RB.ext = RB.ext.filter(x => x !== k); else if (RB.ext.length < 4) RB.ext.push(k); else { note('Quatre extras maximum, sinon ça s’écroule.'); return; } } else RB[I.t] = k; RB.tst = null;
}
function rbModal() {
  const cc = S.co.brand.cc, T = trendNow(), c = rCost(RB) * S.eco.infl, L = Object.keys(ING).filter(k => ING[k].t === RB.tab && (!ING[k].k || ING[k].k.includes(cc)) && (!ING[k].lock || ING[k].lock())), has = k => RB.tab === 'ext' ? RB.ext.includes(k) : RB[RB.tab] === k, fee = inf(60);
  const html = `<div class="rbtop">${dishSvg(RB, cc, 190)}</div><label class="fld">Nom<input data-k="name" data-rb="1" maxlength="26" value="${esc(RB.n)}"></label>` +
    `<p class="mut sm">Coût : <b>${NFE.format(c)} €</b> · Tendance du moment : <b>${T[1]}</b></p><div class="seg slots">${SLOTS.map(([k, l]) => `<button data-a="rbtab" data-k="${k}" class="${RB.tab === k ? 'on' : ''}">${l.replace(' (4 max)', '')}</button>`).join('')}</div>` +
    `<div class="ings">${L.map(k => `<button data-a="ing" data-k="${k}" class="${has(k) ? 'on' : ''}"><i style="background:${ING[k].col || 'transparent'}"></i><span>${esc(ING[k].n)}</span><small>${ING[k].c ? NFE.format(ING[k].c * S.eco.infl) + ' €' : '—'} · ${'●'.repeat(Math.round(ING[k].q / 2.5))}${'○'.repeat(4 - Math.round(ING[k].q / 2.5))}</small></button>`).join('')}</div>` +
    (RB.tst ? `<div class="taste">${RB.tst.map(x => `<div class="cm">${face(x.p, 40)}<div><small>${esc(x.p.n)}</small><p>${esc(x.t)}</p></div></div>`).join('')}<div class="score"><b>${RB.s}</b><small>/100</small></div></div>` : '');
  return {e: '👨‍🍳', cat: 'resto', title: RB.edit ? 'Retoucher ' + RB.n : 'Nouvelle recette', wide: true, text: html, re: () => rbModal(), choices: [
    {l: RB.tst ? '👅 Refaire goûter' : '👅 Faire goûter à trois personnes', s: fmt(fee), dis: S.co.cash < fee ? 'Trésorerie insuffisante' : false, f: v => { rbName(v); S.co.cash -= fee; rbTaste(); return 'keep'; }},
    {l: RB.edit ? '✅ Mettre à jour la carte' : '✅ Mettre à la carte', s: RB.tst ? 'Prix conseillé : ' + NFE.format(advPrice(RB, cc)) + ' €' : '', dis: !RB.tst ? 'Fais-la goûter d’abord' : !RB.edit && menuOf().length >= 8 ? 'Carte pleine (8) : retire une recette' : false, f: v => { rbName(v); return rbSave(); }},
    {l: 'Abandonner', f: () => { RB = null; return null; }}]};
}
function rbName(v) { if (v && v.name != null && v.name.trim()) RB.n = v.name.trim().slice(0, 26); }
function rbTaste() {
  const e = rEval(RB); RB.s = e.s; const crew = crewChars().filter(p => p.v2).sort(() => Math.random() - 0.5).slice(0, 2), J = crew.concat([0, 1, 2].map(i => ({id: 'j' + S.t + i + RB.n, n: ['Une habituée', 'Un gamin affamé', S.story ? 'La voisine' : 'Ta mère'][i], g: i === 1 ? 'h' : 'f', e: ['👩🏻', '👨🏽', '👩🏼'][i], age: [34, 19, 61][i]}))).slice(0, 3);
  const N = e.notes.slice().sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])), gen = e.s >= 85 ? ['« Je… je dois m’asseoir. »', '« C’est illégal, d’être aussi bon. »', '« J’en veux un autre. Maintenant. »'] : e.s >= 70 ? ['« Franchement ? J’en rachète demain. »', '« Ah oui. Oui oui oui. »', '« Tu tiens quelque chose, là. »'] : e.s >= 55 ? ['« C’est bon. Je m’en souviendrai peut-être. »', '« Correct. Solide. »', '« Pas mal du tout. »'] : e.s >= 38 ? ['« Hmm. Le pain est joli. »', '« Je finis parce que je suis poli. »', '« Y’a une idée. Quelque part. »'] : ['« C’est une blague ? »', '« Je peux avoir de l’eau ? Beaucoup ? »', '« Mon chien n’en a pas voulu. »'];
  RB.tst = J.map((p, i) => ({p, t: i === 0 || !N[i - 1] ? gen[i] : '« ' + N[i - 1][1] + ' »'})); const m = e.s >= 70 ? 7 : e.s >= 50 ? 2 : -2; for (const p of crew) p.mood = clamp(p.mood + m); if (e.s >= 90) ach('etoile');
}
function rbSave() {
  const b = S.co.brand, M2 = menuOf(), r = {id: RB.edit || uid(), n: RB.n, base: RB.base, prot: RB.prot, from: RB.from, sauce: RB.sauce, ext: RB.ext.slice(), m: RB.m || 1, s: RB.s, t: S.t}; const ed = RB.edit; RB = null;
  if (ed) { const i = M2.findIndex(x => x.id === ed); if (i >= 0) M2[i] = r; return '« ' + r.n + ' » est à jour : ' + r.s + '/100.'; }
  M2.push(r); S.flags.recs = (S.flags.recs || 0) + 1; if (S.flags.recs >= 5) ach('carte'); if (!b.items.includes(r.n)) b.items.push(r.n); let t = '« ' + r.n + ' » rejoint ta carte !';
  if (S.t - (b.lastR == null ? -9 : b.lastR) >= 1) { b.lastR = S.t; const d = clamp((r.s - 50) / 260, -0.03, 0.16); for (const u of ownUnits()) u.boost += d; if (r.s >= 70) { b.N = clamp(b.N + (r.s - 65) / 18, 0, 99); t += ' Les clients se passent le mot.'; } else if (r.s < 45) t += ' Les clients… se taisent poliment.'; } logm('🍔 Nouvelle recette : ' + r.n + ' (' + r.s + '/100)'); return t;
}
function dishModal(id) {
  const b = S.co.brand, r = menuOf().find(x => x.id === id); if (!r) return null; const adv = advPrice(r, b.cc); menuMods();
  return {e: '🍔', cat: 'resto', title: r.n, text: `<div class="rbtop">${dishSvg(r, b.cc, 180)}</div><div class="plan"><div><span>Note des testeurs</span><b>${r.s}/100</b></div>${effS(r) < r.s ? `<div><span>Attrait aujourd’hui</span><b class="bad">${Math.round(effS(r))}/100</b></div>` : ''}<div><span>Part des ventes</span><b>${Math.round((r.w || 0) * 100)} %</b></div><div><span>Coût des ingrédients</span><b>${NFE.format(rCost(r) * S.eco.infl)} €</b></div><div><span>Prix à la carte</span><b>${NFE.format(adv * (r.m || 1))} €</b></div></div><p class="mut sm">${allIng(r).map(k => ING[k].n).join(' · ')}</p><h4>Prix</h4><div class="seg">${[0.85, 1, 1.15, 1.3, 1.5].map(m => `<button data-a="dprice" data-id="${r.id}" data-v="${m}" class="${(r.m || 1) === m ? 'on' : ''}">${NFE.format(adv * m)} €</button>`).join('')}</div><p class="mut sm">Prix conseillé : ${NFE.format(adv)} €. Plus cher : plus de marge par plat, mais moins de clients. Un très bon plat supporte mieux une hausse.</p>${effS(r) < r.s - 2 ? '<p class="bad sm">🥱 Les clients commencent à s’en lasser. Retouche-la pour la relancer.</p>' : ''}`, re: () => dishModal(id), choices: [
    {l: b.sig === r.id ? '⭐ C’est ton plat signature' : '⭐ En faire ton plat signature', s: 'Mis en avant partout', dis: b.sig === r.id ? ' ' : false, f: () => { b.sig = r.id; return 'keep'; }}, {l: '✏️ Retoucher la recette', f: () => rbStart(r)}, {l: '🗑️ Retirer de la carte', dis: menuOf().length <= 1 ? 'Il te faut au moins un plat' : false, f: () => { b.menu = b.menu.filter(x => x !== r); if (b.sig === r.id) b.sig = null; return '« ' + r.n + ' » quitte la carte.'; }}, {l: 'Fermer'}]};
}
function menuHtml() {
  const b = S.co.brand, L = menuOf(), m = menuMods(), T = trendNow();
  return `<div class="kpis">${kpi('Qualité de ta carte', Math.round(m.s) + '/100')}${kpi('Coût moyen', NFE.format(m.c * S.eco.infl) + ' €')}</div><p class="mut sm">Tendance du moment : <b>${T[1]}</b>. Entre 4 et 6 plats, c’est l’idéal.</p><div class="dishes">${L.map(r => `<button data-a="dish" data-id="${r.id}">${dishSvg(r, b.cc, 104)}<b>${b.sig === r.id ? '⭐ ' : ''}${esc(r.n)}</b><small>${effS(r) < r.s - 2 ? '🥱 ' : ''}${Math.round(effS(r))}/100 · ${NFE.format(advPrice(r, b.cc) * (r.m || 1))} €</small></button>`).join('')}<button class="add" data-a="newdish" ${L.length >= 8 ? 'disabled' : ''}><i>＋</i><b>Nouvelle recette</b></button></div>`;
}
