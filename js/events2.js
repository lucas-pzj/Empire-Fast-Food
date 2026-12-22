'use strict';
// ===================== ENCORE DES ÉVÉNEMENTS : au boulot, dans la vie, au resto =====================
{
  const libre = () => S.crime.prison <= 0, M = (e, cat, title, text, choices) => ({e, cat, title, text, choices}), J = (id, w, cd, m, c) => EVENTS.push({id, w, cd, c: c ? () => isEmp() && c() : isEmp, m}), V = (id, w, cd, m, c) => EVENTS.push({id, w, cd, c: c ? () => libre() && c() : libre, m}), B = (id, w, cd, m, c) => EVENTS.push({id, w, cd, c: c ? () => isBoss() && c() : isBoss, m});
  // ----- Au boulot -----
  J('tombola', 1.2, 26, () => M('🎟️', 'job', 'La tombola du siège', 'Premier prix : une semaine au ski. Dernier prix : un tapis de souris en forme de steak.', [
    {l: 'Un ticket', s: '5 €', f: () => chance(0.05) ? ok('LE SKI ! Tu as gagné LE SKI !', {cash: -5, happy: 18, stress: -15}) : ok(pick(['Rien. Mais tu as eu de l’espoir pendant deux jours.', 'Un tapis de souris en forme de steak. Il sent même un peu.']), {cash: -5, happy: 1})},
    {l: 'Dix tickets', s: '50 €', f: () => chance(0.3) ? ok('Deuxième prix : une friteuse de salon. Elle fait du bruit la nuit.', {cash: -50, happy: 8}) : ok('Dix tickets, dix tapis de souris. Ton salon est pavé de steaks.', {cash: -50, happy: 2})},
    {l: 'En vendre aux collègues', s: 'Manager +', f: () => ok('94 tickets vendus. Le siège t’envoie une lettre. Et un tapis de souris.', {rel: 6, perf: 2, stress: 2})}]));
  J('inventaire', 1.4, 20, () => M('📋', 'job', 'L’inventaire de nuit', 'Il manque 40 kilos de frites et un frigo. Un frigo entier. Le manager veut un rapport pour 6 h.', [
    {l: 'Compter chaque frite', s: 'Heures sup, nuit blanche', f: () => ok('À 5 h 48, tu retrouves le frigo. Derrière l’autre frigo.', {cash: inf(95), perf: 6, stress: 6, health: -1})},
    {l: 'Arrondir', f: () => chance(0.6) ? ok('« Environ. » Un beau mot. Personne n’a rien dit.', {stress: -1}) : ok('Le siège a recompté. « Environ » n’est pas un chiffre.', {perf: -5, rel: -5})},
    {l: 'Enquêter sur le frigo', f: () => ok('C’était le manager. Il déménageait. Gros silence, petite prime.', {cash: inf(80), rel: 3, happy: 3})}]));
  J('potefaim', 1.3, 22, () => M('🧑‍🤝‍🧑', 'job', 'Un pote qui a faim', '« Tu me mets la carte, vite fait ? Entre nous ? » Il a ramené des potes à lui. Ils sont onze.', [
    {l: 'Non, désolé', f: () => ok('Il boude. Puis il paie. Puis il revient, parce que c’est bon.', {perf: 2, happy: -1})},
    {l: 'Un menu, un seul, coupé en douze', f: () => chance(0.7) ? ok('Ils ont partagé comme des naufragés. C’était très émouvant.', {happy: 5}) : ok('Le manager a vu le couteau. « On en reparle. »', {rel: -6, perf: -2})},
    {l: 'Open bar', s: 'Très mauvaise idée', f: () => { if (S.job) S.job.warn++; return ok('Douze ventres pleins, un avertissement.', {happy: 7, rel: -10}); }}]));
  J('uniforme', 1.2, 30, () => M('🧥', 'job', 'Le nouvel uniforme', 'Le siège a tout changé. C’est marron. Et moutarde. Et il y a une cape.', [
    {l: 'Le porter avec fierté', f: () => ok('Sur toi, bizarrement, ça passe. Le siège utilise ta photo.', {rep: 2, rel: 4, happy: 2})},
    {l: 'Perdre la cape « par accident »', f: () => ok('Elle est tombée dans la friteuse. Elle est croustillante.', {happy: 5, rel: -2})},
    {l: 'Lancer une pétition', f: () => chance(0.5) ? ok('4 000 signatures. La cape est retirée. Tu es un héros sans cape.', {rep: 4, happy: 5, rel: -3}) : ok('Onze signatures, dont trois de la même personne. C’était toi.', {happy: 1, rel: -2})}]));
  J('novice', 1.5, 16, () => M('🐣', 'job', 'Premier jour', 'On te confie un petit nouveau. Il tient le balai à l’envers et te regarde comme une star.', [
    {l: 'Tout lui montrer, calmement', f: () => ok('Le soir, il fait tourner la caisse. Il t’appelle « maître ». Ça te va.', {skill: 1.5, rel: 4, happy: 4, stress: 2})},
    {l: 'L’envoyer chercher du « liant à frites »', f: () => ok('Il est revenu avec. On ne sait pas ce que c’est. On a peur.', {happy: 6, rel: -1})},
    {l: 'Le laisser observer', f: () => ok('Il a observé. Très bien. Pendant sept heures.', {perf: -2, stress: -2})}]));
  J('coupure', 1.3, 22, () => M('🕯️', 'job', 'Plus de courant', '12 h 34, noir complet. Quarante clients, un seul téléphone avec de la batterie, et une friteuse qui refroidit.', [
    {l: 'Service à la bougie', f: () => ok('« C’est romantique », dit un routier à un autre routier. Trois demandes en mariage.', {perf: 6, rep: 2, happy: 5, stress: 4})},
    {l: 'Chercher le disjoncteur', f: () => chance(0.6) ? ok('Un bouton. Un seul. On t’appelle « l’électricien », désormais. Pour toujours.', {skill: 2, rel: 6}) : ok('C’était tout le quartier. Tu as quand même réussi à casser le disjoncteur.', {rel: -3, stress: 3})},
    {l: 'Fermer et manger les glaces', f: () => ok('Avant qu’elles fondent. Par respect pour elles.', {happy: 7, health: -1, perf: -3})}]));
  J('piscine', 1.2, 24, () => M('🔵', 'job', 'L’enfant de la piscine à balles', 'Il refuse de sortir. Depuis trois heures. Il a déjà négocié des nuggets. Il en veut d’autres.', [
    {l: 'Entrer le chercher', f: () => ok('Il t’a convaincu de rester. Vous avez construit un fort. On t’a appelé au micro.', {happy: 8, perf: -3})},
    {l: 'Négocier', f: () => ok('Un jouet, une glace et un traité de paix. Signé au feutre.', {skill: 1, rep: 1, stress: 2})},
    {l: 'Appeler les parents', f: () => ok('Ils étaient dans la piscine aussi.', {happy: 4})}]));
  J('parking2', 1.3, 18, () => M('🚙', 'job', 'Ça chauffe sur le parking', 'Deux automobilistes se battent pour une place. Enfin, ils se poussent. Enfin, ils se crient des noms d’oiseaux.', [
    {l: 'T’interposer', f: () => chance(0.65) ? ok('Deux cafés et une voix de documentaire animalier : ils se calment.', {rep: 3, rel: 4, stress: 3}) : ok('Un rétroviseur t’a touché l’épaule. Il s’est excusé. Le rétroviseur.', {health: -5, rep: 2, stress: 4})},
    {l: 'Appeler la police', f: () => ok('Elle arrive. Elle commande. Elle repart. La place est à elle.', {stress: 1, rel: 1})},
    {l: 'Bloquer la place avec un cône', f: () => ok('Personne ne gagne contre un cône.', {happy: 4, rel: 2})}]));
  const titre = () => ok('19 secondes. DIX-NEUF. Tu es champion de France. La coupe a la forme d’un cornichon.', {rep: 8, happy: 14, stress: 6, perf: 6, cash: inf(1500)});
  J('champ', 1.2, 30, () => { const p = mate(); return M('🏆', 'job', 'Le championnat du burger', 'Le concours national du burger le plus rapide. Le record : 21 secondes. Ton manager t’a déjà inscrit. En majuscules.', [
    {l: 'T’entraîner tous les soirs', s: 'Dépend de ta compétence', f: () => chance(clamp(0.2 + S.skill / 170 + ((jsk() || {}).montage || 30) / 320, 0.1, 0.8)) ? titre() : ok('Quatrième. Le troisième avait trois mains, visiblement.', {skill: 2, stress: 6, happy: 2, rep: 2})},
    {l: 'Y aller au talent', f: () => chance(0.18) ? titre() : ok('Le steak est parti dans le public. Quelqu’un l’a attrapé. Ovation.', {happy: 5, rep: 1})},
    {l: 'Tomber malade ce jour-là', f: () => ok(p ? G(p, '{p} y est allé[/e] à ta place. Il y a une coupe. Elle est dans son casier.') : 'Quelqu’un d’autre a la coupe. Il la sort à chaque pause.', {rel: -4})}]); }, () => S.skill >= 10);
  J('nuggets200', 1.1, 28, () => M('🕶️', 'job', 'Deux cents nuggets', 'Une voiture aux vitres noires. Une voix grave : « Deux cents nuggets. Et la sauce, tu sais laquelle. » Tu ne sais pas laquelle.', [
    {l: 'Demander un autographe', f: () => ok('« Pour qui ? » Tu as oublié ton prénom. C’est signé « Pour Euh ».', {happy: 6})},
    {l: 'Toutes les sauces. Toutes.', f: () => ok('Il te cite dans son album. Enfin, il dit « sauce ». La sauce, c’est toi.', {rep: 5, perf: 3, stress: 3})},
    {l: 'Le faire patienter comme tout le monde', f: () => ok('« J’aime bien. Personne ne me fait jamais attendre. » Cinquante euros de pourboire.', {cash: 50, rep: 1, happy: 3})}]));
  J('planning7', 1.4, 18, () => M('🗓️', 'job', 'Erreur de planning', 'Le logiciel t’a mis sur sept jours. Et sur trois restos. En même temps. « C’est l’ordinateur », dit le manager.', [
    {l: 'Y aller quand même', s: 'Grosse paie, corps détruit', f: () => ok('Tu as dormi dans la réserve, entre le ketchup et la mayo. Côté ketchup.', {cash: Math.round(jobSalary() * 0.25), perf: 8, stress: 14, health: -5, rel: 6})},
    {l: 'Refaire le planning toi-même', f: () => ok('Il tient sur une page. L’équipe pleure de joie. On te le demande tous les mois, maintenant.', {skill: 2, rel: 5, perf: 3, stress: 3})},
    {l: 'Sortir le Code du travail', f: () => ok('Page 212. Surlignée. Le manager recule.', {rel: -5, stress: -4, rep: 1})}]));
  J('billet', 1.2, 26, () => M('💶', 'job', 'Un billet de trop', 'Une cliente pressée te donne deux billets de 100 € au lieu de deux billets de 10 €. Elle est déjà dans sa voiture.', [
    {l: 'Courir derrière la voiture', f: () => ok('Deux feux rouges et un point de côté. Elle pleure. Toi aussi, à cause du point de côté.', {rep: 4, happy: 6, health: -1, rel: 3})},
    {l: 'Les mettre au coffre, au cas où', f: () => ok('Elle est revenue le lendemain. Elle a écrit au siège. En bien.', {rel: 4, perf: 3, rep: 1})},
    {l: 'Les garder. Tout court.', s: 'Risqué', f: () => { if (chance(0.35)) { if (S.job) S.job.warn++; return ok('Elle est revenue. Avec sa sœur. Qui est juge.', {rel: -12, rep: -4}); } return ok('180 € de plus. Et un drôle de goût.', {cash: 180, happy: -4, heat: 3}); }}]));
  J('presse', 1.1, 30, () => M('🎙️', 'job', 'Une journaliste au comptoir', 'Elle enquête sur les conditions de travail dans les fast-foods. « Votre témoignage restera anonyme. » Elle a déjà noté ton prénom.', [
    {l: 'Tout raconter', f: () => chance(0.5) ? ok('En une : « Une source anonyme au beau sourire ». Le manager a tout de suite compris.', {rep: 5, rel: -10, happy: 4}) : ok('Ton histoire a fait bouger les choses : une vraie pause pour tout le monde.', {rep: 6, stress: -6, happy: 6})},
    {l: 'Dire que tout est parfait', f: () => ok('Elle a levé un sourcil. Le siège, lui, a encadré l’article.', {rel: 8, rep: -2})},
    {l: 'Ne parler que de la machine à glaces', f: () => ok('Trois pages. Un prix de journalisme. La machine est toujours en panne.', {happy: 7, rep: 3})}]));
  J('reveillon', 8, 23, () => M('🎄', 'job', 'Le service du 24', 'Il faut quelqu’un pour le soir du 24 décembre. La salle de pause est devenue très silencieuse. Et très vide.', [
    {l: 'Te porter volontaire', s: 'Payé double', f: () => ok('Un routier, une infirmière, un veuf et toi. Vous avez mis une nappe. C’était doux.', {cash: inf(140), rel: 8, happy: 6, stress: 2})},
    {l: 'Tirer à la courte frite', f: () => chance(0.4) ? ok('La plus courte est pour toi. Elle était bonne, en plus.', {cash: inf(140), happy: -3, rel: 3}) : ok('Pas toi ! Ce soir-là, tu chantes sous la douche.', {happy: 6})},
    {l: 'Disparaître', f: () => ok('Tu es passé par la fenêtre des toilettes. En chaussettes.', {happy: 4, rel: -5})}]), () => S.m === 11);
  J('fournaise', 2, 11, () => M('🥵', 'job', '43 degrés en cuisine', 'Le thermomètre a fondu. Le grill te semble frais. Quelqu’un fait cuire un œuf sur le carrelage, pour voir.', [
    {l: 'Tenir bon', f: () => ok('Tu as transpiré ton poids en eau. Le manager t’a applaudi. Mollement, à cause de la chaleur.', {perf: 5, health: -5, stress: 4, rel: 3})},
    {l: 'Réunion générale dans la chambre froide', f: () => ok('La meilleure réunion de l’année. Personne ne voulait en sortir.', {happy: 7, stress: -4, perf: -2})},
    {l: 'Exiger des ventilateurs', f: () => chance(0.6) ? ok('Trois ventilateurs. On leur a donné des prénoms.', {rel: -2, happy: 5, health: 1}) : ok('On t’a donné un éventail. Avec le logo.', {rel: -3, happy: 1})}]), () => [5, 6, 7].includes(S.m));
  J('mystere2', 1.3, 20, () => M('🕵️', 'job', 'L’homme au carnet', 'Un homme en costume te regarde travailler depuis vingt minutes. Il n’a rien commandé. Il prend des notes.', [
    {l: 'Aller lui parler', f: () => chance(0.5) ? ok('Client mystère. « Meilleur service depuis 2019. » Tu reçois une médaille. Une vraie.', {perf: 8, rep: 2, rel: 5}) : ok('Il écrit un roman. Tu es dedans. Tu meurs au chapitre 4.', {happy: 5})},
    {l: 'Être irréprochable', f: () => ok('Tu as souri pendant quatre heures. Tu as mal aux joues. Il attendait juste sa femme.', {perf: 4, stress: 3})},
    {l: 'L’observer en retour', f: () => ok('Vous vous êtes fixés. Longtemps. Il a craqué et commandé des nuggets. Tu as gagné.', {happy: 6, stress: -1})}]));
  J('cornichons', 1.2, 26, () => M('🥒', 'job', '9 000 cornichons', 'Une erreur de livraison. Le livreur est déjà reparti. Très vite.', [
    {l: 'Inventer le burger tout cornichon', f: () => chance(0.5) ? ok('Un succès absurde. Des gens viennent de trois départements. Ils ne sourient jamais.', {perf: 7, rep: 2, happy: 5}) : ok('Personne n’en a voulu. Même pas les mouettes du parking.', {happy: 3, perf: -1})},
    {l: 'En offrir à chaque client', f: () => ok('« Un cornichon ? » Tu l’as dit 1 140 fois. Tu le dis encore en dormant.', {stress: 5, rep: 2, perf: 2})},
    {l: 'Essayer de les rendre', f: () => ok('Le fournisseur refuse. Ils sont toujours là. Ils attendent.', {rel: 1})}]));
  // ----- Dans la vie -----
  V('batterie', 1, 34, () => M('🥁', 'life', 'Le voisin du dessus', 'Il apprend la batterie. Il ne connaît qu’un morceau. Il le commence très bien.', [
    {l: 'Monter lui parler', f: () => ok('Il s’appelle Denis. Il vit seul depuis un an. Il jouera l’après-midi, et tu passeras boire un café.', {happy: 5, stress: -3})},
    {l: 'Taper au plafond, en rythme', f: () => ok('Il a cru que tu voulais jouer avec lui. Vous avez un concert le 14.', {happy: 6, stress: 2})},
    {l: 'Acheter des bouchons d’oreilles', s: '6 €', f: () => ok('Le silence absolu. Tu rates ton réveil.', {cash: -6, stress: -4, health: 1})}]), () => S.home !== 'parents');
  V('colis', 1, 30, () => M('📦', 'life', 'Votre colis est bloqué', 'Un texto : « Votre colis attend. Payez 1,99 € ici. » Tu n’as rien commandé. Enfin, tu crois.', [
    {l: 'Payer 1,99 €', f: () => chance(0.75) ? ok('Ils ont pris 1,99 €. Puis 340 €. Puis ta bonne humeur.', {cash: -342, happy: -6, stress: 5}) : ok('C’était un vrai colis. Un cadeau de ta tante. Des chaussettes.', {cash: -2, happy: 4})},
    {l: 'Supprimer', f: () => ok('Sage. Ennuyeux, mais sage.', {happy: 1})},
    {l: 'Discuter avec l’arnaqueur', f: () => ok('Trois jours de messages. Il s’est confié. Il veut changer de métier. Tu lui as envoyé une offre d’emploi.', {happy: 8, rep: 1})}]));
  V('dent', 1, 34, () => M('🦷', 'life', 'Une dent', 'Elle n’avait rien dit depuis des années. Cette nuit, elle a beaucoup de choses à dire.', [
    {l: 'Le dentiste, tout de suite', s: fmt(inf(180)), f: () => ok('« Vous mangez beaucoup de frites ? » Impossible de répondre : il avait les deux mains dans ta bouche.', {cash: -inf(180), health: 3, stress: -1})},
    {l: 'Attendre que ça passe', f: () => chance(0.25) ? ok('Ça passe. Pour cette fois.', {stress: 1}) : ok('Ça ne passe pas. Ça s’installe. Ça paierait presque un loyer.', {health: -6, happy: -5})}]));
  V('chat', 1.1, 40, () => M('🐈', 'life', 'Un chat sur le palier', 'Noir et blanc, un bout d’oreille en moins. Il a décidé qu’il habitait ici.', [
    {l: 'L’adopter', s: 'Croquettes et griffades', f: () => { const n = S.flags.cat = pick(['Cheddar', 'Nugget', 'Mayo', 'Panini', 'Potatoes']); logm('🐈 ' + n + ' emménage chez toi'); return ok('Il s’appelle ' + n + '. Il dort déjà sur ta tête.', {cash: -inf(60), happy: 9, stress: -6}); }},
    {l: 'Le nourrir et le laisser repartir', f: () => ok('Il revient tous les mardis. Avec un ami.', {happy: 4})},
    {l: 'Fermer la porte', f: () => ok('Il est passé par la fenêtre. Il te juge.', {happy: 1})}]), () => !S.flags.cat && S.home !== 'parents');
  V('chat2', 1.3, 13, () => { const n = S.flags.cat, x = pick([n + ' a déposé quelque chose sur ton oreiller. C’est petit. C’était vivant.', n + ' a renversé ton verre en te regardant dans les yeux. Lentement.', n + ' s’est coincé dans le store. Il fait semblant que c’était voulu.', 'Le voisin affirme que ' + n + ' vit chez lui. Il a des photos. Beaucoup.']); return M('🐈', 'life', 'Des nouvelles de ' + n, x, [
    {l: 'Le remercier', f: () => ok('Il hausse les épaules. Les chats savent faire ça.', {happy: 4, stress: -4})},
    {l: 'Le gronder', f: () => ok('Il s’endort au milieu de ta phrase.', {happy: 3})},
    {l: 'Faire une vidéo', f: () => chance(0.2) ? ok('Quatre millions de vues. Il a plus d’abonnés que toi. Il le sait.', {rep: 5, happy: 5}) : ok('Douze vues. Il est vexé.', {happy: 2})}]); }, () => !!S.flags.cat);
  V('ex', 0.9, 30, () => { const p = PP(S.partner); return M('📱', 'life', 'Un message à 2 h 14', 'Ton ex. « Tu dors ? » Puis : « Pardon, mauvais numéro. » Puis : « Enfin, non. »', [
    {l: 'Répondre', f: () => { if (p) { p.rel = clamp((p.rel || 50) - 9); return ok('Vous avez parlé jusqu’à 5 h. ' + first(p) + ' n’a pas adoré l’apprendre.', {happy: 1, stress: 4, health: -1}); } return ok('Vous avez parlé jusqu’à 5 h. De rien. C’était bien, et c’est tout.', {happy: 5, health: -1}); }},
    {l: 'Poser le téléphone', f: () => ok('Tu te rendors. Comme quelqu’un de très mature.', {stress: -3, health: 1})},
    {l: '« Je bosse à 7 h »', f: () => ok('« T’as pas changé. » Tu ne sais pas si c’est un compliment.', {happy: 1})}]); }, () => S.age >= 19);
  V('semi', 1, 30, () => M('🏃', 'life', 'Le semi-marathon', 'Un pote t’a inscrit à un semi-marathon. « C’est dans trois mois, t’inquiète. » C’est dans trois semaines.', [
    {l: 'T’entraîner sérieusement', f: () => ok('21 kilomètres. Tu as pleuré au dix-huitième. De joie, officiellement.', {health: 8, happy: 8, stress: -4})},
    {l: 'Le courir déguisé en frite', f: () => ok('Dernier à l’arrivée, mais sur toutes les photos.', {health: 3, happy: 9, rep: 3})},
    {l: 'Tenir le stand de bananes', f: () => ok('Quatre cents bananes distribuées. Le vrai héros de la course, c’est toi.', {happy: 4, rep: 1})}]));
  V('meuble', 1, 32, () => M('🪛', 'life', 'Le meuble en kit', 'Une étagère. Quarante-deux pièces. Une notice avec un bonhomme qui sourit. Il ment.', [
    {l: 'Suivre la notice', f: () => ok('Six heures. Il reste trois vis. On n’en parle pas.', {skill: 1, stress: 3, happy: 2})},
    {l: 'Au feeling', f: () => chance(0.4) ? ok('Ce n’est pas une étagère. C’est mieux. Un artiste te l’achète.', {cash: inf(150), happy: 8}) : ok('Elle tient. Tant que personne ne respire.', {happy: 3, stress: 2})},
    {l: 'Appeler un pote', f: () => ok('Vous l’avez montée à l’envers, en riant. C’est un banc, maintenant.', {happy: 7, stress: -4})}]));
  V('insomnie', 2, 14, () => M('🌙', 'life', 'Trois heures du matin', 'Tu regardes le plafond. Le plafond te regarde. L’un de vous deux pense à la friteuse.', [
    {l: 'Te lever et cuisiner', f: () => ok('Un gâteau au chocolat à 4 h. Tout l’immeuble s’est réveillé de bonne humeur.', {stress: -8, happy: 5})},
    {l: 'Compter les burgers', f: () => ok('Au 812e, tu dors. Tu as commandé le 813e à voix haute.', {stress: -6, health: 2})},
    {l: 'En profiter pour bosser', f: () => ok('Onze mails envoyés. À des gens qui dormaient.', {skill: 1, stress: 4, health: -3})}]), () => S.stress >= 58);
  V('flash', 1, 24, () => M('📸', 'life', 'Flashé', '94 au lieu de 90. Sur la photo, tu chantes.', [
    {l: 'Payer', s: fmt(inf(45)), f: () => ok('Payé. Tu gardes la photo, elle est excellente.', {cash: -inf(45), happy: 1})},
    {l: 'Contester', f: () => chance(0.35) ? ok('Radar mal réglé. Tu as gagné contre l’État. Contre l’ÉTAT.', {happy: 10}) : ok('Majoré. « Chanter n’est pas une circonstance atténuante. »', {cash: -inf(180), stress: 4})}]), () => S.car !== 'none');
  V('fete', 30, 34, () => { const T = S.job ? jobTeam() : S.co ? crewChars().filter(p => p.v2) : [], p = T.length ? pick(T) : pick(contacts()); return M('🎂', 'life', 'Personne n’a rien dit', 'C’est ton anniversaire. Personne ne t’en a parlé. De toute la journée. Et puis la lumière s’éteint.', [
    {l: 'Faire semblant d’être surpris', f: () => ok('Tu savais depuis mardi' + (p ? ' : ' + first(p) + ' avait laissé le gâteau dans la chambre froide' : '') + '. Le meilleur jour de l’année.', {happy: 12, stress: -8})},
    {l: 'Pleurer un peu', f: () => ok('Tout le monde s’y met. Le gâteau est salé, maintenant.', {happy: 14, stress: -6})},
    {l: 'Faire un discours', f: () => ok('Onze minutes. Les bougies ont fondu sur la crème. Ça valait le coup.', {happy: 9, rep: 1, stress: -4})}]); }, () => S.m === hsh(S.name + S.sur) % 12 && (S.job || S.co || contacts().length > 0));
  V('carton', 0.9, 40, () => M('🧸', 'life', 'Un carton à la cave', 'Ton enfance est dedans : des cartes à collectionner, une toupie, et un bulletin de CE2. « Bavarde beaucoup. »', [
    {l: 'Vendre les cartes', f: () => chance(0.25) ? ok('Un collectionneur tremble. Il embrasse la carte. Il paie.', {cash: inf(900), happy: 7}) : ok('14 €. Un enfant a négocié très dur.', {cash: 14, happy: 2})},
    {l: 'Tout garder', f: () => ok('Tu joues à la toupie jusqu’à 23 h.', {happy: 6, stress: -5})},
    {l: 'Donner le carton', f: () => ok('Une petite fille a crié de joie devant la toupie. Toi aussi, à l’intérieur.', {happy: 6, rep: 1})}]));
  V('billetavion', 0.9, 28, () => M('✈️', 'life', 'Un billet à 19 €', 'Un aller-retour à 19 €. Départ dans neuf heures. Destination : « surprise ».', [
    {l: 'Partir', s: fmt(inf(239)) + ' en tout', f: () => ok(pick(['C’était Porto. Onze pastéis de nata. Tu ne regrettes que le douzième.', 'C’était Beauvais. Mais tu as trouvé un très bon bistrot.', 'C’était Varsovie, par −8. Tu reviens avec un chapeau et deux amis.', 'C’était Naples. Tu ne parleras plus jamais de pizza de la même façon.']), {cash: -inf(239), happy: 12, stress: -14})},
    {l: 'Revendre le billet', f: () => ok('Revendu 40 €. À quelqu’un de beaucoup plus heureux que toi.', {cash: 21, happy: -1})},
    {l: 'Rester dormir', f: () => ok('Dix heures de sommeil. Un voyage intérieur.', {health: 3, stress: -6})}]), () => S.cash > 600);
  V('pluie', 0.9, 28, () => M('🌧️', 'life', 'Sous la pluie', 'Un homme pousse sa voiture en panne, tout seul, sous des trombes d’eau. Tu es déjà en retard.', [
    {l: 'Pousser avec lui', f: () => chance(0.3) ? ok('Il dirige un journal. Le lendemain, il y a un petit article sur toi.', {happy: 5, rep: 6}) : ok('Vous êtes trempés. Il t’offre un café et une histoire incroyable.', {happy: 7, rep: 2})},
    {l: 'Appeler un dépanneur', f: () => ok('Vingt minutes plus tard, il te klaxonne en passant. Un joli klaxon.', {happy: 3, rep: 1})},
    {l: 'Continuer', f: () => ok('Tu y penses encore le soir. Un peu.', {happy: -3})}]));
  // ----- Au resto, côté patron -----
  B('coupdefeu', 2.2, 10, () => { const L = units(x => !(x.closed > 0) && !(x.build > 0)); if (!L.length) return null; const u = L.slice().sort((a, b) => (b.seen == null ? -9 : b.seen) - (a.seen == null ? -9 : a.seen))[0], c = Math.round(inf(420) * sc(u)), N = UN(u);
    const [t, x] = pick([['Soixante rugbymen', `Un car se gare devant ${N}. Ils ont perdu. Ils ont faim. Ils ne parlent pas. Ils sont soixante.`], ['Panne de gaz en ville', `Plus personne ne peut cuisiner chez soi. Sauf toi. Toute la ville converge vers ${N}, avec des assiettes.`], ['La file fait le tour', `À ${N}, la file sort, tourne au coin et revient par derrière. Quelqu’un vend des chaises pliantes.`], ['Cent douze enfants', `Une colonie entière, quatre animateurs au bout du rouleau et une seule consigne : « pas de sauce ». À ${N}, dans cinq minutes.`]]);
    return M('🔥', 'resto', t, x, [...(u.rs && u.rs.srv && u.rs.srv.t === S.t ? [] : [{l: '🔥 Diriger le rush en direct', s: 'Une journée entière, au doigt', f: () => { visit(u); setTimeout(() => { if (S && S.co && !GM && !DY && unitById(u.id)) svcOpen(u.id); }, 80); return null; }}]),
      {l: 'Laisser l’équipe gérer', s: 'Selon leur moral', f: () => { if (chance(clamp(0.5 + (u.morale - 50) / 120, 0.15, 0.9))) { u.boost += 0.06; u.morale = clamp(u.morale + 3); return ok('Ils ont géré. Sans toi. Tu es fier, et un peu vexé.', {happy: 3}); } u.R = clamp(u.R - 0.05, 1, 5); u.morale = clamp(u.morale - 4); return ok('Ça a débordé jusque dans la réserve. L’équipe est rincée.', {stress: 3}); }},
      {l: 'Appeler des renforts', s: fmt(c), f: () => { u.boost += 0.05; u.morale = clamp(u.morale + 2); return ok('Trois extras, un cousin et un voisin en tablier. Tout le monde est servi.', {co: -c}); }}]); });
  B('serie', 1.1, 24, () => { const u = randUnit(); return M('🎬', 'resto', 'Silence, ça tourne', `Une série veut tourner une rupture à la table 6 de ${UN(u)}. « Trois heures, pas plus. » Ils ont amené un cheval.`, [
    {l: 'Action !', f: () => { u.boost += 0.2; u.fame = clamp(u.fame + 5, 0, 35); return ok('Deux jours. Le cheval a mangé la salade. L’épisode a fait 4 millions.', {co: Math.round(2500 * sc(u)), rep: 3, N: u.br === 'own' ? 2 : 0}); }},
    {l: 'Demander un petit rôle', f: () => ok('Tu dis : « Et avec ceci ? » C’est coupé au montage. Ta mère l’a vu quand même.', {co: Math.round(1500 * sc(u)), happy: 8, rep: 1})},
    {l: 'Pas de cheval ici', f: () => 'Ils sont allés ailleurs. Le cheval avait l’air déçu.'}]); });
  B('sandwich', 0.9, 36, () => { const u = randUnit(); return M('📏', 'resto', 'Un record du monde ?', `${esc(CN(u))} veut battre le record du plus long sandwich : 2 112 mètres. La mairie a pensé à toi. Et à ton four.`, [
    {l: 'On y va', s: fmt(inf(4000)), f: () => { if (chance(0.55)) { u.fame = clamp(u.fame + 10, 0, 35); u.boost += 0.15; return ok('2 113 mètres. Un mètre de plus. UN. Le maire a mordu dedans en pleurant.', {co: -inf(4000), rep: 6, N: u.br === 'own' ? 3 : 0, happy: 8}); } return ok('Un chien a mangé le mètre 1 400. Tout le monde a ri, sauf le juge.', {co: -inf(4000), rep: 3, happy: 4}); }},
    {l: 'Fournir seulement le pain', s: fmt(inf(900)), f: () => ok('Ton nom est écrit en petit. Mais sur 2 112 mètres.', {co: -inf(900), rep: 2})},
    {l: 'Sans façon', f: () => 'La boulangerie d’en face a dit oui. Elle a un trophée, maintenant.'}]); });
  B('fuite', 1.1, 20, () => { const u = randUnit(), c = Math.round(inf(1900) * sc(u)); return M('🌊', 'resto', 'De l’eau partout', `Un tuyau lâche à ${UN(u)}, un dimanche à 6 h. Les plateaux flottent. Un équipier a mis des palmes.`, [
    {l: 'Un plombier, en urgence', s: fmt(c), f: () => ok('Réparé à 10 h, ouvert à 11 h. Le plombier a laissé sa facture sous un plateau, bien au sec.', {co: -c})},
    {l: 'Tout le monde à la serpillière', s: 'Gratuit, mais le matos souffre', f: () => { u.clean = clamp(u.clean + 12); u.morale = clamp(u.morale + 4); u.eq = clamp(u.eq - 9); return 'L’équipe a chanté. Le sol n’a jamais été aussi propre. Le grill, lui, tousse.'; }}]); });
  B('lettre', 1, 30, () => M('💌', 'team', 'La lettre d’un ancien', 'Un de tes premiers équipiers ouvre son propre resto. Il a accroché ta photo en cuisine. « Pour la pression. »', [
    {l: 'Lui envoyer un couteau gravé', s: fmt(inf(150)), f: () => ok('Il l’a encadré. Il n’ose pas s’en servir.', {co: -inf(150), happy: 7, rep: 2})},
    {l: 'Passer à l’improviste', f: () => ok('Il a fait tomber trois assiettes. Puis il t’a servi le meilleur plat de sa vie.', {happy: 8, stress: -3, skill: 1})},
    {l: 'Répondre « Bon courage »', f: () => ok('Il l’a encadré aussi.', {happy: 2})}]), () => S.t > 14);
  B('banquiere', 1, 26, () => M('🏦', 'resto', 'Déjeuner avec la banque', 'Ta conseillère t’invite à déjeuner. Elle paie. C’est la première fois qu’une banque paie quelque chose.', [
    {l: 'Parler de tes projets', f: () => ok('Elle a pris des notes sur la nappe. Ton dossier est « bien vu ».', {rep: 3, skill: 1})},
    {l: 'Négocier les frais', f: () => chance(0.6) ? ok('Elle soupire, et te rembourse un an de frais bancaires.', {co: inf(1400)}) : ok('Elle commande un dessert. À tes frais.', {co: -inf(40), happy: -1})},
    {l: 'Commander le plus cher', f: () => ok('Du homard. Elle a souri comme sourient les banques.', {happy: 6})}]), () => S.co.debts && S.co.debts.length > 0);
  B('copieur', 1, 30, () => { const n = esc(S.co.brand.name); return M('👯', 'resto', 'Un faux toi', `À 200 km, quelqu’un a ouvert « Le Vrai ${n} ». Même logo. Même menu. Même faute sur le panneau.`, [
    {l: 'Prendre un avocat', s: fmt(inf(5000)), f: () => chance(0.7) ? ok('Fermé en six semaines. Le juge a goûté les deux burgers. Tu as gagné sur les deux tableaux.', {co: inf(4000), N: 1}) : ok('L’avocat est content. Lui.', {co: -inf(5000), stress: 3})},
    {l: 'Aller y manger', f: () => ok('C’est mauvais. Tellement mauvais que tes clients t’aiment encore plus.', {happy: 6, N: 0.5})},
    {l: 'Lui proposer une franchise', f: () => chance(0.5) ? ok('Il pleure. Il était fan depuis le début. Il paie des royalties, maintenant.', {co: inf(8000), N: 1.5, rep: 1}) : ok('Il refuse. « L’original, c’est moi. » Il y croit vraiment.', {happy: 2})}]); }, () => ownB() && S.co.brand.N >= 18);
  B('mascotte3', 1, 30, () => { const u = randUnit(); return M('🦖', 'resto', 'La mascotte a disparu', `Le costume a été volé à ${UN(u)}. Depuis, on reçoit des photos : la mascotte à la plage, la mascotte au musée, la mascotte en garde à vue.`, [
    {l: 'Lancer un avis de recherche', f: () => { u.boost += 0.18; return ok('Tout le pays la cherche. Elle revient avec un joli bronzage.', {rep: 2, N: u.br === 'own' ? 2 : 0}); }},
    {l: 'Acheter un nouveau costume', s: fmt(inf(700)), f: () => ok('Le nouveau fait peur aux enfants. Et aux adultes.', {co: -inf(700), happy: 2})},
    {l: 'Embaucher le voleur', f: () => { u.morale = clamp(u.morale + 3); return ok('Il fait mieux la mascotte que la mascotte.', {happy: 6, rep: 1}); }}]); });
}
