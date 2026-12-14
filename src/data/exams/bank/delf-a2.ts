import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DELF A2: soal per jenis latihan di empat épreuve resmi, bertahap dari
 * Dasar (dokumen pendek, satu informasi) ke Menengah (beberapa informasi) dan
 * Mahir (dokumen lebih panjang dengan pengecoh, mis. rencana yang berubah). Semua
 * soal, rekaman, dan dokumen ditulis tim Tutur meniru jenis latihan resmi, bukan
 * salinan soal resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

// ---------- Nama jenis latihan ----------

const O_ANN = "Annonces publiques";
const O_REP = "Messages sur répondeur";
const O_RAD = "Émissions de radio";
const O_CONV = "Conversations";
const E_ORI = "Lire pour s'orienter";
const E_INS = "Lire des instructions";
const E_INF = "Lire pour s'informer";
const E_COR = "Correspondance";
const W_RAC = "Raconter un événement";
const W_REP = "Répondre à une invitation / un courriel";
const S1 = "Entretien dirigé";
const S2 = "Monologue suivi";
const S3 = "Exercice en interaction";

// ---------- Pembuat soal ----------

/** Satu rekaman atau dokumen untuk satu sampai tiga soal pilihan ganda (opsi pertama benar). */
const doc =
  (task: string, key: "audio" | "passage") =>
  (level: Lv, text: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, [key]: text, prompt: q, opts, explain }));

const oAnn = doc(O_ANN, "audio");
const oRep = doc(O_REP, "audio");
const oRad = doc(O_RAD, "audio");
const oConv = doc(O_CONV, "audio");
const eOri = doc(E_ORI, "passage");
const eIns = doc(E_INS, "passage");
const eInf = doc(E_INF, "passage");
const eCor = doc(E_COR, "passage");

/** Memilih iklan A–D: urutan opsi tetap, kunci ditulis eksplisit. */
const ADS = ["Annonce A", "Annonce B", "Annonce C", "Annonce D"];
const pickAd = (level: Lv, passage: string, prompt: string, answer: number, explain: string): Question => ({
  type: "mc",
  task: E_ORI,
  level,
  passage,
  prompt,
  options: ADS,
  answer,
  explain,
});

const write = (task: string, level: Lv, prompt: string, checklist: string[], model: string, passage?: string): Question => ({
  type: "write",
  task,
  level,
  prompt: `${prompt} Écrivez 60 mots minimum.`,
  ...(passage ? { passage } : {}),
  minWords: 60,
  minutes: 22,
  checklist: [...checklist, "Minimal 60 kata."],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  ...(task === S1 ? {} : { prepSeconds: 120 }),
  speakSeconds: task === S1 ? 90 : task === S2 ? 120 : 180,
  checklist,
  model,
});

// ================================================================
// Compréhension de l'oral
// ================================================================

const annonces: Question[] = [
  // Dasar
  ...oAnn(1, "Mesdames et messieurs, le train à destination de Lille, prévu à dix heures quinze, partira de la voie huit. Merci de votre attention.", [
    {
      q: "De quelle voie part le train pour Lille ?",
      opts: ["Voie 8", "Voie 10", "Voie 15"],
      explain: "« Partira de la voie huit » = berangkat dari jalur 8. Angka 10 dan 15 berasal dari jam keberangkatan (10.15).",
    },
  ]),
  ...oAnn(1, "Chers clients, aujourd'hui seulement, au rayon boulangerie, pour deux baguettes achetées, la troisième est offerte !", [
    {
      q: "Qu'est-ce qui est offert ?",
      opts: ["La troisième baguette", "Deux baguettes", "Un croissant"],
      explain: "Beli dua baguette, « la troisième est offerte » : baguette ketiga gratis.",
    },
  ]),
  ...oAnn(1, "Votre attention, s'il vous plaît. Le parking du centre commercial est complet. Merci d'utiliser le parking souterrain, à côté de la pharmacie.", [
    {
      q: "Où faut-il garer sa voiture ?",
      opts: ["Dans le parking souterrain", "Dans le parking du centre commercial", "Dans la rue"],
      explain: "Parkir pusat belanja penuh (complet); pengunjung diminta memakai « le parking souterrain » (parkir bawah tanah).",
    },
  ]),
  // Menengah
  ...oAnn(
    2,
    "Mesdames et messieurs, les passagers du vol sept cent douze à destination de Nice sont priés de se présenter à la porte vingt-trois. L'embarquement, prévu à quatorze heures dix, commencera à quatorze heures quarante. Nous vous prions de nous excuser.",
    [
      {
        q: "À quelle porte les passagers doivent-ils aller ?",
        opts: ["Porte 23", "Porte 712", "Porte 13"],
        explain: "« Se présenter à la porte vingt-trois » = gerbang 23. 712 adalah nomor penerbangan.",
      },
      {
        q: "À quelle heure commence l'embarquement ?",
        opts: ["14 h 40", "14 h 10", "15 h 10"],
        explain: "Semula « prévu à quatorze heures dix » (14.10), tetapi kini « commencera à quatorze heures quarante » (14.40). 15.10 tidak disebut.",
      },
    ],
  ),
  ...oAnn(2, "Votre attention, s'il vous plaît. Le petit Hugo, cinq ans, attend ses parents à l'accueil du magasin, près de l'entrée principale. Il porte un pull rouge et un pantalon bleu.", [
    {
      q: "Où les parents d'Hugo doivent-ils aller ?",
      opts: ["À l'accueil, près de l'entrée", "À la caisse numéro cinq", "Au rayon des vêtements"],
      explain: "Hugo menunggu « à l'accueil du magasin, près de l'entrée principale ». Angka lima adalah umurnya.",
    },
  ]),
  // Mahir
  ...oAnn(
    3,
    "Bonsoir à tous et bienvenue au festival de musique de la ville. À cause de la pluie, le concert de jazz de ce soir n'a pas lieu sur la place du Marché. Il a lieu dans la salle des fêtes, à côté de la mairie. L'heure ne change pas, vingt heures trente, et les billets restent valables. Par contre, le concert de rock de demain est annulé. Vous pouvez vous faire rembourser à l'office de tourisme.",
    [
      {
        q: "Où a lieu le concert de jazz ce soir ?",
        opts: ["Dans la salle des fêtes", "Sur la place du Marché", "À l'office de tourisme"],
        explain: "Karena hujan, konser jazz pindah dari place du Marché ke « la salle des fêtes, à côté de la mairie ».",
      },
      {
        q: "Les personnes qui ont un billet pour le concert de rock peuvent…",
        opts: ["se faire rembourser à l'office de tourisme.", "aller au concert de jazz gratuitement.", "échanger leur billet à la mairie."],
        explain: "Konser rock dibatalkan; « vous pouvez vous faire rembourser à l'office de tourisme » (uang dikembalikan).",
      },
    ],
  ),
  ...oAnn(
    3,
    "Information voyageurs. En raison de travaux, aucun train ne circule entre Lyon et Grenoble ce week-end. Des cars remplacent les trains. Ils partent toutes les heures devant la gare, côté sortie nord. Attention, le voyage dure trente minutes de plus que d'habitude.",
    [
      {
        q: "Comment peut-on aller de Lyon à Grenoble ce week-end ?",
        opts: ["En car, devant la sortie nord de la gare", "En train, toutes les heures", "En car, depuis le centre-ville"],
        explain: "Tidak ada kereta (aucun train); bus pengganti (cars) berangkat « devant la gare, côté sortie nord ».",
      },
    ],
  ),
  // Tambahan: Dasar
  ...oAnn(1, "Chers clients, pour attendre moins longtemps, allez à la caisse numéro six. Elle vient d'ouvrir, à côté du rayon des fruits.", [
    {
      q: "Où les clients peuvent-ils payer plus vite ?",
      opts: ["À la caisse 6", "Au rayon des fruits", "À l'accueil"],
      explain: "Kasir nomor 6 baru buka (elle vient d'ouvrir). Rayon buah hanya penunjuk letaknya (à côté de = di sebelah), bukan tempat membayar. Accueil tidak disebut.",
    },
  ]),
  ...oAnn(1, "Bienvenue au musée des Beaux-Arts. La visite guidée en français commence à quinze heures, devant le grand escalier. Elle est gratuite.", [
    {
      q: "Où commence la visite guidée ?",
      opts: ["Devant le grand escalier", "À l'entrée du musée", "Dans la boutique du musée"],
      explain: "« Commence à quinze heures, devant le grand escalier » : di depan tangga besar. Pintu masuk dan toko museum tidak disebut sebagai tempat berkumpul.",
    },
  ]),
  // Tambahan: Mahir
  ...oAnn(
    3,
    "Chers clients, aujourd'hui, notre magasin fête ses dix ans. Jusqu'à dix-huit heures, tous les jouets sont à moitié prix, sauf les jeux vidéo. À seize heures, un clown offre des ballons aux enfants devant l'entrée. Et pour tout achat de plus de cinquante euros, le parking est gratuit. Pour cela, montrez votre ticket de parking à la caisse.",
    [
      {
        q: "Quels articles ne sont pas à moitié prix ?",
        opts: ["Les jeux vidéo", "Les jeux de société", "Les poupées"],
        explain: "Semua mainan setengah harga « sauf les jeux vidéo » (kecuali gim video). Jeux de société (permainan papan) dan poupées (boneka) termasuk jouets, jadi tetap diskon.",
      },
      {
        q: "Comment peut-on avoir le parking gratuit ?",
        opts: ["Acheter pour plus de 50 € et montrer son ticket à la caisse", "Venir avant 16 h avec des enfants", "Acheter un jouet avant 18 h"],
        explain: "Parkir gratis « pour tout achat de plus de cinquante euros », dengan menunjukkan tiket parkir di kasir. Pukul 16.00 adalah jam badut membagi balon; pukul 18.00 adalah batas diskon mainan, bukan syarat parkir.",
      },
    ],
  ),
];

const repondeur: Question[] = [
  // Dasar
  ...oRep(1, "Salut, c'est Nadia. Je suis désolée, je vais être en retard. Mon bus n'arrive pas. Je serai au café vers dix-huit heures trente. À tout à l'heure !", [
    {
      q: "Pourquoi Nadia va-t-elle être en retard ?",
      opts: ["Son bus n'arrive pas.", "Elle a trop de travail.", "Elle est malade."],
      explain: "« Mon bus n'arrive pas » : busnya belum datang.",
    },
  ]),
  ...oRep(1, "Bonjour monsieur Petit, ici la librairie Page d'or. Le livre que vous avez commandé est arrivé. Vous pouvez venir le chercher à partir de demain. Bonne journée !", [
    {
      q: "Pourquoi la librairie téléphone-t-elle à monsieur Petit ?",
      opts: ["Son livre est arrivé.", "Son livre n'est plus disponible.", "La librairie ferme demain."],
      explain: "« Le livre que vous avez commandé est arrivé » : buku pesanannya sudah datang.",
    },
  ]),
  ...oRep(1, "Coucou maman, c'est Léo. Ce soir, je dîne chez Thomas. On prépare ensemble l'examen de maths. Je rentre vers vingt-deux heures. Bisous !", [
    {
      q: "Où Léo dîne-t-il ce soir ?",
      opts: ["Chez Thomas", "À la maison", "Au restaurant"],
      explain: "« Ce soir, je dîne chez Thomas » : makan malam di rumah Thomas.",
    },
  ]),
  // Menengah
  ...oRep(
    2,
    "Bonjour madame Garnier, ici le garage Moreau. Votre voiture est prête, mais il y a un problème avec les freins. Nous pouvons les changer jeudi matin. Ça coûte cent vingt euros. Rappelez-nous pour nous dire si vous êtes d'accord. Merci !",
    [
      {
        q: "Quel est le problème de la voiture ?",
        opts: ["Les freins", "Les pneus", "Une porte"],
        explain: "« Il y a un problème avec les freins » : masalahnya rem.",
      },
      {
        q: "Qu'est-ce que madame Garnier doit faire ?",
        opts: ["Rappeler le garage", "Venir jeudi soir", "Payer cent euros tout de suite"],
        explain: "« Rappelez-nous pour nous dire si vous êtes d'accord » : ia diminta menelepon balik.",
      },
    ],
  ),
  ...oRep(2, "Salut Julien, c'est Camille. Pour le pique-nique de dimanche, on ne se retrouve plus au parc. Il y a un marathon dans le parc toute la journée. On se retrouve au bord du lac, à midi, devant le petit pont. À dimanche !", [
    {
      q: "Pourquoi le lieu du pique-nique change ?",
      opts: ["Il y a une course dans le parc.", "Il va pleuvoir.", "Le parc est fermé pour travaux."],
      explain: "Ada maraton (marathon = lomba lari, une course) di taman, jadi piknik pindah ke tepi danau.",
    },
  ]),
  // Mahir
  ...oRep(
    3,
    "Bonjour, ici le cabinet du docteur Benali. Nous vous appelons pour votre rendez-vous de lundi à neuf heures. Le docteur est absent lundi. Nous vous proposons mardi à neuf heures ou mercredi à seize heures. Si ces horaires ne vous conviennent pas, vous pouvez aussi prendre rendez-vous sur notre site internet. N'oubliez pas d'apporter votre carte vitale et vos dernières analyses. Merci.",
    [
      {
        q: "Pourquoi le cabinet téléphone ?",
        opts: ["Le rendez-vous de lundi est annulé.", "Les analyses sont prêtes.", "Le docteur change d'adresse."],
        explain: "« Le docteur est absent lundi » : janji Senin batal, lalu ditawarkan jadwal lain.",
      },
      {
        q: "Qu'est-ce que le patient doit apporter ?",
        opts: ["Sa carte vitale et ses analyses", "Une ordonnance et sa carte vitale", "Ses analyses et une photo"],
        explain: "« Apporter votre carte vitale et vos dernières analyses » : kartu asuransi kesehatan dan hasil tes lab terakhir.",
      },
    ],
  ),
  ...oRep(
    3,
    "Salut Inès, c'est Hugo. Je t'appelle pour ton déménagement de samedi. Finalement, je ne peux pas venir le matin, je travaille jusqu'à midi. Mais je peux venir l'après-midi avec la voiture de mon frère. Elle est plus grande que la mienne. Je t'apporte aussi des cartons. Rappelle-moi ce soir après vingt heures.",
    [
      {
        q: "Qu'est-ce que Hugo propose ?",
        opts: ["Venir l'après-midi avec une grande voiture", "Venir le matin avec son frère", "Prêter sa voiture à Inès"],
        explain: "Pagi ia bekerja; ia datang « l'après-midi avec la voiture de mon frère », yang lebih besar dari mobilnya.",
      },
    ],
  ),
  // Tambahan: Dasar
  ...oRep(1, "Bonsoir Sophie, c'est Martine, ta voisine du premier étage. Ce matin, le facteur a laissé un colis pour toi chez moi. Tu peux venir le chercher ce soir, après dix-neuf heures.", [
    {
      q: "Qu'est-ce que Martine a pour Sophie ?",
      opts: ["Un colis", "Une lettre", "Ses clés"],
      explain: "Tukang pos (le facteur) menitipkan « un colis » (paket), bukan surat. Kunci tidak disebut sama sekali.",
    },
  ]),
  ...oRep(1, "Salut Bastien, c'est Karim. Tu as oublié ton parapluie chez moi hier soir. Je te le rapporte demain matin au bureau. Bonne soirée !", [
    {
      q: "Qu'est-ce que Bastien a oublié chez Karim ?",
      opts: ["Son parapluie", "Son téléphone", "Son manteau"],
      explain: "« Tu as oublié ton parapluie chez moi » : payungnya tertinggal. Telepon dan mantel tidak disebut.",
    },
  ]),
  // Tambahan: Menengah
  ...oRep(
    2,
    "Bonjour madame Lopez, ici le secrétariat de l'école Jean Moulin. Votre fils Théo a mal au ventre depuis la récréation. Il est maintenant à l'infirmerie. Il n'a pas de fièvre, mais il veut rentrer à la maison. Est-ce que vous pouvez venir le chercher avant midi ? Merci de nous rappeler rapidement.",
    [
      {
        q: "Où est Théo maintenant ?",
        opts: ["À l'infirmerie de l'école", "Dans sa classe", "Chez le médecin"],
        explain: "« Il est maintenant à l'infirmerie » : ruang kesehatan sekolah. Ia tidak lagi di kelas, dan dokter tidak disebut.",
      },
      {
        q: "Qu'est-ce que l'école demande à madame Lopez ?",
        opts: ["De venir chercher Théo avant midi", "D'apporter des médicaments", "D'emmener Théo chez le médecin"],
        explain: "« Est-ce que vous pouvez venir le chercher avant midi ? » : menjemput Théo sebelum pukul 12. Obat dan dokter tidak diminta.",
      },
    ],
  ),
  // Tambahan: Mahir
  ...oRep(
    3,
    "Bonjour monsieur Diallo, ici Sandrine, de l'agence Évasion. Je vous appelle pour votre voyage à Lisbonne. Votre vol du vendredi matin est annulé. Nous avons deux solutions. Vous pouvez partir la veille, le jeudi soir, sans payer plus. Ou vous pouvez partir le samedi matin, et dans ce cas, nous vous remboursons la nuit d'hôtel du vendredi. Votre hôtel, lui, ne change pas. Merci de me rappeler avant mercredi midi. Sans réponse de votre part, je réserve le vol du samedi.",
    [
      {
        q: "Qu'est-ce que l'agence propose à monsieur Diallo ?",
        opts: ["Partir un jour plus tôt ou un jour plus tard", "Changer d'hôtel à Lisbonne", "Partir le vendredi soir"],
        explain: "Pilihannya Kamis malam (la veille = sehari sebelumnya) atau Sabtu pagi (sehari sesudahnya). Hotelnya « ne change pas », dan Jumat malam tidak ditawarkan.",
      },
      {
        q: "Si monsieur Diallo ne rappelle pas avant mercredi midi, qu'est-ce qui va se passer ?",
        opts: ["Il partira le samedi matin.", "Il partira le jeudi soir.", "Son voyage sera annulé."],
        explain: "« Sans réponse de votre part, je réserve le vol du samedi » : tanpa jawaban, agen memesan penerbangan Sabtu. Kamis malam hanya jika ia memilihnya; perjalanan tidak dibatalkan.",
      },
    ],
  ),
];

const radio: Question[] = [
  // Dasar
  ...oRad(1, "Et voici la météo pour demain. Le matin, il va pleuvoir sur toute la région. L'après-midi, le soleil revient et il va faire vingt-deux degrés.", [
    {
      q: "Quel temps va-t-il faire demain après-midi ?",
      opts: ["Il va faire beau.", "Il va pleuvoir.", "Il va neiger."],
      explain: "Hujan hanya pagi hari; « l'après-midi, le soleil revient » : siang cerah.",
    },
  ]),
  ...oRad(1, "Vous aimez lire ? La grande fête du livre a lieu ce week-end au parc Montsouris. L'entrée est gratuite et des auteurs signent leurs livres toute la journée.", [
    {
      q: "Combien coûte l'entrée de la fête du livre ?",
      opts: ["Rien, elle est gratuite.", "Cinq euros", "Le prix d'un livre"],
      explain: "« L'entrée est gratuite » : masuk gratis.",
    },
  ]),
  ...oRad(1, "Info route. Ce matin, il y a beaucoup de circulation sur l'autoroute A6, à cause d'un accident. Prenez plutôt la route nationale.", [
    {
      q: "Qu'est-ce que la radio conseille ?",
      opts: ["Prendre la route nationale", "Prendre l'autoroute A6", "Rester à la maison"],
      explain: "« Prenez plutôt la route nationale » : sebaiknya lewat jalan nasional, karena jalan tol A6 macet.",
    },
  ]),
  // Menengah
  ...oRad(
    2,
    "Bonne nouvelle pour les habitants de Bordeaux. À partir du premier septembre, la ville propose des vélos électriques en location. Le prix est de deux euros de l'heure, et le premier quart d'heure est gratuit. Pour louer un vélo, il faut télécharger une application sur son téléphone.",
    [
      {
        q: "Quand commence ce service ?",
        opts: ["Le 1er septembre", "Le 1er octobre", "Le 2 septembre"],
        explain: "« À partir du premier septembre » = mulai 1 September. Angka dua adalah harga per jam.",
      },
      {
        q: "Comment peut-on louer un vélo ?",
        opts: ["Avec une application sur son téléphone", "À la mairie", "Dans un magasin de sport"],
        explain: "« Il faut télécharger une application sur son téléphone. »",
      },
    ],
  ),
  ...oRad(2, "Aujourd'hui dans notre émission, nous parlons de Martine. Elle a soixante-dix ans et elle a commencé le piano l'année dernière. Elle prend un cours par semaine et elle joue une heure tous les jours. Son rêve est de jouer au concert de Noël de son village.", [
    {
      q: "Quel est le rêve de Martine ?",
      opts: ["Jouer au concert de Noël de son village", "Devenir professeure de piano", "Acheter un nouveau piano"],
      explain: "« Son rêve est de jouer au concert de Noël de son village. »",
    },
  ]),
  // Mahir
  ...oRad(
    3,
    "Vous cherchez une activité pour vos enfants pendant les vacances ? La médiathèque Jules Verne organise des ateliers de cinéma pour les huit-douze ans. Pendant une semaine, les enfants écrivent une petite histoire, puis ils la filment avec des professionnels. Le dernier jour, les parents sont invités à voir les films. Les ateliers sont gratuits, mais il y a seulement quinze places. L'inscription est obligatoire avant le dix juillet, par téléphone ou à l'accueil de la médiathèque.",
    [
      {
        q: "Qu'est-ce que les enfants font pendant l'atelier ?",
        opts: ["Ils écrivent et filment une histoire.", "Ils regardent des films anciens.", "Ils apprennent à faire des photos."],
        explain: "« Les enfants écrivent une petite histoire, puis ils la filment » : menulis cerita lalu merekamnya.",
      },
      {
        q: "Qu'est-ce qui est vrai ?",
        opts: ["Il faut s'inscrire avant le 10 juillet.", "L'atelier est pour les enfants de 5 à 8 ans.", "Les parents participent toute la semaine."],
        explain: "Pendaftaran « obligatoire avant le dix juillet ». Usianya 8–12 tahun, dan orang tua hanya datang di hari terakhir.",
      },
      {
        q: "Combien d'enfants peuvent participer ?",
        opts: ["15", "12", "8"],
        explain: "« Il y a seulement quinze places » : hanya 15 tempat. 8 dan 12 adalah batas usia.",
      },
    ],
  ),
  // Tambahan: Dasar
  ...oRad(1, "Vous aimez les animaux ? Ce dimanche, le zoo de la ville est gratuit pour les enfants de moins de douze ans. Pour les adultes, l'entrée coûte huit euros.", [
    {
      q: "Qui peut entrer gratuitement au zoo dimanche ?",
      opts: ["Les enfants de moins de 12 ans", "Tout le monde", "Les adultes avec un enfant"],
      explain: "Gratis hanya « pour les enfants de moins de douze ans ». Orang dewasa tetap membayar delapan euro, juga jika datang bersama anak.",
    },
  ]),
  ...oRad(1, "C'est l'heure de notre conseil santé. Quand il fait très chaud, buvez souvent de l'eau, même si vous n'avez pas soif. Et ne faites pas de sport entre midi et seize heures.", [
    {
      q: "Qu'est-ce que la radio conseille quand il fait très chaud ?",
      opts: ["Boire de l'eau souvent", "Boire seulement quand on a soif", "Faire du sport à midi"],
      explain: "« Buvez souvent de l'eau, même si vous n'avez pas soif » : minum sering walau tidak haus, jadi bukan hanya saat haus. Olahraga antara pukul 12 dan 16 justru dilarang.",
    },
  ]),
  // Tambahan: Menengah
  ...oRad(
    2,
    "Aujourd'hui, dans notre émission sur les métiers, nous rencontrons Lucas, vingt-huit ans. Il est boulanger à Lyon. Il commence son travail à trois heures du matin et il finit à onze heures. L'après-midi, il dort deux heures. Il aime son métier parce qu'il travaille avec ses mains et parce que les clients sont contents. Mais il ne prend jamais de vacances en été, parce qu'il y a beaucoup de touristes dans son quartier à cette période.",
    [
      {
        q: "À quelle heure Lucas commence-t-il à travailler ?",
        opts: ["À 3 h du matin", "À 11 h", "À 2 h du matin"],
        explain: "« Il commence son travail à trois heures du matin. » Pukul 11 adalah jam selesai kerja, dan « deux heures » adalah lama tidur siangnya.",
      },
      {
        q: "Pourquoi Lucas ne prend-il pas de vacances en été ?",
        opts: ["Il y a beaucoup de touristes dans son quartier.", "Il fait trop chaud pour voyager.", "Ses clients partent en vacances."],
        explain: "Musim panas banyak turis di lingkungannya, jadi ia tetap bekerja. Cuaca panas tidak disebut, dan pelanggannya tidak dikatakan pergi berlibur.",
      },
    ],
  ),
  // Tambahan: Mahir
  ...oRad(
    3,
    "Dans le quartier des Lilas, une association a ouvert une bibliothèque un peu spéciale. Ici, on n'emprunte pas de livres, mais des objets, par exemple une perceuse, une tente ou une machine à pain. L'inscription coûte quinze euros par an. Ensuite, on peut emprunter trois objets en même temps, pour deux semaines maximum. Tous les objets sont donnés par les habitants du quartier. Selon Mathieu, le président de l'association, on utilise une perceuse très rarement, alors ce n'est pas utile d'en acheter une. Le samedi matin, des bénévoles expliquent aussi comment utiliser les objets.",
    [
      {
        q: "Combien d'objets peut-on emprunter en même temps ?",
        opts: ["Trois", "Deux", "Quinze"],
        explain: "« On peut emprunter trois objets en même temps. » Dua adalah lama pinjam (deux semaines), lima belas adalah biaya pendaftaran per tahun.",
      },
      {
        q: "D'où viennent les objets ?",
        opts: ["Les habitants du quartier les donnent.", "L'association les achète.", "Les bénévoles les fabriquent."],
        explain: "« Tous les objets sont donnés par les habitants du quartier » : disumbangkan warga. Asosiasi tidak membelinya, dan relawan hanya menjelaskan cara memakainya.",
      },
    ],
  ),
];

const conversations: Question[] = [
  // Dasar
  ...oConv(1, "Femme: Bonjour, je voudrais un aller-retour pour Rouen, s'il vous plaît. Homme: Pour aujourd'hui ? Femme: Non, pour demain matin. Homme: Voilà, ça fait trente-deux euros.", [
    {
      q: "Où sont ces personnes ?",
      opts: ["À la gare", "À l'hôtel", "À la banque"],
      explain: "Wanita itu membeli tiket pulang-pergi (aller-retour) ke Rouen, jadi mereka di stasiun.",
    },
  ]),
  ...oConv(1, "Homme: Tu as passé de bonnes vacances ? Femme: Oui, super ! Je suis allée en Bretagne avec mes parents. Il a fait beau toute la semaine.", [
    {
      q: "Avec qui la femme est-elle partie en vacances ?",
      opts: ["Avec ses parents", "Avec ses amis", "Seule"],
      explain: "« Je suis allée en Bretagne avec mes parents. »",
    },
  ]),
  ...oConv(1, "Femme: On se retrouve où pour le film ? Homme: Devant le cinéma, à vingt heures ? Femme: Plutôt vingt heures quinze, je finis tard. Homme: D'accord, à vingt heures quinze.", [
    {
      q: "À quelle heure est le rendez-vous ?",
      opts: ["20 h 15", "20 h", "19 h 15"],
      explain: "Wanita itu minta « plutôt vingt heures quinze » dan pria setuju: 20.15.",
    },
  ]),
  // Menengah
  ...oConv(
    2,
    "Homme: Bonjour madame, je peux vous aider ? Femme: Oui, j'ai acheté ce pantalon samedi, mais il est trop petit. Homme: Vous voulez une autre taille ? Femme: Oui, du quarante, s'il vous plaît. Homme: Désolé, nous n'avons plus de quarante en noir. Il reste du gris. Femme: Bon, je prends le gris.",
    [
      {
        q: "Pourquoi la femme revient-elle au magasin ?",
        opts: ["Son pantalon est trop petit.", "Son pantalon est abîmé.", "Elle veut être remboursée."],
        explain: "« Il est trop petit » : celananya kekecilan, jadi ia minta ukuran lain.",
      },
      {
        q: "Quelle couleur la femme choisit-elle ?",
        opts: ["Gris", "Noir", "Bleu"],
        explain: "Ukuran 40 warna hitam habis; « je prends le gris » : ia mengambil yang abu-abu.",
      },
    ],
  ),
  ...oConv(2, "Femme: Tu viens à la soirée de Paul samedi ? Homme: Je ne sais pas. Je dois garder ma petite sœur, mes parents sortent. Femme: Viens avec elle ! Paul a dit que les enfants sont bienvenus. Homme: Ah bon ? Alors, d'accord !", [
    {
      q: "Au début, pourquoi l'homme hésite-t-il ?",
      opts: ["Il doit garder sa petite sœur.", "Il ne connaît pas Paul.", "Il travaille samedi."],
      explain: "« Je dois garder ma petite sœur » : ia harus menjaga adiknya karena orang tuanya keluar.",
    },
  ]),
  // Mahir
  ...oConv(
    3,
    "Homme: Bonjour, j'appelle pour l'appartement de la rue Victor Hugo. Il est toujours libre ? Femme: Oui. C'est un deux-pièces de quarante mètres carrés, au troisième étage, sans ascenseur. Homme: Et le loyer, c'est combien ? Femme: Six cent cinquante euros par mois, charges comprises. Homme: Il y a un balcon ? Femme: Non, mais l'appartement est très calme et la cuisine est neuve. Vous pouvez le visiter jeudi à dix-huit heures. Homme: Jeudi, c'est parfait.",
    [
      {
        q: "Qu'est-ce qui est vrai pour cet appartement ?",
        opts: ["Il n'y a pas d'ascenseur.", "Il a un balcon.", "Il est au rez-de-chaussée."],
        explain: "« Au troisième étage, sans ascenseur » : lantai tiga tanpa lift, dan tidak ada balkon.",
      },
      {
        q: "Combien coûte le loyer ?",
        opts: ["650 € charges comprises", "650 € sans les charges", "560 € charges comprises"],
        explain: "« Six cent cinquante euros par mois, charges comprises » : 650 € sudah termasuk biaya bulanan.",
      },
      {
        q: "Quand l'homme va-t-il visiter l'appartement ?",
        opts: ["Jeudi à 18 h", "Jeudi à 8 h", "Mardi à 18 h"],
        explain: "« Jeudi à dix-huit heures » = Kamis pukul 18.00.",
      },
    ],
  ),
  // Tambahan: Dasar
  ...oConv(1, "Homme: Bonjour madame, qu'est-ce que vous prenez ? Femme: Un thé au citron, s'il vous plaît. Homme: Et avec ça ? Femme: Un croissant. Ah non, plutôt un pain au chocolat. Homme: Très bien, je vous apporte ça.", [
    {
      q: "Qu'est-ce que la femme commande ?",
      opts: ["Un thé et un pain au chocolat", "Un thé et un croissant", "Un café et un pain au chocolat"],
      explain: "Ia mula-mula menyebut croissant, lalu berubah pikiran: « plutôt un pain au chocolat ». Minumannya teh lemon, bukan kopi.",
    },
  ]),
  ...oConv(1, "Femme: Tu as l'air fatigué. Homme: Oui, j'ai mal à la tête depuis ce matin. Femme: Tu as pris quelque chose ? Homme: Non, pas encore. Je vais passer à la pharmacie après le travail.", [
    {
      q: "Quel est le problème de l'homme ?",
      opts: ["Il a mal à la tête.", "Il a mal au ventre.", "Il a de la fièvre."],
      explain: "« J'ai mal à la tête depuis ce matin » : sakit kepala. Sakit perut dan demam tidak disebut.",
    },
  ]),
  // Tambahan: Mahir
  ...oConv(
    3,
    "Femme: Allô, Marc ? C'est Élodie. Pour samedi, on part toujours à huit heures ? Homme: Pas exactement, il y a un petit changement. Ma voiture est au garage, alors on prend le train. Femme: Ah bon ? Et les billets ? Homme: Je les ai déjà achetés sur internet. Tu me rembourseras plus tard. Femme: D'accord. On se retrouve où ? Homme: Pas devant chez toi, comme prévu, mais directement à la gare, à sept heures et demie. Le train part à huit heures moins le quart. Femme: Parfait. J'apporte le pique-nique.",
    [
      {
        q: "Pourquoi le programme change-t-il ?",
        opts: ["La voiture de Marc est au garage.", "Le train est moins cher.", "Élodie ne peut pas conduire."],
        explain: "« Ma voiture est au garage, alors on prend le train » : mobilnya di bengkel. Harga tiket tidak dibandingkan, dan kemampuan menyetir Élodie tidak dibahas.",
      },
      {
        q: "Où et à quelle heure Élodie et Marc se retrouvent-ils ?",
        opts: ["À la gare, à 7 h 30", "Devant chez Élodie, à 8 h", "À la gare, à 7 h 45"],
        explain: "Mereka bertemu « directement à la gare, à sept heures et demie » (07.30). Di depan rumah Élodie adalah rencana lama, dan 07.45 (huit heures moins le quart) adalah jam kereta berangkat.",
      },
    ],
  ),
];

// ================================================================
// Compréhension des écrits
// ================================================================

const ACTIVITES =
  "A. Cours de guitare pour débutants. Le samedi matin, de 10 h à 12 h. 15 € le cours.\nB. Club de randonnée. Sortie en montagne chaque dimanche. Adhésion : 30 € par an.\nC. Atelier de cuisine italienne. Le mardi soir, de 19 h à 21 h. Repas compris.\nD. Natation pour adultes. Le mercredi soir, à la piscine municipale. 10 séances : 90 €.";

const LOGEMENTS =
  "A. Studio de 25 m², centre-ville, 4e étage avec ascenseur. 520 € charges comprises. Animaux non acceptés. Libre en décembre.\nB. Chambre dans une colocation de trois étudiants. Grande cuisine, jardin. 400 € par mois. Animaux acceptés. Libre le 1er octobre.\nC. Appartement de 2 pièces, 45 m², à 3 minutes de la gare. 690 € par mois. Libre tout de suite.\nD. Chambre chez une dame âgée, quartier calme. 250 € par mois, en échange de petits services (courses, ménage). Non-fumeur.";

const RESTAURANTS =
  "A. Pizzeria Bella. Ouverte tous les soirs, de 19 h à 23 h. Pizzas végétariennes. Pizzas à emporter.\nB. Le Petit Jardin. Cuisine 100 % végétarienne. Ouvert le midi seulement, fermé le dimanche. Menu à 15 €.\nC. Chez Mamie Lou. Cuisine traditionnelle française. Menu à 25 €. Grande salle pour les groupes, jusqu'à 30 personnes. Réservation obligatoire.\nD. Le Saigon. Cuisine vietnamienne. Ouvert 7 jours sur 7, midi et soir. Plats à partir de 22 €. Petite salle privée pour 12 personnes.";

const orienter: Question[] = [
  // Dasar
  ...eOri(1, "PHARMACIE DU CENTRE\nOuverte du lundi au samedi, de 8 h 30 à 19 h 30.\nLe dimanche : pharmacie de garde au 12, rue Pasteur.", [
    {
      q: "Dimanche, où pouvez-vous acheter des médicaments ?",
      opts: ["Au 12, rue Pasteur", "À la pharmacie du Centre", "Nulle part"],
      explain: "Hari Minggu apotek ini tutup; apotek jaga (pharmacie de garde) ada di 12, rue Pasteur.",
    },
  ]),
  ...eOri(1, "À VENDRE\nVélo de ville bleu, très bon état. 80 €.\nAppelez Marc après 18 h au 06 12 45 78 90.", [
    {
      q: "Quand peut-on téléphoner à Marc ?",
      opts: ["Après 18 h", "Avant 18 h", "Le matin seulement"],
      explain: "« Appelez Marc après 18 h » : telepon setelah pukul 18.00.",
    },
  ]),
  ...eOri(1, "RESTAURANT LE SOLEIL\nMenu du jour : 14 €\nEntrée + plat ou plat + dessert\nCafé offert", [
    {
      q: "Avec le menu du jour, qu'est-ce qu'on peut prendre ?",
      opts: ["Un plat et un dessert", "Une entrée, un plat et un dessert", "Seulement un dessert"],
      explain: "Pilihannya hidangan pembuka + utama ATAU utama + penutup, bukan ketiganya.",
    },
  ]),
  // Menengah
  pickAd(2, ACTIVITES, "Karim aime la nature et il est libre le dimanche. Quelle annonce l'intéresse ?", 1, "Klub mendaki (randonnée) pergi ke gunung setiap Minggu: cocok untuk pencinta alam yang libur hari Minggu."),
  pickAd(2, ACTIVITES, "Sophie travaille le samedi. Elle veut apprendre à préparer des pâtes, le soir après le travail. Quelle annonce l'intéresse ?", 2, "Pasta adalah masakan Italia; kelas masak Italia diadakan Selasa malam. Kelas gitar hari Sabtu bentrok dengan kerjanya."),
  ...eOri(
    2,
    "CINÉMA LE REX · Programme du mercredi\nLe Grand Voyage (aventure) : 14 h et 17 h\nUne nuit à Paris (comédie romantique) : 18 h 30 et 21 h\nLes Petits Ours (dessin animé, dès 4 ans) : 10 h 30 et 15 h\nTarif réduit pour toutes les séances avant midi.",
    [
      {
        q: "Vous voulez voir un film avec votre fils de 6 ans et payer moins cher. Quelle séance choisissez-vous ?",
        opts: ["Les Petits Ours à 10 h 30", "Les Petits Ours à 15 h", "Le Grand Voyage à 14 h"],
        explain: "Film anak (dessin animé) yang diputar sebelum tengah hari mendapat harga potongan: pukul 10.30.",
      },
    ],
  ),
  // Mahir
  pickAd(3, LOGEMENTS, "Léa a un chat et elle veut vivre avec des jeunes. Quelle annonce l'intéresse ?", 1, "Kamar di colocation tiga mahasiswa menerima hewan (animaux acceptés). Studio A tidak menerima hewan."),
  pickAd(3, LOGEMENTS, "Tom prend le train tous les jours et il doit déménager cette semaine. Quelle annonce l'intéresse ?", 2, "Apartemen C dekat stasiun dan « libre tout de suite » (bisa langsung ditempati). Kamar B baru kosong 1 Oktober."),
  pickAd(3, LOGEMENTS, "Ana ne peut pas payer plus de 300 € par mois et elle aime aider les gens. Quelle annonce l'intéresse ?", 3, "Kamar D hanya 250 € sebagai ganti membantu belanja dan bersih-bersih. Iklan lain di atas 300 €."),
  // Tambahan: Dasar
  ...eOri(1, "MUSÉE DE LA MER\nPlein tarif : 7 €\nÉtudiants : 4 €\nGratuit pour les moins de 10 ans\nFermé le mardi", [
    {
      q: "Vous êtes étudiant. Combien payez-vous ?",
      opts: ["4 €", "7 €", "Rien"],
      explain: "Tarif mahasiswa (Étudiants) 4 €. 7 € adalah harga penuh (plein tarif), dan gratis hanya untuk anak di bawah 10 tahun.",
    },
  ]),
  ...eOri(1, "PERDU !\nPetit chat gris aux yeux verts. Il s'appelle Minou.\nPerdu le 3 mai près du parc des Sports.\nSi vous le voyez, appelez Julie au 06 22 33 44 55.", [
    {
      q: "Où Julie a-t-elle perdu son chat ?",
      opts: ["Près du parc des Sports", "Chez elle", "Devant l'école"],
      explain: "« Perdu le 3 mai près du parc des Sports » : hilang di dekat taman olahraga. Rumah Julie dan sekolah tidak disebut.",
    },
  ]),
  // Tambahan: Mahir
  pickAd(3, RESTAURANTS, "Nadia ne mange pas de viande. Samedi, elle veut déjeuner au restaurant pour moins de 20 €. Quelle annonce l'intéresse ?", 1, "Le Petit Jardin (B) sepenuhnya vegetarian, buka siang hari, tutup hanya hari Minggu, menu 15 €. Pizzeria A punya pizza vegetarian tetapi hanya buka malam; Le Saigon (D) mulai 22 €; Chez Mamie Lou (C) menunya 25 €, lebih dari 20 €, dan tidak menyebut menu vegetarian."),
  pickAd(3, RESTAURANTS, "Pour les soixante ans de son père, Bruno veut inviter vingt personnes de sa famille au restaurant. Quelle annonce l'intéresse ?", 2, "Chez Mamie Lou (C) punya ruang besar untuk rombongan hingga 30 orang. Ruang privat Le Saigon (D) hanya untuk 12 orang; A dan B tidak menyebut tempat untuk rombongan."),
];

const instructions: Question[] = [
  // Dasar
  ...eIns(1, "Pour recharger votre carte de bus :\n1. Posez votre carte sur l'appareil.\n2. Choisissez le nombre de voyages.\n3. Payez par carte bancaire.\n4. Attendez le bip avant de retirer votre carte.", [
    {
      q: "Quand pouvez-vous retirer votre carte de bus ?",
      opts: ["Après le bip", "Avant de payer", "Au début"],
      explain: "Langkah 4: « Attendez le bip avant de retirer votre carte » : tunggu bunyi bip dulu.",
    },
  ]),
  ...eIns(1, "Crêpes (pour 4 personnes)\n250 g de farine, 3 œufs, un demi-litre de lait, une pincée de sel.\nMélangez la farine et les œufs. Ajoutez le lait petit à petit. Laissez reposer la pâte une heure.", [
    {
      q: "Combien d'œufs faut-il ?",
      opts: ["3", "4", "2"],
      explain: "Bahannya « 3 œufs ». Angka 4 adalah jumlah porsi.",
    },
  ]),
  ...eIns(1, "SALLE DE SPORT · Règlement\nServiette obligatoire sur les machines.\nChaussures propres uniquement.\nInterdit aux moins de 16 ans.", [
    {
      q: "Qu'est-ce qu'il faut apporter pour utiliser les machines ?",
      opts: ["Une serviette", "Une bouteille d'eau", "Une carte d'identité"],
      explain: "« Serviette obligatoire sur les machines » : handuk wajib dipakai di alat olahraga.",
    },
  ]),
  // Menengah
  ...eIns(
    2,
    "SIROP CONTRE LA TOUX\nAdultes : une cuillère trois fois par jour, après les repas.\nEnfants de 6 à 12 ans : une demi-cuillère deux fois par jour.\nNe pas donner aux enfants de moins de 6 ans.\nAprès ouverture, garder le flacon au réfrigérateur.",
    [
      {
        q: "Votre fille a 8 ans. Combien de sirop peut-elle prendre ?",
        opts: ["Une demi-cuillère deux fois par jour", "Une cuillère trois fois par jour", "Rien du tout"],
        explain: "Anak 6–12 tahun: setengah sendok, dua kali sehari. Takaran satu sendok tiga kali untuk dewasa.",
      },
      {
        q: "Où faut-il garder le sirop après l'avoir ouvert ?",
        opts: ["Au réfrigérateur", "Dans la salle de bains", "Près d'une fenêtre"],
        explain: "« Après ouverture, garder le flacon au réfrigérateur » : simpan di kulkas.",
      },
    ],
  ),
  ...eIns(2, "Chers invités,\nPour entrer dans l'immeuble, tapez le code 4512B. L'appartement est au 2e étage, porte de droite. La clé est dans la boîte aux lettres n° 7. Le mot de passe du wifi est sur le frigo.\nBon séjour !\nClaire", [
    {
      q: "Où est la clé de l'appartement ?",
      opts: ["Dans la boîte aux lettres n° 7", "Au 2e étage, porte de droite", "Sur le frigo"],
      explain: "« La clé est dans la boîte aux lettres n° 7. » Yang ada di kulkas adalah kata sandi wifi.",
    },
  ]),
  // Mahir
  ...eIns(
    3,
    "CONCOURS PHOTO « Ma ville au printemps »\nQui peut participer ? Tous les habitants de la ville, à partir de 15 ans.\nComment participer ? Envoyez une seule photo par courriel avant le 30 avril, avec votre nom, votre âge et le titre de la photo.\nAttention : les photos doivent être prises dans la ville, au printemps. Les photos modifiées avec un logiciel ne sont pas acceptées.\nPrix : les trois meilleures photos seront exposées à la mairie en juin.",
    [
      {
        q: "Combien de photos chaque participant peut-il envoyer ?",
        opts: ["Une seule", "Trois", "Autant qu'il veut"],
        explain: "« Envoyez une seule photo » : hanya satu foto. Angka tiga adalah jumlah pemenang.",
      },
      {
        q: "Quelle photo n'est pas acceptée ?",
        opts: ["Une photo transformée avec un logiciel", "Une photo du parc de la ville prise en avril", "Une photo envoyée par un habitant de 16 ans"],
        explain: "« Les photos modifiées avec un logiciel ne sont pas acceptées » : foto yang diedit dengan perangkat lunak ditolak.",
      },
      {
        q: "Qu'est-ce que les gagnants reçoivent ?",
        opts: ["Leur photo est exposée à la mairie.", "Un appareil photo", "Un voyage au printemps"],
        explain: "Hadiahnya: tiga foto terbaik « seront exposées à la mairie en juin ».",
      },
    ],
  ),
  // Tambahan: Dasar
  ...eIns(1, "ENTRETIEN DE VOTRE PLANTE\nEn été : arrosez deux fois par semaine.\nEn hiver : arrosez une fois par semaine.\nNe mettez pas la plante en plein soleil.", [
    {
      q: "En hiver, combien de fois faut-il arroser la plante ?",
      opts: ["Une fois par semaine", "Deux fois par semaine", "Tous les jours"],
      explain: "Musim dingin (en hiver): siram « une fois par semaine ». Dua kali seminggu untuk musim panas (en été); setiap hari tidak disebut.",
    },
  ]),
  ...eIns(1, "PULL EN LAINE\nLavage à la main, à 30 °C maximum.\nNe pas mettre au sèche-linge.\nSécher à plat.", [
    {
      q: "Comment faut-il laver ce pull ?",
      opts: ["À la main, à 30 °C maximum", "En machine, à 60 °C", "Au sèche-linge"],
      explain: "« Lavage à la main, à 30 °C maximum » : cuci tangan, paling panas 30 °C. Mesin cuci 60 °C tidak sesuai, dan sèche-linge (mesin pengering) justru dilarang.",
    },
  ]),
  // Tambahan: Menengah
  ...eIns(
    2,
    "MÉDIATHÈQUE · Emprunter des documents\nAvec votre carte, vous pouvez emprunter 5 livres et 2 DVD pendant 3 semaines.\nPour garder un livre plus longtemps, prolongez-le une fois sur notre site, avant la date de retour.\nLes DVD ne peuvent pas être prolongés.\nEn cas de retard, vous ne pouvez plus emprunter pendant une semaine.",
    [
      {
        q: "Vous voulez garder un DVD une semaine de plus. Qu'est-ce qui est vrai ?",
        opts: ["Ce n'est pas possible.", "C'est possible sur le site, avant la date de retour.", "C'est possible si vous payez."],
        explain: "« Les DVD ne peuvent pas être prolongés » : DVD tidak bisa diperpanjang. Perpanjangan lewat situs hanya untuk buku, dan membayar tidak disebut.",
      },
      {
        q: "Qu'est-ce qui se passe si vous rendez un livre en retard ?",
        opts: ["Vous ne pouvez plus emprunter pendant une semaine.", "Vous payez une amende.", "Vous perdez votre carte."],
        explain: "« En cas de retard, vous ne pouvez plus emprunter pendant une semaine » : tidak boleh meminjam selama seminggu. Denda (amende) dan kehilangan kartu tidak disebut.",
      },
    ],
  ),
  // Tambahan: Mahir
  ...eIns(
    3,
    "RÉSIDENCE LES TILLEULS · Tri des déchets\nPoubelle jaune : bouteilles en plastique, boîtes de conserve, cartons. Videz-les avant de les jeter, mais ne les lavez pas.\nPoubelle verte : bouteilles et pots en verre, sans bouchon ni couvercle.\nPoubelle grise : tout le reste.\nLes poubelles sont sorties le mardi soir et le vendredi soir.\nLes gros objets (meubles, frigos, machines à laver) ne vont dans aucune poubelle. Appelez la mairie : elle vient les chercher gratuitement le premier lundi du mois.",
    [
      {
        q: "Où faut-il jeter un pot de confiture en verre vide ?",
        opts: ["Dans la poubelle verte, sans le couvercle", "Dans la poubelle jaune, après l'avoir lavé", "Dans la poubelle grise, avec le couvercle"],
        explain: "Stoples kaca (pots en verre) masuk tong hijau « sans bouchon ni couvercle » (tanpa tutup). Tong kuning untuk plastik, kaleng, dan karton, dan sampahnya justru tidak boleh dicuci (ne les lavez pas); tong abu-abu untuk sampah lain.",
      },
      {
        q: "Vous voulez jeter une vieille chaise. Qu'est-ce que vous devez faire ?",
        opts: ["Appeler la mairie", "La mettre dans la poubelle grise", "La sortir le mardi soir"],
        explain: "Kursi termasuk perabot (meubles), jadi « ne vont dans aucune poubelle » dan harus menelepon balai kota. Tong abu-abu dan jadwal Selasa malam hanya untuk sampah biasa.",
      },
    ],
  ),
];

const informer: Question[] = [
  // Dasar
  ...eInf(1, "Un nouveau marché bio ouvre samedi sur la place de la Gare. Chaque samedi matin, de 8 h à 13 h, une vingtaine de producteurs de la région vont vendre des fruits, des légumes, du fromage et du pain.", [
    {
      q: "Quand a lieu le marché bio ?",
      opts: ["Le samedi matin", "Tous les jours", "Le samedi soir"],
      explain: "« Chaque samedi matin, de 8 h à 13 h. »",
    },
  ]),
  ...eInf(1, "Cette année, la ville de Nantes plante 1 000 arbres dans les écoles et les parcs. L'objectif est d'avoir plus d'ombre en été, quand il fait très chaud.", [
    {
      q: "Pourquoi la ville plante-t-elle des arbres ?",
      opts: ["Pour avoir plus d'ombre en été", "Pour vendre du bois", "Pour décorer les rues à Noël"],
      explain: "« L'objectif est d'avoir plus d'ombre en été » : agar lebih teduh saat musim panas.",
    },
  ]),
  ...eInf(1, "Depuis lundi, la bibliothèque de l'université reste ouverte jusqu'à minuit pendant la période des examens. Après 20 h, les étudiants doivent montrer leur carte à l'entrée.", [
    {
      q: "Qu'est-ce que les étudiants doivent faire après 20 h ?",
      opts: ["Montrer leur carte d'étudiant", "Payer l'entrée", "Quitter la bibliothèque"],
      explain: "« Après 20 h, les étudiants doivent montrer leur carte à l'entrée. »",
    },
  ]),
  // Menengah
  ...eInf(
    2,
    "Le vélo, nouveau transport des Parisiens\nIl y a dix ans, peu de Parisiens allaient au travail à vélo. Aujourd'hui, ils sont de plus en plus nombreux. Pourquoi ? D'abord, la ville a construit beaucoup de pistes cyclables. Ensuite, le métro est souvent plein et il y a beaucoup d'embouteillages. Enfin, le vélo est bon pour la santé et il ne coûte pas cher. Mais il reste un problème : il est difficile de trouver une place pour garer son vélo.",
    [
      {
        q: "Selon l'article, pourquoi les Parisiens prennent-ils le vélo ?",
        opts: ["Il y a plus de pistes cyclables.", "Les vélos sont gratuits.", "Le métro est fermé."],
        explain: "Alasan pertama: « la ville a construit beaucoup de pistes cyclables ». Metro penuh, bukan tutup.",
      },
      {
        q: "Quel problème existe encore ?",
        opts: ["Trouver une place pour garer son vélo", "Le prix des vélos", "Le mauvais temps"],
        explain: "« Il est difficile de trouver une place pour garer son vélo » : sulit mencari tempat parkir sepeda.",
      },
    ],
  ),
  ...eInf(2, "Un collège sans téléphone\nDans un collège de Lille, les élèves laissent leur téléphone dans une boîte quand ils arrivent le matin. Ils le reprennent à la sortie, à 17 h. Au début, les élèves n'étaient pas contents. Mais après trois mois, beaucoup disent qu'ils parlent plus avec leurs amis pendant la récréation.", [
    {
      q: "Après trois mois, qu'est-ce qui a changé, selon les élèves ?",
      opts: ["Ils parlent plus avec leurs amis.", "Ils ont de meilleures notes.", "Ils arrivent plus tôt le matin."],
      explain: "« Ils parlent plus avec leurs amis pendant la récréation » : lebih banyak mengobrol saat istirahat.",
    },
  ]),
  // Mahir
  ...eInf(
    3,
    "Les jardins partagés, une idée qui pousse\nDans beaucoup de villes françaises, des habitants cultivent ensemble un jardin au milieu des immeubles. Chacun reçoit un petit carré de terre pour planter des légumes, des fleurs ou des herbes. Les outils et l'eau sont partagés. Pour participer, il faut payer une petite somme chaque année, en général entre 10 et 20 euros, et venir aux réunions de l'association. Hélène, 34 ans, habite un appartement sans balcon : « Avant, je ne connaissais pas mes voisins. Maintenant, on mange ensemble le dimanche et j'ai appris à faire pousser des tomates. » Le problème : il y a souvent plus de candidats que de places, et on peut attendre deux ans.",
    [
      {
        q: "Dans un jardin partagé, qu'est-ce que chaque habitant reçoit ?",
        opts: ["Un petit morceau de terre", "Des outils neufs", "Des légumes gratuits"],
        explain: "« Chacun reçoit un petit carré de terre » : sepetak kecil tanah. Alat dipakai bersama, bukan diberikan.",
      },
      {
        q: "Qu'est-ce qu'il faut faire pour participer ?",
        opts: ["Payer une petite somme et aller aux réunions", "Avoir un balcon", "Habiter dans une maison"],
        explain: "« Il faut payer une petite somme chaque année […] et venir aux réunions de l'association. »",
      },
      {
        q: "Quel est le problème des jardins partagés ?",
        opts: ["Il faut souvent attendre longtemps pour avoir une place.", "L'eau coûte très cher.", "Les voisins ne veulent pas partager."],
        explain: "Peminatnya lebih banyak dari tempat yang ada, « on peut attendre deux ans ».",
      },
    ],
  ),
  // Tambahan: Dasar
  ...eInf(1, "Le village de Saint-Aubin organise sa première fête de la soupe le 20 novembre. Les habitants préparent des soupes avec les légumes de leur jardin, et les visiteurs les goûtent. Un bol coûte deux euros.", [
    {
      q: "Qu'est-ce que les visiteurs font à cette fête ?",
      opts: ["Ils goûtent des soupes.", "Ils préparent des soupes.", "Ils achètent des légumes."],
      explain: "« Les visiteurs les goûtent » : pengunjung mencicipi sup. Yang memasak sup adalah warga desa (les habitants), dan membeli sayuran tidak disebut.",
    },
  ]),
  ...eInf(1, "Une nouvelle ligne de bus relie maintenant la gare et l'aéroport de notre ville. Les bus partent toutes les vingt minutes, de 5 h à 23 h. Le ticket coûte 4 euros et on peut l'acheter dans le bus.", [
    {
      q: "Combien de temps y a-t-il entre deux bus ?",
      opts: ["Vingt minutes", "Cinq minutes", "Quarante minutes"],
      explain: "« Les bus partent toutes les vingt minutes » : setiap 20 menit. Angka 5 adalah jam bus pertama (5 h), bukan jarak antarbus; 40 menit tidak disebut.",
    },
  ]),
  // Tambahan: Menengah
  ...eInf(
    2,
    "Une classe dans la forêt\nDans un petit village des Vosges, une école a une idée originale. Chaque jeudi, les élèves de CM1 passent toute la journée dans la forêt, même quand il pleut. Ils font des mathématiques avec des feuilles et des branches, ils observent les oiseaux et ils écrivent des poèmes. Selon leur maître, Bastien Roy, les enfants sont plus calmes et plus attentifs en classe le vendredi. Les parents doivent seulement acheter des bottes et un bon manteau.",
    [
      {
        q: "Quand les élèves vont-ils dans la forêt ?",
        opts: ["Chaque jeudi, même s'il pleut", "Seulement quand il fait beau", "Chaque vendredi"],
        explain: "« Chaque jeudi […] même quand il pleut » : setiap Kamis, walau hujan, jadi bukan hanya saat cerah. Jumat adalah hari mereka kembali belajar di kelas.",
      },
      {
        q: "Selon le maître, quel est le résultat de ces journées ?",
        opts: ["Les enfants sont plus calmes en classe.", "Les enfants ont de meilleures notes en mathématiques.", "Les enfants sont moins souvent malades."],
        explain: "Menurut gurunya, anak-anak « plus calmes et plus attentifs en classe » (lebih tenang dan fokus). Nilai matematika dan kesehatan tidak disebut.",
      },
    ],
  ),
  // Tambahan: Mahir
  ...eInf(
    3,
    "Acheter d'occasion, une nouvelle habitude\nAvant, beaucoup de gens achetaient des vêtements d'occasion seulement pour économiser de l'argent. Aujourd'hui, les raisons sont souvent différentes. Camille, 27 ans, achète presque tous ses vêtements sur une application de vente entre particuliers : « Je trouve des marques chères à petits prix, mais surtout, je pollue moins. » Les magasins traditionnels ont remarqué ce changement. Certains reprennent maintenant les vieux vêtements de leurs clients et leur donnent un bon d'achat en échange. Mais tout n'est pas parfait. Il faut souvent envoyer les vêtements par la poste, ce qui pollue aussi, et certains acheteurs achètent beaucoup trop, simplement parce que ce n'est pas cher.",
    [
      {
        q: "Pour Camille, quelle est la raison la plus importante d'acheter d'occasion ?",
        opts: ["Elle pollue moins.", "Elle économise de l'argent.", "Elle aime les vêtements anciens."],
        explain: "Kata « mais surtout » (tetapi terutama) menandai alasan utama: « je pollue moins ». Harga murah memang disebut, tetapi sebagai alasan tambahan; pakaian kuno tidak disebut.",
      },
      {
        q: "Que font certains magasins traditionnels ?",
        opts: ["Ils reprennent les vieux vêtements contre un bon d'achat.", "Ils vendent leurs vêtements sur une application.", "Ils baissent le prix des vêtements neufs."],
        explain: "Toko menerima pakaian lama pelanggan dan memberi « un bon d'achat » (voucher belanja). Aplikasi dipakai Camille, bukan toko; penurunan harga baju baru tidak disebut.",
      },
      {
        q: "Quel problème l'article mentionne-t-il ?",
        opts: ["Certains acheteurs achètent trop.", "Les vêtements d'occasion sont souvent abîmés.", "Les applications coûtent cher."],
        explain: "« Certains acheteurs achètent beaucoup trop, simplement parce que ce n'est pas cher. » Pakaian rusak dan biaya aplikasi tidak disebut sebagai masalah.",
      },
    ],
  ),
];

const correspondance: Question[] = [
  // Dasar
  ...eCor(1, "Salut Emma,\nJe suis enfin arrivée à Montréal ! Il fait très froid, moins dix degrés, mais la ville est magnifique. Mon appartement est grand et lumineux, mais il est loin du centre. Je t'envoie des photos demain.\nBisous,\nLina", [
    {
      q: "Comment est l'appartement de Lina ?",
      opts: ["Grand, mais loin du centre", "Petit et près du centre", "Grand et près du centre"],
      explain: "« Mon appartement est grand et lumineux, mais il est loin du centre. »",
    },
  ]),
  ...eCor(1, "Madame, Monsieur,\nLa réunion des parents d'élèves a lieu le jeudi 12 mars à 18 h, dans la salle 4. Merci de confirmer votre présence par courriel.\nMme Lefèvre, directrice", [
    {
      q: "Qu'est-ce que les parents doivent faire ?",
      opts: ["Confirmer leur présence par courriel", "Téléphoner à la directrice", "Venir à 12 h"],
      explain: "« Merci de confirmer votre présence par courriel. » Angka 12 adalah tanggal, bukan jam.",
    },
  ]),
  ...eCor(1, "Cher Paul,\nMerci beaucoup pour ton cadeau d'anniversaire ! J'adore ce livre de cuisine. Samedi, je vais essayer la recette du gâteau aux pommes. Tu veux venir le goûter ?\nAmitiés,\nSarah", [
    {
      q: "Pourquoi Sarah écrit-elle à Paul ?",
      opts: ["Pour le remercier de son cadeau", "Pour l'inviter à son anniversaire", "Pour lui demander une recette"],
      explain: "Sarah berterima kasih atas hadiah ulang tahunnya (Merci beaucoup pour ton cadeau). Ulang tahunnya sudah lewat.",
    },
  ]),
  // Menengah
  ...eCor(
    2,
    "Bonjour Madame Roux,\nJe suis désolé, mais je ne pourrai pas venir au cours de français demain. Mon fils est malade et je dois rester à la maison avec lui. Est-ce que vous pouvez m'envoyer les exercices par courriel ? Je vais les faire ce week-end. Je serai là au prochain cours, mardi.\nCordialement,\nAhmed Ben Ali",
    [
      {
        q: "Pourquoi Ahmed ne va-t-il pas au cours ?",
        opts: ["Son fils est malade.", "Il est malade.", "Il doit travailler."],
        explain: "« Mon fils est malade et je dois rester à la maison avec lui » : yang sakit anaknya, bukan Ahmed.",
      },
      {
        q: "Qu'est-ce qu'Ahmed demande à Madame Roux ?",
        opts: ["De lui envoyer les exercices", "De changer le jour du cours", "Le numéro d'un médecin"],
        explain: "« Est-ce que vous pouvez m'envoyer les exercices par courriel ? »",
      },
    ],
  ),
  ...eCor(2, "Salut tout le monde !\nÀ la fin du mois, je quitte Lyon : j'ai trouvé un nouveau travail à Marseille. Avant de partir, je vous invite à une petite fête chez moi, le samedi 28, à partir de 19 h. Apportez quelque chose à boire, je m'occupe du repas !\nÀ samedi,\nMaxime", [
    {
      q: "Pourquoi Maxime organise-t-il une fête ?",
      opts: ["Il part habiter à Marseille.", "C'est son anniversaire.", "Il a fini ses études."],
      explain: "Ia pindah ke Marseille karena pekerjaan baru, jadi mengadakan pesta perpisahan.",
    },
  ]),
  // Mahir
  ...eCor(
    3,
    "Objet : Votre réservation n° 4587\nMadame,\nNous vous remercions pour votre réservation à l'hôtel Bellevue, du 14 au 17 août, pour une chambre double avec vue sur la mer. Malheureusement, à cause de travaux, cette chambre ne sera pas disponible. Nous vous proposons une chambre plus grande, avec un balcon côté jardin, au même prix. Le petit-déjeuner vous sera offert pendant tout votre séjour. Si cette proposition ne vous convient pas, vous pouvez annuler gratuitement avant le 1er août, en répondant à ce courriel.\nCordialement,\nJean Morel, réception",
    [
      {
        q: "Pourquoi l'hôtel écrit-il à la cliente ?",
        opts: ["Sa chambre ne sera pas disponible.", "Elle n'a pas encore payé.", "L'hôtel est complet en août."],
        explain: "« À cause de travaux, cette chambre ne sera pas disponible » : kamar yang dipesan tidak bisa dipakai karena renovasi.",
      },
      {
        q: "Qu'est-ce que l'hôtel offre à la cliente ?",
        opts: ["Le petit-déjeuner", "Une nuit gratuite", "Une chambre avec vue sur la mer"],
        explain: "« Le petit-déjeuner vous sera offert. » Kamar pengganti menghadap taman, bukan laut.",
      },
      {
        q: "Si la cliente n'est pas d'accord, qu'est-ce qu'elle peut faire ?",
        opts: ["Annuler gratuitement avant le 1er août", "Changer les dates de son séjour", "Demander une réduction"],
        explain: "« Vous pouvez annuler gratuitement avant le 1er août » dengan membalas email ini.",
      },
    ],
  ),
  // Tambahan: Dasar
  ...eCor(1, "Bonjour Madame Girard,\nJe suis votre nouvelle voisine du 3e étage. Samedi soir, je fais une petite fête pour mon anniversaire. Il va peut-être y avoir un peu de bruit. Je m'excuse à l'avance !\nBonne journée,\nClara", [
    {
      q: "Pourquoi Clara écrit-elle à Madame Girard ?",
      opts: ["Pour l'informer de sa fête et s'excuser du bruit", "Pour l'inviter à son anniversaire", "Pour se plaindre du bruit"],
      explain: "Clara memberi tahu pestanya dan minta maaf lebih dulu (Je m'excuse à l'avance). Ia tidak mengundang tetangganya, dan ia tidak mengeluh: dialah yang mungkin berisik.",
    },
  ]),
  ...eCor(1, "Salut Yanis,\nJe suis à la bibliothèque jusqu'à 17 h. Tu peux acheter du pain et des œufs en rentrant ? Ce soir, je fais une omelette.\nMerci !\nÉmilie", [
    {
      q: "Qu'est-ce qu'Émilie demande à Yanis ?",
      opts: ["D'acheter du pain et des œufs", "De faire une omelette", "De venir à la bibliothèque"],
      explain: "« Tu peux acheter du pain et des œufs en rentrant ? » Omeletnya akan dibuat Émilie sendiri (je fais), dan perpustakaan adalah tempat Émilie berada.",
    },
  ]),
  // Tambahan: Mahir
  ...eCor(
    3,
    "Objet : Votre candidature\nMadame Nguyen,\nNous avons bien reçu votre candidature pour le poste de vendeuse dans notre magasin de sport. Votre profil nous intéresse et nous souhaitons vous rencontrer. Nous vous proposons un entretien le mardi 9 à 10 h ou le jeudi 11 à 14 h. L'entretien dure environ trente minutes, avec le directeur du magasin. Merci d'apporter une copie de vos diplômes. Le poste commence en juin, mais une formation de deux jours est prévue à la fin du mois de mai. Pouvez-vous nous indiquer, en répondant à ce courriel, le jour qui vous convient ?\nCordialement,\nLéa Fontaine, service du personnel",
    [
      {
        q: "Qu'est-ce que Madame Nguyen doit faire maintenant ?",
        opts: ["Répondre au courriel pour choisir un jour", "Téléphoner au directeur du magasin", "Envoyer une copie de ses diplômes"],
        explain: "Ia diminta menjawab email ini untuk memilih hari wawancara. Direktur baru ditemui saat wawancara, dan salinan ijazah dibawa (apporter) saat itu, bukan dikirim sekarang.",
      },
      {
        q: "Qu'est-ce qui est vrai ?",
        opts: ["Il y a une formation avant le début du travail.", "Le travail commence à la fin du mois de mai.", "L'entretien dure deux jours."],
        explain: "Pelatihan dua hari di akhir Mei, sebelum kerja dimulai bulan Juni. Akhir Mei adalah waktu pelatihan, bukan awal kerja; « deux jours » adalah lama pelatihan, sedangkan wawancara sekitar 30 menit.",
      },
    ],
  ),
];

// ================================================================
// Grammaire et vocabulaire (latihan dasar)
// ================================================================

const G = "Grammaire";
const V = "Vocabulaire";

/** Soal kalimat rumpang tanpa dokumen (opsi pertama benar). */
const blank = (task: string) => (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task, level, prompt, opts, explain });
const gram = blank(G);
const vocab = blank(V);

const grammaire: Question[] = [
  // Dasar
  gram(1, "Ma sœur ___ vingt ans.", ["a", "est", "fait", "va"], "Umur dinyatakan dengan avoir: elle a vingt ans. « Est » meniru pola bahasa Inggris (she is); « fait » dan « va » tidak dipakai untuk umur."),
  gram(1, "Je n'aime pas ___ café.", ["le", "du", "de", "un"], "Setelah aimer (juga adorer, détester), kata benda umum memakai le/la/les, juga dalam kalimat negatif. « De » hanya menggantikan un/une/des/du sesudah negasi, bukan le; « du » partitif dan « un » tidak cocok untuk makna « kopi secara umum »."),
  gram(1, "Nous ___ à Lyon depuis deux ans.", ["habitons", "habitez", "habitent", "habite"], "Subjek nous → akhiran -ons. « Habitez » untuk vous, « habitent » untuk ils/elles, « habite » untuk je/il/elle."),
  gram(1, "Léa cherche ___ sac.", ["son", "sa", "ses", "leur"], "Kata kepunyaan mengikuti jenis benda yang dimiliki, bukan pemiliknya: sac maskulin → son, walaupun Léa perempuan. « Sa » untuk benda feminin tunggal, « ses » untuk benda jamak, « leur » untuk pemilik lebih dari satu orang."),
  gram(1, "Elle porte une robe ___.", ["blanche", "blanc", "blancs", "blanches"], "Kata sifat menyesuaikan kata benda: robe feminin tunggal → blanche (blanc menjadi blanche, bukan sekadar ditambah -e). « Blanc » maskulin tunggal, « blancs » maskulin jamak, « blanches » feminin jamak."),
  // Mahir
  gram(3, "Hier soir, mes sœurs sont ___ au cinéma.", ["allées", "allé", "allés", "allée"], "Dengan auxiliaire être, participe passé menyesuaikan subjek: mes sœurs (feminin jamak) → allées. « Allé » maskulin tunggal, « allés » maskulin jamak, « allée » feminin tunggal."),
  gram(3, "Combien de cafés buvez-vous par jour ? — Nous ___ buvons trois.", ["en", "les", "y", "leur"], "En menggantikan kata benda yang disertai jumlah: nous en buvons trois (cafés). « Les » menggantikan benda tertentu dan tidak dipakai bersama angka seperti ini, « y » menggantikan tempat atau à + benda, « leur » menggantikan à + orang jamak."),
  gram(3, "Je ___ la télévision quand le téléphone a sonné.", ["regardais", "ai regardé", "regarde", "regarderai"], "Kegiatan yang sedang berlangsung saat ada kejadian lain memakai imparfait (je regardais); kejadian yang menyela memakai passé composé (a sonné). « Ai regardé » menyatakan kegiatan yang sudah selesai; « regarde » (présent) dan « regarderai » (futur) tidak cocok dengan cerita lampau."),
  gram(3, "Ce restaurant est ___ que l'autre. Sa cuisine est excellente.", ["meilleur", "meilleure", "plus bon", "meilleurs"], "Perbandingan bon adalah meilleur (« plus bon » tidak dipakai), dan menyesuaikan restaurant (maskulin tunggal). « Meilleure » untuk feminin, « meilleurs » untuk maskulin jamak."),
  gram(3, "Le film ___ nous avons vu hier était super.", ["que", "qui", "où", "dont"], "Que dipakai jika kata yang diganti adalah objek kata kerja berikutnya (nous avons vu le film). « Qui » untuk subjek (le film qui passe ce soir), « où » untuk tempat atau waktu, « dont » untuk de + kata benda."),
];

const vocabulaire: Question[] = [
  // Dasar
  vocab(1, "Il fait froid, je mets mon ___.", ["manteau", "maillot de bain", "short", "tee-shirt"], "Manteau = mantel, pakaian untuk cuaca dingin. Maillot de bain (baju renang), short (celana pendek), dan tee-shirt (kaus) dipakai saat panas."),
  vocab(1, "Pour couper la viande, j'utilise un ___.", ["couteau", "verre", "bol", "plat"], "Couteau = pisau, alat untuk memotong. Verre (gelas), bol (mangkuk), dan plat (piring saji) tidak bisa memotong."),
  vocab(1, "Le père de ma mère, c'est mon ___.", ["grand-père", "oncle", "cousin", "neveu"], "Ayah dari ibu = grand-père (kakek). Oncle (paman) adalah saudara orang tua, cousin (sepupu) anak paman/bibi, neveu (keponakan) anak saudara kita."),
  vocab(1, "Pour voir l'heure, je regarde ma ___.", ["montre", "lampe", "chaise", "fenêtre"], "Montre = jam tangan, untuk melihat waktu. Lampe (lampu), chaise (kursi), dan fenêtre (jendela) tidak menunjukkan jam."),
  vocab(1, "Le contraire de « grand », c'est « ___ ».", ["petit", "gros", "long", "haut"], "Lawan kata grand (besar/tinggi) adalah petit (kecil). Gros (gemuk), long (panjang), dan haut (tinggi) bukan lawannya; haut malah bermakna mirip."),
  // Menengah
  vocab(2, "Je voudrais envoyer ce colis. Où est le ___ de poste, s'il vous plaît ?", ["bureau", "salon", "rayon", "quai"], "Bureau de poste = kantor pos, tempat mengirim paket. Salon (ruang tamu), rayon (bagian di toko), dan quai (peron) tidak membentuk ungkapan dengan « de poste »."),
  vocab(2, "Le médecin m'a donné une ___ pour acheter des médicaments à la pharmacie.", ["ordonnance", "addition", "recette", "monnaie"], "Ordonnance = resep dokter. Addition adalah tagihan di restoran, recette adalah resep masakan, monnaie adalah uang kembalian."),
  vocab(2, "Le train pour Marseille part du ___ numéro 3.", ["quai", "trottoir", "couloir", "comptoir"], "Quai = peron di stasiun, tempat naik kereta. Trottoir (trotoar), couloir (lorong), dan comptoir (meja konter) bukan tempat kereta berangkat."),
  vocab(2, "Je loue un appartement. Le ___ est de 700 euros par mois.", ["loyer", "salaire", "billet", "chèque"], "Loyer = uang sewa rumah yang dibayar tiap bulan. Salaire adalah gaji yang diterima, billet adalah tiket atau uang kertas, chèque adalah cek."),
  // Mahir
  vocab(3, "Il a raté son bus, alors il est arrivé en ___ au travail.", ["retard", "avance", "panne", "avant"], "Ketinggalan bus → datang terlambat (en retard). « En avance » berarti lebih awal, berlawanan dengan konteks; « en panne » (mogok) untuk mesin, bukan orang; « en avant » berarti ke depan."),
  vocab(3, "Je n'ai plus d'argent liquide, je dois aller au ___ pour retirer de l'argent.", ["distributeur", "répondeur", "ordinateur", "chauffeur"], "Distributeur (de billets) = ATM, untuk menarik uang tunai. Répondeur (mesin penjawab telepon), ordinateur (komputer), dan chauffeur (sopir) tidak mengeluarkan uang."),
  vocab(3, "Cette chemise est trop petite. Je voudrais l'___ contre une taille plus grande.", ["échanger", "emprunter", "envoyer", "oublier"], "Échanger … contre = menukar dengan; cocok untuk mengganti ukuran di toko. Emprunter (meminjam), envoyer (mengirim), dan oublier (melupakan) tidak dipakai dengan « contre une taille »."),
  vocab(3, "Mon voisin est très ___ : il parle à tout le monde et il adore organiser des fêtes.", ["sociable", "timide", "avare", "triste"], "Sociable = suka bergaul, sesuai dengan suka bicara dengan semua orang dan mengadakan pesta. Timide (pemalu) berlawanan dengan gambaran itu; triste (sedih) dan avare (pelit) tidak berhubungan."),
  vocab(3, "Il n'y a pas de bus direct pour l'aéroport. Il faut ___ de bus à la gare : d'abord le 5, puis le 12.", ["changer", "attendre", "conduire", "payer"], "Changer de bus = pindah bus, sesuai dengan naik bus 5 lalu bus 12. « Attendre », « conduire », dan « payer » tidak dipakai dengan pola « ___ de bus » dan tidak menjelaskan perpindahan."),
];

// ================================================================
// Production écrite
// ================================================================

const RACONTER_CHECK = ["Salam pembuka dan penutup sesuai penerima.", "Penanda waktu (d'abord, ensuite, après, enfin)."];

const raconter: Question[] = [
  // Dasar
  write(
    W_RAC,
    1,
    "Samedi dernier, vous avez passé la journée à la plage avec des amis. Vous écrivez un message à votre ami français Lucas pour raconter cette journée.",
    [...RACONTER_CHECK, "Kegiatan dengan passé composé (nous sommes allés, nous avons nagé).", "Satu kesan (C'était super !)."],
    "Salut Lucas,\nSamedi dernier, je suis allée à la plage avec trois amis. Nous sommes partis à huit heures en voiture. D'abord, nous avons nagé dans la mer. Ensuite, nous avons mangé du poisson grillé dans un petit restaurant. L'après-midi, nous avons joué au volley et nous avons pris beaucoup de photos. Nous sommes rentrés le soir, très fatigués. C'était une journée super !\nÀ bientôt,\nMaya",
  ),
  write(
    W_RAC,
    1,
    "Le week-end dernier, vous avez fêté votre anniversaire. Vous écrivez à une amie française pour raconter la fête : où, avec qui, ce que vous avez fait et vos impressions.",
    [...RACONTER_CHECK, "Tempat dan peserta pesta.", "Kegiatan dengan passé composé.", "Kesan (J'ai adoré…, C'était…)."],
    "Chère Juliette,\nLe week-end dernier, j'ai fêté mes vingt-cinq ans ! J'ai invité ma famille et mes amis dans un restaurant près de chez moi. Nous avons mangé un très bon repas et ma sœur a apporté un énorme gâteau au chocolat. Après, nous avons dansé et chanté jusqu'à minuit. Mes amis m'ont offert un sac et des livres. J'ai adoré cette soirée !\nBises,\nDimas",
  ),
  // Menengah
  write(
    W_RAC,
    2,
    "Vous avez fait un voyage en train et il y a eu un problème (retard, bagage perdu, mauvaise place…). Vous racontez ce voyage sur votre blog.",
    [...RACONTER_CHECK, "Masalah yang terjadi dan penyelesaiannya.", "Passé composé untuk kejadian; imparfait untuk suasana (il faisait chaud, il y avait…).", "Perasaan (J'étais fatigué(e), j'avais peur…)."],
    "Mon voyage à Bordeaux\nVendredi dernier, j'ai pris le train de Paris à Bordeaux. Il y avait beaucoup de monde dans la gare. Le train est parti à l'heure, mais après une heure, il s'est arrêté au milieu de la campagne. Il y avait un problème technique. Nous avons attendu deux heures ! Il faisait très chaud et j'étais fatigué. Finalement, je suis arrivé à vingt-deux heures. Heureusement, mon ami m'attendait à la gare.",
  ),
  write(
    W_RAC,
    2,
    "Vous êtes allé(e) à un concert ou à un festival. Vous écrivez à un ami pour raconter la soirée et donner vos impressions.",
    [...RACONTER_CHECK, "Kapan, di mana, dengan siapa.", "Passé composé dan beberapa imparfait untuk deskripsi.", "Pendapat dengan alasan (C'était génial parce que…)."],
    "Salut Antoine,\nSamedi soir, je suis allée au festival de musique de Jakarta avec mon frère. Il y avait des milliers de personnes ! D'abord, nous avons écouté un groupe de jazz. Ensuite, mon chanteur préféré est arrivé sur scène. Il a chanté pendant deux heures et tout le monde dansait. Après le concert, nous avons mangé des brochettes dans la rue. C'était génial, parce que l'ambiance était vraiment joyeuse. Tu dois venir l'année prochaine !\nÀ bientôt,\nSari",
  ),
  // Mahir
  write(
    W_RAC,
    3,
    "Vous racontez à un ami votre premier jour dans un nouveau travail ou une nouvelle école : comment s'est passée la journée, les personnes que vous avez rencontrées et ce que vous avez ressenti.",
    [...RACONTER_CHECK, "Imparfait untuk perasaan dan deskripsi (j'étais stressé(e), le bureau était…).", "Passé composé untuk kejadian berurutan.", "Kesimpulan atau rencana (Demain, je vais…)."],
    "Cher Rizal,\nHier, c'était mon premier jour dans mon nouveau travail. Le matin, j'étais très stressée et je suis arrivée trente minutes en avance ! Le bureau était grand et lumineux. Ma chef m'a présenté mes collègues. Ils étaient tous gentils. À midi, nous avons déjeuné ensemble dans un petit restaurant. L'après-midi, j'ai appris à utiliser le logiciel de l'entreprise. Le soir, j'étais fatiguée mais contente. Demain, je vais commencer mon premier projet.\nÀ bientôt,\nAnisa",
  ),
  write(
    W_RAC,
    3,
    "Sur un forum, on vous demande de raconter un souvenir de vacances de votre enfance. Décrivez le lieu et les personnes, puis racontez ce qui s'est passé.",
    [...RACONTER_CHECK, "Imparfait untuk latar dan kebiasaan (Quand j'avais dix ans, nous allions…).", "Passé composé untuk kejadian khusus (Un jour, j'ai…).", "Perasaan saat itu atau sekarang (Je m'en souviens encore…)."],
    "Quand j'avais dix ans, nous passions toutes les vacances chez mes grands-parents, dans un petit village près de Malang. Leur maison était entourée de rizières et il y avait toujours des animaux dans le jardin. Un jour, mon cousin et moi, nous sommes partis seuls dans la forêt. Nous nous sommes perdus et nous avions très peur ! Finalement, un agriculteur nous a trouvés et il nous a ramenés à la maison. Ma grand-mère était fâchée, mais elle nous a préparé un bon repas. Je m'en souviens encore !",
  ),
];

const REPONDRE_CHECK = ["Salam pembuka dan penutup yang sesuai (tu untuk teman, vous untuk situasi formal).", "Menjawab semua poin dalam pesan yang diterima."];

const repondre: Question[] = [
  // Dasar
  write(
    W_REP,
    1,
    "Vous avez reçu ce message. Vous répondez à Chloé : vous acceptez l'invitation, vous dites ce que vous allez apporter et vous posez une question.",
    [...REPONDRE_CHECK, "Menerima undangan (Avec plaisir !, Bonne idée !).", "Apa yang akan dibawa (Je vais apporter…).", "Satu pertanyaan (À quelle heure… ? Où… ?)."],
    "Salut Chloé,\nMerci pour ton invitation, c'est une très bonne idée ! Je viens avec plaisir au pique-nique dimanche. Je vais apporter une salade de riz et des fruits. Je peux aussi apporter des jus de fruits, si tu veux. On se retrouve à quelle heure, et à quel endroit exactement dans le parc ? Est-ce que je peux venir avec ma colocataire ?\nÀ dimanche,\nNina",
    "Salut !\nDimanche, s'il fait beau, j'organise un pique-nique au parc avec des amis. Tu veux venir ? Chacun apporte quelque chose à manger.\nChloé",
  ),
  write(
    W_REP,
    1,
    "Vous avez reçu ce message. Vous répondez à Thomas : vous refusez poliment, vous expliquez pourquoi et vous proposez un autre jour.",
    [...REPONDRE_CHECK, "Menolak dengan sopan (Je suis désolé(e), mais je ne peux pas…).", "Alasan (parce que…).", "Usul hari lain (Tu es libre… ?)."],
    "Salut Thomas,\nMerci pour ton message. Je suis désolée, mais je ne peux pas venir au cinéma vendredi soir. Ma tante arrive de Bali et je vais dîner avec ma famille. Mais j'ai très envie de voir ce film ! Tu es libre samedi après-midi ? On peut aller à la séance de seize heures et prendre un café après. Dis-moi si ça te va.\nBises,\nPutri",
    "Coucou !\nVendredi soir, je vais voir le nouveau film de science-fiction au cinéma Pathé. Tu viens avec moi ? La séance est à 20 h.\nThomas",
  ),
  // Menengah
  write(
    W_REP,
    2,
    "Vous avez reçu ce courriel d'une collègue. Vous répondez : vous acceptez, vous participez au cadeau, vous proposez une idée de cadeau et vous posez une question pratique.",
    [...REPONDRE_CHECK, "Menerima undangan.", "Ikut patungan hadiah dan usul hadiah (On peut lui offrir…).", "Pertanyaan praktis (Où… ? Combien… ?)."],
    "Bonjour Céline,\nMerci pour ton courriel. Je serai bien sûr là vendredi pour le départ de Michel ! Je participe au cadeau avec plaisir. Comme il aime beaucoup voyager, on peut lui offrir un beau sac de voyage ou un guide du Japon, parce qu'il va visiter ce pays cet été. Combien est-ce que je dois donner, et à qui ? Je peux aussi apporter un gâteau.\nÀ vendredi,\nBudi",
    "Bonjour à tous,\nMichel part à la retraite à la fin du mois. Nous organisons un pot de départ vendredi à 17 h, dans la salle de réunion. Nous voulons aussi lui offrir un cadeau. Qui veut participer ?\nCéline",
  ),
  write(
    W_REP,
    2,
    "Vous allez faire un séjour linguistique en France. Votre famille d'accueil vous écrit. Vous répondez à toutes ses questions et vous posez une question à votre tour.",
    [...REPONDRE_CHECK, "Tanggal dan jam kedatangan.", "Makanan yang disukai/tidak disukai (J'aime…, Je ne mange pas…).", "Satu pertanyaan untuk keluarga."],
    "Bonjour Madame Dubois,\nMerci beaucoup pour votre message. J'arrive à Nantes le samedi 5 juillet, à quatorze heures, en train de Paris. Je mange presque tout, j'adore les légumes et le fromage ! Mais je ne mange pas de porc. Le week-end, j'aimerais visiter la ville et faire du vélo. Est-ce que la maison est loin de l'école de langue ? J'ai hâte de vous rencontrer !\nCordialement,\nFajar",
    "Bonjour,\nNous sommes très contents de vous accueillir cet été ! Quel jour et à quelle heure arrivez-vous ? Est-ce qu'il y a des choses que vous ne mangez pas ? Et qu'est-ce que vous aimez faire le week-end ?\nSylvie Dubois",
  ),
  // Mahir
  write(
    W_REP,
    3,
    "Votre amie Camille vous invite à passer une semaine chez elle à Nice. Vous lui répondez : vous la remerciez, vous acceptez mais seulement pour quelques jours (expliquez pourquoi), vous proposez des activités et vous posez des questions sur le voyage.",
    [...REPONDRE_CHECK, "Menerima sebagian dengan alasan (mais je ne peux rester que…, parce que…).", "Usul kegiatan dengan on pourrait / j'aimerais.", "Dua pertanyaan tentang perjalanan (transportasi, apa yang dibawa)."],
    "Chère Camille,\nMerci beaucoup pour ton invitation, c'est très gentil ! Malheureusement, je ne peux pas rester une semaine entière, parce que je commence un stage le 20 juillet. Mais je peux venir du 14 au 17 juillet. On pourrait aller à la plage, visiter la vieille ville et goûter la socca. J'aimerais aussi voir Monaco, si c'est possible. Est-ce qu'il vaut mieux venir en train ou en avion ? Et qu'est-ce que je dois apporter ?\nGros bisous,\nLaras",
    "Coucou !\nCet été, j'ai un grand appartement à Nice pour moi toute seule. Tu veux venir passer une semaine chez moi, du 14 au 21 juillet ? Il y a la mer, le soleil et plein de choses à faire !\nCamille",
  ),
  write(
    W_REP,
    3,
    "Votre voisin vous a laissé ce message. Vous lui répondez : vous vous excusez, vous expliquez ce qui s'est passé, vous proposez une solution pour l'avenir et vous l'invitez.",
    [...REPONDRE_CHECK, "Permintaan maaf (Je suis vraiment désolé(e)…).", "Penjelasan kejadian dengan passé composé / imparfait.", "Solusi ke depan (À l'avenir, je vais…) dan undangan kepada tetangga.", "Memakai vous kepada tetangga."],
    "Bonjour Monsieur Lambert,\nJe suis vraiment désolé pour le bruit de samedi soir. C'était l'anniversaire de mon colocataire et nous avions invité beaucoup d'amis. Nous n'avons pas fait attention à l'heure. À l'avenir, je vais vous prévenir avant une fête et nous allons arrêter la musique à vingt-deux heures. Pour m'excuser, je vous invite à prendre un café chez moi dimanche après-midi. Vous êtes libre ?\nCordialement,\nArief, appartement 3B",
    "Bonjour,\nSamedi soir, votre musique était très forte jusqu'à deux heures du matin. Mes enfants n'ont pas pu dormir. Ce n'est pas la première fois. Merci de faire attention.\nM. Lambert, appartement 2B",
  ),
];

// ================================================================
// Production orale
// ================================================================

const entretien: Question[] = [
  // Dasar
  speak(
    S1,
    1,
    "L'examinateur vous dit : « Bonjour. Présentez-vous, s'il vous plaît. Parlez de votre famille, de vos études ou de votre travail et de vos loisirs. »",
    ["Nama, umur, asal, tempat tinggal.", "Keluarga (J'ai…, Mon père est…).", "Studi atau pekerjaan (Je suis étudiant(e) en…, Je travaille dans…).", "Hobi dengan alasan (J'aime… parce que…)."],
    "Bonjour. Je m'appelle Ayu Pratiwi, j'ai vingt-trois ans et je suis indonésienne. J'habite à Bandung avec mes parents et mon petit frère. Mon père est ingénieur et ma mère est professeure. Je suis étudiante en architecture, en dernière année. Pendant mon temps libre, j'aime dessiner et faire de la randonnée, parce que j'adore la nature. Le week-end, je vais souvent au cinéma avec mes amis.",
  ),
  speak(
    S1,
    1,
    "L'examinateur vous demande : « Où est-ce que vous habitez ? Décrivez votre logement et votre quartier. »",
    ["Jenis tempat tinggal (une maison, un appartement).", "Ruangan dan deskripsi (Il y a…, grand, clair, calme).", "Lingkungan sekitar (près de, à côté de, loin de).", "Pendapat (J'aime / Je n'aime pas… parce que…)."],
    "J'habite dans un petit appartement au centre de Surabaya. Il y a une chambre, un salon, une cuisine et une salle de bains. Mon appartement est au cinquième étage, alors il est très clair. Mon quartier est animé : il y a un marché, des restaurants et une station de bus à côté de chez moi. J'aime mon quartier parce que tout est près, mais il est un peu bruyant le soir.",
  ),
  // Menengah
  speak(
    S1,
    2,
    "L'examinateur vous demande : « Qu'est-ce que vous avez fait pendant vos dernières vacances ? »",
    ["Kapan dan ke mana (L'été dernier, je suis allé(e) à…).", "Passé composé dengan avoir dan être.", "Deskripsi dengan imparfait (Il faisait beau, c'était…).", "Kesan akhir."],
    "Pendant mes dernières vacances, en décembre, je suis allé à Lombok avec deux amis. Nous avons pris le bateau depuis Bali. Il faisait très beau et la mer était magnifique. Nous avons fait de la plongée et nous avons visité des villages traditionnels. Un soir, nous avons mangé du poisson sur la plage. C'était des vacances super, je voudrais y retourner.",
  ),
  speak(
    S1,
    2,
    "L'examinateur vous demande : « Parlez-moi de votre meilleur ami ou de votre meilleure amie. »",
    ["Nama dan sejak kapan berteman (On se connaît depuis…).", "Deskripsi fisik dan sifat (Il/Elle est grand(e), drôle, généreux/généreuse).", "Kegiatan bersama (Nous aimons…, Nous allons souvent…).", "Kesepakatan maskulin/feminin kata sifat."],
    "Ma meilleure amie s'appelle Dina. On se connaît depuis le lycée, ça fait huit ans. Elle est petite, elle a les cheveux longs et elle porte des lunettes. Elle est très drôle et généreuse, elle aide toujours les autres. Nous aimons faire les magasins et regarder des séries coréennes ensemble. Maintenant, elle habite à Jakarta, mais nous nous téléphonons chaque semaine.",
  ),
  // Mahir
  speak(
    S1,
    3,
    "L'examinateur vous demande : « Comment était votre vie quand vous étiez enfant ? Qu'est-ce qui a changé aujourd'hui ? »",
    ["Imparfait untuk kebiasaan masa kecil (Quand j'étais petit(e), j'habitais…, je jouais…).", "Présent untuk keadaan sekarang (Maintenant, je…).", "Perbandingan (plus, moins, avant / maintenant).", "Minimal dua perubahan."],
    "Quand j'étais petit, j'habitais dans un village près de Solo. Je jouais tous les jours dehors avec mes cousins et j'allais à l'école à pied. Il n'y avait pas d'internet chez nous. Maintenant, j'habite à Jakarta et je prends le métro pour aller au travail. Ma vie est plus rapide et plus stressante qu'avant. Mais j'ai plus de choix : je peux voir des films, apprendre des langues et rencontrer des gens du monde entier.",
  ),
  speak(
    S1,
    3,
    "L'examinateur vous demande : « Pourquoi apprenez-vous le français ? Quels sont vos projets pour les prochaines années ? »",
    ["Alasan dengan parce que / pour + infinitif.", "Rencana dengan futur proche (je vais…) dan je voudrais / j'aimerais.", "Penanda waktu (l'année prochaine, dans deux ans).", "Kalimat terhubung (d'abord, ensuite, après)."],
    "J'apprends le français pour deux raisons. D'abord, je voudrais faire un master en France, parce que les universités sont bonnes et pas trop chères. Ensuite, j'aime beaucoup la culture française, surtout la littérature. L'année prochaine, je vais passer le DELF B1. Après, dans deux ans, j'aimerais étudier le tourisme à Montpellier. Plus tard, je voudrais travailler dans un hôtel international en Indonésie.",
  ),
];

const MONO_CHECK = ["Pengantar singkat tentang topik.", "Dua atau tiga ide dengan contoh pribadi.", "Penghubung (d'abord, ensuite, et puis, enfin, parce que).", "Penutup singkat."];

const monologue: Question[] = [
  // Dasar
  speak(
    S2,
    1,
    "Sujet : Votre plat préféré. Quel est ce plat ? Comment est-ce qu'on le prépare ? Quand est-ce que vous le mangez ?",
    [...MONO_CHECK, "Kosakata makanan dan rasa (épicé, sucré, délicieux)."],
    "Mon plat préféré, c'est le rendang. C'est un plat de viande de bœuf de l'ouest de Sumatra. On cuit la viande pendant plusieurs heures avec du lait de coco et beaucoup d'épices. C'est un peu épicé mais délicieux. D'habitude, je le mange avec du riz blanc. Chez moi, ma mère le prépare pour les fêtes, surtout pour l'Aïd. Quand je mange du rendang, je pense à ma famille.",
  ),
  speak(
    S2,
    1,
    "Sujet : Votre sport ou votre activité préférée. Qu'est-ce que vous faites ? Où, quand et avec qui ? Pourquoi est-ce que vous aimez cette activité ?",
    [...MONO_CHECK, "Faire du / de la / de l' + olahraga, jouer au / à la."],
    "Mon activité préférée, c'est le badminton. C'est un sport très populaire en Indonésie. Je joue deux fois par semaine, le mardi soir et le samedi matin, dans un club près de chez moi. Je joue avec mes collègues. J'aime ce sport parce qu'il est rapide et parce qu'on peut jouer à tout âge. Après le match, nous allons souvent boire un jus de fruits ensemble.",
  ),
  // Menengah
  speak(
    S2,
    2,
    "Sujet : Une fête importante dans votre pays. Décrivez cette fête. Qu'est-ce que les gens font ? Comment est-ce que vous la passez ?",
    [...MONO_CHECK, "Présent untuk kebiasaan (on prépare, les gens rendent visite…).", "Pengalaman pribadi tahun lalu dengan passé composé."],
    "En Indonésie, une fête très importante est l'Aïd al-Fitr, à la fin du ramadan. Avant la fête, beaucoup de gens rentrent dans leur ville natale. Le jour de la fête, on va à la mosquée le matin, puis on rend visite à la famille et aux voisins. On demande pardon et on mange des plats spéciaux, comme le ketupat. L'année dernière, je suis allée chez mes grands-parents à Yogyakarta. C'était fatigant mais très joyeux.",
  ),
  speak(
    S2,
    2,
    "Sujet : Internet et votre téléphone. Comment est-ce que vous utilisez internet et votre téléphone dans la vie de tous les jours ? Qu'est-ce que vous aimez et qu'est-ce qui ne vous plaît pas ?",
    [...MONO_CHECK, "Kebiasaan dengan présent dan frekuensi (tous les jours, souvent, le soir).", "Hal positif dan negatif (J'aime…, mais je n'aime pas…)."],
    "J'utilise mon téléphone tous les jours, du matin au soir. D'abord, je l'utilise pour parler avec ma famille et mes amis, surtout avec des messages. Ensuite, je regarde des vidéos et j'écoute de la musique dans le bus. J'apprends aussi le français avec une application. J'aime internet parce que c'est pratique et rapide. Mais je n'aime pas passer trop de temps sur les réseaux sociaux. Le soir, j'essaie d'éteindre mon téléphone une heure avant de dormir.",
  ),
  // Mahir
  speak(
    S2,
    3,
    "Sujet : Un voyage qui vous a marqué. Racontez ce voyage : où, quand, avec qui. Qu'est-ce qui s'est passé ? Pourquoi est-ce que c'est un bon souvenir ?",
    [...MONO_CHECK, "Passé composé untuk kejadian, imparfait untuk deskripsi.", "Menjelaskan mengapa berkesan (C'était inoubliable parce que…)."],
    "Le voyage qui m'a le plus marqué, c'est mon premier voyage seul, il y a deux ans. Je suis allé à Singapour pour un concert. J'avais un peu peur parce que je ne connaissais personne. Le premier jour, je me suis perdu dans le métro, mais une dame très gentille m'a aidé. Le concert était magnifique et j'ai rencontré deux étudiants français. Nous sommes restés amis. C'était inoubliable, parce que j'ai appris à être indépendant.",
  ),
  speak(
    S2,
    3,
    "Sujet : Ville ou campagne ? Où est-ce que vous préférez vivre ? Donnez des avantages et des inconvénients et expliquez votre choix.",
    [...MONO_CHECK, "Perbandingan (plus… que, moins… que, aussi… que).", "Avantages / inconvénients dan kesimpulan pribadi (Moi, je préfère…)."],
    "Aujourd'hui, j'habite en ville, mais j'ai grandi à la campagne. La ville a des avantages : il y a plus de travail, plus de magasins et plus d'activités culturelles. Mais la vie est aussi plus chère et il y a beaucoup de pollution et d'embouteillages. À la campagne, l'air est plus pur et les gens sont plus calmes, mais il y a moins de transports. Moi, je préfère la ville pour le moment, parce que je suis jeune et j'aime sortir. Plus tard, j'aimerais habiter à la campagne avec ma famille.",
  ),
];

const INTER_CHECK = ["Menyapa dan menutup percakapan dengan sopan.", "Mengajukan pertanyaan dan menanggapi jawaban penguji.", "Register sesuai situasi (vous untuk penjual/petugas, tu untuk teman)."];

const interaction: Question[] = [
  // Dasar
  speak(
    S3,
    1,
    "Vous êtes dans un magasin. Vous cherchez un cadeau pour l'anniversaire d'un ami. Vous demandez des conseils au vendeur (l'examinateur), vous comparez deux objets, vous demandez le prix et vous achetez.",
    [...INTER_CHECK, "Menjelaskan kebutuhan (Je cherche un cadeau pour…).", "Membandingkan (plus joli, moins cher).", "Membayar (Je peux payer par carte ?)."],
    "Bonjour monsieur. Je cherche un cadeau pour un ami. C'est son anniversaire samedi. Il aime la musique et le sport. Qu'est-ce que vous me conseillez ? … Ces écouteurs coûtent combien ? Et ce sac de sport ? Le sac est moins cher, mais les écouteurs sont plus pratiques pour lui. Je prends les écouteurs. Vous pouvez faire un paquet cadeau ? Je peux payer par carte ? Merci beaucoup, au revoir.",
  ),
  speak(
    S3,
    1,
    "Vous téléphonez à un restaurant pour réserver une table pour un dîner en famille. L'examinateur joue le rôle de l'employé. Vous donnez le jour, l'heure, le nombre de personnes et vous posez des questions sur le menu.",
    [...INTER_CHECK, "Je voudrais réserver une table pour…", "Hari, jam, jumlah orang, nama.", "Pertanyaan tentang menu (Vous avez des plats végétariens ?)."],
    "Bonjour madame. Je voudrais réserver une table pour samedi soir, s'il vous plaît. Pour six personnes, vers dix-neuf heures trente. … Vingt heures, d'accord, pas de problème. C'est au nom de Wijaya. Est-ce que vous avez des plats végétariens ? Ma sœur ne mange pas de viande. Et il y a un menu pour les enfants ? Parfait. Merci beaucoup, à samedi !",
  ),
  // Menengah
  speak(
    S3,
    2,
    "Vous voulez organiser une sortie ce week-end avec un ami français (l'examinateur). Vous proposez des activités, vous discutez et vous choisissez ensemble le jour, l'heure et le lieu du rendez-vous.",
    [...INTER_CHECK, "Mengusulkan (On pourrait…, Ça te dit de… ?).", "Menerima / menolak usul (Bonne idée !, Je préfère…).", "Menyepakati hari, jam, tempat."],
    "Salut Julien ! Tu es libre ce week-end ? On pourrait faire quelque chose ensemble. Ça te dit d'aller au musée samedi ? … Ah, tu préfères être dehors ? D'accord. Alors, on pourrait faire du vélo au bord du canal et pique-niquer. Dimanche, c'est mieux pour toi ? Parfait. On se retrouve à dix heures devant la gare ? J'apporte des sandwichs et toi, les boissons. À dimanche !",
  ),
  speak(
    S3,
    2,
    "Vous êtes à la réception d'un hôtel. Il y a un problème dans votre chambre (pas d'eau chaude, chambre bruyante…). Vous expliquez le problème au réceptionniste (l'examinateur) et vous demandez une solution.",
    [...INTER_CHECK, "Menjelaskan masalah (Il y a un problème…, Il n'y a pas de…).", "Meminta solusi dengan sopan (Est-ce que je peux changer de chambre ?).", "Menyetujui solusi."],
    "Bonsoir monsieur. Je suis dans la chambre deux cent quatre. Il y a un problème : il n'y a pas d'eau chaude dans la salle de bains. Et la chambre est très bruyante, elle est au-dessus du bar. Est-ce que je peux changer de chambre, s'il vous plaît ? … Une chambre au troisième étage, côté jardin ? C'est parfait. Je peux avoir la nouvelle clé maintenant ? Merci beaucoup pour votre aide.",
  ),
  // Mahir
  speak(
    S3,
    3,
    "Vous avez acheté un téléphone il y a une semaine et il ne marche plus. Vous retournez au magasin. Le vendeur (l'examinateur) ne veut pas vous rembourser tout de suite. Vous expliquez le problème, vous insistez poliment et vous trouvez une solution.",
    [...INTER_CHECK, "Menceritakan masalah dengan passé composé (Je l'ai acheté…, il s'est arrêté…).", "Bersikeras dengan sopan (Je comprends, mais…).", "Membandingkan pilihan solusi (remboursement, échange, réparation)."],
    "Bonjour madame. J'ai acheté ce téléphone ici la semaine dernière. Voici le ticket de caisse. Depuis hier, il ne s'allume plus. Je l'ai chargé toute la nuit, mais rien. Je voudrais être remboursé, s'il vous plaît. … Je comprends, mais le téléphone est neuf et je ne l'ai pas fait tomber. Une réparation prend trois semaines ? C'est trop long, j'en ai besoin pour mon travail. Alors, est-ce que vous pouvez l'échanger contre un neuf aujourd'hui ? D'accord, merci beaucoup.",
  ),
  speak(
    S3,
    3,
    "Avec un ami (l'examinateur), vous organisez un week-end à la montagne pour fêter la fin des examens. Vous avez un petit budget. Vous discutez du transport, du logement et des activités. Vous n'êtes pas toujours d'accord : vous donnez votre avis et vous trouvez un compromis.",
    [...INTER_CHECK, "Memberi pendapat (Je pense que…, À mon avis…).", "Tidak setuju dengan sopan dan berkompromi (Oui, mais…, Alors, on peut…).", "Membicarakan harga (C'est trop cher, c'est moins cher)."],
    "Alors, pour le week-end à la montagne, comment on y va ? Moi, je pense que le train est plus rapide. … C'est vrai, le bus est moins cher. D'accord, on prend le bus. Pour dormir, l'hôtel est trop cher pour nous. À mon avis, une auberge de jeunesse ou un camping, c'est mieux. Tu préfères l'auberge ? Bon, d'accord, c'est plus confortable. Et samedi, on pourrait faire une randonnée le matin et visiter le lac l'après-midi. Le soir, on mange au restaurant ? Oui, mais pas trop cher !",
  ),
];

// ================================================================

export const delfA2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...annonces,
    ...repondeur,
    ...radio,
    ...conversations,
    ...orienter,
    ...instructions,
    ...informer,
    ...correspondance,
    ...raconter,
    ...repondre,
    ...entretien,
    ...monologue,
    ...interaction,
    ...grammaire,
    ...vocabulaire,
  ],
  taskGroups: [
    { name: "Compréhension de l'oral", tasks: [O_ANN, O_REP, O_RAD, O_CONV] },
    { name: "Compréhension des écrits", tasks: [E_ORI, E_INS, E_INF, E_COR] },
    { name: "Production écrite", tasks: [W_RAC, W_REP] },
    { name: "Production orale", tasks: [S1, S2, S3] },
    // Bukan bagian resmi DELF, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammaire et vocabulaire (latihan dasar)", tasks: [G, V] },
  ],
  taskAlias: {
    "Compréhension de l'oral": O_ANN,
    "Compréhension orale": O_CONV,
    "Compréhension des écrits": E_ORI,
    "Compréhension écrite": E_COR,
    "Exercice 1: raconter": W_RAC,
    "Production orale: monologue suivi": S2,
    "Production orale: exercice en interaction": S3,
  },
};
