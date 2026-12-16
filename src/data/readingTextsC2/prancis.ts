/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
L'horloge murale de mon grand-père s'est arrêtée la nuit où il nous a quittés.
Personne dans la maison n'a osé la remonter, comme si le temps, lui aussi, méritait de se reposer un peu.
Grand-père n'était pas homme à faire de grands discours ; sa tendresse, il la confiait aux petites choses qu'il réparait sans qu'on le lui demande.
Un vélo dont la chaîne avait sauté, une chaise au pied branlant, un parapluie à l'armature brisée : tout redevenait entier entre ses mains.
Ce n'est qu'après sa disparition que j'ai compris que réparer était sa façon de dire ce que les mots lui refusaient.
Des années plus tard, j'ai apporté l'horloge à un vieil horloger, à la périphérie de Lyon.
Il a ouvert le boîtier, a souri, puis m'a dit que le mécanisme n'était pas du tout en panne : il suffisait de le remonter.
J'ai repris le chemin de la maison avec un sentiment difficile à nommer, mi-honte, mi-soulagement.
Ce soir-là, pour la première fois en dix ans, son tic-tac a de nouveau empli le salon.
Il est des chagrins, semble-t-il, qui n'attendent pas d'être guéris, mais seulement qu'on leur permette de se remettre en marche.`,
  algoritma: `
Chaque matin, des millions de personnes ouvrent leur téléphone et se voient proposer des actualités, des chansons et des produits prétendument choisis pour elles.
Ce confort est si fluide que nous nous demandons rarement qui choisit réellement.
Les algorithmes de recommandation ne contraignent pas ; ils se contentent de suggérer, de répéter et d'attendre patiemment.
C'est justement parce qu'ils ne contraignent pas que leur influence est difficile à percevoir, et plus encore à contrer.
Leurs défenseurs font valoir que les algorithmes ne font que refléter les goûts que nous avons déjà.
Cet argument n'est pas dénué de fondement, mais il néglige un point : le goût n'est pas un objet figé, c'est quelque chose qui ne cesse d'être façonné.
Ce qu'on nous montre sans relâche finit peu à peu par devenir ce que nous croyons désirer.
Cela ne signifie pas que le libre arbitre ait disparu, mais sa marge de manœuvre est sans doute plus étroite que nous ne le pensons.
La solution n'est pas de rejeter la technologie, mais d'exiger la transparence sur son fonctionnement.
Car la liberté de choisir ne vaut presque rien si nous ignorons qui a dressé la liste des choix.`,
  pidato: `
Mesdames et Messieurs les Ministres, Mesdames et Messieurs les Ambassadeurs, Mesdames et Messieurs.
C'est pour moi un grand honneur d'ouvrir cette conférence internationale sur la sécurité alimentaire.
Permettez-moi tout d'abord de remercier le comité d'organisation, qui a travaillé sans relâche pendant des mois.
Mesdames et Messieurs, les défis auxquels nous sommes confrontés ne connaissent pas de frontières.
Une mauvaise récolte dans une partie du monde peut faire grimper le prix du pain à l'autre bout de la planète en l'espace de quelques semaines.
C'est pourquoi aucun pays ne peut, à lui seul, résoudre ce problème.
Nous ne sommes pas venus ici pour nous rejeter mutuellement la faute, mais pour trouver un terrain d'entente.
J'espère que cette conférence ne se réduira pas à une succession de beaux discours, mais qu'elle débouchera sur des engagements concrets et mesurables.
L'histoire ne retiendra pas ce que nous aurons dit dans cette salle, mais ce que nous aurons fait après l'avoir quittée.
Je déclare donc officiellement ouverte cette conférence.`,
  seminar: `
La municipalité prévoit de démolir l'ancienne halle du marché pour la remplacer par un centre commercial moderne. Qu'en pensez-vous, Madame, Monsieur ?
Pour être franche, ce bâtiment n'est plus sûr : le toit fuit et la structure est fissurée en de nombreux endroits.
Je ne le conteste pas, mais un bâtiment en mauvais état n'est pas une raison pour effacer la mémoire d'une ville.
Avec tout le respect que je vous dois, la mémoire n'a jamais retenu un toit qui s'effondre.
Certes non. C'est précisément pour cela que je propose une restauration, et non un abandon.
La restauration ne coûte-t-elle pas bien plus cher qu'une construction neuve ?
Le plus souvent, si, bien que les coûts à long terme soient souvent moins élevés qu'on ne l'imagine.
D'ailleurs, des centres commerciaux comme celui-là, il y en a partout, alors que cette halle est unique.
Soit, je reconnais que la restauration mérite d'être envisagée, à condition que le bâtiment reste un marché vivant et ne devienne pas un simple musée.
Dans ce cas, il semble que nous soyons d'accord : ce qui est en jeu, ce n'est pas seulement un bâtiment, mais aussi l'âme de cette ville.`,
};

export default texts;
