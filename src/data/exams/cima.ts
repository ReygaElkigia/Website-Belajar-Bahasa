import type { Exam, ExamSection } from "./types";
import { gap, mc } from "./build";

/**
 * CIMA (Certificat International de Maîtrise en Arabe, سمة) dari Institut du monde arabe, Paris.
 * Format dari Guide du candidat CIMA (IMA, versi 15 Juni 2023). Ujian aslinya satu untuk semua
 * level (A1–C2); di sini latihan disusun per level sasaran. Soal ditulis sendiri meniru jenis
 * tugasnya, bukan salinan soal resmi.
 */

const FULL_NAME = "Certificat International de Maîtrise en Arabe (سمة)";
const ORG = "Institut du monde arabe (IMA), Paris";

const FORMAT: ExamSection[] = [
  {
    name: "Compréhension orale · فهم المسموع (menyimak)",
    time: "60 menit",
    items: "44 soal",
    tasks: "Pilihan ganda dengan 3 opsi; setiap rekaman hanya diperdengarkan sekali",
  },
  {
    name: "Compréhension écrite · فهم المقروء (membaca)",
    time: "60 menit",
    items: "44 soal",
    tasks: "Pilihan ganda dengan 3 opsi; teks tanpa harakat seperti di media",
  },
  {
    name: "Production écrite · التعبير الكتابي (menulis)",
    time: "60 menit",
    items: "3 tugas berurutan",
    tasks:
      "Teks naratif dari satu atau dua gambar (40–60 kata), menanggapi email, pesan, surat, atau unggahan (50–100 kata), mengomentari pernyataan yang memancing debat dengan argumen pro dan kontra serta pendapat (50–100 kata)",
  },
  {
    name: "Production orale · التعبير الشفهي (berbicara)",
    time: "maksimal 11 menit dengan penguji",
    items: "3 tugas",
    tasks:
      "Wawancara terpandu tanpa persiapan (maks. 2 menit), bermain peran dengan persiapan 2 menit (maks. 3 menit), monolog tanpa persiapan (maks. 4 menit)",
  },
];

const SCORING = [
  "Hasilnya berupa level CEFR keseluruhan dengan nama level IMA: A1 Découverte, A2 Survie, B1 Seuil, B2 Avancé, C1 Autonome, C2 Maîtrise.",
  "Untuk menyimak dan membaca, sertifikat mencantumkan level dan persentase jawaban benar; untuk menulis dan berbicara hanya levelnya.",
  "Setiap jawaban benar bernilai 1 poin, sedangkan jawaban salah atau kosong bernilai 0. Tidak ada pengurangan nilai untuk jawaban salah.",
  "Tulisan dan rekaman lisan dinilai dua kali oleh korektor yang berbeda; bila kedua nilai jauh berbeda, ada penilaian ketiga.",
  "Sertifikat (parchemin) berlaku selama 3 tahun.",
];

const TIPS_COMMON = [
  "Karena jawaban salah tidak mengurangi nilai, jangan biarkan satu soal pun kosong.",
  "Rekaman hanya diputar sekali. Baca pertanyaan dan ketiga opsi sebelum rekaman dimulai.",
  "Teks bacaan tidak berharakat. Biasakan membaca berita dan artikel Arab tanpa harakat.",
  "Di bagian menulis tidak wajib memakai harakat, dan kamus maupun buku tata bahasa tidak boleh dibawa.",
];

const NOTE =
  "Ujian CIMA asli adalah satu ujian yang sama untuk semua peserta: hasilnya menempatkan peserta di salah satu dari enam level, A1 sampai C2. Latihan di situs ini sengaja disusun per level sasaran agar kamu bisa berlatih bertahap; bagian struktur (i'rab) juga hanya latihan pendukung, bukan bagian tersendiri di CIMA. Peserta minimal berusia 15 tahun, jeda antara dua kali ujian minimal 60 hari, dan ujian diselenggarakan di lebih dari 50 pusat ujian di sekitar 20 negara. Info diambil dari Guide du candidat CIMA (IMA, versi 15 Juni 2023); cek situs resmi untuk jadwal dan pusat ujian terbaru.";

const OFFICIAL = { label: "imarabe.org: cima", url: "https://www.imarabe.org/fr/activites/cours-arabe/cima" };
const SOURCES = [
  { label: "IMA: Guide du candidat CIMA (2023)", url: "https://imarabe.org/sites/default/files/2024-10/guide-du-candidat-cima.pdf" },
];

const LISTEN_INSTR =
  "Seperti di CIMA, dengarkan rekaman sekali saja, lalu pilih satu dari tiga jawaban. Baca pertanyaannya lebih dulu.";
const READ_INSTR = "Teks ditulis tanpa harakat seperti di media. Baca teksnya, lalu pilih satu dari tiga jawaban.";
const STRUCT_INSTR =
  "CIMA tidak punya bagian tata bahasa tersendiri. Bagian ini latihan pendukung agar kamu lebih teliti membaca dan menulis. Harakat ditulis seperlunya untuk menguji i'rab.";
const WRITE_INSTR =
  "Tulis dalam bahasa Arab fusha. Harakat tidak wajib. Di ujian asli tugas 1 memakai gambar; di sini gambarnya dideskripsikan dengan kata-kata.";
const SPEAK_INSTR =
  "Rekam jawabanmu. Di ujian asli kamu berbicara dengan penguji; tugas wawancara dan monolog tanpa persiapan, bermain peran dengan persiapan 2 menit.";

/* ---------------------------------------------------------------- A2 */

const A2_L1 = "مرحبا يا سارة، أنا خالد. أنا الآن في المقهى قرب الجامعة، وسأنتظرك حتى الساعة الرابعة.";
const A2_L4 = "المرأة: أريد أن أحجز غرفة لشخصين، من فضلك. الموظف: كم ليلة ستبقين عندنا؟ المرأة: ثلاث ليال، من الخميس إلى الأحد.";
const A2_R2 =
  "للإيجار: شقة صغيرة في وسط المدينة، فيها غرفة نوم واحدة ومطبخ وحمام، قريبة من محطة المترو. للاتصال بعد الساعة الخامسة مساء.";
const A2_R4 =
  "عزيزتي ليلى،\nلن أستطيع الحضور إلى درس العربية غدا لأني مريضة. هل يمكنك أن ترسلي لي الواجب؟\nشكرا،\nنور";
const A2_R8 =
  "أهلا يا أمي،\nوصلت إلى مراكش أمس. الفندق جميل، والجو حار جدا في النهار. غدا سأزور السوق القديم مع صديقتي هند. أشتاق إليكم كثيرا.\nسلمى";

export const cimaA2: Exam = {
  id: "cima-a2",
  lang: "arab",
  name: "CIMA A2",
  fullName: FULL_NAME,
  org: ORG,
  level: "A2 (CEFR), dinilai dalam satu ujian CIMA untuk A1–C2",
  about:
    "CIMA (سمة) adalah sertifikat kemahiran bahasa Arab fusha modern dari Institut du monde arabe di Paris, terbuka bagi siapa saja yang berusia minimal 15 tahun. Level A2 disebut Survie oleh IMA: kamu bisa memahami pesan, pengumuman, dan iklan pendek tentang kebutuhan sehari-hari serta menulis pesan sederhana.",
  format: FORMAT,
  scoring: SCORING,
  tips: [
    ...TIPS_COMMON,
    "Di A2, kuasai angka, jam, hari, dan kata tanya (أين، متى، كم، لماذا): sebagian besar soal menyimak menanyakan hal itu.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "istima",
      section: "Compréhension orale",
      title: "Menyimak (فهم المسموع)",
      instructions: LISTEN_INSTR,
      minutes: 8,
      questions: [
        mc({ task: "فهم المسموع: رسالة صوتية", audio: A2_L1, prompt: "أين خالد الآن؟", opts: ["في المقهى", "في الجامعة", "في البيت"] }),
        mc({
          task: "فهم المسموع: رسالة صوتية",
          audio: A2_L1,
          prompt: "حتى متى سينتظر خالد سارة؟",
          opts: ["حتى الساعة الرابعة", "حتى الساعة الثالثة", "حتى الساعة الخامسة"],
        }),
        mc({
          task: "فهم المسموع: إعلان",
          audio: "انتباه من فضلكم: القطار المتجه إلى الإسكندرية سيغادر من الرصيف رقم ثلاثة بعد عشر دقائق.",
          prompt: "من أي رصيف سيغادر القطار؟",
          opts: ["من الرصيف رقم ثلاثة", "من الرصيف رقم عشرة", "من الرصيف رقم واحد"],
        }),
        mc({
          task: "فهم المسموع: إعلان",
          audio: "صيدلية النور مفتوحة كل يوم من الثامنة صباحا إلى العاشرة مساء، ما عدا يوم الجمعة.",
          prompt: "متى تكون الصيدلية مغلقة طوال اليوم؟",
          opts: ["يوم الجمعة", "يوم السبت", "يوم الأحد"],
        }),
        mc({
          task: "فهم المسموع: حوار قصير",
          audio: "الرجل: كم سعر هذا القميص؟ البائعة: سعره مئة وخمسون جنيها، لكن عندنا اليوم تخفيض، فسعره مئة جنيه فقط.",
          prompt: "كم سعر القميص اليوم؟",
          opts: ["مئة جنيه", "مئة وخمسون جنيها", "خمسون جنيها"],
        }),
        mc({
          task: "فهم المسموع: النشرة الجوية",
          audio: "الجو اليوم في عَمّان مشمس ودافئ، لكن غدا سيكون باردا وستسقط الأمطار في المساء.",
          prompt: "كيف سيكون الجو غدا؟",
          opts: ["باردا وممطرا في المساء", "مشمسا ودافئا", "حارا جدا"],
        }),
        mc({ task: "فهم المسموع: حوار قصير", audio: A2_L4, prompt: "كم ليلة ستبقى المرأة في الفندق؟", opts: ["ثلاث ليال", "ليلتين", "أربع ليال"] }),
        mc({ task: "فهم المسموع: حوار قصير", audio: A2_L4, prompt: "كم شخصا سيكون في الغرفة؟", opts: ["شخصان", "شخص واحد", "ثلاثة أشخاص"] }),
      ],
    },
    {
      id: "qiraa",
      section: "Compréhension écrite",
      title: "Membaca (فهم المقروء)",
      instructions: READ_INSTR,
      minutes: 10,
      questions: [
        mc({
          task: "فهم المقروء: لافتة",
          passage: "ممنوع التدخين داخل المطعم. يمكنكم التدخين في الحديقة الخلفية.",
          prompt: "أين يمكن التدخين؟",
          opts: ["في الحديقة الخلفية", "داخل المطعم", "في أي مكان"],
        }),
        mc({ task: "فهم المقروء: إعلان", passage: A2_R2, prompt: "كم غرفة نوم في الشقة؟", opts: ["غرفة واحدة", "غرفتان", "ثلاث غرف"] }),
        mc({
          task: "فهم المقروء: إعلان",
          passage: A2_R2,
          prompt: "متى يمكن الاتصال بصاحب الإعلان؟",
          opts: ["بعد الساعة الخامسة مساء", "قبل الساعة الخامسة مساء", "في الصباح فقط"],
        }),
        mc({ task: "فهم المقروء: رسالة قصيرة", passage: A2_R4, prompt: "لماذا لن تحضر نور الدرس؟", opts: ["لأنها مريضة", "لأنها مسافرة", "لأنها مشغولة بالعمل"] }),
        mc({
          task: "فهم المقروء: رسالة قصيرة",
          passage: A2_R4,
          prompt: "ماذا تطلب نور من ليلى؟",
          opts: ["أن ترسل لها الواجب", "أن تزورها في البيت", "أن تشرح لها الدرس في الهاتف"],
        }),
        mc({
          task: "فهم المقروء: لوحة إعلانات",
          passage: "مكتبة الكلية: يمكن استعارة ثلاثة كتب لمدة أسبوعين. القواميس لا تخرج من المكتبة.",
          prompt: "ماذا يقول الإعلان عن القواميس؟",
          opts: ["تبقى داخل المكتبة", "يمكن استعارتها لمدة أسبوعين", "يمكن استعارة ثلاثة منها"],
        }),
        mc({
          task: "فهم المقروء: لوحة مطعم",
          passage:
            "مطعم الياسمين\nالغداء: من الساعة الثانية عشرة إلى الساعة الثالثة.\nالعشاء: من الساعة السابعة إلى الساعة الحادية عشرة.\nالتوصيل إلى البيت: كل يوم ما عدا الاثنين.",
          prompt: "متى لا يوصل المطعم الطعام إلى البيت؟",
          opts: ["يوم الاثنين", "وقت الغداء", "بعد الساعة السابعة"],
        }),
        mc({ task: "فهم المقروء: بطاقة بريدية", passage: A2_R8, prompt: "ماذا ستفعل سلمى غدا؟", opts: ["ستزور السوق القديم", "ستعود إلى البيت", "ستبقى في الفندق"] }),
        mc({ task: "فهم المقروء: بطاقة بريدية", passage: A2_R8, prompt: "كيف الجو في مراكش؟", opts: ["حار في النهار", "بارد في النهار", "ممطر"] }),
      ],
    },
    {
      id: "tarakib",
      section: "Struktur",
      title: "Struktur dan kosakata (التراكيب)",
      instructions: STRUCT_INSTR,
      minutes: 4,
      questions: [
        mc({
          task: "التراكيب: الفعل الماضي",
          prompt: "ذهبَتْ سارةُ إلى السوق و______ خبزًا.",
          opts: ["اشترَتْ", "اشترى", "اشتَرَوْا"],
          explain:
            "Pelakunya Sarah (perempuan, tunggal), jadi fi'il madhi diberi ta' ta'nits sakinah: اشترَتْ. اشترى untuk laki-laki, اشتَرَوْا untuk jamak laki-laki.",
        }),
        mc({
          task: "التراكيب: اسم الإشارة",
          prompt: "______ الطالبةُ من إندونيسيا.",
          opts: ["هذه", "هذا", "هؤلاء"],
          explain: "الطالبة adalah kata benda muannats tunggal, jadi isim isyarahnya هذه. هذا untuk mudzakkar tunggal, هؤلاء untuk jamak.",
        }),
        mc({
          task: "التراكيب: الإضافة",
          prompt: "هذا كتابُ ______.",
          opts: ["الطالبِ", "الطالبُ", "الطالبَ"],
          explain: "Kata setelah mudhaf (كتاب) adalah mudhaf ilaih dan selalu majrur: كتابُ الطالبِ (buku milik mahasiswa).",
        }),
        mc({
          task: "التراكيب: العدد",
          prompt: "في الفصل عشرون ______.",
          opts: ["طالبًا", "طالبٌ", "طلابٌ", "طالبٍ"],
          explain: "Setelah bilangan 11 sampai 99, kata benda yang dihitung (tamyiz) berbentuk tunggal dan manshub: عشرون طالبًا.",
        }),
        gap({
          task: "التراكيب: حروف الجر",
          prompt: "Pilih huruf jar yang tepat.",
          text: "ذهبتُ [0] المكتبة [1] الصباح، وقرأتُ كتابًا جديدًا.",
          gaps: [
            ["إلى", "على", "عن"],
            ["في", "من", "إلى"],
          ],
          explain: "ذهب إلى = pergi ke suatu tempat. في dipakai untuk keterangan waktu: في الصباح (pada pagi hari).",
        }),
      ],
    },
    {
      id: "kitaba",
      section: "Production écrite",
      title: "Menulis (التعبير الكتابي)",
      instructions: WRITE_INSTR,
      minutes: 40,
      questions: [
        {
          type: "write",
          task: "Tâche 1: نص سردي من صورتين",
          prompt:
            "الصورة الأولى: أسرة تحمل حقائب كبيرة في محطة القطار. الصورة الثانية: الأسرة نفسها على شاطئ البحر، والأطفال يلعبون بالرمل.\nاكتب قصة قصيرة عن هذه الأسرة (40–60 كلمة).",
          minWords: 40,
          maxWords: 60,
          minutes: 15,
          checklist: [
            "Menceritakan kedua gambar secara berurutan.",
            "Memakai fi'il madhi untuk bercerita.",
            "Memakai penghubung sederhana seperti و، ثم، عندما.",
            "Panjang 40 sampai 60 kata.",
          ],
          model:
            "في صباح يوم السبت ذهبت أسرة أحمد إلى محطة القطار. كان مع الأب والأم وطفليهما حقائب كبيرة. ركبوا القطار وسافروا ثلاث ساعات إلى مدينة على البحر. عندما وصلوا ذهبوا مباشرة إلى الشاطئ. لعب الأطفال بالرمل، وسبح الأب في البحر، وجلست الأم تحت المظلة تقرأ كتابا. كان يوما جميلا جدا.",
        },
        {
          type: "write",
          task: "Tâche 2: الرد على رسالة",
          passage: "مرحبا!\nسمعت أنك انتقلت إلى بيت جديد. كيف البيت؟ هل هو قريب من عملك؟ ومتى يمكنني أن أزورك؟\nصديقك،\nعمر",
          prompt: "رد على رسالة عمر (50–100 كلمة): صف البيت، وقل هل هو قريب من عملك، واقترح يوما للزيارة.",
          minWords: 50,
          maxWords: 100,
          minutes: 20,
          checklist: [
            "Salam pembuka dan penutup untuk teman.",
            "Menjawab ketiga pertanyaan Umar.",
            "Mendeskripsikan rumah dengan kata sifat yang sesuai gender (بيت جميل، شرفة جميلة).",
            "Panjang 50 sampai 100 kata.",
          ],
          model:
            "أهلا يا عمر،\nشكرا على رسالتك. نعم، انتقلت إلى بيت جديد قبل أسبوعين. البيت ليس كبيرا، فيه غرفتا نوم ومطبخ صغير وشرفة جميلة. هو قريب جدا من عملي، أذهب إلى المكتب ماشيا في عشر دقائق فقط. الحي هادئ وفيه حديقة ومخبز. أنا مشغول في أيام الأسبوع، لكن يمكنك أن تزورني يوم السبت القادم بعد العصر. سأعد لك القهوة!\nإلى اللقاء،\nرضا",
        },
      ],
    },
    {
      id: "kalam",
      section: "Production orale",
      title: "Berbicara (التعبير الشفهي)",
      instructions: SPEAK_INSTR,
      minutes: 8,
      questions: [
        {
          type: "speak",
          task: "Tâche 1: مقابلة موجهة",
          prompt: "عرّف بنفسك: ما اسمك؟ من أين أنت؟ ماذا تعمل أو ماذا تدرس؟ كيف تقضي يومك عادة؟",
          prepSeconds: 0,
          speakSeconds: 120,
          checklist: [
            "Menyebut nama, asal, dan pekerjaan atau studi.",
            "Menceritakan kegiatan harian dengan fi'il mudhari'.",
            "Memakai keterangan waktu: في الصباح، بعد ذلك، في المساء.",
          ],
          model:
            "اسمي رينا، وأنا من باندونغ في إندونيسيا. أدرس الهندسة في الجامعة، وأتعلم اللغة العربية منذ سنة. أستيقظ كل يوم في الساعة الخامسة والنصف، ثم أصلي وأتناول الفطور مع أسرتي. أذهب إلى الجامعة بالحافلة، وأرجع إلى البيت في المساء. في وقت الفراغ أحب القراءة والطبخ.",
        },
        {
          type: "speak",
          task: "Tâche 2: لعب الأدوار",
          prompt:
            "أنت تبحث عن شقة للإيجار. اتصل بصاحب الشقة واسأله عن مساحتها وعدد غرفها وسعرها والحي الذي تقع فيه، ثم حدد معه موعدا لزيارتها.",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Salam pembuka yang sopan.",
            "Bertanya tentang luas, jumlah kamar, harga, dan lingkungan.",
            "Memakai kata tanya yang tepat: كم، هل، أين، متى.",
            "Menyepakati waktu kunjungan dan menutup dengan terima kasih.",
          ],
          model:
            "السلام عليكم، قرأت إعلانكم عن الشقة. هل ما زالت متاحة؟ كم مساحتها؟ وكم غرفة فيها؟ كم الإيجار في الشهر؟ هل الماء والكهرباء داخلان في السعر؟ وهل الحي هادئ؟ هل هناك محطة حافلات قريبة؟ هل يمكنني أن أزور الشقة يوم الخميس بعد الظهر؟ شكرا جزيلا.",
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- B1 */

const B1_L1 =
  "السادة المسافرون، نعلن عن تأخير الرحلة رقم مئتين وخمسة عشر المتجهة إلى الدوحة بسبب سوء الأحوال الجوية. موعد الإقلاع الجديد هو الساعة الحادية عشرة والنصف بدلا من التاسعة. نرجو من المسافرين التوجه إلى البوابة رقم سبعة بدلا من البوابة رقم أربعة. نعتذر عن هذا التأخير.";
const B1_L2 =
  "الطبيبة: منذ متى تشعر بهذا الألم؟ المريض: منذ ثلاثة أيام تقريبا، وخاصة في الليل. الطبيبة: الأمر ليس خطيرا، لكنك تحتاج إلى الراحة. خذ هذا الدواء مرتين في اليوم بعد الأكل، ولا تذهب إلى العمل حتى نهاية الأسبوع.";
const B1_L3 =
  "مساء الخير يا أستاذ سمير، معك منى من قسم التسجيل. أردت أن أخبرك أن دورة اللغة العربية للمبتدئين ستبدأ يوم الاثنين القادم بدلا من يوم السبت، لأن القاعة غير متاحة يوم السبت. الحصص ستكون في الطابق الثاني، والكتب موجودة في المكتبة. إذا كان عندك أي سؤال، فاتصل بي قبل الساعة الرابعة.";
const B1_L4 =
  "في برنامج اليوم نتحدث مع ياسمين، وهي شابة من تونس فتحت مقهى للكتب قبل سنتين. تقول ياسمين إن الفكرة جاءتها عندما كانت طالبة، لأنها لم تجد مكانا هادئا للقراءة في حيها. في مقهاها يستطيع الزبائن أن يقرؤوا الكتب مجانا أو أن يشتروها، وتنظم ياسمين كل يوم خميس لقاء مع كاتب شاب.";
const B1_R1 =
  "السيد مدير فندق الواحة المحترم،\nأقمت في فندقكم من الخامس إلى الثامن من هذا الشهر، وأود أن أشكركم على حسن الاستقبال ونظافة الغرف. لكن هناك مشكلة صغيرة: عندما غادرت الفندق نسيت في الغرفة رقم 112 شاحن هاتفي وكتابا باللغة الإندونيسية. هل يمكنكم أن ترسلوهما إلى عنواني في عمان؟ أنا مستعدة لدفع تكاليف البريد.\nمع الشكر والتقدير،\nدينا سوكارنو";
const B1_R2 =
  "العمل عن بعد بين المزايا والصعوبات\nفي السنوات الأخيرة أصبح كثير من الموظفين في العالم العربي يعملون من البيت يوما أو يومين في الأسبوع. يقول المؤيدون إن العمل عن بعد يوفر الوقت والمال، لأن الموظف لا يحتاج إلى قضاء ساعات في الطريق، ويرى بعض المديرين أن الموظفين أصبحوا أكثر إنتاجا. لكن هناك من يشتكي من الشعور بالوحدة ومن صعوبة الفصل بين وقت العمل ووقت الأسرة. لذلك تنصح ريم حداد، الخبيرة في الموارد البشرية، بتخصيص مكان للعمل في البيت، وبإغلاق الحاسوب في ساعة محددة كل يوم.";
const B1_R3 =
  "مركز الضاد لتعليم العربية\nدورات صيفية مكثفة للناطقين بغير العربية: أربعة أسابيع، عشرون ساعة في الأسبوع. مستويات من المبتدئ إلى المتقدم، ويحدد مستوى كل طالب باختبار قصير عند التسجيل. السكن مع أسرة عربية متاح لمن يطلبه. آخر موعد للتسجيل: نهاية شهر مايو.";

export const cimaB1: Exam = {
  id: "cima-b1",
  lang: "arab",
  name: "CIMA B1",
  fullName: FULL_NAME,
  org: ORG,
  level: "B1 (CEFR), dinilai dalam satu ujian CIMA untuk A1–C2",
  about:
    "CIMA (سمة) adalah sertifikat kemahiran bahasa Arab fusha modern dari Institut du monde arabe di Paris. Level B1 disebut Seuil oleh IMA: kamu bisa memahami pengumuman, percakapan, dan email tentang perjalanan, studi, dan kerja, serta menulis tanggapan dan pendapat sederhana dengan alasan.",
  format: FORMAT,
  scoring: SCORING,
  tips: [
    ...TIPS_COMMON,
    "Di B1, rekaman berisi informasi yang berubah (jadwal ditunda, gerbang dipindah). Perhatikan kata بدلا من: jawaban yang benar biasanya informasi yang baru.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "istima",
      section: "Compréhension orale",
      title: "Menyimak (فهم المسموع)",
      instructions: LISTEN_INSTR,
      minutes: 10,
      questions: [
        mc({
          task: "فهم المسموع: إعلان في المطار",
          audio: B1_L1,
          prompt: "لماذا تأخرت الرحلة؟",
          opts: ["بسبب سوء الأحوال الجوية", "بسبب عطل في الطائرة", "بسبب تأخر الطاقم"],
        }),
        mc({
          task: "فهم المسموع: إعلان في المطار",
          audio: B1_L1,
          prompt: "إلى أين يجب أن يذهب المسافرون؟",
          opts: ["إلى البوابة رقم سبعة", "إلى البوابة رقم أربعة", "إلى مكتب شركة الطيران"],
        }),
        mc({ task: "فهم المسموع: حوار عند الطبيب", audio: B1_L2, prompt: "متى يشعر المريض بالألم أكثر؟", opts: ["في الليل", "في الصباح", "بعد الأكل"] }),
        mc({
          task: "فهم المسموع: حوار عند الطبيب",
          audio: B1_L2,
          prompt: "بماذا نصحت الطبيبة المريض؟",
          opts: [
            "أن يرتاح ولا يذهب إلى العمل حتى نهاية الأسبوع",
            "أن يأخذ الدواء ثلاث مرات في اليوم قبل الأكل",
            "أن يرجع إليها بعد ثلاثة أيام",
          ],
        }),
        mc({
          task: "فهم المسموع: رسالة صوتية",
          audio: B1_L3,
          prompt: "لماذا تغير موعد بداية الدورة؟",
          opts: ["لأن القاعة غير متاحة يوم السبت", "لأن المدرس مريض", "لأن عدد الطلاب قليل"],
        }),
        mc({
          task: "فهم المسموع: رسالة صوتية",
          audio: B1_L3,
          prompt: "متى يمكن للأستاذ سمير أن يتصل بمنى؟",
          opts: ["قبل الساعة الرابعة", "بعد الساعة الرابعة", "يوم السبت فقط"],
        }),
        mc({
          task: "فهم المسموع: برنامج إذاعي",
          audio: B1_L4,
          prompt: "لماذا فكرت ياسمين في فتح مقهى للكتب؟",
          opts: ["لأنها لم تجد مكانا هادئا للقراءة في حيها", "لأنها أرادت أن تبيع كتبها", "لأنها درست إدارة المقاهي"],
        }),
        mc({
          task: "فهم المسموع: برنامج إذاعي",
          audio: B1_L4,
          prompt: "ماذا يحدث في المقهى كل يوم خميس؟",
          opts: ["لقاء مع كاتب شاب", "بيع الكتب بنصف السعر", "درس في الكتابة"],
        }),
      ],
    },
    {
      id: "qiraa",
      section: "Compréhension écrite",
      title: "Membaca (فهم المقروء)",
      instructions: READ_INSTR,
      minutes: 14,
      questions: [
        mc({
          task: "فهم المقروء: رسالة رسمية",
          passage: B1_R1,
          prompt: "ما الغرض الرئيسي من الرسالة؟",
          opts: ["طلب إرسال أشياء نسيتها الكاتبة", "الشكوى من نظافة الغرف", "حجز غرفة مرة أخرى"],
        }),
        mc({
          task: "فهم المقروء: رسالة رسمية",
          passage: B1_R1,
          prompt: "ماذا قالت دينا عن إقامتها في الفندق؟",
          opts: ["كان الاستقبال جيدا والغرف نظيفة", "كانت الغرف غير نظيفة", "كان الموظفون غير مهذبين"],
        }),
        mc({
          task: "فهم المقروء: رسالة رسمية",
          passage: B1_R1,
          prompt: "ماذا تعرض دينا على الفندق؟",
          opts: ["أن تدفع هي تكاليف البريد", "أن تأتي لتأخذ أغراضها بنفسها", "أن تترك أغراضها للفندق"],
        }),
        mc({
          task: "فهم المقروء: مقال",
          passage: B1_R2,
          prompt: "ما الفائدة التي يذكرها المؤيدون للعمل عن بعد؟",
          opts: ["توفير الوقت والمال", "الشعور بالراحة النفسية", "زيادة الرواتب"],
        }),
        mc({
          task: "فهم المقروء: مقال",
          passage: B1_R2,
          prompt: "ما المشكلة التي يذكرها النص؟",
          opts: ["صعوبة الفصل بين وقت العمل ووقت الأسرة", "قلة إنتاج الموظفين", "ارتفاع تكاليف المواصلات"],
        }),
        mc({
          task: "فهم المقروء: مقال",
          passage: B1_R2,
          prompt: "بماذا تنصح ريم حداد؟",
          opts: [
            "بتخصيص مكان للعمل في البيت وإغلاق الحاسوب في ساعة محددة",
            "بالعودة إلى المكتب كل يوم",
            "بالعمل في المقهى بدلا من البيت",
          ],
        }),
        mc({
          task: "فهم المقروء: إعلان",
          passage: B1_R3,
          prompt: "كيف يعرف المركز مستوى الطالب؟",
          opts: ["باختبار قصير عند التسجيل", "بشهادة من جامعة الطالب", "بمقابلة مع الأسرة العربية"],
        }),
        mc({
          task: "فهم المقروء: إعلان",
          passage: B1_R3,
          prompt: "أي معلومة صحيحة حسب الإعلان؟",
          opts: ["يستطيع الطالب أن يسكن مع أسرة عربية إذا طلب ذلك", "الدورات للمبتدئين فقط", "مدة الدورة عشرون أسبوعا"],
        }),
        mc({
          task: "فهم المقروء: منتدى",
          passage:
            "كتب حسن في منتدى المسافرين: زرت إسطنبول الشهر الماضي ونزلت في فندق قريب من المطار لأنه كان أرخص. كانت فكرة سيئة، فقد ضيعت كل يوم ساعتين في المواصلات حتى أصل إلى المدينة القديمة. نصيحتي لكم: ادفعوا قليلا أكثر واسكنوا في وسط المدينة.",
          prompt: "ما رأي حسن الآن؟",
          opts: [
            "السكن في وسط المدينة أفضل رغم أنه أغلى",
            "الفنادق القريبة من المطار مريحة",
            "المواصلات في المدينة سريعة",
          ],
        }),
      ],
    },
    {
      id: "tarakib",
      section: "Struktur",
      title: "Struktur dan kosakata (التراكيب)",
      instructions: STRUCT_INSTR,
      minutes: 5,
      questions: [
        mc({
          task: "التراكيب: المطابقة",
          prompt: "المهندسون ______ في هذا المشروع منذ سنة.",
          opts: ["يعملون", "يعملان", "يعمل", "يعملْنَ"],
          explain:
            "Bila subjek disebut lebih dulu (jumlah ismiyyah), fi'il harus sesuai jumlah dan gendernya. المهندسون jamak mudzakkar, jadi يعملون. يعملان untuk dua orang, يعملْنَ untuk jamak perempuan.",
        }),
        mc({
          task: "التراكيب: الفعل المجزوم",
          prompt: "لم ______ خالدٌ الواجبَ أمسِ.",
          opts: ["يكتبْ", "يكتبُ", "كتبَ", "يكتبَ"],
          explain: "لم selalu diikuti fi'il mudhari' majzum (berakhir sukun): لم يكتبْ = tidak menulis (lampau). لم tidak boleh diikuti fi'il madhi.",
        }),
        mc({
          task: "التراكيب: الفعل المنصوب",
          prompt: "أريد أنْ ______ اللغةَ العربيةَ في القاهرة.",
          opts: ["أدرسَ", "أدرسُ", "أدرسْ", "درستُ"],
          explain: "أنْ al-mashdariyyah menashabkan fi'il mudhari': أنْ أدرسَ. Fi'il madhi (درستُ) tidak cocok setelah أريد أنْ untuk rencana.",
        }),
        mc({
          task: "التراكيب: كان وأخواتها",
          prompt: "كان الجوُّ ______ أمسِ.",
          opts: ["جميلًا", "جميلٌ", "جميلٍ"],
          explain: "كان merafa'kan isimnya (الجوُّ) dan menashabkan khabarnya: كان الجوُّ جميلًا.",
        }),
        gap({
          task: "التراكيب: الاسم الموصول",
          prompt: "Pilih isim maushul yang tepat.",
          text: "قرأتُ المقالةَ [0] نشرَتْها الجريدةُ، وتحدثتُ مع الكاتبَيْنِ [1] كتباها.",
          gaps: [
            ["التي", "الذي", "اللتانِ"],
            ["اللذَيْنِ", "اللذانِ", "الذين"],
          ],
          explain:
            "Isim maushul mengikuti kata yang dijelaskannya. المقالة muannats tunggal → التي. الكاتبَيْنِ mutsanna mudzakkar dan majrur (setelah مع) → اللذَيْنِ, bukan اللذانِ (marfu') atau الذين (jamak).",
        }),
      ],
    },
    {
      id: "kitaba",
      section: "Production écrite",
      title: "Menulis (التعبير الكتابي)",
      instructions: WRITE_INSTR,
      minutes: 40,
      questions: [
        {
          type: "write",
          task: "Tâche 2: الرد على رسالة",
          passage:
            "من: قسم الأنشطة الطلابية\nإلى: جميع الطلاب الأجانب\nنخطط لتنظيم رحلة ثقافية للطلاب الأجانب في نهاية الشهر، ونريد أن نعرف رأيكم: إلى أين تفضلون أن نذهب؟ وما الأنشطة التي تقترحونها؟ وهل تفضلون رحلة ليوم واحد أم ليومين؟",
          prompt: "اكتب ردا على هذه الرسالة (50–100 كلمة) تجيب فيه عن الأسئلة الثلاثة وتشرح سبب اختياراتك.",
          minWords: 50,
          maxWords: 100,
          minutes: 20,
          checklist: [
            "Salam pembuka dan penutup yang sopan.",
            "Menjawab ketiga pertanyaan: tujuan, kegiatan, lama perjalanan.",
            "Memberi alasan dengan لأن atau لذلك.",
            "Panjang 50 sampai 100 kata.",
          ],
          model:
            "السادة في قسم الأنشطة الطلابية،\nشكرا على هذه الفكرة الجميلة. أقترح أن نزور مدينة الأقصر، لأنها مليئة بالمعابد والآثار، ولم يزرها كثير من الطلاب الأجانب بعد. يمكن أن نقوم بجولة مع مرشد يشرح لنا التاريخ باللغة العربية، وأن نركب قاربا في النيل عند الغروب. أفضل رحلة ليومين، لأن الطريق طويل، ولن يكون يوم واحد كافيا لرؤية الأماكن المهمة. وأرجو أن يكون السعر مناسبا للطلاب.\nمع التحية،\nأحمد فوزي",
        },
        {
          type: "write",
          task: "Tâche 3: التعليق على رأي",
          passage: "كتب أحد المعلمين على صفحته: «يجب منع الهواتف المحمولة في المدارس منعا تاما.»",
          prompt: "اكتب تعليقا على هذا الرأي (50–100 كلمة) تذكر فيه حجة معه وحجة ضده، ثم رأيك الشخصي.",
          minWords: 50,
          maxWords: 100,
          minutes: 20,
          checklist: [
            "Satu argumen yang mendukung dan satu yang menentang.",
            "Pendapat pribadi yang jelas (في رأيي، أرى أن).",
            "Penghubung: ومن ناحية أخرى، لكن، لذلك.",
            "Panjang 50 sampai 100 kata.",
          ],
          model:
            "أفهم لماذا يطالب بعض الناس بمنع الهواتف في المدارس، فالطلاب يقضون وقتا طويلا أمام الشاشات، وكثير منهم لا يركزون في الدرس بسبب الرسائل والألعاب. ومن ناحية أخرى، يحتاج الطلاب أحيانا إلى الهاتف للتواصل مع أسرهم أو للبحث عن معلومة. في رأيي، المنع التام ليس حلا جيدا. الأفضل أن يضع الطلاب هواتفهم في صندوق خاص أثناء الحصص، وأن يستخدموها في الاستراحة أو عندما يطلب المعلم ذلك.",
        },
      ],
    },
    {
      id: "kalam",
      section: "Production orale",
      title: "Berbicara (التعبير الشفهي)",
      instructions: SPEAK_INSTR,
      minutes: 10,
      questions: [
        {
          type: "speak",
          task: "Tâche 2: لعب الأدوار",
          prompt:
            "أنت في وكالة سفر وتريد أن تحجز رحلة لأسرتك إلى المغرب لمدة أسبوع. اسأل الموظف عن الرحلات المتاحة وأسعارها وما يشمله السعر (الفندق، الوجبات، الجولات)، ثم اختر العرض المناسب وفسر سبب اختيارك.",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Menjelaskan kebutuhan: jumlah orang, waktu, anggaran.",
            "Bertanya tentang harga dan apa saja yang termasuk.",
            "Membandingkan dua tawaran (أرخص من، أفضل من).",
            "Memilih satu tawaran dengan alasan.",
          ],
          model:
            "صباح الخير. أريد أن أحجز رحلة إلى المغرب لأسرتي: نحن أربعة أشخاص، وسنسافر في الأسبوع الأول من العطلة. ما الرحلات المتاحة؟ وهل السعر يشمل الفندق والوجبات؟ إذن العرض الأول أرخص، لكنه لا يشمل الجولات، أما الثاني فيشمل جولة في فاس وأخرى في الصحراء. أفضل العرض الثاني، لأن أولادي يحبون المغامرة، ولأننا لا نعرف المدينة جيدا.",
        },
        {
          type: "speak",
          task: "Tâche 3: حديث متصل",
          prompt: "في رأيك، ما الذي يجعل بلدا ما مكانا مريحا للعيش؟ تحدث عن بلدك وقارنه ببلد آخر تعرفه.",
          prepSeconds: 0,
          speakSeconds: 240,
          checklist: [
            "Menyebut minimal tiga kriteria (keamanan, biaya hidup, transportasi, cuaca, orang-orangnya).",
            "Membandingkan dua negara dengan ism tafdhil (أكثر، أقل، أفضل).",
            "Memberi contoh dari pengalaman pribadi.",
            "Penutup yang merangkum pendapat.",
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- B2 */

const B2_L1 =
  "أعلنت وزارة الزراعة اليوم عن خطة جديدة لتقليل استهلاك المياه في الري بنسبة ثلاثين في المئة خلال خمس سنوات. وتعتمد الخطة على تشجيع المزارعين على استخدام الري بالتنقيط بدلا من الري بالغمر، مع تقديم قروض ميسرة لشراء المعدات اللازمة. وقال وزير الزراعة في مؤتمر صحفي إن القطاع الزراعي يستهلك أكثر من ثلثي المياه العذبة في البلاد، وإن الاستمرار على هذا النحو لم يعد ممكنا. ورحب اتحاد المزارعين بالخطة، لكنه طالب بأن تشمل القروض صغار المزارعين الذين لا يملكون ضمانات كافية. ومن المتوقع أن تبدأ المرحلة الأولى من الخطة في المحافظات الجنوبية مطلع العام المقبل.";
const B2_L2 =
  "المذيعة: معنا اليوم الدكتور كريم منصور، أستاذ علم الاجتماع. دكتور، يقال إن الشباب العرب يقرؤون أقل من الأجيال السابقة، فهل هذا صحيح؟ الضيف: أعتقد أن السؤال نفسه غير دقيق. الشباب اليوم يقرؤون كثيرا، لكنهم يقرؤون على الشاشات نصوصا قصيرة ومتفرقة. المشكلة ليست في كمية القراءة بل في نوعها، فالقراءة العميقة التي تحتاج إلى تركيز طويل أصبحت نادرة. المذيعة: وما الحل في رأيك؟ الضيف: لا أؤمن بمنع الشاشات، بل بتعليم الأطفال منذ الصغر كيف يقرؤون نصا طويلا ويناقشونه، وهذا دور المدرسة قبل الأسرة.";
const B2_L3 =
  "كشفت دراسة أجرتها إحدى الجامعات المحلية على ألفي موظف أن الموظفين الذين يأخذون استراحة قصيرة كل ساعتين يكونون أكثر تركيزا في نهاية اليوم من زملائهم الذين يعملون دون توقف. وأوضح الباحثون أن الاستراحة لا تكون مفيدة إلا إذا ابتعد الموظف فيها عن الشاشة، أما تصفح الهاتف أثناء الاستراحة فلا يحقق الفائدة نفسها. وأشارت الدراسة أيضا إلى أن المشي خمس دقائق أفضل من الجلوس. ويوصي الباحثون الشركات بتشجيع هذه العادة بدلا من اعتبارها مضيعة للوقت.";
const B2_R1 =
  "المدن الذكية: هل هي للجميع؟\nتتسابق مدن عربية كثيرة اليوم لتصبح «مدنا ذكية» تستخدم أجهزة الاستشعار والبيانات لتنظيم المرور وترشيد استهلاك الطاقة وتقديم الخدمات الحكومية عبر الإنترنت. ولا شك في أن هذه التقنيات توفر وقتا وجهدا كبيرين، فقد أصبح بإمكان المواطن أن يجدد رخصة القيادة أو يدفع فاتورة الكهرباء دون أن يغادر بيته.\nغير أن عددا من الباحثين يحذرون من أن التحول الرقمي السريع قد يوسع الفجوة بين فئات المجتمع. فكبار السن وسكان الأحياء الفقيرة التي تضعف فيها خدمة الإنترنت قد يجدون أنفسهم عاجزين عن الوصول إلى خدمات كانت متاحة لهم من قبل في مكاتب حكومية أغلقت أبوابها. ويضيف هؤلاء الباحثون أن جمع البيانات بكميات ضخمة يطرح أسئلة جدية حول الخصوصية: من يملك هذه البيانات؟ ومن يحق له استخدامها؟\nولا يدعو المنتقدون إلى التخلي عن المشاريع الذكية، بل إلى أن ترافقها سياسات واضحة: الإبقاء على بديل غير رقمي لكل خدمة أساسية، وتدريب الفئات الأقل خبرة، ووضع قوانين صارمة لحماية البيانات الشخصية.";
const B2_R2 =
  "رسالة إلى المحرر\nقرأت في عددكم الماضي مقالا يدعو إلى تدريس العلوم في الجامعات العربية باللغة الإنجليزية وحدها، بحجة أنها لغة البحث العلمي في العالم. ولا أنكر أهمية الإنجليزية، فأنا طبيب درست بها وأقرأ بها أغلب المراجع. لكني لاحظت خلال عملي أن كثيرا من الطلاب يحفظون المصطلحات دون أن يفهموا المفاهيم التي وراءها، وأنهم يجدون صعوبة في شرح حالة المريض لأسرته بلغة بسيطة. لذلك أرى أن الحل ليس في الاختيار بين اللغتين، بل في تعليم الطالب المادة بلغته الأم أولا، ثم تمكينه من مصطلحاتها الإنجليزية. فاللغة التي نفهم بها هي اللغة التي نبدع بها.\nد. عادل الخطيب";
const B2_R3 =
  "إعلان من إدارة المكتبة الوطنية\nتعلن إدارة المكتبة أن قاعة المخطوطات ستغلق أمام الجمهور طوال شهر كامل لأعمال الصيانة وتحسين أنظمة الحفظ. ويمكن للباحثين خلال هذه الفترة الاطلاع على النسخ الرقمية للمخطوطات من خلال موقع المكتبة، بعد التسجيل ببطاقة الباحث. أما من يحتاج إلى الاطلاع على مخطوط أصلي لأغراض بحثية عاجلة، فعليه أن يقدم طلبا مكتوبا إلى قسم المخطوطات قبل أسبوع على الأقل، مرفقا برسالة من الجهة التي ينتمي إليها.";

export const cimaB2: Exam = {
  id: "cima-b2",
  lang: "arab",
  name: "CIMA B2",
  fullName: FULL_NAME,
  org: ORG,
  level: "B2 (CEFR), dinilai dalam satu ujian CIMA untuk A1–C2",
  about:
    "CIMA (سمة) adalah sertifikat kemahiran bahasa Arab fusha modern dari Institut du monde arabe di Paris. Level B2 disebut Avancé oleh IMA: kamu bisa mengikuti berita, wawancara, artikel, dan surat pembaca tentang isu sosial, menangkap sikap penulis, serta berargumen secara tertulis dan lisan.",
  format: FORMAT,
  scoring: SCORING,
  tips: [
    ...TIPS_COMMON,
    "Di B2, banyak soal menanyakan sikap atau posisi (موقف، رأي). Perhatikan penanda pertentangan seperti لكن، غير أن، بل، أما...فـ: pendapat penulis biasanya muncul setelahnya.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "istima",
      section: "Compréhension orale",
      title: "Menyimak (فهم المسموع)",
      instructions: LISTEN_INSTR,
      minutes: 12,
      questions: [
        mc({
          task: "فهم المسموع: نشرة أخبار",
          audio: B2_L1,
          prompt: "ما الهدف الرئيسي من الخطة؟",
          opts: ["تقليل استهلاك المياه في الري", "زيادة المساحات الزراعية", "رفع أسعار المنتجات الزراعية"],
        }),
        mc({
          task: "فهم المسموع: نشرة أخبار",
          audio: B2_L1,
          prompt: "لماذا قال الوزير إن الاستمرار على هذا النحو لم يعد ممكنا؟",
          opts: [
            "لأن الزراعة تستهلك أكثر من ثلثي المياه العذبة في البلاد",
            "لأن المزارعين لا يملكون معدات حديثة",
            "لأن القروض أصبحت مكلفة",
          ],
        }),
        mc({
          task: "فهم المسموع: نشرة أخبار",
          audio: B2_L1,
          prompt: "ما موقف اتحاد المزارعين من الخطة؟",
          opts: [
            "رحب بها وطالب بأن تشمل القروض صغار المزارعين",
            "رفضها لأنها مكلفة",
            "طالب بتأجيلها إلى ما بعد العام المقبل",
          ],
        }),
        mc({
          task: "فهم المسموع: مقابلة",
          audio: B2_L2,
          prompt: "ما رأي الضيف في القول بأن الشباب يقرؤون أقل؟",
          opts: [
            "يراه غير دقيق، لأن المشكلة في نوع القراءة لا في كميتها",
            "يوافق عليه تماما",
            "يرى أن الشباب لا يقرؤون على الشاشات",
          ],
        }),
        mc({
          task: "فهم المسموع: مقابلة",
          audio: B2_L2,
          prompt: "على من يقع الدور الأول في الحل حسب الضيف؟",
          opts: ["على المدرسة", "على الأسرة", "على شركات التكنولوجيا"],
        }),
        mc({
          task: "فهم المسموع: تقرير",
          audio: B2_L3,
          prompt: "حسب الدراسة، متى تكون الاستراحة مفيدة؟",
          opts: ["عندما يبتعد الموظف فيها عن الشاشة", "عندما يتصفح الموظف هاتفه", "عندما تكون أطول من ساعة"],
        }),
        mc({
          task: "فهم المسموع: تقرير",
          audio: B2_L3,
          prompt: "بماذا يوصي الباحثون الشركات؟",
          opts: ["بتشجيع الاستراحات القصيرة", "بتقليل ساعات العمل إلى النصف", "بمنع الهواتف في المكاتب"],
        }),
        mc({
          task: "فهم المسموع: حوار في العمل",
          audio:
            "الرجل: هل قرأت تقرير المشروع الذي أرسلته إليك أمس؟ المرأة: قرأته، والأرقام ممتازة. لكن ألا ترى أن الجزء الخاص بالميزانية يحتاج إلى مزيد من التفصيل قبل أن نعرضه على المدير؟ الرجل: معك حق، سأعيد كتابته الليلة.",
          prompt: "ماذا سيفعل الرجل؟",
          opts: ["سيعيد كتابة الجزء الخاص بالميزانية", "سيعرض التقرير على المدير الليلة", "سيغير الأرقام في التقرير"],
        }),
      ],
    },
    {
      id: "qiraa",
      section: "Compréhension écrite",
      title: "Membaca (فهم المقروء)",
      instructions: READ_INSTR,
      minutes: 18,
      questions: [
        mc({
          task: "فهم المقروء: مقال",
          passage: B2_R1,
          prompt: "ما الفكرة الرئيسية للنص؟",
          opts: [
            "للمدن الذكية فوائد واضحة، لكنها تحتاج إلى سياسات تحمي الفئات الضعيفة والخصوصية",
            "يجب التخلي عن مشاريع المدن الذكية لأنها خطيرة",
            "المدن الذكية تحل مشكلات المرور فقط",
          ],
        }),
        mc({
          task: "فهم المقروء: مقال",
          passage: B2_R1,
          prompt: "لماذا قد يعجز بعض سكان الأحياء الفقيرة عن الوصول إلى الخدمات؟",
          opts: [
            "لضعف خدمة الإنترنت في أحيائهم وإغلاق المكاتب الحكومية",
            "لأنهم لا يملكون رخص قيادة",
            "لأن الخدمات الرقمية أغلى من الخدمات التقليدية",
          ],
        }),
        mc({
          task: "فهم المقروء: مقال",
          passage: B2_R1,
          prompt: "ما المقصود بعبارة «تتسابق مدن عربية كثيرة»؟",
          opts: ["تحاول كل مدينة أن تسبق غيرها إلى هذا التحول", "تنظم المدن سباقات رياضية", "ترفض المدن التحول الرقمي"],
        }),
        mc({
          task: "فهم المقروء: مقال",
          passage: B2_R1,
          prompt: "أي مما يلي من اقتراحات المنتقدين؟",
          opts: ["الإبقاء على بديل غير رقمي لكل خدمة أساسية", "إغلاق المكاتب الحكومية كلها", "إيقاف جمع البيانات نهائيا"],
        }),
        mc({
          task: "فهم المقروء: رسالة إلى المحرر",
          passage: B2_R2,
          prompt: "ما موقف الكاتب من المقال الذي قرأه؟",
          opts: ["يخالفه جزئيا ويقترح الجمع بين اللغتين", "يوافق عليه تماما", "يرفض تعلم الإنجليزية"],
        }),
        mc({
          task: "فهم المقروء: رسالة إلى المحرر",
          passage: B2_R2,
          prompt: "ما المشكلة التي لاحظها الكاتب عند الطلاب؟",
          opts: ["يحفظون المصطلحات دون أن يفهموا المفاهيم", "لا يعرفون المصطلحات الإنجليزية", "لا يقرؤون المراجع العلمية"],
        }),
        mc({
          task: "فهم المقروء: رسالة إلى المحرر",
          passage: B2_R2,
          prompt: "ماذا تعني الجملة الأخيرة في الرسالة؟",
          opts: ["الفهم العميق باللغة الأم شرط للإبداع", "يجب أن يتعلم الجميع لغات كثيرة", "الإبداع ممكن دون فهم"],
        }),
        mc({
          task: "فهم المقروء: إعلان رسمي",
          passage: B2_R3,
          prompt: "كيف يمكن للباحثين الاطلاع على المخطوطات خلال فترة الإغلاق؟",
          opts: [
            "من خلال النسخ الرقمية على موقع المكتبة بعد التسجيل",
            "بزيارة القاعة في المساء",
            "بشراء نسخ مطبوعة من المكتبة",
          ],
        }),
        mc({
          task: "فهم المقروء: إعلان رسمي",
          passage: B2_R3,
          prompt: "ما الشرط للاطلاع على مخطوط أصلي؟",
          opts: [
            "تقديم طلب مكتوب قبل أسبوع على الأقل مع رسالة من الجهة التي ينتمي إليها الباحث",
            "دفع رسوم إضافية",
            "الحضور إلى قاعة المخطوطات دون موعد",
          ],
        }),
      ],
    },
    {
      id: "tarakib",
      section: "Struktur",
      title: "Struktur dan kosakata (التراكيب)",
      instructions: STRUCT_INSTR,
      minutes: 5,
      questions: [
        mc({
          task: "التراكيب: المفعول المطلق",
          prompt: "اجتهد الطالبُ ______ كبيرًا.",
          opts: ["اجتهادًا", "اجتهادٌ", "اجتهادٍ", "مجتهدًا"],
          explain:
            "Maf'ul muthlaq adalah mashdar dari fi'il yang sama, manshub, untuk menguatkan atau menyifati perbuatan: اجتهد اجتهادًا كبيرًا (bersungguh-sungguh dengan kesungguhan besar).",
        }),
        mc({
          task: "التراكيب: الحال",
          prompt: "رجع اللاعبون إلى بلدهم ______.",
          opts: ["فائزين", "فائزون", "فائزٌ"],
          explain:
            "Kata yang menerangkan keadaan pelaku saat perbuatan terjadi adalah hal dan selalu manshub. Untuk jamak mudzakkar salim, tanda nashabnya ya': فائزين.",
        }),
        mc({
          task: "التراكيب: العدد",
          prompt: "قرأتُ ثلاثَ ______ في العطلة.",
          opts: ["رواياتٍ", "رواياتٌ", "روايةً", "روايةٍ"],
          explain:
            "Setelah bilangan 3 sampai 10, tamyiz berbentuk jamak dan majrur: ثلاث رواياتٍ. Bilangannya berlawanan gender dengan bentuk tunggal (رواية muannats → ثلاث tanpa ta').",
        }),
        mc({
          task: "التراكيب: الممنوع من الصرف",
          prompt: "زرتُ ______ الشهرَ الماضي.",
          opts: ["مكةَ", "مكةً", "مكةٍ"],
          explain:
            "مكة adalah nama tempat yang muannats, jadi termasuk mamnu' min al-sharf: tidak menerima tanwin. Sebagai maf'ul bih, ia manshub dengan fathah tanpa tanwin: مكةَ.",
        }),
        mc({
          task: "التراكيب: المبني للمجهول",
          prompt: "______ هذا المسجدُ في القرن الماضي.",
          opts: ["بُنِيَ", "بَنَى", "بُنِيَتْ"],
          explain:
            "Masjid tidak membangun dirinya sendiri, jadi dipakai fi'il majhul: huruf pertama dhammah dan huruf sebelum akhir kasrah (بُنِيَ). Naibul fa'il المسجدُ mudzakkar, jadi tanpa ta' ta'nits.",
        }),
      ],
    },
    {
      id: "kitaba",
      section: "Production écrite",
      title: "Menulis (التعبير الكتابي)",
      instructions: WRITE_INSTR,
      minutes: 40,
      questions: [
        {
          type: "write",
          task: "Tâche 1: نص سردي من صورتين",
          prompt:
            "الصورة الأولى: رجل يركض تحت المطر نحو محطة الحافلات، والحافلة تبتعد. الصورة الثانية: الرجل نفسه يجلس في مقهى ويتحدث مبتسما مع امرأة بجانبها مظلة.\nاكتب قصة تربط بين الصورتين (40–60 كلمة).",
          minWords: 40,
          maxWords: 60,
          minutes: 15,
          checklist: [
            "Ada alur yang menghubungkan kedua gambar, termasuk perubahan suasana.",
            "Variasi penghubung waktu dan sebab: قبل أن، حتى، فـ، وهناك.",
            "Memakai hal atau kata sifat untuk menggambarkan perasaan tokoh.",
            "Panjang 40 sampai 60 kata.",
          ],
          model:
            "كان سامي متأخرا كعادته، فركض تحت المطر الغزير نحو المحطة، لكن الحافلة انطلقت قبل أن يصل إليها بثوان. وقف مبتلا وغاضبا، حتى اقتربت منه امرأة تحمل مظلة واقترحت أن ينتظرا الحافلة القادمة في المقهى المجاور. وهناك اكتشفا أنهما من الحي نفسه، وأن تأخره ذلك الصباح لم يكن سيئا كما ظن.",
        },
        {
          type: "write",
          task: "Tâche 3: التعليق على منشور",
          passage: "نشر أحد المؤثرين على وسائل التواصل: «الشهادة الجامعية لم تعد ضرورية؛ فكل المهارات يمكن تعلمها من الإنترنت مجانا.»",
          prompt: "اكتب تعليقا (50–100 كلمة) تناقش فيه هذا الرأي بحجج مؤيدة ومعارضة، ثم تبين موقفك.",
          minWords: 50,
          maxWords: 100,
          minutes: 25,
          checklist: [
            "Mengakui sisi benar pendapat itu sebelum membantah.",
            "Minimal satu argumen pro dan satu kontra dengan contoh.",
            "Sikap pribadi yang jelas di akhir.",
            "Penghubung argumentatif: لا شك في أن، غير أن، ثم إن، لذلك.",
          ],
          model:
            "لا شك في أن الإنترنت فتح أبواب التعلم أمام الجميع، وأن بعض المهن، كالبرمجة والتصميم، يمكن إتقانها عن طريق الدورات المجانية. غير أن هذا الرأي يتجاهل أن الجامعة لا تقدم معلومات فقط، بل تعلم التفكير المنهجي والبحث والعمل ضمن فريق. ثم إن مهنا كثيرة، كالطب والهندسة، لا يمكن ممارستها دون شهادة معترف بها. لذلك أرى أن الإنترنت مكمل للجامعة لا بديل عنها، وأن الذكي هو من يستفيد منهما معا.",
        },
      ],
    },
    {
      id: "kalam",
      section: "Production orale",
      title: "Berbicara (التعبير الشفهي)",
      instructions: SPEAK_INSTR,
      minutes: 10,
      questions: [
        {
          type: "speak",
          task: "Tâche 2: لعب الأدوار",
          prompt:
            "أنت تستأجر شقة، واكتشفت أن المكيف معطل منذ أسبوعين، وأن صاحب الشقة لم يرد على رسائلك. اتصل به، واشرح المشكلة، واطلب حلا سريعا، وتفاوض معه إذا اقترح حلا لا يناسبك.",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Membuka dengan sopan lalu menjelaskan masalah dengan rinci.",
            "Menyampaikan keluhan dengan tegas tetapi tidak kasar.",
            "Menolak usul yang kurang cocok dan menawarkan jalan tengah.",
            "Menutup dengan kesepakatan yang jelas (siapa, kapan).",
          ],
          model:
            "مساء الخير يا أستاذ ماجد، أنا رضا، المستأجر في الطابق الثالث. أتصل بك بخصوص المكيف، فهو معطل منذ أسبوعين، وقد أرسلت إليك ثلاث رسائل دون رد. الحر شديد، ولا أستطيع النوم أو العمل في البيت. أفهم أنك مشغول، لكن الانتظار حتى الشهر القادم غير ممكن. ما رأيك أن أستدعي أنا الفني غدا وأخصم التكلفة من الإيجار؟ فإذا وافقت، سأرسل إليك الفاتورة اليوم.",
        },
        {
          type: "speak",
          task: "Tâche 3: حديث متصل",
          prompt: "«العيش في مدينة كبيرة أفضل من العيش في مدينة صغيرة.» ناقش هذا الرأي، واذكر الإيجابيات والسلبيات، ثم قدم رأيك مع أمثلة.",
          prepSeconds: 0,
          speakSeconds: 240,
          checklist: [
            "Pengantar yang menyebut topik dan arah pembahasan.",
            "Kelebihan dan kekurangan kota besar serta kota kecil.",
            "Contoh konkret (misalnya Jakarta dan kota asalmu).",
            "Kesimpulan dengan pendapat pribadi.",
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- C1 */

const C1_L1 =
  "أيها الطلاب، موضوع محاضرتنا اليوم هو ما يسميه علماء اللغة «الازدواجية اللغوية»، أي وجود مستويين للغة في مجتمع واحد: مستوى فصيح يستخدم في الكتابة والمواقف الرسمية، ومستوى عامي يستخدم في الحياة اليومية. وكثيرا ما ينظر إلى هذه الظاهرة على أنها خاصة بالعربية، والحقيقة أنها موجودة في لغات أخرى بدرجات متفاوتة. لكن ما يميز الحالة العربية هو اتساع المسافة بين المستويين، إذ يتعلم الطفل الفصحى في المدرسة كأنها لغة ثانية تقريبا. وقد اختلف الباحثون في تقييم هذا الوضع: فبعضهم يراه عائقا أمام التعليم لأنه يضاعف الجهد المطلوب من المتعلم، وبعضهم يراه مصدر ثراء يتيح للمتكلم أن ينتقل بين المستويين بحسب المقام. وما أريد أن ألفت انتباهكم إليه هو أن الحدود بين المستويين ليست ثابتة، فقد أفرزت وسائل الإعلام الحديثة ما يسمى «اللغة الوسطى» التي تجمع بين خصائص الفصحى والعامية. وفي المحاضرة القادمة سنحلل نماذج من هذه اللغة الوسطى في البرامج الحوارية.";
const C1_L2 =
  "مقدم البرنامج: ننتقل إلى قضية السياحة الجماعية في المدن التاريخية. السيدة هالة، أنت تديرين جمعية لحماية التراث في مدينة قديمة، فما الذي يقلقكم تحديدا؟ هالة: ما يقلقنا ليس عدد السياح في حد ذاته، بل تحول الأحياء القديمة إلى ما يشبه المتاحف المفتوحة؛ فالسكان الأصليون يغادرونها لأن الإيجارات ارتفعت، والمحلات الحرفية تتحول إلى متاجر للتذكارات المستوردة. مقدم البرنامج: السيد فريد، أنت مستثمر في قطاع الفنادق، فهل تشاطرها هذا القلق؟ فريد: أتفهمه، لكن لا ينبغي أن ننسى أن السياحة توفر آلاف فرص العمل، وأن كثيرا من المباني الأثرية رممت بفضل عائداتها. المطلوب في رأيي ليس الحد من السياحة، بل توزيعها على مواسم ومناطق أخرى، وفرض رسوم رمزية تخصص لصيانة الأحياء القديمة. هالة: هذا اقتراح أقبله، بشرط أن تشارك الجمعيات المحلية في إدارة تلك الرسوم.";
const C1_L3 =
  "يرى عدد من الاقتصاديين أن ارتفاع نسبة البطالة بين خريجي الجامعات في المنطقة لا يعود إلى قلة الوظائف فحسب، بل إلى الفجوة بين ما تدرسه الجامعات وما يطلبه سوق العمل. ويستشهد هؤلاء بأن قطاعات كاملة، كالطاقة المتجددة والصناعات الرقمية، تشكو من نقص في الكفاءات، في حين يتخرج آلاف الطلاب سنويا في تخصصات لا يكاد يحتاج إليها أحد. غير أن آخرين يحذرون من اختزال الجامعة في وظيفة تأهيل اليد العاملة، مؤكدين أن مهمتها الأولى تكوين عقول قادرة على التكيف مع مهن لم تظهر بعد. ولعل الحل يكمن في المزاوجة بين المقاربتين، عبر برامج تدريب ميداني تدمج في المناهج دون أن تحل محل التكوين النظري.";
const C1_R1 =
  "افتتاحية: في مديح البطء\nنعيش في زمن يقاس فيه النجاح بالسرعة: سرعة الإنجاز، وسرعة الرد، وسرعة الانتقال من خبر إلى آخر. وقد صار التمهل في نظر كثيرين ترفا لا يقدر عليه إلا من لا عمل له، أو علامة على الكسل وقلة الطموح. غير أن هذا التصور يغفل حقيقة بسيطة، وهي أن أعمق ما أنجزه الإنسان، من الأعمال الأدبية الكبرى إلى الاكتشافات العلمية، لم يولد في عجلة، بل نضج على مهل.\nوليس المقصود هنا الدعوة إلى التكاسل أو رفض ما أتاحته التقنية من تيسير، فذلك موقف لا يخلو من رومانسية ساذجة. وإنما المقصود أن نستعيد القدرة على التمييز بين ما يستحق السرعة وما يحتاج إلى الأناة. فالرد على رسالة عادية يمكن أن يكون فوريا، أما قرار يمس حياة الناس، أو نص يراد له أن يبقى، فلا يصح أن يخضع لمنطق الاستعجال نفسه.\nولعل أخطر ما في ثقافة السرعة أنها تتسلل إلى طريقة تفكيرنا، فنطلب من كل قضية معقدة جوابا جاهزا في سطرين، ونضيق ذرعا بكل من يقول «الأمر أعقد من ذلك». وهذا بالضبط ما يحتاج إليه النقاش العام اليوم: من يملك شجاعة أن يقول إن الأمر أعقد من ذلك.";
const C1_R2 =
  "لم يكن جدي يتحدث كثيرا عن السنوات التي قضاها في الغربة. كان إذا سألناه عنها ابتسم ابتسامة قصيرة، ثم حول الحديث إلى الطقس أو إلى أسعار الزيتون. وحين توفي، وجدنا في درج مكتبه علبة من الصفيح فيها رسائل مربوطة بخيط رفيع، كتبها إلى جدتي ولم يرسلها قط. قرأتها أمي في صمت، ثم أعادتها إلى العلبة وقالت: «بعض الكلام يكتب كي لا يقال». يومها فقط فهمت أن صمته لم يكن نسيانا، بل كان طريقته في الحفاظ على ما لا يحتمل اللمس.";
const C1_R3 =
  "يذهب كثير من دارسي التراث إلى أن حركة الترجمة في بغداد العباسية لم تكن مجرد نقل للعلوم اليونانية والفارسية والهندية إلى العربية، بل كانت عملية تمثل وإعادة إنتاج. فالمترجمون لم يكتفوا بنقل النصوص، وإنما شرحوها وعلقوا عليها وصححوا ما رأوه خطأ فيها، ثم جاء بعدهم علماء بنوا على تلك الترجمات معارف جديدة لم تكن في أصولها. ومن ثم فإن وصف الحضارة العربية الإسلامية في تلك المرحلة بأنها «جسر» نقل علوم القدماء إلى أوروبا وصف قاصر، لأنه يختزل دورها في الوساطة ويغفل إسهامها الأصيل.";

export const cimaC1: Exam = {
  id: "cima-c1",
  lang: "arab",
  name: "CIMA C1",
  fullName: FULL_NAME,
  org: ORG,
  level: "C1 (CEFR), dinilai dalam satu ujian CIMA untuk A1–C2",
  about:
    "CIMA (سمة) adalah sertifikat kemahiran bahasa Arab fusha modern dari Institut du monde arabe di Paris. Level C1 disebut Autonome oleh IMA: kamu bisa mengikuti kuliah dan diskusi panjang, memahami editorial, esai, dan prosa sastra beserta maknanya yang tersirat, serta menulis dan berbicara dengan argumen yang tersusun rapi.",
  format: FORMAT,
  scoring: SCORING,
  tips: [
    ...TIPS_COMMON,
    "Di C1, soal sering menanyakan makna tersirat, ungkapan kiasan (ضاق ذرعا، على مهل), dan perbedaan pendapat antarpembicara. Catat siapa berpendapat apa saat menyimak diskusi.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "istima",
      section: "Compréhension orale",
      title: "Menyimak (فهم المسموع)",
      instructions: LISTEN_INSTR,
      minutes: 14,
      questions: [
        mc({
          task: "فهم المسموع: محاضرة",
          audio: C1_L1,
          prompt: "ما الذي يميز الحالة العربية حسب المحاضر؟",
          opts: [
            "اتساع المسافة بين الفصحى والعامية",
            "أنها اللغة الوحيدة التي توجد فيها هذه الظاهرة",
            "أن العامية لا تستخدم في الحياة اليومية",
          ],
        }),
        mc({
          task: "فهم المسموع: محاضرة",
          audio: C1_L1,
          prompt: "كيف ينظر الفريق الثاني من الباحثين إلى الازدواجية اللغوية؟",
          opts: [
            "مصدر ثراء يسمح بالتنقل بين المستويين بحسب المقام",
            "عائق أمام التعليم يضاعف جهد المتعلم",
            "ظاهرة ستختفي قريبا بفضل وسائل الإعلام",
          ],
        }),
        mc({
          task: "فهم المسموع: محاضرة",
          audio: C1_L1,
          prompt: "ماذا سيفعل الطلاب في المحاضرة القادمة؟",
          opts: [
            "سيحللون نماذج من اللغة الوسطى في البرامج الحوارية",
            "سيقارنون العربية بلغات أخرى",
            "سيدرسون تاريخ اللهجات العامية",
          ],
        }),
        mc({
          task: "فهم المسموع: نقاش",
          audio: C1_L2,
          prompt: "ما الذي يقلق هالة أساسا؟",
          opts: [
            "مغادرة السكان الأصليين للأحياء القديمة وتغير طابعها",
            "قلة عدد السياح في المدينة",
            "ارتفاع أسعار الفنادق على السياح",
          ],
        }),
        mc({
          task: "فهم المسموع: نقاش",
          audio: C1_L2,
          prompt: "ما الحل الذي يقترحه فريد؟",
          opts: [
            "توزيع السياحة على مواسم ومناطق أخرى وفرض رسوم لصيانة الأحياء القديمة",
            "الحد من عدد السياح بقوة القانون",
            "بناء فنادق جديدة داخل الأحياء القديمة",
          ],
        }),
        mc({
          task: "فهم المسموع: نقاش",
          audio: C1_L2,
          prompt: "كيف ردت هالة في النهاية على اقتراح فريد؟",
          opts: [
            "قبلته بشرط مشاركة الجمعيات المحلية في إدارة الرسوم",
            "رفضته رفضا قاطعا",
            "قبلته دون أي شرط",
          ],
        }),
        mc({
          task: "فهم المسموع: تعليق إذاعي",
          audio: C1_L3,
          prompt: "مم يحذر الفريق الثاني؟",
          opts: [
            "من اختزال دور الجامعة في تأهيل اليد العاملة",
            "من التوسع في تخصصات الطاقة المتجددة",
            "من زيادة عدد خريجي الجامعات",
          ],
        }),
        mc({
          task: "فهم المسموع: تعليق إذاعي",
          audio: C1_L3,
          prompt: "ما الحل الذي يقترحه المتحدث في النهاية؟",
          opts: [
            "دمج التدريب الميداني في المناهج مع الإبقاء على التكوين النظري",
            "أن يحل التدريب الميداني محل التكوين النظري كليا",
            "إغلاق التخصصات التي لا يحتاج إليها السوق",
          ],
        }),
      ],
    },
    {
      id: "qiraa",
      section: "Compréhension écrite",
      title: "Membaca (فهم المقروء)",
      instructions: READ_INSTR,
      minutes: 22,
      questions: [
        mc({
          task: "فهم المقروء: افتتاحية",
          passage: C1_R1,
          prompt: "ما الهدف الرئيسي للافتتاحية؟",
          opts: [
            "الدعوة إلى التمييز بين ما يستحق السرعة وما يحتاج إلى التمهل",
            "رفض التقنية الحديثة والعودة إلى الماضي",
            "مدح الإنجاز السريع في العمل",
          ],
        }),
        mc({
          task: "فهم المقروء: افتتاحية",
          passage: C1_R1,
          prompt: "كيف يصف الكاتب موقف رفض التقنية؟",
          opts: ["موقف لا يخلو من رومانسية ساذجة", "موقف شجاع وضروري", "موقف علمي دقيق"],
        }),
        mc({
          task: "فهم المقروء: افتتاحية",
          passage: C1_R1,
          prompt: "ما معنى «نضيق ذرعا» في النص؟",
          opts: ["نضجر ولا نحتمل", "نفرح ونرحب", "نتعلم ونستفيد"],
        }),
        mc({
          task: "فهم المقروء: افتتاحية",
          passage: C1_R1,
          prompt: "ما الذي يعده الكاتب أخطر ما في ثقافة السرعة؟",
          opts: [
            "تسللها إلى طريقة تفكيرنا حتى نطلب أجوبة جاهزة للقضايا المعقدة",
            "أنها تجعل الناس يردون على الرسائل فورا",
            "أنها تقلل عدد الاكتشافات العلمية",
          ],
        }),
        mc({
          task: "فهم المقروء: نص أدبي",
          passage: C1_R2,
          prompt: "كيف كان الجد يتعامل مع أسئلة أحفاده عن الغربة؟",
          opts: ["كان يتجنب الحديث عنها ويغير الموضوع", "كان يحكي عنها بالتفصيل", "كان يغضب ويرفض الإجابة"],
        }),
        mc({
          task: "فهم المقروء: نص أدبي",
          passage: C1_R2,
          prompt: "ماذا وجدت الأسرة بعد وفاة الجد؟",
          opts: ["رسائل كتبها إلى الجدة ولم يرسلها", "رسائل أرسلتها الجدة إليه", "دفترا يسجل فيه أسعار الزيتون"],
        }),
        mc({
          task: "فهم المقروء: نص أدبي",
          passage: C1_R2,
          prompt: "ماذا فهم الراوي في النهاية؟",
          opts: [
            "أن صمت جده كان وسيلة لحماية مشاعر عميقة",
            "أن جده نسي سنوات الغربة",
            "أن جده لم يكن يحب جدته",
          ],
        }),
        mc({
          task: "فهم المقروء: نص فكري",
          passage: C1_R3,
          prompt: "ما الذي ينتقده الكاتب؟",
          opts: [
            "وصف تلك الحضارة بأنها مجرد جسر بين القدماء وأوروبا",
            "ترجمة العلوم اليونانية إلى العربية",
            "تعليق المترجمين على النصوص وتصحيحها",
          ],
        }),
        mc({
          task: "فهم المقروء: نص فكري",
          passage: C1_R3,
          prompt: "علام تدل عبارة «عملية تمثل وإعادة إنتاج»؟",
          opts: [
            "أن المترجمين والعلماء استوعبوا العلوم وأضافوا إليها",
            "أن الترجمة كانت حرفية دقيقة لا تغيير فيها",
            "أن العرب لم يترجموا إلا من اليونانية",
          ],
        }),
      ],
    },
    {
      id: "tarakib",
      section: "Struktur",
      title: "Struktur dan kosakata (التراكيب)",
      instructions: STRUCT_INSTR,
      minutes: 6,
      questions: [
        mc({
          task: "التراكيب: كان وأخواتها",
          prompt: "ما زال الباحثون ______ في أسباب هذه الظاهرة.",
          opts: ["مختلفين", "مختلفون", "مختلفٍ"],
          explain:
            "ما زال termasuk saudara كان: isimnya marfu' (الباحثون) dan khabarnya manshub. Khabar berupa jamak mudzakkar salim dinashabkan dengan ya': مختلفين.",
        }),
        mc({
          task: "التراكيب: إن وأخواتها",
          prompt: "إنَّ في هذا الكتابِ ______ كثيرةً.",
          opts: ["فوائدَ", "فوائدُ", "فوائدٍ", "فوائدًا"],
          explain:
            "في هذا الكتاب adalah khabar yang didahulukan; isim إنَّ yang diakhirkan tetap manshub. فوائد berpola منتهى الجموع (فواعل) sehingga mamnu' min al-sharf: fathah tanpa tanwin, فوائدَ.",
        }),
        mc({
          task: "التراكيب: التعجب",
          prompt: "ما أجملَ ______ في الربيع!",
          opts: ["الحدائقَ", "الحدائقُ", "الحدائقِ"],
          explain:
            "Pola ta'ajjub ما أفعلَ diikuti objek yang dikagumi sebagai maf'ul bih manshub: ما أجملَ الحدائقَ! (alangkah indahnya taman-taman).",
        }),
        mc({
          task: "التراكيب: الاستثناء",
          prompt: "حضر الطلابُ المحاضرةَ إلا ______.",
          opts: ["خالدًا", "خالدٌ", "خالدٍ"],
          explain:
            "Istitsna' dengan إلا dalam kalimat positif yang lengkap (tamm mujab, mustatsna minhu disebut: الطلاب) membuat mustatsna wajib manshub: إلا خالدًا.",
        }),
        gap({
          task: "التراكيب: العدد وأفعل التفضيل",
          prompt: "Pilih bentuk yang tepat sesuai i'rab.",
          text: "حضرَتِ الندوةَ خمسَ عشرةَ [0]، فكان عددُ الحاضرات [1] مما توقعه المنظمون.",
          gaps: [
            ["باحثةً", "باحثةٍ", "باحثاتٍ"],
            ["أكثرَ", "أكثرُ", "أكثرًا"],
          ],
          explain:
            "Setelah bilangan 11 sampai 99, tamyiz berbentuk tunggal dan manshub: خمسَ عشرةَ باحثةً. أكثر adalah khabar كان sehingga manshub; karena berpola أفعل (ism tafdhil), ia mamnu' min al-sharf dan tidak bertanwin: أكثرَ.",
        }),
      ],
    },
    {
      id: "kitaba",
      section: "Production écrite",
      title: "Menulis (التعبير الكتابي)",
      instructions:
        "Tulis dalam bahasa Arab fusha. Harakat tidak wajib. Batas kata di level ini sengaja lebih panjang dari batas resmi CIMA (50–100 kata) sebagai latihan untuk kemampuan C1.",
      minutes: 60,
      questions: [
        {
          type: "write",
          task: "Tâche 2: الرد على رسالة رسمية",
          passage:
            "من: عمادة كلية الآداب\nإلى: طلاب برنامج العربية للناطقين بغيرها\nالموضوع: إعادة تنظيم الحصص المسائية\nنظرا إلى انخفاض عدد المسجلين في الحصص المسائية وارتفاع تكاليف تشغيل المبنى بعد الساعة السادسة، تدرس العمادة إلغاء هذه الحصص ابتداء من الفصل القادم، والاكتفاء بالحصص الصباحية والدروس المسجلة على المنصة الإلكترونية. ونرحب بآرائكم ومقترحاتكم قبل اتخاذ القرار النهائي.",
          prompt:
            "أنت تدرس في الحصص المسائية وتعمل في النهار. اكتب ردا رسميا إلى العمادة تبين فيه أثر هذا القرار عليك وعلى زملائك، وتقترح بديلا واقعيا يراعي مشكلة التكاليف. (تمرين: 120–180 كلمة، وهو أطول من الحد الرسمي في الامتحان: 50–100 كلمة.)",
          minWords: 120,
          maxWords: 180,
          minutes: 30,
          checklist: [
            "Pembuka dan penutup surat resmi (حضرة...المحترم، تحية طيبة وبعد، وتفضلوا بقبول فائق الاحترام).",
            "Menjelaskan dampak keputusan dengan alasan yang konkret.",
            "Menunjukkan pemahaman atas masalah biaya sebelum mengusulkan alternatif.",
            "Usul alternatif yang realistis dan terukur.",
            "Register formal yang konsisten tanpa ungkapan dialek.",
          ],
          model:
            "حضرة عميد كلية الآداب المحترم،\nتحية طيبة وبعد،\nفقد اطلعت على رسالتكم بشأن إعادة تنظيم الحصص المسائية، وأشكركم على إتاحة الفرصة لإبداء الرأي قبل اتخاذ القرار. أنا موظف أعمل من الثامنة صباحا حتى الخامسة مساء، وكذلك أغلب زملائي في الحصص المسائية، ولذلك فإن إلغاءها يعني عمليا حرماننا من مواصلة الدراسة. أما الدروس المسجلة فهي مفيدة للمراجعة، لكنها لا تغني عن التفاعل المباشر مع الأستاذ، ولا سيما في مهارتي المحادثة والكتابة.\nوإنني أتفهم مشكلة التكاليف، ولذلك أقترح دمج المجموعات المسائية الصغيرة في مجموعة واحدة، وتقليل الحصص الحضورية إلى ثلاثة أيام في الأسبوع بدلا من خمسة، مع تقديم يومين عبر الإنترنت بالبث المباشر. وبهذا تنخفض تكاليف تشغيل المبنى دون أن يفقد الطلاب العاملون حقهم في التعلم. وقد أبدى عدد من زملائي استعدادهم للمساعدة في تنظيم ذلك إذا وافقتم على الاقتراح.\nوتفضلوا بقبول فائق الاحترام،\nمحمد رزقي",
        },
        {
          type: "write",
          task: "Tâche 3: التعليق على رأي",
          passage: "«سيجعل الذكاء الاصطناعي تعلم اللغات الأجنبية بلا فائدة.»",
          prompt:
            "علق على هذا الرأي: اعرض حجج المؤيدين والمعارضين، ثم بين موقفك معللا. (تمرين: 150–200 كلمة، وهو أطول من الحد الرسمي في الامتحان: 50–100 كلمة.)",
          minWords: 150,
          maxWords: 200,
          minutes: 30,
          checklist: [
            "Pengantar yang menempatkan pendapat itu dalam konteksnya.",
            "Argumen pendukung disajikan secara adil sebelum dibantah.",
            "Minimal dua argumen bantahan yang berbeda jenis (budaya, sosial, kognitif).",
            "Sikap pribadi yang bernuansa, bukan sekadar setuju atau tidak.",
            "Penghubung tingkat lanjut: غير أن، ثم إن، يضاف إلى ذلك، ومن ثم.",
          ],
          model:
            "يتردد هذا الرأي كثيرا اليوم مع تطور أدوات الترجمة الآلية التي أصبحت تنقل النصوص، بل المحادثات الشفهية، بدقة لافتة وفي لحظات. ويحتج أنصاره بأن تعلم لغة أجنبية يستغرق سنوات من الجهد، في حين يكفي الهاتف اليوم لقراءة لافتة أو حجز فندق أو فهم مقال، ويرون أن هذا الجهد يمكن أن يصرف في مجالات أخرى أنفع.\nغير أن هذه الحجة تختزل اللغة في وظيفة نقل المعلومات، وتتجاهل أبعادها الأخرى. فمن يتعلم لغة يتعلم معها طريقة في رؤية العالم، ويستطيع أن يلتقط النكتة والإيحاء والإشارة الثقافية التي كثيرا ما تضيع في الترجمة. ثم إن الثقة بين الناس، في العمل كما في الصداقة، تبنى بالكلام المباشر لا بوسيط آلي مهما بلغت دقته. يضاف إلى ذلك أن تعلم لغة جديدة تمرين للعقل على الصبر والانتباه، وهو تمرين لا تقدمه أي آلة نيابة عنا.\nومن ثم أرى أن الذكاء الاصطناعي لن يلغي الحاجة إلى تعلم اللغات، بل سيغير دوافعه: سيقل عدد من يتعلمونها لقضاء حاجات عابرة، ويبقى من يتعلمها رغبة في الفهم العميق والتواصل الحقيقي. وهؤلاء سيجدون في الأدوات الذكية معينا لهم لا بديلا عنهم.",
        },
      ],
    },
    {
      id: "kalam",
      section: "Production orale",
      title: "Berbicara (التعبير الشفهي)",
      instructions: SPEAK_INSTR,
      minutes: 10,
      questions: [
        {
          type: "speak",
          task: "Tâche 2: لعب الأدوار",
          prompt:
            "أنت ممثل طلاب برنامج اللغة العربية، وقد قررت مديرة البرنامج رفع الرسوم الدراسية بنسبة كبيرة ابتداء من الفصل القادم. التق بها، وعبر عن موقف الطلاب، واستفسر عن أسباب القرار، وتفاوض معها للوصول إلى حل وسط (مثل التقسيط أو منح للطلاب المتفوقين).",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Membuka dengan sopan dan menyatakan kapasitasmu sebagai wakil mahasiswa.",
            "Menanyakan alasan keputusan sebelum membantah.",
            "Mengajukan minimal dua usul kompromi yang konkret.",
            "Bahasa diplomatis: لعلنا نستطيع، ألا ترين أن، نقدر ظروفكم ولكن.",
          ],
          model:
            "شكرا لك على هذا اللقاء يا دكتورة. أتحدث باسم زملائي في البرنامج، وقد أقلقنا كثيرا قرار رفع الرسوم. نحن نقدر أن للبرنامج تكاليف متزايدة، ولكن هل يمكن أن توضحي لنا أسباب القرار؟ إن كان السبب ارتفاع التكاليف فنحن نتفهم ذلك، غير أن كثيرا من الطلاب يعتمدون على مدخرات محدودة، وبعضهم قد يضطر إلى الانسحاب. لعلنا نستطيع الوصول إلى حل وسط: أن تطبق الزيادة على الطلاب الجدد فقط، وأن يسمح للطلاب الحاليين بالدفع على أقساط، مع تخصيص منح جزئية للمتفوقين. ألا ترين أن هذا يحفظ موارد البرنامج وسمعته معا؟",
        },
        {
          type: "speak",
          task: "Tâche 3: حديث متصل",
          prompt:
            "«فقدت المدن الكبرى روحها بسبب العولمة.» قدم عرضا متماسكا حول هذا الرأي: حلل الظاهرة، واذكر أمثلة من مدن تعرفها، ثم بين موقفك واقترح حلولا.",
          prepSeconds: 0,
          speakSeconds: 240,
          checklist: [
            "Pengantar yang mendefinisikan istilah (روح المدينة، العولمة).",
            "Analisis sebab dan akibat dengan contoh kota yang konkret.",
            "Mempertimbangkan pandangan yang berlawanan.",
            "Sikap pribadi dan usul solusi, lalu kesimpulan.",
            "Struktur wacana yang jelas: أولا، ومن جهة أخرى، وخلاصة القول.",
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- A1 */

const A1_L1 = "مرحبا، اسمي سمير. أنا من المغرب، من مدينة الرباط. أنا طالب في الجامعة.";
const A1_L4 = "أنا ليلى. في أسرتي أربعة أشخاص: أبي وأمي وأخي وأنا.";
const A1_R3 = "الاسم: نادية حسن\nالعمر: خمس وعشرون سنة\nالجنسية: أردنية\nالمهنة: ممرضة\nالمدينة: إربد";
const A1_R4 = "أمي،\nأنا في بيت صديقتي هدى. سأرجع في الساعة السادسة.\nريم";

export const cimaA1: Exam = {
  id: "cima-a1",
  lang: "arab",
  name: "CIMA A1",
  fullName: FULL_NAME,
  org: ORG,
  level: "A1 (CEFR), dinilai dalam satu ujian CIMA untuk A1–C2",
  about:
    "CIMA (سمة) adalah sertifikat kemahiran bahasa Arab fusha modern dari Institut du monde arabe di Paris, terbuka bagi siapa saja yang berusia minimal 15 tahun. Level A1 disebut Découverte oleh IMA: penguasaan dasar bahasa Arab. Kamu bisa memahami situasi sederhana dan konkret dalam kehidupan sehari-hari, dan berkomunikasi secara sederhana bila lawan bicaramu berbicara pelan. A1 juga ambang terbawah CIMA: parchemin hanya diberikan bila kamu mengikuti keempat ujian dan minimal mencapai A1; keterampilan yang belum sampai A1 ditulis «A1 non atteint».",
  format: FORMAT,
  scoring: SCORING,
  tips: [
    ...TIPS_COMMON,
    "Di A1, kuasai dulu salam, angka 1–20, hari, jam, anggota keluarga, dan kata tanya dasar (ما، من، أين، كم، متى). Soal untuk level ini menguji ungkapan sehari-hari dan kalimat yang sangat sederhana.",
    "Soal CIMA mencakup semua level, dari ungkapan sehari-hari sampai teks untuk peserta mahir. Jangan panik bila ada teks yang belum kamu pahami: kerjakan dulu yang bisa, lalu tetap isi sisanya.",
    "Di ujian lisan, kalimat pendek yang benar lebih baik daripada kalimat panjang yang kacau. Bila belum paham, minta penguji mengulang dengan pelan: من فضلك، أعد السؤال ببطء.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "istima",
      section: "Compréhension orale",
      title: "Menyimak (فهم المسموع)",
      instructions: LISTEN_INSTR,
      minutes: 6,
      questions: [
        mc({ task: "فهم المسموع: عبارات يومية", audio: A1_L1, prompt: "من أين سمير؟", opts: ["من المغرب", "من مصر", "من تونس"] }),
        mc({ task: "فهم المسموع: عبارات يومية", audio: A1_L1, prompt: "ما عمل سمير؟", opts: ["طالب", "معلم", "طبيب"] }),
        mc({
          task: "فهم المسموع: أرقام وأوقات",
          audio: "امرأة: كم الساعة الآن، من فضلك؟ رجل: الساعة التاسعة والربع.",
          prompt: "كم الساعة الآن؟",
          opts: ["التاسعة والربع", "التاسعة والنصف", "السابعة والربع"],
        }),
        mc({
          task: "فهم المسموع: أرقام وأوقات",
          audio: "رجل: كم ثمن هذا الخبز؟ بائعة: خمسة دراهم.",
          prompt: "كم ثمن الخبز؟",
          opts: ["خمسة دراهم", "خمسة عشر درهما", "خمسون درهما"],
        }),
        mc({ task: "فهم المسموع: عبارات يومية", audio: A1_L4, prompt: "كم شخصا في أسرة ليلى؟", opts: ["أربعة", "ثلاثة", "خمسة"] }),
        mc({
          task: "فهم المسموع: عبارات يومية",
          audio: A1_L4,
          prompt: "هل عند ليلى أخت؟",
          opts: ["لا، عندها أخ", "نعم، عندها أخت", "نعم، عندها أختان"],
        }),
        mc({
          task: "فهم المسموع: أرقام وأوقات",
          audio: "المكتبة مفتوحة من الساعة الثامنة إلى الساعة الرابعة. المكتبة مغلقة يوم الجمعة.",
          prompt: "متى تكون المكتبة مغلقة؟",
          opts: ["يوم الجمعة", "يوم السبت", "يوم الأحد"],
        }),
        mc({
          task: "فهم المسموع: حوار قصير",
          audio: "رجل: أين الحمام، من فضلك؟ امرأة: هناك، على اليسار، بجانب المطبخ.",
          prompt: "أين الحمام؟",
          opts: ["على اليسار بجانب المطبخ", "على اليمين بجانب المطبخ", "أمام الباب"],
        }),
      ],
    },
    {
      id: "qiraa",
      section: "Compréhension écrite",
      title: "Membaca (فهم المقروء)",
      instructions: READ_INSTR,
      minutes: 8,
      questions: [
        mc({
          task: "فهم المقروء: لافتات وإعلانات",
          passage: "صيدلية الشفاء\nمفتوحة كل يوم\nمن الساعة الثامنة صباحا إلى الساعة العاشرة مساء",
          prompt: "متى تغلق الصيدلية؟",
          opts: ["في الساعة العاشرة مساء", "في الساعة الثامنة صباحا", "في الساعة الثامنة مساء"],
        }),
        mc({
          task: "فهم المقروء: لافتات وإعلانات",
          passage: "ممنوع التصوير",
          prompt: "ماذا تعني هذه اللافتة؟",
          opts: ["لا تأخذ صورا هنا", "خذ صورا هنا", "اشتر صورا هنا"],
        }),
        mc({ task: "فهم المقروء: بطاقات واستمارات", passage: A1_R3, prompt: "ما مهنة نادية؟", opts: ["ممرضة", "طبيبة", "معلمة"] }),
        mc({
          task: "فهم المقروء: بطاقات واستمارات",
          passage: A1_R3,
          prompt: "كم عمر نادية؟",
          opts: ["خمس وعشرون سنة", "خمس عشرة سنة", "خمسون سنة"],
        }),
        mc({ task: "فهم المقروء: بطاقات واستمارات", passage: A1_R3, prompt: "من أي بلد نادية؟", opts: ["من الأردن", "من لبنان", "من سوريا"] }),
        mc({ task: "فهم المقروء: رسائل قصيرة", passage: A1_R4, prompt: "أين ريم الآن؟", opts: ["في بيت صديقتها", "في المدرسة", "في البيت"] }),
        mc({
          task: "فهم المقروء: رسائل قصيرة",
          passage: A1_R4,
          prompt: "متى سترجع ريم؟",
          opts: ["في الساعة السادسة", "في الساعة السابعة", "في الساعة الثانية"],
        }),
        mc({
          task: "فهم المقروء: لافتات وإعلانات",
          passage: "مقهى السلام\nشاي: درهمان\nقهوة: ثلاثة دراهم\nعصير برتقال: خمسة دراهم",
          prompt: "كم ثمن القهوة؟",
          opts: ["ثلاثة دراهم", "درهمان", "خمسة دراهم"],
        }),
        mc({
          task: "فهم المقروء: رسائل قصيرة",
          passage: "مرحبا يا كريم،\nهذا عنواني الجديد: شارع النخيل، رقم عشرة. البيت صغير، وأمامه حديقة. أنتظرك يوم الجمعة!\nعلي",
          prompt: "ماذا يوجد أمام بيت علي؟",
          opts: ["حديقة", "مسجد", "مدرسة"],
        }),
      ],
    },
    {
      id: "tarakib",
      section: "Struktur",
      title: "Struktur dan kosakata (التراكيب)",
      instructions: STRUCT_INSTR,
      minutes: 4,
      questions: [
        mc({
          task: "التراكيب: السؤال وحروف الجر",
          prompt: "______ أنتَ؟ (الجواب: أنا من المغربِ.)",
          opts: ["مِن أين", "ما", "متى"],
          explain: "Jawabannya asal (من المغرب), jadi pertanyaannya مِن أين أنتَ؟ (dari mana kamu?).",
        }),
        mc({
          task: "التراكيب: الضمائر والإشارة",
          prompt: "______ بيتٌ كبيرٌ.",
          opts: ["هذا", "هذه", "هؤلاء"],
          explain: "بيت mudzakkar tunggal, jadi isim isyarahnya هذا. هذه untuk muannats, هؤلاء untuk jamak.",
        }),
        mc({
          task: "التراكيب: الضمائر والإشارة",
          prompt: "هذا أخي، ______ طبيبٌ.",
          opts: ["هو", "هي", "أنتِ"],
          explain: "أخي laki-laki tunggal, jadi kata gantinya هو. طبيبٌ juga berbentuk mudzakkar.",
        }),
        mc({
          task: "التراكيب: المذكر والمؤنث",
          prompt: "البنتُ ______.",
          opts: ["صغيرةٌ", "صغيرٌ", "صغارٌ"],
          explain: "Kata sifat mengikuti jenis kata bendanya: البنت muannats, jadi صغيرةٌ. صغار adalah bentuk jamak.",
        }),
        gap({
          task: "التراكيب: السؤال وحروف الجر",
          prompt: "Pilih huruf jar yang tepat.",
          text: "أنا [0] إندونيسيا، وأسكنُ [1] جاكرتا.",
          gaps: [
            ["من", "في", "على"],
            ["في", "من", "إلى"],
          ],
          explain: "من menunjukkan asal: أنا من إندونيسيا. سكن في = tinggal di: أسكن في جاكرتا.",
        }),
      ],
    },
    {
      id: "kitaba",
      section: "Production écrite",
      title: "Menulis (التعبير الكتابي)",
      instructions: WRITE_INSTR,
      minutes: 35,
      questions: [
        {
          type: "write",
          task: "Tâche 1: نص سردي من صورتين",
          prompt:
            "الصورة الأولى: رجل في المطبخ يشرب القهوة ويأكل الخبز، والساعة تشير إلى السابعة. الصورة الثانية: الرجل نفسه في مكتب كبير يعمل أمام الحاسوب.\nاكتب قصة قصيرة عن الصورتين (40–60 كلمة).",
          minWords: 40,
          maxWords: 60,
          minutes: 15,
          checklist: [
            "Menceritakan kedua gambar secara berurutan.",
            "Kalimat pendek dan sederhana dengan fi'il mudhari' untuk kebiasaan (يشرب، يذهب، يعمل).",
            "Menyebut jam dengan في الساعة… dan memakai ثم atau بعد ذلك.",
            "Panjang 40 sampai 60 kata.",
          ],
          model:
            "هذا كريم. كريم موظف. في الصباح يستيقظ في الساعة السادسة. في الساعة السابعة يشرب القهوة ويأكل الخبز والجبن في المطبخ. بعد ذلك يذهب إلى العمل بالحافلة. يصل إلى المكتب في الساعة الثامنة. كريم يعمل في مكتب كبير أمام الحاسوب. هو يحب عمله كثيرا.",
        },
        {
          type: "write",
          task: "Tâche 2: الرد على رسالة",
          passage: "مرحبا!\nأنا جارك الجديد في الشقة رقم ثمانية. اسمي باسم، وأنا من الأردن. وأنت؟ من أين أنت؟ ماذا تعمل؟ هل تسكن هنا مع أسرتك؟\nباسم",
          prompt: "رد على رسالة باسم (50–100 كلمة): عرف بنفسك، وأجب عن أسئلته، وادعه إلى بيتك.",
          minWords: 50,
          maxWords: 100,
          minutes: 20,
          checklist: [
            "Salam pembuka dan penutup untuk tetangga (أهلا وسهلا، جارك).",
            "Menjawab ketiga pertanyaan Basim: asal, pekerjaan, keluarga.",
            "Undangan sederhana: تعال إلى بيتنا يوم….",
            "Panjang 50 sampai 100 kata.",
          ],
          model:
            "أهلا وسهلا يا باسم،\nمرحبا بك في العمارة! اسمي رضا، وأنا من إندونيسيا، من مدينة مالانغ. أنا مهندس في شركة كبيرة قرب المحطة. أسكن هنا في الشقة رقم ثلاثة مع زوجتي وابني الصغير. زوجتي معلمة، وابني عمره أربع سنوات. في العمارة جيران لطفاء، والسوق قريب جدا. هل تحب القهوة؟ تعال إلى بيتنا يوم الجمعة بعد العصر!\nجارك،\nرضا",
        },
      ],
    },
    {
      id: "kalam",
      section: "Production orale",
      title: "Berbicara (التعبير الشفهي)",
      instructions: SPEAK_INSTR,
      minutes: 7,
      questions: [
        {
          type: "speak",
          task: "Tâche 1: مقابلة موجهة",
          prompt: "عرّف بنفسك: ما اسمك؟ من أين أنت؟ أين تسكن؟ ماذا تعمل؟ من في أسرتك؟",
          prepSeconds: 0,
          speakSeconds: 120,
          checklist: [
            "Kalimat pendek dan lengkap: اسمي…، أنا من…، أسكن في….",
            "Menyebut pekerjaan dan anggota keluarga.",
            "Menjawab semua pertanyaan, walau dengan kalimat sederhana.",
          ],
          model:
            "اسمي أندي، وأنا من إندونيسيا. أسكن في مدينة ميدان مع أسرتي. عمري سبع وعشرون سنة. أنا معلم في مدرسة ابتدائية. في أسرتي أربعة أشخاص: أبي وأمي وأختي وأنا. أختي طالبة في الجامعة. أحب القراءة وكرة القدم.",
        },
        {
          type: "speak",
          task: "Tâche 2: لعب الأدوار",
          prompt: "أنت في مطعم. اطلب طعاما ومشروبا، واسأل عن السعر، ثم اطلب الحساب.",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Salam dan permintaan sopan: من فضلك، أريد….",
            "Menanyakan menu dan harga: ماذا عندكم؟ كم سعر…؟",
            "Meminta tagihan (الحساب من فضلك) dan menutup dengan terima kasih.",
          ],
          model:
            "مساء الخير. من فضلك، ماذا عندكم اليوم؟ أريد دجاجا مع الأرز وسلطة. وأريد عصير ليمون، من فضلك. كم سعر الدجاج؟ أربعون جنيها؟ طيب. الطعام لذيذ جدا، شكرا. الحساب من فضلك. كم المجموع؟ تفضل. مع السلامة.",
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- C2 */

const C2_L1 =
  "في كتاب «الحيوان» وقف الجاحظ عند مسألة ما زالت تشغل منظري الترجمة إلى اليوم. فهو يشترط في الترجمان أن يكون بيانه في الترجمة في وزن علمه في المعرفة نفسها، وأن يكون أعلم الناس باللغة المنقولة واللغة المنقول إليها، حتى يكون فيهما سواء. ثم يستدرك بأن اجتماع لغتين في لسان واحد يدخل الضيم على كل منهما، لأن كل لغة تجذب الأخرى وتأخذ منها. أما الشعر فيقرر أنه لا يستطاع أن يترجم، لأنه إذا حول تقطع نظمه وبطل وزنه وذهب حسنه. واللافت أن الجاحظ لا يستنتج من ذلك أن الترجمة عبث، بل يفرق بين ما يمكن نقله من العلوم والحكم، وما يتعلق جماله بجسد اللغة نفسها. وهذا التفريق، إذا تأملناه، أدق من كثير مما كتب بعده بقرون عن «استحالة الترجمة»، لأنه لا يطلق الحكم، بل يجعل إمكان الترجمة رهينا بطبيعة النص.";
const C2_L2 =
  "المحاورة: هل يمكن أن يكون للأجيال التي لم تولد بعد حقوق يحميها القانون؟ الأستاذ نبيل، أنت فقيه دستوري. نبيل: من حيث المبدأ، الحق يفترض صاحبا موجودا يطالب به، ومن لم يوجد بعد لا يطالب بشيء. لكن القانون عرف منذ القدم صورا من الحماية لمن لم يولد، كحق الجنين في الميراث، فالفكرة ليست غريبة عنه تماما. المحاورة: الدكتورة هالة، أنت أستاذة فلسفة، هل يكفي هذا؟ هالة: لا أظن. فالجنين موجود بالقوة، ومعروف لمن ينتسب، أما الأجيال القادمة فكيان مجرد لا نعرف حتى ما ستكون عليه حاجاتها. ومع ذلك أرى أن السؤال نفسه مضلل؛ فليست القضية أن لهم حقوقا، بل أن علينا نحن واجبات. ولسنا بحاجة إلى صاحب حق حاضر لنقول إن إهدار ما لا يعوض ظلم. نبيل: صياغة ذكية، لكنها تنقل المشكلة ولا تحلها، فالواجب الذي لا يطالب أحد بأدائه أمام قاض يبقى موعظة. هالة: إلا إذا جعلنا له من يطالب به نيابة عنهم، كأن ينشأ منصب أمين مستقل للأجيال القادمة.";
const C2_L3 =
  "في الاقتصاد الرقمي لم تعد السلعة الأثمن هي المعلومة، بل انتباه من يتلقاها. فالمعلومة متاحة بلا حد، أما الانتباه فمورد شحيح لا يتجدد إلا بقدر. ومن هنا تتسابق المنصات على اقتناص كل ثانية من وقتنا، لا بالمحتوى الأجود، بل بالمحتوى الأقدر على الاستفزاز. والنتيجة أن الخطاب العام ينزلق شيئا فشيئا نحو التبسيط والتهويل، لأن العبارة الهادئة المتوازنة لا تستوقف أحدا. ولا أزعم أن الحل في هجر هذه المنصات، فذلك ترف لا يقدر عليه الجميع، وإنما في أن ندرك أن انتباهنا ليس شيئا نمنحه مجانا، بل ثمن ندفعه، وأن نسأل قبل كل نقرة: من يقبض هذا الثمن؟";
const C2_R1 =
  "تفتيش الهاتف: هل هو تفتيش للمسكن؟\nينص الدستور على أن «للمساكن حرمة، فلا يجوز دخولها ولا تفتيشها إلا بأمر قضائي مسبب». وحين وضع هذا النص لم يكن المشرع يتصور أن يأتي يوم يحمل فيه المرء في جيبه ما هو أخص من بيته: رسائله وصوره وحساباته وسجل تنقلاته. ومن هنا انقسم الفقه: فريق يتمسك بحرفية النص، فيرى أن الهاتف منقول لا مسكن، وأن تفتيشه يخضع للقواعد العامة في تفتيش الأشخاص؛ وفريق يحتج بأن العبرة بالمقاصد والمعاني لا بالألفاظ والمباني، وأن الحرمة التي أراد الدستور صونها إنما هي حرمة الحياة الخاصة، والمسكن وعاؤها التقليدي لا حدها.\nوالرأي الأول، على وضوحه، يفضي إلى نتيجة يصعب التسليم بها: أن يحتاج تفتيش درج المكتب في البيت إلى إذن قاض، ولا يحتاج إليه الاطلاع على كل ما في حياة المرء. أما الرأي الثاني فيخشى أن يتسع به باب التأويل حتى يغدو النص ما يريده القاضي. ولعل المخرج أن يتدخل المشرع نفسه، فيقرر صراحة ما لم يكن في وسعه أن يتوقعه.";
const C2_R2 =
  "ورث سليم عن أبيه ساعة جيب فضية لا تعمل. حملها إلى كل مصلح في المدينة، فكانوا يفتحون غطاءها، ويهزون رؤوسهم، ويعيدونها إليه كمن يعيد رسالة إلى عنوان خاطئ. وقال له أحدهم، وهو عجوز يعمل تحت قنطرة السوق: «ليست معطلة يا بني، إنها متوقفة. والفرق بينهما أن المعطل يريد أن يعمل فلا يقدر، والمتوقف بلغ الساعة التي يريدها ولا يرى سببا لمغادرتها». لم يفهم سليم يومها ما قاله العجوز، وظل يضعها على مكتبه سنوات، وعقرباها عند الخامسة إلا ربعا، حتى عثر ذات مساء في أوراق أبيه على برقية قديمة مؤرخة بيوم ولادته، وفي هامشها بخط أبيه المرتجف: «الخامسة إلا ربعا. صار لي ولد».";
const C2_R3 =
  "في نسبية الأخلاق\nيحتج القائلون بنسبية الأخلاق بما يعرفه كل من قرأ في تاريخ الشعوب: فما يعد فضيلة في مجتمع قد يعد رذيلة في آخر، وما استحسنه جيل استقبحه جيل بعده. ويخلصون من ذلك إلى أنه لا معيار للخير والشر يعلو على الأعراف، وأن من يحاكم ثقافة بمعايير ثقافته إنما يمارس ضربا من الاستعلاء.\nولهذه الحجة جاذبيتها، لأنها تلبس ثوب التواضع والانفتاح. غير أنها تنطوي على قفزة منطقية: فمن كون الناس قد اختلفوا في أحكامهم الأخلاقية لا يلزم أنه لا صواب فيها ولا خطأ، كما أن اختلاف القدماء في شكل الأرض لم يجعل شكلها مسألة رأي. ثم إن النسبي المتسق مع نفسه لا يحق له أن يدين أي ظلم خارج حدود مجتمعه، بل لا يحق له أن يرى في إلغاء الرق تقدما، وإنما مجرد تغير في الذوق. وما أظن أحدا من دعاة النسبية يقبل هذه النتيجة إذا وضعت أمامه عارية.\nعلى أن رفض النسبية المطلقة لا يعني القول بأن أحكامنا الحاضرة هي الحق النهائي؛ فقد يكون في الأخلاق حقائق، ونكون نحن ما زلنا في الطريق إليها.";

export const cimaC2: Exam = {
  id: "cima-c2",
  lang: "arab",
  name: "CIMA C2",
  fullName: FULL_NAME,
  org: ORG,
  level: "C2 (CEFR), dinilai dalam satu ujian CIMA untuk A1–C2",
  about:
    "CIMA (سمة) adalah sertifikat kemahiran bahasa Arab fusha modern dari Institut du monde arabe di Paris. Level C2 disebut Maîtrise oleh IMA dan merupakan level tertinggi CIMA: penguasaan bahasa yang sangat baik. Kamu memahami hampir semua yang kamu baca atau dengar tanpa susah payah, bisa merangkum semuanya secara runtut, dan mengungkapkan diri dengan sangat lancar, terperinci, dan bernuansa tentang topik yang kompleks. Untuk peserta paling mahir, bacaan CIMA bisa berupa artikel dari majalah khusus.",
  format: FORMAT,
  scoring: SCORING,
  tips: [
    ...TIPS_COMMON,
    "Di C2, soal menguji nuansa: nada penulis (ironi, ragu, sinis), fungsi sebuah kalimat dalam argumen, dan makna kiasan. Biasakan bertanya: mengapa penulis memilih kata atau susunan ini?",
    "Latih membaca teks pemikiran, hukum, dan sastra (termasuk sastra klasik) tanpa harakat. Di level ini i'rab menentukan makna: siapa fa'il dan siapa maf'ul ketika urutan kata dibalik, atau apakah sebuah kata hal atau na'at.",
    "Untuk menulis dan berbicara, ketepatan lebih penting daripada hiasan: bedakan sinonim dekat (ظن، زعم، حسب، أيقن), sajikan argumen lawan secara adil sebelum membantahnya, dan pakai gaya balaghah seperlunya.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "istima",
      section: "Compréhension orale",
      title: "Menyimak (فهم المسموع)",
      instructions: LISTEN_INSTR,
      minutes: 16,
      questions: [
        mc({
          task: "فهم المسموع: محاضرة وتحليل",
          audio: C2_L1,
          prompt: "ما الشرط الذي يضعه الجاحظ في المترجم؟",
          opts: [
            "أن يتمكن من اللغتين ومن العلم الذي يترجمه معا",
            "أن يكون شاعرا قبل كل شيء",
            "أن يقتصر على لغة واحدة يتقنها",
          ],
        }),
        mc({
          task: "فهم المسموع: محاضرة وتحليل",
          audio: C2_L1,
          prompt: "لماذا يرى الجاحظ أن الشعر لا يترجم؟",
          opts: [
            "لأن جماله قائم على نظمه ووزنه اللذين يضيعان بالنقل",
            "لأن معانيه غامضة لا يفهمها الأجانب",
            "لأن الشعراء يرفضون ترجمة أشعارهم",
          ],
        }),
        mc({
          task: "فهم المسموع: محاضرة وتحليل",
          audio: C2_L1,
          prompt: "بم يتميز موقف الجاحظ في رأي المحاضر؟",
          opts: [
            "بأنه يربط إمكان الترجمة بطبيعة النص بدل الحكم المطلق",
            "بأنه أول من قال باستحالة الترجمة مطلقا",
            "بأنه يرى الترجمة عبثا لا طائل منه",
          ],
        }),
        mc({
          task: "فهم المسموع: مناظرة وحوار",
          audio: C2_L2,
          prompt: "بم استشهد نبيل على أن الفكرة ليست غريبة عن القانون؟",
          opts: ["بحق الجنين في الميراث", "بالمعاهدات الدولية للمناخ", "بحقوق الحيوان في التشريعات الحديثة"],
        }),
        mc({
          task: "فهم المسموع: مناظرة وحوار",
          audio: C2_L2,
          prompt: "كيف أعادت هالة صياغة السؤال؟",
          opts: [
            "جعلت المسألة مسألة واجبات علينا لا حقوق لهم",
            "رفضت الحديث عن المستقبل أصلا",
            "ساوت بين الأجيال القادمة والجنين",
          ],
        }),
        mc({
          task: "فهم المسموع: مناظرة وحوار",
          audio: C2_L2,
          prompt: "ما اعتراض نبيل على صياغة هالة، وكيف ردت عليه؟",
          opts: [
            "رأى أن الواجب الذي لا يطالب به أحد أمام القضاء موعظة، فاقترحت جهة تطالب به نيابة عن الأجيال القادمة",
            "رأى أنها صياغة غير دقيقة، فتراجعت عنها",
            "رأى أنها تخالف الدستور، فاستشهدت بحق الجنين في الميراث",
          ],
        }),
        mc({
          task: "فهم المسموع: محاضرة وتحليل",
          audio: C2_L3,
          prompt: "لماذا ينزلق الخطاب العام نحو التبسيط والتهويل حسب المعلق؟",
          opts: [
            "لأن المنصات تكافئ ما يستفز ويستوقف لا ما يتوازن",
            "لأن المعلومات أصبحت شحيحة",
            "لأن الجمهور يرفض المحتوى الجيد عن وعي",
          ],
        }),
        mc({
          task: "فهم المسموع: محاضرة وتحليل",
          audio: C2_L3,
          prompt: "ما المقصود بالسؤال الأخير «من يقبض هذا الثمن؟»؟",
          opts: ["التنبيه إلى أن هناك من يربح من انتباهنا", "الدعوة إلى دفع اشتراك للمنصات", "السؤال عن تكلفة الاتصال بالإنترنت"],
        }),
      ],
    },
    {
      id: "qiraa",
      section: "Compréhension écrite",
      title: "Membaca (فهم المقروء)",
      instructions: READ_INSTR,
      minutes: 25,
      questions: [
        mc({
          task: "فهم المقروء: نصوص قانونية وإعلامية",
          passage: C2_R1,
          prompt: "على أي أساس يرى الفريق الأول أن تفتيش الهاتف لا يحتاج إلى أمر قضائي؟",
          opts: [
            "أن الهاتف منقول وليس مسكنا بنص الدستور",
            "أن الهاتف لا يحتوي على معلومات خاصة",
            "أن الدستور لم ينص على حرمة المساكن",
          ],
        }),
        mc({
          task: "فهم المقروء: نصوص قانونية وإعلامية",
          passage: C2_R1,
          prompt: "ما وظيفة المقارنة بين «درج المكتب» و«كل ما في حياة المرء»؟",
          opts: [
            "إظهار التناقض الذي يؤدي إليه التمسك بحرفية النص",
            "الدعوة إلى تفتيش المكاتب دون إذن قضائي",
            "إثبات أن الهاتف أقل قيمة من أثاث البيت",
          ],
        }),
        mc({
          task: "فهم المقروء: نصوص قانونية وإعلامية",
          passage: C2_R1,
          prompt: "ما الحل الذي يميل إليه الكاتب؟",
          opts: ["أن يحسم المشرع المسألة بنص صريح", "أن يترك الأمر لاجتهاد كل قاض", "أن يتبنى القضاء حرفية النص نهائيا"],
        }),
        mc({
          task: "فهم المقروء: نص أدبي",
          passage: C2_R2,
          prompt: "ما الفرق بين «المعطل» و«المتوقف» في كلام العجوز؟",
          opts: [
            "الأول عاجز عن العمل رغما عنه، والثاني بلغ لحظة لا يريد مغادرتها",
            "الأول قديم والثاني جديد",
            "لا فرق بينهما، وإنما أراد العجوز أن يواسي سليما",
          ],
        }),
        mc({
          task: "فهم المقروء: نص أدبي",
          passage: C2_R2,
          prompt: "ما الذي كشفته البرقية؟",
          opts: [
            "أن الساعة متوقفة عند لحظة ولادة سليم",
            "أن الأب كان يعمل مصلحا للساعات",
            "أن الساعة تعطلت يوم وفاة الأب",
          ],
        }),
        mc({
          task: "فهم المقروء: نص أدبي",
          passage: C2_R2,
          prompt: "ما النبرة الغالبة على النص؟",
          opts: [
            "حنين تأملي ينكشف فيه المعنى الرمزي في النهاية",
            "سخرية لاذعة من مصلحي الساعات",
            "غضب من الأب الذي ترك لابنه ساعة لا تعمل",
          ],
        }),
        mc({
          task: "فهم المقروء: نص فكري وفلسفي",
          passage: C2_R3,
          prompt: "ما «القفزة المنطقية» التي ينسبها الكاتب إلى دعاة النسبية؟",
          opts: [
            "استنتاج غياب الصواب والخطأ من مجرد اختلاف الناس في أحكامهم",
            "القول بأن شكل الأرض مسألة رأي",
            "الاعتقاد بأن ثقافتهم أفضل من غيرها",
          ],
        }),
        mc({
          task: "فهم المقروء: نص فكري وفلسفي",
          passage: C2_R3,
          prompt: "لماذا ذكر الكاتب مثال إلغاء الرق؟",
          opts: [
            "ليبين أن النسبي المتسق يعجز عن عده تقدما أخلاقيا",
            "ليثبت أن الأعراف لا تتغير عبر التاريخ",
            "ليمدح المجتمعات القديمة",
          ],
        }),
        mc({
          task: "فهم المقروء: نص فكري وفلسفي",
          passage: C2_R3,
          prompt: "ما موقف الكاتب في الفقرة الأخيرة؟",
          opts: [
            "يرفض النسبية المطلقة دون أن يدعي امتلاك الحقيقة الأخلاقية النهائية",
            "يتراجع عن نقده ويقبل النسبية في النهاية",
            "يؤكد أن أخلاق عصرنا هي الحق المطلق",
          ],
        }),
      ],
    },
    {
      id: "tarakib",
      section: "Struktur",
      title: "Struktur dan kosakata (التراكيب)",
      instructions: STRUCT_INSTR,
      minutes: 8,
      questions: [
        mc({
          task: "التراكيب: إعراب متقدم",
          prompt: "هلّا ______ أكرمتَه حينَ زارَك؟",
          opts: ["الضيفَ", "الضيفُ", "الضيفِ"],
          explain:
            "Ini isytighal: fi'il أكرمتَه sudah 'sibuk' dengan dhamir ـه yang kembali ke الضيف. Setelah huruf tahdhidh seperti هلّا yang khusus masuk pada fi'il, isim yang didahulukan wajib manshub sebagai maf'ul dari fi'il yang dibuang dan ditafsirkan oleh fi'il sesudahnya: هلّا (أكرمتَ) الضيفَ أكرمتَه.",
        }),
        mc({
          task: "التراكيب: إعراب متقدم",
          prompt: "قرأتُ كتابًا ______ عباراتُه.",
          opts: ["رصينةً", "رصينًا", "رصينةٌ"],
          explain:
            "Ini na'at sababi: sifat yang secara makna milik kata sesudahnya (عباراتُه), tetapi secara i'rab mengikuti man'ut (كتابًا, manshub dan nakirah). Jenisnya mengikuti isim marfu' sesudahnya (عبارات, muannats), dan bentuknya selalu tunggal: رصينةً.",
        }),
        mc({
          task: "التراكيب: إعراب متقدم",
          prompt: "ما فهمَ الدرسَ ______ طالبةٍ واحدةٍ.",
          opts: ["غيرُ", "غيرَ", "غيرِ"],
          explain:
            "غير mengambil i'rab yang semestinya dimiliki kata setelah إلا. Kalimat negatif ini tidak menyebut mustatsna minhu (istitsna' mufarragh), jadi غير menempati posisi fa'il dari فهمَ dan marfu': غيرُ. Kata sesudahnya selalu majrur sebagai mudhaf ilaih.",
        }),
        mc({
          task: "التراكيب: البلاغة",
          prompt: "ما الغرض البلاغي من الاستفهام في قول الشاعر: «أضاعوني وأيَّ فتًى أضاعوا»؟",
          opts: ["التعظيم والتحسر", "الاستفهام الحقيقي عن هوية الفتى", "التحقير والاستهانة"],
          explain:
            "Penyair tidak sungguh bertanya siapa pemuda yang mereka sia-siakan, karena itu dirinya sendiri. Istifham أيَّ فتًى di sini keluar dari makna aslinya untuk mengagungkan diri (ta'zhim) sekaligus menyesali sikap kaumnya. أيَّ manshub sebagai maf'ul bih yang didahulukan dari أضاعوا.",
        }),
        gap({
          task: "التراكيب: إعراب متقدم",
          prompt: "Pilih bentuk yang tepat sesuai i'rab.",
          text: "فحصَ الباحثُ [0] وثلاثينَ مخطوطةً محفوظةً في [1] مختلفةٍ.",
          gaps: [
            ["ثلاثًا", "ثلاثةً", "ثلاثِ"],
            ["عواصمَ", "عواصمٍ", "عواصمِ"],
          ],
          explain:
            "مخطوطة muannats, jadi satuan 3 pada bilangan ma'thuf berlawanan jenis: ثلاث tanpa ta'. Ia maf'ul bih dari فحصَ, maka manshub dan bertanwin: ثلاثًا وثلاثينَ. عواصم berpola منتهى الجموع (فواعل) sehingga mamnu' min al-sharf: setelah في ia majrur dengan fathah tanpa tanwin, في عواصمَ.",
        }),
      ],
    },
    {
      id: "kitaba",
      section: "Production écrite",
      title: "Menulis (التعبير الكتابي)",
      instructions:
        "Tulis dalam bahasa Arab fusha. Harakat tidak wajib. Batas kata di level ini sengaja lebih panjang dari batas resmi CIMA (50–100 kata) sebagai latihan untuk kemampuan C2.",
      minutes: 60,
      questions: [
        {
          type: "write",
          task: "Tâche 2: الرد على رسالة رسمية",
          passage:
            "من: رئيس تحرير مجلة «آفاق» الفكرية\nإلى: الكاتب\nقرأت هيئة التحرير مقالكم «الترجمة بوصفها فعلا سياسيا»، وأثنت على عمقه وجدته. غير أنها ترى أن فقرتين منه، وهما الخاصتان بترجمة الوثائق الدبلوماسية، قد تثيران حساسيات لدى جهات رسمية، فتقترح حذفهما أو تخفيف عبارتهما، كي يتسنى نشر المقال في العدد القادم.",
          prompt:
            "اكتب ردا رسميا إلى رئيس التحرير: اشكر الهيئة، وبين لماذا ترى الفقرتين ضروريتين لبناء المقال، واقترح صيغة وسطى تحفظ الفكرة وتراعي تحفظ المجلة، وحدد موقفك إن لم يقبل اقتراحك. (تمرين: 130–200 كلمة، وهو أطول من الحد الرسمي في الامتحان: 50–100 كلمة.)",
          minWords: 130,
          maxWords: 200,
          minutes: 30,
          checklist: [
            "Pembuka dan penutup surat resmi yang anggun (حضرة… المحترم، تحية طيبة وبعد، وتفضلوا بقبول فائق الاحترام).",
            "Membela kedua paragraf dengan alasan struktural (tesis artikel butuh bukti), bukan dengan emosi.",
            "Membedakan gagasan dari redaksi (لا أتمسك بالعبارة تمسكي بالفكرة), lalu kompromi yang konkret.",
            "Batas sikap yang tegas tetapi santun di akhir.",
            "Register tinggi yang konsisten: أستأذنكم في، يتعذر علي، على أن، بالغ تقديري.",
          ],
          model:
            "حضرة رئيس تحرير مجلة «آفاق» المحترم،\nتحية طيبة وبعد،\nفأشكركم على عناية هيئة التحرير بمقالي، وعلى ثنائها الذي أعتز به، كما أقدر حرصكم على أن تصل المجلة إلى قرائها دون عوائق. غير أنني أستأذنكم في أن أبين لماذا يتعذر علي قبول حذف الفقرتين المشار إليهما. فالمقال يقوم على أطروحة واحدة، وهي أن الترجمة ليست نقلا محايدا، بل اختيار تترتب عليه آثار سياسية، والوثائق الدبلوماسية هي المثال الأوضح على ذلك؛ فإذا حذفناها صار المقال دعوى بلا برهان.\nومع ذلك فإنني لا أتمسك بالعبارة تمسكي بالفكرة. ولذلك أقترح أن أعيد صياغة الفقرتين بلغة وصفية تتجنب الأحكام القاطعة، وأن أوثق كل مثال بمصدره المنشور، بحيث لا يتضمن المقال إلا ما هو معلن ومتاح للجميع. ويمكن، إن رأيتم ذلك، أن يرفق بالمقال تنويه بأن الآراء الواردة فيه تعبر عن كاتبها وحده.\nفإن لم تر الهيئة في هذا الاقتراح ما يكفي، فإنني أفضل أن أسحب المقال على أن ينشر مبتورا، مع بالغ تقديري لكم ولمجلتكم.\nوتفضلوا بقبول فائق الاحترام،\nسليم حداد",
        },
        {
          type: "write",
          task: "Tâche 3: التعليق على رأي",
          passage: "«لم يعد للمثقف دور في عصر المؤثرين.»",
          prompt:
            "علق على هذا الرأي: حلل حجته، وبين حدودها، ثم قدم موقفا متماسكا. (تمرين: 160–220 كلمة، وهو أطول من الحد الرسمي في الامتحان: 50–100 كلمة.)",
          minWords: 160,
          maxWords: 220,
          minutes: 30,
          checklist: [
            "Menyajikan argumen pendapat itu sekuat mungkin sebelum mengkritiknya.",
            "Menemukan kerancuan konsep di dalamnya (misalnya mencampur kehadiran dengan peran).",
            "Kritik yang juga mengarah ke diri sendiri atau pihak yang dibela, agar sikapmu bernuansa.",
            "Kesimpulan yang merumuskan ulang masalahnya secara tajam (لم ينته… لكنه تغير).",
            "Penghubung dan gaya tingkat tinggi: للوهلة الأولى، غير أن، ثم إن، وخلاصة القول.",
          ],
          model:
            "يبدو هذا الحكم للوهلة الأولى تقريرا لواقع لا يحتاج إلى برهان؛ فالمقال الرصين الذي يكتبه أستاذ جامعي قد لا يقرؤه إلا بضع مئات، في حين يتابع الملايين مقطعا قصيرا لمؤثر يعلق على الأحداث بخفة واطمئنان. ويضيف أصحاب هذا الرأي أن المثقف نفسه أسهم في عزلته، حين احتمى بلغة لا يفهمها إلا أقرانه، وترفع عن الوسائط التي يجتمع فيها الناس.\nغير أن هذا الحكم يخلط بين الحضور والدور. فالمؤثر يملك الانتشار، لكن ما يقوله كثيرا ما يكون صدى لأفكار صاغها غيره، من باحثين وكتاب لا يعرف الجمهور أسماءهم. ثم إن وظيفة المثقف لم تكن يوما أن يكون الأكثر مسموعا، بل أن يقول ما لا يقال، وأن يعيد إلى المسائل تعقيدها حين يصبح التبسيط تضليلا. وهذه وظيفة لا تقاس بعدد المتابعين، بل بأثرها البطيء في وعي من يصنعون الرأي العام.\nومع ذلك لا أرى أن المثقف معفى من مراجعة نفسه. فإذا كان لا يجوز له أن يذوب في منطق المنصات، فلا يجوز له كذلك أن يتعالى عليها. وخلاصة القول إن دوره لم ينته، لكنه تغير: لم يعد صاحب المنبر الوحيد، بل صار مطالبا بأن يثبت جدارته بالكلام في ساحة يتكلم فيها الجميع.",
        },
      ],
    },
    {
      id: "kalam",
      section: "Production orale",
      title: "Berbicara (التعبير الشفهي)",
      instructions: SPEAK_INSTR,
      minutes: 10,
      questions: [
        {
          type: "speak",
          task: "Tâche 2: لعب الأدوار",
          prompt:
            "أنت عضو في لجنة تحكيم جائزة أدبية مرموقة. يميل أغلب الأعضاء إلى منح الجائزة لروائي مشهور عن رواية ترى أنها أضعف أعماله، وأنت ترشح رواية أولى لكاتبة شابة. حاور رئيس اللجنة: اعترف بمكانة الروائي، وبين بالحجة النقدية لماذا تستحق الرواية الأخرى الجائزة، وأجب عن اعتراضه بأن الجائزة تحتاج إلى «اسم كبير» يجلب الاهتمام، ثم اقترح مخرجا.",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Mengakui kedudukan sang novelis secara tulus sebelum berbeda pendapat.",
            "Argumen kritik sastra yang konkret (struktur, bahasa, keberanian bentuk), bukan selera pribadi.",
            "Membalik keberatan lawan bicara dengan argumen yang tajam (أخشى أن العكس هو الصحيح).",
            "Jalan keluar yang menyelamatkan muka semua pihak.",
          ],
          model:
            "أشكرك يا حضرة الرئيس على إتاحة الفرصة لأعرض موقفي قبل التصويت. لا أحد منا ينكر مكانة الأستاذ فؤاد، فقد صنعت رواياته الأولى جزءا من ذائقتنا جميعا. لكننا لا نحكم على مسيرة كاتب، بل على رواية بعينها، وروايته الأخيرة، مع احترامي، تعيد ما قاله من قبل بنفس أقصر. أما رواية سلمى النجار فهي عمل أول، نعم، لكنها تجرؤ على ما لم يجرؤ عليه غيرها: بناء متعدد الأصوات محكم، ولغة تمزج الفصحى بإيقاع الحياة اليومية دون أن تسقط في الابتذال. تقول إن الجائزة تحتاج إلى اسم كبير يجلب الاهتمام؟ أخشى أن العكس هو الصحيح؛ فالجوائز تكتسب هيبتها حين تكتشف الأسماء الكبيرة قبل أن تكبر، لا حين تلحق بها. وإن كان لا بد من مراعاة الأمرين، فلنقترح على مجلس الأمناء تكريم الأستاذ فؤاد بجائزة الإنجاز عن مجمل أعماله، ونترك جائزة الرواية لروايتها.",
        },
        {
          type: "speak",
          task: "Tâche 3: حديث متصل",
          prompt:
            "«لا يمكن أن يكون المرء حرا في مجتمع غير حر.» ناقش هذا الرأي، مميزا بين معاني الحرية المختلفة، ثم قدم موقفك مع أمثلة.",
          prepSeconds: 0,
          speakSeconds: 240,
          checklist: [
            "Membedakan makna konsep sejak awal (kebebasan batin dan kebebasan sosial-politik).",
            "Menguji pendapat itu dari tiap makna, dengan contoh sejarah atau pengamatan.",
            "Satu langkah pemikiran yang melampaui pembagian biasa (kebebasan batin pun butuh 'makanan' dari luar).",
            "Kesimpulan yang padat dan berkesan, misalnya dengan kiasan yang tepat.",
          ],
          model:
            "يطرح هذا الرأي سؤالا قديما: هل الحرية شأن داخلي يملكه الإنسان مهما كانت ظروفه، أم أنها علاقة لا تتحقق إلا في مجتمع يضمنها؟ وأظن أن الجواب يتوقف على المعنى الذي نقصده. فإن قصدنا الحرية الداخلية، أي قدرة المرء على أن يفكر ويحكم ويختار موقفه مما يصيبه، فقد عرف التاريخ سجناء كانوا أحرارا بهذا المعنى أكثر من سجانيهم. أما إن قصدنا الحرية بمعناها السياسي والاجتماعي، أي أن يقول المرء ويفعل دون أن يخشى عقابا، فلا شك في أنها لا تكتمل في مجتمع مقيد؛ إذ يتسلل الخوف إلى الكلام، ثم إلى التفكير نفسه، فيتعلم الناس الرقابة الذاتية حتى لا يحتاجوا إلى رقيب. والأخطر في رأيي أن الحرية الداخلية نفسها تحتاج إلى غذاء من الخارج: إلى كتب متاحة، وحوار مفتوح، وتجارب متنوعة. فمن لم يسمع إلا صوتا واحدا يصعب عليه أن يتخيل غيره، فضلا عن أن يختاره. لذلك أرى أن الإنسان قد يبقى حرا في مجتمع غير حر، لكنها حرية القلة الاستثنائية، وثمنها باهظ. أما حرية الأكثرية فلا تقوم إلا بمؤسسات تحميها. وخلاصة القول إن الحرية تولد في الضمير، لكنها لا تعيش طويلا إلا في الهواء الطلق.",
        },
      ],
    },
  ],
};

export const cimaHigher: Exam[] = [cimaA1, cimaA2, cimaB1, cimaB2, cimaC1, cimaC2];
