'use strict';
// ===================== PETITES DÉCISIONS DU MOIS =====================
// {c: condition, w: qui est concerné, x: situation, o: [[choix, indice, effets ou fonction]]} ; {p} {2} = gens de l'équipe
const rnd2 = (p, a, b) => chance(p) ? a : b;
// ---------- Quand t'es employé ----------
const JDEC = {
  wc: {x: '🚽 Les toilettes sont dans un état que la science n’explique pas. Le manager cherche un volontaire du regard.', o: [
    ['Y aller. Avec courage.', '', {a: 'Tu en ressors changé. Le manager te doit un café.', perf: 4, boss: 5, health: -1, stress: 3}],
    ['Pierre-feuille-ciseaux avec {p}', 'Une chance sur deux', x => rnd2(0.5, {a: 'Feuille bat pierre. {p} enfile les gants en silence.', rel: -1, happy: 3}, {a: 'Ciseaux. Toujours les ciseaux. Tu enfiles les gants.', rel: 4, perf: 3, stress: 3})],
    ['Devenir soudainement très occupé', '', {a: 'Tu nettoies une cuillère pendant vingt minutes.', boss: -3, stress: -1}]]},
  bus: {x: '🚌 Un car de 52 retraités se gare. Le chauffeur dit : « On a 25 minutes. »', o: [
    ['Prendre le grill et tout donner', '', {a: '52 burgers, 24 minutes. Une mamie t’applaudit.', perf: 7, stress: 6, pop: 4}],
    ['Organiser l’équipe à la chaîne', 'Il faut être respecté', x => S.job.pop > 45 ? {a: 'Tout le monde suit. On dirait un ballet, avec du gras.', perf: 9, pop: 6, skill: 1.5, boss: 4} : {a: '« Et t’es qui, toi, pour commander ? » Bon. Pas encore.', perf: -1, pop: -3}],
    ['Leur proposer le menu « spécial car »', '', {a: 'Il n’existait pas. Maintenant, si. Il cartonne.', perf: 5, boss: 3, skill: 1}]]},
  porte: {x: '🧊 Le manager est furieux : « QUI a laissé la chambre froide ouverte toute la nuit ? » C’est {p}. Tu l’as vu.', o: [
    ['« C’est moi. »', 'Tu prends pour les autres', {a: '{p} n’en revient pas. Toute l’équipe non plus.', rel: 16, pop: 9, boss: -7, mem: 'Tu t’es dénoncé à sa place'}],
    ['« Aucune idée. »', '', {a: 'Silence général. {p} te fait un petit signe de tête.', rel: 7, pop: 3, boss: -1}],
    ['Le dire discrètement au manager', '', {a: 'Le manager apprécie. Les murs ont des oreilles.', boss: 7, rel: -14, pop: -7, mem: 'Tu l’as balancé[/e] pour la chambre froide'}]]},
  pointer: {x: '⏰ {p} t’écrit : « J’ai 10 min de retard, tu peux badger pour moi ? Stp stp stp. »', o: [
    ['Badger à sa place', 'Risqué', x => rnd2(0.8, {a: 'Ni vu ni connu. Un milkshake t’attend dans ton casier.', rel: 9, happy: 2}, {a: 'La badgeuse a une caméra. Depuis hier. Avertissement.', rel: 6, boss: -9, f: () => { S.job.warn++; }})],
    ['« Cours plus vite. »', '', {a: '[Il/Elle] arrive en nage, avec deux minutes de retard. Tu [lui/lui] donnes de l’eau.', rel: 1}],
    ['Prévenir le manager gentiment', '', {a: '« Il y a un souci de bus. » C’est passé.', rel: 4, boss: 1}]]},
  caisse20: {x: '💶 Ta caisse a 20 € de trop. Personne ne s’en est rendu compte.', o: [
    ['Le signaler', '', {a: 'Une dame revient en courant : « Mes 20 € ! » Elle t’embrasse sur les deux joues.', boss: 4, rep: 1, happy: 3}],
    ['Les garder', '', x => rnd2(0.7, {a: 'Un kebab et un café. Merci, l’univers.', cash: 20, heat: 1}, {a: 'La dame revient. Avec le manager.', cash: 20, boss: -8, rep: -1})],
    ['Dans la boîte à pourboires', '', {a: 'L’équipe se paie des glaces. En face. C’est la guerre froide.', pop: 5}]]},
  ex: {x: '💔 Ton ex est dans la file. Avec quelqu’un. Et ta charlotte te donne une tête de champignon.', o: [
    ['« Bonjour, et bienvenue ! » Sourire parfait', '', {a: 'Impeccable. Tu trembles juste un peu en rendant la monnaie.', perf: 3, stress: 4, rep: 1}],
    ['Demander à {p} de prendre ta place', '', {a: '{p} sert ton ex en faisant une tête d’enterrement. Solidarité totale.', rel: 5, happy: 3}],
    ['Te cacher dans la chambre froide', '', {a: 'Dix minutes à −18 °C. Ça calme.', health: -2, happy: 1, boss: -1}]]},
  paie: {x: '🧾 Il manque trois heures sur ta fiche de paie.', o: [
    ['En parler calmement au manager', '', x => rnd2(0.7, {a: '« Ah oui, erreur de ma part. » C’est réglé.', cash: 36, boss: 1}, {a: '« On verra le mois prochain. » On ne verra pas.', boss: -2, stress: 3})],
    ['Demander à {p}, qui connaît ses droits', '', {a: 'Un mail, deux articles de loi, trois heures payées. Avec les intérêts.', cash: 40, rel: 4, boss: -3, pop: 3}],
    ['Laisser tomber', '', {a: '36 €. C’est pas rien, quand même.', happy: -3}]]},
  invendus: {x: '🥡 Fermeture. Il reste 14 burgers. Le règlement dit : poubelle. Dehors, un homme dort sous le porche.', o: [
    ['Lui apporter un sac, discrètement', '', x => rnd2(0.85, {a: '« Merci. » Un seul mot. Tu y penses encore en rentrant.', happy: 7, rep: 2, pop: 3}, {a: 'Le manager t’a vu. Il a regardé ailleurs. Longtemps.', happy: 7, boss: 2})],
    ['Partager avec l’équipe', '', {a: 'Pique-nique de minuit sur les cartons. Le meilleur repas de la semaine.', pop: 6, happy: 4}],
    ['Appliquer le règlement', '', {a: 'Tout à la poubelle. Ça te reste un peu en travers.', boss: 2, happy: -5}]]},
  allergie: {x: '🥜 « Il y a du sésame dans cette sauce ? » Tu n’es pas sûr du tout.', o: [
    ['Vérifier la fiche, quitte à faire attendre', '', {a: 'Il y en avait. Tu viens d’éviter une ambulance.', perf: 4, boss: 5, rep: 1, skill: 1.5}],
    ['Appeler {p}, qui connaît tout par cœur', '', {a: '« Sésame, moutarde, céleri. » Sans même lever la tête.', rel: 3, perf: 2}],
    ['« Je crois pas. »', 'Très mauvaise idée', x => rnd2(0.6, {a: 'La cliente change d’avis et prend une glace. Tu respires.', stress: 6}, {a: 'Gorge gonflée, pompiers, grosse frayeur. Elle va bien. Toi, moins.', stress: 14, boss: -10, perf: -8, f: () => { S.job.warn++; }})]]},
  anniv: {x: '🎈 Anniversaire : 14 enfants, 40 ballons, un gâteau dinosaure. Il faut un animateur.', o: [
    ['Enfiler le costume de frite', '', {a: 'Tu as été attaqué. Tu as aimé. Tu ne le diras à personne.', happy: 6, boss: 4, stress: 5, rep: 1}],
    ['Pousser {p} dans le costume', '', x => rnd2(0.55, {a: 'Révélation : [il/elle] est né[/e] pour ça.', rel: 5, mood: 8, pop: 3}, {a: '[Il/Elle] te regarde à travers les trous du costume. Avec haine.', rel: -7, mood: -6})],
    ['Gérer le gâteau, c’est déjà bien', '', {a: 'Le dinosaure a perdu sa tête. Personne n’a pleuré. Presque.', perf: 2}]]},
  mystere: {x: '🕵️ Un client prend des photos de son plateau et note des trucs. Client mystère ?', o: [
    ['Service cinq étoiles, l’air de rien', '', x => rnd2(0.6, {a: 'C’en était un. 19,5 sur 20. Ton prénom est dans le rapport.', perf: 8, boss: 7, rep: 1}, {a: 'C’était juste quelqu’un de très organisé. Mais ravi.', perf: 3, rep: 1})],
    ['Prévenir toute l’équipe par signes', '', {a: 'Tout le monde se redresse en même temps. Très naturel.', pop: 4, perf: 3}],
    ['Lui demander directement', '', {a: '« Je suis étudiant en photo de frites. » D’accord.', happy: 2, skill: 0.5}]]},
  canape: {x: '🛋️ La salle de pause a une chaise. Une seule. {p} propose une cagnotte pour un canapé.', o: [
    ['Mettre 25 €', '25 €', {a: 'Il est vert. Il est affreux. Il est parfait.', cash: -25, pop: 9, rel: 5, happy: 3}],
    ['En récupérer un dans la rue', '', x => rnd2(0.6, {a: 'Troisième étage sans ascenseur, mais gratuit. Vous êtes des légendes.', pop: 8, rel: 6, health: -1}, {a: 'Il y avait quelqu’un dedans. Un hérisson. Il s’appelle Dédé.', pop: 7, rel: 6, happy: 3})],
    ['« Assis, on bosse moins. »', '', {a: 'Le manager hoche la tête. L’équipe, non.', boss: 3, pop: -7}]]},
  pleure: {x: '😢 Une cliente pleure en silence à la table 9, devant des frites froides.', o: [
    ['Lui apporter une glace, sans rien dire', '', {a: 'Elle sourit. Elle te laisse un mot en partant : « Merci d’avoir vu. »', happy: 6, rep: 2, boss: -1}],
    ['T’asseoir deux minutes', '', {a: 'Son chat est mort. Vous parlez de Caramel pendant dix minutes.', happy: 4, rep: 2, perf: -1}],
    ['La laisser tranquille', '', {a: 'Peut-être que c’était ce qu’il fallait. Peut-être pas.', happy: -1}]]},
  cadeau: {x: '🎁 C’est l’anniversaire du manager. {p} propose un cadeau commun. Il y a 11 € dans l’enveloppe.', o: [
    ['Compléter avec 20 €', '20 €', {a: 'Une tasse « Manager moyen ». Il l’adore. Il l’utilise tous les jours.', cash: -20, boss: 9, pop: 3}],
    ['Tout miser sur la carte signée', '', {a: '11 € de carte et 40 messages. Il a eu quelque chose dans l’œil.', boss: 6, pop: 4}],
    ['« Il m’offre quoi, lui ? »', '', {a: 'Bonne question. Mauvais timing : il était derrière.', boss: -7, pop: 3}]]},
  vitesse: {x: '⏱️ Concours interne : le montage le plus rapide de la région. Le manager cherche un candidat.', o: [
    ['Te porter volontaire', 'Selon ton niveau au montage', x => { const v = jsk().montage + rnd(-15, 25); return v > 58 ? {a: 'Vainqueur ! 11 secondes 4. On te demande un autographe sur un cornichon.', perf: 9, rep: 3, cash: 150, boss: 7, pop: 5} : {a: 'Ta tomate s’est enfuie. Sixième. Mais quel suspense.', perf: 2, happy: 2, f: () => { jsk().montage = clamp(jsk().montage + 4); }}; }],
    ['Inscrire {p} et [le/la] coacher', '', {a: 'Troisième place ! [Il/Elle] te dédie sa médaille en chocolat.', rel: 9, mood: 10, pop: 5, skill: 1, mem: 'Tu l’as coaché[/e] pour le concours'}],
    ['Éviter son regard', '', {a: 'Tu regardes le plafond avec beaucoup d’intérêt.', boss: -1}]]},
  noel: {c: () => S.m === 11, x: '🎄 Quelqu’un doit bosser le 24 au soir. Personne ne lève la main.', o: [
    ['Lever la tienne', '', {a: 'Trois clients, une guirlande, et une prime. Étrangement, c’était doux.', cash: 120, boss: 10, pop: 10, happy: -2}],
    ['Proposer un tirage au sort', '', x => rnd2(0.7, {a: '{p} tire la courte paille. Vous lui apportez une bûche à minuit.', rel: 3, pop: 4}, {a: 'C’est tombé sur toi. Évidemment. Au moins, c’était ton idée.', cash: 80, pop: 7, happy: -4})],
    ['Laisser {p} se dévouer', '', {a: '[Il/Elle] a dit oui. Tu y as pensé toute la soirée.', rel: -3, happy: -2}]]},
  stagiaire: {x: '🎒 Un stagiaire passe la semaine avec l’équipe. Il te suit partout et note tout ce que tu dis.', o: [
    ['Lui apprendre pour de vrai', '', {a: 'À la fin, il sait tout faire. Son rapport de stage parle de toi sur trois pages.', skill: 2, rep: 1, perf: 2}],
    ['L’envoyer chercher « la clé à sauce »', 'Un classique', {a: 'Il est revenu avec une clé. Et de la sauce. Il est très fort.', pop: 5, happy: 3}],
    ['Le confier à {p}', '', {a: 'Ils ont inventé un burger à quatre étages. Il tient debout.', rel: 2, mood: 4}]]},
  camera: {x: '📹 Le manager installe des caméras « pour la sécurité ». Une est pointée sur la salle de pause.', o: [
    ['Le lui faire remarquer, poliment', '', x => rnd2(0.55, {a: '« Ah. Oui. Mauvais angle. » Elle est démontée le soir même.', pop: 10, boss: -2}, {a: '« T’as quelque chose à cacher ? » Ambiance.', pop: 6, boss: -7})],
    ['Lui faire coucou tous les matins', '', {a: 'Un jour, elle t’a répondu par le haut-parleur. Personne n’était prêt.', pop: 5, happy: 3}],
    ['Ne rien dire', '', {a: 'Tout le monde mange désormais dans l’escalier.', pop: -2}]]},
  carton: {x: '📦 Livraison à 6 h du matin. 80 cartons, un seul diable, et il a une roue voilée.', o: [
    ['Attaquer sans réfléchir', '', {a: 'Fini à 7 h 10. Ton dos t’envoie une facture.', perf: 5, health: -3, boss: 4}],
    ['Réparer la roue d’abord', '', {a: 'Un morceau de carton et du scotch : il roule mieux que neuf.', skill: 2, perf: 3}],
    ['Réveiller {p} pour t’aider', '', {a: '[Il/Elle] arrive en pantoufles. Vous n’en reparlerez jamais.', rel: 2, pop: 1, happy: 2}]]},
  froid: {c: () => [11, 0, 1].includes(S.m), x: '🥶 Le chauffage est mort. En salle, un client garde ses gants pour manger.', o: [
    ['Bricoler une solution', '', x => rnd2(0.5 + S.skill / 250, {a: 'Il redémarre dans un bruit de dragon. Applaudissements.', perf: 5, boss: 6, rep: 1}, {a: 'Il redémarre… en mode clim. Oups.', perf: -2, pop: 3})],
    ['Offrir des cafés à tout le monde', '', {a: 'Les clients se parlent entre eux. On dirait un refuge de montagne.', rep: 2, boss: -1, happy: 3}],
    ['Rester près du grill', '', {a: 'Vous êtes neuf autour du grill. C’est un poste pour un.', pop: 4, health: 1}]]},
  bruler: {x: '🔥 {p} s’est brûlé[/e] la main et veut continuer « parce que c’est le rush ».', o: [
    ['[Le/La] forcer à passer la main sous l’eau, et prendre son poste', '', {a: 'Quinze minutes sous l’eau froide. [Il/Elle] râle, puis te remercie.', rel: 11, stress: 4, perf: 3, mem: 'Tu t’es occupé de sa brûlure'}],
    ['Appeler le manager', '', {a: 'Trousse de secours, déclaration, tout est fait dans les règles.', boss: 3, rel: 3}],
    ['« T’es costaud[/e], ça va passer. »', '', {a: 'Ça n’est pas passé. Trois jours d’arrêt.', rel: -9, mood: -9, nrj: -20}]]},
  chanteur: {x: '🎤 Le client du drive commande en chantant. Entièrement. En rimes.', o: [
    ['Répondre en chantant', '', {a: 'Un duo est né. La file entière klaxonne en rythme.', happy: 6, pop: 6, rep: 1}],
    ['Répéter la commande normalement', '', {a: '« Tu manques de poésie. » Il a raison.', perf: 2}],
    ['Passer le casque à {p}', '', {a: '[Il/Elle] fait la deuxième voix. Personne ne savait qu’[il/elle] chantait.', rel: 4, mood: 7}]]},
  ragot: {x: '👂 {p} te souffle : « {2} a dit que tu bossais uniquement quand le manager regarde. »', o: [
    ['Aller voir {2} directement', '', x => rnd2(0.6, {a: '« J’ai jamais dit ça ! » C’était un malentendu. Vous buvez un café.', pop: 3, f: () => { if (x.p2) E(x.p2, {rel: 7}); }}, {a: '« Et c’est faux ? » Aïe. Au moins, c’est dit.', f: () => { if (x.p2) E(x.p2, {rel: -5}); }, stress: 3})],
    ['Bosser deux fois plus, sans un mot', '', {a: 'Le vendredi, plus personne n’ose rien dire.', perf: 7, stress: 5, pop: 2}],
    ['Lancer une contre-rumeur', 'Pas glorieux', {a: 'Il paraît maintenant que {2} parle à la friteuse.', pop: -3, happy: 3, f: () => {}, rel: 1}]]},
  test: {x: '🧪 Le siège teste un nouveau produit : le « wrap surprise ». Personne ne sait ce qu’il y a dedans. Le siège non plus.', o: [
    ['Goûter et donner un avis honnête', '', {a: '« Ça goûte le regret. » Le siège te remercie pour ta franchise.', skill: 1, rep: 1, health: -1}],
    ['Écrire « délicieux » sur la fiche', '', {a: 'Il sort le mois prochain. C’est ta faute.', boss: 3, happy: -2}],
    ['Le faire goûter à {p}', '', x => rnd2(0.5, {a: '« C’est… bon ?! » Le mystère s’épaissit.', rel: 2, mood: 3}, {a: '[Il/Elle] ne t’adresse plus la parole jusqu’à mardi.', rel: -5})]]},
  pourb: {x: '🪙 Un groupe de touristes laisse 60 € de pourboire sur ta table. {p} avait servi les boissons.', o: [
    ['Partager moitié-moitié', '', {a: 'Un check. 30 € chacun. C’est comme ça qu’on construit une équipe.', cash: 30, rel: 9, pop: 3}],
    ['Tout garder', '', {a: '{p} a vu. {p} n’a rien dit. C’est pire.', cash: 60, rel: -10}],
    ['Tout [lui/lui] donner', '', {a: '[Il/Elle] avait justement un trou dans ses chaussures.', rel: 14, mood: 10, happy: 4, mem: 'Tu lui as laissé tout le pourboire'}]]},
  grillepain: {x: '🍞 Le toaster crache les pains à deux mètres de hauteur. {p} a déjà trois points au jeu du bun-basket.', o: [
    ['Jouer aussi', '', {a: '7 à 5. Le manager entre. Il prend un bun. Il marque. Silence. Ovation.', pop: 8, happy: 6, boss: 2}],
    ['Le débrancher et le réparer', '', {a: 'Un ressort coincé. Fin du sport, retour du service.', skill: 1.5, perf: 4, pop: -2}],
    ['Prévenir la maintenance', '', {a: '« On passe jeudi. » On n’a pas précisé quel jeudi.', perf: 1}]]},
  insulte: {x: '🤬 Un client hurle sur {p} pour une paille manquante. {p} a les yeux qui brillent.', o: [
    ['T’interposer calmement', '', {a: '« Monsieur, voici une paille. Et la sortie. » Il prend la paille. Et la sortie.', rel: 13, pop: 7, boss: -1, rep: 1, mem: 'Tu t’es interposé quand un client lui hurlait dessus'}],
    ['Appeler le manager', '', {a: 'Le manager gère. {p} respire.', rel: 5, boss: 1}],
    ['Apporter une paille et un sourire', '', {a: 'Le client se calme. {p} t’en veut un peu.', rel: -1, perf: 2}]]},
  heures: {x: '🌙 {p} te propose un échange : tes trois matins contre ses trois fermetures.', o: [
    ['Accepter', '', {a: 'Tu découvres le resto à 1 h du matin. Il est presque beau.', rel: 6, stress: 2, happy: 1, pop: 2}],
    ['Négocier : deux contre deux', '', {a: 'Vendu. Vous signez sur un ticket de caisse.', rel: 4, skill: 0.5}],
    ['Refuser', '', {a: '« Je comprends. » Le ton dit le contraire.', rel: -3}]]},
  radio: {x: '📻 Une radio locale tourne une chronique dans le resto. L’animateur te tend le micro : « Le secret d’une bonne frite ? »', o: [
    ['« L’amour. Et 180 degrés. »', '', {a: 'La phrase passe en boucle toute la semaine.', rep: 3, boss: 4, happy: 4}],
    ['« Je peux pas, c’est confidentiel. »', '', {a: 'Mystère total. L’audience explose.', rep: 2, boss: 3}],
    ['Passer le micro à {p}', '', {a: '[Il/Elle] parle onze minutes. L’animateur a dû couper le générateur.', rel: 5, mood: 9, rep: 1}]]},
  seul: {x: '🚪 Le manager est parti plus tôt. « Tu fermes. T’as les clés. » Tu n’as jamais fermé seul.', o: [
    ['Suivre la fiche, point par point', '', {a: 'Tout est nickel. Tu as vérifié la porte onze fois.', skill: 2.5, perf: 5, boss: 6, stress: 4}],
    ['Fermer avec {p}', '', {a: 'À deux, c’est plus rapide. Et moins flippant.', rel: 6, perf: 3, boss: 3}],
    ['Faire ça vite', '', x => rnd2(0.6, {a: 'Dehors à 23 h 40. Champion.', stress: -2}, {a: 'Le frigo est resté ouvert. 40 kg de steaks à la poubelle.', boss: -11, perf: -7})]]}
};
// ---------- Quand t'as un resto ----------
const RDEC = {
  retard: {w: T => T.filter(p => !(p.fl.calm > S.t)).sort((a, b) => (a.trait === 'pause' ? -1 : 0) - (b.trait === 'pause' ? -1 : 0))[0], x: '⏰ {p} arrive avec 25 minutes de retard. Pour la troisième fois. « Le réveil a sonné, mais en silencieux. »', o: [
    ['L’écouter vraiment', '', {a: 'Il y avait autre chose derrière. Vous en parlez. Ça va s’arranger.', rel: 6, mood: 4, fl: {calm: 1e9}, f: p => { p.fl.calm = S.t + 5; }}],
    ['Recadrer, une bonne fois', '', {a: '« Compris. » Le lendemain, [il/elle] est là dix minutes en avance.', rel: -3, mood: -3, mor: 1, f: p => { p.fl.calm = S.t + 5; }}],
    ['Laisser passer', '', {a: 'L’équipe a remarqué. Et a noté l’heure.', mor: -3, f: p => { p.fl.fault = 1; }}]]},
  clash: {two: 1, x: '🥊 {p} et {2} ne se parlent plus. Raison officielle : le sel. Raison réelle : personne ne sait.', o: [
    ['Les enfermer dix minutes dans la réserve', 'Quitte ou double', x => rnd2(0.6, {a: 'Ils ressortent en riant, avec du sel dans les cheveux. On ne posera pas de questions.', mood: 6, mor: 3, f: p => { if (x.p2) { setBond(p, x.p2, 45); E(x.p2, {mood: 6}); } }}, {a: 'Il y a eu un bruit. Puis un autre. Puis une plainte.', mood: -7, mor: -3, f: p => { if (x.p2) setBond(p, x.p2, -30); }})],
    ['Écouter les deux, chacun son tour', '', {a: 'C’était à propos d’un anniversaire oublié. Il y a deux ans.', rel: 4, mood: 3, f: p => { if (x_(p)) setBond(p, x_(p), 24); }}],
    ['Les séparer au planning', '', {a: 'Le calme revient. Le sel aussi.', f: p => { if (x_(p)) setBond(p, x_(p), 6); }, mor: 1}]]},
  conges: {two: 1, x: '🏝️ {p} et {2} veulent la même semaine de congés. Le planning n’en supporte qu’une.', o: [
    ['Priorité à {p}, demandé en premier', '', {a: 'Logique. {2} boude deux jours.', rel: 7, mood: 8, f: p => { if (x_(p)) { E(x_(p), {rel: -4, mood: -6}); setBond(p, x_(p), -8); } }}],
    ['Donner la semaine aux deux', 'Service tendu', {a: 'Tu as pris leur place à la plonge. Ils t’ont envoyé une carte postale.', rel: 9, mood: 11, stress: 7, dem: -0.03, f: p => { if (x_(p)) E(x_(p), {rel: 9, mood: 11}); }}],
    ['Tirage au sort', '', {a: 'Une paille courte, une paille longue. Personne ne discute une paille.', rel: 2, mor: 1}]]},
  nuggets: {c: T => T.some(p => p.trait === 'gratteur'), w: T => T.find(p => p.trait === 'gratteur'), x: '🍗 L’inventaire est formel : il manque 212 nuggets ce mois-ci. {p} a de la panure sur le menton.', o: [
    ['Instaurer un repas gratuit par service', 'Un petit coût, une équipe nourrie', {a: 'Les nuggets ne disparaissent plus. Bizarre, hein.', mor: 6, mood: 8, co: -220, rel: 5}],
    ['Compter les nuggets devant tout le monde', '', {a: '« 1… 2… 3… » {p} transpire dès le numéro 7.', mood: -5, rel: -4, co: 80}],
    ['Fermer les yeux', '', {a: '212, c’est aussi un record à battre.', co: -120, mood: 3, f: p => { p.fl.fault = 1; }}]]},
  sauve: {x: '🚑 Un client s’étouffe. {p} saute par-dessus le comptoir et fait le bon geste. Le client respire.', o: [
    ['Prime de héros : 300 €', '300 €', {a: 'La salle applaudit debout. [Il/Elle] signe des serviettes.', co: -300, mood: 18, rel: 9, loyal: 12, mor: 5, rep: 2, mem: 'Tu as récompensé son geste héroïque'}],
    ['Former toute l’équipe aux premiers secours', '450 €', {a: 'Un mannequin en plastique est désormais votre collègue le plus calme.', co: -450, mor: 5, mood: 9, rep: 2, R: 0.03}],
    ['« Bon réflexe. »', '', {a: '« … C’est tout ? » C’était tout.', mood: -7, rel: -5}]]},
  cheveux: {x: '💙 {p} arrive avec les cheveux bleu électrique. Deux clients ont déjà pris une photo.', o: [
    ['« J’adore. »', '', {a: 'Le lendemain, trois autres ont les cheveux verts. Tu l’as cherché.', mood: 9, rel: 6, mor: 4, dem: 0.02}],
    ['« Sous la charlotte, et on n’en parle plus. »', '', {a: 'Règle claire. Personne ne râle.', rel: 0, R: 0.01}],
    ['« Tu reviens avec une couleur normale. »', '', {a: '« Normale comme quoi ? Comme tes idées ? » Ouch.', mood: -10, rel: -9}]]},
  gants: {x: '🧤 {p} s’est brûlé[/e] pour la deuxième fois. Les gants datent de l’ouverture.', o: [
    ['Équiper tout le monde à neuf', '260 €', {a: 'Des gants, des manchettes, un vrai kit. Tout le monde se sent considéré.', co: -260, mor: 6, rel: 6, mood: 5}],
    ['Une paire pour {p}', '35 €', {a: 'Les autres regardent les gants de {p} avec envie.', co: -35, rel: 4}],
    ['« Fais plus attention. »', '', {a: 'Mauvaise réponse. Très mauvaise réponse.', rel: -9, mood: -9, mor: -5}]]},
  meuble: {x: '📐 {p} a dessiné un nouveau plan de cuisine sur un carton. « On gagnerait huit pas par commande. »', o: [
    ['Tester pendant une nuit', '', x => rnd2(0.65, {a: 'Huit pas, montre en main. Le carton est encadré.', rel: 8, mood: 11, dem: 0.03, mor: 3, up: {montage: 3}, mem: 'Tu as appliqué son plan de cuisine'}, {a: 'La friteuse bloque la porte. Retour à la case départ, avec le sourire.', rel: 5, mood: 3})],
    ['« Garde-le, on verra. »', '', {a: 'Le carton finit sous un pied de table.', mood: -5, rel: -3}]]},
  huile: {x: '🛢️ L’huile a une couleur… intéressante. La changer maintenant ou tenir encore une semaine ?', o: [
    ['Changer tout de suite', '180 €', {a: 'Les frites chantent à nouveau.', co: -180, R: 0.03, clean: 2}],
    ['La filtrer', '', {a: 'Compromis honnête. {p} tient l’entonnoir comme un trophée.', clean: 1}],
    ['Tenir encore', '', {a: 'Les frites ont maintenant du caractère. Trop.', co: 60, R: -0.05}]]},
  truffe: {c: (T, u) => u.br === 'own', x: '🍄 Un fournisseur te laisse 5 kg d’échantillon de mayo à la truffe. « Gratuit. La première fois. »', o: [
    ['Burger truffe en édition limitée', '', {a: 'Rupture en quatre jours. Une dame en a mangé trois.', dem: 0.08, N: 0.6}],
    ['Repas du personnel de luxe', '', {a: 'L’équipe mange comme des rois. Sur des cagettes.', mor: 7}],
    ['La revendre à un restaurateur chic', '', {a: '« D’où vous la tenez ? » D’un monsieur très bronzé.', co: 260, heat: 1}]]},
  tomates: {x: '🍅 Erreur de livraison : 60 kg de tomates en trop. Elles mûrissent à vue d’œil.', o: [
    ['Inventer un gaspacho du jour', '', x => rnd2(0.65, {a: 'Le quartier en redemande. Le gaspacho reste jusqu’à dimanche.', dem: 0.04, co: 90}, {a: 'Personne ne veut de soupe froide avec un burger. Qui l’eût cru.', co: -40})],
    ['Les donner à une association', '', {a: 'Un camion passe. Des sourires aussi.', rep: 2, f: () => {}, mor: 2}],
    ['Bataille de tomates après la fermeture', 'Il faudra nettoyer', {a: 'Vous êtes rouges, épuisés et heureux. {p} a gagné.', mor: 9, mood: 6, rel: 4, clean: -8}]]},
  frigonuit: {x: '🌡️ 3 h 12. L’alarme du frigo t’appelle. Oui, le frigo t’appelle.', o: [
    ['Y aller en pyjama', '', {a: 'Un joint décollé. Tu sauves le stock. Un voisin a vu ton pyjama à canards.', stress: 5, co: 0, rep: 1}],
    ['Appeler {p}, qui habite à côté', '', {a: '[Il/Elle] règle ça en dix minutes. Tu lui dois une vie.', rel: -2, nrj: -8, loyal: 3}],
    ['Remettre le réveil', '', {a: 'Le matin, le frigo est à 14 degrés. Et toi à 180.', co: -900, stress: 4}]]},
  demande: {x: '💍 Un client veut faire sa demande en mariage ici. Entre la caisse et la machine à sodas.', o: [
    ['Bougies, violon, baisse des lumières', '90 €', {a: 'Elle a dit OUI. Toute la salle pleure. La vidéo tourne partout.', co: -90, dem: 0.09, R: 0.04, mor: 4, rep: 2}],
    ['Cacher la bague dans un burger', 'Risqué', x => rnd2(0.6, {a: 'Elle a dit oui. Après avoir failli l’avaler.', dem: 0.06, rep: 2, happy: 4}, {a: 'Le mauvais client a reçu le burger. Il a dit oui aussi.', dem: 0.04, happy: 5})],
    ['« C’est un resto, ici. »', '', {a: 'Il la fait en face. Tout le monde est allé voir.', dem: -0.02, R: -0.02}]]},
  blog: {x: '📝 Table 4, une femme prend des notes, photographie son burger sous sept angles et sent sa serviette.', o: [
    ['Aller lui parler, naturellement', '', x => rnd2(0.55, {a: 'Critique culinaire. Elle a aimé la conversation, et surtout les frites.', R: 0.06, dem: 0.06, rep: 1}, {a: '« Je préfère rester anonyme. » Trop tard.', R: -0.02})],
    ['Prévenir la cuisine, sans rien changer d’autre', '', {a: 'Elle repart en laissant l’assiette vide. L’article s’appelle « Une bonne surprise ».', R: 0.05, dem: 0.04}],
    ['Lui offrir tout le menu', '', {a: '« On n’achète pas mon avis. » Mais elle a repris des frites.', co: -40, R: 0.01}]]},
  rembourse: {x: '🍽️ Un client a tout mangé, léché l’assiette, et demande un remboursement : « C’était pas bon. »', o: [
    ['Lui offrir un café et un sourire', '', {a: 'Il revient la semaine suivante. Il lèche encore l’assiette.', co: -2, R: 0.01}],
    ['Rembourser', '14 €', {a: 'Ses six amis arrivent le lendemain. Même méthode.', co: -98, R: 0.01}],
    ['« L’assiette dit le contraire. »', '', x => rnd2(0.6, {a: 'La salle rit. Lui aussi, finalement.', mor: 3, happy: 3}, {a: 'Avis 1 étoile. Avec une photo de l’assiette. Vide.', R: -0.04})]]},
  privat: {x: '🎉 Une entreprise veut privatiser le resto un mardi soir, pour 40 personnes.', o: [
    ['Accepter, menu spécial', '', {a: 'Ils ont dansé sur les tables. Le patron a payé les tables.', co: 1400, stress: 4, clean: -4, mor: 1}],
    ['Accepter, mais plus cher', '', x => rnd2(0.55, {a: '« Pas de problème. » Tu aurais dû demander encore plus.', co: 2100, stress: 4, clean: -4}, {a: 'Ils vont en face. Le mardi est très calme.', co: 0})],
    ['Refuser pour les habitués', '', {a: 'Les habitués l’apprennent. Ils te regardent autrement.', R: 0.03, rep: 1, f: (p, u) => { for (const r of (u.rs && u.rs.regs) || []) r.rel = clamp(r.rel + 4); }}]]},
  sansabri: {c: () => [10, 11, 0, 1].includes(S.m), x: '🧣 Un sans-abri entre se réchauffer. Il s’assoit près du radiateur et ne demande rien.', o: [
    ['Lui servir un menu complet', '', {a: 'Il s’appelle Marcel. Il connaît toutes les étoiles par leur nom.', happy: 7, rep: 2, mor: 4, co: -8}],
    ['Le laisser au chaud', '', {a: '{p} [lui/lui] glisse un café. Tu n’as rien vu. Tu as tout vu.', mor: 3, happy: 3, rel: 2}],
    ['Lui demander de partir', '', {a: 'Il part. {p} ne te parle plus de la journée.', mor: -7, rel: -8, happy: -5}]]},
  bague: {x: '💎 Une cliente a perdu son alliance. Probablement dans les poubelles. Il y en a onze.', o: [
    ['Fouiller toi-même', '', x => rnd2(0.7, {a: 'Sac n° 9, sous une salade. Elle te serre dans ses bras malgré l’odeur.', rep: 3, R: 0.04, happy: 5, mor: 4}, {a: 'Rien. Elle était dans sa poche. Depuis le début.', happy: 1, rep: 1, mor: 3})],
    ['Prendre son numéro', '', {a: 'Tu la retrouves en balayant le soir. Elle pleure au téléphone.', rep: 1, R: 0.02}]]},
  etudiants: {c: (T, u) => u.loc === 'etud' || u.loc === 'centre', x: '📚 Six étudiants occupent deux tables depuis cinq heures. Ils ont commandé un café. Pour six.', o: [
    ['Lancer le « Menu Partiel » à 6 €', '', {a: 'Ils commandent. Leurs amis aussi. Leur promo aussi.', dem: 0.06, co: -40, f: (p, u) => { if (u.rs) u.rs.hood.lycee = clamp(u.rs.hood.lycee + 10); }}],
    ['Couper le Wi-Fi', '', {a: 'Ils ont pleuré, puis ils sont partis. Avec le café.', dem: 0.01, R: -0.03}],
    ['Les laisser réviser', '', {a: 'Ils ont tous eu leur année. Il y a une dédicace dans un mémoire.', rep: 1, R: 0.02, f: (p, u) => { if (u.rs) u.rs.hood.lycee = clamp(u.rs.hood.lycee + 6); }}]]},
  fresque: {x: '🎨 Un artiste du quartier propose de peindre ton mur. « Un burger cosmique. Trois mètres de haut. »', o: [
    ['Carte blanche', '500 €', x => rnd2(0.7, {a: 'C’est démentiel. Les gens font un détour pour la photo.', co: -500, dem: 0.09, R: 0.03, rep: 2}, {a: 'Le burger cosmique ressemble beaucoup à un derrière. Mais les gens viennent quand même.', co: -500, dem: 0.05, happy: 3})],
    ['Peinture contre repas', '', {a: 'Il peint lentement. Il mange vite.', co: -200, dem: 0.05}],
    ['Non merci', '', {a: 'Il peint le mur d’en face.', dem: -0.01}]]},
  glisse: {x: '⚠️ Un client glisse sur le sol mouillé. Le panneau était… dans la réserve.', o: [
    ['T’en occuper en personne', '80 €', {a: 'Glace, taxi, excuses. Il a juste un bleu, et une carte de fidélité à vie.', co: -80, R: 0.01, rep: 1}],
    ['Appeler ton assurance', '', {a: 'Dossier ouvert. Musique d’attente : quatre saisons. Toutes.', co: -30, stress: 3}],
    ['« Fallait regarder. »', '', x => rnd2(0.4, {a: 'Il s’en va en boitant. Très fort.', R: -0.05}, {a: 'Son frère est avocat. Bien sûr.', co: -2200, R: -0.06, rep: -2})]]},
  promo20: {c: (T, u) => u.delivery, x: '🛵 L’appli de livraison propose une promo −20 %, à tes frais, contre la première place dans la liste.', o: [
    ['Accepter', '', {a: 'Les sonneries ne s’arrêtent plus. La marge, elle, souffle un peu.', dem: 0.09, co: -500}],
    ['Négocier −10 %', '', x => rnd2(0.5, {a: '« Bon, d’accord. » Deuxième place, bonne marge.', dem: 0.07, co: -200}, {a: '« C’est à prendre ou à laisser. » Tu laisses.', dem: 0})],
    ['Refuser', '', {a: 'Tu es page 4. Entre un pressing et un fleuriste.', dem: -0.02}]]},
  tpe: {x: '💳 Le terminal de paiement est en panne en plein service. 30 personnes, zéro monnaie.', o: [
    ['« Vous paierez demain ! »', 'Faire confiance', x => rnd2(0.75, {a: '27 sur 30 sont revenus payer. Les 3 autres ont mauvaise conscience.', co: -45, R: 0.05, rep: 2}, {a: '14 sont revenus. L’humanité, c’est moyen.', co: -230, R: 0.04})],
    ['Envoyer {p} chercher un terminal en courant', '', {a: '[Il/Elle] revient en 8 minutes, trempé[/e], avec deux terminaux.', rel: -1, nrj: -12, mor: 2}],
    ['Fermer deux heures', '', {a: 'La pancarte « DE RETOUR BIENTÔT » n’a convaincu personne.', dem: -0.06}]]},
  gaspi: {x: '♻️ Une appli anti-gaspi veut vendre tes invendus à petit prix chaque soir.', o: [
    ['S’inscrire', '', {a: 'Des paniers à 4 €, des nouveaux visages, et des poubelles légères.', co: 180, rep: 2, dem: 0.03}],
    ['Tout donner à une association', '', {a: 'Le camion passe à 23 h. Le bénévole connaît tous les prénoms.', rep: 3, mor: 3}],
    ['Rien changer', '', {a: 'Les poubelles sont pleines. Les pigeons aussi.', clean: -2}]]},
  sacem: {x: '🎵 Tu reçois une facture pour la musique du resto. Personne ne t’avait dit que ça existait.', o: [
    ['Payer', '240 €', {a: 'La musique continue. En toute légalité.', co: -240}],
    ['Couper la musique', '', {a: 'On entend les gens mâcher. TOUS les gens.', R: -0.05, mor: -3}],
    ['Musique live : {p} à la guitare', '', x => rnd2(0.5, {a: 'C’était beau. Trois clients ont chanté.', mood: 9, dem: 0.04, rel: 5}, {a: 'Il lui manquait deux cordes. Et le sens du rythme.', mood: 2, dem: -0.02, happy: 2})]]},
  coupure: {x: '🔌 Coupure de courant à 20 h, salle pleine. On n’entend plus que les respirations.', o: [
    ['Bougies et salades', '', {a: 'Dîner aux chandelles dans un fast-food. Deux couples se sont formés.', dem: 0.05, R: 0.05, happy: 3}],
    ['Barbecue sur le parking', '', x => rnd2(0.7, {a: 'La meilleure soirée de l’année. Même les pompiers sont restés.', dem: 0.09, R: 0.04, mor: 6}, {a: 'Il s’est mis à pleuvoir. Évidemment.', co: -150, mor: 3})],
    ['Tout rembourser et fermer', '', {a: 'Raisonnable. Triste. Raisonnable.', co: -380}]]},
  chaises: {x: '🪑 Quatre chaises de ta terrasse ont disparu dans la nuit.', o: [
    ['En racheter et les attacher', '320 €', {a: 'Une chaîne, un cadenas, une chaise triste.', co: -320}],
    ['Suivre {p}, qui a « une piste »', '', x => rnd2(0.55, {a: 'Elles étaient dans le salon d’un voisin. Il vous a offert l’apéro dessus.', rel: 6, happy: 4, mood: 5}, {a: 'La piste menait à un chien. Il ne savait rien.', rel: 4, happy: 2})],
    ['Des palettes à la place', '', {a: 'C’est « industriel chic ». Deux magazines l’ont dit.', dem: 0.03, R: 0.01}]]},
  tournage: {x: '🎬 Une équipe veut tourner une pub pour des chaussettes dans ton resto. Deux jours.', o: [
    ['Dire oui', '', {a: 'Ton resto passe à la télé. Derrière une chaussette, mais quand même.', co: 1800, dem: -0.03, N: 0.5, mor: 3}],
    ['Oui, si ton logo est visible', '', x => rnd2(0.5, {a: 'Le logo est net, la chaussette est floue. Victoire.', co: 1200, N: 1.5, dem: 0.04}, {a: 'Ils ont trouvé un autre resto. Avec un plus beau carrelage.', co: 0})],
    ['Non', '', {a: 'Le monde ne saura jamais.', co: 0}]]},
  travaux: {x: '🚧 La rue est en travaux pour un mois. Ton entrée est derrière un tas de sable.', o: [
    ['Nourrir les ouvriers', '150 €', {a: 'Ils ont déplacé le tas de sable. Devant chez le concurrent.', co: -150, dem: 0.05, happy: 4}],
    ['Grande banderole « ON EST LÀ »', '120 €', {a: 'On la voit depuis l’autoroute.', co: -120, dem: 0.01}],
    ['Attendre que ça passe', '', {a: 'Tu as appris le prénom de la pelleteuse.', dem: -0.08}]]},
  neige: {c: () => [11, 0, 1].includes(S.m), x: '❄️ Trente centimètres de neige. Seule la moitié de l’équipe a pu venir.', o: [
    ['Ouvrir quand même, soupe offerte', '60 €', {a: 'Les naufragés de la route s’en souviendront toute leur vie.', co: -60, rep: 2, R: 0.05, dem: 0.03, nrj: -6}],
    ['Fermer et faire un bonhomme de neige', '', {a: 'Il a un tablier et un badge. Il s’appelle Givré.', mor: 9, dem: -0.05, mood: 7}],
    ['Livrer en luge', 'Insensé', x => rnd2(0.55, {a: '11 livraisons, 2 chutes, 1 article dans le journal.', dem: 0.07, rep: 2, happy: 5}, {a: 'La luge est repartie sans vous. Avec les burgers.', co: -90, happy: 3})]]},
  canicule: {c: () => [5, 6, 7].includes(S.m), x: '🥵 41 degrés en cuisine. {p} a posé un sac de glaçons sur sa tête.', o: [
    ['Installer une vraie clim en cuisine', '1 900 €', {a: '22 degrés. L’équipe a applaudi le boîtier.', co: -1900, mor: 10, mood: 10, f: (p, u) => { u.clim = 1; }}],
    ['Pauses doublées et glaces à volonté', '110 €', {a: 'La productivité fond un peu, le moral remonte beaucoup.', co: -110, mor: 6, dem: -0.02}],
    ['« L’hiver, vous serez contents. »', '', {a: 'Deux malaises. Un regard. Tu as compris.', mor: -9, mood: -10, rel: -6}]]},
  commande200: {x: '📞 « Allô ? 200 menus pour midi. Aujourd’hui. C’est possible ? » Il est 9 h 40.', o: [
    ['« Évidemment. »', 'Toute l’équipe va le sentir passer', x => { const v = x.u.morale + rnd(-20, 25); return v > 52 ? {a: '200 menus à 11 h 58. {p} s’est allongé[/e] sur le carrelage, heureu[x/se].', co: 1500, mor: 4, mood: 4, nrj: -18, rep: 2} : {a: '163 menus. Et 37 excuses.', co: 700, mor: -5, nrj: -18, R: -0.02}; }],
    ['« 100, et je les fais parfaits. »', '', {a: 'Ils prennent les 100. Et ton numéro.', co: 850, nrj: -7, R: 0.02}],
    ['Refuser', '', {a: 'Tu passeras ta journée à y penser.', stress: -1}]]},
  faux50: {x: '💶 {p} a encaissé un faux billet de 50. Il est si mal imité que le monsieur dessus sourit.', o: [
    ['Afficher le billet au mur', '', {a: '« Notre premier autographe. » Tout le monde a appris à vérifier.', co: -50, mor: 4, mood: 4}],
    ['Le retenir sur sa paie', '', {a: 'C’est interdit. Et c’est moche.', rel: -13, mood: -11, mor: -6}],
    ['Le redonner en monnaie', 'Illégal', x => rnd2(0.6, {a: 'Il circule encore. Il sourit toujours.', heat: 6}, {a: 'Tu l’as rendu à un policier. En civil.', heat: 16, co: -400, rep: -2})]]},
  carnet: {x: '🕴️ Un homme en costume regarde sous les tables et note des choses. Inspecteur ?', o: [
    ['Grand ménage silencieux', '', {a: 'Il cherchait son stylo. Mais le resto brille.', clean: 8, nrj: -4}],
    ['L’accueillir comme un roi', '', x => rnd2(0.35, {a: 'C’était bien un inspecteur. En repos. Il a adoré.', R: 0.03, clean: 2, rep: 1}, {a: 'Il vend des tables. Il en a vendu une à {p}.', happy: 3})],
    ['Continuer comme si de rien n’était', '', {a: 'Il est parti. Tu ne sauras jamais.', stress: 3}]]},
  photo: {x: '🖼️ En repeignant, tu trouves une vieille photo : ce local était une salle de bal en 1954.', o: [
    ['L’accrocher et organiser un bal', '180 €', {a: 'Un couple de 86 ans a dansé. Ils s’étaient rencontrés ici.', co: -180, dem: 0.07, R: 0.05, rep: 2, happy: 6}],
    ['La confier au musée de la ville', '', {a: 'Une petite plaque porte maintenant ton nom.', rep: 3}],
    ['La ranger', '', {a: 'Elle dort dans un tiroir, avec les factures.', happy: -1}]]},
  pigeons: {x: '🐦 Une bande de pigeons a pris le contrôle de la terrasse. Leur chef boite. Il est redoutable.', o: [
    ['Embaucher un fauconnier', '220 €', {a: 'Un faucon nommé Gérald. Les pigeons ont signé la reddition.', co: -220, dem: 0.04, clean: 3, happy: 3}],
    ['Négocier avec le chef', '', x => rnd2(0.4, {a: 'Un coin à eux, des miettes, la paix. Tu es diplomate.', clean: 1, happy: 4}, {a: 'Il a mangé ton stylo.', clean: -2, happy: 2})],
    ['Laisser faire', '', {a: 'Ils ont désormais une table réservée.', clean: -4, R: -0.03}]]},
  cles: {x: '🔑 Quelqu’un a oublié de fermer à clé hier soir. Rien n’a disparu. Il y a même un mot : « Fermez mieux. Bises. »', o: [
    ['Changer la procédure de fermeture', '', {a: 'Une check-list plastifiée. {p} l’embrasse chaque soir.', mor: 1, clean: 2}],
    ['Mener l’enquête', '', {a: 'C’était toi. Tu refermes l’enquête très vite.', happy: 2, stress: 2}],
    ['Installer une alarme', '450 €', {a: 'Elle sonne quand on éternue. Mais on est en sécurité.', co: -450, stress: -3}]]},
  allergene: {x: '🥜 Une cliente a une réaction allergique. {p} lui avait dit : « Sans noix, promis. »', o: [
    ['Pompiers, présence, prise en charge totale', '600 €', {a: 'Elle va bien. Elle a écrit que ton sang-froid l’avait sauvée.', co: -600, R: 0.02, rep: 1, stress: 6}],
    ['Refaire toutes les fiches allergènes', '', {a: 'Une semaine de travail. Plus jamais ça.', nrj: -6, clean: 2, mor: 1, R: 0.02}],
    ['Rejeter la faute sur {p}', '', {a: '[Il/Elle] s’effondre. L’équipe te regarde de travers.', rel: -18, mood: -18, mor: -8, mem: 'Tu l’as accusé[/e] devant une cliente'}]]},
  serveurauto: {x: '🤖 Un commercial te laisse un robot-serveur à l’essai. Il dit « Bon appétit » en coréen.', o: [
    ['Le garder un mois', '', x => rnd2(0.6, {a: 'Les clients l’adorent. {p} lui a mis une moustache.', dem: 0.07, mor: 2, rep: 1}, {a: 'Il a servi le même client onze fois. Puis il est sorti dans la rue. On le cherche.', co: -300, happy: 4})],
    ['« Mon équipe est meilleure. »', '', {a: 'Dit devant tout le monde. Effet immédiat.', mor: 8, mood: 6}]]},
  voisin: {x: '👵 La voisine du dessus descend : « Vos frites sentent jusque dans mes rideaux. »', o: [
    ['Lui offrir un menu et du lavage de rideaux', '45 €', {a: 'Elle revient tous les jeudis. Avec ses rideaux propres.', co: -45, f: (p, u) => { if (u.rs) u.rs.hood.voisins = clamp(u.rs.hood.voisins + 12); }, R: 0.01}],
    ['Vérifier la hotte', '190 €', {a: 'Le filtre était un fossile. Merci, madame.', co: -190, clean: 4, f: (p, u) => { if (u.rs) u.rs.hood.voisins = clamp(u.rs.hood.voisins + 7); }}],
    ['« Bienvenue en ville. »', '', {a: 'Elle connaît le maire. Elle connaît TOUT LE MONDE.', f: (p, u) => { if (u.rs) { u.rs.hood.voisins = clamp(u.rs.hood.voisins - 15); u.rs.hood.mairie = clamp(u.rs.hood.mairie - 5); } }}]]},
  vegan: {c: (T, u) => u.br === 'own', x: '🌱 Trois clients par jour demandent une option végétale. {p} lève les yeux au ciel à chaque fois.', o: [
    ['Développer une vraie recette', '350 €', {a: 'Elle est si bonne que les carnivores la commandent en cachette.', co: -350, dem: 0.05, N: 0.8, rep: 1}],
    ['Enlever le steak et baisser le prix', '', {a: 'Un pain, une salade, une tristesse.', R: -0.03, dem: 0.01}],
    ['Rester 100 % viande, et l’assumer', '', {a: 'Un panneau « ICI ON GRILLE ». Les habitués approuvent.', dem: 0.01, mood: 3}]]},
  panneau: {x: '💡 L’enseigne clignote. La moitié des lettres est morte. Ça donne un mot… gênant.', o: [
    ['Réparer en urgence', '260 €', {a: 'Trop tard, la photo a fait le tour du pays. Mais ça amène du monde.', co: -260, dem: 0.05, rep: 1}],
    ['L’assumer pendant une semaine', '', {a: 'Des touristes viennent pour la photo. Ta grand-mère aussi.', dem: 0.08, R: -0.01, happy: 4}],
    ['L’éteindre', '', {a: 'Sobriété énergétique. Et linguistique.', co: 60, dem: -0.02}]]},
  gang: {c: () => S.mil && S.mil.on, x: '🕶️ Deux types que tu connais « du milieu » s’installent table 3. Les clients baissent la voix.', o: [
    ['Leur offrir le menu et les faire partir vite', '', {a: 'Ils laissent un pourboire énorme. Personne ne veut y toucher.', co: 100, dem: -0.01}],
    ['« Pas ici. »', '', {a: 'Un silence. Puis ils se lèvent. « Respect. »', mor: 3, stress: 4}],
    ['T’asseoir avec eux', '', {a: '{p} t’a vu. {p} a compris des choses.', heat: 3, rel: -4, f: () => { S.mil.res += 5; }}]]},
  radiocr: {x: '📻 La radio locale propose : « Un burger offert à chaque auditeur qui chante au comptoir. »', o: [
    ['Banco', '300 €', {a: 'Ils ont chanté. Oh, ils ont chanté. {p} porte désormais des bouchons.', co: -300, dem: 0.11, N: 0.7, mood: -2}],
    ['Une frite, pas un burger', '90 €', {a: 'Les chansons sont plus courtes. C’est mieux pour tout le monde.', co: -90, dem: 0.05}],
    ['Non, par pitié', '', {a: 'Le concurrent a dit oui. On les entend d’ici.', dem: -0.01, mor: 2}]]},
  bebecl: {x: '👶 Une cliente perd les eaux entre deux bouchées. {p} est devenu[/e] tout[/e] blanc[/he].', o: [
    ['Diriger les opérations', '', {a: 'Les pompiers arrivent à temps. Le bébé s’appelle comme ton resto. En deuxième prénom, heureusement.', rep: 4, dem: 0.06, happy: 7, mor: 5}],
    ['Appeler les secours et faire de la place', '', {a: 'Efficace. Digne. Une petite fille de 3,2 kg.', rep: 2, happy: 4, mor: 3}]]},
  nego2: {x: '📊 {p} a remarqué que le lundi est mort et que le vendredi explose. « On pourrait bouger des heures. »', o: [
    ['Lui confier le planning', '', x => { const v = x.p.sk.caisse + x.p.sk.montage + rnd(-20, 30); return v > 95 ? {a: 'Fluide. Simple. Pourquoi personne n’y avait pensé ?', rel: 7, mood: 9, mor: 4, dem: 0.03, loyal: 6} : {a: 'Trois personnes le lundi, zéro le vendredi. L’inverse, {p}. L’INVERSE.', rel: 3, dem: -0.03}; }],
    ['Le faire ensemble', '', {a: 'Une soirée, deux pizzas, un planning qui tient.', rel: 5, mor: 3, stress: 2}],
    ['« On a toujours fait comme ça. »', '', {a: 'La phrase préférée des dinosaures.', rel: -4, mood: -5}]]},
  jeu: {x: '🎲 {p} a inventé un jeu pour les clients qui attendent : deviner le poids d’un burger.', o: [
    ['L’officialiser, avec un gros lot', '60 €', {a: 'La file d’attente est devenue la meilleure place du resto.', co: -60, dem: 0.05, R: 0.03, mood: 8, rel: 4}],
    ['Seulement aux heures creuses', '', {a: 'Un vieux monsieur gagne tous les jours. Il était boucher.', R: 0.01, mood: 3}],
    ['Pas sérieux', '', {a: 'La balance retourne au placard.', mood: -5}]]}
};
// deuxième personne mémorisée pour les effets différés
let XP2 = null; const x_ = () => XP2 && PP(XP2) ? PP(XP2) : null;
function decPick(k, D, T, u, n) {
  const box = k === 'job' ? S.job : rs(u), old = (box.decS = box.decS || {}), all = Object.keys(D).filter(x => { const d = D[x]; if (S.story && SGNO.includes(x) || !decFor(d, k)) return false; try { return (old[x] == null || S.t - old[x] >= (d.g ? 4 : 14)) && (!d.c || d.c(T, u)) && !(d.two && T.length < 2) && (!/\{p\}|\[/.test(JSON.stringify([d.x, d.o.map(o => o.slice(0, 2))])) || T.length); } catch (e) { return false; } });
  const out = []; for (let i = 0; i < n && all.length; i++) { const id = all.splice(ri(0, all.length - 1), 1)[0], d = D[id], sh = T.slice().sort(() => Math.random() - 0.5); let p = d.w ? d.w(sh) || sh[0] : sh[0]; const p2 = sh.find(x => x !== p); old[id] = S.t; out.push({id, p: p ? p.id : null, q: p2 ? p2.id : null, r: null, t: S.t}); }
  return out;
}
const decBox = k => k === 'job' ? S.job : (unitById(k) || {}).rs;
const decOpen = k => { const b = decBox(k); return b && b.dec ? b.dec.filter(d => !d.r).length : 0; };
function decHtml(k) {
  const b = decBox(k), D = k === 'job' ? JDEC : RDEC; if (!b || !b.dec || !b.dec.length) return '<p class="mut sm">Rien à trancher ce mois-ci. Profite.</p>';
  return b.dec.map((d, i) => { const X = D[d.id]; if (!X) return ''; const p = PP(d.p), p2 = PP(d.q), t = s => esc(G(p || {g: 'h', n: 'Quelqu’un'}, s, p2));
    return `<div class="dec ${d.r ? 'done' : ''}"><p>${t(X.x)}</p>` + (d.r ? `<div class="deca"><b>${esc(d.l)}</b><p>${esc(d.r)}</p>${d.c && d.c.length ? `<div class="chips">${d.c.map(y => `<span>${esc(y)}</span>`).join('')}</div>` : ''}</div>` : `<div class="deco">${X.o.map((o, j) => `<button data-a="dec" data-k="${esc(k)}" data-i="${i}" data-o="${j}"><b>${t(o[0])}</b>${o[1] ? `<small>${t(o[1])}</small>` : ''}</button>`).join('')}</div>`) + '</div>'; }).join('');
}
function decDo(k, i, j) {
  const b = decBox(k), d = b && b.dec && b.dec[i], D = k === 'job' ? JDEC : RDEC; if (!d || d.r || !D[d.id]) return;
  const p = PP(d.p) ? vivify(PP(d.p)) : null, p2 = PP(d.q), u = k === 'job' ? null : unitById(k), o = D[d.id].o[j]; XP2 = d.q; let r = o[2]; r = Object.assign({}, typeof r === 'function' ? r({p, p2, u}) : r);
  if (r.f) { const f = r.f; r.f = () => f(p, u); } if (u) r.u = u; if (r.co && u) r.co = Math.round(r.co * S.eco.infl); if (r.mem) r.mem = G(p, r.mem, p2); if (r.fl && r.fl.calm) delete r.fl;
  const who = p || {g: 'h', n: 'Quelqu’un'}; d.r = G(who, r.a, p2); d.l = G(who, o[0], p2); d.c = E(p, r).slice(0, 6); S.flags.decs = (S.flags.decs || 0) + 1; if (S.flags.decs >= 25) ach('tranche');
}
