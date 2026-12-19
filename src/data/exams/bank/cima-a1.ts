import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal CIMA A1 (Découverte): 9 soal per jenis tugas objektif, 5 tugas per jenis
 * tulisan, dan 5 tugas per jenis lisan, bertahap dari Dasar (satu kata, salam, kalimat
 * dua tiga kata) ke Mahir (A1 atas: pesan dan dialog beberapa kalimat). Kosakata paling
 * dasar: salam, angka, keluarga, waktu, tempat, makanan. Bacaan dan naskah audio ditulis
 * tanpa harakat seperti di CIMA; soal التراكيب diberi harakat seperlunya untuk menguji
 * i'rab dan bentuk kata. Semua soal ditulis tim Tutur meniru jenis tugas CIMA, bukan
 * salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ask = [prompt: string, opts: string[], explain: string];

// ---------- Nama tugas ----------

const L_EXPR = "فهم المسموع: عبارات يومية";
const L_NUM = "فهم المسموع: أرقام وأوقات";
const L_DLG = "فهم المسموع: حوار قصير";
const R_SIGN = "فهم المقروء: لافتات وإعلانات";
const R_FORM = "فهم المقروء: بطاقات واستمارات";
const R_MSG = "فهم المقروء: رسائل قصيرة";
const T_PRON = "التراكيب: الضمائر والإشارة";
const T_GEN = "التراكيب: المذكر والمؤنث";
const T_VERB = "التراكيب: الأفعال";
const T_ASK = "التراكيب: السؤال وحروف الجر";
const W_STORY = "كتابي: نص سردي";
const W_REPLY = "كتابي: رد على رسالة";
const S_INTERVIEW = "شفهي: مقابلة موجهة";
const S_ROLE = "شفهي: لعب الأدوار";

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
  "Menceritakan kedua gambar secara berurutan.",
  "Kalimat pendek dan sederhana: siapa, di mana, kapan, apa yang dilakukan.",
  "Memakai penghubung paling dasar: و، ثم، بعد ذلك.",
  "Panjang 40 sampai 60 kata.",
];

const story = (level: Lv, scene: string, extra: string, model: string): Question => ({
  type: "write",
  task: W_STORY,
  level,
  prompt: `${scene}\nاكتب قصة قصيرة عن الصورتين (40–60 كلمة).`,
  minWords: 40,
  maxWords: 60,
  minutes: 15,
  checklist: [...STORY_CHECK, extra],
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

const interview = (level: Lv, prompt: string, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_INTERVIEW,
  level,
  prompt,
  prepSeconds: 0,
  speakSeconds: 120,
  checklist,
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

// ---------- فهم المسموع: عبارات يومية ----------

const expressions: Question[] = [
  ...listen(L_EXPR, 1, "صباح الخير يا أستاذ.", [
    ["متى نقول هذه العبارة؟", ["في الصباح", "في المساء", "في الليل"], "صباح الخير = selamat pagi. Untuk sore dan malam dipakai مساء الخير."],
  ]),
  ...listen(L_EXPR, 1, "شكرا جزيلا.", [
    ["ماذا نقول بعد هذه العبارة عادة؟", ["عفوا", "مع السلامة", "صباح النور"], "Jawaban untuk شكرا (terima kasih) adalah عفوا (sama-sama). مع السلامة untuk berpisah, صباح النور untuk membalas صباح الخير."],
  ]),
  ...listen(L_EXPR, 1, "امرأة: كيف حالك؟ رجل: بخير، الحمد لله.", [
    ["كيف حال الرجل؟", ["بخير", "مريض", "حزين"], "بخير = baik-baik saja. الحمد لله sering menyertai jawaban ini."],
  ]),
  ...listen(L_EXPR, 2, "أنا آسف، لا أفهم. من فضلك، تكلم ببطء.", [
    ["ماذا يطلب الرجل؟", ["أن يتكلم الشخص الآخر ببطء", "أن يتكلم الشخص الآخر بسرعة", "أن يكتب الشخص الآخر اسمه"], "ببطء = pelan-pelan. Ungkapan ini sangat berguna di ujian lisan bila penguji berbicara terlalu cepat."],
  ]),
  ...listen(L_EXPR, 2, "مع السلامة، إلى اللقاء غدا.", [
    ["متى سيلتقي الشخصان مرة أخرى؟", ["غدا", "اليوم", "بعد أسبوع"], "إلى اللقاء غدا = sampai jumpa besok. غدا berarti besok."],
  ]),
  ...listen(L_EXPR, 2, "تفضل، اجلس هنا.", [
    ["ماذا يريد المتكلم؟", ["أن يجلس الرجل", "أن يخرج الرجل", "أن يأكل الرجل"], "اجلس = duduklah. تفضل adalah ungkapan sopan untuk mempersilakan."],
  ]),
  ...listen(L_EXPR, 3, "مرحبا، أنا هدى، جارتك الجديدة. أسكن في الشقة رقم سبعة.", [
    ["من هدى؟", ["جارة جديدة", "طالبة جديدة", "موظفة جديدة"], "جارتك الجديدة = tetanggamu yang baru. Kata جار/جارة berarti tetangga."],
    ["أين تسكن هدى؟", ["في الشقة رقم سبعة", "في الشقة رقم سبعين", "في الشقة رقم سبعة عشر"], "سبعة = 7. Bedakan dengan سبعون/سبعين (70) dan سبعة عشر (17)."],
  ]),
  ...listen(L_EXPR, 3, "عيد ميلاد سعيد يا سلمى! هذه هدية لك من أسرتنا.", [
    ["ما المناسبة؟", ["عيد ميلاد سلمى", "زواج سلمى", "نجاح سلمى في الامتحان"], "عيد ميلاد سعيد = selamat ulang tahun. هدية berarti hadiah."],
  ]),
];

// ---------- فهم المسموع: أرقام وأوقات ----------

const numbers: Question[] = [
  ...listen(L_NUM, 1, "أنا في الغرفة رقم أربعة.", [
    ["ما رقم الغرفة؟", ["أربعة", "أربعة عشر", "أربعون"], "أربعة = 4. أربعة عشر = 14, أربعون = 40."],
  ]),
  ...listen(L_NUM, 1, "الساعة الآن الثالثة.", [
    ["كم الساعة الآن؟", ["الثالثة", "الثانية", "الثامنة"], "الثالثة = pukul tiga. Dengarkan baik-baik: الثالثة dan الثامنة bunyinya mirip, tetapi الثامنة berarti pukul delapan."],
  ]),
  ...listen(L_NUM, 1, "رجل: كم عمرك يا ريم؟ بنت: عمري عشر سنوات.", [
    ["كم عمر ريم؟", ["عشر سنوات", "ثلاث سنوات", "عشرون سنة"], "عشر سنوات = sepuluh tahun. عشرون = dua puluh."],
  ]),
  ...listen(L_NUM, 2, "القطار يصل في الساعة الخامسة والنصف.", [
    ["متى يصل القطار؟", ["في الخامسة والنصف", "في الخامسة", "في السادسة والنصف"], "والنصف = lewat setengah jam: الخامسة والنصف = pukul 05.30."],
  ]),
  ...listen(L_NUM, 2, "امرأة: بكم هذا القلم؟ بائع: بعشرة دراهم. امرأة: وهذا الدفتر؟ بائع: بستة دراهم.", [
    ["كم ثمن الدفتر؟", ["ستة دراهم", "عشرة دراهم", "ستة عشر درهما"], "Penjual berkata بستة دراهم untuk buku tulis (الدفتر). Sepuluh dirham adalah harga pena."],
    ["كم تدفع المرأة إذا اشترت القلم والدفتر؟", ["ستة عشر درهما", "عشرة دراهم", "أربعة دراهم"], "Pena 10 + buku tulis 6 = 16: ستة عشر درهما. Setelah 11–99, kata yang dihitung tunggal dan manshub: درهما."],
  ]),
  ...listen(L_NUM, 3, "درس العربية يوم الاثنين ويوم الأربعاء، من الساعة العاشرة إلى الساعة الثانية عشرة.", [
    ["كم ساعة يستمر الدرس؟", ["ساعتين", "ساعة واحدة", "ثلاث ساعات"], "Dari pukul 10 sampai 12 = dua jam. Bentuk dual ساعة adalah ساعتان (marfu') atau ساعتين (manshub/majrur)."],
    ["في أي يوم لا يوجد درس؟", ["يوم الثلاثاء", "يوم الاثنين", "يوم الأربعاء"], "Kelasnya hari Senin (الاثنين) dan Rabu (الأربعاء). Selasa (الثلاثاء) tidak disebut."],
  ]),
  ...listen(L_NUM, 3, "اليوم الخميس. سأسافر إلى القاهرة بعد يومين.", [
    ["متى سيسافر المتكلم؟", ["يوم السبت", "يوم الجمعة", "يوم الأحد"], "Hari ini Kamis (الخميس); dua hari lagi (بعد يومين) adalah Sabtu (السبت)."],
  ]),
];

// ---------- فهم المسموع: حوار قصير ----------

const dialogues: Question[] = [
  ...listen(L_DLG, 1, "رجل: ما اسمك؟ امرأة: اسمي فاطمة. رجل: من أين أنت يا فاطمة؟ امرأة: أنا من تونس.", [
    ["من أين فاطمة؟", ["من تونس", "من ليبيا", "من الجزائر"], "أنا من تونس = saya dari Tunisia."],
  ]),
  ...listen(L_DLG, 1, "امرأة: ماذا تشرب؟ رجل: شايا بالنعناع، من فضلك.", [
    ["ماذا يشرب الرجل؟", ["الشاي بالنعناع", "القهوة بالحليب", "عصير البرتقال"], "شاي بالنعناع = teh dengan daun mint. من فضلك = tolong / silakan (sopan)."],
  ]),
  ...listen(L_DLG, 1, "رجل: أين محمد؟ امرأة: هو في المدرسة.", [
    ["أين محمد؟", ["في المدرسة", "في المسجد", "في السوق"], "هو في المدرسة = dia di sekolah."],
  ]),
  ...listen(L_DLG, 2, "رجل: هل عندك إخوة؟ امرأة: نعم، عندي أخ واحد وأختان.", [
    ["كم أختا عند المرأة؟", ["اثنتان", "واحدة", "ثلاث"], "أختان = dua saudara perempuan (bentuk dual dari أخت). أخ واحد adalah satu saudara laki-laki."],
  ]),
  ...listen(L_DLG, 2, "امرأة: أين البنك، من فضلك؟ رجل: البنك قريب، بجانب المستشفى.", [
    ["أين البنك؟", ["بجانب المستشفى", "أمام المدرسة", "بعيد جدا"], "بجانب = di samping. Pria itu juga berkata قريب (dekat), jadi بعيد (jauh) salah."],
  ]),
  ...listen(L_DLG, 2, "رجل: ماذا تأكلين في الفطور؟ امرأة: آكل الخبز والجبن، وأشرب الحليب. لا آكل البيض.", [
    ["ماذا لا تأكل المرأة في الفطور؟", ["البيض", "الخبز", "الجبن"], "لا آكل البيض = saya tidak makan telur. Roti dan keju ia makan."],
  ]),
  ...listen(L_DLG, 3, "امرأة: هل أنت طبيب؟ رجل: لا، أنا ممرض. أعمل في مستشفى المدينة. وأنت؟ امرأة: أنا مهندسة.", [
    ["ما عمل الرجل؟", ["ممرض", "طبيب", "مهندس"], "Pria itu menjawab لا، أنا ممرض: bukan dokter, melainkan perawat. Insinyur (مهندسة) adalah pekerjaan perempuan itu."],
    ["أين يعمل الرجل؟", ["في مستشفى المدينة", "في مدرسة المدينة", "في بنك المدينة"], "أعمل في مستشفى المدينة = saya bekerja di rumah sakit kota."],
  ]),
  ...listen(L_DLG, 3, "رجل: متى نذهب إلى السوق؟ اليوم؟ امرأة: لا، اليوم أنا مشغولة. غدا في الصباح. رجل: طيب، غدا في الساعة التاسعة.", [
    ["متى يذهبان إلى السوق؟", ["غدا في الساعة التاسعة", "اليوم في الساعة التاسعة", "غدا في المساء"], "Perempuan itu sibuk hari ini (اليوم أنا مشغولة), lalu mereka sepakat غدا في الساعة التاسعة: besok pukul sembilan pagi."],
  ]),
];

// ---------- فهم المقروء: لافتات وإعلانات ----------

const signs: Question[] = [
  ...read(R_SIGN, 1, "مغلق", [
    ["ماذا تعني هذه الكلمة على باب المحل؟", ["لا يمكن الدخول الآن", "المحل مفتوح الآن", "المحل جديد"], "مغلق = tutup. Lawannya مفتوح (buka)."],
  ]),
  ...read(R_SIGN, 1, "مخرج", [
    ["ماذا تعني هذه الكلمة على الباب؟", ["من هنا تخرج", "من هنا تدخل", "هنا تنتظر"], "مخرج = pintu keluar (dari خرج, keluar). Pintu masuk adalah مدخل."],
  ]),
  ...read(R_SIGN, 1, "ممنوع التدخين", [
    ["ماذا لا تفعل هنا؟", ["لا تدخن", "لا تأكل", "لا تتكلم"], "ممنوع = dilarang, التدخين = merokok."],
  ]),
  ...read(R_SIGN, 2, "مطعم البحر\nمفتوح كل يوم\nمن الساعة الثانية عشرة ظهرا إلى الساعة الحادية عشرة ليلا", [
    ["متى يفتح المطعم؟", ["في الساعة الثانية عشرة ظهرا", "في الساعة الحادية عشرة ليلا", "في الساعة الثانية ظهرا"], "من … إلى … = dari … sampai …. Restoran buka (يفتح) pukul dua belas siang; pukul sebelas malam adalah jam tutupnya."],
  ]),
  ...read(R_SIGN, 2, "للبيع: دراجة زرقاء جديدة بمئة دينار.\nاتصل بسامي في المساء.", [
    ["ماذا يبيع سامي؟", ["دراجة", "سيارة", "حقيبة"], "للبيع = dijual. دراجة = sepeda."],
    ["متى تتصل بسامي؟", ["في المساء", "في الصباح", "في الظهر"], "اتصل بسامي في المساء = hubungi Sami pada sore/malam hari."],
  ]),
  ...read(R_SIGN, 3, "مكتبة الحي\nمن السبت إلى الخميس: من الساعة التاسعة إلى الساعة السادسة\nالجمعة: مغلقة\nكتب الأطفال في الطابق الأول", [
    ["أين كتب الأطفال؟", ["في الطابق الأول", "في الطابق الثاني", "في الحديقة"], "الطابق الأول = lantai pertama. Buku anak-anak (كتب الأطفال) ada di sana."],
    ["هل المكتبة مفتوحة يوم الجمعة؟", ["لا، هي مغلقة", "نعم، في الصباح فقط", "نعم، من التاسعة إلى السادسة"], "Tertulis الجمعة: مغلقة. Jam 9 sampai 6 hanya untuk Sabtu sampai Kamis."],
  ]),
  ...read(R_SIGN, 3, "درس العربية للمبتدئين\nالأحد والثلاثاء، الساعة السابعة مساء\nالقاعة رقم ثلاثة", [
    ["كم يوما في الأسبوع الدرس؟", ["يومان", "ثلاثة أيام", "يوم واحد"], "Hari Ahad (الأحد) dan Selasa (الثلاثاء): dua hari. Angka 3 adalah nomor ruangan, bukan jumlah hari."],
  ]),
];

// ---------- فهم المقروء: بطاقات واستمارات ----------

const forms: Question[] = [
  ...read(R_FORM, 1, "بطاقة طالب\nالاسم: يوسف علي\nالجامعة: جامعة القاهرة\nالكلية: كلية الطب", [
    ["ماذا يدرس يوسف؟", ["الطب", "الهندسة", "التاريخ"], "كلية الطب = fakultas kedokteran."],
    ["في أي جامعة يدرس يوسف؟", ["جامعة القاهرة", "جامعة بغداد", "جامعة دمشق"], "Baris الجامعة menyebut جامعة القاهرة."],
  ]),
  ...read(R_FORM, 1, "دعوة\nحفلة عيد ميلاد مريم\nيوم السبت، الساعة الخامسة مساء\nفي بيت مريم، شارع الزيتون", [
    ["ما المناسبة؟", ["عيد ميلاد", "حفلة زواج", "حفلة نجاح"], "دعوة = undangan; حفلة عيد ميلاد = pesta ulang tahun."],
  ]),
  ...read(R_FORM, 2, "استمارة تسجيل\nالاسم: سارة\nاسم العائلة: منصور\nالعمر: ثلاثون سنة\nالمدينة: بيروت\nاللغات: العربية، الفرنسية، الإنجليزية", [
    ["كم لغة تتكلم سارة؟", ["ثلاث لغات", "لغتين", "أربع لغات"], "Baris اللغات menyebut tiga bahasa: Arab, Prancis, dan Inggris."],
    ["أين تسكن سارة؟", ["في بيروت", "في باريس", "في لندن"], "المدينة: بيروت. Bahasa Prancis dan Inggris adalah bahasa yang ia kuasai, bukan kotanya."],
  ]),
  ...read(R_FORM, 2, "فندق النخيل\nالغرفة: اثنا عشر\nعدد الأشخاص: اثنان\nالوصول: يوم الأحد\nالمغادرة: يوم الأربعاء", [
    ["ما رقم الغرفة؟", ["اثنا عشر", "اثنان", "عشرون"], "الغرفة: اثنا عشر = kamar 12. اثنان adalah jumlah orang."],
    ["كم ليلة سيبقى الضيوف في الفندق؟", ["ثلاث ليال", "أربع ليال", "ليلتين"], "Datang Ahad, pergi Rabu: malam Ahad, Senin, dan Selasa, jadi tiga malam."],
  ]),
  ...read(R_FORM, 3, "برنامج يوم الاثنين\nالساعة الثامنة: درس الرياضيات\nالساعة العاشرة: درس اللغة العربية\nالساعة الثانية عشرة: الغداء\nالساعة الثانية: الرياضة", [
    ["ماذا بعد درس اللغة العربية؟", ["الغداء", "الرياضة", "درس الرياضيات"], "Pelajaran bahasa Arab pukul 10, lalu makan siang (الغداء) pukul 12."],
    ["متى درس الرياضيات؟", ["في الساعة الثامنة", "في الساعة العاشرة", "في الساعة الثانية"], "الرياضيات = matematika, pukul delapan. Jangan tertukar dengan الرياضة (olahraga) pukul dua."],
  ]),
];

// ---------- فهم المقروء: رسائل قصيرة ----------

const notes: Question[] = [
  ...read(R_MSG, 1, "أمي، أنا في المكتبة. أرجع في الساعة الخامسة.\nسلمى", [
    ["أين سلمى الآن؟", ["في المكتبة", "في البيت", "في المدرسة"], "أنا في المكتبة = saya di perpustakaan."],
  ]),
  ...read(R_MSG, 1, "أحمد، الخبز على الطاولة والحليب في الثلاجة.\nأبوك", [
    ["أين الحليب؟", ["في الثلاجة", "على الطاولة", "في السوق"], "الحليب في الثلاجة = susu di kulkas. Yang di atas meja adalah roti."],
  ]),
  ...read(R_MSG, 2, "مرحبا يا خالد، أنا مريض اليوم ولا أذهب إلى العمل. أنا في البيت.\nسمير", [
    ["لماذا لا يذهب سمير إلى العمل؟", ["لأنه مريض", "لأنه مسافر", "لأن اليوم عطلة"], "أنا مريض اليوم = saya sakit hari ini."],
    ["أين سمير الآن؟", ["في البيت", "في العمل", "في المستشفى"], "أنا في البيت = saya di rumah. Rumah sakit tidak disebut."],
  ]),
  ...read(R_MSG, 2, "عزيزتي هند،\nأنا الآن في دمشق مع أختي. الجو بارد، والفندق جميل. أراك يوم الأحد.\nليلى", [
    ["مع من ليلى في دمشق؟", ["مع أختها", "مع أمها", "مع صديقتها"], "مع أختي = bersama saudara perempuan saya."],
    ["كيف الجو في دمشق؟", ["بارد", "حار", "ممطر"], "الجو بارد = cuacanya dingin."],
  ]),
  ...read(R_MSG, 3, "مرحبا يا عمر،\nالدرس اليوم في القاعة رقم خمسة، لا في القاعة رقم اثنين. الأستاذ يصل في الساعة العاشرة.\nرامي", [
    ["أين الدرس اليوم؟", ["في القاعة رقم خمسة", "في القاعة رقم اثنين", "في القاعة رقم عشرة"], "لا في القاعة رقم اثنين = bukan di ruang 2. Ruangan hari ini nomor 5."],
    ["متى يصل الأستاذ؟", ["في الساعة العاشرة", "في الساعة الثانية", "في الساعة الخامسة"], "الأستاذ يصل في الساعة العاشرة = guru datang pukul sepuluh. Lima dan dua adalah nomor ruangan."],
  ]),
  ...read(R_MSG, 3, "يا نادية،\nأنا الآن في السوق. في البيت خبز، لكن ليس عندنا أرز ولا شاي. هل تريدين شيئا آخر؟\nأمك", [
    ["ماذا ليس في البيت؟", ["الأرز والشاي", "الخبز", "الخبز والشاي"], "ليس عندنا أرز ولا شاي = kita tidak punya beras dan teh. Roti masih ada (في البيت خبز)."],
  ]),
];

// ---------- التراكيب: الضمائر والإشارة ----------

const pronouns: Question[] = [
  tr(T_PRON, 1, "______ طالبٌ، وأنا من مصرَ.", ["أنا", "أنتِ", "هي"], "Kalimat kedua وأنا من مصر menunjukkan pembicara sendiri, dan طالبٌ berbentuk mudzakkar: أنا طالبٌ. أنتِ dan هي untuk perempuan."),
  tr(T_PRON, 1, "هذا ______.", ["بابٌ", "سيّارةٌ", "غرفةٌ"], "هذا dipakai untuk benda mudzakkar: هذا بابٌ. سيّارة dan غرفة berakhiran ة (muannats), jadi memakai هذه."),
  tr(T_PRON, 1, "______ مدرسةٌ كبيرةٌ.", ["هذه", "هذا", "هؤلاء"], "مدرسة muannats tunggal, jadi isim isyarahnya هذه. هؤلاء untuk jamak."),
  tr(T_PRON, 1, "______ خالدٌ، وأنا طالبٌ.", ["اسمي", "اسمُكِ", "اسمُها"], "Pembicara memperkenalkan diri (وأنا طالبٌ), dan خالد nama laki-laki: اسمي خالدٌ. Akhiran ـي = milik saya."),
  tr(T_PRON, 2, "هذه أختي، ______ ممرضةٌ.", ["هي", "هو", "هم"], "أختي perempuan tunggal, jadi kata gantinya هي. ممرضةٌ juga berbentuk muannats."),
  tr(T_PRON, 2, "يا سارةُ، أين ______؟", ["أنتِ", "أنتَ", "أنتم"], "Sarah perempuan dan seorang diri, jadi 'kamu' untuknya أنتِ (dengan kasrah). أنتَ untuk laki-laki, أنتم untuk banyak orang."),
  tr(T_PRON, 2, "هؤلاء ______.", ["طلابٌ", "طالبٌ", "طالبةٌ"], "هؤلاء = mereka ini (jamak), jadi kata bendanya jamak: طلابٌ. طالب dan طالبة tunggal."),
  tr(T_PRON, 3, "هذا أبي، وهذه ______.", ["سيّارتُه", "سيّارتُها", "سيّارتُهم"], "Pemiliknya أبي (laki-laki tunggal), jadi akhiran milik yang cocok ـه: سيّارتُه (mobilnya). ـها untuk perempuan, ـهم untuk jamak."),
  tr(T_PRON, 3, "أنا وأخي في الجامعةِ. ______ طالبانِ.", ["نحن", "هما", "أنتما"], "أنا وأخي (saya dan saudara saya) termasuk pembicara, jadi kata gantinya نحن (kami). هما = mereka berdua, أنتما = kalian berdua."),
];

// ---------- التراكيب: المذكر والمؤنث ----------

const gender: Question[] = [
  tr(T_GEN, 1, "الولدُ طويلٌ، والبنتُ ______.", ["طويلةٌ", "طويلٌ", "طِوالٌ"], "Kata sifat mengikuti jenis kata bendanya. البنت muannats, jadi sifatnya diberi ة: طويلةٌ."),
  tr(T_GEN, 1, "هذه ______ جديدةٌ.", ["حقيبةٌ", "قلمٌ", "كتابٌ"], "هذه dan جديدةٌ sama-sama muannats, jadi kata bendanya juga muannats: حقيبةٌ (tas). قلم dan كتاب mudzakkar."),
  tr(T_GEN, 1, "أبي مهندسٌ، وأمّي ______.", ["مهندسةٌ", "مهندسٌ", "مهندسونَ"], "Nama pekerjaan untuk perempuan biasanya ditambah ة: مهندس → مهندسة."),
  tr(T_GEN, 2, "هو مصريٌّ، وهي ______.", ["مصريّةٌ", "مصريٌّ", "مصريّونَ"], "Kata nisbah (asal) untuk perempuan berakhiran ـيّة: مصريّ → مصريّة. مصريّون untuk jamak laki-laki."),
  tr(T_GEN, 2, "عندي ______ واحدةٌ.", ["أختٌ", "أخٌ", "إخوةٌ"], "واحدةٌ muannats, jadi kata bendanya juga muannats: أختٌ واحدةٌ. Untuk أخ dipakai واحدٌ."),
  tr(T_GEN, 2, "سيّارتي ______.", ["حمراءُ", "أحمرُ", "حُمْرٌ"], "Warna berpola أفعل untuk mudzakkar dan فعلاء untuk muannats: أحمر → حمراء. سيّارة muannats, jadi حمراءُ."),
  tr(T_GEN, 3, "الشمسُ ______ اليومَ.", ["حارّةٌ", "حارٌّ", "حارّونَ"], "الشمس muannats walau tanpa ة (muannats ma'nawi), jadi sifatnya حارّةٌ."),
  tr(T_GEN, 3, "مصرُ ______ كبيرةٌ.", ["دولةٌ", "بلدٌ", "وطنٌ"], "Sifat كبيرةٌ berbentuk muannats, jadi kata bendanya harus muannats: دولةٌ. بلد dan وطن mudzakkar (بلدٌ كبيرٌ)."),
  tr(T_GEN, 3, "الطالباتُ ______.", ["مجتهداتٌ", "مجتهدونَ", "مجتهدٌ"], "Sifat untuk jamak perempuan (berakal) juga jamak muannats: الطالباتُ مجتهداتٌ. مجتهدون untuk jamak laki-laki."),
];

// ---------- التراكيب: الأفعال ----------

const verbs: Question[] = [
  tr(T_VERB, 1, "أنا ______ في بيتٍ صغيرٍ.", ["أسكنُ", "تسكنُ", "يسكنُ"], "Untuk أنا, fi'il mudhari' diawali hamzah: أسكنُ (saya tinggal). تـ untuk kamu/dia perempuan, يـ untuk dia laki-laki."),
  tr(T_VERB, 1, "هو ______ الشايَ.", ["يشربُ", "أشربُ", "نشربُ"], "Untuk هو, fi'il mudhari' diawali ya': يشربُ."),
  tr(T_VERB, 1, "هي ______ الكتابَ.", ["تقرأُ", "يقرأُ", "أقرأُ"], "Untuk هي, fi'il mudhari' diawali ta': تقرأُ."),
  tr(T_VERB, 2, "نحن ______ العربيةَ.", ["ندرسُ", "يدرسُ", "تدرسينَ"], "Untuk نحن, fi'il mudhari' diawali nun: ندرسُ."),
  tr(T_VERB, 2, "أمسِ ______ إلى السوقِ.", ["ذهبتُ", "أذهبُ", "سأذهبُ"], "أمسِ = kemarin, jadi dipakai fi'il madhi: ذهبتُ (saya pergi). أذهبُ untuk sekarang, سأذهبُ untuk nanti."),
  tr(T_VERB, 2, "غدًا ______ جدّتي.", ["سأزورُ", "زرتُ", "زارتْ"], "غدًا = besok, jadi dipakai سـ + mudhari': سأزورُ (saya akan mengunjungi). زرتُ dan زارتْ untuk masa lalu."),
  tr(T_VERB, 2, "هل ______ القهوةَ يا مريمُ؟", ["تحبّينَ", "تحبُّ", "يحبُّ"], "Untuk 'kamu' perempuan (أنتِ), mudhari' berbentuk تـ…ـينَ: تحبّينَ. تحبُّ untuk kamu laki-laki."),
  tr(T_VERB, 3, "أمسِ ______ فاطمةُ إلى المدرسةِ مبكّرًا.", ["ذهبتْ", "ذهبَ", "تذهبُ"], "Kemarin (أمسِ) → madhi, dan pelakunya Fatimah (perempuan) → ditambah ta' sukun: ذهبتْ."),
  tr(T_VERB, 3, "الأولادُ ______ في الحديقةِ الآنَ.", ["يلعبونَ", "يلعبُ", "لعبوا"], "الآنَ = sekarang (mudhari'), dan subjeknya jamak laki-laki yang disebut sebelum fi'il: يلعبونَ. لعبوا untuk masa lalu."),
];

// ---------- التراكيب: السؤال وحروف الجر ----------

const questions: Question[] = [
  tr(T_ASK, 1, "______ اسمُكَ؟ (الجواب: اسمي عليّ.)", ["ما", "مَن", "أين"], "Untuk menanyakan nama dipakai ما: ما اسمُكَ؟ (siapa namamu?)."),
  tr(T_ASK, 1, "______ تسكنُ؟ (الجواب: أسكنُ في عمّانَ.)", ["أين", "متى", "كم"], "Jawabannya tempat (في عمّان), jadi kata tanyanya أين (di mana)."),
  tr(T_ASK, 1, "______ هذا؟ (الجواب: هذا أخي.)", ["مَن", "ما", "كم"], "Jawabannya orang (أخي), jadi kata tanyanya مَن (siapa). ما untuk benda."),
  tr(T_ASK, 2, "______ أخًا عندكَ؟ (الجواب: عندي أخوانِ.)", ["كم", "ما", "مَن"], "Jawabannya jumlah, jadi kata tanyanya كم. Setelah كم, kata bendanya tunggal dan manshub: كم أخًا؟"),
  tr(T_ASK, 2, "______ تذهبُ إلى الجامعةِ؟ (الجواب: في الساعةِ الثامنةِ.)", ["متى", "أين", "كم"], "Jawabannya waktu (pukul delapan), jadi kata tanyanya متى (kapan)."),
  tr(T_ASK, 2, "أذهبُ ______ المدرسةِ كلَّ يومٍ.", ["إلى", "في", "على"], "ذهب إلى = pergi ke. إلى menunjukkan arah tujuan."),
  tr(T_ASK, 2, "أنا ______ إندونيسيا.", ["من", "إلى", "على"], "من menunjukkan asal: أنا من إندونيسيا (saya dari Indonesia)."),
  tr(T_ASK, 3, "______ تدرسُ العربيةَ؟ (الجواب: لأنّي أحبُّها.)", ["لماذا", "ماذا", "متى"], "Jawabannya alasan (لأنّي…), jadi kata tanyanya لماذا (mengapa). ماذا menanyakan apa."),
  gap({
    task: T_ASK,
    level: 3,
    prompt: "Pilih huruf jar yang tepat.",
    text: "أسكنُ [0] بيتٍ صغيرٍ [1] أسرتي.",
    gaps: [
      ["في", "على", "إلى"],
      ["مع", "عن", "إلى"],
    ],
    explain: "سكن في = tinggal di. مع = bersama: أسكن في بيت صغير مع أسرتي (saya tinggal di rumah kecil bersama keluarga).",
  }),
];

// ---------- كتابي: نص سردي ----------

const stories: Question[] = [
  story(
    1,
    "الصورة الأولى: امرأة في السوق تشتري الخضار والفواكه. الصورة الثانية: المرأة نفسها في المطبخ تطبخ، وابنها يجلس إلى الطاولة.",
    "Fi'il untuk pelaku perempuan memakai ت: تذهب، تشتري، تطبخ.",
    "هذه السيدة اسمها مريم. في الصباح تذهب مريم إلى السوق. تشتري الطماطم والبطاطس والتفاح والموز. السوق كبير وفيه ناس كثيرون. بعد ذلك ترجع إلى البيت. في المطبخ تطبخ الغداء لأسرتها. ابنها علي يجلس إلى الطاولة وينتظر. علي جائع جدا، والطعام لذيذ.",
  ),
  story(
    1,
    "الصورة الأولى: ولد في سريره، والساعة تشير إلى السادسة والنصف، وأمه تفتح النافذة. الصورة الثانية: الولد في الفصل يرفع يده، والمعلمة أمام السبورة.",
    "Menyebut jam dengan في الساعة + bilangan tingkat: في الساعة السادسة والنصف.",
    "هذا يوسف. عمره تسع سنوات. في الساعة السادسة والنصف تفتح أمه النافذة وتقول: صباح الخير يا يوسف! يستيقظ يوسف ويغسل وجهه ويأكل الفطور. ثم يذهب إلى المدرسة مع أخيه. في الفصل يجلس يوسف أمام المعلمة. المعلمة تسأل سؤالا، ويوسف يرفع يده ويجيب.",
  ),
  story(
    2,
    "الصورة الأولى: أب وأم وطفلان في سيارة، والسماء زرقاء. الصورة الثانية: الأسرة نفسها تجلس على العشب في حديقة كبيرة وتأكل.",
    "Memakai fi'il madhi sederhana untuk kejadian yang sudah lewat: ذهبت الأسرة، جلسوا، أكلوا.",
    "يوم الجمعة الماضي كان الجو جميلا. ذهبت أسرة سالم إلى الحديقة الكبيرة بالسيارة. في الحديقة جلس الأب والأم على العشب، ولعب الطفلان بالكرة. في الساعة الواحدة أكلوا الخبز والدجاج والفواكه، وشربوا العصير. بعد الظهر رجعوا إلى البيت. كان يوما سعيدا جدا.",
  ),
  story(
    2,
    "الصورة الأولى: رجل في محطة القطار ومعه حقيبة، وعلى اللوحة «الإسكندرية». الصورة الثانية: الرجل نفسه على شاطئ البحر مع صديقه، وهما يأكلان السمك.",
    "Menyebut tempat dan teman dengan في، إلى، مع.",
    "هذا حسن. حسن موظف في القاهرة. يوم الخميس ذهب حسن إلى محطة القطار ومعه حقيبة صغيرة. ركب القطار إلى الإسكندرية. في الإسكندرية انتظره صديقه كريم في المحطة. ذهبا معا إلى البحر. الجو هناك جميل وليس حارا. في المساء أكلا السمك في مطعم قرب الشاطئ.",
  ),
  story(
    3,
    "الصورة الأولى: بنت في المكتبة تبحث عن كتاب، والموظف يساعدها. الصورة الثانية: البنت في غرفتها في الليل تقرأ الكتاب، وقطتها نائمة بجانبها.",
    "Menutup cerita dengan perasaan sederhana: هي سعيدة، الكتاب جميل جدا.",
    "أمس بعد المدرسة ذهبت نور إلى مكتبة الحي. أرادت كتابا عن الحيوانات، لكنها لم تجده. سألت الموظف، فساعدها ووجد لها كتابا جميلا فيه صور كثيرة. أخذت نور الكتاب ورجعت إلى البيت. في الليل جلست على سريرها وقرأت الكتاب. قطتها الصغيرة نامت بجانبها. نور سعيدة جدا بالكتاب.",
  ),
];

// ---------- كتابي: رد على رسالة ----------

const replies: Question[] = [
  reply(
    1,
    "مرحبا!\nاسمي ماريا، وأنا من إسبانيا. عمري عشرون سنة، وأنا طالبة. أحب الموسيقى والقراءة. وأنت؟ ما اسمك؟ من أين أنت؟ ماذا تحب؟\nماريا",
    "رد على رسالة ماريا (50–100 كلمة): اكتب اسمك وبلدك وعمرك وعملك أو دراستك وما تحب، واسألها سؤالا واحدا.",
    [
      "Salam pembuka dan penutup sederhana (مرحبا يا…، مع السلامة).",
      "Memperkenalkan diri: nama, asal, umur, pekerjaan atau studi.",
      "Menyebut kesukaan dengan أحب + kata benda.",
      "Satu pertanyaan untuk Maria.",
    ],
    "مرحبا يا ماريا،\nشكرا على رسالتك. اسمي أحمد، وأنا من إندونيسيا. أسكن في مدينة باندونغ مع أسرتي. عمري اثنتان وعشرون سنة، وأنا طالب في الجامعة. أدرس اللغة العربية والتاريخ. في أسرتي خمسة أشخاص: أبي وأمي وأختان وأنا. أحب كرة القدم والطبخ كثيرا، وأحب الموسيقى أيضا. ما موسيقاك المفضلة؟ ومن مطربك المفضل؟\nمع السلامة،\nأحمد",
  ),
  reply(
    1,
    "مرحبا،\nعندي حفلة صغيرة في بيتي يوم السبت في المساء. هل أنت حر؟ تعال مع أخيك!\nصديقك،\nسامي",
    "رد على رسالة سامي (50–100 كلمة): قل إنك ستأتي، واسأل عن الساعة وعنوان البيت، وقل ماذا ستحضر معك.",
    [
      "Menerima undangan dan berterima kasih (شكرا على الدعوة، سآتي).",
      "Dua pertanyaan: jam berapa (في أي ساعة؟) dan alamat (أين بيتك؟).",
      "Menyebut apa yang akan kamu bawa: سأحضر معي….",
    ],
    "مرحبا يا سامي،\nشكرا على الدعوة! نعم، أنا حر يوم السبت، وسآتي مع أخي مراد. في أي ساعة الحفلة؟ أنا أعمل يوم السبت حتى الساعة الخامسة. وأين بيتك بالضبط؟ هل هو قريب من الجامعة؟ سأحضر معي كعكة بالشوكولاتة من المخبز الذي تحبه، وأخي يحضر العصير والفواكه. إلى اللقاء يوم السبت!\nصديقك،\nعادل",
  ),
  reply(
    2,
    "أهلا!\nسمعت أنك تدرس الآن في مدرسة لغة جديدة. كيف المدرسة؟ من معلمك؟ كم طالبا في الفصل؟\nأختك،\nليلى",
    "رد على رسالة ليلى (50–100 كلمة): صف المدرسة، واكتب عن المعلم والطلاب، وقل متى تدرس.",
    [
      "Mendeskripsikan sekolah dengan kata sifat yang sesuai jenis (مدرسة كبيرة، مكتبة صغيرة).",
      "Menjawab ketiga pertanyaan Laila.",
      "Menyebut hari belajar: الأحد، الثلاثاء، الخميس.",
    ],
    "أهلا يا ليلى،\nنعم، أدرس الآن في مدرسة لغة جديدة في وسط المدينة. المدرسة كبيرة وجميلة، وفيها مكتبة ومقهى صغير. أدرس اللغة العربية ثلاثة أيام في الأسبوع: الأحد والثلاثاء والخميس. معلمتي اسمها الأستاذة سلوى، وهي من الأردن. هي لطيفة جدا وتتكلم ببطء. في الفصل اثنا عشر طالبا من بلاد كثيرة. أحب المدرسة كثيرا.\nأختك،\nدينا",
  ),
  reply(
    2,
    "مرحبا!\nماذا تفعل في يوم العطلة؟ أنا أنام كثيرا وأشاهد التلفاز. هل تخرج مع أصدقائك؟\nسارة",
    "رد على رسالة سارة (50–100 كلمة): قل ماذا تفعل في يوم العطلة في الصباح وبعد الظهر وفي المساء، واقترح عليها شيئا تفعلانه معا.",
    [
      "Kegiatan disusun menurut waktu: في الصباح، بعد الظهر، في المساء.",
      "Fi'il mudhari' untuk kebiasaan: أستيقظ، أذهب، ألعب.",
      "Satu ajakan sederhana: ما رأيك أن…؟",
    ],
    "مرحبا يا سارة،\nيوم العطلة عندي هو يوم الأحد. في الصباح أستيقظ في الساعة الثامنة، وأشرب القهوة مع أمي. بعد ذلك أذهب إلى السوق أو أرتب غرفتي. بعد الظهر ألعب كرة السلة مع أصدقائي في النادي. وفي المساء أقرأ كتابا أو أشاهد فيلما مع أخي. ما رأيك أن نذهب معا إلى السينما يوم الأحد القادم؟\nمع السلامة،\nهند",
  ),
  reply(
    3,
    "إلى الطلاب الجدد:\nمرحبا بكم في مدرسة النور للغة العربية. نرجو أن تكتبوا لنا رسالة قصيرة: من أنتم؟ لماذا تدرسون العربية؟ وفي أي وقت تستطيعون الحضور: في الصباح أم في المساء؟\nإدارة المدرسة",
    "اكتب ردا إلى إدارة المدرسة (50–100 كلمة): عرف بنفسك، وقل لماذا تدرس العربية، وفي أي أيام وأوقات تستطيع الحضور، واسأل سؤالا واحدا عن الدروس.",
    [
      "Salam pembuka dan penutup yang sopan (السلام عليكم، شكرا).",
      "Alasan belajar dengan لأني أريد أن….",
      "Hari dan jam yang jelas, dengan لذلك untuk menghubungkan sebab dan akibat.",
      "Satu pertanyaan tentang kelas.",
    ],
    "السلام عليكم،\nاسمي رينا، وأنا من إندونيسيا. عمري ثلاثون سنة، وأنا ممرضة في مستشفى كبير. أدرس العربية لأني أريد أن أقرأ الكتب العربية، وأريد أن أعمل في بلد عربي في المستقبل. أعمل في الصباح، لذلك أستطيع الحضور في المساء بعد الساعة السادسة، يوم الاثنين ويوم الأربعاء. هل الكتب موجودة في المدرسة، أم أشتريها من المكتبة؟\nشكرا،\nرينا",
  ),
];

// ---------- شفهي: مقابلة موجهة ----------

const interviews: Question[] = [
  interview(
    1,
    "عرّف بنفسك: ما اسمك؟ كم عمرك؟ من أين أنت؟ أين تسكن؟",
    [
      "Kalimat pendek dan lengkap: اسمي…، عمري…، أنا من…، أسكن في….",
      "Menyebut umur dengan benar (عمري عشرون سنة).",
      "Bila belum paham pertanyaannya, minta diulang: من فضلك، أعد السؤال.",
    ],
    "السلام عليكم. اسمي فاطمة. عمري خمس وعشرون سنة. أنا من إندونيسيا، من مدينة سورابايا. أسكن الآن في جاكرتا مع أختي في شقة صغيرة. أنا موظفة في بنك، وأدرس اللغة العربية في المساء.",
  ),
  interview(
    1,
    "حدثنا عن أسرتك: كم شخصا في أسرتك؟ من هم؟ ماذا يعملون؟",
    [
      "Menyebut jumlah anggota keluarga: في أسرتي… أشخاص.",
      "Memakai akhiran milik: أبي، أمي، أخي، أختي.",
      "Pekerjaan sesuai jenis: هو معلم / هي معلمة.",
    ],
    "في أسرتي ستة أشخاص: أبي وأمي وأخي وأختان وأنا. أبي اسمه محمد، وهو معلم. أمي اسمها عائشة، وهي ربة بيت. أخي طالب في الجامعة. أختاي صغيرتان، وهما في المدرسة. أحب أسرتي كثيرا.",
  ),
  interview(
    2,
    "ماذا تفعل كل يوم؟ متى تستيقظ؟ ماذا تأكل في الفطور؟ متى ترجع إلى البيت؟",
    [
      "Fi'il mudhari' untuk kebiasaan: أستيقظ، آكل، أذهب، أرجع.",
      "Jam disebut dengan في الساعة… (الخامسة والنصف، الثامنة).",
      "Urutan sederhana dengan ثم dan بعد ذلك.",
    ],
    "أستيقظ كل يوم في الساعة الخامسة والنصف. أصلي، ثم آكل الفطور: الخبز والبيض، وأشرب الشاي. في الساعة السابعة أذهب إلى العمل بالدراجة النارية. أعمل في مكتب من الثامنة إلى الرابعة، وأرجع إلى البيت في الساعة الخامسة. في المساء أشاهد التلفاز، وأنام في الساعة العاشرة.",
  ),
  interview(
    2,
    "صف غرفتك: ماذا يوجد فيها؟ ما لونها؟ هل هي كبيرة أم صغيرة؟",
    [
      "Memakai فيها… untuk menyebut isi kamar.",
      "Kata sifat yang cocok dengan jenis kata benda (غرفتي صغيرة، سرير كبير).",
      "Menyebut letak dengan على، بجانب، أمام.",
    ],
    "غرفتي صغيرة لكنها جميلة. لونها أزرق. فيها سرير وطاولة وكرسي ومكتبة صغيرة. على الطاولة حاسوب ومصباح. بجانب السرير نافذة كبيرة، ومن النافذة أرى الحديقة. أحب غرفتي لأنها هادئة.",
  ),
  interview(
    3,
    "ماذا تحب؟ ما طعامك المفضل؟ ما لونك المفضل؟ ماذا تفعل في يوم العطلة؟",
    [
      "Menyebut kesukaan dengan أحب dan …المفضل / …المفضلة.",
      "Menjawab keempat pertanyaan.",
      "Satu kalimat negatif: لا أحب….",
    ],
    "أحب الطبخ والسباحة. طعامي المفضل هو الأرز المقلي مع الدجاج، وأحب الشاي بالحليب. لوني المفضل هو الأخضر. في يوم العطلة أنام قليلا، ثم أذهب إلى السوق مع أمي. في المساء ألعب كرة الريشة مع أصدقائي. لا أحب التلفاز كثيرا.",
  ),
];

// ---------- شفهي: لعب الأدوار ----------

const roles: Question[] = [
  role(
    1,
    "أنت في مقهى. سلم على النادل، واطلب مشروبا وشيئا تأكله، واسأل عن السعر.",
    [
      "Salam dan permintaan sopan: من فضلك، أريد….",
      "Menyebut minuman dan makanan.",
      "Menanyakan harga (كم الثمن؟) lalu berterima kasih.",
    ],
    "مساء الخير. من فضلك، أريد شايا بالنعناع. هل عندكم كعك؟ طيب، أريد قطعة كعك بالتمر، من فضلك. كم الثمن؟ عشرة دراهم؟ تفضل. شكرا جزيلا.",
  ),
  role(
    1,
    "أنت في الشارع ولا تعرف أين محطة الحافلات. اسأل رجلا عن الطريق، واسأله هل المحطة قريبة أم بعيدة.",
    [
      "Membuka dengan sopan: عفوا يا سيدي / من فضلك.",
      "Bertanya dengan أين dan هل… أم…؟",
      "Mengulang petunjuk jalan untuk memastikan, lalu berterima kasih.",
    ],
    "عفوا يا سيدي، أين محطة الحافلات، من فضلك؟ مستقيما، ثم إلى اليمين؟ هل المحطة قريبة أم بعيدة؟ خمس دقائق ماشيا؟ ممتاز. وهل الحافلة رقم عشرة تذهب إلى الجامعة؟ شكرا جزيلا. مع السلامة.",
  ),
  role(
    2,
    "أنت في محطة القطار. اشتر تذكرة إلى مدينة أخرى: قل إلى أين تسافر ومتى، واسأل عن الساعة والسعر ورقم الرصيف.",
    [
      "Menyebut tujuan dan waktu: أريد تذكرة إلى…، اليوم في الصباح.",
      "Tiga pertanyaan: متى يغادر القطار؟ كم ثمن التذكرة؟ من أي رصيف؟",
      "Mengulang jawaban petugas untuk memastikan.",
    ],
    "صباح الخير. أريد تذكرة إلى فاس، من فضلك. اليوم، في الصباح. متى يغادر القطار؟ في الساعة العاشرة؟ طيب. كم ثمن التذكرة؟ تذكرة واحدة، ذهاب فقط. ومن أي رصيف يغادر القطار؟ الرصيف رقم ثلاثة. شكرا لك.",
  ),
  role(
    2,
    "أنت في محل ملابس وتريد قميصا. قل للبائع ما اللون والمقاس الذي تريده، واسأل عن السعر.",
    [
      "Menyebut warna dan ukuran: أريد قميصا أبيض، المقاس متوسط.",
      "Menanyakan harga dan menanggapinya (غال قليلا).",
      "Memutuskan: آخذه / لا، شكرا.",
    ],
    "مرحبا. أريد قميصا، من فضلك. هل عندكم قميص أبيض؟ لا؟ إذن أزرق. المقاس متوسط. هذا جميل. كم سعره؟ مئة وعشرون؟ هذا غال قليلا. وهذا القميص الأخضر؟ ثمانون؟ طيب، آخذه. شكرا.",
  ),
  role(
    3,
    "أنت في استقبال فندق وتريد غرفة. قل كم شخصا أنتم وكم ليلة ستبقون، واسأل عن السعر والفطور ورقم الغرفة.",
    [
      "Menyebut jumlah orang dan malam: غرفة لشخصين، لليلتين.",
      "Pertanyaan dengan هل dan كم dan متى.",
      "Menutup dengan sopan dan mengulang nomor kamar.",
    ],
    "مساء الخير. أريد غرفة لشخصين، من فضلك، لليلتين: الليلة والليلة القادمة. هل عندكم غرفة فارغة؟ كم سعر الليلة؟ وهل الفطور مع السعر؟ ومتى الفطور؟ من السابعة إلى العاشرة. ممتاز. ما رقم الغرفة؟ مئة وخمسة. شكرا جزيلا.",
  ),
];

export const cimaA1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...expressions,
    ...numbers,
    ...dialogues,
    ...signs,
    ...forms,
    ...notes,
    ...pronouns,
    ...gender,
    ...verbs,
    ...questions,
    ...stories,
    ...replies,
    ...interviews,
    ...roles,
  ],
  taskGroups: [
    { name: "فهم المسموع", tasks: [L_EXPR, L_NUM, L_DLG] },
    { name: "فهم المقروء", tasks: [R_SIGN, R_FORM, R_MSG] },
    { name: "التراكيب", tasks: [T_PRON, T_GEN, T_VERB, T_ASK] },
    { name: "التعبير الكتابي", tasks: [W_STORY, W_REPLY] },
    { name: "التعبير الشفهي", tasks: [S_INTERVIEW, S_ROLE] },
  ],
  taskAlias: {
    "Tâche 1: نص سردي من صورتين": W_STORY,
    "Tâche 2: الرد على رسالة": W_REPLY,
    "Tâche 1: مقابلة موجهة": S_INTERVIEW,
    "Tâche 2: لعب الأدوار": S_ROLE,
  },
};
