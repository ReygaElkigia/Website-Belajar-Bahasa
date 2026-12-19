import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CIMA B2 (Avancé): 9 soal per jenis tugas objektif, 6 tugas per jenis
 * tulisan, dan 6 tugas per jenis lisan, bertahap dari Dasar (B2 bawah: berita dan
 * percakapan kerja dengan informasi yang jelas) ke Mahir (B2 atas: wawancara, artikel
 * opini, dan pengumuman resmi dengan syarat, pengecualian, dan sikap penulis). Bahasa
 * Arab fusha modern bergaya media. Bacaan ditulis tanpa harakat seperti di CIMA; soal
 * التراكيب diberi harakat seperlunya untuk menguji i'rab. Semua soal ditulis tim Tutur
 * meniru jenis tugas CIMA, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_NEWS = "فهم المسموع: أخبار وتقارير";
const L_TALK = "فهم المسموع: مقابلة وحوار";
const R_ART = "فهم المقروء: مقال";
const R_MSG = "فهم المقروء: رسائل وإعلانات رسمية";
const T_NASB = "التراكيب: المنصوبات";
const T_SARF = "التراكيب: الصرف والمشتقات";
const T_STYLE = "التراكيب: الأساليب";
const T_LINK = "التراكيب: الروابط والعدد";
const W_STORY = "كتابي: نص سردي";
const W_REPLY = "كتابي: رد على رسالة";
const W_OPINION = "كتابي: تعليق على رأي";
const S_ROLE = "شفهي: لعب الأدوار";
const S_MONO = "شفهي: حديث متصل";

// ---------- Pembuat soal ----------

/** Satu rekaman untuk satu atau beberapa soal; opsi pertama benar. */
const listen = (task: string, level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(([prompt, opts, explain]) => mc({ task, level, audio, prompt, opts, explain }));

/** Satu bacaan untuk satu atau beberapa soal; opsi pertama benar. */
const read = (task: string, level: Lv, passage: string, asks: Ask[]): Question[] =>
  asks.map(([prompt, opts, explain]) => mc({ task, level, passage, prompt, opts, explain }));

/** التراكيب: lengkapi kalimat dengan bentuk yang benar. */
const tr = (task: string, level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task, level, prompt, opts, explain });

const STORY_CHECK = [
  "Alur yang jelas: apa yang terjadi sebelum, di antara, dan sesudah adegan dalam gambar.",
  "Penanda waktu dan sebab-akibat: عندما، حين، فـ، لكن، وبعد…، وفجأة.",
];

const story = (level: Lv, prompt: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_STORY,
  level,
  prompt,
  minWords: 40,
  maxWords: 60,
  minutes: 15,
  checklist: [...STORY_CHECK, extra, "Panjang 40 sampai 60 kata."],
  model,
});

const reply = (level: Lv, passage: string, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: W_REPLY,
  level,
  passage,
  prompt,
  minWords: 50,
  maxWords: 100,
  minutes: 20,
  checklist: [...points, "Panjang 50 sampai 100 kata."],
  model,
});

const OPINION_CHECK = [
  "Mengakui sisi benar pendapat itu sebelum membantah (لا شك في أن… غير أن… / صحيح أن… لكن…).",
  "Minimal satu argumen pro dan satu kontra, masing-masing dengan contoh atau alasan.",
  "Sikap pribadi yang jelas di akhir (لذلك أرى أن…).",
];

const opinion = (level: Lv, passage: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_OPINION,
  level,
  passage,
  prompt: "اكتب تعليقا (50–100 كلمة) تناقش فيه هذا الرأي بحجج مؤيدة ومعارضة، ثم تبين موقفك.",
  minWords: 50,
  maxWords: 100,
  minutes: 25,
  checklist: [...OPINION_CHECK, extra, "Panjang 50 sampai 100 kata."],
  model,
});

const role = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_ROLE,
  level,
  prompt,
  prepSeconds: 120,
  speakSeconds: 180,
  checklist,
  model,
});

const mono = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_MONO,
  level,
  prompt,
  prepSeconds: 0,
  speakSeconds: 240,
  checklist,
  model,
});

// ---------- فهم المسموع: أخبار وتقارير ----------

const N_METRO =
  "أعلنت بلدية المدينة أن خط المترو الجديد الذي يربط المطار بوسط المدينة سيفتتح في بداية الشهر القادم، بعد تأخير دام أكثر من سنة بسبب مشكلات فنية في نظام الإشارات. وستكون الرحلات مجانية للجميع خلال الأسبوع الأول، ثم يصبح سعر التذكرة خمسة دنانير. وقال رئيس البلدية إن المترو سيختصر الرحلة من المطار إلى وسط المدينة من ساعة كاملة بالسيارة في أوقات الازدحام إلى عشرين دقيقة فقط.";
const N_STORM =
  "تتوقع مصلحة الأرصاد الجوية أن تنخفض درجات الحرارة انخفاضا ملحوظا ابتداء من مساء الغد، مع أمطار غزيرة على المناطق الساحلية قد تؤدي إلى إغلاق بعض الطرق. وبناء على ذلك قررت وزارة التربية تعليق الدراسة يوم الخميس في مدارس المناطق الساحلية فقط، على أن تستأنف بشكل طبيعي يوم الأحد. أما مدارس المناطق الداخلية فستبقى مفتوحة، مع السماح للتلاميذ بالتأخر ساعة واحدة في الصباح.";
const N_PRICES =
  "أظهر تقرير أعدته جمعية حماية المستهلك أن أسعار الخضار في الأسواق الشعبية أقل بنحو الربع من أسعارها في المتاجر الكبرى، رغم أن هذه المتاجر تشتري من المزارعين كميات أكبر بكثير. ويفسر التقرير هذا الفرق بأن المتاجر الكبرى تدفع إيجارات مرتفعة، وتنفق كثيرا على التغليف والتبريد. غير أن التقرير يشير أيضا إلى أن كثيرا من المستهلكين ما زالوا يفضلون المتاجر الكبرى، لأنها توفر مواقف للسيارات وتفتح أبوابها حتى ساعة متأخرة. وتقترح الجمعية أن تمدد البلدية ساعات عمل الأسواق الشعبية، وأن تنظم أسواقا أسبوعية في الأحياء الجديدة.";
const N_MAJOR =
  "قررت جامعة الملتقى، ابتداء من العام الدراسي القادم، أن تسمح لطلاب السنة الأولى بتأجيل اختيار تخصصهم إلى نهاية السنة، بدلا من اختياره عند التسجيل. وسيدرس الطلاب في سنتهم الأولى مواد عامة في العلوم والآداب والاقتصاد، ثم يختارون التخصص الذي يناسبهم. وأوضح رئيس الجامعة أن القرار جاء بعد أن تبين أن عددا كبيرا من الطلاب يغيرون تخصصهم بعد سنة أو سنتين، فيضيع عليهم وقت ومال. ولقي القرار ترحيبا واسعا بين الطلاب، أما بعض الأساتذة فأبدوا تخوفهم من أن تزدحم التخصصات المطلوبة في سوق العمل، بينما تبقى تخصصات أخرى شبه فارغة. وردت الجامعة بأنها ستحدد عددا أقصى من المقاعد لكل تخصص، يقبل فيه الطلاب حسب نتائجهم في السنة الأولى.";

const news: Question[] = [
  ...listen(L_NEWS, 1, N_METRO, [
    ["لماذا تأخر افتتاح خط المترو؟", ["بسبب مشكلات فنية", "بسبب نقص في الميزانية", "بسبب اعتراض السكان"], "بعد تأخير دام أكثر من سنة بسبب مشكلات فنية في نظام الإشارات: penyebabnya masalah teknis pada sistem sinyal. Anggaran dan protes warga tidak disebut."],
    ["كم ستستغرق الرحلة بالمترو من المطار إلى وسط المدينة؟", ["عشرين دقيقة", "ساعة كاملة", "نصف ساعة"], "إلى عشرين دقيقة فقط. Satu jam penuh (ساعة كاملة) adalah waktu tempuh mobil saat macet, yang akan dipersingkat."],
  ]),
  ...listen(L_NEWS, 1, N_STORM, [
    ["ما الذي قررته وزارة التربية؟", ["تعليق الدراسة يوم الخميس في مدارس المناطق الساحلية", "تعليق الدراسة في كل المدارس حتى يوم الأحد", "إغلاق الطرق المؤدية إلى المدارس"], "تعليق الدراسة يوم الخميس في مدارس المناطق الساحلية فقط: kata فقط membatasi keputusan pada sekolah pesisir. Sekolah di pedalaman tetap buka, dan penutupan jalan hanya kemungkinan akibat hujan."],
  ]),
  ...listen(L_NEWS, 2, N_PRICES, [
    ["ما الذي وجده التقرير؟", ["الخضار في الأسواق الشعبية أرخص منها في المتاجر الكبرى", "المتاجر الكبرى أرخص لأنها تشتري كميات أكبر", "الأسعار متساوية تقريبا في المكانين"], "أقل بنحو الربع: sayur di pasar rakyat sekitar seperempat lebih murah. Kata رغم أن menunjukkan bahwa pembelian dalam jumlah besar justru tidak membuat supermarket lebih murah."],
    ["كيف يفسر التقرير الفرق في الأسعار؟", ["بارتفاع تكاليف الإيجار والتغليف والتبريد في المتاجر الكبرى", "بجودة الخضار في المتاجر الكبرى", "بقلة عدد المزارعين في المنطقة"], "ويفسر التقرير هذا الفرق بأن المتاجر الكبرى تدفع إيجارات مرتفعة وتنفق كثيرا على التغليف والتبريد."],
    ["لماذا يفضل كثير من المستهلكين المتاجر الكبرى رغم ذلك؟", ["لأنها توفر مواقف وتفتح حتى ساعة متأخرة", "لأن خضارها أطيب وأنظف", "لأنها قريبة من الأحياء الجديدة"], "غير أن… لأنها توفر مواقف للسيارات وتفتح أبوابها حتى ساعة متأخرة. Permukiman baru hanya muncul dalam usulan pasar mingguan."],
  ]),
  ...listen(L_NEWS, 3, N_MAJOR, [
    ["ما الذي تغير في نظام الجامعة؟", ["أصبح الطلاب يختارون تخصصهم في نهاية السنة الأولى", "أصبحت مدة الدراسة في الجامعة سنة واحدة", "ألغيت المواد العامة في السنة الأولى"], "بتأجيل اختيار تخصصهم إلى نهاية السنة بدلا من اختياره عند التسجيل. Mata kuliah umum justru dipelajari di tahun pertama."],
    ["ما الذي يخشاه بعض الأساتذة؟", ["أن يتركز الطلاب في تخصصات معينة وتفرغ أخرى", "أن يغير الطلاب تخصصهم أكثر من مرة", "أن ترتفع رسوم التسجيل"], "أن تزدحم التخصصات المطلوبة في سوق العمل بينما تبقى تخصصات أخرى شبه فارغة. Mahasiswa yang sering pindah jurusan adalah alasan keputusan, bukan kekhawatiran dosen."],
    ["كيف ردت الجامعة على هذا التخوف؟", ["بتحديد عدد أقصى من المقاعد لكل تخصص حسب النتائج", "بإلغاء التخصصات غير المطلوبة", "بتأجيل تطبيق القرار سنة أخرى"], "ستحدد عددا أقصى من المقاعد لكل تخصص، يقبل فيه الطلاب حسب نتائجهم: kuota per jurusan berdasarkan nilai tahun pertama."],
  ]),
];

// ---------- فهم المسموع: مقابلة وحوار ----------

const D_SLIDES =
  "امرأة: هل انتهيت من تحضير العرض لاجتماع الغد؟ رجل: تقريبا، بقيت الشرائح الخاصة بالمبيعات، فأنا ما زلت أنتظر الأرقام من قسم المحاسبة. امرأة: لكن الاجتماع في التاسعة صباحا، ولن يكون عندنا وقت لمراجعته. رجل: لا تقلقي، سأتصل بهم الآن، وإذا لم تصلني الأرقام قبل الخامسة فسأستعمل أرقام الشهر الماضي وأشير إلى ذلك في العرض.";
const D_MOVE =
  "رجل: سمعت أنك ستنتقلين إلى فرع الشركة في الإسكندرية. امرأة: هذا ما عرضه علي المدير، لكني لم أقرر بعد. الراتب أعلى، لكن زوجي يعمل هنا، وأولادي في منتصف السنة الدراسية. رجل: ولماذا لا تطلبين تأجيل الانتقال إلى الصيف؟ امرأة: فكرة جيدة، سأقترحها على المدير غدا.";
const I_FOOD =
  "امرأة: ضيفنا اليوم صاحب مطعم صغير قرر أن يبيع الطعام الذي لم يبع في نهاية اليوم بنصف السعر عبر تطبيق على الهاتف. لماذا فكرت في ذلك؟ رجل: كنا نرمي كل مساء كمية من الخبز والطعام الجاهز، وكان ذلك يحزنني، فهو مال ضائع وطعام يحتاج إليه غيرنا. امرأة: ألا تخشى أن يتوقف الزبائن عن الشراء بالسعر الكامل وينتظروا المساء؟ رجل: كان هذا خوفي في البداية، لكن ما حدث هو العكس، فكثير ممن جربوا طعامنا عبر التطبيق صاروا يأتون في وقت الغداء أيضا. امرأة: وما الصعوبة الحقيقية إذن؟ رجل: أن نتوقع الكمية المناسبة، فنحن لا نريد أن نطبخ أكثر من اللازم عمدا لنبيع الباقي في المساء.";
const I_TRANSLATOR =
  "امرأة: معنا اليوم مترجم يعمل بين العربية والإسبانية منذ عشرين عاما. يقال إن الترجمة الآلية ستقضي على مهنتكم، فما رأيك؟ رجل: أسمع هذا الكلام منذ بدأت العمل، ومع ذلك ما زلت أعمل أكثر من أي وقت مضى. صحيح أن الآلة صارت تترجم الرسائل والنصوص البسيطة ترجمة مقبولة، وقد خسرنا هذا النوع من العمل، ولا أرى في ذلك مأساة. امرأة: فما الذي بقي لكم إذن؟ رجل: كل نص يكون فيه الخطأ مكلفا، كالعقود والتقارير الطبية، وكل نص يعتمد على الأسلوب، كالأدب والإعلان. فالآلة تنقل الكلمات، لكنها لا تتحمل مسؤولية المعنى. امرأة: وبماذا تنصح من يريد أن يدرس الترجمة اليوم؟ رجل: أن يتخصص في مجال يعرفه جيدا، كالقانون أو الطب، وأن يتعلم استعمال هذه الأدوات بدلا من أن يحاربها.";

const talks: Question[] = [
  ...listen(L_TALK, 1, D_SLIDES, [
    ["لماذا لم ينته الرجل من العرض؟", ["لأنه ينتظر أرقام المبيعات من قسم المحاسبة", "لأنه كان في اجتماع طوال اليوم", "لأن حاسوبه تعطل"], "فأنا ما زلت أنتظر الأرقام من قسم المحاسبة: slide penjualan belum selesai karena angkanya belum datang."],
    ["ماذا سيفعل الرجل إذا لم تصله الأرقام قبل الخامسة؟", ["سيستعمل أرقام الشهر الماضي ويشير إلى ذلك", "سيطلب تأجيل الاجتماع", "سيحذف الشرائح الخاصة بالمبيعات"], "وإذا لم تصلني الأرقام قبل الخامسة فسأستعمل أرقام الشهر الماضي وأشير إلى ذلك في العرض: rencana cadangan dengan syarat إذا."],
  ]),
  ...listen(L_TALK, 1, D_MOVE, [
    ["ماذا ستفعل المرأة؟", ["ستقترح على المدير تأجيل الانتقال إلى الصيف", "سترفض العرض لأن الراتب قليل", "ستنتقل إلى الإسكندرية في الأسبوع القادم"], "فكرة جيدة، سأقترحها على المدير غدا: ia menerima saran si pria untuk meminta penundaan. Gajinya justru أعلى (lebih tinggi)."],
  ]),
  ...listen(L_TALK, 2, I_FOOD, [
    ["لماذا بدأ الرجل يبيع الطعام المتبقي بنصف السعر؟", ["لأنه كان يحزن لرمي الطعام كل مساء", "لأن عدد الزبائن انخفض", "لأن التطبيق طلب منه ذلك"], "كنا نرمي كل مساء كمية من الخبز والطعام الجاهز، وكان ذلك يحزنني: ia sedih membuang makanan, yang berarti uang hilang dan makanan yang dibutuhkan orang lain."],
    ["ماذا حدث بعكس ما كان يخشاه؟", ["صار بعض مستخدمي التطبيق يأتون في وقت الغداء أيضا", "توقف الزبائن عن الشراء بالسعر الكامل", "ارتفعت تكاليف المطعم"], "لكن ما حدث هو العكس… صاروا يأتون في وقت الغداء أيضا. Kekhawatiran awalnya (pembeli menunggu harga murah di malam hari) tidak terjadi."],
    ["ما الصعوبة الحقيقية حسب الرجل؟", ["توقع كمية الطعام المناسبة", "إقناع الزبائن باستعمال التطبيق", "إيجاد عمال للعمل في المساء"], "أن نتوقع الكمية المناسبة: ia tidak mau sengaja memasak berlebihan hanya agar ada sisa untuk dijual malam hari."],
  ]),
  ...listen(L_TALK, 3, I_TRANSLATOR, [
    ["ما موقف المترجم من القول بأن الترجمة الآلية ستقضي على مهنته؟", ["لا يوافق عليه، مع أنه يعترف بأن الآلة أخذت جزءا من العمل", "يوافق عليه ويفكر في ترك المهنة", "يرى أن الآلة لا تستطيع ترجمة أي نص"], "ما زلت أعمل أكثر من أي وقت مضى menolak ramalan itu, tetapi pola صحيح أن… وقد خسرنا هذا النوع من العمل mengakui bahwa teks sederhana kini diterjemahkan mesin."],
    ["ما النصوص التي ما زالت تحتاج إلى المترجم في رأيه؟", ["النصوص التي يكون الخطأ فيها مكلفا أو التي تعتمد على الأسلوب", "الرسائل القصيرة والنصوص البسيطة", "النصوص المكتوبة بالإسبانية فقط"], "كل نص يكون فيه الخطأ مكلفا… وكل نص يعتمد على الأسلوب: kontrak, laporan medis, sastra, iklan. Pesan dan teks sederhana sudah diambil mesin."],
    ["بماذا ينصح من يريد أن يدرس الترجمة؟", ["بالتخصص في مجال معين وتعلم استعمال الأدوات الآلية", "بتجنب الأدوات الآلية تماما", "بتعلم أكبر عدد ممكن من اللغات"], "أن يتخصص في مجال يعرفه جيدا… وأن يتعلم استعمال هذه الأدوات بدلا من أن يحاربها: belajar memakai alatnya, bukan melawannya."],
  ]),
];

// ---------- فهم المقروء: مقال ----------

const A_SHELVES =
  "مكتبات صغيرة في الشارع\nانتشرت في عدد من أحياء المدينة خزائن خشبية صغيرة مثبتة على الجدران، فيها كتب يستطيع أي مار أن يأخذ منها ما يشاء دون تسجيل أو بطاقة، على أن يترك كتابا آخر مكانه إن استطاع. وقد بدأت الفكرة بمبادرة من مجموعة من طلاب كلية الآداب أرادوا أن يقربوا الكتاب من الناس الذين لا يزورون المكتبات العامة. ويقول أحد المشاركين في المبادرة إن الخوف الأكبر كان أن تسرق الكتب أو تتلف، لكن التجربة أثبتت أن السكان يحافظون على الخزائن ويعتبرونها ملكا لهم. ويأمل الطلاب أن تصل الفكرة إلى المدارس والمستشفيات وقاعات الانتظار.";
const A_FOURDAYS =
  "أسبوع من أربعة أيام: تجربة شركة صغيرة\nقررت شركة صغيرة للتصميم أن تجرب، لمدة ستة أشهر، نظام العمل أربعة أيام في الأسبوع بدلا من خمسة، دون أن تخفض رواتب موظفيها. وكان شرط الإدارة الوحيد أن يبقى حجم الإنتاج كما هو. وفي نهاية التجربة تبين أن الموظفين أنجزوا العمل نفسه تقريبا، بل إن عدد الأخطاء في المشاريع انخفض، وقلت الإجازات المرضية. ويعزو مدير الشركة ذلك إلى أن الموظفين صاروا يختصرون الاجتماعات غير الضرورية ويركزون أكثر، لأنهم يعرفون أن الوقت محدود. غير أنه يعترف بأن هذا النظام لا يناسب كل الأعمال، فقسم خدمة العملاء مثلا اضطر إلى توزيع موظفيه على أيام مختلفة حتى يبقى مفتوحا خمسة أيام في الأسبوع.";
const A_MEMORY =
  "هل ظلمنا الحفظ؟\nصار الحفظ في حديثنا عن التعليم تهمة؛ فكلما أردنا أن نصف مدرسة متخلفة قلنا إنها «تعتمد على الحفظ»، وكلما أردنا أن نمدح أخرى قلنا إنها «تعلم التفكير». ولا خلاف في أن مدرسة تكتفي بأن يردد طلابها ما لا يفهمونه مدرسة فاشلة. لكن هذا النقد المشروع تحول عند بعضهم إلى رفض للحفظ نفسه، وكأن الذاكرة عدو للفهم.\nوالحقيقة أن التفكير لا يعمل في فراغ؛ فلا يستطيع الطالب أن يحلل قصيدة لم يحفظ منها بيتا، ولا أن يحل مسألة دون أن يستحضر القواعد التي تحكمها. ومن تعلم لغة أجنبية يعرف أن الكلمات التي لم تحفظ لا تحضر حين نحتاج إليها. فالمشكلة إذن ليست في الحفظ، بل في الحفظ الذي لا يتبعه شيء.\nوعلى هذا فإن المطلوب ليس أن نختار بين الذاكرة والفهم، بل أن نرتبهما: نحفظ ما يستحق الحفظ، ثم نستعمله ونناقشه وننقده، حتى يصير جزءا من طريقة تفكيرنا، لا مجرد كلمات نرددها يوم الامتحان.";

const articles: Question[] = [
  ...read(R_ART, 1, A_SHELVES, [
    ["ما الهدف من هذه المبادرة؟", ["تقريب الكتاب من الناس الذين لا يزورون المكتبات", "بيع الكتب المستعملة بأسعار رخيصة", "جمع الكتب لإهدائها إلى المكتبات العامة"], "أرادوا أن يقربوا الكتاب من الناس الذين لا يزورون المكتبات العامة. Buku diambil gratis, tidak dijual."],
    ["ماذا كان الخوف الأكبر في البداية؟", ["أن تسرق الكتب أو تتلف", "ألا يجد الطلاب كتبا كافية", "أن ترفض البلدية الفكرة"], "الخوف الأكبر كان أن تسرق الكتب أو تتلف، lalu kata لكن menunjukkan bahwa kekhawatiran itu tidak terbukti: warga justru menjaga lemarinya."],
    ["ماذا يطلب ممن يأخذ كتابا؟", ["أن يترك كتابا آخر مكانه إن استطاع", "أن يسجل اسمه ويحصل على بطاقة", "أن يعيد الكتاب خلال أسبوع"], "على أن يترك كتابا آخر مكانه إن استطاع: hanya jika mampu. Justru tidak perlu daftar atau kartu (دون تسجيل أو بطاقة)."],
  ]),
  ...read(R_ART, 2, A_FOURDAYS, [
    ["ما الشرط الذي وضعته الإدارة للتجربة؟", ["أن يبقى حجم الإنتاج كما هو", "أن يعمل الموظفون ساعات أطول كل يوم", "أن تخفض الرواتب قليلا"], "وكان شرط الإدارة الوحيد أن يبقى حجم الإنتاج كما هو. Gaji justru tidak dipotong (دون أن تخفض رواتب موظفيها)."],
    ["بماذا يفسر المدير نتائج التجربة؟", ["بأن الموظفين صاروا يركزون أكثر ويختصرون الاجتماعات", "بأن الشركة وظفت عمالا جددا", "بأن المشاريع أصبحت أسهل من قبل"], "ويعزو مدير الشركة ذلك إلى أن الموظفين صاروا يختصرون الاجتماعات غير الضرورية ويركزون أكثر. يعزو… إلى berarti 'menghubungkan sebabnya dengan'."],
    ["ماذا اضطر قسم خدمة العملاء إلى أن يفعل؟", ["أن يوزع موظفيه على أيام مختلفة", "أن يغلق يوما إضافيا في الأسبوع", "أن يعود إلى نظام الأيام الخمسة لكل موظفيه"], "اضطر إلى توزيع موظفيه على أيام مختلفة حتى يبقى مفتوحا خمسة أيام: setiap pegawai tetap bekerja empat hari, tetapi harinya berbeda-beda."],
  ]),
  ...read(R_ART, 3, A_MEMORY, [
    ["ما الذي ينتقده الكاتب؟", ["تحول نقد الحفظ الأعمى إلى رفض للحفظ كله", "المدارس التي تعلم التفكير", "الامتحانات التي تقيس الفهم"], "لكن هذا النقد المشروع تحول عند بعضهم إلى رفض للحفظ نفسه: ia setuju menghafal tanpa paham itu buruk, tetapi menolak sikap yang membuang hafalan sama sekali."],
    ["لماذا ذكر الكاتب مثال تعلم اللغة الأجنبية؟", ["ليبين أن الاستعمال يحتاج إلى ما حفظناه", "ليثبت أن الحفظ أهم من الفهم", "لينتقد طرق تدريس اللغات الأجنبية"], "الكلمات التي لم تحفظ لا تحضر حين نحتاج إليها: contoh ini mendukung gagasan bahwa berpikir dan memakai bahasa butuh bahan yang sudah dihafal. Penulis tidak menyatakan hafalan lebih penting dari pemahaman."],
    ["ما الحل الذي يقترحه الكاتب؟", ["أن يأتي الحفظ أولا ثم يتبعه الاستعمال والنقاش", "أن تلغى الامتحانات التي تعتمد على الحفظ", "أن يختار كل طالب بين الحفظ والفهم"], "ليس أن نختار بين الذاكرة والفهم، بل أن نرتبهما: نحفظ… ثم نستعمله ونناقشه وننقده. Pola ليس… بل… menolak opsi «أن يختار كل طالب بين الحفظ والفهم»."],
  ]),
];

// ---------- فهم المقروء: رسائل وإعلانات رسمية ----------

const M_WATER =
  "إعلان من شركة المياه\nتعلن شركة المياه أن الماء سينقطع عن أحياء النخيل والزيتون والجامعة يوم الثلاثاء القادم من الساعة الثامنة صباحا حتى الساعة الرابعة عصرا، وذلك لاستبدال الأنابيب الرئيسية القديمة. وننصح السكان بتخزين كمية كافية من الماء مسبقا. وفي حال استمرار الانقطاع بعد الموعد المحدد، يرجى الاتصال بقسم الطوارئ على الرقم المجاني المذكور في الفاتورة.";
const M_TRAINING =
  "من: قسم الموارد البشرية\nإلى: جميع الموظفين\nالموضوع: الدورات التدريبية\nيسرنا أن نعلن عن بدء التسجيل في الدورات التدريبية لهذا الفصل، ومنها دورة في الكتابة الإدارية ودورة في إدارة الوقت. الدورات مجانية للموظفين، وتعقد بعد انتهاء الدوام مرتين في الأسبوع. ونظرا إلى أن عدد المقاعد محدود، ستعطى الأولوية لمن لم يشارك في أي دورة خلال السنتين الماضيتين. يرجى التسجيل عبر البوابة الداخلية قبل نهاية الأسبوع.";
const M_PARK =
  "رسالة إلى المحرر\nنشرت صحيفتكم في عددها الأخير خبرا عن نية البلدية تحويل الحديقة القديمة في حي السلام إلى موقف للسيارات من عدة طوابق، ووصفت المشروع بأنه «حل لأزمة الوقوف في وسط المدينة». وأنا من سكان الحي منذ ثلاثين سنة، ولا أنكر أن إيجاد مكان للسيارة أصبح مهمة شاقة. لكن الحديقة هي المساحة الخضراء الوحيدة في الحي، وفيها يلعب الأطفال ويلتقي كبار السن كل مساء. ثم إن بناء موقف جديد لن يحل الأزمة، بل سيشجع مزيدا من الناس على القدوم بسياراتهم. وكنت أتمنى أن تسأل صحيفتكم السكان عن رأيهم قبل أن تنشر الخبر بهذه الصيغة. وأقترح بدلا من ذلك أن تحسن البلدية خطوط الحافلات، وأن تستعمل ساحة السوق المغلقة ليلا موقفا مؤقتا.\nسمير الحداد";
const M_PASSPORT =
  "إعلان من مديرية الأحوال المدنية\nتعلن المديرية أنه ابتداء من أول الشهر القادم سيصبح تقديم طلبات تجديد جوازات السفر عبر المنصة الإلكترونية حصرا، ولن تستقبل المكاتب الطلبات الورقية إلا في الحالات الآتية: إذا كان مقدم الطلب قاصرا، أو إذا كان الجواز السابق مفقودا أو تالفا، أو إذا رغب صاحب الطلب في تغيير بيانات أساسية كالاسم أو تاريخ الميلاد. ويرسل الجواز الجديد إلى عنوان مقدم الطلب خلال عشرة أيام عمل، مقابل رسم توصيل يضاف إلى رسوم التجديد، ويستطيع من لا يرغب في التوصيل أن يستلم جوازه من أقرب مكتب دون رسم إضافي. أما الطلبات التي تنقصها وثيقة مطلوبة فلن تقبل، وعلى أصحابها تقديم طلبات جديدة.";

const notices: Question[] = [
  ...read(R_MSG, 1, M_WATER, [
    ["لماذا سينقطع الماء؟", ["لاستبدال الأنابيب الرئيسية القديمة", "لتنظيف خزانات المياه", "بسبب قلة الأمطار"], "وذلك لاستبدال الأنابيب الرئيسية القديمة: lam ta'lil (لـ) menyatakan tujuan pemadaman, yaitu mengganti pipa utama."],
    ["ماذا يجب أن يفعل السكان إذا استمر الانقطاع بعد الرابعة عصرا؟", ["أن يتصلوا بقسم الطوارئ", "أن يدفعوا فاتورة جديدة", "أن يذهبوا إلى مكتب الشركة"], "وفي حال استمرار الانقطاع بعد الموعد المحدد، يرجى الاتصال بقسم الطوارئ. Tagihan hanya disebut sebagai tempat nomor teleponnya tertulis."],
  ]),
  ...read(R_MSG, 1, M_TRAINING, [
    ["من له الأولوية في التسجيل؟", ["من لم يشارك في أي دورة خلال السنتين الماضيتين", "من يسجل قبل غيره", "الموظفون الجدد فقط"], "ستعطى الأولوية لمن لم يشارك في أي دورة خلال السنتين الماضيتين. Batas akhir pekan hanya tenggat pendaftaran, bukan dasar prioritas."],
  ]),
  ...read(R_MSG, 2, M_PARK, [
    ["ما موقف الكاتب من مشروع البلدية؟", ["يعارضه مع أنه يعترف بوجود أزمة في الوقوف", "يؤيده لأنه يحل أزمة الوقوف", "لا يهتم به لأنه لا يملك سيارة"], "ولا أنكر أن إيجاد مكان للسيارة أصبح مهمة شاقة. لكن الحديقة هي المساحة الخضراء الوحيدة: ia mengakui masalah parkir, lalu لكن memperkenalkan penolakannya."],
    ["ما الذي يأخذه الكاتب على الصحيفة؟", ["أنها نشرت الخبر دون أن تسأل السكان عن رأيهم", "أنها تأخرت في نشر الخبر", "أنها انتقدت البلدية بشدة"], "وكنت أتمنى أن تسأل صحيفتكم السكان عن رأيهم قبل أن تنشر الخبر بهذه الصيغة. كنت أتمنى أن… adalah kritik halus: 'saya berharap (tetapi tidak terjadi)'."],
    ["لماذا يرى الكاتب أن الموقف الجديد لن يحل الأزمة؟", ["لأنه سيشجع مزيدا من الناس على القدوم بالسيارات", "لأنه صغير جدا", "لأن بناءه سيستغرق سنوات"], "لن يحل الأزمة، بل سيشجع مزيدا من الناس على القدوم بسياراتهم: بل memperkenalkan akibat yang justru memperburuk masalah."],
  ]),
  ...read(R_MSG, 3, M_PASSPORT, [
    ["في أي حالة يقبل طلب ورقي في المكتب؟", ["إذا كان الجواز السابق مفقودا", "إذا كان مقدم الطلب يسكن بعيدا عن المكتب", "إذا أراد صاحب الطلب أن يستلم جوازه بسرعة"], "إلا في الحالات الآتية… أو إذا كان الجواز السابق مفقودا أو تالفا. Tempat tinggal yang jauh dan kecepatan tidak termasuk pengecualian."],
    ["كيف يتجنب مقدم الطلب دفع رسم إضافي؟", ["باستلام جوازه من أقرب مكتب", "بتقديم طلب ورقي", "بتقديم طلبه قبل أول الشهر"], "ويستطيع من لا يرغب في التوصيل أن يستلم جوازه من أقرب مكتب دون رسم إضافي. Biaya tambahan itu adalah ongkos kirim (رسم توصيل)."],
    ["ماذا يحدث للطلب الذي تنقصه وثيقة مطلوبة؟", ["يرفض، وعلى صاحبه أن يقدم طلبا جديدا", "يمنح صاحبه عشرة أيام لإكمال الوثائق", "يحول إلى المكتب ليكمل ورقيا"], "أما الطلبات التي تنقصها وثيقة مطلوبة فلن تقبل، وعلى أصحابها تقديم طلبات جديدة. Sepuluh hari kerja adalah lama pengiriman paspor, bukan tenggat melengkapi berkas."],
  ]),
];

// ---------- التراكيب: المنصوبات ----------

const nasb: Question[] = [
  tr(T_NASB, 1, "استقبلَ أهلُ القريةِ الوفدَ ______ حارًّا.", ["استقبالًا", "استقبالٌ", "استقبالٍ"], "Maf'ul muthlaq: mashdar dari fi'il-nya sendiri (استقبلَ → استقبال), manshub. Karena diberi sifat (حارًّا), ia menjelaskan jenis atau cara perbuatan (المبيّن للنوع). Bentuk marfu' dan majrur tidak punya 'amil di kalimat ini."),
  tr(T_NASB, 1, "وقفَ الحاضرونَ ______ للعلَمِ الوطنيِّ.", ["احترامًا", "احترامٌ", "احترامٍ"], "Maf'ul li-ajlih: mashdar qalbi (sikap batin) yang menjelaskan alasan perbuatan, dengan pelaku dan waktu yang sama dengan fi'il-nya (yang berdiri dan yang menghormati sama-sama الحاضرون). Maf'ul li-ajlih yang nakirah dan tidak mudhaf lazimnya manshub: احترامًا."),
  tr(T_NASB, 1, "دخلَتِ الطالبةُ القاعةَ ______.", ["مبتسمةً", "مبتسمةٌ", "مبتسمًا"], "Hal: isim nakirah manshub yang menerangkan keadaan shahibul hal ketika perbuatan terjadi. Shahibul hal di sini الطالبة (muannats), dan hal yang berupa sifat mengikuti jenisnya: مبتسمةً."),
  tr(T_NASB, 2, "شاركَ في المسابقةِ خمسةٌ وعشرونَ ______ من مدارسِ المدينةِ.", ["فريقًا", "فريقٍ", "فرقًا"], "Tamyiz bilangan 11–99 (termasuk bilangan ma'thuf seperti خمسة وعشرون) berbentuk mufrad manshub: فريقًا. Jamak majrur hanya untuk 3–10, sedangkan mufrad majrur (فريقٍ) untuk مئة dan ألف."),
  tr(T_NASB, 2, "هذه المدينةُ أكثرُ ______ من العاصمةِ.", ["هدوءًا", "هادئةً", "هدوءٌ"], "Setelah أكثر yang diikuti من, segi yang dibandingkan dijelaskan dengan tamyiz (tamyiz nisbah) yang manshub, biasanya berupa mashdar: أكثرُ هدوءًا (lebih tenang). Ism fa'il هادئة tidak dipakai di posisi ini, dan هدوءٌ marfu' tidak punya 'amil."),
  tr(T_NASB, 2, "طرقَ الزائرُ البابَ ______ ثمَّ انتظرَ.", ["طرقتَيْنِ", "طرقتانِ", "طارقَيْنِ"], "Maf'ul muthlaq juga bisa menjelaskan berapa kali perbuatan terjadi (المبيّن للعدد), biasanya dengan isim marrah berpola فَعْلة, baik mufrad (طرقةً), mutsanna (طرقتَيْنِ), maupun jamak/dengan bilangan (ثلاثَ طرقاتٍ): طرقَ طرقتَيْنِ = mengetuk dua kali. Mutsanna manshub dengan ya'. طارقين ism fa'il, bukan mashdar."),
  tr(T_NASB, 3, "خرجْنا إلى البحرِ ______.", ["والشمسُ مشرقةٌ", "والشمسَ مشرقةً", "الشمسُ مشرقةٌ"], "Hal bisa berupa jumlah ismiyyah, dan jumlah hal wajib punya rabith ke shahibul hal: waw hal, dhamir, atau keduanya. Di sini tidak ada dhamir yang kembali ke 'kami', jadi waw wajib. Di dalam jumlah itu mubtada' dan khabar tetap marfu'; yang manshub hanya posisi jumlah secara keseluruhan (في محل نصب)."),
  tr(T_NASB, 3, "بقيَ المريضُ في بيتِه ______ نقلِ العدوى إلى زملائِه.", ["خشيةَ", "خشيةً", "خشيةُ"], "خشية adalah mashdar qalbi yang menjelaskan alasan (maf'ul li-ajlih), manshub; pelakunya sama dengan pelaku بقيَ. Karena di-idhafah-kan ke نقلِ, ia tanpa tanwin: خشيةَ نقلِ. خشيةً bertanwin tidak bisa langsung diikuti mudhaf ilaih."),
  tr(T_NASB, 3, "كم ______ قرأتَ في العطلةِ؟", ["كتابًا", "كتابٍ", "كتبًا"], "Tamyiz كم istifhamiyyah (bertanya jumlah) berbentuk mufrad manshub: كم كتابًا قرأتَ؟ Tamyiz-nya boleh majrur hanya bila كم didahului huruf jar (بكم درهمٍ؟). Tamyiz majrur tanpa huruf jar itu milik كم khabariyyah (yang menyatakan 'betapa banyak')."),
];

// ---------- التراكيب: الصرف والمشتقات ----------

const sarf: Question[] = [
  tr(T_SARF, 1, "______ نتائجُ المسابقةِ أمسِ على موقعِ الجامعةِ.", ["أُعلِنَتْ", "أَعلَنَتْ", "تُعلِنُ"], "Hasil lomba tidak mengumumkan dirinya, jadi dipakai fi'il madhi majhul: huruf pertama dhammah dan huruf sebelum akhir kasrah (أَعلَنَ → أُعلِنَ), dan نتائج menjadi naibul fa'il. أَعلَنَتْ aktif, sedangkan تُعلِنُ mudhari' yang tidak cocok dengan أمسِ."),
  tr(T_SARF, 1, "الرسالةُ ______ بخطِّ اليدِ، لا بالحاسوبِ.", ["مكتوبةٌ", "كاتبةٌ", "كتابةٌ"], "Isim maf'ul dari fi'il tsulatsi berpola مَفْعُول dan menunjukkan yang dikenai perbuatan: surat itu ditulis → مكتوبةٌ. كاتبة isim fa'il (yang menulis), كتابة mashdar."),
  tr(T_SARF, 1, "الشركةُ ______ للمؤتمرِ شركةٌ محليةٌ صغيرةٌ.", ["المنظِّمةُ", "المنظَّمةُ", "التنظيمُ"], "Dari fi'il yang lebih dari tiga huruf (نظّمَ), isim fa'il dibentuk dari mudhari'-nya dengan mim berharakat dhammah dan kasrah sebelum huruf akhir: مُنظِّم (penyelenggara). Isim maf'ul sama tetapi fathah: مُنظَّم (yang diselenggarakan). Perusahaan itu pelakunya, jadi المنظِّمة."),
  tr(T_SARF, 2, "اشتريتُ قميصًا ______.", ["أزرقَ", "أزرقًا", "أزرقٍ"], "Sifat berpola أفعل yang muannats-nya berpola فعلاء (أزرق – زرقاء) termasuk mamnu' min al-sharf: tidak menerima tanwin. Sebagai na'at untuk قميصًا ia manshub dengan fathah tanpa tanwin: أزرقَ."),
  tr(T_SARF, 2, "سكنّا في ______ قديمةٍ قربَ البحرِ.", ["منازلَ", "منازلٍ", "منازلِ"], "Jamak berpola مفاعل (shighah muntaha al-jumu') mamnu' min al-sharf: tanpa tanwin, dan ketika majrur ditandai fathah, selama tidak ber-ال dan tidak di-idhafah-kan. Na'at-nya قديمةٍ tetap bertanwin kasrah karena bukan mamnu' min al-sharf."),
  tr(T_SARF, 2, "______ الامتحانُ النهائيُّ في القاعةِ الكبرى كلَّ عامٍ.", ["يُعقَدُ", "يَعقِدُ", "تُعقَدُ"], "Mudhari' majhul: huruf mudhara'ah dhammah dan huruf sebelum akhir fathah (يَعقِدُ → يُعقَدُ). Naibul fa'il الامتحان mudzakkar, jadi diawali ya'. يَعقِدُ aktif, padahal ujian tidak mengadakan dirinya sendiri."),
  tr(T_SARF, 3, "______ البيتُ القديمُ بثمنٍ مرتفعٍ.", ["بِيعَ", "بُوِعَ", "باعَ"], "Madhi majhul dari fi'il ajwaf (huruf tengahnya alif): huruf pertama dikasrah dan alif berubah menjadi ya', seperti قالَ → قِيلَ dan باعَ → بِيعَ. Bentuk بُوِعَ tidak dipakai, dan باعَ aktif (rumah tidak menjual)."),
  tr(T_SARF, 3, "صلَّيْنا في ______ المدينةِ القديمةِ.", ["مساجدِ", "مساجدَ", "مساجدٍ"], "مساجد mamnu' min al-sharf, tetapi bila di-idhafah-kan atau ber-ال ia kembali majrur dengan kasrah: في مساجدِ المدينةِ. Tetap tanpa tanwin karena menjadi mudhaf. Fathah (مساجدَ) hanya untuk majrur yang tidak ber-ال dan tidak mudhaf."),
  tr(T_SARF, 3, "الطالباتُ ______ من الطلابِ في الرياضياتِ.", ["أفضلُ", "فُضلياتٌ", "أفضلونَ"], "Isim tafdhil yang tidak ber-ال dan tidak di-idhafah-kan (biasanya diikuti من) selalu mufrad mudzakkar, apa pun jenis dan jumlah yang dibandingkan: الطالباتُ أفضلُ من…. Ia juga mamnu' min al-sharf, jadi tanpa tanwin. Bentuk muannats atau jamak hanya mungkin bila ia ber-ال atau di-idhafah-kan ke ma'rifah."),
];

// ---------- التراكيب: الأساليب ----------

const styles: Question[] = [
  tr(T_STYLE, 1, "ما ______ هذا المنظرَ!", ["أجملَ", "أجملُ", "أجملِ"], "Pola ta'ajjub ما أفعلَ: أفعلَ adalah fi'il madhi yang mabni 'ala fathah, dan yang dikagumi menjadi maf'ul bih manshub (المنظرَ). Karena المنظرَ manshub, hanya fi'il ta'ajjub أجملَ yang cocok."),
  tr(T_STYLE, 1, "شاركَ الطلابُ في الرحلةِ إلا ______.", ["طالبًا واحدًا", "طالبٌ واحدٌ", "طالبٍ واحدٍ"], "Kalimatnya positif dan mustatsna minhu disebut (الطلاب): istitsna' tamm mujab. Dalam keadaan ini mustatsna setelah إلا wajib manshub: إلا طالبًا واحدًا."),
  tr(T_STYLE, 1, "مَن ______ بجدٍّ يحصدْ ثمارَ تعبِه.", ["يعملْ", "يعملُ", "يعملَ"], "مَن syarthiyyah adalah isim syarat yang menjazmkan dua fi'il mudhari': fi'il syarat (يعملْ) dan jawabnya (يحصدْ). Karena itu keduanya bersukun."),
  tr(T_STYLE, 2, "ما نجحَ في المسابقةِ إلا ______.", ["متسابقٌ واحدٌ", "متسابقًا واحدًا", "متسابقٍ واحدٍ"], "Kalimatnya negatif dan mustatsna minhu tidak disebut: istitsna' mufarragh. إلا tidak beramal, sehingga kata setelahnya di-i'rab sesuai posisinya. Di sini ia fa'il dari نجحَ, jadi marfu': إلا متسابقٌ واحدٌ."),
  tr(T_STYLE, 2, "أَجمِلْ ______ البحرِ عندَ الغروبِ!", ["بمنظرِ", "منظرَ", "منظرُ"], "Pola ta'ajjub kedua adalah أَفعِلْ بـ: setelah fi'il ta'ajjub datang ba' zaidah, dan yang dikagumi majrur secara lafazh: أَجمِلْ بمنظرِ البحرِ!"),
  tr(T_STYLE, 2, "إنْ تأخّرَ القطارُ ______ الحافلةَ.", ["فسنركبُ", "سنركبُ", "نركبَ"], "Jawab syarat wajib diberi fa' bila tidak layak menjadi fi'il syarat, antara lain bila diawali سـ atau سوف (juga jumlah ismiyyah, perintah, larangan, لن، قد، ما). Karena itu فسنركبُ; fi'il-nya tetap marfu', dan seluruh jumlah setelah fa' menempati posisi jazm."),
  tr(T_STYLE, 3, "حضرَ المدعوّونَ غيرَ ______ منهم.", ["واحدٍ", "واحدًا", "واحدٌ"], "Kata setelah غير selalu majrur sebagai mudhaf ilaih: غيرَ واحدٍ. غير sendiri mengambil i'rab yang semestinya dimiliki kata setelah إلا; di kalimat tamm mujab ini manshub (غيرَ)."),
  tr(T_STYLE, 3, "لولا ______ لتأخّرْنا عن الموعدِ.", ["مساعدتُك", "مساعدتَك", "مساعدتِك"], "لولا (seandainya tidak ada) diikuti mubtada' marfu' yang khabarnya wajib dibuang bila maknanya sekadar 'ada' (تقديره: موجودة): لولا مساعدتُك. Jawabnya sering diberi lam: لتأخّرْنا."),
  tr(T_STYLE, 3, "زرتُ كلَّ المتاحفِ في المدينةِ ما عدا ______ الحديثِ.", ["متحفَ الفنِّ", "متحفُ الفنِّ", "متحفِ الفنِّ"], "Bila عدا (juga خلا) didahului ما mashdariyyah, ia pasti fi'il, sehingga mustatsna-nya manshub sebagai maf'ul bih: ما عدا متحفَ الفنِّ. Hanya tanpa ما, mustatsna setelah عدا boleh manshub atau majrur."),
];

// ---------- التراكيب: الروابط والعدد ----------

const links: Question[] = [
  tr(T_LINK, 1, "لم يكنِ الفيلمُ مملًّا، ______ كان ممتعًا من البدايةِ إلى النهايةِ.", ["بل", "أو", "ثمّ"], "Setelah kalimat negatif, بل (melainkan) menetapkan hal yang benar sebagai ganti yang dinafikan. أو untuk pilihan dan ثمّ untuk urutan waktu, keduanya tidak cocok."),
  tr(T_LINK, 1, "في فريقِ البحثِ ______ مهندساتٍ وثلاثةُ أطباءَ.", ["سبعُ", "سبعةُ", "سبعٌ"], "Bilangan 3–10 berlawanan jenis dengan bentuk tunggal ma'dud-nya: مهندسة muannats → سبع tanpa ta' (sebaliknya طبيب mudzakkar → ثلاثة). Sebagai mubtada' muakhkhar ia marfu', dan karena mudhaf ia tanpa tanwin: سبعُ مهندساتٍ."),
  tr(T_LINK, 1, "أسرعتُ ______ ألحقَ بالقطارِ.", ["كي", "لأنّ", "لكنّ"], "كي menyatakan tujuan dan menashabkan fi'il mudhari' (ألحقَ). لأنّ dan لكنّ termasuk saudara إنّ yang harus diikuti isim, bukan fi'il mudhari' manshub."),
  tr(T_LINK, 2, "كان الأبُ يقرأُ الجريدةَ ______ كانت الأمُّ تعدُّ الفطورَ.", ["بينما", "لذلك", "كي"], "بينما (sementara) menghubungkan dua kejadian yang berlangsung bersamaan. لذلك memperkenalkan akibat, dan كي harus diikuti mudhari' manshub."),
  tr(T_LINK, 2, "تتكوّنُ اللجنةُ من ______ عضوًا.", ["خمسةَ عشرَ", "خمسَ عشرةَ", "خمسةِ عشرَ"], "Pada 13–19 bagian satuan berlawanan jenis dengan ma'dud, sedangkan عشر sesuai jenisnya: عضو mudzakkar → خمسةَ عشرَ. Bilangan 11 dan 13–19 mabni 'ala fathah pada kedua bagian, jadi tetap خمسةَ عشرَ walau didahului من (yang di-i'rab hanya bagian pertama 12). Tamyiz-nya mufrad manshub: عضوًا."),
  tr(T_LINK, 2, "حضرَ حفلَ الافتتاحِ ثلاثُمئةِ ______.", ["ضيفٍ", "ضيوفٍ", "ضيفًا"], "Tamyiz مئة dan ألف (beserta kelipatannya, seperti ثلاثمئة) adalah mufrad majrur sebagai mudhaf ilaih: ثلاثُمئةِ ضيفٍ. Jamak majrur khusus untuk 3–10, dan mufrad manshub untuk 11–99."),
  tr(T_LINK, 3, "هذه هي المرّةُ ______ التي أزورُ فيها القاهرةَ.", ["الثالثةُ", "الثالثُ", "الثلاثةُ"], "Bilangan tingkat 2–10 berpola فاعل (الثاني، الثالث…) dan berfungsi sebagai na'at, jadi sesuai dengan man'ut-nya dalam jenis, ta'rif, dan i'rab: المرّة muannats marfu' → الثالثةُ. Aturan berlawanan jenis hanya berlaku untuk bilangan pokok (3–10, termasuk bagian satuan pada 13–19 dan 23–99), bukan untuk ordinal."),
  tr(T_LINK, 3, "لم أستطعِ النومَ، ______ كان الجيرانُ يحتفلونَ حتى الفجرِ.", ["إذ", "لكي", "إلا أنّ"], "إذ di sini bermakna sebab atau penjelasan (sebab, karena) dan boleh diikuti jumlah fi'liyyah. لكي harus diikuti mudhari' manshub, dan إلا أنّ menyatakan pertentangan serta harus diikuti isim."),
  gap({
    task: T_LINK,
    level: 3,
    prompt: "Pilih penghubung yang tepat.",
    text: "حقّقتِ الشركةُ أرباحًا كبيرةً [0] ارتفاعِ تكاليفِ الإنتاجِ، [1] قرّرتِ الإدارةُ أن تزيدَ رواتبَ الموظفينَ.",
    gaps: [
      ["على الرغمِ من", "بسببِ", "لأنّ"],
      ["لذلك", "لكنّ", "رغمَ"],
    ],
    explain:
      "Laba besar padahal biaya produksi naik adalah pertentangan, jadi على الرغمِ من yang diikuti isim majrur (ارتفاعِ). بسببِ tidak logis karena kenaikan biaya bukan sebab laba, dan لأنّ harus diikuti isim manshub. Kenaikan gaji adalah akibat laba, jadi لذلك; لكنّ dan رغمَ tidak bisa langsung diikuti fi'il madhi.",
  }),
];

// ---------- كتابي: نص سردي ----------

const stories: Question[] = [
  story(
    1,
    "الصورة الأولى: امرأة في مطبخها تنظر بقلق إلى كعكة محترقة خرجت من الفرن، والساعة على الحائط تشير إلى السادسة والنصف. الصورة الثانية: المرأة نفسها مع ضيوفها حول طاولة عليها علب بيتزا، والجميع يضحكون.\nاكتب قصة تربط بين الصورتين (40–60 كلمة).",
    "Perubahan suasana dari panik ke gembira digambarkan dengan kata sifat atau hal (قلقة، ضاحكين).",
    "دعت هدى أصدقاءها إلى العشاء في الساعة السابعة، وقضت العصر كله في إعداد كعكة كبيرة. لكنها انشغلت بمكالمة طويلة، فاحترقت الكعكة في الفرن. لم يكن هناك وقت لإعداد طعام آخر، فطلبت بيتزا من المطعم المجاور. وعندما وصل الضيوف حكت لهم ما حدث، فضحكوا كثيرا، وقضوا معا سهرة لا تنسى.",
  ),
  story(
    1,
    "الصورة الأولى: شاب يقف على رصيف محطة القطار ويبحث في جيوبه بقلق، وحقيبته مفتوحة على الأرض. الصورة الثانية: الشاب نفسه يصافح رجلا مسنا يعطيه محفظة، والقطار خلفهما.\nاكتب قصة تربط بين الصورتين (40–60 كلمة).",
    "Memakai وفجأة atau حين untuk titik balik cerita.",
    "وصل سامي إلى المحطة قبل موعد القطار بدقائق، وحين أراد أن يشتري تذكرة اكتشف أن محفظته ليست في جيبه. بحث في حقيبته وجيوبه دون فائدة، وبدأ يفكر في إلغاء سفره. وفجأة اقترب منه رجل مسن يحمل المحفظة، وقال إنه وجدها على مقعد في المقهى. شكره سامي بحرارة، وركب القطار في آخر لحظة.",
  ),
  story(
    2,
    "الصورة الأولى: أرض فارغة مليئة بالنفايات بين بنايتين، وأطفال ينظرون إليها من النافذة. الصورة الثانية: المكان نفسه وقد صار حديقة صغيرة فيها زهور ومقاعد، وسكان الحي يزرعون شجرة معا.\nاكتب قصة تربط بين الصورتين (40–60 كلمة).",
    "Menjelaskan bagaimana perubahan terjadi (siapa mengusulkan, bagaimana warga ikut), bukan hanya keadaan awal dan akhir.",
    "كانت الأرض الفارغة بين بنايتنا والبناية المجاورة مكانا يرمي فيه الناس نفاياتهم، حتى صار الأطفال يخافون من المرور قربها. فاقترحت جارتنا ليلى أن نحولها إلى حديقة. في البداية ضحك بعض السكان من الفكرة، ثم شاركوا جميعا في التنظيف والزراعة. واليوم صار ذلك المكان المهمل أجمل زاوية في الحي، يلتقي فيها الكبار والصغار كل مساء.",
  ),
  story(
    2,
    "الصورة الأولى: طالبة تجلس أمام حاسوبها في الليل، وحولها كتب وأوراق كثيرة، وتبدو متعبة. الصورة الثانية: الطالبة نفسها على مسرح تتسلم جائزة، وأسرتها تصفق في الصف الأول.\nاكتب قصة تربط بين الصورتين (40–60 كلمة).",
    "Memakai كان + mudhari' untuk kebiasaan di masa lalu (كانت تسهر) dan بينما untuk dua kejadian bersamaan.",
    "قضت مريم شهورا تعمل على بحثها عن تلوث مياه النهر، فكانت تسهر حتى الفجر بين الكتب والأوراق، وكثيرا ما فكرت في الاستسلام. لكن أستاذها شجعها على أن تشارك به في مسابقة وطنية للباحثين الشباب. وفي يوم إعلان النتائج صعدت إلى المسرح لتتسلم الجائزة الأولى، بينما كانت أسرتها تصفق لها بفخر.",
  ),
  story(
    3,
    "الصورة: رجل مسن يجلس وحده على مقعد في محطة حافلات تحت المطر، ويحمل باقة زهور وينظر إلى ساعته.\nاكتب قصة تشرح ما حدث قبل هذا المشهد وما حدث بعده (40–60 كلمة).",
    "Dari satu gambar saja, cerita tetap punya latar belakang, adegan, dan akhir; boleh memakai kilas balik (منذ… في مثل هذا اليوم).",
    "منذ خمسين عاما، في مثل هذا اليوم، التقى العم يوسف بزوجته في هذه المحطة. هذا العام كانت في زيارة لابنتهما في مدينة أخرى، فقرر أن ينتظرها هنا بباقة من زهورها المفضلة. تأخرت الحافلة، فجلس تحت المطر غير مبال بالبرد. وبعد دقائق توقفت الحافلة، ونزلت منها مبتسمة كما نزلت أول مرة.",
  ),
  story(
    3,
    "الصورة الأولى: فريق من الأطفال يجلس على عشب الملعب حزينا بعد خسارة مباراة، والمدرب يتحدث إليهم. الصورة الثانية: الأطفال أنفسهم يرفعون كأسا في الملعب نفسه، والجمهور يهتف.\nاكتب قصة تربط بين الصورتين (40–60 كلمة).",
    "Variasi penghubung yang lebih tinggi: غير أن، ومنذ ذلك اليوم، وبعد… .",
    "خسر فريق الحي الصغير أول مباراة له بخمسة أهداف، فجلس اللاعبون على العشب يبكون، وظن بعضهم أن مغامرتهم انتهت قبل أن تبدأ. غير أن المدرب جمعهم وقال إن الهزيمة درس لا عار. ومنذ ذلك اليوم صاروا يتدربون كل صباح قبل المدرسة. وبعد ستة أشهر رفعوا كأس البطولة بعد فوز مثير على الفريق نفسه.",
  ),
];

// ---------- كتابي: رد على رسالة ----------

const replies: Question[] = [
  reply(
    1,
    "مرحبا،\nسأزور مدينتك لأول مرة الشهر القادم لحضور مؤتمر يستمر ثلاثة أيام، وسيبقى لي يوم واحد حر. ماذا تنصحني أن أزور؟ وهل يمكن أن نلتقي؟\nصديقك،\nرامي",
    "رد على رسالة رامي (50–100 كلمة): رحب بزيارته، واقترح عليه برنامجا ليومه الحر، وحدد موعدا ومكانا للقاء.",
    [
      "Menyambut kunjungan dengan hangat.",
      "Mengusulkan rencana satu hari dengan urutan waktu (في الصباح، بعد الظهر، وقت الغروب) dan alasan singkat.",
      "Menetapkan waktu dan tempat bertemu dengan ما رأيك أن…؟",
    ],
    "أهلا يا رامي،\nيسعدني كثيرا أنك ستزور مدينتي أخيرا! في يومك الحر أنصحك بأن تبدأ بالمدينة القديمة في الصباح الباكر، فأسواقها ومساجدها تستحق الزيارة قبل أن يشتد الزحام. وبعد الظهر يمكنك أن تزور متحف الفنون، ثم تتمشى على الكورنيش وقت الغروب، فهو أجمل ما في المدينة. أما العشاء فعلي، فأنا أعرف مطعما شعبيا ممتازا. ما رأيك أن نلتقي أمام باب المتحف في الساعة السادسة؟ أرسل إلي موعد وصولك واسم فندقك.\nإلى اللقاء،\nخالد",
  ),
  reply(
    1,
    "مرحبا،\nسأترك الشركة في نهاية الشهر، فقد قبلت عرض عمل في شركة أخرى. أردت أن أشكرك على كل ما تعلمته منك خلال السنوات الثلاث الماضية. هل نستطيع أن نشرب القهوة معا قبل أن أرحل؟\nزميلتك،\nدينا",
    "رد على رسالة دينا (50–100 كلمة): هنئها، وعبر عن مشاعرك تجاه رحيلها، واذكر ذكرى جميلة معها، واقترح موعدا للقاء.",
    [
      "Mengucapkan selamat (مبروك، أهنئك على…).",
      "Mengungkapkan perasaan campur: senang sekaligus sedih (…لكني حزين في الوقت نفسه).",
      "Menceritakan satu kenangan dengan fi'il madhi dan mengusulkan hari, jam, dan tempat bertemu.",
    ],
    "عزيزتي دينا،\nمبروك على عملك الجديد! أنا سعيد من أجلك، لكني حزين في الوقت نفسه، فالمكتب لن يكون كما كان بدونك. ما زلت أذكر أسبوعنا الأول في المشروع الكبير، عندما بقينا في المكتب حتى منتصف الليل لننهي العرض، ثم احتفلنا بالنجاح في مقهى الزاوية. والحقيقة أنني أنا الذي تعلمت منك الكثير. طبعا سنشرب القهوة معا! ما رأيك في يوم الخميس بعد العمل، في المقهى نفسه؟ وأتمنى أن نبقى على تواصل.\nمع خالص المودة،\nوليد",
  ),
  reply(
    2,
    "عزيزي المشارك،\nنشكرك على تسجيلك في ورشة التصوير الفوتوغرافي. نود إعلامك بأن الورشة نقلت من يوم السبت إلى يوم الأحد لأسباب تنظيمية. إذا كان الموعد الجديد لا يناسبك، فيمكنك أن تشارك في الورشة القادمة بعد شهر، أو أن تسترد رسوم التسجيل.\nإدارة مركز الفنون",
    "رد على رسالة المركز (50–100 كلمة): اذكر أي الخيارين تفضل ولماذا، واسأل سؤالين عن الورشة.",
    [
      "Register formal: pembuka تحية طيبة وبعد dan penutup مع الشكر والتقدير.",
      "Memilih satu opsi dengan alasan (لذلك أفضل أن… بدلا من…).",
      "Dua pertanyaan yang jelas dan sopan (وأود أن أسأل عن…).",
    ],
    "السادة في إدارة مركز الفنون،\nتحية طيبة وبعد،\nأشكركم على إعلامي بالتغيير. للأسف لا يناسبني يوم الأحد، لأني أعمل فيه، لذلك أفضل أن أشارك في الورشة القادمة بدلا من استرداد الرسوم، فأنا متحمس جدا لهذه الدورة. وأود أن أسأل عن أمرين: هل يجب أن أحضر كاميرا احترافية، أم يكفي الهاتف المحمول؟ وهل سيقدم الورشة القادمة المدرب نفسه؟ أرجو أن تؤكدوا لي تسجيلي في الموعد الجديد.\nمع الشكر والتقدير،\nفارس الأمين",
  ),
  reply(
    2,
    "منشور في مجموعة سكان الحي\nأفكر في فتح مقهى صغير للقراءة في حينا، فيه كتب يستطيع الزبائن أن يقرؤوها مجانا. هل تظنون أن الفكرة ستنجح؟ وما الذي تحبون أن تجدوه فيه؟\nليلى",
    "اكتب ردا على منشور ليلى (50–100 كلمة): عبر عن رأيك في الفكرة، واقترح شيئين يجعلان المقهى ناجحا، ونبهها إلى صعوبة محتملة.",
    [
      "Menanggapi ide dengan pendapat yang jelas dan alasan.",
      "Dua usulan dengan urutan (أولا… وثانيا…).",
      "Mengingatkan satu kesulitan secara halus (لكن انتبهي إلى…، ربما تحتاجين إلى…).",
    ],
    "فكرة رائعة يا ليلى! الحي يحتاج فعلا إلى مكان هادئ يلتقي فيه الناس بعيدا عن ضجيج المقاهي العادية، وأنا متأكد أن الطلاب سيكونون أول زبائنك. وعندي اقتراحان: أولا، أن تخصصي ركنا للأطفال فيه كتب مصورة، حتى تأتي الأسر أيضا، وثانيا، أن تنظمي أمسية شهرية يناقش فيها الزبائن كتابا واحدا. لكن انتبهي إلى أمر مهم، فبعض الزبائن قد يجلسون ساعات طويلة ولا يطلبون إلا فنجانا واحدا، وربما تحتاجين إلى حد أدنى للطلبات. بالتوفيق!\nمنير",
  ),
  reply(
    3,
    "من: مدير القسم\nإلى: حسن\nتلقيت طلبك الحصول على إجازة لمدة أسبوعين في الشهر القادم لحضور زفاف أخيك في الخارج. يؤسفني أن أخبرك بأن ذلك غير ممكن، لأن موعد تسليم مشروعنا الكبير يقع في الفترة نفسها، ونحتاج إلى كل أعضاء الفريق.",
    "رد على رسالة المدير (50–100 كلمة): أظهر تفهمك، واشرح أهمية الإجازة لك، واقترح حلا وسطا يضمن سير المشروع.",
    [
      "Menunjukkan pengertian terhadap alasan atasan (أتفهم تماما…).",
      "Menjelaskan pentingnya cuti dengan alasan pribadi yang sopan.",
      "Usulan jalan tengah yang konkret: lama cuti, pekerjaan yang diselesaikan lebih dulu, cara tetap terhubung.",
      "Register formal di pembuka dan penutup.",
    ],
    "حضرة المدير المحترم،\nتحية طيبة وبعد،\nأشكرك على ردك، وأتفهم تماما أهمية تسليم المشروع في موعده، فأنا حريص على نجاحه مثلك. لكن زفاف أخي مناسبة لا تتكرر، ولم أر أسرتي منذ سنتين. لذلك أقترح حلا وسطا، وهو أن أكتفي بإجازة خمسة أيام حول يوم الزفاف، وأن أنهي الجزء الخاص بي من المشروع قبل سفري، حتى لو اضطررت إلى العمل في عطلة نهاية الأسبوع. كما يمكنني أن أبقى على اتصال بالفريق طوال غيابي. أرجو أن تنظر في هذا الاقتراح.\nمع الاحترام،\nحسن",
  ),
  reply(
    3,
    "من: إدارة المدرسة\nإلى: أولياء الأمور\nقررت إدارة المدرسة منع الهواتف المحمولة منعا تاما داخل المدرسة ابتداء من الفصل القادم، بما في ذلك أوقات الاستراحة. ونرحب بملاحظاتكم قبل نهاية الشهر.",
    "اكتب رسالة إلى إدارة المدرسة (50–100 كلمة) بصفتك وليا لأمر أحد الطلاب: عبر عن موقفك من القرار، واذكر مشكلة عملية قد يسببها، واقترح تعديلا عليه.",
    [
      "Menyatakan sikap secara seimbang (أؤيد هدف القرار، غير أن…).",
      "Menyebut satu masalah praktis dengan contoh dari keluarga sendiri.",
      "Usulan perubahan yang konkret dengan أقترح أن….",
      "Register formal di pembuka dan penutup.",
    ],
    "إلى إدارة المدرسة المحترمة،\nتحية طيبة وبعد،\nأنا والد الطالبة سلمى من الصف الثاني الثانوي. أؤيد هدف القرار، فالهاتف يشتت انتباه الطلاب ويقلل حركتهم في الاستراحة. غير أن المنع التام قد يسبب مشكلة عملية للأسر، فابنتي تعود إلى البيت وحدها بالحافلة، وأحتاج إلى الاتصال بها إذا تغير موعد خروجها. لذلك أقترح أن يسلم الطلاب هواتفهم عند الدخول لتحفظ في خزانة مغلقة، ثم يستلموها عند الخروج، وأن يكون في الإدارة هاتف يستعمله الطلاب عند الضرورة.\nمع خالص التقدير،\nأحمد العلي",
  ),
];

// ---------- كتابي: تعليق على رأي ----------

const opinions: Question[] = [
  opinion(
    1,
    "كتب أحد القراء في مجلة أسبوعية: «المال أفضل هدية في المناسبات، لأن صاحب المناسبة يعرف ما يحتاج إليه أكثر منا.»",
    "Memberi contoh situasi yang berbeda (pernikahan, hadiah antarteman).",
    "لا شك في أن للهدية المالية فوائد، فصاحب المناسبة يشتري بها ما يحتاج إليه فعلا، ولا يضطر إلى الاحتفاظ بهدايا لا يستعملها، وهي مناسبة خاصة للعرسان الذين يبدؤون حياتهم. غير أن المال يفقد الهدية جزءا من معناها، فالهدية التي نختارها بعناية تدل على أننا نعرف ذوق صاحبها ونهتم به، وتبقى ذكرى سنوات طويلة. لذلك أرى أن المال مناسب في الأعراس، أما بين الأصدقاء فأفضل هدية بسيطة تحمل لمسة شخصية.",
  ),
  opinion(
    1,
    "نشر أحد المؤثرين: «الطبخ في البيت مضيعة للوقت، فتطبيقات التوصيل توفر لنا كل ما نحتاج إليه.»",
    "Memakai ثم إن… untuk menambah argumen kedua.",
    "صحيح أن تطبيقات التوصيل سهلت حياتنا، خاصة لمن يعمل ساعات طويلة أو يعيش وحده، فهي توفر الوقت والجهد، وتتيح لنا أن نجرب أطباقا من مطابخ مختلفة. لكن الاعتماد عليها كل يوم مكلف، والطعام الجاهز كثيرا ما يحتوي على كمية كبيرة من الملح والدهون. ثم إن الطبخ في البيت ليس مجرد إعداد طعام، بل هو وقت تجتمع فيه الأسرة وتتبادل الحديث. لذلك لا أوافق على هذا الرأي، وأرى أن التوصيل حل مفيد في الأيام المزدحمة فقط.",
  ),
  opinion(
    2,
    "اقترح أحد أعضاء مجلس المدينة: «يجب أن يكون الدخول إلى جميع المتاحف مجانيا للجميع.»",
    "Mempertimbangkan akibat praktis (biaya perawatan, siapa yang menanggung) dan mengusulkan jalan tengah.",
    "يهدف هذا الاقتراح إلى غاية نبيلة، فالمتاحف تحفظ ذاكرة الشعوب، ومن حق كل مواطن أن يعرف تاريخه وفنه مهما كان دخله. كما أن الدخول المجاني قد يشجع الأسر والطلاب على زيارة المتاحف بانتظام بدلا من زيارتها مرة واحدة في العمر. ومع ذلك، تحتاج المتاحف إلى أموال كبيرة لصيانة القطع وتوظيف الخبراء، وقد يؤدي إلغاء الرسوم إلى إهمالها إذا لم تعوضها الدولة. في رأيي، الحل الأفضل أن يكون الدخول مجانيا للطلاب وكبار السن، ويوما واحدا في الأسبوع للجميع.",
  ),
  opinion(
    2,
    "كتب أحد المعلمين في مدونته: «تعليم البرمجة في المدرسة الابتدائية أهم من حصص الرسم والموسيقى.»",
    "Menolak klaim 'lebih penting' tanpa menolak gagasan pemrograman (لا أوافق على أن يكون ذلك على حساب…).",
    "أفهم لماذا يدعو المعلم إلى ذلك، فالبرمجة أصبحت مهارة مطلوبة في كثير من المهن، وهي تعلم الطفل التفكير المنطقي وحل المشكلات خطوة خطوة. لكني لا أوافق على أن يكون ذلك على حساب الرسم والموسيقى، فهذه المواد تنمي الخيال والإحساس بالجمال، وتساعد الأطفال على التعبير عن مشاعرهم، وهي مهارات يحتاج إليها المبرمج نفسه. ثم إن الطفل في هذه السن يحتاج إلى التنوع أكثر من التخصص. لذلك أرى أن نضيف البرمجة إلى المنهج بطريقة ممتعة، دون أن نحذف الفنون.",
  ),
  opinion(
    3,
    "كتب مدير إحدى الشركات في مقال رأي: «من حق الشركات أن تراقب ما ينشره موظفوها على مواقع التواصل الاجتماعي.»",
    "Membedakan hak yang sah dari perluasannya yang berlebihan, lalu menawarkan solusi dengan ليس في… بل في….",
    "يستند صاحب هذا الرأي إلى حجة لها وزنها، فما ينشره الموظف قد يسيء إلى سمعة الشركة، خاصة إذا كشف أسرار العمل أو تحدث باسمها دون إذن. غير أن المراقبة الشاملة تتجاوز هذا الحق المشروع، فالحساب الشخصي جزء من الحياة الخاصة، ولا ينبغي أن يخاف الموظف على وظيفته إذا عبر عن آرائه. لذلك أرى أن الحل ليس في المراقبة، بل في قواعد واضحة يوقع عليها الموظف، تحدد ما يمنع نشره عن الشركة، وتترك له حريته فيما عدا ذلك.",
  ),
  opinion(
    3,
    "اقترح رئيس إحدى الجامعات: «يجب أن يكون التطوع مئة ساعة شرطا للحصول على الشهادة الجامعية.»",
    "Menunjukkan kontradiksi dalam gagasan itu sendiri (kewajiban vs. makna sukarela) dengan إذ atau فضلا عن أن.",
    "قد يبدو ربط الشهادة بالتطوع فكرة غريبة، لكنها لا تخلو من منطق، فالتطوع يخرج الطالب من قاعة الدرس إلى الواقع، ويعلمه المسؤولية والعمل مع أناس مختلفين عنه، وهي مهارات لا تقيسها الامتحانات. ومع ذلك، فإن فرض التطوع يتناقض مع معناه، إذ يصبح واجبا يؤديه الطالب لينتهي منه لا ليتعلم منه، فضلا عن أن بعض الطلاب يعملون ليدفعوا رسوم دراستهم. لذلك أفضل أن تشجع الجامعة التطوع بمواد اختيارية أو شهادات تقدير، بدلا من أن تجعله شرطا إلزاميا.",
  ),
];

// ---------- شفهي: لعب الأدوار ----------

const roles: Question[] = [
  role(
    1,
    "اشتريت هاتفا جديدا قبل أسبوع، وتوقفت شاشته عن العمل فجأة. اذهب إلى المتجر، واشرح المشكلة، واطلب استبدال الهاتف. البائع سيقترح أن يرسله إلى الإصلاح لمدة ثلاثة أسابيع، فارفض اقتراحه بأدب وقدم حججك.",
    [
      "Menjelaskan kapan membeli dan apa masalahnya (اشتريت… قبل…، توقفت…).",
      "Meminta penggantian dengan sopan (أرجو أن تستبدلوه…).",
      "Menolak usul servis tiga minggu dengan alasan (لا أستطيع… لأن…).",
      "Menawarkan alternatif dan menutup dengan kesepakatan yang jelas.",
    ],
    "صباح الخير. اشتريت هذا الهاتف من متجركم قبل أسبوع، وهذه الفاتورة. أمس توقفت الشاشة عن العمل فجأة، مع أني لم أسقطه ولم يصبه الماء. لذلك أرجو أن تستبدلوه بهاتف جديد. تقول إنكم سترسلونه إلى الإصلاح ويعود بعد ثلاثة أسابيع؟ أنا آسف، لكن هذا لا يناسبني، فأنا أستعمل الهاتف في عملي كل يوم، ولا أستطيع أن أبقى بدونه كل هذه المدة. ثم إن الجهاز جديد تماما، والعيب فيه ليس بسببي. إذا لم يكن عندكم النوع نفسه، فأقبل نوعا مشابها، أو أن تعطوني هاتفا بديلا حتى يعود هاتفي من الإصلاح. هل نتفق على ذلك؟",
  ),
  role(
    1,
    "أنت عضو في نادي الطلاب بالجامعة، وتريد أن تنظم رحلة لمدة يومين للطلاب الأجانب. تحدث مع مسؤول النشاطات، واعرض فكرتك (المكان، البرنامج، التكلفة)، واطلب من الجامعة دعما ماليا.",
    [
      "Memaparkan ide dengan rinci: tempat, acara, jumlah peserta, biaya.",
      "Menjelaskan manfaat kegiatan bagi mahasiswa asing.",
      "Meminta dukungan dana dengan sopan dan menyebut jumlah yang konkret.",
      "Menanggapi pertanyaan atau keraguan pejabat kampus.",
    ],
    "مساء الخير يا أستاذ. أنا من نادي الطلاب، وعندي فكرة أريد أن أعرضها عليك. نريد أن ننظم رحلة لمدة يومين إلى الجبل الأخضر لطلاب التبادل الأجانب، وعددهم نحو ثلاثين طالبا. في اليوم الأول نزور القرى القديمة ونتعرف على الحرف التقليدية، وفي اليوم الثاني نمشي في الجبل ونتناول الغداء عند أسرة محلية. الهدف أن يتعرف الطلاب على ثقافة البلد خارج المدينة، وأن يمارسوا اللغة العربية في الحياة الحقيقية. التكلفة نحو مئة دينار لكل طالب، وهذا مبلغ كبير لبعضهم. لذلك نرجو أن تتحمل الجامعة ثمن الحافلة، وسيدفع الطلاب الباقي. هل تحتاج إلى خطة مكتوبة؟ يمكنني أن أرسلها إليك غدا.",
  ),
  role(
    2,
    "جارك يركن سيارته كل يوم تقريبا أمام باب مرآبك، فتتأخر عن عملك لأنك لا تستطيع إخراج سيارتك. تحدث معه بلباقة، واشرح المشكلة، واستمع إلى عذره، واقترح حلا يرضي الطرفين.",
    [
      "Membuka pembicaraan dengan ramah tanpa menuduh.",
      "Menjelaskan masalah dan akibatnya dengan contoh konkret.",
      "Menanggapi alasan tetangga dengan pengertian (أفهم أن…).",
      "Mengusulkan solusi yang adil bagi kedua pihak (ما رأيك أن…؟).",
    ],
    "مساء الخير يا أبا سعيد، هل عندك دقيقة؟ أريد أن أتحدث معك في أمر صغير. لاحظت أن سيارتك تقف أمام باب مرآبي في أكثر الأيام، وأمس تأخرت عن اجتماع مهم نصف ساعة لأني لم أستطع إخراج سيارتي. أفهم أن الشارع مزدحم، وأن إيجاد مكان قرب البيت صعب، خاصة في المساء. لكني أخرج كل يوم في السابعة صباحا. ما رأيك أن نتبادل أرقام الهواتف، فإذا اضطررت إلى الوقوف هنا ليلا، ترسل إلي رسالة وتحرك السيارة قبل السابعة؟ ويمكنك أيضا أن تقف أمام بيتي في عطلة نهاية الأسبوع، فأنا لا أستعمل السيارة كثيرا. هل يناسبك هذا؟",
  ),
  role(
    2,
    "تلقيت عرض عمل في شركة تحبها، لكن الراتب المعروض أقل مما توقعت. تحدث مع مديرة الموارد البشرية، واشكرها على العرض، وفاوض على الراتب أو على مزايا أخرى، دون أن ترفض العرض.",
    [
      "Berterima kasih dan menunjukkan minat yang tulus pada pekerjaan itu.",
      "Menyampaikan harapan gaji dengan alasan (pengalaman, keterampilan, standar pasar).",
      "Menawarkan alternatif jika gaji tidak bisa naik (kerja jarak jauh, pelatihan, evaluasi lebih cepat).",
      "Nada sopan dan positif sampai akhir.",
    ],
    "شكرا جزيلا على العرض، فأنا معجب كثيرا بشركتكم وبالمشاريع التي تعملون عليها، وأتمنى أن أنضم إليكم. لكن عندي ملاحظة على الراتب، فهو أقل قليلا مما توقعت، خاصة أن عندي خبرة أربع سنوات في المجال نفسه، وأتقن ثلاث لغات، وهذا ما تحتاجون إليه في قسم التصدير. هل يمكن أن نصل إلى رقم أعلى بنحو عشرة في المئة؟ وإذا كانت ميزانية هذا العام لا تسمح بذلك، فأنا مستعد لقبول الراتب الحالي بشرط أن يراجع بعد ستة أشهر بدلا من سنة، أو أن تسمحوا لي بالعمل من البيت يومين في الأسبوع. ما رأيك؟",
  ),
  role(
    3,
    "أنت ممثل الطلاب في الجامعة. قررت الإدارة إلغاء الحافلة الليلية التي تنقل الطلاب من المكتبة إلى السكن الجامعي، بسبب تكلفتها. قابل نائب رئيس الجامعة، واقنعه بالإبقاء عليها، واقترح حلولا لتقليل التكلفة.",
    [
      "Register resmi kepada pejabat (حضرة النائب، اسمح لي أن…).",
      "Argumen yang tersusun: keamanan, prestasi belajar, keadilan bagi mahasiswa tanpa kendaraan.",
      "Mengakui masalah biaya sebelum menawarkan solusi (أتفهم أن… لكن…).",
      "Minimal dua usulan penghematan yang konkret dan permintaan keputusan yang jelas.",
    ],
    "شكرا لأنك قبلت أن تقابلني يا حضرة النائب. جئت باسم الطلاب لأتحدث عن قرار إلغاء الحافلة الليلية. أتفهم أن الجامعة تواجه ضغوطا مالية، لكن هذه الحافلة ليست ترفا. فكثير من الطلاب يبقون في المكتبة حتى العاشرة، خاصة في فترة الامتحانات، والطريق إلى السكن طويل وغير مضاء جيدا، وقد سمعنا عن حوادث سرقة فيه. ثم إن إلغاءها سيضر بالطلاب الذين لا يملكون سيارات أكثر من غيرهم. ولدينا اقتراحات لتقليل التكلفة: أولا، أن تعمل الحافلة في أيام الدراسة فقط، لا في العطل. وثانيا، أن تستبدل الحافلة الكبيرة بحافلة صغيرة تستهلك وقودا أقل. وثالثا، أن يدفع الطلاب مبلغا رمزيا في الشهر. هل يمكن أن نؤجل القرار شهرا لنجرب هذه الحلول؟",
  ),
  role(
    3,
    "صديقك يريد أن يترك دراسة الطب في السنة الرابعة ليتفرغ للموسيقى. ناقشه، واستمع إلى حججه، وحاول أن تقنعه بحل وسط دون أن تفرض عليه رأيك.",
    [
      "Mengajukan pertanyaan untuk memahami alasannya (لماذا الآن؟ ماذا تخطط…؟).",
      "Mengakui hal yang benar dalam argumennya sebelum menyampaikan kekhawatiran.",
      "Menawarkan jalan tengah yang realistis (menunda, cuti akademik, kursus musik paralel).",
      "Menghormati keputusannya di akhir (القرار قرارك في النهاية).",
    ],
    "أفهم أن الموسيقى شغفك منذ الصغر، وأنا أعرف أنك موهوب فعلا. لكن قل لي، لماذا الآن بالضبط؟ هل حدث شيء جعلك تقرر ذلك؟ أنت تقول إنك لا تشعر بالسعادة في الطب، وهذا مهم، ولا أريدك أن تقضي حياتك في عمل تكرهه. لكن أخشى أن تندم على ترك أربع سنوات من الجهد قبل التخرج بسنتين فقط. ما رأيك أن تكمل دراستك، وتسجل في الوقت نفسه في معهد للموسيقى في المساء؟ أو أن تطلب إيقافا مؤقتا لسنة واحدة تجرب فيها الموسيقى بجدية، ثم تقرر؟ هكذا لا تغلق أي باب. على كل حال، القرار قرارك في النهاية، وسأدعمك مهما اخترت.",
  ),
];

// ---------- شفهي: حديث متصل ----------

const monologues: Question[] = [
  mono(
    1,
    "تحدث عن عادة أو تقليد في بلدك تحبه: ما هو؟ ما أصله ومعناه؟ وهل تغير مع الزمن؟",
    [
      "Memperkenalkan tradisinya dengan jelas (kapan, siapa, bagaimana).",
      "Menjelaskan makna atau asal-usulnya.",
      "Membandingkan dulu dan sekarang (في الماضي… أما اليوم فـ…).",
      "Penutup dengan alasan pribadi mengapa menyukainya.",
    ],
    "من العادات التي أحبها كثيرا في إندونيسيا عادة «موديك»، أي العودة إلى القرية قبل عيد الفطر. ففي الأيام الأخيرة من رمضان يسافر عدد كبير جدا من الناس من المدن الكبيرة إلى قراهم ليحتفلوا بالعيد مع والديهم وأقاربهم. ومعنى هذه العادة أن الإنسان مهما ابتعد يبقى مرتبطا بأصله وأسرته، وأن العيد فرصة لطلب السماح من الكبار. في الماضي كان الناس يسافرون بالحافلات والقطارات المزدحمة أياما، أما اليوم فقد تحسنت الطرق، وصار بعضهم يسافر بالطائرة، كما أن بعض الأسر صارت تلتقي عبر مكالمات الفيديو إذا لم تستطع السفر. ومع ذلك يبقى الشعور نفسه. أحب هذه العادة لأنها تجمع العائلة الكبيرة كلها في بيت جدتي مرة كل عام.",
  ),
  mono(
    1,
    "تحدث عن تجربة صعبة مررت بها: ماذا حدث؟ كيف تغلبت عليها؟ وماذا تعلمت منها؟",
    [
      "Menceritakan kejadian dengan urutan yang jelas dan fi'il madhi.",
      "Menggambarkan perasaan saat itu (شعرت بـ…، كنت خائفا…).",
      "Menjelaskan langkah-langkah mengatasinya.",
      "Menutup dengan pelajaran yang diambil (تعلمت أن…).",
    ],
    "قبل ثلاث سنوات حصلت على منحة للدراسة في تركيا، ولم أكن أعرف كلمة واحدة من التركية. في الأسابيع الأولى شعرت بوحدة شديدة، فلم أكن أفهم المحاضرات، ولا أستطيع أن أشتري شيئا من السوق دون أن أستعمل الإشارات. وفكرت جديا في الرجوع إلى بلدي. لكن زميلا تركيا في السكن عرض علي أن نتبادل الدروس، فأعلمه الإنجليزية ويعلمني التركية كل مساء. وبدأت أيضا أشاهد الأخبار التركية وأكتب الكلمات الجديدة في دفتر صغير. بعد ستة أشهر صرت أفهم أغلب المحاضرات، وفي نهاية السنة قدمت عرضا كاملا بالتركية. تعلمت من هذه التجربة أن البدايات الصعبة لا تعني الفشل، وأن طلب المساعدة ليس ضعفا.",
  ),
  mono(
    2,
    "«العمل من البيت أفضل للموظف وللشركة.» ناقش هذا الرأي، واذكر الإيجابيات والسلبيات، ثم قدم رأيك مع أمثلة.",
    [
      "Pengantar yang menyebut topik dan arah pembahasan.",
      "Minimal dua kelebihan dan dua kekurangan, baik bagi pegawai maupun perusahaan.",
      "Contoh konkret dari pengalaman sendiri atau orang yang dikenal.",
      "Kesimpulan dengan pendapat pribadi yang jelas.",
    ],
    "العمل من البيت موضوع تختلف فيه الآراء كثيرا. من ناحية، يوفر على الموظف وقت الطريق وتكاليفه، فأختي مثلا كانت تقضي ساعتين يوميا في الازدحام، وصارت تستغل هذا الوقت في الرياضة. كما تستطيع الشركة أن توفر في إيجار المكاتب، وأن توظف أشخاصا يعيشون في مدن أخرى. ومن ناحية أخرى، يشعر بعض الموظفين بالوحدة، ويجدون صعوبة في الفصل بين العمل والحياة الخاصة، فيعملون حتى ساعة متأخرة. والشركة أيضا قد تخسر روح الفريق والأفكار التي تولد في الأحاديث العفوية بين الزملاء. في رأيي، الحل الأفضل هو النظام المختلط: يومان أو ثلاثة في البيت، والباقي في المكتب، بحيث نجمع بين المرونة والتواصل الحقيقي.",
  ),
  mono(
    2,
    "قارن بين حياة أجدادك وحياتنا اليوم: ما الذي تحسن؟ وما الذي خسرناه في رأيك؟",
    [
      "Membandingkan minimal dua bidang (kesehatan, pendidikan, hubungan sosial, ritme hidup).",
      "Memakai penanda perbandingan: بينما، أما… فـ…، أكثر/أقل… من.",
      "Contoh konkret dari keluarga sendiri.",
      "Kesimpulan yang seimbang.",
    ],
    "عاش جدي في قرية صغيرة، وكانت حياته مختلفة جدا عن حياتنا. لا شك في أن أشياء كثيرة تحسنت، فالعلاج اليوم أسهل وأفضل، بينما كان جدي يسافر يوما كاملا ليصل إلى أقرب طبيب. والتعليم أيضا صار متاحا للجميع، فجدتي لم تدخل المدرسة قط، أما أخواتي فكلهن خريجات جامعة. لكننا خسرنا أشياء أيضا. ففي زمن أجدادنا كان الجيران يعرفون بعضهم ويساعد بعضهم بعضا، أما نحن فقد لا نعرف اسم جارنا في البناية نفسها. وكانت الحياة أبطأ وأهدأ، فكان عندهم وقت للجلوس مع الأسرة كل مساء، بينما نركض نحن طوال اليوم. في رأيي، لا أريد أن أرجع إلى الماضي، لكني أتمنى أن نحافظ على قيم التضامن والبساطة التي عاش بها أجدادنا.",
  ),
  mono(
    3,
    "«الشهرة على مواقع التواصل الاجتماعي لم تعد مرتبطة بالموهبة.» ناقش هذا الرأي، واذكر حججا تؤيده وأخرى تعارضه، ثم قدم موقفك.",
    [
      "Pengantar yang merumuskan masalahnya, bukan sekadar mengulang pernyataan.",
      "Argumen pro dan kontra dengan contoh (jenis konten, algoritma, karier yang bertahan lama).",
      "Penghubung argumentatif tingkat tinggi: لا يمكن إنكار أن، في المقابل، فضلا عن ذلك.",
      "Kesimpulan yang bernuansa, bukan setuju atau menolak mutlak.",
    ],
    "يطرح هذا الرأي سؤالا مهما عن معنى النجاح في عصرنا. لا يمكن إنكار أن بعض الناس يصبحون مشهورين بسبب مقطع غريب أو تحد سخيف، لا بسبب موهبة حقيقية، وأن المنصات تكافئ ما يثير الانتباه بسرعة، لا ما يحتاج إلى جهد وعمق. فضلا عن ذلك، يستطيع من يملك المال أن يشتري الإعلانات والمتابعين. في المقابل، فتحت هذه المواقع أبوابا كانت مغلقة أمام موهوبين كثيرين، فهناك مغنون وطباخون ومعلمون لم تكن أي قناة تلفزيونية لتلتفت إليهم، ثم وصلوا إلى ملايين الناس بفضل جودة ما يقدمونه. والملاحظ أن الشهرة السريعة تختفي بسرعة أيضا، أما من يستمر سنوات فغالبا ما يكون صاحب موهبة أو جهد حقيقي. لذلك أرى أن الموهبة لم تعد شرطا للشهرة، لكنها ما زالت شرطا لبقائها.",
  ),
  mono(
    3,
    "هل ينبغي أن تفرض الدولة ضرائب أعلى على الأطعمة والمشروبات غير الصحية؟ قدم رأيك مع حجج وأمثلة، وناقش الرأي المخالف.",
    [
      "Menjelaskan tujuan kebijakan dan logika di baliknya.",
      "Menyampaikan argumen pendukung dan keberatan (kebebasan memilih, beban bagi keluarga miskin).",
      "Menanggapi keberatan secara langsung (قد يقال إن… لكن…).",
      "Kesimpulan dengan syarat atau kebijakan pendamping (بشرط أن…).",
    ],
    "تطرح فكرة فرض ضرائب على المشروبات السكرية والوجبات السريعة، والهدف منها حماية صحة المواطنين وتخفيف العبء على المستشفيات. ومنطق هذه الفكرة بسيط: إذا ارتفع سعر المنتج قل استهلاكه في الغالب. ثم إن هذه الضرائب يمكن أن تمول برامج للرياضة المدرسية أو للتوعية الغذائية. قد يقال إن الدولة لا يحق لها أن تتدخل فيما يأكله الناس، وإن هذه الضرائب تضر بالأسر الفقيرة أكثر من غيرها. وهذا اعتراض جدي، لكن الضريبة لا تمنع أحدا من الشراء، بل تجعله يفكر قبل أن يشتري. أما مسألة الفقراء فيمكن حلها إذا استعملت عائدات الضريبة لتخفيض أسعار الخضار والفواكه. لذلك أؤيد هذه الضرائب، بشرط أن تكون جزءا من سياسة شاملة، لا مجرد وسيلة لجمع المال.",
  ),
];

export const cimaB2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...news,
    ...talks,
    ...articles,
    ...notices,
    ...nasb,
    ...sarf,
    ...styles,
    ...links,
    ...stories,
    ...replies,
    ...opinions,
    ...roles,
    ...monologues,
  ],
  taskGroups: [
    { name: "فهم المسموع", tasks: [L_NEWS, L_TALK] },
    { name: "فهم المقروء", tasks: [R_ART, R_MSG] },
    { name: "التراكيب", tasks: [T_NASB, T_SARF, T_STYLE, T_LINK] },
    { name: "التعبير الكتابي", tasks: [W_STORY, W_REPLY, W_OPINION] },
    { name: "التعبير الشفهي", tasks: [S_ROLE, S_MONO] },
  ],
  taskAlias: {
    "فهم المسموع: نشرة أخبار": L_NEWS,
    "فهم المسموع: تقرير": L_NEWS,
    "فهم المسموع: مقابلة": L_TALK,
    "فهم المسموع: حوار في العمل": L_TALK,
    "فهم المقروء: رسالة إلى المحرر": R_MSG,
    "فهم المقروء: إعلان رسمي": R_MSG,
    "التراكيب: المفعول المطلق": T_NASB,
    "التراكيب: الحال": T_NASB,
    "التراكيب: الممنوع من الصرف": T_SARF,
    "التراكيب: المبني للمجهول": T_SARF,
    "التراكيب: العدد": T_LINK,
    "Tâche 1: نص سردي من صورتين": W_STORY,
    "Tâche 3: التعليق على منشور": W_OPINION,
    "Tâche 2: لعب الأدوار": S_ROLE,
    "Tâche 3: حديث متصل": S_MONO,
  },
};
