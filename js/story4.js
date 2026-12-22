'use strict';
// ===================== CHAPITRE 4 =====================
scAdd(String.raw`
=== c4_local
@card 4
@bg appart
[gagne] * Septembre. Le chèque de 25 000 euros ne rentre pas dans le métro. Sami l’a ramené à pied, en saluant.
[!gagne] * Septembre. Quinze mille euros sur la table 1. Personne n’ose respirer trop fort, de peur qu’ils s’envolent.
@in lila daron sami+
lila On a un budget. Un VRAI budget. J’ai pleuré sur un tableur.
daron C’est bien, un camion. Mais un camion, ça n’a pas de table 1.
* Silence. Tout le monde a compris.
sami+ ON CHERCHE UN LOCAL !
? « Rue de Marseille. Juste en face de Baron. » :: Loyer correct, étudiants, guerre totale :: jacky+6 sami+5 f:face -> face
? « Le Vieux Lyon. » :: Cher, beau, plein de monde :: daron+6 perrin+4 f:vieux -> vieux
? « La Part-Dieu. Au pied de sa tour. » :: Les bureaux, la gare, et lui au-dessus :: lila+6 f:tourloc -> tour
#face
@in jacky moi
jacky Je veux qu’il nous voie. Tous les matins.
-> argent
#vieux
@in daron+ moi
daron+ Des pavés… Ta mère voulait des pavés.
-> argent
#tour
@in lila+ moi
lila+ Quatre mille employés. Ils mangent à midi, et ils détestent leur cantine. J’ai des chiffres. Et un graphique.
#argent
@in lila moi
lila Il nous manque quarante mille euros pour les travaux.
? Une cagnotte : « Cendrillon ouvre son resto » :: fame+5 droit+2 f:cagnotte -> cagnotte
? Tonton Mario :: Dette : +40 000 € :: debt+40000 mario+6 f:mariotrav -> mario
? La banque :: Un vrai prêt, avec de vraies mensualités :: f:banque -> banque
#cagnotte
* En trois jours, 2 611 personnes donnent. Chacune aura son prénom sur le mur, et une frite offerte.
sami! Deux mille six cent onze FRITES ?! Mais QUI a fait ce calcul ?!
! cash-2600
-> nom
#mario
@in mario+ bruno moi
mario+ Quarante mille ! Tu grandis si vite… Bruno, la grande enveloppe. Non. La GRANDE.
-> nom
#banque
[gagne] * « Vous avez une coupe ? » La banquière fait un selfie avec. Prêt accordé.
[!gagne] * « Et votre garantie, c’est… un pingouin. » Trois rendez-vous, et Lila en tailleur. Prêt accordé.
#nom
@in lila~ daron
lila~ Il y a un problème. Le nom « Chez Dany »… devant la loi, il est à Baron.
daron~ Mon prénom ?
lila* Sur une enseigne de restaurant. Oui.
* Le daron ne dit rien. Il plie sa serviette en quatre. Puis en huit.
@do nomresto
[face] @do resto face
[vieux] @do resto vieux
[tourloc] @do resto tour
@bg resto nuit
* Mi-septembre. {rest}. Il reste de la peinture sur les poignées et sur Sami. On ouvre dans dix minutes.
@in jacky daron* moi
* Jacky entre le dernier, à reculons. La table 1, sur son dos. Il la pose près de la fenêtre.
daron* Un peu à gauche.
jacky- Là ?
daron* Encore un poil.
* La petite pancarte. Bien droite. Voilà.
daron* Maintenant, c’est ouvert.

=== c4_guerre
@bg resto
* Octobre. En une nuit, la ville se couvre d’affiches. « LE BURGER À UN EURO. Merci qui ? Merci Baron. »
@in sami! lila jacky-
sami! UN EURO ! C’est moins cher que le sachet de SAUCE !
lila De la vente à perte. C’est illégal. Comptez deux ans de procédure.
jacky- On n’a pas deux ans.
@fx porte
@in baron+ moi
* Il est venu en personne. Il a apporté des fleurs. En plastique.
baron+ Félicitations pour l’ouverture ! C’est charmant. On dirait presque un restaurant. On discute ?
@game duelb 50 gagne perdu
#gagne
baron- … Vous avez changé.
moi+ C’est la plonge. Ça muscle.
! fame+3 f:baronvexe
-> riposte
#perdu
baron+ Vous voyez ? Le même petit snack. Avec un plus grand loyer.
#riposte
@in jacky- lila sami
sami Bon. On fait quoi ?
? Casser le mur, ouvrir la cuisine :: « Venez voir ce qu’il y a dedans » :: droit+6 note+15 fame+4 f:vitre -> vitre
? Inviter les employés de Baron à dîner :: Ça coûte 1 500 € :: moussa+10 cash-1500 droit+3 f:invite -> invite
? Laisser Bruno « s’occuper d’eux » :: droit-10 mario+6 f:rats -> rats
#vitre
* Les gens regardent Jacky cuisiner. Jacky regarde les gens. Personne ne cligne des yeux.
* Le soir même, un journaliste demande à Baron d’ouvrir la sienne. Il répond que c’est « un secret industriel ».
-> fin
#invite
@bg resto nuit
@in moussa+ kevin! moi
* Un lundi soir, soixante polos bleus s’assoient chez toi. La plupart n’avaient jamais mangé assis.
moussa+ Trois m’ont déjà demandé si tu recrutais.
kevin! C’est BON. C’est vraiment BON ! … J’ai rien dit. J’étais jamais là.
-> fin
#rats
@in bruno moi
* Trois cents souris lâchées chez Noblesse Burger. Onze jours de fermeture. En plastique, les souris. Télécommandées.
moi … Bruno. Des souris en plastique ?
bruno~ Les vraies, elles auraient eu peur.

=== c4_comptes
@bg resto nuit
* Fin octobre. Lila a retrouvé les cartons de compta du snack. Baron les avait mis à la déchetterie.
@in lila moi
lila Dix-huit ans de factures. Si quelqu’un vous volait AVANT de vous vendre, c’est là-dedans.
@game comptes 40 ok ko
#ok
lila+ T’as l’œil. T’aurais fait une bonne avocate. Ou une très bonne voleuse.
! lila+6
-> suite
#ko
lila~ Laisse. Moi, je l’ai vue. Elle revient tout le temps. Tous. Les. Mois.
! lila+2
#suite
lila! Rucher du Vercors. 480 euros. Chaque mois. Depuis 2009.
moi … On n’a jamais vendu de miel.
lila! 480, fois douze, fois dix-huit. Plus de CENT MILLE euros. {nom}… Le snack n’a jamais perdu d’argent. Quelqu’un le buvait à la paille.
@clue miel
@fx coup
@in jacky- lila moi
jacky- Les fournisseurs, c’est moi qui les appelais. J’ai jamais appelé de rucher.
* Tout le monde regarde Jacky. Un peu trop longtemps. Jacky l’a senti.
jacky- … Je vais fumer.
moi Jacky, tu fumes pas.
jacky- Je commence.
@fx porte
@in paul+ lila moi
paul+ J’ai vu de la lumière ! J’ai apporté des croissants. Vous avez une mine affreuse. Qu’est-ce que…
* Il voit la facture. Il pose les croissants. Il s’assoit.
paul! Du miel ? Dans MES livres ? Mon Dieu… Comment ai-je pu rater ça ?
paul~ Trente-huit ans de métier. Et je n’ai rien vu. Pardonne-moi, {mon petit|ma petite}. Tiens. Prends un bonbon.
* Il a l’air encore plus triste que toi.
@item bonbon

=== c4_mur
@bg appart nuit
* Fin novembre. Lila a acheté du liège, des punaises et de la ficelle rouge. Elle ne dort plus depuis trois nuits.
@in lila! moi
lila! Ça s’appelle un faisceau d’indices. Regarde. REGARDE.
@mur
lila! Quelqu’un qui savait où était le carnet. Qui a pu entrer à l’hôpital. Qui touchait aux comptes. Et que Baron appelle « le Parrain ».
@in jacky- sami~ moi
* Ils sont tous venus. Jacky fixe ses mains. Sami fixe ses chaussures. Depuis hier, il a récupéré Josiane. Rachetée. En liquide.
[e_jacky3] lila Jacky, c’est barré. … Désolée, Jacky.
[e_jacky3] jacky- Hm.
[saitsami] lila Sami, barré aussi. Il pliait des cartons. On en reparlera, d’ailleurs.
lila! Alors ? À qui tu penses ?
? @mario « Tonton Mario. » :: f:accmario -> mario
?? !e_jacky3 :: @jacky « Jacky. » :: :: jacky-14 f:accjacky -> jacky
?? !saitsami :: @sami « Sami. » :: :: sami-14 f:accsami -> sami
?? !rompu :: @love « {love}. » :: :: love-12 f:acclove -> love
? @paul « … Monsieur Paul. » :: droit+2 f:accpaul -> paul
#mario
@bg vesuve nuit
@in mario- bruno moi-
mario- Moi. Vendre Dany. … Assieds-toi, {nom}. Je vais t’apprendre un mot d’italien.
mario Chez vous, « parrain », c’est un monsieur avec un chapeau. Chez nous, c’est autre chose.
mario C’est celui qui te tient au-dessus de l’eau, le jour de ton baptême. Pour que tu ne tombes pas.
mario Tu en as un, toi ?
-> declic
#jacky
@in jacky- moi
* Jacky se lève. Il sort une photo de son portefeuille. Une moto. Au dos : « Vendue. »
jacky- La chambre seule de ton père, à l’hôpital. La sécu la paie pas. Je l’ai payée.
@item moto
jacky- Y a que ça, dans mes enveloppes.
moi* … Jacky.
jacky- « Le Parrain ». C’est pas un truc de gangster, {petit|petite}. T’en as un. Tout le monde en a un.
-> declic
#sami
@in sami* moi
sami* MOI ? … Je plie des cartons à pizza, {nom}. La nuit. Chez Mario. Depuis JANVIER. Pour faire baisser ta dette.
sami* Il voulait pas que je te le dise. Il trouve que ça gâche son image.
sami* Et Josiane, c’est Gérard qui me l’a revendue. Cinquante euros. Il a dit qu’elle déprimait.
moi* Sami…
sami* Et d’abord, « le Parrain », « le Parrain »… C’est qui, le tien ?
-> declic
#love
@in love- moi
love- J’ai le nom. Ça suffit pour être coupable, c’est ça ?
love- Édouard choisit toujours un surnom VRAI. Il trouve ça plus drôle. S’il a écrit « le Parrain », c’est que c’est un parrain.
love … Un vrai. {nom}. C’est qui, le tien ?
-> declic
#paul
@in lila! moi*
lila! Monsieur PAUL ? Celui des bonbons ? {nom}, il a apporté des CROISSANTS.
moi* « Parrain ». C’est pas un surnom de gangster. C’est celui qui te tient au-dessus de l’eau, le jour de ton baptême.
moi* Et moi, j’ai vomi sur son nœud papillon.
! f:flair fame+2
-> preuve
#declic
@bg appart nuit
@in moi!
* Un baptême. Une photo. Un nœud papillon. Et quelqu’un qui te porte.
moi* … Non.
#preuve
@fx coup
* Le miel. L’hôpital. La clé sous les cornichons. « Il faut bien quelqu’un derrière. »
* Dans ta poche, tes doigts touchent un papier doré.
@black « Le truc de P. »

=== c4_paul
@bg compta nuit
* Le petit bureau de Monsieur Paul, 22 heures. La lumière est allumée. La porte aussi est ouverte. Il t’attendait.
@in paul~ moi-
* Au mur, des photos. Ton premier vélo. Ton bac. Tous tes anniversaires. Et une de 1989 : deux jeunes types devant un snack.
* L’un porte un tablier. L’autre, un nœud papillon.
paul~ Je me demandais quand. Assieds-toi, {mon petit|ma petite}. Je ne te propose pas de bonbon.
[flair] paul~ Tu as trouvé {tout seul|toute seule} ? … Oui. Évidemment. C’est moi qui t’ai appris à compter.
? « Pourquoi ? » :: -> recit
? « C’était toi. Au baptême. À l’hôpital. Partout. » :: -> recit
? Ne rien dire. Le regarder. :: -> recit
#recit
paul~ La sauce, on l’a inventée à deux. Un soir d’avril 89. Lui, la tomate et le piment. Moi, le miel des ruches de mon père.
paul~ « Le truc de P. » P, c’est moi. L’enseigne était dessinée : « Chez Dany et Paul ».
paul~ Et j’ai eu peur. J’ai pris un vrai métier, avec un vrai salaire. Il m’a dit : « Si un jour ça marche, on partage. »
paul- Ça a marché. Il a oublié. Et moi, j’étais trop fier pour le lui rappeler.
moi- Alors tu t’es servi.
paul* Ma part. 480 euros par mois. Je l’appelais comme ça : « ma part ». Et quand ta mère est tombée malade, quand il a emprunté… je n’ai pas arrêté.
* Il a dit ça très bas. Il ne te regarde plus.
moi- Et Baron ?
paul* Le snack coulait. À cause de moi. Baron promettait de payer la dette. Une pension pour ton père. Il m’a montré un papier.
paul* Je lis tous les papiers, {nom}. C’est mon métier. Et celui-là… j’ai voulu le croire.
paul* J’ai dit à Dany que c’était pour l’assurance.
@fx coup
* Il ouvre un tiroir. Une enveloppe. Soixante mille euros. Elle n’a jamais été ouverte.
paul* Je n’y ai pas touché. Je ne savais pas comment te la donner.
? Lui pardonner. Pas oublier. Pardonner. :: droit+8 f:pardon -> pardon
? Appeler la police :: droit+3 f:police -> police
? « Tu vas m’aider à le faire tomber. » :: droit-5 f:levier -> levier
#pardon
moi* Tu m’as appris à faire du vélo. Tu m’as appris à compter. Et tu nous as vendus. Les trois sont vrais.
moi* Garde pas l’enveloppe. Et viens pas demain. Mais viens un jour.
* Il pleure sans bruit, comme quelqu’un qui a l’habitude de ne pas déranger.
! debt-48000
* L’enveloppe va chez Tonton Mario, le soir même. Il l’a pesée dans sa main. « Ça, c’est de l’argent qui a mal dormi. »
-> daron
#police
* Il tend les poignets avant même qu’on le lui demande. L’inspecteur, gêné, lui propose plutôt un café.
paul* Tu as raison. Tu as toujours été {meilleur|meilleure} que moi en calcul.
* L’enveloppe devient une pièce à conviction. Le lendemain, c’est dans le journal, avec le nom de Baron en gros.
! fame+6
-> daron
#levier
moi- Tu as ses vrais comptes ?
paul~ … Un comptable garde toujours une copie.
moi- Alors demain, tu vas le voir. Tu souris. Tu lui offres un bonbon. Et tu m’apportes tout.
* Il hoche la tête. Tu viens d’apprendre à quelqu’un à trahir une deuxième fois. Tu n’es pas très {fier|fière}.
#daron
@bg appart nuit
@wear daron normal
@in daron moi*
* Il faut le dire au daron. Tu as préparé une phrase. Tu en as préparé onze. Il voit ta tête, et il pose la photo de 1989 sur la table 1.
daron~ C’est Paul, hein ?
moi* … Tu savais ?
daron~ Je voulais pas savoir. C’est pas pareil.
daron~ « Chez Dany et Paul. » Il m’en a reparlé, en 92. J’ai dit : « Plus tard. » Pendant trente-huit ans, j’ai dit : « Plus tard. »
[police] ! daron-8
[police] daron* … La police, {nom} ? C’était pas à la police de régler ça.
[pardon] ! daron+6
daron* Il me manque déjà, ce con.
* Tu éteins la lampe. Il reste assis dans le noir, en face de la chaise vide. Cette nuit, il en a deux.
! f:verite2
@black Et maintenant, Édouard Baron.

`);
