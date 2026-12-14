import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal HSK 2 (format ujian yang berlaku: 听力 dan 阅读, masing-masing empat
 * bagian). Bertahap dari Dasar (kalimat dan dialog pendek) ke Menengah (detail
 * tempat, waktu, alasan) dan Mahir (dialog lebih panjang, perbandingan,
 * kesimpulan). Kosakata dijaga di dalam daftar HSK 1–2. Gambar di ujian asli
 * diganti deskripsi teks. Semua soal ditulis tim Tutur meniru jenis tugas resmi.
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

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

const L_TF = "听力: 判断对错";
const L_PIC = "听力: 看图选择";
const L_DLG = "听力: 对话理解";
const R_PIC = "阅读: 看图选择";
const R_GAP = "阅读: 选词填空";
const R_TF = "阅读: 判断对错";
const R_MATCH = "阅读: 句子匹配";

/** Satu dialog untuk beberapa pertanyaan. */
const dlg = (level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: L_DLG, level, audio, prompt: q, opts, explain }));

const SEE = "Apakah audio sesuai dengan gambar?";
const PICK = "Gambar mana yang sesuai dengan percakapan?";

// ---------- 听力 第一部分: 判断对错 ----------

const listenTf: Question[] = [
  // Dasar
  tf(L_TF, 1, { audio: "他正在踢足球。", prompt: `Gambar: seorang anak laki-laki sedang bermain bola basket. ${SEE}`, ok: false, explain: "踢足球 (tī zúqiú) = main sepak bola. Bola basket adalah 打篮球 (dǎ lánqiú)." }),
  tf(L_TF, 1, { audio: "这是我妻子给我买的手表。", prompt: `Gambar: sebuah jam tangan di pergelangan tangan laki-laki. ${SEE}`, ok: true, explain: "手表 (shǒubiǎo) = jam tangan; 妻子 (qīzi) = istri." }),
  tf(L_TF, 1, { audio: "外面下雪了，你多穿点儿衣服。", prompt: `Gambar: salju turun di luar jendela. ${SEE}`, ok: true, explain: "下雪 (xià xuě) = turun salju; 多穿点儿 (duō chuān diǎnr) = pakai baju lebih banyak." }),
  // Menengah
  tf(L_TF, 2, { audio: "我觉得这家宾馆的房间很大，也很便宜。", prompt: `Gambar: kamar hotel yang kecil dan sempit. ${SEE}`, ok: false, explain: "房间很大 (fángjiān hěn dà) = kamarnya besar, sedangkan di gambar kamarnya sempit. 宾馆 (bīnguǎn) = hotel." }),
  tf(L_TF, 2, { audio: "服务员，再给我们一杯牛奶。", prompt: `Gambar: pelayan restoran membawakan segelas susu ke meja tamu. ${SEE}`, ok: true, explain: "服务员 (fúwùyuán) = pelayan; 牛奶 (niúnǎi) = susu." }),
  tf(L_TF, 2, { audio: "妹妹正在房间里唱歌跳舞。", prompt: `Gambar: seorang anak perempuan sedang tidur di kamarnya. ${SEE}`, ok: false, explain: "唱歌跳舞 (chàng gē tiào wǔ) = bernyanyi dan menari, bukan tidur (睡觉)." }),
  // Mahir: pernyataan, perlu menyimpulkan
  tf(L_TF, 3, { audio: "火车八点开，现在已经七点五十了，我们快走吧。", prompt: "Pernyataan: ★ 火车已经开了。", ok: false, explain: "已经七点五十 (yǐjīng qī diǎn wǔshí) = sudah pukul 7.50; kereta baru berangkat pukul 8, jadi belum berangkat." }),
  tf(L_TF, 3, { audio: "我姐姐比我大三岁，她今年二十岁。", prompt: "Pernyataan: ★ 他今年十七岁。", ok: true, explain: "比我大三岁 (bǐ wǒ dà sān suì) = tiga tahun lebih tua dari saya. 20 − 3 = 17." }),
  tf(L_TF, 3, { audio: "医生说我没什么问题，吃点儿药，休息两天就好了。", prompt: "Pernyataan: ★ 他要在医院住很长时间。", ok: false, explain: "没什么问题 (méi shénme wèntí) = tidak ada masalah berarti; cukup minum obat (药 yào) dan istirahat dua hari." }),
];

// ---------- 听力 第二部分: 看图选择 ----------

const listenPic: Question[] = [
  // Dasar
  mc({ task: L_PIC, level: 1, audio: "女：你在做什么？男：我在洗衣服。", prompt: PICK, opts: ["Laki-laki sedang mencuci baju", "Laki-laki sedang mencuci piring", "Laki-laki sedang membaca koran"], explain: "洗衣服 (xǐ yīfu) = mencuci baju." }),
  mc({ task: L_PIC, level: 1, audio: "男：你喜欢什么颜色？女：我喜欢红色。", prompt: PICK, opts: ["Perempuan memegang baju merah", "Perempuan memegang baju hitam", "Perempuan memegang baju putih"], explain: "红色 (hóngsè) = merah; hitam 黑色 (hēisè), putih 白色 (báisè)." }),
  mc({ task: L_PIC, level: 1, audio: "女：你怎么了？男：我生病了，有点儿累。", prompt: PICK, opts: ["Laki-laki sakit berbaring di tempat tidur", "Laki-laki sedang berlari", "Laki-laki sedang bernyanyi"], explain: "生病 (shēngbìng) = sakit; 累 (lèi) = lelah." }),
  // Menengah
  mc({ task: L_PIC, level: 2, audio: "男：你的铅笔呢？女：在桌子上，报纸旁边。", prompt: PICK, opts: ["Pensil di atas meja, di samping koran", "Pensil di atas meja, di samping komputer", "Pensil di bawah meja, di samping koran"], explain: "铅笔 (qiānbǐ) = pensil; 报纸旁边 (bàozhǐ pángbiān) = di samping koran." }),
  mc({ task: L_PIC, level: 2, audio: "女：我们坐公共汽车去吧？男：公共汽车太慢了，坐出租车吧。", prompt: PICK, opts: ["Dua orang naik taksi", "Dua orang menunggu bus", "Dua orang berjalan kaki"], explain: "Bus (公共汽车 gōnggòng qìchē) terlalu lambat (太慢了), jadi mereka naik taksi (出租车 chūzūchē)." }),
  mc({ task: L_PIC, level: 2, audio: "男：您要买什么？女：我要一些鸡蛋和羊肉。", prompt: PICK, opts: ["Perempuan membeli telur dan daging kambing", "Perempuan membeli ikan dan telur", "Perempuan membeli susu dan semangka"], explain: "鸡蛋 (jīdàn) = telur; 羊肉 (yángròu) = daging kambing." }),
  // Mahir: pilihan berbeda di satu detail
  mc({ task: L_PIC, level: 3, audio: "女：你哥哥是哪个？男：穿白衣服、正在打篮球的那个。", prompt: PICK, opts: ["Laki-laki berbaju putih sedang main basket", "Laki-laki berbaju hitam sedang main basket", "Laki-laki berbaju putih sedang main sepak bola"], explain: "穿白衣服 (chuān bái yīfu) = berbaju putih; 打篮球 (dǎ lánqiú) = main basket." }),
  mc({ task: L_PIC, level: 3, audio: "男：请问，火车站怎么走？女：往前走，火车站就在医院右边。", prompt: PICK, opts: ["Stasiun kereta di sebelah kanan rumah sakit", "Stasiun kereta di sebelah kiri rumah sakit", "Bandara di sebelah kanan rumah sakit"], explain: "火车站 (huǒchēzhàn) = stasiun kereta; 右边 (yòubian) = sebelah kanan, kiri adalah 左边 (zuǒbian)." }),
  mc({ task: L_PIC, level: 3, audio: "女：现在几点了？男：六点十分。电影七点开始，还有时间。", prompt: PICK, opts: ["Jam menunjukkan pukul 6.10", "Jam menunjukkan pukul 7.00", "Jam menunjukkan pukul 10.06"], explain: "六点十分 (liù diǎn shí fēn) = 6.10, waktu sekarang. Pukul 7 adalah jam film dimulai." }),
];

// ---------- 听力 第三、四部分: 对话理解 ----------

const listenDlg: Question[] = [
  // Dasar: dialog dua giliran
  mc({ task: L_DLG, level: 1, audio: "女：你是什么时候开始学游泳的？男：去年。", prompt: "男的什么时候开始学游泳？", opts: ["去年", "今年", "上个星期"], explain: "去年 (qùnián) = tahun lalu." }),
  mc({ task: L_DLG, level: 1, audio: "男：这个面条真好吃！女：是我妈妈做的。", prompt: "面条是谁做的？", opts: ["女的的妈妈", "女的", "男的的妈妈"], explain: "我妈妈做的 (wǒ māma zuò de) diucapkan si perempuan, jadi yang memasak ibunya. 面条 (miàntiáo) = mi." }),
  mc({ task: L_DLG, level: 1, audio: "男：你去哪儿？女：去机场，我姐姐今天从北京回来。", prompt: "女的要去哪儿？", opts: ["机场", "北京", "火车站"], explain: "机场 (jīchǎng) = bandara. Beijing adalah kota asal kakaknya." }),
  mc({ task: L_DLG, level: 1, audio: "女：你喜欢什么运动？男：我最喜欢跑步。", prompt: "男的最喜欢什么运动？", opts: ["跑步", "游泳", "打篮球"], explain: "最喜欢 (zuì xǐhuan) = paling suka; 跑步 (pǎobù) = lari." }),
  // Menengah: alasan, waktu, tempat
  mc({ task: L_DLG, level: 2, audio: "女：你弟弟今年多大了？男：十五岁，他比我小六岁。", prompt: "男的今年多大？", opts: ["二十一岁", "十五岁", "九岁"], explain: "比我小六岁 (bǐ wǒ xiǎo liù suì) = enam tahun lebih muda dari saya. 15 + 6 = 21." }),
  mc({ task: L_DLG, level: 2, audio: "男：我们下午去看电影，怎么样？女：我下午要上班，晚上可以吗？男：好，那就晚上七点。", prompt: "他们什么时候去看电影？", opts: ["晚上七点", "下午", "早上七点"], explain: "Sore ia harus kerja (上班 shàngbān), jadi disepakati 晚上七点 (wǎnshang qī diǎn) = pukul 7 malam." }),
  mc({ task: L_DLG, level: 2, audio: "女：服务员，这个菜不是我们要的。男：对不起，我去问一下。", prompt: "他们最可能在哪儿？", opts: ["饭店", "医院", "机场"], explain: "服务员 (fúwùyuán) = pelayan dan 菜 (cài) = hidangan, jadi tempatnya 饭店 (fàndiàn) restoran." }),
  mc({ task: L_DLG, level: 2, audio: "男：你今天怎么没去上课？女：我生病了，医生让我在家休息。", prompt: "女的为什么没去上课？", opts: ["她生病了", "她要上班", "她去旅游了"], explain: "生病了 (shēngbìng le) = sakit, dan dokter menyuruhnya istirahat (休息 xiūxi) di rumah." }),
  // Mahir: dialog lebih panjang, dua pertanyaan
  ...dlg(3, "女：你看见我的手表了吗？男：是黑色的那个吗？女：不是，是白色的，是我丈夫送给我的。男：门旁边的桌子上有一个白色的手表，你去看看。", [
    { q: "女的的手表是什么颜色的？", opts: ["白色的", "黑色的", "红色的"], explain: "Si perempuan menjawab 不是，是白色的 (báisè de) = putih. Hitam adalah tebakan si laki-laki." },
    { q: "手表可能在哪儿？", opts: ["门旁边的桌子上", "她丈夫那儿", "房间外面"], explain: "门旁边的桌子上 (mén pángbiān de zhuōzi shang) = di atas meja di samping pintu. 丈夫 hanya yang memberi jam itu." },
  ]),
  ...dlg(3, "男：你在中国旅游了多长时间？女：两个星期。男：你觉得哪儿最好玩？女：北京。虽然人很多，但是我非常喜欢。", [
    { q: "女的在中国旅游了多长时间？", opts: ["两个星期", "两个月", "两天"], explain: "两个星期 (liǎng ge xīngqī) = dua minggu." },
    { q: "女的觉得北京怎么样？", opts: ["人很多，但是她很喜欢", "人不多，非常好玩", "太远了，她不想去"], explain: "虽然人很多，但是我非常喜欢 = walaupun ramai (人很多), ia sangat suka. Pola 虽然…但是 (suīrán… dànshì) = walaupun … tetapi." },
  ]),
];

// ---------- 阅读 第一部分: 看图选择 ----------

const SENT = "Pilih kalimat yang sesuai dengan gambar.";

const readPic: Question[] = [
  // Dasar
  mc({ task: R_PIC, level: 1, prompt: `Gambar: seorang perempuan sedang berenang di kolam. ${SENT}`, opts: ["她在游泳。", "她在跑步。", "她在跳舞。"], explain: "游泳 (yóuyǒng) = berenang." }),
  mc({ task: R_PIC, level: 1, prompt: `Gambar: seorang laki-laki duduk membaca koran. ${SENT}`, opts: ["他在看报纸。", "他在写字。", "他在打电话。"], explain: "看报纸 (kàn bàozhǐ) = membaca koran." }),
  mc({ task: R_PIC, level: 1, prompt: `Gambar: anak-anak menendang bola di lapangan. ${SENT}`, opts: ["孩子们在踢足球。", "孩子们在打篮球。", "孩子们在唱歌。"], explain: "踢 (tī) = menendang; 踢足球 = main sepak bola." }),
  // Menengah
  mc({ task: R_PIC, level: 2, prompt: `Gambar: seorang dokter memberikan obat kepada pasien. ${SENT}`, opts: ["医生给他一些药。", "服务员给他一杯咖啡。", "老师给他一本书。"], explain: "医生 (yīshēng) = dokter; 药 (yào) = obat." }),
  mc({ task: R_PIC, level: 2, prompt: `Gambar: sepasang suami istri membawa koper di bandara, siap berlibur. ${SENT}`, opts: ["他们要去旅游了。", "他们在火车站等人。", "他们在家里休息。"], explain: "旅游 (lǚyóu) = berwisata; 要…了 = akan segera. Tempatnya bandara, bukan stasiun (火车站)." }),
  mc({ task: R_PIC, level: 2, prompt: `Gambar: jam weker menunjukkan 6.30, seseorang baru bangun dari tempat tidur. ${SENT}`, opts: ["他六点三十分起床。", "他六点三十分睡觉。", "他七点三十分起床。"], explain: "起床 (qǐchuáng) = bangun tidur; 六点三十分 (liù diǎn sānshí fēn) = 6.30." }),
  // Mahir: beda di satu detail
  mc({ task: R_PIC, level: 3, prompt: `Gambar: seorang anak laki-laki berdiri di samping ayahnya; anak itu lebih tinggi daripada ayahnya. ${SENT}`, opts: ["儿子比爸爸高。", "爸爸比儿子高。", "儿子没有爸爸高。"], explain: "A 比 B 高 (bǐ… gāo) = A lebih tinggi dari B. 儿子没有爸爸高 = anak tidak setinggi ayah." }),
  mc({ task: R_PIC, level: 3, prompt: `Gambar: salju turun; seorang perempuan berjalan dengan baju tebal berwarna merah. ${SENT}`, opts: ["下雪了，她穿着红色的衣服。", "下雨了，她穿着红色的衣服。", "下雪了，她穿着白色的衣服。"], explain: "下雪 (xià xuě) = turun salju, bukan hujan (下雨); 穿着 (chuānzhe) = sedang memakai." }),
  mc({ task: R_PIC, level: 3, prompt: `Gambar: di toko tertulis "西瓜 ¥3 / 个"; seorang laki-laki membayar dan membawa pulang dua semangka. ${SENT}`, opts: ["西瓜三块钱一个，他买了两个。", "西瓜两块钱一个，他买了三个。", "西瓜三块钱一个，他卖了两个。"], explain: "买 (mǎi, nada 3) = membeli; 卖 (mài, nada 4) = menjual. Harga 3 yuan per buah, ia membeli dua." }),
];

// ---------- 阅读 第二部分: 选词填空 ----------

const readGap: Question[] = [
  // Dasar
  mc({ task: R_GAP, level: 1, prompt: "我（　）喜欢吃羊肉。", opts: ["非常", "从", "第一", "因为"], explain: "非常 (fēicháng) = sangat, diletakkan sebelum kata kerja perasaan 喜欢." }),
  mc({ task: R_GAP, level: 1, prompt: "这件衣服是什么（　）的？——红的。", opts: ["颜色", "时间", "意思", "问题"], explain: "什么颜色 (shénme yánsè) = warna apa; jawabannya 红的 (merah)." }),
  mc({ task: R_GAP, level: 1, prompt: "请你（　）我，这个字怎么读？", opts: ["告诉", "知道", "觉得", "希望"], explain: "告诉 (gàosu) + orang = memberi tahu seseorang. 知道 (tahu) tidak diikuti orang yang diberi tahu." }),
  // Menengah
  mc({ task: R_GAP, level: 2, prompt: "我（　）了你一个小时了！", opts: ["等", "送", "让", "懂"], explain: "等 (děng) = menunggu; 等了一个小时 = sudah menunggu satu jam." }),
  mc({ task: R_GAP, level: 2, prompt: "（　）明天下雨，所以我们不去踢足球了。", opts: ["因为", "虽然", "但是", "可以"], explain: "Pasangan 因为…所以 (yīnwèi… suǒyǐ) = karena … maka." }),
  mc({ task: R_GAP, level: 2, prompt: "他（　）在睡觉，你别给他打电话了。", opts: ["正", "往", "从", "比"], explain: "正在 (zhèngzài) = sedang; 正 + 在 + kata kerja menyatakan kegiatan yang sedang berlangsung." }),
  // Mahir
  mc({ task: R_GAP, level: 3, prompt: "她唱歌唱（　）非常好。", opts: ["得", "的", "着", "过"], explain: "得 (de) menghubungkan kata kerja dengan penilaian: 唱得非常好 = bernyanyi dengan sangat bagus." }),
  mc({ task: R_GAP, level: 3, prompt: "门开（　）呢，请进吧。", opts: ["着", "得", "过", "完"], explain: "着 (zhe) = keadaan yang sedang bertahan: 门开着 = pintunya (sedang) terbuka." }),
  mc({ task: R_GAP, level: 3, prompt: "我家（　）公司很远，每天要坐一个小时公共汽车。", opts: ["离", "从", "往", "对"], explain: "A 离 (lí) B 很远 = A jauh dari B. 从 (dari) dan 往 (ke arah) menunjukkan arah gerak, 对 (terhadap) tidak dipakai untuk jarak." }),
];

// ---------- 阅读 第三部分: 判断对错 ----------

const STMT = "Apakah pernyataan ★ sesuai dengan teks?";

const readTf: Question[] = [
  // Dasar
  tf(R_TF, 1, { passage: "我今天很忙，没时间去看电影。\n★ 他今天要去看电影。", prompt: STMT, ok: false, explain: "没时间 (méi shíjiān) = tidak ada waktu, jadi ia tidak menonton film." }),
  tf(R_TF, 1, { passage: "我弟弟喜欢踢足球，每个星期六都去踢。\n★ 弟弟星期六踢足球。", prompt: STMT, ok: true, explain: "每个星期六 (měi ge xīngqīliù) = setiap hari Sabtu." }),
  tf(R_TF, 1, { passage: "这本书是我哥哥送给我的，我已经看完了。\n★ 他已经看完这本书了。", prompt: STMT, ok: true, explain: "已经看完了 (yǐjīng kànwán le) = sudah selesai dibaca." }),
  // Menengah
  tf(R_TF, 2, { passage: "我们公司离火车站很近，走路十分钟就到了。\n★ 公司离火车站很远。", prompt: STMT, ok: false, explain: "很近 (hěn jìn) = dekat, lawan dari 远 (yuǎn) jauh. Jalan kaki 10 menit sudah sampai." }),
  tf(R_TF, 2, { passage: "我丈夫每天早上都去跑步，所以他的身体非常好。\n★ 她丈夫身体很好。", prompt: STMT, ok: true, explain: "身体非常好 (shēntǐ fēicháng hǎo) = badannya sangat sehat." }),
  tf(R_TF, 2, { passage: "今天是阴天，下午可能会下雨。\n★ 现在正在下雨。", prompt: STMT, ok: false, explain: "阴天 (yīntiān) = mendung; 可能会下雨 = mungkin akan hujan nanti sore, belum hujan sekarang." }),
  // Mahir: perlu menyimpulkan
  tf(R_TF, 3, { passage: "小王，你的电脑我已经帮你看了，没什么大问题，明天上午就好了。\n★ 小王的电脑现在还没好。", prompt: STMT, ok: true, explain: "明天上午就好了 (míngtiān shàngwǔ jiù hǎo le) = besok pagi baru beres, berarti sekarang belum selesai diperbaiki." }),
  tf(R_TF, 3, { passage: "虽然这家饭店的菜有点儿贵，但是非常好吃，所以每天来吃饭的人都很多。\n★ 这家饭店的菜很便宜。", prompt: STMT, ok: false, explain: "有点儿贵 (yǒudiǎnr guì) = agak mahal, lawan dari 便宜 (piányi) murah." }),
  tf(R_TF, 3, { passage: "教室里有二十个学生，男学生比女学生多四个。\n★ 教室里有八个女学生。", prompt: STMT, ok: true, explain: "多四个 (duō sì ge) = lebih banyak empat. 12 laki-laki + 8 perempuan = 20, selisihnya 4." }),
];

// ---------- 阅读 第四部分: 句子匹配 ----------

const REPLY = "Pilih tanggapan yang paling cocok.";

const readMatch: Question[] = [
  // Dasar
  mc({ task: R_MATCH, level: 1, passage: "生日快乐！", prompt: REPLY, opts: ["谢谢你！", "没关系。", "不客气。", "对不起。"], explain: "生日快乐 (shēngrì kuàilè) = selamat ulang tahun, dijawab 谢谢 (terima kasih)." }),
  mc({ task: R_MATCH, level: 1, passage: "你想喝点儿什么？", prompt: REPLY, opts: ["来一杯咖啡吧。", "我想去机场。", "我是坐公共汽车来的。", "不太远。"], explain: "喝点儿什么 (hē diǎnr shénme) = mau minum apa; jawabannya minuman: 咖啡 (kāfēi) kopi." }),
  mc({ task: R_MATCH, level: 1, passage: "这是你的新手机吗？", prompt: REPLY, opts: ["是，我昨天买的。", "不，我不想去。", "我在找手表。", "它在门旁边。"], explain: "新手机 (xīn shǒujī) = ponsel baru; pertanyaan 是…吗 dijawab 是, lalu kapan dibelinya." }),
  // Menengah
  mc({ task: R_MATCH, level: 2, passage: "你家离学校远吗？", prompt: REPLY, opts: ["不远，走路五分钟。", "我家有三个人。", "我八点去学校。", "我是学生。"], explain: "离…远吗 (lí… yuǎn ma) = jauhkah dari …; dijawab tentang jarak: 不远 (bù yuǎn)." }),
  mc({ task: R_MATCH, level: 2, passage: "你怎么不吃了？", prompt: REPLY, opts: ["我已经吃了很多了。", "我在吃面条。", "这是我的。", "明天见。"], explain: "怎么不吃了 (zěnme bù chī le) = kenapa berhenti makan; alasannya: 已经吃了很多 = sudah makan banyak." }),
  mc({ task: R_MATCH, level: 2, passage: "我们一起去打篮球吧！", prompt: REPLY, opts: ["好啊，几点去？", "我不知道他是谁。", "篮球是红色的。", "他在打篮球。"], explain: "…吧 (ba) = ajakan; tanggapan yang cocok menerima ajakan: 好啊 (hǎo a)." }),
  // Mahir
  mc({ task: R_MATCH, level: 3, passage: "你知道这个字是什么意思吗？", prompt: REPLY, opts: ["对不起，我也不懂。", "这个字很好看。", "我知道他的名字。", "这是我写的。"], explain: "什么意思 (shénme yìsi) = apa artinya; 不懂 (bù dǒng) = tidak paham, jawaban yang nyambung." }),
  mc({ task: R_MATCH, level: 3, passage: "外面下雪了，别出去了。", prompt: REPLY, opts: ["没关系，我穿了很多衣服。", "雪是白色的。", "我昨天去旅游了。", "我也希望明天下雨。"], explain: "别出去 (bié chūqu) = jangan keluar; jawaban 没关系 + alasan (sudah berpakaian tebal) menanggapi larangan itu." }),
  mc({ task: R_MATCH, level: 3, passage: "小李怎么还没来？", prompt: REPLY, opts: ["他生病了，今天不来了。", "他是我同学。", "他二十五岁。", "他比我高。"], explain: "怎么还没来 (zěnme hái méi lái) = kenapa belum datang; dijawab alasan: 生病了 (sakit)." }),
];

export const hsk2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenTf, ...listenPic, ...listenDlg, ...readPic, ...readGap, ...readTf, ...readMatch],
  taskGroups: [
    { name: "听力", tasks: [L_TF, L_PIC, L_DLG] },
    { name: "阅读", tasks: [R_PIC, R_GAP, R_TF, R_MATCH] },
  ],
  taskAlias: {
    判断对错: L_TF,
    对话理解: L_DLG,
    听力: L_DLG,
    选词填空: R_GAP,
    阅读理解: R_TF,
    句子匹配: R_MATCH,
  },
};
