import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal HSK 1 (format ujian yang berlaku: 听力 dan 阅读, masing-masing empat
 * bagian). Bertahap dari Dasar (kata dan frasa) ke Menengah (kalimat pendek)
 * dan Mahir (kalimat dengan angka, waktu, atau kesimpulan kecil). Kosakata
 * dijaga di dalam daftar HSK 1. Gambar di ujian asli diganti deskripsi teks.
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi.
 */

type Lv = 1 | 2 | 3;

const TF = ["Sesuai (✓)", "Tidak sesuai (✗)"];

/** Benar/salah dengan urutan opsi tetap: `ok` = sesuai. */
const tf = (task: string, level: Lv, q: { audio?: string; passage?: string; prompt: string; ok: boolean; explain: string }): Question => ({
  type: "mc",
  task,
  level,
  audio: q.audio,
  passage: q.passage,
  prompt: q.prompt,
  explain: q.explain,
  options: TF,
  answer: q.ok ? 0 : 1,
});

const L_TF = "听力: 判断对错";
const L_PIC = "听力: 看图选择";
const L_DLG = "听力: 对话理解";
const L_SEN = "听力: 听短文";
const R_TF = "阅读: 看图判断";
const R_PIC = "阅读: 看图选择";
const R_QA = "阅读: 问答配对";
const R_GAP = "阅读: 选词填空";

const SEE = "Apakah audio sesuai dengan gambar?";
const PICK = "Gambar mana yang sesuai dengan audio?";

// ---------- 听力 第一部分: 判断对错 ----------

const listenTf: Question[] = [
  // Dasar: kata atau frasa
  tf(L_TF, 1, { audio: "喝茶", prompt: `Gambar: seorang laki-laki sedang minum teh. ${SEE}`, ok: true, explain: "喝茶 (hē chá) = minum teh, sama dengan gambar." }),
  tf(L_TF, 1, { audio: "看电视", prompt: `Gambar: dua anak sedang membaca buku. ${SEE}`, ok: false, explain: "看电视 (kàn diànshì) = menonton televisi. Membaca buku adalah 看书 (kàn shū)." }),
  tf(L_TF, 1, { audio: "下雨了", prompt: `Gambar: hujan turun di jalan, orang-orang memakai payung. ${SEE}`, ok: true, explain: "下雨 (xià yǔ) = hujan turun." }),
  // Menengah: kalimat pendek
  tf(L_TF, 2, { audio: "我的猫在椅子下面。", prompt: `Gambar: seekor kucing tidur di atas meja. ${SEE}`, ok: false, explain: "椅子下面 (yǐzi xiàmiàn) = di bawah kursi, bukan di atas meja (桌子上 zhuōzi shang)." }),
  tf(L_TF, 2, { audio: "她在医院工作。", prompt: `Gambar: seorang perempuan berjas putih bekerja di rumah sakit. ${SEE}`, ok: true, explain: "医院 (yīyuàn) = rumah sakit; 工作 (gōngzuò) = bekerja." }),
  tf(L_TF, 2, { audio: "我坐出租车去商店。", prompt: `Gambar: seorang laki-laki naik pesawat. ${SEE}`, ok: false, explain: "出租车 (chūzūchē) = taksi. Pesawat adalah 飞机 (fēijī)." }),
  // Mahir: pernyataan, perlu menangkap detail
  tf(L_TF, 3, { audio: "我昨天没去学校，我在家里睡觉。", prompt: "Pernyataan: 他昨天去学校了。", ok: false, explain: "没去 (méi qù) = tidak pergi. Kemarin ia tidur di rumah." }),
  tf(L_TF, 3, { audio: "现在十点二十分，我们十点四十分去看电影。", prompt: "Pernyataan: 现在十点四十分。", ok: false, explain: "现在 (xiànzài) = sekarang: pukul 10.20. Pukul 10.40 adalah waktu berangkat menonton film." }),
  tf(L_TF, 3, { audio: "王小姐在北京工作五年了，认识很多中国朋友。", prompt: "Pernyataan: 王小姐在中国工作。", ok: true, explain: "北京 (Běijīng) ada di Tiongkok, jadi Nona Wang bekerja di Tiongkok. 认识 (rènshi) = kenal." }),
];

// ---------- 听力 第二部分: 看图选择 ----------

const listenPic: Question[] = [
  // Dasar
  mc({ task: L_PIC, level: 1, audio: "我在吃苹果。", prompt: PICK, opts: ["Seseorang sedang makan apel", "Seseorang sedang minum air", "Seseorang sedang membeli buku"], explain: "吃苹果 (chī píngguǒ) = makan apel." }),
  mc({ task: L_PIC, level: 1, audio: "这是我的小狗。", prompt: PICK, opts: ["Seekor anjing kecil", "Seekor kucing kecil", "Sebuah cangkir kecil"], explain: "小狗 (xiǎo gǒu) = anjing kecil. Kucing adalah 猫 (māo)." }),
  mc({ task: L_PIC, level: 1, audio: "他在打电话。", prompt: PICK, opts: ["Seorang laki-laki sedang menelepon", "Seorang laki-laki sedang menulis", "Seorang laki-laki sedang tidur"], explain: "打电话 (dǎ diànhuà) = menelepon." }),
  // Menengah
  mc({ task: L_PIC, level: 2, audio: "桌子上有三本书。", prompt: PICK, opts: ["Tiga buku di atas meja", "Satu buku di atas kursi", "Tiga cangkir di atas meja"], explain: "三本书 (sān běn shū) = tiga buku; 桌子上 (zhuōzi shang) = di atas meja." }),
  mc({ task: L_PIC, level: 2, audio: "今天太冷了，我不想去商店。", prompt: PICK, opts: ["Seseorang berselimut di dalam rumah, di luar sangat dingin", "Seseorang berbelanja di toko", "Seseorang berkeringat di hari yang panas"], explain: "冷 (lěng) = dingin; 不想去 (bù xiǎng qù) = tidak ingin pergi, jadi ia tetap di rumah." }),
  mc({ task: L_PIC, level: 2, audio: "我女儿喜欢小猫。", prompt: PICK, opts: ["Seorang anak perempuan memeluk anak kucing", "Seorang anak laki-laki bermain dengan anjing", "Seorang ibu sedang memasak"], explain: "女儿 (nǚ'ér) = anak perempuan; 小猫 (xiǎo māo) = anak kucing." }),
  // Mahir: pilihan berbeda di satu detail
  mc({ task: L_PIC, level: 3, audio: "那个杯子太小了，我想买这个大的。", prompt: PICK, opts: ["Seseorang di toko menunjuk cangkir yang besar", "Seseorang di toko menunjuk cangkir yang kecil", "Seseorang minum dari cangkir besar di rumah"], explain: "杯子 (bēizi) = cangkir. Yang kecil ditolak; ia ingin membeli (买 mǎi) yang besar (大的 dà de)." }),
  mc({ task: L_PIC, level: 3, audio: "我爸爸不是老师，他是医生。", prompt: PICK, opts: ["Seorang ayah berjas dokter", "Seorang ayah mengajar di depan kelas", "Seorang ayah mengemudikan taksi"], explain: "不是老师 (bú shì lǎoshī) = bukan guru; 医生 (yīshēng) = dokter." }),
  mc({ task: L_PIC, level: 3, audio: "下午三点，我在学校前面看见了王老师。", prompt: PICK, opts: ["Bertemu guru di depan sekolah, jam menunjukkan pukul 3", "Bertemu guru di dalam kelas, jam menunjukkan pukul 3", "Bertemu guru di depan sekolah, jam menunjukkan pukul 8"], explain: "学校前面 (xuéxiào qiánmiàn) = di depan sekolah; 三点 (sān diǎn) = pukul tiga." }),
];

// ---------- 听力 第三部分: 对话理解 ----------

const listenDlg: Question[] = [
  // Dasar
  mc({ task: L_DLG, level: 1, audio: "男：你想吃什么？女：我想吃米饭。", prompt: "女的想吃什么？", opts: ["米饭", "苹果", "菜"], explain: "米饭 (mǐfàn) = nasi." }),
  mc({ task: L_DLG, level: 1, audio: "女：你家有几个人？男：三个，爸爸、妈妈和我。", prompt: "男的家有几个人？", opts: ["三个", "两个", "四个"], explain: "几个人 (jǐ ge rén) = berapa orang. Ayah, ibu, dan dia: 三个 (sān ge)." }),
  mc({ task: L_DLG, level: 1, audio: "男：你的猫呢？女：在桌子下面。", prompt: "猫在哪儿？", opts: ["在桌子下面", "在椅子上面", "在桌子上面"], explain: "下面 (xiàmiàn) = di bawah; 桌子 (zhuōzi) = meja." }),
  // Menengah
  mc({ task: L_DLG, level: 2, audio: "女：你明天去哪儿？男：我去北京看朋友。", prompt: "男的明天做什么？", opts: ["去北京看朋友", "在家里看书", "去医院看医生"], explain: "看朋友 (kàn péngyou) = mengunjungi teman." }),
  mc({ task: L_DLG, level: 2, audio: "男：这个杯子多少钱？女：十八块。", prompt: "杯子多少钱？", opts: ["十八块", "八十块", "十块"], explain: "十八 (shíbā) = 18; jangan tertukar dengan 八十 (bāshí) = 80." }),
  mc({ task: L_DLG, level: 2, audio: "女：你认识那个人吗？男：认识，他是我的汉语老师。", prompt: "那个人是做什么的？", opts: ["汉语老师", "学生", "医生"], explain: "认识 (rènshi) = kenal; 汉语老师 (Hànyǔ lǎoshī) = guru bahasa Mandarin." }),
  // Mahir
  mc({ task: L_DLG, level: 3, audio: "男：喂，你现在在学校吗？女：不在，我在商店买东西，下午回学校。", prompt: "女的现在在哪儿？", opts: ["商店", "学校", "家里"], explain: "不在 (bú zài) = tidak sedang di sana. Ia di 商店 (shāngdiàn) toko; sekolah baru sore nanti." }),
  mc({ task: L_DLG, level: 3, audio: "女：你女儿几岁了？男：七岁了。我儿子九岁。", prompt: "他女儿几岁了？", opts: ["七岁", "九岁", "十岁"], explain: "女儿 (nǚ'ér) anak perempuan berumur 7; 9 tahun adalah umur 儿子 (érzi) anak laki-laki." }),
  mc({ task: L_DLG, level: 3, audio: "男：今天天气怎么样？女：太热了，我想在家里看电视。", prompt: "女的想做什么？", opts: ["在家里看电视", "去商店买东西", "去学校学习"], explain: "太热了 (tài rè le) = panas sekali, jadi ia ingin menonton TV (看电视 kàn diànshì) di rumah." }),
];

// ---------- 听力 第四部分: 听短文 ----------

const listenSen: Question[] = [
  // Dasar
  mc({ task: L_SEN, level: 1, audio: "我叫张小月，我在医院工作，我是医生。", prompt: "张小月在哪儿工作？", opts: ["医院", "学校", "商店"], explain: "在医院工作 (zài yīyuàn gōngzuò) = bekerja di rumah sakit." }),
  mc({ task: L_SEN, level: 1, audio: "今天是星期三，明天我去北京。", prompt: "今天星期几？", opts: ["星期三", "星期四", "星期一"], explain: "星期三 (xīngqīsān) = Rabu. Kamis (星期四) adalah besok." }),
  mc({ task: L_SEN, level: 1, audio: "我喜欢狗，不喜欢猫。", prompt: "他喜欢什么？", opts: ["狗", "猫", "苹果"], explain: "喜欢狗 (xǐhuan gǒu) = suka anjing; 不喜欢猫 = tidak suka kucing." }),
  // Menengah
  mc({ task: L_SEN, level: 2, audio: "我家在医院前面。", prompt: "他家在哪儿？", opts: ["医院前面", "医院后面", "学校前面"], explain: "前面 (qiánmiàn) = depan; 后面 (hòumiàn) = belakang." }),
  mc({ task: L_SEN, level: 2, audio: "下午两点我去商店买衣服。", prompt: "他什么时候去商店？", opts: ["下午两点", "上午十点", "中午十二点"], explain: "下午两点 (xiàwǔ liǎng diǎn) = pukul dua siang." }),
  mc({ task: L_SEN, level: 2, audio: "我在北京住了三年了，很喜欢这儿。", prompt: "他在北京住了几年？", opts: ["三年", "两年", "十年"], explain: "住了三年 (zhùle sān nián) = sudah tinggal tiga tahun." }),
  // Mahir: perlu menghitung atau membedakan
  mc({ task: L_SEN, level: 3, audio: "昨天我买了五个苹果，吃了两个。", prompt: "现在有几个苹果？", opts: ["三个", "五个", "两个"], explain: "Beli 5 (买了五个), makan 2 (吃了两个), sisa 3 (三个 sān ge)." }),
  mc({ task: L_SEN, level: 3, audio: "我妈妈是医生，爸爸是老师，我是学生。", prompt: "谁是老师？", opts: ["爸爸", "妈妈", "他"], explain: "爸爸是老师 (bàba shì lǎoshī) = ayah seorang guru. Ibu dokter, dia pelajar." }),
  mc({ task: L_SEN, level: 3, audio: "我八点去学校，现在七点四十分。", prompt: "现在几点？", opts: ["七点四十分", "八点", "八点四十分"], explain: "现在 (xiànzài) = sekarang: 七点四十分 (qī diǎn sìshí fēn) = 7.40. Pukul 8 adalah waktu ke sekolah." }),
];

// ---------- 阅读 第一部分: 看图判断 ----------

const SAME = "Apakah kata/kalimat ini sesuai dengan gambar?";

const readTf: Question[] = [
  // Dasar: satu kata
  tf(R_TF, 1, { passage: "狗", prompt: `Gambar: seekor anjing. ${SAME}`, ok: true, explain: "狗 (gǒu) = anjing." }),
  tf(R_TF, 1, { passage: "桌子", prompt: `Gambar: sebuah kursi. ${SAME}`, ok: false, explain: "桌子 (zhuōzi) = meja. Kursi adalah 椅子 (yǐzi)." }),
  tf(R_TF, 1, { passage: "飞机", prompt: `Gambar: pesawat terbang di langit. ${SAME}`, ok: true, explain: "飞机 (fēijī) = pesawat terbang." }),
  // Menengah: frasa
  tf(R_TF, 2, { passage: "读书", prompt: `Gambar: seorang perempuan sedang menulis huruf Mandarin. ${SAME}`, ok: false, explain: "读书 (dú shū) = membaca buku. Menulis huruf adalah 写字 (xiě zì)." }),
  tf(R_TF, 2, { passage: "饭店", prompt: `Gambar: beberapa orang makan bersama di sebuah restoran. ${SAME}`, ok: true, explain: "饭店 (fàndiàn) = restoran (juga hotel)." }),
  tf(R_TF, 2, { passage: "米饭", prompt: `Gambar: segelas teh panas. ${SAME}`, ok: false, explain: "米饭 (mǐfàn) = nasi. Teh adalah 茶 (chá)." }),
  // Mahir: kalimat pendek
  tf(R_TF, 3, { passage: "猫在桌子上。", prompt: `Gambar: seekor kucing tidur di bawah meja. ${SAME}`, ok: false, explain: "桌子上 (zhuōzi shang) = di atas meja. Di bawah meja adalah 桌子下面 (zhuōzi xiàmiàn)." }),
  tf(R_TF, 3, { passage: "现在九点。", prompt: `Gambar: jam dinding menunjukkan pukul 9.00. ${SAME}`, ok: true, explain: "九点 (jiǔ diǎn) = pukul sembilan." }),
  tf(R_TF, 3, { passage: "他很高兴。", prompt: `Gambar: seorang anak laki-laki menangis. ${SAME}`, ok: false, explain: "高兴 (gāoxìng) = senang, padahal anak di gambar menangis." }),
];

// ---------- 阅读 第二部分: 看图选择 ----------

const readPic: Question[] = [
  // Dasar: kata
  mc({ task: R_PIC, level: 1, prompt: "Gambar: sebuah komputer. Pilih kata yang tepat.", opts: ["电脑", "电视", "电影"], explain: "电脑 (diànnǎo) = komputer; 电视 = televisi; 电影 = film." }),
  mc({ task: R_PIC, level: 1, prompt: "Gambar: seorang dokter dengan stetoskop. Pilih kata yang tepat.", opts: ["医生", "老师", "学生"], explain: "医生 (yīshēng) = dokter." }),
  mc({ task: R_PIC, level: 1, prompt: "Gambar: segelas air putih. Pilih kata yang tepat.", opts: ["水", "茶", "菜"], explain: "水 (shuǐ) = air; 茶 (chá) = teh; 菜 (cài) = sayur/lauk." }),
  // Menengah: kalimat
  mc({ task: R_PIC, level: 2, prompt: "Gambar: seorang laki-laki tertidur di kursi. Pilih kalimat yang tepat.", opts: ["他在睡觉。", "他在喝茶。", "他在看书。"], explain: "睡觉 (shuìjiào) = tidur." }),
  mc({ task: R_PIC, level: 2, prompt: "Gambar: seorang perempuan membeli apel di toko buah. Pilih kalimat yang tepat.", opts: ["她在买苹果。", "她在吃苹果。", "她在买衣服。"], explain: "买 (mǎi) = membeli; 苹果 (píngguǒ) = apel. Ia membeli, bukan makan (吃)." }),
  mc({ task: R_PIC, level: 2, prompt: "Gambar: dua anak duduk di depan televisi. Pilih kalimat yang tepat.", opts: ["他们在看电视。", "他们在打电话。", "他们在写字。"], explain: "看电视 (kàn diànshì) = menonton televisi." }),
  // Mahir: beda di satu detail
  mc({ task: R_PIC, level: 3, prompt: "Gambar: kalender menunjukkan hari Senin, 9 Juni. Pilih kalimat yang tepat.", opts: ["今天六月九号，星期一。", "今天九月六号，星期一。", "今天六月九号，星期天。"], explain: "六月九号 (liù yuè jiǔ hào) = 9 Juni; 星期一 (xīngqīyī) = Senin. 九月六号 = 6 September." }),
  mc({ task: R_PIC, level: 3, prompt: "Gambar: di luar hujan; seorang ibu dan anak perempuannya minum teh di rumah. Pilih kalimat yang tepat.", opts: ["下雨了，妈妈和女儿在家里喝茶。", "下雨了，妈妈和儿子在家里喝茶。", "天气很好，妈妈和女儿去商店。"], explain: "女儿 (nǚ'ér) = anak perempuan, bukan 儿子 (érzi) anak laki-laki; 下雨了 (xià yǔ le) = hujan." }),
  mc({ task: R_PIC, level: 3, prompt: "Gambar: label harga pada sebuah baju bertuliskan ¥90. Pilih kalimat yang tepat.", opts: ["衣服九十块钱。", "衣服十九块钱。", "衣服九块钱。"], explain: "九十 (jiǔshí) = 90; 十九 (shíjiǔ) = 19." }),
];

// ---------- 阅读 第三部分: 问答配对 ----------

const ANS = "Pilih jawaban yang tepat.";

const readQa: Question[] = [
  // Dasar
  mc({ task: R_QA, level: 1, passage: "你是老师吗？", prompt: ANS, opts: ["不是，我是学生。", "我叫王明。", "我在学校。"], explain: "Pertanyaan 是…吗 (shì… ma) dijawab 是 atau 不是 (bú shì)." }),
  mc({ task: R_QA, level: 1, passage: "你几岁了？", prompt: ANS, opts: ["我八岁。", "我有八本书。", "八点。"], explain: "几岁 (jǐ suì) = umur berapa (untuk anak), dijawab dengan … 岁." }),
  mc({ task: R_QA, level: 1, passage: "谢谢你！", prompt: ANS, opts: ["不客气。", "没关系。", "再见。"], explain: "谢谢 (xièxie) dijawab 不客气 (bú kèqi) = sama-sama. 没关系 menjawab 对不起." }),
  // Menengah
  mc({ task: R_QA, level: 2, passage: "你在哪儿工作？", prompt: ANS, opts: ["在医院。", "我是医生。", "下午三点。"], explain: "哪儿 (nǎr) = di mana, jadi jawabannya tempat. 我是医生 menjawab pekerjaan, bukan tempat." }),
  mc({ task: R_QA, level: 2, passage: "你想喝什么？", prompt: ANS, opts: ["一杯茶，谢谢。", "我想去商店。", "我不想吃。"], explain: "喝什么 (hē shénme) = minum apa; jawabannya minuman: 一杯茶 (yì bēi chá)." }),
  mc({ task: R_QA, level: 2, passage: "对不起！", prompt: ANS, opts: ["没关系。", "不客气。", "你好。"], explain: "对不起 (duìbuqǐ) = maaf, dijawab 没关系 (méi guānxi) = tidak apa-apa." }),
  // Mahir: pilihan memakai kata yang sama
  mc({ task: R_QA, level: 3, passage: "这些苹果多少钱？", prompt: ANS, opts: ["十块钱。", "五个苹果。", "在商店买的。"], explain: "多少钱 (duōshao qián) = berapa harganya. 五个苹果 menjawab jumlah, bukan harga." }),
  mc({ task: R_QA, level: 3, passage: "你什么时候回家？", prompt: ANS, opts: ["明天上午。", "坐出租车。", "我家在北京。"], explain: "什么时候 (shénme shíhou) = kapan, dijawab waktu: 明天上午 = besok pagi." }),
  mc({ task: R_QA, level: 3, passage: "你怎么去医院？", prompt: ANS, opts: ["坐出租车去。", "明天去。", "去看医生。"], explain: "怎么去 (zěnme qù) = pergi dengan cara apa, dijawab kendaraan: 坐出租车 (zuò chūzūchē)." }),
];

// ---------- 阅读 第四部分: 选词填空 ----------

const readGap: Question[] = [
  // Dasar
  mc({ task: R_GAP, level: 1, prompt: "这（　）书是我的。", opts: ["本", "岁", "块"], explain: "本 (běn) = kata penggolong untuk buku. 岁 untuk umur, 块 untuk uang." }),
  mc({ task: R_GAP, level: 1, prompt: "他是我的汉语（　）。", opts: ["老师", "学校", "飞机"], explain: "汉语老师 (Hànyǔ lǎoshī) = guru bahasa Mandarin; 他 (dia) adalah orang." }),
  mc({ task: R_GAP, level: 1, prompt: "我想（　）一杯水。", opts: ["喝", "吃", "看"], explain: "喝 (hē) = minum, cocok dengan 水 (air)." }),
  // Menengah
  mc({ task: R_GAP, level: 2, prompt: "你（　）说汉语吗？", opts: ["会", "是", "有"], explain: "会 (huì) = bisa (keterampilan yang dipelajari), diikuti kata kerja 说." }),
  mc({ task: R_GAP, level: 2, prompt: "我们（　）商店买东西。", opts: ["在", "是", "和"], explain: "在 (zài) + tempat + kegiatan = melakukan sesuatu di tempat itu." }),
  mc({ task: R_GAP, level: 2, prompt: "今天（　）热了！", opts: ["太", "多", "个"], explain: "Pola 太…了 (tài… le) = terlalu/sangat …!" }),
  // Mahir
  mc({ task: R_GAP, level: 3, prompt: "这是（　）的书？——是我同学的。", opts: ["谁", "哪儿", "几"], explain: "谁的 (shéi de) = milik siapa; jawabannya 我同学的 (milik teman sekelas saya)." }),
  mc({ task: R_GAP, level: 3, prompt: "你的电脑（　）？——很好，我很喜欢。", opts: ["怎么样", "什么", "多少"], explain: "怎么样 (zěnmeyàng) = bagaimana, ditaruh di akhir untuk meminta pendapat; jawabannya 很好." }),
  mc({ task: R_GAP, level: 3, prompt: "我昨天（　）看电视，我看书了。", opts: ["没", "不", "都"], explain: "Untuk kejadian lampau (昨天) dipakai 没 (méi). 不 (bù) untuk sekarang, nanti, atau kebiasaan." }),
];

export const hsk1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenTf, ...listenPic, ...listenDlg, ...listenSen, ...readTf, ...readPic, ...readQa, ...readGap],
  taskGroups: [
    { name: "听力", tasks: [L_TF, L_PIC, L_DLG, L_SEN] },
    { name: "阅读", tasks: [R_TF, R_PIC, R_QA, R_GAP, "排序"] },
  ],
  taskAlias: {
    判断对错: L_TF,
    对话理解: L_DLG,
    听短文: L_SEN,
    听力: L_SEN,
    "看图选词 (deskripsi)": R_PIC,
    "看图选句 (deskripsi)": R_PIC,
    问答配对: R_QA,
    选词填空: R_GAP,
  },
};
