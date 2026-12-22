'use strict';
// ===================== LES SOIRÉES, LES MESSAGES, LES INDICES, LE PLAN DES CHAPITRES =====================
scAdd(String.raw`
=== e_daron1
@bg hopital nuit
@wear daron gown
@in daron+ moi
daron+ Atout cœur. C’est de circonstance.
* Belote, chambre 214. Il triche. Il a toujours triché. Il croit que tu ne le vois pas depuis vingt ans.
daron Tu sais comment je l’ai rencontrée, ta mère ?
moi Tu me l’as raconté cent fois.
daron+ Alors assieds-toi. C’est la cent et unième.
daron Avril 89. Premier jour. Zéro client. J’avais fait quarante steaks. À 14 h 10, elle entre. « Un burger sans oignon. »
daron+ J’en avais mis PARTOUT. Dans la viande, dans la sauce, dans le pain. Elle m’a dit que c’était dégueulasse.
daron+ Et elle est revenue le lendemain. Pour me le redire.
? « Et le troisième jour ? » :: daron+6
? « Elle revenait pour les frites. » :: daron+5
? Abattre ton jeu. « Belote. » :: daron+5
daron* Le troisième jour, j’ai mis une pancarte sur la table. « Réservé ». Elle a cru que c’était pour une autre. Elle est restée debout dix minutes.
* Fatou éteint la lumière du couloir. Elle laisse la vôtre.
! daron+4
@wear daron normal

=== e_daron2
@bg hopital
@wear daron gown
@in daron~ moi
* Le daron a demandé qu’on tourne son lit vers le mur. Il ne raconte plus de blagues. Les infirmières s’inquiètent.
daron~ Ce jour-là, j’avais de la fièvre. On m’a tendu des papiers. On m’a dit : « C’est pour l’assurance. »
moi Qui, « on » ?
daron~ … Je sais plus. J’étais dans le coton.
* Il a répondu un peu trop vite. Il regarde le mur.
@clue assur
? « Regarde-moi. On va tout récupérer. » :: daron+8
? « C’est pas ta faute. » :: daron+6
? « Fallait lire, papa. » :: daron-5 droit+1
daron~ Trente-huit ans que je dis aux clients de lire la carte avant de commander.
* Tu tournes son lit vers la fenêtre. Il ne dit pas merci. Mais il ne le retourne pas.
! daron+3
@wear daron normal

=== e_daron3
@bg appart nuit
* 2 heures du matin. De la lumière dans ta cuisine. Et une odeur. Des oignons.
@in daron! moi
daron! Je… cherchais un verre d’eau.
moi Dans la poêle ?
daron~ J’arrive pas à dormir. Alors je coupe des oignons. Comme ça, si je pleure, c’est normal.
? Prendre un couteau et en couper avec lui :: daron+9 -> coupe
? « Ils brûlent. » :: daron+9 -> brule
? « Au lit. Ton cœur. » :: daron+3 -> lit
#coupe
* Onze kilos d’oignons. Vous ne parlez de rien. C’est votre meilleure conversation depuis des mois.
-> fin
#brule
daron+ Ils CARAMÉLISENT !
* Il l’a crié. Il s’est entendu le crier. Il pose la main sur sa bouche, tout surpris. Il sourit.
-> fin
#lit
daron~ Oui, chef.
* Il éteint le feu. Mais il emporte la planche à découper. Tu l’entends, à travers la cloison. Tac. Tac. Tac.

=== e_daron4
@bg resto nuit
* En décrochant un cadre, tu en trouves un autre, derrière. Celui-là, tu ne l’avais jamais vu.
* 1989. Deux jeunes types devant un rideau de fer. L’un, c’est ton père. L’autre a bougé : son visage est flou.
@in daron moi
moi C’est qui ?
daron Un copain.
moi Quel copain ?
daron~ Un copain, {nom}. On devait ouvrir ensemble. On a… presque ouvert ensemble.
* Tu regardes mieux. Sous le menton flou, il y a un nœud. Un petit nœud, bien serré.
@clue photo89
? « Et il est devenu quoi ? » :: daron+3
? « Il te manque ? » :: daron+5
daron~ Il a eu une belle vie. Bien rangée. Bon, passe-moi le tournevis.
* Il remet le cadre. À l’envers. Face au mur.

=== e_jacky1
@bg snack nuit
* Minuit passé. Jacky te croit {parti|partie}. Il est assis près de la caisse. Il compte des billets. Il les glisse dans une enveloppe.
@in jacky moi
? Entrer. « C’est quoi, cet argent ? » :: -> direct
? Faire du bruit exprès, puis entrer :: -> bruit
? Repartir sans rien dire :: -> part
#direct
jacky- Le mien.
moi Jacky…
jacky- J’ai dit : le mien. Compte ta caisse, si tu veux.
* Tu as compté. Elle était juste. Au centime près. Et lui, il t’a {regardé|regardée} compter.
! jacky-3
@clue enveloppe
-> fin
#bruit
* Quand tu entres, l’enveloppe a disparu. Il frotte une plaque déjà propre.
jacky- T’es encore là, toi. … Bon. Viens voir.
jacky Un steak, on lui crie pas dessus. On écoute. Là. T’entends ? Il change de note. C’est maintenant qu’on le retourne.
! jacky+9
@clue enveloppe
-> fin
#part
* Tu rentres à pied. L’enveloppe te suit jusque dans ton lit.
! jacky+2
@clue enveloppe

=== e_jacky2
@bg garage
* Le garage de Jacky, derrière la gare. Tu apportes des bières. Depuis vingt ans, sous une bâche, il y a la Bonneville.
* Ce soir, la bâche est par terre. Et dessous, il n’y a qu’une tache d’huile.
@in jacky~ moi!
jacky~ Vendue.
moi! Ta MOTO ?!
jacky- J’avais mal au dos.
* Jacky a mal au dos depuis 1998. Ça ne l’a jamais empêché de la cirer tous les dimanches.
? « C’est pour quoi, l’argent ? » :: jacky-2
? S’asseoir à côté. Ouvrir une bière. :: jacky+9
? « On te la rachètera. » :: jacky+7 f:promoto
jacky- … Elle démarrait jamais, de toute façon.
* Vous regardez la tache d’huile. Il ne t’explique rien. Mais il ne te dit pas de partir non plus.

=== e_jacky3
@bg resto nuit
* 1 heure du matin. Jacky parle. Tu n’oses pas bouger, de peur que ça s’arrête.
@in jacky moi
jacky En 2002, je sortais de taule. Personne me prenait. Ton père m’a demandé si je savais cuire un steak. J’ai dit non.
jacky Il a dit : « Parfait. Moi non plus. »
moi* …
jacky Il m’a jamais demandé ce que j’avais fait. En vingt-cinq ans. Il m’a juste dit que je mettais trop de sel.
jacky- La moto, c’était pour lui. Pour sa chambre seule, à l’hôpital. Voilà. T’es pas {obligé|obligée} de le crier.
@item moto
? « Tu mets trop de sel. » :: jacky+11 -> sel
? « Pourquoi tu me racontes ça ? » :: jacky+7 -> pq
? Ne rien dire. Resservir un café. :: jacky+9 -> cafe
#sel
jacky … T’es bien {son fils|sa fille}.
-> fin
#pq
jacky- Parce que tu tiens la cuillère comme lui. De travers.
-> fin
#cafe
jacky Hm.
* Celui-là, de « hm », c’en était une. De déclaration d’amour.

=== e_sami1
@bg quais nuit
* Les quais, 23 heures. Deux kebabs. Oui, chez le concurrent. On ne juge pas.
@in sami+ moi
sami+ Un jour, j’aurai ma boîte. « Sami Express ». On livre tout. Des burgers, des canapés, des excuses.
moi Des excuses ?
sami+ Tu m’appelles, tu me dis à qui, j’y vais, et je m’excuse à ta place. 12 euros. 15 avec des fleurs.
? « J’investis. » :: sami+7
? « T’en dois une à ma mère, pour la vitre de 2011. » :: sami+7
? « Et le snack, tu me laisses tomber ? » :: sami+3 -> jamais
-> tel
#jamais
sami! JAMAIS ! Le snack, c’est le siège social !
#tel
@fx tel
* Son téléphone vibre. « Il Vesuvio ». Il le retourne. Vite.
moi C’était qui ?
sami! Ma mère !
* Sa mère est à Marseille, chez sa sœur. Elle n’a pas de pizzeria.
@clue vesuvio

=== e_sami2
@bg rue nuit autre
* 1 heure du matin. Sami a dit qu’il rentrait dormir. Sami est en train de pousser la porte de derrière du Vesuvio.
? Le suivre à l’intérieur :: sami-3 -> suivre
? L’appeler. Le regarder décrocher. :: sami+1 -> appel
? Lui faire confiance, et rentrer :: sami+7 droit+2 -> conf
#suivre
@in sami! moi-
sami! {nom} ?! C’est pas ce que tu crois !
moi- Et qu’est-ce que je crois ?
sami! JE SAIS PAS ! Mais c’est pas ÇA !
* Derrière lui, une montagne de cartons à pizza. Il referme la porte avec son dos.
-> fin
#appel
* Tu le vois décrocher, à vingt mètres. « Ouais ?… Nan, nan, je DORS, là. » Il bâille très fort. Il joue très mal.
-> fin
#conf
* Sami est ton meilleur pote depuis la maternelle. Il t’a menti une seule fois. C’était pour ton anniversaire surprise.

=== e_sami3
@bg vesuve nuit
* C’est Bruno qui t’a appelé{|e}. « Ton ami s’est endormi dans les cartons. »
@in sami~ bruno moi
* Sami dort debout, une agrafeuse à la main. Autour de lui, quatre cents cartons à pizza parfaitement pliés.
bruno~ Il vient la nuit. Depuis janvier. Il plie. C’est pour faire baisser ta dette.
sami~ Le dis pas à {nom}… rrrr…
moi* …
bruno~ Ça fait trois mille euros. Tonton voulait que ça reste secret. Pour pas passer pour un gentil.
! debt-3000 f:saitsami
? Le porter jusque chez lui :: sami+10 -> porte
? Plier les cent derniers à sa place :: sami+9 mario+4 -> plie
? Le réveiller et l’engueuler :: sami+8 -> cris
#porte
* Quatre étages. Il pèse un âne mort. Il se réveille au troisième, et il ne te le dit qu’en haut.
-> fin
#plie
* À 5 heures, les cartons sont finis. Le tien est de travers. Mario l’a gardé. Il l’a encadré.
-> fin
#cris
moi- T’es complètement {con|con} ! Tu pouvais pas me le DIRE ?!
sami~ C’est ce que tu dis toujours, quand t’es {ému|émue}.

=== e_lila1
@bg snack nuit
* 1 heure du matin. Lila révise à la table 4. Elle a surligné une serviette.
@in lila~ moi
lila~ Partiel de droit des contrats dans sept heures. Interroge-moi.
moi « Le vice du consentement. »
lila L’erreur, la violence, le dol. Le dol, c’est quand quelqu’un te ment pour te faire signer. Du coup, le contrat ne vaut rien.
* Tu trouves que c’est un mot très triste. Tu ne sais pas encore que tu vas t’en resservir.
lila~ Tout le monde dit que je suis « sérieuse ». Je suis pas sérieuse. J’ai peur. Si je m’arrête, je tombe.
? « Alors tombe. On est là. » :: lila+9
? Faire un chocolat chaud, et continuer :: lila+8
? « Moi aussi, j’ai peur. » :: lila+9
* À 5 heures, elle s’endort sur l’article 1137. Tu poses ton manteau sur ses épaules. Elle a eu 17.

=== e_lila2
@bg quais nuit
@in lila~ moi
lila~ J’ai reçu un mail. Un stage. 1 900 euros par mois. Chez Maître Griffe.
moi! L’avocate de BARON ?!
lila~ Elle a écrit : « Vous m’avez regardée comme si j’étais une fraude. C’est exactement le regard que je cherche. »
? « Refuse. C’est l’ennemi. » :: lila-2 -> non
? « Prends-le. Apprends tous ses trucs. » :: lila+7 f:lilastage -> oui
? « Tu veux quoi, toi ? » :: lila+10 -> toi
#non
lila- C’est mon avenir, {nom}. Pas ton snack.
* Elle a raison. Tu le sais. Elle sait que tu le sais.
-> suite
#oui
lila+ De l’espionnage juridique. J’adore. Je vais m’acheter un tailleur.
-> suite
#toi
lila* … Personne me demande jamais ça. D’habitude, on me demande de relire un truc.
#suite
lila Écoute. Pour la vente : si on prouve que quelqu’un a MENTI à ton père, tout peut sauter. C’est le dol. Il nous faut le menteur.

=== e_lila3
@bg resto nuit
* Après la fermeture. Lila répète une plaidoirie. Le public : Bruno, Jacky, et un pingouin en peluche.
@in lila- moi
lila- « Monsieur le président ! Mon client… » Non. « Monsieur le PRÉSIDENT… » Non plus. Je suis nulle.
? « Parle comme quand tu engueules Sami. » :: lila+10 f:lilaav -> sami
? « Ralentis. Regarde une seule personne. » :: lila+8 f:lilaav -> lent
? « On prendra un vrai avocat. » :: lila-6 -> vrai
#sami
lila- MONSIEUR LE PRÉSIDENT. TECHNIQUEMENT, c’est du VOL. Et vous le savez, parce que vous avez ROUGI.
* Silence. Bruno se rend. Il a levé les mains. Il ne sait même pas de quoi on l’accuse.
-> fin
#lent
* Elle regarde Jacky. Droit dans les yeux. Sans crier. À la troisième phrase, Jacky avoue avoir volé un vélo en 1981.
-> fin
#vrai
lila~ … Oui. Bien sûr. Un vrai.

=== e_perrin1
@bg perrin
* Troisième étage sans ascenseur. Madame Perrin t’a {invité|invitée} pour « un petit Scrabble ». Le dictionnaire est de 1962.
@in perrin+ moi
perrin+ « KWAS ». Quarante-six points.
moi C’est un mot, ça ?
perrin+ C’est une boisson russe. Et c’est surtout votre défaite.
* Sur le buffet, des boîtes à biscuits. Trente, peut-être quarante. Des bretonnes, des danoises, une de 1974.
perrin Mon mari gardait tout là-dedans. Les factures, les lettres, les dents de lait des enfants.
? « Et dans celle de 1974 ? » :: perrin+4 -> boite
? « Vous vous sentez seule, parfois ? » :: perrin+8 -> seule
? « ZEN. Avec le Z compte triple. » :: perrin+7 -> zen
#boite
perrin Des sablés. Et de vieux papiers. Rien qui vaille un cornichon.
-> suite
#seule
perrin~ Tous les soirs, vers 19 heures. Ça dure à peu près jusqu’au matin.
-> suite
#zen
perrin- … Vous apprenez vite. C’est agaçant.
#suite
perrin Mais à 11 h 40, quelqu’un m’attend. Avec un cornichon. À 82 ans, {jeune homme|jeune fille}, c’est énorme.
! perrin+4

=== e_perrin2
@bg perrin
* Le club de bridge. Onze dames, douze tisanes, et des mises beaucoup trop élevées.
@in perrin+ moi
perrin+ Regardez ce que j’ai retrouvé ! Votre baptême ! J’avais fait la pièce montée.
* Une photo jaunie. Ton père, ta mère, un bébé tout rouge. Et quelqu’un qui te porte, coupé par le bord du cadre.
perrin+ Vous avez vomi sur votre parrain. C’était superbe. Un arc-en-ciel.
moi … J’ai un parrain ?
perrin Tout le monde a un parrain. Le vôtre ne s’en vante pas, voilà tout.
moi C’était qui ?
@fx coup
* « CONTRE ! » hurle une dame de 91 ans. Madame Perrin se retourne. La conversation est terminée. Il y a quarante centimes en jeu.
@clue bapteme
! perrin+6

=== e_bruno1
@bg snack nuit
* Minuit. On frappe à la porte de derrière. Trois petits coups, très légers, pour une main de cette taille.
@in bruno~ moi
bruno~ Faut pas le dire à Tonton.
* Il fouille dans sa veste. Il en sort… un rouleau à pâtisserie. Rose.
bruno~ Chez nous, y a qu’un four à pizza. C’est trop chaud, pour la pâte sablée. … Je peux ?
? Allumer le four. Lui donner un tablier. :: bruno+12 -> four
? « Vous menacez mon père, et vous voulez mon FOUR ? » :: bruno+6 -> dur
? « Cinq minutes. » :: bruno+9 -> four
#dur
bruno~ Oui. … Je comprends. C’est beaucoup demander.
* Il range son rouleau. Il a les épaules d’une armoire et le dos d’un enfant puni.
moi- … Attends. Reviens.
#four
* À 3 heures du matin, il y a une tarte aux pralines sur le comptoir. Elle est de travers. Elle est sublime. Il pleure.
bruno* C’était le dessert de maman.
* Personne ne t’avait dit que les gros bras avaient une maman.

=== e_bruno2
@bg resto nuit
* Demain, Bruno passe son CAP pâtisserie. En cachette. Il a écrit ses fiches sur des cartons à pizza.
@in bruno! moi
bruno! Et si je casse le fouet ? J’ai déjà cassé quatre fouets, {nom}. Je serre trop fort. Je serre toujours trop fort.
? « Pense que c’est un oisillon. » :: bruno+10 -> ois
? « Casse-le. Et continue à la main. » :: bruno+8 -> main
? « Et après, viens bosser avec nous. » :: bruno+12 f:brunochef -> job
#ois
bruno~ Un oisillon. … Il a peur ?
moi+ Non. Il aime les choux à la crème.
-> res
#main
bruno … À la main. Oui. Comme maman.
-> res
#job
bruno! Avec… vous ? Avec un tablier ? Avec mon PRÉNOM dessus ?
@do bruno
#res
* Il l’a eu. Mention très bien. Sur sa feuille, le jury a noté : « Pleure beaucoup, mais au bon moment. »

=== e_moussa1
@bg plonge nuit
* Après la fermeture. Moussa a une radio, un échiquier, et un roi remplacé par une salière.
@in moussa moi
moussa À toi. Tu as les blancs. Enfin, les propres.
moussa Avant, j’étais prof de maths. Ici, on m’a dit que mon diplôme n’avait pas d’équivalence. Alors je fais des piles. Elles sont parfaites, mes piles.
? Jouer ton coup. Sans rien dire. :: moussa+8
? « Vous m’apprendriez ? Les piles ? » :: moussa+9
? « C’est dégueulasse. » :: moussa+6
moussa Kévin croit qu’il dirige ce restaurant. Il dirige une plastifieuse.
moussa Un restaurant, « Camille », c’est les gens qui restent après la fermeture.
* Échec et mat. En onze coups. Avec la salière.

=== e_moussa2
@bg rue nuit autre
* Il y a du monde dans la voiture de Moussa. Celle où il dormait, en 2009. Ce soir, c’est une salle de réunion.
@in moussa+ kevin! moi
moussa+ Nous sommes seize. Dans une Clio. C’est illégal, et c’est historique.
kevin! J’ai le coude de Cynthia dans les côtes. Et je suis POUR. Il m’a remplacé la règle onze par un QR code.
moussa Ils nous retirent les pauses. On a écrit une lettre. On cherche quelqu’un qui sait à qui l’envoyer.
? « À tout le monde. En même temps. » :: moussa+9 fame+2
? La faire relire par Lila :: moussa+8 lila+5
? « Et si vous arrêtiez tous de laver, une heure ? » :: moussa+7 droit-1
* Quelqu’un se penche trop. Le klaxon part. Seize personnes hurlent dans une Clio.

=== e_love1
@bg resto nuit baron
* Noblesse Burger, 23 heures, rideau baissé. Sur le comptoir : quatorze coupelles orange, numérotées. Et deux cuillères.
@in love+ moi
love+ La règle : on goûte, et on dit à quoi ça fait penser. Interdit de dire « bon ».
love La 3… Un mercredi après-midi, sous la pluie.
moi La 3, c’est ma tante Josette. Trop de vinaigre, mais elle t’aime.
love+ … La 7 ?
? « Un premier baiser. Un peu raté. » :: love+8
? « Un contrôle fiscal. » :: love+6
? « Chez moi. » :: Ça t’a échappé :: love+9
* {L:Elle|Il} te regarde. La cuillère reste en l’air.
love Pourquoi tu fais la plonge, Camille ? T’as le palais le plus juste que j’aie jamais vu.
? Lui dire la vérité. Tout. :: Risqué :: love+13 droit+5 f:lovesait -> vrai
? « Faut bien manger. » :: Mentir :: love+2 droit-3 -> ment
? « Je te le dirai. Mais pas ce soir. » :: love+6 -> tard
#vrai
moi* Je m’appelle {nom}. Et cette sauce, c’est celle de mon père.
* Tu attends. Un cri. Une porte. Kévin. Rien ne vient.
love* … Je savais que quelqu’un la pleurait, cette sauce. Ça se goûte.
love Je ne dirai rien. Mais fais attention, {nom}. Ici, même les murs ont des actions.
-> fin
#ment
love … D’accord.
* {L:Elle|Il} a vu que tu mentais. {L:Elle|Il} a rangé la 7.
-> fin
#tard
love+ J’aime bien les gens qui préviennent quand ils mentent.

=== e_love2
@bg quais nuit
@in love+ moi
* Minuit au bord du Rhône. {L:Elle|Il} a volé deux desserts à la réserve. {L:Elle|Il} dit « emprunté ».
love Moi, ce que je voudrais, c’est un tout petit resto. Six tables. Zéro slogan. Et une carte écrite au crayon.
[lovesait] love Et toi, tu veux juste retrouver le tien. C’est drôle. On a le même rêve, mais toi, on te l’a déjà pris.
[!lovesait] love Et toi, Camille ? C’est quoi, ton rêve ? Le vrai.
?? !lovesait :: « Je m’appelle pas Camille. » :: Tout lui dire :: love+11 droit+5 f:lovesait -> vrai
? « Une seule table. Près de la fenêtre. » :: love+8 -> table
? « Finir ce dessert. » :: love+6 -> dessert
#vrai
* Tu racontes. Le snack, la pluie, la table 1. {L:Elle|Il} ne t’interrompt pas une seule fois.
love* … Merci. {nom}. Ça te va mieux.
-> suite
#table
love* C’est très précis, ça. … Il y a quelqu’un, à cette table ?
moi* Plus maintenant.
-> suite
#dessert
love+ C’est un beau rêve. Il reste une bouchée. Je te la laisse. C’est un moment important, note-le.
#suite
moi Et toi, ta famille ?
love … Compliquée.
* {L:Elle|Il} a jeté un caillou dans l’eau. Loin. Avec beaucoup trop de force.

=== e_love3
@bg quais nuit
* Le toit du camion, garé face au Rhône. {L:Elle|Il} a cuisiné. Pour toi. Sur un réchaud. Personne ne t’avait jamais fait ça.
@in love+ moi
love+ Six plats. Six tables. C’est la carte de mon futur resto. Sois honnête. Et si tu dis « bon », je saute.
? « Le quatrième a peur. » :: love+9
? « Je les veux tous. Tous les jours. » :: love+8
? Goûter le sixième, et te taire :: love+10
[couple] * Le réchaud s’éteint. Ni toi ni {L:elle|lui} ne le rallumez.
[couple] love* {L:Une|Un} Baron et un snack volé. Ça finit comment, ce genre d’histoire ?
[couple] -> fin
?? love>52 :: Lui prendre la main :: :: love+8 f:couple -> main
? « On ferait une bonne équipe. » :: love+3 -> ami
#main
love* … Ah.
love+ J’attendais le dessert, pour le faire. T’as gâché mon plan. C’était un très bon plan.
@fx elise
* En dessous, le camion se met à jouer La Lettre à Élise. Vous riez tellement que vous manquez de tomber.
-> fin
#ami
love … Une bonne équipe. Oui.
* {L:Elle|Il} souffle la bougie. Un tout petit peu trop vite.

=== e_love4
@bg resto nuit
@in love~ moi
love~ Édouard m’a fait une proposition. Direction du goût. À New York. Le vol est dans dix jours.
* Dehors, il commence à pleuvoir. Tout se passe toujours sous la pluie, avec vous.
love~ Dis quelque chose. S’il te plaît.
? « Reste. J’ai besoin de toi. » :: love+6 f:reste -> reste
? « Pars, si c’est ton rêve. Vraiment. » :: love+9 droit+4 -> pars
? « T’es {L:grande|grand}. Tu fais ce que tu veux. » :: love-10 f:parti -> froid
#reste
[love>62] love* C’est tout ce que je voulais entendre. J’ai déjà brûlé le billet. Enfin… j’ai supprimé le mail. Mais avec beaucoup d’émotion.
[love>62] ! f:coupleok f:couple
[love<63] love~ T’as besoin de moi, ou t’as besoin d’aide ? C’est pas pareil. … Laisse. Je t’écrirai.
[love<63] ! f:parti
-> fin
#pars
[love>66] love* Six tables. Une carte au crayon. C’est ça, mon rêve. Et la première table, je la veux près de la tienne.
[love>66] ! f:coupleok f:couple
[love<67] love* Merci. … On ne m’avait jamais dit « pars ». C’est con, ça donne envie de rester.
[love<67] ! f:parti
-> fin
#froid
love- … D’accord. Au moins, c’est clair.
* {L:Elle|Il} laisse son assiette pleine. C’est la première fois.

=== e_enq1
@bg plonge nuit
* Derrière le local à poubelles, tu la retrouves. La boîte à biscuits du daron. Ils l’ont jetée. Ils n’ont gardé que le carnet.
@in moi
* Elle est vide. Presque vide. Au fond, collé dans un coin, un petit papier doré, plié en quatre.
moi Un papier de bonbon…
@clue papier
* Sami en mange. Lila en mange. Jacky dit que non, mais il en mange. Ça ne prouve rien du tout.
? L’emporter quand même :: f:gardepapier
? Emporter la boîte :: daron+5 f:gardeboite
* Tu refermes le couvercle doucement. Comme on ferme les yeux de quelqu’un.

=== e_enq2
@bg hopital nuit
@in fatou moi
fatou Le 3 mars ? Normalement, je n’ai pas le droit. … Tourne-toi. Je vais lire tout haut, comme si j’étais seule.
fatou « 15 h 05. Un visiteur. Famille. »
moi Quelle famille ? Il ressemblait à quoi ?
fatou À un monsieur, {nom}. Poli. TRÈS poli. Il a laissé un sachet de bonbons pour toute l’équipe.
fatou Personne ne laisse jamais rien pour l’équipe. C’est pour ça que je m’en souviens.
@clue visite
? « Merci, Fatou. » :: f:fatouaide
? « Il revenait souvent ? » :: f:fatouaide -> souvent
-> fin
#souvent
fatou … Tous les jours, au début. Il restait dans le couloir. Il n’osait pas entrer.

=== e_enq3
@bg vercors
* Deux heures de route, dont une dans le mauvais sens. Sami conduisait. Le Vercors. De l’herbe, du vent, et pas de réseau.
@in sami moi
* L’adresse des factures existe. C’est un pré. Sept ruches vides. Et un très vieux monsieur, assis sur la huitième.
* « Le Rucher ? Fermé en 92, à la mort du père. Un brave homme. Il faisait des bonbons, aussi. Dans du papier doré. »
moi! … Il avait de la famille ?
* « Un fils. À Lyon. Dans les chiffres. Un garçon si poli… Il vient encore chercher le dernier stock, tous les ans. »
@clue rucher
sami! Attends. Attends attends attends. Du papier DORÉ ?
* Personne ne parle pendant tout le retour. Même Sami. Surtout Sami.

=== e_clot1
@bg resto nuit
* 22 h 50. Une cliente seule, table 8. Trois portions de frites. Elle a gardé ses lunettes de soleil.
@in clot~ moi
clot~ Je ne suis pas là.
moi Évidemment.
clot~ Onze ans que je note ses larmes, ses idées, et la couleur de ses chaussettes. Vous savez ce que j’ai eu, pour mes dix ans de maison ?
clot~ Un bon de réduction. Sur un burger. Expiré.
? Lui apporter une tarte aux pralines :: f:clotalliee droit+2
? « Pourquoi vous restez ? » :: f:clotalliee
? « Une quatrième portion ? » :: f:clotalliee
clot … En décembre, il y aura une assemblée. Apprenez à compter jusqu’à quarante-deux.
moi Pourquoi quarante-deux ?
clot+ Parce qu’il a quarante et un.
* Elle remet ses lunettes, laisse un pourboire énorme, et disparaît. Sur le ticket, un numéro de téléphone. Et un tout petit dessin de frite.

`);

// ---------- Jusqu'ici : une ligne par grande scène, pour celui qui revient trois jours plus tard ----------
const RECAP = {
  c1_rush: 'En plein service, le daron s’est effondré au milieu d’une blague. Personne n’a eu la chute.', c1_hopital: 'Il va s’en sortir. Il t’a confié la clé du snack, et une dette que tu ne connaissais pas.', c1_matin: 'Tu as rouvert. Tonton Mario est passé. Il veut son argent avant le 31 décembre.',
  c1_sauce: 'Le daron t’a montré la Sauce. Tout, sauf la fin : « le truc de P. »', c1_baron: 'Édouard Baron a goûté. Il a pleuré. Il a voulu tout acheter.', c1_fevrier: 'Le 14 février, tu as posé la rose sur la table 1.', c1_fete: 'Un soir, le snack était plein, et le daron était là. La plus belle nuit de l’année.', c1_vol: 'Le lundi suivant, la serrure avait changé. Quelqu’un vous a vendus. Jacky a sauvé la table 1.',
  c2_debut: 'Tu t’es fait embaucher chez l’ennemi, sous le nom de Camille Martin. À la plonge.', c2_moussa: 'Moussa sait qui tu es. Le daron l’a nourri pendant huit mois, autrefois.', c2_tour: 'Dans les archives de la tour, un nom : « le Parrain ». Puis Baron t’a reconnu{|e}, devant tout le monde.',
  c3_quais: 'Sami a échangé son scooter contre un camion de glaces. Vous l’avez appelé « {camion} ».', c3_sauce: 'Vous avez presque retrouvé la Sauce. Il manque la fin. Le daron a promis de se taire.', c3_fourriere: '{love} porte le même nom que ton pire ennemi.', c3_vesuve: 'Tonton Mario t’a servi des pâtes, et une drôle de proposition.', c3_festival: 'Au festival, le daron a goûté ta sauce. « C’est la tienne. Et elle est bonne. »',
  c4_local: 'Vous avez ouvert {rest}. La table 1 est revenue près d’une fenêtre.', c4_guerre: 'Baron a lancé le burger à un euro. Vous avez riposté, à votre façon.', c4_comptes: 'Lila a trouvé du miel dans les comptes. Dix-huit ans de miel. Vous n’en avez jamais vendu.', c4_mur: 'Un parrain, ce n’est pas un gangster. Tu as compris.', c4_paul: 'Le truc de P., c’était lui. Monsieur Paul.',
  c5_plan: 'Baron veut tout vendre. Il te faut quatre voix sur cinq pour l’en empêcher.', c5_lumieres: 'Le 8 décembre, la file faisait le tour du pâté de maisons.', c5_ag: 'Le palais de la Bourse a voté.'
};
// ---------- Qui est disponible, et quand ----------
const EVE = {
  e_daron1: {w: 'daron', c: 1, z: 1, t: 'Belote à l’hôpital', x: 'Le daron s’ennuie. Il a déjà ruiné trois patients.'},
  e_jacky1: {w: 'jacky', c: 1, z: 1, t: 'Revenir après la fermeture', x: 'Jacky reste tard, ces temps-ci. Très tard.'},
  e_sami1: {w: 'sami', c: 1, z: 2, t: 'Kebab sur les quais avec Sami', x: 'Il a « un projet énorme ». Encore.'},
  e_lila1: {w: 'lila', c: 1, z: 1, t: 'Faire réviser Lila', x: 'Partiel demain. Elle a surligné une serviette.'},
  e_perrin1: {w: 'perrin', c: 1, z: 2, t: 'Scrabble chez Madame Perrin', x: 'Elle dit « une petite partie ». Elle ment.'},
  e_bruno1: {w: 'bruno', c: 1, z: 1, t: 'Laisser la porte de derrière ouverte', x: 'Bruno rôde autour du four. Il a l’air… timide.'},
  e_daron2: {w: 'daron', c: 2, z: 2, t: 'Voir le daron', x: 'Il a demandé qu’on tourne son lit vers le mur.'},
  e_love1: {w: 'love', c: 2, z: 2, t: 'Goûter quatorze sauces avec {love}', x: 'Après la fermeture. « Purement professionnel. »'},
  e_moussa1: {w: 'moussa', c: 2, z: 2, t: 'Une partie d’échecs avec Moussa', x: 'Il manque un roi. On fait avec une salière.'},
  e_jacky2: {w: 'jacky', c: 2, z: 3, t: 'Passer au garage de Jacky', x: 'Il ne répond plus au téléphone. Il n’a jamais répondu, mais là, c’est pire.'},
  e_sami2: {w: 'sami', c: 2, z: 2, if: 'e_sami1', t: 'Suivre Sami', x: 'Il dit qu’il dort. Il a les yeux d’un type qui ne dort pas.'},
  e_enq1: {w: 'enq', c: 2, z: 2, t: 'Fouiller les poubelles de Baron', x: 'On jette beaucoup de choses, quand on vole vite.'},
  e_love2: {w: 'love', c: 2, z: 2, if: 'e_love1', t: 'Marcher le long du Rhône avec {love}', x: '{L:Elle|Il} a deux desserts et un secret.'},
  e_daron3: {w: 'daron', c: 3, z: 3, t: 'Rester à la maison', x: 'Le daron ne dort pas. Il croit que tu ne l’entends pas.'},
  e_lila2: {w: 'lila', c: 3, z: 3, t: 'Une bière avec Lila', x: 'Elle a reçu un mail. Elle l’a lu quarante fois.'},
  e_perrin2: {w: 'perrin', c: 3, z: 4, t: 'Le club de bridge', x: 'Madame Perrin a retrouvé une photo de toi. {Tout nu|Toute nue}.'},
  e_love3: {w: 'love', c: 3, z: 4, if: 'pardonne', t: 'Dîner sur le toit du camion', x: '{love} cuisine. Pour toi. Prends un gilet.'},
  e_sami3: {w: 'sami', c: 3, z: 4, t: 'Un appel de Bruno, à 3 h du matin', x: '« Ton ami s’est endormi. Tu peux venir ? »'},
  e_jacky3: {w: 'jacky', c: 4, z: 4, t: 'Un dernier café avec Jacky', x: 'Il a dit : « Assieds-toi. » Il n’avait jamais dit ça.'},
  e_enq2: {w: 'enq', c: 4, z: 4, t: 'Revoir Fatou', x: 'Le 3 mars, quelqu’un est entré dans la chambre. Elle note tout.'},
  e_daron4: {w: 'daron', c: 4, z: 4, t: 'Accrocher les cadres avec le daron', x: 'Il a sorti une caisse de vieilles photos.'},
  e_clot1: {w: 'clot', c: 4, z: 4, t: 'Rester pour la table 8', x: 'Une cliente seule, avec des lunettes de soleil. La nuit.'},
  e_bruno2: {w: 'bruno', c: 4, z: 4, if: 'e_bruno1', t: 'Aider Bruno à réviser', x: 'Il a un examen. C’est « top secret ». Il l’a écrit sur sa main.'},
  e_moussa2: {w: 'moussa', c: 4, z: 4, t: 'Réunion dans la voiture de Moussa', x: 'Il a dit : « Viens. Et rentre le ventre. »'},
  e_lila3: {w: 'lila', c: 4, z: 4, t: 'Être le public de Lila', x: 'Elle répète une plaidoirie. Pour qui ? « Pour au cas où. »'},
  e_enq3: {w: 'enq', c: 4, z: 4, if: 'miel', t: 'Monter au Rucher du Vercors', x: 'L’adresse est sur les factures. Autant aller sonner.'},
  e_love4: {w: 'love', c: 4, z: 5, if: '!rompu&!coupleok&!parti', t: 'Un message de {love}', x: '« Il faut qu’on parle. » Personne n’aime cette phrase.'},
  v_perrin: {w: 'perrin', c: 5, v: 1, if: '!vperrin', t: 'Convaincre Madame Perrin · 14 %', x: 'Elle veut un burger. LE burger. Dans sa cuisine.'},
  v_sal: {w: 'moussa', c: 5, v: 1, if: '!vsal', t: 'Parler aux salariés · 11 %', x: 'Moussa a réuni tout le monde. Sur des caisses de soda.'},
  v_fonds: {w: 'hawk', c: 5, v: 1, t: 'Négocier avec le fonds Vautrin · 9 %', x: 'Onze minutes. Et pas d’émotions, « merci d’avance ».'},
  v_mario: {w: 'mario', c: 5, v: 1, if: '!vmario', t: 'Dîner chez Tonton Mario · 13 %', x: 'Il vote pour toi ? Bien sûr ! Il a juste une petite condition.'}
};

// ---------- Les messages ----------
const SMS = {
  j1: {k: 'sami', x: 'Question. Un scooter, ça flotte ?', r: [['Non.', 'sami+2', 'Ok. Alors j’ai une autre question. T’as une corde ?'], ['T’es où ???', 'sami+3', 'Sur le quai. ENFIN PRESQUE.']]},
  j2: {k: 'daron', x: 'Ici ton père. J’écris avec le telephone de Fatou. Comment on fait les accents', r: [['Appuie longtemps sur la lettre', 'daron+3', 'ÉÉÉÉÉÉÉÉÉÉÉÉÉÉ'], ['Laisse, c’est très bien comme ça', 'daron+3', 'Merci mon poulet. Bisou. Ton pere. Dany. De la chambre 214']]},
  f1: {k: 'lila', x: 'J’ai trouvé un client qui a écrit « meilleur burger de ma vie » en 2016. Je l’imprime.', r: [['Encadre-le.', 'lila+3', 'C’est fait. C’est Jacky.'], ['Et ceux de 2026 ?', 'lila+1', 'On ne parle pas de 2026.']]},
  f2: {k: 'perrin', x: 'Bonjour. Ici Mme Perrin. Je vous écris du trottoir d’en face. Il est 11 h 38. Vous n’avez pas allumé la petite lampe.', r: [['J’y vais tout de suite !', 'perrin+4', 'Je vois. Merci. J’arrive dans deux minutes.'], ['Vous m’espionnez ?', 'perrin+2', 'Évidemment.']]},
  m1: {k: 'jacky', x: 'Plus de sel.', r: [['J’en rachète', 'jacky+2', 'Gros.'], ['C’est le plus long message que tu m’aies jamais envoyé', 'jacky+3', '.']]},
  m2: {k: 'paul', x: 'Bonjour {nom}. J’ai revu vos comptes de février : c’est très encourageant. Ta mère serait fière. Paul.', r: [['Merci d’être là, Paul.', 'paul+4', 'C’est la moindre des choses. Vraiment la moindre.'], ['On va s’en sortir ?', 'paul+3', 'Je l’espère de tout mon cœur, mon petit.']]},
  a1: {k: 'sami', x: 'ALORS ??? T’as vu le coffre secret ??? Y a un laser ???', r: [['Y a une plastifieuse.', 'sami+3', 'C’est peut-être un laser déguisé'], ['Efface ce message.', 'sami+2', 'Quel message ;) ;) ;)']]},
  a2: {k: 'lila', x: 'Rappel : tu t’appelles Camille. Ca-mil-le. Ne réponds pas quand on dit ton vrai prénom.', r: [['Quel vrai prénom ?', 'lila+4', 'Impeccable.'], ['Trop tard, je me suis {retourné|retournée} deux fois', 'lila+1', 'Dis que tu as un torticolis.']]},
  b1: {k: 'love', x: 'La 7 me hante. J’en ai rêvé. Elle me demandait pourquoi.', r: [['Tu lui as répondu quoi ?', 'love+4', '« Parce qu’il manque un truc. » Elle a pleuré. C’était un rêve très salé.'], ['Dors.', 'love+2', 'Impossible. Il y a la 8.']]},
  b2: {k: 'daron', x: 'Fatou m’a appris les ACCENTS. Et les majuscules aussi JE CROIS', r: [['Bravo papa', 'daron+3', 'ÇA VA ÊTRE TERRIBLE'], ['Et la touche pour les enlever ?', 'daron+3', 'QUELLE TOUCHE']]},
  c1: {k: 'sami', x: 'Gérard m’a envoyé une photo de Josiane. Elle a un PANIER maintenant. En OSIER.', r: [['Sois fort.', 'sami+4', 'Elle a l’air heureuse. C’est ça le pire.'], ['On la récupérera.', 'sami+5', 'Me dis pas des trucs comme ça un mardi.']]},
  c2: {k: 'perrin', x: 'Mes amies ont adoré le repas du mois. Germaine a demandé si le grand chauve était marié.', if: 'finbridge', r: [['Il est célibataire.', 'perrin+4 jacky+1', 'Elle met du rouge à lèvres. Prévenez-le.'], ['Il est timide.', 'perrin+3', 'Germaine aussi. Elle a 88 ans et quatre divorces.']]},
  c3: {k: 'mario', x: 'Caro mio, une vidéo de ton camion m’a fait rire. Bruno aussi, mais lui, il a pleuré. Continue.', r: [['Merci, Tonton', 'mario+3', 'Et n’oublie pas le 30. Bacio.'], ['C’est le pingouin ?', 'mario+3 bruno+2', 'Bruno voudrait savoir s’il a un prénom.']]},
  d1: {k: 'jacky', x: 'J’ai vu Baron à sa fenêtre. Je lui ai fait coucou.', if: 'face', r: [['Et lui ?', 'jacky+2', 'Il a baissé le store.'], ['Avec quelle main ?', 'jacky+3', 'Celle du couteau.']]},
  d2: {k: 'sami', x: 'Une cliente a demandé si le pingouin était à vendre. J’ai dit que c’était un associé.', r: [['Bonne réponse', 'sami+3', 'Il veut une part. Je négocie.'], ['Combien ?', 'sami+2', '{nom}. C’est la FAMILLE.']]},
  d3: {k: 'daron', x: 'Tu manges ? Je te vois pas manger. Je te vois faire manger. C’est pas pareil', r: [['Je mange, papa.', 'daron+2', 'Mets une photo'], ['Viens manger avec moi ce soir', 'daron+6', 'J’apporte les oignons']]},
  d4: {k: 'paul', x: 'Bonsoir {nom}. Avez-vous avancé, avec ces factures de miel ? Cela me travaille. Je dors mal. Paul.', r: [['On cherche encore.', 'paul+2', 'Bien. Bien. Repose-toi, surtout.'], ['On brûle.', 'paul-2', '… Ah. Tant mieux. Tant mieux.']]},
  z1: {k: 'kevin', x: 'Salut c’est un ami. Je peux pas dire mon nom. (C’est Kévin)', r: [['Salut Kévin', 'moussa+3', 'QUI TE L’A DIT'], ['Un ami de qui ?', 'moussa+2', 'De la noblesse du goût. Enfin de l’ANCIENNE noblesse. Bref je vote pour toi']]}
};

// ---------- Les indices ----------
const CLUES = {
  enveloppe: ['✉️', 'L’enveloppe de Jacky', 'Il compte des billets en cachette, après la fermeture.'],
  vesuvio: ['📞', 'Un appel du Vesuvio', 'Mario appelle Sami. Et Sami dit que c’était sa mère.'],
  virement: ['💸', '« Le Parrain »', 'Baron a versé 60 000 € à un intermédiaire. Dans le dossier, il s’appelle « le Parrain ».'],
  papier: ['🍬', 'Un papier doré', 'Dans la boîte à biscuits vide. Tout le monde en mange, ici.'],
  assur: ['📄', '« C’est pour l’assurance »', 'C’est ce qu’on a dit au daron pour qu’il signe.'],
  trucp: ['📓', '« Et le truc de P. »', 'La dernière ligne de la recette. Piment ? Paprika ? Le daron a promis de se taire.'],
  date: ['🗓️', 'Le 3 mars, 15 h 10', 'Signé à l’hôpital, un jour où seule la famille pouvait entrer.'],
  miel: ['🍯', 'Du miel fantôme', '480 € par mois au « Rucher du Vercors ». Pendant dix-huit ans. Pour rien.'],
  bapteme: ['👶', 'La photo du baptême', 'Quelqu’un te porte. Il est coupé par le bord du cadre.'],
  photo89: ['📷', 'La photo de 1989', 'Le daron et « un copain ». Ils devaient ouvrir ensemble.'],
  visite: ['🏥', 'Un visiteur très poli', 'Il a dit qu’il était de la famille. Il a laissé des bonbons à l’équipe.'],
  rucher: ['🐝', 'Le fils de l’apiculteur', 'À Lyon. « Dans les chiffres. » Il vient encore chercher les bonbons au papier doré.']
};
const BIO = {
  daron: [['Ton père. Dany, pour tout le quartier. Trente-huit ans de snack, un cœur fragile, et une blague en attente.'], ['Il vit chez toi, face au mur. Il ne cuisine plus. Il dit que c’est « pour le dos ».', 'ch>2'], ['De retour en cuisine. Il chante de nouveau. Les voisins ont signé une pétition. Pour qu’il continue.', 'ch>3']],
  jacky: [['Vingt-cinq ans au grill. Il parle peu, et surtout pour dire non. Il a souri en 2004.'], ['Il a sorti la table 1 sous la pluie, sur son dos. Il n’en parle pas. Toi non plus.', 'trahi'], ['Il a vendu sa moto pour payer la chambre du daron. Il préférerait que tu l’oublies.', 'moto']],
  sami: [['Ton meilleur pote depuis la maternelle. Livre très vite, souvent au bon endroit. Amoureux de Josiane, son scooter.'], ['Il a échangé Josiane contre un camion de glaces. Pour toi. Il dit que ça va.', 'ch>2'], ['Il pliait des cartons la nuit, pour ta dette. Il croyait que tu ne le saurais jamais.', 'saitsami']],
  lila: [['Vingt ans. Fac de droit le jour, caisse le soir. Commence toutes ses phrases par « techniquement ».'], ['Elle a un mur, de la ficelle rouge, et plus aucune notion du sommeil.', 'ch>3']],
  paul: [['L’ami de toujours. Il tient les comptes, il a toujours un bonbon, et il n’a jamais raté un seul de tes anniversaires.'], ['Ton parrain. Le vrai.', 'verite2'], ['Ton parrain. Il a remis son tablier. Le daron et lui ne parlent de rien. Très longtemps, tous les soirs.', 'verite2&pardon&complete']],
  perrin: [['82 ans. Tous les jours à 11 h 40. Sans cornichon, avec un cornichon à côté. Triche à tous les jeux.'], ['14 % de Noblesse Burger, dans une boîte de sablés.', 'boite']],
  mario: [['Pizzaïolo, prêteur, philosophe. Il veut son argent avant le 31 décembre. Ou les clés.'], ['Il possède 13 % de Baron. « Par curiosité. »', 'ch>4']],
  bruno: [['Le neveu. Un mètre quatre-vingt-dix-huit de timidité. Regarde longtemps les vitrines des pâtisseries.'], ['CAP pâtisserie, mention très bien. Tonton Mario fait semblant de ne pas pleurer.', 'e_bruno2']],
  love: [['S’occupe du goût, chez Noblesse Burger. Déteste les slogans. Adore les cornichons.'], ['{love} Baron. {L:La cousine|Le cousin} d’Édouard. Ça ne se choisit pas.', 'ch>3'], ['Toi et {L:elle|lui}. Contre toute logique.', 'couple']],
  moussa: [['Le chef de la plonge. Ancien prof de maths. Sa grand-mère a dit énormément de choses, dont la plupart sont de lui.']],
  kevin: [['Manager. Onze règles plastifiées. Danse avec les extincteurs quand il se croit seul.']],
  baron: [['PDG de Noblesse Burger. 212 restos, des dents en trop, et une larme qu’il n’explique pas.']],
  clot: [['L’assistante d’Édouard Baron. Ne voit plus rien depuis 2019. Voit absolument tout.']],
  fatou: [['Infirmière. Elle a sauvé le daron deux fois. Une fois du cœur, et tous les jours de l’ennui.']],
  griffe: [['L’avocate de Baron. Facture à la minute, soupirs compris.']],
  anim: [['Freddy Flash. La voix qui transpire. A pleuré dans son micro et en a fait un jingle.']],
  hawk: [['Le fonds Vautrin. Aucune émotion depuis 2008.']]
};

// ---------- Le plan des chapitres ----------
const SGCH = [null,
  {n: 'Le snack du daron', e: '🥪', per: 'Janvier 2027 · Lyon, la Guillotière', bg: ['snack'], b: [
    {sc: 'c1_rush', t: 'Samedi, 12 h 40'}, {sc: 'c1_hopital'}, {sc: 'c1_matin'},
    {m: 1, un: ['vue', 'eq'], g: ['clean:51', 'talk:3', 'srv:38'], rw: 'jacky+3 lila+2 sami+2', sms: ['j1', 'j2'], tip: 'Commence par le plus simple, {mon petit|ma petite} : un sol propre, et un mot gentil pour chacun. Les comptes suivront.'},
    {sc: 'c1_sauce', t: 'Une leçon de cuisine sans cuisine'}, {sc: 'c1_baron'},
    {m: 1, un: ['matos', 'stock'], g: ['eq:58', 'dec:2', 'srv:46'], rw: 'jacky+4 lila+3', sms: ['f1', 'f2'], tip: 'Une friteuse qui tombe en panne coûte trois fois une friteuse qu’on répare. Et garde toujours de quoi payer ce monsieur Mario.'},
    {sc: 'c1_fevrier', t: 'Le 14 février, au soir'},
    {m: 1, un: ['carte'], g: ['dish:1', 'clean:68', 'srv:50'], rw: 'daron+4 jacky+3 lila+3', sms: ['m1', 'm2'], tip: 'Ton père n’a jamais osé changer la carte. Toi, tu peux. Invente. Le pire qui puisse arriver, c’est un cornichon de trop.'},
    {sc: 'c1_fete', t: 'La plus belle nuit de l’année'}, {sc: 'c1_vol'}]},
  {n: 'La plonge', e: '🍽️', per: 'Avril 2027 · Chez l’ennemi', bg: ['rue', 0, 'baron'], b: [
    {sc: 'c2_debut', t: 'Un plan, disons, risqué'},
    {m: 1, g: ['srv:42', 'dec:2', 'perf:50'], rw: 'moussa+4', sms: ['a1', 'a2'], tip: 'Fais-toi oublier, {mon petit|ma petite}. Travaille bien, souris, et n’attire pas l’attention. Et surtout… ne prends pas de risques inutiles.'},
    {sc: 'c2_moussa', t: 'Le royaume de Moussa'},
    {m: 1, g: ['perf:60', 'srv:50', 'kev:40'], rw: 'moussa+4 love+3', sms: ['b1', 'b2'], tip: 'La tour ? Tu es {sûr|sûre} de vouloir savoir ? Parfois, la vérité coûte plus cher que le mensonge. Prends un bonbon.'},
    {sc: 'c2_tour', t: 'Trente-deuxième étage'}]},
  {n: 'Le camion', e: '🚚', per: 'Juin 2027 · Les quais du Rhône', bg: ['camion', 0, 'camion'], b: [
    {sc: 'c3_quais', t: '2 heures du matin'},
    {m: 1, un: ['cli'], g: ['srv:48', 'clean:76', 'dec:2'], rw: 'sami+3 jacky+3 lila+2', sms: ['c1', 'c2'], tip: 'Un camion, c’est trois fois moins de loyer et dix fois plus de courants d’air. Soigne tes avis : sur la route, c’est ta seule enseigne.'},
    {sc: 'c3_sauce', t: 'Quatorze bocaux'},
    {m: 1, un: ['fete'], g: ['srv:52', 'promo', 'dish:1'], rw: 'sami+3 jacky+3', sms: ['c3'], tip: 'La sauce… Vous l’avez presque retrouvée ? … C’est bien. C’est très bien. Ton père doit être ému.'},
    {sc: 'c3_fourriere', t: 'Une place de parking vide'}, {sc: 'c3_vesuve'},
    {m: 1, g: ['srv:56', 'note:3.7', 'cash:4500'], rw: 'sami+3 jacky+3 lila+3', tip: 'Vingt-cinq mille euros, ce n’est pas rien. Mais ne joue pas tout sur un concours. Les gens comme Baron ne perdent pas souvent.'},
    {sc: 'c3_festival', t: 'Quarante mille personnes'}]},
  {n: 'La guerre', e: '⚔️', per: 'Septembre 2027 · Quatre murs et une fenêtre', bg: ['resto'], b: [
    {sc: 'c4_local', t: 'On cherche un local'},
    {m: 1, un: ['quar'], g: ['srv:52', 'hood:44', 'clean:78'], rw: 'jacky+3 sami+3 lila+3', sms: ['d1', 'd2'], tip: 'Fais-toi aimer du quartier avant de te faire connaître de la ville. Et mange quelque chose, tu as mauvaise mine.'},
    {sc: 'c4_guerre', t: 'Le burger à un euro'},
    {m: 1, un: ['def'], g: ['srv:56', 'face:62', 'note:3.8'], rw: 'jacky+3 sami+3 daron+3', sms: ['d3'], tip: 'Lila veut fouiller les vieux comptes ? Pauvre petite. Il n’y a que de la poussière, là-dedans. Je peux m’en occuper, si tu veux.'},
    {sc: 'c4_comptes', t: 'Dix-huit ans de factures'},
    {m: 1, g: ['srv:60', 'cash:15000', 'mor:66'], rw: 'jacky+3 lila+4 daron+3', sms: ['d4'], tip: 'Tu sais, {nom}… quoi qu’il arrive, je n’ai jamais voulu que ton bien. Prends un bonbon. Il ne m’en reste plus beaucoup.'},
    {sc: 'c4_mur', t: 'Ficelle rouge'}, {sc: 'c4_paul'}]},
  {n: 'Le trône', e: '👑', per: 'Décembre 2027 · Quarante-deux pour cent', bg: ['tour', 1], b: [
    {sc: 'c5_plan', t: 'Une boîte de sablés'},
    {m: 1, hub: 1, eve: 3, g: [], sms: ['z1'], bg: ['resto', 1], tip: 'Cinq voix, il t’en faut quatre. Et n’oublie pas : une voix, ça ne s’achète pas. Ça se cuisine. À feu doux.'},
    {sc: 'c5_lumieres', t: 'La Fête des Lumières'}, {sc: 'c5_ag', t: 'Le palais de la Bourse'}, {sc: 'c5_tour', if: 'gagneag'}, {sc: 'c5_vocal', if: 'nbaron'}, {sc: 'c5_vocal', if: 'parrain'}, {sc: 'c5_table', if: '!nbaron&!parrain'}]}
];
const GAMEO = {
  simon: {who: 'daron'}, duel: {who: 'mario'}, duelb: {g: 'duel', who: 'baron'}, duelf: {g: 'duel', who: 'baron', t: 'Le dernier duel'}, duelh: {g: 'duel', who: 'hawk', t: 'Onze minutes'}, vaiss: {who: 'moussa'}, infil: {guard: 'kevin'}, master: {who: 'jacky'}, route: {who: 'sami'}, comptes: {who: 'lila'},
  grill: {who: 'jacky', sk: 78, t: 'Une seule paire de mains'}, concours: {g: 'montage', who: 'anim', sk: 60, t: 'La finale'}, rush: {g: 'boss', u: 1, who: 'jacky', t: 'Six cents steaks'}
};

// ---------- Les fins ----------
const SGENDS = {
  trone: {e: '👑', n: 'Le trône', bg: ['rue'], t: 'Deux cent douze enseignes, et un seul prénom dessus. Le tien n’y est pas. C’est toi qui l’as voulu.', h: 'Gagner le vote, garder la tour, et rester quelqu’un de bien.', h2: 'Tu as pris la tour sans perdre la tête.'},
  dany: {e: '🥪', n: 'Chez Dany', bg: ['snack'], t: 'Tu avais un empire entre les mains. Tu l’as rendu. Tu as juste gardé une table, près d’une fenêtre.', h: 'Gagner le vote… et tout rendre.', h2: 'À chaque équipe son resto. À toi, le tien.'},
  froid: {e: '🔔', n: 'On rouvre demain', bg: ['snack'], t: 'Tu as perdu le vote. Trois semaines plus tard, tu as récupéré les murs. Pour le prix d’un petit local, bien situé.', h: 'Perdre, et ne pas fermer.', h2: 'Tu as perdu la bataille. Le grill est resté allumé.'},
  nbaron: {e: '🪑', n: 'Le nouveau Baron', bg: ['tour', 1], t: 'Tu as gagné. Le fauteuil tourne. La vue est magnifique. Il n’y a personne pour la regarder avec toi.', h: 'Gagner le vote en oubliant pourquoi.', h2: 'Un petit snack, à Grenoble, a une sauce incroyable…'},
  parrain: {e: '🎩', n: 'Le Parrain', bg: ['vesuve', 1], t: 'On ne te contredit plus. On ne te tutoie plus. On ne t’invite plus le dimanche non plus.', h: 'Partager le trône avec Tonton Mario.', h2: 'Un pacte, c’est un pacte.'}
};
// personnage, condition, texte, humeur : la première ligne vraie gagne
const EPI = [
  ['daron', 'nbaron', 'Il a gardé ta chaise. Il la garde encore.', '*'], ['daron', 'parrain', 'Il a gardé ta chaise. Il la garde encore.', '*'], ['daron', 'ch>0', 'Son cardiologue lui a interdit la friture. Il a embauché son cardiologue.', '+'],
  ['jacky', 'promoto', 'Tu as retrouvé la Bonneville. Elle ne démarre toujours pas. Il la cire tous les dimanches.', '+'], ['jacky', 'accjacky&jacky<45', 'Il vient tous les jours. Il ne te parle plus. Il cuit tes steaks à la perfection. C’est ça, le pire.', '-'], ['jacky', 'jacky>59', 'Germaine, 88 ans, lui a tricoté une écharpe. Il la porte. En cuisine. En juillet.', '+'], ['jacky', 'ch>0', 'Il a dit « hm » en partant. Et le lendemain, il était là à 6 heures.', ''],
  ['sami', 'accsami&sami<50', 'Il a monté « Sami Express ». Il livre des excuses. Tu lui en as commandé une. À ton adresse.', '~'], ['sami', 'ch>0', '« Sami Express » : quarante scooters, tous prénommés. Josiane a le bureau du fond, avec la fenêtre.', '+'],
  ['lila', 'lilaav', 'Avocate. Spécialité : le vol de sauce. Maître Griffe lui a proposé une association. Elle a relu le contrat onze fois.', '+'], ['lila', 'ch>0', 'Major de promo. Elle commence toujours ses phrases par « techniquement ». Techniquement, elle a raison.', '+'],
  ['paul', 'pardon&complete', 'Il est revenu un lundi. Puis tous les autres. Sur l’ardoise, son nom est écrit à la craie. Il l’a demandé comme ça : « Au cas où. »', '+'], ['paul', 'pardon', 'Il passe devant la vitrine, le soir. Le daron laisse la lampe allumée. Ils vont y arriver.', '~'], ['paul', 'police', 'Deux ans, avec sursis. Il envoie un colis de miel à Noël. Le daron ne l’ouvre pas. Il ne le jette pas non plus.', '*'], ['paul', 'levier', 'Il a tout donné, les deux fois. Il habite à la montagne, maintenant. Il y a de nouveau des abeilles dans les ruches.', '~'],
  ['bruno', 'e_bruno2', 'Meilleur ouvrier de la Guillotière. Le titre n’existe pas. Tonton Mario a fait faire la médaille.', '+'], ['bruno', 'ch>0', 'Il serre toujours des mains trop fort. Mais maintenant, il s’excuse après.', ''],
  ['mario', 'debt<1', 'Tu ne lui dois plus rien. Il passe quand même tous les mardis. Il dit que c’est pour le volcan.', '+'], ['mario', 'ch>0', 'Il attend toujours la fin de l’année. Laquelle ? Il ne l’a jamais précisé. « Je ne suis pas pressé. »', '+'],
  ['love', 'couple&!parti&!nbaron&!parrain', 'Six tables, une carte écrite au crayon, juste à côté de chez toi. Le mur entre les deux restos a une porte. Elle ne ferme pas.', '+'], ['love', 'couple&!parti', '{L:Elle|Il} t’a {attendu|attendue} pour dîner. Trois fois. À la quatrième, {L:elle|il} avait mis une seule assiette.', '*'], ['love', 'parti', 'New York. {L:Elle|Il} t’envoie une photo tous les 14 février. Une table, près d’une fenêtre. Sans légende.', '~'], ['love', 'rompu', '{L:Elle|Il} a changé de nom de famille. Et ouvert six tables. Tu es {passé|passée} devant. Tu n’es pas {entré|entrée}.', '-'], ['love', 'ch>0', 'Vous vous écrivez, parfois. Toujours pour parler de la 7.', ''],
  ['moussa', 'dany', 'Directeur. Il fait encore les piles, le lundi, « pour le plaisir de la géométrie ».', '+'], ['moussa', 'ch>0', 'L’équivalence de son diplôme est arrivée. Par courrier. Dix-huit ans après. Il l’a mise sous un pied de table.', '+'],
  ['baron', 'bburger', 'Il vient le mercredi. Il ne finit jamais ses frites. Le daron lui demande s’il a encore faim.', '+'], ['baron', 'bplonge', 'Trois mois à la plonge. Moussa dit qu’il a progressé. « Il casse encore, mais avec respect. »', ''], ['baron', 'bvire', 'Personne ne sait où il est. Quelqu’un aurait vu un homme pleurer devant un snack fermé, à Clermont-Ferrand.', '*'], ['baron', 'ch>0', 'Il a vendu sa tour, son nom et son grand-père. Steven, le mannequin, a demandé une augmentation.', '-'],
  ['clot', 'gagneag', 'Elle dirige la tour. Elle a retrouvé la vue. Elle a décroché Steven.', '+'], ['clot', 'ch>0', 'Elle a démissionné le jour du vote. Elle tient la caisse, le samedi. Elle voit tout.', '+'],
  ['perrin', 'ch>0', '11 h 40. Sans cornichon. Avec un cornichon à côté. Tous les jours. Elle compte bien continuer.', '+'],
  ['fatou', 'ch>0', 'Elle a une table à elle, et des frites à vie. Elle prend toujours la tension du daron entre le plat et le dessert.', '+']
];
// ---------- Discuter avec les tiens ----------
// phrase, puis trois réponses : [ce que tu dis, effet, réaction]
const STALK = {
  jacky: [
    ['Le grill tire à gauche.', [['« Je le ferai régler. »', 3, 'Hm. Bien.'], ['« Et toi, ça va ? »', 5, '… Je parlais du grill.'], ['« Il a toujours tiré à gauche. »', 4, 'Voilà. Enfin quelqu’un qui suit.']]],
    ['T’as mis le tablier à l’envers.', [['Le remettre à l’endroit', 2, 'C’est mieux. C’est pas bien, mais c’est mieux.'], ['« C’est la mode. »', 1, 'Ton père disait ça, en 95. C’était déjà faux.'], ['« Montre-moi le nœud. »', 6, 'Deux tours. Et on serre. Comme ça, il tient jusqu’à la fermeture. Et après.']]],
    ['Y a un client qui a demandé un steak « bleu mais bien cuit ».', [['« Et t’as fait quoi ? »', 5, 'Je l’ai regardé. Longtemps. Il a pris une salade.'], ['« Le client est roi. »', -2, 'On a coupé la tête du dernier.'], ['« Fais-lui les deux. »', 3, 'Deux steaks. … Pas bête.']]],
    ['J’aime pas la nouvelle éponge.', [['« Je te reprends l’ancienne. »', 5, 'Elle avait du caractère, l’ancienne.'], ['« Laisse-lui une chance. »', 3, 'Une semaine. Pas plus.'], ['Rire', 2, 'Je vois pas ce qu’il y a de drôle. C’est une éponge.']]],
    ['Ton père, il sifflait, à cette heure-ci.', [['Siffler. Très mal.', 7, '… C’est encore plus faux que lui. Continue.'], ['« Il va revenir. »', 5, 'Je sais.'], ['Ne rien dire', 4, 'Hm.']]]],
  sami: [
    ['Et si on livrait par DRONE ? J’ai un cousin qui a un drone. Enfin, un cerf-volant.', [['« On teste mardi. »', 6, 'MARDI ! Je préviens le vent !'], ['« Non. »', 2, 'T’as même pas demandé la couleur.'], ['« Et s’il pleut ? »', 4, 'Alors c’est un sous-marin. Y a TOUJOURS une solution.']]],
    ['Un client m’a donné 20 euros de pourboire. Et son numéro. Et son chien.', [['« Rends le chien. »', 4, 'C’est fait. Il a pleuré. Le chien, pas le monsieur.'], ['« Garde les 20 euros. »', 3, 'Je les ai mis dans la caisse. C’est pour le grand soir.'], ['« Il est beau ? »', 5, 'Le chien ? MAGNIFIQUE.']]],
    ['J’ai rêvé qu’on était milliardaires. Jacky avait un yacht. Il faisait la tête dessus.', [['« Et toi ? »', 5, 'Moi, je livrais des burgers. Mais sur l’EAU.'], ['« Retourne bosser. »', 1, 'Oui chef. Milliardaire chef.'], ['« Et moi ? »', 5, 'T’étais là. T’es toujours là, dans mes rêves de milliardaire. C’est normal, c’est toi le milliardaire.']]],
    ['Tu crois que les frites ont peur, quand elles voient la friteuse ?', [['« Elles attendent ça toute leur vie. »', 6, '… C’est la plus belle chose qu’on m’ait dite.'], ['« T’as dormi ? »', 3, 'J’ai cligné longtemps.'], ['« Pose la question à Jacky. »', 5, 'Je l’ai fait. Il a répondu « oui ». Sans hésiter.']]],
    ['T’es pas {fatigué|fatiguée} ? Moi non plus. On est pas fatigués. On est des MACHINES. … J’ai mal aux pieds.', [['« Assieds-toi deux minutes. »', 6, 'Deux minutes. … T’es {un vrai|une vraie}, toi.'], ['« Moi aussi. »', 5, 'On échange nos chaussures ?'], ['« Les machines ont pas de pieds. »', 4, 'C’est pour ça qu’elles gagnent.']]]],
  lila: [
    ['Techniquement, on n’a pas le droit d’appeler ça « burger du chef ». On n’a pas de chef.', [['« Si. Jacky. »', 5, 'Il a dit qu’il refusait le titre. Et qu’il voulait la prime.'], ['« On dira “burger de quelqu’un”. »', 4, 'C’est légal. C’est triste, mais c’est légal.'], ['« T’as raison. »', 4, 'Note la date. On me le dit rarement.']]],
    ['J’ai classé les réclamations par ordre alphabétique. Puis par gravité. Puis par nombre de points d’exclamation.', [['« Et le gagnant ? »', 5, 'Quatorze. Pour une serviette manquante. Je l’ai encadré.'], ['« Tu devrais dormir. »', 3, 'Le sommeil est un délai de rétractation.'], ['« T’es incroyable. »', 5, '… Merci. Je rougis, mais c’est la chaleur des frites.']]],
    ['Un client m’a dit : « Souris, ça va aller. » Je lui ai cité un article de loi. J’en ai inventé la moitié.', [['« Laquelle ? »', 6, 'La bonne moitié.'], ['« Il a répondu quoi ? »', 5, 'Il a dit pardon. À la caisse. Au meuble.'], ['« Fais attention quand même. »', 1, 'C’est lui qui devrait.']]],
    ['Tu sais que tu parles tout seul, en comptant la monnaie ?', [['« C’est faux. »', 3, 'Tu l’as dit à une pièce de deux euros.'], ['« Je dis quoi ? »', 5, '« Allez, les petites. » Tu leur dis : « Allez, les petites. »'], ['« Mon père le fait aussi. »', 6, 'Je sais. J’ai jamais osé lui dire non plus.']]],
    ['J’ai fait un graphique du moral de l’équipe. Jacky est en négatif. Il a demandé à descendre encore.', [['« Montre. »', 5, 'Là, c’est toi. Tu montes. C’est la seule courbe qui monte.'], ['« Brûle-le. »', 2, 'Il existe en trois exemplaires.'], ['« Et toi, t’es où ? »', 6, '… J’ai oublié de me mettre. C’est assez révélateur, en fait.']]]],
  daron: [
    ['Tu mets trop de cœur et pas assez de sel. Avec Jacky, c’est l’inverse.', [['« C’est un compliment ? »', 5, 'Pour toi, oui. Pour le cœur, pas pour le sel.'], ['Goûter, et rajouter du sel', 4, 'Voilà. … Là, c’est trop.'], ['« Et toi ? »', 5, 'Moi, je mets de l’oignon. Comme ça, on voit rien.']]],
    ['La table 4 se dispute. J’ai mis une bougie.', [['« Bonne idée. »', 4, 'Ils se disputent encore, mais maintenant c’est joli.'], ['« Papa, c’est leurs affaires. »', 2, 'Dans mon restaurant, le bonheur, c’est mes affaires.'], ['« T’en as mis une à la 1 aussi ? »', 7, '… Tous les soirs.']]],
    ['Tu savais que ta mère chantait encore plus faux que moi ?', [['« Impossible. »', 6, 'Le chien du voisin a déménagé. Tout seul.'], ['« Raconte. »', 7, 'Elle chantait en faisant la caisse. Les gens payaient plus vite.'], ['« Elle me chantait des trucs, le soir. »', 7, 'Je sais. J’écoutais derrière la porte.']]]],
  bruno: [
    ['J’ai fait des sablés. J’en ai cassé la moitié en leur disant bonjour.', [['Manger la moitié cassée', 6, 'Ils sont meilleurs, cassés. Ils ont vécu.'], ['« Parle moins fort. »', 4, 'D’accord. (Il l’a chuchoté.)'], ['« Refais-en. »', 5, 'Demain. J’ai déjà mis le réveil. J’ai mis trois réveils.']]],
    ['Un client m’a demandé où était la sortie. J’ai cru que je lui faisais peur.', [['« Il cherchait les toilettes. »', 4, 'Ah. Il est parti très vite, pour quelqu’un qui cherche les toilettes.'], ['« Souris-lui. »', 3, 'C’est ce que j’ai fait. C’est là qu’il a demandé.'], ['« Porte-lui un dessert. »', 7, 'Il est revenu. Avec sa mère. Elle m’a appelé « mon grand ».']]]],
  moussa: [
    ['Ma grand-mère disait : le savon mousse, mais c’est l’eau qui lave.', [['« Ça veut dire quoi ? »', 4, 'Aucune idée. Mais Kévin l’a noté.'], ['« Elle a vraiment dit ça ? »', 6, 'Elle disait surtout : « Mets un pull. »'], ['Rincer en silence', 5, 'Voilà. Tu as compris. Plus que moi.']]],
    ['Trente-deux assiettes par pile. Pas trente-trois. À trente-trois, la tour réfléchit.', [['« Pourquoi trente-deux ? »', 6, 'Puissance de deux. Même la vaisselle respecte les puissances de deux.'], ['En mettre trente-trois', 2, '… Écoute. Tu l’entends réfléchir ?'], ['« Comme les étages de la tour. »', 6, 'Tu vois. Tout ce qui est trop haut finit à l’évier.']]],
    ['Kévin m’a demandé de sourire « avec les yeux ». Je lui ai demandé si les siens étaient en panne.', [['Rire', 5, 'Ris moins fort. Il va plastifier une règle.'], ['« Et il a dit quoi ? »', 5, 'Il est allé vérifier dans la glace.'], ['« Tu souris très bien, moi je trouve. »', 6, 'Avec les mains. On sourit avec les mains, en plonge.']]]],
  kevin: [
    ['Règle quatre : un plateau, deux mains. Tu tiens le tien avec une main ET une hanche.', [['« Je m’améliore. »', 4, 'Je note. Au feutre effaçable.'], ['« Et la règle cinq ? »', 5, 'Ne pas poser de questions sur la règle six.'], ['Le faire avec un doigt', 3, '… C’est très beau. C’est INTERDIT, mais c’est très beau.']]],
    ['Tu crois que le siège me remarque ? J’envoie un rapport par jour. Avec des couleurs.', [['« Ils les encadrent, sûrement. »', 6, 'Tu crois ? … TU CROIS ?!'], ['« Change de couleur. »', 4, 'Du violet. Personne n’ose le violet.'], ['« Et si tu dormais ? »', 3, 'La performance ne dort pas. Moi, si. Mais j’ai honte.']]]]
};
function sgTalk(p) {
  const L = STALK[p.st]; if (!L) return null; const st = S.story, seen = st.tk = st.tk || {}, k = p.st, i = (seen[k] || 0) % L.length; seen[k] = (seen[k] || 0) + 1; const [t, R] = L[i];
  return {e: '💬', cat: 'talk', title: first(p), text: bub(p, esc(scTx(t))), choices: R.map(([l, v, a]) => ({l: scTx(l), f: () => talkEnd(p, esc(scTx(l)), esc(scTx(a)), chips(E(p, {rel: v, mood: v > 0 ? v + 1 : -3})))}))};
}
