'use strict';
// ===================== CHAPITRE 2 =====================
scAdd(String.raw`
=== c2_debut
@card 2
@bg appart
* Avril. Ton deux-pièces contient désormais : toi, quatre casseroles, et la table 1.
* On mange dessus. Mais personne ne s’assoit du côté de la fenêtre.
@in lila jacky- sami
lila Point juridique : on est foutus. Point positif : samedi, j’avais emporté la caisse chez moi pour la compter.
lila+ Techniquement, c’est la seule chose qu’ils n’ont pas eue.
sami! C’est MARIO. Je le dis depuis le début ! Il a la dette ET le chapeau !
jacky- Arrête avec tes films.
lila Ce qu’il nous faut, c’est le dossier de la vente. Qui a apporté le papier, qui a touché quoi. Et il est à un seul endroit.
moi- Chez Noblesse Burger.
sami+ Ils recrutent ! Au snack ! Enfin… à ce qu’ils en ont fait. « Rejoignez la noblesse. »
* Un silence. Trois regards. Tous dans la même direction. La tienne.
jacky- Non.
? « J’y vais. Sous un faux nom. » :: sami+5 -> go
? « C’est complètement con. … J’y vais. » :: jacky+4 lila+2 -> go
? « Et la justice, dans tout ça ? » :: lila+5 droit+3 -> justice
#justice
lila J’ai déposé plainte ce matin. Ils me rappellent. Dans dix-huit mois.
moi … Ils recrutent à quelle heure ?
#go
lila Il te faut un nom que personne ne retient. Camille Martin. Il y en a neuf mille en France.
lila+ Statistiquement, tu n’existes plus.
@bg rue baron
* Rue de Marseille. « Noblesse Burger, depuis 1989 » clignote là où il y avait ton nom.
@in kevin- moi
kevin- Kévin. Manager. Avec un accent sur le « e », et un accent sur la performance.
kevin- Pourquoi Noblesse Burger ?
? « Pour apprendre auprès des meilleurs. » :: f:leche -> k1
? « J’habite à côté. » :: -> k2
? « Pour la noblesse du goût. » :: Sans rire :: f:leche -> k3
#k1
kevin … C’est moi, les meilleurs.
-> kk
#k2
kevin- Honnête. Suspect, mais honnête.
-> kk
#k3
kevin! Tu as tenu sans rire. J’ai mis huit mois, moi.
#kk
kevin- J’ai plastifié onze règles. Règle un : on sourit. Règle deux : on ne demande pas à quoi sert la règle un.
@in love+ kevin moi
love+ Kévin, laisse respirer les gens. Bonjour ! {love}. Je m’occupe du goût. C’est un vrai métier, promis.
love Tiens, tu tombes bien. Goûte ça. C’est la nouvelle sauce. Ça fait trois semaines que je cherche ce qui cloche.
* {L:Elle|Il} te tend une petite cuillère. Orange. Épaisse. Cette couleur, tu la connais depuis avant de savoir marcher.
moi* …
* C’est elle. C’est presque elle. Il manque le truc de P.
love! Oh. Ça te fait ça aussi ? Moi, la première fois, j’ai pensé à ma grand-mère. Elle cuisinait très mal, pourtant.
? « Il manque quelque chose. À la fin. » :: love+7 f:gout -> manque
? « C’est… bon. » :: Cacher ce que tu ressens :: love+3 -> bon
? « On dirait une sauce volée. » :: Risqué :: love+5 droit+3 -> vole
#manque
love! C’EST CE QUE JE DIS À TOUT LE MONDE ! À la fin ! Il manque un truc à la fin !
-> emb
#bon
love « Bon. » Avec les yeux qui brillent comme ça ? D’accord. « Bon. »
-> emb
#vole
love … Marrant. J’ai demandé d’où venait la recette. On m’a dit « de très haut ». C’est jamais bon signe, « de très haut ».
#emb
kevin- Bon. Camille, c’est ça ? T’es {pris|prise}. À la plonge. En dessous, y a que la cave.
@do job
@wear moi polo
@black Première journée. Tu nettoies la cuisine de ton père. Pour l’homme qui l’a volée.

=== c2_moussa
@bg plonge
@wear moi net
* Fin avril. Sous le resto, il y a un couloir, une porte battante, et le royaume de Moussa.
@in moussa moi
moussa Tu essuies comme quelqu’un qui a grandi dans une cuisine… « Camille ».
* On entend les guillemets.
moussa Ma grand-mère disait : une assiette propre ne raconte rien. Mais celui qui la lave, si.
moi Elle était sage, votre grand-mère.
moussa+ Elle n’a jamais dit ça. Mais les gens écoutent mieux, quand c’est une grand-mère.
@fx alarm
@in kevin! moussa moi
kevin! Quatre cents couverts ! Un car de Suisses ! DEUX cars de Suisses ! Plus une assiette ! PLUS UNE !
moussa+ Retrousse tes manches, « Camille ». Ce soir, on danse.
@game vaiss 45 ok ko
#ok
moussa+ Quatre cents assiettes. Deux cassées. Et encore, la deuxième était moche.
! moussa+8 perf+6
-> suite
#ko
moussa Les Suisses ont mangé dans des gobelets. Ils ont trouvé ça « convivial ».
! moussa+4
#suite
@bg plonge nuit
@in moussa moi
* Minuit. Moussa sort deux chaises en plastique et un thermos.
moussa En 2009, je dormais dans ma voiture. Un soir, un homme est sorti de son snack. Il m’a dit : « J’ai fait un burger de trop. »
moussa Le lendemain aussi, il en avait fait un de trop. Et le jour d’après. Pendant huit mois.
moussa+ Il ne comptait pas très bien, ton père.
moi* … Vous saviez.
moussa Depuis le premier jour. Tu as sa façon de tenir le torchon. Et tu regardes toujours l’endroit où était la table 1.
? « Vous allez le dire ? » :: -> dire
? « Il va bien, vous savez. Il râle. » :: moussa+3 daron+2 -> bien
? « … Merci. Pour lui. » :: moussa+4 -> merci
#dire
moussa À qui ? À Kévin ? Il croit que je m’appelle Mustapha.
-> plan
#bien
moussa+ Alors il va bien.
-> plan
#merci
moussa Non. C’est moi qui dois un burger. Huit mois de burgers.
#plan
moussa Écoute. Les contrats, les virements, tout est à la tour. Au sous-sol. Et une seule personne d’ici monte là-haut, chaque mois.
moi Qui ?
moussa+ L’employé du mois. Il paraît qu’il y a des petits fours.
! f:moussasait

=== c2_tour
@bg tour nuit
@fx foule
* Le 29 mai. La tour Baron, trente-deuxième étage. On voit tout Lyon. Même la Guillotière, si on sait où regarder.
[gok] * Employé du mois. Kévin a accroché ta photo lui-même. De travers, mais lui-même.
[!gok] * L’employée du mois, c’était Cynthia. Moussa l’a convaincue qu’elle avait la grippe. Il est très fort.
@wear moi suit
@in baron+ clot
baron+ Chers nobles ! Mon grand-père Anselme n’avait rien. Une casserole. Un rêve. Et une sauce.
* Au mur, un immense portrait à l’huile. Le grand-père Anselme. Il porte une montre connectée.
@in clot~ moi
clot~ C’est un mannequin. Il s’appelle Steven. Il fait aussi les pubs pour les matelas.
* Applaudissements. C’est le moment. L’escalier de service est derrière le buffet.
@bg archives nuit
* Le sous-sol. Des kilomètres de cartons. Et au bout de l’allée, Kévin, « responsable sécurité de la soirée ».
@game infil 45 ok ko
#ok
* Rangée D. « Dany, snack, Lyon 7. » La boîte est minuscule. Toute ta vie tient dedans.
-> trouve
#ko
@in kevin! moi
kevin! HÉ ! Toi ! Tu… Attends. Depuis quand t’es là ?
moi Depuis la danse avec l’extincteur.
kevin! … On dit rien. Ni toi, ni moi. Tu as deux minutes.
! f:kdanse
#trouve
@in moi!
* Une seule feuille. « Intermédiaire : versement de 60 000 euros. Bénéficiaire : le Parrain. »
@clue virement
moi! Le Parrain…
* La voix de Sami, dans ta tête, fait des bonds.
[g.infil>79] * Et tout en bas, au crayon : « signé le 3 mars ». Tu as eu le temps de tout lire. Tu notes la date.
[g.infil>79] ! f:date3
@in clot moi!
clot … Vous êtes {perdu|perdue} ?
* Clotilde. Ses talons dans une main, une cigarette éteinte dans l’autre. Elle a l’air d’être là depuis 2015.
? « Je cherche les toilettes. » :: -> wc
? « Je cherche la vérité. » :: droit+3 f:clotvrai -> vrai
? Cacher la feuille et sourire :: -> cache
#wc
clot Dans les archives. Bien sûr.
-> c
#vrai
clot~ Elle n’est pas là. Ici, on range ce qu’il en reste.
-> c
#cache
clot Votre poche fait un bruit de papier.
#c
clot Je n’ai rien vu. Je ne vois plus rien depuis 2019. C’est dans ma fiche de poste.
clot Remontez vite. Il va appeler les employés du mois sur scène.
@bg tour nuit
@fx foule
@in baron+ love+
baron+ Et maintenant, la perle de la Guillotière ! La crème de la plonge ! Applaudissez… Camille Martin !
@in baron+ moi! love+
* Le projecteur te tombe dessus. Baron te serre la main. Il sourit. Et il arrête de sourire.
baron … Je connais ce menton.
baron! {nom}. {nom} {sur}. Le petit snack. La petite sauce.
@fx coup
@fx flash
[!lovesait] love! … {nom} ? C’est qui, {nom} ?
[lovesait] love! Édouard, arrête…
baron+ Mesdames et messieurs, un cas d’école ! J’achète un snack. Et l’héritier{|e} vient y faire la plonge !
* Des rires. Cent cinquante rires. Et cent cinquante téléphones levés.
baron+ Vous savez ce qui me touche ? Vous êtes {resté|restée} à votre place.
baron- Virez-moi ça.
? « On se reverra, Édouard. » :: sami+3 f:promis -> rev
? Lui renverser le plateau de petits fours dessus :: jacky+6 sami+6 droit-2 f:fours -> fours
? Regarder {love}. « Je voulais te le dire. » :: love+8 -> pardon
? Rendre ton tablier. Plié. Bien droit. :: moussa+7 droit+4 f:plie -> plie
#rev
baron+ Je l’espère bien. On manque toujours de bras, en cuisine.
-> fin1
#fours
* Trente-deux étages de saumon fumé. Un mini-éclair reste collé sur son front. Clotilde regarde ailleurs. Très fort.
-> fin1
#pardon
[lovesait] love* Je sais. Va-t’en. Vite.
[!lovesait] love- Me dire quoi, « Camille » ?
-> fin1
#plie
* La salle arrête de rire. Au fond, un homme en tenue de plonge se lève. Puis une autre. Puis toute une rangée.
#fin1
@bg rue nuit pluie baron
@fx pluie
* Deux vigiles. Un ascenseur. Trente-deux étages. La musique d’ascenseur, c’est la pub.
[!lovesait] ! love-8 f:blesse
[lovesait] ! love+4
@in love* moi*
[lovesait] love* Tu m’as fait confiance. Alors écoute : la sauce, le contrat, tout sent mauvais. Je reste à l’intérieur. Pour l’instant.
[!lovesait] love- J’ai goûté quatorze sauces avec toi. Je t’ai raconté ma grand-mère. Et je connais même pas ton prénom.
[!lovesait] moi* {nom}.
[!lovesait] love* Bonsoir, {nom}.
* {L:Elle|Il} repart sous la pluie. Toi aussi. Mais pas dans la même direction.
@do vire
@wear moi normal
@black Le lendemain, la vidéo a deux millions de vues.

`);
