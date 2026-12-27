'use strict';
// ===================== EMPIRE FAST-FOOD — DONNÉES DU JEU =====================
const VERSION = 1, START_YEAR = window.MEGA ? MEGA.y0 : 2027, NSLOT = 3, SGSLOT = 4;
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
// Affluence selon le mois (janvier = régimes, été = touristes, décembre = fêtes)
const SEASON = [0.9,0.92,0.98,1,1.03,1.06,1.08,1.04,1,1,0.97,1.05];
const TRUCK_SEASON = [0.78,0.8,0.92,1,1.1,1.18,1.25,1.2,1.05,0.94,0.84,0.8];

// ---------- Concepts de restauration ----------
// t = ticket moyen (€), f = coût matière (part du ticket de base)
const CONCEPTS = {
  burger:  {n:'Burger', e:'🍔', t:11.5, f:0.31, d:'Le classique : gros volumes, concurrence féroce.'},
  smash:   {n:'Smash burger premium', e:'🥩', t:15.5, f:0.34, d:'Ticket élevé, clientèle exigeante sur la qualité.'},
  tacos:   {n:'Tacos français', e:'🌯', t:10.5, f:0.29, d:'Carton chez les jeunes, bonne marge.'},
  poulet:  {n:'Poulet frit', e:'🍗', t:11, f:0.30, d:'Buckets et tenders, ça part fort le soir.'},
  kebab:   {n:'Kebab / grill', e:'🥙', t:9.5, f:0.32, d:'Pas cher à lancer, clientèle fidèle de quartier.'},
  pizza:   {n:'Pizza', e:'🍕', t:14, f:0.26, d:'Grosse marge et énormément de livraison.'},
  bowl:    {n:'Bowls healthy', e:'🥗', t:13.5, f:0.35, d:'Clientèle bureaux, parfait en centre-ville.'},
  sandwich:{n:'Sandwich', e:'🥪', t:9.8, f:0.33, d:'Le midi des bureaux, service ultra rapide.'}
};
const TIERS = {
  eco:  {n:'Éco', q:35, f:0.82, d:'Produits premier prix : marge max, clients moins fans.'},
  std:  {n:'Standard', q:55, f:1, d:'Le bon équilibre.'},
  prem: {n:'Premium', q:76, f:1.24, d:'Viande fraîche, pain artisanal : tu peux vendre plus cher.'}
};
const PRICES = [0.8,0.9,1,1.1,1.2,1.35,1.5];

// ---------- Types de points de vente ----------
// base = clients/mois en conditions moyennes, cap = capacité max avec équipe complète,
// crew = équipiers (temps plein) pour la capacité max, rent = loyer de base, inv = investissement, fx = charges fixes
const KINDS = {
  truck:    {n:'Food truck', e:'🚚', base:2400, cap:3000, crew:3, rent:450, inv:48000, fx:800},
  snack:    {n:'Snack', e:'🏪', base:4800, cap:6500, crew:7, rent:2600, inv:120000, fx:1500},
  resto:    {n:'Restaurant', e:'🍽️', base:12000, cap:15500, crew:18, rent:8500, inv:480000, fx:3500},
  drive:    {n:'Resto + drive', e:'🚗', base:21000, cap:27000, crew:33, rent:14000, inv:1150000, fx:5500},
  flagship: {n:'Flagship', e:'🏙️', base:34000, cap:42000, crew:50, rent:30000, inv:2600000, fx:9000}
};
const KIND_ORDER = ['truck','snack','resto','drive','flagship'];
const BUILD_M = {truck:1, snack:2, resto:3, drive:4, flagship:6};   // mois de travaux avant ouverture

// ---------- Villes (p = clientèle, r = loyers, c = concurrence) ----------
const CITIES = {
  paris:      {n:'Paris', p:1.9, r:2.0, c:1.25},
  lyon:       {n:'Lyon', p:1.35, r:1.35, c:1.08},
  marseille:  {n:'Marseille', p:1.35, r:1.15, c:1.05},
  toulouse:   {n:'Toulouse', p:1.25, r:1.1, c:1.02},
  lille:      {n:'Lille', p:1.2, r:1.1, c:1.03},
  bordeaux:   {n:'Bordeaux', p:1.2, r:1.25, c:1.03},
  nice:       {n:'Nice', p:1.1, r:1.4, c:1.02},
  nantes:     {n:'Nantes', p:1.15, r:1.1, c:1},
  strasbourg: {n:'Strasbourg', p:1.05, r:1.05, c:0.98},
  montpellier:{n:'Montpellier', p:1.1, r:1.1, c:1},
  rennes:     {n:'Rennes', p:1.0, r:1.05, c:0.97},
  grenoble:   {n:'Grenoble', p:0.95, r:0.95, c:0.96},
  dijon:      {n:'Dijon', p:0.85, r:0.85, c:0.93},
  clermont:   {n:'Clermont-Ferrand', p:0.85, r:0.8, c:0.93},
  valence:    {n:'Valence', p:0.75, r:0.75, c:0.9},
  lehavre:    {n:'Le Havre', p:0.8, r:0.75, c:0.92}
};
const LOCS = {
  centre:  {n:'Centre-ville', d:1, r:1.3, drive:false},
  commerce:{n:'Zone commerciale', d:1.05, r:0.9, drive:true},
  gare:    {n:'Gare', d:1.22, r:1.6, drive:false},
  etud:    {n:'Quartier étudiant', d:0.95, r:0.8, drive:false},
  peri:    {n:'Rond-point en périphérie', d:0.85, r:0.75, drive:true}
};

// ---------- Les géants (parodies) ----------
// u = restos en France, N = notoriété, Q = qualité, P = prix, sp = cours de l'action (€), sh = actions (millions)
// fr = conditions pour devenir franchisé : ap = apport perso exigé, fee = droit d'entrée, k = formats, roy = redevances totales
const RIVALS = {
  macdollar: {n:'McDonald’s', cc:'burger', u:1560, N:96, Q:55, P:1.0, c1:'#d9261c', c2:'#ffc72c', sp:285, sh:15.6, fr:{ap:300000, fee:60000, k:['drive','resto','flagship'], roy:0.10}},
  burgerkong:{n:'Burger King', cc:'burger', u:560, N:82, Q:58, P:1.04, c1:'#6b3410', c2:'#f5a623', sp:96, sh:14.2, fr:{ap:180000, fee:50000, k:['drive','resto'], roy:0.09}},
  pft:       {n:'KFC', cc:'poulet', u:340, N:78, Q:50, P:1.0, c1:'#c8102e', c2:'#f7efe2', sp:64, sh:12.3, fr:{ap:140000, fee:40000, k:['resto','drive'], roy:0.09}},
  bomino:    {n:'Domino’s Pizza', cc:'pizza', u:450, N:71, Q:50, P:1.0, c1:'#0b5ca8', c2:'#e31837', sp:52, sh:18.2, fr:{ap:80000, fee:25000, k:['snack','resto'], roy:0.095}},
  tacozone:  {n:'O’Tacos', cc:'tacos', u:300, N:72, Q:47, P:0.95, c1:'#232323', c2:'#ff7a00', sp:38, sh:16.9, fr:{ap:70000, fee:30000, k:['snack','resto'], roy:0.08}},
  subwaille: {n:'Subway', cc:'sandwich', u:410, N:66, Q:52, P:1.0, c1:'#008c45', c2:'#ffc20e', sp:24, sh:33.5, fr:{ap:45000, fee:12000, k:['snack'], roy:0.12}},
  kwik:      {n:'Quick', cc:'burger', u:120, N:60, Q:46, P:0.96, c1:'#e2001a', c2:'#f4f4f4', sp:19, sh:11.3, fr:{ap:110000, fee:35000, k:['resto','drive'], roy:0.085}},
  fiftygars: {n:'Five Guys', cc:'smash', u:62, N:57, Q:82, P:1.55, c1:'#b5121b', c2:'#f4f4f4', sp:41, sh:2.6, fr:{ap:200000, fee:50000, k:['resto'], roy:0.08}},
  popeyes:   {n:'Popeyes', cc:'poulet', u:60, N:58, Q:58, P:1.05, c1:'#f26b21', c2:'#fff3e0', sp:30, sh:3.4, fr:{ap:150000, fee:45000, k:['resto','drive'], roy:0.09}},
  bigfernand:{n:'Big Fernand', cc:'smash', u:40, N:45, Q:78, P:1.45, c1:'#1d3557', c2:'#f1e3c8', sp:22, sh:2.4, fr:{ap:120000, fee:35000, k:['resto'], roy:0.07}},
  blackwhite:{n:'Black & White Burger', cc:'burger', u:70, N:50, Q:66, P:1.2, c1:'#111111', c2:'#f5f5f5', sp:18, sh:5.8, fr:{ap:100000, fee:30000, k:['snack','resto'], roy:0.07}},
  wingstop:  {n:'Wingstop', cc:'poulet', u:50, N:50, Q:60, P:1.1, c1:'#0b6b3a', c2:'#f4c430', sp:26, sh:2.85, fr:{ap:120000, fee:40000, k:['snack','resto'], roy:0.08}},
  pizzahut:  {n:'Pizza Hut', cc:'pizza', u:150, N:68, Q:50, P:1.02, c1:'#c8102e', c2:'#f8e1c4', sp:34, sh:8.9, fr:{ap:90000, fee:30000, k:['snack','resto'], roy:0.09}},
  tacosavenue:{n:'Tacos Avenue', cc:'tacos', u:110, N:55, Q:46, P:0.93, c1:'#e30613', c2:'#ffd200', sp:14, sh:12.8, fr:{ap:60000, fee:25000, k:['snack','resto'], roy:0.07}},
  pommedepain:{n:'Pomme de Pain', cc:'sandwich', u:90, N:52, Q:50, P:1.0, c1:'#2e7d32', c2:'#fff8e1', sp:12, sh:11.6, fr:{ap:60000, fee:20000, k:['snack'], roy:0.08}},
  briochedoree:{n:'Brioche Dorée', cc:'sandwich', u:400, N:64, Q:52, P:1.0, c1:'#8b1e3f', c2:'#f6e7c1', sp:28, sh:27, fr:{ap:80000, fee:25000, k:['snack','resto'], roy:0.08}},
  carlsjr:   {n:'Carl’s Jr.', cc:'burger', u:30, N:45, Q:62, P:1.15, c1:'#e4002b', c2:'#ffcc00', sp:20, sh:2, fr:{ap:150000, fee:45000, k:['resto','drive'], roy:0.09}},
  steaknshake:{n:'Steak ’n Shake', cc:'burger', u:50, N:45, Q:56, P:1.0, c1:'#1a1a1a', c2:'#f2f2f2', sp:15, sh:4.45, fr:{ap:100000, fee:30000, k:['snack','resto'], roy:0.08}},
  bchef:     {n:'Bchef', cc:'smash', u:80, N:50, Q:70, P:1.25, c1:'#0d0d0d', c2:'#f2c94c', sp:20, sh:5.9, fr:{ap:90000, fee:30000, k:['snack','resto'], roy:0.07}},
  burgerfries:{n:'Burger & Fries', cc:'burger', u:35, N:38, Q:60, P:1.1, c1:'#c0392b', c2:'#ffe08a', sp:10, sh:3.95, fr:{ap:60000, fee:20000, k:['snack'], roy:0.07}},
  pny:{n:'PNY Burger', cc:'smash', u:15, N:40, Q:80, P:1.5, c1:'#14213d', c2:'#fca311', sp:14, sh:1.27, fr:{ap:130000, fee:40000, k:['resto'], roy:0.07}},
  blend:{n:'Blend Hamburger', cc:'smash', u:10, N:35, Q:82, P:1.55, c1:'#3d2b1f', c2:'#f4e1c1', sp:9, sh:1.16, fr:{ap:110000, fee:35000, k:['resto'], roy:0.07}},
  hank:{n:'Hank Burger', cc:'burger', u:12, N:32, Q:64, P:1.15, c1:'#2d6a4f', c2:'#f1faee', sp:6, sh:1.9, fr:{ap:70000, fee:20000, k:['snack','resto'], roy:0.07}},
  hollys:{n:'Holly’s Diner', cc:'burger', u:45, N:44, Q:55, P:1.15, c1:'#c1121f', c2:'#fdf0d5', sp:12, sh:4.9, fr:{ap:120000, fee:35000, k:['resto'], roy:0.08}},
  memphis:{n:'Memphis Coffee', cc:'burger', u:90, N:48, Q:55, P:1.2, c1:'#1d3557', c2:'#e63946', sp:16, sh:8.02, fr:{ap:140000, fee:40000, k:['resto'], roy:0.08}},
  ninkasi:{n:'Ninkasi', cc:'burger', u:20, N:36, Q:66, P:1.2, c1:'#5b2a86', c2:'#f7d488', sp:8, sh:2.67, fr:{ap:100000, fee:30000, k:['resto'], roy:0.07}}
};
Object.assign(RIVALS, {
  ellis:{n:'Ellis Gourmet Burger', cc:'smash', ctry:'be', u:20, N:48, Q:76, P:1.35, c1:'#1b1b1b', c2:'#f2d16b', sp:12, sh:2.38, fr:{ap:110000, fee:30000, k:['resto'], roy:0.07}},
  manhattns:{n:'Manhattn’s Burgers', cc:'burger', ctry:'be', u:15, N:42, Q:68, P:1.2, c1:'#0b3d91', c2:'#ffd166', sp:8, sh:2.34, fr:{ap:90000, fee:25000, k:['snack','resto'], roy:0.07}},
  holycow:{n:'Holy Cow! Gourmet Burger', cc:'smash', ctry:'ch', u:15, N:55, Q:78, P:1.4, c1:'#e30613', c2:'#ffffff', sp:15, sh:1.63, fr:{ap:140000, fee:40000, k:['resto'], roy:0.07}},
  goiko:{n:'Goiko', cc:'smash', ctry:'es', u:100, N:70, Q:76, P:1.35, c1:'#1a1a1a', c2:'#ffcc00', sp:30, sh:6.93, fr:{ap:130000, fee:40000, k:['resto'], roy:0.07}},
  fosters:{n:'Foster’s Hollywood', cc:'burger', ctry:'es', u:230, N:66, Q:55, P:1.15, c1:'#b22234', c2:'#f5e6c8', sp:22, sh:20.49, fr:{ap:120000, fee:35000, k:['resto','drive'], roy:0.08}},
  tgb:{n:'TGB The Good Burger', cc:'burger', ctry:'es', u:120, N:60, Q:58, P:1.0, c1:'#111111', c2:'#f7c600', sp:14, sh:15.27, fr:{ap:80000, fee:25000, k:['snack','resto'], roy:0.07}},
  oldwildwest:{n:'Old Wild West', cc:'burger', ctry:'it', u:200, N:66, Q:56, P:1.15, c1:'#7a4b2a', c2:'#f4d35e', sp:24, sh:16.34, fr:{ap:130000, fee:40000, k:['resto'], roy:0.08}},
  salt:{n:'SALT', cc:'smash', ctry:'ae', u:15, N:58, Q:74, P:1.3, c1:'#0f4c81', c2:'#f1faee', sp:18, sh:1.44, fr:{ap:120000, fee:35000, k:['snack','resto'], roy:0.07}},
  hansimglueck:{n:'Hans im Glück', cc:'smash', ctry:'de', u:80, N:64, Q:74, P:1.3, c1:'#2f5d3a', c2:'#f3e9d2', sp:26, sh:5.85, fr:{ap:140000, fee:40000, k:['resto'], roy:0.07}},
  burgerme:{n:'burgerme', cc:'burger', ctry:'de', u:120, N:55, Q:54, P:1.0, c1:'#e2001a', c2:'#ffffff', sp:10, sh:19.6, fr:{ap:60000, fee:20000, k:['snack'], roy:0.08}},
  peterpane:{n:'Peter Pane', cc:'smash', ctry:'de', u:40, N:50, Q:70, P:1.25, c1:'#003b5c', c2:'#f2c14e', sp:12, sh:4.95, fr:{ap:110000, fee:30000, k:['resto'], roy:0.07}},
  byron:{n:'Byron', cc:'smash', ctry:'uk', u:30, N:48, Q:70, P:1.3, c1:'#1d1d1d', c2:'#e9c46a', sp:8, sh:5.35, fr:{ap:110000, fee:30000, k:['resto'], roy:0.07}},
  gbk:{n:'Gourmet Burger Kitchen', cc:'smash', ctry:'uk', u:50, N:52, Q:70, P:1.3, c1:'#5b3a29', c2:'#f4e4c1', sp:10, sh:7.72, fr:{ap:110000, fee:30000, k:['resto'], roy:0.07}},
  honest:{n:'Honest Burgers', cc:'smash', ctry:'uk', u:40, N:56, Q:78, P:1.3, c1:'#2b2d42', c2:'#edf2f4', sp:12, sh:5.54, fr:{ap:120000, fee:35000, k:['resto'], roy:0.07}},
  wimpy:{n:'Wimpy', cc:'burger', ctry:'uk', u:60, N:50, Q:48, P:0.95, c1:'#d71920', c2:'#ffffff', sp:6, sh:14.85, fr:{ap:60000, fee:20000, k:['snack','resto'], roy:0.08}},
  mos:{n:'MOS Burger', cc:'burger', ctry:'jp', u:1300, N:86, Q:66, P:1.1, c1:'#d0002a', c2:'#ffffff', sp:40, sh:83.01, fr:{ap:150000, fee:45000, k:['snack','resto'], roy:0.08}},
  lotteria:{n:'Lotteria', cc:'burger', ctry:'jp', u:300, N:70, Q:52, P:0.98, c1:'#e60012', c2:'#ffffff', sp:20, sh:31.19, fr:{ap:90000, fee:30000, k:['snack','resto'], roy:0.08}},
  freshness:{n:'Freshness Burger', cc:'smash', ctry:'jp', u:150, N:58, Q:72, P:1.2, c1:'#3a6b35', c2:'#f3efe0', sp:12, sh:21.53, fr:{ap:100000, fee:30000, k:['resto'], roy:0.07}},
  wendys:{n:'Wendy’s', cc:'burger', ctry:'us', u:6000, N:90, Q:58, P:1.02, c1:'#e2203c', c2:'#ffffff', sp:60, sh:267.3, fr:{ap:200000, fee:50000, k:['drive','resto'], roy:0.09}},
  innout:{n:'In-N-Out Burger', cc:'burger', ctry:'us', u:400, N:92, Q:70, P:0.95, c1:'#e31837', c2:'#ffd100', sp:80, sh:13.66, fr:{ap:250000, fee:60000, k:['drive'], roy:0.09}},
  shakeshack:{n:'Shake Shack', cc:'smash', ctry:'us', u:300, N:80, Q:76, P:1.4, c1:'#1f1f1f', c2:'#7ab800', sp:45, sh:15.84, fr:{ap:200000, fee:50000, k:['resto'], roy:0.08}},
  whataburger:{n:'Whataburger', cc:'burger', ctry:'us', u:1000, N:82, Q:60, P:1.05, c1:'#f36f21', c2:'#ffffff', sp:50, sh:48.71, fr:{ap:180000, fee:50000, k:['drive','resto'], roy:0.09}},
  jackinthebox:{n:'Jack in the Box', cc:'burger', ctry:'us', u:2200, N:80, Q:50, P:0.98, c1:'#d7172f', c2:'#ffffff', sp:35, sh:149.35, fr:{ap:150000, fee:45000, k:['drive','resto'], roy:0.09}},
  sonic:{n:'Sonic Drive-In', cc:'burger', ctry:'us', u:3500, N:80, Q:52, P:1.0, c1:'#0058a3', c2:'#ffd200', sp:38, sh:218.84, fr:{ap:150000, fee:45000, k:['drive'], roy:0.09}},
  culvers:{n:'Culver’s', cc:'burger', ctry:'us', u:950, N:78, Q:62, P:1.05, c1:'#003da5', c2:'#ffffff', sp:40, sh:55.02, fr:{ap:180000, fee:50000, k:['drive','resto'], roy:0.09}},
});
for (const k in RIVALS) RIVALS[k].ctry = RIVALS[k].ctry || 'fr';
// que du burger (plus KFC et Popeyes) : les autres ne vivent plus que dans les vieilles parties qui en dépendent
const OLDB = {};
for (const k of ['bomino', 'tacozone', 'subwaille', 'wingstop', 'pizzahut', 'tacosavenue', 'pommedepain', 'briochedoree']) { OLDB[k] = RIVALS[k]; delete RIVALS[k]; }
const BR = k => RIVALS[k] || OLDB[k];
const brUsed = (o, k) => !!((o.job && o.job.ch === k) || (o.co && (o.co.units.some(u => u.br === k) || (o.co.stakes || {})[k] || (o.co.subs || {})[k])));
function brSync(o) {
  for (const k in OLDB) {
    if (o && brUsed(o, k)) { RIVALS[k] = OLDB[k]; if (o.rivals && !o.rivals[k]) o.rivals[k] = {u: OLDB[k].u, N: OLDB[k].N, Q: OLDB[k].Q, P: OLDB[k].P, sp: OLDB[k].sp, g: 0.001, dead: false}; }
    else { delete RIVALS[k]; if (o && o.rivals) delete o.rivals[k]; }
  }
}
// enseignes mondiales : on peut y bosser ou prendre leur franchise dans tous les pays
const GLOBAL_CHAINS = ['macdollar','burgerkong','pft','fiftygars'];
const JOB_CHAINS = ['macdollar','burgerkong','pft','kwik','fiftygars','popeyes','bigfernand','blackwhite','carlsjr','steaknshake','bchef','burgerfries','pny','blend','hank','hollys','memphis','ninkasi'];

// ---------- Carrière salariée ----------
// s = salaire net mensuel, min = mois d'ancienneté dans le poste précédent, sk = compétence exigée
const RANKS = [
  {n:'Équipier', s:1450, min:0, sk:0},
  {n:'Équipier polyvalent', s:1520, min:4, sk:12},
  {n:'Formateur', s:1610, min:6, sk:18},
  {n:'Responsable de zone', s:1720, min:7, sk:24},
  {n:'Manager', s:2050, min:9, sk:32},
  {n:'Premier assistant', s:2450, min:11, sk:40},
  {n:'Directeur de restaurant', s:3300, min:13, sk:48},
  {n:'Consultant opérations', s:4400, min:18, sk:58},
  {n:'Directeur régional', s:6800, min:22, sk:67},
  {n:'Directeur des opérations', s:11500, min:28, sk:77},
  {n:'DG France', s:24000, min:34, sk:86}
];

// ---------- Vie perso ----------
const HOMES = {
  parents:  {n:'Chez tes darons', e:'🏠', r:0, buy:0, h:0},
  coloc:    {n:'Coloc', e:'🛋️', r:480, buy:0, h:1},
  studio:   {n:'Studio', e:'🏢', r:650, buy:115000, h:1.5},
  t3:       {n:'Appart T3', e:'🏬', r:1150, buy:265000, h:2.5},
  maison:   {n:'Maison avec jardin', e:'🏡', r:1900, buy:420000, h:3.5},
  villa:    {n:'Villa avec piscine', e:'🏝️', r:5200, buy:1400000, h:5},
  penthouse:{n:'Penthouse à Paris', e:'🌆', r:14000, buy:5500000, h:6},
  domaine:  {n:'Domaine avec château', e:'🏰', r:32000, buy:14000000, h:7}
};
const HOME_ORDER = ['parents','coloc','studio','t3','maison','villa','penthouse','domaine'];
const CARS = {
  none:     {n:'Bus + trottinette', e:'🛴', p:0, u:35, r:0},
  vieille:  {n:'Vieille caisse', e:'🚙', p:3500, u:140, r:1},
  citadine: {n:'Citadine neuve', e:'🚗', p:18000, u:230, r:2},
  suv:      {n:'SUV', e:'🚙', p:48000, u:420, r:4},
  allemande:{n:'Berline allemande', e:'🚘', p:85000, u:650, r:6},
  sportive: {n:'Sportive', e:'🏎️', p:190000, u:1300, r:9},
  supercar: {n:'Supercar', e:'🏎️', p:480000, u:2600, r:13}
};
const CAR_ORDER = ['none','vieille','citadine','suv','allemande','sportive','supercar'];
const LUX = {
  chaine:  {n:'Chaîne en or', e:'📿', p:6000, u:0, r:2},
  montre:  {n:'Montre de luxe', e:'⌚', p:14000, u:0, r:3},
  tableau: {n:"Œuvre d'art", e:'🖼️', p:250000, u:300, r:5},
  yacht:   {n:'Yacht', e:'🛥️', p:3200000, u:28000, r:12},
  jet:     {n:'Jet privé', e:'✈️', p:18000000, u:140000, r:18}
};
const VACS = [
  {k:'camping', n:'Camping dans le Sud', e:'⛺', p:650, s:18},
  {k:'espagne', n:'Une semaine en Espagne', e:'🏖️', p:1800, s:26},
  {k:'bali', n:'Deux semaines à Bali', e:'🌴', p:5200, s:36},
  {k:'dubai', n:'Palace à Dubaï', e:'🏙️', p:14000, s:40},
  {k:'croisiere', n:'Croisière privée', e:'🛳️', p:90000, s:50}
];

// ---------- Formations ----------
// m = durée en mois, sk = compétence gagnée, emp = réservé aux salariés, monthly = payé chaque mois
const EDU = {
  haccp:   {n:'Formation hygiène HACCP', e:'🧼', p:350, m:1, sk:3, d:'Les contrôles d’hygiène deviennent moins sévères avec toi.'},
  bts:     {n:'BTS MCO en alternance', e:'🎓', p:0, m:24, sk:16, rep:4, emp:true, d:'Deux ans à bosser et étudier en même temps. Les promotions arrivent plus vite.'},
  gestion: {n:'Formation gestion (CCI)', e:'📊', p:1800, m:4, sk:8, d:'Compta, marges, prêts : les banques te prêtent 20 % de plus, moins cher.'},
  ecole:   {n:'Bachelor école de commerce', e:'🏫', p:9000, m:12, sk:12, rep:6, monthly:true, d:'Réseau et management. Les promotions arrivent plus vite.'},
  mba:     {n:'Executive MBA', e:'🎩', p:65000, m:12, sk:15, rep:12, monthly:true, req:50, d:'Le carnet d’adresses des grands patrons.'}
};

// ---------- Améliorations du groupe ----------
const UPG = {
  logiciel: {n:'Logiciel de gestion', e:'💻', p:60000, req:3, d:'Frais du siège −30 %.'},
  appli:    {n:'Appli + carte fidélité', e:'📱', p:250000, req:5, d:'+6 % de clients dans tous tes restos.'},
  bornes:   {n:'Bornes de commande', e:'🖥️', p:400000, req:6, d:'Ticket moyen +6 %, −8 % d’équipiers nécessaires.'},
  academie: {n:'Académie de formation', e:'🎓', p:900000, req:12, d:'Moral et propreté en hausse partout.'},
  centrale: {n:"Centrale d'achat", e:'📦', p:1200000, req:15, d:'Coût matière −7 %.'},
  labo:     {n:'Labo R&D', e:'🧪', p:2000000, req:20, d:'+25 % de chances de réussir tes nouveaux produits.'},
  cuisine:  {n:'Cuisine centrale', e:'🏭', p:4500000, req:30, d:'Coût matière −5 % et qualité +5.'},
  usine:    {n:'Usine de steaks et de pains', e:'🏗️', p:18000000, req:80, d:'Coût matière −8 %.'}
};

// ---------- International ----------
const COUNTRIES = {
  be:{n:'Belgique', e:'🇧🇪', cost:2500000, pot:180, rate:0.9, w:1.1},
  ch:{n:'Suisse', e:'🇨🇭', cost:4000000, pot:120, rate:1.4, w:1.7},
  ma:{n:'Maroc', e:'🇲🇦', cost:3000000, pot:400, rate:0.5, w:0.3},
  es:{n:'Espagne', e:'🇪🇸', cost:5000000, pot:600, rate:0.85, w:0.75},
  it:{n:'Italie', e:'🇮🇹', cost:6000000, pot:550, rate:0.85, w:0.8},
  ae:{n:'Émirats', e:'🇦🇪', cost:7000000, pot:250, rate:1.5, w:0.55},
  de:{n:'Allemagne', e:'🇩🇪', cost:8000000, pot:900, rate:1, w:1.05},
  uk:{n:'Royaume-Uni', e:'🇬🇧', cost:9000000, pot:850, rate:1.05, w:1.1},
  jp:{n:'Japon', e:'🇯🇵', cost:20000000, pot:1500, rate:1, w:0.85},
  us:{n:'États-Unis', e:'🇺🇸', cost:40000000, pot:6000, rate:1.1, w:1.15}
};


// ---------- Villes à l'étranger (k = pays) ----------
Object.assign(CITIES, {
  bruxelles:{n:'Bruxelles', p:1.2, r:1.2, c:1.02, k:'be'}, anvers:{n:'Anvers', p:1.0, r:1.0, c:0.98, k:'be'}, liege:{n:'Liège', p:0.8, r:0.8, c:0.93, k:'be'},
  geneve:{n:'Genève', p:1.0, r:2.0, c:1.0, k:'ch'}, zurich:{n:'Zurich', p:1.1, r:2.1, c:1.02, k:'ch'}, lausanne:{n:'Lausanne', p:0.8, r:1.7, c:0.95, k:'ch'},
  casablanca:{n:'Casablanca', p:1.4, r:0.6, c:0.95, k:'ma'}, marrakech:{n:'Marrakech', p:1.0, r:0.55, c:0.92, k:'ma'}, rabat:{n:'Rabat', p:0.9, r:0.55, c:0.9, k:'ma'},
  madrid:{n:'Madrid', p:1.6, r:1.2, c:1.08, k:'es'}, barcelone:{n:'Barcelone', p:1.5, r:1.3, c:1.08, k:'es'}, valencia:{n:'València', p:1.0, r:0.9, c:0.98, k:'es'}, seville:{n:'Séville', p:1.0, r:0.85, c:0.97, k:'es'},
  milan:{n:'Milan', p:1.5, r:1.4, c:1.05, k:'it'}, rome:{n:'Rome', p:1.6, r:1.3, c:1.05, k:'it'}, naples:{n:'Naples', p:1.1, r:0.9, c:0.97, k:'it'},
  dubai:{n:'Dubaï', p:1.5, r:1.8, c:1.1, k:'ae'}, abudhabi:{n:'Abou Dabi', p:1.1, r:1.6, c:1.02, k:'ae'},
  berlin:{n:'Berlin', p:1.6, r:1.2, c:1.08, k:'de'}, munich:{n:'Munich', p:1.3, r:1.6, c:1.05, k:'de'}, hambourg:{n:'Hambourg', p:1.3, r:1.3, c:1.04, k:'de'}, cologne:{n:'Cologne', p:1.0, r:1.1, c:1.0, k:'de'},
  londres:{n:'Londres', p:2.0, r:2.3, c:1.25, k:'uk'}, manchester:{n:'Manchester', p:1.2, r:1.1, c:1.03, k:'uk'}, birmingham:{n:'Birmingham', p:1.1, r:1.0, c:1.0, k:'uk'},
  tokyo:{n:'Tokyo', p:2.2, r:2.0, c:1.3, k:'jp'}, osaka:{n:'Osaka', p:1.6, r:1.5, c:1.15, k:'jp'}, kyoto:{n:'Kyoto', p:1.0, r:1.3, c:1.0, k:'jp'},
  newyork:{n:'New York', p:2.2, r:2.4, c:1.3, k:'us'}, losangeles:{n:'Los Angeles', p:1.9, r:2.0, c:1.25, k:'us'}, chicago:{n:'Chicago', p:1.6, r:1.4, c:1.15, k:'us'}, miami:{n:'Miami', p:1.4, r:1.5, c:1.1, k:'us'}, houston:{n:'Houston', p:1.4, r:1.0, c:1.12, k:'us'}
});
for (const c in CITIES) CITIES[c].k = CITIES[c].k || 'fr';
const ALLC = Object.assign({fr: {n:'France', e:'🇫🇷', rate:1, w:1}}, COUNTRIES);
const citiesOf = k => Object.keys(CITIES).filter(c => CITIES[c].k === k);
const chainsOf = k => Object.keys(RIVALS).filter(r => RIVALS[r].ctry === k);
const jobChainsOf = k => k === 'fr' ? JOB_CHAINS : GLOBAL_CHAINS.concat(chainsOf(k));
const frChainsOf = k => k === 'fr' ? chainsOf('fr') : GLOBAL_CHAINS.concat(chainsOf(k));


// ---------- Intitulés de postes par enseigne ----------
// Chaque échelle donne un nom aux 11 niveaux de RANKS (salaire, ancienneté, compétence). Les petites chaînes ont moins d'échelons.
const LT = {
  mcdo: ['Équipier','Équipier polyvalent','Formateur','Responsable de zone','Manager','Premier assistant','Directeur de restaurant','Consultant opérations','Directeur régional','Directeur des opérations','DG France'],
  us:   ['Équipier','Équipier confirmé','Formateur','Shift leader','Manager','Assistant manager','Restaurant manager','District manager','Directeur régional','Directeur des opérations','Directeur général France'],
  kfc:  ['Équipier','Équipier confirmé','Formateur','Shift supervisor','Manager','Assistant manager','Restaurant General Manager','Area coach','Directeur régional','Directeur des opérations','Directeur général France'],
  subway: ['Sandwich artist','Sandwich artist confirmé','Formateur','Shift manager','Manager','Assistant manager','Store manager','Multi-unit manager','Development agent','Directeur des opérations','Directeur France'],
  pizza: ['Pizzaiolo-livreur','Pizzaiolo confirmé','Formateur','Shift manager','Manager','Assistant manager','Store manager','Superviseur de secteur','Directeur régional','Directeur des opérations','Directeur général France'],
  inde: ['Équipier','Équipier polyvalent','Formateur','Responsable de shift','Manager','Adjoint de direction','Directeur de restaurant','Responsable de secteur','Directeur régional','Directeur des opérations','Directeur général'],
  bigf: ['Hamburgologue','Hamburgologue confirmé','Formateur','Responsable de shift','Manager','Adjoint de direction','Directeur de restaurant','Responsable de secteur','Directeur régional','Directeur des opérations','Directeur général'],
  vente: ['Vendeur','Vendeur polyvalent','Formateur','Responsable de shift','Manager','Adjoint de direction','Responsable de boutique','Responsable de secteur','Directeur régional','Directeur des opérations','Directeur général'],
  diner: ['Équipier','Serveur','Chef de rang','Chef d’équipe','Manager','Adjoint de direction','Directeur de restaurant','Responsable de secteur','Directeur régional','Directeur des opérations','Directeur général'],
  en:   ['Crew member','Crew trainer','Shift leader','Shift manager','Assistant manager','Deputy manager','General manager','Area manager','Regional director','Operations director','Managing director'],
  usa:  ['Crew member','Crew trainer','Shift leader','Shift manager','Assistant manager','Assistant general manager','General manager','District manager','Regional director','VP Operations','President'],
  de:   ['Crew Member','Crew Trainer','Schichtführer','Schichtleiter','Assistant Manager','Stellv. Restaurantleiter','Restaurantleiter','Area Manager','Regionalleiter','Operations Director','Geschäftsführer'],
  es:   ['Miembro del equipo','Formador','Encargado de turno','Encargado','Subgerente','Gerente adjunto','Gerente de restaurante','Supervisor de zona','Director regional','Director de operaciones','Director general'],
  it:   ['Addetto','Addetto senior','Formatore','Capo turno','Vice direttore','Direttore aggiunto','Direttore di ristorante','Area manager','Direttore regionale','Direttore operativo','Amministratore delegato'],
  jp:   ['Crew','Crew trainer','Crew leader','Shift manager','Assistant manager','Fuku-tenchō (sous-gérant)','Tenchō (gérant)','Area manager','Directeur régional','Directeur des opérations','Président']
};
const CHAIN_LT = {macdollar:'mcdo', burgerkong:'us', kwik:'us', fiftygars:'us', popeyes:'kfc', pft:'kfc', wingstop:'us', pizzahut:'kfc', carlsjr:'us', steaknshake:'us',
  subwaille:'subway', bomino:'pizza', bigfernand:'bigf', pommedepain:'vente', briochedoree:'vente', hollys:'diner', memphis:'diner', ninkasi:'diner'};
const CTRY_LT = {be:'inde', ch:'inde', ma:'inde', ae:'en', uk:'en', us:'usa', de:'de', es:'es', it:'it', jp:'jp'};
// Échelle d'une enseigne : liste de {l: niveau RANKS, n: intitulé}, plus courte pour les petites chaînes
function ladderOf(ch, ctry) {
  const c = ctry || (typeof S !== 'undefined' && S && S.ctry) || 'fr', R = RIVALS[ch];
  const key = c === 'fr' || (!GLOBAL_CHAINS.includes(ch) && R.ctry === 'fr') ? (CHAIN_LT[ch] || 'inde') : (CTRY_LT[c] || 'inde');
  const t = LT[key].slice();
  if (c !== 'fr' && GLOBAL_CHAINS.includes(ch) && /France$/.test(LT[key][10])) t[10] = LT[key][10].replace('France', ALLC[c].n);
  const u = R.u, lv = u >= 1000 ? [0,1,2,3,4,5,6,7,8,9,10] : u >= 300 ? [0,1,2,3,4,5,6,7,8,9] : u >= 80 ? [0,1,2,3,4,5,6,7,8] : [0,1,3,4,6,7];
  const top = lv[lv.length - 1];
  return lv.map(l => ({l, n: l === top ? t[10] : t[l]}));
}
function rankName(ch, l, ctry) { const L = ladderOf(ch, ctry), x = L.find(y => y.l === l) || L.filter(y => y.l <= l).pop() || L[0]; return x.n; }
function nextRank(j) { const x = ladderOf(j.ch).find(y => y.l > j.rank); return x ? Object.assign({}, RANKS[x.l], {l: x.l, n: x.n}) : null; }
function snapRank(ch, l) { const L = ladderOf(ch); return (L.filter(y => y.l <= l).pop() || L[0]).l; }

// ---------- Noms ----------
const PRENOMS_H = ['Yanis','Kevin','Lucas','Mehdi','Enzo','Bryan','Karim','Hugo','Nathan','Moussa','Théo','Rayan','Jordan','Sofiane','Maxime','Ibrahim','Dylan','Adam','Jean-Michel','Florian','Samir','Loïc','Ethan','Bilal'];
const PRENOMS_F = ['Samia','Inès','Léa','Chloé','Sarah','Jessica','Manon','Yasmine','Camille','Nadia','Océane','Emma','Lina','Aïcha','Clara','Kenza','Laura','Mélissa','Fatou','Julie','Noémie','Sabrina','Anaïs','Zoé'];
const NOMS = ['Martin','Benali','Dubois','Diallo','Moreau','Haddad','Petit','Lefebvre','Traoré','Garcia','Roux','Mercier','Bensaïd','Fontaine','Leroy','Nguyen','Barbier','Kaci','Lambert','Rousseau','Faure','Da Silva','Cissé','Girard'];
const FACES_H = ['👨🏻','👨🏽','👨🏾','👨🏿','🧔🏻','🧔🏽','👱🏼‍♂️','👨🏼'];
const FACES_F = ['👩🏻','👩🏽','👩🏾','👩🏿','👱🏼‍♀️','👩🏼','👩🏻‍🦰','👩🏽‍🦱'];
// like : ce qui marche avec eux, dans l'ordre [humour, écoute, franchise, motivation] ; aff : postes où ils sont naturellement bons
const TRAITS = [
  {k:'machine', n:'La machine', nf:'La machine', d:'Abat le boulot de deux personnes.', like:[0,-1,2,1], aff:{grill:20, montage:12}},
  {k:'pause', n:'Le roi de la pause', nf:'La reine de la pause', d:'Toujours dehors « deux minutes ».', like:[2,1,-2,-1], aff:{caisse:4, grill:-6}},
  {k:'ancien', n:'L’ancien', nf:'L’ancienne', d:'Était là avant tout le monde, connaît tous les secrets.', like:[0,2,1,-1], aff:{grill:12, frites:12, salle:6}},
  {k:'influ', n:'La star de TikTok', nf:'La star de TikTok', d:'Filme tout, peut faire le buzz… ou le bad buzz.', like:[1,0,-1,2], aff:{caisse:12, salle:-8}},
  {k:'gratteur', n:'Le gratteur', nf:'La gratteuse', d:'Les nuggets disparaissent quand le manager a le dos tourné.', like:[2,0,-2,0], aff:{frites:10}},
  {k:'raleur', n:'Le râleur', nf:'La râleuse', d:'Connaît le code du travail par cœur.', like:[-1,2,1,-2], aff:{montage:8, salle:-6}},
  {k:'tchatche', n:'Le tchatcheur', nf:'La tchatcheuse', d:'Les clients l’adorent, vend des menus XL à tout le monde.', like:[2,0,0,1], aff:{caisse:22, drive:14}},
  {k:'perfect', n:'Le perfectionniste', nf:'La perfectionniste', d:'Rien ne sort de la cuisine sans être parfait.', like:[-2,1,2,0], aff:{montage:20, salle:10}},
  {k:'timide', n:'Le timide', nf:'La timide', d:'Parle peu, mais retient tout.', like:[0,2,-2,1], aff:{grill:10, salle:12, caisse:-14}},
  {k:'drama', n:'Le roi du drama', nf:'La reine du drama', d:'Avec un café froid, c’est la fin du monde.', like:[-1,2,-2,1], aff:{caisse:8}},
  {k:'leader', n:'Le leader né', nf:'La leader née', d:'Prend les choses en main, même quand on ne lui demande rien.', like:[0,-1,2,1], aff:{drive:12, caisse:8}},
  {k:'gaffeur', n:'Le gaffeur', nf:'La gaffeuse', d:'Un cœur en or et deux mains gauches.', like:[1,1,-1,2], aff:{frites:-8, salle:8}},
  {k:'sportif', n:'Le sportif', nf:'La sportive', d:'Fait des squats en attendant les frites.', like:[1,-1,0,2], aff:{salle:14, drive:8}},
  {k:'artiste', n:'L’artiste', nf:'L’artiste', d:'Dessine sur les sacs, rêve en service.', like:[1,2,-1,0], aff:{montage:14, drive:-6}},
  {k:'comique', n:'Le comique', nf:'La comique', d:'Une vanne par minute, même pendant le rush.', like:[2,-1,0,0], aff:{caisse:12, drive:8}},
  {k:'ambi', n:'L’ambitieux', nf:'L’ambitieuse', d:'Veut ta place, ou au moins celle d’à côté.', like:[-1,0,1,2], aff:{caisse:8, montage:8}}
];
const BRAND_IDEAS = {
  burger:['Big Boss Burger','Le Comptoir du Burger','Burger Gang','Mamie Burger','Royal Bun'],
  smash:['Smash House','Smash Bros','La Smasherie','Crispy Smash'],
  tacos:['Tacos Club','Tacos Tchikita','Le Roi du Tacos','Tacos Fiesta'],
  poulet:['Cocotte & Co','Le Poulet Fou','Crousti Chicken','Chicken Street'],
  kebab:['Grill Express','Chez Momo','Le Grand Grill','Kebab Royal'],
  pizza:['Pizza Bella','Pizz’Up','La Pizzeria du Coin','Mamma Pizza'],
  bowl:['Green Bowl','Fresh Box','Bowl Mania','Le Bol d’Air'],
  sandwich:['Le Sandwicherie','Pain Pain','Baguette Gang','Le Midi Pile']
};
const BRAND_COLORS = [
  {k:'rouge', c1:'#d8352a', c2:'#ffc23d'},
  {k:'orange', c1:'#ef6c1a', c2:'#ffe08a'},
  {k:'vert', c1:'#23874b', c2:'#f6e36c'},
  {k:'bleu', c1:'#1f5fbf', c2:'#ffcf33'},
  {k:'violet', c1:'#6c3bb3', c2:'#ffd166'},
  {k:'noir', c1:'#262626', c2:'#ffb400'},
  {k:'rose', c1:'#d63a7a', c2:'#fff0a8'}
];

// ---------- Succès ----------
const ACH = [
  ['salaire1','💶','Première paie','Toucher ton premier salaire'],
  ['promo1','⬆️','Ça monte','Décrocher ta première promotion'],
  ['manager','🎖️','Manager','Devenir manager'],
  ['directeur','🏆','Directeur','Diriger un restaurant'],
  ['boss','🧑‍🍳','Ton propre boss','Ouvrir ton premier point de vente'],
  ['brand','🎨','Ta marque','Créer ta propre enseigne'],
  ['r5','🏪','Petite chaîne','Avoir 5 points de vente'],
  ['r20','🏬','Vraie chaîne','Avoir 20 points de vente'],
  ['r100','🏙️','Empire','100 restos dans ton réseau'],
  ['r1000','👑','Géant mondial','1 000 restos dans ton réseau'],
  ['m1','💰','Millionnaire','Fortune nette de 1 M€'],
  ['m100','💎','Ultra riche','Fortune nette de 100 M€'],
  ['b1','🤑','Milliardaire','Fortune nette de 1 Md€'],
  ['note45','⭐','Adoré des clients','Un resto noté 4,6★ ou plus'],
  ['viral','📱','Viral','Faire le buzz sur les réseaux'],
  ['franchise','🤝','Franchiseur','Lancer ton réseau de franchise'],
  ['intl','🌍','International','Ouvrir dans un autre pays'],
  ['ipo','📈','En bourse','Introduire ta boîte en bourse'],
  ['opa','🦈','Requin','Prendre le contrôle d’un concurrent'],
  ['macdo','🍟','Le roi du game','Prendre le contrôle de McDonald’s'],
  ['love','💘','Amoureux','Être en couple'],
  ['mariage','💍','Marié','Te marier'],
  ['parent','👶','Parent','Avoir un enfant'],
  ['proprio','🔑','Proprio','Acheter ta maison'],
  ['yacht','🛥️','Bling-bling','Acheter un yacht'],
  ['prison','🔒','Casier','Faire un séjour en prison'],
  ['milieu','🕶️','Mauvaises fréquentations','Entrer dans le milieu'],
  ['quartier','🗺️','Chez toi','Contrôler un quartier'],
  ['blanchi','🧼','Plus blanc que blanc','Blanchir ton premier argent sale'],
  ['siecle','🧪','Le coup du siècle','Voler une recette secrète'],
  ['parrain','🎩','Parrain','Atteindre le sommet du milieu'],
  ['acquitte','⚖️','Acquitté','Gagner ton procès'],
  ['evade','🌙','La grande évasion','T’évader de prison'],
  ['range','🌅','Rangé des voitures','Quitter le milieu'],
  ['heir','🧬','Dynastie','Continuer la partie avec ton héritier'],
  ['bavard','💬','Moulin à paroles','Discuter 30 fois avec ton entourage'],
  ['confident','🫂','Confident','Aller au bout de l’histoire de quelqu’un'],
  ['bff','🫶','À la vie, à la frite','Avoir un meilleur pote'],
  ['groupe','📱','Pilier du groupe','Répondre à 20 discussions de groupe'],
  ['eom','🏅','Employé du mois','Avoir ta photo au mur'],
  ['tranche','⚖️','Ça, c’est tranché','Trancher 25 situations du quotidien'],
  ['promoeq','🪜','Fabrique de talents','Faire monter quelqu’un en grade'],
  ['maison','🧑‍💼','Promotion maison','Nommer directeur quelqu’un de ton équipe'],
  ['fidele','🤝','Comme au bon vieux temps','Recruter un ancien collègue dans ta boîte'],
  ['paix','🕊️','La paix des frites','Mettre fin à une grève en négociant'],
  ['bascule','🌑','Double vie','Faire entrer un proche dans l’équipe de l’ombre'],
  ['etoile','👨‍🍳','Trois étoiles et demie','Créer une recette notée 90 ou plus'],
  ['carte','📖','Chef de la carte','Créer 5 recettes'],
  ['stock','📦','Zéro gaspi','Réussir 6 commandes parfaites dans un resto'],
  ['habitue','☕','Comme à la maison','Vivre l’histoire de 3 habitués'],
  ['quartierco','🏘️','Maire de cœur','Avoir tout un quartier à 70 ou plus'],
  ['goliath','🥊','Goliath est tombé','Faire fermer le concurrent d’en face'],
  ['palace','✨','Resto de luxe','Avoir tout le matériel au maximum'],
  ['defis','🎯','Chasseur de défis','Réussir 10 défis de resto'],
  ['coupdefeu','🔥','Légende du rush','Faire 90 ou plus à un service en direct'],
  ['acharne','⏱️','Accro au rush','Jouer 25 services en direct'],
  ['curieux','❓','Accueil universel','T’occuper de 10 visiteurs surprises'],
  ['casque','🕊️','Casque bleu','Réussir 5 médiations'],
  ['bougies','🎂','Jamais un oubli','Fêter 8 anniversaires'],
  ['mentor','🧑‍🏫','Passage de témoin','Organiser 5 parrainages'],
  ['navette','🚚','Grand mouvement','Muter 5 personnes d’un resto à l’autre'],
  ['ville1','📍','Ma ville','Dominer une première ville'],
  ['ville8','🗺️','La moitié du pays','Dominer 8 villes de France'],
  ['ville16','🏰','Roi de France','Dominer les 16 villes de France'],
  ['siege','🛡️','On ne passe pas','Repousser l’attaque d’un rival'],
  ['archi','🧭','Architecte de cuisine','Atteindre 95 de fluidité en plaçant tes machines'],
  ['sansfaute','🧘','Zéro fâché','Finir une journée en direct sans perdre un client'],
  ['deratiseur','🐀','Joueur de flûte','Attraper 5 rats en pleine journée'],
  ['polyvalent','🧤','Polyvalent, le vrai','Tenir tous les postes dans la même journée'],
  ['toustemps','🗓️','Par tous les temps','Vivre 10 journées spéciales différentes'],
  ['telephone','📞','Numéro d’urgence','Régler 25 grosses galères au téléphone'],
  ['regional','🧭','Le bras droit','Nommer un directeur régional'],
  ['toutvert','🟢','Tout est vert','Avoir 5 restos confiés qui roulent tous le même mois'],
  ['logo','🖌️','Signé toi','Poser ton propre logo'],
  ['tenue','👕','Tous assortis','Changer la tenue de l’équipe'],
  ['decor','🛋️','Avant, après','Refaire la déco d’un resto'],
  ['decor6','🎪','Décorateur fou','Essayer 6 décos différentes'],
  ['mascotte','🧸','Elle est vivante','Créer ta mascotte'],
  ['reseaux','🔥','Gestion de crise','Régler un dérapage de ta mascotte'],
  ['pub1','🎬','Silence, on tourne','Tourner ta première pub'],
  ['flop','🫥','Personne n’a rien vu','Sortir une pub qui fait un flop'],
  ['culte','👑','On la cite encore','Sortir une pub culte'],
  ['combos','🎯','L’œil du réalisateur','Trouver 5 combos secrets'],
  ['fritedor','🍟','La Frite d’or','Recevoir le prix de la meilleure pub'],
  ['scandale','🌶️','Mauvais buzz','Survivre à un scandale'],
  ['renegat','🪧','Merci, au revoir','Quitter une chaîne pour ta marque']
];

// ---------- Unes de journaux (ambiance) ----------
const NEWS_FLAVOR = [
  'Une étude affirme que les frites rendent heureux. Les nutritionnistes s’étranglent.',
  'McDonald’s teste un burger à la raclette en Savoie, les puristes crient au scandale.',
  'Un influenceur mange 47 tacos en live et finit aux urgences.',
  'Machines à glaces en panne : le grand mystère du fast-food français reste entier.',
  'Les Français mangent en moyenne 14 burgers par an, un record.',
  'Le smash burger, nouvelle religion des 18-25 ans.',
  'Un drive saturé bloque un rond-point pendant trois heures, la mairie s’en mêle.',
  'Les tacos XXL interdits dans une cantine : les collégiens manifestent.',
  'La sauce samouraï élue « sauce préférée des Français » pour la 4e année.',
  'Un chef étoilé ouvre un snack de kebab « gastronomique » à 24 € : ça fait débat.',
  'Burger King lance un burger noir comme le charbon. Les clients restent perplexes.',
  'Les livreurs à vélo réclament des primes pour monter les escaliers sans ascenseur.',
  'Domino’s Pizza promet la livraison en 20 minutes ou c’est gratuit. Les livreurs pleurent.',
  'Les bowls healthy cartonnent chez les cadres, les frites restent reines chez les autres.',
  'Un équipier devient millionnaire en revendant sa collection de jouets de menus enfants.',
  'Subway rebaptise ses sandwichs, personne ne voit la différence.',
  'Le poulet frit coréen débarque en France, les files d’attente aussi.',
  'Un député veut taxer la mayonnaise. Tollé général.'
];
