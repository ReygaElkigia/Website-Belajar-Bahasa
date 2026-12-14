import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal CIMA C1 (Autonome): 9 soal per jenis tugas objektif, 6 tugas per jenis
 * tulisan, dan 6 tugas per jenis lisan, bertahap dari Dasar (C1 bawah: komentar,
 * wawancara, dan dokumen dengan argumen yang tersusun jelas) ke Mahir (C1 atas: kuliah,
 * diskusi panel, esai pemikiran, dan prosa sastra dengan makna tersirat). Bahasa Arab
 * fusha modern ragam akademik dan sastra. Bacaan ditulis tanpa harakat seperti di CIMA;
 * soal التراكيب diberi harakat seperlunya untuk menguji i'rab. Semua soal ditulis tim
 * Tutur meniru jenis tugas CIMA, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_MONO = "فهم المسموع: محاضرة وتعليق";
const L_DIAL = "فهم المسموع: نقاش وحوار";
const R_ESSAY = "فهم المقروء: مقال فكري";
const R_LIT = "فهم المقروء: نص أدبي";
const R_DOC = "فهم المقروء: وثائق رسمية";
const T_NAW = "التراكيب: النواسخ والمنصوبات";
const T_STYLE = "التراكيب: الأساليب";
const T_SARF = "التراكيب: الصرف والعدد";
const T_BAL = "التراكيب: البلاغة والأسلوب";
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

/** التراكيب: lengkapi kalimat atau kenali gaya bahasanya; opsi pertama benar. */
const tr = (task: string, level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task, level, prompt, opts, explain });

const STORY_CHECK = [
  "Alur yang jelas: apa yang terjadi sebelum, di antara, dan sesudah adegan dalam gambar.",
  "Penghubung naratif tingkat lanjut yang bervariasi: غير أن، وما إن… حتى، بينما، ومنذ ذلك الحين.",
];

const story = (level: Lv, prompt: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_STORY,
  level,
  prompt,
  minWords: 60,
  maxWords: 90,
  minutes: 20,
  checklist: [...STORY_CHECK, extra, "Panjang 60 sampai 90 kata (latihan C1, lebih panjang dari batas resmi 40–60 kata)."],
  model,
});

const reply = (level: Lv, passage: string, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: W_REPLY,
  level,
  passage,
  prompt,
  minWords: 120,
  maxWords: 180,
  minutes: 30,
  checklist: [...points, "Panjang 120 sampai 180 kata (latihan C1, lebih panjang dari batas resmi 50–100 kata)."],
  model,
});

const OPINION_CHECK = [
  "Pengantar yang menempatkan pendapat itu dalam konteksnya, bukan sekadar mengulangnya.",
  "Argumen pendukung disajikan secara adil sebelum dibantah (لا شك في أن… غير أن… / صحيح أن… بيد أن…).",
  "Sikap pribadi yang bernuansa dan beralasan di akhir (ومن ثم أرى أن… / لذلك لا أرى أن… بل…).",
];

const opinion = (level: Lv, passage: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_OPINION,
  level,
  passage,
  prompt: "اكتب تعليقا (تمرين: 150–200 كلمة) تعرض فيه حجج المؤيدين والمعارضين لهذا الرأي، ثم تبين موقفك معللا.",
  minWords: 150,
  maxWords: 200,
  minutes: 30,
  checklist: [...OPINION_CHECK, extra, "Panjang 150 sampai 200 kata (latihan C1, lebih panjang dari batas resmi 50–100 kata)."],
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

// ---------- فهم المسموع: محاضرة وتعليق ----------

const C_FREELANCE =
  "يختار عدد من الشباب أن يتركوا وظائف مستقرة في الشركات ليعملوا لحسابهم الخاص، مصممين أو مترجمين أو مبرمجين. ويرى هؤلاء أن العمل الحر يمنحهم حرية في اختيار المشاريع وتنظيم الوقت لا توفرها الوظيفة التقليدية. غير أن لهذه الحرية ثمنا لا يظهر في البداية، فالعامل الحر لا يحصل على راتب ثابت في نهاية كل شهر، ولا على تأمين صحي أو إجازة مدفوعة، وعليه أن يبحث عن عملائه بنفسه. ولذلك ينصح الخبراء من يفكر في هذه الخطوة بألا يترك وظيفته قبل أن يكون له عدد من العملاء الدائمين، وأن يدخر ما يكفيه ستة أشهر على الأقل.";
const C_BIAS =
  "في محاضرة اليوم سنتناول ظاهرة يسميها علماء النفس «الانحياز التأكيدي»، وهي ميلنا إلى البحث عن المعلومات التي تؤيد ما نعتقده مسبقا، وإلى تذكرها وتصديقها أكثر من غيرها، مع إهمال ما يخالفها أو التقليل من شأنه. ولا يتعلق الأمر بالجهل أو بقلة الذكاء، فكثير من الباحثين يرون أن أصحاب المستوى التعليمي المرتفع ليسوا بمنأى عن هذه الظاهرة، بل قد يكونون أبرع من غيرهم في إيجاد الحجج للدفاع عن آرائهم. وتزداد خطورتها حين تعرض علينا المنصات الرقمية ما يشبه ما أعجبنا من قبل، فنظن أن الناس جميعا يفكرون مثلنا. أما العلاج فليس في أن نتخلى عن قناعاتنا، بل في أن نتعمد قراءة أقوى ما كتبه المخالفون، لا أضعفه.";
const C_TERMS =
  "حين دخلت المخترعات الحديثة إلى العالم العربي في القرن التاسع عشر، وجد اللغويون أنفسهم أمام سؤال عملي، وهو كيف نسمي ما لم يعرفه أجدادنا؟ وقد سلكوا في ذلك طرقا عدة. أولها إحياء ألفاظ قديمة وشحنها بمعان جديدة، كلفظ «القطار» الذي كان يطلق على الإبل يتبع بعضها بعضا، ولفظ «الهاتف» الذي كان يعني الصوت يسمع ولا يرى صاحبه. وثانيها الاشتقاق على أوزان العربية المعروفة، كما في «الحاسوب» على وزن فاعول. وثالثها التعريب، أي إدخال اللفظ الأجنبي مع تطويعه لأصوات العربية وأوزانها، كما في «التلفاز». ولم يكن الخلاف بين هذه الطرق خلافا لغويا خالصا؛ فأنصار الاشتقاق رأوا فيه حماية لهوية اللغة، بينما رأى أنصار التعريب أن اللغة الحية لا تخشى الاقتراض، وأن العربية نفسها اقترضت في عصورها الأولى. والذي أميل إليه أن الحكم في النهاية للاستعمال، فكم من لفظ وضعته المجامع بعناية ثم لم يلتفت إليه أحد، وكم من لفظ معرب استقر حتى نسي الناس أصله.";

const lectures: Question[] = [
  ...listen(L_MONO, 1, C_FREELANCE, [
    ["ما الذي يجذب هؤلاء الشباب إلى العمل الحر؟", ["الحرية في اختيار المشاريع وتنظيم الوقت", "الراتب الثابت في نهاية كل شهر", "التأمين الصحي والإجازات المدفوعة"], "يمنحهم حرية في اختيار المشاريع وتنظيم الوقت. Gaji tetap, asuransi, dan cuti berbayar justru disebut sebagai hal yang tidak didapat pekerja lepas."],
    ["ما «الثمن» الذي يتحدث عنه المعلق؟", ["غياب الدخل الثابت والضمانات والاضطرار إلى البحث عن العملاء", "كثرة الاجتماعات مع المديرين", "ارتفاع الضرائب على المترجمين والمصممين"], "غير أن لهذه الحرية ثمنا: tanpa gaji tetap, tanpa asuransi dan cuti berbayar, dan harus mencari klien sendiri. Rapat dan pajak tidak disebut."],
    ["بماذا ينصح الخبراء من يفكر في هذه الخطوة؟", ["ألا يترك وظيفته قبل أن يضمن عملاء دائمين ومدخرات كافية", "أن يترك وظيفته فورا ما دام شابا", "أن يجمع بين الوظيفة والعمل الحر طوال حياته"], "بألا يترك وظيفته قبل أن يكون له عدد من العملاء الدائمين، وأن يدخر ما يكفيه ستة أشهر: dua syarat sebelum berhenti, bukan larangan berhenti selamanya."],
  ]),
  ...listen(L_MONO, 2, C_BIAS, [
    ["ما «الانحياز التأكيدي» كما عرفه المحاضر؟", ["الميل إلى تصديق ما يؤيد آراءنا السابقة وإهمال ما يخالفها", "العجز عن تذكر المعلومات الجديدة", "الثقة المفرطة بآراء الخبراء"], "ميلنا إلى البحث عن المعلومات التي تؤيد ما نعتقده مسبقا… مع إهمال ما يخالفها. Masalahnya bukan daya ingat, dan pakar tidak disinggung."],
    ["ماذا يقول المحاضر عن علاقة هذه الظاهرة بالمستوى التعليمي؟", ["التعليم المرتفع لا يحمي منها، بل قد يزيد القدرة على تبرير الآراء", "تختفي عند أصحاب الشهادات العليا", "سببها المباشر قلة التعليم"], "ليسوا بمنأى عن هذه الظاهرة (tidak kebal), بل قد يكونون أبرع… في إيجاد الحجج. Kalimat ولا يتعلق الأمر بالجهل menolak anggapan bahwa penyebabnya kurang pendidikan."],
    ["ما العلاج الذي يقترحه المحاضر؟", ["أن نتعمد قراءة أقوى حجج المخالفين", "أن نتخلى عن قناعاتنا السابقة", "أن نتوقف عن استعمال المنصات الرقمية"], "Pola ليس في… بل في…: obatnya bukan meninggalkan keyakinan, melainkan sengaja membaca argumen terkuat pihak lain (أقوى ما كتبه المخالفون، لا أضعفه). Berhenti memakai platform tidak diusulkan."],
  ]),
  ...listen(L_MONO, 3, C_TERMS, [
    ["ما المثال الذي ذكره المحاضر على إحياء لفظ قديم بمعنى جديد؟", ["الهاتف", "الحاسوب", "التلفاز"], "الهاتف dulu berarti suara yang terdengar tanpa terlihat pemiliknya, lalu diberi makna baru. الحاسوب contoh isytiqaq (pola فاعول), dan التلفاز contoh ta'rib."],
    ["بم احتج أنصار التعريب؟", ["بأن اللغة الحية لا تخشى الاقتراض وأن العربية اقترضت قديما", "بأن التعريب يحمي هوية اللغة", "بأن الألفاظ القديمة لا تصلح للمعاني الجديدة"], "رأى أنصار التعريب أن اللغة الحية لا تخشى الاقتراض، وأن العربية نفسها اقترضت في عصورها الأولى. Menjaga identitas bahasa adalah argumen pendukung isytiqaq."],
    ["ما موقف المحاضر نفسه من هذا الخلاف؟", ["أن الاستعمال هو الذي يحسم بقاء اللفظ أو زواله", "أن الاشتقاق أفضل الطرق في كل الأحوال", "أن على المجامع اللغوية أن تمنع الألفاظ المعربة"], "والذي أميل إليه أن الحكم في النهاية للاستعمال: istilah buatan lembaga bahasa bisa diabaikan, dan kata serapan bisa bertahan. Ia tidak memihak satu metode."],
  ]),
];

// ---------- فهم المسموع: نقاش وحوار ----------

const D_DOCTOR =
  "امرأة: دكتور، كثير من المرضى يأتونك وقد قرؤوا عن أعراضهم على الإنترنت. هل يزعجك ذلك؟ رجل: لا يزعجني في حد ذاته، فالمريض الذي يعرف شيئا عن حالته يطرح أسئلة أفضل. المشكلة أن بعضهم يأتي وقد قرر التشخيص والعلاج قبل أن أفحصه، فيصبح دوري أن أقنعه بأنه مخطئ. امرأة: وكيف تتعامل مع هذا النوع من المرضى؟ رجل: أستمع إليه أولا حتى النهاية، ثم أشرح له لماذا لا تنطبق عليه تلك المعلومات. امرأة: وهل هناك مصادر تنصح بها؟ رجل: مواقع المستشفيات الجامعية والهيئات الصحية الرسمية، بشرط أن يقرأها المريض ليفهم، لا ليشخص نفسه.";
const D_LANG =
  "رجل: أنا أؤيد تدريس الطب والهندسة بالعربية، لأن الطالب يفهم بلغته الأم أعمق مما يفهم بلغة يتعلمها. ثم إن العلم الذي لا يكتب بلغة المجتمع يبقى حبيس النخبة. امرأة: لا أختلف معك في أهمية الفهم، لكن معظم المراجع الحديثة والمجلات العلمية تصدر بالإنجليزية، والطالب الذي لا يتقنها سيجد نفسه متأخرا عن زملائه في العالم. رجل: هذه حجة مهمة، غير أن الحل ليس في أن نتخلى عن العربية، بل في أن نترجم ونؤلف بها، وأن نعلم الإنجليزية لغة ثانية قوية. امرأة: هذا جميل على الورق، لكن الترجمة لا تستطيع أن تلحق بسرعة النشر العلمي. لذلك أقترح أن تدرس المواد الأساسية بالعربية في السنوات الأولى، والمواد المتخصصة بالإنجليزية في السنوات الأخيرة. رجل: يمكنني أن أقبل هذا حلا مؤقتا، بشرط أن تكون هناك خطة واضحة لتعريب المواد المتخصصة تدريجيا.";
const D_FORGET =
  "امرأة: أنت محام تدافع عن حق الإنسان في أن تحذف المعلومات القديمة عنه من محركات البحث. أليس في ذلك خطر على حرية الصحافة؟ رجل: أفهم هذا التخوف، لكن لنتذكر عمن نتحدث. شاب ارتكب مخالفة بسيطة قبل خمس عشرة سنة، ودفع ثمنها، ثم يجد أن أول ما يظهر عند كتابة اسمه هو ذلك الخبر القديم، فيخسر عملا بعد عمل. أليس من العدل أن تتاح له بداية جديدة؟ امرأة: من العدل نعم، لكن من يقرر ما يحذف وما يبقى؟ فما يبدو لك خبرا قديما لا قيمة له قد يكون عند غيرك جزءا من سجل عام لا يجوز العبث به، خاصة إذا تعلق الأمر بسياسي أو بمسؤول. رجل: ولهذا لا أطالب بحذف الخبر من أرشيف الصحيفة، بل بألا يظهر في نتائج البحث بالاسم، ثم إني أستثني صراحة من يتولون مناصب عامة. امرأة: هذا التمييز يطمئنني جزئيا، لكني أخشى أن تفصل شركات البحث نفسها في هذه الطلبات، وهي جهات تجارية لا قضائية. رجل: وأنا أشاركك هذه الخشية، فالأولى أن يحكم في ذلك القضاء أو هيئة مستقلة.";

const debates: Question[] = [
  ...listen(L_DIAL, 1, D_DOCTOR, [
    ["ما موقف الطبيب من بحث المرضى عن أعراضهم على الإنترنت؟", ["لا يرفضه في حد ذاته، لأنه يحسن أسئلة المريض", "يرفضه رفضا تاما", "يشجعه لأنه يغني عن زيارة الطبيب"], "لا يزعجني في حد ذاته، فالمريض الذي يعرف شيئا عن حالته يطرح أسئلة أفضل. Ia tidak menolak, tetapi juga tidak menganggapnya pengganti pemeriksaan."],
    ["ما المشكلة الحقيقية في رأي الطبيب؟", ["أن بعض المرضى يقررون التشخيص والعلاج قبل الفحص", "أن المعلومات الطبية على الإنترنت قليلة", "أن المرضى لا يطرحون أي أسئلة"], "المشكلة أن بعضهم يأتي وقد قرر التشخيص والعلاج قبل أن أفحصه. Kata المشكلة أن menandai inti keluhannya."],
    ["بأي شرط ينصح الطبيب بالمصادر الرسمية؟", ["أن يقرأها المريض ليفهم حالته لا ليشخص نفسه", "أن يقرأها المريض مع طبيبه في العيادة", "أن يكون المريض قد درس الطب"], "بشرط أن يقرأها المريض ليفهم، لا ليشخص نفسه: syaratnya tujuan membaca, bukan tempat atau latar belakang pembaca."],
  ]),
  ...listen(L_DIAL, 2, D_LANG, [
    ["على أي شيء يتفق المتحاوران؟", ["أهمية أن يفهم الطالب ما يدرسه فهما عميقا", "ضرورة تدريس كل المواد بالإنجليزية", "قدرة الترجمة على اللحاق بسرعة النشر العلمي"], "لا أختلف معك في أهمية الفهم: perempuan itu menyetujui poin pemahaman sebelum masuk ke bantahannya dengan لكن. Dua opsi lain justru diperdebatkan atau dibantah."],
    ["لماذا تشك المرأة في الحل القائم على الترجمة؟", ["لأن الترجمة لا تستطيع أن تلحق بسرعة النشر العلمي", "لأن الترجمة مكلفة جدا", "لأن الطلاب لا يقرؤون الكتب المترجمة"], "هذا جميل على الورق (bagus di atas kertas), لكن الترجمة لا تستطيع أن تلحق بسرعة النشر العلمي. Biaya dan minat baca tidak disebut."],
    ["كيف تعامل الرجل مع اقتراح المرأة في النهاية؟", ["قبله حلا مؤقتا بشرط وضع خطة للتعريب التدريجي", "رفضه لأنه يهمش العربية", "قبله دون أي شرط"], "يمكنني أن أقبل هذا حلا مؤقتا، بشرط أن تكون هناك خطة واضحة لتعريب المواد المتخصصة تدريجيا: ia menerima dengan dua batasan, yaitu sementara dan bersyarat."],
  ]),
  ...listen(L_DIAL, 3, D_FORGET, [
    ["ما الذي يطالب به المحامي بالتحديد؟", ["ألا يظهر الخبر القديم في نتائج البحث بالاسم مع بقائه في الأرشيف", "أن تحذف الصحف أخبارها القديمة من أرشيفها", "أن يمنع نشر أخبار المخالفات البسيطة"], "لا أطالب بحذف الخبر من أرشيف الصحيفة، بل بألا يظهر في نتائج البحث بالاسم. Pola لا… بل… membedakan arsip (tetap ada) dari hasil pencarian (yang dihapus)."],
    ["من يستثنيهم المحامي من هذا الحق؟", ["من يتولون مناصب عامة", "الشباب الذين ارتكبوا مخالفات بسيطة", "الصحفيين"], "ثم إني أستثني صراحة من يتولون مناصب عامة. Pemuda dengan pelanggaran ringan justru contoh orang yang ingin ia lindungi."],
    ["ما النقطة التي يتفق عليها الطرفان في النهاية؟", ["ألا تترك هذه القرارات لشركات البحث التجارية", "أن حرية الصحافة أهم من أي اعتبار آخر", "أن الحق في النسيان لا ينبغي أن يطبق أبدا"], "Perempuan itu khawatir perusahaan mesin pencari (جهات تجارية لا قضائية) yang memutuskan, dan pengacara menjawab وأنا أشاركك هذه الخشية: sebaiknya pengadilan atau lembaga independen."],
  ]),
];

// ---------- فهم المقروء: مقال فكري ----------

const E_WALK =
  "مدن تمشي فيها السيارات\nحين نتأمل كثيرا من مدننا الحديثة نكتشف أنها صممت للسيارة قبل الإنسان؛ فالشوارع عريضة تقطعها الجسور، والأرصفة ضيقة أو مقطوعة، والمسافة بين البيت والمخبز لا تقطع إلا بمحرك. وقد يقال إن هذا ثمن طبيعي للتقدم، غير أن ثمنه الحقيقي أعلى مما نظن. فالمدينة التي لا يمشي فيها الناس مدينة لا يلتقون فيها؛ لا يتوقف أحد ليحيي جاره، ولا يعرف صاحب الدكان زبائنه، ويتحول الشارع من مكان للحياة إلى مجرد ممر بين مكانين.\nوليس المطلوب أن نعادي السيارة، فهي ضرورة لا غنى عنها في كثير من الأحيان، بل أن نعيد ترتيب الأولويات: أن تصمم الأحياء الجديدة بحيث يجد الساكن حاجاته اليومية على بعد دقائق من بيته مشيا، وأن تكون الأرصفة واسعة مظللة، وأن يكون النقل العام خيارا مريحا لا عقوبة.";
const E_EXPERT =
  "في أزمة الثقة بالخبراء\nصار من المألوف أن يرد أحدهم على طبيب أو اقتصادي بعبارة «هذا رأيك، ولي رأيي». ويبدو هذا في ظاهره انتصارا للمساواة وحرية التفكير، لكنه في حقيقته خلط بين أمرين مختلفين: الحق في إبداء الرأي، وتساوي الآراء في القيمة. فلكل إنسان أن يقول ما يشاء في مسألة طبية، لكن قوله لا يزن ما يقوله من أفنى عمره في دراستها.\nومع ذلك لا يصح أن نلقي اللوم كله على الجمهور. فبعض الخبراء أسهموا في هذه الأزمة حين تكلموا بثقة مطلقة في أمور لم يكن العلم قد حسمها، ثم غيروا رأيهم دون أن يشرحوا لماذا، فبدا التغيير تخبطا لا مراجعة. والعلم في جوهره معرفة تتطور، ولا عيب في أن يقول العالم «كنا نظن، ثم تبين لنا». العيب أن يخفي ذلك، فيعامل الناس كأنهم لا يحتملون الحقيقة.\nإن استعادة الثقة لا تكون بأن نطالب الناس بالتصديق الأعمى، بل بأن يتعلم الخبراء التواضع في التعبير، ويتعلم الجمهور الفرق بين الشك المنهجي والإنكار.";
const E_LANG =
  "هل نفكر بلغتنا؟\nشاع في القرن العشرين رأي مفاده أن اللغة التي نتكلمها ترسم حدود تفكيرنا، فلا يستطيع المرء أن يدرك ما لا تملك لغته لفظا له. وقد بدا هذا الرأي جذابا لأنه يمنح كل لغة رؤية للعالم خاصة بها، ويجعل تعلم لغة جديدة أشبه بدخول عالم جديد. غير أن هذه الصيغة القوية لم تصمد طويلا أمام النقد؛ فلو كانت اللغة سجنا للفكر لما استطاع أحد أن يترجم، ولما ابتكر الناس ألفاظا لمفاهيم جديدة، ولما فهم الطفل أشياء كثيرة قبل أن يعرف أسماءها.\nلكن سقوط الصيغة القوية لا يعني أن اللغة لا تؤثر في التفكير أصلا. فثمة ما يدل على أن اللغة توجه انتباهنا إلى جوانب من التجربة دون أخرى؛ فاللغة التي تلزم متكلمها بأن يميز المذكر من المؤنث حتى حين يخاطب شخصا واحدا، كالعربية، تجعله ينتبه إلى ما قد يغفل عنه متكلم لغة لا تفرض عليه ذلك. فاللغة إذن ليست سجنا، لكنها ليست نافذة محايدة كذلك؛ إنها أقرب إلى عادة في النظر، يمكن تجاوزها، لكن تجاوزها يتطلب جهدا.\nومن هنا فإن من يتقن لغتين لا يملك أداتين للتعبير فحسب، بل عادتين في النظر، يستطيع أن يقارن بينهما، فيرى من الأشياء ما لا يراه صاحب اللغة الواحدة.";

const essays: Question[] = [
  ...read(R_ESSAY, 1, E_WALK, [
    ["ما الفكرة الرئيسية للمقال؟", ["أن تصميم المدن للسيارة أفقد الشارع دوره في الحياة الاجتماعية", "أن السيارة اختراع ضار يجب التخلي عنه", "أن الجسور هي الحل لمشكلة الازدحام"], "المدينة التي لا يمشي فيها الناس مدينة لا يلتقون فيها: inti kritiknya hilangnya fungsi sosial jalan. Penulis tegas menolak memusuhi mobil (وليس المطلوب أن نعادي السيارة)."],
    ["ما المقصود بقول الكاتب إن الشارع تحول إلى «مجرد ممر بين مكانين»؟", ["أن الناس صاروا يعبرونه ولا يعيشون فيه أو يلتقون", "أن الشوارع أصبحت ضيقة جدا", "أن الشوارع لا تؤدي إلى أي مكان"], "Lawannya dalam kalimat yang sama adalah مكان للحياة: jalan hanya dilewati, tidak lagi menjadi tempat bertegur sapa dengan tetangga atau pemilik toko."],
    ["ما موقف الكاتب من السيارة؟", ["يراها ضرورة، لكنه يدعو إلى ألا تكون أولوية التخطيط", "يدعو إلى منعها في الأحياء الجديدة", "يراها رمزا للتقدم لا ينبغي المساس به"], "فهي ضرورة لا غنى عنها في كثير من الأحيان، بل أن نعيد ترتيب الأولويات. Ia tidak meminta larangan, dan anggapan «harga kemajuan» justru ia bantah dengan غير أن."],
  ]),
  ...read(R_ESSAY, 2, E_EXPERT, [
    ["ما الخلط الذي يشير إليه الكاتب في الفقرة الأولى؟", ["الخلط بين الحق في إبداء الرأي وتساوي الآراء في القيمة", "الخلط بين الطب والاقتصاد", "الخلط بين المساواة وحرية التفكير"], "خلط بين أمرين مختلفين: الحق في إبداء الرأي، وتساوي الآراء في القيمة. Semua orang boleh berpendapat, tetapi bobot pendapatnya tidak sama (لا يزن)."],
    ["كيف أسهم بعض الخبراء في هذه الأزمة حسب الكاتب؟", ["تحدثوا بثقة مطلقة ثم غيروا رأيهم دون أن يشرحوا", "رفضوا الظهور في وسائل الإعلام", "تمسكوا بآرائهم القديمة رغم الأدلة الجديدة"], "تكلموا بثقة مطلقة في أمور لم يكن العلم قد حسمها، ثم غيروا رأيهم دون أن يشرحوا لماذا. Masalahnya bukan bersikeras, justru berubah tanpa penjelasan."],
    ["ما الذي يعده الكاتب عيبا؟", ["أن يخفي العالم أن رأيه قد تغير", "أن يغير العالم رأيه بعد ظهور أدلة جديدة", "أن يشك الجمهور شكا منهجيا"], "لا عيب في أن يقول العالم «كنا نظن، ثم تبين لنا». العيب أن يخفي ذلك. Mengubah pendapat itu wajar, dan الشك المنهجي justru dianjurkan penulis."],
  ]),
  ...read(R_ESSAY, 3, E_LANG, [
    ["ما الذي جعل الصيغة القوية لهذا الرأي جذابة؟", ["أنها تمنح كل لغة رؤية للعالم خاصة بها", "أنها أثبتت بالتجارب العلمية", "أنها تسهل تعلم اللغات الأجنبية"], "بدا هذا الرأي جذابا لأنه يمنح كل لغة رؤية للعالم خاصة بها. Teks tidak menyebut bukti eksperimen; versi kuat itu malah tidak bertahan terhadap kritik."],
    ["لماذا ذكر الكاتب الترجمة وابتكار الألفاظ الجديدة؟", ["ليبين أن اللغة لا يمكن أن تكون سجنا للفكر", "ليثبت أن الترجمة الكاملة مستحيلة", "ليمدح المترجمين ومجامع اللغة"], "Pola لو… لما…: seandainya bahasa penjara pikiran, orang tidak bisa menerjemahkan atau mencipta kata baru. Karena keduanya terjadi, versi kuat itu gugur."],
    ["ما موقف الكاتب النهائي من علاقة اللغة بالتفكير؟", ["أن اللغة توجه الانتباه كعادة يمكن تجاوزها بجهد", "أن اللغة تحدد التفكير تحديدا كاملا", "أن اللغة لا تؤثر في التفكير أصلا"], "ليست سجنا، لكنها ليست نافذة محايدة كذلك؛ إنها أقرب إلى عادة في النظر، يمكن تجاوزها، لكن تجاوزها يتطلب جهدا. Penulis menolak kedua kutub ekstrem."],
  ]),
];

// ---------- فهم المقروء: نص أدبي ----------

const N_SCHOOL =
  "عادت سلمى إلى القرية بعد عشرين عاما، ولم يكن في نيتها أن تزور المدرسة. لكن قدميها حملتاها إلى هناك كأنهما تعرفان الطريق أكثر منها. وجدت الباب الحديدي مغلقا بسلسلة صدئة، والساحة التي كانت تبدو لها في طفولتها بحجم العالم لا تتسع لأكثر من بضع سيارات. أطلت من النافذة المكسورة على قسمها القديم، فرأت السبورة ما زالت معلقة، وعليها بقايا كلمات لم يمسحها أحد. ابتسمت، وأدركت أن المدرسة لم تصغر، وإنما كبرت هي.";
const N_STAMP =
  "كان الأستاذ رشيد يجلس خلف مكتبه منذ ثلاثين عاما، وأمامه ختم نحاسي لا يعيره لأحد. وكان المراجعون يصطفون أمامه من الصباح، يحمل كل منهم ورقة لا قيمة لها حتى تنال بركة ذلك الختم. لم يكن رشيد قاسيا، لكنه كان يؤمن بأن الورقة التي تختم بسرعة تفقد شيئا من هيبتها، فكان يقرؤها مرتين، ويرفع نظارته إلى جبينه، ثم يتنهد كمن يحمل هموم الدولة كلها، وبعدها فقط يهوي بالختم على الورق.\nوحين أعلنت الإدارة أن المعاملات ستنجز من الآن فصاعدا عبر الإنترنت، لم يعترض رشيد. وضع الختم في جيبه، وخرج في نهاية الدوام، ولم يره أحد بعد ذلك يبتسم.";
const N_LAMP =
  "حين وصلت الكهرباء إلى قريتنا، علق الناس المصابيح في كل زاوية، وأخرجوا قناديل الزيت إلى السطوح كأنها أثاث ميت. وحده أبي ظل يشعل قنديله كل مساء، ويضعه على حافة النافذة المطلة على الطريق. كنا نضحك منه في سرنا، ونقول إن الرجل لا يثق بالأشياء التي لا يرى نارها. ولم أسأله قط عن السبب؛ ففي بيتنا كانت الأسئلة تطرح على الأشياء لا على الناس.\nبعد سنوات، في ليلة شتوية انقطعت فيها الكهرباء عن القرية كلها، عدت من المدينة متأخرا، وكان الطريق غارقا في عتمة لا أول لها ولا آخر. ثم رأيته، ضوءا صغيرا مرتجفا في آخر الطريق، في المكان نفسه الذي كان أبي يضعه فيه. لم يكن أبي يومها حيا، لكن أمي كانت قد ورثت عادته دون أن تقول شيئا. ومشيت نحو الضوء، وأنا أفهم أخيرا أن بعض الناس لا يشعلون القناديل ليروا، بل ليراهم من تأخر في الطريق.";

const literary: Question[] = [
  ...read(R_LIT, 1, N_SCHOOL, [
    ["كيف وصلت سلمى إلى المدرسة؟", ["دون أن تخطط لذلك، كأن قدميها قادتاها", "بدعوة من أهل القرية", "لأنها كانت تبحث عن عمل فيها"], "لم يكن في نيتها أن تزور المدرسة. لكن قدميها حملتاها إلى هناك: kunjungan itu tidak direncanakan, seolah kakinya yang menuntun."],
    ["ماذا لاحظت سلمى في ساحة المدرسة؟", ["أنها أصغر بكثير مما كانت تبدو لها في طفولتها", "أنها مليئة بالسيارات", "أنها تحولت إلى حديقة"], "كانت تبدو لها في طفولتها بحجم العالم لا تتسع لأكثر من بضع سيارات: ukuran mobil dipakai untuk menunjukkan betapa kecilnya halaman itu, bukan bahwa halamannya penuh mobil."],
    ["ما معنى الجملة الأخيرة «المدرسة لم تصغر، وإنما كبرت هي»؟", ["أن تغير إحساسها بالمكان سببه أنها هي التي تغيرت", "أن جزءا من المدرسة هدم", "أن سلمى صارت معلمة في المدرسة"], "Pola لم… وإنما… memindahkan perubahan dari tempat ke diri Salma: sekolahnya tetap, cara pandang dan ukuran dirinya yang berubah."],
  ]),
  ...read(R_LIT, 2, N_STAMP, [
    ["لماذا كان رشيد يتأنى في ختم الأوراق؟", ["لأنه كان يرى أن السرعة تفقد الورقة هيبتها", "لأنه كان قاسيا يحب إذلال المراجعين", "لأن نظره كان ضعيفا"], "كان يؤمن بأن الورقة التي تختم بسرعة تفقد شيئا من هيبتها. Penulis menegaskan لم يكن رشيد قاسيا, dan kacamata yang diangkat adalah bagian dari ritualnya, bukan tanda mata rabun."],
    ["ما النبرة الغالبة على وصف الكاتب لرشيد؟", ["سخرية لطيفة ممزوجة بالتعاطف", "غضب وهجوم صريح", "إعجاب خالص به"], "Ungkapan seperti بركة ذلك الختم dan كمن يحمل هموم الدولة كلها bernada ironis, tetapi akhir cerita yang sedih (لم يره أحد… يبتسم) menunjukkan simpati, bukan serangan."],
    ["بماذا توحي نهاية النص؟", ["أن رشيد فقد مع الختم ما كان يمنح حياته معنى", "أن رشيد فرح بالتخلص من عمله", "أن الإدارة طردت رشيد بسبب أخطائه"], "Ia tidak membantah (لم يعترض) dan membawa stempelnya pulang, lalu tidak pernah terlihat tersenyum lagi: stempel itu sumber makna hidupnya. Teks tidak menyebut pemecatan."],
  ]),
  ...read(R_LIT, 3, N_LAMP, [
    ["كيف كان أفراد الأسرة ينظرون إلى عادة الأب في البداية؟", ["كانوا يسخرون منها في سرهم", "كانوا يقلدونها كل مساء", "كانوا يمنعونه منها صراحة"], "كنا نضحك منه في سرنا: mereka menertawakannya diam-diam, bukan terang-terangan, dan tidak ada yang bertanya kepadanya."],
    ["ما المقصود بعبارة «كانت الأسئلة تطرح على الأشياء لا على الناس»؟", ["أن أفراد الأسرة لم يكونوا يتصارحون بما في نفوسهم", "أن الأسرة كانت تحب العلوم والتجارب", "أن الأب كان يرفض الإجابة عن أسئلة الغرباء"], "Kalimat ini menjelaskan mengapa narator tak pernah bertanya (ولم أسأله قط): di rumah itu orang tidak saling mengungkapkan isi hati. Hal yang sama terlihat lagi saat ibunya meneruskan kebiasaan itu دون أن تقول شيئا."],
    ["ما الذي فهمه الراوي في النهاية؟", ["أن القنديل كان علامة يهتدي بها الغائب في طريق العودة", "أن أباه كان يخاف من الكهرباء", "أن الكهرباء في القرية لا يعتمد عليها"], "لا يشعلون القناديل ليروا، بل ليراهم من تأخر في الطريق: pelita itu penunjuk jalan bagi yang pulang terlambat. Listrik padam hanya latar yang membuat narator menyadarinya."],
  ]),
];

// ---------- فهم المقروء: وثائق رسمية ----------

const O_INTEGRITY =
  "لائحة النزاهة الأكاديمية (مقتطف)\nالمادة 4: يعد انتحالا كل نقل لنص أو فكرة أو بيانات من عمل الغير دون الإشارة إلى المصدر، سواء أكان النقل حرفيا أم بإعادة الصياغة.\nالمادة 5: لا يعد انتحالا ذكر المعلومات العامة الشائعة التي لا تنسب إلى مؤلف بعينه.\nالمادة 6: يعاقب الطالب الذي يثبت عليه الانتحال أول مرة بإلغاء درجة العمل المعني، ويحال إلى مجلس التأديب في حال التكرار.\nالمادة 7: يحق للطالب أن يطلب الاستماع إليه قبل توقيع العقوبة، خلال خمسة أيام عمل من تاريخ إبلاغه.";
const O_CFP =
  "دعوة إلى المشاركة\nيسر قسم اللغة العربية بكلية الآداب أن يدعو الباحثين إلى المشاركة في ندوته العلمية الدولية «العربية في الفضاء الرقمي: تحديات وفرص».\nمحاور الندوة: (1) المعالجة الآلية للغة العربية. (2) لغة الشباب على مواقع التواصل. (3) تعليم العربية عن بعد.\nشروط المشاركة: أن يكون البحث أصيلا لم يسبق نشره ولم يقدم إلى جهة أخرى، وألا يتجاوز ستة آلاف كلمة، وأن يكتب بالعربية. ويستثنى من الشرط الأخير ما يكتب بالإنجليزية أو الفرنسية في المحور الأول، على أن يرفق بملخص عربي.\nمواعيد مهمة: يرسل ملخص البحث (300 كلمة) في موعد أقصاه الخامس عشر من آذار، ويبلغ أصحاب الملخصات المقبولة خلال أسبوعين، ثم يرسل البحث كاملا قبل انعقاد الندوة بشهر على الأقل.\nتتحمل الكلية تكاليف الإقامة للمشاركين القادمين من خارج البلد، ولا تتحمل تكاليف السفر.";
const O_LEASE =
  "عقد إيجار سكني (مقتطف من الشروط العامة)\nالبند 3: مدة العقد سنة واحدة تتجدد تلقائيا لمدة مماثلة، ما لم يخطر أحد الطرفين الآخر كتابيا برغبته في عدم التجديد قبل انتهاء المدة بشهرين على الأقل.\nالبند 5: لا يجوز للمستأجر أن يؤجر العين لغيره كليا أو جزئيا إلا بموافقة كتابية مسبقة من المؤجر.\nالبند 7: يتحمل المستأجر تكاليف الإصلاحات البسيطة الناتجة عن الاستعمال العادي، أما الإصلاحات الناتجة عن عيوب في البناء أو في التمديدات الرئيسية فتقع على عاتق المؤجر، ما لم يثبت أن العطل نشأ عن إهمال المستأجر.\nالبند 9: يحق للمستأجر إنهاء العقد قبل انتهاء مدته إذا نقل عمله إلى مدينة أخرى، بشرط إخطار المؤجر قبل شهر، ودون أن يلزم بدفع أي تعويض.";

const documents: Question[] = [
  ...read(R_DOC, 1, O_INTEGRITY, [
    ["متى تعد إعادة صياغة فكرة شخص آخر انتحالا؟", ["إذا لم يشر الطالب إلى مصدرها", "في كل الأحوال حتى مع ذكر المصدر", "إذا كانت الفكرة من المعلومات العامة الشائعة"], "Pasal 4: دون الإشارة إلى المصدر، سواء أكان النقل حرفيا أم بإعادة الصياغة. Parafrase yang menyebut sumber bukan plagiat, dan informasi umum dikecualikan oleh pasal 5."],
    ["ما عقوبة الطالب الذي يثبت عليه الانتحال أول مرة؟", ["إلغاء درجة العمل المعني", "الإحالة إلى مجلس التأديب", "الفصل من الجامعة"], "Pasal 6: أول مرة → إلغاء درجة العمل المعني. Dewan disiplin hanya untuk pelanggaran berulang (في حال التكرار), dan pemecatan tidak disebut."],
    ["ما الحق الذي تضمنه المادة السابعة للطالب؟", ["أن يستمع إليه قبل توقيع العقوبة إذا طلب ذلك في المدة المحددة", "أن يعيد كتابة العمل خلال خمسة أيام", "أن يختار العقوبة التي تناسبه"], "يحق للطالب أن يطلب الاستماع إليه قبل توقيع العقوبة، خلال خمسة أيام عمل: hak didengar, dengan tenggat lima hari kerja sejak diberi tahu."],
  ]),
  ...read(R_DOC, 2, O_CFP, [
    ["بأي لغة يمكن أن يكتب بحث عن لغة الشباب على مواقع التواصل؟", ["بالعربية فقط", "بالعربية أو الإنجليزية أو الفرنسية", "بأي لغة بشرط إرفاق ملخص عربي"], "Bahasa Inggris dan Prancis hanya dikecualikan untuk المحور الأول (pemrosesan otomatis). Bahasa anak muda di media sosial adalah poros kedua, jadi berlaku syarat umum: bahasa Arab."],
    ["أي بحث من هذه البحوث لا يقبل في الندوة؟", ["بحث قدم من قبل إلى مؤتمر آخر", "بحث بالإنجليزية في المعالجة الآلية معه ملخص عربي", "بحث بالعربية في تعليم العربية عن بعد من خمسة آلاف كلمة"], "Syaratnya ولم يقدم إلى جهة أخرى. Makalah berbahasa Inggris di poros pertama dengan ringkasan Arab termasuk pengecualian, dan lima ribu kata masih di bawah batas enam ribu."],
    ["ماذا تتحمل الكلية لباحث قادم من خارج البلد؟", ["تكاليف إقامته دون تكاليف سفره", "تكاليف سفره وإقامته", "تكاليف سفره فقط"], "تتحمل الكلية تكاليف الإقامة… ولا تتحمل تكاليف السفر. Kata لا menafikan biaya perjalanan."],
  ]),
  ...read(R_DOC, 3, O_LEASE, [
    ["ماذا يحدث إذا لم يخطر أي من الطرفين الآخر بشيء قبل انتهاء السنة؟", ["يتجدد العقد سنة أخرى تلقائيا", "ينتهي العقد ويجب إخلاء المسكن", "يتجدد العقد شهرين فقط"], "Butir 3: تتجدد تلقائيا لمدة مماثلة، ما لم يخطر أحد الطرفين… ما لم berarti 'selama tidak'; dua bulan adalah tenggat pemberitahuan, bukan lama perpanjangan."],
    ["انفجر أنبوب رئيسي بسبب عيب في البناء، ولم يكن للمستأجر يد في ذلك. على من تقع تكاليف الإصلاح؟", ["على المؤجر", "على المستأجر", "على الطرفين مناصفة"], "Butir 7: kerusakan karena cacat bangunan atau instalasi utama على عاتق المؤجر. Pengecualian ما لم يثبت أن العطل نشأ عن إهمال المستأجر tidak berlaku karena penyewa tidak lalai."],
    ["أراد المستأجر أن يسكن صديقا له في إحدى الغرف مقابل مبلغ شهري. ما حكم ذلك حسب العقد؟", ["لا يجوز إلا بموافقة كتابية مسبقة من المؤجر", "يجوز دون شرط لأن التأجير جزئي", "لا يجوز في أي حال"], "Butir 5: لا يجوز… كليا أو جزئيا إلا بموافقة كتابية مسبقة. Menyewakan satu kamar termasuk جزئيا, dan pola لا… إلا… berarti larangan dengan satu pengecualian, bukan larangan mutlak."],
  ]),
];

// ---------- التراكيب: النواسخ والمنصوبات ----------

const nawasikh: Question[] = [
  tr(T_NAW, 1, "أصبحَ الطريقُ ______ بعدَ إصلاحِه.", ["آمنًا", "آمنٌ", "آمنٍ"], "أصبحَ di sini fi'il naqish (saudara كان): isimnya marfu' (الطريقُ) dan khabarnya manshub: آمنًا. آمنٌ tidak punya kedudukan i'rab di sini. Bila أصبحَ naqish ia khabar yang manshub, dan bila أصبحَ tamm (bermakna 'masuk waktu pagi') pun kata sesudah fa'il menjadi hal yang juga manshub."),
  tr(T_NAW, 1, "لعلَّ ______ يصلونَ قبلَ المساءِ.", ["المسافرينَ", "المسافرونَ", "المسافرَ"], "لعلَّ saudara إنَّ: isimnya manshub dan khabarnya marfu'. Jamak mudzakkar salim dinashabkan dengan ya': المسافرينَ. المسافرَ memang manshub, tetapi khabar يصلونَ memuat dhamir jamak (واو الجماعة) yang harus kembali ke isim jamak."),
  tr(T_NAW, 1, "ظننتُ الامتحانَ ______ فلم أستعدَّ له جيدًا.", ["سهلًا", "سهلٌ", "سهلٍ"], "ظنَّ termasuk af'al al-qulub yang menashabkan dua maf'ul yang asalnya mubtada' dan khabar (الامتحانُ سهلٌ → ظننتُ الامتحانَ سهلًا). Bila ظنَّ disebut di depan, keduanya wajib manshub kecuali pengaruhnya tertahan (ta'liq), misalnya oleh lam ibtida' (ظننتُ لَلامتحانُ سهلٌ). Bila ظنَّ disebut di tengah atau di akhir (الامتحانُ ظننتُ سهلٌ), boleh i'mal (nashab) atau ilgha' (rafa')."),
  tr(T_NAW, 2, "كانَ في المؤتمرِ ______ من عشرِ دولٍ.", ["باحثونَ", "باحثينَ", "باحثٍ"], "في المؤتمرِ adalah khabar كان berupa syibh jumlah yang didahulukan, dan باحثونَ isim كان yang diakhirkan. Isim كان tetap marfu' walau letaknya di belakang; jamak mudzakkar salim di-rafa' dengan waw. باحثٍ majrur tidak punya 'amil jar."),
  tr(T_NAW, 2, "لا ______ في نجاحِ هذا المشروعِ.", ["شكَّ", "شكٌّ", "شكًّا"], "لا nafiyah lil-jins beramal seperti إنَّ bila isim dan khabarnya nakirah, isimnya langsung setelah لا, dan لا tidak didahului huruf jar. Bila isimnya mufrad (bukan mudhaf dan bukan syabih bil-mudhaf), ia mabni atas fathah tanpa tanwin: لا شكَّ. Tanwin nashab hanya ada pada syabih bil-mudhaf (لا طالعًا جبلًا حاضرٌ), dan bentuk marfu' muncul bila syaratnya tidak terpenuhi, misalnya isimnya terpisah dari لا."),
  tr(T_NAW, 2, "سارَ المسافرُ ______ حتى غروبِ الشمسِ.", ["والنهرَ", "والنهرُ", "والنهرِ"], "Waw di sini bermakna مع (berjalan menyusuri sungai), bukan 'athf, karena sungai tidak ikut berjalan. Maka النهرَ menjadi maf'ul ma'ah yang manshub. Syaratnya: didahului jumlah, dan waw bermakna مع sehingga 'athf tidak mungkin atau lemah maknanya. Bila 'athf masuk akal tanpa cacat makna (جاءَ خالدٌ وسميرٌ), 'athf lebih utama, meski nashab sebagai maf'ul ma'ah tetap boleh (marjuh)."),
  tr(T_NAW, 3, "كانتِ المشاركاتُ في المسابقةِ ______.", ["متميّزاتٍ", "متميّزاتٌ", "متميّزاتًا"], "Khabar كان manshub, dan jamak muannats salim dinashabkan dengan kasrah, bukan fathah: متميّزاتٍ. Aturan ini berlaku bila alif dan ta'-nya tambahan; kata seperti أصوات dan أبيات adalah jamak taksir yang ta'-nya huruf asli, sehingga dinashabkan dengan fathah (سمعتُ أصواتًا)."),
  tr(T_NAW, 3, "قالَ الوزيرُ ______ الأسعارَ ستنخفضُ في الربعِ القادمِ.", ["إنَّ", "أنَّ", "أنْ"], "Hamzah إنَّ wajib dikasrah bila kalimatnya maqul al-qaul (dikutip setelah قال dan turunannya), karena kalimat itu dikutip apa adanya dan tidak ditakwil menjadi mashdar, kecuali bila قال bermakna ظنَّ. أنَّ dipakai bila kalimatnya menempati posisi satu kata (fa'il, maf'ul, setelah huruf jar), misalnya setelah علمَ atau أعلنَ. أنْ mashdariyyah masuk pada fi'il, bukan diikuti isim manshub dan khabar."),
  tr(T_NAW, 3, "عملَ الباحثُ على المشروعِ ______ ثلاثَ سنواتٍ.", ["وحدَه", "وحدُه", "وحدِه"], "وحدَه adalah hal (bermakna منفردًا) dan sebagai hal ia manshub. Walau secara bentuk ma'rifah karena di-idhafah-kan ke dhamir, ia ditakwil sebagai nakirah, sehingga memenuhi syarat hal. Bentuk majrur hanya ada pada ungkapan tetap seperti نسيجُ وحدِه."),
];

// ---------- التراكيب: الأساليب ----------

const styles: Question[] = [
  tr(T_STYLE, 1, "يا ______ الكتابِ، شاركونا آراءَكم.", ["قرّاءَ", "قرّاءُ", "قرّاءِ"], "Munada mudhaf (قرّاء di-idhafah-kan ke الكتاب) manshub: يا قرّاءَ الكتابِ. Munada mabni atas dhammah hanya bila ia mufrad, yaitu bukan mudhaf dan bukan syabih bil-mudhaf, dan berupa 'alam atau nakirah maqshudah (يا سميرُ، يا رجلُ)."),
  tr(T_STYLE, 1, "نِعْمَ ______ الصدقُ.", ["الخُلُقُ", "الخُلُقَ", "خُلُقٌ"], "Fa'il نِعْمَ marfu' dan harus ber-ال (الخُلُقُ), atau mudhaf ke kata ber-ال (نِعْمَ صاحبُ العملِ), atau berupa dhamir tersembunyi yang dijelaskan tamyiz manshub (نِعْمَ خُلُقًا الصدقُ). Nakirah marfu' خُلُقٌ tidak bisa menjadi fa'il-nya, dan الخُلُقَ manshub tidak punya 'amil nashab. الصدقُ adalah makhshush bil-madh yang marfu'."),
  tr(T_STYLE, 1, "إذا ______ الماءُ إلى مئةِ درجةٍ غلى.", ["وصلَ", "يصلْ", "وصلْ"], "إذا adalah zharf syarthiyyah yang tidak menjazmkan; dalam prosa ia lazim diikuti fi'il madhi: إذا وصلَ… غلى. Mudhari' majzum (يصلْ) milik adat yang menjazmkan seperti إنْ dan مَنْ, sedangkan وصلْ bersukun bukan bentuk madhi yang benar."),
  tr(T_STYLE, 2, "لو درستَ جيدًا ______ في الامتحانِ.", ["لنجحتَ", "فنجحتَ", "فستنجحُ"], "لو syarthiyyah (pengandaian yang tidak terjadi) tidak menjazmkan. Jawabnya fi'il madhi (bila positif lazim diberi lam, لنجحتَ, meski lam itu boleh dibuang; bila negatif dengan ما, biasanya tanpa lam) atau mudhari' yang dinafikan dengan لم (لو درستَ لم ترسبْ). Jawab لو tidak diberi fa', jadi فنجحتَ dan فستنجحُ keliru; سـ juga bertentangan dengan pengandaian masa lalu."),
  tr(T_STYLE, 2, "لم يتأخّرْ عن الموعدِ سوى ______.", ["موظفٍ واحدٍ", "موظفٌ واحدٌ", "موظفًا واحدًا"], "Kata setelah سوى (seperti setelah غير) adalah mudhaf ilaih, jadi majrur: سوى موظفٍ واحدٍ. Yang mengambil i'rab sesuai posisi adalah سوى sendiri; di kalimat negatif tanpa mustatsna minhu ini ia fa'il dari يتأخّرْ dengan i'rab muqaddar."),
  tr(T_STYLE, 2, "ما أشدَّ ______ هذه السماءِ!", ["زرقةَ", "زرقةُ", "زرقاءَ"], "Ta'ajjub ما أفعلَ hanya dibentuk langsung dari fi'il yang memenuhi syarat, antara lain tsulatsi, mutasharrif, bisa bertingkat, dan sifatnya tidak berpola أفعل–فعلاء. Warna seperti زَرِقَ (أزرق–زرقاء) tidak memenuhinya, jadi dipakai perantara ما أشدَّ lalu mashdar-nya sebagai maf'ul bih manshub: ما أشدَّ زرقةَ السماءِ! زرقاءَ adalah sifat, bukan mashdar."),
  tr(T_STYLE, 3, "قالَ الأعمى وهو لا يقصدُ أحدًا بعينِه: «يا ______، خذْ بيدي.»", ["رجلًا", "رجلُ", "رجلِ"], "Munada nakirah yang tidak ditujukan kepada orang tertentu (nakirah ghair maqshudah) manshub dengan tanwin: يا رجلًا. Bila panggilan itu ditujukan kepada orang tertentu (nakirah maqshudah), ia mabni atas dhammah: يا رجلُ. Keterangan لا يقصدُ أحدًا بعينِه yang menentukan pilihannya."),
  tr(T_STYLE, 3, "أمّا الطلابُ الجددُ ______ أن يسجّلوا قبلَ الأحدِ.", ["فعليهم", "عليهم", "إذ عليهم"], "أمّا adalah huruf syarat dan tafshil yang jawabnya wajib diberi fa'. Fa' itu hanya boleh dibuang dalam keadaan terbatas, misalnya bila jawabnya berupa قول yang dibuang bersama fa'-nya (seperti dalam al-Qur'an: فأمّا الذين اسودّتْ وجوهُهم أكفرتم). Kalimat ini tidak termasuk keadaan itu, jadi فعليهم."),
  tr(T_STYLE, 3, "ما أجملَ ألّا ______ الإنسانُ وعدَه!", ["يُخلِفَ", "يُخلِفُ", "يُخلِفْ"], "Fi'il yang dinafikan tidak bisa langsung dijadikan ta'ajjub; caranya memakai mashdar mu'awwal sebagai maf'ul bih: ما أجملَ + أنْ لا (ألّا) + mudhari'. أنْ mashdariyyah menashabkan mudhari', jadi يُخلِفَ; لا nafiyah di antaranya tidak mengubah i'rab."),
];

// ---------- التراكيب: الصرف والعدد ----------

const sarf: Question[] = [
  tr(T_SARF, 1, "أوقفَ سيارتَه في ______ الجامعةِ.", ["مَوقِفِ", "واقفِ", "وقوفِ"], "Isim makan dari fi'il tsulatsi berpola مَفْعِل bila 'ain mudhari'-nya kasrah (يَقِفُ) atau fi'il-nya mitsal dengan fa' berupa waw (مَوقِف، مَوعِد), dan berpola مَفْعَل bila 'ain mudhari'-nya fathah atau dhammah (مَلعَب، مَكتَب) atau fi'il-nya naqish (مَرمى). Ada pengecualian yang didengar dari orang Arab, misalnya مَسجِد dan مَشرِق. واقف isim fa'il, وقوف mashdar."),
  tr(T_SARF, 1, "فتحَ الحارسُ البابَ ______ صغيرٍ.", ["بمِفتاحٍ", "بمَفتوحٍ", "بفاتحٍ"], "Isim alat qiyasi dari fi'il tsulatsi (umumnya muta'addi) berpola مِفْعَل، مِفْعال، dan مِفْعَلة (مِبرَد، مِفتاح، مِكنَسة); bahasa Arab modern juga memakai pola فَعّالة (ثلّاجة). مفتوح isim maf'ul dan فاتح isim fa'il, keduanya bukan nama alat."),
  tr(T_SARF, 1, "هذه الخطةُ ______ تنظيمًا من الخطةِ السابقةِ.", ["أكثرُ", "أنظمُ", "منظّمةٌ"], "Isim tafdhil berpola أفعل dibentuk langsung hanya dari fi'il yang memenuhi syarat, antara lain tsulatsi. نظّمَ lebih dari tiga huruf, jadi dipakai أكثر atau أشدّ diikuti mashdar-nya sebagai tamyiz manshub: أكثرُ تنظيمًا. أكثرُ tetap mufrad mudzakkar walau subjeknya muannats, karena tidak ber-ال dan tidak mudhaf."),
  tr(T_SARF, 2, "ابتسمَ الرجلُ ______ واحدةً ثمّ عادَ إلى صمتِه.", ["ابتسامةً", "مبتسمًا", "ابتسامٌ"], "Isim marrah (menyatakan perbuatan sekali) dari fi'il tsulatsi berpola فَعْلة (جلسَ جَلْسةً). Dari fi'il lebih dari tiga huruf, ia dibentuk dengan menambahkan ta' pada mashdar-nya: ابتسام → ابتسامة. Bila mashdar-nya sudah berakhiran ta' (إقامة) atau mashdar tsulatsi-nya sudah berpola فَعْلة (رحمة), kesatuan dinyatakan dengan sifat واحدة: إقامةً واحدةً. ابتسامةً di sini maf'ul muthlaq yang manshub."),
  tr(T_SARF, 2, "حصلَ الفريقُ على المركزِ ______ عشرَ في البطولةِ.", ["الحاديَ", "الأحدَ", "الواحدَ"], "Bilangan tingkat untuk 11 adalah الحاديَ عشرَ (muannats: الحاديةَ عشرةَ); kata الواحد berubah menjadi الحادي pada bilangan tingkat 11 dan pada 21, 31, dan seterusnya (الحادي والعشرون). Kedua bagian الحاديَ عشرَ mabni atas fathah dan sesuai jenis dengan kata yang disifati (المركز mudzakkar)."),
  tr(T_SARF, 2, "في الفندقِ ______ حمّاماتٍ مشتركةٍ.", ["خمسةُ", "خمسُ", "خمسٌ"], "Bilangan 3–10 berlawanan jenis dengan bentuk tunggal ma'dud-nya, bukan dengan bentuk jamaknya, dan tamyiz-nya berupa jamak majrur sebagai mudhaf ilaih. Tunggal حمّامات adalah حمّام (mudzakkar), jadi bilangannya memakai ta': خمسةُ حمّاماتٍ, walau jamaknya berakhiran ـات. Ia mubtada' muakhkhar yang marfu' dan tanpa tanwin karena mudhaf."),
  tr(T_SARF, 3, "شاركَتْ في البحثِ ______ وعشرونَ جامعةً.", ["ثلاثٌ", "ثلاثةٌ", "ثلاثُ"], "Pada bilangan ma'thuf 21–99, bagian satuan 3–9 berlawanan jenis dengan ma'dud (جامعة muannats → ثلاث tanpa ta'), sedangkan satuan 1 dan 2 justru sesuai jenis (واحد/إحدى، اثنان/اثنتان), dan puluhan (عشرون) sama untuk kedua jenis. Bagian satuan di-i'rab sesuai posisinya; di sini fa'il, jadi marfu' dan bertanwin karena tidak mudhaf. Tamyiz-nya mufrad manshub: جامعةً."),
  tr(T_SARF, 3, "مثلَ المتّهمُ أمامَ ______ عادلٍ.", ["قاضٍ", "قاضي", "قاضيٍ"], "Isim manqush (berakhir ya' asli yang didahului kasrah) yang nakirah dan tidak mudhaf, dalam keadaan rafa' dan jar, ya'-nya dibuang dan diganti tanwin: أمامَ قاضٍ. Ya' tetap tertulis bila ia nashab (رأيتُ قاضيًا), ber-ال (القاضي), atau mudhaf (قاضي المدينةِ)."),
  tr(T_SARF, 3, "فازَتْ سلمى بالجائزةِ ______ في المسابقةِ.", ["الكبرى", "الأكبرِ", "الأكبرةِ"], "Isim tafdhil yang ber-ال wajib sesuai dengan kata yang disifatinya dalam jenis dan jumlah. Bentuk muannats isim tafdhil berpola فُعْلى (الكبرى، الصغرى، الفضلى), bukan أفعل ditambah ta', jadi الأكبرة tidak ada. الأكبرِ mudzakkar, tidak sesuai dengan الجائزة."),
];

// ---------- التراكيب: البلاغة والأسلوب ----------

const balagha: Question[] = [
  tr(T_BAL, 1, "ما نوع الصورة البيانية في قول الكاتب «الكتابُ نافذةٌ على العالمِ»؟", ["تشبيه بليغ", "استعارة مكنية", "كناية"], "Musyabbah (الكتاب) dan musyabbah bih (نافذة) sama-sama disebut, sedangkan adat tasybih dan wajh syabah dibuang: itulah tasybih baligh. Isti'arah mensyaratkan salah satu dari keduanya dibuang, dan kinayah tidak berdasar perbandingan."),
  tr(T_BAL, 1, "ما المحسن البديعي في جملة «يُعرَفُ الصديقُ في الشدّةِ والرخاءِ»؟", ["طباق", "جناس", "سجع"], "Thibaq adalah menghimpun dua kata yang maknanya berlawanan (الشدّة ↔ الرخاء). Jinas memerlukan dua kata yang lafalnya mirip tetapi maknanya berbeda, dan saja' adalah kesamaan bunyi akhir dua penggalan kalimat atau lebih; keduanya tidak ada di sini."),
  tr(T_BAL, 1, "ما المقصود بعبارة «نظيفُ اليدِ» في جملة «عُرِفَ القاضي بأنه نظيفُ اليدِ»؟", ["أنه أمين لا يأخذ ما ليس له", "أنه يغسل يديه كثيرا", "أنه لا يعمل بيديه"], "Ini kinayah 'an shifah: ungkapan dipakai untuk makna yang menjadi konsekuensinya (jujur, tidak menerima suap), sementara makna harfiahnya tetap mungkin. Konteks hakim menunjukkan bahwa yang dimaksud adalah integritas, bukan kebersihan tangan."),
  tr(T_BAL, 2, "ما نوع الصورة البيانية في جملة «ابتسمَ الصباحُ للمسافرينَ»؟", ["استعارة مكنية", "استعارة تصريحية", "تشبيه بليغ"], "الصباح diserupakan dengan manusia; musyabbah bih (manusia) dibuang dan yang ditinggalkan salah satu cirinya (ابتسمَ): itulah isti'arah makniyyah. Pada isti'arah tashrihiyyah justru musyabbah bih yang disebut dan musyabbah dibuang, sedangkan tasybih baligh menyebut keduanya."),
  tr(T_BAL, 2, "ما المحسن البديعي في جملة «في المدينةِ قصورٌ يسكنُها الأغنياءُ، وأكواخٌ يسكنُها الفقراءُ»؟", ["مقابلة", "طباق سلب", "جناس"], "Muqabalah: dua makna atau lebih disebut, lalu lawannya disebut dengan urutan yang sama (قصور ↔ أكواخ، الأغنياء ↔ الفقراء). Thibaq salb adalah satu kata yang sama disebut positif lalu negatif (يعلمُ ولا يعلمُ), dan di sini tidak ada pasangan kata yang lafalnya mirip (jinas)."),
  tr(T_BAL, 2, "ما الذي يفيده الأسلوب في جملة «ما النجاحُ إلا ثمرةُ الصبرِ»؟", ["قصر النجاح على كونه ثمرة الصبر", "نفي وجود النجاح", "الشك في قيمة الصبر"], "Nafy yang diikuti إلا adalah salah satu cara qashr (pembatasan). Maqshur 'alaih-nya kata setelah إلا: sukses dibatasi pada sifat 'buah kesabaran'. Kalimat ini tidak menafikan keberadaan sukses dan tidak meragukan kesabaran."),
  tr(T_BAL, 3, "ما نوع المجاز في جملة «خرجَتِ المدينةُ كلُّها لاستقبالِ الفريقِ الفائزِ»؟", ["مجاز مرسل علاقته المحلية", "استعارة تصريحية", "تشبيه بليغ"], "المدينة dipakai untuk penduduknya. Hubungan makna asli dan makna yang dimaksud bukan keserupaan, melainkan tempat dan penghuninya (علاقة المحلية: disebut tempat, dimaksud yang menempatinya), jadi majaz mursal. Isti'arah selalu berdasar keserupaan, dan tasybih baligh menyebut dua hal yang dibandingkan."),
  tr(T_BAL, 3, "ما نوع الصورة البيانية في جملة «نزلَ الأسدُ إلى الملعبِ، فارتبكَ لاعبو الفريقِ المنافسِ»، إذا كان المقصود قائد الفريق؟", ["استعارة تصريحية", "استعارة مكنية", "كناية عن موصوف"], "Kapten yang berani diserupakan dengan singa; musyabbah (kapten) dibuang dan musyabbah bih (الأسد) disebut terang-terangan: isti'arah tashrihiyyah. Qarinah yang mencegah makna harfiah adalah الملعب dan لاعبو الفريق. Kinayah 'an maushuf menyebut sesuatu lewat sifat atau cirinya, bukan lewat keserupaan."),
  tr(T_BAL, 3, "ما الغرض البلاغي من تقديم الجار والمجرور في جملة «بالعلمِ تُبنى الأممُ»؟", ["التخصيص، أي أن الأمم تبنى بالعلم دون غيره", "الشك في قدرة العلم على البناء", "التعجب من بناء الأمم"], "Susunan asalnya تُبنى الأممُ بالعلمِ. Mendahulukan unsur yang semestinya di belakang (تقديم ما حقه التأخير) sering bertujuan takhshish atau qashr: hanya dengan ilmu bangsa dibangun. Tujuan lain seperti menonjolkan perhatian (الاهتمام) bisa menyertainya, tetapi kalimat ini tidak bermakna ragu atau takjub."),
];

// ---------- كتابي: نص سردي ----------

const stories: Question[] = [
  story(
    1,
    "الصورة الأولى: رجل في الستين يجلس أمام حاسوب محمول ويحك رأسه في حيرة، وإلى جانبه حفيده يشير إلى الشاشة. الصورة الثانية: الرجل نفسه يظهر على الشاشة في محاضرة عبر الإنترنت أمام عشرات المشاركين، ويتحدث مبتسما.\nاكتب قصة تربط بين الصورتين (تمرين: 60–90 كلمة).",
    "Menggambarkan proses perubahan (belajar, gagal, mencoba lagi), bukan hanya keadaan awal dan akhir.",
    "لم يكن الأستاذ منير، المعلم المتقاعد، يعرف عن الحاسوب إلا زر التشغيل. وحين دعته جمعية الحي إلى إلقاء محاضرة عن تاريخ المدينة عبر الإنترنت، كاد يعتذر. لكن حفيده كريم أصر على أن يعلمه، فجلسا معا أمسيات طويلة، يخطئ الجد فيضحك الحفيد، ثم يعيدان المحاولة. وفي اليوم الموعود ظهر الأستاذ منير على الشاشة أمام خمسين مشاركا، وتحدث ساعة كاملة بثقة من لم يخش الحاسوب يوما، بينما كان كريم يراقبه من خلف الباب فخورا.",
  ),
  story(
    1,
    "الصورة الأولى: امرأة شابة تقف في مطار وتنظر إلى لوحة الرحلات وقد كتب أمام رحلتها «ألغيت»، وحولها مسافرون غاضبون. الصورة الثانية: المرأة نفسها تجلس في مقهى صغير، تكتب في دفتر وتبتسم، ومن النافذة يظهر جبل يكسوه الثلج.\nاكتب قصة تربط بين الصورتين (تمرين: 60–90 كلمة).",
    "Kontras suasana hati (panik → tenang) dinyatakan dengan hal atau perbandingan (لا تدري أتبكي أم تضحك، مستسلمة).",
    "كانت ليلى قد خططت لكل دقيقة من رحلتها، حتى ظهرت على لوحة المطار كلمة واحدة قلبت برنامجها رأسا على عقب. ارتفعت حولها أصوات المسافرين الغاضبين، أما هي فجلست على حقيبتها لا تدري أتبكي أم تضحك. وعرضت عليها شركة الطيران أن تقضي الليلة في فندق ببلدة جبلية قريبة، فقبلت مستسلمة. وفي الصباح، بينما كانت تشرب قهوتها أمام جبل يكسوه الثلج، فتحت دفترها وكتبت أن أجمل ما في هذه الرحلة هو ما لم تخطط له.",
  ),
  story(
    2,
    "الصورة الأولى: عازف عود مسن يعزف وحيدا في ساحة عامة، والمارة يسرعون دون أن ينظروا إليه. الصورة الثانية: الساحة نفسها مزدحمة بالناس حول العازف، وفتاة تصوره بهاتفها، وإلى جانبه لافتة كتب عليها «أمسية كل خميس».\nاكتب قصة تربط بين الصورتين (تمرين: 60–90 كلمة).",
    "Memakai perbandingan atau kiasan untuk menggambarkan sikap orang banyak (يمرون به كما يمرون بشجرة على الرصيف).",
    "ظل العم إبراهيم شهورا يعزف على عوده في ساحة المدينة كل مساء، والناس يمرون به كما يمرون بشجرة على الرصيف، لا يلتفت إليه أحد. ولم يكن ذلك يحزنه كثيرا، فقد كان يعزف لنفسه قبل أن يعزف لغيره. ثم توقفت عنده ذات مساء طالبة موسيقى، فسجلت مقطعا قصيرا ونشرته على صفحتها. وفي الخميس التالي فوجئ العم إبراهيم بالساحة تغص بالناس، فمنهم من جاء ليسمع، ومنهم من جاء ليتعلم، وصار ذلك الموعد تقليدا لا يخلفه أحد.",
  ),
  story(
    2,
    "الصورة الأولى: مصنع نسيج قديم مهجور، نوافذه محطمة وبابه مغلق بسلسلة. الصورة الثانية: المبنى نفسه بعد ترميمه، وعلى بابه لافتة «دار الحرفيين»، وفي داخله نساء مسنات يعلمن شبابا النسيج على أنوال يدوية.\nاكتب قصة تربط بين الصورتين (تمرين: 60–90 كلمة).",
    "Menunjukkan siapa yang berinisiatif, hambatan yang dihadapi, dan bagaimana hambatan itu diatasi.",
    "حين أغلق مصنع النسيج أبوابه، فقدت عشرات النساء في البلدة عملهن، وبقي المبنى سنوات طويلة مأوى للغبار والطيور. غير أن عاملة سابقة تدعى أم سعيد لم تستسلم، فجمعت زميلاتها القديمات، وعرضن على البلدية أن يحولن المصنع إلى ورشة لتعليم النسيج اليدوي. ترددت البلدية في البداية، ثم وافقت حين تطوع شباب الحي لترميم المبنى. واليوم تعلم النساء اللواتي فقدن عملهن مهنتهن لجيل جديد، كأن الأنوال القديمة لم تتوقف يوما.",
  ),
  story(
    3,
    "الصورة: امرأة مسنة تقف على رصيف ميناء وفي يدها رسالة مفتوحة، وتنظر إلى سفينة تبتعد في الأفق.\nاكتب قصة تشرح ما حدث قبل هذا المشهد وما سيحدث بعده (تمرين: 60–90 كلمة).",
    "Dari satu gambar, cerita tetap punya latar belakang (boleh kilas balik), adegan, dan kelanjutan; isi surat menjadi titik balik.",
    "قبل خمسين عاما وقفت خديجة على هذا الرصيف نفسه، لكن على ظهر سفينة، تلوح لأمها وهي تغادر إلى بلد لا تعرف لغته. واليوم جاءت لتودع حفيدتها التي حصلت على منحة للدراسة في الخارج. لم تقل الحفيدة شيئا عند الوداع، بل وضعت في يد جدتها رسالة وصعدت مسرعة. فتحتها خديجة بعد أن ابتعدت السفينة، فقرأت: «علمتني يا جدتي أن الرحيل ليس هروبا». طوت الرسالة، وقررت أن تتعلم من الغد استعمال الهاتف، كي تسمع صوت حفيدتها كل مساء.",
  ),
  story(
    3,
    "الصورة الأولى: طفلة في العاشرة تجلس عند سرير جدتها في المستشفى، وتقرأ لها من كتاب حكايات. الصورة الثانية: بعد سنوات، الطفلة نفسها وقد صارت شابة، تقرأ الكتاب نفسه لمجموعة من الأطفال المرضى في جناح الأطفال بالمستشفى.\nاكتب قصة تربط بين الصورتين (تمرين: 60–90 كلمة).",
    "Lompatan waktu yang mulus (ومرت السنوات…) dan detail yang menghubungkan kedua adegan (buku yang sama, suara nenek).",
    "في ذلك الشتاء الطويل كانت نور تذهب كل يوم بعد المدرسة إلى المستشفى، وتقرأ لجدتها من كتاب الحكايات القديم الذي كانت الجدة تقرؤه لها في صغرها. كانت الجدة تغمض عينيها وتبتسم، كأن الحكايات تخفف عنها ما عجزت عنه الأدوية. ورحلت الجدة في الربيع، وتركت لها الكتاب. ومرت السنوات، وصارت نور ممرضة في المستشفى نفسه، ولم تنس ذلك الشتاء قط؛ فكل مساء خميس تجمع الأطفال المرضى حولها، وتفتح الكتاب نفسه، وتقرأ بصوت جدتها.",
  ),
];

// ---------- كتابي: رد على رسالة ----------

const replies: Question[] = [
  reply(
    1,
    "من: د. هدى الشامي، منسقة المؤتمر\nإلى: المتطوعين المسجلين\nالموضوع: استقبال الضيوف الأجانب\nيسعدنا أن نخبركم بأن المؤتمر الدولي للتراث المعماري سيعقد في كليتنا ثلاثة أيام في الشهر القادم. ونحتاج إلى متطوعين يتقنون لغة أجنبية واحدة على الأقل لاستقبال الضيوف في المطار ومرافقتهم خلال الجلسات. نرجو ممن يرغب في ذلك أن يخبرنا بالأيام التي يستطيع المشاركة فيها، وباللغات التي يتقنها، وبأي ملاحظة يراها مفيدة.",
    "اكتب ردا (تمرين: 120–180 كلمة) تعبر فيه عن رغبتك في المشاركة، وتحدد الأيام التي تناسبك واللغات التي تتقنها، وتقترح فكرة تحسن استقبال الضيوف، وتسأل عن أمر تنظيمي واحد.",
    [
      "Pembuka dan penutup surat resmi (حضرة الدكتورة… المحترمة، تحية طيبة وبعد، وتفضلوا بقبول فائق الاحترام).",
      "Ketersediaan waktu dinyatakan dengan jelas beserta batasannya (أما اليوم الثالث فلن أكون متاحا إلا…).",
      "Satu usulan konkret beserta alasan dan tawaran untuk ikut mengerjakannya.",
      "Satu pertanyaan organisasi yang sopan (وأرجو أن تخبروني هل…).",
    ],
    "حضرة الدكتورة هدى الشامي المحترمة،\nتحية طيبة وبعد،\nفقد سرني أن أقرأ رسالتكم، ويشرفني أن أشارك في استقبال ضيوف المؤتمر. أنا طالب في السنة الثالثة بقسم الهندسة المعمارية، وأتقن الإنجليزية إتقانا جيدا، ولي معرفة لا بأس بها بالفرنسية، أما الإندونيسية فهي لغتي الأم. وأستطيع أن أشارك في اليومين الأول والثاني كاملين، أما اليوم الثالث فلن أكون متاحا إلا بعد الظهر، لأن عندي امتحانا في الصباح.\nوأود أن أقترح إعداد دليل صغير يسلم إلى كل ضيف عند وصوله، فيه خريطة للكلية ومواعيد الجلسات وأرقام المتطوعين، مع بعض العبارات العربية الأساسية، فكثير من الضيوف يحبون أن يجربوا لغة البلد. وأنا مستعد للمساعدة في إعداده وترجمته.\nوأرجو أن تخبروني هل سيعقد لقاء تدريبي للمتطوعين قبل المؤتمر، ومتى سيكون.\nوتفضلوا بقبول فائق الاحترام،\nعارف",
  ),
  reply(
    1,
    "مرحبا،\nأحتاج إلى رأيك الصريح. تلقيت عرضين للعمل في الأسبوع نفسه: الأول في شركة كبيرة في العاصمة براتب ممتاز، لكن ساعات العمل طويلة والمنافسة شديدة، والثاني في جمعية تنموية في مدينتنا براتب أقل بكثير، لكن العمل فيها قريب مما درسته وأحببته. أهلي يدفعونني إلى الأول، وقلبي يميل إلى الثاني. ماذا كنت ستفعل لو كنت مكاني؟\nأخوك،\nطارق",
    "اكتب ردا على رسالة طارق (تمرين: 120–180 كلمة): وازن بين العرضين، واطرح عليه سؤالا يساعده على الاختيار، ثم قدم له نصيحتك مع احترام حقه في القرار.",
    [
      "Menimbang kedua tawaran secara adil, kelebihan dan kekurangan masing-masing (لا شك في أن… لكن… أما… فـ…).",
      "Satu pertanyaan reflektif yang membantu ia memilih, disertai dua kemungkinan jawaban (فإن كان… وإن كان…).",
      "Saran pribadi dengan kalimat pengandaian (لو كنت مكانك لـ…) dan pengakuan bahwa keputusan ada di tangannya.",
      "Register akrab tetapi tetap fusha.",
    ],
    "عزيزي طارق،\nأشكرك على ثقتك، وأعرف أن الاختيار بين العقل والقلب ليس سهلا. لا شك في أن عرض الشركة مغر، فالراتب الممتاز يمنحك استقرارا، والعمل في شركة كبيرة يعلمك الكثير في سنوات قليلة. لكن الساعات الطويلة والمنافسة الشديدة قد تستنزفك إذا لم تكن تحب ما تفعله. أما الجمعية فراتبها أقل، غير أنها تتيح لك أن تعمل فيما درسته وأحببته، وأن تبقى قريبا من أهلك وأصدقائك.\nوقبل أن تقرر، اسأل نفسك هذا السؤال: أين تريد أن تكون بعد عشر سنوات؟ فإن كان حلمك أن تبني خبرة في مجال التنمية، فالجمعية بداية أصدق، وإن كان المال ضرورة الآن لسداد دين أو لمساعدة أهلك، فالشركة قد تكون مرحلة مؤقتة لا أكثر.\nأما أنا فلو كنت مكانك لاخترت الجمعية، لأن الحماس لا يشترى. لكن القرار في النهاية قرارك، وسأدعمك مهما اخترت.\nأخوك،\nيوسف",
  ),
  reply(
    2,
    "من: خدمة العملاء، منصة «تعلم»\nإلى: المشترك الكريم\nبخصوص طلبكم استرداد قيمة الاشتراك السنوي في دورة الترجمة المتقدمة، نأسف لإبلاغكم بأن سياستنا لا تسمح بالاسترداد بعد مرور أربعة عشر يوما على الاشتراك. ونود أن نذكركم بأن الدورة ما زالت متاحة لكم حتى نهاية مدة الاشتراك.",
    "اشتركت في الدورة لأنها وعدت بحصص مباشرة أسبوعية مع مترجمين محترفين، لكن هذه الحصص توقفت بعد الشهر الأول دون إشعار. اكتب ردا رسميا (تمرين: 120–180 كلمة) تبين فيه لماذا لا تنطبق سياسة الأيام الأربعة عشر على حالتك، وتحدد ما تطالب به، وتذكر الخطوة التي ستتخذها إن لم يستجب لطلبك.",
    [
      "Membedakan dengan tajam kasusmu dari aturan yang dikutip (طلبي لا يتعلق بـ… بل بـ…).",
      "Fakta yang bisa diperiksa: janji di halaman resmi, kapan kelas berhenti, tidak ada pemberitahuan.",
      "Tuntutan konkret dengan alternatif (أطالب بـ… أو بـ…).",
      "Langkah lanjutan dan tenggat yang jelas, dengan nada tegas tetapi tetap sopan.",
    ],
    "إلى إدارة خدمة العملاء في منصة «تعلم»،\nتحية طيبة وبعد،\nفقد اطلعت على ردكم بشأن طلب استرداد قيمة اشتراكي، وأود أن أوضح أن طلبي لا يتعلق بتغيير رأيي في الدورة بعد مدة التجربة، بل بإخلالكم بما وعدتم به. فقد اشتركت في الدورة لأن صفحتها الرسمية تنص على حصص مباشرة أسبوعية مع مترجمين محترفين، وهي الميزة التي تميزها عن غيرها. غير أن هذه الحصص توقفت بعد الشهر الأول دون أي إشعار أو تعويض، ولم يبق من الدورة إلا تسجيلات ومواد مكتوبة.\nولذلك فإن سياسة الأيام الأربعة عشر لا تنطبق على حالتي، لأنها تنظم انسحاب المشترك، لا تقصير المنصة. وعليه أطالب باسترداد قيمة الأشهر المتبقية من الاشتراك، أو باستئناف الحصص المباشرة مع تمديد اشتراكي بقدر المدة التي توقفت فيها.\nوإن لم أتلق ردا مرضيا خلال عشرة أيام، فسأضطر إلى رفع شكوى إلى جمعية حماية المستهلك.\nوتفضلوا بقبول الاحترام،\nلينا حسن",
  ),
  reply(
    2,
    "عزيزتي الأستاذة سعاد،\nاستمعت إلى مداخلتك في ندوة أدب الأطفال، وأعجبتني كثيرا. ويسرني أن أدعوك إلى كتابة مقال لعدد خاص من مجلتنا الثقافية عن القراءة عند الأطفال، على أن يكون في حدود ألفي كلمة، وأن يصلنا قبل نهاية الشهر الجاري.\nمع التحية،\nرئيس التحرير",
    "اكتبي ردا على رئيس التحرير (تمرين: 120–180 كلمة): اقبلي الدعوة، واقترحي زاوية محددة للمقال مع تبريرها، واطلبي تمديد الموعد مع ذكر السبب، واسألي عن أمر يتعلق بالنشر.",
    [
      "Menerima undangan dengan ucapan terima kasih yang tidak berlebihan.",
      "Sudut pandang artikel yang spesifik dan alasannya (وأقترح أن يتناول مقالي… إذ…).",
      "Permintaan perpanjangan yang sopan dengan alasan dan janji yang jelas (لذا أرجو أن… إن أمكن).",
      "Satu pertanyaan tentang penerbitan.",
    ],
    "حضرة رئيس التحرير المحترم،\nتحية طيبة وبعد،\nأشكرك على كلماتك اللطيفة وعلى هذه الدعوة الكريمة، ويسعدني أن أشارك في العدد الخاص. وأقترح أن يتناول مقالي جانبا قلما يطرح في الحديث عن قراءة الأطفال، وهو أثر اللغة التي تكتب بها كتبهم؛ إذ يجد كثير من الأطفال العرب أن لغة القصص بعيدة عن لغة حياتهم اليومية، فيعدون القراءة واجبا مدرسيا لا متعة. وسأحاول أن أعرض تجارب ناجحة في الكتابة للأطفال بفصحى سهلة قريبة منهم.\nغير أن الموعد المقترح ضيق بعض الشيء، لأني منشغلة هذا الشهر بتصحيح امتحانات طلابي، لذا أرجو أن تمنحوني أسبوعين إضافيين إن أمكن، وأعدكم بأن يصلكم المقال كاملا ومراجعا.\nوأود أن أسأل أيضا: هل يمكن أن ترفق بالمقال صور لأغلفة بعض الكتب التي سأتناولها، أم أن ذلك يحتاج إلى إذن من الناشرين؟\nمع خالص التقدير،\nسعاد المنصوري",
  ),
  reply(
    3,
    "إعلان من البلدية\nفي إطار خطة تحديث الخدمات الثقافية، قررت البلدية دمج المكتبات الفرعية الثلاث في الأحياء الشرقية في مكتبة مركزية واحدة مجهزة بأحدث الوسائل الرقمية، تفتتح في وسط المدينة. وستغلق المكتبات الفرعية نهائيا بعد افتتاح المكتبة المركزية. وتستقبل البلدية ملاحظات المواطنين كتابيا خلال الشهر الجاري.",
    "اكتب رسالة رسمية إلى رئيس البلدية (تمرين: 120–180 كلمة) باسم لجنة سكان حيك: اعترف بمزايا المشروع، وبين ما سيخسره سكان الحي بإغلاق مكتبتهم، واقترح صيغة بديلة تحقق أهداف البلدية دون هذه الخسارة.",
    [
      "Berbicara atas nama kelompok (باسم لجنة سكان…، نرحب، نقترح) secara konsisten.",
      "Mengakui manfaat proyek sebelum keberatan (نرحب بـ… غير أننا نرى أن…).",
      "Kerugian dijelaskan dengan kelompok warga yang konkret (pelajar, lansia) dan fungsi perpustakaan selain meminjam buku.",
      "Usulan alternatif yang menjawab tujuan pemerintah kota (modernisasi, biaya), bukan sekadar menolak.",
    ],
    "حضرة رئيس البلدية المحترم،\nتحية طيبة وبعد،\nفباسم لجنة سكان حي الياسمين، نشكركم على اهتمامكم بتحديث الخدمات الثقافية، ونرحب بإنشاء مكتبة مركزية حديثة تليق بمدينتنا. غير أننا نرى أن إغلاق المكتبات الفرعية سيحرم فئات كاملة من حقها في القراءة. فمكتبة حينا ليست مجرد رفوف للكتب، بل هي المكان الذي يراجع فيه التلاميذ دروسهم بعد المدرسة، ويلتقي فيه كبار السن لقراءة الصحف، وأغلب هؤلاء لا يستطيعون الانتقال يوميا إلى وسط المدينة.\nلذلك نقترح أن تبقى المكتبات الفرعية مفتوحة بوصفها فروعا صغيرة للمكتبة المركزية، مرتبطة بها إلكترونيا، فيطلب القارئ أي كتاب من المركز ويستلمه في حيه خلال أيام. ويمكن تقليص ساعات عملها أو الاستعانة بمتطوعين من الحي لتخفيف التكاليف.\nونأمل أن تنظروا في اقتراحنا قبل اتخاذ القرار النهائي، ونحن مستعدون للمشاركة في تنفيذه.\nوتفضلوا بقبول فائق الاحترام،\nعن لجنة السكان، سامر الخطيب",
  ),
  reply(
    3,
    "من: أ. د. عادل منصور\nإلى: الطالبة ريم\nقرأت الفصل الثاني من رسالتك. الفكرة جيدة، لكن الفصل مخيب للآمال: المراجع قليلة وأغلبها قديم، والتحليل يكتفي بوصف النصوص دون أن يبين ما الجديد الذي تضيفينه، أما العنوان فأوسع بكثير مما يعالجه الفصل. أرجو أن تعيدي النظر فيه جذريا قبل لقائنا القادم.",
    "اكتبي ردا على المشرف (تمرين: 120–180 كلمة): اشكريه على ملاحظاته، واقبلي ما ترينه منها صحيحا مع خطة للتعديل، وناقشي بأدب ملاحظة واحدة لا توافقين عليها تماما، واقترحي موعدا للقاء.",
    [
      "Nada akademik yang hormat tanpa defensif (أشكركم على… وأوافقكم على أن…).",
      "Rencana revisi yang konkret untuk setiap kritik yang diterima.",
      "Membantah satu poin secara santun dengan alasan ilmiah, lalu tetap mengakui bagian yang benar (اسمحوا لي أن أوضح… ومع ذلك أقر بأن…).",
      "Usulan waktu pertemuan yang realistis dengan alasannya.",
    ],
    "حضرة الأستاذ الدكتور عادل منصور المحترم،\nتحية طيبة وبعد،\nأشكركم على قراءتكم الدقيقة للفصل الثاني، وعلى صراحتكم التي ستجعل الرسالة أفضل بلا شك. وأوافقكم على أن الوصف غلب على التحليل، وسأعيد كتابة الفصل بحيث يبدأ كل مبحث بسؤال محدد، وينتهي بخلاصة تبين ما يضيفه إلى الدراسات السابقة. كما أوافق على أن العنوان أوسع مما يعالجه الفصل، وسأقترح عليكم عنوانا أدق.\nأما ملاحظة المراجع، فاسمحوا لي أن أوضح أن اعتمادي على بعض المراجع القديمة كان مقصودا، لأن الفصل يتتبع تطور المصطلح منذ نشأته، ولا غنى فيه عن المصادر الأولى. ومع ذلك أقر بأن المراجع الحديثة قليلة، وسأضيف أهم الدراسات الحديثة في الموضوع لأوازن بين الطرفين.\nوأرجو أن يكون لقاؤنا القادم بعد ثلاثة أسابيع، حتى أتمكن من تقديم نسخة معدلة كاملة، إن كان ذلك يناسبكم.\nمع فائق الاحترام والتقدير،\nريم",
  ),
];

// ---------- كتابي: تعليق على رأي ----------

const opinions: Question[] = [
  opinion(
    1,
    "كتب أحد القراء في مدونته: «القراءة على الشاشات لا يمكن أن تحل محل الكتاب الورقي.»",
    "Membandingkan kedua media secara konkret, lalu menggeser pertanyaannya (السؤال ليس… بل…).",
    "يتكرر هذا الرأي كلما ظهرت وسيلة جديدة للقراءة، ويستند أصحابه إلى حجج لا يستهان بها. فالكتاب الورقي لا يحتاج إلى شحن، ولا تقاطعه الإشعارات، ويشعر كثير من القراء بأنهم يتذكرون ما قرؤوه على الورق أفضل مما قرؤوه على الشاشة، لأنهم يربطون المعلومة بمكانها في الصفحة. يضاف إلى ذلك أن للكتاب حضورا ماديا، فهو يهدى ويورث ويحفظ في مكتبة البيت.\nغير أن الشاشة تقدم ما لا يقدمه الورق؛ فهي تتيح حمل مكتبة كاملة في الجيب، وتكبير الخط لمن ضعف بصره، والوصول إلى كتب نادرة لا توجد إلا في مكتبات بعيدة. ثم إن كثيرا من الشباب الذين لا يدخلون المكتبات يقرؤون على هواتفهم، وهذا مكسب لا ينبغي أن نحتقره.\nومن ثم أرى أن السؤال ليس عن الوسيلة التي ستنتصر، بل عن الوسيلة الأنسب لكل نوع من القراءة: فالرواية الطويلة والدراسة المعمقة تحتاجان إلى الورق وهدوئه، أما الأخبار والمراجع السريعة فالشاشة أنسب لها. والقارئ الذكي من يحسن استعمال الاثنين، فيختار لكل نص الوسيلة التي تخدمه، لا الوسيلة التي اعتادها فحسب.",
  ),
  opinion(
    1,
    "قال أحد المرشحين في حملته الانتخابية: «يجب أن يكون التعليم الجامعي مجانيا للجميع.»",
    "Membedakan tujuan (tidak ada yang tersisih karena miskin) dari sarana (gratis untuk semua), lalu mengusulkan kebijakan yang konkret.",
    "يقوم هذا الرأي على مبدأ نبيل، وهو أن التعليم حق لا امتياز، وأن الشاب الموهوب لا ينبغي أن يحرم من الجامعة لأن أسرته فقيرة. ويرى أنصاره أن المجتمع كله يستفيد من الخريجين على المدى البعيد، فالطبيب والمهندس والمعلم يخدمون الجميع، ولذلك من العدل أن يتحمل المجتمع تكاليف تعليمهم.\nلكن المجانية الشاملة ليست مجانية حقيقية، فالجامعات تحتاج إلى أموال طائلة، وإذا لم يدفعها الطلاب دفعها دافعو الضرائب، ومنهم فقراء لم يدخل أبناؤهم الجامعة قط. ثم إن الجامعة المجانية قد تزدحم بطلاب لا يأخذون الدراسة بجدية، فتضطر الدولة إلى تقليص ما تنفقه على كل طالب، فتتراجع الجودة.\nلذلك أرى أن الهدف الصحيح ليس أن يكون التعليم مجانيا للجميع، بل ألا يحرم منه أحد بسبب فقره. ويتحقق ذلك بأن تكون الرسوم معتدلة، وأن تعفى منها الأسر محدودة الدخل، وأن تمنح منح سخية للمتفوقين، وأن تتاح قروض ميسرة لا يسددها الطالب إلا بعد أن يجد عملا. بهذا نجمع بين العدالة والجودة، دون أن نحمل الفقراء ثمن تعليم أبناء الميسورين.",
  ),
  opinion(
    2,
    "طالبت جمعية لحماية الأسرة: «يجب منع الإعلانات الموجهة إلى الأطفال منعا تاما.»",
    "Menunjukkan kesulitan praktis penerapan larangan total, lalu mengusulkan aturan yang lebih tepat sasaran.",
    "لا يختلف اثنان على أن الطفل ليس مستهلكا كالبالغ؛ فهو لا يميز دائما بين البرنامج والإعلان، ويصدق الوعود التي تقدمها الشخصيات المحبوبة، ثم يلح على والديه حتى يشتريا ما رآه. ومن هنا يرى أصحاب هذا الرأي أن الإعلان الموجه إليه استغلال لضعفه، وأن منعه حماية له وللأسرة من استهلاك لا ضرورة له، ولا سيما حين يتعلق الأمر بالحلويات والوجبات غير الصحية.\nومع ذلك فإن المنع التام يثير صعوبات عملية. فالإعلانات لم تعد مقصورة على التلفاز، بل تتسلل إلى الألعاب الإلكترونية ومقاطع المؤثرين، ويصعب أن نرسم حدا واضحا بين الترفيه والترويج. ثم إن بعض الإعلانات تروج لكتب أو أنشطة تعليمية مفيدة، ولا معنى لمنعها.\nلذلك أرى أن الأجدى من المنع التام أن نضع قواعد صارمة: أن يمنع الإعلان عن الأطعمة غير الصحية في البرامج الموجهة إلى الأطفال، وأن يكون كل محتوى ترويجي معلنا بوضوح، وأن تعلم المدارس الأطفال كيف يقرؤون الإعلان قراءة نقدية. فالحماية الحقيقية أن نعلم الطفل كيف يحمي نفسه.",
  ),
  opinion(
    2,
    "كتب ناقد أدبي في مقال له: «الترجمة الأدبية خيانة للنص الأصلي.»",
    "Membongkar asumsi tersembunyi dalam pendapat itu (bahwa pemindahan sempurna mungkin), bukan hanya membantah kesimpulannya.",
    "يرجع هذا القول إلى مثل إيطالي قديم يجعل المترجم خائنا، ويستند إلى ملاحظة صحيحة: فالشعر والنثر الفني لا يقومان على المعنى وحده، بل على الإيقاع والجناس وظلال الكلمات وما تحمله من ذاكرة ثقافية. وهذه كلها يصعب أن تنتقل من لغة إلى أخرى، فيخسر القارئ شيئا مهما مهما كانت الترجمة متقنة.\nغير أن وصف الترجمة بالخيانة يفترض أن هناك نقلا كاملا ممكنا خانه المترجم، وهذا افتراض غير واقعي. فالمترجم الجيد لا يدعي أنه يقدم النص الأصلي، بل يقدم قراءة له، يختار فيها ما يحافظ عليه وما يضحي به. ولولا هذه الخيانات المزعومة لما قرأ العرب روايات الأدب الروسي، ولما عرف العالم ألف ليلة وليلة. ثم إن بعض الترجمات صارت أعمالا أدبية قائمة بذاتها.\nومن ثم أرى أن الترجمة الأدبية ليست خيانة، بل هي حوار بين نصين وثقافتين، فيه خسارة لا شك، لكن فيه أيضا ربح لا يتحقق بغيره. والأجدر بنا أن نسأل عن الترجمة الجيدة، لا أن نحاكم الترجمة من حيث المبدأ.",
  ),
  opinion(
    3,
    "جاء في افتتاحية مجلة فنية: «لا يمكن الفصل بين العمل الفني وأخلاق صاحبه.»",
    "Membedakan dua tingkat persoalan (menilai karya vs. mendukung senimannya) dengan pola tingkat tinggi: بيد أن، فضلا عن أن، على مستوى… لا على مستوى….",
    "تعود هذه القضية إلى الواجهة كلما تبين أن فنانا محبوبا ارتكب أفعالا مشينة، فينقسم الجمهور بين من يقاطع أعماله ومن يرى أنها لا ذنب لها. ولأصحاب الرأي الأول حجة وجيهة، وهي أن الإقبال على أعمال الفنان يمنحه في كثير من الأحيان مالا وشهرة ونفوذا قد يستغلها في الإساءة إلى غيره، فضلا عن أن بعض الأعمال تحمل أثر أخلاق صاحبها في مضمونها نفسه.\nبيد أن تعميم هذا المبدأ يقودنا إلى نتائج يصعب قبولها. فلو اشترطنا في كل مبدع أن يكون نزيها في حياته لخسرنا جزءا كبيرا من تاريخ الفن والأدب، ولصار تقييم العمل تابعا لما نعرفه أو نجهله من سيرة صاحبه، لا لقيمته الجمالية. ثم إن العمل بعد أن يخرج إلى الناس يصبح ملكا لقرائه ومشاهديه أيضا، يقرؤونه في ضوء تجاربهم لا تجارب مؤلفه.\nلذلك أرى أن الفصل ممكن على مستوى التقييم، لا على مستوى الدعم. فلنا أن نقر بقيمة العمل الفني، وأن ندرسه وننقده، دون أن نكافئ صاحبه أو نسكت عن أفعاله، ولا سيما إذا كان حيا وكانت لأفعاله ضحايا حقيقيون.",
  ),
  opinion(
    3,
    "كتب أحد رواد الأعمال: «الشهادات الجامعية فقدت قيمتها، والمهارات وحدها هي ما يهم في سوق العمل.»",
    "Menunjukkan kekeliruan logis dalam pendapat itu (generalisasi, penyempitan fungsi universitas) dan merumuskan ulang kesimpulan secara tajam (لم تفقد قيمتها، بل فقدت احتكارها).",
    "يستمد هذا الرأي قوته من وقائع لا يمكن إنكارها؛ فبعض الشركات تختبر المتقدمين في مهارات محددة بدلا من الاكتفاء بالنظر في شهاداتهم، وهناك مبرمجون ومصممون ناجحون تعلموا مهنتهم بأنفسهم. كما أن كثيرا من الخريجين يكتشفون أن ما درسوه لا يكفيهم لأداء العمل المطلوب منهم.\nغير أن هذا الرأي يقع في خطأين. أولهما أنه يعمم تجربة قطاعات بعينها على سوق العمل كله، في حين لا يتصور أحد أن يعمل طبيب أو مهندس إنشاءات أو محام دون شهادة تضمن أنه درس ما يلزم. وثانيهما أنه يختزل الجامعة في نقل مهارات تقنية، مع أن أثمن ما تقدمه، حين تؤدي دورها، هو القدرة على التعلم المستمر والتفكير النقدي والكتابة المنظمة، وهي مهارات لا تقل أهمية عن غيرها وإن كانت أصعب قياسا.\nلذلك لا أرى أن الشهادة فقدت قيمتها، بل أنها فقدت احتكارها. فلم تعد وحدها كافية لإثبات الكفاءة، ولا ينبغي أن تكون الطريق الوحيدة إليها. والمطلوب جامعة تربط مناهجها بالواقع، وسوق عمل يعترف بالمهارة أينما اكتسبت.",
  ),
];

// ---------- شفهي: لعب الأدوار ----------

const roles: Question[] = [
  role(
    1,
    "حجزت جمعيتكم قاعة في أحد الفنادق لحفل توزيع جوائز مسابقة أدبية، ودفعتم العربون قبل شهرين. قبل الحفل بأسبوع يتصل بك مدير الفندق ليخبرك بأن القاعة حجزت خطأ لجهة أخرى في اليوم نفسه، ويعرض عليكم قاعة أصغر. تحدث معه، وعبر عن استيائك بلباقة، واطلب حلا يحفظ حقوق جمعيتك.",
    [
      "Menyampaikan kekecewaan dengan tegas tetapi sopan (أقدر أنك… لكن لا أخفي عليك…).",
      "Mengingatkan fakta: tanggal pemesanan, uang muka, undangan yang sudah dikirim.",
      "Menolak solusi yang tidak memadai dengan alasan, lalu menawarkan dua pilihan konkret (إما… وإما…).",
      "Menutup dengan meminta konfirmasi tertulis.",
    ],
    "شكرا لاتصالك يا أستاذ، وأقدر أنك أخبرتني بنفسك، لكن لا أخفي عليك أن الخبر صادم. فقد حجزنا القاعة قبل شهرين، ودفعنا العربون في موعده، وأرسلنا الدعوات إلى أكثر من مئة ضيف، بينهم كتاب ومسؤولون، وطبعنا اسم الفندق على البطاقات. فليس من السهل علينا أن نغير المكان قبل أسبوع. أفهم أن الخطأ قد يقع، لكنه وقع من جانبكم، ومن العدل أن تتحملوا نتائجه. أما القاعة الصغيرة فأخشى أنها لا تتسع لضيوفنا. لذلك أقترح حلين: إما أن تعطونا القاعة الكبرى في الطابق العلوي بالسعر نفسه، وإما أن تعيدوا إلينا العربون كاملا وتتحملوا تكاليف إعادة طباعة الدعوات وإبلاغ الضيوف. وفي الحالتين أرجو أن يصلني ما نتفق عليه كتابيا اليوم.",
  ),
  role(
    1,
    "أنت عضو في مجلس الطلاب. تغلق مكتبة الكلية أبوابها في الخامسة مساء، حتى في فترة الامتحانات. قابل مديرة المكتبة، واطلب تمديد ساعات العمل في هذه الفترة، وأجب عن اعتراضاتها المتعلقة بعدد الموظفين والأمن.",
    [
      "Membuka dengan sopan dan menyebut kapasitasmu sebagai wakil mahasiswa.",
      "Menjelaskan kebutuhan dengan alasan konkret (kamar bersama, butuh tempat tenang dan referensi).",
      "Permintaan yang terukur: ruang mana, sampai jam berapa, berapa lama.",
      "Menjawab keberatan staf dan keamanan dengan solusi, lalu mengusulkan uji coba.",
    ],
    "مساء الخير يا أستاذة، وشكرا على وقتك. جئت باسم مجلس الطلاب لأعرض عليك طلبا يتكرر بين الطلاب كل فصل، وهو تمديد ساعات عمل المكتبة في فترة الامتحانات. فكثير من الطلاب يسكنون في غرف مشتركة لا تصلح للمذاكرة، ويحتاجون إلى مكان هادئ وإلى المراجع بعد انتهاء المحاضرات. نحن نعرف أن عدد الموظفين محدود، ولذلك لا نطلب أن تبقى المكتبة كلها مفتوحة، بل قاعة المطالعة الكبرى فقط، حتى العاشرة ليلا، ولمدة ثلاثة أسابيع. أما الإعارة فيمكن أن تتوقف في الخامسة كالمعتاد. وبالنسبة إلى الأمن، فيمكن ألا يدخل الطلاب إلا ببطاقاتهم الجامعية، وقد أبدى عدد من طلاب الدراسات العليا استعدادهم للتطوع في مراقبة القاعة. هل يمكن أن نجرب ذلك هذا الفصل، ثم نقيم التجربة معا؟",
  ),
  role(
    2,
    "تبني شركة مقاولات عمارة كبيرة بجوار بيتكم، والعمال يعملون حتى منتصف الليل أحيانا، والضجيج والغبار لا يحتملان. اختارك السكان لتتحدث باسمهم مع مدير المشروع. اعرض الشكاوى، واستمع إلى حججه (موعد التسليم، الشروط التعاقدية)، وتوصل معه إلى اتفاق واضح.",
    [
      "Menegaskan bahwa warga tidak menolak proyeknya, hanya cara pelaksanaannya.",
      "Keluhan disertai dampak yang konkret (anak yang ujian, orang sakit, debu setiap pagi).",
      "Mengakui tekanan tenggat sang manajer, lalu mengingatkan aturan jam kerja di permukiman.",
      "Kesepakatan berpoin (أولا… ثانيا… ثالثا…) dengan jam dan tindakan yang jelas.",
    ],
    "شكرا لأنك قبلت مقابلتي يا حضرة المدير. أتحدث باسم سكان الشارع، ونحن لسنا ضد مشروعكم، فنعرف أن المدينة تحتاج إلى مساكن جديدة. لكن الوضع في الأسابيع الأخيرة لم يعد يحتمل؛ فالآلات تعمل أحيانا حتى منتصف الليل، وفي الشارع أطفال يستعدون لامتحاناتهم ومرضى يحتاجون إلى الراحة، أما الغبار فيغطي النوافذ والسيارات كل صباح. أفهم أن عندكم موعد تسليم ملزما، وأن التأخير يكلفكم غرامات. لكن هناك أيضا أنظمة تحدد ساعات العمل في الأحياء السكنية. لذلك أقترح اتفاقا من ثلاث نقاط. أولا، أن يتوقف العمل المزعج في التاسعة مساء، ولا يبدأ قبل السابعة صباحا. ثانيا، أن ترشوا الموقع بالماء وتغطوا الشاحنات للحد من الغبار. ثالثا، أن تخبرونا مسبقا بالأيام التي تضطرون فيها إلى العمل ليلا لأسباب طارئة. إذا وافقتم، فسأنقل ذلك إلى السكان، ونتجنب جميعا اللجوء إلى البلدية.",
  ),
  role(
    2,
    "أنت باحث شاب تقدمت بطلب تمويل إلى مؤسسة ثقافية لمشروع يوثق الحكايات الشعبية التي يرويها كبار السن في القرى قبل أن تضيع. يرى مسؤول المؤسسة أن المشروع «ليس من الأولويات». اقنعه بقيمة المشروع، وأجب عن شكوكه في جدواه، واقترح طريقة لقياس نتائجه.",
    [
      "Mengakui keterbatasan dana lembaga sebelum membela proyek.",
      "Argumen urgensi (penutur sudah lanjut usia) dan nilai (dialek, peribahasa, cara hidup).",
      "Menjawab keraguan secara langsung (قد تقول إن… غير أن…).",
      "Indikator keberhasilan yang terukur dan tawaran tahap uji coba.",
    ],
    "أشكرك على صراحتك، وأفهم أن المؤسسة تتلقى طلبات كثيرة وأن مواردها محدودة. لكن اسمح لي أن أوضح لماذا أرى أن هذا المشروع لا يحتمل التأجيل. فالحكايات التي نريد توثيقها لا توجد في أي كتاب، بل في ذاكرة رجال ونساء تجاوز أغلبهم السبعين، وكل عام يمر نخسر جزءا منها إلى الأبد. وقد تقول إن هذه حكايات للتسلية فقط، غير أنها في الحقيقة سجل لطريقة عيش وللهجات وأمثال وقيم لا نعرفها من مصدر آخر. أما الجدوى، فالمشروع لا ينتهي بالتسجيل؛ سننشر الحكايات مكتوبة ومسموعة على منصة مفتوحة، ونعد منها كتيبات للمدارس. وللقياس أقترح مؤشرات واضحة، وهي عدد الحكايات الموثقة، وعدد القرى، وعدد المدارس التي تستعمل الكتيبات بعد سنة. وإذا كانت الميزانية المطلوبة كبيرة، فيمكن أن نبدأ بمرحلة تجريبية في ثلاث قرى فقط، ثم تقررون بناء على نتائجها.",
  ),
  role(
    3,
    "أنت رئيس فريق في شركة. اشتكت إليك زميلة من أن زميلا آخر ينسب إلى نفسه أفكارها في الاجتماعات أمام الإدارة. تحدث مع الزميل المعني على انفراد: اعرض المشكلة دون اتهام مباشر، واستمع إلى روايته، واتفق معه على طريقة عمل تمنع تكرار ذلك.",
    [
      "Membuka dengan tenang dan meminta ia mendengarkan sampai selesai.",
      "Menyampaikan fakta tanpa menuduh niat (لا أقول إنك قصدت…، ربما…).",
      "Memberi ruang untuk versinya dan menanggapinya dengan empati (أفهم ما تقوله…).",
      "Membedakan niat dari persepsi orang lain, lalu menyepakati aturan kerja yang konkret dan langkah rekonsiliasi.",
    ],
    "شكرا لأنك وجدت وقتا لهذا الحديث يا سامي. أريد أن أكلمك في أمر حساس، وأرجو أن تسمعني حتى النهاية. لاحظت في الاجتماعين الأخيرين مع الإدارة أن بعض الأفكار التي عرضتها كانت قد نوقشت قبل ذلك في الفريق، وكان أصلها من هند، ولم يذكر اسمها. وقد أزعجها ذلك، وأنا أتفهم انزعاجها. لا أقول إنك قصدت ذلك، فربما كنت تتحدث باسم الفريق كله، وأحب أن أسمع روايتك. تقول إنك ظننت أن الأفكار صارت ملكا للفريق بعد النقاش؟ أفهم ما تقوله، وأصدق أنك لم ترد أن تأخذ ما ليس لك. لكن المهم أيضا كيف يفهم الآخرون ما يحدث، لا ما نقصده فقط. لذلك أقترح أن نعتمد طريقة واضحة من الآن، فيكتب كل منا أفكاره في الوثيقة المشتركة باسمه قبل الاجتماع، ويعرض كل فكرة صاحبها أمام الإدارة. وأقترح أيضا أن نجلس نحن الثلاثة معا هذا الأسبوع لنطوي الصفحة. ما رأيك؟",
  ),
  role(
    3,
    "أنت رئيس تحرير صحيفة. جاءك صحفي شاب بتحقيق مثير عن مخالفات في صفقة حكومية، لكنه يعتمد على مصدر واحد مجهول الهوية، ويريد نشره غدا قبل أن تسبقه صحيفة أخرى. ناقشه، وقدر جهده، واشرح المخاطر المهنية والقانونية، واتفق معه على خطة لنشر التحقيق بطريقة مسؤولة.",
    [
      "Menghargai kerja jurnalis secara tulus sebelum menyampaikan keberatan.",
      "Pertanyaan kunci yang memisahkan fakta pasti dari klaim satu sumber.",
      "Dua risiko yang tersusun rapi (أما الأول… وأما الثاني…): kepercayaan pembaca dan gugatan pencemaran nama baik.",
      "Menanggapi kekhawatiran soal didahului media lain, lalu rencana konkret: sumber kedua, hak jawab, dan janji pemuatan.",
    ],
    "أولا، أهنئك على هذا العمل، فقد قرأت التحقيق بعناية، وأرى فيه جهدا حقيقيا وحسا صحفيا لا يتوفر لكثيرين. لكن قبل أن نتحدث عن موعد النشر، دعني أسألك: ما الذي نعرفه بيقين، وما الذي نعرفه من مصدرك وحده؟ أنا لا أشك في نيتك، ولا حتى في صدق مصدرك، لكن اتهام مسؤولين بمخالفات في صفقة حكومية بناء على شهادة واحدة مجهولة يعرضنا لخطرين. أما الأول فمهني، إذ لو تبين أن المصدر أخطأ أو كانت له مصلحة شخصية، لخسرت الصحيفة ثقة قرائها، وهي رأس مالها الحقيقي. وأما الثاني فقانوني، لأننا قد نواجه دعوى تشهير لا نملك ما ندافع به عن أنفسنا. وأفهم خوفك من أن تسبقنا صحيفة أخرى، غير أن السبق الذي ينتهي بتصحيح واعتذار ليس سبقا. لذلك أقترح أن تبحث خلال هذا الأسبوع عن وثيقة أو مصدر ثان مستقل، وأن نتصل بالجهة المعنية لنعطيها حق الرد. وإذا تأكدنا، فسننشره في الصفحة الأولى باسمك.",
  ),
];

// ---------- شفهي: حديث متصل ----------

const monologues: Question[] = [
  mono(
    1,
    "تحدث عن كتاب أو فيلم غير نظرتك إلى أمر ما: ما موضوعه؟ ما الذي تغير في تفكيرك؟ ولماذا أثر فيك إلى هذا الحد؟",
    [
      "Memperkenalkan karya dan isinya secara ringkas, tanpa menceritakan ulang seluruh alur.",
      "Kontras sebelum dan sesudah (قبل هذه الرواية كنت… وبعدها صرت…).",
      "Analisis mengapa karya itu berpengaruh, bukan sekadar 'karena bagus'.",
      "Penutup berupa gagasan umum yang lahir dari pengalaman itu.",
    ],
    "من الكتب التي غيرت نظرتي إلى الأشياء رواية قرأتها في سنتي الجامعية الأولى، تروي حياة عامل نظافة في مدينة كبيرة، يقضي ليله في تنظيف الشوارع التي يمر بها الناس في الصباح دون أن يلتفتوا إليه. لم تكن في الرواية أحداث كبيرة، بل تفاصيل صغيرة، كيديه المتشققتين من البرد، وحلمه بأن يكمل ابنه دراسته، والكتب التي يجدها بين النفايات فيقرؤها في استراحته. قبل هذه الرواية كنت أرى عمال النظافة جزءا من المشهد لا أكثر، وبعدها صرت أرى أشخاصا لهم أسماء وأحلام وهموم. وأظن أنها أثرت في إلى هذا الحد لأنها لم تعظني ولم تطلب مني شيئا، بل جعلتني أعيش حياة شخص آخر من الداخل. ومنذ ذلك الحين صرت أحيي عامل النظافة في حينا كل صباح، وعرفت أن اسمه حسن، وأن ابنه يدرس الهندسة. ولهذا أؤمن بأن الأدب لا يغير العالم مباشرة، لكنه يغير الطريقة التي ننظر بها إليه.",
  ),
  mono(
    1,
    "قدم مدينتك أو منطقتك لشخص يفكر في الانتقال إليها للعمل: ما الذي سيعجبه فيها؟ وما الصعوبات التي قد يواجهها؟ وبماذا تنصحه؟",
    [
      "Struktur tiga bagian yang jelas: kelebihan, kesulitan, saran.",
      "Kelebihan dan kesulitan disertai contoh atau perbandingan yang konkret.",
      "Penghubung kontras dan tambahan: كما أن، لكن عليك أن، ثم إن.",
      "Saran praktis yang langsung ditujukan kepada pendengar (أنصحك بأن…).",
    ],
    "أعيش في مدينة يوغياكرتا في جزيرة جاوة، وهي مدينة أنصح بها كل من يبحث عن توازن بين العمل والحياة. أول ما سيعجبك فيها أنها مدينة طلاب وثقافة؛ ففيها جامعات كثيرة، ومسارح ومعارض وورش للفنون التقليدية كالباتيك، فلن تشعر فيها بالملل. كما أن تكاليف المعيشة فيها معتدلة إذا قارناها بالعاصمة جاكرتا، وأهلها معروفون بلطفهم وهدوئهم. لكن عليك أن تستعد لبعض الصعوبات. فالمواصلات العامة محدودة، ولذلك يعتمد أغلب الناس على الدراجات النارية، والزحام في وسط المدينة شديد في ساعات الذروة. والجو حار ورطب معظم السنة. ثم إن الرواتب أقل مما هي عليه في العاصمة، فينبغي أن تتفاوض على راتبك جيدا. ونصيحتي أن تسكن قريبا من مكان عملك، وأن تتعلم بعض الكلمات الجاوية، فأهل المدينة يقدرون كثيرا من يحترم لغتهم وعاداتهم. وإذا كنت تحب الطبيعة، فلا تفوت شروق الشمس على سفوح جبل ميرابي.",
  ),
  mono(
    2,
    "«تعليم الأطفال لغة أجنبية في سن مبكرة جدا قد يضر بلغتهم الأم.» ناقش هذا الرأي، واذكر الفوائد والمخاطر، ثم قدم موقفك مع أمثلة.",
    [
      "Kelebihan dan risiko disajikan seimbang, dengan bahasa yang berhati-hati (يذكر المختصون، قد).",
      "Contoh konkret dari pengamatan sendiri.",
      "Menggeser inti masalah (المشكلة ليست في… بل في…).",
      "Kesimpulan bersyarat (فإذا… أما إذا…).",
    ],
    "يشغل هذا السؤال كثيرا من الآباء، خاصة حيث تنتشر المدارس التي تدرس بلغات أجنبية منذ الروضة. ومن الفوائد التي يذكرها المختصون أن الطفل الصغير يلتقط نطق اللغة الجديدة بسهولة، ويكتسبها في سياق اللعب دون خوف من الخطأ، كما أن التنقل بين لغتين قد ينمي مرونته الذهنية. لكن المخاطر حقيقية أيضا، ولا تكمن في تعلم اللغة الأجنبية في حد ذاته، بل في أن تحل محل اللغة الأم بدلا من أن تضاف إليها. فأنا أعرف أسرا يتحدث أبناؤها الإنجليزية بطلاقة، لكنهم يعجزون عن قراءة قصة بلغتهم أو كتابة رسالة إلى جدتهم، لأن اللغة الأم بقيت عندهم لغة البيت فقط، لا لغة القراءة والتفكير. ومن هنا أرى أن المشكلة ليست في السن، بل في التوازن. فإذا ظلت اللغة الأم حاضرة في البيت والمدرسة والكتب، فإن تعلم لغة أخرى مبكرا مكسب واضح. أما إذا صارت اللغة الأجنبية لغة كل ما هو جاد ومهم، فإن الطفل سيتعلم، دون أن نقول له ذلك، أن لغته الأم أقل قيمة.",
  ),
  mono(
    2,
    "«من حق الآباء أن يراقبوا هواتف أبنائهم المراهقين.» ناقش هذا الرأي من جوانبه المختلفة، ثم بين موقفك.",
    [
      "Argumen pendukung (bahaya daring yang nyata) dan penentang (privasi, kepercayaan) dengan contoh.",
      "Penghubung argumentatif: لا يمكن إنكار أن، في المقابل، ومن هنا.",
      "Sikap yang dibedakan menurut usia atau keadaan, bukan setuju atau menolak mutlak.",
      "Penutup yang ringkas dan berkesan.",
    ],
    "لا يمكن إنكار أن المراهق على الإنترنت قد يتعرض لمخاطر لا يدركها، كالتنمر والابتزاز والتواصل مع غرباء يتظاهرون بغير حقيقتهم. ومن هنا يرى بعض الآباء أن مراقبة الهاتف واجب لا حق فقط، كما يسألون أبناءهم مع من يخرجون ومتى يعودون. في المقابل، يحتاج المراهق إلى مساحة خاصة يبني فيها شخصيته ويتعلم تحمل المسؤولية، والمراقبة الخفية إذا اكتشفها قد تهدم الثقة بينه وبين والديه، فيتعلم الإخفاء بدلا من الحوار، ويبحث عن طرق للالتفاف على المراقبة، وهو أمر سهل على من يعرف التقنية أكثر من أبويه. وفي رأيي يختلف الأمر بحسب السن. فمع طفل في الحادية عشرة، من الطبيعي أن تكون هناك قواعد واضحة وبرامج حماية معلنة. أما مع مراهق في السادسة عشرة، فالأفضل أن ننتقل من المراقبة إلى الحوار، فنتحدث معه عن المخاطر، ونتفق على القواعد معا، ونطمئنه إلى أنه يستطيع أن يلجأ إلينا إذا وقع في مشكلة دون أن يخاف العقاب. فالمراقبة تحمي الطفل يوما، أما الثقة فتحميه سنوات.",
  ),
  mono(
    3,
    "«الاستهلاك المسؤول مسؤولية الدولة والشركات قبل أن يكون مسؤولية الفرد.» ناقش هذا الرأي، وحلل أدوار الأطراف المختلفة، ثم قدم موقفا متماسكا.",
    [
      "Pengantar yang merumuskan ulang masalahnya (siapa yang menentukan pilihan yang tersedia).",
      "Analisis peran negara, perusahaan, dan individu masing-masing dengan contoh.",
      "Mengakui kekuatan pendapat itu sebelum menunjukkan batasnya (ومن هنا تأتي وجاهة… ومع ذلك…).",
      "Kesimpulan yang bernuansa dengan penanda وخلاصة القول.",
    ],
    "كثيرا ما يطلب من الأفراد أن ينقذوا البيئة بأفعال صغيرة، كأن يحملوا أكياسا من القماش أو يطفئوا الأنوار، وهذا مفيد بلا شك. لكن هذا الخطاب يخفي أحيانا سؤالا أكبر، وهو من يحدد الخيارات المتاحة للفرد أصلا؟ فالمستهلك الذي يريد أن يشتري منتجا مستداما يجده غالبا أغلى ثمنا، والذي يريد أن يستغني عن السيارة لا يستطيع ذلك إن لم يكن هناك نقل عام لائق. ومن هنا تأتي وجاهة هذا الرأي؛ فالدولة هي التي تضع القوانين والضرائب وتبني البنية التحتية، والشركات هي التي تقرر كيف تصنع وتغلف وتسوق، وقرار واحد منها قد يفوق أثره عادات ملايين الأفراد. ومع ذلك لا أرى أن الفرد معفى من المسؤولية. فالشركات تستجيب لما يطلبه المستهلكون، والحكومات تستجيب لما يطالب به الناخبون، وكثير من القوانين البيئية لم تصدر إلا بعد ضغط من المجتمع. وخلاصة القول إن المسؤولية متدرجة لا متساوية؛ فعلى الدولة والشركات أن تجعل الخيار المسؤول هو الأسهل والأرخص، وعلى الفرد أن يحسن الاختيار حين يتاح، وأن يطالب بإتاحته حين لا يتاح.",
  ),
  mono(
    3,
    "«على المجتمعات أن تطوي صفحة ماضيها المؤلم حتى تستطيع أن تتقدم.» ناقش هذا الرأي، مبينا العلاقة بين الذاكرة والمصالحة، ثم قدم موقفك.",
    [
      "Merumuskan dilema secara tajam di awal (هل نتذكر لنعدل، أم ننسى لنعيش؟).",
      "Menyajikan argumen 'menutup lembaran' secara adil sebelum membantahnya.",
      "Konsep abstrak dijelaskan dengan bahasa yang jelas (ذاكرة عادلة، الاعتراف، التكريم).",
      "Penutup berupa kalimat ringkas yang merangkum sikap.",
    ],
    "يطرح هذا الرأي معضلة واجهتها مجتمعات كثيرة بعد الحروب والصراعات الداخلية، وهي هل نتذكر لنعدل، أم ننسى لنعيش؟ ولأنصار طي الصفحة حجج مفهومة، فاستحضار الجراح باستمرار قد يورث الأجيال الجديدة أحقادا لم تعشها، ويحول التاريخ إلى سلاح في يد من يريد إشعال الصراع من جديد. وقد يكون السكوت المؤقت أحيانا ثمنا لوقف العنف. غير أن ما يدفن دون معالجة لا يموت في الغالب، بل يعود في صورة أخرى. فالضحايا الذين لم يعترف بآلامهم يشعرون بأن السلام قام على حسابهم، وأبناؤهم يرثون الإحساس بالظلم وإن لم يرثوا الذكرى. ثم إن نسيان الأخطاء يجعل تكرارها أسهل. لذلك أرى أن المطلوب ليس النسيان ولا الانتقام، بل ذاكرة عادلة، أي أن تعرف الحقيقة وتعترف بها المؤسسات، وأن يكرم الضحايا، وأن يدرس التاريخ في المدارس بأمانة ومن زوايا مختلفة، ثم تفتح بعد ذلك صفحة جديدة. فالصفحة لا تطوى حقا إلا بعد أن تقرأ.",
  ),
];

export const cimaC1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectures,
    ...debates,
    ...essays,
    ...literary,
    ...documents,
    ...nawasikh,
    ...styles,
    ...sarf,
    ...balagha,
    ...stories,
    ...replies,
    ...opinions,
    ...roles,
    ...monologues,
  ],
  taskGroups: [
    { name: "فهم المسموع", tasks: [L_MONO, L_DIAL] },
    { name: "فهم المقروء", tasks: [R_ESSAY, R_LIT, R_DOC] },
    { name: "التراكيب", tasks: [T_NAW, T_STYLE, T_SARF, T_BAL] },
    { name: "التعبير الكتابي", tasks: [W_STORY, W_REPLY, W_OPINION] },
    { name: "التعبير الشفهي", tasks: [S_ROLE, S_MONO] },
  ],
  taskAlias: {
    "فهم المسموع: محاضرة": L_MONO,
    "فهم المسموع: تعليق إذاعي": L_MONO,
    "فهم المسموع: نقاش": L_DIAL,
    "فهم المقروء: افتتاحية": R_ESSAY,
    "فهم المقروء: نص فكري": R_ESSAY,
    "التراكيب: كان وأخواتها": T_NAW,
    "التراكيب: إن وأخواتها": T_NAW,
    "التراكيب: التعجب": T_STYLE,
    "التراكيب: الاستثناء": T_STYLE,
    "التراكيب: العدد وأفعل التفضيل": T_SARF,
    "Tâche 2: الرد على رسالة رسمية": W_REPLY,
    "Tâche 3: التعليق على رأي": W_OPINION,
    "Tâche 2: لعب الأدوار": S_ROLE,
    "Tâche 3: حديث متصل": S_MONO,
  },
};
