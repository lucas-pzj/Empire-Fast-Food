'use strict';
// ===================== CHAPITRE 3 =====================
scAdd(String.raw`
=== c3_quais
@card 3
@bg quais nuit
* Juin. Les quais du Rhône, 2 heures du matin. La vidéo a deux millions de vues.
* Dans les commentaires, on t’appelle « Cendrillon de la friture ». Quelqu’un a fait un remix.
@in moi~
moi~ Le pire, c’est que le remix est pas mal.
@fx elise
* Une musique, au loin. La Lettre à Élise. Très faux. Très fort. De plus en plus près.
@in sami+ moi!
sami+ MONTE !
moi! C’est quoi, ÇA ?!
sami+ Un camion de glaces ! Enfin, ça l’ÉTAIT ! Je l’ai échangé contre Josiane !
moi Ton scooter ?! T’as donné JOSIANE ?!
sami* Elle est partie avec un monsieur très bien. Gérard. Il a promis de la rentrer la nuit… J’ai pas envie d’en parler.
* Sami a fait la plonge deux étés dans un camping pour se payer ce scooter.
sami+ Un grill, une friteuse, quatre roues ! Et deux millions de gens qui connaissent ta tête ! Par contre, le bouton de la musique est cassé.
sami Elle s’arrête jamais. JAMAIS.
? « T’es complètement malade. … Merci. » :: sami+8
? « C’est un pingouin, sur la porte ? » :: sami+5
? « Il est à nous ? Pour de vrai ? » :: sami+6
sami+ Faut lui trouver un nom. Un nom qui fait peur à un type en costume.
@do nom
* « {camion} ». Peint à la main, à la lumière d’un téléphone. Le pingouin reste. Vous lui ajoutez un tablier.
@bg appart
@in lila jacky- moi
lila Reste à l’équiper. Grill, frigo, gaz, autorisations : quatorze mille euros. Actuellement, on possède un pingouin.
? Demander à Tonton Mario :: Dette : +14 000 € :: debt+14000 mario+5 f:finmario -> mario
? Accepter l’enveloppe du club de bridge :: Madame Perrin a « quelques copines » :: perrin+7 f:finbridge -> bridge
? Vendre la 504 du daron :: Il l’a depuis 1981. Il l’adore. :: daron-7 f:fin504 -> voiture
#mario
@in mario+ moi
mario+ Un camion ? Quelle merveille ! Moi, j’ai commencé avec une brouette. Signe ici. Et ici. Et là, c’est pour mon album.
-> ok
#bridge
@in perrin+ moi
perrin+ Nous étions onze. Nous avons joué votre camion aux cartes. J’ai gagné. J’ai triché. Voici quatorze mille euros.
perrin En échange : un repas par mois, à vie. À la leur, je précise. Ça ne vous ruinera pas.
-> ok
#voiture
@in daron~ moi*
* Le daron te tend les clés sans te regarder.
daron~ Elle tire un peu à gauche. Faut le dire au monsieur.
daron~ T’es {né|née} dedans, tu sais. Avenue Berthelot, au feu rouge. Il était vert, d’ailleurs. J’ai pas osé avancer.
#ok
@bg camion camion
@fx elise
* Le lendemain, 6 heures. Tu ouvres le camion. Le grill est déjà chaud.
@in jacky- moi
[jacky>47] jacky- T’es en retard.
[jacky>47] moi* … Je croyais que t’avais trouvé une cantine.
[jacky>47] jacky- Ils mettent les oignons au micro-ondes.
[jacky<48] jacky- Je reste pas. Je vérifie juste le gaz.
[jacky<48] * Il vérifie le gaz jusqu’à 23 heures. Le lendemain aussi. Et le jour d’après.
! jacky+3
@do truck

=== c3_sauce
@bg camion camion
* Fin juin. 31 degrés dehors. 52 dans le camion. Quatorze bocaux ouverts, et plus personne ne sent sa langue.
@in jacky- sami lila
sami Les gens goûtent et disent « c’est bon ». « C’est BON » ! On dit « c’est bon » d’une POMME ! Il nous faut la Sauce !
jacky- Vingt-cinq ans que j’en ai sur les mains. J’ai jamais vu la recette. Il fermait la porte.
lila Quatre ingrédients de base, un ordre précis. C’est un problème de logique. Donc : mangez.
@game master 45 ok ko
#ok
* Une goutte sur un bout de pain. Personne ne parle. Dehors, un monsieur s’arrête net. « Ça sent comme chez Dany… »
jacky* … C’est elle.
sami! Jacky pleure ! JACKY PLEURE !
jacky- C’est le piment.
! jacky+6 sami+4 note+15 fame+3 f:sauce
-> suite
#ko
* C’est mangeable. C’est même bon. Mais ce n’est pas elle.
jacky- On s’en approche. Comme un chat d’une baignoire.
! note+6
#suite
lila Attendez. Même quand on tombe juste, il manque quelque chose. À la fin.
moi Le truc de P.
@clue trucp
@bg appart nuit
* Le soir, tu en rapportes une cuillère au daron. Il vit chez toi depuis sa sortie. Il n’a pas remis un pied dans une cuisine.
@in daron~ moi
* Il goûte. Il ferme les yeux. Il repose la cuillère très lentement, comme si elle était en verre.
daron* C’est bien. C’est vraiment bien. Il manque juste…
moi Le truc de P. Dis-moi ce que c’est.
daron~ J’ai promis.
moi- Papa. On a tout perdu. À QUI t’as promis ?
daron~ Justement. J’ai signé un papier sans le lire, {nom}. J’ai perdu le snack. Le carnet. La table de ta mère…
moi La table est là. Tu manges dessus.
* Il regarde la table. Il passe la main sur le bois, là où il y a une vieille trace de tasse.
daron~ … Il me reste une promesse. Une seule. Laisse-la-moi.
* Il va se coucher. Il est 19 h 30.

=== c3_fourriere
@bg rue nuit autre
@fx foule
* Samedi 24 juillet. Les Nuits de Fourvière. Trois mille personnes affamées. Et une place de parking vide. La tienne.
@in sami! lila jacky-
sami! LE CAMION ! ON A VOLÉ LE CAMION !
lila Techniquement, on l’a enlevé. « Stationnement gênant. » Signalé à 17 h 58.
jacky- On s’est garés à 17 h 57.
* Quelqu’un savait. L’heure. La place. Tout.
! cash-380
@bg quais nuit
* La fourrière. 380 euros. La Lettre à Élise y tourne en boucle depuis six heures. Les gardiens t’ont presque payé pour le reprendre.
* Et sur le quai, quelqu’un t’attend.
@in love* moi
[blesse] love* C’est moi. C’est moi qui ai dit où vous seriez.
[blesse] love- J’étais en colère. J’en ai parlé à Édouard. Je croyais qu’il enverrait un avocat. Pas une dépanneuse.
[!blesse] love* C’est ma faute. Ils ont lu mes messages. Édouard savait tout, à la minute près.
moi- « Édouard » ? Tu l’appelles « Édouard » ?
* {L:Elle|Il} regarde le Rhône. Longtemps.
love* C’est mon cousin. Je m’appelle {love} Baron.
@fx coup
love* Tu m’avais donné un faux nom. Moi, j’ai caché le vrai. … On est quittes ?
? « On est quittes. » :: love+10 f:pardonne -> oui
? « T’es une Baron. T’as mangé notre sauce à table, toi aussi. » :: love-14 f:rompu -> non
? « Ça dépend. Tu es de quel côté ? » :: love+4 -> cote
#cote
love Du côté où la sauce est bonne. Et franchement, là-bas, elle est tiède.
! f:pardonne
#oui
love+ Alors on recommence. Bonjour. {love}. J’adore les cornichons et je déteste mon nom de famille.
moi+ {nom}. Je déteste les Baron. Sauf exception.
?? love>54 :: L’embrasser :: :: love+9 f:couple -> bisou
? Lui servir un burger, à 1 heure du matin :: love+6 -> burger
? « Aide-moi à trouver qui nous a vendus. » :: love+4 f:alliee -> aide
#bisou
@fx elise
* La Lettre à Élise repart toute seule. Très faux. Très fort. C’est la plus belle chanson du monde.
love+ … Sérieusement ? Cette musique ?
-> fin1
#burger
* {L:Elle|Il} le mange debout, sur le quai, avec les doigts. {L:Elle|Il} ferme les yeux. « Là. Voilà. C’est ÇA, le goût. »
-> fin1
#aide
love Le dossier est au sous-sol, tu l’as vu. « Le Parrain », c’est Édouard qui choisit les surnoms. Il trouve ça drôle. Il choisit toujours un truc vrai.
* Un truc vrai. Tu gardes ça dans un coin de ta tête.
#fin1
love Il prépare un gros coup, pour décembre. Il ne me dit rien, mais il s’est acheté un costume. Et il l’a déjà mis deux fois, tout seul, devant la glace.
-> fin
#non
love- … D’accord. C’est honnête. Au moins un des deux.
* {L:Elle|Il} laisse un papier sur le capot. Une liste : tous les contrôles prévus contre toi en août. Puis {L:elle|il} s’en va.

=== c3_vesuve
@bg vesuve nuit
* Il Vesuvio, quartier des États-Unis. Celui de Lyon. Nappes à carreaux, et un volcan en plâtre qui fume le vendredi.
@in mario+ bruno moi
mario+ Assieds-toi ! On m’a dit, pour ton camion. Quelle époque ! Enlever un camion de GLACES. Il y a des enfants !
* On te sert des pâtes. Tu n’as rien commandé. Chez Mario, on ne commande pas.
mario Ce Baron te fait du tort. Moi, j’ai horreur qu’on fasse du tort à quelqu’un qui me doit de l’argent.
mario+ Bruno pourrait aller lui parler. Bruno parle très bien. Surtout aux pneus.
? « Non merci. Je veux gagner proprement. » :: droit+6 mario+3 -> propre
? « … Les pneus de la voiture noire, alors. » :: droit-10 mario+8 f:pneus -> pneus
? « Dites. C’est vous, le Parrain ? » :: mario+1 f:demande -> parrain
#propre
mario … « Proprement. » Ton père disait ça, lui aussi. Regarde où il en est. Et regarde comme les gens l’aiment. C’est agaçant.
-> dessert
#pneus
mario Quels pneus ? Je n’ai rien entendu. Bruno, tu as entendu quelque chose ?
bruno Quatre pneus.
mario- Bruno.
bruno … Non.
* Le lendemain, la voiture noire est posée sur quatre parpaings. Parfaitement alignés. Bruno est soigneux.
-> dessert
#parrain
* Silence. La fourchette de Bruno s’arrête. Le volcan en plâtre lâche un petit « pouf ».
mario! « Le Parrain » ? MOI ? Qui m’appelle comme ça ? … C’est joli. J’aime beaucoup.
moi- Baron a versé soixante mille euros à quelqu’un qui porte ce nom.
mario … Soixante mille ? {nom}. Si j’avais vendu ton père, je n’aurais pas demandé soixante mille. J’aurais demandé le double.
* C’est horrible. Mais ça tient debout.
#dessert
@in bruno moi
* Le dessert non plus, tu ne l’as pas commandé. Une tarte aux pralines. Rose. Brillante. Parfaite.
moi! C’est… Qui a fait ÇA ?
bruno~ Le cuisinier.
* Le cuisinier est en vacances depuis lundi. Et Bruno a de la praline sur la manche.
! bruno+7

=== c3_festival
@bg camion camion
@fx elise
* Samedi 28 août, 10 h 48. Le Grand Festival du Gras. Quarante mille personnes. Une finale. Un chèque.
@in sami! jacky- lila
sami! On passe dans DOUZE MINUTES !
jacky- On est à Villeurbanne.
lila Et techniquement, on n’a plus de freins. On a UN frein.
@game route 45 r1 r2
#r1
* Arrivée au frein à main, sur deux roues et demie, La Lettre à Élise à fond. Quarante mille personnes croient que c’est le spectacle.
! fame+4 sami+4
-> fest
#r2
* Le camion arrive. Pas tout en même temps. Le pare-chocs est livré par un cycliste.
! sami+2
#fest
@bg festival
@fx foule
@in anim+ moi
anim+ LYOOOON ! C’est FREDDY FLASH, la voix qui TRANSPIRE ! Est-ce que vous êtes CHAUDS ? Est-ce que vous êtes CUITS ?
anim+ À ma gauche : deux cent douze restos, un budget de ministre et des dents de requin… NOBLESSE BURGER !
anim+ À ma droite : un pingouin, une musique infernale, et une tête que vous connaissez TOUS… {camion} !
* La foule te reconnaît. Quelqu’un crie : « ALLEZ CENDRILLON ! » Puis cent. Puis tout le monde.
@in baron+ clot moi
baron+ {nom} ! Vous êtes partout. C’est touchant. J’ai fait goûter ma sauce au jury hier soir. Dans mon jet.
clot Il n’y a pas de jet. C’était dans la voiture.
[pneus] clot Sur les parpaings.
@in anim+ moi
anim+ LA RÈGLE EST SIMPLE : une minute, des burgers, et que le meilleur GRAS gagne !
@game concours 45 win lose
#win
@in perrin anim+ moi
* Le jury goûte. Un chef étoilé. Un influenceur. Et une dame de 82 ans, « tirée au sort », qui a triché au tirage au sort.
perrin- Il n’y a pas de cornichon.
anim! C’est… c’est MAUVAIS ?
perrin+ C’est parfait. Il est à côté.
anim+ LE GRAND GAGNANT EST… {camion} !!!
@fx foule
@fx flash
@item coupe
* Vingt-cinq mille euros. Le chèque est plus grand que Lila.
! cash+25000 fame+10 f:gagne
-> pere
#lose
@in perrin anim+ moi
* Le jury goûte. Un chef étoilé. Un influenceur. Et une dame de 82 ans, « tirée au sort », qui a triché au tirage au sort.
perrin- Celui du monsieur en costume a un goût de brochure.
anim+ Premier prix, à UNE voix près… NOBLESSE BURGER ! Mais le PRIX DU PUBLIC, mes petites merguez… c’est {camion} !!!
@fx foule
@item coupe
* Quinze mille euros, et quarante mille personnes qui hurlent. Baron tient son trophée tout seul. Personne ne le regarde.
! cash+15000 fame+8
#pere
@wear daron normal
@in fatou+ daron~ moi*
* Et là, au premier rang : une canne, un chapeau affreux, et une infirmière qui fait semblant d’être là par hasard.
fatou+ Il a dit qu’il descendait chercher le pain. Je l’ai retrouvé dans le tram.
* Le daron prend un burger. Il le retourne. Il croque. Il y a quarante mille personnes, et tu n’entends plus rien.
daron* Il manque un truc.
moi~ Je sais, papa.
daron* C’est pas la mienne.
daron+ C’est la tienne. Et elle est bonne, {mon grand|ma grande}. Elle est tellement bonne.
? Le serrer dans tes bras :: daron+10 -> bras
? Lui tendre un tablier :: daron+9 jacky+4 -> tab
#bras
* Vous restez comme ça un moment. Freddy Flash pleure dans le micro. C’est très fort. C’est très laid. C’est magnifique.
-> bl
#tab
* Il le regarde comme un vieux copain. Il l’enfile. Il le noue. « Bon. Qui a touché à mes oignons ? »
#bl
@in daron+ jacky- moi
daron+ Allez ! Écoutez-moi tous ! C’est un cornichon qui entre dans une agence immob…
jacky- NON. Pas avant qu’on ait récupéré les murs.
@in lila! moi
* Lila arrive en courant, une pochette à la main. Lila ne court jamais.
lila! {nom} ! J’ai la copie de l’acte ! J’ai la DATE !
[date3] moi Le 3 mars.
[date3] lila! … Comment tu… BREF. Oui !
lila! Signé le 3 mars, à 15 h 10. À l’HÔPITAL. Et ce jour-là, les visites étaient interdites. Sauf pour la famille.
@clue date
moi- La famille ? La famille, c’est moi. Et moi, j’étais au snack.
@black Quelqu’un est entré, ce jour-là. Quelqu’un que l’hôpital a laissé passer.

`);
