'use strict';
// ===================== CHAPITRE 1 =====================
scAdd(String.raw`
=== c1_rush
@card 1
@bg snack
@fx foule
* Lyon, la Guillotière. Samedi 2 janvier, 12 h 40. Chez Dany, la file va jusqu’au trottoir.
@in daron+ moi
daron+ {nom} ! {Mon grand|Ma grande} ! T’avais dit : « Je passe cinq minutes » !
moi C’était il y a trois heures, papa.
daron+ Et regarde comme t’es {beau|belle} avec un tablier !
* Le daron tient ce snack depuis 1989. Il chante faux, il brûle les oignons, et tout le quartier l’adore.
@in jacky daron
jacky- Les oignons.
daron Quoi, les oignons ?
jacky- Ils brûlent.
daron+ Ils CARAMÉLISENT, Jacky ! Nuance !
jacky- Vingt-cinq ans que tu me dis ça.
* Jacky. Vingt-cinq ans au grill. Il a souri une fois, en 2004. Il y a des témoins.
@fx slip
@in sami+ lila moi
sami+ Livré en huit minutes ! Huit ! Bon… à la mauvaise adresse. Mais en huit minutes !
lila Techniquement, t’as offert quatre menus à un cabinet dentaire.
sami+ Ils ont ADORÉ. Ils se sont brossé les dents juste après.
* Sami, ton meilleur pote depuis la maternelle. Et Lila, vingt ans, fac de droit la journée, caisse le soir.
@in perrin- moi
perrin- Jeune {homme|fille}. Il y a un problème avec mon burger.
moi Vous l’aviez demandé sans cornichon, madame Perrin.
perrin- Évidemment. Et où est mon cornichon ?
* Sans cornichon, avec un cornichon à côté. Tous les jours à 11 h 40, depuis seize ans. Ne pose pas de questions.
@in jacky- moi
jacky- Hé. {Le petit|La petite}. T’as deux mains ?
moi Oui ?
jacky- Alors viens. J’ai douze steaks et une seule paire.
@game grill 35 gr1 gr2
#gr1
jacky … Hm.
daron+ Il a dit « hm » ! Dans sa langue, c’est une déclaration d’amour !
! jacky+4 daron+2
-> apres
#gr2
jacky- Y en a un qui est tombé dans le plafond.
daron+ La première fois, moi, j’ai mis le feu à la hotte. T’as le métier dans le sang !
! daron+3
#apres
@in paul+ moi
paul+ Laisse-les dire. Tiens. Un bonbon ? Miel du Vercors. Ça répare tout.
@item bonbon
* Monsieur Paul, l’ami de toujours. Il fait les comptes du snack depuis le premier jour, à la table du fond.
* C’est lui qui te portait, à ton baptême. Tu avais vomi sur son nœud papillon. Il l’a gardé.
@in daron moi
* Un couple de touristes tire une chaise, près de la fenêtre. La table 1. Le daron traverse la salle en trois pas.
daron Ah non, désolé. Celle-là, elle est réservée.
moi* …
* Réservée à ta mère. Elle est partie il y a six ans. La petite pancarte, elle, n’a jamais bougé.
@in daron+ jacky moi
daron+ Allez ! Écoutez-moi tous ! J’en ai une nouvelle !
jacky~ Oh non.
daron+ C’est un cornichon qui entre dans une agence immobilière. L’agent lui dit : « Vous cherchez quoi, monsieur ? »
daron+ Et le cornichon, il lui répond…
daron! Il lui répond…
daron~ Il…
@fx coup
@fx shake
* La spatule tombe la première.
@black Papa ?

=== c1_hopital
@bg hopital nuit
@fx coeur
* Hôpital Édouard-Herriot, 23 h 10. Le café de la machine a un goût de parapluie.
@in fatou moi*
fatou Vous êtes la famille ? Je m’appelle Fatou. C’est moi qui veille sur votre père cette nuit.
moi* Il va…
fatou+ Il va s’en sortir. Son cœur a fait une grosse bêtise, mais on l’a rattrapé par le col.
fatou Par contre, le grill, les caisses, les oignons… c’est fini. Pour des mois. Peut-être plus.
fatou+ En se réveillant, il m’a demandé si « la 4 avait eu ses frites ».
moi La 4 a eu ses frites.
fatou+ Alors allez le lui dire. Ça compte, ces choses-là.
@in paul~ moi
paul Je suis venu dès que j’ai su. Tiens. C’est idiot, un bonbon… mais c’est tout ce que j’ai sur moi.
paul~ {nom}, il faut que je te dise. Ton père t’a caché quelque chose.
paul~ Le snack ne gagne plus rien, depuis longtemps. Il a emprunté. À quelqu’un qui ne prête pas comme une banque.
moi Combien ?
paul~ {dette}.
@fx coup
* Quarante-huit mille euros. Tu as quatre cents balles sur ton compte et une plante en plastique.
? « Je trouverai. Mais je ne vends pas le snack. » :: jacky+2 daron+4 -> suite
? « Pourquoi il ne m’a rien dit ? » :: paul+4 -> pourquoi
? « Et si on vendait, tout simplement ? » :: paul+2 -> vendre
#pourquoi
paul~ Parce qu’il est fier. Et parce que tu l’aurais aidé. C’est exactement ce qu’il voulait éviter.
-> suite
#vendre
paul Peut-être. Un jour. Mais pas ce soir. Ce soir, il te regarde.
#suite
@wear daron gown
@in daron~ moi*
daron~ {Mon grand|Ma grande}…
moi* Je suis là. Bouge pas.
daron~ La table 1… tu la laisses, hein ?
moi* Je la laisse, papa.
daron~ Et le gaz… Jacky… il oublie toujours… le gaz.
* Il cherche quelque chose sous l’oreiller. Sa main tremble. Il referme la tienne sur un petit morceau de métal.
@item cle
? « Je m’en occupe. Repose-toi. » :: daron+6
? « Hé. T’as pas fini ta blague. » :: daron+8 f:blague
? Ne rien dire. Lui tenir la main. :: daron+6
[blague] daron+ La chute… je te la dirai quand je sors. Comme ça… t’es {obligé|obligée} de m’attendre.
[!blague] daron+ Ma blague… j’ai pas fini ma blague. La chute… tu l’auras quand je sors. Promis.
* Il s’endort. Dehors, il commence à neiger sur Lyon.
@black Tu n’as jamais tenu un snack de ta vie. Tu ouvres lundi, à 11 h.

=== c1_matin
@bg snack
@wear daron normal
* Lundi. Le rideau de fer grince. Sans le daron qui chante, le snack a l’air plus petit.
@in jacky- sami lila
jacky- Bon. C’est qui, le patron, du coup ?
sami+ Ben, c’est {nom} !
jacky- Hm.
* Ce « hm »-là n’est pas une déclaration d’amour.
lila J’ai fait un tableau. Deux jours de stock, une friteuse qui tousse, et un avis Google qui parle de « traces de vie ».
lila Donc. C’est quoi le plan, chef ?
? « On est dans la merde. Et j’ai besoin de vous. » :: La vérité :: jacky+6 lila+6 f:franc -> verite
? « Tout est sous contrôle ! » :: Rien n’est sous contrôle :: sami+4 jacky-4 droit-4 -> bluff
? « Moi chef. Vous cuisine. » :: À l’ancienne :: jacky-5 sami+2 lila-3 -> chef
#verite
moi Le snack doit quarante-huit mille euros. Je ne sais même pas allumer le grill. Mais je ne ferme pas.
* Silence. La friteuse tousse, par politesse.
jacky … Le grill, c’est le bouton du bas.
* C’est la phrase la plus tendre que Jacky t’ait dite de ta vie.
-> mario
#bluff
moi Papa avait tout prévu. On a des réserves. Énormes.
lila~ J’ai vu les comptes.
moi … Ah.
jacky- Commence pas à mentir, {petit|petite}. Le mensonge, c’est comme l’huile : ça se sent sur les vêtements.
-> mario
#chef
jacky- J’ai vu passer onze stagiaires. Ils parlaient tous comme ça.
sami Et ils sont où, maintenant ?
jacky- Ailleurs.
#mario
@fx porte
* La clochette de l’entrée. Tout le monde se tait. Même la friteuse.
@in mario+ bruno moi
mario+ Buongiorno la compagnie ! Ah, cette odeur… Dany a le don. Comment va-t-il, ce pauvre ange ?
moi Vous êtes qui ?
mario+ Moi ? Un ami ! Mario. Tout le monde m’appelle Tonton. Et voici Bruno, mon neveu. Il est timide.
bruno … Bonjour.
* Bruno fait la taille d’un distributeur de boissons. Avec les épaules en plus.
mario Ton père me doit {dette}. Oh, je ne suis pas pressé ! Un an. Jusqu’au 31 décembre. Après…
mario+ … après, je prends les clés. C’est écrit. J’ai une très jolie écriture.
mario+ En attendant, trois mille par mois, pour la confiance. Tiens, prends un cannoli. On discute. J’adore discuter.
@game duel 52 gagne perdu
#gagne
mario … Tu négocies comme ta grand-mère. Un jour, elle m’a fait pleurer. Pour des artichauts.
mario+ Va pour deux mille. Et tu diras que je suis dur en affaires, s’il te plaît. J’ai une réputation.
! mario+7 f:due2
@do due 2000
-> fin1
#perdu
mario+ Trois mille, donc ! Tu vois comme c’est simple, quand on s’entend bien ?
@do due 3000
#fin1
@in bruno moi
* Mario sort. Bruno, lui, traîne une seconde. Il regarde la vitrine des desserts. Elle est vide.
bruno~ Y a plus de tarte aux pralines ?
moi … Non. Plus depuis longtemps.
bruno~ Ah.
* Il referme la porte tout doucement, pour ne pas faire sonner la clochette.
! bruno+3
@in sami! jacky- lila
sami! C’EST LE PARRAIN, CE TYPE ! Vous avez vu le chapeau ?! C’est LE PARRAIN !
lila Techniquement, c’est un pizzaïolo du quartier des États-Unis.
sami! C’est EXACTEMENT ce que dirait un parrain !
jacky- Allumez le grill. On ouvre.
@black Janvier. Tu as un an.

=== c1_sauce
@bg hopital
@wear daron gown
* Fin janvier. Le daron tient assis. Il a déjà charmé tout l’étage et rebaptisé la purée « ciment frais ».
@in daron+ moi
daron+ Alors, ma caisse ? Elle chante ?
[gok] moi+ Elle chante. Et Jacky a dit : « Presque pas mal. »
[gok] daron! « Presque pas mal » ? JACKY ? Fais encadrer !
[!gok] moi Elle… fredonne.
[!gok] daron La première année, elle fredonnait aussi. On mangeait les invendus. Ta mère appelait ça « le menu surprise ».
daron Bon. Ferme la porte. Il est temps que je te montre la Sauce.
* LA Sauce. Orange, épaisse, un peu magique. Trente-huit ans que des gens traversent la ville pour elle.
daron On n’a pas de cuisine ? On fait avec ce qu’on a.
* Il aligne des pots de compote, un yaourt et la gelée du plateau. « Ça, c’est l’oignon. Ça, le piment. Concentre-toi. »
@game simon 45 ok ko
#ok
daron* … T’as les mains de ta mère.
! daron+7
-> suite
#ko
daron+ C’est une catastrophe. J’adore. On recommencera.
! daron+3
#suite
daron Et à la fin, quand ça frémit… le truc de P.
moi Le truc de P. ? C’est quoi, « P » ? Piment ? Paprika ? Persil ?
daron+ Ah ! Même sous la torture. Dans le carnet, c’est écrit comme ça : « Et le truc de P. »
daron J’ai promis à quelqu’un, il y a longtemps. Une promesse, ça se garde au frais.
@in fatou- daron+ moi
fatou- Monsieur Dany. On ne cuisine pas avec les médicaments du voisin.
daron+ C’était le cornichon, Fatou !
fatou- C’était son anticoagulant.
* Elle range tout. Elle fait semblant d’être en colère. En sortant, elle rit dans le couloir.
@in daron moi
daron Le carnet, il est toujours dans la boîte à biscuits ?
moi Sous la caisse. La clé est sous le bocal de cornichons.
daron+ Parfait. Personne ne pensera jamais à regarder là.

=== c1_baron
@bg snack
@wear daron normal
* Début février. À 13 h, une voiture noire se gare sur le trottoir, la piste cyclable, et le moral du quartier.
@in clot baron+ moi
clot Bonjour. Monsieur Baron souhaite « vivre une expérience de proximité ». Auriez-vous une table sans taches ?
baron+ Édouard Baron. Noblesse Burger. Deux cent douze restaurants. « La noblesse du goût. » Vous avez vu l’affiche.
@in sami baron+ moi
sami Y en a une devant ma fenêtre. Ça fait trois ans que je m’endors avec votre visage.
baron+ Je vous en prie.
* Il vise la table 1. Jacky est déjà devant. Avec le couteau à pain. Baron choisit la 6.
* Il renifle le burger. Il le retourne. Il le pose sur un petit niveau à bulle. Et il croque.
@in clot baron! moi
* Il arrête de mâcher. De cligner des yeux. Presque de respirer.
baron* Cette sauce… J’avais sept ans. Il y avait de la buée sur les vitres. Je… Clotilde, notez l’heure.
clot Treize heures douze. Vous avez une larme, monsieur.
baron- C’est la climatisation.
moi On n’a pas la climatisation.
baron+ Combien ?
moi Neuf euros cinquante. Avec les frites.
baron+ Non. TOUT. Le bail, l’enseigne, la recette. Quatre-vingt-dix mille euros. Aujourd’hui.
@fx coup
* Quatre-vingt-dix mille. De quoi payer Mario, la friteuse, et dormir la nuit.
? « C’est pas à vendre. » :: jacky+6 daron+4 droit+2 -> non
? « … Laissez-moi réfléchir. » :: jacky-5 paul+3 f:hesite -> hes
? « Goûtez déjà l’addition. » :: Lui facturer 94 € :: cash+94 sami+5 lila+4 droit-2 -> note
#non
baron+ Tout est à vendre, {nom}. C’est une question de mois.
-> suite
#hes
baron+ Enfin quelqu’un de raisonnable. Clotilde, une carte. Celle qui brille.
* Dans ton dos, le couteau à pain se pose. Un peu fort.
-> suite
#note
baron Quatre-vingt-quatorze euros ?
moi+ La larme est en supplément.
clot+ … Pardon. J’ai avalé de travers.
* Un sourire. Une demi-seconde. Mais tu l’as vu.
! f:clotrit
#suite
baron Vous savez ce qui manque à mon groupe ? Une histoire. Un grand-père. Une sauce.
baron+ J’ai déjà tout le reste.
@in jacky- moi
jacky- Ce type a des dents en trop.
[hesite] jacky- Et toi, t’as hésité. Je t’ai {vu|vue}.
moi Le carnet est en sécurité, au moins.
jacky- Sous la caisse. Clé sous les cornichons. Tout le monde le sait, {petit|petite}.
* C’est vrai. Tout le monde le sait.

=== c1_fevrier
@bg snack nuit
* Le 14 février, 22 heures. Les derniers amoureux sont partis. Quelqu’un frappe à la vitre.
@in perrin moi
perrin Vous êtes fermés, je sais. Je ne viens pas manger. Je viens voir si c’est fait.
moi Si quoi est fait ?
perrin La rose, {jeune homme|jeune fille}. Il ne vous a rien dit ?
perrin Tous les 14 février, votre père pose une rose sur la table 1. Et il dîne là. En face de la chaise vide.
@fx tel
* Ton téléphone. Onze appels manqués. « Papa hôpital ».
@wear daron gown
@in daron~ moi
daron~ {nom} ? Je t’embête pas longtemps. C’est idiot. C’est pour… la table 1…
? « C’est déjà fait, papa. » :: Un tout petit mensonge :: daron+5 droit-1 f:rose -> deja
? « Reste en ligne. J’y vais. » :: daron+9 f:rose -> vais
? « Papa… elle n’est plus là. » :: daron-6 -> dur
#deja
* Tu attrapes la rose en plastique du comptoir. Madame Perrin secoue la tête. Elle sort une vraie rose de son sac.
perrin+ Je suis prévoyante.
-> dine
#vais
* Il est 22 h 10, un 14 février. Le dernier fleuriste de la Guillotière te vend la dernière rose au prix d’un scooter.
! cash-25
daron* T’es essoufflé{|e}. T’as couru ?
moi+ Un peu.
-> dine
#dur
daron~ … Je sais, {mon grand|ma grande}. Je le sais tous les matins.
daron~ C’est pas pour elle, que je la garde. C’est pour moi.
* Il raccroche doucement. Madame Perrin te met une rose dans la main. Sans un mot.
! daron+3
#dine
@wear daron normal
@bg table
* Tu poses la rose. Tu allumes la petite lampe. Et comme la chaise d’en face est vide, tu t’assois.
@in perrin moi*
perrin Elle commandait un burger sans oignon. Il en mettait toujours un peu. Exprès. Pour qu’elle revienne se plaindre.
moi* Et elle revenait ?
perrin+ Tous les jours. Pendant trente-deux ans.
! perrin+7
* Vous restez là jusqu’à minuit. Personne ne parle. C’est la meilleure soirée depuis longtemps.

=== c1_fete
@bg snack nuit
@fx foule
* Samedi 27 mars. La salle est pleine. La rue est pleine. Même l’évier est plein.
@in sami+ jacky lila+
sami+ DEUX CENTS COUVERTS ! J’ai livré un type qui habite AU-DESSUS !
[gok] lila+ Et la ligne du bas est noire. Noire ! Je vais l’imprimer et dormir avec.
[!gok] lila+ La ligne du bas est rouge clair. On est passés du rouge sang au rouge clair ! C’est beau, le rouge clair.
jacky … Pas mal.
sami! IL L’A DIT ! Il l’a DIT ! Quelqu’un a filmé ?!
@fx porte
* La clochette. Un fauteuil roulant, une couverture sur les genoux, et le pire chapeau de Lyon.
@in fatou+ daron+ moi
fatou+ Deux heures. J’ai dit DEUX heures. Et pas de friture.
daron* … C’est plein.
moi+ C’est plein, papa.
* Il regarde la salle. La table 1. La pancarte. Puis toi. Longtemps.
daron* {Mon grand|Ma grande}, je…
? « C’est ton snack. On a juste gardé la place chaude. » :: daron+8 jacky+4
? « Un discours ! Un discours ! » :: daron+5 sami+6
? « T’as vu les oignons ? Ils caramélisent. » :: daron+8 jacky+3
daron* En 1989, j’ai ouvert avec une poêle et un frigo… disons, emprunté.
daron* Je croyais que je tenais un snack. C’était une famille. C’est juste qu’on sentait la frite.
@in daron+ jacky! moi
* Jacky a quelque chose dans l’œil. « L’oignon. » Il n’y a pas d’oignon.
@in paul+ daron+ moi
paul+ Une photo ! Allez, serrez-vous ! Tous !
daron+ Paul ! Viens dedans, toi aussi !
paul Non, non. Il faut bien quelqu’un derrière. J’ai l’habitude.
@fx bip
@fx flash
* Clic. Tout le monde est dessus. Sauf celui qui la prend.
@in mario+ bruno moi
mario+ On passait dans le quartier ! Bruno a fait un gâteau. Enfin… nous l’avons acheté.
bruno- C’est moi qui l’ai fait.
mario+ Il plaisante.
* Tout le monde est venu, ce soir-là. Tout le monde a mis un tablier, tout le monde est passé par la cuisine.
* Vous avez dansé entre les tables jusqu’à 2 heures. C’était la plus belle nuit de l’année.
@black Lundi matin, ta clé ne tourne plus dans la serrure.

=== c1_vol
@bg rue pluie
@fx pluie
* Lundi 29 mars. Il pleut. Ta clé entre dans la serrure. Mais elle ne tourne pas.
@fx marteau
* Au-dessus de ta tête, un ouvrier dévisse le « D » de « Dany ».
moi! Hé ! HÉ ! Vous faites quoi ?!
@in griffe moi-
griffe Maître Griffe, pour le groupe Noblesse Burger. Vous êtes sur une propriété privée. La nôtre.
griffe Bail, enseigne, recettes : tout nous a été cédé. Pour un euro symbolique. Signé, paraphé, enregistré.
moi- C’est impossible. Qui a signé ?
griffe Le propriétaire. Monsieur Daniel {sur}.
@fx coup
@fx shake
* Papa.
? « Montrez-moi ce papier. » :: lila+3 -> papier
? Forcer la porte à l’épaule :: jacky+4 droit-3 -> force
? « Il était à l’hôpital ! » :: daron+2 -> hosto
#papier
* C’est bien sa signature. Un peu tremblée. Mais c’est la sienne.
griffe Vous pouvez contester. Comptez six ans, et le prix d’un appartement.
-> suite
#force
* L’épaule, une fois. Deux fois. La porte ne bouge pas. L’épaule, si.
griffe Je note : tentative d’effraction. C’est offert, pour cette fois.
-> suite
#hosto
griffe Il avait un stylo. C’est tout ce que la loi lui demande.
#suite
@in baron+ moi-
baron+ {nom} ! Quel dommage, cette pluie. Regardez l’enseigne ! « Noblesse Burger, depuis 1989 ». C’est beau, l’authenticité.
moi- Où est le carnet de mon père ?
baron+ Le carnet ? Ah ! Vous parlez de la « Sauce du Grand-Père ». Elle sort dans mes deux cent douze restaurants ce printemps.
baron+ L’authenticité, ça ne s’invente pas, {nom}. Ça s’achète.
* La portière claque. La voiture noire t’éclabousse. Pas exprès. C’est presque pire.
@bg rue pluie baron
* Et puis un bruit, derrière toi. Un raclement. Long. Lourd.
@in jacky- moi*
* Jacky sort par la porte de service, à reculons, sous la pluie. Sur son dos, il porte la table 1.
jacky- Eux, ils ont signé pour les murs. Pas pour ELLE.
* Il la pose sur le trottoir. Il sort la petite pancarte de sa poche. Il la remet. Bien droite.
@in sami* jacky lila*
sami* C’est pas possible. C’est pas possible… Y avait une danse, samedi…
lila- La boîte à biscuits est vide. Et la serrure n’a rien. Quelqu’un avait la clé.
lila- Quelqu’un a donné le carnet. Quelqu’un a donné le stylo à ton père.
sami* Arrête. Y a que nous, ici.
lila* Justement.
* Personne ne se regarde. Il pleut sur la table 1.
! f:trahi
@do vol
@black Quelqu’un vous a vendus. Quelqu’un de la photo.

`);
