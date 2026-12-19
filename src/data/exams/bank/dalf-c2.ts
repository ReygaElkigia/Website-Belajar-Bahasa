import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal DALF C2: soal per jenis latihan di dua épreuve resmi (Compréhension
 * et production orales; Compréhension et production écrites), bertahap dari Dasar
 * (setara C1 yang kuat: dokumen panjang, gagasan masih cukup eksplisit) ke Menengah
 * (C2: beberapa sudut pandang, konsesi, perbandingan posisi penulis) dan Mahir (C2
 * yang menuntut: ironi, prétérition, litote, subjonctif imparfait, concordance des
 * temps, nuansa leksikal dan register soutenu). Semua soal, rekaman, dan dokumen
 * ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi. Nama orang,
 * lembaga, kota, dan angka survei di dokumen adalah rekaan.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

// ---------- Nama jenis latihan ----------

const O_LONG = "Compréhension de l'oral: document long";
const O_COURT = "Compréhension de l'oral: extraits courts";
const E_DOSSIER = "Compréhension des écrits: dossier";
const E_IMPL = "Compréhension des écrits: implicite et registre";
const W_TEXTE = "Production écrite: texte structuré à partir d'un dossier";
const S_MONO = "Production orale: monologue suivi et débat";

// ---------- Pembuat soal ----------

/** Satu rekaman atau dokumen untuk satu sampai empat soal pilihan ganda (opsi pertama benar). */
const doc =
  (task: string, key: "audio" | "passage") =>
  (level: Lv, text: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, [key]: text, prompt: q, opts, explain }));

const oLong = doc(O_LONG, "audio");
const oCourt = doc(O_COURT, "audio");
const eDossier = doc(E_DOSSIER, "passage");
const eImpl = doc(E_IMPL, "passage");

const TEXTE_CHECK = [
  "Bentuk teks sesuai permintaan (artikel, surat terbuka, editorial, laporan, pidato) lengkap dengan cirinya: judul, salam pembuka dan penutup, atau objet.",
  "Pengantar yang menempatkan tema, merumuskan problématique, dan menunjukkan arah tulisan.",
  "Dokumen dimanfaatkan dan direformulasi (bukan disalin), lalu dipadukan dengan argumen dan pengetahuan sendiri.",
  "Argumentasi bertahap dan bernuansa: konsesi, bantahan, contoh konkret.",
  "Register soutenu yang konsisten; penghubung bervariasi (or, dès lors, il n'en demeure pas moins, force est de constater).",
  "Kesimpulan yang menjawab problématique dan membuka perspektif.",
  "Sekitar 350 kata (versi latihan; di ujian resmi sekitar 700 kata).",
];

const texte = (level: Lv, consigne: string, passage: string, extra: string[], model: string): Question => ({
  type: "write",
  task: W_TEXTE,
  level,
  prompt: `${consigne} En vous appuyant sur les documents du dossier, sans les recopier, rédigez un texte structuré d'environ 350 mots (à l'examen, environ 700 mots).`,
  passage,
  minWords: 320,
  maxWords: 420,
  // Resmi: 3 jam 30 menit untuk dossier sekitar 2000 kata dan teks sekitar 700 kata; di sini versi latihan.
  minutes: 90,
  checklist: [...TEXTE_CHECK, ...extra],
  model,
});

const MONO_CHECK = [
  "Pengantar: memperkenalkan dokumen (jenis, pembicara, tema) dan merumuskan problématique.",
  "Isi dokumen disampaikan ringkas dan setia, termasuk nuansa posisi tiap pembicara, tanpa mengulang kata per kata.",
  "Rencana diumumkan, lalu dua atau tiga bagian argumentasi dengan contoh konkret (boleh dari Indonesia).",
  "Posisi pribadi bernuansa: konsesi lalu bantahan (Certes…, il n'en demeure pas moins que…).",
  "Register soutenu dan struktur bervariasi (subjonctif, nominalisasi, hipotesis, inversi).",
  "Kesimpulan yang menjawab problématique dan membuka perspektif.",
  "Débat: menanggapi keberatan juri dengan tenang, memperjelas atau mempertahankan posisi tanpa mengulang monolog.",
];

const monologue = (level: Lv, theme: string, audio: string, extra: string[], model: string): Question => ({
  type: "speak",
  task: S_MONO,
  level,
  prompt: `Thème : « ${theme} » Écoutez le document. Présentez-en d'abord le contenu (idées principales, position du ou des locuteurs), puis développez un point de vue argumenté et nuancé. Préparez-vous ensuite à débattre avec le jury.`,
  audio,
  // Resmi: dokumen sekitar 15 menit diputar dua kali, persiapan 60 menit, lalu sekitar 30 menit monolog dan debat; di sini dipersingkat.
  prepSeconds: 900,
  speakSeconds: 480,
  checklist: [...MONO_CHECK, ...extra],
  model,
});

// ================================================================
// Compréhension de l'oral: document long
// ================================================================

const long: Question[] = [
  // Dasar
  ...oLong(
    1,
    "Femme: Nous n'avons jamais pris autant de photos. Pourtant, vous affirmez que nos petits-enfants risquent d'en voir moins que nous n'en avons vu de nos grands-parents. N'est-ce pas un paradoxe ? Homme: C'est un paradoxe apparent. Prenez une boîte à chaussures remplie de tirages papier. Elle peut rester cinquante ans dans un grenier, et le jour où quelqu'un l'ouvre, tout est lisible sans aucun appareil. Une photo numérique, elle, dépend d'une chaîne entière, un fichier, un format, un logiciel capable de le lire, un support qui fonctionne, et bien souvent un compte en ligne dont il faut connaître le mot de passe. Il suffit qu'un seul maillon cède pour que l'image devienne inaccessible. Femme: Mais les entreprises du numérique conservent nos données pendant des années… Homme: Elles les conservent tant que cela leur est utile, et tant qu'elles existent. Un service peut fermer, changer ses conditions, supprimer les comptes inactifs. Personne ne s'engage à garder vos souvenirs pour l'éternité. Femme: Il y a aussi la question de la quantité. Homme: Justement. On croit qu'en accumulant, on se protège. C'est l'inverse. Dix mille photos non triées, c'est une masse que personne ne regardera. Autrefois, le coût du développement imposait une sélection. Ce tri n'est plus fait, et c'est lui qui donnait leur valeur aux images. Femme: Alors, que conseillez-vous ? Homme: Trois gestes simples. Trier régulièrement, en ne gardant que les photos qui ont un sens. Multiplier les copies sur des supports différents, dont au moins un hors de chez soi. Et, j'y tiens beaucoup, faire imprimer chaque année un petit album des images essentielles. Ce n'est pas de la nostalgie, c'est de la prudence. Le papier reste le support dont nous connaissons le mieux la durée de vie.",
    [
      {
        q: "En quoi consiste, selon l'archiviste, le paradoxe des photos numériques ?",
        opts: [
          "Nous en produisons davantage, mais elles risquent d'être moins bien transmises.",
          "Elles sont de meilleure qualité, mais on les regarde moins souvent qu'avant.",
          "Elles coûtent moins cher, mais elles occupent plus de place que les tirages.",
          "Elles sont plus faciles à partager, mais elles sont moins fidèles à la réalité.",
        ],
        explain: "Jumlah foto belum pernah sebanyak ini, tetapi cucu kita bisa jadi melihat lebih sedikit foto: itulah paradoksnya. Kualitas gambar, ruang simpan, dan kesetiaan pada kenyataan tidak dibahas.",
      },
      {
        q: "Pourquoi une photo numérique est-elle plus fragile qu'un tirage papier ?",
        opts: [
          "Elle dépend de plusieurs éléments techniques, dont un seul peut faire défaut.",
          "Les fichiers numériques s'abîment un peu plus à chaque consultation.",
          "Les entreprises du numérique effacent systématiquement les anciennes photos.",
          "Les appareils actuels produisent des fichiers de mauvaise qualité.",
        ],
        explain: "Foto digital bergantung pada « une chaîne entière » (file, format, perangkat lunak, media, akun); « il suffit qu'un seul maillon cède ». Perusahaan disebut bisa menghapus akun tidak aktif, bukan selalu menghapus foto lama.",
      },
      {
        q: "Quel rôle l'archiviste attribue-t-il au tri des photos ?",
        opts: [
          "C'est le tri qui donne leur valeur aux images conservées.",
          "Il sert surtout à libérer de l'espace de stockage.",
          "Il devient inutile dès que l'on fait plusieurs copies.",
          "Il doit être confié à des professionnels de l'archivage.",
        ],
        explain: "« Ce tri n'est plus fait, et c'est lui qui donnait leur valeur aux images. » Memilah adalah saran pertama, dan menggandakan salinan adalah langkah tambahan, bukan pengganti memilah.",
      },
    ],
  ),
  // Menengah
  ...oLong(
    2,
    "Mesdames et messieurs, chaque crise ravive la même tentation, celle de confier les décisions à ceux qui savent. Puisque les questions sont techniques, dit-on, laissons les experts trancher. Je voudrais montrer ce soir que cette tentation repose sur une confusion. Il faut distinguer deux opérations que l'on mélange trop souvent, établir des faits et choisir entre des valeurs. Le climatologue peut nous dire, avec une marge d'incertitude qu'il a le devoir d'indiquer, ce qui se passera si les émissions continuent d'augmenter. Il ne peut pas nous dire quel effort il est juste de demander aux agriculteurs plutôt qu'aux citadins, ni s'il faut privilégier les générations présentes ou futures. Ces questions-là ne relèvent d'aucune compétence technique, elles relèvent du débat public. Prenons un exemple plus modeste. Une commune doit décider de fermer ou non une petite école rurale. Les experts peuvent chiffrer le coût par élève, mesurer les temps de transport, comparer les résultats scolaires. Mais la décision engage aussi la vie du village, le sentiment d'abandon, l'idée qu'on se fait de l'égalité. Aucun tableau ne tranchera à notre place. Faut-il pour autant se méfier des experts ? Certainement pas. Le danger symétrique existe, et il n'est pas moins grave, celui de considérer que toutes les opinions se valent, y compris sur les faits. Que l'on puisse débattre de ce qu'il convient de faire ne signifie pas que l'on puisse débattre de tout. La température mesurée n'est pas une opinion. Ma thèse est donc la suivante. L'expert éclaire, le citoyen et ses représentants décident, et chacun doit rester à sa place. Lorsque l'expert prétend décider, il confisque le débat. Lorsque le responsable politique se cache derrière l'expert, il fuit sa responsabilité. Et lorsque le citoyen récuse les faits, il se prive des moyens mêmes de décider.",
    [
      {
        q: "Sur quelle distinction repose l'argumentation de la conférencière ?",
        opts: [
          "entre l'établissement des faits et le choix entre des valeurs",
          "entre les experts compétents et les experts incompétents",
          "entre les questions urgentes et les questions secondaires",
          "entre les décisions nationales et les décisions locales",
        ],
        explain: "« Il faut distinguer deux opérations… établir des faits et choisir entre des valeurs. » Contoh iklim dan sekolah desa sama-sama menggambarkan pembedaan ini, bukan pembedaan nasional dan lokal.",
      },
      {
        q: "Que vise à montrer l'exemple de l'école rurale ?",
        opts: [
          "Les données chiffrées ne suffisent pas à fonder la décision.",
          "Les experts se trompent souvent dans leurs calculs.",
          "Les petites écoles obtiennent de meilleurs résultats scolaires.",
          "Les communes devraient se passer de l'avis des experts.",
        ],
        explain: "Para ahli bisa menghitung biaya dan waktu tempuh, tetapi keputusan juga menyangkut kehidupan desa dan gagasan kesetaraan: « Aucun tableau ne tranchera à notre place. » Ia tidak menyuruh mengabaikan ahli (« Certainement pas »).",
      },
      {
        q: "Quel « danger symétrique » la conférencière dénonce-t-elle ?",
        opts: [
          "Traiter les faits établis comme de simples opinions",
          "Confier toutes les décisions aux responsables politiques",
          "Accorder trop de place aux experts dans les médias",
          "Refuser tout débat sur les décisions techniques",
        ],
        explain: "Bahaya kebalikannya adalah « considérer que toutes les opinions se valent, y compris sur les faits » (« La température mesurée n'est pas une opinion »). Memberi keputusan kepada wakil rakyat justru bagian dari tesisnya.",
      },
    ],
  ),
  // Mahir
  ...oLong(
    3,
    "On aime à se représenter l'écrivain comme un démiurge qui tirerait ses œuvres du néant. C'est une image flatteuse, et je crains qu'elle ne soit, pour l'essentiel, une invention assez récente. Pendant des siècles, imiter les anciens n'avait rien de honteux. On réécrivait les fables, on reprenait les sujets tragiques, et le mérite tenait moins à l'invention de l'histoire qu'à la manière de la conter. Racine n'a pas inventé Phèdre, et nul ne songerait à le lui reprocher. Il a fallu que l'on fît de l'auteur un propriétaire, avec des droits et une signature, pour que l'emprunt devînt suspect. Je ne dis pas que le plagiat soit une invention de juristes. Recopier sans le dire le texte d'autrui demeure une faute, et une faute assez misérable. Mais entre le copiste et le créateur qui partirait de rien, il y a toute la place de ce que j'appellerais l'originalité seconde, celle qui consiste à faire entendre une voix singulière dans une matière commune. Notre époque, du reste, ne manque pas d'ironie à cet égard. On célèbre l'originalité à chaque page, et les rayons des librairies se ressemblent pourtant étrangement. Le même roman, à quelques détails près, s'y décline sous vingt couvertures, chacune proclamant qu'il est sans équivalent. Si bien que l'on pourrait se demander si le culte de l'originalité ne produit pas, paradoxalement, l'uniformité qu'il prétend combattre. Être original, au fond, ce n'est peut-être pas dire ce que personne n'a dit. C'est dire ce que tout le monde sait d'une manière telle qu'on ait le sentiment de l'entendre pour la première fois.",
    [
      {
        q: "Selon le critique, qu'est-ce qui a rendu l'emprunt littéraire suspect ?",
        opts: [
          "La conception de l'auteur comme propriétaire de son œuvre",
          "L'augmentation du nombre de livres publiés",
          "Le déclin de l'admiration pour les auteurs anciens",
          "La découverte de plagiats célèbres",
        ],
        explain: "« Il a fallu que l'on fît de l'auteur un propriétaire… pour que l'emprunt devînt suspect. » (fît dan devînt: subjonctif imparfait, concordance des temps dalam bahasa sastra, fît setelah il a fallu que dan devînt setelah pour que.) Pilihan lain tidak disebut sebagai penyebab.",
      },
      {
        q: "Quelle est la position du critique à l'égard du plagiat ?",
        opts: [
          "Il le condamne, tout en refusant d'y assimiler toute forme d'emprunt.",
          "Il l'excuse, puisque les classiques imitaient eux aussi les anciens.",
          "Il le considère comme une simple invention de juristes.",
          "Il estime qu'on ne peut plus le distinguer de la création.",
        ],
        explain: "Menyalin tanpa menyebut sumber « demeure une faute », tetapi di antara penyalin dan pencipta murni ada « l'originalité seconde ». Ia justru menyangkal bahwa plagiat hanya ciptaan ahli hukum (« Je ne dis pas que… »).",
      },
      {
        q: "Que suggère l'ironie du critique à propos des librairies ?",
        opts: [
          "L'éloge constant de l'originalité s'accompagne d'une grande uniformité.",
          "Les lecteurs réclament des romans qui se ressemblent.",
          "Les éditeurs n'ont pas les moyens de publier des œuvres originales.",
          "Les romans actuels sont plus originaux qu'on ne le croit.",
        ],
        explain: "Orisinalitas dipuja, padahal rak toko buku « se ressemblent pourtant étrangement »; kultus orisinalitas mungkin justru menghasilkan « l'uniformité qu'il prétend combattre ». Selera pembaca dan dana penerbit tidak dibahas.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...oLong(
    1,
    "Femme: Dans un supermarché ordinaire, on trouve aujourd'hui des dizaines de variétés de yaourts, de céréales ou de shampoings. Vous soutenez que cette abondance ne nous rend pas plus heureux. Pourquoi ? Homme: Parce que choisir a un coût, que nous sous-estimons. Chaque option supplémentaire exige un effort de comparaison, et cet effort, répété des dizaines de fois par jour, finit par épuiser. Une expérience est souvent citée : sur un stand de dégustation, une grande variété de confitures attire davantage de curieux, mais une petite sélection fait davantage d'acheteurs. Face à trop d'options, beaucoup renoncent tout simplement à choisir. Femme: Les résultats de cette expérience ont pourtant été discutés. Homme: À juste titre. D'autres chercheurs n'ont pas toujours retrouvé le même effet, et je me garde bien d'en faire une loi universelle. Tout dépend de la situation : quand on sait précisément ce que l'on veut, l'abondance ne gêne guère. C'est lorsque nos préférences sont floues qu'elle devient pesante. Femme: Et une fois le choix fait ? Homme: C'est là le second coût, plus insidieux. Plus les options écartées étaient nombreuses, plus on est tenté d'imaginer que l'une d'elles aurait été meilleure. Le regret se nourrit de l'abondance. D'où mon conseil, qui peut sembler modeste : pour les décisions secondaires, se fixer un critère suffisant plutôt que de chercher l'option parfaite. Le mieux, disait-on autrefois, est l'ennemi du bien. Les psychologues n'ont fait que le vérifier.",
    [
      {
        q: "Que montre, selon le psychologue, l'expérience des confitures ?",
        opts: [
          "Un large choix attire l'attention, mais décourage l'achat.",
          "Les consommateurs préfèrent toujours les petites sélections.",
          "Une grande variété fait vendre davantage de confitures.",
          "Les dégustations n'ont aucune influence sur les achats.",
        ],
        explain: "Banyak varian « attire davantage de curieux », tetapi pilihan kecil « fait davantage d'acheteurs ». Kata « toujours » di opsi kedua bertentangan dengan pengakuannya bahwa efek ini tidak universal.",
      },
      {
        q: "Comment le psychologue réagit-il à l'objection sur les résultats discutés ?",
        opts: [
          "Il l'admet et précise que l'effet dépend des situations.",
          "Il la rejette en défendant la portée universelle de l'expérience.",
          "Il reconnaît que l'expérience était entièrement erronée.",
          "Il accuse les autres chercheurs d'avoir mal travaillé.",
        ],
        explain: "« À juste titre… je me garde bien d'en faire une loi universelle » : ia menerima keberatan itu lalu memberi syarat (preferensi yang kabur). Ia tidak menyebut eksperimen itu sepenuhnya salah.",
      },
      {
        q: "Que conseille-t-il pour les décisions secondaires ?",
        opts: [
          "Se contenter d'une option suffisante sans viser la perfection",
          "Comparer méthodiquement toutes les options disponibles",
          "Éviter les magasins qui proposent trop de produits",
          "Confier ces décisions à quelqu'un d'autre",
        ],
        explain: "« Se fixer un critère suffisant plutôt que de chercher l'option parfaite » ; peribahasa « le mieux est l'ennemi du bien » menegaskan hal yang sama.",
      },
    ],
  ),
  ...oLong(
    1,
    "Homme: La question de la restitution des objets d'art à leurs pays d'origine agite les musées européens depuis plusieurs années. Madame Kerjean, vous êtes conservatrice. Où en est-on ? Femme: Le débat a profondément changé de nature. Pendant longtemps, la réponse des musées était simple : les collections sont inaliénables, on ne rend rien. Aujourd'hui, plus personne ne peut se contenter de cette position. Encore faut-il distinguer les situations. Un objet acheté légalement à un artisan au dix-neuvième siècle et un objet emporté lors d'une expédition militaire ne posent pas du tout la même question. D'où l'importance de la recherche de provenance, qui consiste à reconstituer l'histoire de chaque pièce. C'est un travail long, souvent ingrat, mais sans lui, on décide à l'aveugle. Homme: Certains craignent que les musées européens ne se vident. Femme: C'est une crainte que je crois exagérée. Les demandes portent sur des objets précis, souvent chargés d'une valeur symbolique ou sacrée pour une communauté. Et la restitution n'est pas forcément la fin de l'histoire : elle ouvre parfois des collaborations, des prêts, des expositions communes. Un musée qui rend un objet ne s'appauvrit pas toujours ; il lui arrive de gagner un partenaire.",
    [
      {
        q: "Pourquoi la conservatrice insiste-t-elle sur la recherche de provenance ?",
        opts: [
          "Elle permet de distinguer les objets selon les conditions de leur acquisition.",
          "Elle permet de fixer la valeur marchande des objets restitués.",
          "Elle prouve que tous les objets ont été acquis légalement.",
          "Elle dispense les responsables politiques de décider.",
        ],
        explain: "Benda yang dibeli secara sah dan benda rampasan ekspedisi militer « ne posent pas du tout la même question » ; penelusuran asal-usul membuat keputusan tidak diambil « à l'aveugle ».",
      },
      {
        q: "Que répond-elle à ceux qui craignent que les musées ne se vident ?",
        opts: [
          "Les demandes sont ciblées, et la restitution peut créer des partenariats.",
          "Les musées européens rejetteront la plupart des demandes.",
          "Les objets restitués reviendront tôt ou tard en Europe.",
          "Les musées compenseront par de nouvelles acquisitions.",
        ],
        explain: "Permintaan menyangkut « des objets précis », dan restitusi bisa membuka kerja sama, peminjaman, pameran bersama: museum bisa « gagner un partenaire ».",
      },
    ],
  ),
  // Tambahan · Menengah
  ...oLong(
    2,
    "Nous disposons de machines qui nous font gagner un temps considérable. Le lave-linge, le train à grande vitesse, le courrier électronique : chacune de ces inventions promettait de nous libérer du temps. Comment se fait-il, alors, que nous ayons le sentiment d'en manquer toujours davantage ? La réponse tient en une observation simple. Le temps gagné n'est pas mis de côté, il est aussitôt réinvesti. Le courriel, qui s'écrit plus vite qu'une lettre, ne nous a pas fait écrire moins ; il nous a fait écrire beaucoup plus, à beaucoup plus de gens. Le train rapide ne nous a pas permis de rester chez nous ; il nous a permis d'aller plus loin, plus souvent. Autrement dit, lorsque le volume des activités augmente plus vite que la vitesse des techniques, la pénurie de temps s'aggrave, malgré l'accélération, et en quelque sorte à cause d'elle. On pourrait en conclure qu'il suffirait de ralentir, et l'on voit fleurir les éloges de la lenteur. Je m'en méfie un peu. Pratiquée individuellement, la lenteur devient vite un privilège : celui qui peut se permettre de ne pas répondre tout de suite est rarement le plus précaire. Le serveur, le livreur, l'employé d'un centre d'appels n'ont guère le loisir de méditer. La question n'est donc pas seulement de savoir comment chacun peut ralentir, mais comment nous organisons collectivement nos rythmes, au travail, à l'école, dans la ville. Une société où nul ne serait tenu de répondre le soir n'imposerait à personne d'être un héros de la sérénité.",
    [
      {
        q: "Comment le conférencier explique-t-il notre sentiment de manquer de temps ?",
        opts: [
          "Le temps gagné grâce aux techniques est aussitôt consacré à davantage d'activités.",
          "Les techniques modernes sont moins efficaces qu'elles ne le prétendent.",
          "Nous travaillons plus d'heures que les générations précédentes.",
          "Les machines exigent un temps d'entretien considérable.",
        ],
        explain: "« Le temps gagné n'est pas mis de côté, il est aussitôt réinvesti » : surel membuat kita menulis lebih banyak, kereta cepat membuat kita pergi lebih jauh dan lebih sering.",
      },
      {
        q: "Que reproche-t-il à l'éloge individuel de la lenteur ?",
        opts: [
          "Elle reste un privilège réservé à ceux qui peuvent se l'offrir.",
          "Elle nuit à la productivité des entreprises.",
          "Elle repose sur une vision idéalisée du passé.",
          "Elle conduit à refuser tout progrès technique.",
        ],
        explain: "« Pratiquée individuellement, la lenteur devient vite un privilège » : pelayan, kurir, dan pegawai call center tidak punya kemewahan itu.",
      },
      {
        q: "Que suggère la dernière phrase ?",
        opts: [
          "Des règles collectives épargneraient à chacun un effort héroïque de sérénité.",
          "Chacun devrait s'exercer à devenir plus serein.",
          "Il faudrait interdire toute forme de travail le soir.",
          "La sérénité est une qualité qu'aucune règle ne peut produire.",
        ],
        explain: "Bila secara kolektif tidak ada yang wajib membalas pesan di malam hari, ketenangan tidak lagi menuntut kepahlawanan pribadi. Ia berbicara tentang kewajiban membalas, bukan larangan semua kerja malam.",
      },
    ],
  ),
  ...oLong(
    2,
    "Femme: La ville du quart d'heure, c'est l'idée que chacun puisse trouver à moins de quinze minutes, à pied ou à vélo, l'essentiel de ce dont il a besoin : commerces, écoles, soins, loisirs. Monsieur le conseiller, vous y êtes hostile ? Homme: Hostile, non. Sceptique, oui. Le concept est séduisant dans les quartiers centraux, qui disposent déjà de tout. Mais dans une banlieue pavillonnaire ou un bourg périurbain, il faudrait recréer de toutes pièces des services qui ont disparu faute de clients. On ne décrète pas l'ouverture d'une boulangerie. Femme: C'est précisément pour cela que la puissance publique doit intervenir, en implantant des services, en mêlant logements et activités au lieu de les séparer. Homme: Sur le principe, je vous suis. Mais il y a un risque dont on parle peu. Si l'on rend certains quartiers très agréables, leurs prix augmentent, et les habitants modestes sont repoussés plus loin, là où il faut justement prendre la voiture. La ville du quart d'heure pourrait devenir, si l'on n'y prend garde, la ville du quart d'heure pour ceux qui en ont les moyens. Femme: D'où la nécessité de l'accompagner d'une politique du logement. Homme: Nous sommes d'accord sur ce point. C'est l'ordre des priorités qui nous sépare.",
    [
      {
        q: "Pourquoi le conseiller doute-t-il que le concept soit applicable en périphérie ?",
        opts: [
          "Les services y ont disparu faute de clients et ne renaissent pas par décret.",
          "Les habitants de banlieue refusent de se déplacer à vélo.",
          "Les quartiers centraux concentrent déjà trop de services.",
          "Les communes périphériques manquent de terrains disponibles.",
        ],
        explain: "Layanan di pinggiran « ont disparu faute de clients », dan « on ne décrète pas l'ouverture d'une boulangerie ». Sikap warga terhadap sepeda dan lahan tidak disebut.",
      },
      {
        q: "Quel risque le conseiller met-il en avant ?",
        opts: [
          "L'embellissement de certains quartiers pourrait en chasser les habitants modestes.",
          "La ville du quart d'heure augmenterait la circulation dans le centre.",
          "Les commerces du centre-ville perdraient leur clientèle.",
          "Le mélange des logements et des activités créerait des nuisances.",
        ],
        explain: "Harga naik di kawasan yang dipercantik, sehingga warga kurang mampu terdorong ke tempat yang justru butuh mobil: kota 15 menit « pour ceux qui en ont les moyens ».",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oLong(
    3,
    "On connaît la querelle qui opposa, à la fin du dix-huitième siècle, Benjamin Constant à Kant. Constant soutenait qu'un principe moral appliqué sans nuance devient absurde : si un assassin vous demande où se cache votre ami, nul ne vous reprochera de lui mentir. Kant lui répondit, avec une intransigeance qui a beaucoup choqué, que le devoir de véracité ne souffre aucune exception, pas même celle-là. On a coutume d'en rire, comme d'un excès de philosophe enfermé dans son système. Je voudrais, sinon défendre Kant, du moins le prendre au sérieux. Car l'essentiel, chez lui, n'est pas qu'il faille livrer l'ami ; c'est que le mensonge, fût-il bien intentionné, ruine la confiance sans laquelle aucune parole n'a de valeur. Celui qui s'autorise à mentir lorsqu'il le juge bon se fait juge, seul, de ce que les autres ont le droit de savoir. Et l'on sait combien, sous couvert de protéger, cette prérogative est commode. Que l'on songe aux mensonges dits pieux que l'on fait aux malades sur leur état, ou aux citoyens sur la gravité d'une crise, pour leur épargner une inquiétude que l'on juge excessive. Ce n'est pas que la vérité doive être assénée sans égard. Entre mentir et tout dire, il y a la place du silence, de la discrétion, du tact. Se taire n'est pas tromper. Peut-être est-ce là que Constant et Kant se seraient rejoints, s'ils avaient accepté de s'écouter : le devoir n'est pas de tout révéler, mais de ne pas fabriquer le faux. Reste le cas limite de l'assassin à la porte. Je n'ai pas la prétention de le trancher. Je constate seulement qu'il est commode de juger une morale sur ses cas extrêmes, et de s'en servir ensuite pour s'accorder, dans les cas ordinaires, des libertés que l'extrême ne justifiait pas.",
    [
      {
        q: "Quelle attitude le conférencier adopte-t-il à l'égard de la thèse de Kant ?",
        opts: [
          "Sans la faire sienne, il refuse de la tourner en dérision.",
          "Il la défend sans réserve contre Constant.",
          "Il la juge absurde, comme la plupart des commentateurs.",
          "Il estime qu'elle a été mal comprise par Constant seul.",
        ],
        explain: "« Je voudrais, sinon défendre Kant, du moins le prendre au sérieux » : ia tidak membela sepenuhnya, tetapi menolak menertawakannya. Ia juga mengaku tidak memutuskan kasus pembunuh di pintu.",
      },
      {
        q: "Selon le conférencier, quel est l'essentiel de l'argument kantien ?",
        opts: [
          "Le mensonge, même bien intentionné, détruit la confiance qui donne sa valeur à la parole.",
          "Il faut toujours dire la vérité à celui qui la demande, fût-il un assassin.",
          "Le mensonge est un délit que la loi devrait punir.",
          "Les intentions comptent davantage que les actes.",
        ],
        explain: "« L'essentiel, chez lui, n'est pas qu'il faille livrer l'ami ; c'est que le mensonge… ruine la confiance. » Opsi « Il faut toujours dire la vérité… » adalah kesimpulan harfiah Kant, tetapi pembicara menegaskan itu bukan intinya.",
      },
      {
        q: "Quelle distinction le conférencier propose-t-il pour concilier les deux positions ?",
        opts: [
          "entre se taire et tromper",
          "entre mensonges publics et mensonges privés",
          "entre intentions et conséquences",
          "entre vérité scientifique et vérité morale",
        ],
        explain: "« Entre mentir et tout dire, il y a la place du silence… Se taire n'est pas tromper » : kewajiban bukan mengungkap segalanya, melainkan tidak membuat kepalsuan.",
      },
      {
        q: "Que reproche-t-il, en conclusion, à l'usage des cas extrêmes ?",
        opts: [
          "Ils servent souvent à justifier des mensonges ordinaires qu'ils ne légitiment pas.",
          "Ils sont trop rares pour intéresser la philosophie morale.",
          "Ils prouvent que la morale de Kant est inapplicable.",
          "Ils obligent à renoncer à tout principe moral.",
        ],
        explain: "Kasus ekstrem dipakai untuk memberi diri kebebasan « dans les cas ordinaires… que l'extrême ne justifiait pas ». Ia tidak menyimpulkan moral Kant tak dapat diterapkan.",
      },
    ],
  ),
];

// ================================================================
// Compréhension de l'oral: extraits courts
// ================================================================

const court: Question[] = [
  // Dasar
  ...oCourt(1, "La commune de Montval-sur-Orne a décidé d'éteindre l'éclairage public entre une heure et cinq heures du matin, sauf dans les rues commerçantes du centre. La municipalité met en avant les économies d'énergie, mais pas seulement. Selon l'adjointe à l'environnement, l'obscurité nocturne est indispensable à de nombreuses espèces, en particulier aux chauves-souris et aux insectes, dont les déplacements sont perturbés par la lumière artificielle. Quant aux craintes exprimées par certains habitants en matière de sécurité, l'élue rappelle que la mesure sera évaluée au bout de six mois, en lien avec la gendarmerie.", [
    {
      q: "Outre les économies d'énergie, quelle raison la municipalité invoque-t-elle ?",
      opts: ["la protection de la faune nocturne", "la sécurité des habitants", "la vitalité des rues commerçantes", "le sommeil des riverains"],
      explain: "« Mais pas seulement » mengantar alasan kedua: kegelapan malam penting bagi kelelawar dan serangga. Keamanan adalah kekhawatiran warga, bukan alasan kebijakan.",
    },
  ]),
  ...oCourt(1, "Femme: Quand la librairie du quartier a annoncé sa fermeture, vous avez décidé de la racheter, à plusieurs centaines d'habitants. Pourquoi ? Homme: Parce que nous avons compris que ce n'était pas seulement un commerce qui disparaissait. C'était le seul endroit du quartier où l'on pouvait entrer sans être obligé d'acheter quoi que ce soit, discuter, feuilleter, rencontrer des voisins. Femme: Vous n'avez pourtant aucune expérience du métier. Homme: C'est vrai, et c'est pourquoi nous avons gardé la libraire. Nous apportons le capital, elle apporte le savoir-faire. Personne parmi nous n'a l'intention de devenir libraire.", [
    {
      q: "Quelle répartition des rôles l'homme décrit-il ?",
      opts: [
        "Les habitants financent, la libraire continue d'exercer le métier.",
        "Les habitants se relaient pour tenir la librairie.",
        "La libraire forme les habitants pour qu'ils la remplacent.",
        "La mairie apporte le capital, les habitants le savoir-faire.",
      ],
      explain: "« Nous apportons le capital, elle apporte le savoir-faire. Personne parmi nous n'a l'intention de devenir libraire. » Balai kota tidak disebut.",
    },
  ]),
  ...oCourt(1, "Faut-il traquer tous les anglicismes ? Je ne le crois pas. Une langue vivante emprunte, elle l'a toujours fait, et le français a d'ailleurs abondamment prêté à l'anglais. Ce qui me gêne, ce n'est pas l'emprunt, c'est l'emprunt inutile, celui qui remplace un mot français parfaitement clair par un terme anglais plus flou, dans le seul but de paraître moderne. Dire deadline au lieu de date limite, ce n'est pas enrichir la langue, c'est l'appauvrir en ayant l'air de l'enrichir.", [
    {
      q: "Que critique le chroniqueur ?",
      opts: [
        "les emprunts qui remplacent sans nécessité un mot français clair",
        "tous les emprunts du français à l'anglais",
        "l'influence du français sur la langue anglaise",
        "les mots français jugés démodés",
      ],
      explain: "Pola « ce n'est pas l'emprunt, c'est l'emprunt inutile »: ia menerima serapan, yang dikritik hanya serapan yang menggantikan kata Prancis yang sudah jelas.",
    },
  ]),
  ...oCourt(1, "Femme: On entend souvent dire que le repas de famille est en voie de disparition. Votre enquête dit le contraire ? Homme: Elle dit quelque chose de plus nuancé. En semaine, effectivement, les horaires de chacun rendent les repas communs plus rares. Mais le repas du week-end, lui, a pris une importance nouvelle. Les familles y consacrent davantage de temps, et elles le vivent comme un moment à protéger. Le rituel n'a pas disparu, il s'est déplacé.", [
    {
      q: "Que montre l'enquête, selon le sociologue ?",
      opts: [
        "Le repas familial se concentre désormais sur le week-end.",
        "Le repas familial a disparu en semaine comme le week-end.",
        "Les familles mangent ensemble plus souvent qu'avant en semaine.",
        "Les familles jugent le repas du week-end trop long.",
      ],
      explain: "« Le rituel n'a pas disparu, il s'est déplacé »: makan bersama di hari kerja makin jarang, tetapi makan akhir pekan makin penting.",
    },
  ]),
  // Menengah
  ...oCourt(2, "Femme: Des logiciels prétendent prédire l'issue d'un procès à partir des décisions passées. Faut-il s'en inquiéter ? Homme: Ni s'en inquiéter outre mesure, ni s'en émerveiller. Comme outil d'information, pour un avocat qui veut évaluer ses chances, c'est utile. Le problème commencerait si le juge s'y référait comme à une norme. Car ces outils reproduisent le passé, ils ne peuvent pas l'infléchir. Or, une partie de la jurisprudence progresse précisément parce qu'un juge, un jour, a refusé de faire comme d'habitude.", [
    {
      q: "Pour quelle raison le magistrat refuse-t-il que le juge se fonde sur ces logiciels ?",
      opts: [
        "Ils figeraient la jurisprudence en reproduisant les décisions passées.",
        "Ils commettent trop d'erreurs de calcul.",
        "Ils sont réservés aux avocats les plus fortunés.",
        "Ils sont interdits par la loi.",
      ],
      explain: "« Ces outils reproduisent le passé, ils ne peuvent pas l'infléchir », padahal yurisprudensi maju karena hakim kadang menolak « faire comme d'habitude ». Bagi pengacara alat ini justru dinilai berguna.",
    },
  ]),
  ...oCourt(2, "Il est de bon ton, dans certains cercles, d'opposer la croissance et la sobriété comme le bien et le mal, quel que soit le camp que l'on choisit. Cette querelle me paraît mal posée. La question n'est pas de savoir si l'on veut plus ou moins de croissance en général, mais de quoi l'on veut davantage, et de quoi l'on veut moins. Davantage de rénovation des logements, de transports collectifs, de soins. Moins de gaspillage et d'objets jetables. Raisonner en agrégats, c'est s'interdire de penser les choix concrets.", [
    {
      q: "Que reproche le chroniqueur au débat entre croissance et sobriété ?",
      opts: [
        "Il raisonne de façon globale au lieu de porter sur des choix précis.",
        "Il ignore complètement la question écologique.",
        "Il donne toujours raison aux partisans de la croissance.",
        "Il reste réservé aux spécialistes de l'économie.",
      ],
      explain: "« Raisonner en agrégats, c'est s'interdire de penser les choix concrets »: pertanyaannya bukan lebih atau kurang tumbuh secara umum, melainkan lebih banyak apa dan lebih sedikit apa.",
    },
  ]),
  ...oCourt(2, "Homme: Tu as vu, Claire Ardant a refusé le prix ? Femme: Oui, elle explique qu'elle écrit pour être lue, pas pour être couronnée. Homme: C'est un peu facile, quand on vend déjà beaucoup de livres. Femme: Peut-être, mais elle reverse aussi la dotation à une association de lecture en prison. Ce n'est donc pas qu'un geste d'orgueil. Homme: Je te l'accorde. Mais refuser un prix, c'est encore une manière d'en parler.", [
    {
      q: "Quelle réserve l'homme maintient-il à la fin ?",
      opts: [
        "Le refus attire lui aussi l'attention sur l'écrivaine.",
        "La romancière aurait dû garder la dotation.",
        "Ce prix n'a aucune valeur littéraire.",
        "La romancière ne vend pas assez de livres pour se permettre ce refus.",
      ],
      explain: "Ia mengakui argumen soal donasi (« Je te l'accorde »), tetapi menambahkan bahwa menolak hadiah tetap « une manière d'en parler », artinya tetap menarik perhatian. Ia sebelumnya justru bilang penulis itu sudah laris.",
    },
  ]),
  ...oCourt(2, "À force de multiplier les journées, les anniversaires et les célébrations, ne risque-t-on pas d'user la mémoire qu'on prétend entretenir ? Une commémoration n'a de sens que si elle interrompt le cours ordinaire des jours. Lorsqu'il y en a une presque chaque semaine, elle devient un bruit de fond, et l'on ne s'arrête plus. Ce n'est pas le souvenir que je conteste, c'est son inflation.", [
    {
      q: "Quelle est la thèse de l'éditorialiste ?",
      opts: [
        "La multiplication des commémorations en affaiblit la portée.",
        "Il faudrait supprimer toutes les commémorations.",
        "Les commémorations portent sur trop peu de sujets.",
        "Le public se désintéresse de l'histoire faute d'éducation.",
      ],
      explain: "« Ce n'est pas le souvenir que je conteste, c'est son inflation »: peringatan yang terlalu sering menjadi « bruit de fond ». Ia tidak meminta semua peringatan dihapus.",
    },
  ]),
  // Mahir
  ...oCourt(3, "Rendons enfin justice à la réunion, cette invention géniale qui permet à dix personnes de constater ensemble qu'il faudra se revoir. Grâce à elle, aucune décision n'est jamais prise à la légère, ni d'ailleurs prise du tout. Elle offre en outre à chacun l'occasion précieuse de répéter, avec ses propres mots, ce que le précédent vient de dire. Et que l'on ne vienne pas me parler de productivité, car l'essentiel, voyez-vous, est d'avoir été convié.", [
    {
      q: "Quelle est la position réelle du chroniqueur ?",
      opts: [
        "Il dénonce l'inefficacité des réunions sous couvert d'en faire l'éloge.",
        "Il admire la prudence que permettent les réunions.",
        "Il regrette de ne pas être convié à davantage de réunions.",
        "Il défend les réunions contre ceux qui parlent de productivité.",
      ],
      explain: "Antifrasis: pujian (« invention géniale », « occasion précieuse ») diikuti fakta yang menjatuhkan (« ni d'ailleurs prise du tout », mengulang ucapan orang sebelumnya). Pilihan lain membaca pujian itu secara harfiah.",
    },
  ]),
  ...oCourt(3, "On confond volontiers la tolérance avec l'indifférence. Elles se ressemblent en surface, puisque dans les deux cas on laisse l'autre penser ce qu'il veut. Mais l'indifférent laisse faire parce que cela ne le concerne pas, alors que le tolérant supporte une opinion qui le heurte, et il la supporte précisément parce qu'il la prend au sérieux. Il n'y a de tolérance que là où il y aurait matière à intolérance. Celui que rien ne dérange n'est pas tolérant, il est simplement absent.", [
    {
      q: "Selon le philosophe, qu'est-ce qui distingue la tolérance de l'indifférence ?",
      opts: [
        "Le tolérant accepte une opinion qui le dérange réellement.",
        "Le tolérant laisse chacun penser ce qu'il veut, contrairement à l'indifférent.",
        "L'indifférent prend davantage au sérieux les opinions d'autrui.",
        "La tolérance exige de partager l'opinion d'autrui.",
      ],
      explain: "Membiarkan orang lain berpikir sesukanya adalah kesamaan keduanya (« dans les deux cas »), jadi bukan pembeda. Pembedanya: orang toleran menahan pendapat yang « le heurte » karena ia menganggapnya serius.",
    },
  ]),
  ...oCourt(3, "Homme: Bon, j'ai fini par repeindre la cuisine moi-même, sans attendre le peintre. Femme: Je vois ça. Il y a du vert jusque sur les poignées des placards, et sur le chat. Bravo, quel travail d'orfèvre. Homme: Tu exagères, ce n'est que le début. Femme: Ah, parce qu'il y a une suite ? Je sens que nous allons bien nous amuser.", [
    {
      q: "Que pense la femme du travail de l'homme ?",
      opts: [
        "Elle le juge bâclé et redoute la suite.",
        "Elle admire la minutie avec laquelle il a travaillé.",
        "Elle trouve la couleur choisie particulièrement réussie.",
        "Elle a hâte de l'aider pour la suite des travaux.",
      ],
      explain: "« Travail d'orfèvre » (pekerjaan sangat teliti) diucapkan sinis setelah ia menyebut cat hijau di gagang lemari dan di kucing; « nous allons bien nous amuser » juga antifrasis yang menunjukkan kekhawatiran.",
    },
  ]),
  ...oCourt(3, "Le soupçon s'est étendu à tout. Il n'est pas jusqu'aux dictionnaires que l'on ne soupçonne de parti pris. On pourrait s'en réjouir, puisque le doute est le commencement de la pensée. Encore faut-il qu'il soit méthodique. Un doute qui se porte sur tout, également et sans examen, ne vaut guère mieux qu'une crédulité universelle. Il en est même la forme inversée.", [
    {
      q: "Que signifie la phrase « il n'est pas jusqu'aux dictionnaires que l'on ne soupçonne de parti pris » ?",
      opts: [
        "Même les dictionnaires sont soupçonnés de partialité.",
        "Les dictionnaires sont les seuls ouvrages que l'on ne soupçonne pas.",
        "On ne soupçonne plus les dictionnaires de parti pris.",
        "Les dictionnaires soupçonnent les autres ouvrages de parti pris.",
      ],
      explain: "« Il n'est pas jusqu'à X que… ne… » (struktur sastra dengan subjonctif) berarti « bahkan X pun… ». Dua negasinya saling meniadakan, jadi kalimatnya bermakna positif: kamus pun dicurigai.",
    },
  ]),
  // Tambahan · Dasar
  ...oCourt(1, "La direction du musée des Beaux-Arts de Lorvel annonce la fin de la gratuité du premier dimanche du mois. La mesure, explique-t-elle, n'avait pas atteint son objectif. Les enquêtes ont montré que ces journées attiraient surtout des visiteurs déjà familiers des musées, venus profiter de l'aubaine, tandis que les salles étaient si bondées que les œuvres devenaient difficiles à voir. Le musée réservera désormais des créneaux gratuits, sur inscription, aux associations de quartier et aux établissements scolaires.", [
    {
      q: "Pourquoi le musée met-il fin à la gratuité du premier dimanche ?",
      opts: [
        "Elle profitait surtout à un public déjà habitué des musées.",
        "Elle coûtait trop cher au musée.",
        "Elle n'attirait presque aucun visiteur.",
        "Elle était réservée aux établissements scolaires.",
      ],
      explain: "Hari gratis itu menarik « surtout des visiteurs déjà familiers des musées », jadi tujuannya tidak tercapai. Ruangan justru terlalu penuh; biaya tidak disebut.",
    },
  ]),
  ...oCourt(1, "Homme: Vous fabriquez des fromages au lait cru, alors que de plus en plus de producteurs passent au lait pasteurisé. Pourquoi résister ? Femme: Parce que le lait cru, c'est le goût du lieu. La flore du lait change selon les prés, les saisons, l'alimentation des bêtes. La pasteurisation élimine les risques, certes, mais elle efface aussi ces différences. On obtient un fromage sûr, régulier… et le même partout. Homme: Et les risques sanitaires ? Femme: Ils existent, je ne le nie pas. C'est pourquoi nos contrôles sont bien plus fréquents que ceux qu'impose la réglementation.", [
    {
      q: "Comment la fromagère répond-elle à la question des risques sanitaires ?",
      opts: [
        "Elle les reconnaît et multiplie les contrôles.",
        "Elle affirme que le lait cru ne présente aucun risque.",
        "Elle admet que la pasteurisation serait préférable.",
        "Elle juge la réglementation trop sévère.",
      ],
      explain: "« Ils existent, je ne le nie pas » lalu pemeriksaannya « bien plus fréquents que ceux qu'impose la réglementation ». Ia tidak mengeluhkan aturan.",
    },
  ]),
  ...oCourt(1, "Il est des mots qui, à force de servir, ne disent plus rien. Résilience en fait partie. Le terme désignait à l'origine la capacité d'un matériau à résister à un choc, puis, en psychologie, celle d'une personne à se reconstruire après un traumatisme. Le voici désormais appliqué aux villes, aux entreprises, aux chaînes logistiques, aux budgets. Le danger n'est pas seulement l'usure du mot. C'est qu'à force de louer la capacité à encaisser les chocs, on finit par ne plus se demander d'où ils viennent, ni s'il ne vaudrait pas mieux les éviter.", [
    {
      q: "Que reproche principalement le chroniqueur à l'usage actuel du mot « résilience » ?",
      opts: [
        "Il détourne l'attention des causes des chocs.",
        "Il est employé dans un sens contraire à son origine.",
        "Il appartient au vocabulaire technique des ingénieurs.",
        "Il ne devrait s'appliquer qu'aux traumatismes individuels.",
      ],
      explain: "« Le danger n'est pas seulement l'usure du mot » : bahaya utamanya, kita berhenti bertanya dari mana guncangan datang dan apakah sebaiknya dicegah.",
    },
  ]),
  ...oCourt(1, "Femme: Vous logez chez une dame de quatre-vingt-cinq ans, contre un loyer symbolique. Comment ça se passe ? Homme: Très bien. En échange, je m'engage à être présent le soir et à faire quelques courses. Ce n'est pas un travail d'aide à domicile, et ce n'est pas non plus une colocation ordinaire. Disons que c'est une présence. Elle se sent plus rassurée la nuit, et moi, je peux faire mes études à Paris, ce qui m'aurait été impossible avec les loyers actuels.", [
    {
      q: "Comment l'étudiant définit-il son rôle ?",
      opts: [
        "Comme une présence rassurante, distincte d'un emploi d'aide à domicile",
        "Comme un emploi d'aide à domicile rémunéré",
        "Comme une colocation ordinaire entre adultes",
        "Comme un service de courses à domicile",
      ],
      explain: "« Ce n'est pas un travail d'aide à domicile, et ce n'est pas non plus une colocation ordinaire. Disons que c'est une présence. » Belanja hanya bagian kecil dari kesepakatan.",
    },
  ]),
  // Tambahan · Menengah
  ...oCourt(2, "On répète volontiers que lorsqu'un service est gratuit, c'est que vous êtes le produit. La formule est efficace, mais elle est trop simple. Les bibliothèques municipales sont gratuites, et personne ne revend vos lectures. La vraie question n'est pas de savoir si un service est payant, mais qui le finance, et ce que ce financeur attend en retour. Une gratuité financée par l'impôt n'engage pas l'usager de la même manière qu'une gratuité financée par la publicité.", [
    {
      q: "Pourquoi l'économiste juge-t-il la formule trop simple ?",
      opts: [
        "Toutes les gratuités ne reposent pas sur l'exploitation des usagers.",
        "Les services payants exploitent davantage les usagers.",
        "La publicité ne finance qu'une faible part des services gratuits.",
        "Les bibliothèques revendent elles aussi les données de leurs lecteurs.",
      ],
      explain: "Perpustakaan gratis tanpa « revendre vos lectures » ; yang penting siapa yang membiayai dan apa harapannya. Layanan berbayar tidak dibandingkan.",
    },
  ]),
  ...oCourt(2, "Femme: Tu as lu les critiques avant d'aller voir le film ? Homme: Jamais. Je préfère arriver vierge de tout jugement. Femme: Vierge, vraiment ? Tu as vu la bande-annonce, l'affiche, tu sais qui l'a réalisé. Homme: C'est vrai, mais ce sont des informations, pas des avis. Femme: Je n'en suis pas si sûre. Une bande-annonce, c'est un avis : celui du distributeur, qui a choisi ce qu'il fallait te montrer pour que tu viennes. Le critique, lui, au moins, n'a rien à te vendre.", [
    {
      q: "Quel argument la femme oppose-t-elle à l'homme ?",
      opts: [
        "La bande-annonce est déjà un jugement orienté, et intéressé.",
        "Les critiques sont plus fiables que les avis des spectateurs.",
        "On ne peut pas apprécier un film sans connaître son réalisateur.",
        "Les affiches révèlent souvent la fin du film.",
      ],
      explain: "Trailer adalah « un avis : celui du distributeur », yang memilih apa yang ditampilkan agar penonton datang. Ulasan penonton tidak dibahas.",
    },
  ]),
  ...oCourt(2, "On confond souvent pardonner et oublier, au point de croire que le pardon serait une forme d'amnésie volontaire. C'est presque l'inverse. On n'oublie que ce qui ne nous a pas atteints ; on ne pardonne que ce dont on se souvient. Le pardon suppose la mémoire de l'offense, et il consiste précisément à renoncer à la vengeance sans renoncer au souvenir. Celui qui a oublié n'a rien à pardonner.", [
    {
      q: "Selon le philosophe, quel rapport le pardon entretient-il avec la mémoire ?",
      opts: [
        "Il suppose que l'on se souvienne de l'offense.",
        "Il exige que l'on efface le souvenir de l'offense.",
        "Il est sans rapport avec le souvenir de l'offense.",
        "Il conduit peu à peu à l'oubli de l'offense.",
      ],
      explain: "« On ne pardonne que ce dont on se souvient » : memaafkan berarti melepaskan balas dendam « sans renoncer au souvenir ».",
    },
  ]),
  ...oCourt(
    2,
    "Homme: Le droit à l'oubli permet de demander aux moteurs de recherche de déréférencer certaines informations vous concernant. N'est-ce pas une forme de censure ? Femme: Le mot me paraît excessif. L'information n'est pas supprimée ; l'article reste en ligne, dans les archives du journal. Ce qui disparaît, c'est le lien qui apparaissait lorsqu'on tapait votre nom. Homme: La nuance est mince. Femme: Elle est essentielle. Il y a une différence entre une information qu'on peut retrouver si on la cherche et une information qui vous poursuit à chaque recherche, vingt ans après les faits. Cela dit, je reconnais que l'arbitrage est délicat : ce droit ne doit pas permettre à un responsable public d'effacer ce que les citoyens ont le droit de savoir.",
    [
      {
        q: "Pourquoi la juriste récuse-t-elle le mot « censure » ?",
        opts: [
          "L'information reste accessible, seul le lien associé au nom disparaît.",
          "Les journaux acceptent volontiers de supprimer leurs articles.",
          "Le déréférencement ne concerne que des informations fausses.",
          "Les moteurs de recherche refusent la plupart des demandes.",
        ],
        explain: "« L'article reste en ligne… Ce qui disparaît, c'est le lien » yang muncul saat nama seseorang dicari.",
      },
      {
        q: "Quelle limite reconnaît-elle à ce droit ?",
        opts: [
          "Il ne doit pas servir aux responsables publics à cacher des informations d'intérêt général.",
          "Il ne s'applique pas aux faits de plus de vingt ans.",
          "Il ne protège que les personnes célèbres.",
          "Il oblige les journaux à corriger leurs archives.",
        ],
        explain: "« Ce droit ne doit pas permettre à un responsable public d'effacer ce que les citoyens ont le droit de savoir. » Dua puluh tahun hanya contoh, bukan batas hukum.",
      },
    ],
  ),
  // Tambahan · Mahir
  ...oCourt(3, "Réjouissons-nous : le malheur n'existe plus, il n'y a que des gens qui n'ont pas lu le bon livre. Vous êtes épuisé ? Vous manquez de gratitude. Votre entreprise licencie ? C'est l'occasion de sortir de votre zone de confort. Le loyer augmente ? Respirez profondément, visualisez l'abondance. Il fallait y penser : transformer chaque difficulté sociale en défaut de caractère, et vendre le remède à ceux-là mêmes qu'on vient de déclarer coupables. C'est, convenons-en, un modèle économique admirable.", [
    {
      q: "Que dénonce le chroniqueur ?",
      opts: [
        "Une littérature qui rend chacun responsable de difficultés collectives, et en tire profit",
        "Le manque de gratitude des salariés envers leurs employeurs",
        "L'inefficacité des techniques de respiration face au stress",
        "La hausse des loyers dans les grandes villes",
      ],
      explain: "Antifrasis: « Réjouissons-nous », « modèle économique admirable » adalah ejekan. Intinya: masalah sosial diubah menjadi « défaut de caractère » lalu obatnya dijual kepada yang disalahkan.",
    },
  ]),
  ...oCourt(3, "Femme: Alors, ce discours du ministre ? Homme: Disons qu'il ne restera pas dans les annales de l'éloquence. Femme: À ce point ? Homme: Il a eu le mérite de la brièveté, ce qui n'est pas rien quand on n'a rien à dire. Et je dois reconnaître qu'il n'a pas complètement perdu son auditoire : le premier rang est resté éveillé presque jusqu'à la fin.", [
    {
      q: "Quel jugement l'homme porte-t-il sur le discours ?",
      opts: [
        "Il le juge creux et ennuyeux, à coups de litotes et d'ironie.",
        "Il salue sincèrement sa brièveté et son efficacité.",
        "Il le trouve trop long, mais riche en idées.",
        "Il reconnaît qu'il a captivé l'ensemble du public.",
      ],
      explain: "Litote « ne restera pas dans les annales » (= buruk), pujian palsu soal singkatnya « quand on n'a rien à dire » (= kosong), dan « le premier rang est resté éveillé presque » (= membosankan).",
    },
  ]),
  ...oCourt(3, "Elle eût voulu qu'il parlât, qu'il se justifiât, fût-ce maladroitement ; n'importe quelle explication lui eût semblé préférable à ce silence poli. Mais il se contenta de la remercier de sa patience, avec une courtoisie si parfaite qu'elle comprit, mieux que par tous les aveux, qu'il n'y avait plus rien à attendre.", [
    {
      q: "Que comprend la femme à la fin de l'extrait ?",
      opts: [
        "Que cette courtoisie parfaite signifie la fin de tout espoir",
        "Que l'homme va enfin lui fournir une explication",
        "Que l'homme lui avoue maladroitement ses torts",
        "Que sa patience a enfin été récompensée",
      ],
      explain: "Kesopanan yang « si parfaite » justru lebih jelas daripada pengakuan: « il n'y avait plus rien à attendre ». « Eût voulu », « parlât », « se justifiât », « fût-ce » adalah subjonctif imparfait/plus-que-parfait sastra; penjelasan yang ia harapkan tidak pernah datang.",
    },
  ]),
  ...oCourt(3, "On tient souvent la honte et la culpabilité pour deux noms d'un même malaise. La distinction est pourtant précieuse. La culpabilité porte sur un acte : j'ai mal agi, et je peux réparer. La honte porte sur l'être : je suis indigne, et l'on ne répare pas ce que l'on est. C'est pourquoi la culpabilité peut être féconde, puisqu'elle ouvre la voie à la réparation, quand la honte, le plus souvent, enferme et pousse à se cacher.", [
    {
      q: "Pourquoi, selon l'auteur, la culpabilité peut-elle être féconde, contrairement à la honte ?",
      opts: [
        "Elle porte sur un acte, que l'on peut réparer.",
        "Elle est moins douloureuse que la honte.",
        "Elle concerne l'être tout entier.",
        "Elle pousse à se retirer pour réfléchir.",
      ],
      explain: "Rasa bersalah menyangkut perbuatan (« je peux réparer »), sedangkan rasa malu menyangkut diri (« l'on ne répare pas ce que l'on est ») dan membuat orang bersembunyi.",
    },
  ]),
];

// ================================================================
// Compréhension des écrits: dossier
// ================================================================

const DOSSIER_BRUIT =
  "Document 1 – Article\nLe bruit est souvent perçu comme une simple gêne. Les spécialistes de la santé publique y voient pourtant un véritable enjeu sanitaire. Une exposition prolongée au bruit nocturne fragmente le sommeil, même lorsque le dormeur ne se réveille pas complètement, et elle est associée à une fatigue chronique, à des troubles de la concentration et à un risque cardiovasculaire accru. Les habitants des centres-villes animés sont les premiers concernés.\n\nDocument 2 – Témoignage\n« J'ai acheté mon appartement pour la vie de quartier, je ne vais pas le nier. Mais entre la terrasse qui ferme à deux heures et les groupes qui discutent ensuite sous mes fenêtres, je dors rarement avant trois heures. Je ne demande pas que le quartier devienne un dortoir ; je demande que la nuit reste la nuit. » (Nadia, 41 ans, infirmière)\n\nDocument 3 – Tribune d'un exploitant de bar\nOn accuse les bars de tous les maux. Pourtant, la plupart des nuisances viennent de la rue, une fois les établissements fermés, et non de nos salles. Fermer plus tôt ne ferait que déplacer le problème vers les parcs et les parkings, sans aucun contrôle. Mieux vaudrait financer des médiateurs de nuit et des transports nocturnes, afin que la clientèle se disperse rapidement.";

const DOSSIER_LANGUES =
  "Document 1 – Entretien avec une linguiste\nLes recherches sur le bilinguisme précoce convergent sur un point : apprendre deux langues dès l'enfance ne nuit pas à la maîtrise de la langue principale, contrairement à une crainte encore répandue. Qu'il s'agisse de l'anglais ou d'une langue régionale importe peu de ce point de vue ; c'est l'habitude de passer d'un système à l'autre qui développe certaines capacités d'attention. Encore faut-il que l'exposition soit régulière et suffisante.\n\nDocument 2 – Lettre d'un enseignant\nJe n'ai rien contre les langues régionales, que je trouve même précieuses. Mais soyons lucides : dans mon académie, on peine déjà à remplacer les professeurs de mathématiques absents. Ouvrir des filières bilingues sans enseignants formés, c'est condamner ces langues à un enseignement au rabais, qui finira par décourager les familles.\n\nDocument 3 – Éditorial\nOn justifie souvent l'enseignement des langues régionales par leur utilité, qu'elle soit cognitive ou touristique. C'est se placer sur le terrain de l'adversaire. Une langue n'a pas à prouver qu'elle est rentable pour mériter d'être transmise ; elle est une manière singulière de nommer le monde, et sa disparition est une perte en soi, comme celle d'une espèce.";

const DOSSIER_OEUVRE =
  "Document 1 – Extrait d'un essai\nJuger un roman à l'aune de la conduite de son auteur, c'est commettre une erreur de catégorie. L'œuvre, une fois publiée, échappe à celui qui l'a écrite ; elle vit de la lecture qu'on en fait, et non de la biographie de son créateur. Si l'on devait expurger les bibliothèques de tous les écrivains peu recommandables, elles seraient singulièrement dégarnies, et l'on n'y aurait guère gagné en morale.\n\nDocument 2 – Tribune d'une philosophe\nLa formule « séparer l'œuvre de l'artiste » a le mérite de la simplicité ; c'est d'ailleurs le seul. Elle suppose qu'une œuvre flotterait au-dessus de la vie qui l'a produite. Or, il arrive que l'œuvre elle-même porte la trace des actes qu'on reproche à son auteur, voire qu'elle les justifie. Dans ce cas, la lire sans rien en savoir, ce n'est pas faire preuve de rigueur, c'est choisir de ne pas voir. Je ne plaide pas pour la censure ; je plaide pour une lecture qui ne se bande pas les yeux.\n\nDocument 3 – Propos d'un directeur de musée\nNous n'avons retiré aucune toile de nos salles. Nous avons en revanche enrichi les cartels : la biographie de l'artiste y figure désormais, sans complaisance ni réquisitoire. Le public n'a pas besoin qu'on pense à sa place ; il a besoin qu'on ne lui cache rien.";

const DOSSIER_CODE =
  "Document 1 – Article\nPlusieurs pays ont introduit l'initiation à la programmation dès l'école primaire. Les élèves y apprennent à décomposer un problème en étapes, à formuler des instructions précises et à corriger leurs erreurs. Pour les promoteurs de cette réforme, il s'agit moins de former de futurs informaticiens que de développer une manière de raisonner utile dans toutes les disciplines.\n\nDocument 2 – Tribune d'une institutrice\nOn nous demande d'enseigner le code, l'anglais, l'éducation aux médias, le développement durable… Fort bien. Mais l'emploi du temps n'est pas extensible, et chaque nouvelle priorité se fait au détriment du français et des mathématiques, où les résultats de nos élèves reculent. Avant d'ajouter, il faudrait avoir le courage de choisir.\n\nDocument 3 – Propos d'un ingénieur\nApprendre à coder, ce n'est pas apprendre un langage informatique, qui sera dépassé dans dix ans. C'est comprendre que les applications que nous utilisons ont été conçues par des humains, avec des choix et des intentions. Un citoyen qui l'ignore est un usager docile ; celui qui le sait peut devenir un usager critique.";

const DOSSIER_DIAGNOSTIC =
  "Document 1 – Résumé d'une étude\nDans une étude portant sur plusieurs milliers de radiographies, un logiciel d'intelligence artificielle a détecté certaines tumeurs avec une précision comparable à celle de radiologues expérimentés. Les auteurs soulignent toutefois que ses performances chutent lorsque les images proviennent d'appareils ou d'hôpitaux différents de ceux qui ont servi à l'entraîner.\n\nDocument 2 – Témoignage d'un radiologue\nJe ne crains pas d'être remplacé ; je crains d'être tenté de ne plus regarder. Quand la machine a raison neuf fois sur dix, on finit par la croire la dixième. Or c'est précisément dans les cas rares, ceux qu'elle a peu vus, que notre regard est irremplaçable.\n\nDocument 3 – Tribune d'une association de patients\nDans les déserts médicaux, où il faut attendre des mois pour un examen, l'intelligence artificielle n'est pas une menace, c'est une chance. Nous ne demandons pas qu'on se passe des médecins ; nous demandons qu'on ne refuse pas, au nom d'une perfection abstraite, un outil qui permettrait d'être soigné plus tôt.";

const DOSSIER_RUES =
  "Document 1 – Extrait d'un rapport municipal\nPlusieurs rues de la ville portent le nom de personnalités dont le rôle dans la traite négrière est aujourd'hui documenté, à commencer par l'armateur Armand Delorme. La commission propose de conserver les plaques en y ajoutant un panneau explicatif, et de réserver les prochaines dénominations à des figures sous-représentées, notamment des femmes.\n\nDocument 2 – Tribune d'un historien\nDébaptiser une rue, ce n'est pas effacer l'histoire, contrairement à ce que l'on répète ; l'histoire s'écrit dans les livres et les archives, non sur les plaques. Une plaque n'enseigne rien : elle honore. La question n'est donc pas de savoir si un personnage a existé, mais si nous voulons continuer à l'honorer. On objecte qu'il serait injuste de juger un homme du XVIIIe siècle à l'aune de nos valeurs. L'argument serait recevable si nul, à son époque, n'avait rien trouvé à redire à la traite. Or des voix s'élevaient déjà contre elle de son vivant.\n\nDocument 3 – Lettre d'une habitante\nJ'habite rue Armand-Delorme depuis trente ans. On voudrait aujourd'hui que j'aie honte de mon adresse, ou que je change mes papiers, mes cartes, mes abonnements, pour soulager la conscience de quelques élus. Qu'on ajoute un panneau, soit. Mais qu'on ne fasse pas payer aux habitants le prix d'un débat qui se règle si commodément sur leur dos.";

const dossier: Question[] = [
  // Dasar
  ...eDossier(1, DOSSIER_BRUIT, [
    {
      q: "Selon le document 1, le bruit nocturne est nocif…",
      opts: [
        "même lorsqu'il ne réveille pas complètement le dormeur.",
        "seulement lorsqu'il provoque un réveil complet.",
        "surtout pour les habitants des zones rurales.",
        "uniquement pour les personnes déjà malades.",
      ],
      explain: "Kebisingan « fragmente le sommeil, même lorsque le dormeur ne se réveille pas complètement ». Yang paling terdampak justru penghuni pusat kota yang ramai.",
    },
    {
      q: "Quelle est la position de Nadia (document 2) ?",
      opts: [
        "Elle accepte l'animation du quartier mais réclame le calme la nuit.",
        "Elle souhaite la fermeture définitive de la terrasse.",
        "Elle regrette d'avoir choisi un quartier animé.",
        "Elle reproche aux bars le volume de leur musique.",
      ],
      explain: "Ia mengakui membeli apartemen « pour la vie de quartier » dan tidak ingin kawasan itu menjadi « un dortoir », tetapi ingin « que la nuit reste la nuit ». Yang mengganggunya kelompok orang di jalan, bukan musik bar.",
    },
    {
      q: "Sur quel point le témoignage de Nadia et la tribune de l'exploitant se rejoignent-ils ?",
      opts: [
        "Une grande partie du bruit se produit dans la rue, après la fermeture.",
        "Il faut avancer l'heure de fermeture des bars.",
        "Le bruit nocturne est un problème de santé publique.",
        "Les transports nocturnes sont insuffisants.",
      ],
      explain: "Nadia terganggu oleh kelompok yang mengobrol « ensuite sous mes fenêtres », dan pengusaha bar menulis bahwa gangguan datang « de la rue, une fois les établissements fermés ». Soal kesehatan hanya ada di dokumen 1.",
    },
    {
      q: "Que propose l'exploitant pour réduire les nuisances ?",
      opts: [
        "Aider la clientèle à quitter vite le quartier grâce à des médiateurs et à des transports",
        "Fermer les bars plus tôt dans la nuit",
        "Interdire les rassemblements dans les parcs",
        "Insonoriser les salles des établissements",
      ],
      explain: "« Mieux vaudrait financer des médiateurs de nuit et des transports nocturnes, afin que la clientèle se disperse rapidement. » Menutup lebih awal justru ia tolak karena hanya memindahkan masalah.",
    },
  ]),
  // Menengah
  ...eDossier(2, DOSSIER_LANGUES, [
    {
      q: "Selon la linguiste, à quelle condition le bilinguisme précoce est-il bénéfique ?",
      opts: [
        "si l'exposition à la seconde langue est régulière et suffisante",
        "si la seconde langue est l'anglais plutôt qu'une langue régionale",
        "si l'apprentissage commence après la maîtrise de la langue principale",
        "si l'enseignant est un locuteur natif de la seconde langue",
      ],
      explain: "« Encore faut-il que l'exposition soit régulière et suffisante » (encore faut-il que + subjonctif = syaratnya). Ia justru berkata bahasa Inggris atau bahasa daerah « importe peu ».",
    },
    {
      q: "Quelle est la position de l'enseignant (document 2) ?",
      opts: [
        "Il apprécie les langues régionales, mais doute qu'on puisse les enseigner correctement.",
        "Il juge les langues régionales inutiles pour les élèves.",
        "Il voudrait que l'on enseigne les mathématiques en langue régionale.",
        "Il estime que les familles se désintéressent déjà de ces langues.",
      ],
      explain: "Ia menyebut bahasa daerah « précieuses », tetapi tanpa guru terlatih pengajarannya akan « au rabais ». Kekecewaan keluarga adalah akibat yang ia khawatirkan nanti, bukan keadaan sekarang.",
    },
    {
      q: "Que reproche implicitement l'éditorialiste à un argument comme celui de la linguiste ?",
      opts: [
        "Il défend ces langues par leur utilité, ce qui reste une logique de rentabilité.",
        "Il s'appuie sur des recherches scientifiques erronées.",
        "Il néglige les difficultés de recrutement des enseignants.",
        "Il favorise l'anglais au détriment des langues régionales.",
      ],
      explain: "Editorial menolak pembenaran lewat manfaat « cognitive ou touristique »: itu « se placer sur le terrain de l'adversaire ». Argumen linguis bersandar pada manfaat kognitif. Masalah perekrutan guru ada di dokumen 2.",
    },
    {
      q: "Quel document fonde sa position sur des valeurs plutôt que sur des effets ou des moyens ?",
      opts: ["le document 3, l'éditorial", "le document 1, l'entretien", "le document 2, la lettre", "aucun des trois documents"],
      explain: "Dokumen 1 membahas efek (hasil penelitian), dokumen 2 membahas sarana (guru), sedangkan dokumen 3 menyatakan bahwa hilangnya sebuah bahasa adalah « une perte en soi », tanpa perlu bukti manfaat.",
    },
  ]),
  // Mahir
  ...eDossier(3, DOSSIER_OEUVRE, [
    {
      q: "Sur quel argument l'auteur du document 1 fonde-t-il sa position ?",
      opts: [
        "Une œuvre publiée vit de sa lecture, indépendamment de la vie de son auteur.",
        "Les écrivains peu recommandables sont rares dans l'histoire littéraire.",
        "La morale des lecteurs progresse grâce aux grandes œuvres.",
        "Les biographies d'écrivains sont souvent inexactes.",
      ],
      explain: "« L'œuvre, une fois publiée, échappe à celui qui l'a écrite ; elle vit de la lecture qu'on en fait. » Rak perpustakaan yang akan « singulièrement dégarnies » justru menyiratkan penulis bermasalah itu banyak.",
    },
    {
      q: "Quelle est la portée de « c'est d'ailleurs le seul » dans le document 2 ?",
      opts: [
        "Elle signifie ironiquement que la formule n'a aucun autre mérite que sa simplicité.",
        "Elle souligne que la formule est la seule solution possible.",
        "Elle reconnaît que la formule est la plus rigoureuse.",
        "Elle indique que la philosophe est la seule à défendre cette formule.",
      ],
      explain: "« Le seul » merujuk ke « mérite »: kesederhanaan adalah satu-satunya kelebihan rumusan itu. Pujian yang langsung dibatasi ini bernada ironis dan membuka kritiknya.",
    },
    {
      q: "Sur quel point la philosophe s'oppose-t-elle à l'auteur du document 1 ?",
      opts: [
        "Elle conteste qu'une œuvre puisse toujours se lire indépendamment de la vie de son auteur.",
        "Elle réclame le retrait des œuvres des auteurs condamnables.",
        "Elle juge que la biographie des auteurs ne présente aucun intérêt.",
        "Elle estime que les bibliothèques contiennent trop d'auteurs.",
      ],
      explain: "Kadang karya « porte la trace des actes qu'on reproche à son auteur », jadi membacanya tanpa tahu apa pun berarti « choisir de ne pas voir ». Ia menolak sensor secara tegas (« Je ne plaide pas pour la censure »).",
    },
    {
      q: "Quelle position le directeur de musée adopte-t-il par rapport aux deux autres documents ?",
      opts: [
        "Comme l'essayiste, il ne retire pas les œuvres ; comme la philosophe, il refuse de taire la vie de l'artiste.",
        "Il rejoint entièrement l'essayiste en ignorant la biographie des artistes.",
        "Il rejoint la philosophe en plaidant pour la censure de certaines œuvres.",
        "Il se distingue des deux en laissant le public choisir les œuvres exposées.",
      ],
      explain: "Tidak ada lukisan yang diturunkan (sejalan dengan esais), tetapi biografi seniman kini dicantumkan karena publik « a besoin qu'on ne lui cache rien » (sejalan dengan filsuf). Filsuf sendiri tidak membela sensor.",
    },
  ]),
  // Tambahan · Dasar
  ...eDossier(1, DOSSIER_CODE, [
    {
      q: "Selon le document 1, quel est l'objectif principal de l'initiation au code ?",
      opts: [
        "Développer une manière de raisonner utile dans d'autres disciplines",
        "Former dès l'enfance de futurs informaticiens",
        "Remplacer une partie de l'enseignement des mathématiques",
        "Apprendre aux élèves un langage informatique précis",
      ],
      explain: "« Il s'agit moins de former de futurs informaticiens que de développer une manière de raisonner utile dans toutes les disciplines » (moins… que = bukan terutama… melainkan).",
    },
    {
      q: "Que reproche l'institutrice (document 2) aux réformes successives ?",
      opts: [
        "Elles ajoutent des priorités sans rien retrancher, au détriment des savoirs fondamentaux.",
        "Elles négligent l'enseignement de l'anglais.",
        "Elles reposent sur un matériel informatique trop coûteux.",
        "Elles sont imposées sans formation des enseignants.",
      ],
      explain: "Jadwal « n'est pas extensible », setiap prioritas baru mengurangi bahasa Prancis dan matematika; « avant d'ajouter, il faudrait avoir le courage de choisir ». Biaya dan pelatihan guru tidak disebut.",
    },
    {
      q: "Pour l'ingénieur (document 3), l'intérêt du code tient surtout au fait qu'il…",
      opts: [
        "fait comprendre que les outils numériques résultent de choix humains.",
        "prépare aux métiers les mieux rémunérés.",
        "donne la maîtrise d'un langage utile toute la vie.",
        "rend les élèves plus dociles face à la technologie.",
      ],
      explain: "Bahasa pemrograman « sera dépassé dans dix ans » ; yang penting memahami bahwa aplikasi dirancang manusia « avec des choix et des intentions », agar menjadi pengguna kritis, bukan penurut.",
    },
    {
      q: "Sur quel point les documents 1 et 3 se rejoignent-ils ?",
      opts: [
        "L'enjeu dépasse la maîtrise technique d'un langage de programmation.",
        "Il faut réduire les heures de français pour enseigner le code.",
        "Le code doit être enseigné par des ingénieurs.",
        "Les langages informatiques évoluent trop vite pour être enseignés.",
      ],
      explain: "Dokumen 1 menekankan cara bernalar, dokumen 3 menekankan sikap kritis; keduanya menganggap tujuannya lebih dari keterampilan teknis. Opsi keempat hanya ada di dokumen 3, dan ia tidak menyimpulkan kode tak perlu diajarkan.",
    },
  ]),
  // Tambahan · Menengah
  ...eDossier(2, DOSSIER_DIAGNOSTIC, [
    {
      q: "Quelle réserve les auteurs de l'étude (document 1) formulent-ils ?",
      opts: [
        "Le logiciel est moins fiable sur des images différentes de celles de son entraînement.",
        "Le logiciel se trompe plus souvent que les radiologues débutants.",
        "Le logiciel ne détecte aucune tumeur.",
        "Le logiciel coûte trop cher pour les hôpitaux publics.",
      ],
      explain: "« Ses performances chutent lorsque les images proviennent d'appareils ou d'hôpitaux différents » dari data latihannya. Dibandingkan dengan radiolog berpengalaman, presisinya setara.",
    },
    {
      q: "Quel danger le radiologue (document 2) redoute-t-il ?",
      opts: [
        "Que la confiance accordée à la machine émousse la vigilance du médecin",
        "Que la machine supprime son poste",
        "Que les patients refusent les diagnostics automatisés",
        "Que la machine se trompe neuf fois sur dix",
      ],
      explain: "« Je ne crains pas d'être remplacé ; je crains d'être tenté de ne plus regarder. » Mesin benar sembilan dari sepuluh kali, bukan salah.",
    },
    {
      q: "Que reproche implicitement l'association de patients (document 3) aux adversaires de l'IA ?",
      opts: [
        "De sacrifier un bénéfice concret à un idéal de perfection",
        "De vouloir se passer complètement des médecins",
        "D'ignorer les conclusions de l'étude scientifique",
        "De défendre les intérêts des fabricants de logiciels",
      ],
      explain: "Mereka meminta agar alat itu tidak ditolak « au nom d'une perfection abstraite », padahal bisa mempercepat pengobatan. Mereka sendiri menolak gagasan meniadakan dokter.",
    },
    {
      q: "En rapprochant les documents 1 et 2, on peut conclure que…",
      opts: [
        "la machine faiblit face à ce qu'elle a peu vu, là où le regard du médecin reste nécessaire.",
        "la machine surpasse le médecin dans les cas rares.",
        "les radiologues expérimentés sont moins précis que le logiciel.",
        "le logiciel fonctionne mieux dans les hôpitaux qui ne l'ont pas entraîné.",
      ],
      explain: "Dokumen 1: kinerja turun pada gambar di luar data latihannya; dokumen 2: pada kasus langka « ceux qu'elle a peu vus » mata dokter tak tergantikan. Keduanya menunjuk titik lemah yang sama.",
    },
  ]),
  // Tambahan · Mahir
  ...eDossier(3, DOSSIER_RUES, [
    {
      q: "Que propose la commission municipale (document 1) ?",
      opts: [
        "Conserver les noms en les expliquant et diversifier les futures dénominations",
        "Débaptiser sans délai toutes les rues concernées",
        "Laisser les habitants voter rue par rue",
        "Retirer les plaques et les confier à un musée",
      ],
      explain: "Papan nama dipertahankan dengan « un panneau explicatif », dan nama jalan berikutnya untuk tokoh yang kurang terwakili, terutama perempuan.",
    },
    {
      q: "Selon l'historien, pourquoi débaptiser une rue n'efface-t-il pas l'histoire ?",
      opts: [
        "Une plaque honore un personnage ; elle ne transmet pas la connaissance du passé.",
        "Les archives municipales conservent tous les anciens noms de rues.",
        "Les personnages concernés sont déjà oubliés du grand public.",
        "Les livres d'histoire ne mentionnent jamais les noms de rues.",
      ],
      explain: "« Une plaque n'enseigne rien : elle honore » ; sejarah ditulis di buku dan arsip. Ia tidak berkata arsip menyimpan nama jalan lama.",
    },
    {
      q: "Comment l'historien répond-il à l'objection de l'anachronisme ?",
      opts: [
        "Il la juge recevable en principe, mais inopérante ici, puisque des contemporains condamnaient déjà la traite.",
        "Il la rejette, car toutes les époques partagent les mêmes valeurs.",
        "Il l'accepte et renonce à juger les personnages du passé.",
        "Il l'écarte sans discussion pour défendre les nouvelles dénominations.",
      ],
      explain: "« L'argument serait recevable si nul… n'avait rien trouvé à redire » (conditionnel = syarat yang tidak terpenuhi); « Or des voix s'élevaient déjà contre elle de son vivant. »",
    },
    {
      q: "Quel est le ton de la dernière phrase de l'habitante ?",
      opts: ["amer et accusateur", "enthousiaste", "résigné et indifférent", "neutre et informatif"],
      explain: "« Si commodément sur leur dos » menuduh para pejabat menyelesaikan perdebatan dengan membebani warga. Ia jelas tidak acuh tak acuh.",
    },
    {
      q: "Avec quel document la position de l'habitante converge-t-elle en partie ?",
      opts: [
        "Le document 1, puisqu'elle accepte l'ajout d'un panneau explicatif",
        "Le document 2, puisqu'elle souhaite que sa rue change de nom",
        "Aucun, puisqu'elle refuse toute intervention sur la plaque",
        "Les deux, puisqu'elle approuve le changement de nom",
      ],
      explain: "« Qu'on ajoute un panneau, soit » : ia menerima usul komisi (dokumen 1), tetapi menolak penggantian nama. Jadi ia tidak menolak segala bentuk intervensi.",
    },
  ]),
];

// ================================================================
// Compréhension des écrits: implicite et registre
// ================================================================

const implicite: Question[] = [
  // Dasar
  ...eImpl(
    1,
    "Monsieur le Directeur,\nJe me permets de revenir vers vous au sujet de ma réclamation du 3 mars, restée à ce jour sans réponse malgré deux relances. Je ne doute pas que vos services soient fort occupés. Je me verrais néanmoins contraint, faute d'un retour de votre part sous quinze jours, de porter cette affaire devant le médiateur de la consommation, ce que, je l'avoue, j'aurais préféré éviter.\nJe vous prie d'agréer, Monsieur le Directeur, l'expression de mes salutations distinguées.",
    [
      {
        q: "Que laisse entendre l'auteur de la lettre ?",
        opts: [
          "Il saisira le médiateur si l'entreprise ne répond pas rapidement.",
          "Il a déjà porté l'affaire devant le médiateur.",
          "Il renonce à sa réclamation par lassitude.",
          "Il souhaite obtenir un rendez-vous avec le directeur.",
        ],
        explain: "« Je me verrais néanmoins contraint, faute d'un retour… sous quinze jours, de porter cette affaire devant le médiateur »: conditionnel di sini adalah ancaman sopan, belum tindakan yang sudah dilakukan.",
      },
      {
        q: "Quelle valeur a la phrase « Je ne doute pas que vos services soient fort occupés » ?",
        opts: [
          "une politesse teintée de reproche, qui souligne le silence de l'entreprise",
          "une excuse sincère pour avoir relancé l'entreprise",
          "un compliment sur l'efficacité des services",
          "une demande de précision sur l'organisation des services",
        ],
        explain: "Setelah dua kali surat pengingat tanpa jawaban, kalimat sopan ini menyindir: sesibuk apa pun, layanan itu tetap tidak menjawab. Kata « néanmoins » sesudahnya menegaskan nada tegurannya.",
      },
    ],
  ),
  ...eImpl(
    1,
    "Le dîner était parfait. Chacun des six convives avait posé son téléphone près de son assiette, à portée de main, comme un couvert supplémentaire. On a beaucoup échangé, surtout avec des gens qui n'étaient pas là. À un moment, quelqu'un a même raconté une anecdote sans que personne ne vérifie quoi que ce soit en ligne ; il y a eu un silence gêné, puis la conversation a repris son cours normal, c'est-à-dire à travers les écrans.",
    [
      {
        q: "Quel est le ton du texte ?",
        opts: ["ironique", "enthousiaste", "neutre et informatif", "nostalgique et attendri"],
        explain: "« Le dîner était parfait » dibantah oleh rincian berikutnya: ponsel seperti alat makan tambahan, percakapan « à travers les écrans ». Pujian yang berlawanan dengan fakta adalah ironi.",
      },
      {
        q: "Que signifie « on a beaucoup échangé, surtout avec des gens qui n'étaient pas là » ?",
        opts: [
          "Les convives communiquaient surtout, par téléphone, avec des absents.",
          "Les convives parlaient beaucoup des personnes absentes.",
          "Plusieurs invités ne sont finalement pas venus au dîner.",
          "Les convives se sont échangé leurs téléphones.",
        ],
        explain: "« Échanger avec quelqu'un » berarti berkomunikasi dengan seseorang, bukan membicarakannya (itu « parler de »). Yang tidak hadir adalah lawan bicara di ponsel.",
      },
    ],
  ),
  // Menengah
  ...eImpl(
    2,
    "Comment ne pas admirer le formulaire administratif ? Il a sur nous l'avantage de savoir exactement ce que nous sommes : un numéro, une case, une pièce justificative. Sa langue est d'une précision qui ferait pâlir les poètes, puisqu'on n'y comprend rien du premier coup, ce qui oblige à une relecture méditative. Et quelle pédagogie ! Il nous apprend la patience, l'humilité et la photocopie. Je ne vois guère que ses concepteurs pour n'avoir jamais à le remplir.",
    [
      {
        q: "Quel procédé domine dans ce texte ?",
        opts: [
          "l'antiphrase, qui feint l'éloge pour mieux critiquer",
          "la gradation, qui traduit une admiration croissante",
          "la comparaison, qui rapproche l'administration de la poésie pour la valoriser",
          "l'euphémisme, qui adoucit une réalité tragique",
        ],
        explain: "Semua pujian (« admirer », « précision », « pédagogie ») dibalik oleh isinya: kita hanya nomor, bahasanya tak dimengerti, pelajarannya « la photocopie ». Pujian palsu untuk mengkritik disebut antiphrase.",
      },
      {
        q: "Que sous-entend la dernière phrase ?",
        opts: [
          "Ceux qui conçoivent les formulaires ne mesurent pas les difficultés qu'ils imposent.",
          "Les concepteurs des formulaires sont les seuls à les comprendre.",
          "La loi dispense les concepteurs de toute démarche administrative.",
          "Il faudrait confier la rédaction des formulaires à des poètes.",
        ],
        explain: "Hanya perancangnya yang tidak pernah harus mengisi formulir itu, maka mereka tidak merasakan kesulitannya. Teks tidak menyatakan mereka satu-satunya yang paham atau dibebaskan oleh hukum.",
      },
    ],
  ),
  ...eImpl(
    2,
    "Le nouveau roman de Lucien Marsac n'est pas sans défauts : l'intrigue s'essouffle dans le dernier tiers, et certains dialogues sentent l'effort. Mais on aurait tort de bouder son plaisir. Marsac a l'art du détail juste, et il n'est pas un de ses personnages secondaires qui ne finisse par exister pleinement. Ce n'est pas le livre de l'année ; ce n'est pas rien non plus.",
    [
      {
        q: "Quel est le jugement global du critique ?",
        opts: ["favorable, malgré des réserves", "franchement défavorable", "enthousiaste et sans réserve", "indifférent"],
        explain: "Kekurangan disebut dulu, lalu « on aurait tort de bouder son plaisir » membalik penilaian. Penutup dengan litote « ce n'est pas rien » berarti buku ini cukup berharga, meski bukan yang terbaik.",
      },
      {
        q: "Que signifie « il n'est pas un de ses personnages secondaires qui ne finisse par exister pleinement » ?",
        opts: [
          "Tous ses personnages secondaires finissent par prendre vie.",
          "Aucun de ses personnages secondaires ne prend vraiment vie.",
          "Seuls quelques personnages secondaires prennent vie.",
          "Les personnages secondaires éclipsent le personnage principal.",
        ],
        explain: "« Il n'est pas un X qui ne… » (dua negasi + subjonctif) = setiap X. Jadi semua tokoh sampingan akhirnya terasa hidup.",
      },
    ],
  ),
  // Mahir
  ...eImpl(
    3,
    "Encore qu'il eût préféré qu'on ne le dérangeât point, M. de Vaudrey consentit à recevoir le jeune homme. Il le fit asseoir, l'écouta avec cette bienveillance distraite qu'il réservait aux solliciteurs, et, quoiqu'il n'eût rien retenu de sa requête, il l'assura qu'elle serait examinée avec le plus grand soin. Le jeune homme sortit ravi. Il eût été cruel qu'il comprît, ce jour-là, qu'on venait de l'éconduire.",
    [
      {
        q: "Que comprend-on de l'attitude de M. de Vaudrey ?",
        opts: [
          "Il feint de s'intéresser à la requête sans y prêter réellement attention.",
          "Il s'engage sincèrement à étudier la requête avec soin.",
          "Il refuse ouvertement de recevoir le jeune homme.",
          "Il reçoit le jeune homme avec une hostilité à peine voilée.",
        ],
        explain: "« Bienveillance distraite » dan « quoiqu'il n'eût rien retenu de sa requête » menunjukkan janji « le plus grand soin » itu kosong. Ia tetap menerima tamunya dengan sopan, bukan menolak atau bermusuhan.",
      },
      {
        q: "Quelle reformulation correspond à la dernière phrase ?",
        opts: [
          "Il aurait été cruel qu'il comprenne ce jour-là qu'on l'avait poliment écarté.",
          "Le jeune homme comprit qu'on l'avait écarté, et il en souffrit.",
          "Le jeune homme se montra cruel envers M. de Vaudrey ce jour-là.",
          "Il faudra que le jeune homme comprenne plus tard qu'on l'a aidé.",
        ],
        explain: "« Il eût été » (plus-que-parfait du subjonctif bernilai conditionnel passé) = il aurait été; « comprît » adalah subjonctif imparfait (concordance sastra) = comprenne. « Éconduire » = menolak dengan halus. Pemuda itu « sortit ravi », jadi ia tidak memahaminya.",
      },
    ],
  ),
  ...eImpl(
    3,
    "Je ne rappellerai pas que le projet a coûté trois fois le budget annoncé, ni que le chantier a duré quatre ans de plus que prévu ; ce serait accabler ses promoteurs, et telle n'est pas mon intention. Je ne m'attarderai pas davantage sur le fait que le bâtiment, à peine inauguré, ferme déjà deux jours par semaine faute de personnel. Je me bornerai à saluer, comme il se doit, l'audace d'une municipalité qui n'a reculé devant aucune dépense pour offrir à la ville un monument à sa propre gloire.",
    [
      {
        q: "Quel procédé l'auteur emploie-t-il dans les deux premières phrases ?",
        opts: [
          "la prétérition, qui consiste à évoquer ce que l'on prétend taire",
          "la litote, qui dit moins pour faire entendre davantage",
          "l'hyperbole, qui exagère volontairement les faits",
          "la concession, qui reconnaît les mérites de l'adversaire",
        ],
        explain: "« Je ne rappellerai pas… », « Je ne m'attarderai pas… », tetapi semua fakta yang memberatkan justru disebutkan. Itulah prétérition. Tidak ada jasa lawan yang diakui di sini.",
      },
      {
        q: "Quelle est la véritable intention de l'auteur ?",
        opts: [
          "dénoncer un projet coûteux et mal géré, conçu pour flatter la municipalité",
          "saluer sincèrement l'audace de la municipalité",
          "éviter d'accabler les promoteurs du projet",
          "réclamer davantage de personnel pour le bâtiment",
        ],
        explain: "Pujian penutupnya ironis: « n'a reculé devant aucune dépense » mengingatkan pada pembengkakan biaya, dan « un monument à sa propre gloire » menuduh proyek itu demi gengsi. Klaim tidak ingin « accabler » adalah bagian dari prétérition.",
      },
    ],
  ),
  // Tambahan · Dasar
  ...eImpl(
    1,
    "Madame,\nNous avons bien reçu votre candidature au poste de chargée de communication et vous remercions de l'intérêt que vous portez à notre entreprise. Votre parcours a retenu toute notre attention. Après un examen attentif, nous avons toutefois retenu des profils correspondant plus étroitement aux exigences du poste. Nous conservons votre dossier et ne manquerons pas de revenir vers vous si une opportunité se présente.\nNous vous prions d'agréer, Madame, nos salutations distinguées.",
    [
      {
        q: "Quel est le message essentiel de cette lettre ?",
        opts: ["La candidature est refusée.", "La candidate est convoquée à un entretien.", "Le poste a été supprimé.", "La décision est reportée à plus tard."],
        explain: "« Nous avons toutefois retenu des profils correspondant plus étroitement » : orang lain yang dipilih. « Toutefois » membalik semua kalimat sopan sebelumnya.",
      },
      {
        q: "Quelle valeur a la formule « Votre parcours a retenu toute notre attention » ?",
        opts: [
          "une politesse d'usage qui adoucit un refus",
          "l'annonce d'une embauche prochaine",
          "une critique voilée du parcours de la candidate",
          "une demande de précisions sur ce parcours",
        ],
        explain: "Ini rumus sopan baku dalam surat penolakan; kalimat sesudahnya langsung menyampaikan penolakan. Tidak ada kritik atau permintaan keterangan.",
      },
    ],
  ),
  ...eImpl(
    1,
    "L'annonce promettait un « appartement plein de charme, au cœur d'un quartier vivant ». Le charme tenait surtout à un parquet qui grinçait à chaque pas et à une fenêtre qui refusait obstinément de fermer. Quant au quartier vivant, nous en eûmes la confirmation vers deux heures du matin, lorsque le bar d'en face entama sa troisième chanson de la soirée, reprise en chœur par le trottoir tout entier.",
    [
      {
        q: "Quel procédé le narrateur utilise-t-il à l'égard de l'annonce ?",
        opts: [
          "Il prend ses formules au mot pour en révéler les euphémismes.",
          "Il la cite pour en confirmer l'exactitude.",
          "Il exagère les qualités de l'appartement pour le vendre.",
          "Il compare l'appartement à d'autres logements visités.",
        ],
        explain: "« Plein de charme » ternyata lantai berderit dan jendela rusak; « quartier vivant » ternyata bising pukul dua pagi. Ungkapan iklan diambil harfiah untuk membuka eufemismenya.",
      },
      {
        q: "Que désigne ici « quartier vivant » ?",
        opts: [
          "un quartier bruyant, surtout la nuit",
          "un quartier riche en commerces de proximité",
          "un quartier où vivent de nombreuses familles",
          "un quartier animé seulement en journée",
        ],
        explain: "Buktinya datang « vers deux heures du matin » : bar di seberang bernyanyi bersama seisi trotoar.",
      },
    ],
  ),
  // Tambahan · Menengah
  ...eImpl(
    2,
    "Avouons-le : on n'attendait pas grand-chose de cette énième adaptation du Misanthrope. Le metteur en scène n'a pas cherché à moderniser à tout prix ; pas de téléphones, pas de vidéo, pas de clin d'œil appuyé. Il a fait plus difficile : il a fait confiance au texte. Le résultat n'est pas déplaisant, pour dire le moins, et l'Alceste de Julien Ferrand n'est pas loin d'être le meilleur qu'on ait vu depuis longtemps.",
    [
      {
        q: "Quel est le jugement du critique sur le spectacle ?",
        opts: ["très favorable, exprimé avec retenue", "plutôt défavorable", "mitigé et sans enthousiasme", "strictement neutre"],
        explain: "Litote « n'est pas déplaisant, pour dire le moins » dan « n'est pas loin d'être le meilleur » menyatakan pujian besar dengan kata-kata yang menahan diri.",
      },
      {
        q: "Que signifie « Il a fait plus difficile : il a fait confiance au texte » ?",
        opts: [
          "Servir sobrement le texte exige plus de talent que le moderniser.",
          "Le metteur en scène a eu du mal à comprendre le texte.",
          "Le texte de Molière est trop difficile pour le public actuel.",
          "Le metteur en scène a réécrit une partie du texte.",
        ],
        explain: "Memodernkan dengan ponsel dan video adalah jalan mudah; mempercayakan pementasan pada teks Molière tanpa gimik dianggap « plus difficile ».",
      },
    ],
  ),
  ...eImpl(
    2,
    "On peut tenir les réseaux sociaux pour responsables de bien des maux, et nombre des reproches qu'on leur adresse sont fondés. Encore faudrait-il ne pas leur imputer ce qui leur préexistait. La polarisation des opinions, la défiance envers les institutions, le goût du scandale : tout cela précède de loin l'invention du premier fil d'actualité. Les réseaux n'ont pas créé nos passions ; ils les ont rendues rentables. Et c'est bien ce qui devrait nous inquiéter.",
    [
      {
        q: "Quelle est la thèse de l'auteur ?",
        opts: [
          "Les réseaux exploitent commercialement des passions qui existaient avant eux.",
          "Les réseaux sociaux sont à l'origine de la polarisation des opinions.",
          "Les reproches adressés aux réseaux sociaux sont sans fondement.",
          "Les réseaux sociaux ont fait reculer la défiance envers les institutions.",
        ],
        explain: "« Les réseaux n'ont pas créé nos passions ; ils les ont rendues rentables. » Polarisasi sudah ada jauh sebelumnya, dan banyak kritik diakui « fondés ».",
      },
      {
        q: "Quel rôle joue la première phrase ?",
        opts: [
          "une concession que l'auteur nuance ensuite",
          "la thèse principale de l'auteur",
          "une hypothèse que l'auteur réfute entièrement",
          "une citation d'un adversaire que l'auteur tourne en ridicule",
        ],
        explain: "Penulis mengakui kritik itu berdasar, lalu « Encore faudrait-il… » membatasinya. Itu pola konsesi, bukan bantahan total.",
      },
    ],
  ),
  ...eImpl(2, "La démocratie participative suscite volontiers l'enthousiasme, pour peu qu'elle ne coûte rien à ceux qui la célèbrent. Qu'une consultation aboutisse à une proposition dérangeante, et l'on découvre soudain qu'elle n'était pas représentative.", [
    {
      q: "Que sous-entend l'auteur ?",
      opts: [
        "Les responsables ne soutiennent la participation que tant qu'elle ne les contredit pas.",
        "Les consultations citoyennes sont toujours représentatives.",
        "La démocratie participative coûte trop cher à organiser.",
        "Les citoyens se désintéressent des consultations.",
      ],
      explain: "« Pour peu que » = asalkan. Antusiasme hanya bertahan selama tidak merugikan; begitu hasilnya mengganggu, keabsahannya tiba-tiba dipersoalkan. « Coûter » di sini kiasan, bukan biaya penyelenggaraan.",
    },
  ]),
  // Tambahan · Mahir
  ...eImpl(
    3,
    "Madame de Saint-Aulaire recevait le jeudi. On y parlait beaucoup, de tout, et surtout de ceux qui n'étaient pas là. Il n'était pas de réputation qui résistât à deux heures de conversation dans son salon, et l'on y entrait avec la crainte, toujours fondée, d'en devenir le sujet dès qu'on en serait sorti. Aussi les habitués mettaient-ils un soin extrême à partir les derniers.",
    [
      {
        q: "Pourquoi les habitués s'efforcent-ils de partir les derniers ?",
        opts: [
          "Pour ne pas être critiqués après leur départ",
          "Pour profiter plus longtemps de la conversation",
          "Par politesse envers la maîtresse de maison",
          "Pour être sûrs d'être réinvités le jeudi suivant",
        ],
        explain: "Orang yang pergi lebih dulu langsung menjadi bahan gunjingan (« en devenir le sujet dès qu'on en serait sorti »). « Aussi » + inversi = maka dari itu.",
      },
      {
        q: "Que signifie « Il n'était pas de réputation qui résistât à deux heures de conversation » ?",
        opts: [
          "Toutes les réputations sortaient ternies de ces conversations.",
          "Aucune réputation n'était évoquée dans ce salon.",
          "Seules les meilleures réputations survivaient à la conversation.",
          "La conversation renforçait la réputation des invités.",
        ],
        explain: "« Il n'était pas de X qui… » + subjonctif imparfait (résistât) = tidak ada satu X pun yang…: semua reputasi rusak. Tidak ada pengecualian untuk reputasi terbaik.",
      },
    ],
  ),
  ...eImpl(
    3,
    "Dans le cadre de sa démarche d'optimisation, le groupe a engagé une réflexion sur l'adaptation de ses effectifs à la nouvelle configuration du marché. Un plan d'accompagnement ambitieux sera proposé aux collaborateurs concernés par cette évolution, afin de leur permettre de rebondir vers de nouveaux projets professionnels. La direction tient à saluer leur contribution passée.",
    [
      {
        q: "Que désigne en réalité « l'adaptation de ses effectifs » ?",
        opts: ["des suppressions d'emplois", "des recrutements massifs", "une réorganisation des horaires", "une formation des salariés aux nouveaux marchés"],
        explain: "Karyawan « concernés » akan « rebondir vers de nouveaux projets professionnels » (yaitu di luar perusahaan), dan kontribusi mereka disebut « passée ». Semua itu eufemisme untuk PHK.",
      },
      {
        q: "Quel effet produit le vocabulaire de ce communiqué ?",
        opts: [
          "Il masque la brutalité de la décision sous un langage positif et abstrait.",
          "Il rend la décision plus claire pour les salariés.",
          "Il exprime l'inquiétude sincère de la direction.",
          "Il annonce une amélioration des conditions de travail.",
        ],
        explain: "Kata-kata seperti « optimisation », « accompagnement ambitieux », « rebondir » terdengar positif dan abstrak sehingga keputusan pahitnya tidak pernah disebut terang-terangan.",
      },
    ],
  ),
];

// ================================================================
// Production écrite: texte structuré à partir d'un dossier
// ================================================================

const ecrits: Question[] = [
  // Dasar
  texte(
    1,
    "Le magazine d'une association de parents d'élèves ouvre un débat : « Faut-il supprimer les notes chiffrées à l'école primaire ? » Vous rédigez un article pour ce magazine.",
    "Document 1 – Article\nPlusieurs écoles expérimentent l'évaluation par compétences : au lieu d'une note sur vingt, l'élève reçoit une appréciation (acquis, en cours d'acquisition, non acquis) pour chaque savoir-faire. Les enseignants qui l'ont adoptée disent observer moins d'anxiété chez les élèves en difficulté.\n\nDocument 2 – Témoignage d'un père\n« Avec les notes, je savais où en était ma fille. Avec les pastilles de couleur, je suis perdu : je ne sais pas si elle est dans la moyenne ou si elle décroche. »\n\nDocument 3 – Point de vue d'une chercheuse en sciences de l'éducation\nLa note n'est pas mauvaise en soi ; c'est l'usage qu'on en fait qui pose problème. Lorsqu'elle sert à classer plutôt qu'à indiquer ce qu'il reste à apprendre, elle décourage ceux qui en auraient le plus besoin.",
    ["Format artikel: judul yang menarik dan pembaca (orang tua murid) disapa secara tidak langsung.", "Kekhawatiran sang ayah dibahas dengan serius, bukan diabaikan."],
    "Noter sans décourager\nFaut-il en finir avec la note sur vingt ? La question agite de nombreuses écoles, dont certaines expérimentent déjà une évaluation par compétences. Les uns y voient un progrès, les autres une perte de repères. Avant de trancher, encore faut-il se demander à quoi doit servir une évaluation.\nLes partisans de la réforme avancent un argument sérieux. Dans les écoles qui ont abandonné la note chiffrée, les enseignants observent que les élèves en difficulté sont moins anxieux. Ce n'est pas un détail : un enfant qui a peur d'échouer finit souvent par ne plus essayer. Une appréciation qui précise ce qui est acquis et ce qui reste à travailler lui indique un chemin, là où un « 6 sur 20 » ne lui apprend qu'une chose, à savoir qu'il est mauvais.\nIl serait toutefois injuste de balayer l'inquiétude des parents. Le père qui avoue ne plus savoir si sa fille « décroche » exprime un besoin légitime. Une pastille de couleur que personne n'explique peut être aussi opaque qu'une note, et l'on ne rend service à personne en remplaçant un chiffre incompris par un code incompris.\nC'est sans doute la chercheuse en sciences de l'éducation qui pose le mieux le problème : la note n'est pas mauvaise en soi, c'est son usage qui peut l'être. Lorsqu'elle sert à classer les élèves les uns par rapport aux autres, elle décourage ceux qui en auraient le plus besoin. Lorsqu'elle sert à mesurer un progrès, elle peut au contraire motiver.\nPlutôt que de supprimer ou de maintenir la note par principe, mieux vaudrait donc changer la manière d'évaluer. On pourrait conserver des repères chiffrés pour les familles, à condition de les accompagner de commentaires précis, et renoncer aux classements qui n'apprennent rien à personne. Surtout, il faudrait expliquer aux parents ce que signifie chaque appréciation, par exemple lors d'une réunion en début d'année.\nEn définitive, le débat sur la note en cache un autre, plus important : voulons-nous une école qui trie les enfants, ou une école qui les fait progresser ? C'est la réponse à cette question qui devrait guider le choix de l'outil, et non l'inverse.",
  ),
  texte(
    1,
    "La région envisage de fermer une petite ligne ferroviaire. Au nom d'un collectif d'usagers, vous rédigez une lettre ouverte au président du conseil régional pour l'inviter à renoncer à ce projet.",
    "Document 1 – Communiqué de la région\nLa ligne Belmont–Saint-Clair, fréquentée par une centaine de voyageurs par jour, coûte cher à la collectivité. La région envisage de la remplacer par des cars, jugés plus souples et moins coûteux.\n\nDocument 2 – Témoignage\n« Sans le train, je ne pourrais pas aller à mes séances de dialyse à l'hôpital régional. Le car met une heure de plus et n'a pas d'accès pour les fauteuils. » (Odile, 67 ans)\n\nDocument 3 – Extrait d'une étude\nLorsque les horaires d'une petite ligne sont adaptés aux trajets domicile-travail, la fréquentation peut augmenter sensiblement en quelques années. À l'inverse, une ligne aux horaires mal pensés se vide, ce qui justifie ensuite sa fermeture.",
    ["Format surat terbuka: judul, sapaan resmi (Monsieur le Président), formule penutup, dan tanda tangan kolektif.", "Usul konkret dan nada tegas tetapi hormat (Nous vous demandons de bien vouloir…)."],
    "Lettre ouverte à Monsieur le Président du conseil régional\nMonsieur le Président,\nNous avons appris que la région envisageait de remplacer la ligne ferroviaire Belmont–Saint-Clair par un service de cars. Usagers de cette ligne, nous souhaitons vous faire part de notre profonde inquiétude et vous inviter à reconsidérer ce projet.\nNous ne contestons pas que cette ligne coûte cher à la collectivité, ni qu'elle transporte aujourd'hui peu de voyageurs. Il serait malhonnête de le nier. Mais faut-il en conclure qu'elle est inutile ? Nous ne le pensons pas.\nD'abord, pour une partie de ses voyageurs, le train n'est pas un confort, c'est une nécessité. Mme Odile R., qui se rend régulièrement à l'hôpital régional pour ses séances de dialyse, nous a rappelé que le car mettrait une heure de plus et qu'il n'est pas accessible aux fauteuils roulants. Supprimer le train, ce serait donc, pour elle comme pour bien d'autres, rendre l'accès aux soins plus difficile.\nEnsuite, la faible fréquentation de la ligne n'est pas une fatalité. Une étude consacrée aux petites lignes montre que des horaires adaptés aux trajets domicile-travail peuvent faire augmenter sensiblement le nombre de voyageurs en quelques années. Or, les horaires actuels ne permettent pas d'arriver à Saint-Clair avant neuf heures. Comment s'étonner, dès lors, que les actifs lui préfèrent la voiture ? On ne saurait condamner une ligne sur des résultats que ses propres horaires rendaient inévitables.\nNous vous demandons par conséquent de surseoir à toute décision et d'accepter une période d'essai de deux ans, durant laquelle les horaires seraient revus en concertation avec les usagers et les entreprises de la vallée. Si, au terme de cette expérience, la fréquentation n'avait pas progressé, nous serions prêts à examiner avec vous d'autres solutions, à commencer par des cars réellement accessibles.\nDans l'attente de votre réponse, nous restons à votre disposition pour vous rencontrer et vous prions d'agréer, Monsieur le Président, l'expression de notre haute considération.\nLe collectif des usagers de la ligne Belmont–Saint-Clair",
  ),
  // Menengah
  texte(
    2,
    "Vous êtes éditorialiste dans un quotidien régional. Rédigez l'éditorial du jour sur la question suivante : « Faut-il restreindre la publicité dans l'espace public ? »",
    "Document 1 – Décision municipale\nLa ville de Vallorge a décidé de ne pas renouveler le contrat de ses panneaux publicitaires numériques, qu'elle juge énergivores et envahissants. Les emplacements seront rendus à l'affichage culturel et associatif.\n\nDocument 2 – Réaction d'une fédération de commerçants\nLes petits commerces, qui n'ont pas les moyens de faire de la publicité à la télévision, comptent sur l'affichage local pour se faire connaître. Les priver de cette visibilité, c'est favoriser encore les grandes plateformes en ligne.\n\nDocument 3 – Extrait d'un essai\nL'espace public est le seul lieu où l'on ne peut pas refuser un message. On peut éteindre la télévision ou fermer un journal ; on ne peut pas fermer les yeux en marchant.",
    ["Format editorial: judul tajam, posisi redaksi jelas sejak awal, dan penutup yang mudah diingat.", "Keberatan para pedagang diakui lalu dibantah dengan argumen, bukan dengan ejekan."],
    "Rendre la rue aux passants\nLa ville de Vallorge a décidé de ne pas renouveler le contrat de ses panneaux publicitaires numériques. La décision a aussitôt suscité la colère des commerçants, qui y voient une atteinte à leur visibilité. Faut-il y voir le caprice d'élus en mal de symboles ? Nous pensons au contraire qu'elle pose une question trop longtemps éludée : à qui appartient l'espace public ?\nReconnaissons d'abord ce que l'objection des commerçants a de fondé. Le boulanger ou le libraire indépendant n'a pas les moyens de s'offrir un spot télévisé, et l'affichage local est souvent le seul moyen pour lui de se faire connaître. Le priver de cette vitrine, alors que les grandes plateformes nous suivent jusque dans nos poches, reviendrait à aggraver une concurrence déjà déséquilibrée.\nEncore faudrait-il que les panneaux numériques profitent réellement à ces petits commerces. Or, ce sont rarement eux qui s'y affichent. Les écrans qui défilent à l'entrée des villes vantent des voitures, des téléphones ou des chaînes de restauration, bien plus que l'épicerie du coin. L'argument de la défense des petits risque ainsi de servir surtout aux grands.\nSurtout, l'espace public n'est pas un support comme les autres. On peut éteindre la télévision, refermer un journal, quitter une page internet ; on ne peut pas fermer les yeux en marchant. Le passant est un public captif, et c'est bien ce qui rend la publicité de rue si précieuse aux yeux des annonceurs. Une ville qui limite cette sollicitation permanente ne censure personne : elle rend à ses habitants une liberté élémentaire, celle de ne pas être interpellés à chaque coin de rue.\nFaut-il dès lors bannir toute publicité ? Ce serait tomber dans l'excès inverse. Mais rien n'empêche de réserver une partie des emplacements libérés aux commerces indépendants, à des tarifs modestes, à côté de l'affichage culturel et associatif. On concilierait ainsi la vitalité du commerce local et le respect de ceux qui ne font que passer.\nVallorge n'a pas déclaré la guerre au commerce. Elle a simplement rappelé que la rue est un lieu de vie avant d'être un espace à louer.",
  ),
  texte(
    2,
    "Le maire vous demande un rapport sur l'ouverture éventuelle de la médiathèque municipale le dimanche après-midi. Rédigez ce rapport, qui présentera la situation, analysera les enjeux et formulera des recommandations.",
    "Document 1 – Note de la direction\nLa médiathèque municipale est fermée le dimanche et le lundi. Le conseil municipal souhaite étudier une ouverture le dimanche après-midi, à budget constant.\n\nDocument 2 – Enquête auprès des usagers\nSur 600 usagers interrogés, 58 % se disent intéressés par une ouverture le dimanche ; ce taux monte à 74 % chez les familles avec enfants et chez les étudiants. Les personnes âgées privilégient au contraire des horaires élargis en matinée.\n\nDocument 3 – Position du personnel\nLes agents ne sont pas hostiles par principe, mais refusent que le travail dominical repose sur un volontariat forcé. Ils demandent une compensation (récupération ou prime) et une rotation équitable.",
    ["Format laporan: objet, pengantar yang menyebut tujuan laporan, bagian bernomor (constat, analyse, recommandations), dan kesimpulan.", "Gaya impersonal dan netral (il est recommandé de…, il convient de…), tanpa « je » berlebihan.", "Angka survei dipakai secara akurat dan ditafsirkan, bukan sekadar disalin."],
    "Objet : ouverture de la médiathèque le dimanche après-midi\nLe conseil municipal souhaite étudier la possibilité d'ouvrir la médiathèque le dimanche après-midi, à budget constant. Le présent rapport a pour objet d'évaluer l'intérêt de cette mesure, d'en identifier les conditions de réussite et de formuler des recommandations.\n1. Constat\nLa médiathèque est actuellement fermée le dimanche et le lundi. L'enquête menée auprès de 600 usagers révèle une demande réelle : 58 % d'entre eux se déclarent intéressés par une ouverture dominicale. Ce taux atteint 74 % chez les familles avec enfants et chez les étudiants, c'est-à-dire chez ceux dont la semaine est la plus contrainte. Les usagers âgés souhaitent en revanche un élargissement des horaires du matin.\n2. Analyse\nL'ouverture du dimanche répondrait donc aux attentes d'un public que la médiathèque peine à toucher en semaine. Elle renforcerait aussi sa vocation de lieu de rencontre, à un moment de la semaine où peu d'espaces publics gratuits restent accessibles. Deux difficultés doivent cependant être prises en compte. D'une part, le personnel, sans être hostile au principe, refuse que le travail dominical repose sur un volontariat contraint ; il demande une compensation ainsi qu'une rotation équitable. D'autre part, l'exigence d'un budget constant suppose de redistribuer des heures d'ouverture existantes, au risque de pénaliser d'autres usagers.\n3. Recommandations\nAu vu de ces éléments, il est recommandé :\n– d'ouvrir la médiathèque le dimanche de 14 h à 18 h, à titre expérimental, pendant six mois ;\n– de compenser ces heures en réduisant l'ouverture sur le créneau le moins fréquenté de la semaine, tel que l'indiqueront les relevés d'entrées, sans toucher aux matinées appréciées des usagers âgés ;\n– d'accorder aux agents concernés une récupération majorée et d'établir avec eux un roulement transparent ;\n– de dresser, à l'issue de l'expérimentation, un bilan fondé sur la fréquentation et sur une nouvelle consultation du personnel.\nConclusion\nL'ouverture dominicale apparaît souhaitable, à condition qu'elle ne se fasse ni au détriment des agents ni à celui des autres publics. Une expérimentation encadrée permettrait d'en vérifier l'intérêt avant toute décision définitive.",
  ),
  // Mahir
  texte(
    3,
    "Le conseil d'administration de votre université débat d'une réforme : « Faut-il renoncer au cours magistral ? » Membre du conseil, vous rédigez le discours que vous prononcerez lors de la séance.",
    "Document 1 – Article\nDans les amphithéâtres, le taux de présence diminue au fil du semestre, alors que les cours sont souvent enregistrés et mis en ligne. Certaines universités remplacent une partie des cours magistraux par des travaux en petits groupes, préparés à partir de vidéos.\n\nDocument 2 – Tribune d'un professeur d'histoire\nLe cours magistral n'est pas une simple transmission d'informations, que l'on trouverait aussi bien dans un manuel. C'est le spectacle d'une pensée en train de se construire, avec ses hésitations et ses digressions. On n'apprend pas seulement ce que l'on sait ; on apprend comment on sait.\n\nDocument 3 – Témoignage d'une étudiante\n« En amphi, à quatre cents, je n'ose jamais poser de question. En petit groupe, je comprends mieux, mais il faut avoir regardé la vidéo avant, et quand on travaille à côté, ce n'est pas toujours possible. »",
    ["Format pidato: sapaan kepada hadirin, penanda lisan (Permettez-moi…, Mesdames et Messieurs…), pertanyaan retoris, dan ucapan terima kasih di akhir.", "Struktur C2 dipakai secara wajar: subjonctif dengan nilai perintah (Qu'il soit…), plus-que-parfait du subjonctif (l'eût osé).", "Menolak dilema palsu dan mengusulkan jalan ketiga yang konkret."],
    "Monsieur le Président, Mesdames et Messieurs les membres du conseil,\nOn nous demande s'il faut renoncer au cours magistral. La question est légitime : les amphithéâtres se vident au fil du semestre, les cours sont enregistrés, et plusieurs universités ont déjà remplacé une partie de leurs cours par des travaux en petits groupes. Permettez-moi pourtant de vous dire que la question, ainsi formulée, me paraît mal posée.\nCar qu'est-ce qu'un cours magistral ? S'il n'était qu'une transmission d'informations, il faudrait y renoncer sans regret : un manuel ou une vidéo le remplacerait aussi bien, et à moindre coût. Mais, comme le rappelle fort justement un historien, un bon cours est le spectacle d'une pensée en train de se construire. L'étudiant n'y apprend pas seulement ce que l'on sait ; il y apprend comment on sait. Supprimer ce moment, ce serait priver nos étudiants de la seule occasion qu'ils aient parfois de voir un chercheur penser à voix haute.\nFaut-il pour autant défendre l'amphithéâtre tel qu'il est ? Je ne le crois pas. Une étudiante nous confie qu'à quatre cents, elle n'ose jamais poser de question. Qui d'entre nous, à son âge, l'eût osé ? Un cours dont la moitié du public est absente et l'autre muette ne transmet plus grand-chose, quel que soit le talent de celui qui parle.\nMais gardons-nous aussi des solutions miracles. Les petits groupes préparés à partir de vidéos supposent que l'étudiant ait trouvé le temps de les regarder. Or, nombre des nôtres travaillent pour financer leurs études. Une pédagogie qui exige davantage de travail personnel risque de favoriser ceux qui en ont déjà les moyens.\nJe vous propose donc non pas de supprimer le cours magistral, mais de le refonder. Qu'il soit plus court, centré sur ce qu'aucune vidéo ne remplace, le raisonnement et la controverse. Qu'il soit suivi de séances en petits groupes, où chacun puisse enfin prendre la parole. Et que le temps de préparation soit inscrit dans l'emploi du temps, afin que nul ne soit pénalisé par sa situation sociale.\nMesdames et Messieurs, l'université n'a pas à choisir entre la parole du maître et celle de l'étudiant. Elle a à les faire dialoguer. Je vous remercie.",
  ),
  texte(
    3,
    "Une revue d'idées consacre un numéro à la question : « L'humour peut-il tout se permettre ? » Vous y publiez un article argumenté.",
    "Document 1 – Propos d'un humoriste\nL'humour qui ne dérange personne n'est pas de l'humour, c'est de l'animation. Mon métier consiste précisément à toucher là où ça fait mal ; si l'on m'interdit les sujets sensibles, il ne me reste que la météo.\n\nDocument 2 – Tribune d'une juriste\nLa liberté d'expression protège aussi les propos qui choquent ou qui inquiètent. Elle connaît cependant des limites fixées par la loi, comme l'injure ou l'incitation à la haine, et le fait de prétendre plaisanter n'efface pas ces limites.\n\nDocument 3 – Extrait d'un essai\nOn demande toujours de quoi l'on peut rire. Il serait plus fécond de se demander de qui l'on rit, et avec qui. Rire des puissants avec les faibles n'est pas la même chose que rire des faibles avec les puissants.",
    ["Mengubah pertanyaan awal (de quoi rire) menjadi problématique yang lebih tajam (de qui, avec qui), bukan hanya pro dan kontra.", "Ketiga dokumen dipertemukan dan dikritisi, termasuk mengakui batas kriteria yang diusulkan sendiri.", "Register soutenu dan kalimat penutup yang berkesan."],
    "De qui rit-on ?\n« L'humour peut-il tout se permettre ? » La question revient à chaque polémique, et chaque fois les camps se reforment. D'un côté, les humoristes, pour qui un rire qui ne dérange personne n'est que de l'animation ; de l'autre, ceux qui rappellent que la plaisanterie n'excuse pas tout. Peut-être ce débat tourne-t-il en rond parce qu'il est mal posé.\nIl faut d'abord rendre justice aux humoristes. Le rire a partie liée avec la transgression : de la comédie antique aux caricaturistes, il a souvent servi à dire ce que l'on ne pouvait pas dire autrement. Un humour cantonné aux sujets inoffensifs perdrait sa raison d'être, et l'on comprend l'humoriste qui craint qu'il ne lui reste « que la météo ». Il serait d'ailleurs naïf de croire que l'on puisse dresser la liste des sujets dont il serait permis de rire.\nPour autant, la liberté de l'humoriste n'est pas d'une autre nature que celle de tout citoyen. Comme le souligne une juriste, la loi protège les propos qui choquent, mais elle sanctionne l'injure et l'incitation à la haine, et prétendre plaisanter n'y change rien. Si le rire était un sauf-conduit, n'importe quelle insulte pourrait se déguiser en sketch.\nC'est pourquoi la question la plus féconde n'est sans doute pas de savoir de quoi l'on peut rire, mais, comme le suggère un essayiste, de qui l'on rit, et avec qui. La même plaisanterie ne produit pas le même effet selon qu'elle vise un ministre ou un sans-abri, selon qu'elle rassemble les faibles contre les puissants ou les puissants contre les faibles. Dans le premier cas, le rire est un contre-pouvoir ; dans le second, il n'est qu'une manière plus confortable d'écraser.\nOn objectera que ce critère est subjectif, et qu'il n'est pas toujours aisé de savoir qui est le fort et qui est le faible. L'objection est sérieuse. Elle invite pourtant moins à interdire qu'à juger, au cas par cas, ce que fait réellement une plaisanterie à ceux qu'elle prend pour cible.\nL'humour peut donc tout aborder, mais il ne peut pas tout faire. Sa liberté se mesure moins aux sujets qu'il ose traiter qu'à la cible qu'il choisit. Peut-être est-ce là le signe d'un humour véritablement libre : il préfère viser plus haut que lui.",
  ),
];

// ================================================================
// Production orale: monologue suivi et débat
// ================================================================

const oral: Question[] = [
  // Dasar
  monologue(
    1,
    "Faut-il rendre le bénévolat obligatoire pour les lycéens ?",
    "Femme: Dans notre lycée, nous avons rendu obligatoires vingt heures d'engagement bénévole par an, dans une association choisie par l'élève. Les élèves découvrent des milieux qu'ils ne connaissaient pas, une épicerie solidaire, un club sportif, une maison de retraite. Beaucoup continuent d'ailleurs une fois les vingt heures accomplies. Homme: Je ne doute pas de vos bonnes intentions. Mais un engagement imposé est-il encore un engagement ? Le bénévolat suppose par définition le libre choix. En le rendant obligatoire, on risque d'en faire une case à cocher de plus, et les associations, elles, se retrouvent à encadrer des jeunes qui n'ont pas envie d'être là. Femme: C'est un risque, je vous l'accorde. Mais si l'on attend que l'envie vienne d'elle-même, ce sont toujours les mêmes élèves qui s'engagent, ceux dont les parents sont déjà engagés.",
    ["Merangkum dua posisi secara adil, termasuk jawaban terakhir sang kepala sekolah.", "Mengusulkan syarat agar kewajiban tidak mematikan minat."],
    "Le document que j'ai écouté est un échange radiophonique entre une proviseure de lycée et un contradicteur au sujet du bénévolat obligatoire. Dans son établissement, chaque élève doit consacrer vingt heures par an à une association. Elle souligne que cette expérience fait découvrir aux jeunes des milieux qu'ils ignoraient, et que beaucoup poursuivent ensuite leur engagement. Son interlocuteur objecte qu'un engagement imposé perd son sens, puisque le bénévolat suppose le libre choix, et que les associations risquent d'encadrer des jeunes démotivés. La proviseure lui répond que, sans obligation, seuls s'engagent les élèves dont la famille est déjà engagée.\nLa question est donc la suivante : peut-on obliger à s'engager sans vider l'engagement de son sens ? Je montrerai d'abord la force de l'objection, puis les raisons de dépasser ce paradoxe.\nCertes, l'argument du contradicteur est sérieux. Un bénévolat contraint peut devenir une formalité, et une association n'a rien à gagner à accueillir des jeunes qui comptent les heures. Il n'en demeure pas moins que l'argument de la proviseure me semble décisif. L'école a précisément pour mission de donner à tous ce que certains reçoivent déjà chez eux. On ne laisse pas aux élèves le choix d'apprendre à lire au motif que la lecture devrait être un plaisir.\nEncore faut-il que l'obligation ne tue pas l'envie. Pour cela, quelques conditions me paraissent nécessaires : laisser aux élèves un vrai choix de l'association, préparer l'expérience en classe, puis en faire le bilan. En Indonésie, la tradition du gotong royong, l'entraide de quartier ou de village, montre d'ailleurs qu'un engagement d'abord attendu par la collectivité peut devenir, avec le temps, une seconde nature.\nEn conclusion, l'obligation n'est pas l'ennemie de l'engagement si elle est conçue comme une porte d'entrée plutôt que comme une fin. Reste à savoir si l'école peut, à elle seule, faire naître le sens du collectif.",
  ),
  monologue(
    1,
    "Le livre a-t-il encore un avenir ?",
    "On annonce la mort du livre papier depuis l'apparition des premières liseuses. Or il est toujours là, et le livre numérique s'est installé à côté de lui plutôt qu'à sa place. Les lecteurs passent d'un format à l'autre selon les situations, le numérique pour les voyages, le papier pour les livres que l'on veut garder ou offrir. Ce qui m'inquiète, à vrai dire, ce n'est pas le support. C'est le temps de lecture. Une heure de lecture suivie suppose une attention que les sollicitations permanentes des écrans rendent de plus en plus rare. Le véritable concurrent du livre, ce n'est pas la liseuse, ce sont les notifications.",
    ["Menangkap pergeseran masalah dalam dokumen: dari format ke waktu dan perhatian.", "Menawarkan jalan keluar, bukan hanya mengulang kekhawatiran."],
    "Le document est l'intervention d'un éditeur sur l'avenir du livre. Il constate que la disparition du livre papier, annoncée depuis l'arrivée des liseuses, ne s'est pas produite : les deux supports coexistent, et les lecteurs choisissent l'un ou l'autre selon les circonstances. Selon lui, le vrai danger n'est pas le format mais le temps de lecture, menacé par les sollicitations incessantes des écrans. Il conclut que le principal concurrent du livre, ce sont les notifications.\nCette analyse soulève une question qui dépasse la querelle des supports : la lecture longue peut-elle survivre à la concurrence des écrans pour notre attention ? J'examinerai d'abord ce qui justifie l'inquiétude de l'éditeur, avant de proposer quelques raisons d'espérer.\nD'une part, je partage son diagnostic. Lire un roman exige une attention continue, que bien des applications sont précisément conçues pour interrompre. Chacun a fait l'expérience de cette lecture hachée, où l'on relit trois fois la même page parce qu'un message est arrivé. Si l'on n'y prend garde, la lecture suivie risque de devenir une pratique réservée à ceux qui ont appris très tôt à se concentrer.\nD'autre part, cette menace appelle une réponse plutôt qu'un renoncement. Les clubs de lecture, les lectures à voix haute ou les moments de lecture silencieuse que certaines écoles instaurent montrent que l'attention peut se cultiver, à condition de lui ménager du temps et des lieux. Le livre pourrait même tirer parti de sa lenteur, en devenant un refuge face à l'agitation numérique.\nEn somme, l'avenir du livre ne se jouera pas sur le terrain technique, mais sur celui de nos habitudes. La question n'est plus de savoir sur quoi nous lirons, mais si nous saurons encore nous accorder le temps de lire.",
  ),
  // Menengah
  monologue(
    2,
    "La compétition a-t-elle sa place à l'école ?",
    "Homme: En éducation physique, la compétition est un moteur. Les élèves se dépassent quand il y a un enjeu, un classement, une victoire à remporter. Supprimer la compétition, c'est leur mentir sur ce qui les attend plus tard. Femme: Je ne demande pas qu'on la supprime. Mais pensez à l'élève qu'on choisit toujours en dernier quand on forme les équipes. Pour lui, la compétition n'est pas un moteur, c'est une humiliation répétée, et il risque de garder toute sa vie une aversion pour le sport. Homme: Alors que proposez-vous ? Femme: De varier les rôles. Arbitrer, entraîner, observer, c'est aussi apprendre le sport. Et de constituer les équipes autrement qu'en laissant les meilleurs choisir. La compétition a sa place, à condition qu'elle ne serve pas à désigner chaque semaine les mêmes perdants.",
    ["Mencatat bahwa pembicara perempuan tidak menolak kompetisi, melainkan memberi syarat.", "Menambah usul sendiri di luar dokumen."],
    "Le document est un dialogue entre un professeur d'éducation physique et une interlocutrice, sans doute psychologue ou enseignante, au sujet de la compétition à l'école. Le professeur y voit un moteur indispensable : sans enjeu, les élèves ne se dépassent pas, et supprimer la compétition reviendrait à leur mentir sur la vie adulte. Son interlocutrice ne réclame pas sa disparition, mais rappelle qu'elle humilie les élèves choisis en dernier, au point de les dégoûter du sport. Elle propose de varier les rôles, arbitre, entraîneur, observateur, et de former les équipes autrement.\nLa question qui se pose est donc de savoir si la compétition peut être éducative pour tous, et non seulement pour les meilleurs. Je soutiendrai qu'elle le peut, à condition d'en changer les règles.\nOn ne saurait nier que la compétition stimule. Le désir de gagner pousse à s'entraîner, à progresser, à coopérer avec ses coéquipiers. Prétendre l'effacer de l'école serait d'ailleurs illusoire, puisque les élèves la recréent spontanément dans la cour.\nCependant, une compétition qui désigne toujours les mêmes perdants cesse d'être un apprentissage pour devenir un tri. L'élève qu'on choisit en dernier n'apprend pas à se dépasser ; il apprend qu'il est de trop. Or, l'école a pour mission de donner le goût de l'effort à tous, et notamment à ceux qui ne l'ont pas spontanément.\nC'est pourquoi la proposition de varier les rôles me paraît judicieuse. On pourrait y ajouter des épreuves fondées sur le progrès personnel plutôt que sur le résultat brut, ou des équipes composées par l'enseignant de manière équilibrée.\nEn conclusion, ce n'est pas la compétition qu'il faut bannir, mais l'humiliation qu'elle produit lorsqu'elle est mal pensée. Une école qui saurait faire gagner chacun à son tour préparerait peut-être mieux à la vie que celle qui fait toujours gagner les mêmes.",
  ),
  monologue(
    2,
    "Le jeu vidéo est-il un art ?",
    "Les jeux vidéo sont-ils un art ? La question revient régulièrement, et elle en dit souvent plus long sur ceux qui la posent que sur les jeux eux-mêmes. Rappelons que le cinéma, à ses débuts, était considéré comme une attraction de foire, et la bande dessinée comme une lecture pour enfants. Chaque forme nouvelle a dû conquérir sa légitimité. Certains jeux proposent des univers visuels, des musiques et des récits d'une grande ambition, d'autres ne sont que des machines à retenir l'attention du joueur, et parfois son argent. Mais n'en va-t-il pas de même en littérature, où le chef-d'œuvre côtoie le produit de consommation ? Ce qui distingue peut-être le jeu, c'est que le spectateur y devient acteur. Reste à savoir si cette liberté enrichit l'œuvre ou la dissout.",
    ["Menjawab pertanyaan terbuka di akhir dokumen (interaktivitas memperkaya atau melarutkan karya).", "Contoh karya atau pengalaman pribadi yang konkret."],
    "Le document est une chronique consacrée à la question de savoir si le jeu vidéo est un art. L'auteur rappelle que le cinéma et la bande dessinée ont, eux aussi, longtemps été méprisés avant d'être reconnus. Il admet que certains jeux ne sont que des produits destinés à capter l'attention et l'argent des joueurs, mais il souligne qu'il en va de même dans les autres arts, où les chefs-d'œuvre côtoient les produits de consommation. Selon lui, la spécificité du jeu tient au fait que le spectateur devient acteur, et il se demande si cette liberté enrichit ou dissout l'œuvre.\nJe me demanderai donc si l'interactivité fait obstacle à la reconnaissance artistique du jeu vidéo, ou si elle en constitue au contraire l'originalité.\nIl faut d'abord reconnaître la pertinence de l'argument historique. La légitimité culturelle n'est jamais donnée d'avance ; elle se conquiert, et les institutions finissent souvent par consacrer ce qu'elles avaient dédaigné. Que certains musées exposent désormais des jeux vidéo en témoigne.\nIl n'en demeure pas moins que l'interactivité pose une vraie difficulté. Dans un roman, l'auteur maîtrise le rythme et la fin ; dans un jeu, le joueur peut s'égarer, abandonner ou détourner l'intention du créateur. On pourrait y voir la dissolution de l'œuvre. Je crois pourtant que c'est l'inverse : les meilleurs jeux construisent un espace de liberté si précisément pensé que chaque choix du joueur prend un sens. L'auteur ne disparaît pas ; il change de place, comme l'architecte qui ne décide pas du chemin de chaque visiteur, mais façonne tous les chemins possibles.\nEn conclusion, demander si le jeu vidéo est un art n'a guère de sens en général. Certains jeux en sont, d'autres non, comme pour tout autre support. La question la plus féconde serait plutôt de savoir quelles formes de récit inédites cette liberté rend possibles.",
  ),
  // Mahir
  monologue(
    3,
    "Peut-on tout traduire ?",
    "On me demande souvent s'il existe des textes intraduisibles. Je réponds que tout se traduit, mais que rien ne se traduit sans perte. Prenez un jeu de mots. Si je le traduis littéralement, je garde le sens et je perds le rire. Si je garde le rire en inventant un autre jeu de mots, je trahis la lettre pour rester fidèle à l'intention. Traduire, c'est donc choisir ce que l'on accepte de perdre, et assumer ce choix. Le vieux reproche fait aux traducteurs, celui d'être des traîtres, me paraît à la fois juste et injuste. Juste, parce qu'aucune traduction n'est neutre. Injuste, parce que sans cette trahison, l'immense majorité des lecteurs n'aurait jamais accès aux œuvres étrangères.",
    ["Menyampaikan jawaban ganda sang penerjemah (tout se traduit / rien sans perte) dengan setia.", "Contoh dari pasangan bahasa yang dikenal (Indonesia–Prancis).", "Struktur sastra dipakai dengan tepat (Il eût été étonnant qu'il en fût autrement)."],
    "Le document est l'intervention d'une traductrice qui répond à une question souvent posée : existe-t-il des textes intraduisibles ? Sa réponse est double. Tout se traduit, affirme-t-elle, mais rien ne se traduit sans perte. Elle prend l'exemple du jeu de mots : le traduire littéralement, c'est garder le sens et perdre le rire ; inventer un équivalent, c'est trahir la lettre pour rester fidèle à l'intention. Traduire consiste donc à choisir ce que l'on accepte de perdre. Elle juge enfin le reproche de trahison à la fois juste, puisqu'aucune traduction n'est neutre, et injuste, puisque sans traduction la plupart des lecteurs n'auraient jamais accès aux œuvres étrangères.\nSa position soulève une question plus vaste : si toute traduction est une perte, que gagne-t-on à traduire ? Je voudrais montrer que la traduction n'est pas un simple pis-aller, mais une création à part entière.\nCertes, la perte est indéniable. Quiconque a lu un poème en traduction sait que le rythme, les sonorités et les doubles sens s'évanouissent souvent en chemin. Il eût été étonnant qu'il en fût autrement, puisque chaque langue découpe le monde à sa manière. Ainsi, le pronom indonésien « dia » ne précise pas le genre : le traducteur d'un roman indonésien en français doit décider si le personnage est un homme ou une femme, là où l'auteur avait pu laisser planer le doute.\nPourtant, la traduction ne fait pas que perdre. Elle oblige à interroger le texte plus profondément que ne le fait aucune lecture ordinaire, et elle révèle parfois des sens que l'original laissait dans l'ombre. Certaines traductions sont même devenues des classiques à leur tour, dans la langue qui les a accueillies.\nEn définitive, je dirais volontiers que tout se traduit, à condition de ne pas confondre traduire et reproduire. Le traducteur est moins un traître qu'un passeur qui accepte de laisser quelque chose sur l'autre rive. Reste à savoir si le lecteur est prêt à admettre que ce qu'il lit est toujours, en partie, l'œuvre d'un autre.",
  ),
  monologue(
    3,
    "La transparence est-elle toujours une vertu démocratique ?",
    "Femme: La transparence est devenue une exigence absolue. On veut tout voir, les comptes, les agendas, les échanges des responsables publics. Je ne conteste pas qu'il faille rendre publiques les décisions et leurs motifs. Mais une délibération qui se sait observée change de nature. Chacun parle pour la galerie, personne n'ose plus changer d'avis, et les vraies discussions se déplacent dans les couloirs. Homme: Vous admettrez tout de même que l'opacité a longtemps protégé les abus. Femme: Je l'admets volontiers. C'est pourquoi je distingue la transparence des décisions, qui est un droit des citoyens, et celle des délibérations, qui peut devenir un spectacle. Exiger de tout voir, tout le temps, ce n'est pas renforcer la confiance, c'est installer le soupçon comme principe.",
    ["Menguji batas pembedaan yang diusulkan pembicara (siapa yang menentukan batas keputusan dan pertimbangan?).", "Usul jalan tengah yang orisinal dan dapat dipertahankan dalam debat."],
    "Le document est un échange entre une essayiste et un journaliste sur les limites de la transparence. L'essayiste constate que la transparence est devenue une exigence absolue : on veut tout connaître de l'action des responsables publics. Sans contester la nécessité de rendre publiques les décisions et leurs motifs, elle estime qu'une délibération observée en permanence change de nature : chacun parle pour la galerie, personne n'ose plus changer d'avis, et les vraies discussions se tiennent ailleurs. Au journaliste qui lui rappelle que l'opacité a longtemps protégé les abus, elle répond en distinguant la transparence des décisions, qui est un droit, de celle des délibérations, qui peut tourner au spectacle. À ses yeux, tout exiger, tout le temps, revient à ériger le soupçon en principe.\nLa question est donc de savoir si la transparence peut, au-delà d'un certain seuil, nuire à la démocratie qu'elle prétend servir. Je soutiendrai que oui, mais que la distinction proposée par l'essayiste, si éclairante soit-elle, ne suffit pas à tout régler.\nIl faut d'abord lui donner raison sur un point essentiel. Délibérer, c'est accepter d'essayer des idées, de se tromper, de céder. Sous le regard constant du public, cette souplesse devient un risque, et chacun se replie sur des positions de façade. Une transparence mal pensée produit ainsi l'opacité qu'elle voulait combattre, puisque les décisions se préparent dans des lieux moins visibles encore.\nCela dit, la frontière entre décision et délibération n'est pas toujours nette. Qui décidera de ce qui relève de l'une ou de l'autre ? Si ce sont les responsables eux-mêmes, on peut craindre qu'ils ne rangent parmi les délibérations tout ce qui les gênerait. C'est pourquoi je plaiderais pour une transparence différée : les échanges seraient protégés pendant la discussion, puis rendus publics après un délai fixé par la loi, de sorte que chacun sache qu'il devra un jour en répondre.\nEn conclusion, la transparence n'est pas une fin en soi, mais un moyen au service de la confiance. Encore faut-il qu'elle ne se retourne pas contre ce qu'elle était censée protéger.",
  ),
];

// ================================================================

export const dalfC2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...long, ...court, ...dossier, ...implicite, ...ecrits, ...oral],
  taskGroups: [
    { name: "Compréhension et production orales", tasks: [O_LONG, O_COURT, S_MONO] },
    { name: "Compréhension et production écrites", tasks: [E_DOSSIER, E_IMPL, W_TEXTE] },
    // Bukan bagian resmi DALF, tetapi berguna sebagai dasar sebelum ujian.
    { name: "Grammaire et vocabulaire (latihan dasar)", tasks: ["Grammaire", "Connecteurs", "Lexique", "Registre"] },
  ],
  taskAlias: {
    // Soal lama: cuplikan filsuf tentang kebebasan, dan tiga dialog pendek (pajak tiket pesawat, gangguan jalur 4, semaine de quatre jours).
    "Compréhension de l'oral": O_COURT,
    "Compréhension orale": O_COURT,
    // Soal lama: paragraf pendek (bahasa anak muda, nostalgia, télétravail) yang menanyakan tesis atau maksud tersirat penulis.
    Compréhension: E_IMPL,
    "Texte structuré (version courte)": W_TEXTE,
    "Rédaction: tribune": W_TEXTE,
    "Production écrite : essai argumenté": W_TEXTE,
    "Exposé argumenté": S_MONO,
    "Production orale : exposé": S_MONO,
    Expressions: "Lexique",
    Nominalisation: "Grammaire",
  },
};
