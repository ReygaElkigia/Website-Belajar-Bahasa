import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DALF C1: soal per jenis latihan di empat épreuve resmi, bertahap dari
 * Dasar (dokumen panjang tetapi alurnya jelas, gagasan eksplisit) ke Menengah
 * (beberapa sudut pandang, konsesi dan nuansa) dan Mahir (dokumen padat dan abstrak,
 * ironi, pengecoh yang hanya benar sebagian). Tata bahasa khas C1 (subjonctif,
 * concordance des temps, participe présent dan gérondif, nominalisasi, penghubung
 * soutenu, register formal) muncul di teks, model jawaban, dan checklist. Semua
 * soal, rekaman, dan dokumen ditulis tim Tutur meniru jenis latihan resmi, bukan
 * salinan soal resmi. Nama orang, lembaga, kota kecil, dan angka survei di dokumen
 * adalah rekaan.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

// ---------- Nama jenis latihan ----------

const O_LONG = "Document long (conférence, débat)";
const O_COURT = "Documents courts (radio)";
const E_LONG = "Texte long (article, essai)";
const E_COURT = "Textes courts";
const W_SYN = "Synthèse de documents";
const W_ESSAI = "Essai argumenté";
const S_EXP = "Exposé et débat";
// Latihan dasar (bukan bagian resmi DALF)
const L_GRAM = "Grammaire";
const L_CONN = "Connecteurs";
const L_LEX = "Lexique";
const L_REG = "Registre";

// ---------- Pembuat soal ----------

/** Satu rekaman atau dokumen untuk satu sampai empat soal pilihan ganda (opsi pertama benar). */
const doc =
  (task: string, key: "audio" | "passage") =>
  (level: Lv, text: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, [key]: text, prompt: q, opts, explain }));

const oLong = doc(O_LONG, "audio");
const oCourt = doc(O_COURT, "audio");
const eLong = doc(E_LONG, "passage");
const eCourt = doc(E_COURT, "passage");

const SYN_PROMPT =
  "Rédigez une synthèse de ces deux documents (220 mots environ). Dégagez leurs idées essentielles, regroupez-les autour d'une problématique commune et reformulez-les avec vos propres mots, sans ajouter d'information extérieure ni de commentaire personnel. Donnez un titre à votre synthèse.";

const SYN_CHECK = [
  "Judul yang merangkum tema bersama kedua dokumen.",
  "Pengantar singkat: tema bersama dan problématique berupa pertanyaan.",
  "Gagasan kedua dokumen digabung per tema, bukan dirangkum dokumen 1 lalu dokumen 2.",
  "Tanpa pendapat pribadi dan tanpa informasi dari luar dokumen.",
  "Reformulasi dengan kata sendiri (nominalisasi, sinonim); kata kunci boleh dipakai, kalimat utuh tidak.",
  "Penghubung yang menunjukkan hubungan antardokumen (de même, en revanche, alors que, en outre, dès lors).",
  "Sekitar 220 kata (kira-kira 200–240).",
];

const synth = (level: Lv, passage: string, extra: string[], model: string): Question => ({
  type: "write",
  task: W_SYN,
  level,
  prompt: SYN_PROMPT,
  passage,
  minWords: 198,
  maxWords: 242,
  // Resmi: synthèse dan essai dikerjakan bersama dalam 2 jam 30 menit.
  minutes: 60,
  checklist: [...SYN_CHECK, ...extra],
  model,
});

const ESSAI_CHECK = [
  "Bentuk teks sesuai permintaan (artikel, surat terbuka, kontribusi, tribune) dengan register formal.",
  "Pengantar: konteks, problématique, posisi, dan rencana.",
  "Argumen bernuansa dalam paragraf terpisah, masing-masing dengan contoh konkret.",
  "Konsesi lalu bantahan (Certes…, il n'en demeure pas moins que… / Encore faut-il que + subjonctif).",
  "Penghubung soutenu yang bervariasi (en outre, dès lors, néanmoins, en définitive).",
  "Kesimpulan yang menjawab problématique dan membuka perspektif.",
];

const essai = (level: Lv, prompt: string, extra: string[], model: string): Question => ({
  type: "write",
  task: W_ESSAI,
  level,
  prompt: `${prompt} Rédigez un texte argumenté de 250 mots minimum.`,
  minWords: 250,
  minutes: 75,
  checklist: [...ESSAI_CHECK, ...extra, "Minimal 250 kata."],
  model,
});

const EXPOSE_CHECK = [
  "Pengantar: memperkenalkan dokumen secara singkat, merumuskan problématique, dan mengumumkan rencana (Dans un premier temps…, puis…).",
  "Dokumen dipakai sebagai titik tolak, tidak dibacakan atau dirangkum satu per satu.",
  "Dua atau tiga bagian seimbang, masing-masing dengan argumen dan contoh (boleh dari Indonesia).",
  "Penghubung soutenu (certes… il n'en reste pas moins, dès lors, force est de constater).",
  "Kesimpulan yang menjawab problématique dan membuka pertanyaan baru.",
  "Débat: menanggapi keberatan juri dengan nuansa (Je vous accorde que…, mais… / C'est un point que je n'ai pas assez développé…).",
];

const expose = (level: Lv, question: string, passage: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: S_EXP,
  level,
  prompt: `Thème : « ${question} » À partir des documents, dégagez une problématique, présentez un exposé structuré avec un plan annoncé, puis préparez-vous à défendre votre point de vue face au jury.`,
  passage,
  // Resmi: persiapan 60 menit, lalu sekitar 30 menit exposé dan debat; di sini dipersingkat untuk latihan monolog.
  prepSeconds: 900,
  speakSeconds: 480,
  checklist: [...EXPOSE_CHECK, ...extra],
  model,
});

// ================================================================
// Compréhension de l'oral
// ================================================================

const long: Question[] = [
  // Dasar
  ...oLong(
    1,
    "Bonsoir à toutes et à tous. Je voudrais ce soir défendre une idée qui va peut-être vous surprendre. L'ennui, chez l'enfant, n'est pas un problème à résoudre, mais une expérience utile. Beaucoup de parents vivent l'ennui de leurs enfants comme un échec. Dès qu'un enfant dit « je m'ennuie », on lui propose une activité, un jeu, ou on lui tend un écran. Or, les psychologues du développement observent que les moments de vide jouent un rôle important. C'est souvent quand il n'a rien à faire qu'un enfant invente un jeu, construit une cabane ou se raconte une histoire. Autrement dit, l'ennui oblige l'enfant à puiser en lui-même. Il apprend aussi à supporter une certaine frustration, ce qui lui sera précieux plus tard, à l'école comme dans la vie adulte. Attention cependant, je ne fais pas l'éloge de l'abandon. Un enfant laissé seul en permanence, sans attention ni stimulation, ne développe pas sa créativité, il souffre. Ce que je défends, ce sont des plages de temps libre, sans programme, dans un cadre sûr et affectueux. En somme, laisser un enfant s'ennuyer un peu, ce n'est pas le négliger, c'est lui faire confiance.",
    [
      {
        q: "Selon la conférencière, que permet l'ennui chez l'enfant ?",
        opts: ["Il pousse l'enfant à inventer ses propres occupations.", "Il prépare l'enfant à mieux utiliser les écrans.", "Il rend l'enfant plus obéissant à l'école."],
        explain: "Saat tidak ada kegiatan, anak « invente un jeu, construit une cabane » : kebosanan memaksanya « puiser en lui-même ». Layar justru disebut sebagai cara orang tua mengusir kebosanan.",
      },
      {
        q: "Quelle précision la conférencière apporte-t-elle à sa thèse ?",
        opts: ["Elle ne défend pas l'abandon, mais du temps libre dans un cadre sûr.", "Elle reconnaît que l'ennui nuit aux résultats scolaires.", "Elle conseille de remplir l'emploi du temps des enfants."],
        explain: "« Je ne fais pas l'éloge de l'abandon… Ce que je défends, ce sont des plages de temps libre… dans un cadre sûr et affectueux. » Ini pembatasan tesisnya, bukan pengakuan bahwa kebosanan merugikan.",
      },
    ],
  ),
  ...oLong(
    1,
    "Homme: Depuis plusieurs années, les logements les plus mal isolés, qu'on appelle les passoires thermiques, sont progressivement interdits à la location. Vous avez étudié les effets de cette mesure. Quel bilan en tirez-vous ? Femme: Un bilan contrasté. Sur le principe, la mesure est juste. Des familles paient des factures de chauffage énormes pour vivre dans des appartements où il fait parfois douze degrés en hiver. Il fallait agir. Homme: Mais ? Femme: Mais nous observons un effet inattendu. Certains propriétaires, plutôt que de faire des travaux, retirent leur logement du marché ou le transforment en location touristique. Résultat, dans certaines villes, l'offre de logements se réduit pour ceux qui en ont le plus besoin. Homme: Ces propriétaires sont-ils de mauvaise foi ? Femme: Pas forcément. Beaucoup sont de petits propriétaires qui ne refusent pas de rénover. Le problème, c'est le coût et les délais. Isoler un vieil immeuble coûte cher, et les artisans qualifiés sont débordés. Il existe bien des aides publiques, mais les démarches sont si complexes que beaucoup y renoncent. Homme: Que faudrait-il faire, selon vous ? Femme: Simplifier radicalement les aides, avec un interlocuteur unique pour chaque propriétaire. Et accepter, peut-être, d'accorder un peu plus de temps à ceux qui s'engagent réellement à faire des travaux.",
    [
      {
        q: "Quel effet inattendu de la mesure la chercheuse signale-t-elle ?",
        opts: ["Des logements sont retirés de la location classique.", "Les loyers des logements rénovés ont baissé.", "Les factures de chauffage ont augmenté."],
        explain: "Sebagian pemilik « retirent leur logement du marché ou le transforment en location touristique », sehingga pasokan hunian menyusut. Tagihan pemanas yang tinggi adalah alasan kebijakan, bukan efeknya.",
      },
      {
        q: "Que propose-t-elle ?",
        opts: ["Simplifier les aides et accorder un délai à ceux qui s'engagent à rénover", "Supprimer l'interdiction de louer les logements mal isolés", "Interdire la location touristique dans toutes les villes"],
        explain: "« Simplifier radicalement les aides… accorder un peu plus de temps à ceux qui s'engagent réellement à faire des travaux. » Ia tetap menilai kebijakannya adil, jadi tidak meminta larangan dicabut.",
      },
    ],
  ),
  // Menengah
  ...oLong(
    2,
    "Mesdames et messieurs, nous avons tendance à considérer notre mémoire comme un enregistrement fidèle, une sorte de caméra intérieure. C'est une illusion. Chaque fois que nous nous rappelons un événement, nous le reconstruisons, et cette reconstruction peut intégrer des éléments qui n'ont jamais eu lieu. Des expériences de psychologie l'ont montré de manière spectaculaire. Il suffit parfois de suggérer à quelqu'un, à plusieurs reprises, un épisode fictif de son enfance pour qu'il finisse par s'en souvenir, avec des détails qu'il croit authentiques. Ces travaux ont des conséquences très concrètes, notamment dans le domaine judiciaire. Pendant longtemps, le témoignage oculaire a été considéré comme l'une des preuves les plus solides. Or, un témoin sincère peut se tromper en toute bonne foi, surtout si les questions qu'on lui pose orientent sa réponse. Demander « Avez-vous vu le couteau ? » plutôt que « Avez-vous vu une arme ? », ce n'est pas anodin. Faut-il pour autant se méfier de tous nos souvenirs ? Certainement pas. La plupart du temps, notre mémoire nous renseigne correctement sur l'essentiel. C'est sur les détails, et sous l'influence d'autrui, qu'elle devient vulnérable. D'où l'importance, pour les enquêteurs, de poser des questions ouvertes et neutres, et de recueillir les premiers témoignages avant qu'ils ne soient influencés par les conversations ou par les médias.",
    [
      {
        q: "Selon le conférencier, comment fonctionne la mémoire ?",
        opts: ["Elle reconstruit les souvenirs à chaque rappel.", "Elle enregistre fidèlement les événements, comme une caméra.", "Elle efface les souvenirs d'enfance après quelques années."],
        explain: "« Chaque fois que nous nous rappelons un événement, nous le reconstruisons. » Gambaran « caméra intérieure » justru disebut « une illusion ».",
      },
      {
        q: "Pourquoi le conférencier compare-t-il les questions sur « le couteau » et sur « une arme » ?",
        opts: ["Pour montrer qu'une question peut orienter la réponse du témoin", "Pour prouver que les témoins mentent souvent", "Pour expliquer comment identifier l'arme d'un crime"],
        explain: "Kata sandang tentu « le couteau » mengandaikan pisau itu ada, sehingga mengarahkan jawaban. Saksi disebut keliru « en toute bonne foi », bukan berbohong.",
      },
    ],
  ),
  ...oLong(
    2,
    "Femme: Faut-il rendre aux pays d'origine les objets d'art arrivés dans les musées européens à l'époque coloniale ? Vous êtes conservateur de musée. Quelle est votre position ? Homme: Je crois qu'il faut sortir du débat tout ou rien. Certains objets ont été pillés lors d'expéditions militaires, et dans ce cas, la restitution me paraît légitime, voire nécessaire. D'autres ont été achetés, échangés ou offerts, et leur histoire est plus complexe. C'est pourquoi la première étape, c'est la recherche de provenance, objet par objet. Femme: Certains de vos collègues craignent que les musées se vident. Homme: Cette crainte me semble exagérée. Les demandes portent sur des objets précis, à forte valeur symbolique, pas sur des collections entières. Et puis un musée ne se définit pas seulement par ce qu'il possède. Il peut organiser des prêts, des expositions communes, des échanges de chercheurs. Femme: Et l'argument selon lequel certains pays n'auraient pas les moyens de conserver ces objets ? Homme: Je le trouve assez gênant, pour être honnête. Il suppose que seule l'Europe saurait prendre soin de ces œuvres. Bien des pays disposent de musées et de spécialistes parfaitement compétents. Là où ce n'est pas encore le cas, la coopération est préférable au refus.",
    [
      {
        q: "Quelle démarche le conservateur juge-t-il prioritaire ?",
        opts: ["Étudier l'origine de chaque objet", "Rendre immédiatement toutes les collections", "Refuser toute restitution par principe"],
        explain: "« La première étape, c'est la recherche de provenance, objet par objet. » Ia menolak « le débat tout ou rien », jadi bukan mengembalikan semua atau menolak semua.",
      },
      {
        q: "Comment juge-t-il l'argument du manque de moyens de certains pays ?",
        opts: ["Il le trouve condescendant et préfère la coopération.", "Il le juge convaincant dans la plupart des cas.", "Il considère qu'il justifie le maintien des objets en Europe."],
        explain: "Argumen itu « assez gênant » karena mengandaikan hanya Eropa yang mampu merawat karya; bila sarana kurang, « la coopération est préférable au refus ».",
      },
    ],
  ),
  // Mahir
  ...oLong(
    3,
    "Je voudrais aujourd'hui vous parler d'un paradoxe formulé au dix-neuvième siècle par un économiste anglais, William Stanley Jevons. À l'époque, les machines à vapeur devenaient de plus en plus efficaces, c'est-à-dire qu'elles consommaient moins de charbon pour produire la même quantité de travail. On aurait pu s'attendre à ce que la consommation de charbon diminue. Or, c'est l'inverse qui s'est produit. La vapeur devenant moins chère, on l'a utilisée dans un nombre croissant d'activités, si bien que la consommation totale a fortement augmenté. C'est une forme extrême de ce qu'on appelle aujourd'hui l'effet rebond. Ce mécanisme n'appartient pas au passé. Nos moteurs sont devenus plus économes, mais les véhicules se sont alourdis, et nous parcourons davantage de kilomètres. Les ampoules à basse consommation nous incitent à laisser la lumière allumée plus longtemps, ou à éclairer des espaces que nous n'éclairions pas. Faut-il en conclure que les progrès techniques sont inutiles pour l'environnement ? Ce serait aller trop vite. L'effet rebond est rarement total. Il absorbe une partie des économies réalisées, une partie seulement, et son ampleur varie beaucoup selon les secteurs. Mais il nous rappelle une chose essentielle. L'efficacité, à elle seule, ne garantit pas la sobriété. Si l'on veut réellement réduire notre consommation d'énergie, il faut accompagner les innovations de choix collectifs, qu'il s'agisse de tarification, de normes ou d'une réflexion sur nos besoins. Faute de quoi, chaque gain d'efficacité risque d'être aussitôt dépensé ailleurs.",
    [
      {
        q: "Que montre l'exemple historique des machines à vapeur ?",
        opts: ["Une meilleure efficacité a fait augmenter la consommation totale de charbon.", "Les machines plus efficaces ont permis de réduire l'usage du charbon.", "Le prix du charbon a augmenté avec le progrès technique."],
        explain: "Orang mengira konsumsi turun, « or, c'est l'inverse qui s'est produit » : uap jadi murah, dipakai di lebih banyak kegiatan, dan konsumsi total naik. Harga batu bara tidak dibahas.",
      },
      {
        q: "Quelle conclusion le conférencier tire-t-il ?",
        opts: ["L'efficacité technique doit être accompagnée de choix collectifs.", "Les progrès techniques n'ont aucun intérêt pour l'environnement.", "L'effet rebond annule toujours entièrement les économies d'énergie."],
        explain: "Ia menolak kesimpulan ekstrem (« ce serait aller trop vite ») dan menegaskan efek rebound « rarement total ». Intinya: efisiensi perlu « choix collectifs » (tarif, norma, kebutuhan).",
      },
    ],
  ),
  ...oLong(
    3,
    "Homme: De plus en plus de masters sont enseignés entièrement en anglais dans les universités françaises. Vous êtes linguiste et vous vous en inquiétez. Pourquoi ? Femme: Comprenez-moi bien, je ne suis pas hostile à l'anglais. Qu'un étudiant suive quelques cours dans une autre langue, c'est un enrichissement. Ce qui m'inquiète, c'est le basculement complet de certaines disciplines. Quand une science ne s'enseigne plus en français, elle finit par ne plus se penser en français. Les termes nouveaux ne sont plus créés, et la langue perd, discipline après discipline, sa capacité à dire le savoir. Homme: Les présidents d'université répondent que c'est indispensable pour attirer des étudiants étrangers. Femme: L'argument n'est pas absurde, mais il est à double tranchant. Beaucoup d'étudiants étrangers choisissent la France aussi pour sa langue et sa culture. Si nous leur offrons exactement le même cursus qu'à Amsterdam ou à Stockholm, pourquoi viendraient-ils chez nous plutôt qu'ailleurs ? Homme: Que proposez-vous ? Femme: Des formations bilingues, où les étudiants étrangers apprennent le français tout en suivant une partie des cours en anglais. On attire ainsi des étudiants sans renoncer à ce qui fait notre singularité. Et l'on forme, au passage, des personnes capables de travailler dans les deux langues, ce qui est bien plus précieux qu'un anglais approximatif partagé par tous.",
    [
      {
        q: "Qu'est-ce qui inquiète principalement la linguiste ?",
        opts: ["Que certaines disciplines ne soient plus enseignées du tout en français", "Que les étudiants suivent quelques cours en anglais", "Que les étudiants étrangers ne viennent plus en France"],
        explain: "Beberapa kuliah berbahasa Inggris justru « un enrichissement ». Yang dikhawatirkan adalah « le basculement complet de certaines disciplines » (perhatikan subjonctif setelah inquiéter: que… ne soient plus).",
      },
      {
        q: "Pourquoi juge-t-elle l'argument des présidents d'université « à double tranchant » ?",
        opts: ["Le tout-anglais pourrait faire perdre à la France ce qui la distingue aux yeux des étudiants étrangers.", "L'anglais coûte plus cher à enseigner que le français.", "Les étudiants étrangers parlent rarement bien anglais."],
        explain: "Jika kurikulumnya sama dengan Amsterdam atau Stockholm, « pourquoi viendraient-ils chez nous ? » : argumen untuk menarik mahasiswa asing bisa berbalik melemahkan daya tarik Prancis.",
      },
    ],
  ),
  // Tambahan: Dasar
  ...oLong(
    1,
    "Femme: Votre entreprise est passée à la semaine de quatre jours, sans baisse de salaire. Pourquoi ce choix ? Homme: Au départ, c'était surtout pour recruter. Nous fabriquons des pièces pour l'industrie, et nous avions énormément de mal à trouver des techniciens. Proposer un jour de repos supplémentaire nous a rendus plus attractifs que nos concurrents. Femme: Et vos salariés travaillent-ils moins ? Homme: Un peu moins d'heures, oui, mais nous avons revu toute l'organisation. Moins de réunions, des réunions plus courtes, et des plages de travail sans interruption. Au final, la production n'a pas baissé. Femme: Tout le monde est satisfait ? Homme: Pas tout à fait. Pour certains parents, des journées plus longues compliquent l'organisation, notamment pour aller chercher les enfants à l'école. Nous avons donc laissé à chacun le choix de son jour libre, et quelques salariés ont même préféré rester sur cinq jours. Femme: Conseilleriez-vous ce modèle à d'autres entreprises ? Homme: Je dirais qu'il ne faut pas le copier tel quel. Ce qui a fonctionné chez nous, c'est d'avoir construit le projet avec les équipes. Une mesure imposée d'en haut aurait sans doute échoué.",
    [
      {
        q: "Pourquoi l'entreprise a-t-elle d'abord adopté la semaine de quatre jours ?",
        opts: ["Pour attirer des candidats dans un métier où elle peinait à recruter", "Pour réduire ses dépenses d'énergie", "Pour répondre à une demande des salariés parents"],
        explain: "« Au départ, c'était surtout pour recruter » : perusahaan sulit mencari teknisi. Biaya energi tidak disebut sama sekali, dan para orang tua justru kesulitan dengan hari kerja yang lebih panjang.",
      },
      {
        q: "Selon le dirigeant, qu'est-ce qui explique la réussite du projet ?",
        opts: ["Il a été élaboré avec les salariés.", "Le même jour libre a été imposé à tous.", "Le nombre de réunions a augmenté."],
        explain: "« Ce qui a fonctionné chez nous, c'est d'avoir construit le projet avec les équipes. » Hari libur justru dipilih sendiri oleh tiap karyawan, dan rapat malah dikurangi.",
      },
    ],
  ),
  // Tambahan: Menengah
  ...oLong(
    2,
    "Mesdames et messieurs, l'effet placebo a mauvaise réputation. On l'évoque le plus souvent pour dire qu'un traitement ne marche pas, qu'il ne fait pas mieux qu'un placebo. Pourtant, ce phénomène mérite qu'on s'y intéresse pour lui-même. Lorsqu'un patient reçoit un comprimé sans principe actif en croyant qu'il s'agit d'un médicament, il arrive que ses symptômes diminuent réellement. Ce n'est pas de l'imagination. Des mesures montrent que le cerveau libère alors des substances qui atténuent la douleur. Ce qui compte, ce n'est pas tant le comprimé que tout ce qui l'entoure, la confiance envers le soignant, le rituel du soin, l'attente d'une amélioration. Plus surprenant encore, certaines études suggèrent qu'un placebo peut agir même lorsque le patient sait qu'il s'agit d'un placebo, du moins pour certaines douleurs chroniques. Faut-il en conclure que les médecins devraient prescrire des placebos ? Ce serait aller un peu vite. L'effet placebo se manifeste surtout sur des symptômes ressentis, comme la douleur ou la fatigue. Il ne fait pas disparaître une tumeur et ne remplace pas un antibiotique. En revanche, il nous apprend quelque chose de précieux. La qualité de la relation entre le soignant et le patient fait partie du soin. Un médecin qui prend le temps d'écouter et d'expliquer ne fait pas seulement preuve de politesse, il contribue à l'efficacité du traitement.",
    [
      {
        q: "D'après cet exposé, de quoi dépend surtout l'effet placebo ?",
        opts: ["Du contexte du soin, comme la confiance et l'attente d'une amélioration", "De la composition chimique du comprimé", "De l'imagination du patient, sans aucun effet physique"],
        explain: "« Ce qui compte, ce n'est pas tant le comprimé que tout ce qui l'entoure » (kepercayaan, ritual perawatan, harapan sembuh). Komprimé placebo justru « sans principe actif », dan efeknya « n'est pas de l'imagination » karena otak benar-benar melepaskan zat pereda nyeri.",
      },
      {
        q: "Quelle limite de l'effet placebo est soulignée ?",
        opts: ["Il agit surtout sur des symptômes ressentis, comme la douleur ou la fatigue.", "Il disparaît dès que le patient sait qu'il prend un placebo.", "Il est trop faible pour être mesuré."],
        explain: "« Il ne fait pas disparaître une tumeur » : efeknya terbatas pada gejala yang dirasakan. Plasebo disebut tetap bisa bekerja « même lorsque le patient sait », dan efeknya terukur (« des mesures montrent »).",
      },
    ],
  ),
  // Tambahan: Mahir
  ...oLong(
    3,
    "Homme: Le droit à l'oubli permet de demander aux moteurs de recherche de ne plus afficher certains résultats associés à son nom. Vous êtes juriste. Est-ce une avancée ? Femme: C'en est une, incontestablement, mais elle repose sur un équilibre fragile. Prenez quelqu'un qui a été condamné pour une petite infraction quinze ans plus tôt. Sa peine est purgée, il a refait sa vie, et pourtant le premier résultat associé à son nom reste cet article ancien. Lui permettre de tourner la page me paraît légitime. Homme: Certains journalistes parlent pourtant de réécriture de l'histoire. Femme: Le reproche est compréhensible, mais il repose sur un malentendu. L'article n'est pas effacé. Il reste dans les archives du journal, et quiconque le cherche peut le retrouver. Ce qui disparaît, c'est le lien automatique entre un nom et un épisode du passé. On ne supprime pas la mémoire, on cesse de la jeter à la figure de chacun. Homme: Alors où est la fragilité dont vous parliez ? Femme: Dans le fait que l'arbitrage est confié, en première instance, à des entreprises privées. Ce sont les moteurs de recherche qui examinent les demandes, au cas par cas. Qu'il s'agisse d'un ancien délinquant ou d'un responsable politique désireux de faire oublier une affaire gênante, la décision revient d'abord à une société commerciale. Que le résultat soit souvent raisonnable ne change rien au problème de principe. Homme: Que faudrait-il faire ? Femme: Renforcer le rôle d'une autorité indépendante, qui fixerait des lignes directrices publiques et trancherait les cas difficiles. La question est trop sérieuse pour être réglée dans l'opacité.",
    [
      {
        q: "Comment la juriste répond-elle au reproche de « réécriture de l'histoire » ?",
        opts: ["L'information reste accessible, seul le lien automatique avec le nom disparaît.", "Elle admet que des articles sont effacés, mais pour de bonnes raisons.", "Elle estime que les journaux devraient eux-mêmes supprimer leurs archives."],
        explain: "« L'article n'est pas effacé… Ce qui disparaît, c'est le lien automatique entre un nom et un épisode du passé. » Jadi ia tidak mengakui artikel dihapus, dan arsip koran justru tetap ada.",
      },
      {
        q: "Quel problème de principe soulève-t-elle ?",
        opts: ["Des entreprises privées tranchent d'abord des questions d'intérêt public.", "Les demandes sont presque toujours refusées.", "Les responsables politiques n'ont pas le droit de faire une demande."],
        explain: "Keputusan « revient d'abord à une société commerciale » ; « Que le résultat soit souvent raisonnable ne change rien au problème de principe » (Que + subjonctif di awal kalimat = bahwa…). Ia tidak mengatakan permohonan selalu ditolak, dan politisi justru disebut sebagai pemohon yang mungkin.",
      },
    ],
  ),
];

const court: Question[] = [
  // Dasar
  ...oCourt(1, "Les habitants de Vernay-sur-Loire pourront bientôt faire réparer leurs appareils électroménagers à moitié prix. La commune a en effet décidé de prendre en charge la moitié du coût des réparations, dans la limite de cinquante euros par appareil, à condition que l'intervention soit réalisée par un artisan de la ville. Grille-pain, aspirateurs, machines à laver… tous les appareils sont concernés. L'objectif affiché est double. Il s'agit à la fois de réduire le volume des déchets et de soutenir les réparateurs locaux, dont le nombre ne cesse de diminuer. Le dispositif sera évalué au bout d'un an.", [
    {
      q: "À quelle condition les habitants bénéficient-ils de l'aide ?",
      opts: ["La réparation doit être faite par un artisan de la commune.", "L'appareil doit valoir moins de cinquante euros.", "Ils doivent rapporter leur ancien appareil à la mairie."],
      explain: "« À condition que l'intervention soit réalisée par un artisan de la ville » (à condition que + subjonctif). Lima puluh euro adalah batas bantuan, bukan harga alat.",
    },
  ]),
  ...oCourt(1, "Dans notre rubrique santé, une expérience menée dans un lycée de la région lyonnaise. Pendant toute une année scolaire, les cours n'y ont commencé qu'à neuf heures au lieu de huit. Résultat, les élèves ont dormi en moyenne quarante minutes de plus par nuit. Contrairement à ce que craignaient certains parents, ils ne se sont pas couchés plus tard. Les enseignants, eux, signalent moins de retards et des élèves plus attentifs en début de matinée. Le proviseur reconnaît toutefois une difficulté, celle des emplois du temps, qui se terminent désormais plus tard l'après-midi.", [
    {
      q: "Quel résultat contredit les craintes de certains parents ?",
      opts: ["Les élèves ne se sont pas couchés plus tard.", "Les élèves sont arrivés plus souvent en retard.", "Les cours se sont terminés plus tôt l'après-midi."],
      explain: "« Contrairement à ce que craignaient certains parents, ils ne se sont pas couchés plus tard. » Keterlambatan justru berkurang, dan pelajaran selesai lebih sore.",
    },
  ]),
  ...oCourt(1, "Femme: Votre restaurant d'entreprise a supprimé les plateaux. Pourquoi une décision aussi étonnante ? Homme: Parce que nous avons constaté qu'avec un plateau, les gens prennent systématiquement une entrée, un plat, un dessert, et souvent deux morceaux de pain. Ils se servent avec les yeux, pas avec l'estomac. Sans plateau, on réfléchit davantage à ce qu'on prend. Femme: Et cela fonctionne ? Homme: Le gaspillage a diminué d'environ un quart en six mois. Bien sûr, certains salariés ont protesté au début, parce qu'il faut parfois faire deux allers-retours. Mais la plupart se sont habitués très vite.", [
    {
      q: "Pourquoi le restaurant a-t-il supprimé les plateaux ?",
      opts: ["Pour que les salariés ne prennent que ce qu'ils mangeront", "Pour accélérer le service à midi", "Pour faire des économies sur la vaisselle"],
      explain: "Dengan nampan orang mengambil terlalu banyak (« avec les yeux, pas avec l'estomac »); tujuannya mengurangi « gaspillage ». Layanan malah bisa lebih lama karena harus bolak-balik.",
    },
  ]),
  ...oCourt(1, "Et si vous accrochiez une œuvre originale dans votre salon ? C'est ce que propose l'artothèque municipale de Saint-Laurent-des-Prés, qui prête des œuvres d'art comme une bibliothèque prête des livres. Pour une cotisation de vingt euros par an, chaque habitant peut emprunter une gravure, une photographie ou une peinture pendant deux mois. Les œuvres sont assurées par la ville. Selon la responsable, l'idée n'est pas seulement de décorer les logements, mais surtout de familiariser avec l'art contemporain un public qui n'ose pas toujours franchir la porte d'un musée.", [
    {
      q: "Selon la responsable, quel est l'objectif principal de l'artothèque ?",
      opts: ["Rapprocher de l'art contemporain des personnes qui fréquentent peu les musées", "Aider les habitants à décorer leur logement à bas prix", "Permettre aux artistes locaux de vendre leurs œuvres"],
      explain: "Pola « pas seulement… mais surtout… » menandai tujuan utama: mengakrabkan seni kontemporer kepada publik yang « n'ose pas… franchir la porte d'un musée ». Dekorasi hanya tujuan sampingan.",
    },
  ]),
  // Menengah
  ...oCourt(
    2,
    "Homme: Madame la maire, votre ville vient d'interdire les écrans publicitaires lumineux dans les vitrines. Les commerçants sont furieux. Femme: Je les comprends, mais je voudrais rappeler deux choses. D'abord, ces écrans restent souvent allumés jour et nuit et consomment beaucoup d'électricité. Ensuite, nous avons reçu des centaines de plaintes d'habitants éblouis jusque dans leur chambre. Homme: Les commerçants affirment pourtant que ces écrans attirent les clients. Femme: C'est possible, même si personne ne nous en a apporté la preuve. Mais je ne crois pas qu'on sauvera le commerce de centre-ville en multipliant les écrans. Nous préférons financer la rénovation des devantures, et la mairie prendra en charge une partie des travaux pour les boutiques qui le souhaitent.",
    [
      {
        q: "Quels arguments la maire avance-t-elle pour justifier l'interdiction ?",
        opts: ["La consommation d'électricité et la gêne pour les riverains", "Le coût des écrans pour les commerçants", "Le risque d'accidents de la circulation"],
        explain: "Dua alasan diumumkan dengan « D'abord… Ensuite… » : konsumsi listrik dan keluhan warga yang silau (« éblouis jusque dans leur chambre »).",
      },
      {
        q: "Que pense la maire de l'effet des écrans sur la clientèle ?",
        opts: ["Il n'est pas démontré, et ce n'est pas ainsi qu'on sauvera le commerce.", "Il est réel, mais moins important que la pollution.", "Il est négatif, car les clients sont éblouis."],
        explain: "« C'est possible, même si personne ne nous en a apporté la preuve » : ia tidak menyatakan efeknya nyata, hanya mungkin dan belum terbukti. Yang silau adalah warga, bukan pelanggan.",
      },
    ],
  ),
  ...oCourt(
    2,
    "La seconde main a le vent en poupe. Acheter des vêtements d'occasion sur une application est devenu un réflexe pour beaucoup de jeunes, qui y voient un geste écologique. Mais une économiste met en garde contre un effet pervers. Selon ses travaux, une partie des utilisateurs achète davantage qu'avant, précisément parce qu'ils savent qu'ils pourront revendre leurs vêtements quelques semaines plus tard. Le vêtement devient alors un bien que l'on loue plutôt qu'on ne le possède. Et chaque revente implique un nouvel emballage et un nouveau transport. Pour la chercheuse, la seconde main n'est vertueuse que si elle remplace l'achat de vêtements neufs, et non si elle s'y ajoute.",
    [
      {
        q: "Quel effet pervers l'économiste décrit-elle ?",
        opts: ["Certains achètent plus parce qu'ils comptent revendre ensuite.", "Les vêtements d'occasion coûtent plus cher que les neufs.", "Les jeunes renoncent à acheter des vêtements neufs."],
        explain: "« Une partie des utilisateurs achète davantage… précisément parce qu'ils savent qu'ils pourront revendre. » Harga tidak dibahas.",
      },
      {
        q: "À quelle condition la seconde main est-elle bénéfique, selon elle ?",
        opts: ["Si elle remplace l'achat de vêtements neufs", "Si les vêtements sont livrés sans emballage", "Si l'on garde ses vêtements au moins un an"],
        explain: "« N'est vertueuse que si elle remplace l'achat de vêtements neufs, et non si elle s'y ajoute. » Kemasan disebut sebagai masalah, bukan sebagai syarat.",
      },
    ],
  ),
  // Mahir
  ...oCourt(
    3,
    "Femme: Vous dirigez une école où l'on enseigne en breton dès la maternelle. Certains parents craignent que leurs enfants maîtrisent moins bien le français. Homme: C'est la crainte la plus fréquente, et elle est compréhensible. Mais nos évaluations ne montrent rien de tel. À la fin de l'école primaire, nos élèves obtiennent en français des résultats au moins comparables à ceux des autres. Femme: Comment l'expliquez-vous ? Homme: Un enfant qui apprend à lire dans une langue transfère ensuite ces compétences dans l'autre. Et le français, il l'entend partout, à la maison, dans la rue, à la télévision. Ce qui est fragile, ce n'est pas le français, c'est le breton. Femme: Vous ne craignez pas d'enfermer ces enfants dans une identité régionale ? Homme: Je dirais plutôt l'inverse. Celui qui grandit avec deux langues comprend très tôt qu'il existe plusieurs façons de nommer le monde. C'est une ouverture, pas un repli.",
    [
      {
        q: "Comment le directeur répond-il à la crainte des parents ?",
        opts: ["Il affirme que le niveau des élèves en français n'en souffre pas.", "Il reconnaît un léger retard en français, vite rattrapé.", "Il estime que la maîtrise du français importe peu."],
        explain: "« Nos évaluations ne montrent rien de tel… des résultats au moins comparables. » Ia tidak mengakui adanya keterlambatan, dan tidak meremehkan bahasa Prancis.",
      },
      {
        q: "Que veut dire le directeur par « Ce qui est fragile, ce n'est pas le français, c'est le breton » ?",
        opts: ["Le français est partout, alors que le breton a besoin de l'école pour se maintenir.", "Les élèves parlent mieux breton que français.", "Le breton est plus difficile à apprendre que le français."],
        explain: "Kalimat penegasan (mise en relief) ini menyusul « le français, il l'entend partout » : bahasa Prancis tidak terancam, bahasa Breton yang rapuh.",
      },
    ],
  ),
  ...oCourt(
    3,
    "Peut-on accorder des droits à un fleuve ? La question, qui aurait fait sourire il y a quelques décennies, est désormais prise au sérieux par de nombreux juristes. Plusieurs pays ont franchi le pas, en reconnaissant à un cours d'eau une personnalité juridique, ce qui permet à des représentants désignés d'agir en justice en son nom. En France, un collectif d'habitants réclame un statut comparable pour une rivière fortement polluée. Les sceptiques objectent qu'un fleuve ne saurait avoir de volonté, et donc de droits. Ce à quoi les défenseurs du projet répondent qu'une entreprise n'a pas davantage de volonté, et qu'elle est pourtant une personne aux yeux du droit. Reste que l'essentiel est ailleurs. Une telle reconnaissance n'aurait de portée que si elle s'accompagnait de moyens de contrôle réels, faute de quoi elle resterait purement symbolique.",
    [
      {
        q: "Quel argument les défenseurs du projet opposent-ils aux sceptiques ?",
        opts: ["Une entreprise n'a pas de volonté propre et possède pourtant une personnalité juridique.", "Un fleuve exprime sa volonté à travers ses crues.", "Les habitants sont les véritables propriétaires du fleuve."],
        explain: "« Une entreprise n'a pas davantage de volonté, et… elle est pourtant une personne aux yeux du droit » : analogi dengan badan hukum.",
      },
      {
        q: "Quelle réserve le chroniqueur exprime-t-il ?",
        opts: ["Sans moyens de contrôle, la mesure resterait symbolique.", "Les juristes refusent d'étudier la question.", "Les représentants du fleuve ne pourraient pas agir en justice."],
        explain: "« Reste que l'essentiel est ailleurs » memperkenalkan catatannya: tanpa « moyens de contrôle réels », pengakuan itu « resterait purement symbolique » (n'… que si + imparfait, lalu conditionnel).",
      },
    ],
  ),
  // Tambahan: Dasar
  ...oCourt(1, "La commune de Belcourt éteint désormais son éclairage public entre une heure et cinq heures du matin. La mesure, d'abord testée dans deux quartiers, a été étendue à toute la ville. Le maire met en avant les économies réalisées sur la facture d'électricité, mais aussi le retour de la nuit noire, favorable aux oiseaux et aux insectes nocturnes. Certains habitants craignaient une hausse des cambriolages. Selon la gendarmerie, aucune augmentation n'a été constatée. Les grands axes et les abords de la gare restent toutefois éclairés toute la nuit.", [
    {
      q: "Que dit la gendarmerie à propos des cambriolages ?",
      opts: ["Ils n'ont pas augmenté depuis l'extinction des lumières.", "Ils ont augmenté dans les deux quartiers testés.", "Ils se concentrent désormais autour de la gare."],
      explain: "« Selon la gendarmerie, aucune augmentation n'a été constatée » : kekhawatiran warga tidak terbukti. Dua kawasan hanya disebut sebagai tempat uji coba, dan stasiun disebut karena tetap diterangi, bukan karena pencurian.",
    },
  ]),
  // Tambahan: Mahir
  ...oCourt(
    3,
    "Il est des mots qui font carrière. Prenez « résilience ». Venu de la physique, où il désigne la résistance d'un matériau aux chocs, puis adopté par la psychologie pour décrire la capacité à se reconstruire après un traumatisme, le voici désormais partout. Les villes doivent être résilientes, les entreprises aussi, de même que les agriculteurs, les hôpitaux et jusqu'aux réseaux électriques. On ne s'en plaindrait pas si le mot n'avait pris, au passage, une tournure curieuse. Car à force de célébrer ceux qui encaissent les coups, on finit par oublier de s'interroger sur ceux qui les portent. Demander à un service public d'être résilient, c'est souvent une manière élégante de lui annoncer qu'il devra faire autant avec moins. Le mot, lui, ne s'en porte pas plus mal. Il est même, si j'ose dire, d'une résilience remarquable.",
    [
      {
        q: "Que reproche cette chronique à l'usage actuel du mot « résilience » ?",
        opts: ["Il détourne l'attention des causes des difficultés et peut masquer une baisse des moyens.", "Il est employé à tort par les psychologues.", "Il est trop technique pour être compris du grand public."],
        explain: "Dengan memuji yang « encaissent les coups », orang lupa bertanya siapa yang « les portent », dan « faire autant avec moins » menyingkap pemangkasan dana. Pemakaian di psikologi hanya disebut sebagai tahap sejarah kata, bukan dikritik; soal istilah yang terlalu teknis tidak dibahas.",
      },
      {
        q: "Quel est le ton de la dernière phrase ?",
        opts: ["Ironique, car le mot lui-même résiste à toutes les critiques.", "Admiratif, car l'auteur approuve la diffusion du mot.", "Inquiet, car l'auteur craint la disparition du mot."],
        explain: "« Si j'ose dire » menandai permainan kata: kata « résilience » sendiri ternyata sangat « résilient » meski dikritik. Penulis tidak memuji penyebarannya (ia baru saja mengkritiknya) dan tidak khawatir kata itu hilang (« ne s'en porte pas plus mal »).",
      },
    ],
  ),
];

// ================================================================
// Compréhension des écrits
// ================================================================

const texteLong: Question[] = [
  // Dasar
  ...eLong(
    1,
    "Écrire à la main, un geste dépassé ?\nDans de nombreuses écoles, le clavier et la tablette gagnent du terrain, et certains systèmes scolaires ont même renoncé à enseigner l'écriture cursive. Le geste d'écrire à la main serait-il en voie de disparition, comme l'usage de la plume avant lui ? Plusieurs travaux en sciences cognitives invitent pourtant à la prudence.\nLorsqu'un enfant apprend à former une lettre, il ne se contente pas de la reconnaître : il mobilise sa main, son regard et la mémoire du mouvement. Selon de nombreux chercheurs, cet apprentissage moteur aiderait à mieux mémoriser la forme des lettres, et donc à lire plus facilement. Taper sur une touche, en revanche, produit le même geste quelle que soit la lettre.\nChez les étudiants, la question se pose différemment. Prendre des notes sur un ordinateur permet d'écrire plus vite, et donc de noter davantage. Mais c'est précisément là que réside le piège. Celui qui tape vite a tendance à transcrire mot à mot ce qu'il entend, sans le reformuler. À l'inverse, celui qui écrit à la main, plus lentement, est contraint de sélectionner l'essentiel et de résumer, ce qui suppose d'avoir compris. Plusieurs expériences suggèrent ainsi que les étudiants qui prennent des notes à la main retiennent mieux les idées d'un cours, même s'ils en notent moins.\nFaut-il pour autant bannir les écrans des salles de classe ? Ce serait tomber dans l'excès inverse. Le clavier offre des avantages réels, notamment pour les élèves souffrant de troubles de l'écriture, pour qui il peut représenter une véritable libération. L'enjeu n'est donc pas de choisir entre la main et la machine, mais de savoir à quel moment chacune est la plus utile. Apprendre à écrire à la main, puis apprendre à taper, sans que l'un chasse l'autre : voilà peut-être la voie la plus raisonnable.",
    [
      {
        q: "Selon le texte, pourquoi la prise de notes à la main favoriserait-elle la compréhension ?",
        opts: ["Parce qu'elle oblige à trier et à reformuler les informations", "Parce qu'elle permet de noter davantage d'informations", "Parce qu'elle fatigue moins les yeux que l'écran"],
        explain: "Penulis tangan « est contraint de sélectionner l'essentiel et de résumer, ce qui suppose d'avoir compris ». Mencatat lebih banyak justru keunggulan keyboard, yang disebut « le piège ».",
      },
      {
        q: "Quelle est la position de l'auteur ?",
        opts: ["Il faut combiner l'écriture manuscrite et le clavier selon les besoins.", "Il faut interdire les écrans dans les salles de classe.", "L'écriture manuscrite est devenue inutile à l'ère numérique."],
        explain: "Melarang layar adalah « l'excès inverse »; kuncinya « savoir à quel moment chacune est la plus utile » dan mempelajari keduanya.",
      },
    ],
  ),
  ...eLong(
    1,
    "Le retour de la consigne\nIl fut un temps où rapporter ses bouteilles vides à l'épicier était un geste banal. Le client payait quelques centimes de plus à l'achat, qu'il récupérait en rendant la bouteille, ensuite lavée et remplie à nouveau. Avec l'arrivée des emballages jetables, cette pratique a presque disparu. Elle connaît pourtant un retour remarqué, porté par de petites entreprises régionales.\nLe principe paraît simple, mais il ne faut pas confondre réemploi et recyclage. Recycler une bouteille en verre, c'est la broyer puis la fondre à très haute température pour en fabriquer une nouvelle, ce qui consomme beaucoup d'énergie. La réemployer, c'est simplement la laver. D'après les acteurs de la filière, une même bouteille peut ainsi resservir de nombreuses fois.\nEncore faut-il que le système soit organisé à l'échelle locale. Si les bouteilles doivent parcourir des centaines de kilomètres pour être lavées, l'avantage écologique disparaît en grande partie. C'est pourquoi les projets qui réussissent reposent sur un réseau de producteurs, de commerces et de centres de lavage situés dans une même région.\nReste un obstacle de taille : les habitudes. Les consommateurs doivent penser à conserver leurs bouteilles et à les rapporter, et les magasins doivent accepter de les stocker. Les initiateurs de ces projets en sont conscients. Ils misent sur la simplicité, avec des points de collecte nombreux, et sur l'attachement des consommateurs aux circuits courts.",
    [
      {
        q: "Quelle différence le texte établit-il entre réemploi et recyclage ?",
        opts: ["Le réemploi consiste à laver la bouteille, le recyclage à la refondre.", "Le recyclage consomme moins d'énergie que le réemploi.", "Le réemploi n'est possible qu'une seule fois par bouteille."],
        explain: "« Recycler… c'est la broyer puis la fondre… La réemployer, c'est simplement la laver. » Daur ulang justru « consomme beaucoup d'énergie ».",
      },
      {
        q: "À quelle condition la consigne reste-t-elle avantageuse pour l'environnement ?",
        opts: ["Si les bouteilles sont lavées près de l'endroit où elles sont utilisées", "Si les consommateurs acceptent de payer plus cher", "Si les bouteilles sont en plastique plutôt qu'en verre"],
        explain: "« Encore faut-il que le système soit organisé à l'échelle locale » : jika botol menempuh ratusan kilometer, keuntungannya hilang. Encore faut-il que + subjonctif = syarat.",
      },
    ],
  ),
  // Menengah
  ...eLong(
    2,
    "Le hasard au service de la démocratie ?\nConfier une décision politique à des citoyens tirés au sort : l'idée peut sembler saugrenue. Elle est pourtant aussi ancienne que la démocratie elle-même, puisque dans l'Athènes antique, la plupart des magistratures étaient attribuées par tirage au sort. Longtemps oubliée, cette pratique revient sous la forme d'assemblées citoyennes, réunies pour débattre d'une question précise et formuler des propositions.\nLeurs partisans mettent en avant plusieurs vertus. D'abord, le tirage au sort permet de réunir des personnes que l'on n'entend guère dans le débat public : des ouvriers, des retraités, des jeunes sans diplôme, que l'élection tend à écarter au profit de profils plus aisés et plus diplômés. Ensuite, n'ayant ni carrière à défendre ni réélection à préparer, les participants seraient plus libres de changer d'avis. Les observateurs de ces assemblées sont d'ailleurs frappés par la qualité des délibérations : après avoir entendu des experts aux avis divergents, des citoyens qui n'avaient jamais réfléchi à une question parviennent à des positions nuancées, souvent éloignées de leurs convictions de départ.\nLes critiques, toutefois, ne manquent pas. La première porte sur la légitimité. Un élu rend des comptes à ses électeurs ; un citoyen tiré au sort ne rend de comptes à personne. Comment justifier que cent cinquante personnes, si représentatives soient-elles, décident pour des millions d'autres ? La deuxième critique vise l'influence des experts et des organisateurs, qui choisissent les intervenants et cadrent les débats. Enfin, l'expérience a parfois tourné à la déception : lorsque les propositions d'une assemblée sont ignorées ou largement modifiées par les responsables politiques, les participants ont le sentiment d'avoir été instrumentalisés.\nSans doute faut-il renoncer à voir dans le tirage au sort une alternative à l'élection. Il serait plus juste de le considérer comme un complément. Une assemblée citoyenne ne remplace pas un parlement, mais elle peut l'éclairer, à condition que les règles du jeu soient claires dès le départ : quelles questions lui sont confiées, et quel sort sera réservé à ses propositions. C'est à ce prix que le hasard pourra renforcer la confiance dans la démocratie, plutôt que de l'entamer davantage.",
    [
      {
        q: "Selon le texte, quel est l'un des avantages du tirage au sort ?",
        opts: ["Il donne la parole à des catégories sociales peu présentes parmi les élus.", "Il permet de choisir les citoyens les plus compétents.", "Il garantit que les propositions seront adoptées."],
        explain: "Undian mempertemukan « des personnes que l'on n'entend guère » (buruh, pensiunan, anak muda tanpa ijazah) yang cenderung tersisih lewat pemilu. Kompetensi tidak menjadi kriteria undian.",
      },
      {
        q: "Que constatent les observateurs de ces assemblées ?",
        opts: ["Les participants font évoluer leur opinion au fil des débats.", "Les participants restent fidèles à leurs convictions initiales.", "Les débats sont dominés par les plus diplômés."],
        explain: "Peserta sampai pada posisi « souvent éloignées de leurs convictions de départ » setelah mendengar pakar yang berbeda pendapat.",
      },
      {
        q: "Quelle critique porte sur la légitimité de ces assemblées ?",
        opts: ["Leurs membres n'ont de comptes à rendre à aucun électeur.", "Leurs membres sont trop peu nombreux pour débattre sérieusement.", "Leurs membres sont choisis par les experts."],
        explain: "« Un élu rend des comptes à ses électeurs ; un citoyen tiré au sort ne rend de comptes à personne. » Para pakar memilih narasumber (intervenants), bukan anggota.",
      },
      {
        q: "Quelle est la conclusion de l'auteur ?",
        opts: ["Le tirage au sort peut compléter l'élection si ses règles sont fixées clairement.", "Le tirage au sort devrait remplacer progressivement l'élection.", "Le tirage au sort a échoué et doit être abandonné."],
        explain: "« Renoncer à voir dans le tirage au sort une alternative… le considérer comme un complément… à condition que les règles du jeu soient claires dès le départ. »",
      },
    ],
  ),
  // Mahir
  ...eLong(
    3,
    "Éloge de l'amateur\nIl est devenu presque inconvenant de faire quelque chose sans viser l'excellence. Le coureur du dimanche mesure ses performances au moyen d'une montre connectée, le pianiste débutant compare ses progrès à ceux d'inconnus filmés en ligne, et le jardinier publie ses récoltes comme on présente un bilan. Nos loisirs, qui devaient nous délivrer de la logique du travail, semblent s'y être soumis à leur tour.\nOn aurait tort, pourtant, de mépriser l'amateur. Le mot, rappelons-le, vient du latin amator, « celui qui aime ». L'amateur n'est pas d'abord celui qui fait mal ; c'est celui qui fait par goût, sans y être contraint par la nécessité ou par l'ambition. C'est précisément ce désintéressement qui lui confère une liberté que le professionnel n'a pas. Ce dernier doit produire, satisfaire une clientèle, se conformer aux attentes ; l'amateur peut s'attarder, se tromper, recommencer, abandonner un projet sans avoir à s'en justifier.\nL'histoire des sciences offre d'ailleurs maints exemples de découvertes dues à des amateurs : astronomes scrutant le ciel depuis leur jardin, naturalistes consacrant leurs loisirs à décrire des espèces que nul n'avait remarquées. Aujourd'hui encore, des milliers de bénévoles contribuent à l'inventaire des oiseaux ou des papillons, fournissant aux chercheurs des données qu'aucun laboratoire ne pourrait collecter seul. Loin d'être l'envers du savoir, l'amateur en est souvent le socle.\nFaut-il en conclure que toute exigence serait suspecte ? Assurément pas. L'amateur sérieux est exigeant envers lui-même ; il s'entraîne, il cherche à progresser. Mais son exigence est d'une autre nature : elle ne se mesure ni en classements ni en nombre d'abonnés, elle se mesure au plaisir de comprendre et de bien faire. Ce que l'on peut regretter, ce n'est donc pas le désir de progresser, c'est que la comparaison permanente vienne gâter ce plaisir, au point que beaucoup renoncent à une activité dès lors qu'ils ne s'y sentent pas brillants.\nPeut-être faudrait-il réapprendre à faire les choses « en amateur », au sens noble du terme : non pas médiocrement, mais gratuitement. Dans une société qui évalue tout, consentir à pratiquer une activité pour le seul plaisir qu'elle procure relève presque de l'acte de résistance.",
    [
      {
        q: "Que reproche l'auteur à notre rapport actuel aux loisirs ?",
        opts: ["Ils sont gagnés par la logique de performance propre au travail.", "Ils occupent trop de place par rapport au travail.", "Ils sont devenus trop coûteux pour la plupart des gens."],
        explain: "Hobi « qui devaient nous délivrer de la logique du travail, semblent s'y être soumis » : jam pintar, perbandingan daring, panen dipamerkan seperti laporan kinerja.",
      },
      {
        q: "Pourquoi l'auteur rappelle-t-il l'étymologie du mot « amateur » ?",
        opts: ["Pour montrer que l'amateur se définit par le goût, et non par l'incompétence", "Pour prouver que les amateurs étaient plus nombreux dans l'Antiquité", "Pour critiquer l'usage du latin dans la langue courante"],
        explain: "Amator = « celui qui aime »; maka amatir « n'est pas d'abord celui qui fait mal ; c'est celui qui fait par goût ».",
      },
      {
        q: "Quelle fonction a le paragraphe consacré à l'histoire des sciences ?",
        opts: ["Illustrer l'apport réel des amateurs à la connaissance", "Montrer que les amateurs commettent beaucoup d'erreurs", "Opposer les scientifiques d'hier à ceux d'aujourd'hui"],
        explain: "Contoh astronom dan naturalis amatir mendukung kesimpulan « l'amateur en est souvent le socle » (fondasi pengetahuan). Perhatikan participe présent « scrutant », « consacrant ».",
      },
      {
        q: "Selon l'auteur, qu'est-ce qui est regrettable ?",
        opts: ["Que la comparaison permanente décourage ceux qui ne se sentent pas brillants", "Que les amateurs cherchent à progresser", "Que les professionnels méprisent les amateurs"],
        explain: "« Ce que l'on peut regretter, ce n'est donc pas le désir de progresser, c'est que la comparaison permanente vienne gâter ce plaisir » (regretter que + subjonctif). Keinginan maju justru tidak dipersoalkan.",
      },
    ],
  ),
  // Tambahan: Dasar
  ...eLong(
    1,
    "Le grand retour des jeux de société\nOn les croyait relégués au fond des placards, détrônés par les consoles et les smartphones. Pourtant, les jeux de société connaissent un regain d'intérêt spectaculaire. Les boutiques spécialisées se multiplient, des bars à jeux ouvrent dans de nombreuses villes, et les festivals consacrés au jeu attirent un public de plus en plus large.\nComment expliquer cet engouement ? Pour beaucoup de joueurs, la réponse tient en un mot : la rencontre. Autour d'une table, on se regarde, on discute, on rit, on se dispute parfois. Le jeu de société offre un moment partagé que les écrans, malgré leurs fonctions de discussion en ligne, peinent à reproduire. Plusieurs joueurs interrogés disent d'ailleurs y voir une pause bienvenue dans des journées passées devant un ordinateur.\nL'offre elle-même a profondément changé. Aux classiques fondés sur le hasard des dés se sont ajoutés des jeux de stratégie, d'enquête ou de coopération. Dans ces derniers, les joueurs ne s'affrontent plus : ils doivent s'entraider pour gagner ensemble contre le jeu. Cette catégorie séduit particulièrement les familles, car elle évite que les plus jeunes ne se découragent après une série de défaites.\nLes enseignants s'y intéressent aussi. Certains utilisent des jeux en classe pour travailler le calcul, le vocabulaire ou la logique, ou simplement pour apprendre aux élèves à respecter des règles et à attendre leur tour. Ils restent toutefois prudents : un jeu n'est pas une leçon, et son intérêt pédagogique dépend largement de la manière dont l'enseignant l'accompagne.\nReste un frein, que reconnaissent les passionnés eux-mêmes : le prix. Une boîte récente coûte souvent plusieurs dizaines d'euros, ce qui explique le succès des ludothèques, ces lieux où l'on peut jouer sur place ou emprunter des jeux comme on emprunte des livres.",
    [
      {
        q: "Selon les joueurs interrogés, qu'apportent surtout les jeux de société ?",
        opts: ["Un moment de rencontre partagé autour d'une table", "Un entraînement efficace au calcul et à la logique", "Une nouvelle façon d'utiliser les écrans"],
        explain: "Bagi banyak pemain, jawabannya « la rencontre » : bertatap muka, mengobrol, tertawa bersama. Latihan berhitung dan logika adalah pemanfaatan oleh guru, bukan alasan para pemain; layar justru disebut « peinent à reproduire » kebersamaan itu.",
      },
      {
        q: "Pourquoi les jeux coopératifs plaisent-ils particulièrement aux familles ?",
        opts: ["Les plus jeunes se découragent moins, puisque tous gagnent ou perdent ensemble.", "Ils coûtent moins cher que les jeux classiques.", "Ils reposent entièrement sur le hasard des dés."],
        explain: "Para pemain « doivent s'entraider pour gagner ensemble », sehingga anak kecil tidak patah semangat setelah kalah berkali-kali (éviter que… ne + subjonctif, ne explétif). Harga disebut sebagai hambatan semua permainan, dan dadu adalah ciri permainan klasik.",
      },
    ],
  ),
  // Tambahan: Menengah
  ...eLong(
    2,
    "Écrire clair, une question de droit ?\n« Nous vous informons que, sous réserve de la production des pièces justificatives mentionnées à l'article 4, votre demande est susceptible de faire l'objet d'un examen dans les meilleurs délais. » Qui n'a jamais reçu un courrier de ce genre, et dû le relire trois fois pour en saisir le sens ? Plusieurs administrations se sont engagées dans une démarche de « langage clair » : phrases courtes, vocabulaire courant, informations essentielles placées en tête.\nLes partisans de cette démarche y voient bien plus qu'une question de style. Un courrier incompréhensible n'est pas seulement désagréable ; il peut priver une personne de ses droits. Celui qui ne comprend pas qu'il doit envoyer un document avant une date précise risque de perdre une aide à laquelle il pouvait prétendre. Or, ce sont souvent les personnes les plus fragiles, celles qui maîtrisent mal l'écrit ou la langue française, qui en font les frais. Écrire clairement serait donc une exigence d'égalité.\nLes réticences ne manquent pourtant pas. Certains juristes craignent qu'à force de simplifier, on ne sacrifie la précision. Un terme juridique n'est pas un caprice : il a un sens exact, fixé par les textes et la jurisprudence, et le remplacer par un mot courant peut créer des ambiguïtés, voire des contentieux. D'autres dénoncent une forme de condescendance : réduire chaque message à des phrases de dix mots reviendrait à traiter les usagers comme des enfants.\nCes objections méritent d'être entendues, mais elles reposent en partie sur une confusion. Écrire clair ne signifie pas écrire pauvre. Il s'agit moins de supprimer les termes techniques que de les expliquer, moins de raccourcir à tout prix que d'organiser l'information selon les besoins du lecteur. Un courrier peut citer l'article de loi applicable et indiquer, juste en dessous, ce que la personne doit faire concrètement et avant quelle date.\nEncore faut-il que les agents soient formés à cette écriture, plus exigeante qu'il n'y paraît. Car il est toujours plus facile de recopier un modèle ancien que de se demander ce que le destinataire a réellement besoin de savoir.",
    [
      {
        q: "Pourquoi les partisans du langage clair y voient-ils une exigence d'égalité ?",
        opts: ["Un courrier obscur peut faire perdre leurs droits aux personnes qui maîtrisent mal l'écrit.", "Tous les usagers doivent recevoir des courriers de même longueur.", "Les agents ont droit à des modèles de lettres plus simples."],
        explain: "Surat yang tak terpahami « peut priver une personne de ses droits », dan yang paling dirugikan adalah « les personnes les plus fragiles ». Panjang surat yang seragam tidak dibahas, dan yang dibela adalah hak warga penerima surat, bukan hak pegawai.",
      },
      {
        q: "Comment l'auteur répond-il à la crainte de perdre en précision juridique ?",
        opts: ["On peut garder les termes techniques, à condition de les expliquer.", "Il faut remplacer tous les termes juridiques par des mots courants.", "Le langage clair crée inévitablement des contentieux."],
        explain: "« Il s'agit moins de supprimer les termes techniques que de les expliquer » : pasal hukum tetap dikutip, lalu dijelaskan. Mengganti semua istilah hukum adalah yang dikhawatirkan para ahli hukum, dan sengketa hanya disebut sebagai risiko penggantian istilah, bukan akibat pasti.",
      },
    ],
  ),
  // Tambahan: Mahir
  ...eLong(
    3,
    "L'original et sa copie\nLorsqu'une grotte ornée devient trop fragile pour accueillir des visiteurs, on la ferme et l'on en construit une réplique à proximité. Les peintures y sont reproduites au millimètre, l'humidité et la pénombre soigneusement imitées. Les visiteurs ressortent émerveillés. Et pourtant, une gêne persiste, que l'on peine à formuler : ce qu'ils ont vu, était-ce bien la grotte ?\nLa question n'est pas nouvelle. Au siècle dernier déjà, des penseurs s'inquiétaient de ce que la reproduction technique ferait subir aux œuvres. Une photographie de tableau peut circuler partout et être vue par des millions de personnes ; mais elle perd, disait-on, ce que l'original possède d'unique : sa présence ici et maintenant, l'épaisseur du temps qui s'est déposée sur lui. C'est ce que l'on appelait son « aura ».\nOn aurait tort de balayer cette intuition d'un revers de main. Il suffit d'observer les visiteurs d'un grand musée se presser devant un tableau célèbre, dont ils connaissent pourtant chaque détail grâce à des reproductions bien plus nettes que ce qu'ils parviendront à distinguer par-dessus les épaules de leurs voisins. Ce n'est pas l'image qu'ils viennent chercher ; c'est la rencontre avec l'objet même, celui que la main du peintre a touché.\nFaut-il pour autant tenir la copie pour une imposture ? Ce serait oublier qu'elle peut être la condition même de la survie de l'original. La réplique d'une grotte permet de transmettre ce que la grotte, ouverte au public, n'aurait pas tardé à perdre. Elle n'usurpe pas la place de l'œuvre ; elle la protège en s'interposant. Encore faut-il qu'elle ne prétende pas être ce qu'elle n'est pas. La copie honnête est celle qui se déclare comme telle et renvoie à un original dont elle reconnaît la préséance.\nPeut-être faut-il alors déplacer la question. L'émotion que suscite l'original tient moins à ce que l'on voit qu'à ce que l'on sait. Montrez à un amateur une copie parfaite en lui assurant qu'il s'agit de l'original, et il éprouvera le même frisson ; révélez-lui la supercherie, et le frisson s'évanouira, alors même que rien, sous ses yeux, n'aura changé. L'aura n'est donc pas une propriété physique de l'objet : elle naît de notre rapport à l'histoire. Ce qui ne la rend pas illusoire, mais oblige à reconnaître qu'elle se loge en nous autant que dans l'œuvre.",
    [
      {
        q: "Que montre l'exemple des visiteurs qui se pressent devant un tableau célèbre ?",
        opts: ["Ils recherchent la présence de l'objet original plutôt que son image.", "Ils voient le tableau plus nettement qu'en reproduction.", "Ils ignorent qu'il existe des reproductions du tableau."],
        explain: "« Ce n'est pas l'image qu'ils viennent chercher ; c'est la rencontre avec l'objet même. » Reproduksi justru disebut « bien plus nettes » daripada yang terlihat di museum, dan para pengunjung sudah mengenal tiap detail lukisan dari reproduksi itu.",
      },
      {
        q: "Quelle conclusion l'auteur tire-t-il sur l'« aura » ?",
        opts: ["Elle dépend de ce que nous savons de l'objet, sans être pour autant illusoire.", "Elle est une propriété physique qu'une copie parfaite peut reproduire.", "Elle n'est qu'une illusion dont il faudrait se débarrasser."],
        explain: "Aura « n'est donc pas une propriété physique » dan muncul dari « notre rapport à l'histoire » ; namun « ce qui ne la rend pas illusoire ». Jadi aura bukan sifat fisik yang bisa direproduksi salinan sempurna, dan penulis justru menolak menyebutnya ilusi yang harus dibuang.",
      },
    ],
  ),
];

const texteCourt: Question[] = [
  // Dasar
  ...eCourt(1, "Médiathèque des Tilleuls – Nouveau service\nÀ partir de janvier, les usagers pourront emprunter des instruments de musique (guitares, ukulélés, claviers) pour une durée de trois semaines. Le prêt est ouvert à tous les abonnés ; les mineurs devront toutefois être accompagnés d'un parent au moment de l'emprunt. Une caution de cent euros sera demandée.", [
    {
      q: "Que doit faire un mineur qui souhaite emprunter un instrument ?",
      opts: ["Venir avec l'un de ses parents", "Payer une caution plus élevée", "Attendre d'avoir une carte adulte"],
      explain: "« Les mineurs devront toutefois être accompagnés d'un parent. » Jaminan seratus euro berlaku untuk semua, dan peminjaman terbuka bagi semua anggota.",
    },
  ]),
  ...eCourt(1, "Les ventes de vélos-cargos progressent dans les grandes villes. Équipés d'un large coffre, ces vélos séduisent surtout les familles, qui les utilisent pour emmener les enfants à l'école ou pour faire les courses. Leur prix, souvent élevé, reste cependant un frein, si bien que plusieurs municipalités proposent des aides à l'achat.", [
    {
      q: "Quel obstacle au développement du vélo-cargo le texte mentionne-t-il ?",
      opts: ["Son prix", "Son poids", "Le manque de pistes cyclables"],
      explain: "« Leur prix, souvent élevé, reste cependant un frein » (frein di sini berarti hambatan). Berat dan jalur sepeda tidak disebut.",
    },
  ]),
  ...eCourt(1, "Madame, Monsieur,\nAbonnée à votre revue depuis de nombreuses années, je constate avec regret que la place accordée aux reportages de terrain ne cesse de se réduire au profit d'entretiens avec des personnalités. Je ne doute pas que ces entretiens attirent de nouveaux lecteurs ; je crains seulement qu'ils ne fassent fuir les anciens.", [
    {
      q: "Que reproche la lectrice à la revue ?",
      opts: ["De privilégier les entretiens au détriment des reportages", "D'avoir perdu de nombreux nouveaux lecteurs", "D'avoir augmenté le prix de l'abonnement"],
      explain: "Reportase berkurang « au profit d'entretiens avec des personnalités ». « Je crains… qu'ils ne fassent fuir » : craindre que + subjonctif dengan ne explétif (bukan negasi).",
    },
  ]),
  // Menengah
  ...eCourt(2, "On présente volontiers le covoiturage comme la solution miracle aux embouteillages. Encore faudrait-il que les trajets coïncident. Or, entre les horaires décalés, les enfants à déposer et les courses du soir, les déplacements quotidiens se prêtent mal au partage. Le covoiturage fonctionne bien pour les longues distances ; pour aller travailler, il reste l'exception.", [
    {
      q: "Quelle est l'idée principale du texte ?",
      opts: ["Le covoiturage convient mal aux trajets quotidiens, trop variables.", "Le covoiturage est la meilleure solution contre les embouteillages.", "Le covoiturage est trop cher pour les longues distances."],
      explain: "« Encore faudrait-il que les trajets coïncident » memperkenalkan keberatan: perjalanan harian « se prêtent mal au partage ». Untuk jarak jauh justru « fonctionne bien ».",
    },
  ]),
  ...eCourt(2, "Les entreprises qui affichent les plus grandes ambitions écologiques ne sont pas toujours celles qui polluent le moins. Certaines consacrent davantage de moyens à leur communication qu'à la transformation réelle de leurs pratiques : c'est ce que l'on appelle l'écoblanchiment. Pour le repérer, mieux vaut se fier aux chiffres vérifiés par des organismes indépendants qu'aux slogans.", [
    {
      q: "Selon le texte, comment repérer l'écoblanchiment ?",
      opts: ["En s'appuyant sur des données contrôlées de façon indépendante", "En comparant les slogans des différentes entreprises", "En privilégiant les entreprises aux ambitions les plus affichées"],
      explain: "« Mieux vaut se fier aux chiffres vérifiés par des organismes indépendants qu'aux slogans. » Ambisi yang paling digembar-gemborkan justru tidak menjamin polusi rendah.",
    },
  ]),
  ...eCourt(2, "Le musée a choisi de ne plus interdire les photographies dans ses salles. Sa direction a longtemps redouté que les visiteurs, occupés à photographier les œuvres, ne prennent plus le temps de les regarder. Elle a fini par juger cette interdiction impossible à faire respecter et, surtout, contraire à sa mission, qui est de faire connaître ses collections au plus grand nombre.", [
    {
      q: "Pourquoi le musée autorise-t-il désormais les photos ?",
      opts: ["L'interdiction était difficile à appliquer et allait contre sa mission.", "Les visiteurs regardent mieux les œuvres en les photographiant.", "Les photos rapportent de l'argent au musée."],
      explain: "Dua alasan: « impossible à faire respecter » dan « contraire à sa mission ». Kekhawatiran bahwa pengunjung tidak lagi melihat karya adalah alasan lama untuk melarang.",
    },
  ]),
  // Mahir
  ...eCourt(3, "Il paraît que nous n'avons jamais eu autant de temps libre. Les machines lavent notre linge, les applications commandent nos repas, les algorithmes choisissent nos films. Curieusement, jamais nous ne nous sommes plaints aussi souvent de manquer de temps. À croire que le temps gagné se dépense aussitôt, comme ces augmentations de salaire que l'on n'a pas vues passer.", [
    {
      q: "Que suggère l'auteur ?",
      opts: ["Le temps libéré par la technique est aussitôt absorbé par d'autres occupations.", "Les machines nous font perdre plus de temps qu'elles ne nous en font gagner.", "Nous disposons enfin de suffisamment de temps libre."],
      explain: "« Il paraît que… » dan « curieusement » bernada ironis; « le temps gagné se dépense aussitôt ». Teks tidak menyatakan mesin membuang waktu lebih banyak.",
    },
  ]),
  ...eCourt(3, "Que l'on se rassure : la réforme, nous dit-on, ne coûtera rien à personne. Les écoles fermées seront « regroupées », les postes supprimés « redéployés », et les familles qui devront faire une heure de trajet bénéficieront d'une « offre de transport renforcée ». Rarement une économie aura été si soigneusement présentée comme un progrès.", [
    {
      q: "Quelle est l'attitude de l'auteur envers la réforme ?",
      opts: ["Il dénonce, par l'ironie, un vocabulaire qui masque des suppressions.", "Il approuve le regroupement des écoles.", "Il reproche à la réforme de coûter trop cher."],
      explain: "Tanda kutip mengambil jarak dari istilah resmi yang menghaluskan penutupan; kalimat terakhir menyebutnya « une économie… présentée comme un progrès ». Ia tidak mengkritik biaya, justru penghematannya.",
    },
  ]),
  ...eCourt(3, "Certes, la traduction automatique ne remplacera pas de sitôt le traducteur littéraire. Il n'en demeure pas moins qu'elle a profondément transformé le métier : les traducteurs consacrent une part croissante de leur temps à corriger des textes prétraduits, souvent pour une rémunération moindre.", [
    {
      q: "Selon le texte, quel effet la traduction automatique a-t-elle sur le métier ?",
      opts: ["Les traducteurs corrigent davantage de textes prétraduits, pour un revenu moindre.", "Les traducteurs littéraires ont presque disparu.", "Les traducteurs sont mieux payés grâce à la machine."],
      explain: "« Certes… Il n'en demeure pas moins que… » : konsesi lalu penegasan. Penerjemah sastra belum tergantikan, tetapi kerjanya bergeser ke koreksi « pour une rémunération moindre ».",
    },
  ]),
  // Tambahan: Dasar
  ...eCourt(1, "Résidence Les Glycines – Information aux résidents\nUn bac marron destiné aux déchets alimentaires sera prochainement installé dans le local à poubelles. Chaque logement recevra gratuitement un petit seau et des sacs compostables. Merci de ne pas déposer de sacs en plastique dans le bac marron : ils empêchent le compostage. Des sacs compostables supplémentaires sont disponibles auprès du gardien.", [
    {
      q: "Que demande-t-on aux résidents d'éviter ?",
      opts: ["Mettre des sacs en plastique dans le bac marron", "Demander des sacs supplémentaires au gardien", "Utiliser le petit seau fourni"],
      explain: "« Merci de ne pas déposer de sacs en plastique dans le bac marron » karena menghambat pengomposan. Meminta kantong ke penjaga gedung justru dianjurkan, dan ember kecil dibagikan gratis untuk dipakai.",
    },
  ]),
  ...eCourt(1, "Plusieurs bibliothèques municipales ont supprimé les amendes pour retard. Contrairement à ce que redoutaient certains bibliothécaires, les livres ne sont pas rendus plus tard qu'avant. Surtout, d'anciens lecteurs, qui n'osaient plus revenir à cause d'une dette parfois minime, ont repris leur carte.", [
    {
      q: "Quel effet positif de la mesure le texte met-il surtout en avant ?",
      opts: ["Le retour d'anciens lecteurs qui évitaient la bibliothèque", "Des livres rendus beaucoup plus vite qu'avant", "Une hausse des recettes des bibliothèques"],
      explain: "« Surtout » menandai efek utama: pembaca lama yang malu karena utang kecil « ont repris leur carte ». Buku hanya disebut « pas rendus plus tard » (tidak lebih lambat), bukan lebih cepat; kenaikan pendapatan sama sekali tidak disebut.",
    },
  ]),
  // Tambahan: Mahir
  ...eCourt(3, "Notre service a enfin trouvé la parade à la multiplication des réunions : une réunion hebdomadaire consacrée à la réduction du nombre de réunions. Elle dure une heure, rassemble tous les chefs d'équipe et donne lieu à un compte rendu, qu'il faudra bien entendu présenter lors d'une réunion ultérieure. Les progrès sont, paraît-il, encourageants.", [
    {
      q: "Quelle est l'attitude de l'auteur ?",
      opts: ["Il souligne avec ironie une solution qui reproduit le problème qu'elle prétend résoudre.", "Il se réjouit sincèrement des progrès accomplis par son service.", "Il propose de supprimer les comptes rendus de réunion."],
      explain: "Rapat untuk mengurangi rapat, yang laporannya dibahas di rapat berikutnya, adalah absurditas yang disengaja; « bien entendu » dan « paraît-il » menandai ironi. Jadi penulis tidak sungguh-sungguh gembira, dan ia tidak mengajukan usul apa pun, termasuk menghapus laporan.",
    },
  ]),
  ...eCourt(3, "Que l'évaluation des articles scientifiques par les pairs soit lente, imparfaite et parfois complaisante, nul ne le conteste. Il ne s'ensuit pas qu'il faille y renoncer, à moins de lui trouver un substitut qui ait fait ses preuves.", [
    {
      q: "Quelle est la position de l'auteur ?",
      opts: ["Il reconnaît les défauts du système, mais refuse de l'abandonner sans meilleure solution.", "Il estime que l'évaluation par les pairs doit être supprimée.", "Il nie que l'évaluation par les pairs ait des défauts."],
      explain: "« Que… soit…, nul ne le conteste » adalah konsesi (kekurangannya diakui); « Il ne s'ensuit pas qu'il faille y renoncer » = tidak berarti harus ditinggalkan, kecuali ada pengganti yang teruji. Jadi ia tidak meminta penghapusan, dan juga tidak menyangkal kekurangannya.",
    },
  ]),
];

// ================================================================
// Production écrite: synthèse
// ================================================================

const synthese: Question[] = [
  // Dasar
  synth(
    1,
    "Document 1 – Jardins partagés : bien plus que des légumes\nDans les quartiers denses, les jardins partagés se multiplient sur des terrains laissés à l'abandon. Les habitants y cultivent légumes et fleurs sur de petites parcelles, mais l'essentiel est ailleurs, selon les associations qui les animent : ces lieux créent du lien entre voisins qui ne se parlaient pas, entre générations et entre cultures. Les personnes âgées y transmettent leurs savoirs aux enfants, les nouveaux arrivants s'y font des connaissances. Certains jardins accueillent aussi des écoles, qui y organisent des ateliers sur les saisons des fruits et légumes.\n\nDocument 2 – « Il ne faut pas surestimer leur rôle alimentaire »\nPour l'agronome Claire Mathon, les jardins partagés ne nourriront pas les villes. « Leurs récoltes restent modestes, et certains sols urbains, pollués par d'anciennes activités industrielles, doivent être analysés avant toute culture. » Elle leur reconnaît en revanche un intérêt écologique : ils favorisent la présence d'insectes pollinisateurs et limitent la chaleur en été. Elle regrette toutefois que beaucoup de projets soient menacés dès qu'un promoteur s'intéresse au terrain, faute de statut durable.",
    ["Mengelompokkan per gagasan: peran pangan yang terbatas, peran sosial, peran ekologis, kerapuhan."],
    "Les jardins partagés, des lieux de lien plus que de production\nLes jardins partagés, qui se développent sur des friches urbaines, suscitent l'intérêt des habitants comme des spécialistes. Quel est leur véritable apport à la ville ?\nLes deux documents s'accordent d'abord sur leur faible rôle alimentaire. Issues de petites parcelles, les récoltes demeurent modestes, et la pollution de certains sols, héritée de l'industrie, impose des analyses préalables.\nLeur intérêt principal est donc ailleurs. Sur le plan social, ces espaces favorisent les rencontres entre voisins, entre générations et entre cultures : les anciens y transmettent leur savoir-faire aux plus jeunes, tandis que les nouveaux habitants y tissent des relations. Ces lieux rapprochent ainsi des personnes qui, sans eux, se côtoieraient sans jamais se parler. Ils jouent également un rôle éducatif, puisque des écoles y initient les élèves au rythme des saisons. Sur le plan écologique, enfin, ils attirent les insectes pollinisateurs et atténuent la chaleur estivale.\nCes jardins n'en restent pas moins fragiles. Dépourvus de statut durable, nombre d'entre eux sont menacés dès qu'un projet immobilier convoite leur terrain.\nEn définitive, si les jardins partagés ne sauraient nourrir les citadins, ils contribuent à rendre la ville plus conviviale et plus agréable à vivre, pour peu que leur existence soit protégée sur le long terme.",
  ),
  synth(
    1,
    "Document 1 – Apprendre une langue en cinq minutes par jour ?\nLes applications d'apprentissage des langues comptent des millions d'utilisateurs. Leur succès repose sur une recette simple : des exercices très courts, des points et des badges pour récompenser la régularité, et des rappels quotidiens envoyés sur le téléphone. Leurs concepteurs soulignent qu'elles rendent l'apprentissage accessible à tous, souvent gratuitement, et à toute heure. « La régularité compte davantage que la durée », affirme le fondateur d'une jeune entreprise du secteur.\n\nDocument 2 – L'avis d'une enseignante\nProfesseure de langues dans un centre de formation pour adultes, Hélène Brunet observe que beaucoup d'utilisateurs abandonnent au bout de quelques semaines, une fois l'effet de nouveauté passé. Par ailleurs, ces outils exercent avant tout la reconnaissance de mots et de phrases toutes faites. « On apprend à répondre à l'application, pas à converser avec une personne », résume-t-elle. Elle les recommande néanmoins en complément d'un cours, pour réviser le vocabulaire entre deux séances.",
    ["Tidak menyalin kutipan langsung; « La régularité compte davantage que la durée » harus diparafrasa."],
    "Les applications de langues : un outil utile mais insuffisant\nGrâce aux applications, apprendre une langue semble désormais à la portée de tous. Ces outils permettent-ils pour autant d'acquérir réellement une langue étrangère ?\nLeurs atouts sont indéniables. Gratuites pour la plupart et utilisables à tout moment, elles démocratisent l'apprentissage. Leur format ludique, fondé sur des exercices brefs, des récompenses et des notifications quotidiennes, vise à installer une pratique régulière, que leurs promoteurs jugent plus efficace que de longues séances espacées. L'assiduité primerait ainsi sur la durée de chaque session.\nCette motivation s'avère toutefois fragile : selon une enseignante qui forme des adultes, de nombreux apprenants abandonnent au bout de quelques semaines, une fois la nouveauté dissipée. En outre, les compétences développées restent limitées. Les exercices sollicitent essentiellement la reconnaissance de mots isolés et d'expressions figées, au détriment de la véritable interaction orale avec un interlocuteur. Autrement dit, l'utilisateur apprend à satisfaire la machine plutôt qu'à dialoguer avec autrui.\nCes applications ne sont pas pour autant dépourvues d'intérêt pédagogique. Loin de remplacer l'enseignant, elles trouvent leur place en complément d'un cours, notamment pour consolider le vocabulaire entre deux séances.\nAinsi, si les applications rendent l'apprentissage plus accessible et plus régulier, elles ne suffisent pas, à elles seules, à former des locuteurs capables de communiquer.",
  ),
  // Menengah
  synth(
    2,
    "Document 1 – Supprimer les devoirs pour réduire les inégalités ?\nDans une tribune, un collectif d'enseignants demande la fin des devoirs écrits à l'école primaire. Selon eux, le travail à la maison creuse les écarts entre élèves : certains enfants sont aidés par des parents disponibles et diplômés, voire par des cours particuliers payants, tandis que d'autres se retrouvent seuls face à des exercices qu'ils n'ont pas compris en classe. Les devoirs deviennent aussi une source de conflits familiaux, le soir, après une longue journée.\n\nDocument 2 – Le point de vue d'un chercheur\nPour Marc Delorme, chercheur en sciences de l'éducation, supprimer purement et simplement les devoirs serait une erreur. Un travail personnel bref, régulier et adapté permet de consolider les apprentissages et de développer l'autonomie, une compétence indispensable au collège. Le problème ne réside donc pas dans les devoirs eux-mêmes, mais dans le lieu où ils sont faits. Il plaide pour des « études » organisées à l'école après la classe, encadrées par des adultes formés, afin que chaque élève bénéficie de la même aide.",
    ["Menunjukkan titik temu kedua dokumen (masalahnya ketimpangan kondisi), bukan hanya pertentangannya."],
    "Les devoirs à la maison : supprimer ou déplacer ?\nLa question des devoirs à l'école primaire divise enseignants et chercheurs. Faut-il y renoncer au nom de l'égalité, ou en repenser les modalités ?\nPour un collectif d'enseignants, le travail à la maison accentue les inégalités scolaires. En effet, la réussite des exercices dépend largement de l'environnement familial : tandis que certains élèves bénéficient de l'aide de parents diplômés, voire de cours particuliers, d'autres affrontent seuls des notions mal comprises. À cela s'ajoutent les tensions familiales que suscitent ces devoirs en fin de journée.\nUn chercheur en sciences de l'éducation reconnaît ce problème, mais refuse d'en conclure à la suppression des devoirs. Selon lui, un travail personnel court, régulier et adapté demeure utile pour ancrer les connaissances et préparer les élèves à l'autonomie qu'exigera le collège.\nLes deux points de vue convergent néanmoins : ce ne sont pas les devoirs en tant que tels qui posent problème, mais les conditions inégales dans lesquelles ils sont réalisés. C'est pourquoi le chercheur préconise d'organiser, après la classe, des temps d'étude encadrés par des adultes formés, garantissant à tous les élèves un accompagnement identique.\nLe débat porte donc moins sur l'existence des devoirs que sur le lieu où s'effectue ce travail personnel et sur l'encadrement dont bénéficient les élèves.",
  ),
  synth(
    2,
    "Document 1 – Musées gratuits : un bilan en demi-teinte\nDepuis que la ville de Valmont a rendu ses musées municipaux gratuits, leur fréquentation a fortement augmenté. Une étude commandée par la municipalité nuance toutefois ce succès : la hausse s'explique surtout par des visites plus fréquentes de personnes qui allaient déjà au musée, souvent diplômées et habitant le centre-ville. La part des visiteurs issus des quartiers populaires, elle, n'a presque pas évolué.\n\nDocument 2 – « Le prix n'est pas le principal obstacle »\nSelon la sociologue de la culture Anne Kervella, beaucoup de personnes ne fréquentent pas les musées parce qu'elles ont le sentiment que « ce n'est pas pour elles ». Pour lever cette barrière symbolique, la gratuité ne suffit pas : il faut aller vers les publics, grâce à des médiateurs, à des partenariats avec les écoles et les associations de quartier, ou à des expositions hors les murs. Or, ces actions coûtent cher, et la gratuité prive les musées d'une partie des recettes qui permettraient de les financer.",
    ["Menghubungkan fakta dokumen 1 dengan penjelasan dokumen 2 (Ce constat s'explique par…)."],
    "La gratuité des musées suffit-elle à démocratiser la culture ?\nRendre les musées gratuits apparaît souvent comme le meilleur moyen de les ouvrir à tous. Les deux documents invitent pourtant à s'interroger sur l'efficacité réelle de cette mesure.\nCertes, la suppression du droit d'entrée entraîne une nette progression de la fréquentation, comme en témoigne l'exemple de Valmont. Ce succès apparent masque néanmoins une réalité moins favorable : l'augmentation tient principalement au retour plus fréquent d'un public déjà familier des musées, généralement diplômé et citadin, alors que les habitants des quartiers populaires restent toujours aussi peu nombreux.\nCe constat s'explique par la nature de l'obstacle. D'après une sociologue, le renoncement au musée relève moins du coût que d'un sentiment d'exclusion, la conviction que ces lieux sont réservés à d'autres. Lever cette barrière symbolique suppose d'aller au-devant des publics éloignés : recours à des médiateurs, collaborations avec les écoles et les associations, expositions organisées hors des musées.\nOr, ces initiatives exigent des moyens importants, alors même que la gratuité ampute les recettes des établissements. La mesure risque ainsi de priver les musées des ressources nécessaires à la conquête de nouveaux publics.\nEn somme, la gratuité accroît la fréquentation sans pour autant diversifier les visiteurs ; la démocratisation culturelle passe surtout par un travail de médiation, dont le financement reste à garantir.",
  ),
  // Mahir
  synth(
    3,
    "Document 1 – Tous dans la même bulle ?\nLes plateformes de musique et de vidéo recommandent à chaque utilisateur des contenus proches de ceux qu'il a déjà appréciés. Pour leurs détracteurs, ce fonctionnement enferme le public dans ses goûts et favorise les œuvres déjà populaires, au détriment des artistes moins connus et des productions en langues peu diffusées. À terme, préviennent-ils, l'offre culturelle risque de s'uniformiser, chacun consommant toujours davantage de ce qu'il connaît déjà.\n\nDocument 2 – Les algorithmes, boucs émissaires commodes ?\nUne équipe de chercheurs en sciences de l'information a analysé les habitudes d'écoute de plusieurs milliers d'utilisateurs. Ses conclusions sont plus nuancées : les recommandations font aussi découvrir des œuvres de niche, que les auditeurs n'auraient jamais trouvées en magasin. L'enfermement dépend surtout de l'usage : ceux qui explorent activement le catalogue diversifient leurs goûts, tandis que ceux qui se contentent des listes automatiques s'y cantonnent. Les chercheurs suggèrent d'imposer aux plateformes une part minimale d'œuvres locales dans leurs recommandations, sur le modèle des quotas appliqués à la radio.",
    ["Menyajikan kritik, nuansa, lalu usulan regulasi sebagai alur logis.", "Nominalisasi untuk merangkum (l'uniformisation, le cloisonnement, l'exploration)."],
    "Recommandations algorithmiques et diversité culturelle\nLes plateformes de musique et de vidéo orientent une large part de nos choix culturels grâce à leurs recommandations personnalisées. Faut-il y voir une menace pour la diversité des œuvres et des créateurs ?\nLe principe même de ces outils, qui proposent des contenus semblables à ceux que l'on apprécie déjà, nourrit de vives inquiétudes. On leur reproche de confiner chacun dans ses préférences et d'accroître la visibilité des succès établis, aux dépens des créateurs méconnus et des œuvres en langues minoritaires, au risque d'une uniformisation de l'offre.\nUne étude portant sur plusieurs milliers d'auditeurs tempère cependant ce diagnostic. Loin de se limiter aux titres populaires, les algorithmes donnent aussi accès à des œuvres confidentielles, naguère introuvables dans le commerce. Dès lors, le cloisonnement tiendrait moins à la technique qu'aux pratiques des utilisateurs : l'exploration active du catalogue élargit les goûts, alors que la consommation passive des sélections automatiques les restreint.\nReste à savoir comment préserver la diversité culturelle à l'ère numérique. Les chercheurs envisagent de contraindre les plateformes à inclure une proportion minimale de créations locales dans leurs suggestions, sur le modèle des quotas imposés aux stations de radio.\nAinsi, si les recommandations peuvent appauvrir l'horizon culturel, leurs effets dépendent largement de l'usage qui en est fait, et une régulation ciblée pourrait en limiter les dérives.",
  ),
  synth(
    3,
    "Document 1 – Piloter par les chiffres\nDans de nombreuses administrations, l'action des agents est désormais évaluée à l'aide d'indicateurs : délai de traitement des dossiers, taux de satisfaction des usagers, nombre d'interventions. Pour un cabinet de conseil spécialisé dans la gestion publique, ces outils rendent l'action publique plus transparente et permettent de comparer les services, de repérer les dysfonctionnements et de mieux répartir les moyens. « Ce qui n'est pas mesuré ne peut pas être amélioré », résume l'un de ses associés.\n\nDocument 2 – Quand l'indicateur devient l'objectif\nLe sociologue Paul Ferrand a enquêté dans plusieurs services publics. Il observe que, dès qu'un indicateur sert à évaluer ou à rémunérer, les agents s'efforcent d'améliorer le chiffre plutôt que la réalité qu'il est censé refléter : on traite en priorité les dossiers simples pour réduire les délais moyens, on écourte les échanges avec les usagers. Les aspects du travail difficiles à quantifier, comme l'écoute ou le conseil, finissent par être négligés. Il ne rejette pas la mesure, mais préconise d'associer les agents au choix des indicateurs et de les compléter par des évaluations qualitatives.",
    ["Conditionnel untuk melaporkan klaim tanpa memihak (ils accroîtraient…).", "Nominalisasi (la priorité accordée…, le raccourcissement…)."],
    "Les indicateurs chiffrés, outil de progrès ou source de dérives ?\nL'évaluation des services publics au moyen d'indicateurs chiffrés s'est largement généralisée. Ces instruments améliorent-ils réellement l'action publique ?\nLeurs défenseurs leur attribuent de nombreuses vertus. En quantifiant les délais, la satisfaction des usagers ou le volume d'activité, ils accroîtraient la transparence de l'administration, faciliteraient la comparaison entre services et permettraient de détecter les dysfonctionnements comme d'allouer plus judicieusement les ressources. La mesure apparaît ainsi comme la condition même de toute amélioration.\nUne enquête sociologique met toutefois au jour les effets pervers de cette logique. Dès lors qu'un indicateur conditionne l'évaluation ou la rémunération des agents, l'amélioration du chiffre tend à se substituer à celle du service rendu : priorité accordée aux dossiers les plus simples afin de réduire les délais moyens, raccourcissement des échanges avec le public. Les dimensions du travail rétives à la quantification, telles que l'écoute ou le conseil, se trouvent reléguées au second plan.\nLe sociologue ne conteste pas pour autant l'intérêt de la mesure. Il suggère d'en corriger les biais en associant les agents à la définition des indicateurs et en y adjoignant des évaluations qualitatives.\nEn définitive, les indicateurs constituent un outil de pilotage précieux, à condition de ne pas devenir une fin en soi au détriment de la qualité du service rendu.",
  ),
];

// ================================================================
// Production écrite: essai argumenté
// ================================================================

const essais: Question[] = [
  // Dasar
  essai(
    1,
    "Le blog des étudiants de votre université ouvre un débat : « Les applications peuvent-elles remplacer les cours de langue ? » Vous rédigez un article pour donner votre point de vue.",
    ["Judul artikel.", "Pengalaman pribadi sebagai contoh konkret."],
    "Applications de langues : un bon départ, pas une destination\nSur nos téléphones, les applications de langues promettent de nous rendre bilingues en quelques minutes par jour. Étudiante en lettres, je les utilise moi-même pour apprendre le coréen. Pourtant, je ne crois pas qu'elles puissent remplacer un véritable cours.\nCertes, leurs avantages sont réels. Elles sont gratuites ou peu coûteuses, disponibles à toute heure, et leur aspect ludique encourage la régularité. Pour un étudiant qui manque de temps ou d'argent, c'est une porte d'entrée précieuse. Grâce à elles, j'ai appris l'alphabet coréen en deux semaines, dans le bus qui me conduit à l'université.\nIl n'en demeure pas moins que parler une langue, ce n'est pas seulement reconnaître des mots. C'est réagir à une question imprévue, comprendre un accent, oser se tromper devant quelqu'un. Or, aucune application ne remplace l'échange avec un enseignant ou avec d'autres apprenants. Lors d'un voyage à Séoul, j'ai voulu commander un repas et je me suis rendu compte que mes centaines de points ne m'aidaient guère face à un serveur pressé.\nDe plus, un professeur explique, corrige et adapte son cours aux difficultés de chacun. Une application, elle, propose le même parcours à des millions d'utilisateurs, et ne peut expliquer une erreur qu'en termes très généraux.\nFaut-il pour autant opposer les deux ? Je ne le pense pas. L'idéal serait que les enseignants intègrent ces outils à leurs cours, par exemple pour réviser le vocabulaire entre deux séances, afin que le temps passé en classe soit consacré à ce que la machine ne sait pas faire : converser.\nEn somme, les applications sont un excellent point de départ, à condition de ne pas les confondre avec la destination.",
  ),
  essai(
    1,
    "Un magazine destiné aux parents d'élèves lance un appel à contributions : « Faut-il supprimer les devoirs à la maison à l'école primaire ? » Vous rédigez une contribution argumentée.",
    ["Usul konkret sebagai jalan tengah.", "Subjonctif setelah quelle que soit / pour que / afin que."],
    "Devoirs : changer de lieu plutôt que supprimer\nChaque soir, dans de nombreuses familles, le même scénario se répète : un enfant fatigué, un cahier ouvert, des parents qui ne savent pas toujours comment l'aider. Faut-il en finir avec les devoirs à la maison ? Pour ma part, je crois qu'il faut moins les supprimer que les faire autrement.\nIl faut d'abord reconnaître que les devoirs, tels qu'ils existent, sont injustes. Un enfant dont les parents sont enseignants ou disponibles le soir est bien plus favorisé qu'un enfant dont la mère rentre tard de son travail ou ne maîtrise pas la langue de l'école. Les devoirs, censés aider les élèves en difficulté, creusent ainsi les écarts qu'ils devraient réduire.\nPour autant, renoncer à tout travail personnel serait une erreur. Relire une leçon, refaire un exercice, apprendre une poésie : ces petites tâches permettent de fixer les connaissances et d'apprendre à travailler seul. Un élève qui n'a jamais fourni cet effort risque d'être désorienté au collège, où l'on attend de lui une véritable autonomie.\nLa solution me paraît donc résider dans le lieu et l'accompagnement. Pourquoi ne pas organiser, à la fin de la journée, une heure d'étude à l'école, encadrée par des enseignants ou des animateurs formés ? Chaque élève y bénéficierait de la même aide, quelle que soit sa situation familiale. Dans l'école primaire que j'ai fréquentée en Indonésie, une telle heure existait, et ma mère, qui travaillait tard, appréciait de retrouver des soirées plus sereines.\nEn conclusion, la question n'est pas de savoir s'il faut des devoirs, mais où et avec qui ils doivent être faits. Rendre le travail personnel équitable, c'est permettre à chaque enfant de progresser, et pas seulement à ceux qui ont la chance d'être aidés.",
  ),
  // Menengah
  essai(
    2,
    "Le conseil municipal de votre ville envisage de rendre gratuits tous les musées municipaux. Vous écrivez une lettre ouverte au maire, publiée dans le journal local, pour donner votre avis argumenté sur ce projet.",
    ["Format surat terbuka: sapaan, tujuan di awal, formule de politesse.", "Usul alternatif yang realistis (gratuité ciblée)."],
    "Monsieur le Maire,\nLe conseil municipal envisage de rendre gratuits l'ensemble des musées de notre ville. En tant qu'habitante attachée à la vie culturelle de notre commune, je tiens à saluer l'intention de ce projet, tout en vous faisant part de quelques réserves.\nNul ne contestera qu'un droit d'entrée, même modeste, peut dissuader une famille nombreuse ou un étudiant aux ressources limitées. La gratuité envoie en outre un message fort : le patrimoine appartient à tous. Il est donc probable que la fréquentation augmente sensiblement.\nEncore faudrait-il que ces nouveaux visiteurs soient ceux que l'on souhaite attirer. Il arrive que ce soient surtout les habitués qui reviennent plus souvent, tandis que ceux qui ne franchissent jamais la porte d'un musée continuent de s'en tenir éloignés. Car l'obstacle principal n'est pas toujours financier : bien des habitants pensent que ces lieux « ne sont pas faits pour eux ».\nPar ailleurs, la billetterie finance une partie des activités qui, précisément, permettent d'élargir le public : ateliers pour enfants, visites guidées en plusieurs langues, expositions dans les quartiers. Supprimer ces recettes sans les compenser reviendrait à affaiblir les outils mêmes de la démocratisation culturelle.\nC'est pourquoi je me permets de vous suggérer une solution intermédiaire : une gratuité ciblée, pour les moins de vingt-six ans et les personnes aux revenus modestes et, pour tous, le premier dimanche du mois, accompagnée d'un effort accru de médiation en direction des écoles et des associations de quartier.\nJe ne doute pas que vous partagiez l'objectif d'une culture ouverte à tous. Je souhaite simplement que les moyens choisis permettent réellement de l'atteindre.\nVeuillez agréer, Monsieur le Maire, l'expression de ma considération distinguée.\nDewi Lestari",
  ),
  essai(
    2,
    "Dans votre ville, un terrain libre doit accueillir soit un parc, soit un immeuble de logements sociaux. Le journal local ouvre ses colonnes aux lecteurs sur la question : « Faut-il sacrifier des espaces verts pour construire des logements ? » Vous rédigez un article argumenté.",
    ["Mempertimbangkan dua kebutuhan yang sama-sama sah sebelum menawarkan sintesis.", "Pertanyaan retoris dan kalimat penutup yang kuat."],
    "Espaces verts ou logements : sortir d'un faux dilemme\nSur l'ancien terrain de la gare de marchandises, la municipalité hésite entre un parc et un immeuble de logements sociaux. Le débat qui agite notre ville oppose deux besoins légitimes. Faut-il vraiment choisir entre se loger et respirer ?\nLe besoin de logements est indéniable. Des centaines de familles attendent un appartement à loyer modéré, parfois depuis des années, et beaucoup de jeunes actifs quittent la ville faute de pouvoir s'y loger. Renoncer à construire sur l'un des derniers terrains disponibles reviendrait à accepter que la ville soit réservée aux plus aisés.\nToutefois, les espaces verts ne sont pas un luxe. Lors des vagues de chaleur, les quartiers dépourvus d'arbres deviennent de véritables fournaises, et ce sont précisément les habitants des logements les plus denses, qui n'ont ni jardin ni résidence secondaire, qui en souffrent le plus. Un parc de proximité est aussi un lieu de rencontre et de jeu pour les enfants, ce qui contribue à la santé de tous.\nDès lors, plutôt que d'opposer ces deux exigences, ne pourrait-on pas les concilier ? Un immeuble moins étendu mais plus haut libérerait une partie du terrain pour un jardin ouvert au public. Les toits pourraient être végétalisés, et les cours plantées d'arbres. Encore faut-il que les élus acceptent de concevoir le projet autrement qu'en termes de surface à rentabiliser, et qu'ils y associent les riverains dès le départ.\nEn définitive, le véritable enjeu n'est pas de choisir entre la pierre et la verdure, mais d'inventer une densité habitable. Une ville qui loge sans étouffer : voilà ce que nous devrions exiger.",
  ),
  // Mahir
  essai(
    3,
    "Une revue culturelle consacre un numéro à la question suivante : « Faut-il imposer aux plateformes de musique et de vidéo de mettre en avant les œuvres locales ? » Vous rédigez une tribune argumentée.",
    ["Menguji argumen lawan dengan analisis, bukan hanya membantahnya (la transposition n'est pas aussi simple qu'il y paraît).", "Mempersoalkan definisi istilah kunci (« local »)."],
    "Quotas numériques : protéger la diversité sans la décréter\nJamais l'humanité n'a disposé d'un catalogue culturel aussi vaste. Pourtant, sur les plateformes de musique et de vidéo, ce sont souvent les mêmes titres, venus des mêmes pays, qui figurent en tête des recommandations. D'où l'idée d'obliger ces services à promouvoir une part minimale d'œuvres locales. Si l'intention est louable, encore faut-il s'interroger sur l'efficacité et les limites d'une telle mesure.\nIl convient d'abord de reconnaître que le marché, livré à lui-même, ne garantit pas la diversité. Les algorithmes valorisent ce qui fonctionne déjà, si bien que les créateurs disposant de moyens promotionnels importants bénéficient d'un avantage cumulatif. Les quotas imposés aux radios dans certains pays ont, semble-t-il, offert une visibilité décisive à des artistes qui, sans eux, n'auraient guère trouvé leur public. Pourquoi ce qui a valu pour la radio ne vaudrait-il pas pour le numérique ?\nNéanmoins, la transposition n'est pas aussi simple qu'il y paraît. Une radio diffuse le même programme à tous ses auditeurs ; une plateforme compose une sélection différente pour chacun. Imposer un pourcentage d'œuvres locales dans des millions de listes personnalisées soulève des difficultés techniques considérables, et rien ne garantit que l'utilisateur écoutera ce qu'on lui propose malgré lui. Par ailleurs, que faut-il entendre par « local » ? La nationalité de l'artiste, la langue de l'œuvre, le lieu de production ? Chaque définition exclurait des créations qui mériteraient pourtant d'être soutenues.\nPlutôt qu'un quota rigide, il me semble préférable d'exiger des plateformes une transparence sur le fonctionnement de leurs algorithmes, ainsi qu'une contribution financière à la création, comme on l'exige déjà des chaînes de télévision dans plusieurs pays. On pourrait également offrir aux utilisateurs la possibilité de régler eux-mêmes la part de découverte de leurs recommandations.\nLa diversité culturelle ne se décrète pas ; elle se cultive. La loi peut en créer les conditions, à condition de ne pas confondre visibilité imposée et curiosité véritable.",
  ),
  essai(
    3,
    "Une revue consacrée à la gestion publique publie un dossier intitulé « Peut-on tout mesurer ? ». Vous y contribuez par un article argumenté sur la question suivante : les indicateurs chiffrés améliorent-ils la qualité des services publics ?",
    ["Rencana tesis–antitesis–sintesis yang jelas.", "Struktur hipotetis bergaya soutenu (Qu'un guichet soit jugé sur…, et l'on écourtera…)."],
    "Ce que les chiffres ne disent pas\nNombre de patients en attente aux urgences, délai de réponse aux courriers, taux de réussite aux examens : les services publics vivent désormais sous le regard des chiffres. Cette culture de la mesure est-elle gage de qualité, ou risque-t-elle de dénaturer la mission qu'elle prétend servir ? Elle me paraît indispensable, mais elle devient dangereuse dès lors qu'on la confond avec l'évaluation elle-même.\nReconnaissons d'abord ce que les indicateurs ont de précieux. Dans une démocratie, le citoyen est en droit de savoir comment est employé l'argent public. Sans données, comment s'apercevoir qu'un hôpital fait attendre ses patients bien plus longtemps qu'un autre, ou qu'une région manque d'enseignants ? Les chiffres rendent visibles des inégalités que l'on préférerait parfois ignorer.\nIl n'en reste pas moins qu'un indicateur ne saisit jamais qu'une partie de la réalité. Lorsqu'il sert à évaluer, voire à rémunérer les agents, il se transforme en objectif, et c'est alors le chiffre que l'on cherche à améliorer, non le service. Qu'un guichet soit jugé sur la durée moyenne des entretiens, et l'on écourtera ceux des usagers qui auraient eu besoin de temps. Qu'une école soit jugée sur ses taux de réussite, et elle sera tentée d'écarter les élèves fragiles. Ce que l'on ne compte pas, l'écoute, la patience, l'attention à la personne, finit par ne plus compter.\nFaut-il pour autant renoncer à mesurer ? Ce serait jeter le bébé avec l'eau du bain. Il conviendrait plutôt que les indicateurs soient construits avec ceux qui exercent le métier, qu'ils soient régulièrement révisés et qu'ils servent à éclairer les décisions plutôt qu'à sanctionner. Des évaluations qualitatives, fondées sur l'observation et sur le témoignage des usagers, devraient venir les compléter.\nEn définitive, le chiffre est un bon serviteur, mais un mauvais maître. Mesurer le service public est légitime ; le réduire à ce qui se mesure serait une faute.",
  ),
];

// ================================================================
// Production orale
// ================================================================

const oral: Question[] = [
  // Dasar
  expose(
    1,
    "Faut-il rendre le bénévolat obligatoire pour les lycéens ?",
    "Document 1 – Proposition\nUn groupe de députés propose que chaque lycéen consacre trente heures par an à une activité bénévole (aide aux devoirs, banque alimentaire, entretien d'espaces naturels) pour obtenir son baccalauréat. Objectif affiché : renforcer la solidarité et le sens de l'engagement.\n\nDocument 2 – Témoignage\n« Un bénévole contraint n'est plus un bénévole », estime la responsable d'une association d'aide alimentaire. « Nous avons besoin de personnes motivées et fiables. Accueillir des jeunes qui viennent seulement pour obtenir une attestation nous demanderait beaucoup d'encadrement. »\n\nDocument 3 – Sondage\nSelon une enquête de l'institut Opinia, 61 % des lycéens interrogés se disent prêts à s'engager dans une association, mais seuls 18 % déclarent l'avoir déjà fait. Le manque d'information est la raison la plus souvent citée.",
    ["Memakai angka survei untuk menunjukkan sebab masalah (kurang informasi).", "Usul alternatif yang menjawab sebab itu."],
    "Les documents que j'ai étudiés portent sur une proposition de députés : imposer à chaque lycéen trente heures de bénévolat par an pour obtenir le baccalauréat. L'idée se heurte à l'avis d'une responsable associative, pour qui un bénévole contraint n'en est plus un, tandis qu'un sondage révèle un décalage entre l'envie de s'engager des lycéens et leur engagement réel. La question qui se pose est donc la suivante : l'obligation est-elle le bon moyen de développer l'engagement des jeunes ? Je montrerai d'abord l'intérêt de la proposition, puis ses limites, avant de suggérer une autre voie.\nDans un premier temps, il faut reconnaître que l'idée répond à un vrai besoin. Le sondage montre que la majorité des lycéens sont prêts à s'engager, mais que peu le font, surtout par manque d'information. Une obligation leur ferait découvrir des associations qu'ils ignoraient. Dans mon lycée, en Indonésie, nous participions chaque année à une collecte pour une bibliothèque de quartier, et c'est ainsi que j'ai découvert le bénévolat, à quinze ans.\nDans un second temps, je partage cependant les réserves de l'association. Le bénévolat repose sur la liberté. Si l'on oblige un adolescent à servir des repas, il risque de vivre cette activité comme une corvée, et l'association devra consacrer du temps à encadrer des jeunes peu motivés. Pire, l'obligation pourrait détourner durablement certains élèves de l'engagement.\nC'est pourquoi je proposerais plutôt une démarche incitative. Les lycées pourraient organiser chaque année un forum des associations et valoriser l'engagement dans le dossier scolaire, sans l'imposer. On s'attaquerait ainsi directement à la cause identifiée par le sondage : le manque d'information.\nEn conclusion, encourager les jeunes à s'engager est un objectif louable, mais la solidarité se transmet difficilement par la contrainte. Il vaut mieux leur donner l'occasion de la découvrir. On pourrait d'ailleurs se demander si les adultes ne devraient pas, eux aussi, montrer l'exemple.",
  ),
  expose(
    1,
    "Une société sans argent liquide est-elle souhaitable ?",
    "Document 1 – Commerce\nDans plusieurs centres-villes, des boulangeries et des cafés affichent « Paiement par carte uniquement ». Leurs gérants invoquent la sécurité, puisqu'il n'y a plus d'argent liquide à transporter, et un gain de temps à la caisse.\n\nDocument 2 – Association\nUne association de défense des consommateurs s'inquiète : les personnes âgées, les personnes sans compte bancaire ou celles qui gèrent un budget serré en espèces risquent d'être exclues. « Payer en liquide, c'est aussi voir ce que l'on dépense », rappelle sa porte-parole.\n\nDocument 3 – Chiffres\nD'après l'Observatoire régional des moyens de paiement, la part des achats réglés en espèces dans les commerces de proximité est passée de 54 % à 31 % en dix ans.",
    ["Contoh dari Indonesia (pembayaran QR) yang relevan.", "Posisi yang jelas: menjamin pilihan, bukan menghapus uang tunai."],
    "Les trois documents évoquent le recul de l'argent liquide. Le premier présente des commerces qui n'acceptent plus que la carte, pour des raisons de sécurité et de rapidité. Le deuxième rapporte l'inquiétude d'une association de consommateurs, qui craint l'exclusion de certaines personnes. Le troisième, enfin, montre que la part des paiements en espèces a fortement diminué en dix ans. On peut donc se demander si une société sans argent liquide serait souhaitable. Je présenterai d'abord les avantages du paiement électronique, puis les risques d'une disparition totale des espèces.\nD'abord, il est indéniable que le paiement par carte ou par téléphone simplifie la vie. Il est rapide, il évite de chercher de la monnaie, et il réduit les risques de vol pour les commerçants. En Indonésie, le paiement par code QR s'est largement répandu, jusque chez certains vendeurs de rue, et je l'utilise moi-même presque tous les jours. De plus, les paiements électroniques laissent une trace, ce qui peut compliquer la fraude.\nEnsuite, il faut toutefois prendre au sérieux les risques soulignés par l'association. Tout le monde n'a pas de compte bancaire ou de smartphone, et beaucoup de personnes âgées sont mal à l'aise avec ces outils. Refuser les espèces, c'est les exclure de gestes quotidiens comme acheter du pain. Par ailleurs, comme le rappelle la porte-parole, les billets aident à contrôler son budget, puisqu'on voit concrètement l'argent partir. Enfin, une panne informatique ou une coupure d'électricité pourrait bloquer tous les paiements.\nÀ mon avis, il ne faut donc pas supprimer l'argent liquide, mais garantir le choix. Les commerçants pourraient privilégier la carte, à condition d'accepter aussi les espèces, au moins pour les petits montants.\nEn conclusion, le paiement électronique est un progrès pratique, mais une société entièrement sans espèces laisserait de côté les plus fragiles. La vraie question est peut-être celle-ci : est-ce aux citoyens de s'adapter à la technologie, ou à la technologie de s'adapter aux citoyens ?",
  ),
  // Menengah
  expose(
    2,
    "Faut-il interdire la publicité alimentaire destinée aux enfants ?",
    "Document 1 – Projet de loi\nUn projet de loi prévoit d'interdire, à la télévision et sur les plateformes vidéo, les publicités pour les produits trop sucrés, trop gras ou trop salés pendant les programmes destinés aux enfants.\n\nDocument 2 – Point de vue d'un publicitaire\n« Interdire la publicité ne fera pas maigrir les enfants », affirme le président d'un syndicat d'agences de communication. Selon lui, l'alimentation dépend d'abord des habitudes familiales, et la publicité finance une grande partie des programmes jeunesse.\n\nDocument 3 – Étude\nUne étude menée par une équipe de nutritionnistes auprès de 900 enfants de 8 à 11 ans indique que ceux qui avaient vu des publicités pour des confiseries en choisissaient davantage lors d'un goûter proposé juste après.",
    ["Mengakui bagian yang benar dari argumen lawan (Certes, l'argument… n'est pas dénué de fondement).", "Usul pelengkap: pendidikan dan pembiayaan pengganti."],
    "Les documents proposés portent sur un projet de loi visant à interdire, pendant les programmes pour enfants, la publicité pour les aliments trop sucrés, trop gras ou trop salés. Un représentant des publicitaires s'y oppose, estimant que l'alimentation relève d'abord de la famille, tandis qu'une étude suggère que ces publicités influencent bel et bien les choix des enfants. Dès lors, une question se pose : l'interdiction est-elle la réponse appropriée ? Après avoir examiné les arguments en faveur de cette mesure, j'en discuterai les limites, avant de défendre une position intermédiaire.\nTout d'abord, l'interdiction me paraît largement justifiée. Un enfant de huit ans n'a pas encore le recul nécessaire pour comprendre qu'une publicité cherche à le convaincre. L'étude présentée dans le troisième document est d'ailleurs éloquente : les enfants exposés à des publicités pour des confiseries en choisissent davantage, et ce presque immédiatement. Il ne s'agit donc pas d'une influence lointaine, mais d'un effet direct. En outre, la société supporte ensuite le coût des maladies liées à une mauvaise alimentation, ce qui justifie que l'État intervienne.\nCertes, l'argument du publicitaire n'est pas dénué de fondement. La publicité n'est qu'un facteur parmi d'autres, et les habitudes familiales, le prix des produits ou les repas servis à la cantine jouent un rôle au moins aussi important. Il est également vrai que les recettes publicitaires financent des programmes jeunesse, qu'il faudrait alors financer autrement.\nIl n'en demeure pas moins que ces objections plaident pour compléter l'interdiction, non pour y renoncer. Je proposerais donc d'accompagner la loi d'une éducation à l'alimentation et aux médias dès l'école primaire, et de compenser une partie des recettes perdues par une taxe sur les produits les plus sucrés, affectée à la production audiovisuelle pour la jeunesse. Quant aux plateformes vidéo, où les enfants passent beaucoup de temps, elles devraient être soumises aux mêmes règles que la télévision, faute de quoi la loi serait aisément contournée.\nEn conclusion, protéger les enfants d'une influence qu'ils ne peuvent pas encore analyser me semble légitime, à condition que cette protection s'inscrive dans une politique plus large de santé et d'éducation.",
  ),
  expose(
    2,
    "Faut-il interdire les vols courts lorsqu'une alternative ferroviaire existe ?",
    "Document 1 – Décision\nPlusieurs gouvernements européens ont décidé ou envisagé d'interdire les vols intérieurs lorsqu'un trajet en train de moins de deux heures et demie relie les mêmes villes. Ils y voient un geste fort en faveur du climat.\n\nDocument 2 – Réaction\nPour un syndicat de pilotes, la mesure est surtout symbolique : ces liaisons ne représentent qu'une faible part des émissions du transport aérien, alors que leur suppression menace des emplois dans les aéroports régionaux.\n\nDocument 3 – Témoignage\n« Le train, j'aimerais le prendre, mais un aller-retour coûte souvent deux fois plus cher que l'avion, et les correspondances sont mal assurées », regrette Julien, consultant, qui se déplace chaque semaine pour son travail.",
    ["Rencana tiga bagian: koherensi, batas, syarat keberhasilan.", "Memakai kesaksian dokumen 3 sebagai argumen, bukan hanya mengutipnya."],
    "Les trois documents portent sur l'interdiction des vols intérieurs lorsqu'il existe une alternative ferroviaire rapide. Plusieurs gouvernements européens y voient un geste pour le climat, un syndicat de pilotes la juge symbolique et dangereuse pour l'emploi, et le témoignage d'un voyageur rappelle que le train reste souvent plus cher et moins pratique. La question est donc de savoir si l'interdiction des vols courts est une mesure à la fois efficace et juste. Je montrerai d'abord qu'elle repose sur une logique cohérente, ensuite qu'elle ne suffit pas, et enfin à quelles conditions elle pourrait réussir.\nEn premier lieu, la mesure me semble cohérente. Sur une courte distance, l'avion émet en général nettement plus de gaz à effet de serre par passager que le train, et le gain de temps est faible si l'on compte le trajet jusqu'à l'aéroport et les contrôles de sécurité. Interdire ces vols, c'est donc supprimer des émissions qui pourraient facilement être évitées.\nEn second lieu, je reconnais que le syndicat soulève un point juste. Ces liaisons ne représentent qu'une petite partie des émissions de l'aviation, qui proviennent surtout des vols long-courriers. Une mesure trop limitée peut donner bonne conscience sans changer grand-chose. Quant aux emplois des aéroports régionaux, ils méritent d'être pris en compte, même si l'on peut objecter que le développement du train créerait d'autres emplois.\nEnfin, le témoignage de Julien montre que l'interdiction n'a de sens que si le train devient une véritable alternative. Si un aller-retour coûte deux fois plus cher et que les correspondances sont mal assurées, les voyageurs risquent de reprendre la voiture, ce qui annulerait le bénéfice écologique. Il faudrait donc, parallèlement, baisser le prix des billets de train, financé par exemple par une taxe accrue sur le kérosène, et améliorer les horaires.\nEn conclusion, interdire les vols courts est un premier pas pertinent, mais insuffisant à lui seul. La réussite viendra moins de l'interdiction de l'avion que de l'attractivité du train. En Indonésie, où l'avion reste indispensable entre les îles, la question se pose autrement ; mais à Java, le train à grande vitesse entre Jakarta et Bandung montre déjà qu'une alternative ferroviaire rapide peut s'imposer sur de courtes distances.",
  ),
  // Mahir
  expose(
    3,
    "Faut-il autoriser librement les tests génétiques vendus au grand public ?",
    "Document 1 – Publicité\n« Découvrez vos origines et vos prédispositions en santé grâce à un simple prélèvement de salive. Résultats en quatre semaines. » (offre en ligne d'une société de génomique)\n\nDocument 2 – Avis d'un comité d'éthique\nUn comité consultatif d'éthique met en garde : les résultats de ces tests, souvent délivrés sans accompagnement médical, peuvent être mal interprétés et provoquer une anxiété injustifiée ou, à l'inverse, un faux sentiment de sécurité. Les données génétiques révèlent en outre des informations sur toute la famille.\n\nDocument 3 – Tribune\nUn chercheur en génétique estime qu'interdire ces tests est illusoire, puisqu'ils sont accessibles depuis l'étranger en quelques clics. Il plaide pour un encadrement : information claire, protection des données et possibilité de consulter un professionnel.",
    ["Membedakan konsep (prédisposition ≠ diagnostic).", "Pertanyaan retoris dan register soutenu (Au nom de quoi… ? ne sauraient…).", "Penutup yang membuka renungan etis."],
    "Les documents que j'ai choisis portent sur les tests génétiques vendus directement au grand public. Le premier est une publicité qui promet de révéler, à partir d'un simple échantillon de salive, nos origines et nos prédispositions médicales. Le deuxième, un avis de comité d'éthique, alerte sur les risques de mauvaise interprétation et sur le caractère familial des données génétiques. Le troisième, enfin, est la tribune d'un chercheur qui juge l'interdiction illusoire et prône un encadrement. Ces documents soulèvent une question délicate : faut-il laisser chacun accéder librement à son propre patrimoine génétique ? Ma position est la suivante : ces tests ne doivent pas être interdits, mais ils ne sauraient être vendus comme de simples produits de consommation. J'examinerai d'abord la légitimité de cette curiosité, puis les dangers qu'elle comporte, avant de proposer un cadre.\nIl serait difficile de nier que connaître son patrimoine génétique relève, d'une certaine façon, d'un droit. Au nom de quoi interdirait-on à un adulte de savoir ce que contient son propre corps ? Certains découvrent ainsi des origines inattendues, d'autres un risque qu'ils pourront surveiller. En outre, comme le souligne le chercheur, une interdiction nationale est largement inopérante, puisque ces tests s'achètent à l'étranger en quelques clics.\nCependant, une information n'est utile que si l'on est capable de la comprendre. Or, une prédisposition n'est pas un diagnostic : elle exprime une probabilité, souvent modeste, qui dépend aussi du mode de vie. Délivrée sans explication, elle peut plonger quelqu'un dans l'angoisse ou, au contraire, le rassurer à tort. Plus grave encore, l'ADN ne nous appartient pas tout à fait : en me faisant tester, je révèle aussi des informations sur mes parents, mes frères et sœurs, qui n'ont rien demandé. Et que deviendraient ces données si l'entreprise était rachetée, ou si un assureur s'y intéressait ?\nC'est pourquoi je plaiderais pour un encadrement strict plutôt que pour la prohibition. Les résultats médicaux devraient être remis avec la possibilité de consulter un médecin ou un conseiller en génétique ; la revente des données devrait être interdite, et leur suppression garantie à la demande du client. Enfin, la publicité devrait être tenue d'indiquer clairement les limites de ces tests.\nEn somme, la question n'est pas tant de savoir si l'on peut connaître ses gènes que de savoir dans quelles conditions on peut le faire sans danger. Reste une interrogation plus vaste : sommes-nous prêts à vivre avec la connaissance de risques que nous ne pouvons pas toujours prévenir ?",
  ),
  expose(
    3,
    "Faut-il reconstruire à l'identique les monuments détruits ?",
    "Document 1 – Point de vue d'un architecte du patrimoine\n« Après une catastrophe, reconstruire à l'identique, c'est rendre aux habitants le monument qu'ils aiment. Les techniques anciennes sont connues, les artisans existent. Pourquoi priver les générations futures de ce que nous avons reçu ? »\n\nDocument 2 – Point de vue d'une architecte contemporaine\n« Chaque époque a laissé sa trace sur les monuments. Les cathédrales elles-mêmes mêlent plusieurs styles. Une reconstruction à l'identique fige l'histoire ; un geste contemporain la poursuit. »\n\nDocument 3 – Consultation\nInterrogés après l'incendie de la halle médiévale de leur ville, les habitants de Saint-Aubin-sur-Vienne se sont prononcés à 72 % pour une reconstruction fidèle à l'original.",
    ["Menolak jawaban umum dan mengusulkan kriteria keputusan.", "Konsesi dengan il n'en demeure pas moins que dan dès lors."],
    "Les trois documents abordent la reconstruction des monuments détruits. Un architecte du patrimoine défend une reconstruction à l'identique, qui rendrait aux habitants le monument qu'ils aiment ; une architecte contemporaine estime au contraire qu'un geste moderne prolongerait l'histoire au lieu de la figer ; enfin, une consultation montre qu'une large majorité des habitants d'une petite ville souhaitent retrouver leur halle médiévale telle qu'elle était. Faut-il donc reconstruire à l'identique, ou laisser chaque époque inscrire sa marque ? Je soutiendrai qu'aucune réponse générale n'est satisfaisante, et que la décision doit dépendre de la nature du monument et du lien qu'il entretient avec ceux qui le font vivre. J'examinerai successivement les deux thèses, avant de proposer quelques critères.\nLes partisans de la reconstruction fidèle disposent d'arguments solides. Un monument n'est pas seulement une construction ; c'est un repère, un lieu de mémoire collective. Lorsqu'il disparaît, c'est une part de l'identité d'une communauté qui s'effondre. Le vote des habitants de Saint-Aubin-sur-Vienne le montre bien : ce qu'ils réclament, ce n'est pas une œuvre d'art, c'est leur halle. Par ailleurs, reconstruire selon les techniques d'origine permet de transmettre des savoir-faire qui, sans de tels chantiers, risqueraient de se perdre.\nIl n'en demeure pas moins que l'argument de l'architecte contemporaine mérite d'être entendu. Les monuments que nous admirons sont rarement homogènes : ils ont été agrandis, transformés, restaurés au fil des siècles, chaque génération y apportant sa contribution. Prétendre revenir à un état d'origine relève parfois de l'illusion, car il faut choisir quel état restituer. Une reconstruction trop scrupuleuse risque ainsi de produire une copie figée, plus proche du décor que du monument vivant.\nDès lors, plutôt que de trancher une fois pour toutes, il me semble préférable de se fonder sur quelques critères. La documentation disponible permet-elle une reconstruction réellement fidèle ? Le monument était-il d'abord un symbole partagé, ou une œuvre dont la valeur tenait à son caractère unique ? Et surtout, quel est l'avis des habitants, qui sont les premiers concernés ? Une solution intermédiaire est d'ailleurs envisageable : restituer la silhouette et les matériaux d'origine, tout en assumant certains éléments contemporains, visibles mais discrets.\nEn conclusion, reconstruire n'est jamais un geste neutre : c'est toujours interpréter le passé. La véritable question n'est peut-être pas de savoir à quoi ressemblait le monument, mais ce que nous voulons transmettre à ceux qui viendront après nous.",
  ),
];

// ================================================================
// Grammaire et vocabulaire (latihan dasar)
// ================================================================

/** Satu soal rumpang atau makna, opsi pertama benar. */
const ask =
  (task: string) =>
  (level: Lv, prompt: string, opts: string[], explain: string): Question =>
    mc({ task, level, prompt, opts, explain });

const gram = ask(L_GRAM);
const conn = ask(L_CONN);
const lex = ask(L_LEX);
const reg = ask(L_REG);

const langue: Question[] = [
  // ---------- Grammaire ----------
  // Dasar
  gram(1, "Il m'a assuré qu'il ___ le dossier la semaine suivante.", ["enverrait", "envoie", "ait envoyé", "enverrais"], "Dalam kalimat tak langsung setelah verba lampau (a assuré), futur berubah menjadi conditionnel présent (futur dans le passé); « la semaine suivante » menegaskan kerangka lampau. « envoie » presens, tidak cocok dengan kerangka itu; « ait envoyé » subjonctif, padahal assurer que (afirmatif) diikuti indikatif; « enverrais » bentuk untuk je/tu, bukan il."),
  gram(1, "Si nous avions anticipé la hausse des prix, nous ___ moins de difficultés l'an dernier.", ["aurions eu", "aurons eu", "avons eu", "ayons eu"], "Si + plus-que-parfait (pengandaian lampau yang tidak terjadi) → conditionnel passé, apalagi akibatnya juga lampau (l'an dernier). « aurons eu » futur antérieur; « avons eu » passé composé yang menyatakan fakta, bukan pengandaian; « ayons eu » subjonctif passé, tidak dipakai di klausa utama kalimat bersyarat."),
  gram(1, "C'est une question à ___ nous n'avons pas encore de réponse.", ["laquelle", "lequel", "quoi", "qui"], "Setelah preposisi à dengan antecedent benda feminin (une question) → à laquelle. « lequel » maskulin; « quoi » dipakai untuk antecedent tak tentu (ce, rien, quelque chose), bukan nomina seperti question; « à qui » untuk orang."),
  gram(1, "C'est ___ des erreurs qu'on apprend le plus.", ["en commettant", "commettant", "en commis", "en avoir commis"], "Gérondif (en + participe présent) menyatakan cara: dengan melakukan kesalahan. Tanpa en, « commettant » saja tidak bisa mengisi pola « C'est… que » ini; « en commis » memakai participe passé setelah en, bentuk yang tidak ada; « en avoir commis » memakai infinitif lampau yang tidak bisa didahului preposisi en."),
  gram(1, "Rentrons avant qu'il ne ___ à pleuvoir.", ["se mette", "se met", "se mettra", "s'est mis"], "Avant que + subjonctif (se mette); ne di sini ne explétif, bukan negasi, dan boleh dihilangkan. « se met » presens indikatif, « se mettra » futur, dan « s'est mis » passé composé; dalam bahasa baku avant que tidak diikuti indikatif."),
  // Menengah
  gram(2, "Le directeur a exigé que le rapport lui ___ remis avant vendredi.", ["soit", "est", "sera", "serait"], "Exiger que menyatakan tuntutan → subjonctif (soit remis, pasif). Dalam bahasa umum subjonctif présent tetap dipakai meski verba utamanya lampau. « est » dan « sera » indikatif; « serait » conditionnel, juga tidak dipakai setelah verba kehendak."),
  // Mahir
  gram(3, "___ vous en pensiez, la décision est désormais prise.", ["Quoi que", "Quoique", "Quel que", "Bien que"], "Quoi que (dua kata) = apa pun yang: « quoi que vous en pensiez » = apa pun pendapat Anda tentang hal itu. « Quoique » (satu kata) dan « Bien que » berarti meskipun, sehingga « en pensiez » kehilangan objek (apa yang dipikirkan); « Quel que » hanya diikuti être (atau pouvoir/devoir être) dan disesuaikan dengan subjek nomina (quelle que soit votre opinion)."),
  gram(3, "Le plan est ambitieux. Encore faut-il que les moyens ___ à la hauteur des ambitions.", ["soient", "sont", "seront", "seraient"], "Encore faut-il que (= masih harus dipastikan bahwa) mengandung il faut que → subjonctif. « sont » presens indikatif dan « seront » futur tidak dipakai setelah falloir que; « seraient » conditionnel, juga tidak dipakai di anak kalimat setelah falloir que."),
  gram(3, "Le festival sera annulé, à moins que la région ne ___ son financement.", ["maintienne", "maintient", "maintiendra", "maintiendrait"], "À moins que (= kecuali jika) + subjonctif, sering dengan ne explétif yang bukan negasi. « maintient » presens indikatif; « maintiendra » futur; « maintiendrait » conditionnel; tak satu pun diterima setelah à moins que."),
  gram(3, "Les mesures que le gouvernement a ___ ont été vivement critiquées.", ["prises", "pris", "prise", "prendre"], "Dengan auxiliaire avoir, participe passé disesuaikan dengan COD yang terletak di depannya: que = les mesures (feminin jamak) → prises. « pris » mengabaikan persesuaian itu; « prise » tunggal, padahal mesures jamak; « prendre » infinitif tidak bisa mengikuti a."),
  gram(3, "Selon nos informations, la ministre ___ sa démission hier soir.", ["aurait présenté", "ait présenté", "présenterait", "aurait présentée"], "Conditionnel passé jurnalistik: menyampaikan kabar yang belum dipastikan tentang peristiwa lampau (hier soir). « ait présenté » subjonctif tanpa pemicu; « présenterait » conditionnel présent, tidak cocok dengan hier soir; « aurait présentée » salah persesuaian, karena dengan avoir participe tidak mengikuti subjek (la ministre) dan COD-nya (sa démission) berada di belakang."),

  // ---------- Connecteurs ----------
  // Dasar
  conn(1, "Le musée sera fermé lundi ___ travaux de rénovation.", ["en raison de", "grâce à", "afin de", "bien que"], "En raison de + nomina menyatakan sebab secara netral, lazim dalam pengumuman. « grâce à » untuk sebab yang menguntungkan dan memerlukan artikel (grâce à des travaux); « afin de » menyatakan tujuan dan diikuti infinitif; « bien que » (meskipun) diikuti klausa bersubjonctif, bukan nomina."),
  conn(1, "Elle a révisé chaque soir pendant un mois ; ___, elle a obtenu une excellente note.", ["par conséquent", "pourtant", "en revanche", "bien que"], "Nilai bagus adalah akibat dari belajar → par conséquent (oleh karena itu). « pourtant » dan « en revanche » menandai pertentangan yang tidak ada di sini; « bien que » konjungsi yang menuntut klausa bersubjonctif, tidak bisa berdiri sendiri di antara koma."),
  conn(1, "___ le budget soit limité, l'équipe a mené le projet à terme.", ["Bien que", "Malgré", "Puisque", "Parce que"], "« soit » subjonctif dan maknanya konsesif → bien que (meskipun). « Malgré » diikuti nomina (malgré un budget limité); « Puisque » dan « Parce que » menyatakan sebab, diikuti indikatif, dan maknanya bertentangan dengan kalimat."),
  conn(1, "Tous les vols ont été annulés. ___, une violente tempête frappait la côte depuis la veille.", ["En effet", "En revanche", "Pourtant", "Par conséquent"], "Kalimat kedua menjelaskan sebab kalimat pertama → En effet (sebab, memang). « En revanche » membandingkan dua hal yang berlawanan; « Pourtant » menandai hasil yang tak terduga, padahal pembatalan karena badai wajar; « Par conséquent » membalik arah sebab-akibat, seolah-olah pembatalan menyebabkan badai."),
  conn(1, "D'une part, le loyer est trop élevé ; ___, l'appartement est loin du centre.", ["d'autre part", "d'un côté", "en premier lieu", "au contraire"], "D'une part berpasangan dengan d'autre part untuk menambahkan alasan kedua. « d'un côté » berpasangan dengan « de l'autre », bukan dengan d'une part; « en premier lieu » membuka alasan pertama, padahal ini alasan kedua; « au contraire » menandai pertentangan, padahal kedua kalimat sama-sama menyebut kekurangan apartemen."),
  // Menengah
  conn(2, "___ moyens suffisants, le projet a été reporté.", ["Faute de", "Grâce à", "Au lieu de", "Hormis"], "Faute de + nomina tanpa artikel = karena tidak ada/kurang. « Grâce à » menyatakan sebab yang menguntungkan dan memerlukan artikel (grâce à des moyens); « Au lieu de » = alih-alih; « Hormis » = kecuali. Ketiganya tidak menjelaskan mengapa proyek ditunda."),
  conn(2, "Le dossier doit être complet ___ votre demande puisse être examinée.", ["pour que", "parce que", "alors que", "dès lors que"], "Tujuan + subjonctif (puisse) → pour que (agar). « parce que » menyatakan sebab dan diikuti indikatif; « alors que » menandai pertentangan atau waktu, juga dengan indikatif; « dès lors que » (karena, sejak) pun diikuti indikatif."),
  conn(2, "Les ventes de livres numériques progressent, ___ celles des livres audio stagnent.", ["tandis que", "puisque", "afin que", "dès que"], "Dua fakta dibandingkan secara berlawanan → tandis que (sedangkan). « puisque » menjadikan stagnasi buku audio sebagai sebab naiknya buku digital, padahal tidak ada hubungan sebab; « afin que » menyatakan tujuan; « dès que » menyatakan waktu (begitu)."),
  conn(2, "___ que les deux parties ont signé l'accord, celui-ci devient juridiquement contraignant.", ["Dès lors", "Pour autant", "Encore", "Quand bien même"], "Dès lors que (begitu, karena) + indikatif (ont signé): penandatanganan membuat perjanjian mengikat. « Pour autant que » (sejauh) diikuti subjonctif dan menyatakan batasan; « Encore que » (meskipun) juga diikuti subjonctif; « Quand bien même » tidak pernah diikuti que dan menuntut conditionnel."),
  // Mahir
  conn(3, "Les crédits ont été réduits de moitié ; ___ le projet a-t-il pris du retard.", ["aussi", "pourtant", "en revanche", "car"], "Aussi di awal klausa = c'est pourquoi (oleh karena itu) dan memicu inversi (a-t-il), ciri register soutenu; di posisi ini jangan diartikan « juga ». « pourtant » dan « en revanche » menandai pertentangan yang tidak ada dan tidak memicu inversi; « car » memperkenalkan sebab, padahal keterlambatan adalah akibat."),
  conn(3, "Le projet présente des failles. Faut-il ___ l'abandonner ?", ["pour autant", "en outre", "de surcroît", "c'est-à-dire"], "Pour autant dalam pertanyaan atau kalimat negatif = « apakah lantas… »: ada cacat, tetapi apakah itu cukup alasan untuk meninggalkannya? « en outre » dan « de surcroît » berarti selain itu, seolah menambahkan tindakan baru yang tidak ada dalam konteks; « c'est-à-dire » memperkenalkan penjelasan ulang dan tidak bisa disisipkan antara faut-il dan infinitif."),
  conn(3, "___ le gouvernement reculerait, la confiance ne serait pas rétablie.", ["Quand bien même", "Même si", "Bien que", "Puisque"], "Quand bien même (sekalipun) diikuti conditionnel (reculerait). « Même si » bermakna mirip, tetapi dalam bahasa baku diikuti imparfait (même si le gouvernement reculait), bukan conditionnel; « Bien que » menuntut subjonctif; « Puisque » menyatakan sebab yang sudah diketahui, bertentangan dengan makna pengandaian kalimat ini."),
  conn(3, "On ignore encore les causes exactes de la panne ; ___ que des milliers d'usagers ont été privés de train pendant deux jours.", ["toujours est-il", "si bien", "pour peu", "à moins"], "Toujours est-il que (bagaimanapun, yang pasti) menegaskan fakta yang tak terbantahkan walau hal lain belum jelas. « si bien que » menyatakan akibat, seolah-olah ketidaktahuan penyebab membuat penumpang telantar; « pour peu que » (asal saja) dan « à moins que » (kecuali jika) menyatakan syarat dan menuntut subjonctif, tidak cocok dengan « ont été privés »."),
  conn(3, "Cette décision est regrettable, ___ qu'elle a été prise sans aucune concertation.", ["d'autant plus", "bien", "encore", "sans"], "D'autant plus que (terlebih lagi karena) menambah alasan yang memperkuat penilaian « regrettable », diikuti indikatif. « bien que » dan « encore que » bermakna meskipun, kebalikan dari alasan penguat, dan menuntut subjonctif; « sans que » (tanpa) juga menuntut subjonctif dan membuat kalimatnya tak bermakna."),

  // ---------- Lexique ----------
  // Dasar
  lex(1, "Après un long débat, le conseil municipal a ___ une décision.", ["pris", "fait", "mis", "donné"], "Kolokasi baku: prendre une décision. « fait une décision » adalah tiruan bahasa Inggris (make a decision); « mis » dan « donné » tidak berkolokasi dengan décision dalam arti mengambil keputusan."),
  lex(1, "Les manifestants ont ___ la démission du ministre.", ["réclamé", "répondu", "renoncé", "remercié"], "Réclamer qqch = menuntut. « répondu » dan « renoncé » memerlukan preposisi (répondre à, renoncer à) dan maknanya tidak cocok; « remercié » = berterima kasih kepada seseorang, bukan menuntut sesuatu."),
  lex(1, "« Tenir compte de » signifie :", ["prendre en considération", "calculer avec précision", "raconter une histoire", "mettre de l'argent de côté"], "Tenir compte de qqch = memperhitungkan, mempertimbangkan. « calculer avec précision » tertipu kata compte dalam arti hitungan; « raconter une histoire » tertukar dengan conte (dongeng); « mettre de l'argent de côté » = menabung, tertipu oleh compte dalam arti rekening."),
  lex(1, "Cette entreprise a ___ un chiffre d'affaires record.", ["réalisé", "construit", "rédigé", "cultivé"], "Réaliser un chiffre d'affaires = membukukan omzet. « construit » dipakai untuk bangunan, « rédigé » untuk teks, dan « cultivé » untuk tanaman; tak satu pun berkolokasi dengan chiffre d'affaires."),
  lex(1, "« Mettre l'accent sur » signifie :", ["souligner, insister sur", "prononcer avec un accent étranger", "critiquer sévèrement", "mettre fin à"], "Mettre l'accent sur = menekankan. « prononcer avec un accent étranger » mengartikan accent secara harfiah (logat); « critiquer sévèrement » (mengecam) dan « mettre fin à » (mengakhiri) maknanya sama sekali lain."),
  // Menengah
  lex(2, "Ce rapport ___ les lacunes du système de santé.", ["met en lumière", "met en œuvre", "met en garde", "met au point"], "Mettre en lumière = menyoroti, menyingkap. « met en œuvre » = menerapkan (rencana, kebijakan), bukan kekurangan; « met en garde » = memperingatkan seseorang (mettre qqn en garde contre), objeknya orang; « met au point » = merancang atau menyempurnakan (alat, metode)."),
  // Mahir
  lex(3, "« Faire table rase » signifie :", ["repartir de zéro en rejetant tout ce qui existait", "débarrasser la table après le repas", "refuser toute négociation", "partager les biens à parts égales"], "Faire table rase (du passé) = menyapu bersih semuanya dan mulai dari nol. « débarrasser la table » tafsiran harfiah yang keliru; « refuser toute négociation » (menolak berunding) dan « partager à parts égales » (membagi rata) tidak berhubungan dengan ungkapan ini."),
  lex(3, "Le porte-parole a fermement ___ les rumeurs de démission.", ["démenti", "démontré", "démantelé", "démissionné"], "Démentir = membantah (kabar, rumor). « démontré » = membuktikan, kebalikan maksudnya; « démantelé » = membongkar (jaringan, instalasi), bukan rumor; « démissionné » intransitif (mengundurkan diri) dan tidak bisa berobjek."),
  lex(3, "« Botter en touche » signifie :", ["éluder une question embarrassante", "marquer un point décisif", "s'emporter brutalement", "abandonner la partie"], "Dari rugbi (menendang bola ke luar lapangan): mengelak dari pertanyaan yang menyulitkan. « marquer un point décisif » justru kebalikannya; « s'emporter » = naik pitam; « abandonner la partie » = menyerah, padahal orang yang botte en touche tetap bermain, hanya menghindar."),
  lex(3, "Les deux rapports ___ sur un point : la situation est préoccupante.", ["convergent", "divergent", "dérogent", "dérivent"], "Converger = bertemu, sepakat; titik dua memperkenalkan kesimpulan bersama. « divergent » berarti berbeda pendapat, bertentangan dengan kesimpulan yang sama itu; « dérogent » (déroger à = menyimpang dari aturan) dan « dérivent » (hanyut, melenceng) tidak bermakna sepakat."),
  lex(3, "« Un vœu pieux » désigne :", ["un souhait qui a peu de chances de se réaliser", "une promesse faite à Dieu", "un engagement solennel toujours tenu", "une prière récitée en groupe"], "Vœu pieux = harapan baik yang kecil kemungkinannya terwujud. « une promesse faite à Dieu » dan « une prière récitée en groupe » mengartikan pieux (saleh) secara harfiah; « un engagement… toujours tenu » justru kebalikan maknanya."),

  // ---------- Registre ----------
  // Dasar
  reg(1, "Quelle formule convient pour terminer une lettre formelle ?", ["Veuillez agréer, Madame, l'expression de mes salutations distinguées.", "Bisous et à très vite !", "Salut, à plus.", "Ciao, bonne journée !"], "« Veuillez agréer… salutations distinguées » adalah penutup baku surat resmi. « Bisous » untuk keluarga atau teman dekat; « Salut, à plus » sangat santai; « Ciao » kata pinjaman yang dipakai antarteman."),
  reg(1, "Quel est l'équivalent standard de « boulot » ?", ["emploi", "job", "taf", "turbin"], "Boulot familier; padanan standarnya emploi (atau travail). « job » pinjaman bahasa Inggris yang tetap terasa familier; « taf » dan « turbin » adalah slang."),
  reg(1, "Comment commencer un courriel à une professeure que vous ne connaissez pas ?", ["Madame, je me permets de vous écrire au sujet de…", "Coucou, je t'écris pour…", "Salut prof, …", "Hé, j'ai une petite question…"], "Sapaan resmi « Madame » + vous + « je me permets de » sesuai untuk orang yang belum dikenal. « Coucou » dan tutoiement terlalu akrab; « Salut prof » familier; « Hé » adalah seruan lisan yang tidak sopan dalam surel resmi."),
  reg(1, "Dans une lettre de réclamation, comment exprimer « J'en ai marre de ces retards » ?", ["Je tiens à vous faire part de mon mécontentement face à ces retards répétés.", "Vos retards, ça me saoule.", "J'en peux plus de vos retards, franchement.", "Vos retards, c'est n'importe quoi."], "Register formal: « je tiens à vous faire part de mon mécontentement ». « ça me saoule » slang; « J'en peux plus » familier karena ne dihilangkan; « c'est n'importe quoi » ungkapan lisan yang kasar dalam surat resmi."),
  reg(1, "Quel mot appartient au registre familier ?", ["bagnole", "automobile", "véhicule", "voiture"], "Bagnole = mobil dalam register familier. « voiture » standar; « automobile » formal; « véhicule » istilah administratif atau teknis."),
  // Menengah
  reg(2, "Dans un essai, quelle formulation peut remplacer « on est tous d'accord pour dire que » ?", ["Il est communément admis que", "On est tous OK pour dire que", "Tout le monde dit que, genre,", "Bon, on sait bien que"], "Il est communément admis que = umumnya diterima bahwa, sesuai register esai. « OK » familier; « genre » kata pengisi lisan yang sangat familier; « Bon, on sait bien » dibuka dengan interjeksi lisan dan memakai on yang santai."),
  reg(2, "Pendant le débat avec le jury, comment exprimer poliment un désaccord ?", ["Je me permettrai de nuancer ce point de vue.", "N'importe quoi, vous avez tort.", "Ça, c'est complètement faux, hein.", "Vous rigolez ?"], "« Je me permettrai de nuancer » menyatakan tidak setuju dengan sopan. « N'importe quoi » meremehkan lawan bicara; « hein » dan « complètement faux » terlalu lisan dan blak-blakan; « Vous rigolez ? » (Anda bercanda?) familier dan menyindir."),
  reg(2, "Quel verbe peut remplacer « piger » (comprendre) dans un texte formel ?", ["saisir", "capter", "imprimer", "percuter"], "Saisir (menangkap maksud) layak dipakai dalam teks formal. « capter » dalam arti paham bersifat familier; « imprimer » dalam arti paham juga slang; « percuter » (aslinya menabrak) dalam arti mendadak paham juga familier."),
  // Mahir
  reg(3, "Dans un courriel à votre directrice, comment demander un délai supplémentaire ?", ["Serait-il envisageable de m'accorder un délai supplémentaire ?", "Vous pouvez me filer un peu plus de temps ?", "Il me faut plus de temps, OK ?", "Donnez-moi plus de temps."], "Conditionnel + inversi + envisageable = permintaan yang sangat sopan kepada atasan. « filer » (memberi) familier; « OK ? » santai dan terkesan mendesak; imperatif « Donnez-moi » terdengar memerintah atasan."),
  reg(3, "Dans un rapport officiel, quelle phrase formule une critique avec la retenue attendue ?", ["Certaines procédures gagneraient sans doute à être clarifiées.", "Vos procédures sont nulles.", "Franchement, personne ne pige vos procédures.", "Bon, vos procédures, c'est le bazar."], "Conditionnel (gagneraient) dan sans doute melunakkan kritik, khas laporan resmi. « nulles » penilaian kasar dan familier; « pige » slang dan « franchement » terlalu lisan; « c'est le bazar » (berantakan) familier, dibuka dengan interjeksi « Bon »."),
  reg(3, "Quel connecteur de conséquence appartient au registre soutenu ?", ["dès lors", "du coup", "comme ça", "résultat"], "Dès lors (oleh karena itu) khas tulisan soutenu. « du coup » sangat umum dalam percakapan tetapi familier; « comme ça » lisan; « résultat » di awal kalimat (Résultat, …) adalah gaya lisan atau jurnalistik santai."),
  reg(3, "Dans un essai, comment reformuler « Les gens s'en fichent de l'écologie » ?", ["Une partie de l'opinion demeure indifférente aux enjeux écologiques.", "Les gens, ils s'en moquent, de l'écologie.", "L'écologie, tout le monde s'en fout.", "Les gens en ont rien à faire de l'écologie."], "Nominalisasi dan kosakata formal (demeurer indifférent, les enjeux) sesuai esai. « Les gens, ils… » memakai dislokasi lisan; « s'en fout » vulgar; « en ont rien à faire » familier dan ne dihilangkan."),
  reg(3, "Quel est l'équivalent soutenu de « Même s'il l'avait voulu, il n'aurait pas pu » ?", ["L'eût-il voulu, il n'aurait pu.", "Il l'aurait voulu, il aurait pas pu.", "Même s'il voulait, il pouvait pas.", "S'il l'aurait voulu, il n'aurait pas pu."], "Inversi + subjonctif plus-que-parfait (l'eût-il voulu) = sekalipun ia menginginkannya; dalam register soutenu pouvoir boleh tanpa pas (n'aurait pu). « Il l'aurait voulu, il aurait pas pu » pola lisan dengan ne dihilangkan; « Même s'il voulait, il pouvait pas » memakai imparfait sehingga tidak lagi menyatakan pengandaian lampau, dan ne juga hilang; « S'il l'aurait voulu » salah, karena setelah si pengandaian tidak dipakai conditionnel."),
];

// ================================================================

export const dalfC1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...long, ...court, ...texteLong, ...texteCourt, ...synthese, ...essais, ...oral, ...langue],
  taskGroups: [
    { name: "Compréhension de l'oral", tasks: [O_LONG, O_COURT] },
    { name: "Compréhension des écrits", tasks: [E_LONG, E_COURT] },
    { name: "Production écrite", tasks: [W_SYN, W_ESSAI] },
    { name: "Production orale", tasks: [S_EXP] },
    // Bukan bagian resmi DALF, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammaire et vocabulaire (latihan dasar)", tasks: [L_GRAM, L_CONN, L_LEX, L_REG] },
  ],
  taskAlias: {
    // Soal lama: cuplikan kuliah tentang IA, dialog villes moyennes, ville du quart d'heure (semuanya pendek).
    "Compréhension de l'oral": O_COURT,
    // Soal lama: dialog pendek tentang écrans dan gratuité des transports.
    "Compréhension orale": O_COURT,
    // Soal lama: paragraf pendek tentang gratuité des transports dan économie de l'attention.
    "Compréhension des écrits": E_COURT,
    // Soal lama: paragraf pendek tentang télétravail dan étalement urbain.
    "Compréhension écrite": E_COURT,
    "Synthèse (version courte)": W_SYN,
    "Production écrite: essai argumenté": W_ESSAI,
    "Production écrite: essai (version courte)": W_ESSAI,
    "Production orale: exposé": S_EXP,
    Expressions: "Lexique",
    Nominalisation: "Grammaire",
  },
};
