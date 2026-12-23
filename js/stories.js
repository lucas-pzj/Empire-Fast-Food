'use strict';
// ===================== HISTOIRES PERSONNELLES : chacun a sa vie, en plusieurs épisodes =====================
// Un épisode = (p, B, u) => {q: 'phrase ou scène', r: [[réponse, indice, () => ({a: 'suite', ...effets})], ...]}
const STORIES = {
  permis: {n: 'Le permis', c: p => p.age < 35, s: [
    (p, B) => ({q: '« Je passe ma conduite jeudi. Si je la rate encore, ma mère arrête de me parler. »', r: [
      [B ? 'Lui donner son jeudi' : 'Prendre son service de jeudi', 'Un vrai coup de main', () => ({a: '« T’es sérieux ? Je te revaudrai ça. » [Il/Elle] te serre la main trois fois.', rel: 8, mood: 8, stress: B ? 0 : 3, fl: {drv: 0.35}, mem: 'Tu l’as aidé[/e] pour son permis'})],
      ['L’interroger sur les priorités pendant la plonge', '', () => ({a: '« À droite, à droite, à droite ! » Les assiettes sont propres, le code aussi.', rel: 5, mood: 4, fl: {drv: 0.15}})],
      ['« Cale pas au rond-point, surtout. »', '', () => ({a: '« Pourquoi tu dis ça ?! » [Il/Elle] ne pense plus qu’au rond-point.', rel: -2, mood: -4, fl: {drv: -0.15}})]]}),
    (p, B) => { if (p.fl.pok == null) p.fl.pok = chance(0.5 + (p.fl.drv || 0)) ? 1 : 0; return p.fl.pok ? {q: '« JE L’AI EU ! J’ai le papier rose ! Enfin, il est numérique, mais JE L’AI ! »', r: [
      ['Tournée générale de milkshakes', B ? '30 €' : '15 €', () => ({a: 'Même la machine à glaces marche ce jour-là. Un signe.', rel: 7, mood: 12, cash: B ? -30 : -15, mem: 'Tu as fêté son permis'})],
      ['« Fier de toi. Vraiment. »', '', () => ({a: '[Il/Elle] range ta phrase quelque part, bien au chaud.', rel: 6, mood: 9})],
      ['« La ville n’est plus en sécurité. »', '', () => ({a: '« Ha ! » [Il/Elle] fait déjà semblant de klaxonner.', rel: 4, mood: 7})]]}
      : {q: '« Raté. J’ai calé. Au rond-point. Devant un bus scolaire qui m’a applaudi[/e]. »', r: [
      ['« Je l’ai raté aussi, la première fois. »', '', () => ({a: '« C’est vrai ? » C’est peut-être faux, mais ça marche.', rel: 7, mood: 8, mem: 'Tu l’as consolé[/e] après son permis raté'})],
      ['Lui payer deux heures de conduite', '100 €', () => ({a: '« Non, je peux pas accepter… Bon, d’accord. Merci. »', rel: 11, mood: 10, cash: -100, mem: 'Tu lui as payé des heures de conduite'})],
      ['Applaudir aussi', '', () => ({a: 'Silence. Puis [il/elle] éclate de rire. Ouf.', rel: 2, mood: 3})]]}; },
    (p, B, u) => ({q: '« J’ai acheté une caisse à 900 €. Elle fait un bruit de tondeuse, mais elle roule. Je te ramène ? »', r: [
      ['Monter dedans, courageusement', '', () => ({a: 'Le rétro tombe au premier virage. Vous riez pendant tout le trajet.', rel: 8, mood: 6, happy: 4, end: 1})],
      B && u ? ['Lui proposer des livraisons du quartier', 'Quelques clients en plus', () => ({a: '« Avec prime d’essence ? » Marché conclu.', rel: 5, mood: 5, dem: 0.05, nrj: -6, end: 1})] : ['Lui demander un covoiturage tous les matins', 'Moins de stress', () => ({a: '« 6 h 45, pas 6 h 46. »', rel: 5, stress: -6, end: 1})],
      ['« Je tiens à la vie, merci. »', '', () => ({a: '« Lâcheur ! » [Il/Elle] démarre dans un nuage bleu.', rel: 1, end: 1})]]})]},
  loyer: {n: 'Le loyer', s: [
    (p, B) => ({q: '« Mon proprio veut le loyer demain. Il me manque 300 €. J’ai honte de demander… »', r: [
      [B ? 'Avancer 300 € sur sa paie' : 'Lui prêter 300 €', '300 €', () => ({a: '[Il/Elle] a les yeux qui brillent. « Je te rembourse, promis. »', rel: 12, mood: 12, cash: -300, fl: {owe: 300}, mem: 'Tu lui as prêté 300 € pour son loyer'})],
      ['L’aider à écrire au proprio', 'Gratuit', () => ({a: 'Le proprio accepte deux semaines de délai. Ta lettre était très polie, et un peu menaçante.', rel: 8, mood: 7, mem: 'Tu l’as aidé[/e] à écrire à son proprio'})],
      ['« Désolé, je peux pas. »', '', () => ({a: '« T’inquiète, je comprends. » Mais [il/elle] ne te regarde plus trop.', rel: -4, mood: -8})]]}),
    p => p.fl.owe ? {q: '[Il/Elle] te tend une enveloppe : 150 €. « La moitié. Le reste le mois prochain. »', r: [
      ['« Garde tout, c’est cadeau. »', '', () => ({a: 'Un silence. Puis une accolade qui te coupe la respiration.', rel: 12, mood: 14, fl: {owe: 0}, mem: 'Tu as effacé sa dette'})],
      ['Prendre les 150 €, merci', '+150 €', () => ({a: '« Je suis quelqu’un de parole. » C’est vrai.', rel: 4, cash: 150, fl: {owe: 150}})],
      ['« Et les intérêts ? »', 'Humour risqué', () => chance(0.5) ? {a: '« Un nugget par semaine. » Vous signez sur une serviette.', rel: 5, cash: 150, fl: {owe: 150}} : {a: '[Il/Elle] ne sait pas si tu plaisantes. Toi non plus.', rel: -5, cash: 150, fl: {owe: 150}}]]}
      : {q: '« J’ai trouvé un nouvel appart. Plus petit, moins cher, et le proprio sourit. C’est louche. »', r: [
      ['Proposer un coup de main pour le déménagement', 'Fatigant', () => ({a: 'Quatre étages, un canapé, zéro ascenseur. Une amitié est née.', rel: 11, mood: 8, stress: 3, health: -1, mem: 'Tu as porté son canapé'})],
      ['« Lis bien le bail. »', '', () => ({a: 'Page 4 : « interdiction de cuire des oignons ». Bien vu.', rel: 5, mood: 4})]]},
    p => ({q: '« Je pends la crémaillère samedi. Y’aura des chips et une ambiance de folie. Enfin, des chips. »', r: [
      ['Venir avec une plante et du bon son', '40 €', () => ({a: 'Tu repars à 4 h du matin. La plante a survécu.', rel: 9, mood: 9, happy: 6, cash: -40 + (p.fl.owe ? p.fl.owe : 0), fl: {owe: 0}, end: 1, mem: 'Tu es venu à sa crémaillère'})],
      ['Passer cinq minutes', '', () => ({a: 'Cinq minutes, c’est déjà ça. [Il/Elle] a apprécié.', rel: 4, mood: 3, end: 1})],
      ['T’excuser poliment', '', () => ({a: '« La prochaine fois, alors. »', rel: -1, end: 1})]]})]},
  musique: {n: 'La musique', s: [
    p => ({q: '« Je fais mon premier concert vendredi. Dans un bar. Y’aura au moins… quatre personnes. »', r: [
      ['Y aller, avec toute l’équipe', '20 €', () => ({a: 'Vous êtes onze. [Il/Elle] a chanté comme devant onze mille.', rel: 11, mood: 13, cash: -20, happy: 5, mem: 'Tu étais à son premier concert'})],
      ['Partager l’affiche partout', '', () => ({a: 'Vingt personnes sont venues. Dont ton dentiste.', rel: 6, mood: 7})],
      ['« Bonne chance ! »', '', () => ({a: '« Merci… » Un peu tiède.', rel: 1})]]}),
    (p, B, u) => ({q: '« On pourrait passer mon morceau dans le resto ? Juste une fois. Ou cinquante. »', r: [
      ['Le mettre dans la playlist', 'Quitte ou double', () => chance(0.65) ? {a: 'Trois clients demandent le titre. Le refrain rentre dans toutes les têtes.', rel: 9, mood: 11, dem: B ? 0.03 : 0, rep: 1, mem: 'Tu as passé son morceau au resto'} : {a: 'Il y avait un gros mot. Au refrain. Devant un anniversaire d’enfants.', rel: 5, mood: 3, rep: -1, R: B ? -0.04 : 0}],
      ['Après la fermeture, pour l’équipe', '', () => ({a: 'Ça devient l’hymne de la plonge.', rel: 6, mood: 7, mor: 3})],
      ['« Pas au boulot. »', '', () => ({a: '« Ok. Je comprends. » [Il/Elle] fredonne plus doucement.', rel: -3, mood: -4})]]}),
    (p, B) => ({q: '« Un petit label veut nous signer. Mais faudrait que je parte en tournée deux mois… »', r: [
      ['« Vas-y. Ta place t’attend. »', 'Absent[/e] 2 mois', () => ({a: '[Il/Elle] revient avec des cernes, des histoires et un T-shirt à ton nom.', rel: 14, mood: 16, loyal: 15, end: 1, f: q => { q.off = 2; }, mem: 'Tu l’as laissé[/e] partir en tournée'})],
      ['« Négocie des dates le week-end. »', '', () => ({a: 'Le label accepte. Tout le monde y gagne, sauf ses heures de sommeil.', rel: 6, mood: 7, nrj: -15, end: 1})],
      ['« La musique, ça paie pas les factures. »', '', () => ({a: 'Quelque chose s’éteint. Un peu.', rel: -9, mood: -14, loyal: -10, end: 1, mem: 'Tu as cassé son rêve de musique', mv: -9})]]})]},
  etudes: {n: 'Les études', c: p => p.sit === 'etud' || p.dream === 'etudes', s: [
    (p, B) => ({q: '« J’ai mes partiels dans trois semaines et je bosse tous les soirs. Je vais me planter. »', r: [
      [B ? 'Alléger ses soirs' : 'Prendre deux de ses soirs', '', () => ({a: '« J’aurai la moyenne rien que pour toi. »', rel: 9, mood: 9, nrj: 14, stress: B ? 0 : 4, fl: {exa: 0.3}, mem: 'Tu as allégé ses soirs pour ses examens'})],
      ['Lui faire réciter ses cours en réserve', '', () => ({a: 'Tu en sais beaucoup trop sur la Révolution, maintenant.', rel: 6, mood: 5, fl: {exa: 0.15}, skill: 0.5})],
      ['« Faut choisir : les études ou le taf. »', '', () => ({a: '« … C’est pas si simple. » Non, c’est vrai.', rel: -6, mood: -9, fl: {exa: -0.1}})]]}),
    p => { if (p.fl.eok == null) p.fl.eok = chance(0.5 + (p.fl.exa || 0)) ? 1 : 0; return p.fl.eok ? {q: '« ADMIS[/E] ! AVEC MENTION ! » Tout le resto est au courant. La rue aussi.', r: [
      ['Lui faire un discours sur une caisse de sodas', '', () => ({a: 'Tu as parlé trois minutes. Il y a eu des larmes et un hoquet.', rel: 9, mood: 14, mor: 3, mem: 'Tu as fait un discours pour ses examens'})],
      ['« La mention, c’est grâce à la réserve. »', '', () => ({a: '« Surtout le chapitre 3. »', rel: 7, mood: 11})]]}
      : {q: '« J’ai raté de 0,4 point. Zéro virgule quatre. »', r: [
      ['Fermer la porte et rester là un moment', '', () => ({a: 'Vous ne dites rien. C’était ce qu’il fallait.', rel: 10, mood: 6, mem: 'Tu étais là quand [il/elle] a raté ses examens'})],
      ['« Le rattrapage, tu vas le démonter. »', '', () => ({a: '[Il/Elle] sort ses fiches le soir même.', rel: 6, mood: 7})]]}; },
    (p, B) => ({q: '« Avec mon diplôme, j’ai eu une offre ailleurs. Mieux payée. Mais je suis bien, ici… »', r: B ? [
      ['Lui proposer un poste de formateur et une prime', '120 €/mois', () => ({a: '« Vendu. Je déteste les bureaux, de toute façon. »', rel: 10, mood: 12, loyal: 20, end: 1, f: q => { q.bonus = (q.bonus || 0) + 120; q.grade = Math.max(q.grade, 2); }, mem: 'Tu as tout fait pour [le/la] garder'})],
      ['« Prends-la. Tu le mérites. »', '[Il/Elle] s’en va, mais ne t’oubliera pas', () => ({a: 'Dernier service, dernier check. Le resto semble un peu vide.', rel: 16, happy: -2, end: 1, f: q => { remember(q, 'Tu l’as poussé[/e] à partir pour mieux', 10); leaveTeam(q, 'contact'); }})],
      ['« Fais ce que tu veux. »', '', () => ({a: '[Il/Elle] reste. Pour l’instant.', rel: -4, mood: -6, loyal: -12, end: 1})]] : [
      ['« Fonce. »', '[Il/Elle] change de boulot', () => ({a: 'Vous vous promettez de rester en contact. Pour une fois, c’est vrai.', rel: 12, end: 1, f: q => leaveTeam(q, 'contact')})],
      ['« Reste, on est bien, là. »', '', () => ({a: '« C’est vrai qu’on est bien. » [Il/Elle] reste.', rel: 8, mood: 5, end: 1})]]})]},
  mamie: {n: 'Mamie', s: [
    p => ({q: '« Je suis en retard, je sais. C’est ma grand-mère : elle a encore caché ses clés. Dans le poulet. »', r: [
      ['« Elle va bien, au moins ? »', '', () => ({a: '« Elle est en pleine forme. Le poulet, moins. »', rel: 7, mood: 6, mem: 'Tu as pris des nouvelles de sa mamie'})],
      ['« Décale ta prise de poste d’une demi-heure. »', '', () => ({a: '« Tu ferais ça ? Tu me sauves la vie. »', rel: 10, mood: 9, loyal: 6})],
      ['« Le poulet, c’est pas mon problème. »', '', () => ({a: '« … Ok. » Ça a jeté un froid.', rel: -7, mood: -7})]]}),
    (p, B, u) => ({q: 'Mamie débarque au resto avec son sac à main et s’installe. « C’est donc ça, ton travail. Je veux goûter. »', r: [
      ['La servir comme une reine', '', () => ({a: '« C’est bon. Mais ça manque de thym. » Elle a raison.', rel: 9, mood: 9, happy: 4, mem: 'Tu as reçu sa mamie comme une reine'})],
      ['Lui faire visiter la cuisine', '', () => ({a: 'Elle réorganise trois tiroirs. Personne n’ose bouger.', rel: 8, mood: 8, clean: B ? 4 : 0, perf: B ? 0 : 1})],
      ['« Le menu senior, madame ? »', 'Très risqué', () => ({a: 'Coup de sac à main. Mérité.', rel: 3, health: -1, happy: 2})]]}),
    (p, B, u) => ({q: '« Elle t’aime bien. Elle m’a donné ça pour toi. » C’est une feuille jaunie : la recette de sa sauce.', r: [
      B && ownB() ? ['La mettre à la carte, avec son nom', 'Un nouvel ingrédient dans tes recettes', () => ({a: '« La Sauce de Mamie ». Elle vient vérifier tous les mardis.', rel: 12, mood: 14, N: 1.5, end: 1, f: () => { S.co.brand.secret = 1; note('🥄 Nouvel ingrédient : la sauce de Mamie'); }, mem: 'La sauce de sa mamie est à ta carte'})] : ['La garder précieusement', 'Elle servira un jour', () => ({a: 'Tu la ranges dans ton portefeuille. Un jour, peut-être.', rel: 10, mood: 9, end: 1, f: () => { S.flags.mamie = 1; }})],
      ['L’appeler pour la remercier', '', () => ({a: 'Une heure vingt au téléphone. Tu connais désormais tout le village.', rel: 11, mood: 9, happy: 4, end: 1, f: () => { S.flags.mamie = 1; }})]]})]},
  foot: {n: 'La finale', s: [
    (p, B) => ({q: '« Dimanche, c’est la finale du tournoi de quartier. J’ai besoin de mon dimanche. S’il te plaît. »', r: [
      [B ? 'Lui donner son dimanche' : 'Échanger ton dimanche', '', () => ({a: '« Si je marque, je fais ton signe. » Tu n’as pas de signe.', rel: 8, mood: 9, stress: B ? 0 : 2, fl: {fin: 1}})],
      ['« Seulement si je viens voir. »', '', () => ({a: '« T’es [le meilleur/la meilleure]. Enfin, t’es… bref. Dimanche, 15 h ! »', rel: 10, mood: 10, happy: 3, fl: {fin: 1}, mem: 'Tu es venu voir sa finale'})],
      ['« Impossible, on est ric-rac. »', '', () => ({a: '[Il/Elle] suit le match par SMS, penché[/e] sur la friteuse.', rel: -7, mood: -11, fl: {fin: 0}, mem: 'Tu lui as fait rater la finale', mv: -8})]]}),
    p => p.fl.fin ? {q: '« ON A GAGNÉ ! 2-1 ! Bon, par contre, ma cheville a triplé de volume. »', r: [
      ['« Repos forcé. Deux semaines. »', 'Absent[/e] un mois', () => ({a: '[Il/Elle] râle, puis dort quatorze heures d’affilée.', rel: 9, mood: 8, loyal: 8, f: q => { q.off = 1; }})],
      ['Le mettre à un poste assis', '', () => ({a: 'Roi de la caisse sur un tabouret. Les clients adorent.', rel: 6, mood: 5, up: {caisse: 5}})],
      ['« Une cheville, on en a deux. »', '', () => ({a: '« C’est pas drôle. » Un peu, quand même.', rel: -4, nrj: -20})]]}
      : {q: '« On a perdu. 2-1. Au poste où je joue. » [Il/Elle] pose son tablier un peu fort.', r: [
      ['T’excuser sincèrement', '', () => ({a: '« … Merci de le dire. » Le tablier se repose plus doucement.', rel: 8, mood: 6})],
      ['Promettre la prochaine finale', '', () => ({a: '« Je te le rappellerai. » [Il/Elle] le note vraiment.', rel: 5, mood: 5})]]},
    (p, B, u) => ({q: '« Le club cherche un sponsor pour les maillots. J’ai pensé à toi. Enfin, à ton portefeuille. »', r: [
      [B ? 'Payer les maillots avec ton logo' : 'Mettre 50 € dans la cagnotte', B ? '900 €' : '50 €', () => ({a: B ? 'Ton logo court partout dans le quartier. Surtout vers l’arrière.' : 'Ton nom est cousu à l’intérieur du col. Classe.', rel: 11, mood: 11, co: B ? -900 : 0, cash: B ? 0 : -50, dem: B ? 0.05 : 0, rep: 1, end: 1, f: () => { if (u && u.rs) u.rs.hood.club = clamp(u.rs.hood.club + 18); }, mem: 'Tu as sponsorisé son équipe'})],
      ['Offrir la bouffe d’après-match', B ? '300 €' : '30 €', () => ({a: 'Vingt-deux joueurs affamés. Il ne reste même pas les pailles.', rel: 8, mood: 8, co: B ? -300 : 0, cash: B ? 0 : -30, end: 1, f: () => { if (u && u.rs) u.rs.hood.club = clamp(u.rs.hood.club + 10); }})],
      ['« Mon portefeuille est blessé aussi. »', '', () => ({a: '« Haha. Je demanderai en face. »', rel: 0, end: 1})]]})]},
  sonresto: {n: 'Son propre resto', c: p => p.dream === 'resto' || p.trait === 'ambi' || p.trait === 'leader', s: [
    p => ({q: '« Je te dis un truc, tu rigoles pas : un jour, j’aurai mon resto. J’ai déjà le nom. »', r: [
      ['« Dis-moi le nom. »', '', () => ({a: '« Chez {p}. » C’est simple. C’est bien.', rel: 9, mood: 10, mem: 'Tu as cru en son projet de resto'})],
      ['« Commence par savoir gérer les coups durs. »', '', () => ({a: '« Apprends-moi. » Le regard est sérieux.', rel: 6, mood: 4, up: {caisse: 3, montage: 3}})],
      ['Rigoler', '', () => ({a: 'Mauvaise idée. Très mauvaise idée.', rel: -11, mood: -12, mem: 'Tu as ri de son projet de resto', mv: -11})]]}),
    p => ({q: '[Il/Elle] te montre un cahier : plans, menus, budget. « Tu peux me dire ce qui cloche ? Vraiment. »', r: [
      ['Passer la soirée dessus', '', () => ({a: 'À minuit, le plan tient la route. Vous avez refait le monde et les marges.', rel: 12, mood: 11, stress: 2, skill: 2, fl: {plan: 1}, mem: 'Tu as passé une soirée sur son business plan'})],
      ['« Ton loyer est deux fois trop haut. »', '', () => ({a: '« Je le savais… Merci. » [Il/Elle] barre une ligne, soulagé[/e].', rel: 7, mood: 4, fl: {plan: 1}})],
      ['« C’est très bien ! » (tu n’as rien lu)', '', () => ({a: '« Page 6, il y avait écrit “dis-moi si tu lis”. » Oups.', rel: -8, mood: -6})]]}),
    (p, B, u) => ({q: '« C’est bon. J’ai signé pour un local. Je pars à la fin du mois. »', r: [
      ['L’aider à démarrer', B ? '8 000 € de la boîte, [il/elle] ne sera pas ton rival' : 'Un coup de main le week-end', () => ({a: '« Je ne l’oublierai jamais. La table du fond aura ton nom. »', rel: 16, co: B ? -8000 : 0, stress: B ? 0 : 3, rep: 3, end: 1, f: q => { remember(q, 'Tu l’as aidé[/e] à ouvrir son resto', 14); q.fl.owner = 1; leaveTeam(q, 'contact'); }})],
      ['« Bonne chance. On se croisera. »', '', () => ({a: 'Un check. Un regard. [Il/Elle] est déjà ailleurs.', rel: 3, end: 1, f: q => { q.fl.owner = 1; if (B && relOf(q) < 55) leaveTeam(q, 'rival', u); else leaveTeam(q, 'contact'); }})],
      ['« Tu ne tiendras pas six mois. »', 'Un ennemi de plus', () => ({a: '« Rendez-vous dans six mois, alors. »', rel: -30, end: 1, f: q => { q.fl.owner = 1; remember(q, 'Tu lui as prédit l’échec', -15); leaveTeam(q, 'rival', u); }})]]})]},
  dettes: {n: 'Les paris', s: [
    (p, B) => ({q: '« J’ai fait une bêtise. J’ai misé ma paie sur un match. Et aussi celle du mois prochain. »', r: [
      ['L’accompagner à une ligne d’aide aux joueurs', '', () => ({a: 'Le premier appel dure une heure. [Il/Elle] ressort plus léger[/légère].', rel: 11, mood: 8, fl: {aide: 1}, mem: 'Tu l’as accompagné[/e] pour arrêter les paris'})],
      ['Lui avancer 400 €', '400 €', () => ({a: '« Je te rends tout vendredi. » Quel vendredi, [il/elle] ne le dit pas.', rel: 6, mood: 6, cash: -400, fl: {aide: 0}})],
      ['« C’est ton problème. »', '', () => ({a: '« Ouais. Je sais. » [Il/Elle] retourne à son poste, le regard vide.', rel: -7, mood: -12, fl: {aide: -1}})]]}),
    (p, B) => p.fl.aide === 1 ? {q: '« 60 jours sans parier. J’ai un jeton. C’est pas un jeton de casino, hein. »', r: [
      ['Fêter ça avec toute l’équipe', '', () => ({a: 'Une bougie plantée dans un burger. 60 jours, ça se fête.', rel: 10, mood: 14, mor: 3, end: 1, loyal: 12})],
      ['« Je suis fier de toi. »', '', () => ({a: '« Moi aussi, je crois. »', rel: 9, mood: 11, end: 1, loyal: 10})]]}
      : {q: 'Il manque 220 € dans la caisse. {p} fixe ses chaussures. « C’est pas ce que tu crois. » C’est exactement ce que tu crois.', r: B ? [
      ['Lui tendre la main une dernière fois', 'Tu paies le trou', () => ({a: '[Il/Elle] fond en larmes et accepte enfin de l’aide.', rel: 14, mood: 4, co: -220, fl: {aide: 1}, loyal: 15, mem: 'Tu lui as laissé une deuxième chance'})],
      ['Le licencier', 'Faute grave', () => ({a: 'Le casier est vidé en silence.', rel: -30, end: 1, mor: -3, f: q => leaveTeam(q, 'gone')})],
      S.mil && S.mil.on ? ['« Je connais des gens qui effacent les dettes. »', 'Vers ton équipe de l’ombre', () => ({a: '[Il/Elle] hoche la tête, lentement. Une porte se ferme. Une autre s’ouvre.', end: 1, f: q => { if (!toShadow(q)) { note('Ton équipe de l’ombre est au complet.'); } }})] : ['Prélever sur sa paie', '', () => ({a: '« C’est juste. » Sa voix tremble un peu.', rel: -3, mood: -8, co: 0, end: 1})]] : [
      ['Lui laisser une heure pour tout remettre', '', () => ({a: 'Une heure plus tard, le compte est bon. Et [il/elle] te doit tout.', rel: 12, mood: 3, fl: {aide: 1}, mem: 'Tu ne l’as pas balancé[/e]'})],
      ['Prévenir le manager', 'Bien vu, mais les autres vont le savoir', () => ({a: 'Renvoyé[/e] sur-le-champ. Le vestiaire devient très silencieux.', boss: 6, pop: -8, end: 1, f: q => leaveTeam(q, 'gone')})]]},
    p => ({q: '« J’ai fini de tout rembourser. Tout. Même à ma tante. »', r: [
      ['« Et maintenant, on économise. »', '', () => ({a: 'Vous ouvrez un livret ensemble sur ton téléphone. 20 €. C’est un début.', rel: 9, mood: 13, loyal: 10, end: 1})],
      ['Lui taper dans le dos', '', () => ({a: 'Fort. Un peu trop. Mais le message est passé.', rel: 7, mood: 10, end: 1})]]})]},
  amour: {n: 'Un crush', s: [
    (p, B) => { const t = (B ? crewChars().filter(x => x.unit === p.unit) : jobTeam()).filter(x => x !== p && !x.fl.duo); if (!p.fl.cr || !PP(p.fl.cr)) p.fl.cr = t.length ? pick(t).id : null; const q = PP(p.fl.cr); return q ? {p2: q, q: '« Faut que je le dise à quelqu’un : je crois que {2} me plaît. Genre, vraiment. »', r: [
      ['« Parle-lui. Simplement. »', '', () => ({a: '« Simplement. Ok. Simplement. » [Il/Elle] répète ça au frigo.', rel: 7, mood: 7, fl: {lov: 0.2}})],
      [B ? 'Les mettre au même poste' : 'Échanger ta place pour qu’ils bossent ensemble', 'Petit coup de pouce', () => ({a: 'Coup de pouce réussi : ils rient beaucoup trop près des frites.', rel: 9, mood: 9, fl: {lov: 0.35}, f: x => setBond(x, q, 20), mem: 'Tu as joué les entremetteurs'})],
      ['« Mauvaise idée, au boulot. »', '', () => ({a: '« T’as peut-être raison… » [Il/Elle] soupire jusqu’à la fermeture.', rel: -2, mood: -6, fl: {lov: -0.2}})]]} : null; },
    p => { const q = PP(p.fl.cr); if (!q) return null; if (p.fl.lok == null) p.fl.lok = chance(0.5 + (p.fl.lov || 0) + bondOf(p, q) / 250) ? 1 : 0; return p.fl.lok ? {p2: q, q: '« ON SORT ENSEMBLE ! {2} a dit oui ! Dans la chambre froide ! C’était hyper romantique ! »', r: [
      ['« Félicitations. Et couvrez-vous. »', '', () => ({a: 'Deux écharpes identiques apparaissent le lendemain.', rel: 8, mood: 15, f: x => { setBond(x, q, 70); x.fl.duo = q.id; q.fl.duo = x.id; q.mood = clamp(q.mood + 12); }})],
      ['« Pas de bisous près des bacs. »', '', () => ({a: '« Promis. » C’est déjà trop tard.', rel: 5, mood: 12, f: x => { setBond(x, q, 60); x.fl.duo = q.id; q.fl.duo = x.id; }})]]}
      : {p2: q, q: '« {2} m’a dit “t’es adorable”. Adorable. Comme un hamster. »', r: [
      ['Commander deux milkshakes et écouter', '10 €', () => ({a: 'Au fond du gobelet, ça va déjà un peu mieux.', rel: 10, mood: 9, cash: -10, end: 1, mem: 'Tu l’as écouté[/e] après son râteau', f: x => setBond(x, q, -15)})],
      ['« Les hamsters sont très aimés. »', '', () => ({a: '« Je te déteste. » [Il/Elle] sourit dans son milkshake.', rel: 5, mood: 6, end: 1, f: x => setBond(x, q, -10)})]]}; },
    p => { const q = PP(p.fl.duo); if (!q) return null; return chance(0.6) ? {p2: q, q: '« Avec {2}, on emménage ensemble. Tu veux bien nous prêter ton diable ? L’outil, hein. »', r: [
      ['Prêter le diable et tes bras', '', () => ({a: 'Tu portes surtout des coussins. Beaucoup de coussins.', rel: 9, mood: 10, happy: 3, end: 1, f: x => { q.rel = clamp(relOf(q) + 7); setBond(x, q, 15); }})],
      ['Leur offrir un grille-pain', '35 €', () => ({a: 'Trois autres personnes ont eu la même idée.', rel: 7, mood: 9, cash: -35, end: 1, f: () => { q.rel = clamp(relOf(q) + 6); }})]]}
      : {p2: q, q: '« C’est fini avec {2}. Et on est au même service jusqu’à la fin du mois. »', r: [
      ['Les séparer au planning', '', () => ({a: '« Merci. Je pouvais plus entendre sa façon de couper les tomates. »', rel: 8, mood: 5, end: 1, f: x => { setBond(x, q, -70); x.fl.duo = q.fl.duo = null; q.mood = clamp(q.mood - 8); }})],
      ['« Restez pros, c’est tout. »', '', () => ({a: 'La guerre froide commence. Dans la chambre froide.', rel: -3, mood: -10, mor: -4, end: 1, f: x => { setBond(x, q, -110); x.fl.duo = q.fl.duo = null; q.mood = clamp(q.mood - 14); }})]]}; }]},
  bebe: {n: 'Un bébé', c: p => p.age >= 23, s: [
    (p, B) => ({q: p.g === 'f' ? '« Je suis enceinte. Tu es la deuxième personne à le savoir. La première, c’est la pharmacienne. »' : '« Je vais être papa. PAPA. Moi. J’ai du mal à garder un cactus en vie. »', r: [
      ['« C’est une super nouvelle ! »', '', () => ({a: '[Il/Elle] pleure, tu pleures un peu aussi, c’est l’oignon.', rel: 9, mood: 11, mem: 'Tu as été [le premier/la première] à te réjouir pour son bébé'})],
      ['« On va s’organiser, t’inquiète pas. »', '', () => ({a: 'Un poids énorme vient de tomber de ses épaules.', rel: 11, mood: 12, loyal: 10})],
      ['« Et pour les plannings, on fait comment ? »', '', () => ({a: '« … Merci pour les félicitations. » Aïe.', rel: -9, mood: -8, mem: 'Tu as parlé planning quand [il/elle] t’a annoncé son bébé', mv: -8})]]}),
    (p, B) => ({q: '« On cherche un prénom. {me}, t’as une idée ? Mais pas un nom de sauce. »', r: [
      ['« Samouraï. »', '', () => ({a: '« J’AI DIT PAS UNE SAUCE. » Toute la cuisine s’y met.', rel: 6, mood: 8})],
      ['Proposer le prénom de ta grand-mère', '', () => ({a: '« … C’est vraiment beau, en fait. » Il est sur la liste.', rel: 8, mood: 8})],
      ['Organiser une cagnotte', B ? '150 €' : '30 €', () => ({a: 'La poussette est arrivée en trois jours. Avec un porte-gobelet.', rel: 11, mood: 12, cash: B ? -150 : -30, mor: 2, mem: 'Tu as lancé la cagnotte pour son bébé'})]]}),
    p => ({q: '« IL EST LÀ ! 3,4 kg ! Il a tes oreilles ! Non, je rigole. »', r: [
      ['« Profite. On se revoit dans trois mois. »', 'Congé bien mérité', () => ({a: 'Une photo par jour. Tu as dû vider ton téléphone.', rel: 12, mood: 14, loyal: 14, end: 1, f: q => { q.off = 3; q.sit = 'solo' === q.sit ? 'solo' : q.sit; }})],
      ['Passer à la maternité avec un burger', '', () => ({a: 'L’infirmière a dit non. Le burger a disparu quand même.', rel: 14, mood: 14, happy: 6, end: 1, f: q => { q.off = 2; }, mem: 'Tu es venu à la maternité'})]]})]},
  tiktok: {n: 'La chaîne', c: p => p.trait === 'influ' || p.trait === 'comique' || p.hob === 'photo' || p.age < 27, s: [
    (p, B) => ({q: '« Je lance une série : “Confessions d’une frite”. Tu veux faire la voix off ? »', r: [
      ['Faire la voix off, à fond', '', () => ({a: '« Je suis née dans un sac de cinq kilos… » Culte.', rel: 9, mood: 10, happy: 4, fl: {tk: 0.25}, mem: 'Tu as fait la voix off de sa frite'})],
      ['« Oui, mais jamais pendant le service. »', '', () => ({a: '« Règle acceptée, producteur. »', rel: 6, mood: 6, fl: {tk: 0.1}})],
      ['« Pas de téléphone ici. »', '', () => ({a: 'La frite se tait. Pour toujours.', rel: -7, mood: -9, fl: {tk: -0.3}})]]}),
    (p, B, u) => chance(0.55 + (p.fl.tk || 0)) ? {q: '« 1,2 MILLION DE VUES ! Les gens reconnaissent ma frite dans la rue ! »', r: [
      [B ? 'Faire venir les fans au resto' : 'Fêter ça avec l’équipe', '', () => ({a: B ? 'Une file de jeunes veut photographier LA frite.' : 'Même le manager imite la voix. Mal.', rel: 8, mood: 13, dem: B ? 0.12 : 0, N: B ? 1 : 0, rep: 2, fl: {tkw: 1}, f: () => ach('viral')})],
      ['« Garde la tête froide. »', '', () => ({a: '« C’est ma frite qui a pris la grosse tête. »', rel: 5, mood: 8, fl: {tkw: 1}})]]}
      : {q: '« 14 vues. Dont 9 de ma mère. »', r: [
      ['« Donc 5 vrais fans ! »', '', () => ({a: '« Présenté comme ça… » [Il/Elle] prépare déjà l’épisode 2.', rel: 7, mood: 8})],
      ['« T’essaieras autre chose. »', '', () => ({a: '« Ouais… » La frite prend sa retraite.', rel: 1, mood: -3})]]},
    (p, B) => p.fl.tkw ? {q: '« Une marque me propose un contrat à plein temps. De la vidéo. Je fais quoi ? »', r: [
      ['« Prends-le, et cite-nous ! »', '[Il/Elle] part, avec un dernier cadeau', () => ({a: 'Sa vidéo d’adieu fait deux millions de vues. Ton resto est au fond.', rel: 13, dem: B ? 0.15 : 0, rep: 3, end: 1, f: q => leaveTeam(q, 'contact')})],
      ['« Mi-temps ici, mi-temps là-bas ? »', '', () => ({a: 'Ils acceptent. La frite a désormais un agent.', rel: 9, mood: 10, nrj: -10, end: 1})]]}
      : {q: '« J’ai compris un truc : je filme mieux que je ne joue. Je pourrais faire des photos pour le resto ? »', r: [
      ['Lui confier les photos', '', () => ({a: 'Tes burgers n’ont jamais eu l’air aussi bons.', rel: 8, mood: 11, dem: B ? 0.05 : 0, perf: B ? 0 : 2, end: 1})],
      ['« On verra. »', '', () => ({a: '« Ok, on verra. » Personne ne verra.', rel: -3, end: 1})]]}]},
  concours: {n: 'Le concours', c: p => p.trait === 'perfect' || p.hob === 'cuisine' || (p.sk && p.sk.montage > 60) || p.trait === 'machine', s: [
    (p, B) => ({q: '« Y’a un concours régional du meilleur burger. J’aimerais m’entraîner ici après la fermeture. »', r: [
      ['Lui laisser les clés et des ingrédients', B ? '120 €' : 'Tu te portes garant', () => ({a: 'À 2 h du matin, ça sent divinement bon jusque dans la rue.', rel: 10, mood: 11, co: B ? -120 : 0, boss: B ? 0 : -1, up: {montage: 6, grill: 4}, fl: {cc: 0.3}, mem: 'Tu l’as laissé[/e] s’entraîner la nuit'})],
      ['Goûter tous ses essais', 'Santé −, bonheur +', () => ({a: 'Le numéro 14 est un chef-d’œuvre. Le numéro 9 était un crime.', rel: 9, mood: 9, health: -2, happy: 3, up: {montage: 4}, fl: {cc: 0.2}})],
      ['« Trop de paperasse. »', '', () => ({a: '« D’accord… » [Il/Elle] s’entraîne dans sa salle de bain.', rel: -4, mood: -6, fl: {cc: -0.1}})]]}),
    p => ({q: '« C’est demain. J’ai les mains qui tremblent. J’hésite entre raclette-oignon et bleu-poire. »', r: [
      ['« Raclette-oignon. Le peuple d’abord. »', '', () => ({a: '« Le peuple d’abord. » C’est décidé.', rel: 6, mood: 7, fl: {cc2: chance(0.6) ? 0.15 : -0.05}})],
      ['« Bleu-poire. Surprends-les. »', '', () => ({a: '[Il/Elle] a déjà la poire en main.', rel: 6, mood: 7, fl: {cc2: chance(0.45) ? 0.3 : -0.1}})],
      ['« Celui que ta mère préfère. »', '', () => ({a: '[Il/Elle] l’appelle. Elle a voté. C’est réglé.', rel: 9, mood: 10, fl: {cc2: 0.1}})]]}),
    (p, B, u) => { const w = chance(0.35 + (p.fl.cc || 0) + (p.fl.cc2 || 0) + (p.sk.montage - 50) / 200); return w ? {q: '« PREMIER PRIX ! Le jury a pleuré ! Y’en a un qui a demandé ma main ! »', r: [
      B && ownB() ? ['Mettre son burger à la carte', 'Avec son prénom dessus', () => ({a: '« Le {p} ». Rupture de stock le premier soir.', rel: 13, mood: 17, N: 3, dem: 0.1, end: 1, loyal: 15, f: q => { S.co.brand.items.push('Le ' + first(q)); S.co.brand.rd = Math.min(10, S.co.brand.rd + 1); logm('🏅 ' + first(q) + ' gagne le concours régional du meilleur burger'); }, mem: 'Son burger porte son nom à ta carte'})] : ['Exposer la coupe au comptoir', '', () => ({a: 'Elle brille entre les pailles et la moutarde.', rel: 10, mood: 15, rep: 2, dem: B ? 0.06 : 0, perf: B ? 0 : 2, end: 1, loyal: 10})],
      ['Le crier dans tout le quartier', '', () => ({a: 'Tu as perdu ta voix. Ça valait le coup.', rel: 9, mood: 13, rep: 1, dem: B ? 0.05 : 0, end: 1})]]}
      : {q: '« Quatrième. À un point du podium. Le juge n’aimait pas les cornichons. »', r: [
      ['« On va lui envoyer un bocal. »', '', () => ({a: 'Le bocal est parti. Sans mot. Très élégant.', rel: 9, mood: 9, end: 1})],
      ['« Quatrième de la région, quand même ! »', '', () => ({a: '« … C’est vrai que dit comme ça… »', rel: 7, mood: 10, up: {montage: 3}, end: 1})]]}; }]},
  casier: {n: 'Son passé', c: p => p.age > 22, s: [
    (p, B) => ({q: '« Avant que tu l’apprennes autrement : j’ai fait huit mois de prison, y’a longtemps. Voilà. »', r: [
      ['« Merci de me l’avoir dit. Ça change rien. »', '', () => ({a: '[Il/Elle] ne s’attendait pas à ça. Vraiment pas.', rel: 13, mood: 12, loyal: 18, mem: 'Tu ne l’as pas jugé[/e] sur son passé'})],
      ['« T’as fait quoi ? »', '', () => ({a: 'Une bêtise de jeunesse, une voiture, une nuit. [Il/Elle] raconte tout, d’une traite.', rel: 7, mood: 4, loyal: 6})],
      S.mil && S.mil.on ? ['« J’ai peut-être un autre boulot pour toi. »', 'Vers ton équipe de l’ombre', () => chance(0.5) ? {a: '« J’avais dit plus jamais. Mais toi, je te fais confiance. »', end: 1, f: q => { if (!toShadow(q)) note('Ton équipe de l’ombre est au complet.'); }} : {a: '« Non. J’ai changé. Me redemande jamais ça. »', rel: -14, mood: -10, mem: 'Tu as voulu [le/la] faire replonger', mv: -12}] : ['Prendre un peu de distance', '', () => ({a: 'Tu fais attention à la caisse. [Il/Elle] l’a remarqué.', rel: -9, mood: -11, loyal: -10})]]}),
    (p, B) => ({q: 'Un client reconnaît {p} et lance bien fort : « Vous embauchez des taulards, ici ? »', r: [
      ['« Le seul problème ici, monsieur, c’est vous. »', '', () => ({a: 'La salle applaudit. Le client part sans ses frites.', rel: 14, mood: 14, loyal: 15, rep: 1, R: B ? -0.03 : 0, boss: B ? 0 : -1, mem: 'Tu l’as défendu[/e] devant tout le monde'})],
      ['Calmer le jeu discrètement', '', () => ({a: 'Le client se rassoit. {p} a tout entendu quand même.', rel: 3, mood: -3})],
      ['Ne rien dire', '', () => ({a: 'Le silence a fait plus de mal que la phrase.', rel: -10, mood: -13, mem: 'Tu n’as rien dit quand on l’a insulté[/e]', mv: -10})]]}),
    p => ({q: '« Mon conseiller de réinsertion veut écrire un article sur moi. Sur nous, en fait. »', r: [
      ['Accepter l’interview à deux', '', () => ({a: '« Le resto de la deuxième chance ». Page 3, avec photo.', rel: 11, mood: 12, rep: 4, N: 1, dem: 0.04, end: 1, loyal: 12})],
      ['« C’est ton histoire, raconte-la seul[/e]. »', '', () => ({a: '[Il/Elle] parle de toi quand même. Deux paragraphes.', rel: 8, mood: 9, rep: 1, end: 1})]]})]},
  japon: {n: 'Le grand voyage', c: p => p.hob === 'voyage' || p.dream === 'monde' || p.hob === 'manga', s: [
    p => ({q: '« J’économise pour partir au Japon. J’ai un bocal. Il y a 312 € et un bouton. »', r: [
      ['Ajouter 50 € dans le bocal', '50 €', () => ({a: '« Un jour je te ramènerai un katana. » En plastique, tu espères.', rel: 9, mood: 10, cash: -50, mem: 'Tu as mis 50 € dans son bocal du Japon'})],
      ['Lui apprendre à dire « frites » en japonais', '', () => ({a: '« Furaido poteto. » Tout le monde le dit, maintenant.', rel: 6, mood: 8, happy: 2})],
      ['« Et le bouton ? »', '', () => ({a: '« Il porte bonheur. » C’est dit très sérieusement.', rel: 4, mood: 4})]]}),
    (p, B) => ({q: '« J’ai mon billet ! Mais… c’est pour six semaines. »', r: [
      ['« Pars. On t’attend. »', 'Absent[/e] 2 mois', () => ({a: 'Tu reçois 214 photos de temples et 380 photos de nourriture.', rel: 12, mood: 16, loyal: 14, fl: {jp: 1}, f: q => { q.off = 2; }, mem: 'Tu l’as laissé[/e] partir au Japon'})],
      ['« Trois semaines, pas plus. »', 'Absent[/e] 1 mois', () => ({a: '« C’est déjà énorme. Merci ! »', rel: 6, mood: 10, fl: {jp: 1}, f: q => { q.off = 1; }})],
      ['« Pas en haute saison. »', '', () => ({a: 'Le bocal retourne sur l’étagère. Le bouton aussi.', rel: -10, mood: -14, loyal: -8, end: 1, mem: 'Tu lui as fait annuler le Japon', mv: -11})]]}),
    (p, B) => ({q: '[Il/Elle] revient avec une valise pleine de sauces. « J’ai une idée de burger. Ça va tout changer. »', r: [
      B && ownB() ? ['Tester son burger japonais', '', () => chance(0.7) ? {a: '« Le Tokyo ». Les clients font la queue avec un mot de passe.', rel: 11, mood: 14, N: 2, dem: 0.08, end: 1, f: () => { S.co.brand.items.push('Le Tokyo'); S.co.brand.rd = Math.min(10, S.co.brand.rd + 1); }} : {a: 'Le wasabi était peut-être un peu dosé. Une ambulance est passée.', rel: 7, mood: 5, R: -0.05, end: 1}] : ['Goûter toutes les sauces', '', () => ({a: 'La numéro 7 t’a fait voir le mont Fuji.', rel: 9, mood: 11, happy: 4, end: 1})],
      ['Écouter toutes ses histoires', '', () => ({a: 'Deux heures. Tu as appris à plier une serviette en grue.', rel: 9, mood: 10, end: 1})]]})]},
  parents: {n: 'Ses parents', c: p => p.age < 32, s: [
    p => ({q: '« Mes parents pensent que je suis “assistant[/e] de direction”. Ils viennent manger ici samedi. »', r: [
      ['Jouer le jeu : cravate et dossiers', 'Mensonge risqué', () => chance(0.55) ? {a: '« Votre [fils/fille] est indispensable. » Son père a hoché la tête. Longtemps.', rel: 11, mood: 12, mem: 'Tu as joué la comédie devant ses parents'} : {a: 'Un client crie : « Hé, le roi des frites ! » Silence de cathédrale.', rel: 5, mood: -6}],
      ['« Dis-leur la vérité, y’a pas de honte. »', '', () => ({a: 'Sa mère a goûté les frites. « C’est toi qui fais ça ? C’est bon. »', rel: 9, mood: 11, mem: 'Tu l’as aidé[/e] à dire la vérité à ses parents'})],
      ['« Je préfère pas m’en mêler. »', '', () => ({a: '[Il/Elle] a servi ses parents en se cachant derrière un menu.', rel: -3, mood: -5})]]}),
    p => ({q: 'Son père revient, seul. Il te demande : « Honnêtement. [Il/Elle] est [bon/bonne] ? »', r: [
      ['« Un des meilleurs que j’aie vus. »', '', () => ({a: 'Il n’a rien répondu. Il a laissé 20 € de pourboire et il est parti en souriant.', rel: 13, mood: 15, cash: 0, mem: 'Tu as parlé en bien de [lui/elle] à son père'})],
      ['« [Il/Elle] progresse vite. »', '', () => ({a: '« Hmm. C’est de famille. »', rel: 7, mood: 8})],
      ['« Ça dépend des jours. »', '', () => ({a: '{p} l’a appris le soir même. Tu l’as senti passer.', rel: -10, mood: -12})]]}),
    p => ({q: '« Mon père m’a dit qu’il était fier de moi. C’est la première fois de ma vie. »', r: [
      ['Ne rien dire et [le/la] serrer dans tes bras', '', () => ({a: 'Derrière, quelqu’un renifle. C’est toute la cuisine.', rel: 13, mood: 18, mor: 4, happy: 5, end: 1, loyal: 12})],
      ['« Il en a mis, du temps. »', '', () => ({a: '« Toutes ces années ! » Un rire, une larme, les deux.', rel: 9, mood: 14, end: 1})]]})]},
  chien: {n: 'Le chien', s: [
    (p, B) => ({q: 'Un « ouaf » sort du casier de {p}. « … C’est mon téléphone. » Le téléphone remue la queue.', r: [
      ['« Il s’appelle comment, ton téléphone ? »', '', () => ({a: '« Nugget. Je l’ai trouvé hier sous la pluie. »', rel: 9, mood: 9, fl: {dog: 1}, mem: 'Tu as couvert Nugget le chien'})],
      ['« Pas d’animal ici, c’est la loi. »', '', () => ({a: '« Je sais… Je [le/la] ramène chez moi. Enfin, le chien. »', rel: -2, mood: -4, fl: {dog: 1}})],
      ['Lui apporter de l’eau, discrètement', '', () => ({a: 'Nugget t’a choisi. C’est comme ça, on ne choisit pas.', rel: 11, mood: 11, happy: 3, fl: {dog: 1}})]]}),
    (p, B, u) => ({q: 'Nugget s’est échappé. Il est dans la salle. Il a un steak. Les clients filment.', r: [
      ['Crier « C’est une animation ! »', '', () => chance(0.6) ? {a: 'Applaudissements. Nugget salue. Il est très professionnel.', rel: 9, mood: 10, dem: B ? 0.08 : 0, rep: 2} : {a: 'Une dame demande le registre d’hygiène. Nugget lui rend le steak.', rel: 6, mood: 2, R: B ? -0.08 : 0, boss: B ? 0 : -4}],
      ['Le poursuivre', '', () => ({a: 'Quatre tours de salle. Nugget a gagné. Tu as perdu une chaussure.', rel: 7, mood: 8, health: 1, happy: 3})],
      ['Faire semblant de ne pas le connaître', '', () => ({a: 'Nugget vient s’asseoir sur ton pied et te regarde.', rel: 3, mood: 4})]]}),
    (p, B, u) => ({q: '« Les clients demandent Nugget. On pourrait en faire la mascotte ? Sur la terrasse, évidemment. »', r: [
      [B ? 'Imprimer sa tête sur les sacs' : 'Soutenir l’idée devant le manager', B ? '600 €' : '', () => ({a: B ? 'Les enfants gardent les sacs. Les adultes aussi, mais ils ne le disent pas.' : 'Le manager a dit non. Puis Nugget l’a regardé. Le manager a dit oui.', rel: 11, mood: 14, co: B ? -600 : 0, dem: B ? 0.08 : 0, N: B ? 1 : 0, rep: 1, boss: B ? 0 : 3, end: 1, mem: 'Nugget est devenu la mascotte grâce à toi'})],
      ['« Il a surtout droit à une retraite tranquille. »', '', () => ({a: 'Nugget dort désormais sur un vrai canapé. Il prend toute la place.', rel: 7, mood: 9, end: 1})]]})]}
};
// ---------- Ouvrir un épisode ----------
function storyModal(p) {
  vivify(p); const st = p.story, B = p.role === 'crew' || p.role === 'mgr' || p.role === 'zon', u = B && S.co ? S.co.units.find(x => x.id === p.unit) : null;
  let sc = null;
  for (let i = 0; i < 6 && !sc; i++) {
    if (!st.k || !STORIES[st.k] || st.s >= STORIES[st.k].s.length) {
      const pool = Object.keys(STORIES).filter(k => !p.done.includes(k) && (!STORIES[k].c || STORIES[k].c(p)) && !(p.role === 'contact' && ['sonresto', 'etudes', 'tiktok', 'amour'].includes(k))); const near = teammates(p).map(x => x.story && x.story.k);
      const k = pick(pool.filter(x => !near.includes(x)).length ? pool.filter(x => !near.includes(x)) : pool); if (!k) { p.done = []; continue; } st.k = k; st.s = 0;
    }
    sc = STORIES[st.k].s[st.s](p, B, u); if (!sc) { p.done.push(st.k); st.k = null; st.s = 0; }
  }
  if (!sc) { st.at = S.t + 6; return talkModal(p); }
  const p2 = sc.p2 || null, name = STORIES[st.k].n, nEp = STORIES[st.k].s.length;
  return {e: '❗', cat: 'talk', title: first(p) + ' : ' + name.toLowerCase(), text: `<p class="mut sm">Épisode ${st.s + 1} sur ${nEp}</p>` + (/^«|^\[Il/.test(sc.q) ? bub(p, Gh(p, sc.q, p2)) : `<div class="narr">${face(p, 52, uniform(p))}<p>${Gh(p, sc.q, p2)}</p></div>`),
    choices: sc.r.map(([l, h, f]) => ({l: G(p, l, p2), s: h ? G(p, h, p2) : '', f: () => {
      const o = f(), a = Gh(p, o.a, p2); if (o.mem) o.mem = G(p, o.mem, p2);
      st.s++; st.at = S.t + ri(2, 4); if (o.end || st.s >= STORIES[st.k].s.length) { p.done.push(st.k); if (p.done.length > 8) p.done.shift(); st.k = null; st.s = 0; st.at = S.t + ri(6, 12); if (!o.keepQuiet) { S.flags.stories = (S.flags.stories || 0) + 1; if (S.flags.stories >= 5) ach('confident'); } }
      const c = chips(E(p, o)); return talkEnd(p, /^«/.test(l) ? esc(G(p, l, p2)) : '', a, c); }}))};
}
const teammates = p => p.role === 'crew' ? crewChars().filter(x => x.unit === p.unit && x !== p) : jobTeam().filter(x => x !== p);
