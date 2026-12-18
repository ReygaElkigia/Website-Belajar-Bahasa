/** Teks bacaan A1–B2 bahasa Prancis, satu kalimat per baris. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
Bonjour ! Je m'appelle Budi.
Je viens d'Indonésie.
J'habite à Surabaya.
Je suis professeur.
Maintenant, j'apprends le français.
Enchanté de faire votre connaissance !`,
  lina: `
Aujourd'hui, c'est l'anniversaire de Lina.
Elle a sept ans.
Son grand frère a dix ans.
Il y a huit amis à la maison.
Ils mangent un grand gâteau.
Lina reçoit trois cadeaux.`,
  ani: `
Voici ma famille.
Mon père est médecin, et ma mère est professeure.
J'ai un grand frère et une petite sœur.
Mon frère est grand, et ma sœur est encore petite.
Nous avons un chat.
Notre chat s'appelle Mochi.
J'aime beaucoup ma famille.`,
  kafe: `
Bonjour ! Qu'est-ce que vous désirez ?
Je voudrais un café au lait, s'il vous plaît.
Chaud ou froid ?
Froid, s'il vous plaît. Vous avez des petits pains ?
Oui, nous avons des pains au chocolat et des pains au fromage.
Alors, je vais prendre un pain au fromage.
Très bien. Un instant, s'il vous plaît.
Merci !`,
  jalan: `
Excusez-moi, où est la gare, s'il vous plaît ?
La gare ? Allez tout droit jusqu'au feu.
Ensuite, tournez à droite.
C'est loin d'ici ?
Non, c'est à environ dix minutes à pied.
La gare est à côté d'une grande banque.
Merci beaucoup !
Je vous en prie. Faites attention en route !`,
  pasar: `
Tous les samedis matin, Mme Wati va au marché.
Elle achète des légumes, des fruits et du poisson.
D'après elle, les tomates sont moins chères au marché qu'au supermarché.
Mme Wati demande toujours le prix d'abord.
Si c'est trop cher, elle négocie poliment.
Le marchand de fruits est un vieil ami, alors il lui offre souvent une pomme.
Mme Wati apporte son propre sac, parce qu'elle ne veut pas utiliser de sacs en plastique.`,
  festival: `
Sinta, tu as des projets pour ce week-end ?
Pas encore. Pourquoi ?
Il y a un festival de musique à Lyon. Et si on y allait ensemble ?
Ça a l'air génial ! Mais les billets sont chers, non ?
Si on les achète avant vendredi, on a trente pour cent de réduction.
OK. On prend le train ou le bus ?
Il vaut mieux prendre le train, parce que c'est plus rapide et qu'on ne reste pas coincés dans les embouteillages.
Je suis d'accord. Je vais réserver un logement ce soir.
Super ! Alors, c'est moi qui achète les billets.`,
  surat: `
Salut Tika, comment ça va ?
Ça fait trois mois que j'habite à Lyon, et j'ai envie de te raconter tout ça.
Au début, je me sentais seule parce que je n'avais pas encore d'amis.
La langue est aussi plus difficile que je ne le pensais.
Mais maintenant, je fais partie d'un club de photo, et les membres sont très sympathiques.
À mon avis, la meilleure façon d'apprendre une langue, c'est de parler avec les gens d'ici.
Parfois, la cuisine indonésienne me manque encore, surtout les plats de ma mère.
Si tu as le temps le mois prochain, viens me voir !
Je t'emmènerai dans mes endroits préférés.
Je t'embrasse fort, Maya.`,
  nenek: `
Quand j'étais petite, notre village n'avait pas encore l'électricité.
Tous les soirs, nous étudiions à la lumière d'une lampe à pétrole.
J'allais à l'école à pied, et il me fallait une heure de marche.
Nous n'avions pas de télévision, alors nous écoutions souvent les histoires de grand-père.
Aujourd'hui, tout a changé.
Mes petits-enfants vont à l'école à moto et étudient sur un ordinateur portable.
C'est vrai que la vie est plus facile aujourd'hui, mais les gens se réunissent moins souvent.
Parfois, ces soirées tranquilles me manquent.
C'est pourquoi, tous les dimanches, j'invite toute la famille à venir manger ensemble.`,
  medsos: `
Faut-il interdire les réseaux sociaux aux adolescents de moins de seize ans ?
Selon moi, oui. Beaucoup de mes élèves manquent de sommeil parce qu'ils restent sur leur téléphone jusque tard dans la nuit.
Je comprends votre inquiétude, mais l'interdiction n'est pas la solution.
Nous utilisons aussi les réseaux sociaux pour étudier et pour communiquer avec nos amis.
Alors, que proposes-tu ?
L'école devrait plutôt apprendre aux élèves à utiliser les réseaux sociaux de manière responsable.
C'est une bonne idée, à condition que les parents surveillent aussi leurs enfants.
Vous êtes donc d'accord pour dire que l'éducation est plus importante que l'interdiction ?
Oui, même si des règles claires restent nécessaires.`,
  iklim: `
Cet été a été le plus chaud enregistré à Lyon au cours des cinquante dernières années.
Selon les experts, l'une des causes est la diminution des espaces verts dans le centre-ville.
Le béton et l'asphalte absorbent la chaleur pendant la journée, puis la restituent la nuit.
Par conséquent, la température du centre-ville peut être supérieure de plusieurs degrés à celle de la périphérie.
Pour remédier à ce problème, la municipalité prévoit de planter dix mille arbres en trois ans.
En outre, les toits des nouveaux bâtiments devront obligatoirement être couverts de végétation ou peints en blanc.
Une partie des habitants a bien accueilli ce projet, mais certains doutent de son efficacité.
Un commerçant a déclaré que les nouveaux arbres mettraient des années à pousser.
Les chercheurs s'accordent à dire que même de petites mesures peuvent être utiles si elles sont appliquées de manière régulière.
Ce n'est que dans quelques années que l'on saura si ce projet a réussi ou non.`,
  kerja: `
L'année dernière, une entreprise de logiciels à Lyon a testé la semaine de quatre jours.
Les salariés travaillaient huit heures par jour, du lundi au jeudi, sans baisse de salaire.
Au bout de six mois, les résultats ont surpris beaucoup de monde.
La productivité n'a pas baissé ; elle a même légèrement augmenté.
Le nombre de salariés en arrêt maladie a également diminué de près d'un quart.
Malgré cela, tous les salariés n'ont pas eu le sentiment d'y gagner.
Certaines équipes devaient accomplir le même travail en moins de temps, si bien qu'elles se sentaient davantage sous pression.
La direction a alors décidé que chaque équipe pourrait organiser son propre emploi du temps.
Aujourd'hui, d'autres entreprises de la ville envisagent un système similaire.
Toutefois, les experts rappellent que ce système ne convient pas à tous les types d'emplois.`,
};

export default texts;
