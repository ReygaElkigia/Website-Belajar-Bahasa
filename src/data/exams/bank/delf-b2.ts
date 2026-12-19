import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DELF B2: soal per jenis latihan di empat épreuve resmi, bertahap dari
 * Dasar (dokumen jelas, satu gagasan utama) ke Menengah (beberapa sudut pandang,
 * kosakata abstrak) dan Mahir (dokumen padat, nuansa pendapat, pengecoh yang hanya
 * cocok sebagian). Tata bahasa khas B2 (subjonctif setelah konjungsi, concordance
 * des temps, discours rapporté, nominalisation, penghubung logis, register formal)
 * muncul di teks, model jawaban, dan checklist. Semua soal, rekaman, dan dokumen
 * ditulis tim Tutur meniru jenis latihan resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

// ---------- Nama jenis latihan ----------

const O_COURT = "Document court (interview, bulletin)";
const O_LONG = "Document long (conférence, débat radiophonique)";
const E_INF = "Texte informatif";
const E_ARG = "Texte argumentatif";
const W_ARG = "Texte argumenté (essai, lettre formelle, contribution)";
const S_DEB = "Exposé et débat";

// ---------- Pembuat soal ----------

/** Satu rekaman atau dokumen untuk satu sampai empat soal pilihan ganda (opsi pertama benar). */
const doc =
  (task: string, key: "audio" | "passage") =>
  (level: Lv, text: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, [key]: text, prompt: q, opts, explain }));

const oCourt = doc(O_COURT, "audio");
const oLong = doc(O_LONG, "audio");
const eInf = doc(E_INF, "passage");
const eArg = doc(E_ARG, "passage");

const write = (level: Lv, prompt: string, checklist: string[], model: string, passage?: string): Question => ({
  type: "write",
  task: W_ARG,
  level,
  prompt: `${prompt} Écrivez 250 mots minimum.`,
  ...(passage ? { passage } : {}),
  minWords: 250,
  minutes: 60,
  checklist: [...checklist, "Minimal 250 kata."],
  model,
});

const speak = (level: Lv, prompt: string, checklist: string[], model: string, passage: string): Question => ({
  type: "speak",
  task: S_DEB,
  level,
  prompt: `${prompt} Dégagez le problème soulevé par le document, présentez votre opinion de façon argumentée, puis défendez-la face à l'examinateur.`,
  passage,
  // Persiapan resmi 30 menit dan ujian 20 menit; di sini dipersingkat untuk latihan monolog.
  prepSeconds: 600,
  speakSeconds: 420,
  checklist,
  model,
});

// ================================================================
// Compréhension de l'oral
// ================================================================

const court: Question[] = [
  // Dasar
  ...oCourt(1, "Voici les informations régionales. À partir du premier novembre, la métropole de Grenoble interdira la circulation des véhicules les plus polluants pendant les pics de pollution. Les automobilistes concernés pourront garer gratuitement leur voiture dans les parkings relais situés à l'entrée de la ville et prendre le tramway avec un ticket à tarif réduit. Les contrevenants s'exposeront à une amende de soixante-huit euros.", [
    {
      q: "Que propose la métropole aux automobilistes concernés ?",
      opts: ["Un stationnement gratuit à l'entrée de la ville et un ticket de tram moins cher", "Une aide financière pour acheter une voiture électrique", "Un abonnement de tramway gratuit pendant un an"],
      explain: "Parkir gratis di « parkings relais » dan tiket trem « à tarif réduit » (lebih murah), bukan gratis setahun. Bantuan membeli mobil listrik tidak disebut.",
    },
  ]),
  ...oCourt(1, "Homme: Vous installez des ruches sur les toits des hôtels parisiens. Pourquoi les toits ? Femme: D'abord parce qu'il y a de la place et que les abeilles n'y dérangent personne. Mais surtout parce qu'en ville, on n'utilise presque plus de pesticides dans les parcs. Paradoxalement, les abeilles se portent souvent mieux à Paris qu'en pleine campagne, au milieu des grandes cultures traitées.", [
    {
      q: "Selon l'apicultrice, pourquoi les abeilles se portent-elles mieux en ville ?",
      opts: ["Les parcs urbains ne sont presque plus traités aux pesticides.", "Il fait plus chaud en ville qu'à la campagne.", "Les hôtels nourrissent les abeilles toute l'année."],
      explain: "« En ville, on n'utilise presque plus de pesticides dans les parcs », sedangkan ladang di desa disemprot (« cultures traitées »). Suhu dan pakan dari hotel tidak disebut.",
    },
  ]),
  ...oCourt(1, "Côté culture, le festival de bande dessinée de Saint-Malo, prévu le week-end prochain, est reporté au mois de mars. Les organisateurs invoquent l'alerte tempête lancée pour toute la côte bretonne. Les billets déjà achetés resteront valables pour les nouvelles dates. Les spectateurs qui ne pourront pas venir en mars seront intégralement remboursés sur simple demande.", [
    {
      q: "Que peuvent faire les spectateurs qui ne seront pas disponibles en mars ?",
      opts: ["Se faire rembourser entièrement", "Échanger leur billet contre un autre festival", "Utiliser leur billet le week-end prochain"],
      explain: "« Intégralement remboursés sur simple demande » = dikembalikan penuh cukup dengan meminta. Festival akhir pekan depan justru ditunda (reporté).",
    },
  ]),
  ...oCourt(1, "Femme: Depuis le mois dernier, votre médiathèque prête des graines. Comment ça marche ? Homme: C'est très simple. Les habitants prennent gratuitement des sachets de graines de légumes ou de fleurs, ils les sèment chez eux, et à la fin de la saison, ils rapportent une partie des graines de leurs propres plantes. L'idée, c'est de préserver des variétés anciennes qu'on ne trouve plus dans le commerce.", [
    {
      q: "Quel est l'objectif principal de la grainothèque ?",
      opts: ["Préserver des variétés anciennes", "Vendre des graines à petit prix", "Remplacer les jardineries du quartier"],
      explain: "« L'idée, c'est de préserver des variétés anciennes » yang tidak dijual lagi. Benihnya gratis, jadi bukan dijual murah.",
    },
  ]),
  // Menengah
  ...oCourt(
    2,
    "Homme: De plus en plus de retraités reprennent une activité professionnelle. Est-ce uniquement pour des raisons financières ? Femme: C'est la première raison avancée, bien sûr, surtout chez ceux qui touchent une petite pension. Mais nos enquêtes montrent que pour près d'un tiers d'entre eux, l'argent n'est pas le moteur principal. Ils cherchent avant tout à garder un rôle social, à rester en contact avec d'autres générations. Homme: Et les entreprises y trouvent leur compte ? Femme: Tout à fait, notamment dans les secteurs qui peinent à recruter. Elles apprécient leur expérience et leur fiabilité. Encore faut-il qu'on leur propose des horaires aménagés, sans quoi beaucoup renoncent.",
    [
      {
        q: "Selon la sociologue, que recherche avant tout près d'un tiers de ces retraités ?",
        opts: ["Garder un rôle social et des liens avec d'autres générations", "Compléter une pension trop faible", "Transmettre leur métier à des jeunes"],
        explain: "Uang adalah alasan utama secara umum, tetapi bagi sepertiganya « l'argent n'est pas le moteur principal » : mereka ingin tetap punya peran sosial.",
      },
      {
        q: "À quelle condition beaucoup de retraités acceptent-ils de travailler ?",
        opts: ["Si on leur propose des horaires aménagés", "Si le salaire est supérieur à leur pension", "S'ils retrouvent leur ancien poste"],
        explain: "« Encore faut-il qu'on leur propose des horaires aménagés, sans quoi beaucoup renoncent » : tanpa jam kerja yang disesuaikan, banyak yang mundur.",
      },
    ],
  ),
  ...oCourt(
    2,
    "À l'approche des fêtes, mauvaise nouvelle pour les amateurs de chocolat. Les prix devraient augmenter de dix à quinze pour cent cette année. En cause, des récoltes de cacao catastrophiques en Côte d'Ivoire et au Ghana, qui fournissent à eux seuls plus de la moitié de la production mondiale. Des pluies excessives, suivies d'une période de sécheresse, ont favorisé une maladie qui détruit les arbres. Les chocolatiers artisanaux, qui achètent de petites quantités, sont les plus touchés. Certains ont déjà annoncé qu'ils réduiraient la taille de leurs tablettes plutôt que d'en augmenter le prix.",
    [
      {
        q: "Quelle est la cause de la hausse des prix ?",
        opts: ["De mauvaises récoltes dues à la météo et à une maladie des arbres", "Une hausse des taxes sur les produits importés", "Une forte augmentation de la demande pendant les fêtes"],
        explain: "Hujan berlebihan lalu kemarau memicu penyakit yang merusak pohon, sehingga panen kakao « catastrophiques ». Pajak dan permintaan tidak disebut.",
      },
      {
        q: "Comment certains chocolatiers artisanaux vont-ils réagir ?",
        opts: ["En vendant des tablettes plus petites au même prix", "En achetant du cacao dans d'autres pays", "En fermant leur boutique après les fêtes"],
        explain: "« Ils réduiraient la taille de leurs tablettes plutôt que d'en augmenter le prix » (discours rapporté: futur → conditionnel).",
      },
    ],
  ),
  // Mahir
  ...oCourt(
    3,
    "Femme: Les glaciers des Alpes ont perdu un tiers de leur volume en vingt ans. Peut-on encore les sauver ? Homme: Je serai franc avec vous. Pour la plupart des petits glaciers, situés à moins de trois mille mètres, c'est trop tard. Même si nous cessions demain toute émission de gaz à effet de serre, ils disparaîtraient d'ici la fin du siècle, en raison de l'inertie du climat. Femme: C'est un constat bien sombre. Homme: Sombre, mais pas désespéré. Ce qui se joue aujourd'hui, c'est le sort des grands glaciers. Selon nos scénarios, on pourrait en préserver une partie importante, à condition de réduire nos émissions rapidement. Ce n'est donc pas le moment de baisser les bras. Femme: Et les stations de ski ? Homme: Celles qui misent encore sur la neige artificielle se trompent de combat, à mon avis. Les plus lucides diversifient déjà leurs activités, avec la randonnée ou le vélo.",
    [
      {
        q: "Que dit le glaciologue des petits glaciers ?",
        opts: ["Ils disparaîtront quoi qu'on fasse.", "On peut les sauver en réduisant vite les émissions.", "Ils résistent mieux que les grands glaciers."],
        explain: "« Même si nous cessions demain toute émission… ils disparaîtraient » : sudah terlambat. Yang masih bisa diselamatkan sebagian adalah gletser besar.",
      },
      {
        q: "Quelle est l'attitude du glaciologue face à l'avenir ?",
        opts: ["Lucide, mais convaincu qu'il faut encore agir", "Totalement pessimiste", "Confiant grâce à la neige artificielle"],
        explain: "« Sombre, mais pas désespéré… ce n'est pas le moment de baisser les bras. » Ia justru menilai salju buatan adalah « se tromper de combat ».",
      },
    ],
  ),
  ...oCourt(
    3,
    "Depuis deux ans, plus de douze mille communes françaises éteignent leur éclairage public une partie de la nuit, généralement entre minuit et cinq heures. L'argument budgétaire est évident, puisque l'éclairage représente souvent près de la moitié de la facture d'électricité d'une commune. Mais les élus mettent aussi en avant les bienfaits pour la faune nocturne, perturbée par la lumière artificielle. Restait une crainte, celle d'une hausse des cambriolages. Or, les gendarmes interrogés n'observent aucune augmentation, les cambriolages ayant lieu majoritairement en journée, lorsque les logements sont vides. Le sentiment d'insécurité, lui, n'a pas disparu, et certaines communes ont choisi un compromis, en maintenant l'éclairage près des gares et des arrêts de bus.",
    [
      {
        q: "Que montre l'expérience des gendarmes ?",
        opts: ["L'extinction n'a pas fait augmenter les cambriolages.", "Les cambriolages ont lieu surtout la nuit.", "Le sentiment d'insécurité a disparu."],
        explain: "Polisi « n'observent aucune augmentation » karena pencurian terjadi terutama siang hari. Rasa tidak aman justru « n'a pas disparu ».",
      },
      {
        q: "Quel compromis certaines communes ont-elles adopté ?",
        opts: ["Garder la lumière près des gares et des arrêts de bus", "Éteindre l'éclairage seulement le week-end", "Remplacer les lampadaires par des caméras"],
        explain: "« En maintenant l'éclairage près des gares et des arrêts de bus. » Dua opsi lain tidak disebut.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...oCourt(1, "Bonne nouvelle pour les jardiniers urbains. La ville de Nantes lance un permis de végétaliser. Concrètement, les habitants qui le souhaitent pourront planter des fleurs ou des plantes grimpantes au pied des arbres, le long des façades ou dans des bacs installés sur les trottoirs. La demande se fait en ligne, et la ville fournit gratuitement la terre et les premières graines. En contrepartie, les habitants s'engagent à entretenir leurs plantations, sans utiliser de pesticides. Si un espace est laissé à l'abandon, la ville pourra retirer le permis.", [
    {
      q: "Que permet ce permis aux habitants ?",
      opts: ["Planter des végétaux dans certains espaces de la rue", "Cultiver un potager dans les parcs municipaux", "Couper les arbres situés devant leur immeuble"],
      explain: "Warga boleh menanam bunga atau tanaman rambat « au pied des arbres, le long des façades ou dans des bacs » di trotoar. Taman kota tidak disebut.",
    },
    {
      q: "Quelle obligation les habitants doivent-ils respecter ?",
      opts: ["Entretenir leurs plantations sans pesticides", "Payer la terre et les graines fournies", "Arroser tous les arbres de leur rue"],
      explain: "« En contrepartie, les habitants s'engagent à entretenir leurs plantations, sans utiliser de pesticides. » Tanah dan benih diberikan gratis.",
    },
  ]),
  ...oCourt(1, "Femme: Docteur Hamon, depuis quelques années, les médecins peuvent prescrire de l'activité physique, comme un médicament. À qui s'adresse ce sport sur ordonnance ? Homme: Surtout aux patients atteints de maladies chroniques, comme le diabète ou certaines maladies cardiaques. Une activité adaptée, encadrée par des professionnels formés, réduit les symptômes, et parfois même la quantité de médicaments nécessaires. Femme: Pourquoi n'est-il pas plus répandu ? Homme: Le principal frein, c'est l'argent. Les séances ne sont pas remboursées par la Sécurité sociale, sauf par certaines mutuelles ou certaines villes. Résultat, les patients qui en auraient le plus besoin, souvent les plus modestes, y renoncent.", [
    {
      q: "À qui le sport sur ordonnance s'adresse-t-il surtout ?",
      opts: ["Aux personnes atteintes de maladies chroniques", "Aux sportifs blessés en compétition", "Aux enfants qui ne font pas de sport à l'école"],
      explain: "« Surtout aux patients atteints de maladies chroniques, comme le diabète ou certaines maladies cardiaques. »",
    },
    {
      q: "Quel est, selon le médecin, le principal obstacle à son développement ?",
      opts: ["Les séances sont rarement remboursées.", "Les médecins refusent de le prescrire.", "Les patients n'aiment pas faire du sport."],
      explain: "« Le principal frein, c'est l'argent » : Sécurité sociale tidak mengganti biayanya, sehingga pasien kurang mampu mundur.",
    },
  ]),
  // Tambahan · Menengah
  ...oCourt(
    2,
    "Depuis plusieurs hivers, les pharmaciens font face à des ruptures de stock de médicaments pourtant très courants, comme certains antibiotiques pour enfants. Comment expliquer qu'un pays riche manque de produits aussi simples ? La raison tient surtout à la mondialisation de la production. Pour réduire les coûts, la fabrication des principes actifs a été concentrée dans un petit nombre d'usines, principalement en Asie. Qu'une seule de ces usines connaisse un problème, et c'est toute la chaîne qui se bloque. Pour limiter le risque, le gouvernement impose désormais aux laboratoires de constituer des stocks de sécurité de plusieurs mois pour les médicaments jugés essentiels. Il souhaite aussi relocaliser en Europe la production de certaines molécules, mais cela prendra des années.",
    [
      {
        q: "Selon le journaliste, quelle est la principale cause des pénuries ?",
        opts: ["La concentration de la production dans un petit nombre d'usines", "Une forte hausse de la consommation de médicaments", "Le manque de pharmacies dans les petites villes"],
        explain: "Produksi bahan aktif terpusat di sedikit pabrik; bila satu pabrik bermasalah, « c'est toute la chaîne qui se bloque ».",
      },
      {
        q: "Quelle mesure le gouvernement a-t-il déjà prise ?",
        opts: ["Obliger les laboratoires à constituer des stocks de sécurité", "Relocaliser immédiatement toute la production en Europe", "Baisser le prix des antibiotiques pour enfants"],
        explain: "Stok pengaman « impose désormais » sudah berlaku. Relokasi ke Eropa baru keinginan dan « prendra des années ».",
      },
    ],
  ),
  ...oCourt(
    2,
    "Homme: Depuis deux mille dix-sept, la loi reconnaît aux salariés un droit à la déconnexion. Qu'est-ce que cela change concrètement ? Femme: La loi oblige les entreprises de plus de cinquante salariés à négocier les modalités de ce droit, par exemple les horaires pendant lesquels on n'envoie pas de courriels. Mais elle ne fixe aucune règle précise, et elle ne prévoit pas de sanction si la négociation n'aboutit pas. Homme: Donc, rien n'a changé ? Femme: Ce serait exagéré. Certaines entreprises bloquent les messageries le soir, et ça fonctionne plutôt bien. Mais le plus difficile, c'est la culture. Tant que les cadres répondront eux-mêmes à leurs courriels à minuit, leurs équipes se sentiront obligées d'en faire autant.",
    [
      {
        q: "Que prévoit la loi, selon la chercheuse ?",
        opts: ["Les entreprises doivent négocier la manière d'appliquer ce droit.", "Les courriels professionnels sont interdits après dix-huit heures.", "Les entreprises qui ne l'appliquent pas paient une amende."],
        explain: "Perusahaan wajib merundingkan pelaksanaannya, tetapi hukum « ne fixe aucune règle précise » dan tidak ada sanksi.",
      },
      {
        q: "Quel est, selon elle, l'obstacle le plus difficile ?",
        opts: ["L'exemple des cadres qui répondent tard le soir", "Le blocage technique des messageries", "Le refus des salariés de se déconnecter"],
        explain: "« Le plus difficile, c'est la culture » : selama atasan membalas surel tengah malam, tim merasa wajib ikut. Pemblokiran surel justru disebut berhasil.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oCourt(
    3,
    "Homme: Madame Roux, vous dirigez des fouilles d'archéologie préventive. De quoi s'agit-il exactement ? Femme: Avant de construire une route, un lotissement ou un centre commercial, l'État peut exiger qu'on vérifie si le sous-sol contient des vestiges. Si c'est le cas, on fouille avant que les engins ne détruisent tout. Homme: Et ce sont les constructeurs qui paient ? Femme: En grande partie, oui, à travers une redevance et le financement des fouilles. D'où les critiques, d'ailleurs : on nous accuse de retarder les chantiers et d'alourdir la facture. Homme: Ces critiques sont-elles injustes ? Femme: Pas entièrement. Il arrive que les délais soient trop longs, et nous devons nous améliorer. Mais rappelons que sans ces fouilles, la plupart des sites découverts ces trente dernières années auraient tout simplement disparu sous le béton. Ce n'est pas un luxe, c'est notre seule chance de connaître ce passé.",
    [
      {
        q: "Qui finance principalement les fouilles préventives ?",
        opts: ["Les aménageurs qui construisent", "Les musées qui exposent les objets trouvés", "Les communes où se déroulent les fouilles"],
        explain: "« En grande partie, oui » : pihak yang membangun membayar lewat retribusi dan pendanaan penggalian.",
      },
      {
        q: "Comment l'archéologue réagit-elle aux critiques ?",
        opts: ["Elle en admet une partie, tout en défendant l'utilité des fouilles.", "Elle les rejette comme totalement injustes.", "Elle propose de supprimer les fouilles trop longues."],
        explain: "« Pas entièrement » : ia mengakui penundaan kadang terlalu lama, tetapi tanpa penggalian situs-situs itu akan lenyap di bawah beton.",
      },
    ],
  ),
  ...oCourt(3, "Après avoir presque disparu en France dans les années quatre-vingt, la consigne des bouteilles en verre fait son retour dans plusieurs régions. Le principe : le consommateur paie quelques centimes de plus, qu'il récupère en rapportant la bouteille vide au magasin. Celle-ci est ensuite lavée et réutilisée jusqu'à cinquante fois. Sur le papier, le bénéfice environnemental est considérable, puisque laver une bouteille demande bien moins d'énergie que d'en fondre une pour en fabriquer une nouvelle. Encore faut-il que les distances restent courtes. Si une bouteille doit parcourir des centaines de kilomètres en camion jusqu'à l'unité de lavage, l'avantage disparaît en grande partie. C'est pourquoi les promoteurs du système misent sur un réseau de petites stations de lavage, au plus près des producteurs.", [
    {
      q: "À quelle condition la consigne est-elle vraiment bénéfique pour l'environnement ?",
      opts: ["Si les bouteilles ne parcourent pas de longues distances", "Si les bouteilles sont fondues après chaque usage", "Si le montant de la consigne est élevé"],
      explain: "« Encore faut-il que les distances restent courtes » (encore faut-il que + subjonctif = syaratnya). Melebur botol justru lebih boros energi daripada mencucinya.",
    },
  ]),
];

const long: Question[] = [
  // Dasar
  ...oLong(
    1,
    "Bonsoir à tous. Ce soir, je voudrais vous parler d'un geste que nous faisons tous, plusieurs fois par jour, sans y penser. Il s'agit du bâillement. Pendant longtemps, on a cru que nous bâillions parce que notre cerveau manquait d'oxygène. Or, cette hypothèse a été abandonnée. Des expériences ont montré que respirer un air plus riche en oxygène ne réduit pas le nombre de bâillements. Aujourd'hui, l'explication la plus admise est différente. Le bâillement servirait à refroidir le cerveau, un peu comme un radiateur. C'est d'ailleurs pour cette raison qu'on bâille davantage lorsqu'il fait frais que lorsqu'il fait très chaud. Reste une autre énigme, celle de la contagion. Pourquoi bâillons-nous quand nous voyons quelqu'un bâiller ? Les chercheurs ont remarqué que ce phénomène est plus fréquent entre proches qu'entre inconnus. Il pourrait donc être lié à l'empathie, c'est-à-dire à notre capacité à nous mettre à la place des autres. Les jeunes enfants, d'ailleurs, ne sont guère sensibles à la contagion du bâillement avant l'âge de quatre ou cinq ans.",
    [
      {
        q: "Pourquoi l'hypothèse du manque d'oxygène a-t-elle été abandonnée ?",
        opts: ["Respirer davantage d'oxygène ne fait pas moins bâiller.", "On bâille davantage quand il fait très chaud.", "Les jeunes enfants ne bâillent jamais."],
        explain: "Percobaan menunjukkan udara kaya oksigen « ne réduit pas le nombre de bâillements ». Orang justru lebih sering menguap saat sejuk, bukan saat sangat panas.",
      },
      {
        q: "Selon la conférencière, à quoi la contagion du bâillement pourrait-elle être liée ?",
        opts: ["À l'empathie", "À la fatigue", "À la température de la pièce"],
        explain: "Penularan lebih sering di antara orang dekat, jadi « il pourrait donc être lié à l'empathie ». Suhu menjelaskan fungsi menguap, bukan penularannya.",
      },
    ],
  ),
  ...oLong(
    1,
    "Femme: Monsieur Garnier, vous êtes enseignant et vous ne notez plus vos élèves depuis cinq ans. Pourquoi ce choix ? Homme: À la place des notes, j'utilise des couleurs qui indiquent si une compétence est acquise, en cours d'acquisition ou pas encore acquise. Ce qui a changé, c'est que mes élèves n'ont plus peur de se tromper. À huit ans, une mauvaise note est souvent vécue comme un jugement sur soi, et non sur son travail. Femme: Je comprends l'intention. Mais en tant que représentante des parents d'élèves, je dois vous dire que beaucoup de familles ne comprennent plus rien. Une note, au moins, tout le monde sait la lire. Avec vos couleurs, on ignore si un enfant est vraiment en difficulté. Homme: C'est pour cette raison que je reçois chaque famille deux fois par an, afin d'expliquer en détail les progrès de l'enfant. Femme: Dans votre classe, peut-être. Mais tant que chaque école appliquera son propre système, les parents seront perdus. Si la règle était la même partout, je serais beaucoup moins réticente.",
    [
      {
        q: "Selon l'enseignant, quel est le principal effet de la suppression des notes ?",
        opts: ["Les élèves n'ont plus peur de faire des erreurs.", "Les élèves travaillent moins qu'avant.", "Les parents comprennent mieux les résultats."],
        explain: "« Mes élèves n'ont plus peur de se tromper. » Orang tua justru mengeluh tidak paham sistem warna.",
      },
      {
        q: "Que reproche surtout la représentante des parents au système actuel ?",
        opts: ["Chaque école applique un système différent.", "Les enseignants ne reçoivent jamais les familles.", "Les couleurs rendent les enfants anxieux."],
        explain: "« Tant que chaque école appliquera son propre système, les parents seront perdus » ; ia akan setuju bila aturannya sama di mana-mana.",
      },
    ],
  ),
  // Menengah
  ...oLong(
    2,
    "Lors des canicules, la température dans le centre de Paris peut dépasser de huit degrés celle des campagnes voisines. C'est ce qu'on appelle l'îlot de chaleur urbain. Il s'explique par plusieurs facteurs. L'asphalte et le béton absorbent la chaleur pendant la journée et la restituent la nuit, si bien que la ville ne se rafraîchit plus. À cela s'ajoutent la rareté de la végétation et la chaleur produite par les climatiseurs et la circulation. Parmi les solutions, je voudrais m'arrêter sur un exemple qui me paraît particulièrement réussi, celui des cours d'école dites oasis. Il s'agit de remplacer le bitume des cours de récréation par de la terre, du sable, des arbres et des points d'eau. Ces cours présentent un double avantage. Elles rafraîchissent le quartier, et elles sont ouvertes au public le week-end, notamment aux personnes âgées, qui sont les plus vulnérables lors des fortes chaleurs. Les premiers bilans sont encourageants, même s'il faut rester prudent. Un arbre planté aujourd'hui ne donnera véritablement de l'ombre que dans dix ou quinze ans. Autrement dit, c'est maintenant qu'il faut planter si l'on veut de l'ombre demain.",
    [
      {
        q: "Pourquoi la ville ne se rafraîchit-elle plus la nuit ?",
        opts: ["Les matériaux urbains restituent la nuit la chaleur absorbée le jour.", "Les climatiseurs sont éteints la nuit.", "Les arbres retiennent la chaleur dans les rues."],
        explain: "Aspal dan beton menyerap panas siang hari « et la restituent la nuit, si bien que la ville ne se rafraîchit plus ». Kurangnya pohon adalah faktor tambahan, bukan pohon yang menahan panas.",
      },
      {
        q: "Pourquoi le conférencier appelle-t-il à la prudence ?",
        opts: ["Les arbres plantés ne donneront de l'ombre que dans plusieurs années.", "Les cours oasis coûtent trop cher aux communes.", "Les personnes âgées ne fréquentent pas ces cours."],
        explain: "« Un arbre planté aujourd'hui ne donnera véritablement de l'ombre que dans dix ou quinze ans. » Biaya tidak dibahas; lansia justru disebut sebagai penerima manfaat.",
      },
    ],
  ),
  ...oLong(
    2,
    "Femme: Dans plusieurs centres-villes, les locations touristiques de courte durée se multiplient. Monsieur Leroy, vous louez deux appartements sur une plateforme. Comprenez-vous qu'on vous accuse d'aggraver la crise du logement ? Homme: Je comprends la colère, mais je trouve qu'on se trompe de cible. Ces revenus me permettent de rembourser le crédit de mon appartement et de compléter une petite retraite. Et puis, les touristes font vivre les commerces du quartier. Femme: Certes, mais les chiffres sont têtus. Dans certains quartiers, un logement sur cinq est désormais réservé aux touristes. Les familles, elles, partent en périphérie, et des écoles ferment des classes. Homme: Le vrai problème, c'est qu'on ne construit pas assez. Limiter les locations ne fera pas apparaître des logements par magie. Femme: Personne ne parle de les interdire. Mais plafonner le nombre de nuits louées par an, comme le font déjà plusieurs villes, permettrait de remettre une partie de ces appartements sur le marché de la location classique.",
    [
      {
        q: "Selon monsieur Leroy, quelle est la vraie cause de la crise du logement ?",
        opts: ["On ne construit pas assez de logements.", "Les touristes sont trop nombreux.", "Les loyers classiques sont trop bas."],
        explain: "« Le vrai problème, c'est qu'on ne construit pas assez. » Ia membela penyewaan turis, jadi tidak menyalahkan turis.",
      },
      {
        q: "Que propose son interlocutrice ?",
        opts: ["Limiter le nombre de nuits louées chaque année", "Interdire totalement les locations touristiques", "Construire des logements en périphérie"],
        explain: "« Plafonner le nombre de nuits louées par an » ; ia menegaskan « personne ne parle de les interdire ».",
      },
    ],
  ),
  // Mahir
  ...oLong(
    3,
    "Nous sommes nombreux à être fiers de notre capacité à faire plusieurs choses à la fois, comme répondre à un message pendant une réunion, ou écouter un podcast en rédigeant un rapport. Pourtant, du point de vue des neurosciences, le multitâche, au sens strict, n'existe pratiquement pas. Notre cerveau ne traite pas deux tâches exigeantes simultanément. Il passe très rapidement de l'une à l'autre, et chacun de ces basculements a un coût. Il faut quelques fractions de seconde pour se réorienter, et surtout, une partie de notre attention reste accrochée à la tâche précédente. Les études estiment qu'après une interruption, il faut en moyenne plus de vingt minutes pour retrouver pleinement sa concentration. Cela ne signifie pas que toute combinaison soit impossible. Marcher en téléphonant, par exemple, ne pose guère de problème, car la marche est une activité automatisée. La difficulté apparaît lorsque deux tâches sollicitent les mêmes ressources, comme lire un courriel en écoutant quelqu'un parler. Faut-il pour autant culpabiliser ? Je ne le crois pas. Nos environnements de travail sont conçus pour nous interrompre en permanence. Plutôt que d'exiger des salariés une discipline héroïque, les entreprises gagneraient à protéger des plages de travail sans notifications.",
    [
      {
        q: "Selon la conférencière, que fait réellement le cerveau face à deux tâches exigeantes ?",
        opts: ["Il passe très vite de l'une à l'autre.", "Il les traite en même temps sans difficulté.", "Il abandonne automatiquement la plus difficile."],
        explain: "« Il passe très rapidement de l'une à l'autre, et chacun de ces basculements a un coût. » Multitasking sejati « n'existe pratiquement pas ».",
      },
      {
        q: "Pourquoi peut-on marcher en téléphonant sans difficulté ?",
        opts: ["La marche est une activité automatisée.", "Téléphoner demande peu d'attention.", "Les deux tâches utilisent les mêmes ressources."],
        explain: "« Car la marche est une activité automatisée. » Kesulitan muncul justru saat dua tugas memakai sumber daya yang sama.",
      },
    ],
  ),
  ...oLong(
    3,
    "Homme: Docteure Morel, vous êtes nutritionniste et vous plaidez pour une taxe sur les produits ultra-transformés. Pourquoi passer par l'impôt ? Femme: Parce que les campagnes d'information ont montré leurs limites. Tout le monde connaît le conseil de manger cinq fruits et légumes par jour, et pourtant la consommation de produits ultra-transformés continue d'augmenter. La taxe sur les sodas, réformée en deux mille dix-huit pour dépendre de la quantité de sucre, a poussé plusieurs industriels à modifier leurs recettes. C'est ce levier qui m'intéresse, bien plus que le prix payé par le consommateur. Homme: En tant qu'économiste, j'y vois surtout une mesure injuste. Ce sont les ménages modestes qui consacrent la plus grande part de leur budget à ces produits, parce qu'ils sont bon marché et rapides à préparer. Les taxer, c'est leur faire payer un problème dont ils ne sont pas responsables. Femme: Je partage votre inquiétude. C'est pourquoi je propose que les recettes de la taxe financent des fruits et légumes moins chers dans les cantines et les quartiers populaires. Homme: Sur le papier, c'est séduisant. Mais l'expérience montre que les recettes fiscales finissent rarement là où on les avait promises.",
    [
      {
        q: "Qu'est-ce qui intéresse surtout la nutritionniste dans l'exemple de la taxe sur les sodas ?",
        opts: ["Elle a incité les industriels à modifier leurs recettes.", "Elle a fait baisser le prix des boissons.", "Elle a rapporté beaucoup d'argent à l'État."],
        explain: "Pajak itu « a poussé plusieurs industriels à modifier leurs recettes. C'est ce levier qui m'intéresse », bukan harga bagi konsumen.",
      },
      {
        q: "Pourquoi l'économiste reste-t-il sceptique face à la proposition finale ?",
        opts: ["Il doute que l'argent de la taxe soit utilisé comme promis.", "Il pense que les fruits sont déjà assez bon marché.", "Il estime que les cantines n'ont pas besoin d'aide."],
        explain: "« Les recettes fiscales finissent rarement là où on les avait promises » : ia ragu dana pajak benar-benar dipakai untuk buah dan sayur.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...oLong(
    1,
    "Bonjour à tous. Je voudrais commencer par une question : quand vous préparez un examen, que faites-vous ? La plupart d'entre vous relisent leurs notes, plusieurs fois, en surlignant les passages importants. C'est rassurant. Plus on relit, plus le texte nous semble familier, et l'on a l'impression de le connaître. Malheureusement, cette impression est en grande partie une illusion. Reconnaître une information n'est pas la même chose que savoir la retrouver seul, devant une feuille blanche. Les recherches en psychologie cognitive montrent qu'une méthode est beaucoup plus efficace : se tester. Fermer son cahier et essayer de se rappeler ce qu'on a appris, répondre à des questions, expliquer la leçon à quelqu'un. C'est plus fatigant, et l'on se trompe souvent, mais c'est précisément cet effort qui renforce la mémoire. Deuxième conseil : répartir ses révisions dans le temps. Trois séances de vingt minutes, espacées de quelques jours, valent mieux qu'une seule séance d'une heure la veille de l'examen. Autrement dit, pour retenir, il faut accepter d'oublier un peu entre deux révisions.",
    [
      {
        q: "Pourquoi relire ses notes donne-t-il une fausse impression de maîtrise ?",
        opts: ["On reconnaît le texte sans savoir retrouver seul l'information.", "On surligne trop de passages inutiles.", "On se fatigue trop vite en relisant."],
        explain: "« Reconnaître une information n'est pas la même chose que savoir la retrouver seul, devant une feuille blanche. »",
      },
      {
        q: "Que recommande la conférencière ?",
        opts: ["Se tester et espacer les révisions dans le temps", "Réviser une heure entière la veille de l'examen", "Relire ses notes avec des surligneurs de couleurs différentes"],
        explain: "Dua saran: menguji diri sendiri (« se tester ») dan membagi waktu belajar, tiga sesi 20 menit lebih baik daripada satu jam di malam sebelum ujian.",
      },
    ],
  ),
  ...oLong(
    1,
    "Homme: Madame la maire, depuis le premier janvier, la vitesse est limitée à trente kilomètres heure dans toute votre ville. Pourquoi une telle mesure ? Femme: Pour deux raisons principales. La sécurité d'abord : à trente, une voiture s'arrête beaucoup plus vite, et un piéton heurté a bien plus de chances de survivre. Le bruit ensuite, qui diminue nettement. Homme: En tant que président de l'association des usagers des transports, je ne conteste pas ces objectifs. Mais vous avez oublié les bus. Ils roulent désormais plus lentement, et certains trajets ont été allongés de dix minutes. Les gens qui n'ont pas de voiture sont donc les premiers pénalisés. Femme: Nos chiffres montrent un allongement beaucoup plus faible, mais j'entends votre remarque. Nous allons maintenir la limite à cinquante sur les grands boulevards empruntés par les bus. Homme: Dans ce cas, je serai le premier à défendre la mesure.",
    [
      {
        q: "Quels objectifs la maire met-elle en avant ?",
        opts: ["Améliorer la sécurité et réduire le bruit", "Réduire la pollution de l'air et les embouteillages", "Pousser les habitants à prendre le bus"],
        explain: "« La sécurité d'abord… Le bruit ensuite. » Polusi udara dan kemacetan tidak disebut.",
      },
      {
        q: "Quel compromis la maire propose-t-elle ?",
        opts: ["Garder la limite à cinquante sur les grands axes empruntés par les bus", "Rendre les bus gratuits pendant un an", "Revenir à cinquante dans toute la ville"],
        explain: "« Nous allons maintenir la limite à cinquante sur les grands boulevards empruntés par les bus. » Bagian kota lainnya tetap 30.",
      },
    ],
  ),
  // Tambahan · Menengah
  ...oLong(
    2,
    "Pourquoi est-il si difficile de changer d'avis, même face à des preuves ? Les psychologues ont un nom pour l'un des mécanismes en jeu : le biais de confirmation. Il s'agit de notre tendance à rechercher, à retenir et à juger convaincantes les informations qui confirment ce que nous pensons déjà, tout en écartant celles qui nous contredisent. Ce n'est pas une question d'intelligence. Les personnes les plus instruites y sont tout aussi sujettes, et elles sont même parfois plus habiles pour trouver des arguments en faveur de leurs convictions. On en conclut souvent qu'il suffirait de donner davantage d'informations aux gens pour qu'ils changent d'avis. L'expérience montre que c'est rarement le cas. Lorsqu'une croyance est liée à notre identité, à notre groupe, la contredire frontalement peut même la renforcer. Que faire, alors ? Certaines études suggèrent qu'il est plus efficace de poser des questions que d'asséner des faits, par exemple de demander à quelqu'un d'expliquer en détail comment fonctionne ce qu'il défend. Bien souvent, en essayant, il découvre lui-même les limites de ses connaissances. Et surtout, il faut commencer par soi-même : nous voyons très bien les biais des autres, beaucoup moins les nôtres.",
    [
      {
        q: "Selon la conférencière, qui est concerné par le biais de confirmation ?",
        opts: ["Tout le monde, y compris les personnes très instruites", "Surtout les personnes peu instruites", "Seulement les militants politiques"],
        explain: "« Ce n'est pas une question d'intelligence » : orang berpendidikan tinggi « y sont tout aussi sujettes ».",
      },
      {
        q: "Quelle méthode lui semble la plus efficace pour faire évoluer une opinion ?",
        opts: ["Demander à la personne d'expliquer en détail ce qu'elle défend", "Lui présenter le plus grand nombre possible de faits contraires", "Éviter complètement d'en discuter avec elle"],
        explain: "Lebih efektif « poser des questions que d'asséner des faits ». Membantah langsung dengan banyak fakta justru bisa memperkuat keyakinan.",
      },
    ],
  ),
  ...oLong(
    2,
    "Femme: Monsieur Bernard, vous avez créé une ferme sur le toit d'un supermarché parisien. Peut-on vraiment nourrir les villes grâce à l'agriculture urbaine ? Homme: Les nourrir entièrement, non, et je ne l'ai jamais prétendu. Mais nous produisons chaque année plusieurs tonnes de légumes vendus directement en bas de l'immeuble, sans transport, et cueillis le matin même. Femme: En tant qu'agronome, je reste prudente. Les surfaces disponibles sur les toits sont minuscules par rapport aux besoins d'une ville comme Paris. Même en couvrant tous les toits possibles, on ne produirait qu'une petite part des légumes consommés. Et certaines installations, avec des serres chauffées et éclairées, consomment beaucoup d'énergie. Homme: C'est vrai pour certains projets, pas pour le nôtre, qui fonctionne en plein air. Et vous oubliez l'essentiel : des centaines d'écoliers viennent chaque année découvrir comment pousse une tomate. Femme: Là-dessus, je vous rejoins entièrement. La valeur de ces fermes est sans doute plus pédagogique qu'alimentaire. Ce que je crains, c'est qu'elles servent d'alibi pendant qu'on continue de bétonner les terres agricoles autour des villes.",
    [
      {
        q: "Pourquoi l'agronome est-elle sceptique ?",
        opts: ["Les toits disponibles sont trop petits pour couvrir les besoins de la ville.", "Les légumes cultivés sur les toits sont de mauvaise qualité.", "Les habitants refusent d'acheter ces légumes."],
        explain: "Luas atap « minuscules par rapport aux besoins » ; seluruh atap pun hanya menghasilkan sebagian kecil sayur yang dikonsumsi.",
      },
      {
        q: "Sur quel point les deux intervenants sont-ils d'accord ?",
        opts: ["Ces fermes ont un réel intérêt pédagogique.", "Les serres chauffées sont indispensables en ville.", "L'agriculture urbaine peut nourrir toute une ville."],
        explain: "« Là-dessus, je vous rejoins entièrement » : nilai kebun atap « plus pédagogique qu'alimentaire ».",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oLong(
    3,
    "Mesdames et messieurs, en France, depuis la fin des années soixante-dix, nous sommes tous présumés donneurs d'organes. Autrement dit, la loi considère que toute personne décédée accepte le prélèvement de ses organes, sauf si elle s'y est opposée de son vivant, notamment en s'inscrivant sur un registre national des refus. Sur le papier, le système devrait donc fournir tous les greffons nécessaires. Or, des milliers de patients restent chaque année sur liste d'attente, et plusieurs centaines meurent faute d'avoir reçu un organe à temps. Comment expliquer ce paradoxe ? Il faut d'abord rappeler que seule une petite minorité de décès permet un prélèvement, dans des conditions médicales très particulières. Mais il existe une seconde raison, plus surprenante. Dans environ un cas sur trois, le prélèvement n'a pas lieu parce que les proches s'y opposent. Juridiquement, les médecins ne sont pas obligés de leur demander leur accord. Dans les faits, ils ne prélèvent presque jamais contre la volonté d'une famille en deuil, et je crois qu'ils ont raison. Le problème, c'est que bien souvent, ces familles ignorent ce que le défunt aurait souhaité. Dans le doute, elles refusent. Ma conclusion sera donc simple. La loi a fait sa part. Ce qui manque, c'est une conversation. Dites à vos proches ce que vous voulez. C'est cette parole, et non un article de loi, qui permettra de sauver des vies.",
    [
      {
        q: "Que signifie le principe du consentement présumé ?",
        opts: ["Toute personne est considérée comme donneuse, sauf si elle a exprimé son refus.", "Seules les personnes inscrites sur un registre peuvent donner leurs organes.", "Les familles doivent signer une autorisation avant tout prélèvement."],
        explain: "Setiap orang dianggap setuju « sauf si elle s'y est opposée de son vivant ». Registernya adalah daftar penolakan, bukan daftar donor.",
      },
      {
        q: "Pourquoi le prélèvement n'a-t-il pas lieu dans environ un cas sur trois ?",
        opts: ["Les proches s'y opposent, souvent faute de connaître la volonté du défunt.", "La loi oblige les médecins à obtenir l'accord écrit de la famille.", "Les conditions médicales ne permettent pas le prélèvement."],
        explain: "Keluarga menolak karena « ignorent ce que le défunt aurait souhaité ». Kondisi medis adalah alasan lain yang disebut terpisah, dan hukum tidak mewajibkan izin keluarga.",
      },
      {
        q: "Que pense le conférencier de l'attitude des médecins face aux familles ?",
        opts: ["Il approuve qu'ils respectent le refus des proches.", "Il souhaite qu'ils prélèvent même contre l'avis des familles.", "Il leur reproche de ne pas informer les familles."],
        explain: "Dokter hampir tidak pernah mengambil organ bertentangan dengan keluarga, « et je crois qu'ils ont raison ». Solusinya adalah percakapan dalam keluarga, bukan memaksa.",
      },
    ],
  ),
];

// ================================================================
// Compréhension des écrits
// ================================================================

const informatif: Question[] = [
  // Dasar
  ...eInf(
    1,
    "Des mini-forêts en pleine ville\nSur un ancien parking de Toulouse, à peine plus grand qu'un terrain de tennis, poussent désormais près de six cents arbres. Il s'agit d'une « micro-forêt » plantée selon la méthode du botaniste japonais Akira Miyawaki. Le principe consiste à planter très serré, trois arbres par mètre carré, une trentaine d'espèces locales différentes. Les jeunes plants entrent alors en concurrence pour la lumière et grandissent beaucoup plus vite que dans une plantation classique. Au bout de trois ans, la forêt n'a plus besoin d'aucun entretien.\nSi ses défenseurs vantent ses bienfaits pour la biodiversité et la fraîcheur des quartiers, certains scientifiques appellent à la prudence : faute de recul suffisant, on ignore encore combien de ces arbres survivront à long terme.",
    [
      {
        q: "Pourquoi les arbres grandissent-ils plus vite dans une micro-forêt ?",
        opts: ["Ils se font concurrence pour accéder à la lumière.", "Ils sont arrosés tous les jours pendant trois ans.", "Ce sont des espèces importées du Japon."],
        explain: "« Les jeunes plants entrent alors en concurrence pour la lumière et grandissent beaucoup plus vite. » Spesiesnya justru lokal; hanya metodenya dari Jepang.",
      },
      {
        q: "Quelle réserve certains scientifiques expriment-ils ?",
        opts: ["On ne sait pas encore si les arbres survivront longtemps.", "Ces forêts nuisent à la biodiversité locale.", "Elles demandent trop d'entretien."],
        explain: "« Faute de recul suffisant, on ignore encore combien de ces arbres survivront à long terme. » Setelah tiga tahun hutan ini tidak perlu dirawat lagi.",
      },
    ],
  ),
  ...eInf(
    1,
    "Le retour des trains de nuit\nPresque abandonnés en France au cours des années 2010, les trains de nuit font leur retour. Depuis 2021, plusieurs lignes ont été rouvertes, comme Paris–Nice ou Paris–Tarbes. Ce renouveau s'explique en partie par la préoccupation écologique : un trajet en train émet beaucoup moins de CO2 qu'un vol équivalent. Mais les voyageurs mettent aussi en avant un argument pratique, celui de gagner une nuit d'hôtel et d'arriver en centre-ville dès le matin.\nLe succès reste toutefois fragile. Les voitures, souvent anciennes, sont régulièrement critiquées pour leur manque de confort, et les retards sont fréquents, car les travaux sur les voies ont généralement lieu la nuit.",
    [
      {
        q: "Quel avantage pratique les voyageurs mettent-ils en avant ?",
        opts: ["Économiser une nuit d'hôtel et arriver tôt en centre-ville", "Payer moins cher qu'en avion", "Voyager dans des voitures modernes"],
        explain: "« Gagner une nuit d'hôtel et d'arriver en centre-ville dès le matin. » Gerbongnya justru tua (« souvent anciennes »); harga tidak dibandingkan.",
      },
      {
        q: "Pourquoi les trains de nuit sont-ils souvent en retard ?",
        opts: ["Les travaux sur les voies ont lieu la nuit.", "Les voitures sont trop anciennes pour rouler vite.", "Il y a trop de voyageurs."],
        explain: "« Les retards sont fréquents, car les travaux sur les voies ont généralement lieu la nuit. » Gerbong tua dikritik soal kenyamanan, bukan keterlambatan.",
      },
    ],
  ),
  // Menengah
  ...eInf(
    2,
    "Les tiers-lieux redonnent vie aux villages\nÀ Villeneuve-sur-Arnon, petit bourg de 900 habitants dans le centre de la France, l'ancienne gare était fermée depuis vingt ans. Elle accueille aujourd'hui un espace de travail partagé, un atelier de réparation de vélos, une épicerie de produits locaux et une salle où se tiennent des concerts le week-end. Comme elle, plus de trois mille structures de ce type, appelées « tiers-lieux », ont vu le jour en France, dont près de la moitié en dehors des grandes villes.\nLe terme désigne des lieux qui ne sont ni le domicile ni le bureau habituel, mais un « troisième lieu » où l'on vient travailler, apprendre ou simplement se retrouver. Leur essor doit beaucoup à la généralisation du télétravail : de nombreux salariés installés à la campagne cherchent un endroit où travailler sans rester isolés chez eux. Les pouvoirs publics ont accompagné le mouvement en finançant plusieurs centaines de projets.\nPour les élus locaux, l'enjeu dépasse largement le travail. « Quand le dernier café a fermé, il n'y avait plus aucun endroit où les gens se croisaient, raconte la maire. Le tiers-lieu a recréé ce lien. » Les anciens y côtoient les nouveaux arrivants, et des jeunes du village y ont trouvé leur premier emploi.\nReste la question de la pérennité. Une fois les subventions de départ épuisées, beaucoup de tiers-lieux peinent à équilibrer leurs comptes. La location des postes de travail, souvent bon marché, ne suffit pas à couvrir les salaires des animateurs, sans lesquels le lieu perd rapidement de sa vitalité.",
    [
      {
        q: "Qu'est-ce qu'un tiers-lieu ?",
        opts: ["Un lieu de travail et de rencontre distinct du domicile et du bureau habituel", "Un bureau loué par une grande entreprise pour ses salariés", "Un logement partagé réservé aux télétravailleurs"],
        explain: "Tempat yang « ni le domicile ni le bureau habituel », tempat orang bekerja, belajar, atau sekadar bertemu.",
      },
      {
        q: "Quel facteur a surtout favorisé le développement des tiers-lieux ?",
        opts: ["La généralisation du télétravail", "La fermeture des petites gares", "La hausse des loyers dans les grandes villes"],
        explain: "« Leur essor doit beaucoup à la généralisation du télétravail. » Stasiun hanya contoh bangunan yang dipakai ulang.",
      },
      {
        q: "Selon la maire, quel est le principal apport du tiers-lieu ?",
        opts: ["Il a recréé un lieu où les habitants se rencontrent.", "Il a permis de rouvrir la gare aux trains.", "Il a attiré de grandes entreprises au village."],
        explain: "« Le tiers-lieu a recréé ce lien » setelah kafe terakhir tutup. Stasiun tidak dibuka lagi untuk kereta.",
      },
      {
        q: "Quelle difficulté menace de nombreux tiers-lieux ?",
        opts: ["Leurs recettes ne suffisent pas à payer les animateurs une fois les aides terminées.", "Ils n'attirent pas assez d'habitants.", "Les élus refusent de les financer."],
        explain: "Setelah subsidi awal habis, sewa meja kerja yang murah « ne suffit pas à couvrir les salaires des animateurs ».",
      },
    ],
  ),
  // Mahir
  ...eInf(
    3,
    "Le numérique, une pollution invisible\nOn a longtemps présenté le numérique comme une solution « immatérielle » aux problèmes environnementaux : moins de papier, moins de déplacements, moins de gaspillage. Cette vision est aujourd'hui sérieusement remise en cause. Selon les estimations les plus couramment citées, le secteur représenterait entre 3 et 4 % des émissions mondiales de gaz à effet de serre, soit davantage que le transport aérien civil, et cette part progresse rapidement.\nContrairement à une idée reçue, ce ne sont pas d'abord les centres de données ni l'envoi de courriels qui pèsent le plus lourd dans ce bilan. En France, près de 80 % de l'empreinte carbone du numérique provient de la fabrication des équipements : smartphones, ordinateurs, téléviseurs. L'extraction des métaux, leur transformation et l'assemblage des appareils, souvent réalisés à l'autre bout du monde, sont extrêmement gourmands en énergie et en eau. Dès lors, le geste le plus efficace n'est pas tant de supprimer ses vieux messages que de conserver plus longtemps ses appareils.\nLes pouvoirs publics ont commencé à en tirer les conséquences. Depuis 2021, un indice de réparabilité, affiché sur certains produits, informe les consommateurs de la facilité avec laquelle un appareil peut être réparé. Les fabricants sont par ailleurs tenus de fournir des pièces détachées pendant plusieurs années.\nCes mesures se heurtent néanmoins à de puissants obstacles. Les mises à jour logicielles rendent parfois obsolètes des appareils en parfait état de marche, et le marketing incite à renouveler son téléphone tous les deux ou trois ans. Pour beaucoup de spécialistes, la sobriété numérique ne pourra donc reposer sur la seule bonne volonté des consommateurs : elle suppose une transformation profonde du modèle économique du secteur.",
    [
      {
        q: "Quelle idée l'auteur remet-il en cause au début du texte ?",
        opts: ["Le numérique serait une solution sans impact matériel sur l'environnement.", "Les centres de données consommeraient trop d'énergie.", "Le papier polluerait davantage que les écrans."],
        explain: "Pandangan bahwa digital itu « immatérielle » kini « sérieusement remise en cause ». Pusat data disebut kemudian sebagai bukan penyumbang terbesar.",
      },
      {
        q: "D'où provient l'essentiel de l'empreinte carbone du numérique en France ?",
        opts: ["De la fabrication des appareils", "Des centres de données", "De l'envoi de courriels"],
        explain: "« Près de 80 % de l'empreinte carbone du numérique provient de la fabrication des équipements. »",
      },
      {
        q: "Dans le deuxième paragraphe, « Dès lors » a le sens de…",
        opts: ["par conséquent", "pourtant", "autrefois"],
        explain: "« Dès lors » menandai akibat: karena emisi terbesar dari pembuatan perangkat, maka langkah terbaik adalah memakainya lebih lama.",
      },
      {
        q: "Quelle est la conclusion des spécialistes cités ?",
        opts: ["La sobriété numérique exige de changer le modèle économique du secteur.", "La bonne volonté des consommateurs suffira à réduire l'impact du numérique.", "L'indice de réparabilité a déjà résolu le problème."],
        explain: "Ia « ne pourra donc reposer sur la seule bonne volonté des consommateurs » dan menuntut « une transformation profonde du modèle économique ».",
      },
    ],
  ),
  // Tambahan · Dasar
  ...eInf(
    1,
    "Un mentor pour trouver sa voie\nTrouver un stage ou un premier emploi n'est pas seulement une question de diplôme. C'est aussi une question de réseau, et tous les jeunes n'en disposent pas. Partant de ce constat, plusieurs associations mettent en relation des lycéens et des étudiants avec des professionnels bénévoles, qui les accompagnent pendant une année. Au programme : une rencontre par mois, des conseils pour rédiger un CV, la préparation d'entretiens, parfois une visite sur le lieu de travail du mentor.\nLes résultats sont encourageants. Selon une association, huit jeunes accompagnés sur dix trouvent un stage ou un emploi dans les six mois. Les mentors, eux, disent apprendre beaucoup : « Ces jeunes m'obligent à expliquer mon métier autrement et à regarder mon entreprise avec un œil neuf », confie l'un d'eux. Le principal défi reste de recruter assez de bénévoles, car la demande des jeunes dépasse largement l'offre.",
    [
      {
        q: "À quel problème ces associations veulent-elles répondre ?",
        opts: ["Tous les jeunes n'ont pas de réseau professionnel.", "Les jeunes ne font pas assez d'études.", "Les entreprises ne proposent plus de stages."],
        explain: "Mencari kerja juga « une question de réseau, et tous les jeunes n'en disposent pas ». Kurangnya studi atau lowongan magang tidak disebut.",
      },
      {
        q: "Quelle difficulté les associations rencontrent-elles ?",
        opts: ["Elles manquent de mentors bénévoles.", "Les jeunes accompagnés trouvent rarement un emploi.", "Les mentors jugent l'expérience inutile."],
        explain: "« Le principal défi reste de recruter assez de bénévoles. » Delapan dari sepuluh anak muda justru mendapat pekerjaan atau magang.",
      },
    ],
  ),
  ...eInf(
    1,
    "Des plages sans tabac\nDe plus en plus de communes du littoral interdisent de fumer sur leurs plages pendant l'été. Des panneaux indiquent les zones concernées, et les contrevenants s'exposent à une amende. L'objectif est double. Il s'agit d'abord de protéger les baigneurs, en particulier les enfants, de la fumée. Mais l'argument environnemental pèse tout autant : les mégots abandonnés dans le sable figurent parmi les déchets les plus fréquents sur les plages, et un seul mégot peut polluer plusieurs centaines de litres d'eau en libérant des substances toxiques.\nLes fumeurs ne sont pas tous convaincus, et certains dénoncent une mesure excessive en plein air. Pour l'instant pourtant, les contrôles restent rares : les mairies comptent surtout sur la pression des autres vacanciers pour faire respecter la règle.",
    [
      {
        q: "Quel argument environnemental l'article avance-t-il ?",
        opts: ["Les mégots polluent le sable et l'eau.", "La fumée abîme la végétation des dunes.", "Les fumeurs allument des feux sur la plage."],
        explain: "Puntung rokok termasuk sampah paling umum di pantai, dan satu puntung « peut polluer plusieurs centaines de litres d'eau ».",
      },
      {
        q: "Comment l'interdiction est-elle surtout appliquée ?",
        opts: ["Grâce à la pression des autres vacanciers plutôt qu'à des contrôles", "Grâce à des contrôles quotidiens de la police municipale", "Grâce à l'interdiction de vendre des cigarettes près des plages"],
        explain: "« Les contrôles restent rares : les mairies comptent surtout sur la pression des autres vacanciers. »",
      },
    ],
  ),
  // Tambahan · Menengah
  ...eInf(
    2,
    "Les épluchures ne vont plus à la poubelle\nDepuis le 1er janvier 2024, toutes les collectivités françaises doivent proposer à leurs habitants une solution pour trier leurs biodéchets, c'est-à-dire les restes alimentaires et les déchets verts. Ces déchets représentent près d'un tiers du contenu de nos poubelles ordinaires. Jusqu'ici, ils étaient le plus souvent incinérés ou enfouis, alors qu'ils peuvent être transformés en compost ou en biogaz.\nPour appliquer cette obligation, les communes disposent d'une grande liberté. Certaines distribuent des composteurs individuels aux habitants qui possèdent un jardin. D'autres installent des composteurs collectifs au pied des immeubles, gérés par des habitants volontaires. Les grandes villes, enfin, mettent en place des bacs spécifiques ramassés par camion, comme pour le verre ou le papier.\nSur le terrain, la mise en œuvre reste inégale. Plusieurs mois après l'entrée en vigueur de l'obligation, une partie des Français déclaraient n'avoir reçu aucune information de leur commune. Certaines collectivités invoquent le coût de la collecte, d'autres la difficulté à convaincre les habitants de changer leurs habitudes.\nLes expériences les plus réussies ont pourtant un point commun : un accompagnement de proximité. Là où des « guides composteurs » viennent expliquer les gestes, répondre aux questions et rassurer sur les odeurs, la participation progresse nettement. Preuve que le tri ne dépend pas seulement de l'équipement, mais aussi de la confiance.",
    [
      {
        q: "Que doivent faire les collectivités depuis 2024 ?",
        opts: ["Proposer aux habitants une solution pour trier leurs biodéchets", "Interdire les déchets verts dans les jardins privés", "Installer un composteur dans chaque logement"],
        explain: "Semua pemerintah daerah « doivent proposer à leurs habitants une solution pour trier leurs biodéchets ». Bentuknya bebas, tidak harus komposter di tiap rumah.",
      },
      {
        q: "Que montre le deuxième paragraphe ?",
        opts: ["Les communes choisissent librement la manière d'appliquer l'obligation.", "Toutes les communes ont adopté la même solution.", "Seules les grandes villes sont concernées par l'obligation."],
        explain: "« Les communes disposent d'une grande liberté » : komposter pribadi, komposter bersama, atau tempat sampah khusus.",
      },
      {
        q: "Quelles difficultés certaines collectivités mettent-elles en avant ?",
        opts: ["Le coût de la collecte et les habitudes des habitants", "Le manque de place dans les jardins", "L'opposition des agriculteurs au compost"],
        explain: "« Certaines collectivités invoquent le coût de la collecte, d'autres la difficulté à convaincre les habitants. »",
      },
      {
        q: "Selon l'article, qu'est-ce qui favorise le plus la participation ?",
        opts: ["Un accompagnement des habitants sur le terrain", "La distribution de bacs plus grands", "Des amendes pour ceux qui ne trient pas"],
        explain: "Di tempat yang ada « guides composteurs », partisipasi « progresse nettement » ; kuncinya kepercayaan, bukan hanya peralatan.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...eInf(
    3,
    "La fin de l'argent liquide ?\nPaiement sans contact, smartphone, virement instantané : en quelques années, les espèces ont perdu du terrain dans la plupart des pays européens. En France, elles restent très utilisées pour les petits achats chez les commerçants, mais leur part ne cesse de reculer, et de nombreux jeunes déclarent ne presque jamais avoir de billets sur eux. Dans le même temps, des milliers de distributeurs automatiques ont disparu, en particulier dans les communes rurales, où les banques jugent leur entretien trop coûteux.\nCette évolution est souvent présentée comme un progrès naturel : le paiement électronique est rapide, il évite de transporter de l'argent et facilite la lutte contre la fraude fiscale. Certains pays du nord de l'Europe se sont d'ailleurs longtemps fixé l'objectif d'une société presque sans espèces.\nCe mouvement n'est pourtant pas sans risques, et certains de ces pays ont récemment nuancé leur position. Une partie de la population, notamment les personnes âgées ou en situation de précarité, maîtrise mal les outils numériques ou ne dispose pas de compte bancaire. Pour elles, l'argent liquide reste le seul moyen de payer, mais aussi de contrôler un budget serré : il est plus facile de savoir ce qui reste dans un porte-monnaie que sur une application. À cela s'ajoute une vulnérabilité collective. Une panne géante ou une cyberattaque pourrait paralyser l'ensemble des paiements d'un pays.\nC'est pourquoi la Banque centrale européenne défend le maintien des espèces aux côtés de l'euro numérique en préparation. Il ne s'agit pas de refuser l'innovation, mais de garantir que chacun conserve le choix de son moyen de paiement.",
    [
      {
        q: "Pourquoi l'argent liquide reste-t-il important pour certaines personnes précaires ?",
        opts: ["Il leur permet de payer et de mieux suivre un budget serré.", "Il leur permet d'échapper aux impôts.", "Il leur évite de se déplacer jusqu'aux distributeurs."],
        explain: "Uang tunai adalah satu-satunya cara membayar bagi mereka dan membantu « contrôler un budget serré ». Mesin ATM justru makin sedikit, jadi opsi tentang distributeurs keliru.",
      },
      {
        q: "Quelle « vulnérabilité collective » l'auteur évoque-t-il ?",
        opts: ["Une panne ou une cyberattaque pourrait bloquer tous les paiements.", "Les fraudeurs préfèrent le paiement électronique.", "Les banques pourraient refuser les billets."],
        explain: "« Une panne géante ou une cyberattaque pourrait paralyser l'ensemble des paiements d'un pays. » Pembayaran elektronik justru disebut membantu melawan penipuan pajak.",
      },
      {
        q: "Quelle position le texte défend-il en conclusion ?",
        opts: ["Garantir le libre choix du moyen de paiement plutôt que supprimer les espèces", "Renoncer au projet d'euro numérique", "Accélérer la disparition des espèces"],
        explain: "« Il ne s'agit pas de refuser l'innovation, mais de garantir que chacun conserve le choix » : uang tunai dipertahankan berdampingan dengan euro digital.",
      },
    ],
  ),
];

const argumentatif: Question[] = [
  // Dasar
  ...eArg(
    1,
    "Laissons les enfants s'ennuyer\nLundi, judo ; mardi, conservatoire ; mercredi, anglais et natation ; samedi, théâtre. L'agenda de nombreux enfants ressemble aujourd'hui à celui d'un ministre. Les parents, animés des meilleures intentions, veulent leur offrir toutes les chances. Je crois pourtant que nous leur volons quelque chose d'essentiel : le temps de ne rien faire.\nL'ennui n'est pas un vide à combler à tout prix. C'est dans ces moments sans programme que l'enfant invente des jeux, construit des cabanes, lit par plaisir ou rêve tout simplement. Bien des psychologues le rappellent : la créativité naît souvent de l'ennui.\nJe ne plaide pas pour la suppression des activités. Mais une ou deux par semaine suffisent, à condition que l'enfant les ait choisies. Le reste du temps, osons lui laisser des après-midi vides.\nClaire Fontaine, enseignante",
    [
      {
        q: "Que reproche l'auteure à de nombreux parents ?",
        opts: ["Ils remplissent trop l'emploi du temps de leurs enfants.", "Ils ne s'intéressent pas aux loisirs de leurs enfants.", "Ils empêchent leurs enfants de faire du sport."],
        explain: "Jadwal anak « ressemble à celui d'un ministre » : terlalu penuh, walau niat orang tua baik.",
      },
      {
        q: "Que propose-t-elle ?",
        opts: ["Limiter les activités à une ou deux, choisies par l'enfant", "Supprimer toutes les activités extrascolaires", "Remplacer les activités par des devoirs"],
        explain: "« Je ne plaide pas pour la suppression… une ou deux par semaine suffisent, à condition que l'enfant les ait choisies. »",
      },
    ],
  ),
  ...eArg(
    1,
    "Pour des cours de cuisine au collège\nOn apprend au collège à résoudre des équations et à analyser des poèmes. Rien de plus légitime. Mais combien d'élèves en sortent sans savoir préparer un repas simple ? Il est temps de faire entrer la cuisine dans les programmes, au même titre que la musique ou le sport.\nL'enjeu est d'abord sanitaire. Les jeunes qui ne savent pas cuisiner se tournent plus volontiers vers les plats préparés, souvent trop salés et trop gras. Apprendre à cuisiner, c'est apprendre à choisir ce que l'on mange.\nL'enjeu est aussi pédagogique : peser, mesurer, suivre une recette, c'est faire des mathématiques et lire sans s'en rendre compte. Certes, équiper les établissements de cuisines a un coût. Mais il sera toujours inférieur à celui des maladies liées à une mauvaise alimentation.\nAntoine Mercier, chef cuisinier",
    [
      {
        q: "Quel argument pédagogique l'auteur avance-t-il ?",
        opts: ["Cuisiner permet de pratiquer les mathématiques et la lecture.", "Les élèves s'ennuient en cours de musique.", "Les collèges disposent déjà de cuisines équipées."],
        explain: "« Peser, mesurer, suivre une recette, c'est faire des mathématiques et lire sans s'en rendre compte. »",
      },
      {
        q: "Comment l'auteur répond-il à l'objection du coût ?",
        opts: ["Ce coût reste inférieur à celui des maladies liées à une mauvaise alimentation.", "Ce coût sera pris en charge par les parents.", "Ce coût est nul, car les collèges ont des cantines."],
        explain: "Pola konsesi « Certes…, mais… »: ia mengakui ada biaya, lalu membandingkannya dengan biaya penyakit akibat pola makan buruk.",
      },
    ],
  ),
  // Menengah
  ...eArg(
    2,
    "Cessons d'idolâtrer les classements universitaires\nChaque été, la publication des grands classements internationaux d'universités provoque le même rituel. On s'inquiète de la place des universités françaises, on compare, on se lamente. Les ministres promettent des réformes, et les établissements fusionnent pour grimper de quelques rangs. Il serait temps de s'interroger sur la valeur réelle de ces palmarès.\nCar que mesurent-ils au juste ? Pour l'essentiel, le nombre de publications dans quelques revues scientifiques anglophones et le nombre de prix Nobel parmi les anciens élèves ou les chercheurs. La qualité de l'enseignement, l'accompagnement des étudiants ou leur insertion professionnelle n'y entrent quasiment pas. Autrement dit, un futur étudiant n'y apprend presque rien sur ce qui l'attend concrètement dans les amphithéâtres.\nCes classements favorisent en outre mécaniquement les très grandes institutions. C'est d'ailleurs pour cette raison que plusieurs universités françaises se sont regroupées : non pour mieux former leurs étudiants, mais pour additionner leurs publications. On voit là tout le paradoxe d'un outil censé évaluer la qualité, et qui finit par dicter les stratégies.\nLoin de moi l'idée de nier l'utilité de toute évaluation. Les étudiants ont besoin de repères, et les universités doivent rendre des comptes. Mais plutôt que de courir après un rang, ne vaudrait-il pas mieux publier des indicateurs utiles aux étudiants, comme le taux de réussite ou le devenir des diplômés ?",
    [
      {
        q: "Selon l'auteur, que mesurent principalement ces classements ?",
        opts: ["La production scientifique et les prix prestigieux", "La qualité de l'enseignement", "L'insertion professionnelle des diplômés"],
        explain: "Jumlah publikasi dan peraih Nobel. Kualitas pengajaran dan karier lulusan « n'y entrent quasiment pas ».",
      },
      {
        q: "Pourquoi plusieurs universités françaises ont-elles fusionné, selon l'auteur ?",
        opts: ["Pour améliorer leur position dans les classements", "Pour mieux accompagner leurs étudiants", "Pour réduire leurs dépenses"],
        explain: "« Non pour mieux former leurs étudiants, mais pour additionner leurs publications » agar naik peringkat.",
      },
      {
        q: "Quel paradoxe l'auteur dénonce-t-il ?",
        opts: ["Un outil d'évaluation finit par orienter les décisions des universités.", "Les meilleures universités publient peu.", "Les étudiants ignorent l'existence des classements."],
        explain: "Alat yang « censé évaluer la qualité » justru « finit par dicter les stratégies » kampus.",
      },
      {
        q: "Quelle est la position de l'auteur sur l'évaluation des universités ?",
        opts: ["Il l'accepte, à condition d'utiliser des indicateurs utiles aux étudiants.", "Il souhaite supprimer toute forme d'évaluation.", "Il veut que la France crée son propre classement mondial."],
        explain: "« Loin de moi l'idée de nier l'utilité de toute évaluation » ; ia mengusulkan tingkat kelulusan dan nasib lulusan sebagai indikator.",
      },
    ],
  ),
  // Mahir
  ...eArg(
    3,
    "L'écologie, nouvel argument de vente\nIl ne se passe plus une semaine sans qu'une marque nous annonce sa conversion à l'écologie. Telle compagnie aérienne propose de « compenser » nos vols en plantant des arbres ; tel fabricant de vêtements lance une collection « responsable » ; telle banque se découvre une vocation verte. On pourrait s'en réjouir. On aurait tort de s'en contenter.\nCar la plupart de ces engagements relèvent davantage de la communication que de la transformation. Une collection « responsable » qui représente 2 % de la production d'une enseigne n'empêche pas les 98 % restants d'être fabriqués dans les conditions habituelles. Quant à la compensation carbone, elle repose sur un raisonnement pour le moins fragile : un arbre planté aujourd'hui mettra des décennies à absorber le CO2 émis demain, à supposer qu'il ne brûle pas d'ici là.\nLe plus préoccupant n'est pas tant le mensonge que l'effet anesthésiant de ces discours. En nous persuadant qu'il suffit de choisir le bon produit, ils nous dispensent de nous interroger sur l'essentiel : la quantité de ce que nous consommons. Le consommateur rassuré achète l'esprit tranquille, et rien ne change.\nFaut-il pour autant jeter le discrédit sur toute initiative d'entreprise ? Évidemment pas. Certaines transforment réellement leurs pratiques, et il serait absurde de les décourager. Encore faut-il pouvoir les distinguer des autres. C'est là que le législateur a un rôle à jouer, en imposant des critères précis et vérifiables pour toute allégation environnementale. Tant que chacun pourra se dire « vert » sans avoir à le prouver, le mot ne voudra plus rien dire.",
    [
      {
        q: "Que signifie la phrase « On aurait tort de s'en contenter » ?",
        opts: ["Ces annonces ne suffisent pas et méritent d'être examinées de près.", "Il faut refuser toute annonce écologique des marques.", "Les marques ont tort de s'engager pour l'écologie."],
        explain: "« Se contenter de » = merasa cukup dengan. Penulis tidak menolak semuanya (lihat paragraf terakhir), tetapi mengajak bersikap kritis.",
      },
      {
        q: "Pourquoi l'auteur juge-t-il la compensation carbone fragile ?",
        opts: ["Les arbres mettent des décennies à absorber le CO2 et peuvent disparaître avant.", "Les compagnies aériennes ne plantent jamais d'arbres.", "Les arbres plantés émettent eux-mêmes du CO2."],
        explain: "Pohon « mettra des décennies à absorber le CO2… à supposer qu'il ne brûle pas d'ici là ».",
      },
      {
        q: "Selon l'auteur, quel est l'effet le plus préoccupant de ces discours ?",
        opts: ["Ils empêchent de remettre en question la quantité consommée.", "Ils font augmenter le prix des produits écologiques.", "Ils découragent les entreprises réellement engagées."],
        explain: "« L'effet anesthésiant » : kita tidak lagi mempertanyakan « la quantité de ce que nous consommons ».",
      },
      {
        q: "Quelle solution l'auteur propose-t-il ?",
        opts: ["Imposer par la loi des critères vérifiables pour les allégations écologiques", "Interdire la publicité des entreprises polluantes", "Boycotter toutes les marques qui se disent vertes"],
        explain: "« Le législateur a un rôle à jouer, en imposant des critères précis et vérifiables. » Ia menolak mendiskreditkan semua perusahaan.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...eArg(
    1,
    "Ouvrons grand les portes des musées\nDans de nombreux musées français, l'entrée coûte entre quinze et vingt euros. Pour une famille de quatre personnes, une visite devient vite une dépense importante. Je propose que les musées publics deviennent gratuits pour tous, comme c'est déjà le cas au Royaume-Uni pour les grandes collections nationales.\nOn m'objectera que la gratuité a un coût. C'est vrai, mais ces musées sont déjà largement financés par l'argent public : nous les payons donc deux fois, par nos impôts puis par notre billet. Surtout, la gratuité change le rapport au musée. On peut y entrer vingt minutes pour voir un seul tableau, revenir la semaine suivante, y emmener un ami. Le musée cesse alors d'être une sortie exceptionnelle pour devenir un lieu familier.\nLéa Martin, médiatrice culturelle",
    [
      {
        q: "Comment l'auteure répond-elle à l'objection du coût ?",
        opts: ["Les citoyens financent déjà les musées par leurs impôts.", "Les boutiques des musées rapportent assez d'argent.", "Les touristes étrangers paieraient pour tout le monde."],
        explain: "Museum sudah dibiayai uang publik, jadi « nous les payons donc deux fois, par nos impôts puis par notre billet ».",
      },
      {
        q: "Selon elle, que changerait la gratuité ?",
        opts: ["On fréquenterait le musée plus souvent et plus simplement.", "Les musées accueilleraient moins de touristes.", "Les visites guidées deviendraient obligatoires."],
        explain: "Orang bisa mampir 20 menit, kembali minggu depan, mengajak teman: museum menjadi « un lieu familier ».",
      },
    ],
  ),
  ...eArg(
    1,
    "Laissons nos enfants aller seuls à l'école\nIl y a quarante ans, la plupart des enfants de dix ans allaient seuls à l'école. Aujourd'hui, ils sont une minorité. Les parents invoquent la circulation et les dangers de la rue. Je les comprends, mais je crois que nous nous trompons de risque.\nEn accompagnant nos enfants partout, nous les privons d'un apprentissage précieux : s'orienter, traverser une rue, prendre une décision seul, faire face à un petit imprévu. Ces compétences ne s'acquièrent pas du jour au lendemain, à quatorze ans, lorsqu'on leur accorde brusquement leur liberté.\nIl ne s'agit pas d'être imprudent. On peut commencer par un trajet court, le faire plusieurs fois ensemble, puis laisser l'enfant partir avec un camarade. Mais à force de vouloir les protéger de tout, nous risquons de les rendre moins capables de se protéger eux-mêmes.\nThomas Girard, père de trois enfants",
    [
      {
        q: "Selon l'auteur, quel risque les parents oublient-ils ?",
        opts: ["Leurs enfants n'apprennent pas à se débrouiller seuls.", "Leurs enfants font moins d'exercice physique.", "Leurs enfants arrivent en retard à l'école."],
        explain: "« Nous nous trompons de risque » : anak kehilangan kesempatan belajar mandiri (orientasi, menyeberang, mengambil keputusan).",
      },
      {
        q: "Que conseille-t-il aux parents ?",
        opts: ["Accorder l'autonomie peu à peu, en commençant par un trajet court", "Laisser les enfants totalement libres dès la maternelle", "Attendre que l'enfant ait quatorze ans"],
        explain: "Mulai dari rute pendek, dilakukan bersama beberapa kali, lalu anak berangkat dengan teman. Usia 14 tahun justru contoh kebebasan yang datang terlalu tiba-tiba.",
      },
    ],
  ),
  // Tambahan · Menengah
  ...eArg(
    2,
    "Faut-il encore apprendre à écrire à la main ?\nDans certains pays, l'écriture cursive a disparu des programmes scolaires, remplacée par l'apprentissage du clavier. Après tout, disent ses détracteurs, qui écrit encore des lettres ? Les adultes passent leurs journées devant un écran, et les élèves d'aujourd'hui seront les salariés de demain. Pourquoi consacrer des heures à un geste appelé à disparaître ?\nCet argument a l'apparence du bon sens. Il repose pourtant sur une confusion entre l'outil et ce qu'il permet d'apprendre. Écrire à la main n'est pas seulement une technique de communication. De nombreuses études suggèrent que le tracé des lettres aide les jeunes enfants à les reconnaître, et donc à apprendre à lire. D'autres travaux montrent que les étudiants qui prennent des notes à la main retiennent mieux le contenu d'un cours que ceux qui tapent sur un ordinateur : comme ils ne peuvent pas tout noter, ils sont obligés de reformuler, donc de comprendre.\nIl ne s'agit pas pour autant de refuser le numérique. Savoir taper vite et correctement est devenu indispensable, et l'école aurait tort de l'ignorer. Mais pourquoi faudrait-il choisir ? L'un n'exclut pas l'autre, à condition de ne pas sacrifier l'apprentissage le plus lent, et le plus fragile, au profit du plus pratique.\nOn perd rarement une compétence d'un seul coup. On la perd par petites économies de temps successives, jusqu'au jour où l'on découvre qu'on ne sait plus faire.",
    [
      {
        q: "Quel argument les adversaires de l'écriture manuscrite avancent-ils ?",
        opts: ["Ce geste serait inutile dans un monde où l'on écrit surtout sur écran.", "L'écriture cursive serait trop difficile pour les jeunes enfants.", "Les enseignants ne sauraient plus l'enseigner."],
        explain: "« Qui écrit encore des lettres ? » Orang dewasa bekerja di depan layar, jadi menulis tangan dianggap « un geste appelé à disparaître ».",
      },
      {
        q: "Selon l'auteur, pourquoi la prise de notes à la main est-elle efficace ?",
        opts: ["Elle oblige à reformuler, donc à comprendre.", "Elle permet de noter davantage d'informations.", "Elle est plus rapide que la saisie au clavier."],
        explain: "Karena tidak bisa mencatat semuanya, mahasiswa « sont obligés de reformuler, donc de comprendre ». Justru mereka mencatat lebih sedikit.",
      },
      {
        q: "Quelle est la position de l'auteur sur le clavier ?",
        opts: ["Il faut aussi l'enseigner, sans renoncer à l'écriture manuscrite.", "Il faut l'interdire à l'école primaire.", "Il doit remplacer peu à peu l'écriture à la main."],
        explain: "« L'un n'exclut pas l'autre » : mengetik penting, asal pembelajaran menulis tangan tidak dikorbankan.",
      },
      {
        q: "Que veut dire la dernière phrase du texte ?",
        opts: ["Une compétence disparaît peu à peu, à force de petits renoncements.", "Il faut gagner du temps pour acquérir plus de compétences.", "On ne perd jamais vraiment une compétence apprise."],
        explain: "Keterampilan hilang « par petites économies de temps successives » : sedikit demi sedikit, bukan sekaligus.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...eArg(
    3,
    "Reconstruire à l'identique, ou oser son époque ?\nChaque fois qu'un monument célèbre est détruit, par un incendie, une guerre ou une catastrophe naturelle, le même débat ressurgit. Faut-il le reconstruire tel qu'il était, pierre par pierre, ou profiter de l'occasion pour y inscrire la marque de notre temps ? L'émotion pousse presque toujours vers la première solution. On veut retrouver ce que l'on a perdu, comme si l'on pouvait effacer la blessure.\nJe comprends cette émotion, et je la partage. Mais il faut rappeler une évidence que l'on oublie volontiers : la plupart des monuments que nous admirons ne sont pas restés « tels qu'ils étaient ». Les cathédrales ont été modifiées, agrandies, restaurées au fil des siècles, souvent dans le style de l'époque de chaque intervention. Certaines flèches que l'on croit médiévales datent en réalité du XIXe siècle. Le « à l'identique » est donc parfois moins fidèle à l'histoire qu'il n'y paraît : il fige un instant arbitraire de la vie d'un édifice.\nFaut-il pour autant laisser les architectes contemporains libres de tout ? Certainement pas. Plus d'un projet « audacieux » proposé après un incendie relevait davantage du coup de communication que de la réflexion architecturale. L'audace n'est pas une vertu en soi.\nLa vraie question n'est peut-être pas de choisir entre copie et création, mais de savoir ce que nous voulons transmettre. Une reconstruction fidèle peut être un choix légitime, à condition qu'elle soit assumée comme un choix, et non présentée comme la seule façon possible de respecter le passé.",
    [
      {
        q: "Pourquoi l'auteur juge-t-il discutable la notion de reconstruction « à l'identique » ?",
        opts: ["Les monuments ont déjà été transformés à de nombreuses reprises au cours de leur histoire.", "Les techniques de construction anciennes ont été entièrement perdues.", "Une reconstruction à l'identique coûte beaucoup plus cher."],
        explain: "Katedral « modifiées, agrandies, restaurées au fil des siècles », jadi « à l'identique » hanya membekukan « un instant arbitraire ». Teknik dan biaya tidak dibahas.",
      },
      {
        q: "Que pense l'auteur de certains projets « audacieux » ?",
        opts: ["Ils visaient davantage à faire parler d'eux qu'à penser l'architecture.", "Ils étaient la meilleure façon d'honorer le passé.", "Ils restaient trop fidèles au monument d'origine."],
        explain: "Proyek itu « relevait davantage du coup de communication que de la réflexion architecturale » ; « L'audace n'est pas une vertu en soi. »",
      },
      {
        q: "Quelle est la conclusion de l'auteur ?",
        opts: ["Reconstruire à l'identique est légitime si c'est un choix assumé, et non une obligation.", "Il faut toujours préférer une architecture contemporaine.", "Il vaut mieux ne pas reconstruire les monuments détruits."],
        explain: "Rekonstruksi setia boleh « à condition qu'elle soit assumée comme un choix », bukan disajikan sebagai satu-satunya cara menghormati masa lalu. Ia juga menolak kebebasan total arsitek modern.",
      },
    ],
  ),
];

// ================================================================
// Production écrite
// ================================================================

const ARG_CHECK = [
  "Pengantar: konteks, masalah, dan posisimu dengan jelas.",
  "Dua atau tiga argumen dalam paragraf terpisah, masing-masing dengan contoh konkret.",
  "Penghubung logis bervariasi (en effet, par ailleurs, en revanche, par conséquent, néanmoins).",
  "Mengakui pendapat lawan lalu membantahnya (Certes…, mais… / On objectera que…).",
  "Kesimpulan yang menegaskan posisi.",
];

const LETTRE_CHECK = ["Format surat formal: sapaan (Madame, Monsieur…), objet atau tujuan di awal, formule de politesse lengkap di akhir.", "Register formal: vous, je me permets de…, je vous saurais gré de…"];

const ecrit: Question[] = [
  // Dasar
  write(
    1,
    "Sur le forum d'un journal régional, la question suivante fait débat : « Faut-il interdire la voiture dans les centres-villes ? » Vous rédigez une contribution dans laquelle vous donnez votre opinion de façon argumentée.",
    [...ARG_CHECK, "Format forum: salam pembuka, pengenalan diri singkat, tanda tangan.", "Contoh dari pengalaman sendiri di kota tempat tinggal."],
    "Bonjour à tous,\nJe découvre cette discussion et je souhaite apporter mon point de vue, car le sujet me concerne directement : j'habite depuis trois ans dans le centre de Lyon. À mon avis, il ne faut pas interdire totalement la voiture, mais il est indispensable de réduire fortement sa place en ville.\nTout d'abord, la circulation automobile pose un véritable problème de santé publique. Le bruit et la pollution de l'air provoquent des maladies respiratoires, en particulier chez les enfants et les personnes âgées. Depuis que ma rue est devenue piétonne, je dors la fenêtre ouverte, ce qui était impensable auparavant.\nEnsuite, libérer l'espace occupé par les voitures permet de rendre la ville plus agréable. À la place des places de stationnement, on peut créer des terrasses, des pistes cyclables ou planter des arbres. Les commerçants de mon quartier, qui craignaient de perdre des clients, constatent au contraire que les piétons s'arrêtent plus volontiers devant leurs vitrines.\nCertes, une interdiction totale serait injuste pour certaines personnes. Je pense aux personnes handicapées, aux artisans qui transportent du matériel ou aux habitants des zones rurales qui n'ont pas d'autre moyen de venir en ville. Il faudrait donc prévoir des exceptions et, surtout, développer des parkings relais à l'entrée des villes, reliés au centre par des transports en commun fréquents et bon marché.\nEn conclusion, je suis favorable à des centres-villes où la voiture devient l'exception plutôt que la règle, à condition que chacun dispose d'une alternative réelle. Interdire sans proposer de solution ne ferait que provoquer la colère des habitants.\nBonne journée à tous,\nNadia",
  ),
  write(
    1,
    "La bibliothèque de votre université ferme à 18 heures en semaine et reste fermée le week-end. Au nom d'une association d'étudiants, vous écrivez au président de l'université pour demander un élargissement des horaires, en justifiant votre demande et en proposant une solution réaliste.",
    [...ARG_CHECK, ...LETTRE_CHECK, "Usul konkret yang mempertimbangkan kendala pihak kampus (biaya, staf)."],
    "Monsieur le Président,\nÉtudiante en deuxième année de master de sciences politiques, je me permets de vous écrire au nom de l'association des étudiants internationaux afin de vous demander d'élargir les horaires d'ouverture de la bibliothèque universitaire.\nActuellement, la bibliothèque ferme à dix-huit heures en semaine et reste fermée le week-end. Or, ces horaires ne correspondent plus aux besoins des étudiants. En effet, beaucoup d'entre nous exercent une activité salariée en journée pour financer leurs études et ne peuvent travailler à la bibliothèque qu'en soirée. Par ailleurs, de nombreux étudiants vivent dans des chambres exiguës ou en colocation, où il est difficile de se concentrer. Pour eux, la bibliothèque est le seul lieu de travail calme dont ils disposent.\nCette demande est d'autant plus urgente que la période des examens approche. L'an dernier, plusieurs camarades ont dû réviser dans des cafés bruyants, faute de place ailleurs. D'autres ont tout simplement renoncé à réviser dans de bonnes conditions, ce qui s'est ressenti sur leurs résultats.\nJe suis consciente qu'une ouverture plus large représente un coût, notamment en personnel. C'est pourquoi nous vous proposons une solution progressive : ouvrir la bibliothèque jusqu'à vingt-deux heures pendant les six semaines précédant les examens, puis évaluer la fréquentation. D'autres universités ont adopté ce système avec succès, en recrutant des étudiants comme moniteurs. Cela permettrait en outre d'offrir des emplois à temps partiel à ceux qui en ont besoin.\nNous restons bien entendu à votre disposition pour en discuter lors d'une prochaine réunion.\nDans l'attente de votre réponse, je vous prie d'agréer, Monsieur le Président, l'expression de ma haute considération.\nSiti Rahmawati\nPrésidente de l'association des étudiants internationaux",
  ),
  write(
    1,
    "Le magazine des étudiants de votre ville prépare un dossier sur la vie étudiante. Vous rédigez un article sur le sujet suivant : « Les petits boulots pendant les études : une chance ou un frein ? »",
    [...ARG_CHECK, "Judul artikel yang menarik.", "Struktur dua sisi (D'un côté… D'un autre côté…) lalu posisi pribadi."],
    "Petits boulots : apprendre à travailler sans sacrifier ses études\nServeur le week-end, baby-sitter le soir, livreur à vélo entre deux cours : près d'un étudiant sur deux exerce aujourd'hui une activité rémunérée pendant l'année universitaire. Faut-il y voir une expérience formatrice ou un obstacle à la réussite ? La réponse, me semble-t-il, dépend surtout du nombre d'heures travaillées.\nD'un côté, un petit boulot présente des avantages indéniables. Il apporte d'abord une certaine indépendance financière : on paie son loyer, on soulage ses parents, on apprend à gérer un budget. Il permet aussi d'acquérir des compétences que l'université n'enseigne pas, comme la ponctualité, le travail en équipe ou la relation avec la clientèle. Lorsque j'ai travaillé dans une librairie pendant ma première année, j'ai appris à conseiller des clients exigeants, une expérience que les recruteurs ont ensuite beaucoup appréciée.\nD'un autre côté, travailler trop nuit clairement aux études. Au-delà d'une quinzaine d'heures par semaine, les étudiants manquent davantage de cours, dorment moins et échouent plus souvent à leurs examens. Un ami, contraint de travailler presque à temps plein dans un supermarché, a dû redoubler sa deuxième année, alors qu'il était l'un des meilleurs de sa promotion.\nLe problème n'est donc pas le petit boulot en lui-même, mais la nécessité dans laquelle se trouvent certains étudiants. Pour que le travail reste un choix et non une contrainte, il faudrait augmenter les bourses et développer les emplois sur le campus, dont les horaires sont adaptés au rythme des cours.\nEn somme, un petit boulot peut être une vraie chance, à condition qu'il reste… petit.",
  ),
  // Menengah
  write(
    2,
    "Vous travaillez dans l'entreprise qui a diffusé cette note. Vous écrivez à la directrice des ressources humaines pour exprimer vos inquiétudes, au nom de votre service, et proposer un aménagement du projet.",
    [...ARG_CHECK, ...LETTRE_CHECK, "Merujuk ke dokumen (J'ai pris connaissance de la note…).", "Ketidaksetujuan yang halus dengan subjonctif (Il est à craindre que…, le fait que… soit…)."],
    "Madame la Directrice des ressources humaines,\nJ'ai pris connaissance de la note annonçant la suppression des bureaux individuels et la mise en place du « flex office » à partir du 1er septembre. Comptable dans l'entreprise depuis huit ans, je souhaite vous faire part, au nom de plusieurs collègues du service financier, de nos inquiétudes face à ce projet.\nNous comprenons parfaitement que l'entreprise cherche à réduire le coût de ses locaux, d'autant que de nombreux postes restent inoccupés les jours de télétravail. Néanmoins, la solution retenue nous paraît mal adaptée à certains métiers.\nEn premier lieu, notre travail exige une concentration constante. Dans un espace ouvert, les conversations téléphoniques et les allées et venues rendent difficile le traitement de dossiers complexes, où la moindre erreur peut avoir de lourdes conséquences. Par ailleurs, nous manipulons des documents confidentiels, notamment les salaires, qu'il serait imprudent de laisser à la vue de tous.\nEn second lieu, le fait que le nombre de postes soit inférieur de 30 % à celui des salariés nous inquiète. Il est à craindre que certains jours, des collègues arrivés plus tard ne trouvent aucune place. Une telle situation risquerait de créer des tensions et de décourager la venue au bureau, alors même que les échanges en présentiel sont essentiels à la cohésion des équipes.\nC'est pourquoi nous nous permettons de vous soumettre une proposition. Ne pourrait-on pas conserver quelques bureaux fermés, réservables à la journée, pour les tâches qui exigent calme et confidentialité ? Un système de réservation en ligne garantirait en outre à chacun une place les jours où il vient travailler sur site.\nNous sommes convaincus qu'un dialogue permettrait de concilier les contraintes de l'entreprise et les besoins des salariés, et nous serions heureux d'en discuter avec vous.\nJe vous prie d'agréer, Madame la Directrice, l'expression de mes salutations distinguées.\nRina Wijaya",
    "Note de la direction\nDans le cadre du réaménagement de nos locaux, les bureaux individuels seront supprimés à partir du 1er septembre. Chaque salarié pourra s'installer librement sur l'un des postes de travail disponibles (« flex office »). Compte tenu du télétravail, le nombre de postes sera inférieur de 30 % à celui des salariés.",
  ),
  write(
    2,
    "Un magazine consacré à l'éducation lance un appel à contributions sur le thème : « L'école doit-elle apprendre aux élèves à s'informer ? » Vous rédigez un article argumenté.",
    [...ARG_CHECK, "Judul artikel.", "Menjawab keberatan secara konkret (On objectera que… L'argument est recevable, mais…).", "Kalimat penutup yang kuat."],
    "Apprendre à s'informer : une matière à part entière\nJamais l'information n'a été aussi accessible. En quelques secondes, un adolescent peut consulter des articles du monde entier, regarder des vidéos d'experts ou suivre l'actualité en direct. Pourtant, jamais il n'a été aussi difficile de distinguer le vrai du faux. Dans ce contexte, l'école doit-elle apprendre aux élèves à s'informer ? Je suis convaincu que oui, et qu'il s'agit même d'une priorité.\nPremièrement, les jeunes s'informent aujourd'hui principalement sur les réseaux sociaux, où les rumeurs circulent plus vite que les démentis. Pendant la crise sanitaire, par exemple, de fausses informations sur les vaccins ont été partagées des millions de fois. Or, savoir vérifier une source, identifier l'auteur d'un contenu ou repérer une photo truquée ne va pas de soi : cela s'apprend, comme la lecture ou le calcul.\nDeuxièmement, l'éducation aux médias est une condition de la démocratie. Un citoyen incapable d'évaluer les informations qu'il reçoit est facilement manipulable, que ce soit par des publicités déguisées ou par des discours politiques mensongers. Former des esprits critiques, c'est précisément l'une des missions fondamentales de l'école.\nOn objectera que les programmes sont déjà surchargés et que les enseignants manquent de temps. L'argument est recevable, mais il ne s'agit pas nécessairement de créer une nouvelle matière. L'analyse d'un article peut trouver sa place en cours de français, l'étude des statistiques trompeuses en mathématiques, et celle de la propagande en histoire. Encore faut-il que les enseignants soient formés à ces nouveaux enjeux.\nEn définitive, apprendre à s'informer n'est pas un luxe, mais une compétence vitale à l'ère numérique. Si l'école renonce à cette mission, ce sont les algorithmes qui éduqueront nos enfants à sa place.",
  ),
  write(
    2,
    "Sur le forum d'un site d'actualité, la question suivante fait débat : « Les influenceurs devraient-ils être soumis aux mêmes règles que les publicitaires ? » Vous rédigez une contribution argumentée.",
    [...ARG_CHECK, "Format forum dan pengenalan diri yang memberi kredibilitas.", "Contoh konkret produk atau situasi yang bermasalah."],
    "Bonjour,\nJe suis ce débat avec intérêt et je voudrais apporter ma contribution, car j'ai moi-même travaillé deux ans dans une agence de marketing qui collaborait avec des influenceurs. Ma réponse est claire : oui, ils doivent respecter les mêmes règles que les publicitaires, et même des règles plus strictes sur certains points.\nD'abord, parce que leur pouvoir de persuasion est considérable. Contrairement à une publicité classique, que tout le monde identifie comme telle, la recommandation d'un influenceur ressemble à un conseil d'ami. Ses abonnés, souvent très jeunes, lui font confiance et ne se rendent pas toujours compte qu'il est rémunéré. J'ai vu des contrats où la marque exigeait explicitement que le partenariat soit présenté de façon « naturelle », c'est-à-dire discrète.\nEnsuite, certains produits promus posent de véritables problèmes. Chirurgie esthétique, paris sportifs, placements financiers risqués : des milliers de personnes ont perdu de l'argent ou mis leur santé en danger après avoir suivi des recommandations en ligne. Il paraît donc logique d'interdire ou d'encadrer strictement la promotion de ces produits, qui est déjà très réglementée dans la publicité traditionnelle.\nCertains objecteront que les influenceurs sont des créateurs indépendants et qu'un encadrement trop strict menacerait leur liberté d'expression. Je ne partage pas cet avis. Personne n'empêche un influenceur de donner son opinion ; on exige seulement qu'il signale clairement les contenus pour lesquels il est payé. La France a d'ailleurs adopté une loi en ce sens en 2023, ce qui prouve qu'un tel encadrement est possible.\nEn définitive, la transparence ne nuit qu'à ceux qui trompent leur public. Les créateurs honnêtes, eux, ont tout à gagner à une profession mieux encadrée.\nAhmad",
  ),
  // Mahir
  write(
    3,
    "Vous avez lu cet extrait d'une chronique. Vous écrivez au rédacteur en chef du magazine pour réagir de façon argumentée et défendre l'apprentissage des langues étrangères.",
    [...ARG_CHECK, ...LETTRE_CHECK, "Merujuk ke kronik dengan discours rapporté (la chronique affirmant que… deviendrait…).", "Membantah perbandingan atau contoh yang dipakai lawan."],
    "Monsieur le Rédacteur en chef,\nFidèle lectrice de votre magazine, j'ai lu avec étonnement la chronique affirmant que l'apprentissage des langues étrangères deviendrait bientôt inutile grâce à la traduction automatique. Professeure de français en Indonésie depuis douze ans, je souhaiterais apporter un point de vue sensiblement différent.\nJe ne conteste pas les progrès spectaculaires des logiciels de traduction. Je les utilise moi-même pour comprendre rapidement un document technique, et il serait vain de nier leur utilité. Toutefois, comprendre le sens général d'un texte n'est pas communiquer.\nEn effet, une langue n'est pas un simple code que l'on pourrait convertir mot à mot. Elle véhicule une culture, des références, un humour, des sous-entendus qu'aucune machine ne restitue fidèlement. Lorsque mes élèves découvrent pourquoi certains Français vouvoient leurs beaux-parents ou ce que signifie « faire le pont », ils n'apprennent pas seulement des mots : ils apprennent à comprendre une autre manière de voir le monde.\nPar ailleurs, la comparaison avec le calcul mental me semble trompeuse. Personne ne noue d'amitié avec une calculatrice. Imagine-t-on un entretien d'embauche, une négociation commerciale ou une déclaration d'amour par l'intermédiaire d'un téléphone ? La confiance naît du contact direct, de l'effort que l'on fait pour parler la langue de l'autre.\nEnfin, de nombreuses études montrent que l'apprentissage d'une langue développe la mémoire, la concentration et la souplesse intellectuelle. Supprimer cet enseignement reviendrait à priver les élèves d'un exercice précieux, bien au-delà de son utilité pratique.\nPlutôt que d'opposer l'homme et la machine, l'école devrait apprendre aux élèves à utiliser intelligemment ces outils, sans renoncer à l'effort qu'exige l'apprentissage d'une langue. Car c'est précisément cet effort qui nous rend capables de comprendre l'autre.\nJe vous prie d'agréer, Monsieur le Rédacteur en chef, l'expression de mes salutations distinguées.\nKartika Sari",
    "« Avec les progrès fulgurants de la traduction automatique, apprendre une langue étrangère sera bientôt aussi inutile qu'apprendre à calculer de tête. L'école ferait mieux de consacrer ce temps à d'autres matières. »\n(extrait d'une chronique du magazine Futurs)",
  ),
  write(
    3,
    "Vous habitez une commune desservie par cette ligne. Vous rédigez une contribution à la consultation publique pour vous opposer au projet, en analysant ses causes et ses conséquences, et en proposant une autre solution.",
    [...ARG_CHECK, "Judul kontribusi dan register formal.", "Menganalisis sebab masalah, bukan hanya menolak (Si les voyageurs se font rares, c'est que…).", "Usul alternatif yang bisa diuji (expérimentation)."],
    "Contribution à la consultation publique sur l'avenir de la ligne Montclar–Saint-Florent\nHabitant de Montclar depuis quinze ans et usager quotidien de la ligne, je souhaite exprimer mon opposition au projet de fermeture et soumettre quelques propositions à la Région.\nJe ne méconnais pas les difficultés invoquées. Il est exact que les trains circulent parfois presque vides et que l'entretien des voies représente une charge importante pour la collectivité. Encore faudrait-il s'interroger sur les causes de cette faible fréquentation, plutôt que d'en conclure hâtivement qu'il faut fermer la ligne.\nSi les voyageurs se font rares, c'est d'abord parce que l'offre s'est dégradée. En cinq ans, le nombre de trains quotidiens est passé de sept à trois, et les horaires ne permettent plus d'arriver au lycée ou au travail à l'heure. Il n'est guère surprenant, dans ces conditions, que les habitants aient repris leur voiture. Réduire l'offre, constater la baisse de fréquentation, puis fermer : le scénario est malheureusement bien connu.\nEnsuite, le remplacement par des autocars ne constitue pas une solution équivalente. Sur une route de montagne sinueuse, le trajet durerait près d'une heure de plus, et deviendrait incertain en hiver, lorsque la neige rend la circulation difficile. Les personnes âgées et les lycéens, qui ne conduisent pas, seraient les premiers pénalisés.\nEnfin, la fermeture d'une ligne ferroviaire est une décision quasi irréversible. Une fois les voies démontées, aucun retour en arrière ne sera possible, alors même que la transition écologique imposera tôt ou tard de développer le train.\nJe propose donc que la Région teste pendant deux ans une offre renforcée, avec des horaires adaptés aux lycéens et aux salariés, ainsi qu'un tarif attractif pour les abonnés. Ce n'est qu'à l'issue de cette expérimentation qu'une décision éclairée pourra être prise.\nYusuf Pratama, Montclar",
    "CONSULTATION PUBLIQUE\nLa Région envisage de fermer la ligne ferroviaire Montclar–Saint-Florent, jugée peu fréquentée et coûteuse, et de la remplacer par des autocars à partir de l'an prochain. Les habitants, associations et usagers sont invités à déposer leur contribution sur le site de la Région avant le 15 mars.",
  ),
  write(
    3,
    "Un magazine économique organise un concours d'essais pour les jeunes. Vous traitez le sujet suivant : « La semaine de quatre jours au travail : progrès social ou fausse bonne idée ? »",
    [...ARG_CHECK, "Judul dan problématique di pengantar (Il convient donc de se demander…).", "Rencana tesis–nuansa–sintesis, bukan sekadar daftar pro dan kontra.", "Nominalisasi dan register formal (la réduction du temps de travail, la mise en place…)."],
    "La semaine de quatre jours, une révolution à manier avec prudence\nAprès les congés payés et les trente-cinq heures, la semaine de quatre jours serait-elle la prochaine grande conquête sociale ? Expérimentée au Royaume-Uni, en Espagne ou en Islande, elle séduit de nombreux salariés, mais suscite aussi le scepticisme de nombreux économistes. Il convient donc de se demander à quelles conditions elle constitue un véritable progrès.\nLes arguments en sa faveur sont nombreux. Les expériences menées montrent généralement que les salariés, plus reposés, sont aussi plus efficaces : les absences pour maladie diminuent, et la productivité se maintient, voire augmente. Disposer d'un troisième jour libre permet par ailleurs de mieux concilier vie professionnelle et vie familiale, de s'engager dans une association ou simplement de se reposer. Pour les entreprises, c'est enfin un argument de poids pour attirer des talents dans les secteurs où le recrutement est difficile.\nCe tableau mérite toutefois d'être nuancé. D'une part, la semaine de quatre jours n'est pas applicable à tous les métiers. Dans un hôpital, une école ou un commerce, les besoins ne diminuent pas parce que les salariés travaillent moins : il faudrait embaucher, ce qui représente un coût considérable. D'autre part, lorsque le temps de travail n'est pas réduit mais simplement concentré sur quatre jours, les journées s'allongent et la fatigue s'accumule. Le progrès promis risque alors de se transformer en surcharge.\nIl apparaît ainsi que la semaine de quatre jours n'est ni une solution miracle ni une illusion. Elle peut constituer un progrès réel, à condition qu'elle soit négociée secteur par secteur, qu'elle s'accompagne d'une véritable réorganisation du travail et qu'elle ne se résume pas à comprimer cinq jours en quatre.\nAu fond, la question qu'elle pose dépasse largement le calendrier : elle nous invite à repenser la place que nous voulons accorder au travail dans nos vies.",
  ),
];

// ================================================================
// Production orale
// ================================================================

const DEBAT_CHECK = [
  "Memperkenalkan dokumen dan merumuskan masalahnya (Ce document soulève la question de savoir si…).",
  "Mengumumkan posisi dan rencana (Je pense que… Je présenterai d'abord…, puis…).",
  "Dua atau tiga argumen dengan contoh konkret, termasuk dari negaramu.",
  "Kesimpulan yang menegaskan posisi.",
  "Siap membela pendapat saat penguji membantah (Je comprends votre objection, mais…).",
];

const oral: Question[] = [
  // Dasar
  speak(
    1,
    "Selon vous, comment encourager les gens à partager leur voiture ?",
    [...DEBAT_CHECK, "Menjelaskan mengapa masalah itu ada sebelum memberi solusi.", "Conditionnel untuk usulan (il faudrait…, les entreprises pourraient…)."],
    "Ce document évoque une prime de cent euros offerte aux automobilistes qui commencent à covoiturer pour aller au travail. Il soulève une question simple : comment convaincre les gens de partager leur voiture, alors que la grande majorité roule encore seule ? Je pense qu'une prime est une bonne idée, mais qu'elle ne suffit pas. Je vais d'abord expliquer pourquoi le covoiturage reste rare, puis proposer des solutions.\nD'abord, si les gens covoiturent peu, ce n'est pas seulement une question d'argent. C'est surtout une question de liberté. Quand on partage sa voiture, on dépend des horaires des autres. Mon frère, par exemple, a essayé le covoiturage avec un collègue, mais il a arrêté parce qu'il devait souvent l'attendre le soir.\nEnsuite, je crois qu'il faudrait rendre le covoiturage plus pratique. Des voies réservées aux voitures transportant plusieurs passagers permettraient d'arriver plus vite au travail. Les entreprises pourraient aussi garantir un retour en taxi en cas d'imprévu, pour que les salariés ne se sentent pas bloqués.\nEn conclusion, la prime est un premier pas utile, mais pour que les habitudes changent, il faut que le covoiturage devienne plus rapide et plus simple que de rouler seul.\nSi l'examinateur objecte que les gens tiennent trop à leur voiture, je répondrai que les habitudes changent quand l'alternative est vraiment avantageuse.",
    "Une prime pour covoiturer\nPour réduire les embouteillages et la pollution, l'État verse une prime de 100 € aux automobilistes qui commencent à covoiturer pour aller au travail. Pourtant, en France, plus de 80 % des trajets domicile-travail en voiture se font encore seul.",
  ),
  speak(
    1,
    "Êtes-vous favorable à l'uniforme scolaire ?",
    [...DEBAT_CHECK, "Membandingkan dengan pengalaman sekolah di Indonesia.", "Mengakui kritik dalam dokumen (Cela dit, je comprends…)."],
    "Ce document présente une expérience menée dans plusieurs communes françaises : le retour d'une tenue commune à l'école. La question est de savoir si l'uniforme permet vraiment de réduire les inégalités entre élèves. Pour ma part, j'y suis plutôt favorable, et je vais m'appuyer sur mon expérience personnelle.\nEn Indonésie, tous les élèves portent un uniforme, de l'école primaire jusqu'au lycée. Le premier avantage, à mon avis, c'est qu'on ne juge pas les autres sur leurs vêtements. Dans mon lycée, personne ne savait qui venait d'une famille riche ou modeste, du moins en classe. Les moqueries sur les marques, dont parle le document, existaient beaucoup moins.\nLe deuxième avantage est pratique. Le matin, on ne perd pas de temps à choisir sa tenue, et les parents n'ont pas besoin d'acheter beaucoup de vêtements à la mode.\nCela dit, je comprends les critiques. Un uniforme coûte cher à l'achat, surtout pour les familles nombreuses. Il faudrait donc que la commune l'offre ou en paie une partie. Et il est vrai que l'uniforme ne règle pas tout : les inégalités se voient aussi avec les téléphones ou les chaussures.\nEn conclusion, l'uniforme n'est pas une solution miracle, mais il peut créer un sentiment d'égalité et d'appartenance, à condition qu'il ne pèse pas sur le budget des familles.",
    "L'uniforme fait son retour\nPlusieurs communes françaises testent le port d'une tenue commune dans leurs écoles. Pour les partisans, l'uniforme réduirait les inégalités et les moqueries liées aux vêtements de marque. Pour ses opposants, il coûte cher aux familles et ne règle pas les vrais problèmes de l'école.",
  ),
  speak(
    1,
    "Selon vous, les jeux vidéo de compétition sont-ils un sport ?",
    [...DEBAT_CHECK, "Struktur dua sisi (D'un côté… De l'autre…).", "Perbandingan untuk memperkuat argumen (les échecs, le football)."],
    "Ce document parle de l'e-sport, c'est-à-dire des compétitions de jeux vidéo, et de la possibilité de l'intégrer aux Jeux olympiques. Le problème posé est le suivant : peut-on considérer les jeux vidéo comme un véritable sport ? Je pense que l'e-sport mérite d'être reconnu comme une discipline de compétition, mais pas forcément comme un sport olympique.\nD'un côté, les joueurs professionnels ont beaucoup de points communs avec les sportifs. Ils s'entraînent plusieurs heures par jour, ils ont des entraîneurs, et ils doivent être extrêmement rapides et concentrés. Un de mes cousins participe à des tournois à Jakarta, et il suit même un programme d'exercice physique et de sommeil pour rester performant.\nDe l'autre côté, l'effort physique reste très limité. Pour moi, le sport suppose de bouger son corps, de courir, de sauter. Les échecs demandent eux aussi beaucoup de réflexion, et pourtant ils ne font pas partie des Jeux olympiques. De plus, les jeux vidéo appartiennent à des entreprises privées, qui peuvent changer les règles ou arrêter un jeu quand elles le veulent, ce qui n'est pas le cas du football ou du tennis.\nEn conclusion, je suis favorable à des compétitions officielles d'e-sport, avec leurs propres championnats, mais je préférerais qu'elles restent séparées des Jeux olympiques traditionnels.",
    "L'e-sport, bientôt aux Jeux olympiques ?\nLe Comité international olympique réfléchit depuis plusieurs années à la place de l'e-sport dans le mouvement olympique. Des millions de jeunes suivent déjà des compétitions de jeux vidéo, et les meilleurs joueurs s'entraînent plusieurs heures par jour. Mais pour beaucoup, rester assis devant un écran n'a rien d'un sport.",
  ),
  // Menengah
  speak(
    2,
    "Faut-il, selon vous, fermer les zoos ?",
    [...DEBAT_CHECK, "Posisi bernuansa: bukan sekadar setuju atau menolak, tetapi syarat perubahan.", "Contoh faktual yang tepat (program pembiakan, spesies tertentu)."],
    "Ce document aborde la question de l'avenir des zoos. D'un côté, leurs directeurs affirment qu'ils protègent les espèces menacées et qu'ils éduquent le public ; de l'autre, les associations estiment que la captivité est contraire au bien-être des animaux. Faut-il pour autant fermer les zoos ? À mon avis, non, mais il est indispensable de les transformer profondément. J'examinerai d'abord leur utilité, puis leurs limites.\nTout d'abord, certains zoos jouent un rôle réel dans la préservation des espèces. Des programmes de reproduction ont permis de sauver des animaux qui avaient presque disparu à l'état sauvage, comme l'oryx d'Arabie, qui a ensuite été réintroduit dans son milieu naturel. Par ailleurs, voir un animal de près suscite chez les enfants une curiosité qu'aucun documentaire ne remplace. C'est souvent au zoo que naît le désir de protéger la nature.\nCependant, je reconnais que tous les zoos ne se valent pas. Enfermer dans un espace réduit un ours polaire ou un éléphant, qui parcourent des dizaines de kilomètres par jour dans la nature, me paraît difficilement justifiable. Les animaux qui tournent en rond dans leur enclos montrent bien qu'ils souffrent.\nJe propose donc que les zoos se concentrent sur les espèces menacées qu'ils peuvent réellement aider, et qu'ils renoncent aux grands animaux qui ne supportent pas la captivité. Il faudrait aussi des contrôles plus stricts. Ainsi, les zoos deviendraient de véritables centres de conservation, et non de simples lieux de divertissement.\nSi l'examinateur me dit qu'un animal sauvage doit vivre libre, je lui répondrai que c'est l'idéal, mais que pour certaines espèces, la nature n'offre malheureusement plus d'espace sûr.",
    "Les zoos ont-ils encore un avenir ?\nChaque année, les parcs zoologiques français accueillent des millions de visiteurs. Leurs directeurs mettent en avant leur rôle dans la protection des espèces menacées et dans l'éducation du public. Les associations de défense des animaux dénoncent au contraire la captivité d'animaux sauvages, qu'elles jugent incompatible avec leur bien-être.",
  ),
  speak(
    2,
    "Êtes-vous favorable à l'ouverture des magasins le dimanche ?",
    [...DEBAT_CHECK, "Merangkum dua sudut pandang dokumen sebelum memberi pendapat.", "Syarat dengan à condition que + subjonctif atau à condition de + infinitif."],
    "Ce document traite de l'ouverture des magasins le dimanche, une pratique qui se développe en France. Il oppose deux visions : celle des enseignes, pour qui le dimanche représente des ventes supplémentaires et un service rendu aux clients, et celle des syndicats, qui veulent protéger un jour de repos commun. La question est donc de savoir si le dimanche doit rester un jour à part. Personnellement, je suis favorable à l'ouverture le dimanche, à condition que les droits des salariés soient garantis.\nPremièrement, nos modes de vie ont changé. Beaucoup de gens travaillent toute la semaine, parfois tard le soir, et le week-end est le seul moment où ils peuvent faire leurs achats tranquillement. En Indonésie, les centres commerciaux sont ouverts tous les jours, et le dimanche est le jour où les familles s'y retrouvent pour se promener et manger ensemble. Faire les courses peut aussi être un loisir.\nDeuxièmement, l'ouverture le dimanche crée des emplois, notamment pour les étudiants, qui sont souvent disponibles ce jour-là. Pendant mes études, j'ai moi-même travaillé le dimanche dans une librairie, et cela m'a permis de payer mon loyer sans manquer mes cours.\nNéanmoins, je comprends les inquiétudes des syndicats. Il ne faudrait pas que les salariés soient obligés de travailler le dimanche, ni qu'ils perdent tout contact avec leur famille. C'est pourquoi le travail dominical devrait reposer sur le volontariat et être mieux payé, par exemple le double du salaire habituel.\nEn conclusion, ouvrir le dimanche répond à de vrais besoins, mais seulement si cette liberté accordée aux clients ne devient pas une contrainte pour les salariés.",
    "Le dimanche, un jour comme les autres ?\nDe plus en plus de magasins ouvrent le dimanche, notamment dans les grandes villes et les zones touristiques. Les enseignes y voient une source de chiffre d'affaires et une réponse aux attentes des clients qui travaillent en semaine. Les syndicats, eux, défendent le dimanche comme un jour de repos commun, consacré à la famille et aux loisirs.",
  ),
  speak(
    2,
    "Le nomadisme numérique est-il une chance, pour les travailleurs comme pour les pays d'accueil ?",
    [...DEBAT_CHECK, "Membedakan dua pihak yang terdampak (pekerja vs penduduk lokal).", "Usul regulasi yang konkret."],
    "Ce document évoque le phénomène des nomades numériques, ces salariés qui profitent du télétravail pour vivre et travailler à l'étranger. Il pose une double question : ce mode de vie est-il une chance pour les travailleurs, et l'est-il aussi pour les pays qui les accueillent ? Ce sujet me touche particulièrement, car Bali, citée dans le document, est l'une des destinations préférées des nomades numériques. Je pense que c'est une chance pour les travailleurs, mais une chance beaucoup plus ambiguë pour les habitants.\nPour les salariés, les avantages sont évidents. Ils découvrent une autre culture, améliorent leur qualité de vie et dépensent souvent moins qu'en Europe. Une amie française qui vit à Bali depuis un an m'a confié qu'elle n'avait jamais été aussi motivée dans son travail.\nPour le pays d'accueil, ces visiteurs apportent aussi des revenus : ils louent des logements, fréquentent les cafés et les espaces de coworking, ce qui crée des emplois locaux.\nToutefois, les effets négatifs sont bien réels. Dans certains villages de Bali, les loyers ont tellement augmenté que de jeunes Balinais ne peuvent plus se loger près de leur famille. Des rizières disparaissent au profit de villas, et certains quartiers ressemblent davantage à une banlieue internationale qu'à un village balinais. De plus, beaucoup de nomades ne paient pas d'impôts dans le pays où ils vivent.\nC'est pourquoi il me semble nécessaire d'encadrer ce phénomène, par exemple en imposant un visa payant dont les recettes financeraient des logements pour les habitants, et en limitant la construction de villas. Le nomadisme numérique peut être une richesse, à condition qu'il ne se fasse pas au détriment de la population locale.",
    "Télétravailler depuis l'autre bout du monde\nDepuis la généralisation du télétravail, de nombreux salariés rêvent de devenir « nomades numériques » et de travailler depuis Bali, Lisbonne ou Mexico. Plusieurs pays leur proposent désormais des visas spécifiques. Mais dans certaines villes, les habitants accusent ces nouveaux venus de faire flamber les loyers.",
  ),
  // Mahir
  speak(
    3,
    "Faut-il laisser l'intelligence artificielle participer au recrutement ?",
    [...DEBAT_CHECK, "Rencana tiga bagian diumumkan (atouts, dangers, garde-fous).", "Konsesi dengan bien que + subjonctif dan d'autant plus… que.", "Syarat-syarat konkret sebagai penutup."],
    "Le document que j'ai choisi porte sur l'utilisation croissante de l'intelligence artificielle dans le recrutement. Il oppose la promesse d'un tri plus rapide et plus objectif au risque de voir ces outils reproduire les discriminations. La question qu'il soulève est donc la suivante : peut-on confier à une machine une partie de la décision d'embaucher quelqu'un ? Ma position est nuancée. J'estime que l'intelligence artificielle peut assister les recruteurs, mais qu'elle ne doit en aucun cas décider à leur place. Je présenterai d'abord ses atouts, puis ses dangers, avant de proposer quelques garde-fous.\nIl faut reconnaître que ces outils répondent à un vrai besoin. Une grande entreprise peut recevoir des milliers de candidatures pour un seul poste, et aucun service des ressources humaines n'est en mesure de toutes les lire attentivement. Par ailleurs, les recruteurs humains ne sont pas exempts de préjugés. Bien qu'ils s'en défendent, ils sont parfois influencés par le nom, l'âge ou l'apparence d'un candidat.\nCependant, l'idée d'une machine parfaitement neutre est une illusion. Un logiciel apprend à partir des recrutements passés : si une entreprise a longtemps embauché surtout des hommes pour des postes techniques, l'outil risque de considérer ce profil comme le meilleur. On a ainsi vu un grand groupe abandonner son logiciel, qui pénalisait les CV mentionnant des activités féminines. Le danger est d'autant plus grand que ces décisions sont opaques : un candidat rejeté ignore souvent pourquoi.\nC'est pourquoi je propose trois conditions. D'abord, la décision finale doit toujours revenir à un être humain. Ensuite, les entreprises devraient être tenues d'informer les candidats de l'utilisation de ces outils et de leur expliquer les critères retenus. Enfin, des contrôles indépendants devraient vérifier régulièrement que les algorithmes ne discriminent personne.\nEn somme, l'intelligence artificielle peut être une aide précieuse, à condition qu'elle reste un outil au service du jugement humain, et non un substitut.",
    "Recrutés par une machine\nDe plus en plus d'entreprises confient le premier tri des candidatures à des logiciels d'intelligence artificielle, capables d'analyser des milliers de CV en quelques minutes, voire d'évaluer les candidats lors d'entretiens vidéo. Leurs promoteurs promettent un recrutement plus rapide et plus objectif. Mais plusieurs études ont montré que ces outils peuvent reproduire, voire amplifier, les discriminations présentes dans les données qui ont servi à les entraîner.",
  ),
  speak(
    3,
    "Jusqu'où peut-on accepter la surveillance au nom de la sécurité ?",
    [...DEBAT_CHECK, "Membedakan kasus yang dapat diterima dan yang tidak (En revanche…).", "Pertanyaan retoris dan register formal (Saurions-nous encore… ?).", "Kesimpulan yang membuka renungan."],
    "Ce document traite du développement de la vidéosurveillance dite « intelligente », expérimentée lors de grands événements, et de la reconnaissance faciale, déjà utilisée dans certains pays. Il met en lumière un dilemme ancien, mais renouvelé par la technologie : jusqu'où peut-on restreindre nos libertés au nom de la sécurité ? Pour ma part, j'admets le recours à certaines technologies dans des circonstances exceptionnelles, mais je suis fermement opposé à la reconnaissance faciale généralisée. Je commencerai par les arguments sécuritaires, avant d'expliquer pourquoi ils ne suffisent pas à me convaincre.\nIl serait malhonnête de nier que la sécurité est une préoccupation légitime. Lors d'un événement qui rassemble des centaines de milliers de personnes, repérer rapidement un mouvement de foule ou un colis abandonné peut sauver des vies. Dans ce cadre précis, limité dans le temps et contrôlé, l'usage de caméras capables de détecter des situations anormales me paraît acceptable.\nEn revanche, la reconnaissance faciale franchit une limite. Identifier chaque passant, c'est supprimer l'anonymat dans l'espace public, qui est pourtant une condition essentielle de la liberté. Saurions-nous encore manifester, nous rendre à un rendez-vous médical ou rencontrer qui nous voulons, si nous savions que chacun de nos déplacements était enregistré ? Par ailleurs, ces systèmes commettent des erreurs, et des personnes innocentes ont déjà été arrêtées à cause d'une mauvaise identification. Enfin, une technologie installée pour une raison exceptionnelle a tendance à devenir permanente : il est rare qu'un gouvernement renonce à un outil de contrôle une fois qu'il en dispose.\nJe pense donc qu'il faudrait interdire clairement la reconnaissance faciale en temps réel dans l'espace public, et n'autoriser la vidéosurveillance intelligente que de façon temporaire, sous le contrôle d'une autorité indépendante.\nEn conclusion, la sécurité est un droit, mais la liberté aussi. Une société qui sacrifierait la seconde pour garantir la première risquerait, à terme, de perdre les deux.",
    "Des caméras qui reconnaissent les visages\nLors de grands événements sportifs, certaines villes ont expérimenté la vidéosurveillance dite « intelligente », capable de détecter automatiquement des comportements suspects. Pour les autorités, ces technologies renforcent la sécurité. Pour les défenseurs des libertés, elles ouvrent la voie à une surveillance généralisée, d'autant que certains pays utilisent déjà la reconnaissance faciale pour identifier chaque passant.",
  ),
  speak(
    3,
    "Seriez-vous favorable à l'instauration d'un revenu universel ?",
    [...DEBAT_CHECK, "Menimbang argumen kedua pihak satu per satu (Quant à…, En revanche…).", "Posisi alternatif yang realistis, bukan hanya ya atau tidak.", "Nominalisasi (l'instauration, la suppression, la généralisation)."],
    "Le document que j'ai retenu présente l'idée d'un revenu universel, c'est-à-dire une somme versée chaque mois à tous les citoyens, sans condition. Il expose les arguments de ses partisans, qui veulent lutter contre la pauvreté et anticiper l'automatisation, et ceux de ses détracteurs, qui dénoncent son coût et craignent une démotivation face au travail. La question est donc de savoir si une telle mesure serait souhaitable. Je n'y suis pas opposé par principe, mais je doute qu'un revenu véritablement universel soit réaliste. Je défendrai plutôt une version ciblée et progressive.\nPremièrement, l'idée répond à de vraies faiblesses de nos systèmes sociaux. Les aides actuelles sont souvent si complexes que de nombreuses personnes n'en font même pas la demande. Un revenu automatique mettrait fin à ce non-recours et éviterait aux plus pauvres des démarches humiliantes. Par ailleurs, il offrirait une sécurité à ceux dont l'emploi est menacé par les machines, en leur laissant le temps de se former.\nQuant à la crainte que les gens cessent de travailler, elle me paraît exagérée. Les expériences menées en Finlande ou au Kenya suggèrent que les bénéficiaires ne travaillent pas moins ; ils se sentent surtout moins stressés et osent davantage entreprendre. Le travail n'apporte pas seulement un salaire, mais aussi une place dans la société.\nEn revanche, l'argument du coût est sérieux. Verser plusieurs centaines d'euros à chaque citoyen, y compris aux plus riches, représenterait une dépense colossale, qu'il faudrait financer soit par une forte hausse des impôts, soit par la suppression d'autres aides, au risque de pénaliser les plus fragiles.\nC'est pourquoi je serais favorable à un revenu de base versé automatiquement aux personnes dont les ressources sont faibles, sans démarches complexes, et testé d'abord dans quelques régions avant toute généralisation.\nEn définitive, le revenu universel pose une bonne question, celle de notre protection face aux mutations du travail, même si la réponse qu'il propose doit encore être affinée.",
    "Un revenu pour tous, sans condition ?\nL'idée d'un revenu universel, versé chaque mois à tous les citoyens, qu'ils travaillent ou non, revient régulièrement dans le débat public. Ses partisans y voient un moyen de lutter contre la pauvreté et de faire face à l'automatisation du travail. Ses détracteurs jugent la mesure trop coûteuse et craignent qu'elle n'encourage certains à cesser de travailler.",
  ),
];

// ================================================================

export const delfB2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...court, ...long, ...informatif, ...argumentatif, ...ecrit, ...oral],
  taskGroups: [
    { name: "Compréhension de l'oral", tasks: [O_COURT, O_LONG] },
    { name: "Compréhension des écrits", tasks: [E_INF, E_ARG] },
    { name: "Production écrite", tasks: [W_ARG] },
    { name: "Production orale", tasks: [S_DEB] },
    // Bukan bagian resmi DELF, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammaire et vocabulaire (latihan dasar)", tasks: ["Grammaire", "Connecteurs", "Lexique", "Texte lacunaire"] },
  ],
  taskAlias: {
    // Soal lama: wawancara peneliti ritme sekolah, liputan épicerie, kronik manga (semuanya pendek).
    "Compréhension de l'oral": O_COURT,
    // Soal lama: pengumuman bandara, dialog pendek, wawancara pesepeda.
    "Compréhension orale": O_COURT,
    // Soal lama: paragraf posisi tentang jeu vidéo dan pernyataan vrai/faux tentang télétravail.
    "Compréhension des écrits": E_ARG,
    // Soal lama: info médiathèque dan teks chiens au bureau.
    "Compréhension écrite": E_INF,
    "Production écrite: lettre formelle": W_ARG,
    "Production orale: débat": S_DEB,
  },
};
