import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DELF B1: soal per jenis latihan di empat épreuve resmi, bertahap dari
 * Dasar (dokumen pendek, satu gagasan) ke Menengah (beberapa informasi dan
 * pendapat) dan Mahir (dokumen lebih panjang, pendapat bernuansa, pengecoh yang
 * hanya cocok sebagian). Semua soal, rekaman, dan dokumen ditulis tim Tutur
 * meniru jenis latihan resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

// ---------- Nama jenis latihan ----------

const O_DOC = "Documents courts (annonces, messages)";
const O_RAD = "Interview ou émission de radio";
const O_CONV = "Conversation";
const E_SEL = "Sélectionner un document";
const E_ART = "Lire un article";
const E_ARG = "Lire un texte argumentatif";
const W_ESS = "Essai argumenté / article / lettre";
const S1 = "Entretien dirigé";
const S2 = "Exercice en interaction";
const S3 = "Expression d'un point de vue";

// ---------- Pembuat soal ----------

/** Satu rekaman atau dokumen untuk satu sampai empat soal pilihan ganda (opsi pertama benar). */
const doc =
  (task: string, key: "audio" | "passage") =>
  (level: Lv, text: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, [key]: text, prompt: q, opts, explain }));

const oDoc = doc(O_DOC, "audio");
const oRad = doc(O_RAD, "audio");
const oConv = doc(O_CONV, "audio");
const eArt = doc(E_ART, "passage");
const eArg = doc(E_ARG, "passage");

/** Memilih dokumen A–D yang paling sesuai kebutuhan seseorang: urutan opsi tetap, kunci eksplisit. */
const DOCS = ["Document A", "Document B", "Document C", "Document D"];
const pickDoc = (level: Lv, passage: string, prompt: string, answer: number, explain: string): Question => ({
  type: "mc",
  task: E_SEL,
  level,
  passage,
  prompt,
  options: DOCS,
  answer,
  explain,
});

const write = (level: Lv, prompt: string, checklist: string[], model: string, passage?: string): Question => ({
  type: "write",
  task: W_ESS,
  level,
  prompt: `${prompt} Écrivez 160 mots minimum.`,
  ...(passage ? { passage } : {}),
  minWords: 160,
  minutes: 45,
  checklist: [...checklist, "Minimal 160 kata."],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string, passage?: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  ...(passage ? { passage } : {}),
  // Entretien dirigé tanpa persiapan; interaksi diberi waktu membaca situasi; point de vue dengan persiapan.
  ...(task === S1 ? {} : { prepSeconds: task === S2 ? 60 : 300 }),
  speakSeconds: task === S1 ? 150 : task === S2 ? 210 : 300,
  checklist,
  model,
});

// ================================================================
// Compréhension de l'oral
// ================================================================

const documents: Question[] = [
  // Dasar
  ...oDoc(1, "Mesdames et messieurs, le musée fermera ses portes dans vingt minutes. Nous vous prions de vous diriger vers la sortie. La boutique, elle, reste ouverte jusqu'à dix-neuf heures. Merci de votre visite.", [
    {
      q: "Qu'est-ce qui reste ouvert après la fermeture du musée ?",
      opts: ["La boutique", "Les salles d'exposition", "La cafétéria"],
      explain: "« La boutique, elle, reste ouverte jusqu'à dix-neuf heures » : toko museum tetap buka. Kafetaria tidak disebut.",
    },
  ]),
  ...oDoc(1, "Bonjour, c'est Mélanie, ta voisine du troisième. Je pars en week-end demain matin et j'attends un colis. Est-ce que tu pourrais le récupérer pour moi si le livreur passe ? Je te rendrai service à mon tour. Merci d'avance !", [
    {
      q: "Que demande Mélanie ?",
      opts: ["De récupérer un colis pour elle", "D'arroser ses plantes pendant le week-end", "De partir en week-end avec elle"],
      explain: "« Est-ce que tu pourrais le récupérer pour moi » : ia minta tetangganya menerima paket (colis) untuknya.",
    },
  ]),
  ...oDoc(1, "Chers voyageurs, en raison d'un mouvement social, le train de huit heures douze à destination d'Amiens est supprimé. Nous vous invitons à prendre le train suivant, à neuf heures douze, voie trois.", [
    {
      q: "Que doivent faire les voyageurs pour Amiens ?",
      opts: ["Prendre le train de 9 h 12", "Prendre un car de remplacement", "Attendre le train de 8 h 12 sur le quai"],
      explain: "Kereta 08.12 « supprimé » (dibatalkan karena mogok); penumpang diminta naik kereta berikutnya pukul 09.12.",
    },
  ]),
  // Menengah
  ...oDoc(
    2,
    "Bonjour madame Rossi, ici Claire Dumas, du service des ressources humaines de la société Vitalis. Nous avons bien reçu votre candidature pour le poste d'assistante commerciale et nous aimerions vous rencontrer. Seriez-vous disponible jeudi prochain à quatorze heures ? L'entretien durera environ une heure. Merci de confirmer votre venue par courriel avant mardi. Et pensez à apporter une copie de vos diplômes le jour de l'entretien. Bonne journée.",
    [
      {
        q: "Pourquoi Claire Dumas appelle-t-elle madame Rossi ?",
        opts: ["Pour lui proposer un entretien d'embauche", "Pour lui dire que le poste est déjà pris", "Pour lui demander d'envoyer une nouvelle candidature"],
        explain: "Lamarannya sudah diterima dan « nous aimerions vous rencontrer » : ia diundang wawancara kerja.",
      },
      {
        q: "Que doit faire madame Rossi avant mardi ?",
        opts: ["Confirmer sa venue par courriel", "Apporter une copie de ses diplômes", "Téléphoner au service des ressources humaines"],
        explain: "« Merci de confirmer votre venue par courriel avant mardi. » Salinan ijazah dibawa saat wawancara (hari Kamis), bukan sebelum Selasa.",
      },
    ],
  ),
  ...oDoc(
    2,
    "Information aux usagers de la piscine municipale. À partir du lundi trois mars, le bassin extérieur sera fermé pour travaux pendant deux mois. Le bassin intérieur reste accessible aux horaires habituels. En revanche, les cours d'aquagym du mardi soir sont déplacés au samedi matin. Les abonnements seront prolongés de deux mois, sans frais.",
    [
      {
        q: "Qu'est-ce qui change pour les cours d'aquagym ?",
        opts: ["Ils ont lieu le samedi matin.", "Ils sont annulés pendant deux mois.", "Ils ont lieu dans le bassin extérieur."],
        explain: "« Les cours d'aquagym du mardi soir sont déplacés au samedi matin » : dipindah, bukan dibatalkan. Kolam luar justru ditutup.",
      },
    ],
  ),
  // Mahir
  ...oDoc(
    3,
    "Salut Karim, c'est Juliette. Je t'appelle pour la randonnée de samedi dans le Vercors. La météo annonce des orages l'après-midi, alors je propose qu'on parte plus tôt, vers six heures au lieu de huit heures, pour être redescendus avant midi. Si ça ne te convient pas, on peut aussi la reporter à dimanche, mais dans ce cas Thomas ne pourra pas venir. Ah, et n'oublie pas que c'est toi qui apportes la carte. Moi, je m'occupe du pique-nique. Dis-moi ce que tu préfères avant ce soir.",
    [
      {
        q: "Pourquoi Juliette propose-t-elle de partir plus tôt ?",
        opts: ["Des orages sont prévus l'après-midi.", "Thomas doit rentrer avant midi.", "Le pique-nique n'est pas encore prêt."],
        explain: "« La météo annonce des orages l'après-midi » : mereka ingin sudah turun gunung sebelum siang.",
      },
      {
        q: "Si la randonnée a lieu dimanche, …",
        opts: ["Thomas ne pourra pas venir.", "il n'y aura pas d'orage.", "Karim devra préparer le pique-nique."],
        explain: "« On peut aussi la reporter à dimanche, mais dans ce cas Thomas ne pourra pas venir. » Piknik tetap urusan Juliette.",
      },
    ],
  ),
  ...oDoc(
    3,
    "Mesdames et messieurs, suite à une panne de signalisation, le trafic est fortement perturbé sur la ligne B du RER entre la gare du Nord et l'aéroport. Les voyageurs à destination de l'aéroport Charles-de-Gaulle sont invités à emprunter les bus spéciaux mis en place au départ de la gare du Nord. Les titres de transport habituels sont acceptés dans ces bus. Le retour à la normale est prévu en fin de matinée.",
    [
      {
        q: "Qu'est-ce qui est vrai ?",
        opts: ["Les voyageurs peuvent utiliser leur ticket habituel dans les bus.", "Il faut acheter un billet spécial pour les bus.", "La ligne B est fermée toute la journée."],
        explain: "« Les titres de transport habituels sont acceptés dans ces bus. » Gangguan diperkirakan selesai menjelang siang (en fin de matinée).",
      },
    ],
  ),
  // Tambahan · Dasar
  ...oDoc(1, "Bonjour, vous êtes bien à la pharmacie Lemoine. La pharmacie sera exceptionnellement fermée ce lundi pour inventaire. En cas d'urgence, adressez-vous à la pharmacie du Marché, 12 rue Victor-Hugo, ouverte de huit heures à vingt heures. Nous vous retrouverons mardi aux horaires habituels.", [
    {
      q: "Où faut-il aller lundi pour acheter un médicament ?",
      opts: ["À la pharmacie du Marché", "À la pharmacie Lemoine", "Aux urgences de l'hôpital"],
      explain: "Apotek Lemoine tutup hari Senin untuk inventaris; untuk keperluan mendesak, pembeli diarahkan ke « la pharmacie du Marché ». Rumah sakit tidak disebut.",
    },
  ]),
  ...oDoc(1, "Bonjour à tous, c'est Anne, la secrétaire de l'école de langues. Petite information pour le cours de conversation de jeudi soir : il aura lieu à la même heure, mais dans la salle douze, au deuxième étage, parce que la salle huit est en travaux. Le professeur reste le même. À jeudi !", [
    {
      q: "Qu'est-ce qui change pour le cours de jeudi ?",
      opts: ["La salle", "L'heure du cours", "Le professeur"],
      explain: "« À la même heure, mais dans la salle douze » dan « le professeur reste le même » : hanya ruangannya yang berubah.",
    },
  ]),
  // Tambahan · Menengah
  ...oDoc(
    2,
    "Bonjour monsieur Petit, ici le garage Martin. Nous avons trouvé l'origine du bruit de votre voiture : ce sont les freins arrière qu'il faut changer. Malheureusement, nous n'avons pas la pièce en stock. Nous l'avons commandée, elle arrivera mercredi, donc votre voiture sera prête jeudi en fin de journée, et non mercredi comme prévu. Le devis est de trois cent vingt euros. Si vous avez besoin d'un véhicule d'ici là, nous pouvons vous prêter une petite voiture gratuitement. Rappelez-nous pour nous dire si vous acceptez le devis.",
    [
      {
        q: "Pourquoi la voiture ne sera-t-elle pas prête mercredi ?",
        opts: ["Le garage attend une pièce commandée.", "Le garagiste est absent mercredi.", "Monsieur Petit n'a pas encore payé."],
        explain: "Suku cadang rem « pas en stock » dan baru tiba hari Rabu, jadi mobil baru siap Kamis sore.",
      },
      {
        q: "Que propose le garage à monsieur Petit ?",
        opts: ["De lui prêter une voiture gratuitement", "De lui faire une réduction sur les freins", "De lui rapporter sa voiture à domicile"],
        explain: "« Nous pouvons vous prêter une petite voiture gratuitement. » Harga tetap 320 euro; tidak ada potongan.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oDoc(
    3,
    "Information aux passagers du ferry à destination d'Ajaccio. En raison d'un vent violent, le départ prévu à vingt heures est reporté à demain matin, sept heures. Les passagers voyageant avec un véhicule sont priés de le laisser dans la file d'embarquement. Les passagers qui avaient réservé une cabine pourront dormir à bord dès vingt-deux heures. Pour les autres, des bons de repas sont disponibles au guichet, sur présentation du billet. Les passagers qui souhaitent annuler leur voyage seront remboursés.",
    [
      {
        q: "Qu'est-ce qui est vrai ?",
        opts: ["Les passagers avec une cabine peuvent passer la nuit sur le bateau.", "Tous les passagers peuvent dormir à bord dès vingt-deux heures.", "Les bons de repas sont réservés aux passagers avec une cabine."],
        explain: "Hanya yang memesan kabin boleh tidur di kapal mulai pukul 22.00. Voucher makan untuk « les autres », yaitu penumpang tanpa kabin.",
      },
    ],
  ),
];

const radio: Question[] = [
  // Dasar
  ...oRad(
    1,
    "Bonjour à tous. Aujourd'hui, dans notre rubrique bons plans, on parle des boîtes à livres. Ce sont de petites armoires installées dans la rue, souvent près d'un parc ou d'une école. Le principe est simple. Vous prenez un livre gratuitement, et quand vous l'avez fini, vous le rapportez ou vous en déposez un autre. Il y en a déjà plus de cinquante dans notre ville, et la mairie veut en installer vingt de plus l'année prochaine.",
    [
      {
        q: "Comment fonctionnent les boîtes à livres ?",
        opts: ["On prend un livre gratuitement et on en rapporte un.", "On achète des livres d'occasion à petit prix.", "On emprunte des livres avec une carte de bibliothèque."],
        explain: "« Vous prenez un livre gratuitement » lalu mengembalikannya atau menaruh buku lain. Tidak ada jual beli atau kartu.",
      },
      {
        q: "Que veut faire la mairie ?",
        opts: ["Installer vingt nouvelles boîtes", "Installer cinquante nouvelles boîtes", "Fermer les boîtes près des écoles"],
        explain: "Sudah ada lebih dari lima puluh; mairie ingin menambah « vingt de plus » (dua puluh lagi).",
      },
    ],
  ),
  ...oRad(1, "Homme: Sandrine, vous êtes boulangère et vous avez décidé de livrer le pain à vélo. Pourquoi ? Femme: Parce que beaucoup de personnes âgées du quartier ne peuvent plus se déplacer facilement. Avec mon vélo, je passe chez elles tous les matins avant huit heures. Et en plus, ça ne pollue pas !", [
    {
      q: "Pour qui Sandrine livre-t-elle le pain ?",
      opts: ["Pour les personnes âgées du quartier", "Pour les écoles du quartier", "Pour les restaurants du centre-ville"],
      explain: "« Beaucoup de personnes âgées du quartier ne peuvent plus se déplacer » : roti diantar untuk lansia.",
    },
  ]),
  // Menengah
  ...oRad(
    2,
    "Homme: Lucie, vous avez vingt-deux ans et vous revenez d'une année de césure au Québec. Qu'est-ce qui vous a poussée à partir ? Femme: J'étais en master de droit et je ne savais plus vraiment si je voulais devenir avocate. J'avais besoin de prendre du recul. Homme: Et qu'avez-vous fait là-bas ? Femme: J'ai d'abord travaillé six mois dans une ferme biologique, puis j'ai été bénévole dans une association qui aide les nouveaux immigrants à trouver un logement. C'est là que j'ai compris que j'aimais le contact avec les gens. Homme: Et maintenant ? Femme: Je reprends mes études, mais je vais me spécialiser dans le droit des étrangers. Mes parents avaient peur que je perde une année. Finalement, je crois que j'en ai gagné une.",
    [
      {
        q: "Pourquoi Lucie est-elle partie au Québec ?",
        opts: ["Elle doutait de son choix professionnel.", "Elle avait raté ses examens de droit.", "Elle voulait apprendre l'anglais."],
        explain: "« Je ne savais plus vraiment si je voulais devenir avocate » : ia ragu dengan pilihan kariernya.",
      },
      {
        q: "Qu'est-ce que son expérience dans l'association lui a appris ?",
        opts: ["Elle aime le contact avec les gens.", "Elle préfère travailler à la campagne.", "Elle veut devenir agricultrice."],
        explain: "« C'est là que j'ai compris que j'aimais le contact avec les gens. » Pertanian hanya pengalaman pertamanya.",
      },
      {
        q: "Qu'est-ce que Lucie a décidé ?",
        opts: ["Reprendre ses études en droit des étrangers", "Abandonner le droit pour travailler dans une association", "Rester au Québec pour travailler dans une ferme"],
        explain: "« Je reprends mes études, mais je vais me spécialiser dans le droit des étrangers. »",
      },
    ],
  ),
  // Mahir
  ...oRad(
    3,
    "Homme: Selon une enquête récente, un adolescent sur trois dort moins de sept heures par nuit. Docteure Lambert, est-ce vraiment inquiétant ? Femme: Oui, parce qu'à cet âge, on a besoin de huit à dix heures de sommeil. Le manque de sommeil a des effets sur la concentration, sur l'humeur et même sur l'appétit. Homme: On accuse souvent les écrans. C'est justifié ? Femme: En partie seulement. La lumière des écrans retarde l'endormissement, c'est vrai. Mais à l'adolescence, l'horloge biologique change naturellement. Les jeunes ont sommeil plus tard le soir, ce n'est pas de la paresse. Le problème, c'est que les cours commencent tôt. Homme: Que conseillez-vous aux parents ? Femme: Plutôt que de confisquer le téléphone, je leur conseille de fixer ensemble une heure où tous les écrans de la maison s'éteignent, y compris ceux des parents. L'exemple compte beaucoup plus que les règles.",
    [
      {
        q: "Selon la docteure, de combien d'heures de sommeil un adolescent a-t-il besoin ?",
        opts: ["De huit à dix heures", "De six à sept heures", "De dix à douze heures"],
        explain: "« À cet âge, on a besoin de huit à dix heures de sommeil. » Tujuh jam adalah angka dari survei.",
      },
      {
        q: "Que pense la docteure des écrans ?",
        opts: ["Ils sont une cause parmi d'autres.", "Ils sont la seule cause du manque de sommeil.", "Ils n'ont aucun effet sur le sommeil."],
        explain: "« En partie seulement » : layar memang menunda tidur, tetapi jam biologis remaja juga berubah secara alami.",
      },
      {
        q: "Que conseille-t-elle aux parents ?",
        opts: ["Éteindre tous les écrans de la maison à une heure fixée ensemble", "Confisquer le téléphone de leur enfant le soir", "Demander à l'école de commencer les cours plus tard"],
        explain: "« Plutôt que de confisquer le téléphone » ia menyarankan jam mati layar untuk semua orang, termasuk orang tua.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...oRad(
    1,
    "Femme: Aujourd'hui, nous sommes dans une épicerie un peu particulière : ici, il n'y a aucun emballage. Homme: Exactement. Les clients viennent avec leurs propres bocaux, leurs boîtes ou leurs sacs en tissu. Ils pèsent le récipient vide, puis ils le remplissent de pâtes, de riz, de café ou de lessive. Femme: Et ceux qui oublient leurs bocaux ? Homme: On en vend à l'entrée, et on prête aussi des sacs en papier. Femme: C'est plus cher qu'au supermarché ? Homme: Pas forcément. Comme on achète seulement la quantité dont on a besoin, on jette moins, et au final, beaucoup de clients dépensent moins.",
    [
      {
        q: "Que doivent apporter les clients ?",
        opts: ["Leurs propres récipients", "Des sacs en plastique", "Leur carte de fidélité"],
        explain: "Pembeli datang « avec leurs propres bocaux, leurs boîtes ou leurs sacs en tissu » : wadah milik sendiri.",
      },
      {
        q: "Selon l'épicier, pourquoi beaucoup de clients dépensent-ils moins ?",
        opts: ["Ils achètent seulement la quantité nécessaire.", "Les produits sont en promotion toute l'année.", "Les bocaux sont offerts à l'entrée."],
        explain: "« On achète seulement la quantité dont on a besoin, on jette moins. » Toples dijual di pintu masuk, bukan dibagikan gratis.",
      },
    ],
  ),
  // Tambahan · Menengah
  ...oRad(
    2,
    "Homme: Inès, vous êtes comptable dans une banque, et vous êtes aussi sapeur-pompier volontaire. Comment est-ce que ça a commencé ? Femme: Il y a cinq ans, mon voisin a fait un malaise dans l'escalier. Je ne savais pas quoi faire, et j'ai attendu les secours sans pouvoir l'aider. Je me suis promis que ça ne m'arriverait plus. Homme: Et comment faites-vous avec votre travail ? Femme: Ma banque a signé une convention avec les pompiers. Quand je suis de garde et qu'il y a une urgence, je peux quitter mon bureau, et je rattrape mes heures plus tard. Le reste du temps, je fais surtout des gardes la nuit et le week-end. Homme: Qu'est-ce que cette expérience vous apporte ? Femme: Beaucoup de confiance en moi. Et au bureau, maintenant, c'est moi qu'on appelle quand quelqu'un se blesse !",
    [
      {
        q: "Pourquoi Inès est-elle devenue pompier volontaire ?",
        opts: ["Elle n'avait pas su aider un voisin malade.", "Son père était lui aussi pompier.", "Elle voulait quitter son métier de comptable."],
        explain: "Tetangganya pingsan dan ia « ne savait pas quoi faire » ; ia berjanji hal itu tidak terulang. Ia tetap bekerja sebagai akuntan.",
      },
      {
        q: "Comment concilie-t-elle son travail et son engagement ?",
        opts: ["Son employeur la laisse partir en cas d'urgence.", "Elle travaille à mi-temps à la banque.", "Elle intervient seulement pendant ses vacances."],
        explain: "Banknya punya kesepakatan dengan pemadam kebakaran: saat ada keadaan darurat ia boleh meninggalkan kantor dan mengganti jamnya nanti.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oRad(
    3,
    "Femme: Des millions de personnes apprennent une langue avec une application sur leur téléphone. Monsieur Faure, vous êtes professeur de langues. Est-ce efficace ? Homme: Ça dépend de ce qu'on en attend. Pour mémoriser du vocabulaire, c'est excellent : quelques minutes par jour, des répétitions régulières, c'est exactement ce dont la mémoire a besoin. Le problème, c'est l'oral. On apprend à reconnaître des phrases, pas à en construire soi-même face à quelqu'un qui parle vite. Femme: Vous déconseillez donc ces applications ? Homme: Pas du tout. Je dis qu'elles sont un bon complément, mais qu'il faut aussi parler, même mal, avec de vraies personnes, par exemple dans un échange linguistique. Et attention aux récompenses quand on joue tous les jours : certains finissent par choisir l'exercice le plus facile, juste pour ne pas perdre leur série.",
    [
      {
        q: "Quelle est l'opinion du professeur sur ces applications ?",
        opts: ["Elles aident à retenir le vocabulaire, mais ne suffisent pas pour parler.", "Elles sont inutiles et il vaut mieux les éviter.", "Elles remplacent très bien un cours avec un professeur."],
        explain: "Untuk kosakata « c'est excellent », tetapi untuk berbicara kurang; ia menyebutnya « un bon complément », bukan pengganti, dan tidak melarangnya (« Pas du tout »).",
      },
    ],
  ),
];

const conversation: Question[] = [
  // Dasar
  ...oConv(1, "Femme: Tu as l'air fatigué. Ça va ? Homme: Pas vraiment. Mes voisins ont fait la fête jusqu'à trois heures du matin. Femme: Encore ? Tu devrais aller leur parler. Homme: Oui, je vais y aller ce soir.", [
    {
      q: "Pourquoi l'homme est-il fatigué ?",
      opts: ["Ses voisins ont fait du bruit pendant la nuit.", "Il est allé à une fête jusqu'à trois heures.", "Il a beaucoup travaillé hier soir."],
      explain: "Yang berpesta adalah tetangganya (« mes voisins ont fait la fête »), bukan dia sendiri.",
    },
  ]),
  ...oConv(1, "Homme: Tu viens avec nous au restaurant vietnamien vendredi ? Femme: J'aimerais bien, mais je fais attention à mes dépenses ce mois-ci. Homme: Ne t'inquiète pas, ce n'est pas cher, les plats coûtent dix euros. Femme: Bon, dans ce cas, je viens !", [
    {
      q: "Pourquoi la femme hésitait-elle ?",
      opts: ["Elle voulait économiser de l'argent.", "Elle n'aime pas la cuisine vietnamienne.", "Elle travaille vendredi soir."],
      explain: "« Je fais attention à mes dépenses » : ia sedang berhemat.",
    },
  ]),
  ...oConv(1, "Femme: Bonjour, je voudrais m'inscrire au club de théâtre. Homme: Très bien. Vous avez déjà fait du théâtre ? Femme: Non, jamais, mais j'en ai toujours eu envie. Homme: Pas de problème, nous avons un groupe pour débutants le mercredi soir.", [
    {
      q: "Qu'est-ce qu'on apprend sur la femme ?",
      opts: ["Elle n'a jamais fait de théâtre.", "Elle a déjà joué dans une pièce.", "Elle préfère les cours du week-end."],
      explain: "« Non, jamais, mais j'en ai toujours eu envie » : belum pernah, tetapi selalu ingin.",
    },
  ]),
  // Menengah
  ...oConv(
    2,
    "Homme: Alors, tu as pris ta décision pour le poste à Lyon ? Femme: Pas encore. Le salaire est bien meilleur, et le travail m'intéresse vraiment. Homme: Mais ? Femme: Mais il faudrait que je quitte Nantes, et mon compagnon vient de trouver un emploi ici. Homme: Et le télétravail, c'est possible ? Femme: Deux jours par semaine seulement. Je devrais donc faire le trajet trois fois par semaine, c'est épuisant. Homme: Tu pourrais demander à faire un essai de quelques mois ? Femme: C'est une bonne idée, je vais leur en parler.",
    [
      {
        q: "Qu'est-ce qui attire la femme dans ce poste ?",
        opts: ["Le salaire et l'intérêt du travail", "La possibilité de télétravailler tous les jours", "La vie à Lyon"],
        explain: "« Le salaire est bien meilleur, et le travail m'intéresse vraiment. » Kerja jarak jauh hanya dua hari.",
      },
      {
        q: "Que lui conseille l'homme ?",
        opts: ["Demander une période d'essai de quelques mois", "Refuser le poste", "Déménager à Lyon avec son compagnon"],
        explain: "« Tu pourrais demander à faire un essai de quelques mois ? » : ia menyarankan masa percobaan.",
      },
    ],
  ),
  ...oConv(
    2,
    "Femme: Bonjour, j'ai commandé un canapé chez vous il y a trois semaines. On m'avait promis une livraison sous dix jours, et je n'ai toujours rien reçu. Homme: Je suis désolé, madame. Il y a eu un problème chez notre fournisseur. Votre canapé arrivera lundi prochain. Femme: Lundi ? Mais je travaille ! Homme: Nous pouvons livrer samedi matin, si vous préférez, et nous vous offrons les frais de livraison pour le retard. Femme: Bon, samedi, ça me va.",
    [
      {
        q: "Que propose le vendeur pour s'excuser du retard ?",
        opts: ["Il offre les frais de livraison.", "Il rembourse le canapé.", "Il fait une réduction sur un autre meuble."],
        explain: "« Nous vous offrons les frais de livraison pour le retard » : ongkos kirim digratiskan.",
      },
    ],
  ),
  // Mahir
  ...oConv(
    3,
    "Femme: J'ai vu une annonce du refuge, ils cherchent des familles pour adopter des chiens. Ça te dirait ? Homme: Un chien ? Dans notre appartement de quarante mètres carrés ? Je ne suis pas sûr que ce soit une bonne idée. Femme: Il y a des petits chiens, tu sais. Et puis, ça nous obligerait à sortir, à marcher tous les jours. Homme: C'est vrai, mais on travaille tous les deux jusqu'à dix-neuf heures. Il resterait seul toute la journée. Et qui s'en occuperait pendant les vacances ? Femme: Ma sœur pourrait le garder pendant les vacances, elle adore les animaux. Et je peux demander à télétravailler le vendredi. Homme: Écoute, avant de décider, on pourrait d'abord être famille d'accueil pendant un mois. Comme ça, on verra si c'est possible. Femme: D'accord, j'appelle le refuge demain.",
    [
      {
        q: "Quel argument la femme donne-t-elle en faveur du chien ?",
        opts: ["Il les obligerait à marcher tous les jours.", "Il protégerait l'appartement.", "Il ne coûterait pas cher."],
        explain: "« Ça nous obligerait à sortir, à marcher tous les jours. » Dua argumen lain tidak disebut.",
      },
      {
        q: "Qu'est-ce qui inquiète l'homme ?",
        opts: ["Le chien resterait seul toute la journée.", "Il est allergique aux chiens.", "La sœur de la femme n'aime pas les animaux."],
        explain: "Mereka bekerja sampai pukul 19.00, jadi « il resterait seul toute la journée ». Adik si wanita justru suka hewan.",
      },
      {
        q: "Que décident-ils finalement ?",
        opts: ["Accueillir un chien pendant un mois pour essayer", "Adopter tout de suite un petit chien", "Attendre les prochaines vacances"],
        explain: "« On pourrait d'abord être famille d'accueil pendant un mois » dan si wanita setuju menelepon penampungan.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...oConv(1, "Homme: Tu peux me remplacer samedi au magasin ? Ma sœur se marie. Femme: Samedi ? Je ne peux pas, je pars chez mes parents. Mais demande à Julien, il cherche des heures en plus. Homme: Bonne idée, je l'appelle tout de suite.", [
    {
      q: "Que conseille la femme ?",
      opts: ["Demander à Julien de le remplacer", "Ne pas aller au mariage", "Parler au directeur du magasin"],
      explain: "« Demande à Julien, il cherche des heures en plus » : Julien sedang mencari jam kerja tambahan.",
    },
  ]),
  ...oConv(1, "Femme: Qu'est-ce qu'on offre à Martine pour son départ à la retraite ? Homme: Elle adore le jardinage. Pourquoi pas des outils ? Femme: Elle en a déjà plein. Elle m'a dit qu'elle rêvait de voyager en Italie. Homme: Alors un guide de voyage et une carte cadeau pour le train ? Femme: Parfait !", [
    {
      q: "Qu'est-ce qu'ils décident d'offrir à Martine ?",
      opts: ["Un guide de voyage et une carte cadeau pour le train", "Des outils de jardinage", "Un voyage organisé en Italie"],
      explain: "Alat berkebun ditolak karena Martine « en a déjà plein » ; mereka memilih buku panduan dan kartu hadiah kereta.",
    },
  ]),
  // Tambahan · Menengah
  ...oConv(
    2,
    "Femme: Pour l'exposé de géographie, j'ai pensé qu'on pourrait parler des inondations à Jakarta. Homme: Pourquoi pas, mais c'est un sujet que tout le monde choisit. Je préférerais parler de l'eau potable en Afrique de l'Ouest. Femme: C'est intéressant, mais on n'a que deux semaines, et je ne trouve presque pas de documents en français là-dessus. Homme: D'accord, tu as raison. Alors gardons Jakarta, mais avec un angle original : comment les habitants s'adaptent. Femme: Super. Moi, je cherche les chiffres, et toi, tu prépares les photos et les cartes ? Homme: Ça marche. On se retrouve mardi à la bibliothèque pour tout mettre en commun.",
    [
      {
        q: "Pourquoi la femme refuse-t-elle le sujet proposé par l'homme ?",
        opts: ["Elle trouve peu de documents en français sur ce sujet.", "Elle trouve ce sujet trop banal.", "Le professeur a déjà refusé ce sujet."],
        explain: "« Je ne trouve presque pas de documents en français là-dessus. » Yang menganggap topik terlalu umum adalah si pria, tentang Jakarta.",
      },
      {
        q: "Comment se partagent-ils le travail ?",
        opts: ["Elle cherche les chiffres, il s'occupe des photos et des cartes.", "Ils feront toutes les recherches ensemble à la bibliothèque.", "Il cherche les chiffres, elle prépare les photos."],
        explain: "« Moi, je cherche les chiffres, et toi, tu prépares les photos et les cartes ? » Di perpustakaan mereka hanya menggabungkan hasil.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oConv(
    3,
    "Fils: Maman, avec Hugo et Léo, on voudrait aller au festival de musique de Carhaix en juillet. Trois jours, en camping. Mère: Tout seuls ? Tu as seize ans, Malik. Fils: On ne sera pas tout seuls, il y a des milliers de personnes ! Et j'ai économisé pour payer mon billet. Mère: Ce n'est pas l'argent qui m'inquiète. C'est le camping, la nuit, la foule… Fils: Le grand frère de Léo y va aussi, il a vingt-deux ans. Il pourrait rester avec nous. Mère: Hum. Si son frère s'engage à rester avec vous et que tu m'appelles chaque soir, je veux bien. Mais j'en parle d'abord avec les parents de Léo.",
    [
      {
        q: "À quelles conditions la mère accepte-t-elle ?",
        opts: ["Un adulte reste avec eux et son fils l'appelle chaque soir.", "Son fils paie lui-même son billet.", "Elle accompagne elle-même les garçons."],
        explain: "« Si son frère s'engage à rester avec vous et que tu m'appelles chaque soir. » Uang tiket bukan masalah baginya (« ce n'est pas l'argent qui m'inquiète »).",
      },
    ],
  ),
];

// ================================================================
// Compréhension des écrits
// ================================================================

const ATELIERS =
  "Centre culturel Jean-Moulin · Activités de l'année\nA. Atelier photo. Le samedi, de 14 h à 17 h. Débutants bienvenus, appareil photo prêté par le centre. 25 € la séance.\nB. Chorale « Les Voix du quartier ». Le jeudi, de 19 h à 21 h. Aucun niveau demandé. Adhésion : 40 € par an. Concert public en fin d'année.\nC. Cuisine du monde. Le mardi, de 18 h 30 à 21 h. Un pays différent chaque semaine. 30 € par cours, ingrédients compris.\nD. Club d'échecs. Le mercredi, de 14 h à 18 h, enfants et adultes. Gratuit pour les moins de 18 ans, 20 € par an pour les adultes.";

const LOCATIONS =
  "Locations de vacances · Semaine du 12 au 19 juillet\nA. Gîte « Les Tilleuls », Dordogne. Maison pour 6 personnes, jardin et piscine. Animaux non admis. 900 € la semaine. Voiture indispensable : le premier village est à 15 km.\nB. Appartement à Biarritz. 4 personnes, à 200 m de la plage, 3e étage sans ascenseur. Animaux acceptés. 750 € la semaine.\nC. Chalet dans les Alpes. 8 personnes, nombreuses randonnées au départ du chalet. Accès en train puis navette gratuite. Animaux acceptés. 1 100 € la semaine.\nD. Studio à Lyon, centre historique. 2 personnes, immeuble avec ascenseur, à côté des musées et des meilleurs restaurants de la ville. 450 € la semaine.";

const BENEVOLAT =
  "Devenez bénévole ! · Offres de la semaine\nA. Association Lire Ensemble. Aide aux devoirs pour des enfants de 8 à 11 ans, le lundi et le jeudi de 17 h à 19 h. Engagement pour toute l'année scolaire. Formation assurée.\nB. Festival Rives Sonores. Accueil du public, vente de boissons, montage des scènes. Du 10 au 14 juillet. Logement et repas offerts. 18 ans minimum. Anglais apprécié.\nC. Refuge animalier du Val. Promenade des chiens, nettoyage des enclos. Le samedi ou le dimanche matin, selon vos disponibilités. Engagement minimum : trois mois. Dès 16 ans, avec l'accord des parents.\nD. Épicerie solidaire. Caisse et accueil des familles. En semaine, de 9 h à 12 h, une matinée par semaine minimum. Aucune expérience demandée. Pas de durée minimum : venez quand vous pouvez.";

const SPORTS =
  "Sport pour tous · Offres de la rentrée\nA. Club de natation Les Dauphins. Le lundi et le mercredi, de 7 h à 8 h. Adultes uniquement. 220 € par an. Certificat médical obligatoire.\nB. Yoga au parc. Le dimanche à 10 h, au parc des Cèdres. Gratuit, apportez votre tapis. Annulé en cas de pluie.\nC. Salle d'escalade Vertical. Tous les soirs de 18 h à 22 h. Cours pour débutants le jeudi. Location du matériel sur place : 5 €. 15 € la séance. Dès 8 ans, accompagné d'un adulte.\nD. Les Foulées du canal. Course à pied en groupe le samedi à 8 h, sorties de 5 à 15 km, tous niveaux. 30 € par an. Café offert après chaque sortie pour faire connaissance.";

const selectionner: Question[] = [
  // Dasar
  pickDoc(1, ATELIERS, "Paul travaille du lundi au vendredi. Il voudrait apprendre à faire de belles photos de voyage, mais il n'a pas d'appareil. Quel document lui convient ?", 0, "Kelas foto hari Sabtu (Paul libur) dan « appareil photo prêté » : kamera dipinjamkan."),
  pickDoc(1, ATELIERS, "Inès adore chanter. Elle cherche une activité le soir, pas trop chère, et elle aimerait se produire devant un public. Quel document lui convient ?", 1, "Paduan suara Kamis malam, 40 € per tahun, dan ada « concert public en fin d'année »."),
  pickDoc(1, ATELIERS, "Le fils de Marc a 12 ans et il est libre le mercredi après-midi. Marc cherche pour lui une activité gratuite. Quel document lui convient ?", 3, "Klub catur Rabu siang dan « gratuit pour les moins de 18 ans ». Kegiatan lain berbayar."),
  // Menengah
  pickDoc(2, LOCATIONS, "La famille Moreau (deux parents, deux enfants) veut passer ses vacances au bord de la mer avec son chien. Son budget est de 800 € maximum. Quel document lui convient ?", 1, "Biarritz: 4 orang, dekat pantai, hewan boleh, 750 € (di bawah 800 €). Gîte A tidak dekat laut dan tidak menerima hewan."),
  pickDoc(2, LOCATIONS, "Sept amis, qui n'ont pas de voiture, veulent marcher en montagne. L'un d'eux viendra avec son chat. Quel document leur convient ?", 2, "Chalet untuk 8 orang, banyak jalur mendaki, bisa dicapai dengan kereta dan shuttle, hewan boleh. Gîte A wajib mobil."),
  pickDoc(2, LOCATIONS, "Un couple de retraités veut visiter des musées et découvrir la gastronomie locale. Monsieur a du mal à monter les escaliers. Quel document lui convient ?", 3, "Studio Lyon: 2 orang, ada lift, dekat museum dan restoran. Apartemen B di lantai 3 tanpa lift."),
  // Mahir
  pickDoc(3, BENEVOLAT, "Clément, 17 ans, est lycéen. Il adore les animaux et voudrait se rendre utile le week-end, pendant toute l'année. Quel document lui convient ?", 2, "Penampungan hewan: akhir pekan, mulai 16 tahun dengan izin orang tua, minimal 3 bulan (bisa setahun). Festival B mensyaratkan 18 tahun."),
  pickDoc(3, BENEVOLAT, "Yasmine est retraitée. Elle est libre tous les matins en semaine, mais elle voyage souvent et ne veut pas s'engager pour une longue durée. Quel document lui convient ?", 3, "Épicerie solidaire: pagi hari kerja dan « pas de durée minimum ». Lire Ensemble (A) menuntut komitmen setahun dan sore hari."),
  pickDoc(3, BENEVOLAT, "Hugo, 20 ans, étudie l'anglais. Il cherche une expérience de bénévolat de quelques jours pendant l'été, mais il n'a pas les moyens de payer un logement. Quel document lui convient ?", 1, "Festival 10–14 Juli (beberapa hari di musim panas), « logement et repas offerts », bahasa Inggris jadi nilai tambah."),
  // Tambahan: dokumen yang belum dipakai dan satu set dokumen baru.
  pickDoc(1, ATELIERS, "Léa travaille dans un restaurant le week-end. Elle est libre le mardi soir et voudrait découvrir les plats d'autres pays sans acheter elle-même les produits. Quel document lui convient ?", 2, "Kelas masak hari Selasa malam, « un pays différent chaque semaine », dan « ingrédients compris » : bahan sudah termasuk harga."),
  pickDoc(2, LOCATIONS, "Les Garnier, un couple avec quatre enfants, ont une voiture mais pas d'animal. Ils veulent une piscine et beaucoup de calme, pour 1 000 € maximum. Quel document leur convient ?", 0, "Gîte A: 6 orang, ada kolam renang, jauh dari desa (perlu mobil, dan mereka punya), 900 €. Chalet C cukup untuk 8 orang tetapi 1 100 €, melebihi anggaran."),
  pickDoc(3, BENEVOLAT, "Nora prépare le concours de professeur des écoles. Ses cours finissent à 16 h et elle voudrait, pendant toute l'année, une première expérience avec des enfants, même si elle n'a jamais enseigné. Quel document lui convient ?", 0, "Lire Ensemble: bimbingan PR anak 8–11 tahun pukul 17.00–19.00, komitmen setahun, dan « formation assurée » bagi yang belum berpengalaman. Épicerie D buka pagi hari, saat Nora masih kuliah."),
  pickDoc(1, SPORTS, "Marc a un petit budget. Il voudrait faire du sport en plein air le dimanche matin. Quel document lui convient ?", 1, "Yoga di taman hari Minggu pukul 10.00 dan « gratuit ». Klub lari D diadakan hari Sabtu."),
  pickDoc(2, SPORTS, "Sofia voudrait pratiquer une activité le soir avec son fils de 10 ans. Ils n'en ont jamais fait et n'ont pas d'équipement. Quel document lui convient ?", 2, "Panjat dinding buka tiap malam, mulai 8 tahun bila didampingi orang dewasa, ada kelas pemula, dan peralatan bisa disewa di tempat. Klub renang A hanya untuk dewasa."),
  pickDoc(3, SPORTS, "Hélène vient d'arriver dans la ville et ne connaît personne. Elle court déjà seule le soir, mais elle aimerait progresser avec d'autres coureurs sans dépenser beaucoup. Elle est libre le week-end. Quel document lui convient ?", 3, "Klub lari: Sabtu pagi, semua level, 30 € per tahun, dan ada kopi bersama untuk berkenalan. Yoga B juga gratis dan berkelompok, tetapi bukan lari, jadi tidak membantunya berkembang sebagai pelari."),
];

const article: Question[] = [
  // Dasar
  ...eArt(
    1,
    "Les cantines passent au local\nDepuis la rentrée, les cantines des écoles de Montauban servent des repas préparés avec des produits de la région. Les légumes viennent de fermes situées à moins de cinquante kilomètres, et la viande d'un éleveur du département. Le prix du repas n'a pas augmenté pour les familles : c'est la ville qui paie la différence. Les cuisiniers sont satisfaits, mais ils reconnaissent que le travail est plus long, car il faut éplucher et préparer les légumes frais. Autre résultat : les enfants jettent moins de nourriture qu'avant.",
    [
      {
        q: "Qui paie le coût supplémentaire des repas ?",
        opts: ["La ville", "Les familles", "Les fermes de la région"],
        explain: "« Le prix du repas n'a pas augmenté pour les familles : c'est la ville qui paie la différence. »",
      },
      {
        q: "Quel inconvénient les cuisiniers mentionnent-ils ?",
        opts: ["Le travail prend plus de temps.", "Les enfants n'aiment pas les légumes.", "Les produits arrivent souvent en retard."],
        explain: "« Le travail est plus long, car il faut éplucher et préparer les légumes frais. »",
      },
    ],
  ),
  ...eArt(
    1,
    "Un musée ouvert la nuit\nPour attirer un public plus jeune, le musée des Beaux-Arts de Rennes ouvre ses portes gratuitement le premier jeudi de chaque mois, de 19 h à minuit. Au programme : visites guidées courtes, concerts et ateliers de dessin. Le pari semble réussi : lors de la première soirée, plus de deux mille visiteurs sont venus, dont la moitié avait moins de trente ans. Beaucoup n'étaient jamais entrés dans le musée auparavant.",
    [
      {
        q: "Quel est l'objectif de ces soirées ?",
        opts: ["Attirer un public plus jeune", "Vendre plus de billets", "Présenter de nouveaux tableaux"],
        explain: "Kalimat pertama: « Pour attirer un public plus jeune ». Malam itu gratis, jadi bukan untuk menjual tiket.",
      },
      {
        q: "Qu'est-ce qui montre que l'idée fonctionne ?",
        opts: ["De nombreux visiteurs venaient pour la première fois.", "Le musée ouvre maintenant tous les soirs.", "Les ateliers de dessin sont complets."],
        explain: "Lebih dari 2.000 pengunjung dan « beaucoup n'étaient jamais entrés dans le musée auparavant ».",
      },
    ],
  ),
  // Menengah
  ...eArt(
    2,
    "Échanger sa maison, une autre façon de voyager\nDe plus en plus de Français choisissent d'échanger leur logement pendant les vacances. Le principe : une famille de Bordeaux s'installe à Lisbonne, dans l'appartement d'une famille portugaise, qui vient au même moment habiter chez elle. Personne ne paie de loyer. Les sites spécialisés demandent seulement un abonnement annuel, d'environ cent cinquante euros.\nPour Nathalie, mère de trois enfants, l'avantage est d'abord financier : « Avec une famille nombreuse, louer une maison pour un mois coûtait trop cher. » Mais elle apprécie aussi de vivre « comme les habitants » : faire ses courses au marché du quartier, suivre les conseils des voisins.\nCertains hésitent pourtant à laisser des inconnus chez eux. Les sites conseillent donc d'échanger beaucoup de messages avant le départ, et même de faire un appel vidéo. En cas de problème, une assurance est généralement comprise dans l'abonnement.",
    [
      {
        q: "Que faut-il payer pour échanger sa maison ?",
        opts: ["Un abonnement annuel à un site spécialisé", "Un loyer à l'autre famille", "Une commission à chaque échange"],
        explain: "« Personne ne paie de loyer. Les sites spécialisés demandent seulement un abonnement annuel. »",
      },
      {
        q: "Pour Nathalie, quel est le premier avantage de l'échange ?",
        opts: ["Faire des économies", "Rencontrer d'autres familles nombreuses", "Apprendre une langue étrangère"],
        explain: "« L'avantage est d'abord financier » : menyewa rumah sebulan terlalu mahal untuk keluarga besar.",
      },
      {
        q: "Que conseillent les sites aux personnes qui hésitent ?",
        opts: ["Bien communiquer avec l'autre famille avant le départ", "Ne laisser aucun objet de valeur dans le logement", "Choisir une famille du même pays"],
        explain: "« Échanger beaucoup de messages avant le départ, et même de faire un appel vidéo. »",
      },
    ],
  ),
  ...eArt(2, "Le vélo-bus, pour aller à l'école autrement\nÀ Strasbourg, des parents ont créé un « vélo-bus » : chaque matin, un groupe d'enfants à vélo suit un itinéraire fixe, comme un bus, accompagné de deux adultes. Les enfants rejoignent le groupe à différents « arrêts » le long du trajet. Lancée par une association de parents, l'initiative compte aujourd'hui quarante enfants. Selon les enseignants, ces élèves arrivent en classe plus réveillés et plus concentrés.", [
    {
      q: "Selon les enseignants, quel est l'effet du vélo-bus sur les élèves ?",
      opts: ["Ils sont plus attentifs en classe.", "Ils arrivent plus tôt à l'école.", "Ils ont de meilleures notes en sport."],
      explain: "« Plus réveillés et plus concentrés » = lebih segar dan lebih fokus, artinya lebih memperhatikan pelajaran.",
    },
  ]),
  // Mahir
  ...eArt(
    3,
    "Dans les campagnes, la chasse aux médecins\nÀ Saint-Martin-des-Prés, petite commune de 1 800 habitants, le dernier médecin est parti à la retraite il y a deux ans. Depuis, les habitants doivent faire quarante minutes de route pour consulter, et beaucoup de personnes âgées, qui ne conduisent plus, renoncent tout simplement à se soigner.\nPour attirer un remplaçant, la mairie a tout essayé. Elle a d'abord fait construire une maison de santé moderne, où le loyer du cabinet est offert pendant trois ans. Elle propose aussi un logement gratuit et aide le conjoint du médecin à trouver un emploi. « On a même publié une annonce dans un journal belge », sourit le maire.\nCes efforts commencent à payer : une jeune médecin, Clara Vidal, doit s'installer en septembre. Ce n'est pas l'argent qui l'a décidée, explique-t-elle, mais la possibilité de travailler avec une infirmière et un kinésithérapeute, dans la même maison de santé. « Seule dans un cabinet, je n'aurais pas osé. »\nPour les spécialistes, ces solutions locales ont pourtant leurs limites. Lorsque chaque commune offre davantage que sa voisine, les médecins changent simplement de village, sans que leur nombre total augmente. Selon eux, il faudrait surtout former plus de médecins et mieux les répartir sur le territoire.",
    [
      {
        q: "Quelle est la conséquence du départ du médecin pour certains habitants ?",
        opts: ["Des personnes âgées ont arrêté de se soigner.", "Beaucoup d'habitants ont déménagé en ville.", "Les habitants consultent un médecin belge."],
        explain: "Lansia yang tidak lagi menyetir « renoncent tout simplement à se soigner » : berhenti berobat.",
      },
      {
        q: "Qu'est-ce que la mairie n'a PAS proposé ?",
        opts: ["Un salaire supplémentaire", "Un logement gratuit", "Une aide pour l'emploi du conjoint"],
        explain: "Yang ditawarkan: sewa ruang praktik gratis 3 tahun, rumah gratis, bantuan kerja untuk pasangan. Gaji tambahan tidak disebut.",
      },
      {
        q: "Pourquoi Clara Vidal a-t-elle choisi ce village ?",
        opts: ["Pour travailler en équipe avec d'autres soignants", "Pour profiter des avantages financiers", "Parce qu'elle a grandi dans la région"],
        explain: "« Ce n'est pas l'argent qui l'a décidée », melainkan kesempatan bekerja bersama perawat dan fisioterapis.",
      },
      {
        q: "Selon les spécialistes, quelle est la limite de ces solutions ?",
        opts: ["Elles déplacent les médecins sans en augmenter le nombre.", "Elles coûtent trop cher aux habitants.", "Elles attirent seulement des médecins étrangers."],
        explain: "« Les médecins changent simplement de village, sans que leur nombre total augmente. »",
      },
    ],
  ),
  // Tambahan · Dasar
  ...eArt(1, "Des paniers contre le gaspillage\nDans plusieurs villes, une application permet d'acheter à petit prix les produits que les boulangeries, les restaurants et les supermarchés n'ont pas vendus dans la journée. Le client réserve un « panier surprise » sur son téléphone, puis il va le chercher en fin de journée. Il ne sait pas exactement ce qu'il va trouver dedans, mais il paie environ trois fois moins cher. Pour les commerçants, c'est une façon de jeter moins de nourriture et de gagner un peu d'argent.", [
    {
      q: "Qu'est-ce que le client ne connaît pas à l'avance ?",
      opts: ["Le contenu exact du panier", "Le prix du panier", "Le moment où il doit aller le chercher"],
      explain: "« Il ne sait pas exactement ce qu'il va trouver dedans » : isinya kejutan. Harganya jelas lebih murah, dan diambil sore hari.",
    },
  ]),
  // Tambahan · Menengah
  ...eArt(2, "La couture revient à la mode\nLes cours de couture affichent complet. Dans les ateliers de Lille, la moitié des élèves ont aujourd'hui moins de trente ans, alors qu'il y a dix ans, il s'agissait surtout de retraitées. Pour Camille, 26 ans, tout a commencé avec un pantalon troué : « Le racheter coûtait quarante euros. Le réparer m'a pris vingt minutes. » Mais l'argent n'est pas la seule raison. Beaucoup de jeunes disent vouloir acheter moins de vêtements neufs, dont la fabrication pollue énormément. D'autres y trouvent simplement un moment de calme, loin des écrans. Les ateliers, eux, ont dû s'adapter : ils proposent désormais des cours le soir et des vidéos en ligne entre deux séances.", [
    {
      q: "Selon l'article, pourquoi les jeunes apprennent-ils la couture ?",
      opts: ["Pour économiser, polluer moins et se détendre", "Pour trouver un emploi dans la mode", "Pour passer du temps avec des retraitées"],
      explain: "Tiga alasan disebut: menghemat uang (celana Camille), mengurangi pakaian baru yang mencemari, dan « un moment de calme, loin des écrans ».",
    },
  ]),
  // Tambahan · Mahir
  ...eArt(3, "Faire la sieste au travail ?\nDans certaines entreprises françaises, des salles de repos ont été installées pour permettre aux salariés de dormir vingt minutes après le déjeuner. L'idée vient du Japon et des États-Unis, où des entreprises de technologie proposent depuis longtemps des fauteuils spéciaux. Selon plusieurs études, une sieste courte améliore la concentration et réduit le risque d'erreurs, en particulier chez ceux qui commencent très tôt le matin ou travaillent la nuit.\nPourtant, en France, la pratique reste rare et un peu mal vue. « Pour beaucoup de managers, dormir au bureau est encore un signe de paresse », explique une consultante. Les salariés eux-mêmes hésitent : même lorsque la salle existe, beaucoup n'osent pas y aller, de peur d'être jugés par leurs collègues. Pour que la sieste devienne normale, conclut-elle, il faut que les chefs montrent l'exemple.", [
    {
      q: "Pourquoi beaucoup de salariés n'utilisent-ils pas les salles de repos ?",
      opts: ["Ils ont peur d'être jugés par leurs collègues.", "Leurs managers le leur interdisent.", "Ils préfèrent rentrer dormir chez eux à midi."],
      explain: "« Beaucoup n'osent pas y aller, de peur d'être jugés par leurs collègues. » Para manajer menganggapnya tanda malas, tetapi teks tidak menyebut larangan.",
    },
  ]),
];

const argumentatif: Question[] = [
  // Dasar
  ...eArg(
    1,
    "Courrier des lecteurs · Faut-il supprimer les devoirs à la maison ?\nJe suis mère de deux enfants en primaire et je trouve que les devoirs à la maison créent plus de problèmes qu'ils n'en résolvent. Le soir, après une longue journée, les enfants sont fatigués et les disputes commencent. Surtout, les devoirs sont injustes : certains enfants sont aidés par leurs parents, d'autres non. Je préférerais que les exercices soient faits à l'école, avec un enseignant. Bien que je comprenne l'intérêt de revoir les leçons, il faut que l'école prenne ses responsabilités.\nSophie, Toulouse",
    [
      {
        q: "Quelle est l'opinion de Sophie ?",
        opts: ["Elle est contre les devoirs à la maison.", "Elle souhaite plus de devoirs à la maison.", "Elle pense que les parents doivent toujours aider."],
        explain: "PR « créent plus de problèmes qu'ils n'en résolvent » dan ia ingin latihan dikerjakan di sekolah.",
      },
      {
        q: "Selon Sophie, pourquoi les devoirs sont-ils injustes ?",
        opts: ["Tous les enfants ne sont pas aidés à la maison.", "Les enseignants donnent trop d'exercices.", "Les exercices sont trop difficiles."],
        explain: "« Certains enfants sont aidés par leurs parents, d'autres non. »",
      },
    ],
  ),
  ...eArg(1, "On lit souvent que les jeunes ne s'intéressent plus à la politique. C'est faux. Ils votent moins, c'est vrai, mais ils signent des pétitions, participent à des marches pour le climat et s'engagent dans des associations. Ils font de la politique autrement.\nMehdi, 24 ans", [
    {
      q: "Que veut montrer Mehdi ?",
      opts: ["Les jeunes s'engagent, mais d'une autre manière.", "Les jeunes ne votent jamais.", "Les associations n'intéressent pas les jeunes."],
      explain: "« Ils font de la politique autrement » : terlibat lewat petisi, aksi iklim, asosiasi. Ia bilang mereka « votent moins », bukan tidak pernah.",
    },
  ]),
  // Menengah
  ...eArg(
    2,
    "Pour des rues sans publicité\nPlusieurs villes françaises ont décidé de réduire les panneaux publicitaires dans leurs rues. Je pense que c'est une excellente décision, et voici pourquoi.\nD'abord, la publicité nous pousse à acheter des produits dont nous n'avons pas besoin. À une époque où l'on parle sans cesse de protéger la planète, encourager la consommation semble contradictoire.\nEnsuite, les écrans lumineux consomment beaucoup d'électricité, même la nuit, quand les rues sont vides.\nCertains répondent que la publicité rapporte de l'argent aux communes. C'est vrai, mais ces recettes restent faibles par rapport au budget total d'une ville. On pourrait d'ailleurs remplacer ces panneaux par des espaces où les associations locales annonceraient leurs activités.\nBien sûr, il ne s'agit pas d'interdire toute publicité. Mais il faut que chacun puisse marcher dans sa ville sans être sollicité à chaque coin de rue.",
    [
      {
        q: "Quel est le but de l'auteur ?",
        opts: ["Défendre la réduction de la publicité dans les rues", "Proposer d'interdire toute forme de publicité", "Montrer que la publicité rapporte beaucoup aux villes"],
        explain: "Ia mendukung pengurangan papan iklan, tetapi menegaskan « il ne s'agit pas d'interdire toute publicité ».",
      },
      {
        q: "Comment l'auteur répond-il à l'argument financier ?",
        opts: ["Les recettes sont faibles par rapport au budget d'une ville.", "La publicité ne rapporte rien aux communes.", "Les associations paieront à la place des entreprises."],
        explain: "« C'est vrai, mais ces recettes restent faibles par rapport au budget total » : ia mengakui, lalu mengecilkan argumen itu.",
      },
      {
        q: "Que propose l'auteur à la place des panneaux ?",
        opts: ["Des espaces pour les annonces des associations locales", "Des écrans qui s'éteignent la nuit", "Des arbres et des bancs"],
        explain: "« Des espaces où les associations locales annonceraient leurs activités. »",
      },
    ],
  ),
  // Mahir
  ...eArg(
    3,
    "Faut-il fermer les portes des lieux touristiques ?\nVenise fait payer l'entrée aux visiteurs d'un jour, certaines calanques de Marseille exigent une réservation en été, et d'autres sites célèbres réfléchissent à des quotas. Partout, la même question se pose : faut-il limiter le nombre de touristes ?\nLes partisans des quotas avancent des arguments solides. La foule abîme les sites naturels, fait monter les loyers et pousse les habitants à partir.\nPourtant, je reste sceptique. Une réservation obligatoire ou une entrée payante favorise ceux qui savent s'organiser longtemps à l'avance, ou qui ont les moyens de payer. Le risque est de transformer des lieux qui appartiennent à tous en privilèges réservés à quelques-uns.\nPlutôt que de fermer les portes, il faudrait mieux répartir les visiteurs : faire connaître des sites moins célèbres, encourager les voyages hors saison, développer les transports pour éviter que tout le monde arrive au même moment. Limiter, oui, peut-être, mais en dernier recours, et à condition que l'accès reste juste.",
    [
      {
        q: "Quelle est la position de l'auteur sur les quotas ?",
        opts: ["Il les accepte seulement en dernier recours.", "Il les soutient sans réserve.", "Il les refuse dans tous les cas."],
        explain: "« Limiter, oui, peut-être, mais en dernier recours » : ia skeptis, tetapi tidak menolak sepenuhnya.",
      },
      {
        q: "Selon l'auteur, quel est le principal danger des réservations et des entrées payantes ?",
        opts: ["Elles réservent les sites aux personnes organisées ou aisées.", "Elles poussent les habitants à partir.", "Elles abîment les sites naturels."],
        explain: "Reservasi dan tiket menguntungkan yang bisa merencanakan jauh hari atau mampu membayar. Dua opsi lain adalah masalah keramaian menurut pendukung kuota.",
      },
      {
        q: "Quelle solution l'auteur préfère-t-il ?",
        opts: ["Mieux répartir les visiteurs dans le temps et dans l'espace", "Interdire les voyages en été", "Augmenter le prix des hôtels"],
        explain: "« Il faudrait mieux répartir les visiteurs » : situs lain yang kurang terkenal, luar musim, transportasi.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...eArg(
    1,
    "Courrier des lecteurs · Fermons la rue de l'école aux voitures\nChaque matin, devant l'école Jules-Ferry, c'est la même scène : des voitures garées sur le trottoir, des moteurs qui tournent, des enfants qui passent entre les pare-chocs. Je propose que la rue soit fermée aux voitures une demi-heure le matin et le soir, comme cela se fait déjà dans d'autres villes. Les enfants seraient plus en sécurité et respireraient un air moins pollué. Certains parents diront qu'ils n'ont pas le temps de marcher. Mais le parking du supermarché est à deux cents mètres : trois minutes à pied, ce n'est pas la fin du monde !\nKarim, père d'élève",
    [
      {
        q: "Que propose Karim ?",
        opts: ["Fermer la rue aux voitures à l'entrée et à la sortie des classes", "Construire un parking devant l'école", "Fermer la rue aux voitures toute la journée"],
        explain: "Jalan ditutup « une demi-heure le matin et le soir », yaitu saat anak masuk dan pulang sekolah, bukan sepanjang hari.",
      },
      {
        q: "Comment répond-il aux parents qui manquent de temps ?",
        opts: ["Ils peuvent se garer tout près et marcher trois minutes.", "Ils peuvent amener leurs enfants plus tôt.", "Ils peuvent inscrire leurs enfants au bus scolaire."],
        explain: "Parkir supermarket hanya 200 meter: « trois minutes à pied, ce n'est pas la fin du monde ».",
      },
    ],
  ),
  // Tambahan · Menengah
  ...eArg(
    2,
    "Les transports gratuits, une fausse bonne idée ?\nDans plusieurs villes françaises, les bus et les tramways sont désormais gratuits. L'idée est séduisante : qui pourrait être contre ? Pourtant, je crois qu'elle mérite d'être discutée.\nD'abord, rien n'est vraiment gratuit. Les billets représentaient une partie importante du budget des transports. Si les voyageurs ne paient plus, ce sont les impôts locaux qui paient à leur place.\nEnsuite, les études montrent que les nouveaux voyageurs sont souvent d'anciens piétons ou cyclistes, et non des automobilistes. Or, l'objectif était justement de réduire la circulation automobile.\nJe ne dis pas que le prix ne compte pas. Pour les familles modestes, un abonnement coûte cher, et il faut les aider. Mais un tarif très bas pour ceux qui en ont besoin serait plus juste. Et l'argent économisé pourrait servir à ce qui fait vraiment changer les habitudes : des bus plus fréquents, plus rapides, et qui circulent aussi le soir.",
    [
      {
        q: "Selon l'auteur, qui sont souvent les nouveaux voyageurs ?",
        opts: ["Des personnes qui marchaient ou roulaient à vélo", "Des automobilistes qui ont laissé leur voiture", "Des touristes de passage dans la ville"],
        explain: "Penumpang baru « sont souvent d'anciens piétons ou cyclistes, et non des automobilistes », padahal tujuannya mengurangi mobil.",
      },
      {
        q: "Que propose l'auteur ?",
        opts: ["Un tarif très bas pour les familles modestes et des bus plus fréquents", "La gratuité seulement le week-end", "Une hausse du prix des billets pour tous"],
        explain: "Tarif sangat murah bagi yang membutuhkan, lalu dana yang dihemat dipakai untuk bus yang lebih sering, lebih cepat, dan beroperasi malam hari.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...eArg(
    3,
    "Peut-on encore croire les avis en ligne ?\nAvant de choisir un restaurant, un hôtel ou même un médecin, nous sommes nombreux à consulter les avis des autres clients. Le principe est démocratique : chacun peut donner son opinion, et les bons professionnels sont récompensés. Le problème, c'est que ce système est facile à tromper. Certaines entreprises achètent de faux commentaires positifs ; d'autres en publient de négatifs sur leurs concurrents. Et les clients satisfaits écrivent moins souvent que les mécontents.\nFaut-il pour autant ignorer les avis ? Je ne le pense pas. Mais il faut apprendre à les lire : se méfier des notes parfaites, lire les commentaires détaillés plutôt que de regarder les étoiles, et observer comment le professionnel répond aux critiques. Un avis n'est pas une vérité, c'est un indice parmi d'autres.",
    [
      {
        q: "Quelle est la position de l'auteur ?",
        opts: ["Les avis restent utiles si on les lit de façon critique.", "Il vaut mieux ne plus consulter les avis en ligne.", "Seuls les avis négatifs sont vraiment fiables."],
        explain: "« Faut-il pour autant ignorer les avis ? Je ne le pense pas » : ulasan tetap berguna asal dibaca dengan kritis. Ulasan negatif pun bisa palsu (dibuat pesaing).",
      },
    ],
  ),
];

// ================================================================
// Production écrite
// ================================================================

const ESSAI_CHECK = [
  "Pengantar: sebutkan topik dan pendapatmu.",
  "Dua atau tiga argumen, masing-masing dengan contoh.",
  "Penghubung logis (d'abord, de plus, cependant, donc, enfin).",
  "Kesimpulan yang menegaskan pendapat.",
];

const essai: Question[] = [
  // Dasar
  write(
    1,
    "Sur un forum, une question est posée : « Faut-il apprendre une langue étrangère dès l'école maternelle ? » Vous donnez votre opinion avec des arguments et des exemples.",
    [...ESSAI_CHECK, "Pendapat jelas sejak awal (À mon avis…, Je pense que…).", "Satu contoh dari pengalaman pribadi atau orang dekat."],
    "Bonjour à tous,\nÀ mon avis, apprendre une langue étrangère dès l'école maternelle est une très bonne idée, et je voudrais expliquer pourquoi.\nD'abord, les jeunes enfants apprennent très vite. Ils n'ont pas peur de faire des erreurs et ils imitent facilement les sons d'une nouvelle langue. Mon neveu, par exemple, a commencé l'anglais à quatre ans avec des chansons et des jeux. Aujourd'hui, à huit ans, il a un accent excellent.\nDe plus, découvrir une autre langue, c'est aussi découvrir une autre culture. Les enfants comprennent tôt que les gens ne vivent pas tous de la même façon, et ils deviennent plus ouverts et plus curieux.\nCependant, il faut que les cours restent amusants. Si on oblige les petits à apprendre des listes de mots par cœur, ils risquent de détester la langue. Il faudrait donc des enseignants bien formés et des activités adaptées à leur âge.\nEn conclusion, je pense que commencer tôt est une vraie chance pour les enfants, à condition que l'apprentissage reste un plaisir.\nAyu",
  ),
  write(
    1,
    "Votre ami français Antoine hésite à partir étudier un an à l'étranger et il vous demande votre avis. Vous lui écrivez une lettre pour lui donner votre opinion et des conseils.",
    [...ESSAI_CHECK, "Format surat untuk teman (Cher Antoine, … Amitiés).", "Saran dengan je te conseille de… / à ta place, je…"],
    "Cher Antoine,\nMerci pour ta lettre ! Tu me demandes si tu devrais partir étudier un an à l'étranger. Pour moi, la réponse est oui, sans hésiter.\nD'abord, c'est le meilleur moyen de progresser dans une langue. Quand j'ai passé six mois à Montréal, j'ai fait plus de progrès en français qu'en trois ans de cours en Indonésie, parce que je devais parler tous les jours.\nEnsuite, vivre seul dans un autre pays t'apprendra à être autonome. Tu devras te débrouiller pour trouver un logement, gérer ton budget et te faire de nouveaux amis. C'est parfois difficile, mais on en sort plus fort.\nBien sûr, je comprends que tu aies peur de te sentir seul ou que tu t'inquiètes pour l'argent. Je te conseille de te renseigner sur les bourses d'études et de contacter des étudiants qui sont déjà partis. Ils pourront te donner de bons conseils.\nEnfin, pense à ton avenir : les employeurs apprécient beaucoup les candidats qui ont une expérience internationale.\nTiens-moi au courant de ta décision !\nAmitiés,\nRizky",
  ),
  write(
    1,
    "Sur le blog d'une association d'étudiants, vous lisez : « Vivre en colocation, c'est la meilleure solution pour les étudiants. » Êtes-vous d'accord ? Vous écrivez un commentaire pour donner votre opinion.",
    [...ESSAI_CHECK, "Kelebihan dan kekurangan (le premier avantage…, pourtant…).", "Contoh pengalaman dengan passé composé / imparfait."],
    "Je suis plutôt d'accord avec cette idée, même si la colocation n'est pas toujours facile.\nLe premier avantage, c'est évidemment le prix. Dans les grandes villes, un studio coûte très cher, alors qu'une chambre en colocation est souvent moins chère et plus grande. On partage aussi les factures d'électricité et d'internet, ce qui permet de faire des économies.\nLe deuxième avantage, c'est qu'on se sent moins seul. Quand je suis arrivée à Lille pour mes études, je ne connaissais personne. Mes colocataires m'ont fait découvrir la ville et ils sont devenus mes meilleurs amis. Le soir, nous cuisinions souvent ensemble.\nPourtant, il y a aussi des inconvénients. Il faut accepter le bruit, partager la cuisine et la salle de bains, et organiser le ménage. Si un colocataire ne respecte pas les règles, la vie devient vite difficile.\nC'est pourquoi je conseille de bien choisir ses colocataires et d'écrire ensemble quelques règles dès le début. Avec un peu d'organisation, la colocation reste, à mon avis, la meilleure solution pour un étudiant.\nMaya",
  ),
  // Menengah
  write(
    2,
    "Le journal de votre école de langues prépare un dossier sur l'engagement des jeunes. Vous écrivez un article pour répondre à la question : « Le bénévolat devrait-il être obligatoire pour les étudiants ? »",
    [...ESSAI_CHECK, "Judul artikel.", "Mengakui pendapat lawan sebelum membantah (Certes…, mais…).", "Conditionnel untuk usulan (il serait plus utile de…, les universités pourraient…)."],
    "Bénévolat obligatoire : une fausse bonne idée ?\nCertaines universités envisagent d'obliger leurs étudiants à faire quelques heures de bénévolat chaque semestre. L'idée semble généreuse, mais je ne suis pas sûr qu'elle soit efficace.\nCertes, le bénévolat apporte beaucoup aux jeunes. En aidant les autres, on découvre des réalités qu'on ne connaissait pas et on développe des qualités utiles pour son futur métier, comme le travail en équipe ou la patience. J'ai moi-même aidé des enfants à faire leurs devoirs pendant un an, et cette expérience m'a beaucoup appris.\nMais justement, j'ai choisi de le faire. Le bénévolat repose sur la liberté et l'envie d'aider. Si on l'impose, beaucoup d'étudiants le feront sans motivation, simplement pour obtenir leur diplôme, et les associations n'y gagneront rien. De plus, de nombreux étudiants travaillent déjà le soir pour payer leurs études : où trouveraient-ils le temps ?\nÀ mon avis, il serait plus utile d'encourager le bénévolat que de l'imposer. Les universités pourraient, par exemple, le reconnaître dans le diplôme ou proposer des horaires aménagés aux étudiants engagés.\nAinsi, chacun pourrait s'engager librement, au moment qui lui convient.\nBudi",
  ),
  write(
    2,
    "Vous avez lu cet avis de votre mairie. Vous écrivez une lettre au maire pour donner votre opinion sur ce projet et proposer une autre solution.",
    [...ESSAI_CHECK, "Format surat resmi (Monsieur le Maire, … je vous prie d'agréer…).", "Ungkapan sopan (Je me permets de…, Je voudrais vous proposer…).", "Usul solusi lain yang konkret."],
    "Monsieur le Maire,\nHabitant du quartier des Acacias depuis dix ans, je me permets de vous écrire au sujet du projet de parking qui remplacerait notre parc.\nJe comprends que les commerçants du centre souhaitent attirer plus de clients et que le stationnement soit parfois difficile. Cependant, je suis fermement opposé à ce projet, pour plusieurs raisons.\nTout d'abord, le parc des Acacias est le seul espace vert du quartier. Chaque jour, des familles, des personnes âgées et des écoliers y viennent pour se promener, jouer ou simplement se reposer à l'ombre. Le supprimer, ce serait priver des centaines d'habitants d'un lieu de rencontre essentiel.\nEnsuite, un nouveau parking attirerait encore plus de voitures, donc plus de bruit et de pollution, alors que la ville veut devenir plus écologique.\nJe voudrais donc vous proposer une autre solution : pourquoi ne pas mettre en place une navette gratuite entre le parking de la gare, qui est souvent à moitié vide, et le centre-ville ? Cela aiderait les commerces sans détruire le parc.\nDans l'espoir que vous prendrez en compte l'avis des habitants, je vous prie d'agréer, Monsieur le Maire, l'expression de mes salutations distinguées.\nArif Santoso",
    "AVIS À LA POPULATION\nLa mairie envisage de transformer le parc des Acacias en parking de 120 places, afin de faciliter l'accès aux commerces du centre-ville. Les habitants peuvent donner leur avis par écrit jusqu'au 30 avril.",
  ),
  write(
    2,
    "Sur un forum consacré au monde du travail, on discute du télétravail : « Travailler chez soi, c'est la liberté ! » Vous participez à la discussion en donnant votre opinion, avec des exemples tirés de votre expérience.",
    [...ESSAI_CHECK, "Pendapat bernuansa (Il est vrai que…, pourtant…).", "Contoh nyata dari pengalaman kerja atau studi."],
    "Bonjour à tous,\nJe travaille dans une agence de communication et, depuis deux ans, je suis en télétravail trois jours par semaine. Mon avis est un peu plus nuancé que le titre de cette discussion.\nIl est vrai que le télétravail offre une grande liberté. Je ne perds plus une heure et demie dans les transports chaque jour, et je peux organiser mon temps comme je veux. Le midi, par exemple, j'en profite pour aller courir ou pour cuisiner un vrai repas. Je me sens moins stressée et, honnêtement, je suis plus efficace pour les tâches qui demandent de la concentration.\nPourtant, travailler chez soi n'a pas que des avantages. Au début, je n'arrivais pas à m'arrêter le soir, puisque mon ordinateur était toujours sur la table du salon. Et surtout, les discussions avec mes collègues me manquaient : on ne partage pas les idées de la même façon à travers un écran.\nC'est pourquoi je pense que la meilleure solution est un équilibre entre la maison et le bureau. Le télétravail, oui, mais à condition de garder des moments ensemble et de savoir se déconnecter.\nClara",
  ),
  // Mahir
  write(
    3,
    "Vous avez lu cette phrase dans un magazine. Vous écrivez au courrier des lecteurs pour réagir et donner votre opinion de façon argumentée.",
    [...ESSAI_CHECK, "Merujuk ke artikel (J'ai lu dans votre magazine que…).", "Konsesi dengan bien que + subjonctif atau même si.", "Format surat pembaca dan register formal."],
    "Madame, Monsieur,\nJ'ai lu dans votre dernier numéro que les livres en papier allaient disparaître d'ici vingt ans. En tant que grande lectrice, je ne partage pas du tout cette prédiction, et je voudrais expliquer pourquoi.\nBien que les liseuses soient très pratiques, elles ne remplaceront pas le plaisir d'un vrai livre. Je possède moi-même une liseuse, que j'utilise en voyage parce qu'elle est légère et qu'elle contient des centaines de romans. Mais à la maison, je préfère tourner les pages, prendre des notes dans la marge et voir mes livres sur une étagère. Pour beaucoup de lecteurs, le livre est un objet que l'on garde, que l'on prête ou que l'on offre.\nDe plus, nous passons déjà nos journées devant des écrans, au travail comme à la maison. De nombreuses personnes cherchent justement à s'en éloigner le soir, et le livre papier leur offre une pause bienvenue.\nEnfin, la réalité ne va pas dans le sens de votre article : dans plusieurs pays, les ventes de livres papier restent stables, et les jeunes achètent beaucoup de romans et de bandes dessinées.\nJe pense donc que les deux supports continueront à exister ensemble, chacun avec ses avantages.\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\nDewi Lestari",
    "« Dans vingt ans, plus personne ne lira de livres en papier. Les liseuses et les téléphones les auront complètement remplacés. »\n(extrait d'un article du magazine Demain)",
  ),
  write(
    3,
    "Une association écologiste organise un concours d'écriture. Vous écrivez un essai sur le sujet suivant : « Faut-il manger moins de viande pour protéger la planète ? »",
    [...ESSAI_CHECK, "Judul dan rencana yang jelas (pendahuluan, argumen, batasan, kesimpulan).", "Conditionnel untuk hipotesis (Si chacun remplaçait…, l'impact serait…).", "Menyebut batasan atau sisi lain (Cependant, il ne faudrait pas…)."],
    "Manger moins de viande : une question d'équilibre\nAujourd'hui, de nombreux scientifiques affirment que l'élevage intensif est responsable d'une partie importante des gaz à effet de serre. Faut-il pour autant que chacun réduise sa consommation de viande ? Je le pense, mais à certaines conditions.\nD'abord, les arguments écologiques sont difficiles à ignorer. Produire un kilo de bœuf demande beaucoup plus d'eau et de terres que produire un kilo de lentilles. Si chacun remplaçait la viande par des légumineuses deux ou trois fois par semaine, l'impact serait considérable.\nEnsuite, manger moins de viande est souvent bon pour la santé et pour le budget. Dans ma famille, nous avons adopté deux jours sans viande par semaine. Nous avons découvert de nouvelles recettes et nos dépenses de courses ont diminué.\nCependant, il ne faudrait pas culpabiliser les gens ni leur imposer un régime. La viande fait partie de nombreuses traditions, et dans certaines régions, l'élevage fait vivre des familles entières. Il vaudrait mieux privilégier une viande de qualité, produite localement, plutôt que de l'interdire.\nEn conclusion, je crois que manger moins de viande, mais mieux, est un geste simple et efficace. C'est en changeant nos habitudes petit à petit que nous pourrons protéger la planète.",
  ),
  write(
    3,
    "Vous suivez des cours du soir dans ce centre de formation et vous avez reçu ce message. Vous écrivez au directeur pour exprimer votre désaccord, expliquer les conséquences pour les participants et proposer une solution.",
    [...ESSAI_CHECK, "Format surat resmi dan register sopan.", "Ketidaksetujuan yang halus (Je regrette que + subjonctif…).", "Konsekuensi bagi peserta dan usul kompromi (Ne serait-il pas possible de… ?)."],
    "Monsieur le Directeur,\nJe suis inscrite depuis deux ans au cours d'espagnol du mardi soir, et j'ai bien reçu votre message concernant le passage de tous les cours en ligne à partir de janvier. Je me permets de vous faire part de mon désaccord.\nJe comprends parfaitement que le centre doive réduire ses coûts et que certains participants apprécient de suivre les cours depuis chez eux. Cependant, je regrette que cette décision ait été prise sans consulter les élèves.\nPour beaucoup d'entre nous, le cours du soir n'est pas seulement un moment d'apprentissage. C'est aussi une occasion de sortir, de rencontrer des gens et de pratiquer la langue en vrai. Or, devant un écran, les échanges sont plus difficiles et beaucoup de participants n'osent pas prendre la parole. Par ailleurs, plusieurs personnes âgées de mon groupe ne sont pas à l'aise avec l'informatique et risquent d'abandonner.\nNe serait-il pas possible de proposer les deux formules ? Les participants pourraient choisir entre un cours en présentiel et un cours en ligne, ou alterner les deux selon les semaines.\nJe reste à votre disposition pour en discuter et je vous prie d'agréer, Monsieur le Directeur, l'expression de mes salutations respectueuses.\nLina Hartono",
    "Message du directeur\nÀ partir de janvier, tous les cours du soir pour adultes auront lieu uniquement en ligne. Cette décision permettra de réduire les coûts et d'offrir plus de souplesse aux participants.",
  ),
];

// ================================================================
// Production orale
// ================================================================

const ENTRETIEN_CHECK = ["Menjawab dengan kalimat lengkap, bukan satu kata.", "Memberi alasan dan contoh (parce que, par exemple)."];

const entretien: Question[] = [
  // Dasar
  speak(
    S1,
    1,
    "L'examinateur vous demande : « Parlez-moi de votre travail ou de vos études. Qu'est-ce qui vous plaît ? Qu'est-ce qui est difficile ? »",
    [...ENTRETIEN_CHECK, "Ce qui me plaît, c'est… / Ce qui est difficile, c'est…", "Satu harapan atau rencana (J'aimerais…)."],
    "Je suis comptable dans une entreprise de transport à Jakarta depuis trois ans. Ce qui me plaît, c'est que mon travail est précis et que mes collègues sont très sympathiques. Nous déjeunons souvent ensemble et nous nous entraidons quand il y a beaucoup de travail. Ce qui est difficile, c'est la fin du mois : je dois terminer tous les rapports et je rentre parfois très tard. Les embouteillages sont aussi fatigants, je passe presque deux heures par jour dans ma voiture. Plus tard, j'aimerais devenir responsable du service financier.",
  ),
  speak(
    S1,
    1,
    "L'examinateur vous demande : « Comment passez-vous votre temps libre ? Qu'est-ce que vous faites pour vous détendre après une journée difficile ? »",
    [...ENTRETIEN_CHECK, "Kebiasaan dengan présent dan frekuensi (souvent, le week-end, depuis…).", "Pronom y / en (j'y prends plaisir, j'en fais…)."],
    "Pendant mon temps libre, j'aime surtout cuisiner et regarder des films. Après une journée difficile, je fais souvent une promenade dans le parc près de chez moi, ça m'aide à oublier le stress. Le week-end, je joue au futsal avec des amis de l'université. Nous nous retrouvons le samedi matin, et après le match, nous allons manger ensemble. Depuis quelques mois, j'apprends aussi à jouer de la guitare avec des vidéos sur internet. Ce n'est pas facile, mais j'y prends beaucoup de plaisir.",
  ),
  // Menengah
  speak(
    S1,
    2,
    "L'examinateur vous demande : « Racontez-moi un moment important de votre vie. Pourquoi a-t-il compté pour vous ? »",
    [...ENTRETIEN_CHECK, "Passé composé untuk kejadian, imparfait untuk suasana, plus-que-parfait untuk yang lebih dulu (j'avais travaillé…).", "Menjelaskan arti momen itu (Ce moment a compté parce que…)."],
    "Un moment très important pour moi, c'est le jour où j'ai obtenu mon diplôme, il y a deux ans. J'avais travaillé très dur pendant quatre ans, et j'étais la première personne de ma famille à finir l'université. Ce jour-là, mes parents étaient venus de notre village, ils avaient mis leurs plus beaux vêtements. Quand on a appelé mon nom, j'ai vu ma mère pleurer de joie. Ce moment a compté parce que j'ai compris que tous nos sacrifices avaient servi à quelque chose. Depuis, j'ai beaucoup plus confiance en moi.",
  ),
  speak(
    S1,
    2,
    "L'examinateur vous demande : « Depuis quand apprenez-vous le français ? Comment l'apprenez-vous, et quelles difficultés rencontrez-vous ? »",
    [...ENTRETIEN_CHECK, "Depuis + durasi dengan présent (J'apprends le français depuis…).", "Strategi belajar dan satu kesulitan konkret."],
    "J'apprends le français depuis deux ans. J'ai commencé à l'Institut français de Bandung, et maintenant je suis aussi des cours en ligne. Pour progresser, je regarde des séries françaises avec les sous-titres et j'écoute des podcasts dans le bus. La plus grande difficulté pour moi, c'est la prononciation, surtout les voyelles nasales, comme dans « pain » et « pont ». La grammaire est difficile aussi, par exemple le subjonctif. Mais j'en fais un peu chaque jour, et je commence à comprendre les gens même quand ils parlent vite.",
  ),
  // Mahir
  speak(
    S1,
    3,
    "L'examinateur vous demande : « Si vous pouviez vivre une année dans un autre pays, lequel choisiriez-vous ? Pourquoi ? »",
    [...ENTRETIEN_CHECK, "Si + imparfait, lalu conditionnel (Si je pouvais…, je choisirais…).", "Dua atau tiga alasan dan satu kekurangan."],
    "Si je pouvais vivre une année à l'étranger, je choisirais le Canada, et plus précisément le Québec. D'abord, j'y pratiquerais le français tous les jours, ce qui m'aiderait énormément. Ensuite, j'aimerais découvrir un climat très différent du mien. En Indonésie, il fait chaud toute l'année, alors je serais curieux de vivre un vrai hiver, avec de la neige ! Je travaillerais peut-être dans un café pour payer mon logement, et le week-end, je ferais des randonnées dans les parcs nationaux. Le seul problème, c'est que ma famille me manquerait beaucoup.",
  ),
  speak(
    S1,
    3,
    "L'examinateur vous demande : « Quels sont vos projets pour les prochaines années ? Qu'est-ce qu'il faut que vous fassiez pour les réaliser ? »",
    [...ENTRETIEN_CHECK, "Il faut que / il faudra que + subjonctif (que je fasse, que j'économise).", "Penanda waktu masa depan (l'année prochaine, d'ici cinq ans)."],
    "Dans les prochaines années, j'aimerais ouvrir une petite agence de voyage spécialisée dans le tourisme responsable. Pour réaliser ce projet, il faut d'abord que je finisse ma formation en gestion, l'année prochaine. Ensuite, il faudra que je fasse un stage dans une agence pour apprendre le métier, et que j'économise de l'argent, parce qu'ouvrir une entreprise coûte cher. Il faut aussi que j'améliore mon français et mon anglais, car beaucoup de mes clients seraient des touristes européens. Je sais que ce sera difficile, mais je suis très motivée.",
  ),
];

const INTER_CHECK = [
  "Menjelaskan situasi dengan jelas sejak awal.",
  "Menanggapi reaksi penguji, bukan hanya menghafal rencana.",
  "Register sesuai (tu untuk teman, vous untuk petugas atau atasan).",
  "Mengakhiri dengan kesepakatan atau solusi.",
];

const interaction: Question[] = [
  // Dasar
  speak(
    S2,
    1,
    "Vous avez emprunté un livre à un ami français (l'examinateur) et vous l'avez perdu. Vous lui expliquez la situation, vous vous excusez et vous proposez une solution.",
    [...INTER_CHECK, "Meminta maaf (Je suis vraiment désolé(e)…).", "Menceritakan kejadian dengan passé composé.", "Mengusulkan ganti rugi (Je te propose de…)."],
    "Salut Thomas, je dois te dire quelque chose d'un peu gênant. Tu te souviens du livre de photos que tu m'as prêté le mois dernier ? Eh bien, je crois que je l'ai oublié dans le train la semaine dernière. Je suis vraiment désolée. J'ai appelé le service des objets trouvés, mais personne ne l'a rapporté. … Oui, je sais qu'il comptait beaucoup pour toi. Je te propose de t'en acheter un neuf, je l'ai vu sur internet. … Tu préfères en choisir un autre ? Pas de problème, on peut aller ensemble à la librairie samedi. Encore pardon !",
  ),
  speak(
    S2,
    1,
    "Vous venez d'arriver dans une ville française et vous voulez vous inscrire dans une salle de sport. Vous posez des questions à l'employé (l'examinateur) sur les horaires, les tarifs et les cours, puis vous choisissez une formule.",
    [...INTER_CHECK, "Pertanyaan sopan (Est-ce que… ? Je voudrais savoir si…).", "Conditionnel sopan (je préférerais, j'aimerais).", "Memilih dan memberi alasan."],
    "Bonjour madame. Je viens d'emménager dans le quartier et je voudrais m'inscrire à la salle de sport. Quels sont vos horaires ? … Et le week-end ? D'accord. Combien coûte l'abonnement ? … Il existe un abonnement sans engagement ? Je préférerais, parce que je ne sais pas encore combien de temps je resterai dans la ville. Est-ce que les cours collectifs sont compris dans le prix ? J'aimerais essayer le yoga. … Très bien, je prends la formule mensuelle avec les cours. Est-ce que je peux faire une séance d'essai avant de payer ?",
  ),
  // Menengah
  speak(
    S2,
    2,
    "Votre colocataire (l'examinateur) ne participe presque jamais au ménage. Vous lui en parlez calmement et vous proposez une nouvelle organisation.",
    [...INTER_CHECK, "Menyampaikan masalah tanpa menyerang (J'ai l'impression que…).", "Usul dengan je propose que + subjonctif (qu'on fasse…).", "Menerima usul balik dan berkompromi."],
    "Dis, Léa, je peux te parler deux minutes ? C'est à propos du ménage. Depuis quelques semaines, j'ai l'impression d'être la seule à nettoyer la cuisine et la salle de bains. … Oui, je sais que tu as beaucoup de travail en ce moment, moi aussi. Mais hier, il y avait encore la vaisselle de dimanche dans l'évier. Je propose qu'on fasse un planning. Une semaine, tu t'occupes de la cuisine et moi de la salle de bains, et la semaine suivante, on échange. … Tu préfères qu'on fasse tout le ménage ensemble le samedi matin ? Pourquoi pas, c'est même plus sympa. On essaie comme ça pendant un mois ?",
  ),
  speak(
    S2,
    2,
    "Vous avez réservé un voyage dans une agence, mais vous devez l'annuler pour une raison familiale. L'employé de l'agence (l'examinateur) refuse de vous rembourser. Vous essayez de le convaincre.",
    [...INTER_CHECK, "Menjelaskan alasan dan bukti (J'ai un certificat…).", "Mengusulkan pilihan lain (est-ce que je pourrais… ? ou bien…).", "Tetap sopan saat ditolak."],
    "Bonjour monsieur. J'ai réservé chez vous un voyage en Grèce pour le quinze juin, mais ma mère vient d'être hospitalisée et je dois rester auprès d'elle. Je voudrais donc annuler et être remboursée. … Je comprends que les conditions prévoient des frais, mais c'est une urgence familiale. J'ai un certificat de l'hôpital, je peux vous l'envoyer aujourd'hui. … Si un remboursement complet n'est pas possible, est-ce que je pourrais reporter le voyage à l'automne ? Ou bien recevoir un avoir pour un prochain voyage ? … Un avoir valable un an, ça me convient. Vous pouvez me le confirmer par écrit ?",
  ),
  // Mahir
  speak(
    S2,
    3,
    "Vous travaillez dans une entreprise française. Votre responsable (l'examinateur) vous demande de travailler ce samedi, mais vous avez un engagement familial très important. Vous refusez poliment et vous négociez une solution.",
    [...INTER_CHECK, "Menolak dengan sopan tapi tegas (Je comprends que… mais…).", "Alternatif dengan conditionnel (je pourrais…).", "Subjonctif setelah je comprends que / il faut que."],
    "Bonjour madame Girard, vous vouliez me voir ? … Travailler ce samedi ? Je comprends que le dossier soit urgent, mais ce week-end, c'est le mariage de mon frère, et je suis son témoin. Je ne peux vraiment pas être absente. … Je vous propose plutôt de rester plus tard jeudi et vendredi soir. Comme ça, je pourrais avancer la plus grande partie du dossier. Et si c'est nécessaire, je peux aussi travailler dimanche après-midi depuis chez moi. … Bien sûr, je comprends que vous ayez besoin d'une garantie. Je m'engage à vous envoyer le dossier terminé lundi à neuf heures. Ça vous convient ?",
  ),
  speak(
    S2,
    3,
    "Votre ami français (l'examinateur) veut arrêter ses études, à six mois du diplôme, pour lancer son entreprise. Vous n'êtes pas d'accord. Vous essayez de le faire réfléchir sans le vexer.",
    [...INTER_CHECK, "Mengakui ide teman sebelum membantah (Je trouve l'idée géniale, mais…).", "Saran dengan à ta place, je… / tu pourrais…", "Il faudrait que + subjonctif."],
    "Attends, Hugo, tu veux vraiment arrêter tes études maintenant, à six mois du diplôme ? … Je comprends que ton projet de food truck te passionne, et je trouve l'idée géniale. Mais à ta place, je finirais d'abord mon master. Ça ne représente que quelques mois, et si ton entreprise ne marche pas, tu auras au moins un diplôme. … Tu dis que l'occasion ne se présentera pas deux fois ? Peut-être, mais tu pourrais commencer le week-end, pour tester ton idée, tout en terminant tes cours. … Et l'argent, tu y as pensé ? Il faudrait que tu fasses un budget précis avant de te lancer. Je peux t'aider, si tu veux. On en reparle ce week-end ?",
  ),
];

const POV_CHECK = [
  "Memperkenalkan tema dokumen dengan kata sendiri (Ce document parle de…).",
  "Pendapat jelas (Je pense que…, À mon avis…, Personnellement…).",
  "Dua argumen dengan contoh dari pengalaman atau negaramu.",
  "Penghubung (d'abord, ensuite, par contre, donc) dan kesimpulan.",
];

const pointDeVue: Question[] = [
  // Dasar
  speak(
    S3,
    1,
    "Dégagez le thème du document, puis dites si vous êtes pour ou contre la présence d'animaux dans les classes. Justifiez votre opinion avec des exemples.",
    [...POV_CHECK, "Menanggapi kekhawatiran orang tua yang disebut dokumen."],
    "Ce document parle des animaux qui vivent dans les classes de certaines écoles primaires, en Belgique. Ce sont les enfants qui s'en occupent. Personnellement, je suis plutôt pour cette idée. D'abord, s'occuper d'un animal apprend aux enfants à être responsables. Quand j'étais petit, nous avions un poisson à la maison, et c'était moi qui devais le nourrir chaque matin. J'étais très fier ! Ensuite, les animaux peuvent calmer les enfants stressés. Par contre, je comprends l'inquiétude des parents. Il faudrait donc choisir des animaux qui ne provoquent pas d'allergies, comme les poissons, et bien nettoyer la classe. En conclusion, c'est une bonne expérience, si elle est bien organisée.",
    "Des animaux à l'école\nDans plusieurs écoles primaires de Belgique, des lapins, des poissons ou des cochons d'Inde vivent dans les classes. Les élèves s'en occupent à tour de rôle : ils leur donnent à manger et nettoient leur cage. Selon les enseignants, les enfants deviennent plus responsables et plus calmes. Mais certains parents s'inquiètent pour l'hygiène et les allergies.",
  ),
  speak(
    S3,
    1,
    "Dégagez le thème du document. Selon vous, est-il important de connaître ses voisins ? Comment cela se passe-t-il dans votre pays ?",
    [...POV_CHECK, "Membandingkan dengan kebiasaan di negaramu."],
    "Ce document présente la fête des voisins, une fête où les habitants d'un immeuble ou d'une rue partagent un repas pour mieux se connaître. À mon avis, c'est très important de connaître ses voisins. D'abord, on peut s'entraider. Par exemple, quand je pars en vacances, ma voisine arrose mes plantes, et moi, je l'aide à porter ses courses. Ensuite, comme le dit le document, cela permet de lutter contre la solitude des personnes âgées. En Indonésie, dans les quartiers traditionnels, les voisins se connaissent bien : on prépare des repas ensemble pour les fêtes et on nettoie le quartier ensemble, c'est le gotong royong. Mais dans les grandes villes, avec les immeubles modernes, c'est moins le cas. Une fête comme celle-ci serait une bonne idée chez nous aussi.",
    "La fête des voisins\nChaque année, à la fin du mois de mai, des millions de personnes participent à la fête des voisins. Dans la cour d'un immeuble ou dans la rue, chacun apporte un plat ou une boisson à partager. L'objectif : apprendre à se connaître et créer des liens dans le quartier. Pour les organisateurs, c'est aussi un moyen de lutter contre la solitude, surtout chez les personnes âgées.",
  ),
  // Menengah
  speak(
    S3,
    2,
    "Dégagez le thème du document, puis donnez votre opinion : faut-il interdire les écrans pendant les repas ?",
    [...POV_CHECK, "Pendapat bernuansa (Cela dit…, je ne serais pas aussi strict…).", "Mengambil satu informasi dari dokumen untuk mendukung argumen."],
    "Ce document aborde une habitude de plus en plus fréquente : manger devant un écran, que ce soit la télévision ou un téléphone. Selon une enquête, c'est le cas d'un repas familial sur deux. Pour ma part, je pense qu'il faut éviter les écrans à table, au moins pendant le dîner. Premièrement, le repas est souvent le seul moment de la journée où toute la famille est réunie. Si chacun regarde son téléphone, on ne se parle plus. Chez mes parents, les téléphones restent dans un panier pendant le repas. Au début, mon petit frère protestait, mais maintenant, nous discutons beaucoup plus. Deuxièmement, comme le disent les nutritionnistes, on mange trop vite devant un écran. Cela dit, je ne serais pas aussi strict pour un repas exceptionnel : regarder un match en mangeant une pizza, c'est aussi un moment de partage. Donc, pas d'interdiction totale, mais une règle pour le quotidien.",
    "Manger devant les écrans\nSelon une enquête récente, un repas familial sur deux se déroule aujourd'hui devant la télévision ou avec un téléphone sur la table. Les nutritionnistes s'en inquiètent : devant un écran, on mange plus vite, on mange plus et on parle moins. Certaines familles ont décidé d'instaurer une règle simple : pas d'écran à table. D'autres pensent qu'un film regardé ensemble peut aussi être un moment de partage.",
  ),
  speak(
    S3,
    2,
    "Dégagez le thème du document. Achetez-vous des objets d'occasion ? Pensez-vous que ce soit vraiment une bonne chose pour l'environnement ?",
    [...POV_CHECK, "Menanggapi poin kritis di akhir dokumen.", "Kesimpulan bersyarat (à condition de…)."],
    "Ce document parle du succès des achats d'occasion en France, notamment grâce aux applications de vente entre particuliers. J'achète moi-même beaucoup d'objets d'occasion, surtout des livres et des vêtements. J'y vois deux avantages. D'abord, c'est moins cher : l'année dernière, j'ai acheté un ordinateur portable presque neuf pour la moitié de son prix. Ensuite, on donne une seconde vie aux objets au lieu de les jeter, ce qui est bon pour la planète. Cependant, le document soulève un point intéressant. Si on achète d'occasion seulement pour revendre et racheter toujours plus, on ne consomme pas moins, on consomme autrement. Dans ce cas, l'effet sur l'environnement est limité. Je pense donc que l'occasion est une bonne chose, à condition de se demander avant chaque achat si on en a vraiment besoin.",
    "Acheter d'occasion, la nouvelle mode\nVêtements, téléphones, meubles : les Français achètent de plus en plus d'objets d'occasion. Les applications de vente entre particuliers connaissent un succès énorme, surtout chez les moins de trente-cinq ans. Pour certains, c'est une façon de faire des économies ; pour d'autres, un geste pour l'environnement. Mais les spécialistes remarquent que beaucoup d'acheteurs revendent rapidement ce qu'ils achètent… pour acheter encore plus.",
  ),
  // Mahir
  speak(
    S3,
    3,
    "Dégagez le thème du document, puis présentez votre point de vue de manière argumentée : peut-on motiver les élèves avec de l'argent ?",
    [...POV_CHECK, "Konsesi dengan subjonctif (Je comprends que l'absentéisme soit…).", "Usul solusi lain dengan conditionnel (il vaudrait mieux…)."],
    "Ce document évoque une expérience menée dans un lycée professionnel : donner de l'argent à une classe si les élèves venaient régulièrement en cours. Les résultats n'ont pas été très convaincants, et l'idée a été critiquée par les enseignants. Personnellement, je suis contre ce système, pour deux raisons. D'abord, l'argent crée une motivation qui ne dure pas. Si les élèves viennent seulement pour être payés, que se passera-t-il quand l'argent s'arrêtera ? Ensuite, cela donne un mauvais message : apprendre deviendrait un travail payé, et non une chance pour son avenir. Pourtant, je comprends que l'absentéisme soit un vrai problème et qu'il faille trouver des solutions. À mon avis, il vaudrait mieux rendre les cours plus concrets, par exemple avec des stages en entreprise, ou proposer un suivi personnalisé. Dans mon lycée, en Indonésie, un professeur appelait les parents dès la première absence, et cela fonctionnait très bien. En conclusion, il faut que l'école donne du sens à l'apprentissage, pas qu'elle achète la présence des élèves.",
    "Payer les élèves pour qu'ils viennent en cours ?\nPour lutter contre l'absentéisme, un lycée professionnel a testé une idée qui a fait polémique : verser une somme d'argent à une classe si les élèves étaient présents et ponctuels. Les résultats ont été mitigés : l'assiduité a légèrement augmenté, mais de nombreux enseignants ont critiqué le principe. Selon eux, l'école doit donner envie d'apprendre, pas acheter la présence des élèves.",
  ),
  speak(
    S3,
    3,
    "Dégagez le thème du document, puis donnez votre opinion de façon argumentée : faut-il renoncer à l'avion pour protéger la planète ?",
    [...POV_CHECK, "Struktur dua sisi (D'un côté… De l'autre…).", "Contoh dari situasi geografis negaramu."],
    "Ce document traite de l'impact de l'avion sur le climat et du choix de certains voyageurs, notamment en Suède, de ne plus prendre l'avion. C'est une question qui me touche, parce que je viens d'un pays composé de milliers d'îles. Je pense qu'il faut réduire nos voyages en avion, mais qu'on ne peut pas y renoncer complètement. D'un côté, les chiffres du document sont impressionnants, et quand le train existe, il faut le choisir. En Europe, par exemple, on peut facilement aller de Paris à Londres ou à Barcelone en train. De l'autre côté, en Indonésie, pour aller de Jakarta en Papouasie, il n'y a souvent pas d'autre solution que l'avion, ou alors un bateau qui met plusieurs jours. Par ailleurs, voyager permet de découvrir d'autres cultures, et ce serait dommage que ce soit réservé à ceux qui ont beaucoup de temps. À mon avis, la solution serait de voyager moins souvent, mais plus longtemps, et que les gouvernements investissent davantage dans les trains rapides. En conclusion, il ne faut pas avoir honte de prendre l'avion, mais il faut le prendre de manière raisonnable.",
    "Prendre moins l'avion ?\nUn aller-retour Paris–New York en avion émet autant de CO2 qu'une voiture qui roule pendant plusieurs mois. Face à ce constat, certains voyageurs ont choisi de renoncer à l'avion et privilégient le train, même pour de longues distances. En Suède, ce mouvement a même un nom : la « honte de prendre l'avion ». Mais pour beaucoup, voyager loin reste un rêve, et le train est souvent plus cher et plus long.",
  ),
];

// ================================================================

export const delfB1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...documents,
    ...radio,
    ...conversation,
    ...selectionner,
    ...article,
    ...argumentatif,
    ...essai,
    ...entretien,
    ...interaction,
    ...pointDeVue,
  ],
  taskGroups: [
    { name: "Compréhension de l'oral", tasks: [O_DOC, O_RAD, O_CONV] },
    { name: "Compréhension des écrits", tasks: [E_SEL, E_ART, E_ARG] },
    { name: "Production écrite", tasks: [W_ESS] },
    { name: "Production orale", tasks: [S1, S2, S3] },
    // Bukan bagian resmi DELF, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammaire et vocabulaire (latihan dasar)", tasks: ["Grammaire", "Connecteurs", "Vocabulaire"] },
  ],
  taskAlias: {
    // Soal lama: wawancara café réparation, siaran radio, pengumuman bandara, dialog covoiturage.
    "Compréhension de l'oral": O_RAD,
    // Soal lama: pengumuman perpustakaan dan dua percakapan pendek.
    "Compréhension orale": O_CONV,
    // Soal lama: artikel semaine de quatre jours dan teks covoiturage.
    "Compréhension des écrits": E_ART,
    // Soal lama: iklan colocation dan email permintaan informasi.
    "Compréhension écrite": E_SEL,
    "Essai argumenté": W_ESS,
    "Production orale: exercice en interaction": S2,
    "Production orale: expression d'un point de vue": S3,
  },
};
