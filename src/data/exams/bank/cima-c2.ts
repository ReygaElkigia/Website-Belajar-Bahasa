import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal CIMA C2 (Maîtrise): 9 soal per jenis tugas objektif, 5 tugas per jenis
 * tulisan, dan 5 tugas per jenis lisan, bertahap dari Dasar (C2 bawah: esai, perdebatan,
 * dan dokumen hukum yang padat tetapi lugas) ke Mahir (C2 atas: kritik sastra, filsafat,
 * teks klasik, putusan pengadilan, dan nuansa retorika). Bahasa Arab fusha ragam akademik,
 * hukum, media, dan sastra, termasuk kutipan klasik. Bacaan ditulis tanpa harakat seperti
 * di CIMA; soal التراكيب diberi harakat seperlunya untuk menguji i'rab. Kutipan klasik
 * (bait al-Mutanabbi, contoh baku buku balaghah, ayat al-Qur'an) hanya dipakai sebagai
 * bahan analisis. Semua soal ditulis tim Tutur meniru jenis tugas CIMA, bukan salinan
 * soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_LECT = "فهم المسموع: محاضرة وتحليل";
const L_DEB = "فهم المسموع: مناظرة وحوار";
const R_PHIL = "فهم المقروء: نص فكري وفلسفي";
const R_LIT = "فهم المقروء: نص أدبي";
const R_LAW = "فهم المقروء: نصوص قانونية وإعلامية";
const T_IRAB = "التراكيب: إعراب متقدم";
const T_STYLE = "التراكيب: الأساليب";
const T_SARF = "التراكيب: الصرف والدلالة";
const T_BAL = "التراكيب: البلاغة";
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
  "Alur yang padat: latar, ketegangan, titik balik, dan akhir yang bermakna, bukan sekadar deskripsi gambar.",
  "Gaya naratif yang hidup: variasi kalimat, kiasan secukupnya, dan penghubung naratif yang halus (ما إن… حتى، إذا بـ، ثم، في حين).",
];

const story = (level: Lv, prompt: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_STORY,
  level,
  prompt,
  minWords: 80,
  maxWords: 120,
  minutes: 20,
  checklist: [...STORY_CHECK, extra, "Panjang 80 sampai 120 kata (latihan C2, lebih panjang dari batas resmi 40–60 kata)."],
  model,
});

const reply = (level: Lv, passage: string, prompt: string, points: string[], model: string): Question => ({
  type: "write",
  task: W_REPLY,
  level,
  passage,
  prompt,
  minWords: 130,
  maxWords: 200,
  minutes: 30,
  checklist: [...points, "Panjang 130 sampai 200 kata (latihan C2, lebih panjang dari batas resmi 50–100 kata)."],
  model,
});

const OPINION_CHECK = [
  "Argumen pendukung pendapat itu disajikan sekuat mungkin sebelum dikritik.",
  "Kritik yang menyasar asumsi atau kerancuan konsep di dalam pendapat itu, bukan hanya kesimpulannya.",
  "Sikap akhir yang bernuansa dan dirumuskan dengan tajam.",
];

const opinion = (level: Lv, passage: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_OPINION,
  level,
  passage,
  prompt: "اكتب تعليقا (تمرين: 160–220 كلمة) تحلل فيه هذا الرأي وتبين حدوده، ثم تقدم موقفا متماسكا.",
  minWords: 160,
  maxWords: 220,
  minutes: 30,
  checklist: [...OPINION_CHECK, extra, "Panjang 160 sampai 220 kata (latihan C2, lebih panjang dari batas resmi 50–100 kata)."],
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

// ---------- فهم المسموع: محاضرة وتحليل ----------

const K_KHALDUN =
  "حين يذكر اسم ابن خلدون يتبادر إلى الأذهان مفهوم «العصبية»، وكثيرا ما يترجم ترجمة مبتسرة بأنه التعصب القبلي، وهذا فهم يجانب الصواب. فالعصبية عند صاحب المقدمة رابطة تضامن تجمع جماعة ما وتمكنها من المطالبة والمدافعة، وهي في أصلها قائمة على النسب، لكنها لا تقف عنده، إذ يقرر ابن خلدون أن النسب أمر وهمي لا حقيقة له إلا بما يترتب عليه من التناصر والالتحام. ومن هنا كانت العصبية عنده قوة محركة للتاريخ: بها تقوم الدول، وبضعفها تسقط. فإذا استقرت الدولة وانغمس أهلها في الترف، تراخت تلك الرابطة، وصار الحاكم يستعين بالمرتزقة والموالي بدل عصبيته الأولى، فيبدأ الهرم. ولعل أطرف ما في هذه النظرية أنها تجعل أسباب السقوط كامنة في أسباب النجاح نفسها، فالترف الذي هو ثمرة الملك هو نفسه ما يقوض أساسه.";
const K_LAW =
  "من أقدم الأسئلة في فلسفة القانون: هل على القاضي أن يطبق النص كما هو، ولو أفضى إلى نتيجة ظالمة، أم أن له أن يعدل عن ظاهره إلى ما يراه مقصدا للمشرع؟ أصحاب المذهب الوضعي يرون أن القانون هو ما وضعته السلطة المختصة وفق الإجراءات المقررة، بصرف النظر عن عدالته، وأن فتح باب التأويل باسم العدالة يجعل القاضي مشرعا لا يحاسبه أحد. وخصومهم يردون بأن القانون الذي يناقض العدالة مناقضة صارخة يفقد صفته القانونية، وأن الطاعة العمياء للنص كانت في التاريخ ذريعة لارتكاب فظائع باسم الشرعية. والواقع أن أغلب الأنظمة القضائية المعاصرة لم تحسم هذا الخلاف، بل اهتدت إلى حلول وسطى: فالأصل أن يتقيد القاضي بالنص، لكنه يستعين حين يغمض النص أو تتعارض النصوص بقواعد التفسير، كالرجوع إلى الأعمال التحضيرية، أو إلى المبادئ العامة للقانون. وأما الحالات التي يبلغ فيها الظلم حدا لا يحتمل، فيعالجها المشرع لا القاضي، أو هكذا يفترض.";
const K_JURJANI =
  "يحسب كثير من دارسي البلاغة أن الخلاف القديم بين أنصار اللفظ وأنصار المعنى قد حسمه عبد القاهر الجرجاني حين انحاز إلى المعنى، والصواب أنه تجاوز الثنائية نفسها. فقد رأى أن المزية لا تكون في اللفظة المفردة، إذ لا يتفاضل لفظ ولفظ وهما خارج التركيب، ولا في المعنى المجرد الذي يشترك فيه الناس جميعا، وإنما في «النظم»، أي في توخي معاني النحو فيما بين الكلم: في التقديم والتأخير، والتعريف والتنكير، والذكر والحذف، والفصل والوصل. فالكلمة الواحدة قد تروقك في موضع وتثقل عليك في موضع آخر، لا لشيء في ذاتها، بل لموقعها مما قبلها وما بعدها. ومن هنا يمكن القول إن الجرجاني سبق بقرون ما ستقوله اللسانيات الحديثة من أن قيمة العنصر اللغوي في علاقاته لا في ذاته، وإن كان ينبغي أن نحذر من إسقاط مفاهيم عصرنا على نصوص لها سياقها الخاص.";

const lectures: Question[] = [
  ...listen(L_LECT, 1, K_KHALDUN, [
    ["ما الفهم الذي ينتقده المحاضر؟", ["ترجمة العصبية بأنها مجرد تعصب قبلي", "ربط العصبية بقيام الدول", "القول إن الترف يضعف الدولة"], "يترجم ترجمة مبتسرة بأنه التعصب القبلي، وهذا فهم يجانب الصواب. Dua opsi lain justru bagian dari teori Ibnu Khaldun yang dijelaskan dosen."],
    ["ما قيمة النسب عند ابن خلدون كما عرضه المحاضر؟", ["قيمته فيما يورثه من تناصر والتحام لا في ذاته", "هو الأساس الحقيقي الوحيد للعصبية", "لا علاقة له بالعصبية أصلا"], "النسب أمر وهمي لا حقيقة له إلا بما يترتب عليه من التناصر والالتحام: nasab berharga karena solidaritas yang dihasilkannya. Ia memang asal 'ashabiyyah (في أصلها قائمة على النسب), jadi opsi ketiga salah."],
    ["ما الذي يراه المحاضر أطرف ما في النظرية؟", ["أن أسباب سقوط الدولة كامنة في أسباب نجاحها", "أن المرتزقة أقوى من العصبية", "أن الدول لا تسقط إلا بغزو خارجي"], "الترف الذي هو ثمرة الملك هو نفسه ما يقوض أساسه: kemewahan, buah keberhasilan, menjadi sebab keruntuhan. Tentara bayaran justru tanda kemunduran."],
  ]),
  ...listen(L_LECT, 2, K_LAW, [
    ["ما الخطر الذي يحذر منه أصحاب المذهب الوضعي؟", ["أن يصير القاضي مشرعا لا يحاسبه أحد", "أن تفقد القوانين الظالمة صفتها", "أن يتجاهل القاضي الأعمال التحضيرية"], "فتح باب التأويل باسم العدالة يجعل القاضي مشرعا لا يحاسبه أحد. Hilangnya sifat hukum pada undang-undang zalim adalah pendapat lawan mereka."],
    ["بم يحتج خصوم المذهب الوضعي؟", ["أن الطاعة العمياء للنص بررت فظائع باسم الشرعية", "أن القاضي أعلم من المشرع بمقاصد القانون", "أن النصوص القانونية لا تكون غامضة أبدا"], "الطاعة العمياء للنص كانت في التاريخ ذريعة لارتكاب فظائع باسم الشرعية. Kuliah tidak membandingkan pengetahuan hakim dan pembuat undang-undang."],
    ["ماذا توحي عبارة «أو هكذا يفترض» في آخر المحاضرة؟", ["شكا في أن الواقع يطابق هذا التقسيم النظري", "تأكيدا قاطعا لدور المشرع", "سخرية من المذهب الوضعي وحده"], "Tambahan أو هكذا يفترض (atau begitulah seharusnya) menandai jarak dosen dari pernyataannya sendiri: dalam praktik, pembuat undang-undang belum tentu bertindak. Ini keraguan halus, bukan penegasan."],
  ]),
  ...listen(L_LECT, 3, K_JURJANI, [
    ["ما التصحيح الذي يقدمه المحاضر في بداية حديثه؟", ["أن الجرجاني تجاوز ثنائية اللفظ والمعنى لا أنه انحاز إلى المعنى", "أن الجرجاني انحاز إلى اللفظ لا إلى المعنى", "أن الخلاف بين أنصار اللفظ والمعنى لم يكن قديما"], "Pola يحسب كثير… والصواب أنه…: yang dikoreksi adalah anggapan bahwa al-Jurjani memihak makna; menurut dosen ia melampaui dikotomi itu sendiri."],
    ["أين تكمن المزية عند الجرجاني حسب المحاضرة؟", ["في العلاقات النحوية بين الكلمات داخل التركيب", "في جمال اللفظة المفردة", "في المعنى المجرد المشترك بين الناس"], "المزية… في «النظم»، أي في توخي معاني النحو فيما بين الكلم. Kata tunggal dan makna abstrak justru ditolak sebagai sumber keunggulan."],
    ["ما التحفظ الذي يبديه المحاضر في النهاية؟", ["ضرورة الحذر من إسقاط مفاهيم حديثة على نص قديم", "أن اللسانيات الحديثة أخذت عن الجرجاني مباشرة", "أن نظرية النظم لا قيمة لها اليوم"], "وإن كان ينبغي أن نحذر من إسقاط مفاهيم عصرنا على نصوص لها سياقها الخاص. Kata سبق (mendahului) tidak berarti linguistik modern mengambil langsung darinya."],
  ]),
];

// ---------- فهم المسموع: مناظرة وحوار ----------

const D_IMAGES =
  "المذيعة: هل يحق لوسائل الإعلام أن تنشر صور ضحايا الكوارث والحروب؟ الصحفي: أرى أن من واجبها أحيانا أن تفعل، فبعض الصور هزت ضمير العالم وغيرت مسار أحداث، ولو حجبت لبقيت المأساة أرقاما مجردة لا تحرك أحدا. المذيعة: لكن ألا تنتهك هذه الصور كرامة الضحايا، وهم لا يملكون أن يرفضوا؟ الصحفي: هذا هو جوهر المعضلة. ولذلك لا أدافع عن النشر مطلقا، بل بشروط: أن تكون للصورة قيمة إخبارية حقيقية، لا مجرد إثارة، وألا يظهر وجه الضحية إلا إذا كانت في ذلك مصلحة عامة راجحة، وأن يراعى شعور ذويها. المذيعة: ومن يحكم بأن المصلحة راجحة؟ الصحفي: الضمير المهني للمحرر أولا، ثم مواثيق الشرف الصحفي، وأعترف بأن هذه ضمانات هشة.";
const D_ALGO =
  "المحاور: تتجه بعض الدول إلى الاستعانة بالخوارزميات في تقدير احتمال عودة المتهم إلى الجريمة. الأستاذة ريم، أنت باحثة في علوم الحاسوب، ألا يحقق ذلك قدرا أكبر من الموضوعية؟ ريم: هذا ما يروج له، لكن الخوارزمية تتعلم من أحكام سابقة أصدرها بشر، فإن كانت تلك الأحكام منحازة ضد فئة ما، ورثت الخوارزمية انحيازها، بل أضفت عليه مسحة من الحياد العلمي تجعله أصعب على الكشف. المحاور: المحامي سليم، هل تشاطرها هذا التخوف؟ سليم: أشاطرها في جزء منه، لكني أذكر بأن القضاة البشر ليسوا بمنأى عن الانحياز، والفرق أن انحياز الخوارزمية يمكن قياسه وتصحيحه، أما انحياز القاضي فيبقى في صدره. ما يقلقني حقا شيء آخر، وهو أن كثيرا من هذه الأنظمة تملكها شركات خاصة ترفض الكشف عن طريقة عملها بحجة الأسرار التجارية، فكيف أطعن في حكم لا أعرف أسبابه؟ ريم: وهنا نلتقي تماما؛ فلا عدالة بلا تعليل.";
const D_POETRY =
  "المقدم: يقال إننا نعيش «زمن الرواية»، وإن الشعر الذي كان ديوان العرب قد فقد عرشه. ما رأيك يا أستاذ منير؟ منير: العبارة نفسها تحمل مغالطة؛ فهي تفترض أن الأجناس الأدبية تتصارع على عرش واحد، فإذا اعتلاه أحدها هوى الآخر. الشعر لم يمت، بل تغير موقعه: لم يعد خطابا للجماعة يلقى في المحافل، وصار همسا فرديا يقرأ في عزلة. وهذا في رأيي عودة إلى جوهره لا انحسار. المقدم: الدكتورة سلوى، أنت ناقدة روائية، هل توافقين؟ سلوى: أوافقه على رفض فكرة العرش، لكني لا أشاركه هذا التفاؤل. فحين يقول إن الشعر صار همسا، أسأله: همس لمن؟ دواوين الشعر لا يطبع منها إلا بضع مئات من النسخ، والشعراء يقرأ بعضهم بعضا. أخشى أن يكون «الهمس» اسما مهذبا للعزلة. منير: ربما، غير أن قيمة الأدب لا تقاس بعدد النسخ، وإلا كان أعظم الكتاب أكثرهم مبيعا. سلوى: لم أقل ذلك؛ قلت إن الأدب الذي لا يقرأ يفقد شيئا من وجوده، لا من قيمته.";

const debates: Question[] = [
  ...listen(L_DEB, 1, D_IMAGES, [
    ["ما الحجة التي يقدمها الصحفي لنشر بعض الصور؟", ["أنها قد تحرك الضمير وتغير مسار الأحداث", "أنها تزيد عدد المشاهدين", "أن الضحايا يوافقون على نشرها عادة"], "بعض الصور هزت ضمير العالم وغيرت مسار أحداث، ولو حجبت لبقيت المأساة أرقاما مجردة. Persetujuan korban justru masalahnya: هم لا يملكون أن يرفضوا."],
    ["ما موقف الصحفي على وجه الدقة؟", ["يقبل النشر بشروط تحفظ كرامة الضحايا", "يرفض النشر رفضا مطلقا", "يدافع عن النشر في كل الأحوال"], "لا أدافع عن النشر مطلقا، بل بشروط: nilai berita yang nyata, wajah korban disembunyikan kecuali ada kepentingan umum yang lebih besar, dan perasaan keluarga dijaga."],
    ["كيف يصف الصحفي الضمانات التي ذكرها في النهاية؟", ["بأنها هشة", "بأنها كافية تماما", "بأنها قوانين ملزمة"], "وأعترف بأن هذه ضمانات هشة: ia mengakui hati nurani editor dan kode etik bukan jaminan yang kuat. Kode etik juga bukan undang-undang yang mengikat."],
  ]),
  ...listen(L_DEB, 2, D_ALGO, [
    ["ما الخطر الذي تنبه إليه ريم؟", ["أن ترث الخوارزمية انحياز الأحكام السابقة وتخفيه تحت مظهر الحياد", "أن الخوارزميات أبطأ من القضاة", "أن القضاة سيفقدون وظائفهم"], "ورثت الخوارزمية انحيازها، بل أضفت عليه مسحة من الحياد العلمي تجعله أصعب على الكشف: bias diwarisi lalu disamarkan."],
    ["بم يعارض سليم جزءا من كلام ريم؟", ["بأن انحياز الخوارزمية قابل للقياس والتصحيح بخلاف انحياز القاضي", "بأن الخوارزميات لا تنحاز أبدا", "بأن القضاة البشر محايدون تماما"], "القضاة البشر ليسوا بمنأى عن الانحياز، والفرق أن انحياز الخوارزمية يمكن قياسه وتصحيحه. Ia tidak menyangkal bias algoritme, ia membandingkan."],
    ["على أي مبدأ يلتقي المتحاوران في النهاية؟", ["أن الحكم الذي لا تعرف أسبابه لا يحقق العدالة", "أن الشركات الخاصة أقدر على إدارة القضاء", "أن الخوارزميات يجب أن تمنع نهائيا"], "Salim bertanya كيف أطعن في حكم لا أعرف أسبابه؟ dan Rim menjawab وهنا نلتقي تماما؛ فلا عدالة بلا تعليل: putusan harus bisa dijelaskan alasannya."],
  ]),
  ...listen(L_DEB, 3, D_POETRY, [
    ["ما المغالطة التي يراها منير في عبارة «زمن الرواية»؟", ["افتراض أن الأجناس الأدبية تتنافس على مكانة واحدة لا تتسع لاثنين", "الاعتقاد بأن الرواية جنس أدبي حديث", "القول إن الشعر كان ديوان العرب"], "تفترض أن الأجناس الأدبية تتصارع على عرش واحد، فإذا اعتلاه أحدها هوى الآخر. Menurutnya puisi tidak kalah, hanya berpindah posisi."],
    ["ما الذي تلمح إليه سلوى بقولها إن «الهمس» قد يكون «اسما مهذبا للعزلة»؟", ["أن ما يسميه منير تحولا هو في الحقيقة فقدان للقراء", "أن الشعراء يفضلون الإلقاء في المحافل", "أن الشعر الحديث أكثر تهذيبا من القديم"], "Salwa menyindir: istilah 'bisikan' yang terdengar indah hanya eufemisme untuk puisi yang tak lagi dibaca, dengan bukti cetakan yang hanya beberapa ratus eksemplar."],
    ["كيف صححت سلوى فهم منير لكلامها في النهاية؟", ["فرقت بين وجود الأدب بالقراءة وقيمته في ذاته", "اعترفت بأن عدد النسخ مقياس القيمة", "تراجعت عن موقفها كليا"], "لم أقل ذلك؛ قلت إن الأدب الذي لا يقرأ يفقد شيئا من وجوده، لا من قيمته: ia membedakan keberadaan (wujud) dari nilai, dan menolak tafsiran bahwa jumlah eksemplar mengukur mutu."],
  ]),
];

// ---------- فهم المقروء: نص فكري وفلسفي ----------

const P_TOLERANCE =
  "مفارقة التسامح\nيبدو التسامح للوهلة الأولى فضيلة لا تحتاج إلى دفاع، فمن ذا الذي يجاهر بأنه يدعو إلى ضيق الصدر بالمخالف؟ غير أن التسامح، إذا أخذ على إطلاقه، يحمل في طياته بذور فنائه. فالمجتمع الذي يتسامح مع كل شيء، حتى مع من يسعى إلى القضاء على التسامح نفسه، قد يجد نفسه يوما وقد أسلم مفاتيحه لخصومه. ومن هنا ذهب بعض الفلاسفة إلى أن التسامح لا يكون تسامحا إلا إذا عرف حدوده.\nلكن هذه الإجابة، على وجاهتها، تفتح بابا لا يقل خطرا: من يرسم الحدود؟ فما أكثر ما قمعت آراء مخالفة بحجة أنها تهدد السلم الأهلي، وما أكثر ما ارتدى الاستبداد ثوب حماية المجتمع من أعدائه. والمخرج في تقديري أن نفرق بين الرأي والفعل: فللمرء أن يعتقد ما يشاء ويقول ما يشاء ما دام يقارع الحجة بالحجة، فإذا انتقل إلى التحريض على العنف أو ممارسته، خرج من دائرة الحوار التي يحميها التسامح.";
const P_MEMORY =
  "هل نحن ما نتذكر؟\nدرج كثير من الفلاسفة على أن يجعلوا الذاكرة أساس الهوية الشخصية: فأنا اليوم هو الطفل الذي كنته، لأنني أتذكر ما عاشه، وأصل حاضري بماضيه بخيط من الذكريات. وتبدو هذه الفكرة بديهية حتى نصطدم بما يعرفه علماء النفس اليوم من أن الذاكرة ليست سجلا أمينا، بل عملية إعادة بناء متواصلة؛ فنحن في كل مرة نستحضر فيها ذكرى ما نعيد تشكيلها، فنضيف إليها ونحذف منها، وقد نتذكر بيقين تام أحداثا لم تقع قط.\nفإن كانت الهوية قائمة على الذاكرة، والذاكرة على هذا القدر من الهشاشة، أفلا تكون الهوية نفسها حكاية نرويها لأنفسنا أكثر منها حقيقة نكتشفها؟ قد يبدو هذا الاستنتاج مقلقا، لكنه لا يخلو من عزاء: فما دمنا نؤلف حكايتنا، فإن لنا شيئا من الحرية في كتابة فصولها القادمة، بل في إعادة قراءة فصولها الماضية.";
const P_GHAZALI =
  "بين «المنقذ» و«التأملات»\nجرت عادة بعض الكتاب على أن يجعلوا أبا حامد الغزالي «ديكارت العرب»، مستندين إلى ما رواه في «المنقذ من الضلال» من رحلة شك قادته إلى أن يرتاب في شهادة الحواس، ثم في أحكام العقل نفسه. والمقارنة ليست بلا أساس؛ فكلا الرجلين جعل الشك طريقا إلى اليقين لا غاية في ذاته، وكلاهما انطلق من سؤال: ما الذي يمكن أن أعرفه معرفة لا يتطرق إليها ريب؟\nبيد أن هذا التقريب، على إغرائه، يخفي من الفروق أكثر مما يكشف من الشبه. فديكارت يخرج من شكه بالعقل وحده، حين يجد في فعل التفكير نفسه يقينا لا يمكن الشك فيه، ثم يبني عليه صرح معرفته. أما الغزالي فيصرح بأن خروجه من الشك لم يكن «بنظم دليل وترتيب كلام»، بل «بنور قذفه الله تعالى في الصدر». فالأول يؤسس للعقل سلطانا مستقلا، والثاني ينتهي إلى أن للعقل حدودا لا يتجاوزها إلا ذوق لا يكتسب بالبرهان. ومن ثم فإن من يسمي الغزالي ديكارت العرب يمدحه بما لعله كان سيعده ذما.";

const philosophy: Question[] = [
  ...read(R_PHIL, 1, P_TOLERANCE, [
    ["ما المقصود بقول الكاتب إن التسامح المطلق «يحمل في طياته بذور فنائه»؟", ["أنه قد يمكن أعداء التسامح من القضاء عليه", "أنه فضيلة لا تحتاج إلى دفاع", "أنه يؤدي حتما إلى العنف"], "Kalimat berikutnya menjelaskannya: masyarakat yang menoleransi orang yang ingin menghapus toleransi bisa أسلم مفاتيحه لخصومه. Bukan 'pasti' menimbulkan kekerasan."],
    ["ما الخطر الذي ينبه إليه الكاتب في الفقرة الثانية؟", ["أن يتخذ تحديد حدود التسامح ذريعة لقمع المخالفين", "أن يرفض الناس التسامح كليا", "أن يتحول كل حوار إلى عنف"], "من يرسم الحدود؟ فما أكثر ما قمعت آراء مخالفة بحجة أنها تهدد السلم الأهلي: batas toleransi bisa disalahgunakan penguasa."],
    ["ما المعيار الذي يقترحه الكاتب؟", ["التفريق بين التعبير عن الرأي والتحريض على العنف أو ممارسته", "منع كل رأي يهدد السلم الأهلي", "ترك تحديد الحدود للسلطة"], "أن نفرق بين الرأي والفعل: pendapat dilindungi selama melawan argumen dengan argumen, sedangkan hasutan dan kekerasan keluar dari lingkaran dialog."],
  ]),
  ...read(R_PHIL, 2, P_MEMORY, [
    ["ما الذي يهز فكرة قيام الهوية على الذاكرة؟", ["أن الذاكرة تعيد بناء الماضي ولا تسجله بأمانة", "أن الأطفال لا يتذكرون شيئا", "أن الفلاسفة اختلفوا في تعريف الهوية"], "الذاكرة ليست سجلا أمينا، بل عملية إعادة بناء متواصلة. Bila fondasinya rapuh, identitas yang dibangun di atasnya ikut dipertanyakan."],
    ["ما الاستنتاج الذي يطرحه الكاتب في صيغة سؤال؟", ["أن الهوية أقرب إلى حكاية نؤلفها منها إلى حقيقة نكتشفها", "أن الهوية لا وجود لها أصلا", "أن علماء النفس أخطؤوا في فهم الذاكرة"], "أفلا تكون الهوية نفسها حكاية نرويها لأنفسنا أكثر منها حقيقة نكتشفها؟ Ini pertanyaan retoris (istifham taqriri) yang memuat kesimpulan, bukan penyangkalan identitas sama sekali."],
    ["ما «العزاء» الذي يراه الكاتب في هذا الاستنتاج؟", ["أن لنا قدرا من الحرية في صياغة حكايتنا وفي إعادة تأويل ماضينا", "أننا نستطيع أن نتذكر كل شيء بدقة", "أن الذكريات الكاذبة نادرة"], "ما دمنا نؤلف حكايتنا، فإن لنا شيئا من الحرية في كتابة فصولها القادمة، بل في إعادة قراءة فصولها الماضية. بل di sini bermakna peningkatan (bahkan)."],
  ]),
  ...read(R_PHIL, 3, P_GHAZALI, [
    ["ما وجه الشبه الذي يقر به الكاتب بين الغزالي وديكارت؟", ["أن كليهما جعل الشك وسيلة للوصول إلى اليقين", "أن كليهما خرج من الشك بالعقل وحده", "أن كليهما رفض شهادة الحواس رفضا نهائيا"], "كلا الرجلين جعل الشك طريقا إلى اليقين لا غاية في ذاته. Cara keluar dari keraguan justru titik perbedaan mereka."],
    ["ما الفرق الجوهري بينهما حسب النص؟", ["أن ديكارت خرج من الشك ببرهان عقلي والغزالي بنور لا يكتسب بالبرهان", "أن الغزالي لم يشك في أحكام العقل", "أن ديكارت انتهى إلى أن للعقل حدودا"], "Descartes menemukan kepastian dalam tindakan berpikir, sedangkan al-Ghazali menyatakan jalan keluarnya bukan بنظم دليل melainkan بنور قذفه الله تعالى في الصدر. Al-Ghazali justru meragukan akal, dan batas akal adalah kesimpulannya, bukan Descartes."],
    ["ما الذي تعنيه الجملة الأخيرة؟", ["أن هذا اللقب يثني على الغزالي بصفة ربما كان هو نفسه يرفضها", "أن الغزالي أعظم من ديكارت", "أن ديكارت أخذ فلسفته عن الغزالي"], "Gelar 'Descartes-nya Arab' memuji al-Ghazali sebagai pembela otoritas akal, padahal ia berakhir pada keyakinan bahwa akal punya batas. Maka pujian itu mungkin ia anggap celaan (يمدحه بما لعله كان سيعده ذما)."],
  ]),
];

// ---------- فهم المقروء: نص أدبي ----------

const N_DAWN =
  "المدينة في الفجر\nفي تلك الساعة التي لا هي من الليل ولا من النهار، تخلع المدينة أقنعتها. يكف الشارع عن الصراخ، وتطفئ الواجهات ابتساماتها المصنوعة، ويخرج إلى الأرصفة أناس لا يراهم أحد في وضح النهار: عمال النظافة بمكانسهم الطويلة، وبائعو الخبز وقد غطى الطحين حواجبهم، وعجوز تطعم قطط الحي من كيس لا ينفد. كنت أمر بهم كل فجر في طريقي إلى المحطة، فيرفع بعضهم يده بتحية مقتضبة، كأننا أعضاء في جمعية سرية لا يعرف أحد بوجودها. ثم تشرق الشمس، فتلبس المدينة وجهها المألوف، ويذوب أعضاء الجمعية في الزحام كما يذوب الملح في الماء.";
const N_MAQAMA =
  "قال الراوي: نزلت بلدة لا أعرف بها أحدا، وقد نفد الزاد وكل الجواد، فقصدت سوقها أبتغي من يقرضني أو يضيفني. فرأيت شيخا قد اجتمع عليه الناس، وهو يقول: «يا قوم، إن المال ظل زائل، وعارية مستردة، فلا يغرنكم ما في أيديكم، ولا يحزنكم ما فاتكم». فما زال يعظهم حتى رقت القلوب ودمعت العيون، ثم بسط رداءه، فانهالت عليه الدراهم من كل جانب. فلما انفض الجمع تبعته، فإذا هو يدخل حانوتا فيشتري من أطايب الطعام ما لو رآه زاهد لأفطر. فقلت: يا شيخ، أما كان المال ظلا زائلا؟ فضحك وقال: بلى، ولذلك أسرعت إلى أكله قبل أن يزول.";
const N_MUTANABBI =
  "قال المتنبي:\nعلى قدر أهل العزم تأتي العزائم ... وتأتي على قدر الكرام المكارم\nوتعظم في عين الصغير صغارها ... وتصغر في عين العظيم العظائم";

const literary: Question[] = [
  ...read(R_LIT, 1, N_DAWN, [
    ["ما الصورة البلاغية في قوله «تخلع المدينة أقنعتها»؟", ["استعارة مكنية شبهت فيها المدينة بإنسان يخلع قناعه", "تشبيه تام الأركان", "كناية عن موصوف"], "Kota diserupakan dengan manusia; musyabbah bih (manusia) dibuang dan yang tersisa cirinya (تخلع أقنعتها). Tidak ada adat tasybih, jadi bukan tasybih."],
    ["لماذا شبه الراوي نفسه ومن يلقاهم بأعضاء جمعية سرية؟", ["لأن ما يجمعهم عالم خفي لا يراه أهل النهار", "لأنهم يخططون لعمل سياسي", "لأنهم يعرفون بعضهم معرفة عميقة"], "Mereka hanya bertukar تحية مقتضبة, jadi tidak saling mengenal dalam. Yang mengikat mereka adalah dunia subuh yang tak terlihat (لا يراهم أحد في وضح النهار)."],
    ["ما دلالة التشبيه في الجملة الأخيرة؟", ["أنهم يختفون في الزحام دون أن يتركوا أثرا ظاهرا", "أنهم يغادرون المدينة نهائيا", "أنهم يتحولون إلى أشخاص آخرين"], "كما يذوب الملح في الماء: garam tetap ada di dalam air tetapi tak terlihat. Begitu pula para 'anggota' itu: masih di kota, hanya lebur dalam keramaian."],
  ]),
  ...read(R_LIT, 2, N_MAQAMA, [
    ["ما معنى قوله «ما لو رآه زاهد لأفطر»؟", ["أن الطعام من الإغراء بحيث يترك الزاهد صومه وزهده", "أن الطعام يصلح لوجبة الإفطار الصباحية", "أن الزاهد يمرض من كثرة الطعام"], "أفطر di sini berarti membatalkan puasa. Hiperbola (mubalaghah) ini menggambarkan makanan yang begitu menggoda hingga orang zuhud pun tergoda."],
    ["ما المفارقة التي يكشفها النص؟", ["أن الواعظ الذي زهد الناس في المال كان يجمعه لينفقه على ملذاته", "أن الراوي كان أغنى من الشيخ", "أن أهل البلدة رفضوا موعظة الشيخ"], "Syekh itu berkhotbah إن المال ظل زائل lalu mengumpulkan dirham dan membeli أطايب الطعام. Orang-orang justru terharu (رقت القلوب)."],
    ["كيف يمكن وصف رد الشيخ الأخير؟", ["جواب ماكر يوظف كلامه في الموعظة لتبرير سلوكه", "اعتراف صادق بالخطأ والندم", "رد غاضب على فضول الراوي"], "Ia tertawa (فضحك) dan memakai premis khotbahnya sendiri, harta itu bayangan yang akan hilang, untuk membenarkan bergegas menghabiskannya. Ini kecerdikan khas tokoh penipu dalam maqamah, bukan penyesalan."],
  ]),
  ...read(R_LIT, 3, N_MUTANABBI, [
    ["ما الفكرة التي يقررها البيتان؟", ["أن عظمة الأعمال ووقعها في النفوس تتناسب مع همم أصحابها", "أن الكرام عاجزون عن العظائم", "أن الصغار يحتقرون الأمور الصغيرة"], "على قدر أهل العزم تأتي العزائم: besar kecilnya tekad sebanding dengan pemiliknya. Bait kedua menambahkan bahwa ukuran sebuah perkara pun relatif terhadap besar kecilnya jiwa yang memandangnya."],
    ["ما المحسن البديعي البارز في البيت الثاني؟", ["المقابلة", "الجناس التام", "التورية"], "Dua makna disebut lalu lawannya dengan urutan yang sama: تعظم ↔ تصغر، الصغير ↔ العظيم، صغارها ↔ العظائم. Itulah muqabalah."],
    ["ما معنى «وتصغر في عين العظيم العظائم»؟", ["أن صاحب الهمة الكبيرة يستصغر الأمور الجسيمة لأنها دون طموحه", "أن العظماء يحتقرون الناس", "أن العظائم تصغر بمرور الزمن"], "Bagi orang berjiwa besar, perkara besar terasa kecil karena cita-citanya lebih tinggi. Yang dibicarakan adalah perkara (العظائم), bukan manusia, dan tidak ada unsur waktu."],
  ]),
];

// ---------- فهم المقروء: نصوص قانونية وإعلامية ----------

const J_DATA =
  "قانون حماية المعطيات الشخصية (مقتطف)\nالمادة 7: لا يجوز معالجة المعطيات الشخصية إلا بموافقة صريحة من صاحبها، ما لم تكن المعالجة ضرورية لتنفيذ عقد هو طرف فيه، أو لحماية مصلحة حيوية له إذا تعذر الحصول على موافقته.\nالمادة 8: يحق لصاحب المعطيات أن يسحب موافقته في أي وقت، دون أن يؤثر ذلك في مشروعية المعالجة التي تمت قبل السحب.\nالمادة 12: تحظر معالجة المعطيات المتعلقة بالصحة أو المعتقد الديني أو الانتماء السياسي، إلا في الحالات التي ينص عليها القانون صراحة.";
const J_PASSIVE =
  "حين تقرأ في نشرة الأخبار أن «متظاهرين قتلوا في مواجهات مع قوات الأمن»، فأنت أمام جملة بريئة في ظاهرها، لكنها تخفي سؤالا جوهريا: من قتلهم؟ فبناء الفعل للمجهول، ونسبة الحدث إلى «مواجهات» غامضة، يرفعان المسؤولية عن الفاعل دون أن يكذب الخبر في شيء. وقس على ذلك عبارات من قبيل «سقوط ضحايا» و«تدهور الأوضاع»، كأن الضحايا يسقطون من تلقاء أنفسهم، وكأن الأوضاع تتدهور بفعل الطقس. وليس كل مبني للمجهول تضليلا؛ فقد يجهل الصحفي الفاعل حقا، أو يتحرى الحذر حتى تتضح الوقائع. غير أن القارئ اليقظ يتعلم أن يسأل، كلما صادف هذه الصيغ: هل الفاعل مجهول، أم أريد له أن يكون كذلك؟";
const J_RULING =
  "حكم محكمة النقض (مقتطف من الأسباب)\nوحيث إن الطاعن ينعى على الحكم المطعون فيه أنه عد الرسائل المتبادلة عبر تطبيق المحادثة دليلا على انعقاد العقد، مع أن القانون يشترط الكتابة لصحة هذا النوع من العقود؛ وحيث إن المشرع حين اشترط الكتابة لم يقيدها بوسيلة بعينها، وإنما قصد بها ثبوت التعبير عن الإرادة على نحو يمكن الرجوع إليه والتحقق من نسبته إلى صاحبه؛ وحيث إن الثابت من تقرير الخبير أن الرسائل صادرة من رقم هاتف الطاعن، وأنها لم يطرأ عليها تعديل، وأن الطاعن لم ينكر صدورها عنه، وإنما نازع في حجيتها فحسب؛ فإن النعي يكون على غير أساس، ويتعين رفضه.";

const legal: Question[] = [
  ...read(R_LAW, 1, J_DATA, [
    ["نقل مسعف بيانات مريض فاقد الوعي إلى المستشفى دون موافقته. ما حكم ذلك وفق المادة السابعة؟", ["جائز لأنه ضروري لحماية مصلحة حيوية تعذرت معها الموافقة", "غير جائز لغياب الموافقة الصريحة", "جائز فقط إذا كان بين المسعف والمريض عقد"], "Pengecualian ما لم تكن… لحماية مصلحة حيوية له إذا تعذر الحصول على موافقته berlaku: pasien pingsan tidak bisa memberi persetujuan, dan nyawanya kepentingan vital."],
    ["سحب مشترك موافقته اليوم. ما أثر ذلك على معالجة بياناته في الشهر الماضي؟", ["تبقى مشروعة", "تصبح غير مشروعة بأثر رجعي", "يجب تعويضه عنها"], "Pasal 8: دون أن يؤثر ذلك في مشروعية المعالجة التي تمت قبل السحب. Penarikan persetujuan tidak berlaku surut."],
    ["ما الذي تقرره المادة الثانية عشرة؟", ["حظرا عاما على معالجة فئات حساسة من البيانات مع استثناءات ينص عليها القانون", "حظرا مطلقا لا استثناء فيه", "إباحة معالجة هذه البيانات بموافقة صاحبها وحدها"], "Pola تحظر… إلا في الحالات التي ينص عليها القانون صراحة: larangan umum dengan pengecualian yang ditetapkan undang-undang. Pasal ini tidak menyebut persetujuan pemilik data sebagai pengecualian."],
  ]),
  ...read(R_LAW, 2, J_PASSIVE, [
    ["ما الأثر الذي ينسبه الكاتب إلى صيغة «قتلوا في مواجهات»؟", ["إخفاء المسؤول عن الفعل دون قول ما هو كاذب", "تضخيم عدد الضحايا", "اتهام المتظاهرين صراحة"], "يرفعان المسؤولية عن الفاعل دون أن يكذب الخبر في شيء: beritanya tidak bohong, tetapi pelakunya hilang dari kalimat."],
    ["لماذا ذكر الكاتب عبارة «تدهور الأوضاع»؟", ["مثالا آخر على صياغة تخفي الفاعل وتوحي بأن الحدث وقع من تلقاء نفسه", "دليلا على سوء الأحوال الجوية", "مثالا على المبالغة الإعلامية"], "وقس على ذلك… كأن الأوضاع تتدهور بفعل الطقس: penyebutan cuaca adalah ironi, bukan informasi tentang cuaca."],
    ["ما موقف الكاتب من صيغة المبني للمجهول عموما؟", ["لا يعدها تضليلا دائما لكنه يدعو إلى مساءلتها", "يراها تضليلا في كل الأحوال", "يراها أدق الصيغ وأبعدها عن التحيز"], "وليس كل مبني للمجهول تضليلا… غير أن القارئ اليقظ يتعلم أن يسأل. Penulis membedakan pelaku yang memang tidak diketahui dari pelaku yang sengaja disembunyikan."],
  ]),
  ...read(R_LAW, 3, J_RULING, [
    ["علام اعترض الطاعن؟", ["على عد رسائل المحادثة كتابة كافية لانعقاد العقد", "على تقرير الخبير بشأن رقم الهاتف", "على اشتراط الكتابة في هذا النوع من العقود"], "ينعى على الحكم المطعون فيه أنه عد الرسائل… دليلا على انعقاد العقد، مع أن القانون يشترط الكتابة. Ia justru bersandar pada syarat tertulis itu, dan tidak menyangkal pesan berasal darinya."],
    ["كيف فسرت المحكمة شرط الكتابة؟", ["بأنه يتحقق بأي وسيلة تثبت التعبير عن الإرادة وتمكن من التحقق من نسبته", "بأنه يقتصر على الورق الموقع باليد", "بأنه شرط شكلي لا أثر له"], "لم يقيدها بوسيلة بعينها، وإنما قصد بها ثبوت التعبير عن الإرادة على نحو يمكن الرجوع إليه والتحقق من نسبته: penafsiran menurut maksud (teleologis), bukan menghapus syarat itu."],
    ["ما معنى «فإن النعي يكون على غير أساس، ويتعين رفضه»؟", ["أن اعتراض الطاعن مرفوض لأنه لا يقوم على سند صحيح", "أن الحكم المطعون فيه باطل", "أن المحكمة تحتاج إلى خبير آخر"], "النعي adalah keberatan pemohon kasasi terhadap putusan. على غير أساس = tidak berdasar, ويتعين رفضه = wajib ditolak. Jadi putusan sebelumnya tetap berlaku."],
  ]),
];

// ---------- التراكيب: إعراب متقدم ----------

const irab: Question[] = [
  tr(T_IRAB, 1, "كم ______ قرأتَ هذا العامَ؟", ["كتابًا", "كتابٍ", "كتبًا"], "كم istifhamiyyah (bertanya jumlah) diikuti tamyiz mufrad manshub: كم كتابًا؟ Tamyiz majrur atau jamak adalah ciri كم khabariyyah (pernyataan 'betapa banyak')."),
  tr(T_IRAB, 1, "لا ______ علمٍ يُهانُ في هذه الدارِ.", ["طالبَ", "طالبُ", "طالبًا"], "لا nafiyah lil-jins beramal seperti إنَّ. Isimnya di sini mudhaf (طالب علم), jadi mu'rab manshub dengan fathah tanpa tanwin karena idhafah. Bentuk tanwin طالبًا tidak mungkin pada mudhaf."),
  tr(T_IRAB, 1, "حضرتُ المحاضرةَ ______ في العلمِ.", ["رغبةً", "رغبةٍ", "رغبةٌ"], "رغبة adalah mashdar yang menjelaskan sebab perbuatan (maf'ul li-ajlih): aku hadir karena ingin berilmu. Maf'ul li-ajlih nakirah lazim manshub."),
  tr(T_IRAB, 2, "كم ______ قرأتُ في شبابي!", ["كتابٍ", "كتابًا", "كتابٌ"], "Ini كم khabariyyah (seruan 'betapa banyak'), ditandai tanda seru dan fi'il berpelaku aku. Tamyiz-nya majrur, boleh mufrad (كم كتابٍ) atau jamak (كم كتبٍ)."),
  tr(T_IRAB, 2, "إنْ ______ لقيتَه فأبلغْه سلامي.", ["أخاكَ", "أخوكَ", "أخيكَ"], "Isytighal: أداة الشرط إنْ khusus masuk pada fi'il, jadi isim setelahnya wajib manshub oleh fi'il yang dibuang dan ditafsirkan لقيتَه. أخ termasuk al-asma' al-khamsah, manshub dengan alif: أخاكَ."),
  tr(T_IRAB, 2, "أعجبني فهمُ ______ الدرسَ.", ["الطالبِ", "الطالبُ", "الطالبَ"], "Mashdar فهم beramal seperti fi'il-nya: ia di-idhafah-kan kepada pelakunya (الطالبِ, majrur secara lafal, marfu' secara kedudukan sebagai fa'il), lalu الدرسَ menjadi maf'ul bih yang manshub."),
  tr(T_IRAB, 3, "ما كانَ الصديقُ ______ صديقَه في الشدّةِ.", ["ليخذلَ", "ليخذلُ", "ليخذلْ"], "Lam al-juhud (didahului كان yang dinafikan) menashabkan mudhari' dengan أنْ yang tersembunyi wajib: ما كانَ… ليخذلَ. Polanya sama dengan وما كانَ اللهُ ليُضيعَ إيمانَكم."),
  tr(T_IRAB, 3, "للهِ درُّه ______!", ["فارسًا", "فارسٌ", "فارسٍ"], "للهِ درُّه adalah ungkapan takjub. Kata sesudahnya menjelaskan segi yang dikagumi (tamyiz nisbah) dan manshub: betapa hebatnya ia sebagai penunggang kuda."),
  tr(T_IRAB, 3, "رأيتُ الطالبينِ ______.", ["كليهما", "كلاهما", "كلا"], "كلا yang diidhafahkan ke dhamir di-i'rab seperti mutsanna: marfu' dengan alif (كلاهما), manshub dan majrur dengan ya' (كليهما). Di sini ia taukid untuk الطالبينِ yang manshub, jadi كليهما. Bila diidhafahkan ke isim zhahir (كلا الطالبينِ), alifnya tetap dan i'rab-nya muqaddar."),
];

// ---------- التراكيب: الأساليب ----------

const styles: Question[] = [
  tr(T_STYLE, 1, "______ والكذبَ، فإنّه يهدي إلى الفجورِ.", ["إيّاكَ", "أنتَ", "إليكَ"], "Ini tahdzir (peringatan) dengan إيّا + dhamir orang kedua, lalu yang diperingatkan di-'athaf-kan dengan waw: إيّاكَ والكذبَ. Keduanya manshub oleh fi'il yang dibuang (احذرْ)."),
  tr(T_STYLE, 1, "نحنُ ______ لا نخذلُ الضيفَ.", ["العربَ", "العربُ", "العربِ"], "Ini ikhtishash: isim setelah dhamir mutakallim yang menjelaskan siapa yang dimaksud, manshub oleh fi'il yang dibuang (أخصُّ). Bila dibaca marfu', العربُ menjadi khabar dan maknanya berubah, padahal khabar-nya adalah لا نخذلُ."),
  tr(T_STYLE, 1, "______ الصدقَ يا بنيَّ، فإنّه منجاةٌ.", ["الصدقَ", "الصدقُ", "الصدقِ"], "Ini ighra' (dorongan) dengan mengulang isim: الصدقَ الصدقَ. Keduanya manshub oleh fi'il yang wajib dibuang (الزمْ); kata pertama maf'ul bih dan kata kedua taukid lafzhi."),
  tr(T_STYLE, 2, "إنْ تجتهدْ ______ حليفُكَ.", ["فالنجاحُ", "النجاحُ", "فالنجاحَ"], "Jawab syarat yang berupa jumlah ismiyyah wajib diberi fa' agar terhubung dengan syaratnya: فالنجاحُ حليفُكَ. النجاحُ adalah mubtada' marfu'; tanpa fa' kalimatnya tidak sah dalam prosa."),
  tr(T_STYLE, 2, "واللهِ ______ الحقَّ غدًا أمامَ الجميعِ.", ["لأقولَنَّ", "أقولُ", "قلتُ"], "Jawab qasam berupa mudhari' positif yang bermakna akan datang (غدًا) wajib memakai lam dan nun taukid: لأقولَنَّ. Madhi positif sebagai jawab qasam butuh لقد, dan maknanya juga bertentangan dengan غدًا."),
  tr(T_STYLE, 2, "حبّذا الوفاءُ ______.", ["خُلُقًا", "خُلُقٌ", "خُلُقٍ"], "حبّذا adalah fi'il pujian (حبَّ + ذا sebagai fa'il), الوفاءُ makhshush bil-madh yang marfu', dan kata sesudahnya tamyiz yang manshub: حبّذا الوفاءُ خُلُقًا."),
  tr(T_STYLE, 3, "أحسِنْ ______! (تعجّبًا من حسن الصدق)", ["بالصدقِ", "الصدقَ", "للصدقِ"], "Pola ta'ajjub kedua adalah أفعِلْ بـ: أحسِنْ بالصدقِ! (alangkah indahnya kejujuran). Bentuknya seperti fi'il amr, tetapi maknanya takjub, dan yang dikagumi didahului ba' za'idah. أحسِنِ الصدقَ akan bermakna perintah biasa."),
  tr(T_STYLE, 3, "حضرَ الأعضاءُ ما عدا ______.", ["عضوًا", "عضوٍ", "عضوٌ"], "Bila عدا (juga خلا) didahului ما mashdariyyah, ia pasti fi'il, sehingga mustatsna wajib manshub sebagai maf'ul bih: ما عدا عضوًا. Tanpa ما, boleh manshub (fi'il) atau majrur (huruf jar)."),
  tr(T_STYLE, 3, "استغاثَتِ المرأةُ بالخليفةِ فصاحتْ: «وا______!»", ["معتصماه", "معتصمُ", "معتصمًا"], "Ini gaya nudbah: memanggil dengan pilu memakai وا, nama yang dipanggil, alif nudbah, dan ha' saktah ketika berhenti: وامعتصماه. Ungkapan ini terkenal dalam riwayat sejarah tentang khalifah al-Mu'tashim."),
];

// ---------- التراكيب: الصرف والدلالة ----------

const sarf: Question[] = [
  tr(T_SARF, 1, "______ الباحثُ أنّ النظريةَ صحيحةٌ، ثم تبيّنَ له خطؤها.", ["ظنَّ", "علمَ", "أيقنَ"], "Kelanjutannya ثم تبيّنَ له خطؤها menunjukkan anggapan yang belum pasti, jadi ظنَّ (mengira). علمَ dan أيقنَ menyatakan pengetahuan yang pasti, dan pengetahuan pasti tidak bisa ternyata keliru."),
  tr(T_SARF, 1, "______ الفريقانِ الآراءَ قبلَ التصويتِ.", ["تبادلَ", "بادلَ", "استبدلَ"], "Pola تفاعل menyatakan perbuatan timbal balik antara dua pihak yang sama-sama menjadi fa'il: تبادلَ الفريقانِ الآراءَ. بادلَ (فاعل) butuh pihak kedua sebagai maf'ul, dan استبدلَ berarti mengganti."),
  tr(T_SARF, 1, "______ المتحدثُ أنّ الأزمةَ انتهتْ، والواقعُ يكذّبُه.", ["زعمَ", "أثبتَ", "برهنَ"], "زعمَ dipakai untuk klaim yang diragukan atau dianggap tidak benar oleh penutur, cocok dengan والواقعُ يكذّبُه. أثبتَ dan برهنَ menyatakan bukti yang sah, sehingga bertentangan dengan kenyataan yang membantahnya."),
  tr(T_SARF, 2, "حفظَ الطالبُ عشرةَ ______ من قصيدةِ المتنبي.", ["أبياتٍ", "بيوتٍ", "بيّاتٍ"], "بيت punya dua jamak dengan makna berbeda: أبيات untuk bait syair, بيوت untuk rumah. Karena konteksnya qasidah, yang tepat عشرةَ أبياتٍ (بيت mudzakkar, jadi bilangannya memakai ta')."),
  tr(T_SARF, 2, "أضربَ ______ المصنعِ عن العملِ.", ["عمّالُ", "عواملُ", "عملاءُ"], "عامل berjamak عمّال untuk manusia (buruh) dan عوامل untuk faktor atau 'amil nahwu. عملاء adalah jamak عميل (klien atau agen). Yang mogok kerja tentu buruh: عمّالُ المصنعِ."),
  tr(T_SARF, 2, "في جملة «هذا هو المُختارُ من بين المرشحين»، ما نوع كلمة «المختار»؟", ["اسم مفعول", "اسم فاعل", "صيغة مبالغة"], "Pada fi'il ajwaf berpola افتعل (اختار), isim fa'il dan isim maf'ul sama bentuknya: مُختار (asalnya مُختيِر dan مُختيَر). Konteks من بين المرشحين (orang yang dipilih di antara para calon) menunjukkan isim maf'ul."),
  tr(T_SARF, 3, "مشى ______ المتكبّرِ.", ["مِشيةَ", "مَشيةَ", "مَشيًا"], "Untuk menyatakan cara atau keadaan perbuatan dipakai isim al-hai'ah berpola فِعْلة (dengan kasrah): مشى مِشيةَ المتكبّرِ (berjalan dengan gaya orang sombong). Pola فَعْلة (dengan fathah) adalah isim marrah yang menyatakan perbuatan sekali."),
  tr(T_SARF, 3, "في جملة «كانت هذه الفكرةُ مُنطلَقَ بحثِه»، ما نوع كلمة «مُنطلَق»؟", ["اسم مكان مجازي على وزن اسم المفعول من «انطلق»", "اسم مفعول بمعنى الشيء الذي أطلقه الباحث", "اسم فاعل من «انطلق»"], "Dari fi'il mazid, isim makan, isim zaman, dan mashdar mimi berbentuk seperti isim maf'ul. انطلق adalah fi'il lazim, sehingga tidak punya isim maf'ul tanpa huruf jar; di sini مُنطلَق berarti titik tolak (tempat berangkat secara kiasan). Isim fa'il-nya مُنطلِق dengan kasrah."),
  tr(T_SARF, 3, "كلمة «الجَوْن» من الأضداد في العربية. ما معنى ذلك؟", ["أنها تطلق على معنيين متضادين، كالأسود والأبيض", "أنها لا تجمع ولا تثنى", "أنها تستعمل للمذكر والمؤنث بلفظ واحد"], "Al-adhdad adalah kata yang satu lafalnya memiliki dua makna yang berlawanan. الجَوْن dipakai untuk hitam dan juga putih; konteks yang menentukan maknanya. Contoh lain: القُرء (haid dan suci)."),
];

// ---------- التراكيب: البلاغة ----------

const balagha: Question[] = [
  tr(T_BAL, 1, "ما المحسن البديعي في قول الشاعر: «أبياتُ شعرِكَ كالقصو ... رِ ولا قصورَ بها يعوقُ»؟", ["جناس تام", "طباق", "مقابلة"], "القصور pertama adalah jamak قصر (istana) dan القصور kedua berarti kekurangan. Lafalnya sama persis dalam huruf, harakat, jumlah, dan urutan, tetapi maknanya berbeda: jinas tamm."),
  tr(T_BAL, 1, "قال الأب لابنه الكسول الذي رسب في الامتحان: «أنت لا تحتاج إلى المذاكرة، فأنت عبقري!». ما الغرض من هذا الكلام؟", ["التهكم", "المدح الحقيقي", "النصح المباشر"], "Konteks (anak malas yang gagal) menunjukkan bahwa pujian itu tidak dimaksudkan secara harfiah. Kalimat berita yang keluar dari makna aslinya untuk mengejek disebut tahakkum."),
  tr(T_BAL, 1, "يقال لمن يسيء إلى الناس ثم ينتظر منهم الخير: «إنك لا تجني من الشوك العنب». ما نوع الصورة البيانية؟", ["استعارة تمثيلية", "تشبيه بليغ", "كناية عن صفة"], "Seluruh susunan (memetik anggur dari duri) dipinjam untuk keadaan yang serupa (berbuat buruk lalu mengharap kebaikan), tanpa menyebut musyabbah. Isti'arah yang berupa susunan utuh dan biasa menjadi peribahasa disebut isti'arah tamtsiliyyah."),
  tr(T_BAL, 2, "ما نوع الكناية في قولهم: «المجدُ بين ثوبيه، والكرمُ ملءُ بُرديه»؟", ["كناية عن نسبة", "كناية عن موصوف", "كناية عن صفة"], "Sifat kemuliaan dan kedermawanan disebut terang-terangan (المجد، الكرم), tetapi alih-alih menisbatkannya langsung kepada orangnya, ia dinisbatkan kepada sesuatu yang melekat padanya (pakaiannya). Itulah kinayah 'an nisbah."),
  tr(T_BAL, 2, "في جملة «بنى الأميرُ المدينةَ»، ما نوع المجاز في إسناد البناء إلى الأمير؟", ["مجاز عقلي علاقته السببية", "مجاز مرسل علاقته المحلية", "استعارة تصريحية"], "Yang membangun sebenarnya para pekerja; pembangunan disandarkan kepada amir karena ia penyebab dan yang memerintahkannya. Majaz dalam penyandaran (isnad), bukan pada kata, disebut majaz 'aqli, di sini dengan hubungan sababiyyah."),
  tr(T_BAL, 2, "ما نوع الإيجاز في قوله تعالى: ﴿ولكم في القصاصِ حياةٌ﴾؟", ["إيجاز قصر", "إيجاز حذف", "إطناب"], "Lafal yang sedikit memuat makna yang luas tanpa ada bagian yang dibuang: qishash mencegah pembunuhan sehingga menjaga banyak nyawa. Itulah ijaz qashr. Ijaz hadzf terjadi bila ada kata atau kalimat yang dibuang."),
  tr(T_BAL, 3, "لماذا فصلت جملة ﴿إنْ هو إلا وحيٌ يوحى﴾ عن جملة ﴿وما ينطقُ عن الهوى﴾ فلم تعطف بالواو؟", ["لكمال الاتصال، لأن الثانية مؤكدة ومقررة لمعنى الأولى", "لكمال الانقطاع، لاختلافهما خبرا وإنشاء", "لشبه كمال الاتصال، لأن الثانية جواب عن سؤال مقدر"], "Kalimat kedua menegaskan dan menguatkan makna kalimat pertama, sehingga keduanya menyatu seperti satu kalimat dan tidak membutuhkan waw. Itu kamal al-ittishal. Keduanya sama-sama kalimat berita, jadi bukan kamal al-inqitha'."),
  tr(T_BAL, 3, "ما المحسن البديعي في كلمة «جرحتم» في قوله تعالى: ﴿ويعلمُ ما جرحتُم بالنهارِ﴾؟", ["تورية", "طباق", "سجع"], "جرح punya makna dekat yang langsung terlintas (melukai tubuh) dan makna jauh yang dimaksud (melakukan dosa). Menyebut kata dengan dua makna lalu memaksudkan makna jauhnya adalah tauriyah. Thibaq memang ada pada pasangan الليل dan النهار di ayat lengkapnya, tetapi bukan pada kata جرحتم."),
  tr(T_BAL, 3, "ما نوع القصر في جملة «إنما المتنبي شاعرٌ»؟", ["قصر موصوف على صفة", "قصر صفة على موصوف", "ليس فيها قصر"], "Dengan إنما, maqshur 'alaih adalah kata yang diakhirkan (شاعرٌ). Al-Mutanabbi (yang disifati) dibatasi pada satu sifat, penyair, bukan yang lain: qashr maushuf 'ala shifah. Bila dibalik (إنما الشاعرُ المتنبي), sifat penyair dibatasi pada al-Mutanabbi saja."),
];

// ---------- كتابي: نص سردي ----------

const stories: Question[] = [
  story(
    1,
    "الصورة الأولى: بائع كتب مسن يعلق على واجهة مكتبته القديمة لافتة «للبيع»، والمطر يتساقط. الصورة الثانية: المكتبة نفسها بعد أشهر، مزدحمة بالشباب، وعلى الواجهة لافتة جديدة «مكتبة الحي: يديرها أهل الحي»، والبائع المسن يجلس في الداخل ويحكي لهم شيئا.\nاكتب قصة تربط بين الصورتين (تمرين: 80–120 كلمة).",
    "Titik balik yang meyakinkan: siapa yang bertindak, mengapa, dan apa yang berubah dalam diri tokoh utama.",
    "علق العم سعيد لافتة «للبيع» على واجهة مكتبته في صباح ممطر، ثم وقف تحت المظلة يتأملها كمن يقرأ نعيه. أربعون عاما قضاها بين هذه الرفوف، يعرف أين يقبع كل كتاب كما يعرف المرء مواضع الأثاث في بيت أهله. وما إن انتشر الخبر في الحي حتى توافد عليه زبائنه القدامى، وقد صار بعضهم آباء وأمهات، وعرضوا عليه أن يشتروا المكتبة معا ويديروها بالتناوب، على أن يبقى هو روحها. تردد أياما، ثم أنزل اللافتة. واليوم يجلس في ركنه المعتاد، يحكي للشباب عن كتب لم يقرؤوها بعد، ويحرص على أن يبيعهم الكتاب الذي يحتاجونه، لا الذي جاؤوا يطلبونه.",
  ),
  story(
    1,
    "الصورة الأولى: عالمة آثار شابة تنحني في موقع حفريات صحراوي، وفي يدها فرشاة صغيرة تزيل الرمل عن لوح طيني عليه كتابة. الصورة الثانية: القاعة الكبرى لمتحف، والجمهور يحيط باللوح المعروض في خزانة زجاجية، والعالمة تقف بعيدا تراقب وجوه الزوار.\nاكتب قصة تربط بين الصورتين (تمرين: 80–120 كلمة).",
    "Perasaan tokoh digambarkan secara tidak langsung, lewat tindakan dan detail, bukan dengan menyebut perasaannya saja.",
    "ظلت ليلى ثلاثة مواسم تنبش رمال الموقع دون أن تجد شيئا يستحق الذكر، حتى كادت تصدق زملاءها الذين نصحوها بأن تبحث عن موقع أكثر وعدا. وفي ظهيرة لاهبة، بينما كانت تزيل الرمل عن حجر لا يلفت النظر، إذا بفرشاتها تكشف عن خطوط دقيقة منتظمة. حبست أنفاسها لحظة، ثم واصلت العمل ببطء من يخشى أن يوقظ نائما. كان لوحا طينيا يحمل رسالة كتبها تاجر قبل آلاف السنين إلى أخيه، يعاتبه فيها على تأخر القافلة. وحين عرض اللوح في المتحف، لم تقف ليلى بجانبه، بل وقفت بعيدا تراقب الزوار وهم يبتسمون؛ فقد أدركت أن الناس لم يتغيروا كثيرا.",
  ),
  story(
    2,
    "الصورة الأولى: قاعة محكمة، ومحامية شابة تقف أمام القاضي وهي تحمل ملفا سميكا، ووراءها رجل مسن يبدو عليه القلق. الصورة الثانية: المحامية نفسها تجلس على درج المحكمة ليلا، والرجل المسن يقدم لها كوبا من الشاي، وكلاهما يبتسم.\nاكتب قصة تربط بين الصورتين بضمير المتكلم (تمرين: 80–120 كلمة).",
    "Struktur yang menahan informasi hingga akhir (ketegangan), tanpa membingungkan pembaca.",
    "لم تكن أمامي سوى حجة واحدة، وكنت أعرف أنها لا تكفي. فالعم منصور، الذي قضى أربعين عاما يزرع أرضا ورثها عن أبيه، لم يكن يملك ورقة تثبت ملكيته، في حين جاء خصمه بعقد مختوم وثلاثة شهود. وقفت أمام القاضي أقلب ملفا سميكا لا يحوي في الحقيقة إلا صور أشجار الزيتون، وأحسست بنظرات العم منصور تثقل ظهري. ثم خطر لي ما لم يخطر لي من قبل: طلبت من المحكمة أن تستعين بخبير يقدر عمر الأشجار. وحين عاد الخبير بتقريره، كانت أصغر أشجار البستان أقدم من العقد المختوم بعشرين عاما. وفي تلك الليلة جلسنا على درج المحكمة، وناولني العم منصور كوب شاي، وقال إن الزيتون لا يكذب.",
  ),
  story(
    2,
    "الصورة الأولى: مترجم في غرفة مكتظة بالقواميس يحدق في جملة واحدة على الشاشة، والساعة تشير إلى الثالثة فجرا. الصورة الثانية: الكاتب الأجنبي الذي ترجم له يصافحه في حفل توقيع ويهمس في أذنه بشيء.\nاكتب قصة تربط بين الصورتين (تمرين: 80–120 كلمة).",
    "Mengubah tema abstrak (sulitnya menerjemahkan) menjadi adegan konkret yang bisa dibayangkan pembaca.",
    "في الثالثة فجرا كان مراد قد أمضى ست ساعات أمام جملة واحدة. لم تكن الجملة صعبة في ذاتها، فكل كلماتها في القاموس، لكنها كانت تقول شيئين في آن: تحية وداع، واعتذارا لم يجرؤ صاحبه على التصريح به. وكل ترجمة جربها كانت تنقذ أحد المعنيين وتغرق الآخر. وفي النهاية كتب جملة تبدو عادية، وتركها دون نقطة في آخرها، كأن الكلام لم ينته بعد. وبعد عام، في حفل توقيع الترجمة، صافحه الكاتب طويلا، ثم مال إليه وهمس: «لقد لاحظت النقطة الغائبة. هذا بالضبط ما أردت أن أقوله ولم أستطع». ومنذ ذلك اليوم صار مراد يؤمن بأن أصعب ما في الترجمة هو ما لا يكتب.",
  ),
  story(
    3,
    "الصورة: مقعد خشبي فارغ في حديقة عامة في الخريف، وعليه وردة حمراء وكتاب مفتوح مقلوب على وجهه.\nاكتب قصة تفسر هذا المشهد: ما الذي حدث قبله، ولمن الكتاب والوردة، وما الذي سيحدث بعده (تمرين: 80–120 كلمة).",
    "Dari satu gambar, cerita tetap punya latar belakang (kilas balik), adegan, dan kelanjutan; detail kecil (buku, mawar) menjadi kunci makna.",
    "منذ أربعين خريفا وهي تجلس على هذا المقعد كل يوم أحد، في الساعة نفسها، ومعها كتاب ووردة. كان الحارس يظنها تنتظر أحدا لا يأتي، ثم صار يظنها مجنونة، ثم كف عن الظن واكتفى بأن يحييها. لم يكن يعرف أن رجلا جلس هنا ذات خريف، وأعارها هذا الكتاب على أن تعيده إليه يوم الأحد التالي، ثم سافر في الأسبوع نفسه ولم يعد. وفي هذا الأحد لم تأت. وجد الحارس المقعد خاليا، والوردة عليه، والكتاب مقلوبا على صفحته الأخيرة، كأن صاحبته أنهت القراءة أخيرا. أخذ الكتاب ليحفظه عنده، فإذا على صفحته الأولى إهداء بخط باهت: «إلى من سيعيده».",
  ),
];

// ---------- كتابي: رد على رسالة ----------

const replies: Question[] = [
  reply(
    1,
    "من: رئيسة اللجنة المنظمة لملتقى الرواية العربية\nإلى: الكاتب\nيسرنا أن ندعوكم إلى إلقاء المحاضرة الافتتاحية لملتقانا السنوي في الثاني عشر من الشهر القادم، في موضوع «الرواية والتاريخ: حدود التخييل». وتتحمل اللجنة تكاليف السفر والإقامة. نرجو التكرم بتأكيد مشاركتكم في أقرب وقت.",
    "أنت مرتبط في ذلك اليوم بالتزام سابق لا يمكن إلغاؤه. اكتب ردا رسميا (تمرين: 130–200 كلمة) تعتذر فيه بلباقة، وتبدي اهتمامك بالموضوع بملاحظة فكرية موجزة، وتقترح بديلين عمليين.",
    [
      "Permintaan maaf yang anggun tanpa berlebihan, dengan alasan yang cukup jelas tetapi tidak terlalu rinci.",
      "Satu gagasan substantif tentang tema (sejarah dan fiksi) yang menunjukkan minat yang tulus.",
      "Dua alternatif konkret dengan pola إما… وإما….",
      "Register formal yang luwes: يؤسفني، لا أخفيكم، ولعل في… ما يعوض….",
    ],
    "حضرة رئيسة اللجنة المنظمة المحترمة،\nتحية طيبة وبعد،\nفقد سرتني دعوتكم الكريمة إلى إلقاء المحاضرة الافتتاحية للملتقى، وشرفني أن يقع اختياركم علي لموضوع طالما شغلني في كتابتي. غير أنه يؤسفني أن أعتذر عن الحضور، إذ يرتبط ذلك اليوم بالتزام أكاديمي سابق تعهدت به منذ أشهر، ولا أملك أن أخلفه.\nولا أخفيكم أن موضوع «الرواية والتاريخ: حدود التخييل» من أخصب ما يمكن أن يطرح اليوم؛ فالسؤال في نظري ليس هل يحق للروائي أن يتخيل ما سكت عنه المؤرخ، بل هل يحق له أن يناقض ما أثبته. وبين هذين الحدين تقع أكثر الروايات التاريخية إثارة للجدل.\nولعل في أحد البديلين الآتيين ما يعوض غيابي: فإما أن أسجل محاضرة مصورة تعرض في الافتتاح، وأشارك بعدها في نقاش مباشر عبر الإنترنت، وإما أن أرشح لكم زميلي الدكتور عادل الحسيني، وهو من أعمق من كتبوا في هذا الباب.\nوتفضلوا بقبول فائق الاحترام والتقدير،\nوليد منصور",
  ),
  reply(
    2,
    "حضرة الروائي،\nقرأت روايتك الأخيرة عن ثورة العشرينيات، فهالني ما فيها من تشويه للتاريخ: فقد جعلت أحد قادة الثورة رجلا مترددا يخاف الموت، وهو الذي تشهد كل الوثائق بشجاعته. أليس في ذلك إساءة إلى ذاكرة أمة بأكملها؟\nقارئ غاضب",
    "اكتب ردا على هذا القارئ (تمرين: 130–200 كلمة): احترم غضبه، وبين الفرق بين الرواية والتاريخ، ودافع عن اختيارك الفني دون أن تستخف بحرصه على الذاكرة.",
    [
      "Menghormati kemarahan pembaca dan mengakui niat baiknya sebelum membela diri.",
      "Membedakan tugas sejarawan dan novelis dengan rumusan yang tajam (المؤرخ يسأل… أما الروائي فيسأل…).",
      "Menunjukkan bahwa pilihan artistikmu tidak menyangkal fakta, lalu menjelaskan maksudnya.",
      "Penutup yang membuka dialog, bukan menutupnya.",
    ],
    "أيها القارئ العزيز،\nأشكرك على رسالتك، فالغضب الذي يدفع قارئا إلى الكتابة لمؤلف دليل على أن الرواية مسته، وهذا أثمن ما يتمناه كاتب. وأفهم حرصك على ذاكرة رجال ضحوا بحياتهم، فهو حرص أشاركك إياه.\nغير أنني أستأذنك في توضيح أمرين. أولهما أن الرواية لا تزعم أنها وثيقة؛ فالمؤرخ يسأل ماذا فعل هؤلاء الرجال، أما الروائي فيسأل كيف عاشوا ما فعلوه. والوثائق تشهد بشجاعة القائد، ولم أنكرها، فهو في روايتي يمضي إلى المعركة ويموت فيها كما مات في الواقع. لكنني تساءلت: هل الشجاعة غياب الخوف، أم أن يخاف المرء ويمضي رغم خوفه؟ لقد أردت أن أنزله من التمثال إلى الأرض، لا لأنتقص منه، بل لأجعل تضحيته أقرب إلينا وأعظم في أعيننا.\nوثانيهما أن الأمم لا تحفظ ذاكرتها بالتماثيل وحدها، بل بقدرتها على أن ترى أبطالها بشرا. فإن رأيت مع ذلك أنني أخطأت، فيسعدني أن نتحاور في ذلك في أي ندوة تشاء.\nمع خالص التقدير،\nالمؤلف",
  ),
  reply(
    2,
    "وزارة الثقافة\nاستشارة عامة حول مشروع قانون حماية اللغة العربية\nتنص المادة الرابعة من المشروع على أن «تكتب اللافتات التجارية والإعلانات في الأماكن العامة باللغة العربية وحدها، تحت طائلة الغرامة». وتدعو الوزارة الهيئات المهنية إلى إبداء ملاحظاتها كتابيا قبل نهاية الشهر.",
    "اكتب باسم جمعية المترجمين ردا رسميا إلى الوزير (تمرين: 130–200 كلمة) تؤيد فيه غاية المشروع، وتبين ما في كلمة «وحدها» من إشكالات عملية، وتقترح صياغة بديلة للمادة.",
    [
      "Berbicara atas nama lembaga secara konsisten (تتقدم الجمعية، ترى الجمعية، نقترح).",
      "Dukungan atas tujuan dinyatakan sebelum keberatan, agar keberatan tidak terbaca sebagai penolakan.",
      "Masalah praktis yang konkret (keselamatan, merek dagang terdaftar, citra kebijakan).",
      "Rumusan pasal alternatif yang siap pakai, dikutip dengan tanda «».",
    ],
    "معالي وزير الثقافة المحترم،\nتحية طيبة وبعد،\nفتتقدم جمعية المترجمين بالشكر إلى الوزارة على إشراك الهيئات المهنية في هذه الاستشارة، وتعلن تأييدها التام لغاية المشروع، وهي أن تستعيد العربية مكانتها في الفضاء العام بعد أن زاحمتها اللغات الأجنبية حتى في الأحياء الشعبية.\nغير أن الجمعية ترى أن كلمة «وحدها» في المادة الرابعة تتجاوز هذه الغاية إلى نتائج لا نظنها مقصودة. فهي تحرم السائح والمقيم الأجنبي من معلومات قد تتعلق بسلامته، كاللافتات في الصيدليات ومحطات النقل، وتضع الأسماء التجارية العالمية المسجلة في وضع قانوني ملتبس، فضلا عن أنها قد تفهم على أنها موقف من اللغات الأخرى لا انتصار للعربية.\nلذلك نقترح أن تصاغ المادة على النحو الآتي: «تكتب اللافتات التجارية والإعلانات في الأماكن العامة باللغة العربية، ويجوز أن تصحبها ترجمة إلى لغة أخرى، على أن يكون النص العربي أبرز موقعا وأكبر حجما». وبهذا تتحقق الغاية دون أن يغلق باب التواصل.\nوتفضلوا بقبول فائق الاحترام،\nعن الجمعية، رئيستها د. هدى سالم",
  ),
  reply(
    3,
    "تقرير المحكم (مقتطف)\nيقدم البحث قراءة طريفة لمفهوم «الغربة» في شعر المهجر، لكنه يعاني من ثلاثة عيوب: فهو يقتصر على ثلاثة شعراء لا يمثلون المهجر كله، ويهمل الدراسات الإنجليزية الحديثة في الموضوع، ويستعمل مصطلحي «الحنين» و«الغربة» كأنهما مترادفان. لذلك أوصي بإعادة البحث إلى صاحبه لإجراء تعديلات جوهرية.",
    "اكتب ردا رسميا إلى رئيس تحرير المجلة (تمرين: 130–200 كلمة) تشكر فيه المحكم، وتقبل ما تراه صوابا من ملاحظاته مع بيان ما ستعدله، وتناقش بالحجة ملاحظة واحدة لا تتفق معها.",
    [
      "Nada akademik yang hormat tanpa defensif (أشكر المحكم الكريم… وأتقدم إليكم بخطة التعديل).",
      "Rencana revisi yang konkret untuk setiap kritik yang diterima, termasuk definisi istilah yang tepat.",
      "Bantahan atas satu kritik dengan alasan metodologis (studi kasus vs survei), lalu konsesi kecil (ومع ذلك سأوضح…).",
      "Susunan yang rapi: أما… فـ…، وأما… فـ…، غير أنني….",
    ],
    "حضرة رئيس تحرير المجلة المحترم،\nتحية طيبة وبعد،\nفأشكر المحكم الكريم على قراءته المتأنية، وعلى وصفه قراءتي بالطريفة، وأتقدم إليكم بخطة التعديل الآتية.\nأما ملاحظته على الخلط بين «الحنين» و«الغربة» فهي في محلها، وسأضيف إلى المقدمة مبحثا يحدد المصطلحين: فالحنين نزوع إلى مكان أو زمن مفقود، والغربة إحساس بالانفصال قد يعتري المرء حتى في وطنه، وهذا التمييز سيجعل التحليل أدق. وأما الدراسات الإنجليزية الحديثة، فأقر بأنني قصرت في الرجوع إليها، وسأناقش أهمها في الفصل الأول.\nغير أنني أستأذن في مخالفة الملاحظة الأولى. فالبحث لا يدعي تمثيل شعر المهجر كله، بل ينص في عنوانه ومقدمته على أنه دراسة حالة لثلاثة شعراء اختيروا لأنهم يمثلون ثلاث مراحل من تجربة الهجرة: الرحيل، والاستقرار، والعودة المتخيلة. وتوسيع العينة كان سيحول البحث إلى مسح عام يفقد عمق التحليل. ومع ذلك سأوضح معايير الاختيار في المقدمة بصورة أصرح، تجنبا لأي لبس.\nوتفضلوا بقبول فائق الاحترام،\nد. ريم العلي",
  ),
  reply(
    3,
    "قرار بلدي\nتقرر تغيير اسم «شارع الوراقين» في المدينة القديمة إلى «شارع النخبة للاتصالات»، تقديرا لمساهمة الشركة في تمويل مشروع ترميم الأرصفة والإنارة.",
    "اكتب رسالة رسمية إلى رئيس المجلس البلدي (تمرين: 130–200 كلمة) باسم جمعية أهلية للتراث: اعترف بفضل الشركة، وبين بلغة رصينة ما يعنيه الاسم القديم، وحذر من عواقب هذا النوع من القرارات، واقترح طريقة أخرى لتكريم الشركة.",
    [
      "Mengakui jasa perusahaan secara tulus (تثمن الجمعية…) sebelum memohon peninjauan ulang (تلتمس منكم).",
      "Makna nama lama dijelaskan dengan bahasa yang hidup, bukan sekadar 'ini bersejarah'.",
      "Satu argumen tentang preseden yang berbahaya.",
      "Dua usulan penghargaan alternatif, ditutup dengan kalimat yang seimbang (نحفظ للشركة حقها، وللشارع ذاكرته).",
    ],
    "حضرة رئيس المجلس البلدي المحترم،\nتحية طيبة وبعد،\nفإن جمعية أصدقاء المدينة القديمة تثمن ما قدمته شركة النخبة للاتصالات من دعم لترميم الأرصفة والإنارة، وترى في ذلك نموذجا لما ينبغي أن تكون عليه الشراكة بين القطاع الخاص والمدينة. غير أنها تلتمس منكم إعادة النظر في قرار تغيير اسم «شارع الوراقين».\nفهذا الاسم ليس لافتة على جدار، بل شاهد على قرون كانت فيها دكاكين النساخ والوراقين تملأ الشارع، يقصدها العلماء والطلاب من كل مكان. والأسماء القديمة ذاكرة مكتوبة على الأرض، إذا محيت لم يبق لأبنائنا ما يسألون عنه. ثم إن ربط شارع تاريخي باسم علامة تجارية قد يفتح بابا يصعب إغلاقه، فتصير أسماء المدينة معروضة لمن يدفع أكثر.\nولذلك نقترح أن يكرم إسهام الشركة بلوحة تذكارية أنيقة في مدخل الشارع تذكر ما قدمته للمدينة، أو بأن يطلق اسمها على الساحة الجديدة التي يجري إنشاؤها في الحي الحديث. وبهذا نحفظ للشركة حقها، وللشارع ذاكرته.\nوتفضلوا بقبول فائق الاحترام،\nعن الجمعية، سامي الدباغ",
  ),
];

// ---------- كتابي: تعليق على رأي ----------

const opinions: Question[] = [
  opinion(
    1,
    "كتب أستاذ في كلية الإعلام: «الحياد الصحفي وهم، فكل خبر ينطوي على اختيار.»",
    "Membedakan netralitas (mustahil) dari integritas metode (bisa diukur), dan menunjukkan bahaya bila keduanya dicampur.",
    "لا يملك المرء إلا أن يقر بنصيب كبير من الصواب في هذا الرأي. فالصحفي يختار، قبل أن يكتب حرفا، أي الأحداث يستحق التغطية وأيها يهمل، ثم يختار من يحاوره، وأي التصريحات يضع في العنوان، وأي الكلمات يصف بها ما جرى: «احتجاجات» أم «أعمال شغب»؟ «جدار فاصل» أم «سياج أمني»؟ وكل اختيار من هذه يحمل، أراد صاحبه أم لم يرد، رؤية للعالم.\nغير أن الاعتراف بأن الحياد المطلق مستحيل لا يعني أن كل الأخبار سواء في انحيازها. فثمة فرق بين صحفي يعرف أن له موقعا فيسعى إلى ضبطه بقواعد مهنية، كالتحقق من الوقائع، وإعطاء الطرف الآخر حق الرد، والفصل بين الخبر والتعليق، وصحفي يتخذ من استحالة الحياد ذريعة ليكتب ما يشاء. والخلط بين الأمرين خطير، لأنه يمنح الدعاية غطاء فلسفيا، فيقول المضلل: ما دام لا أحد محايدا، فلم تحاسبونني وحدي؟\nلذلك أرى أن الأجدى أن نستبدل بمفهوم الحياد مفهوم النزاهة. فالحياد وعد لا يمكن الوفاء به، أما النزاهة فالتزام يمكن قياسه: هل نقل الصحفي الوقائع بدقة؟ هل أفصح عن مصادره؟ هل صحح أخطاءه علنا؟ بهذه الأسئلة يحاسب الصحفي، لا بادعاء لا يصدقه أحد.",
  ),
  opinion(
    1,
    "جاء في مقال صحفي: «على المتاحف الكبرى أن تعيد القطع الأثرية إلى بلدانها الأصلية.»",
    "Menimbang argumen hukum, etika, dan praktis secara terpisah, lalu membalik beban pembuktian (الأصل… والاستثناء…).",
    "يطرح هذا الرأي قضية تتجاوز المتاحف إلى علاقة الشعوب بماضيها وبتاريخ الاستعمار. ويحتج المعارضون لإعادة القطع بحجج لا يستهان بها: فبعضها اقتني بطرق كانت مشروعة في زمنها، وبعض البلدان الأصلية تشهد حروبا لا تضمن فيها سلامة تراثها، ثم إن المتاحف الكبرى تتيح لملايين الزوار من كل الجنسيات أن يروا هذه الكنوز في سياق مقارن لا يتاح في غيرها.\nلكن هذه الحجج، على وجاهة بعضها، تتجاهل جوهر المسألة. فالمشروعية التي يتحدثون عنها كثيرا ما كانت مشروعية المنتصر، يكتب قانونها بنفسه ثم يحتكم إليه. وحجة الحماية، وإن صدقت في حالات بعينها، تتحول إذا عممت إلى وصاية دائمة، كأن الشعوب الأخرى قاصرة أبدا عن رعاية تاريخها. أما حجة الإتاحة للجمهور العالمي، فيمكن قلبها: لم لا يسافر الزائر إلى القاهرة أو بغداد ليرى تراثهما في أرضه؟\nلذلك أرى أن الأصل هو الإعادة، وأن الاستثناء هو الذي يحتاج إلى تبرير، لا العكس. ولا يعني ذلك إفراغ المتاحف بين ليلة وضحاها، بل وضع آلية دولية شفافة تبحث في أصل كل قطعة، وتعيد ما ثبت أنه أخذ قسرا، وتستبدل بملكية ما لا يعاد شراكات عادلة في العرض والبحث والإعارة.",
  ),
  opinion(
    2,
    "كتب أحد المدونين: «الفصحى ستلقى مصير اللاتينية.»",
    "Menguji analogi yang dipakai pendapat itu (bahasa Latin) dan menunjukkan di titik mana analogi itu patah.",
    "يستند هذا الحكم إلى مقارنة تبدو مقنعة في ظاهرها: فاللاتينية كانت لغة الكتابة والعلم في أوروبا، بينما كان الناس يتكلمون لهجات تفرعت عنها، ثم استقلت تلك اللهجات لغات قومية، وانحسرت اللاتينية إلى الكنيسة والجامعات. ويرى أصحاب هذا الرأي أن العربية تسير على الطريق نفسه، فالفجوة بين الفصحى والعاميات تتسع، والشباب يكتبون على المنصات بلهجاتهم، بل بحروف لاتينية أحيانا.\nغير أن المقارنة تنكسر عند أكثر من موضع. فاللاتينية فقدت مكانتها حين تخلت عنها الدول الناشئة لصالح لغاتها المحلية، أما الفصحى فما زالت لغة الدولة والتعليم والإعلام في أكثر من عشرين بلدا، ولم يتبن أي منها عاميته لغة رسمية. ثم إن الفصحى ترتبط بنص ديني يتلوه مئات الملايين يوميا. يضاف إلى ذلك أن ما يسمى اللغة الوسطى في الإعلام يقرب المستويين بدل أن يفصل بينهما.\nومع ذلك لا أرى أن الخطر وهم. فالفصحى لا تموت بقرار، بل بالإهمال: حين تصبح لغة الواجبات المدرسية والخطب الرسمية فقط، ولا يجد فيها الشاب ما يعبر به عن حياته. ومن ثم فإن مصيرها ليس قدرا، بل مرهون بقدرتنا على أن نكتب بها أدبا حيا، ونعلمها بمتعة، ونصنع بها محتوى يقرؤه الناس لأنهم يريدون، لا لأنهم مضطرون.",
  ),
  opinion(
    2,
    "قال محام في ندوة عن إصلاح السجون: «غاية العقوبة إصلاح الجاني لا الانتقام منه.»",
    "Memakai konsep filsafat hukum dengan tepat (pembalasan yang proporsional, perlindungan masyarakat, rehabilitasi) tanpa jargon berlebihan.",
    "يعبر هذا الرأي عن تحول عميق في فلسفة العقاب الحديثة؛ فبعد قرون كانت فيها العقوبة مشهدا علنيا يقصد به الردع بالترهيب، صار كثيرون يرون أن السجن ينبغي أن يكون مدرسة ثانية لا مقبرة للأحياء. وتؤيد هذا الرأي وقائع ملموسة: فالسجون التي تقتصر على الحبس كثيرا ما تخرج مجرمين أشد خطرا، في حين تنخفض نسب العودة إلى الجريمة حيث يتاح للسجين التعليم والعمل والعلاج.\nغير أن حصر غاية العقوبة في الإصلاح يغفل أمرين. أولهما أن العدالة لا تخص الجاني وحده، بل تخص الضحية أيضا، ومن حق الضحية أن ترى المجتمع يعترف بما لحقها من ظلم اعترافا يتناسب مع جسامته. وليس هذا انتقاما، بل هو ما يميز العقوبة العادلة من الثأر: أنها متناسبة، وتصدر عن جهة محايدة. وثانيهما أن بعض الجناة لا يمكن إصلاحهم، أو لا يريدون ذلك، فهل نطلق سراحهم إذا يئسنا من إصلاحهم؟\nلذلك أرى أن الإصلاح غاية أساسية للعقوبة، لكنه ليس غايتها الوحيدة. فالعقوبة العادلة تجمع بين ثلاث وظائف: أن تعترف بالضرر وتتناسب معه، وأن تحمي المجتمع، وأن تفتح للجاني بابا للعودة. والخلل يبدأ حين تطغى إحداها على الأخريين.",
  ),
  opinion(
    3,
    "كتب فيلسوف معاصر: «لا يختار الإنسان قيمه، بل يرثها.»",
    "Membedakan asal-usul nilai (diwarisi) dari keabsahannya (dipertanggungjawabkan) dan menyebut kekeliruan logika yang mencampur keduanya.",
    "يصيب هذا الرأي حين يذكرنا بأن أحدا منا لا يبدأ من الصفر. فنحن نولد في لغة لم نخترها، وأسرة لم نخترها، ودين وثقافة يغرسان فينا، قبل أن نعي، ما نعده خيرا وما نعده شرا. وحتى ما نحسبه تمردا على قيم آبائنا كثيرا ما نستمده من قيم أخرى ورثناها من مدرسة أو كتاب أو جيل. فالحرية المطلقة في اختيار القيم وهم يغذيه خطاب يصور الفرد كأنه مستهلك يقف أمام رفوف الأخلاق ويختار ما يشاء.\nبيد أن هذا الرأي ينزلق من وصف صحيح إلى استنتاج غير لازم. فكون القيم موروثة في أصلها لا يعني أنها تبقى موروثة فحسب؛ إذ يمر الإنسان بتجارب تمتحن ما ورثه: يلتقي بمن يخالفه، ويقرأ، ويخطئ ويندم، فيعدل ما ورثه أو يتمسك به عن بينة بعد أن كان يتمسك به عن عادة. والقيمة التي امتحنت ثم أبقيت لم تعد مجرد إرث، بل صارت اختيارا، وإن وافقت ما كانت عليه. ثم إن الخلط بين أصل القيمة وصحتها مغالطة معروفة؛ فلا تبطل القيمة لأننا ورثناها، ولا تصح لأننا اخترناها.\nومن ثم أرى أن الأدق أن نقول: لا يختار الإنسان القيم التي يبدأ بها، لكنه مسؤول عن القيم التي ينتهي إليها. وبين البداية والنهاية تقع المساحة التي نسميها الضمير.",
  ),
];

// ---------- شفهي: لعب الأدوار ----------

const roles: Question[] = [
  role(
    1,
    "أنت محرر في دار نشر. أرسل إليك روائي معروف مخطوطة روايته الجديدة في ستمئة صفحة، وترى أن مئة صفحة منها، وهي فصول الاستطراد التاريخي، تثقل الإيقاع. التق به، واقنعه بحذفها أو اختصارها دون أن تجرح اعتزازه بعمله، وأجب عن اعتراضه بأن «القارئ الجاد لا يمل».",
    [
      "Pujian yang spesifik dan tulus (adegan tertentu), bukan basa-basi.",
      "Kritik dirumuskan sebagai upaya melindungi kekuatan novel itu sendiri.",
      "Menerima keberatan penulis lalu membaliknya (أوافقك، لكن…).",
      "Kompromi bertahap yang menyerahkan keputusan akhir bersama (فلنجرب… ثم نحكم معا).",
    ],
    "أولا، دعني أقول لك إنني قرأت المخطوطة مرتين، والمرة الثانية لم تكن من باب الواجب، بل من باب المتعة. فيها مشاهد ستبقى في ذاكرة القراء طويلا، وأخص منها مشهد الجنازة في الفصل السابع. ولهذا بالذات أريد أن أحميها. فالفصول التاريخية في الجزء الثاني، مع ما فيها من بحث مدهش، توقف السرد في لحظة يكون فيها القارئ متعلقا بمصير سلمى، فيقفز عنها ليعرف ما جرى، ويخرج منها وقد فتر حماسه. تقول إن القارئ الجاد لا يمل؟ أوافقك، لكن القارئ الجاد هو أيضا أكثر القراء حساسية للإيقاع، وهو أول من يلاحظ متى يتكلم الكاتب ومتى تتكلم الرواية. ولا أطلب حذف هذا البحث، بل توزيعه: أن تذوب خلاصته في حوار الشخصيات وتفاصيل المكان، فيحضر التاريخ دون أن يلقي محاضرة. وإن بقيت مقتنعا بعد ذلك بأن بعض الصفحات لا بد منها، فلنضعها ملحقا في آخر الكتاب لمن يريد أن يستزيد. ما رأيك أن نجرب ذلك على فصل واحد أولا، ثم نحكم معا؟",
  ),
  role(
    1,
    "أنت تناقش أطروحة الدكتوراه في موضوع «لغة الصحافة العربية في القرن التاسع عشر». يعترض أحد أعضاء لجنة المناقشة بأن المدونة التي اعتمدتها، وهي ثلاث صحف فقط، أضيق من أن تسوغ النتائج العامة التي انتهيت إليها. أجب عن اعتراضه باحترام وحجة، واعترف بما فيه من صواب، وبين كيف ستعالجه.",
    [
      "Berterima kasih dan menunjukkan bahwa keberatan itu dipahami dengan serius.",
      "Membela metodologi dengan kriteria yang jelas (sampel bertujuan, besar korpus).",
      "Mengakui bagian yang benar dari kritik secara terbuka (ومع ذلك أقر بأن…).",
      "Langkah perbaikan yang konkret dan saran penelitian lanjutan.",
    ],
    "أشكر الأستاذ الدكتور على هذه الملاحظة الدقيقة، فهي تمس أساس البحث، وقد شغلتني طويلا أثناء إعداده. اسمحوا لي أن أبين أولا لماذا اخترت هذه الصحف الثلاث بالذات. فقد كانت، بحسب ما توافر من مصادر عن انتشارها، من أوسع صحف عصرها توزيعا، وكانت تصدر في ثلاث مدن مختلفة، هي القاهرة وبيروت وإسطنبول، وتمثل ثلاثة اتجاهات فكرية متمايزة. فهي ليست ثلاث صحف عشوائية، بل عينة مقصودة. ثم إنني لم أكتف بقراءة أعداد متفرقة، بل حللت ما يزيد على ستمئة عدد، أي ما يقارب مليون كلمة. ومع ذلك أقر بأن في الملاحظة وجها من الصواب؛ ففي الفصل الأخير صغت بعض النتائج بلغة توحي بالتعميم على الصحافة العربية كلها، وهذا ما لا تسمح به المدونة. ولذلك سأعيد صياغة هذه النتائج بحيث تقتصر على ما تثبته العينة، وسأضيف في الخاتمة فقرة صريحة عن حدود البحث، أقترح فيها توسيع المدونة لتشمل صحف المغرب العربي في دراسة لاحقة.",
  ),
  role(
    2,
    "أنت ممثل مكتبة وطنية عربية، وتريد أن تستعير من مكتبة أوروبية ثلاث مخطوطات عربية نادرة لمعرض يقام في بلدك. يتردد مدير المكتبة الأوروبية بسبب مخاطر النقل وشروط الحفظ والتأمين. فاوضه حتى تصلا إلى اتفاق، وقدم ضمانات عملية دون أن تبدو متوسلا أو متعاليا.",
    [
      "Mengakui kekhawatiran pihak lain sebagai sah dan sama-sama dimiliki.",
      "Menjawab setiap kekhawatiran satu per satu dengan jaminan konkret (أما… وأما… وأما…).",
      "Argumen nilai simbolis pameran tanpa nada menuntut.",
      "Konsesi yang cerdas (memulai dengan jumlah lebih kecil) untuk membuka kerja sama jangka panjang.",
    ],
    "أشكرك على صراحتك يا سيد المدير، وأقدر أن هذه المخطوطات أمانة في أعناقكم كما هي في أعناقنا، بل لعلها أعز علينا، لأنها كتبت بلغتنا ونشأت في بيئتنا. ولهذا بالذات لا نريد أن نعرضها لأي خطر. دعني أتناول مخاوفك واحدة واحدة. أما النقل، فنقترح أن ترافق المخطوطات خبيرة من مكتبتكم في كل مراحل الرحلة، ذهابا وإيابا، على نفقتنا، وأن تنقل في صناديق مكيفة تختارونها أنتم. وأما شروط الحفظ، فقاعة المعرض مجهزة بنظام للتحكم في الحرارة والرطوبة والإضاءة، ويسعدنا أن يزورها فريقكم قبل التوقيع، وأن يكون لكم حق الانسحاب إن لم تقتنعوا. وأما التأمين، فوزارة الثقافة مستعدة لتقديم ضمان حكومي بالقيمة التي تحددونها، أو لتأمينها لدى مؤسسة دولية تعتمدونها. ولا أخفي عليك أن هذا المعرض يعني لجمهورنا أكثر من حدث ثقافي؛ فكثير من طلابنا وباحثينا لم يروا قط أصول تراثهم إلا في الصور. وإن كانت ثلاث مخطوطات كثيرة في رأيكم، فلنبدأ باثنتين، ونجعل من هذا المعرض تجربة أولى لتعاون أطول بين المؤسستين. ما رأيك؟",
  ),
  role(
    2,
    "أنت أمين المظالم في بلدك. جاءك مواطن غاضب لأن شكواه بشأن التعويض عن أرضه التي نزعت ملكيتها لبناء طريق عام بقيت دون رد منذ سنة، ويتهم الإدارة كلها بالفساد. هدئ من غضبه دون أن تستخف بشكواه، وميز بين ما تملك أن تفعله وما لا تملكه، واتفق معه على خطوات محددة.",
    [
      "Mengakui hak warga untuk marah sebelum memintanya tenang.",
      "Jujur soal batas kewenangan (لا أستطيع أن… فذلك من اختصاص…) sekaligus kewenangan yang nyata.",
      "Mengubah tuduhan umum menjadi fakta yang bisa diproses, dengan jaminan perlindungan pelapor.",
      "Rencana bertahap dengan tenggat yang jelas, ditutup dengan pertanyaan persetujuan.",
    ],
    "تفضل بالجلوس، وخذ وقتك. أفهم غضبك تماما، فأن تنتظر سنة كاملة دون جواب بعد أن أخذت أرضك أمر لا يقبله أحد، ومن حقك أن تكون غاضبا. وقد اطلعت على ملفك قبل أن تدخل. اسمح لي أن أكون صريحا معك في أمرين. الأول أنني لا أستطيع أن أحكم في هذه الجلسة بأن الإدارة كلها فاسدة، ولا أن أقرر مبلغ التعويض، فذلك من اختصاص القضاء والجهات المختصة. والثاني أنني أملك صلاحيات حقيقية لا يستهان بها: أستطيع أن ألزم الإدارة بالرد عليك كتابيا خلال مدة محددة، وأن أطلب منها تفسير هذا التأخير، وأن أرفع تقريرا علنيا إذا تبين أن هناك تقصيرا. أما اتهامك بالفساد، فإن كانت لديك وقائع محددة، كطلب رشوة مثلا، فاكتبها لي بتفاصيلها، وسأحيلها إلى الجهة المختصة، وأضمن لك الحماية بصفتك مبلغا. وإليك ما أقترحه: أرسل اليوم مراسلة رسمية إلى مديرية الأشغال أطلب فيها ردا خلال ثلاثين يوما، وأحدد معك موعدا بعد هذه المدة. فإن لم يأت الرد، انتقلنا إلى الخطوة التالية. هل يناسبك ذلك؟",
  ),
  role(
    3,
    "أنت المستشار القانوني لشركة تصنع أجهزة منزلية. اكتشف قسم الجودة عيبا في دفعة من المدافئ قد يسبب حرائق في حالات نادرة، ويريد المدير العام أن يكتفي بتعديل الدفعات القادمة دون إعلان، خوفا على سمعة الشركة. حاوره: بين المخاطر القانونية والأخلاقية لموقفه، وأجب عن حجته بأن «الاحتمال ضئيل جدا»، واقترح خطة تحفظ للشركة سمعتها.",
    [
      "Memulai dari kepentingan lawan bicara (reputasi perusahaan), bukan dari moralisasi.",
      "Membongkar argumen 'kemungkinan kecil' dengan logika jumlah (احتمال ضئيل × عشرات الآلاف).",
      "Risiko hukum yang bertingkat: ganti rugi, pidana, skandal.",
      "Rencana konkret (penarikan sukarela, lapor regulator, pernyataan publik) yang membingkai ulang cerita.",
    ],
    "أفهم يا حضرة المدير أن سمعة الشركة ثمرة عشرين عاما من العمل، وأن إعلانا كهذا قد يبدو لك تفريطا فيها. ولهذا بالذات أطلب منك أن ننظر إلى الأمر من زاوية أخرى. تقول إن الاحتمال ضئيل جدا، وهذا صحيح بالنسبة إلى كل مدفأة على حدة، لكننا بعنا أكثر من أربعين ألفا منها، والاحتمال الضئيل إذا ضرب في هذا العدد صار شبه يقين بأن حريقا سيقع في مكان ما. وحين يقع، وقد يكون فيه ضحايا، فسيتبين في التحقيق أننا كنا نعلم وسكتنا، وعندها لن نواجه دعوى تعويض فحسب، بل مسؤولية جنائية قد تطال الإدارة شخصيا، فضلا عن فضيحة لا تقوم منها شركة. أما إذا بادرنا نحن، فالقصة تختلف تماما: نصبح الشركة التي اكتشفت العيب بنفسها وحمت زبائنها قبل أن يصيبهم مكروه. لذلك أقترح أن نعلن استدعاء طوعيا للدفعة المعنية، مع إصلاح مجاني أو استبدال فوري، وأن نخطر الجهة الرقابية قبل الإعلان، ونصوغ بيانا يركز على حرصنا على السلامة. والتجربة تشير إلى أن كثيرا من المستهلكين يثقون بالشركة التي تعترف بخطئها أكثر مما يثقون بالتي تدعي أنها لا تخطئ.",
  ),
];

// ---------- شفهي: حديث متصل ----------

const monologues: Question[] = [
  mono(
    1,
    "تحدث عن عمل أدبي أو فكري عربي ترى أنه يستحق أن يقرأ اليوم: ما الذي يقوله لعصرنا؟ وما الذي يفوت القارئ الحديث إن تجاهله؟",
    [
      "Memperkenalkan karya secara ringkas dan meluruskan anggapan keliru tentangnya.",
      "Tiga relevansi yang tersusun (أولها… وثانيها… وثالثها…) dengan contoh dari karya itu.",
      "Menghubungkan karya klasik dengan gejala masa kini secara konkret.",
      "Penutup yang menjawab bagian kedua pertanyaan.",
    ],
    "العمل الذي أرشحه للقارئ اليوم هو «كليلة ودمنة»، الكتاب الذي نقله ابن المقفع إلى العربية في القرن الثامن الميلادي. قد يبدو غريبا أن أرشح كتابا تتكلم فيه الحيوانات، وكثيرون لا يعرفونه إلا حكايات للأطفال، لكنه في حقيقته كتاب في السياسة والأخلاق، كتب ليقرأه الملوك والوزراء قبل الأطفال. وأهم ما يقوله لعصرنا في رأيي ثلاثة أمور. أولها أنه يكشف آليات الوشاية والتلاعب بالسلطة، كما في قصة دمنة الذي يوقع بين الأسد وصديقه الثور بالكلام وحده، وهذا ما نراه اليوم في الأخبار الكاذبة التي تهدم الثقة بين الناس. وثانيها أنه يعلم أن الحكمة ليست في القوة، بل في حسن التدبير، فالضعيف قد يغلب القوي إذا أحسن التفكير. وثالثها، وهو الأطرف، طريقته في قول الحقيقة لأصحاب السلطة: فقد اختار أن يتكلم على ألسنة الحيوانات، ليقول ما لا يقال مباشرة. ومن يتجاهل هذا الكتاب يفوته أن يكتشف أن أسئلة السلطة والكلمة لم تتغير كثيرا منذ ثلاثة عشر قرنا، وأن أسلافنا أجابوا عنها بذكاء نحتاج إليه اليوم.",
  ),
  mono(
    1,
    "«الإعلام لا يقول لنا ماذا نفكر، بل فيم نفكر.» اشرح هذه الفكرة، وبين مدى صحتها في عصر المنصات الرقمية.",
    [
      "Menjelaskan gagasan itu dengan contoh yang mudah dibayangkan.",
      "Dua koreksi atau pengembangan yang jelas (الأولى… والثانية…).",
      "Menghubungkan pemilihan isu dengan cara membingkainya.",
      "Penutup yang mengajak bertindak (bertanya tentang yang tidak diberitakan).",
    ],
    "تلخص هذه العبارة فكرة عرفت في دراسات الإعلام بنظرية «ترتيب الأولويات»، ومفادها أن قوة وسائل الإعلام لا تكمن في إقناعنا بموقف معين، فنحن نقاوم الإقناع المباشر غالبا، بل في تحديد القضايا التي نراها جديرة بالاهتمام أصلا. فإذا تصدرت الجريمة نشرات الأخبار أسابيع متتالية، شعر الناس بأن الأمن مهدد ولو كانت الأرقام في انخفاض، وإذا غابت قضية كالفقر في الأرياف عن الشاشات، غابت عن النقاش العام وكأنها لم تكن. وأرى أن هذه الفكرة صحيحة إلى حد بعيد، لكنها تحتاج اليوم إلى مراجعتين. الأولى أن المنصات الرقمية نقلت سلطة ترتيب الأولويات جزئيا من غرف التحرير إلى الخوارزميات، التي لا تسأل عن أهمية القضية، بل عن قدرتها على إبقائنا أمام الشاشة. والثانية أن العبارة نفسها متواضعة أكثر مما ينبغي؛ فمن يحدد فيم نفكر يحدد ضمنا كيف نفكر، لأن الإطار الذي تقدم فيه القضية، واختيار الكلمات والصور، يوجه أحكامنا قبل أن نبدأ في التفكير. ولذلك فإن المطلوب ليس أن نقاطع الإعلام، بل أن نتعلم أن نسأل عن الغائب: ما القضايا التي لا يحدثوننا عنها؟ ومن المستفيد من صمتهم؟ فالمواطن الواعي لا يكتفي بنقد ما يقال، بل ينتبه لما لا يقال.",
  ),
  mono(
    2,
    "«القانون وحده لا يصنع مجتمعا عادلا.» ناقش هذا الرأي مبينا العلاقة بين القانون والعدالة والأخلاق.",
    [
      "Mengakui bahwa hukum syarat yang perlu sebelum mempertanyakan apakah ia cukup.",
      "Tiga alasan berbeda jenis: hukum yang zalim, penerapan yang zalim, wilayah di luar hukum.",
      "Contoh sejarah atau sosial untuk setiap alasan.",
      "Kesimpulan dengan kiasan atau chiasmus yang berkesan.",
    ],
    "لا شك في أن القانون شرط ضروري للعدالة؛ فبغير قواعد معلنة تطبق على الجميع يصبح الضعيف تحت رحمة القوي، ويصير الحق ما يقوله من يملك السلاح أو المال. لكن السؤال هو: هل هو شرط كاف؟ وأظن أن التاريخ والتجربة يجيبان بالنفي، لثلاثة أسباب. أولها أن القانون قد يكون هو نفسه ظالما؛ فكم من قوانين شرعت التمييز بين الناس على أساس اللون أو الأصل أو الدين، وطبقت بدقة وانضباط. وثانيها أن القانون العادل في نصه قد يطبق تطبيقا ظالما، حين يكون القضاء بطيئا أو مكلفا، فيصبح الحق متاحا لمن يقدر على أتعاب المحامين وحده. وثالثها، وهو الأعمق، أن كثيرا مما يجعل المجتمع عادلا لا يدخل في نطاق القانون أصلا: كالأمانة في المعاملة، والاحترام في الحديث، وإنصاف الزميل في العمل، ورحمة القوي بالضعيف. فالقانون يرسم الحد الأدنى الذي لا يجوز النزول عنه، أما الحد الأعلى فتصنعه الأخلاق والثقافة والتعليم. ومن هنا أرى أن القانون والضمير جناحان لا يطير المجتمع بأحدهما. فالقانون بلا ضمير يتحول إلى أداة في يد البارعين في التحايل عليه، والضمير بلا قانون يبقى موعظة لا تحمي أحدا. والمجتمع العادل هو الذي يتعلم فيه الناس احترام القانون، ويتعلم فيه القانون احترام الناس.",
  ),
  mono(
    2,
    "«الذاكرة الجماعية تصنع الماضي أكثر مما تحفظه.» ناقش هذا الرأي، مبينا علاقة الذاكرة بالتاريخ وبالسلطة.",
    [
      "Mengoreksi gambaran umum (ingatan sebagai arsip) dengan contoh mekanisme seleksi.",
      "Tidak berhenti pada kritik: menjelaskan mengapa kelompok tetap membutuhkan kisah bersama.",
      "Membedakan dua konsep yang berdekatan (الذاكرة / التاريخ) dengan fungsi masing-masing.",
      "Penutup yang padat dan berkesan.",
    ],
    "حين نتحدث عن الذاكرة الجماعية نتخيلها عادة أرشيفا كبيرا تحفظ فيه الأمة أحداث ماضيها كما وقعت. لكن من يتأمل كيف تتذكر الشعوب يكتشف أنها لا تحفظ الماضي بقدر ما تنتقي منه وتعيد ترتيبه. فكل أمة تحتفل بأيام وتنسى أخرى، وترفع بعض الشخصيات إلى مقام الأبطال وتلقي بأخرى في الظل، وتروي هزائمها أحيانا كأنها انتصارات أخلاقية. وهذا الانتقاء لا يتم صدفة، بل تشارك فيه المناهج المدرسية والأعياد الوطنية وأسماء الشوارع والأفلام والأغاني. ومع ذلك لا أرى أن هذا يجعل الذاكرة الجماعية كذبة. فالإنسان الفرد أيضا يعيد بناء ذكرياته، ولا نقول إنه بلا ماض. والجماعة تحتاج إلى قصة مشتركة تمنحها معنى، وتجعل أفرادها يشعرون بأنهم ينتمون إلى شيء أكبر منهم. المشكلة تبدأ حين تتحول هذه القصة إلى رواية رسمية واحدة لا يسمح بمساءلتها، فتسكت أصوات الضحايا والأقليات، وتصبح الذاكرة أداة في يد السلطة. والحل في رأيي في التمييز بين الذاكرة والتاريخ. فالذاكرة تحتاج إلى العاطفة والرمز، أما التاريخ فمهمته أن يسائل الذاكرة بالوثيقة والمنهج. والمجتمع السليم هو الذي يسمح للمؤرخ بأن يزعج ذاكرته، وللأجيال الجديدة بأن تعيد قراءتها. فالذاكرة التي لا تحتمل السؤال ليست ذاكرة، بل أسطورة.",
  ),
  mono(
    3,
    "«التقدم التقني لا يعني بالضرورة تقدما إنسانيا.» ناقش هذا الرأي، وحدد الشروط التي يصبح بها التقدم التقني تقدما إنسانيا.",
    [
      "Mengakui capaian teknologi secara konkret agar argumen tidak terdengar nostalgis.",
      "Contoh sejarah yang kuat dan contoh sehari-hari.",
      "Rumusan konseptual yang tajam (teknologi melipatgandakan kemampuan, bukan mengubah kehendak).",
      "Syarat-syarat yang jelas dan kesimpulan yang membedakan 'bagaimana' dari 'mengapa'.",
    ],
    "يبدو الربط بين التقدم التقني والتقدم الإنساني بديهيا لكثيرين، فالطب الحديث أطال الأعمار، ووسائل الاتصال قربت البعيد، والآلات أعفت الإنسان من كثير من الأعمال الشاقة. وأنا لا أنكر شيئا من ذلك، ولا أحن إلى ماض كان فيه الطاعون يحصد المدن. لكن القرن العشرين نفسه، وهو قرن الطائرة والبنسلين، كان أيضا قرن الحربين العالميتين والإبادة المنظمة، حيث سخرت أدق التقنيات لقتل الملايين. وهذا يكشف أن التقنية تضاعف قدرة الإنسان على ما يريده، خيرا كان أم شرا، ولا تغير بالضرورة ما يريده. ويمكن أن أضيف مثالا من حياتنا اليومية: فالهاتف الذكي يضع معارف العالم في جيوبنا، لكنه لم يجعلنا بالضرورة أكثر حكمة أو صبرا أو قدرة على الإصغاء. فما الذي يجعل التقدم التقني تقدما إنسانيا؟ أظن أن الجواب في ثلاثة شروط: أن تتوزع ثماره بعدل فلا تحتكرها قلة، وأن تخضع غاياته لنقاش عام لا لمنطق السوق وحده، وأن يرافقه تقدم في التربية الأخلاقية يعلم الإنسان كيف يستعمل قوته الجديدة. وخلاصة القول إن التقنية جواب عن سؤال «كيف»، أما سؤال «لماذا» فلا تجيب عنه إلا الحكمة، وهي لا تتقدم تلقائيا، بل تكتسب في كل جيل من جديد.",
  ),
];

export const cimaC2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...lectures,
    ...debates,
    ...philosophy,
    ...literary,
    ...legal,
    ...irab,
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
    { name: "فهم المسموع", tasks: [L_LECT, L_DEB] },
    { name: "فهم المقروء", tasks: [R_PHIL, R_LIT, R_LAW] },
    { name: "التراكيب", tasks: [T_IRAB, T_STYLE, T_SARF, T_BAL] },
    { name: "التعبير الكتابي", tasks: [W_STORY, W_REPLY, W_OPINION] },
    { name: "التعبير الشفهي", tasks: [S_ROLE, S_MONO] },
  ],
  taskAlias: {
    "Tâche 2: الرد على رسالة رسمية": W_REPLY,
    "Tâche 3: التعليق على رأي": W_OPINION,
    "Tâche 2: لعب الأدوار": S_ROLE,
    "Tâche 3: حديث متصل": S_MONO,
  },
};
