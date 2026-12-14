import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal TOAFL: banyak soal per jenis tugas, bertahap dari Dasar (bahasa Arab
 * dasar, sekitar skor 350–420) ke Menengah (420–500) dan Mahir (teks setingkat
 * perkuliahan, 500 ke atas). Semua soal, rekaman, dan bacaan ditulis tim Tutur
 * meniru jenis tugas TOAFL di perguruan tinggi Islam Indonesia, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain?: string;
}

// ---------- Pembuat soal per jenis tugas ----------

const SHORT = "حوار قصير";
const LONG = "حوار طويل";
const LECTURE = "محاضرة";
const TARAKIB = "التراكيب";
const TABIR = "التعبير";
const MAIN = "الفكرة الرئيسية";
const DETAIL = "التفاصيل";
const VOCAB = "المفردات";
const INFER = "الاستنتاج";

/** Percakapan pendek: dua giliran bicara, satu pertanyaan. */
const short = (level: Lv, audio: string, prompt: string, opts: string[], explain: string): Question => mc({ task: SHORT, level, audio, prompt, opts, explain });

/** Percakapan panjang dan ceramah: satu rekaman untuk beberapa soal. */
const shared =
  (task: string) =>
  (level: Lv, audio: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, audio, prompt: q, opts, explain }));

const longConv = shared(LONG);
const lecture = shared(LECTURE);

/** التراكيب: lengkapi kalimat dengan bentuk yang benar menurut nahwu-sharaf. */
const tr = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: TARAKIB, level, prompt, opts, explain });

/**
 * التعبير: empat bagian dalam [kurung siku] menjadi pilihan; `wrong` adalah
 * bagian yang salah (opsi pertama, letaknya diputar).
 */
const tb = (level: Lv, sentence: string, wrong: string, explain: string): Question => {
  const parts = [...sentence.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
  return mc({
    task: TABIR,
    level,
    passage: sentence,
    prompt: "Bagian bertanda [ ] mana yang salah dan harus diperbaiki?",
    opts: [wrong, ...parts.filter((p) => p !== wrong)],
    explain,
  });
};

/** Satu bacaan untuk empat soal: gagasan pokok, detail, kosakata, kesimpulan. */
type Item = [prompt: string, opts: string[], explain: string];
const reading = (level: Lv, passage: string, main: Item, detail: Item, vocab: Item, infer: Item): Question[] =>
  ([
    [MAIN, main],
    [DETAIL, detail],
    [VOCAB, vocab],
    [INFER, infer],
  ] as const).map(([task, [prompt, opts, explain]]) => mc({ task, level, passage, prompt, opts, explain }));

// ---------- فهم المسموع: حوار قصير ----------

const shortConversations: Question[] = [
  // Dasar
  short(
    1,
    "رجل: هل تذهبين إلى الجامعة بالحافلة؟ امرأة: لا، أذهب بالسيارة مع أخي، لأن الحافلة مزدحمة دائمًا.",
    "كيف تذهب المرأة إلى الجامعة؟",
    ["بالسيارة مع أخيها", "بالحافلة", "مشيًا على الأقدام", "بالقطار"],
    "Ia menolak 'بالحافلة' lalu berkata أذهب بالسيارة مع أخي. Bus hanya disebut sebagai alasan karena selalu penuh.",
  ),
  short(
    1,
    "امرأة: كم سعر هذا القميص؟ رجل: خمسون ألف روبية، ولكن عليه تخفيض اليوم، فسعره أربعون ألفًا فقط.",
    "بكم يُباع القميص اليوم؟",
    ["أربعون ألف روبية", "خمسون ألف روبية", "تسعون ألف روبية", "عشرة آلاف روبية"],
    "Harga awal 50 ribu, tetapi hari ini ada potongan (تخفيض) sehingga harganya 40 ribu saja.",
  ),
  short(
    1,
    "رجل: أين محمد؟ لم أره في المحاضرة اليوم. امرأة: إنه مريض، فبقي في البيت.",
    "لماذا لم يحضر محمد المحاضرة؟",
    ["لأنه مريض", "لأنه مسافر", "لأنه نسي الموعد", "لأنه في المكتبة"],
    "إنه مريض فبقي في البيت: Muhammad sakit sehingga tinggal di rumah.",
  ),
  // Menengah
  short(
    2,
    "امرأة: هل انتهيتَ من كتابة البحث؟ رجل: ليتني انتهيت! ما زال أمامي فصلان.",
    "ماذا يقصد الرجل؟",
    ["لم ينتهِ من البحث بعد", "انتهى من البحث أمس", "لن يكتب البحث", "كتب فصلين فقط ثم توقف"],
    "ليتني (seandainya aku…) menyatakan harapan yang belum terwujud, dan ما زال أمامي فصلان berarti masih ada dua bab lagi.",
  ),
  short(
    2,
    "رجل: ما رأيك أن نذهب إلى المطعم الجديد الليلة؟ امرأة: فكرة جميلة، لكن عندي امتحان صباح الغد.",
    "ماذا تقصد المرأة؟",
    ["لا تستطيع الذهاب الليلة", "تريد الذهاب الآن", "لا تحب المطعم الجديد", "انتهت من امتحانها"],
    "'فكرة جميلة، لكن…' adalah penolakan halus: ia harus belajar karena besok pagi ada ujian.",
  ),
  short(
    2,
    "امرأة: هل يمكنني أن أستعير قاموسك؟ رجل: طبعًا، لكن أعيديه قبل يوم الخميس، لأني أحتاجه في الدرس.",
    "ماذا يطلب الرجل؟",
    ["أن تعيد القاموس قبل الخميس", "أن تشتري قاموسًا جديدًا", "أن تحضر الدرس معه", "أن تعيد القاموس بعد الخميس"],
    "Ia meminjamkan kamus dengan syarat أعيديه قبل يوم الخميس (kembalikan sebelum Kamis).",
  ),
  // Mahir
  short(
    3,
    "رجل: سمعت أن الدكتور أحمد سيؤجِّل الامتحان. امرأة: لو كان ذلك صحيحًا لأعلنه في موقع الكلية، ولم يُعلَن شيء حتى الآن.",
    "ماذا تستنتج المرأة؟",
    ["الامتحان لم يُؤجَّل على الأرجح", "الامتحان أُجِّل إلى الأسبوع القادم", "الدكتور أحمد أعلن التأجيل", "موقع الكلية لا يعمل"],
    "Kalimat لو… لـ… menunjukkan pengandaian yang tidak terjadi: kalau benar pasti diumumkan, padahal belum ada pengumuman, jadi kemungkinan besar ujian tidak ditunda.",
  ),
  short(
    3,
    "امرأة: ما أجملَ هذه الساعة! لا بدّ أنك اشتريتها بثمن غالٍ. رجل: بالعكس، وجدتها في سوق الأشياء المستعملة بثمن زهيد.",
    "ماذا نفهم من كلام الرجل؟",
    ["اشترى الساعة بثمن رخيص", "اشترى الساعة بثمن غالٍ", "الساعة هدية من صديقه", "لم يشترِ الساعة بعد"],
    "بالعكس (sebaliknya) membantah dugaan 'mahal', dan بثمن زهيد berarti dengan harga sangat murah.",
  ),
  short(
    3,
    "رجل: هل قرأتِ المقالة التي أرسلتها إليك؟ امرأة: ما إن بدأت قراءتها حتى عجزت عن تركها.",
    "ماذا تقصد المرأة؟",
    ["وجدت المقالة ممتعة جدًّا", "لم تبدأ قراءة المقالة", "تركت المقالة لأنها صعبة", "لم تصلها المقالة"],
    "ما إن… حتى… berarti 'begitu… langsung…': begitu mulai membaca ia tidak sanggup berhenti, artinya artikelnya sangat menarik.",
  ),
];

// ---------- فهم المسموع: حوار طويل ----------

const library =
  "رجل: صباح الخير، أريد أن أشترك في مكتبة الجامعة. امرأة: صباح النور، هل أنت طالب جديد؟ رجل: نعم، أدرس في كلية التربية في الفصل الدراسي الأول. امرأة: إذن املأ هذه الاستمارة، وأحضر صورتين وبطاقة الطالب. رجل: هل الاشتراك مجاني؟ امرأة: نعم، هو مجاني للطلاب، ويمكنك أن تستعير ثلاثة كتب لمدة أسبوعين. رجل: وإذا تأخرت في إعادة الكتاب؟ امرأة: تدفع غرامة ألف روبية عن كل يوم.";

const scholarship =
  "امرأة: سمعت أنك حصلت على منحة للدراسة في الأزهر، مبارك! رجل: شكرًا، لكنني ما زلت مترددًا. امرأة: لماذا؟ إنها فرصة لا تتكرر. رجل: أخشى أن أترك أمي وحدها، فهي كبيرة في السن، وقد توفي أبي منذ سنتين. امرأة: أليس لك إخوة؟ رجل: أختي الكبرى تسكن في مدينة أخرى مع زوجها، لكنها قالت إنها مستعدة أن تنتقل إلى بيتنا مدة دراستي. امرأة: إذن المشكلة محلولة، وتستطيع أن تتصل بأمك كل يوم. رجل: معك حق، سأقبل المنحة وأبدأ إجراءات السفر هذا الأسبوع.";

const research =
  "رجل: كيف تسير دراستك عن التعليم الإلكتروني يا سارة؟ امرأة: جمعت البيانات من مئتي طالب في ثلاث جامعات، وكانت النتائج مفاجئة بعض الشيء. رجل: كيف ذلك؟ امرأة: توقعت أن يفضل الطلاب التعلم عن بعد، لأنه يوفر الوقت والمال، لكن أكثر من نصفهم قالوا إنهم يفضلون الجمع بين الحضور في القاعة والتعلم عبر الإنترنت. رجل: وما السبب في رأيهم؟ امرأة: ذكروا أن الحوار المباشر مع الأستاذ والزملاء يساعدهم على الفهم، أما المواد المسجلة فتفيدهم في المراجعة. رجل: هذا يتفق مع ما لاحظته في محاضراتي. هل ستنشرين النتائج؟ امرأة: سأعرضها أولًا في المؤتمر الشهر القادم، ثم أرسلها إلى مجلة علمية بعد أن أستفيد من ملاحظات الحاضرين.";

const longConversations: Question[] = [
  ...longConv(1, library, [
    { q: "ماذا يريد الرجل؟", opts: ["أن يشترك في المكتبة", "أن يشتري كتبًا", "أن يعمل في المكتبة", "أن يدفع غرامة"], explain: "Kalimat pertamanya: أريد أن أشترك في مكتبة الجامعة (ingin menjadi anggota perpustakaan)." },
    { q: "كم كتابًا يستطيع الطالب أن يستعير؟", opts: ["ثلاثة كتب", "كتابين", "أربعة كتب", "كتابًا واحدًا"], explain: "Petugas berkata يمكنك أن تستعير ثلاثة كتب لمدة أسبوعين." },
    { q: "ماذا يحدث إذا تأخر الطالب في إعادة الكتاب؟", opts: ["يدفع غرامة عن كل يوم", "يُمنع من دخول المكتبة", "يدفع ثمن الكتاب", "لا يحدث شيء"], explain: "Keterlambatan dikenai denda (غرامة) seribu rupiah per hari." },
  ]),
  ...longConv(2, scholarship, [
    { q: "لماذا كان الرجل مترددًا في قبول المنحة؟", opts: ["لأنه لا يريد أن يترك أمه وحدها", "لأن المنحة لا تغطي تكاليف السفر", "لأنه لا يحب الدراسة في مصر", "لأن أباه رفض سفره"], explain: "أخشى أن أترك أمي وحدها: ibunya sudah tua dan ayahnya telah wafat, jadi ayahnya tidak mungkin menolak." },
    { q: "كيف حُلَّت المشكلة؟", opts: ["ستنتقل أخته إلى بيت الأسرة", "ستسافر أمه معه", "سيؤجل الدراسة سنة", "سيدرس في جامعة قريبة"], explain: "Kakak perempuannya bersedia pindah ke rumah mereka (تنتقل إلى بيتنا) selama ia belajar." },
    { q: "ماذا قرر الرجل في النهاية؟", opts: ["أن يقبل المنحة", "أن يرفض المنحة", "أن يستشير أخته أولًا", "أن ينتقل إلى مدينة أخرى"], explain: "Penutupnya: سأقبل المنحة وأبدأ إجراءات السفر هذا الأسبوع." },
  ]),
  ...longConv(3, research, [
    { q: "ما النتيجة التي فاجأت الباحثة؟", opts: ["أغلبهم يفضّلون الجمع بين الحضور والإنترنت", "أغلبهم يفضّلون التعلم عن بعد فقط", "أغلبهم لا يستخدمون الإنترنت في الدراسة", "أغلبهم يرفضون الحضور في القاعة"], explain: "Ia menduga mahasiswa lebih suka belajar jarak jauh, ternyata lebih dari separuh memilih gabungan tatap muka dan daring." },
    { q: "بماذا تفيد المواد المسجلة الطلاب بحسب الحوار؟", opts: ["في المراجعة", "في الحوار مع الأستاذ", "في توفير المال فقط", "في الاستعداد للمؤتمر"], explain: "أما المواد المسجلة فتفيدهم في المراجعة: materi rekaman berguna untuk mengulang pelajaran. Dialog langsung justru diperoleh di kelas." },
    { q: "ما الذي ستفعله الباحثة أولًا؟", opts: ["ستعرض النتائج في مؤتمر", "سترسل البحث إلى مجلة علمية", "ستجمع بيانات من جامعات أخرى", "ستلقي محاضرة على الطلاب"], explain: "سأعرضها أولًا في المؤتمر، ثم أرسلها إلى مجلة: jurnal baru dikirimi setelah konferensi." },
  ]),
];

// ---------- فهم المسموع: محاضرة ----------

const arabicLanguage =
  "اللغة العربية من أكثر اللغات انتشارًا في العالم، يتكلمها أكثر من أربعمئة مليون إنسان، وهي اللغة الرسمية في اثنتين وعشرين دولة. وهي أيضًا لغة القرآن الكريم، ولذلك يتعلمها ملايين المسلمين في كل مكان، ومنهم المسلمون في إندونيسيا. وقد اختارت الأمم المتحدة يوم الثامن عشر من ديسمبر يومًا عالميًّا للغة العربية.";

const ibnBattuta =
  "وُلد ابن بطوطة في مدينة طنجة بالمغرب سنة ألف وثلاثمئة وأربع للميلاد. خرج من بلده وهو في الحادية والعشرين من عمره لأداء فريضة الحج، ولكن رحلته لم تنتهِ في مكة، بل استمرت نحو تسع وعشرين سنة. زار خلالها بلادًا كثيرة في إفريقيا وآسيا، ووصل إلى الهند والصين، بل مرّ بجزيرة سومطرة وزار مملكة سامودرا باساي. وعندما عاد إلى المغرب أمر السلطان بتدوين رحلته، فأملاها على كاتب اسمه ابن جُزَيّ، فخرج كتابه المشهور «تحفة النظار في غرائب الأمصار وعجائب الأسفار».";

const loanwords =
  "سنتحدث اليوم عن ظاهرة الاقتراض اللغوي، أي انتقال الكلمات من لغة إلى أخرى. فاللغات لا تعيش في عزلة، بل تتأثر بالاحتكاك بين الشعوب عن طريق التجارة والدين والتعليم. وخير مثال على ذلك اللغة الإندونيسية التي دخلتها مئات الكلمات العربية منذ وصول التجار المسلمين إلى الأرخبيل. غير أن هذه الكلمات لم تبقَ على حالها، فبعضها تغيّر نطقه ليوافق النظام الصوتي الإندونيسي، وبعضها تغيّر معناه تغيرًا واضحًا؛ فكلمة «كَلِمة» مثلًا صارت تدل في الإندونيسية على الجملة، لا على اللفظ المفرد. ويرى بعض الباحثين أن دراسة هذه التغيرات تكشف لنا كثيرًا عن تاريخ العلاقات الثقافية بين العرب وشعوب جنوب شرق آسيا.";

const lectures: Question[] = [
  ...lecture(1, arabicLanguage, [
    { q: "ما موضوع المحاضرة؟", opts: ["مكانة اللغة العربية وانتشارها", "تاريخ الأمم المتحدة", "المسلمون في إندونيسيا", "تعلم اللغات الأجنبية"], explain: "Seluruh isi membahas luasnya penyebaran dan kedudukan bahasa Arab; PBB dan Indonesia hanya disebut sekilas." },
    { q: "كم عدد الدول التي تتخذ العربية لغة رسمية؟", opts: ["اثنتان وعشرون دولة", "اثنتا عشرة دولة", "ثماني عشرة دولة", "أربعون دولة"], explain: "اللغة الرسمية في اثنتين وعشرين دولة = 22 negara. Angka 18 adalah tanggal hari bahasa Arab." },
    { q: "متى يُحتفَل باليوم العالمي للغة العربية؟", opts: ["في الثامن عشر من ديسمبر", "في الثاني والعشرين من ديسمبر", "في الثامن عشر من نوفمبر", "في الأول من ديسمبر"], explain: "PBB memilih tanggal 18 Desember sebagai Hari Bahasa Arab Sedunia." },
  ]),
  ...lecture(2, ibnBattuta, [
    { q: "لماذا خرج ابن بطوطة من بلده أول مرة؟", opts: ["لأداء فريضة الحج", "للتجارة في الهند", "لزيارة سومطرة", "لطلب العلم في الصين"], explain: "خرج من بلده… لأداء فريضة الحج; India, China, dan Sumatra baru dikunjungi kemudian." },
    { q: "كم سنة استمرت رحلته تقريبًا؟", opts: ["تسعًا وعشرين سنةً", "إحدى وعشرين سنةً", "ثلاثين سنةً", "تسعَ سنواتٍ"], explain: "استمرت نحو تسع وعشرين سنة. Angka 21 adalah usianya ketika berangkat." },
    { q: "كيف دُوِّنت رحلة ابن بطوطة؟", opts: ["أملاها على كاتب اسمه ابن جزي", "كتبها ابن بطوطة بيده في أثناء السفر", "كتبها سلطان المغرب", "دوّنها ملك سامودرا باساي"], explain: "Atas perintah sultan, Ibnu Battuta mendiktekan (أملاها) kisahnya kepada penulis bernama Ibnu Juzay." },
  ]),
  ...lecture(3, loanwords, [
    { q: "ما الفكرة الرئيسية للمحاضرة؟", opts: ["انتقال الكلمات بين اللغات وما يطرأ عليها من تغيّر", "تاريخ التجارة في جنوب شرق آسيا", "قواعد النطق في اللغة الإندونيسية", "طرق تعليم اللغة العربية"], explain: "Topiknya ظاهرة الاقتراض اللغوي (peminjaman kata) beserta perubahan bunyi dan maknanya; bahasa Indonesia hanya contoh." },
    { q: "لماذا ذكر المحاضر كلمة «كلمة»؟", opts: ["مثالًا على تغيّر معنى الكلمة المقترضة", "مثالًا على تغيّر النطق", "لأنها أقدم كلمة عربية في الإندونيسية", "لأن معناها لم يتغير"], explain: "'kalimat' dalam bahasa Indonesia berarti kalimat lengkap (جملة), bukan satu kata (لفظ مفرد): contoh perubahan makna." },
    { q: "ماذا تكشف دراسة الكلمات المقترضة بحسب بعض الباحثين؟", opts: ["تاريخ العلاقات الثقافية بين الشعوب", "عدد التجار المسلمين", "أصل اللغة العربية", "قواعد النحو الإندونيسي"], explain: "تكشف… عن تاريخ العلاقات الثقافية بين العرب وشعوب جنوب شرق آسيا." },
  ]),
];

// ---------- التراكيب والتعبير الكتابي: التراكيب ----------

const tarakib: Question[] = [
  // Dasar
  tr(1, "زارَ الطبيبُ ______ في المستشفى.", ["المريضَيْنِ", "المريضانِ", "المريضُ", "المريضِ"], "Maf'ul bih harus manshub. Isim mutsanna dinashabkan dengan ya' dan nun: المريضَيْنِ. المريضانِ adalah bentuk rafa', المريضُ/المريضِ salah i'rab."),
  tr(1, "لَعَلَّ ______ يَنْزِلُ اليومَ.", ["المطرَ", "المطرُ", "المطرِ", "مطرٌ"], "لعلّ termasuk إنّ وأخواتها: isimnya manshub dan khabarnya marfu'. Jadi المطرَ dengan fathah."),
  tr(1, "صارَ الماءُ ______ في الثلاجةِ.", ["باردًا", "باردٌ", "باردٍ", "الباردُ"], "صار termasuk كان وأخواتها: isimnya marfu' (الماءُ) dan khabarnya manshub: باردًا."),
  tr(1, "في الفصلِ ثلاثةُ ______.", ["طلابٍ", "طالبٍ", "طالبانِ", "طلابًا"], "Ma'dud bilangan 3–10 berbentuk jamak dan majrur sebagai mudhaf ilaih: ثلاثةُ طلابٍ. Mufradnya طالب mudzakkar, maka bilangannya berta' marbuthah."),
  tr(1, "سافرَ أبي إلى ______ بالطائرةِ.", ["القاهرةِ", "القاهرةُ", "القاهرةَ", "قاهرةٍ"], "Isim setelah huruf jar (إلى) majrur, dan nama kota ini selalu memakai ال: إلى القاهرةِ."),
  // Menengah
  tr(2, "الطلابُ لن ______ عن الدرسِ.", ["يتأخَّروا", "يتأخَّرون", "يتأخَّرُ", "يتأخَّرْنَ"], "يتأخرون termasuk الأفعال الخمسة; setelah لن (nashab) nun-nya dibuang: يتأخَّروا. يتأخَّرْنَ untuk jamak muannats, tidak cocok dengan الطلابُ."),
  tr(2, "رجعَ الجنودُ إلى بلادِهم ______.", ["منتصرينَ", "منتصرون", "منتصرٍ", "المنتصرون"], "Hal (keterangan keadaan) manshub dan nakirah. Jamak mudzakkar salim dinashabkan dengan ya': منتصرينَ."),
  tr(2, "قرأتُ قصةً ______.", ["جميلةً", "جميلةٌ", "الجميلةَ", "جميلًا"], "Na'at mengikuti man'ut dalam i'rab, jenis, dan nakirah/ma'rifah: قصةً (manshub, muannats, nakirah) → جميلةً."),
  tr(2, "اشتريتُ خمسةَ عشرَ ______.", ["قلمًا", "أقلامًا", "قلمٍ", "أقلامٍ"], "Tamyiz bilangan 11–99 berbentuk mufrad dan manshub: خمسةَ عشرَ قلمًا."),
  tr(2, "سلَّمْتُ على ______ محمدٍ.", ["أبي", "أبو", "أبا", "أبَ"], "أب termasuk الأسماء الخمسة: saat menjadi mudhaf, rafa' dengan waw, nashab dengan alif, jar dengan ya'. Setelah على harus majrur: أبي محمدٍ."),
  // Mahir
  tr(3, "قضيتُ في مكةَ ______ أيامٍ.", ["سبعةَ", "سبعَ", "سبعةُ", "سبعِ"], "Mufrad أيام adalah يوم (mudzakkar), jadi bilangan 3–10 harus muannats: سبعة. Ia menjadi zharf zaman sehingga manshub: سبعةَ أيامٍ."),
  tr(3, "كم ______ في فصلِكم؟", ["طالبًا", "طالبٍ", "طلابًا", "طالبٌ"], "Tamyiz كم الاستفهامية berbentuk mufrad manshub: كم طالبًا؟ (majrur hanya bila كم didahului huruf jar)."),
  tr(3, "فرحَ الطلابُ بالنجاحِ ______ كبيرًا.", ["فرحًا", "فرحٌ", "فرحٍ", "فرحانَ"], "Mashdar dari fi'il yang sama sebagai المفعول المطلق selalu manshub; di sini menjelaskan jenis karena diikuti na'at كبيرًا: فرحًا كبيرًا."),
  tr(3, "كُتِبَتِ ______ بخطٍّ جميلٍ.", ["الرسالةُ", "الرسالةَ", "الرسالةِ", "رسالتَيْنِ"], "Fi'il mabni majhul (كُتِبَتْ) diikuti نائب الفاعل yang marfu': الرسالةُ. Ta' ta'nits pada fi'il cocok dengan الرسالة."),
  tr(3, "حضرَ الطلابُ إلا ______.", ["خالدًا", "خالدٌ", "خالدٍ", "خالدانِ"], "Kalimat istitsna' tamm mujab (lengkap dan positif): mustatsna setelah إلا wajib manshub: إلا خالدًا."),
];

// ---------- التراكيب والتعبير الكتابي: التعبير ----------

const tabir: Question[] = [
  // Dasar
  tb(1, "[سافرَ] [عائشةُ] [مع] [أسرتِها] إلى جاكرتا.", "سافرَ", "Fa'il muannats hakiki (عائشة) yang langsung mengikuti fi'il mewajibkan ta' ta'nits: سافرتْ عائشةُ."),
  tb(1, "هذا [الكتابُ] [مفيدٌ] [للطلابِ] [المجتهدون].", "المجتهدون", "Na'at mengikuti man'ut yang majrur (للطلابِ). Jamak mudzakkar salim majrur dengan ya': المجتهدين."),
  tb(1, "[في] [البيتِ] [ثلاثةُ] [غرفٍ] واسعةٍ.", "ثلاثةُ", "Mufrad غرف adalah غرفة (muannats), maka bilangan 3–10 harus mudzakkar: ثلاثُ غرفٍ."),
  tb(1, "[إنَّ] [المعلمُ] [يشرحُ] [الدرسَ] بوضوحٍ.", "المعلمُ", "Isim إنَّ harus manshub: إنَّ المعلمَ. Khabarnya adalah jumlah fi'liyah يشرحُ الدرسَ."),
  // Menengah
  tb(2, "[كانَ] [الطلابُ] [مجتهدون] [في] دراستِهم.", "مجتهدون", "Khabar كان manshub; jamak mudzakkar salim dinashabkan dengan ya': كان الطلابُ مجتهدين."),
  tb(2, "[المسلمونَ] [لم] [يتركون] [الصلاةَ] في السفرِ.", "يتركون", "لم menjazmkan fi'il mudhari'. Untuk الأفعال الخمسة tanda jazmnya membuang nun: لم يتركوا."),
  tb(2, "[قابلتُ] [مهندسَيْنِ] [اثنانِ] [في] المصنعِ.", "اثنانِ", "اثنان di sini menjadi na'at bagi مهندسَيْنِ (maf'ul bih, manshub), jadi ikut manshub dengan ya': اثنينِ."),
  tb(2, "دخلَ الأستاذُ [الفصلَ] [مبتسمٌ] [وسلَّمَ] [على] الطلابِ.", "مبتسمٌ", "Kata yang menerangkan keadaan pelaku saat beraksi adalah hal, wajib manshub: مبتسمًا."),
  // Mahir
  tb(3, "[قرأتُ] [عشرينَ] [كتبًا] [خلالَ] العطلةِ.", "كتبًا", "Tamyiz bilangan 11–99 harus mufrad manshub, bukan jamak: عشرينَ كتابًا."),
  tb(3, "[صلَّيتُ] [في] [مساجدٍ] [كثيرةٍ] في إسطنبول.", "مساجدٍ", "مساجد berpola صيغة منتهى الجموع, termasuk الممنوع من الصرف: tanpa tanwin dan majrur dengan fathah: في مساجدَ."),
  tb(3, "[حفظَ] [أخي] [سبعةَ] [سُوَرٍ] من القرآنِ.", "سبعةَ", "Mufrad سُوَر adalah سورة (muannats), maka bilangan harus mudzakkar: سبعَ سُوَرٍ."),
  tb(3, "[كُتِبَ] [الدرسَ] [على] [السبورةِ] بخطٍّ واضحٍ.", "الدرسَ", "Setelah fi'il mabni majhul, kata benda yang menggantikan fa'il adalah نائب الفاعل yang marfu': كُتِبَ الدرسُ."),
];

// ---------- فهم المقروء ----------

const pesantren =
  "المعهد الإسلامي مدرسة داخلية منتشرة في إندونيسيا. يسكن الطلاب في المعهد ليلًا ونهارًا، ويتعلمون فيه القرآن الكريم والحديث والفقه واللغة العربية، إلى جانب العلوم العامة مثل الرياضيات والعلوم الطبيعية. يبدأ يوم الطالب قبل الفجر، فيصلي مع الجماعة، ثم يحفظ القرآن، وبعد ذلك يذهب إلى الفصل. وفي المساء يراجع دروسه مع أصدقائه. ويتعلم الطلاب في المعهد أيضًا الاعتمادَ على النفس، فهم يغسلون ملابسهم وينظفون غرفهم بأنفسهم.";

const mudik =
  "قبل عيد الفطر من كل عام يسافر ملايين الإندونيسيين من المدن الكبرى إلى قراهم ليحتفلوا بالعيد مع آبائهم وأقاربهم، ويُسمّى هذا السفر «مودِك». وتزدحم الطرق ومحطات القطار والمطارات في تلك الأيام ازدحامًا شديدًا، ولذلك تشتري كثير من الأسر تذاكر السفر قبل العيد بشهرين أو ثلاثة. وبعد صلاة العيد يزور الناس بيوت الجيران والأقارب، ويطلب بعضهم من بعض العفو والمسامحة.";

const camel =
  "يُسمّى الجمل «سفينة الصحراء»، لأنه يستطيع أن يقطع مسافات طويلة في الرمال الحارة. ويَصْبِر الجمل على العطش أيامًا كثيرة، فإذا وجد الماء شرب كمية كبيرة في وقت قصير. وفي سنامه يخزّن الدهن، فيستفيد منه عندما لا يجد طعامًا. وقد اعتمد العرب قديمًا على الجمل في السفر والتجارة، وشربوا لبنه، وصنعوا من وبره الملابس والخيام.";

const baytAlHikmah =
  "في القرن الثالث الهجري أصبحت بغداد عاصمة العلم في العالم، ويرجع ذلك إلى حدٍّ كبير إلى «بيت الحكمة» الذي أسسه الخلفاء العباسيون. كان بيت الحكمة مكتبة ضخمة ومركزًا للترجمة والبحث في آنٍ واحد، فقد اجتمع فيه علماء من أديان ولغات مختلفة لترجمة كتب الطب والفلك والرياضيات والفلسفة من اليونانية والفارسية والسريانية إلى العربية. ولم يقتصر عملهم على النقل، بل شرحوا تلك الكتب وصححوا ما فيها من أخطاء وأضافوا إليها اكتشافات جديدة. ومن العلماء الذين عملوا فيه الخوارزمي الذي يُنسب إليه علم الجبر. وظل بيت الحكمة مَنارةً للعلم حتى دمّره المغول عندما اجتاحوا بغداد سنة ستمئة وست وخمسين للهجرة.";

const plastic =
  "تُعدّ النفايات البلاستيكية من أخطر المشكلات البيئية في عصرنا. فالبلاستيك مادة رخيصة وخفيفة، ولذلك يكثر استعماله في الأكياس والزجاجات وأغلفة الطعام. لكن المشكلة أن البلاستيك لا يَتَحَلَّل إلا بعد مئات السنين، فيبقى في التربة والأنهار، ويصل كثير منه إلى البحار، حيث تبتلعه الأسماك والسلاحف ظنًّا منها أنه طعام. وقد بدأت بعض المدن الإندونيسية تمنع المتاجر من تقديم الأكياس البلاستيكية مجانًا، وتشجع المواطنين على حمل أكياس من القماش. ويرى الخبراء أن هذه الخطوات مفيدة، ولكنها لا تكفي ما لم يتغير سلوك الناس أنفسهم.";

const sleep =
  "أثبتت دراسات حديثة أن النوم ليس وقتًا ضائعًا كما يظن بعض الطلاب، بل هو مرحلة ضرورية لتثبيت المعلومات في الذاكرة. ففي أثناء النوم يعيد الدماغ ترتيب ما تعلمه الإنسان في النهار، وينقل المعلومات المهمة من الذاكرة القصيرة إلى الذاكرة الطويلة. وفي إحدى التجارب طُلب من مجموعتين من الطلاب أن تحفظا قائمة من الكلمات، فنامت المجموعة الأولى ثماني ساعات، وسَهِرَت الثانية طوال الليل. وفي الصباح تذكرت المجموعة الأولى عددًا من الكلمات أكبر بكثير مما تذكرته الثانية. ولذلك ينصح الباحثون الطلاب بألّا يسهروا ليلة الامتحان.";

const ibnKhaldun =
  "يُعدّ عبد الرحمن بن خلدون من أوائل المفكرين الذين حاولوا تفسير قيام الدول وسقوطها تفسيرًا علميًّا. ففي مقدمته الشهيرة يرى أن الدولة تمر بأطوار تشبه أطوار عمر الإنسان، تبدأ بالنشأة ثم القوة ثم الترف ثم الهرم والانهيار. ويجعل ابن خلدون «العصبية»، أي رابطة التضامن بين أفراد الجماعة، محورَ هذا التفسير؛ فالجماعة البدوية التي تجمعها عصبية قوية تستطيع أن تتغلب على غيرها وتؤسس دولة. غير أن الحكام بعد أن يستقروا في المدن وينعموا بالترف تضعف عصبيتهم شيئًا فشيئًا، فيعتمدون على الجنود المأجورين بدلًا من أبناء قومهم، حتى تأتي جماعة أخرى أشد عصبية فتَنْتَزِع منهم الملك. ويرى ابن خلدون أن عمر الدولة في الغالب لا يتجاوز ثلاثة أجيال، أي نحو مئة وعشرين سنة. وقد عدّه كثير من الباحثين المعاصرين رائدًا لعلم الاجتماع، لأنه بحث في الظواهر الاجتماعية بوصفها خاضعة لقوانين يمكن اكتشافها، لا مجرد أحداث متفرقة.";

const machineTranslation =
  "شهدت الترجمة الآلية في العقد الأخير تقدمًا لافتًا بفضل الشبكات العصبية التي تتعلم من ملايين النصوص المترجمة. ومع ذلك ما زالت الترجمة من العربية وإليها تواجه صعوبات خاصة. فالعربية تُكتب في الغالب من غير حركات، فتحتمل الكلمة الواحدة أكثر من قراءة؛ فكلمات «عِلْم» و«عَلَم» و«عُلِمَ» تُكتب كلها بالحروف نفسها، ولا يميز بينها إلا السياق. يضاف إلى ذلك أن الفجوة بين الفصحى واللهجات المحكية واسعة، وأن أغلب ما يُكتب على الإنترنت بالعامية لا تتوافر له نصوص مترجمة كافية لتدريب الأنظمة. ولهذا يرى المتخصصون أن المترجم البشري لن يُستغنى عنه قريبًا، ولا سيما في النصوص الدينية والأدبية التي يتوقف فهمها على دقائق المعنى، وإن كانت الآلة قد أصبحت عونًا لا غنى عنه في الترجمات اليومية السريعة.";

const waqf =
  "الوقف من أقدم المؤسسات الاجتماعية في الحضارة الإسلامية، ومعناه حبس الأصل وتسبيل المنفعة؛ أي أن يُخرج المالك أرضًا أو بناءً من ملكه، فلا يُباع ولا يُورَث، وتُصرف غَلَّته على وجوه الخير. وقد موّلت الأوقاف عبر القرون المساجد والمدارس والمستشفيات، بل امتدت إلى أغراض قد تبدو غريبة اليوم، كرعاية الحيوانات المريضة وتزويج الفقراء. غير أن كثيرًا من الأوقاف في العصر الحديث تحولت إلى أراضٍ مهملة لا تدرّ دخلًا، بسبب ضعف الإدارة وغياب السجلات الدقيقة. ومن هنا ظهرت فكرة «الوقف المنتج» الذي يُستثمر فيه الأصل في مشروعات زراعية أو تجارية، ثم يُصرف ربحه على المستحقين، فيبقى الأصل محفوظًا ويزداد نفعه. وتسعى هيئة الأوقاف الإندونيسية إلى نشر هذه الفكرة، وتشجع كذلك وقف النقود الذي يتيح لصغار المتبرعين المشاركة في الخير ولو بمبالغ يسيرة.";

const passages: Question[] = [
  // Dasar
  ...reading(
    1,
    pesantren,
    ["ما الفكرة الرئيسية للنص؟", ["الحياة والدراسة في المعهد الإسلامي", "تاريخ التعليم في إندونيسيا", "طريقة حفظ القرآن الكريم", "أهمية الرياضيات والعلوم"], "Seluruh teks menggambarkan kehidupan dan pelajaran santri di pesantren; hafalan Qur'an dan matematika hanya rincian."],
    ["متى يبدأ يوم الطالب في المعهد؟", ["قبل الفجر", "بعد الظهر", "في المساء", "بعد الذهاب إلى الفصل"], "يبدأ يوم الطالب قبل الفجر; ke kelas baru setelah shalat dan hafalan."],
    ["ما معنى «الاعتماد على النفس» في النص؟", ["أن يقوم الإنسان بأموره بنفسه", "أن يعتمد على أصدقائه في كل شيء", "أن يحب نفسه كثيرًا", "أن يعيش وحده بعيدًا عن الناس"], "Contohnya langsung disebut: mencuci baju dan membersihkan kamar sendiri (بأنفسهم), yaitu mandiri."],
    ["يُفهم من النص أن يوم الطالب في المعهد ...", ["مليء بأنشطة منظمة", "فيه وقت فراغ طويل", "يبدأ بالنوم بعد صلاة الفجر", "يخلو من اللقاء بالأصدقاء"], "Hari santri diatur dari sebelum subuh hingga malam: shalat, hafalan, kelas, muraja'ah. Ia justru belajar bersama teman di malam hari."],
  ),
  ...reading(
    1,
    mudik,
    ["ما الفكرة الرئيسية للنص؟", ["عادة السفر إلى القرى في عيد الفطر", "مشكلات المواصلات في المدن الكبرى", "طريقة صلاة العيد", "أسعار تذاكر القطار"], "Teks menjelaskan tradisi mudik: pulang ke kampung untuk berlebaran bersama keluarga."],
    ["لماذا تشتري كثير من الأسر التذاكر مبكرًا؟", ["لأن وسائل السفر تزدحم كثيرًا قبل العيد", "لأن الحكومة تطلب ذلك", "لأنهم يسافرون بعد العيد بشهرين", "لأن القطارات تتوقف في رمضان"], "ولذلك (karena itu) menghubungkan pembelian tiket lebih awal dengan padatnya jalan, stasiun, dan bandara."],
    ["ما معنى كلمة «أقاربهم» في النص؟", ["أفراد عائلاتهم", "جيرانهم في المدينة", "زملاؤهم في العمل", "ضيوفهم من البلاد الأخرى"], "أقارب (jamak قريب) adalah kerabat, anggota keluarga besar."],
    ["يُفهم من النص أن ...", ["كثيرًا من سكان المدن الكبرى أصلهم من القرى", "سكان القرى ينتقلون إلى المدن في العيد", "الناس لا يزورون جيرانهم في العيد", "السفر في أيام العيد سهل ومريح"], "Mereka pulang ke قراهم (desa mereka) untuk menemui orang tua, berarti asal mereka dari desa. Pilihan lain bertentangan dengan teks."],
  ),
  ...reading(
    1,
    camel,
    ["ما الفكرة الرئيسية للنص؟", ["قدرة الجمل على الحياة في الصحراء وفائدته للعرب", "طريقة صنع الخيام", "السفن في البحر", "تجارة العرب في العصر الحديث"], "Teks membahas daya tahan unta di gurun dan manfaatnya bagi orang Arab; 'kapal' hanya julukan."],
    ["ماذا يخزّن الجمل في سنامه؟", ["الدهن", "الماء", "اللبن", "الرمل"], "وفي سنامه يخزّن الدهن. Anggapan umum bahwa punuk berisi air tidak sesuai teks."],
    ["ما معنى كلمة «يَصْبِر» في النص؟", ["يتحمّل", "يشرب", "يخاف", "يبحث"], "يصبر على العطش = tahan menanggung haus, sinonimnya يتحمّل."],
    ["يُفهم من النص أن العرب قديمًا ...", ["كانوا يستفيدون من الجمل في نواحٍ كثيرة من حياتهم", "لم يكونوا يسافرون أبدًا", "كانوا يصنعون السفن من وبر الجمل", "كانوا يأكلون سنام الجمل فقط"], "Unta dipakai untuk bepergian, berdagang, diminum susunya, dan bulunya dibuat pakaian serta kemah: banyak sisi kehidupan."],
  ),
  // Menengah
  ...reading(
    2,
    baytAlHikmah,
    ["ما الفكرة الرئيسية للنص؟", ["دور بيت الحكمة في نهضة العلم في بغداد", "حياة العالم الخوارزمي", "سقوط بغداد على يد المغول", "اللغات القديمة في الشرق"], "Fokusnya peran Baitul Hikmah; al-Khawarizmi dan serangan Mongol hanya rincian."],
    ["ماذا فعل علماء بيت الحكمة بالكتب المترجمة غير نقلها؟", ["شرحوها وصححوا أخطاءها وأضافوا إليها", "باعوها للتجار", "أعادوها إلى اليونان", "ترجموها إلى الفارسية"], "لم يقتصر عملهم على النقل، بل شرحوا… وصححوا… وأضافوا. Bahasa Persia justru salah satu bahasa sumber."],
    ["كلمة «مَنارة» في الفقرة الأخيرة أقرب معنى إلى ...", ["مركز يُشِعّ منه العلم", "مئذنة المسجد", "مصباح الشارع", "قصر الخليفة"], "Di sini منارة dipakai secara kiasan: sumber cahaya ilmu, bukan menara masjid secara harfiah."],
    ["يُفهم من النص أن ...", ["الحضارة الإسلامية استفادت من علوم الأمم الأخرى", "العلماء المسلمين رفضوا كتب اليونان", "بيت الحكمة ما زال قائمًا اليوم", "علم الجبر نشأ في اليونان"], "Penerjemahan dari Yunani, Persia, dan Suryani menunjukkan peradaban Islam mengambil ilmu bangsa lain. Baitul Hikmah sudah dihancurkan Mongol."],
  ),
  ...reading(
    2,
    plastic,
    ["ما الفكرة الرئيسية للنص؟", ["خطر النفايات البلاستيكية وطرق الحدّ منها", "صناعة البلاستيك في إندونيسيا", "حياة السلاحف في البحر", "أسعار الأكياس في المتاجر"], "Teks menjelaskan bahaya sampah plastik lalu langkah untuk menguranginya."],
    ["لماذا تبتلع الأسماك والسلاحف البلاستيك؟", ["لأنها تظنه طعامًا", "لأنه رخيص", "لأنه يتحلل بسرعة", "لأن البحار لا طعام فيها"], "ظنًّا منها أنه طعام: hewan laut mengira plastik itu makanan."],
    ["ما معنى «يَتَحَلَّل» في النص؟", ["يتفتّت ويختفي بشكل طبيعي", "يزداد حجمًا", "يُصنع من جديد", "يصبح أغلى ثمنًا"], "تحلّل = terurai secara alami. Plastik baru terurai setelah ratusan tahun, karena itu menumpuk."],
    ["يُفهم من الجملة الأخيرة أن الخبراء يرون ...", ["أن نجاح الحل يعتمد على وعي الناس وسلوكهم", "أن منع الأكياس يحل المشكلة كاملة", "أن البلاستيك غير ضار", "أن أكياس القماش أخطر من البلاستيك"], "لا تكفي ما لم يتغير سلوك الناس: aturan saja tidak cukup tanpa perubahan perilaku masyarakat."],
  ),
  ...reading(
    2,
    sleep,
    ["ما الفكرة الرئيسية للنص؟", ["أثر النوم في تثبيت المعلومات", "أسباب السهر عند الطلاب", "طريقة حفظ قوائم الكلمات", "أنواع الذاكرة عند الحيوانات"], "Inti teks: tidur penting untuk menguatkan ingatan, dibuktikan dengan percobaan."],
    ["ماذا حدث للمجموعة التي سهرت طوال الليل؟", ["تذكرت كلمات أقل من المجموعة الأولى", "تذكرت كلمات أكثر من المجموعة الأولى", "نامت ثماني ساعات", "لم تشارك في الاختبار"], "Kelompok pertama (yang tidur) mengingat jauh lebih banyak, berarti kelompok begadang mengingat lebih sedikit."],
    ["ما معنى كلمة «سَهِرَت» في النص؟", ["بقيت مستيقظة", "نامت مبكرًا", "سافرت", "درست في الصباح"], "سهر = begadang, tetap terjaga di malam hari; kebalikan dari kelompok yang tidur delapan jam."],
    ["يُفهم من النص أن الطالب الذي يسهر ليلة الامتحان ...", ["قد ينسى كثيرًا مما حفظه", "يحصل دائمًا على أعلى الدرجات", "لا يحتاج إلى المراجعة", "يتذكر أكثر من غيره"], "Tanpa tidur, informasi tidak berpindah ke ingatan jangka panjang, sehingga peneliti menyarankan tidak begadang."],
  ),
  // Mahir
  ...reading(
    3,
    ibnKhaldun,
    ["ما الفكرة الرئيسية للنص؟", ["تفسير ابن خلدون لقيام الدول وسقوطها", "حياة ابن خلدون ورحلاته", "تاريخ الدولة العباسية", "الفرق بين البدو والحضر في اللباس"], "Teks memaparkan teori Ibnu Khaldun tentang tahap-tahap negara dan peran 'ashabiyah."],
    ["ما الذي يؤدي إلى ضعف العصبية عند الحكام بحسب النص؟", ["الاستقرار في المدن والتنعم بالترف", "كثرة الحروب مع البدو", "قلة عدد السكان", "اعتمادهم على أبناء قومهم"], "بعد أن يستقروا في المدن وينعموا بالترف تضعف عصبيتهم. Mereka justru beralih dari kaumnya ke tentara bayaran."],
    ["كلمة «تَنْتَزِع» في النص أقرب معنى إلى ...", ["تأخذ بالقوة", "تمنح", "تحمي", "تشتري"], "انتزع = mencabut atau merebut dengan paksa: kelompok yang lebih kuat merebut kekuasaan."],
    ["يُفهم من النص أن ابن خلدون ينظر إلى التاريخ على أنه ...", ["يسير وفق قوانين يمكن فهمها", "سلسلة من المصادفات لا يمكن تفسيرها", "يتوقف على إرادة حاكم واحد", "لا علاقة له بالمجتمع"], "Ia meneliti gejala sosial بوصفها خاضعة لقوانين يمكن اكتشافها, bukan peristiwa acak."],
  ),
  ...reading(
    3,
    machineTranslation,
    ["ما الفكرة الرئيسية للنص؟", ["صعوبات الترجمة الآلية للعربية رغم تقدمها", "تاريخ الترجمة في العصر العباسي", "طريقة كتابة الحركات العربية", "الفرق بين اللهجات العربية"], "Teks mengakui kemajuan terjemahan mesin, lalu menguraikan kesulitan khusus bahasa Arab."],
    ["لماذا تحتمل الكلمة العربية المكتوبة أكثر من قراءة؟", ["لأنها تُكتب غالبًا بلا حركات", "لأن حروفها كثيرة", "لأنها تُكتب من اليمين إلى اليسار", "لأن معناها لا يتغير"], "تُكتب في الغالب من غير حركات, sehingga علم bisa dibaca عِلْم, عَلَم, atau عُلِمَ."],
    ["عبارة «لن يُستغنى عنه» تعني أن المترجم البشري ...", ["سيظل مطلوبًا", "سيصبح غنيًّا", "سيُستبدل بالآلة", "سيتوقف عن العمل"], "استغنى عن = tidak lagi membutuhkan. Dinafikan dengan لن, artinya penerjemah manusia tetap dibutuhkan."],
    ["يُفهم من النص أن الآلة ...", ["تصلح للترجمات اليومية أكثر من النصوص الأدبية", "تتفوق على الإنسان في ترجمة الشعر", "لا تُستعمل في الترجمة اليومية", "تفهم اللهجات أفضل من الفصحى"], "Mesin disebut عونًا لا غنى عنه untuk terjemahan harian, sedangkan teks agama dan sastra masih butuh manusia."],
  ),
  ...reading(
    3,
    waqf,
    ["ما الفكرة الرئيسية للنص؟", ["مفهوم الوقف وتطويره ليصبح منتجًا", "تاريخ بناء المساجد في إندونيسيا", "أحكام الميراث في الإسلام", "طرق الزراعة الحديثة"], "Teks menjelaskan pengertian wakaf, masalahnya kini, lalu gagasan wakaf produktif."],
    ["ما سبب تحوّل كثير من الأوقاف إلى أراضٍ مهملة؟", ["ضعف الإدارة وغياب السجلات الدقيقة", "كثرة المتبرعين", "ارتفاع أسعار الأراضي", "منع الحكومة للوقف"], "بسبب ضعف الإدارة وغياب السجلات الدقيقة disebut langsung sebagai penyebab."],
    ["كلمة «غَلَّته» في النص أقرب معنى إلى ...", ["ما ينتج عنه من دخل", "ثمن بيعه", "مالكه الأول", "الضرائب المفروضة عليه"], "غلّة = hasil atau pendapatan dari harta. Harta wakaf sendiri tidak boleh dijual (لا يُباع)."],
    ["يُفهم من النص أن وقف النقود ...", ["يوسّع دائرة المشاركين في الوقف", "مقصور على الأغنياء", "يؤدي إلى بيع الأصل", "يحل محل المساجد"], "Wakaf uang memungkinkan donatur kecil ikut serta ولو بمبالغ يسيرة, jadi pesertanya makin luas."],
  ),
];

/** Kelompokkan bacaan per jenis tugas; urutan Dasar ke Mahir tetap terjaga. */
const readingByTask = [MAIN, DETAIL, VOCAB, INFER].flatMap((t) => passages.filter((q) => q.task === t));

export const toaflBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...shortConversations, ...longConversations, ...lectures, ...tarakib, ...tabir, ...readingByTask],
  taskGroups: [
    { name: "فهم المسموع", tasks: [SHORT, LONG, LECTURE] },
    { name: "التراكيب والتعبير الكتابي", tasks: [TARAKIB, TABIR] },
    { name: "فهم المقروء", tasks: [MAIN, DETAIL, VOCAB, INFER] },
  ],
  taskAlias: {
    "Istima'": SHORT,
    الاستماع: SHORT,
    Tarakib: TARAKIB,
    "تحديد الخطأ": TABIR,
    "Qira'ah": DETAIL,
    القراءة: DETAIL,
  },
};
