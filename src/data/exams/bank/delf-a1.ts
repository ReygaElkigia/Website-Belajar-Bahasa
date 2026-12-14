import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DELF A1: soal per jenis latihan di empat épreuve resmi, bertahap dari
 * Dasar (pesan sangat pendek, satu informasi) ke Menengah (dua atau tiga
 * informasi) dan Mahir (dokumen lebih panjang dengan pengecoh, mis. jadwal yang
 * berubah). Semua soal, rekaman, dan dokumen ditulis tim Tutur meniru jenis
 * latihan resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

// ---------- Nama jenis latihan ----------

const O_MSG = "Messages et annonces";
const O_INS = "Instructions";
const O_CONV = "Conversations courtes";
const E_MSG = "Message personnel";
const E_AFF = "Affiche / annonce";
const E_HOR = "Horaires et programmes";
const E_INS = "Instructions écrites";
const FORM = "Remplir un formulaire";
const MSG = "Message court";
const S1 = "Entretien dirigé";
const S2 = "Échange d'informations";
const S3 = "Dialogue simulé";

// ---------- Pembuat soal ----------

/** Satu rekaman atau dokumen untuk satu sampai tiga soal pilihan ganda (opsi pertama benar). */
const doc =
  (task: string, key: "audio" | "passage") =>
  (level: Lv, text: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, [key]: text, prompt: q, opts, explain }));

const oMsg = doc(O_MSG, "audio");
const oIns = doc(O_INS, "audio");
const oConv = doc(O_CONV, "audio");
const eMsg = doc(E_MSG, "passage");
const eAff = doc(E_AFF, "passage");
const eHor = doc(E_HOR, "passage");
const eIns = doc(E_INS, "passage");

type Fill = [display: string, answer: string, accept: string[], explain: string];

/** Formulir: satu situasi untuk beberapa kolom isian. */
const form = (level: Lv, passage: string, items: Fill[]): Question[] =>
  items.map(([display, answer, accept, explain]): Question => ({
    type: "type",
    task: FORM,
    level,
    passage,
    prompt: "Lisez la situation et remplissez la fiche.",
    display,
    answer,
    accept,
    explain,
  }));

const write = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "write",
  task: MSG,
  level,
  prompt: `${prompt} Écrivez 40 mots minimum.`,
  minWords: 40,
  minutes: 15,
  checklist: [...checklist, "Minimal 40 kata."],
  model,
});

const speak = (task: string, level: Lv, prompt: string, checklist: string[], model: string, prepSeconds?: number): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  ...(prepSeconds ? { prepSeconds } : {}),
  speakSeconds: task === S1 ? 60 : 90,
  checklist,
  model,
});

// ================================================================
// Compréhension de l'oral
// ================================================================

const messagesAnnonces: Question[] = [
  // Dasar
  ...oMsg(1, "Bonjour, c'est Julie. Je suis malade aujourd'hui. Je ne viens pas au cours de danse. À bientôt !", [
    {
      q: "Pourquoi Julie ne vient pas au cours ?",
      opts: ["Elle est malade.", "Elle travaille.", "Elle est en vacances."],
      explain: "Julie berkata « Je suis malade » (saya sakit).",
    },
  ]),
  ...oMsg(1, "Mesdames et messieurs, le magasin ferme dans dix minutes. Merci de passer aux caisses.", [
    {
      q: "Le magasin ferme dans combien de minutes ?",
      opts: ["10 minutes", "2 minutes", "20 minutes"],
      explain: "« Dans dix minutes » = dalam sepuluh menit. Jangan tertukar dengan deux (2) dan vingt (20).",
    },
  ]),
  ...oMsg(1, "Salut Tom, c'est Karim. Le match de foot est samedi, à quinze heures. Rendez-vous au stade. Salut !", [
    {
      q: "Le match est quel jour ?",
      opts: ["Samedi", "Dimanche", "Vendredi"],
      explain: "Karim berkata « Le match de foot est samedi » (Sabtu).",
    },
    {
      q: "Le match commence à quelle heure ?",
      opts: ["15 h", "5 h", "13 h"],
      explain: "Quinze heures = pukul 15.00. Cinq = 5, treize = 13.",
    },
  ]),
  // Menengah
  ...oMsg(
    2,
    "Bonjour madame Leroy, ici le cabinet du docteur Martin. Votre rendez-vous de mardi est annulé. Le docteur vous attend jeudi, à onze heures. Merci de rappeler au zéro un, quarante-deux, dix-huit, vingt-six, trente.",
    [
      {
        q: "Quel jour est le nouveau rendez-vous ?",
        opts: ["Jeudi", "Mardi", "Lundi"],
        explain: "Janji hari Selasa (mardi) dibatalkan; dokter menunggu hari Kamis (jeudi).",
      },
      {
        q: "Quel est le numéro de téléphone du cabinet ?",
        opts: ["01 42 18 26 30", "01 42 18 36 20", "01 42 28 16 30"],
        explain: "Zéro un, quarante-deux, dix-huit, vingt-six, trente = 01 42 18 26 30.",
      },
    ],
  ),
  ...oMsg(2, "Attention, s'il vous plaît. Le train pour Bordeaux de quatorze heures dix a vingt minutes de retard. Il part de la voie sept.", [
    {
      q: "Le train a combien de minutes de retard ?",
      opts: ["20 minutes", "10 minutes", "14 minutes"],
      explain: "« Vingt minutes de retard » = terlambat 20 menit. 14 h 10 adalah jam keberangkatan semula.",
    },
  ]),
  ...oMsg(2, "Cette semaine, au supermarché Bon Prix, les fruits sont moins chers ! Les pommes sont à un euro le kilo et les oranges à deux euros le kilo. Le magasin est aussi ouvert le dimanche matin.", [
    {
      q: "Combien coûte un kilo de pommes ?",
      opts: ["1 €", "2 €", "1,50 €"],
      explain: "Apel « un euro le kilo ». Dua euro adalah harga jeruk (oranges).",
    },
  ]),
  // Mahir
  ...oMsg(
    3,
    "Salut Inès, c'est Marc. Pour la fête de samedi, finalement, on ne va pas chez moi. On va chez Sophie, parce que son appartement est plus grand. C'est au douze, rue Victor Hugo, au troisième étage. Toi, tu apportes une salade, et moi, j'apporte les boissons. Attention, la fête commence à vingt heures, pas à dix-neuf heures. Bisous !",
    [
      {
        q: "Où est la fête ?",
        opts: ["Chez Sophie", "Chez Marc", "Chez Inès"],
        explain: "« On ne va pas chez moi. On va chez Sophie » : pestanya pindah ke rumah Sophie.",
      },
      {
        q: "Qu'est-ce qu'Inès doit apporter ?",
        opts: ["Une salade", "Des boissons", "Un gâteau"],
        explain: "« Toi, tu apportes une salade ». Minuman (boissons) dibawa Marc.",
      },
      {
        q: "La fête commence à quelle heure ?",
        opts: ["20 h", "19 h", "12 h"],
        explain: "« À vingt heures, pas à dix-neuf heures » : jamnya 20.00, bukan 19.00.",
      },
    ],
  ),
  ...oMsg(
    3,
    "Mesdames et messieurs, le musée ferme dans quinze minutes. La boutique du musée reste ouverte jusqu'à dix-huit heures trente. Demain, mercredi, l'entrée est gratuite pour les enfants de moins de douze ans.",
    [
      {
        q: "Demain, qui peut entrer gratuitement ?",
        opts: ["Les enfants de moins de 12 ans", "Tous les visiteurs", "Les étudiants"],
        explain: "« L'entrée est gratuite pour les enfants de moins de douze ans » : hanya anak di bawah 12 tahun.",
      },
    ],
  ),
];

const instructionsOral: Question[] = [
  // Dasar
  ...oIns(1, "Pour aller à la poste, c'est simple. Vous allez tout droit, puis vous tournez à gauche. La poste est à côté de la banque.", [
    {
      q: "Où est la poste ?",
      opts: ["À côté de la banque", "En face de la banque", "Derrière la gare"],
      explain: "« À côté de » = di sebelah. « En face de » = di seberang.",
    },
  ]),
  ...oIns(1, "Bonjour à tous. Ouvrez votre livre à la page vingt-huit et faites l'exercice trois.", [
    {
      q: "Les élèves ouvrent le livre à quelle page ?",
      opts: ["Page 28", "Page 3", "Page 38"],
      explain: "Vingt-huit = 28. Angka 3 adalah nomor latihan (exercice), bukan halaman.",
    },
  ]),
  ...oIns(1, "Bienvenue à l'hôtel. Votre chambre est la chambre cent douze, au premier étage. Le petit-déjeuner est servi de sept heures à dix heures.", [
    {
      q: "Quel est le numéro de la chambre ?",
      opts: ["112", "102", "120"],
      explain: "Cent douze = 112 (100 + 12).",
    },
  ]),
  // Menengah
  ...oIns(
    2,
    "Demain, nous allons au musée. Rendez-vous à huit heures devant l'école. Apportez un sandwich et une bouteille d'eau. Et n'oubliez pas votre carte d'étudiant !",
    [
      {
        q: "Où est le rendez-vous ?",
        opts: ["Devant l'école", "Devant le musée", "À la gare"],
        explain: "« Rendez-vous à huit heures devant l'école » : berkumpul di depan sekolah, lalu pergi ke museum.",
      },
      {
        q: "Qu'est-ce qu'il faut apporter pour le déjeuner ?",
        opts: ["Un sandwich et de l'eau", "Une pizza et un jus de fruits", "Rien, le repas est au musée"],
        explain: "Guru meminta membawa « un sandwich et une bouteille d'eau ».",
      },
    ],
  ),
  ...oIns(2, "Pour aller à la pharmacie, prenez la deuxième rue à droite. Continuez tout droit. La pharmacie est en face du parc.", [
    {
      q: "Quelle rue faut-il prendre ?",
      opts: ["La deuxième rue à droite", "La première rue à droite", "La deuxième rue à gauche"],
      explain: "« La deuxième rue à droite » = jalan kedua di kanan.",
    },
  ]),
  // Mahir
  ...oIns(
    3,
    "Bienvenue à la piscine municipale. Pour entrer dans l'eau, le bonnet de bain est obligatoire. Vous pouvez acheter un bonnet à l'accueil, il coûte deux euros. Les vestiaires sont à droite de l'accueil. Attention, le matin, le grand bassin est fermé au public pour les cours des écoles.",
    [
      {
        q: "Qu'est-ce qui est obligatoire pour nager ?",
        opts: ["Un bonnet de bain", "Des lunettes de natation", "Une serviette"],
        explain: "« Le bonnet de bain est obligatoire » : topi renang wajib dipakai.",
      },
      {
        q: "Pourquoi le grand bassin est-il fermé le matin ?",
        opts: ["Pour les cours des écoles", "Pour le nettoyage", "Pour une compétition"],
        explain: "Kolam besar ditutup pagi hari « pour les cours des écoles » (untuk pelajaran renang sekolah).",
      },
    ],
  ),
  ...oIns(
    3,
    "Pour venir chez moi, tu sors du métro à la station République. Tu ne prends pas la grande avenue. Tu prends la petite rue à gauche, après la boulangerie. Mon immeuble est au numéro huit, à côté d'un café. J'habite au quatrième étage, porte de gauche.",
    [
      {
        q: "Où habite cette personne ?",
        opts: ["Au 4e étage, porte de gauche", "Au 8e étage, porte de gauche", "Au 4e étage, porte de droite"],
        explain: "Lantai empat (quatrième étage), pintu kiri. Angka 8 adalah nomor gedung, bukan lantai.",
      },
    ],
  ),
];

const conversations: Question[] = [
  // Dasar
  ...oConv(1, "Homme: Bonjour madame, vous désirez ? Femme: Je voudrais une baguette, s'il vous plaît. Homme: Voilà. Un euro vingt, s'il vous plaît.", [
    {
      q: "Où sont ces personnes ?",
      opts: ["À la boulangerie", "À la poste", "À la pharmacie"],
      explain: "Baguette (roti Prancis) dibeli di boulangerie (toko roti).",
    },
  ]),
  ...oConv(1, "Femme: Tu as quel âge, Lucas ? Homme: J'ai dix-neuf ans. Et toi ? Femme: Moi, j'ai vingt et un ans.", [
    {
      q: "Quel âge a Lucas ?",
      opts: ["19 ans", "21 ans", "9 ans"],
      explain: "Lucas berkata « J'ai dix-neuf ans » (19). Vingt et un (21) adalah umur si wanita.",
    },
  ]),
  ...oConv(1, "Femme: Qu'est-ce que tu fais ce week-end ? Homme: Samedi, je vais à la piscine avec mon frère.", [
    {
      q: "Qu'est-ce que l'homme fait samedi ?",
      opts: ["Il nage.", "Il joue au tennis.", "Il travaille."],
      explain: "Ia pergi ke kolam renang (piscine), jadi ia berenang (nager).",
    },
  ]),
  ...oConv(1, "Homme: Il fait quel temps aujourd'hui ? Femme: Il pleut. Prends ton parapluie !", [
    {
      q: "Quel temps fait-il ?",
      opts: ["Il pleut.", "Il fait beau.", "Il neige."],
      explain: "« Il pleut » = hujan, makanya ia menyuruh membawa payung (parapluie).",
    },
  ]),
  // Menengah
  ...oConv(
    2,
    "Femme: Bonjour monsieur, je cherche un pull. Homme: Quelle taille ? Femme: Taille moyenne, en bleu si possible. Homme: Voilà, un pull bleu en taille moyenne. Il coûte trente-cinq euros.",
    [
      {
        q: "Qu'est-ce que la femme cherche ?",
        opts: ["Un pull", "Une robe", "Un pantalon"],
        explain: "« Je cherche un pull » : ia mencari sweter.",
      },
      {
        q: "Combien coûte le pull ?",
        opts: ["35 €", "25 €", "45 €"],
        explain: "Trente-cinq = 35. Vingt-cinq = 25, quarante-cinq = 45.",
      },
    ],
  ),
  ...oConv(
    2,
    "Homme: Allô, Claire ? On va au cinéma ce soir ? Femme: Ce soir, je ne peux pas, je travaille. Mais demain soir, c'est possible. Homme: D'accord, demain à vingt heures.",
    [
      {
        q: "Quand vont-ils au cinéma ?",
        opts: ["Demain soir", "Ce soir", "Demain matin"],
        explain: "Malam ini Claire bekerja; mereka sepakat « demain à vingt heures » (besok pukul 20.00).",
      },
    ],
  ),
  ...oConv(2, "Femme: Bonsoir, une table pour deux personnes, s'il vous plaît. Homme: Oui, en terrasse ou à l'intérieur ? Femme: À l'intérieur, s'il vous plaît. Il fait froid ce soir.", [
    {
      q: "Où la femme veut-elle manger ?",
      opts: ["À l'intérieur", "En terrasse", "Au bar"],
      explain: "Ia memilih « à l'intérieur » (di dalam) karena udaranya dingin.",
    },
  ]),
  // Mahir
  ...oConv(
    3,
    "Homme: Bonjour, je voudrais un billet pour Lyon, s'il vous plaît. Femme: Pour aujourd'hui ? Homme: Non, pour demain matin. Femme: Il y a un train à sept heures et un train à neuf heures. Homme: Sept heures, c'est trop tôt pour moi. Je prends le train de neuf heures. Femme: Un aller simple ? Homme: Non, un aller-retour. Je reviens dimanche. Femme: Alors, ça fait soixante-deux euros.",
    [
      {
        q: "À quelle heure part le train de l'homme ?",
        opts: ["À 9 heures", "À 7 heures", "À 10 heures"],
        explain: "Jam tujuh terlalu pagi baginya, jadi ia memilih « le train de neuf heures ».",
      },
      {
        q: "Quel billet est-ce qu'il achète ?",
        opts: ["Un aller-retour", "Un aller simple", "Un billet pour aujourd'hui"],
        explain: "« Non, un aller-retour. Je reviens dimanche » : tiket pulang-pergi untuk besok.",
      },
    ],
  ),
  ...oConv(
    3,
    "Femme: Salut Hugo ! Tu viens avec nous au restaurant vendredi ? Homme: Vendredi, je vais chez mes parents. Mais samedi, je suis libre. Femme: Samedi, le restaurant italien est fermé. On va au restaurant japonais, alors ? Homme: Bonne idée, j'adore les sushis ! Femme: Super. Rendez-vous à midi devant la mairie.",
    [
      {
        q: "Quel jour vont-ils au restaurant ?",
        opts: ["Samedi", "Vendredi", "Dimanche"],
        explain: "Hari Jumat Hugo ke rumah orang tuanya; ia bebas hari Sabtu (samedi).",
      },
      {
        q: "Dans quel restaurant vont-ils manger ?",
        opts: ["Au restaurant japonais", "Au restaurant italien", "Au restaurant chinois"],
        explain: "Restoran Italia tutup hari Sabtu, jadi mereka ke restoran Jepang.",
      },
    ],
  ),
];

// ================================================================
// Compréhension des écrits
// ================================================================

const messagesPerso: Question[] = [
  // Dasar
  ...eMsg(1, "Salut Emma,\nJe suis à Paris, chez ma tante. Il fait beau. Demain, je visite la tour Eiffel !\nBisous,\nChloé", [
    {
      q: "Où est Chloé ?",
      opts: ["À Paris", "À Nice", "À Lyon"],
      explain: "« Je suis à Paris, chez ma tante. »",
    },
    {
      q: "Qu'est-ce que Chloé visite demain ?",
      opts: ["La tour Eiffel", "Un château", "Le stade"],
      explain: "« Demain, je visite la tour Eiffel ! »",
    },
  ]),
  ...eMsg(1, "Maman,\nJe suis chez Léo pour faire les devoirs. Je rentre à 19 h.\nThéo", [
    {
      q: "Théo rentre à la maison à quelle heure ?",
      opts: ["À 19 h", "À 9 h", "À 17 h"],
      explain: "« Je rentre à 19 h » = saya pulang pukul 19.00.",
    },
    {
      q: "Pourquoi Théo est chez Léo ?",
      opts: ["Pour faire les devoirs", "Pour jouer au foot", "Pour dîner"],
      explain: "« Pour faire les devoirs » = untuk mengerjakan PR.",
    },
  ]),
  // Menengah
  ...eMsg(
    2,
    "Bonjour Nadia,\nSamedi, c'est mon anniversaire ! Je fais une fête chez moi, 5 rue des Lilas, à partir de 18 h. Tu peux venir avec ton frère. Apporte de la musique, s'il te plaît !\nÀ samedi,\nAntoine",
    [
      {
        q: "Pourquoi Antoine fait une fête ?",
        opts: ["C'est son anniversaire.", "Il a un nouvel appartement.", "C'est la fin des examens."],
        explain: "« Samedi, c'est mon anniversaire ! »",
      },
      {
        q: "Qu'est-ce que Nadia doit apporter ?",
        opts: ["De la musique", "Un gâteau", "Des boissons"],
        explain: "« Apporte de la musique, s'il te plaît ! »",
      },
      {
        q: "Nadia peut venir avec qui ?",
        opts: ["Avec son frère", "Avec sa sœur", "Avec ses parents"],
        explain: "« Tu peux venir avec ton frère. »",
      },
    ],
  ),
  ...eMsg(2, "Monsieur Dupont,\nMon fils Paul est malade. Il ne vient à l'école ni aujourd'hui ni demain. Excusez-le, s'il vous plaît.\nCordialement,\nMme Bernard", [
    {
      q: "Qui écrit ce message ?",
      opts: ["La mère de Paul", "Le professeur de Paul", "Paul"],
      explain: "Mme Bernard menulis « Mon fils Paul » (anak laki-laki saya), jadi ia ibu Paul. M. Dupont adalah gurunya.",
    },
  ]),
  // Mahir
  ...eMsg(
    3,
    "Salut Karim,\nMerci pour ton message ! Je suis bien arrivée à Montréal. J'habite dans un petit appartement près de l'université. Mes cours commencent lundi prochain. Le week-end, je travaille dans un café pour payer mon loyer. Il fait très froid ici : moins dix degrés ! Mais les gens sont très gentils. Tu viens me voir en mars ? Tu peux dormir chez moi.\nÀ bientôt,\nSarah",
    [
      {
        q: "Pourquoi Sarah travaille le week-end ?",
        opts: ["Pour payer son appartement", "Pour apprendre l'anglais", "Pour rencontrer des amis"],
        explain: "« Pour payer mon loyer » : loyer = uang sewa tempat tinggal.",
      },
      {
        q: "Quand commencent les cours de Sarah ?",
        opts: ["Lundi prochain", "Ce week-end", "En mars"],
        explain: "« Mes cours commencent lundi prochain. » Maret adalah waktu kunjungan yang ia usulkan.",
      },
      {
        q: "Qu'est-ce que Sarah propose à Karim ?",
        opts: ["De venir chez elle en mars", "De travailler dans son café", "D'habiter à Montréal"],
        explain: "« Tu viens me voir en mars ? Tu peux dormir chez moi. »",
      },
    ],
  ),
  ...eMsg(
    3,
    "Chers voisins,\nSamedi soir, nous faisons une petite fête pour nos dix ans de mariage. Il y a un peu de bruit jusqu'à minuit : excusez-nous ! Vous êtes tous invités à boire un verre avec nous à partir de 20 h, appartement 3B.\nMarie et Jean Morel",
    [
      {
        q: "Pourquoi Marie et Jean écrivent ce message ?",
        opts: ["Pour s'excuser du bruit et inviter les voisins", "Pour se plaindre du bruit des voisins", "Pour vendre leur appartement"],
        explain: "Mereka meminta maaf atas kebisingan (« excusez-nous ») dan mengundang tetangga minum bersama.",
      },
    ],
  ),
];

const affiches: Question[] = [
  // Dasar
  ...eAff(1, "À VENDRE\nVélo rouge pour enfant\n40 €\nTél. 06 45 78 12 90", [
    {
      q: "Qu'est-ce qu'on vend ?",
      opts: ["Un vélo", "Une voiture", "Une table"],
      explain: "« À vendre : vélo rouge pour enfant » = dijual sepeda.",
    },
    {
      q: "Combien coûte le vélo ?",
      opts: ["40 €", "14 €", "400 €"],
      explain: "Harganya tertulis 40 €.",
    },
  ]),
  ...eAff(1, "CHAT PERDU\nIl s'appelle Minou. Il est noir et blanc.\nAppelez Lucie au 07 12 34 56 78.", [
    {
      q: "Comment s'appelle le chat ?",
      opts: ["Minou", "Lucie", "Mimi"],
      explain: "« Il s'appelle Minou ». Lucie adalah pemiliknya.",
    },
  ]),
  ...eAff(1, "PISCINE FERMÉE\nTravaux du 2 au 15 août\nMerci de votre compréhension.", [
    {
      q: "Pourquoi la piscine est fermée ?",
      opts: ["Pour des travaux", "Pour les vacances", "Pour une fête"],
      explain: "« Travaux » = pekerjaan perbaikan/renovasi.",
    },
  ]),
  // Menengah
  ...eAff(2, "COURS DE GUITARE\nProfesseur diplômé donne des cours à domicile, chez vous.\nDébutants et enfants bienvenus.\n20 € l'heure\nmarc.guitare@mail.fr", [
    {
      q: "Où sont les cours ?",
      opts: ["Chez l'élève", "Dans une école de musique", "Chez le professeur"],
      explain: "« À domicile, chez vous » = di rumah murid sendiri.",
    },
    {
      q: "Pour qui sont les cours ?",
      opts: ["Pour les débutants et les enfants", "Seulement pour les adultes", "Seulement pour les musiciens"],
      explain: "« Débutants et enfants bienvenus » : pemula dan anak-anak juga diterima.",
    },
  ]),
  ...eAff(2, "FÊTE DU QUARTIER\nSamedi 14 juin, place de la Mairie\nMusique, jeux pour enfants, repas\nEntrée libre", [
    {
      q: "Combien coûte l'entrée ?",
      opts: ["Rien, c'est gratuit.", "5 €", "14 €"],
      explain: "« Entrée libre » = masuk gratis. Angka 14 adalah tanggal.",
    },
    {
      q: "Où est la fête ?",
      opts: ["Place de la Mairie", "Au parc", "À l'école"],
      explain: "« Place de la Mairie » = alun-alun balai kota.",
    },
  ]),
  // Mahir
  ...eAff(
    3,
    "COLOCATION\nÉtudiante cherche une colocataire pour un appartement de 3 pièces, près de l'université.\nChambre meublée, 380 € par mois, charges comprises.\nNon-fumeuse et calme. Animaux interdits.\nLibre à partir du 1er septembre.\nÉcrire à julie.coloc@mail.fr",
    [
      {
        q: "Combien coûte la chambre ?",
        opts: ["380 € par mois, avec les charges", "380 € par mois, plus les charges", "300 € par mois"],
        explain: "« Charges comprises » = biaya listrik, air, dll. sudah termasuk.",
      },
      {
        q: "Qui peut répondre à cette annonce ?",
        opts: ["Une étudiante calme qui ne fume pas", "Une étudiante avec un chien", "Un couple avec un enfant"],
        explain: "Dicari « une colocataire » (perempuan), tidak merokok dan tenang. Hewan dilarang (animaux interdits).",
      },
      {
        q: "Quand la chambre est-elle libre ?",
        opts: ["Le 1er septembre", "Tout de suite", "Le 3 septembre"],
        explain: "« Libre à partir du 1er septembre. » Angka 3 adalah jumlah ruangan (pièces).",
      },
    ],
  ),
  ...eAff(3, "BIBLIOTHÈQUE MUNICIPALE\nNouveau ! Atelier lecture pour les enfants de 6 à 10 ans\nTous les mercredis, de 14 h à 15 h 30\nGratuit, mais inscription obligatoire à l'accueil", [
    {
      q: "Pour participer à l'atelier, qu'est-ce qu'il faut faire ?",
      opts: ["S'inscrire à l'accueil", "Payer à l'entrée", "Avoir plus de 10 ans"],
      explain: "Gratis, tetapi « inscription obligatoire à l'accueil » : wajib mendaftar di meja penerimaan.",
    },
  ]),
];

const horaires: Question[] = [
  // Dasar
  ...eHor(1, "MUSÉE DES BEAUX-ARTS\nOuvert de 10 h à 18 h\nFermé le mardi\nEntrée 8 €", [
    {
      q: "Le musée ouvre à quelle heure ?",
      opts: ["À 10 h", "À 18 h", "À 8 h"],
      explain: "« Ouvert de 10 h à 18 h » : buka pukul 10.00. Angka 8 adalah harga tiket.",
    },
    {
      q: "Combien coûte l'entrée ?",
      opts: ["8 €", "10 €", "18 €"],
      explain: "« Entrée 8 € ».",
    },
  ]),
  ...eHor(1, "BUS 12 · Gare → Université\nDéparts le matin\n7 h 15 · 7 h 45 · 8 h 15 · 8 h 45", [
    {
      q: "Vous arrivez à l'arrêt à 7 h 30. Le prochain bus est à quelle heure ?",
      opts: ["7 h 45", "7 h 15", "8 h 15"],
      explain: "Setelah 7.30, bus berikutnya berangkat 7.45. Bus 7.15 sudah lewat.",
    },
  ]),
  // Menengah
  ...eHor(2, "CENTRE SPORTIF · Programme de la semaine\nLundi · yoga · 18 h\nMercredi · natation · 17 h\nJeudi · tennis · 19 h\nSamedi · football · 10 h", [
    {
      q: "Vous voulez nager. Vous allez au centre quel jour ?",
      opts: ["Mercredi", "Lundi", "Samedi"],
      explain: "Nager (berenang) = natation, hari Rabu (mercredi).",
    },
    {
      q: "Vous êtes libre seulement le matin. Quelle activité choisissez-vous ?",
      opts: ["Le football", "Le yoga", "Le tennis"],
      explain: "Hanya sepak bola yang pagi hari (10 h). Kegiatan lain sore/malam.",
    },
  ]),
  ...eHor(2, "RESTAURANT LE PETIT COIN\nDu lundi au vendredi · 12 h – 14 h 30 et 19 h – 22 h\nSamedi · 19 h – 23 h\nDimanche · fermé", [
    {
      q: "Samedi à midi, le restaurant est-il ouvert ?",
      opts: ["Non, le samedi, il ouvre à 19 h.", "Oui, de 12 h à 14 h 30.", "Non, il est fermé toute la journée."],
      explain: "Hari Sabtu restoran hanya buka 19.00–23.00. Jam 12.00–14.30 hanya Senin–Jumat; tutup seharian hanya hari Minggu.",
    },
  ]),
  // Mahir
  ...eHor(
    3,
    "TRAINS PARIS → LILLE\nTrain 7201 · départ 6 h 58 · arrivée 8 h 02 · tous les jours\nTrain 7215 · départ 9 h 46 · arrivée 10 h 50 · sauf le dimanche\nTrain 7233 · départ 12 h 16 · arrivée 13 h 20 · tous les jours\nTrain 7249 · départ 17 h 40 · arrivée 18 h 44 · du lundi au vendredi",
    [
      {
        q: "Dimanche, vous voulez arriver à Lille avant midi. Quel train prenez-vous ?",
        opts: ["Le train 7201", "Le train 7215", "Le train 7233"],
        explain: "Kereta 7215 tidak jalan hari Minggu (sauf le dimanche), dan 7233 tiba 13.20. Tinggal 7201.",
      },
      {
        q: "Le vendredi, vous travaillez jusqu'à 17 h. Quel train pouvez-vous prendre ?",
        opts: ["Le train 7249", "Le train 7233", "Le train 7201"],
        explain: "Setelah pukul 17.00 hanya ada 7249 (17.40), yang jalan Senin–Jumat.",
      },
      {
        q: "Le voyage dure combien de temps ?",
        opts: ["Environ une heure", "Environ deux heures", "Environ trente minutes"],
        explain: "Semua kereta butuh 1 jam 4 menit, mis. 6.58 → 8.02.",
      },
    ],
  ),
];

const instructionsEcrites: Question[] = [
  // Dasar
  ...eIns(1, "TICKETS DE MÉTRO\n1. Choisissez votre ticket.\n2. Payez par carte ou avec des pièces.\n3. Prenez votre ticket.", [
    {
      q: "Comment peut-on payer ?",
      opts: ["Par carte ou avec des pièces", "Seulement par carte", "Seulement avec des billets"],
      explain: "« Payez par carte ou avec des pièces » : kartu atau koin.",
    },
  ]),
  ...eIns(1, "Pour faire un thé\nChauffez l'eau. Mettez le sachet dans la tasse. Versez l'eau chaude et attendez trois minutes.", [
    {
      q: "Combien de minutes faut-il attendre ?",
      opts: ["3 minutes", "2 minutes", "5 minutes"],
      explain: "« Attendez trois minutes » = tunggu tiga menit.",
    },
  ]),
  ...eIns(1, "BIBLIOTHÈQUE\nMerci de parler doucement.\nTéléphones interdits.\nBoissons interdites.", [
    {
      q: "Qu'est-ce qui est interdit dans la bibliothèque ?",
      opts: ["Téléphoner", "Lire", "Parler doucement"],
      explain: "« Téléphones interdits » : dilarang menelepon. Berbicara pelan justru diminta.",
    },
  ]),
  // Menengah
  ...eIns(
    2,
    "Pour venir chez moi\nÀ la gare, prends le bus 5. Descends à l'arrêt « Mairie ». Traverse la place et prends la rue à droite. J'habite au numéro 14, la maison avec la porte bleue.\nÀ samedi !\nLéa",
    [
      {
        q: "Quel bus faut-il prendre ?",
        opts: ["Le bus 5", "Le bus 14", "Le bus 15"],
        explain: "« Prends le bus 5 ». Angka 14 adalah nomor rumah.",
      },
      {
        q: "Comment est la maison de Léa ?",
        opts: ["Elle a une porte bleue.", "Elle est toute bleue.", "Elle est à côté de la gare."],
        explain: "« La maison avec la porte bleue » : yang biru hanya pintunya.",
      },
    ],
  ),
  ...eIns(2, "LAVERIE · Mode d'emploi\n1. Mettez le linge dans la machine.\n2. Fermez bien la porte.\n3. Mettez 4 € dans l'appareil.\n4. Appuyez sur le bouton vert.", [
    {
      q: "Qu'est-ce qu'on fait après avoir payé ?",
      opts: ["On appuie sur le bouton vert.", "On ferme la porte.", "On met le linge dans la machine."],
      explain: "Langkah 3 membayar 4 €, langkah 4 menekan tombol hijau.",
    },
  ]),
  // Mahir
  ...eIns(
    3,
    "Bienvenue chez nous !\n- La clé de la boîte aux lettres est sur la table de la cuisine.\n- Le code du wifi est derrière la porte d'entrée.\n- Poubelle jaune pour le papier et le plastique, poubelle verte pour le verre. On sort les poubelles le jeudi soir.\n- Chauffage : ne touchez pas au bouton rouge, appelez-nous.\n- Quand vous partez, laissez les clés chez la voisine, au 2e étage.\nBon séjour !\nAnne et Luc",
    [
      {
        q: "Où mettez-vous une bouteille en verre ?",
        opts: ["Dans la poubelle verte", "Dans la poubelle jaune", "Sur la table de la cuisine"],
        explain: "« Poubelle verte pour le verre » : kaca (verre) ke tempat sampah hijau.",
      },
      {
        q: "Le chauffage ne marche pas. Qu'est-ce que vous faites ?",
        opts: ["Vous téléphonez à Anne et Luc.", "Vous appuyez sur le bouton rouge.", "Vous allez chez la voisine."],
        explain: "« Ne touchez pas au bouton rouge, appelez-nous » : jangan sentuh tombol merah, telepon pemilik rumah.",
      },
      {
        q: "Le dernier jour, où laissez-vous les clés ?",
        opts: ["Chez la voisine du 2e étage", "Sur la table de la cuisine", "Dans la boîte aux lettres"],
        explain: "« Quand vous partez, laissez les clés chez la voisine, au 2e étage. »",
      },
    ],
  ),
];

// ================================================================
// Production écrite
// ================================================================

const formulaires: Question[] = [
  ...form(1, "Inscription au cours de français.\nVous vous appelez Ahmad Fauzi. Vous avez 24 ans. Vous êtes indonésien et vous habitez à Surabaya.", [
    ["Prénom : ___", "Ahmad", [], "Prénom = nama depan. Nama keluarga (nom) adalah Fauzi."],
    ["Âge : ___ ans", "24", ["vingt-quatre", "vingt quatre"], "Tulis umur dalam angka: 24."],
    ["Ville : ___", "Surabaya", [], "Ville = kota tempat tinggal."],
  ]),
  ...form(
    2,
    "Inscription au club international.\nVous êtes Dewi Lestari, étudiante en médecine à Jakarta. Vous parlez indonésien, anglais et un peu français. Vous aimez la natation et la photo.",
    [
      ["Profession : ___", "étudiante", ["etudiante", "étudiante en médecine", "etudiante en medecine"], "Dewi seorang mahasiswi: bentuk perempuan « étudiante » (laki-laki: étudiant)."],
      ["Langues parlées : indonésien, anglais, ___", "français", ["francais", "le français", "un peu français", "un peu de français"], "Bahasa ketiga yang ia kuasai sedikit adalah bahasa Prancis."],
      ["Loisirs : la natation et ___", "la photo", ["photo", "la photographie", "photographie"], "Hobinya berenang dan memotret (la photo)."],
    ],
  ),
  ...form(
    3,
    "Fiche d'arrivée, résidence internationale de Toulouse.\nVous êtes Budi Santoso. Vous êtes né le 9 novembre 1999 à Medan. Vous êtes ingénieur. Vous venez en France pour un stage dans une entreprise, du 1er février au 31 juillet.",
    [
      [
        "Date de naissance (jour/mois/année) : ___",
        "09/11/1999",
        ["9/11/1999", "09.11.1999", "9.11.1999", "09-11-1999", "9 novembre 1999", "09/11/99", "9/11/99", "09 novembre 1999"],
        "Format Prancis: hari/bulan/tahun. Novembre adalah bulan ke-11.",
      ],
      [
        "Motif du séjour (tourisme / études / travail) : ___",
        "travail",
        ["le travail", "stage", "un stage"],
        "Magang (stage) di perusahaan termasuk pekerjaan (travail), bukan studi atau wisata.",
      ],
      ["Durée du séjour : ___ mois", "6", ["six"], "1 Februari sampai 31 Juli = enam bulan."],
    ],
  ),
];

const messagesCourts: Question[] = [
  // Dasar
  write(
    1,
    "Vous avez un nouveau correspondant français, Lucas. Vous lui écrivez un message pour vous présenter : votre nom, votre âge, votre ville, votre famille et vos loisirs.",
    ["Salam pembuka (Salut Lucas / Bonjour Lucas).", "Nama, umur, kota (Je m'appelle…, J'ai … ans, J'habite à…).", "Keluarga (J'ai un frère…).", "Hobi (J'aime…, Je fais du…).", "Salam penutup (À bientôt, Amitiés)."],
    "Salut Lucas,\nJe m'appelle Rina et j'ai vingt ans. J'habite à Yogyakarta, en Indonésie. J'ai une petite famille : mon père, ma mère et un frère de quinze ans. Je suis étudiante en économie. J'aime la musique et le cinéma. Le week-end, je fais du vélo avec mes amis. Et toi ?\nÀ bientôt,\nRina",
  ),
  write(
    1,
    "Vous invitez votre amie française Camille à dîner chez vous. Écrivez-lui un message : le jour, l'heure, votre adresse et le repas.",
    ["Salam pembuka.", "Undangan jelas (Tu veux dîner chez moi… ?).", "Hari dan jam.", "Alamat.", "Menu makanan.", "Salam penutup."],
    "Chère Camille,\nTu veux dîner chez moi samedi soir ? Je t'invite à dix-neuf heures. J'habite au 8, rue des Roses, au deuxième étage. Je prépare un plat indonésien : du riz avec du poulet et des légumes. Il y a aussi un gâteau au chocolat. Réponds-moi vite !\nBisous,\nDewi",
  ),
  // Menengah
  write(
    2,
    "Vous habitez dans un nouvel appartement. Vous écrivez à une amie française pour décrire votre appartement et votre quartier.",
    ["Salam pembuka.", "Deskripsi apartemen (pièces, grand/petit, clair).", "Deskripsi lingkungan (il y a un parc, des magasins…).", "Pendapat (J'aime…, C'est…).", "Undangan atau pertanyaan untuk teman.", "Salam penutup."],
    "Chère Julie,\nJ'ai un nouvel appartement ! Il est petit mais très clair. Il y a une chambre, une cuisine, une salle de bains et un salon avec un grand balcon. Mon quartier est calme. Il y a un parc, une boulangerie et un supermarché près de chez moi. J'adore mon nouveau quartier. Tu viens me voir le week-end prochain ?\nBisous,\nAyu",
  ),
  write(
    2,
    "Vous avez rendez-vous demain avec votre ami français Paul, mais vous ne pouvez pas venir. Écrivez-lui un message : vous vous excusez, vous expliquez pourquoi et vous proposez un autre jour.",
    ["Salam pembuka.", "Permintaan maaf (Je suis désolé(e)…).", "Alasan (parce que…).", "Usul hari dan jam lain.", "Salam penutup."],
    "Salut Paul,\nJe suis désolé, mais je ne peux pas venir au café demain. Ma mère arrive de Jakarta et je vais la chercher à l'aéroport à quatre heures. Tu es libre jeudi après-midi ? On peut aller au café à quinze heures, ou au cinéma le soir. Réponds-moi, s'il te plaît.\nÀ bientôt,\nAndi",
  ),
  // Mahir
  write(
    3,
    "Vous passez un week-end dans une ville française. Vous écrivez une carte postale à un ami : où vous êtes, ce que vous avez fait hier et ce que vous allez faire demain.",
    ["Salam pembuka.", "Tempat dan pendapat tentang kota.", "Kegiatan kemarin dengan passé composé (J'ai visité…, Je suis allé(e)…).", "Rencana besok dengan futur proche (Je vais…).", "Salam penutup."],
    "Cher Thomas,\nJe suis à Lyon pour le week-end. C'est une très belle ville ! Hier, j'ai visité la vieille ville et j'ai mangé dans un petit restaurant. Le soir, je suis allée au bord du Rhône avec une amie. Demain, je vais visiter le musée des Confluences et je vais acheter des cadeaux pour ma famille.\nÀ bientôt,\nSiti",
  ),
  write(
    3,
    "Votre ami français Nicolas vous invite à son mariage, le 20 juin. Vous lui répondez : vous acceptez, vous posez des questions (lieu, heure, cadeau) et vous proposez votre aide.",
    ["Salam pembuka dan ucapan selamat (Félicitations !).", "Menerima undangan (Je viens avec plaisir).", "Dua atau tiga pertanyaan (Où… ? À quelle heure… ? Qu'est-ce que…?).", "Menawarkan bantuan (Je peux…).", "Salam penutup."],
    "Cher Nicolas,\nFélicitations ! Merci pour ton invitation, je viens avec plaisir à ton mariage. Où est la fête ? À quelle heure commence la cérémonie ? Et qu'est-ce que vous voulez comme cadeau ? Si tu veux, je peux t'aider : je peux faire des photos ou préparer la salle avec toi.\nÀ bientôt,\nRizky",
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
    "L'examinateur vous demande : « Présentez-vous, s'il vous plaît. » Dites votre nom, votre âge, votre nationalité et votre ville.",
    ["Je m'appelle…", "J'ai … ans.", "Je suis indonésien / indonésienne.", "J'habite à…", "Kalimat lengkap dan pelafalan jelas."],
    "Bonjour. Je m'appelle Rina Putri. J'ai vingt-deux ans. Je suis indonésienne. J'habite à Bandung, en Indonésie, avec ma famille.",
  ),
  speak(
    S1,
    1,
    "L'examinateur vous demande : « Parlez-moi de votre famille. »",
    ["Jumlah anggota keluarga (Nous sommes cinq…).", "Nama dan umur saudara (Mon frère s'appelle…, il a … ans).", "Pekerjaan orang tua (Mon père est…).", "Kata kepemilikan mon / ma / mes dipakai dengan benar."],
    "Dans ma famille, nous sommes quatre. Mon père est professeur et ma mère est infirmière. J'ai une sœur. Elle s'appelle Maya et elle a seize ans. Elle est lycéenne. Nous avons aussi un chat.",
  ),
  // Menengah
  speak(
    S1,
    2,
    "L'examinateur vous demande : « Qu'est-ce que vous faites pendant une journée normale ? »",
    ["Urutan waktu (le matin, à midi, l'après-midi, le soir).", "Kata kerja refleksif (je me lève, je me couche).", "Menyebut jam (à sept heures).", "Minimal lima kegiatan."],
    "Le matin, je me lève à six heures. Je prends mon petit-déjeuner et je vais à l'université en moto. J'ai cours de huit heures à midi. À midi, je mange avec mes amis. L'après-midi, j'étudie à la bibliothèque. Le soir, je regarde la télé et je me couche à onze heures.",
  ),
  speak(
    S1,
    2,
    "L'examinateur vous demande : « Parlez-moi de votre ville. Qu'est-ce qu'il y a dans votre ville ? »",
    ["Nama dan letak kota.", "Il y a… (tempat-tempat di kota).", "Kata sifat (grand, petit, beau, animé).", "Pendapat pribadi (J'aime ma ville parce que…)."],
    "J'habite à Semarang. C'est une grande ville au centre de l'île de Java. Il y a beaucoup de restaurants, des marchés et une vieille ville très belle. Il fait chaud toute l'année. J'aime ma ville parce que la cuisine est délicieuse et les gens sont sympathiques.",
  ),
  // Mahir
  speak(
    S1,
    3,
    "L'examinateur vous demande : « Qu'est-ce que vous avez fait le week-end dernier ? »",
    ["Passé composé dengan avoir (j'ai mangé, j'ai vu).", "Passé composé dengan être (je suis allé(e)).", "Urutan kejadian (samedi matin, ensuite, dimanche).", "Pendapat singkat (C'était super)."],
    "Samedi matin, je suis allée au marché avec ma mère. L'après-midi, j'ai fait mes devoirs. Le soir, j'ai vu un film au cinéma avec mes amis. Dimanche, nous avons mangé chez ma grand-mère. C'était un week-end très agréable.",
  ),
  speak(
    S1,
    3,
    "L'examinateur vous demande : « Pourquoi est-ce que vous apprenez le français ? Quels sont vos projets ? »",
    ["Alasan dengan parce que / pour + infinitif.", "Rencana dengan futur proche (je vais…) atau je voudrais…", "Minimal dua alasan.", "Kalimat terhubung (et, mais, aussi)."],
    "J'apprends le français parce que je voudrais étudier en France. J'aime aussi la culture française, surtout le cinéma et la cuisine. L'année prochaine, je vais passer le DELF A2. Après, je voudrais faire un master à Lyon ou à Toulouse.",
  ),
];

const QUESTION_CHECK = [
  "Mengajukan pertanyaan, bukan pernyataan (Est-ce que… ? / Quel… ? / Où… ?).",
  "Memakai vous kepada penguji.",
  "Satu pertanyaan yang berbeda untuk setiap kata.",
  "Intonasi naik di akhir pertanyaan.",
];

const echange: Question[] = [
  // Dasar
  speak(
    S2,
    1,
    "Posez une question à l'examinateur avec chaque mot : Nom ? · Âge ? · Ville ? · Animal ?",
    QUESTION_CHECK,
    "Comment vous appelez-vous ? Quel âge avez-vous ? Où est-ce que vous habitez ? Est-ce que vous avez un animal ?",
    30,
  ),
  speak(
    S2,
    1,
    "Posez une question à l'examinateur avec chaque mot : Profession ? · Langues ? · Sport ? · Couleur préférée ?",
    QUESTION_CHECK,
    "Quelle est votre profession ? Vous parlez quelles langues ? Est-ce que vous faites du sport ? Quelle est votre couleur préférée ?",
    30,
  ),
  // Menengah
  speak(
    S2,
    2,
    "Posez une question à l'examinateur avec chaque mot : Petit-déjeuner ? · Transport ? · Week-end ? · Musique ? · Frères et sœurs ?",
    QUESTION_CHECK,
    "Qu'est-ce que vous mangez au petit-déjeuner ? Comment est-ce que vous allez au travail ? Qu'est-ce que vous faites le week-end ? Quelle musique est-ce que vous aimez ? Est-ce que vous avez des frères et sœurs ?",
    30,
  ),
  speak(
    S2,
    2,
    "Posez une question à l'examinateur avec chaque mot : Maison ? · Cuisine ? · Télévision ? · Anniversaire ? · Vacances ?",
    QUESTION_CHECK,
    "Est-ce que vous habitez dans une maison ou dans un appartement ? Est-ce que vous aimez faire la cuisine ? Vous regardez souvent la télévision ? Quelle est la date de votre anniversaire ? Où est-ce que vous allez en vacances ?",
    30,
  ),
  // Mahir
  speak(
    S2,
    3,
    "Posez une question à l'examinateur avec chaque mot. Variez les mots interrogatifs (où, quand, comment, pourquoi, combien) : Ville natale ? · Heure ? · Pays visité ? · Livre ? · Enfants ? · Sortir ?",
    [...QUESTION_CHECK, "Kata tanya bervariasi: où, quand, comment, pourquoi, combien."],
    "Où est-ce que vous êtes né ? À quelle heure est-ce que vous vous levez ? Quel pays est-ce que vous avez visité ? Quel est votre livre préféré ? Combien d'enfants avez-vous ? Quand est-ce que vous sortez avec vos amis ?",
    30,
  ),
  speak(
    S2,
    3,
    "Posez une question à l'examinateur avec chaque mot. Utilisez au moins une question au passé composé : Hier soir ? · Restaurant ? · Fête ? · Saison ? · Ordinateur ? · Pourquoi le français ?",
    [...QUESTION_CHECK, "Minimal satu pertanyaan dalam passé composé (Qu'est-ce que vous avez fait… ?)."],
    "Qu'est-ce que vous avez fait hier soir ? Quel est votre restaurant préféré ? Quelle fête est-ce que vous aimez ? Quelle saison est-ce que vous préférez ? Est-ce que vous utilisez un ordinateur au travail ? Pourquoi est-ce que vous parlez français ?",
    30,
  ),
];

const DIALOGUE_CHECK = ["Menyapa dan berpamitan (Bonjour, Au revoir, Merci).", "Memakai vous dan sopan (Je voudrais…, s'il vous plaît)."];

const dialogue: Question[] = [
  // Dasar
  speak(
    S3,
    1,
    "Vous êtes à la boulangerie. L'examinateur est le boulanger. Vous achetez du pain et un gâteau, vous demandez le prix et vous payez.",
    [...DIALOGUE_CHECK, "Menyebut barang (une baguette, un croissant).", "Menanyakan harga (C'est combien ? / Ça fait combien ?)."],
    "Bonjour monsieur. Je voudrais une baguette et deux croissants, s'il vous plaît. Et un gâteau au chocolat. C'est combien ? Six euros cinquante ? Voilà. Merci, au revoir !",
    60,
  ),
  speak(
    S3,
    1,
    "Vous êtes au café. L'examinateur est le serveur. Vous commandez une boisson et quelque chose à manger, puis vous demandez l'addition.",
    [...DIALOGUE_CHECK, "Memesan minuman dan makanan.", "Meminta tagihan (L'addition, s'il vous plaît)."],
    "Bonjour monsieur. Je voudrais un café au lait et un croque-monsieur, s'il vous plaît. Merci. … L'addition, s'il vous plaît. Je peux payer par carte ? Merci beaucoup, au revoir.",
    60,
  ),
  // Menengah
  speak(
    S3,
    2,
    "Vous êtes à la gare. L'examinateur est l'employé. Vous achetez un billet de train pour Marseille : jour, heure, aller simple ou aller-retour, prix.",
    [...DIALOGUE_CHECK, "Tujuan, hari, dan jam.", "Aller simple / aller-retour.", "Menanyakan harga dan peron (voie)."],
    "Bonjour madame. Je voudrais un billet pour Marseille, s'il vous plaît. Pour samedi matin. Il y a un train vers neuf heures ? Très bien. Un aller-retour, je reviens lundi. C'est combien ? Il part de quelle voie ? Merci, au revoir.",
    60,
  ),
  speak(
    S3,
    2,
    "Vous êtes dans un magasin de vêtements. L'examinateur est le vendeur. Vous cherchez un vêtement : vous dites la couleur et la taille, vous demandez le prix et vous l'achetez.",
    [...DIALOGUE_CHECK, "Menyebut jenis pakaian, warna, dan ukuran.", "Menanyakan apakah boleh mencoba (Je peux l'essayer ?).", "Menanyakan harga dan membayar."],
    "Bonjour madame. Je cherche une chemise blanche, s'il vous plaît. Taille M. Je peux l'essayer ? … Elle est parfaite. Elle coûte combien ? Vingt-neuf euros, d'accord. Je la prends. Je peux payer par carte ? Merci, au revoir.",
    60,
  ),
  // Mahir
  speak(
    S3,
    3,
    "Vous êtes au marché. L'examinateur est le vendeur. Vous avez 10 € pour acheter des fruits et des légumes pour un repas. Vous demandez les prix, vous choisissez les quantités et vous vérifiez le total.",
    [...DIALOGUE_CHECK, "Kuantitas (un kilo de, cinq cents grammes de, une barquette de).", "Menanyakan beberapa harga dan memilih sesuai anggaran.", "Memeriksa total dan kembalian (Ça fait combien en tout ?)."],
    "Bonjour monsieur. Les tomates, c'est combien le kilo ? Trois euros ? Alors un kilo de tomates, s'il vous plaît. Et cinq cents grammes de carottes. Vous avez des fraises ? Une barquette, c'est combien ? Quatre euros, d'accord. Ça fait combien en tout ? Neuf euros, très bien. Voilà dix euros. Merci, bonne journée !",
    60,
  ),
  speak(
    S3,
    3,
    "Vous êtes à l'office de tourisme. L'examinateur est l'employé. Vous voulez louer un vélo pour visiter la ville demain : vous demandez le prix pour une journée, les horaires et un plan, puis vous réservez.",
    [...DIALOGUE_CHECK, "Menjelaskan kebutuhan (Je voudrais louer…).", "Menanyakan harga, jam buka, dan peta (un plan).", "Memesan dengan nama dan waktu (Je réserve pour demain à…)."],
    "Bonjour madame. Je voudrais louer un vélo pour demain, s'il vous plaît. C'est combien pour une journée ? Douze euros, d'accord. Vous ouvrez à quelle heure le matin ? Neuf heures, parfait. Vous avez un plan de la ville ? Merci. Je réserve un vélo pour demain à neuf heures, au nom de Putri. Merci beaucoup, au revoir.",
    60,
  ),
];

// ================================================================

export const delfA1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...messagesAnnonces,
    ...instructionsOral,
    ...conversations,
    ...messagesPerso,
    ...affiches,
    ...horaires,
    ...instructionsEcrites,
    ...formulaires,
    ...messagesCourts,
    ...entretien,
    ...echange,
    ...dialogue,
  ],
  taskGroups: [
    { name: "Compréhension de l'oral", tasks: [O_MSG, O_INS, O_CONV] },
    { name: "Compréhension des écrits", tasks: [E_MSG, E_AFF, E_HOR, E_INS] },
    { name: "Production écrite", tasks: [FORM, MSG] },
    { name: "Production orale", tasks: [S1, S2, S3] },
    // Bukan bagian resmi DELF, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammaire et vocabulaire (latihan dasar)", tasks: ["Grammaire", "Vocabulaire"] },
  ],
  taskAlias: {
    "Compréhension de l'oral": O_MSG,
    "Compréhension orale": O_CONV,
    "Compréhension des écrits": E_AFF,
    "Compréhension écrite": E_MSG,
    "Production écrite": MSG,
    "Production écrite: formulaire": FORM,
    "Production orale: entretien dirigé": S1,
    Lexique: "Vocabulaire",
  },
};
