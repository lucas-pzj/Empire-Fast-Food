'use strict';
// ===================== CHAPITRE 5 ET LES FINS =====================
scAdd(String.raw`
=== c5_plan
@card 5
@bg appart
* 1er décembre. Le daron a sorti les guirlandes de 1994. L’une d’elles chante. Personne ne sait comment l’arrêter.
@in perrin lila daron
perrin Je peux ?
* Madame Perrin pose une vieille boîte à biscuits sur la table 1. Elle a demandé la permission à la table.
perrin Mon mari avait trois boucheries. En 1974, il les a vendues au grand-père Baron. Le vrai. Il s’appelait Roger.
perrin Roger n’avait pas un sou. Il nous a payés en papier.
* Sous les sablés, des feuilles jaunies. « Établissements Baron. Actions nominatives. »
@item boite
lila! Madame Perrin… C’est QUATORZE POUR CENT du groupe.
perrin+ Ah ? Ça vaut un café ?
lila! Ça vaut la TOUR, madame Perrin !
@fx porte
[!rompu] @in love! lila moi
[!rompu] love! Édouard vend TOUT ! À un fonds étranger ! Assemblée générale le 18 décembre, au palais de la Bourse !
[rompu] @in clot lila moi
[rompu] clot Je ne suis pas ici, vous ne m’avez pas vue. Monsieur Baron vend tout. Le 18 décembre. Au palais de la Bourse.
lila! Donc il lui faut un vote. Il a 41 %. S’il perd, il saute. Et quelqu’un d’autre prend la place.
@in sami jacky moi
sami … Qui ?
* Un silence. Tous les regards. Tous dans la même direction. La tienne.
jacky … Oui.
* En avril, à cette même table, il avait dit non.
@in lila moi
lila Cinq voix à prendre. Madame Perrin, 14 %. Les petits actionnaires, 12. Les salariés, 11. Le fonds Vautrin, 9. Et…
lila~ … 13 %, achetés en douce depuis un an. Par une pizzeria.
moi- Mario.
lila Il t’en faut quatre sur cinq. Et il te reste trois soirées avant la Fête des Lumières.
@do voix
[vperrin] @in perrin+ moi
[vperrin] perrin+ Ma voix, vous l’avez depuis seize ans. J’ai juste une question. Et mon cornichon ?
[vsal] @in moussa+ moi
[vsal] moussa+ Les salariés ont signé. Tous. Même Kévin. Il a signé « un ami ».
[vmario] @in bruno moi
[vmario] bruno~ Tonton dit : « Quelqu’un qui paie ses dettes, on vote pour lui les yeux fermés. » Et moi, je dis pareil.

=== v_perrin
@bg perrin
@in perrin- moi
perrin- Vous voulez ma voix. Tout le monde veut ma voix, depuis que j’ai une boîte à biscuits.
perrin Votre père, lui, ne m’a jamais rien demandé. Il me mettait juste un cornichon à côté.
perrin Faites-moi son burger. Ici. Dans ma cuisine. Le gaz est capricieux. Comme moi.
@game grill 40 ok ko
#ok
* Elle croque. Elle mâche longtemps. Elle regarde la photo de monsieur Perrin, sur le buffet.
perrin+ Il manque quelque chose.
moi! … Quoi ?
perrin+ Vous n’avez pas demandé si j’en voulais un deuxième.
! f:vperrin perrin+10
-> fin
#ko
[perrin>54] perrin C’est brûlé. C’est raté. Et vous êtes {venu|venue} quand même, un mardi, sous la pluie. … Vous avez ma voix.
[perrin>54] ! f:vperrin perrin+5
[perrin<55] perrin- C’est brûlé. Et je crois que vous êtes {venu|venue} pour la boîte. Pas pour moi.
[perrin<55] perrin~ Je m’abstiendrai. Prenez un sablé, avant de partir.

=== v_sal
@bg plonge nuit
@in moussa moi
* La plonge de Noblesse Burger, à la fermeture. Quarante personnes en polo bleu, assises sur des caisses de soda.
moussa Voilà. Je leur ai dit : « Écoutez. Après, vous déciderez. » Ma grand-mère n’a rien à voir là-dedans.
@in kevin- moi
kevin- Si tu gagnes. Qu’est-ce qui change ? Pour NOUS ?
? « Les horaires, on les vote ensemble. » :: moussa+6 f:p1 -> b
? « Tout le monde est augmenté de 50 %. » :: C’est faux :: droit-6 -> a
? « Plus de règles plastifiées. » :: moussa+3 f:p1 -> c
#a
moussa- {nom}. Ils savent compter. C’est même leur métier.
-> deux
#b
* Un murmure. Une dame au fond : « Même les dimanches ? » « SURTOUT les dimanches. »
-> deux
#c
kevin! Les onze ? … Même la onze ? C’est ma préférée.
#deux
kevin- Et toi ? Tu seras où, toi ? Là-haut ?
? « Ici. Un lundi par mois. À l’évier. » :: moussa+7 f:p2 -> oui
? « Là où on aura besoin de moi. » :: -> bof
? « Au trente-deuxième. Avec vue. » :: Au moins, c’est honnête :: droit+2 moussa-4 -> haut
#oui
moussa+ Je garde ton torchon.
-> v
#bof
moussa Hm. C’est ce que disait l’autre.
-> v
#haut
* Quelqu’un ricane. Quelqu’un d’autre se lève et s’en va.
#v
[p1&p2] * Quarante mains se lèvent. Puis une quarante et unième. Kévin fait semblant de se gratter la tête.
[p1&p2] ! f:vsal
[!vsal&moussa>59] moussa Tu n’as pas les mots, ce soir. Mais moi, je sais ce que tu vaux. Et eux, ils me croient. C’est oui.
[!vsal&moussa>59] ! f:vsal
[!vsal] moussa~ Ils ont peur. Ils vont s’abstenir. Je ne peux pas leur en vouloir. J’ai dormi dans une voiture, moi. Je m’en souviens.

=== v_fonds
@bg tour nuit
@in hawk- moi
* Le fonds Vautrin. Dernier étage. Un bureau vide, une plante verte, et la seule personne à Lyon qui n’a jamais goûté ta sauce.
hawk- Vous avez onze minutes. Je n’ai pas d’émotions, je préfère prévenir. J’en ai eu une en 2008. Elle m’a coûté cher.
hawk- Pourquoi je voterais pour un pingouin, contre un homme qui m’offre 14 % ?
@game duelh 50 ok ko
#ok
* Elle regarde tes chiffres. Puis toi. Puis tes chiffres.
hawk Votre camion a une meilleure marge que sa tour. C’est vexant pour la tour.
hawk+ Vous avez ma voix. Ne me remerciez pas. Ça fait des traces sur le bureau.
! f:vfonds
-> fin
#ko
hawk- Vous avez du cœur. Je vous plains sincèrement. Je m’abstiendrai.

=== v_mario
@bg vesuve nuit
@in mario+ bruno moi
mario+ Treize pour cent ! Tu sais combien de pizzas ça fait ? Moi non plus. J’ai arrêté de compter en mars.
mario Je veux bien voter pour toi, {nom}. Mais dans la vie, tout se paie. Même l’affection.
mario On partage. Toi, le trône. Moi, la pièce d’à côté. Personne ne me voit. Tout le monde sait.
?? bruno>51 :: Regarder Bruno :: « Et toi, t’en penses quoi ? » :: bruno+6 -> bruno
?? debt<1 :: « Je ne vous dois plus rien, Tonton. » :: :: mario+6 -> quitte
?? cash>debt&debt>0 :: Poser l’enveloppe. Tout ce que tu dois. :: {dette} :: f:toutpaye -> paye
? « D’accord. On partage. » :: Un pacte, c’est un pacte :: droit-14 mario+12 f:pacte f:vmario -> pacte
? « Non. Je préfère perdre. » :: droit+6 -> non
#bruno
@in bruno! mario! moi
* Bruno se lève. On n’avait jamais remarqué à quel point il est grand. Lui non plus.
bruno! Tonton. Tu votes pour {lui|elle}. Sans rien demander. Sinon… sinon je fais plus JAMAIS de tarte.
* Le volcan en plâtre s’éteint. Mario pose sa fourchette. Il a l’air d’un homme à qui on vient d’annoncer la fin du soleil.
mario … Plus jamais ?
bruno! Plus. Jamais.
mario~ C’est du chantage. … Je suis si fier.
! f:vmario bruno+8
-> fin
#quitte
mario … C’est vrai. Tu es {le premier|la première}, en quarante ans. Sais-tu ce que je suis, pour quelqu’un qui ne me doit rien ?
mario+ Un vieux monsieur avec un volcan. Va. Tu as ma voix. C’est cadeau. Ne le dis à personne.
! f:vmario
-> fin
#paye
@do solde
* Il compte. Il recompte. Il enlève son chapeau. Dessous, il a l’air beaucoup plus petit.
mario On ne m’avait jamais tout rendu. Je ne sais même pas quelle tête faire. … Tu as ma voix.
! f:vmario mario+10
-> fin
#pacte
mario+ Bravo ! Embrasse-moi ! Voilà. Nous sommes de la même famille, maintenant. Tu verras. On ne démissionne pas, d’une famille.
* Bruno, lui, regarde son assiette. Il n’a pas touché à son dessert. C’est la première fois.
! bruno-8
-> fin
#non
mario … « Proprement », c’est ça ? Comme ton père. Alors je m’abstiens. Finis tes pâtes. Elles, au moins, elles sont gratuites.

=== c5_lumieres
@bg resto nuit
@fx foule
* 8 décembre. La Fête des Lumières. Des bougies à toutes les fenêtres. Deux millions de personnes dehors.
* Et une file qui fait le tour du pâté de maisons. La tienne.
@in sami! lila jacky-
sami! Y a des gens qui font la queue pour FAIRE LA QUEUE !
lila Trois chaînes en direct. « Le dernier combat de Cendrillon. » On a une musique dramatique et tout.
@in daron~ moi
* En cuisine, le daron remue la grande marmite. Il goûte. Il repose la cuillère.
daron~ Elle est bonne, hein. C’est presque elle. Mais ce soir, j’aurais voulu…
* Tu mets la main dans ta poche. Il en reste un. Papier doré. « Miel du Vercors. Ça répare tout. »
* Le truc de P.
? Le laisser tomber dans la marmite :: daron+8 f:complete -> fondre
? Le jeter :: Certaines choses ne se réparent pas :: -> jeter
#fondre
@fx plop
* Un tout petit « ploc ». Puis plus rien. Puis l’odeur qui monte.
* Jacky s’arrête de cuisiner. Sami s’arrête de parler. Dehors, la file se tait, comme si quelqu’un avait éteint la rue.
daron* La voilà.
daron* … La voilà.
[pardon] * Derrière la vitre, sous les flocons, un vieux monsieur en nœud papillon regarde. Il n’ose pas entrer.
[pardon] @in daron* paul*
[pardon] * Le daron sort sans manteau. On ne les entend pas. On les voit. Ça dure longtemps. Et il lui tend un tablier.
[pardon] daron+ Allez, viens. Viens DANS la photo, Paul.
-> rush
#jeter
* Tu le regardes une seconde de trop. Et tu le lâches dans la poubelle.
daron~ … Je comprends. On fera sans.
#rush
@in jacky- moi
jacky- Hé. T’as deux mains ?
moi+ Oui ?
jacky Alors viens. J’ai six cents steaks et une seule paire.
@game rush 45 ok ko
#ok
* Six cents burgers. Six cents cornichons. À 2 heures du matin, toute la rue chante. Très faux. Comme le daron.
! fame+8 f:vpub
-> bout
#ko
* On a servi la moitié de la rue. L’autre moitié est restée quand même. Pour l’odeur. Et pour chanter.
! fame+3
[complete] ! f:vpub
#bout
@in lila moi
[vpub] lila! {nom}. Les petits actionnaires. Ils appellent. TOUS. Y en a un qui pleure. C’est mon ancien prof de droit fiscal !
[!vpub] lila~ Les petits actionnaires n’ont pas appelé. Ils hésitent. Il va falloir les convaincre là-bas, en face.
@in daron+ moi
daron+ Dors un peu. Dans dix jours, on met un costume.
daron … Je déteste les costumes.

=== c5_ag
@bg bourse
@fx foule
@wear moi suit
@wear daron suit
@wear jacky suit
@wear sami suit
* 18 décembre. Le palais de la Bourse. Des colonnes, des dorures, et quatre personnes qui n’ont jamais porté de cravate.
@in jacky- sami+ moi
jacky- Ça gratte.
sami+ T’es magnifique ! On dirait un videur de mariage !
@in griffe baron+ moi
griffe Cette personne n’est pas actionnaire. Elle n’a rien à faire ici.
[lilaav] @in lila griffe moi
[lilaav] lila Article 12 des statuts : « Tout candidat présenté par 5 % du capital peut prendre la parole. » Bonsoir, maître.
[lilaav] griffe … Vous êtes avocate ?
[lilaav] lila+ Troisième année.
[!lilaav] @in clot griffe moi
[!lilaav] clot {Il|Elle} est sur ma liste. C’est moi qui tiens la liste.
[!lilaav] griffe Depuis quand ?
[!lilaav] clot Depuis dix secondes.
@in baron+ perrin moi
baron+ Chers actionnaires ! Mon grand-père Anselme disait toujours…
perrin- Il s’appelait Roger. Et il devait de l’argent à mon mari.
* Des rires. Les premiers. Baron ajuste sa cravate.
@in baron- moi
baron- Bien. Puisque tout le monde a tellement envie de parler. {nom} ? Allez-y. Convainquez-nous.
@game duelf 50 gagne perdu
#gagne
* Un silence. Au troisième rang, un vieux monsieur se lève et applaudit. Tout seul. Puis le quatrième rang. Puis le balcon.
! f:xbon
-> temoin
#perdu
baron+ Merci pour ce moment… de fraîcheur.
* Il est bon. Il faut lui laisser ça. Il est vraiment très bon.
#temoin
[pardon] @in paul~ baron!
[pardon] paul~ Je m’appelle Paul. J’ai fait signer un homme malade, sur un lit d’hôpital, en lui mentant. Pour soixante mille euros.
[pardon] paul Et c’est monsieur Baron qui tenait le stylo.
[levier] @in clot+ baron!
[levier] clot+ Monsieur ? On vient de distribuer vos vrais comptes à toute la salle. … Oui. Le deuxième classeur.
[police] @in griffe- baron!
[police] griffe- Monsieur. Il y a deux inspecteurs, au fond. Ils aimeraient savoir si c’est bien votre signature.
baron! C’est… c’est sorti de son CONTEXTE !
@in daron moi*
* Une canne sur le marbre. Toc. Toc. Toc. Le daron monte à la tribune. Personne ne l’a appelé.
daron J’ai signé un papier sans le lire. C’est ma faute. Je suis pas venu me plaindre.
daron Je suis venu dire un truc. Une sauce, c’est pas une recette. C’est les gens qui te la demandent.
daron* Ma femme me la demandait tous les jours. … Voilà. C’est tout. Excusez pour le costume.
* On n’entend plus rien. Même Maître Griffe cherche un mouchoir.
@do compte
* « Mesdames, messieurs. Nous allons procéder au vote. »
@fx marteau
* « Madame Perrin. Quatorze pour cent. »
@in perrin moi
[vperrin] perrin+ Pour {le petit|la petite}. Et il n’y a pas un cornichon au buffet. C’est une honte.
[!vperrin] perrin~ … Je m’abstiens.
! f:xvperrin
* « Les salariés. Onze pour cent. »
@in moussa moi
[vsal] moussa+ Ma grand-mère disait… Non. C’est moi qui le dis. Pour.
[!vsal] moussa~ Abstention. Ils ont peur, {nom}. Pas moi. Mais eux, si.
! f:xvsal
@tally
* « Les petits actionnaires. Douze pour cent. »
@in anim+ moi
[vpub] anim+ J’AI UNE ACTION ET UNE VOIX ! ET LES DEUX SONT POUR !!!
[!vpub] anim~ Moi, je… Ils… On s’abstient. J’ai honte. J’ai la voix cassée, et j’ai honte.
! f:xvpub
* « Le fonds Vautrin. Neuf pour cent. »
@in hawk moi
[vfonds] hawk Pour. Ne me regardez pas comme ça. Ce sont les chiffres. … Un peu la sauce.
[!vfonds] hawk- Abstention. Je n’investis pas dans les pingouins.
! f:xvfonds
* « Et… Il Vesuvio, pizzas et participations. Treize pour cent. »
@in mario moi
[vmario] mario+ Pour ! Bruno, lâche ce petit four. POUR !
[!vmario] mario~ Je m’abstiens, {nom}. Ce n’est pas contre toi. C’est de la comptabilité.
! f:xvmario
@tally
[gagneag] -> victoire
@fx lose
* « Pour : {voix} %. Contre : 41 %. La vente est approuvée. »
@in baron+ moi
baron+ … Voilà. C’est terminé. Sans rancune ?
* Il te tend la main. Sur l’écran géant, le grand-père Anselme sourit, avec sa montre connectée.
? La serrer :: droit+5 -> serre
? « On rouvre demain. 11 heures. » :: sami+5 jacky+5 -> rouvre
#serre
* Elle est froide. Il la garde une seconde de trop. Comme s’il attendait autre chose.
-> perdufin
#rouvre
baron … Quoi ?
moi On rouvre demain. À 11 heures. Passez, si vous avez faim.
* Il ouvre la bouche. Il ne trouve rien. C’est la première fois.
#perdufin
@in daron moi~
daron Alors ? On a perdu ?
moi~ On a perdu, papa.
daron Ah.
daron+ … T’as faim ?
@do fin froid
-> fin
#victoire
@fx win
@fx foule
* « Pour : {voix} %. Contre : 41 %. Le nouveau président du groupe est… {nom} {sur}. »
* Personne ne bouge. Puis Sami hurle. Puis tout le monde hurle. Jacky serre un inconnu dans ses bras.
@in baron~ moi
* Baron est resté assis, tout seul, au premier rang. Il regarde ses mains.
baron~ J’avais sept ans. Il y avait de la buée sur les vitres. Ma nourrice m’y emmenait, le mercredi.
baron~ C’était chez vous.
@in daron! baron~ moi
daron! … Le petit au manteau bleu ? Qui finissait jamais ses frites ?
baron* Vous me demandiez toujours si j’avais encore faim. Vous étiez le seul.
? « Virez-moi ça. » :: La même phrase. Le même sourire. :: droit-14 f:bvire -> vire
? « Il nous manque quelqu’un, à la plonge. » :: droit+3 moussa+4 f:bplonge -> plonge
? Lui tendre un burger :: droit+8 f:bburger -> burger
#vire
* Deux vigiles. Une porte. Cent cinquante téléphones levés. Cette scène, tu la connais. Tu ne l’avais juste jamais vue de ce côté.
daron~ …
-> fin
#plonge
@in baron! moussa+ moi
baron! La… plonge ?
moussa+ Retrousse tes manches, « Camille ».
-> fin
#burger
* Il le prend à deux mains, comme un enfant. Il croque. Il y a de la buée partout.
baron* C’est… c’est la climatisation.
moi+ Bien sûr, Édouard.

=== c5_tour
@bg tour nuit
* Trente-deuxième étage, le soir même. Quelqu’un a mis un chapeau de fête au portrait du grand-père Anselme.
@in clot+ moi
clot+ Les clés. Le badge. Le code du coffre. Et ma démission. Elle est datée de 2019.
@in lila+ sami+ jacky
sami+ LES FAUTEUILS TOURNENT !
lila+ Deux cent douze restaurants. Quatre mille personnes. Et une fontaine à soda dans la salle de réunion.
jacky- Elle est éventée.
@in daron moi
* Par la baie vitrée, toute la ville. Il reste des bougies aux fenêtres. Et là-bas, tout petit, un bout de la Guillotière.
* Le daron vient se mettre à côté de toi. Il ne dit rien. Il attend.
? « On garde la tour. Et on change tout. » -> trone
? « On la donne à ceux qui y bossent. Moi, je rentre à la maison. » -> dany
?? pacte :: « Tonton. On a à parler. » :: Un pacte, c’est un pacte :: droit-6 -> parrain
#trone
[pacte] -> piege
[droit<45] -> nouveau
@do fin trone
@bg plonge
@wear moi net
@in moussa moi
* Le lendemain, 6 heures. {Le nouveau président|La nouvelle présidente} de Noblesse Burger entre dans la tour. Par le sous-sol.
moussa+ T’es en retard, « Camille ».
* Une assiette. Deux. Trois. Un lundi par mois. C’est dans ton contrat. C’est toi qui l’as écrit.
@bg rue
@wear moi normal
@wear daron normal
@in daron! moi+
* Au printemps, sur deux cent douze façades, on change l’enseigne. La première, c’est rue de Marseille.
daron! C’est trop grand.
moi+ C’est ton nom, papa.
daron* C’est ce que je dis. C’est trop grand.
-> fin
#piege
@in mario+ moi
mario+ « On garde la tour. » ON. J’adore ce mot. Tu vois, on se comprend déjà.
* Tu avais presque oublié. Lui, non. Lui, il n’oublie jamais.
-> parrain
#nouveau
@do fin nbaron
@bg tour
@in moi
* Le fauteuil est confortable. Vraiment confortable. Tu tournes une fois. Deux fois.
* En février, tu fermes onze restos. « Ce sont les chiffres. » En mars, tu changes le code de l’ascenseur.
[bvire] * Dans le couloir, on imite ton « Virez-moi ça ». Tout bas. On le fait très bien.
@bg rue
@in moi+
* En avril, une voiture noire se gare sur un trottoir, à Grenoble. Un petit snack. Une dame y fait une sauce incroyable.
* Elle essuie ses mains sur son tablier. Elle te sourit. Elle ne sait pas encore.
moi+ Combien ?
-> fin
#dany
@do fin dany
@bg tour nuit
@in lila+ moussa! moi
* « À chaque équipe, son resto. » L’acte tient sur une page. Lila l’a écrit en une nuit.
moussa! Directeur ? MOI ? … Ma grand-mère va être insupportable.
@bg rue
@fx marteau
@wear daron normal
@wear jacky normal
@wear moi normal
@in jacky- daron* moi
* Toi, tu n’as gardé qu’une chose. Un vieux bail, rue de Marseille. Jacky revisse le « D » lui-même.
daron* Il est de travers.
jacky- Il était de travers avant.
* Il descend de l’échelle. Il recule de trois pas. Il regarde. « Chez Dany. » Et il sourit. Une fois. Il y a des témoins.
-> fin
#parrain
@do fin parrain
@bg vesuve nuit
@in mario+ bruno~ moi
mario+ À {nom} ! {Au patron|À la patronne} ! … Et à celui qui dort dans la pièce d’à côté.
* Les livraisons arrivent la nuit. Les concurrents ferment, un par un, sans qu’on leur demande rien. On ne te contredit plus.
@in bruno~ moi
bruno~ {nom} ? Tu veux que j’aille parler à quelqu’un ?
moi Non. … Fais une tarte.
bruno~ J’ai plus le temps, de faire des tartes.
* Un jour, un gamin entre dans ton bureau, sa casquette à la main. Il n’ose pas s’asseoir. Il ne dit pas « {nom} ».
* Il dit : {« Parrain. »|« Marraine. »}

=== c5_table
@do janvier
@bg snack
@wear moi normal
@wear daron normal
@wear jacky normal
@wear sami normal
[froid] * Le fonds étranger a fermé la moitié des restos avant Noël. Dont un, rue de Marseille. Le rideau est baissé.
[froid] @in daron! moi
[froid] * Sur la vitre, un panneau. Le daron le lit à voix haute. « À LOUER. Petit local, bien situé. »
[froid] * Il devient tout rouge. Il se tient au mur. Il ne fait pas un malaise. Il RIT.
[froid] daron+ Ma CHUTE ! {nom} ! Ils ont mis ma chute sur la VITRE !
[froid] * Tu ne comprends pas. Pas encore. Mais tu as déjà sorti ton téléphone, et tu appelles le numéro.
@fx foule
* 2 janvier. Un an, jour pour jour. 12 h 40. La file va jusqu’au trottoir.
@in daron+ jacky-
jacky- Les oignons.
daron+ Quoi, les oignons ?
jacky- Ils brûlent.
daron+ Ils CARAMÉLISENT !
@in daron+ fatou+ moi+
daron+ Allez ! Écoutez-moi tous ! Cette fois, personne ne tombe. Fatou, vous avez votre machin ?
fatou+ J’ai mon machin.
daron+ C’est un cornichon qui entre dans une agence immobilière. L’agent lui dit : « Vous cherchez quoi, monsieur ? »
* Tout le snack retient son souffle. Un an qu’on attend.
daron Et le cornichon, il lui répond…
daron+ « Un petit bocal. Bien situé. »
@in daron! moi~
* …
* Rien. Pas un bruit. On entend les oignons.
* Et puis un son bizarre. Rauque. Comme un moteur qu’on n’a pas démarré depuis 2004.
@in jacky+ sami! lila*
* Jacky rit. Il rit, il ne peut plus s’arrêter, il doit s’asseoir. Sami filme. Lila pleure. « Un BOCAL ! Un BOCAL ! »
[pardon&complete] @in paul* daron+ moi+
[pardon&complete] * Au fond, à sa table, Monsieur Paul rit aussi. Sur l’ardoise, quelqu’un a ajouté deux mots à la craie. « Chez Dany… et Paul. »
@in daron* moi*
daron* Elle l’aurait détestée, celle-là.
@bg table
* Près de la fenêtre, la petite lampe est allumée. La salle est pleine à craquer. Il reste une seule chaise.
* Celle-là, elle est réservée.
@black Fin

=== c5_vocal
@do janvier
@bg tour
@wear moi suit
@in moi
* 2 janvier. 12 h 40. Tu es en réunion. Il y a un graphique. Il monte.
@fx tel
* Ton téléphone vibre sur la table en marbre. « Papa. » Tu le retournes.
* Une nouvelle réunion. Un nouveau graphique. Il monte aussi.
@bg tour nuit
@in moi~
* 23 h 10. Tout le monde est parti. Un message vocal. Quarante et une secondes.
@in daron~ moi~
@wear daron normal
daron « C’est papa. Y avait du monde, ce midi. J’ai gardé ta chaise. »
daron+ « J’ai raconté la blague. En entier. Jacky a RI, {nom}. Si, je te jure. Il a ri. »
daron~ « La chute, je te la dis pas au téléphone. Ça se raconte pas à un répondeur… Faut venir. »
* Bip.
@in moi*
* Sur la vitre, ton reflet. Derrière, toute la ville. Et tout en bas, une petite lampe allumée, près d’une fenêtre.
@black Tu n’as jamais su la chute.

`);
