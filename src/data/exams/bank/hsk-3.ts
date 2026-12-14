import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal HSK 3 (format HSK 2.0: 听力 empat bagian, 阅读 tiga bagian, 书写 dua
 * bagian). Bertahap dari Dasar (kalimat dan dialog pendek) ke Menengah (alasan,
 * tempat, pola 把/被/比/一边) dan Mahir (dialog lebih panjang, 虽然…但是,
 * 只要…就, 除了…以外, kesimpulan). Kosakata dijaga di dalam daftar HSK 1–3.
 * Gambar di ujian asli diganti deskripsi teks. Semua soal ditulis tim Tutur
 * meniru jenis tugas resmi.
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

const L_PIC = "听力: 看图选择";
const L_TF = "听力: 判断对错";
const L_SHORT = "听力: 对话理解 (短)";
const L_LONG = "听力: 对话理解 (长)";
const R_MATCH = "阅读: 句子匹配";
const R_GAP = "阅读: 选词填空";
const R_READ = "阅读: 阅读理解";
const W_ORDER = "书写: 完成句子";
const W_HANZI = "书写: 写汉字";

/** Satu dialog panjang untuk beberapa pertanyaan. */
const dlg = (level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: L_LONG, level, audio, prompt: q, opts, explain }));

const PICK = "Gambar mana yang sesuai dengan percakapan?";

// ---------- 听力 第一部分: 看图选择 ----------

const listenPic: Question[] = [
  // Dasar
  mc({ task: L_PIC, level: 1, audio: "女：你的行李箱怎么这么重？男：里面有很多书，是我帮朋友带的。", prompt: PICK, opts: ["Laki-laki menarik koper yang berat", "Laki-laki membaca buku di perpustakaan", "Laki-laki membawa payung"], explain: "行李箱 (xínglixiāng) = koper; 重 (zhòng) = berat. Buku ada di dalam koper, bukan sedang dibaca." }),
  mc({ task: L_PIC, level: 1, audio: "男：你在干什么呢？女：我在给小猫洗澡。", prompt: PICK, opts: ["Perempuan sedang memandikan kucing", "Perempuan sedang mandi", "Perempuan sedang memberi makan anjing"], explain: "给小猫洗澡 (gěi xiǎo māo xǐzǎo) = memandikan kucing kecil; yang dimandikan kucingnya, bukan dirinya." }),
  mc({ task: L_PIC, level: 1, audio: "女：你看，今天的月亮多么漂亮啊！男：是啊，今天的月亮特别大。", prompt: PICK, opts: ["Dua orang memandang bulan di malam hari", "Dua orang memandang matahari di pagi hari", "Dua orang melihat burung di pohon"], explain: "月亮 (yuèliang) = bulan; matahari adalah 太阳 (tàiyáng)." }),
  mc({ task: L_PIC, level: 1, audio: "男：外面刮大风了，你把门关上吧。女：好，我马上关。", prompt: PICK, opts: ["Perempuan menutup pintu, di luar angin kencang", "Perempuan membuka pintu untuk tamu", "Perempuan menyapu lantai"], explain: "刮大风 (guā dà fēng) = angin kencang; 把门关上 (bǎ mén guānshang) = menutup pintu." }),
  // Menengah
  mc({ task: L_PIC, level: 2, audio: "女：叔叔，您的照相机真好看，是新买的吗？男：不是，是我儿子送给我的生日礼物。", prompt: PICK, opts: ["Seorang paman memegang kamera", "Seorang paman memegang ponsel", "Seorang paman memotong kue ulang tahun"], explain: "照相机 (zhàoxiàngjī) = kamera; 生日礼物 (shēngrì lǐwù) = hadiah ulang tahun, yaitu kamera itu." }),
  mc({ task: L_PIC, level: 2, audio: "男：请问，银行在几层？女：在三层，你坐电梯上去吧。", prompt: PICK, opts: ["Dua orang berbicara di depan lift", "Dua orang antre di dalam bank", "Dua orang naik bus"], explain: "坐电梯 (zuò diàntī) = naik lift; 几层 (jǐ céng) = lantai berapa. Mereka belum sampai di bank." }),
  mc({ task: L_PIC, level: 2, audio: "女：你的腿怎么了？男：昨天爬山爬得太久了，现在还很疼。", prompt: PICK, opts: ["Laki-laki duduk memegangi kakinya yang sakit", "Laki-laki memegangi kepalanya yang sakit", "Laki-laki sedang mendaki gunung"], explain: "腿 (tuǐ) = kaki; 疼 (téng) = sakit. Mendaki gunung (爬山) terjadi kemarin, sekarang kakinya sakit." }),
  mc({ task: L_PIC, level: 2, audio: "男：这些香蕉和西瓜一共多少钱？女：一共二十八块。", prompt: PICK, opts: ["Pembeli membayar pisang dan semangka", "Pembeli membayar pisang dan anggur", "Pembeli membayar apel dan semangka"], explain: "香蕉 (xiāngjiāo) = pisang; 西瓜 (xīguā) = semangka; 一共 (yígòng) = semuanya." }),
  // Mahir: pilihan berbeda di satu detail
  mc({ task: L_PIC, level: 3, audio: "女：你哥哥是照片上哪个人？男：左边那个，个子最高、穿蓝衬衫的。", prompt: PICK, opts: ["Orang paling tinggi berkemeja biru di kiri foto", "Orang paling tinggi berkemeja biru di kanan foto", "Orang paling pendek berkemeja biru di kiri foto"], explain: "左边 (zuǒbian) = kiri; 个子最高 (gèzi zuì gāo) = paling tinggi; 蓝衬衫 (lán chènshān) = kemeja biru." }),
  mc({ task: L_PIC, level: 3, audio: "男：这么晚了，你怎么还没睡？女：我得先把作业写完，明天上课要用。", prompt: PICK, opts: ["Perempuan mengerjakan PR di meja pada malam hari", "Perempuan tidur di tempat tidur", "Perempuan mengajar di depan kelas"], explain: "还没睡 (hái méi shuì) = belum tidur; 把作业写完 (bǎ zuòyè xiěwán) = menyelesaikan PR. Kelasnya baru besok." }),
  mc({ task: L_PIC, level: 3, audio: "女：喂，你到了吗？男：还没有，我还在地铁站，大概还要二十分钟。", prompt: PICK, opts: ["Laki-laki menelepon di stasiun kereta bawah tanah", "Laki-laki menelepon di dalam taksi", "Laki-laki menunggu di depan restoran"], explain: "地铁站 (dìtiě zhàn) = stasiun kereta bawah tanah; 还没有 (hái méiyǒu) = belum sampai." }),
  mc({ task: L_PIC, level: 3, audio: "男：冰箱里还有什么？女：只有两个鸡蛋和一瓶牛奶，我们去超市买点儿吧。", prompt: PICK, opts: ["Kulkas hanya berisi dua telur dan sebotol susu", "Kulkas hanya berisi sebutir telur dan dua botol susu", "Kulkas penuh dengan buah"], explain: "两个鸡蛋 (liǎng ge jīdàn) = dua telur; 一瓶牛奶 (yì píng niúnǎi) = sebotol susu; 只有 (zhǐyǒu) = hanya ada." }),
];

// ---------- 听力 第二部分: 判断对错 ----------

const listenTf: Question[] = [
  // Dasar
  tf(L_TF, 1, { audio: "我爷爷今年八十岁了，身体还很健康，每天早上都去公园跑步。", prompt: "Pernyataan: ★ 爷爷身体很好。", ok: true, explain: "健康 (jiànkāng) = sehat, dan ia lari setiap pagi." }),
  tf(L_TF, 1, { audio: "我的中文老师是北方人，她的普通话说得非常好。", prompt: "Pernyataan: ★ 老师是南方人。", ok: false, explain: "北方人 (běifāng rén) = orang utara; 南方 (nánfāng) = selatan." }),
  tf(L_TF, 1, { audio: "我很喜欢画画儿，周末常常去公园画花和树。", prompt: "Pernyataan: ★ 他周末常去公园。", ok: true, explain: "周末常常去公园 (zhōumò chángcháng qù gōngyuán) = akhir pekan sering ke taman untuk menggambar." }),
  tf(L_TF, 1, { audio: "这个周末我要搬到学校附近住，那里离教室很近，很方便。", prompt: "Pernyataan: ★ 他的新家离学校很远。", ok: false, explain: "学校附近 (xuéxiào fùjìn) = dekat sekolah; 离教室很近 (lí jiàoshì hěn jìn) = dekat dengan kelas." }),
  // Menengah
  tf(L_TF, 2, { audio: "我想买那条蓝色的裙子，但是没有我穿的了，所以最后买了一条绿色的。", prompt: "Pernyataan: ★ 她买了一条蓝裙子。", ok: false, explain: "最后买了一条绿色的 (zuìhòu mǎile yì tiáo lǜsè de) = akhirnya membeli yang hijau; yang biru tidak ada ukurannya." }),
  tf(L_TF, 2, { audio: "除了游泳以外，我弟弟还喜欢打篮球和踢足球。", prompt: "Pernyataan: ★ 弟弟只喜欢游泳。", ok: false, explain: "除了…以外，还… (chúle… yǐwài, hái…) = selain … juga …; jadi ia suka tiga olahraga." }),
  tf(L_TF, 2, { audio: "妈妈让我下班以后去超市买点儿水果和面包。", prompt: "Pernyataan: ★ 他下班以后要去超市。", ok: true, explain: "让 (ràng) = menyuruh; 下班以后 (xiàbān yǐhòu) = sesudah pulang kerja." }),
  tf(L_TF, 2, { audio: "这个电影我已经看过两次了，可是我还想再看一次。", prompt: "Pernyataan: ★ 他还没看过这个电影。", ok: false, explain: "已经看过两次 (yǐjīng kànguo liǎng cì) = sudah menonton dua kali." }),
  // Mahir: perlu menyimpulkan
  tf(L_TF, 3, { audio: "小张一般八点半就到办公室了，可是今天九点半才到，他说路上车太多了。", prompt: "Pernyataan: ★ 小张今天来晚了。", ok: true, explain: "九点半才到 (jiǔ diǎn bàn cái dào) = baru tiba pukul 9.30, satu jam lebih lambat dari biasanya. 才 menandai 'terlambat'." }),
  tf(L_TF, 3, { audio: "虽然我在中国已经住了三年，但是我的汉语水平提高得很慢，因为我很少跟中国人说话。", prompt: "Pernyataan: ★ 他的汉语说得非常好。", ok: false, explain: "提高得很慢 (tígāo de hěn màn) = meningkat dengan lambat; pola 虽然…但是 (suīrán… dànshì) = walaupun … tetapi." }),
  tf(L_TF, 3, { audio: "只要明天不下雨，我们就去河边骑自行车；如果下雨，就在家看电视。", prompt: "Pernyataan: ★ 明天他们一定去骑自行车。", ok: false, explain: "只要…就 (zhǐyào… jiù) = asalkan … maka; rencana bergantung cuaca, jadi belum pasti (一定)." }),
  tf(L_TF, 3, { audio: "我把手机忘在出租车上了，司机下午就给我送回来了，我觉得他人真好。", prompt: "Pernyataan: ★ 他的手机找回来了。", ok: true, explain: "送回来了 (sòng huílai le) = sudah diantar kembali oleh sopir (司机 sījī)." }),
];

// ---------- 听力 第三部分: 对话理解 (短) ----------

const listenShort: Question[] = [
  // Dasar
  mc({ task: L_SHORT, level: 1, audio: "男：你喜欢喝什么饮料？女：我喜欢喝牛奶，不太喜欢喝咖啡。", prompt: "女的喜欢喝什么？", opts: ["牛奶", "咖啡", "啤酒"], explain: "牛奶 (niúnǎi) = susu; 不太喜欢 (bú tài xǐhuan) = kurang suka kopi." }),
  mc({ task: L_SHORT, level: 1, audio: "女：你的新邻居怎么样？男：他们很热情，昨天还请我吃了蛋糕。", prompt: "男的觉得新邻居怎么样？", opts: ["很热情", "很奇怪", "很生气"], explain: "热情 (rèqíng) = ramah; mereka bahkan mentraktir kue (蛋糕 dàngāo)." }),
  mc({ task: L_SHORT, level: 1, audio: "男：你去哪儿了？我找了你半天。女：我去图书馆借书了。", prompt: "女的刚才去哪儿了？", opts: ["图书馆", "银行", "超市"], explain: "图书馆 (túshūguǎn) = perpustakaan; 借书 (jiè shū) = meminjam buku." }),
  mc({ task: L_SHORT, level: 1, audio: "女：这个周末你打算做什么？男：我想去爬山，你跟我一起去吧。", prompt: "男的周末想做什么？", opts: ["爬山", "游泳", "看电影"], explain: "爬山 (pá shān) = mendaki gunung." }),
  // Menengah
  mc({ task: L_SHORT, level: 2, audio: "男：你怎么又迟到了？女：对不起，我的车坏了，今天是坐地铁来的。", prompt: "女的为什么迟到了？", opts: ["她的车坏了", "她起床晚了", "地铁人太多"], explain: "车坏了 (chē huài le) = mobilnya rusak, jadi ia naik kereta bawah tanah (地铁 dìtiě)." }),
  mc({ task: L_SHORT, level: 2, audio: "女：您好，我想换一个安静一点儿的房间。男：好的，我给您换到八层，那儿很安静。", prompt: "他们最可能在哪儿？", opts: ["宾馆", "医院", "银行"], explain: "换房间 (huàn fángjiān) = ganti kamar, jadi tempatnya 宾馆 (bīnguǎn) hotel." }),
  mc({ task: L_SHORT, level: 2, audio: "男：这个菜你觉得怎么样？女：很好吃，就是有点儿甜。", prompt: "女的觉得这个菜怎么样？", opts: ["好吃，但是有点儿甜", "不好吃", "太少了"], explain: "就是有点儿甜 (jiùshì yǒudiǎnr tián) = hanya saja agak manis; 就是 di sini berarti 'tapi'." }),
  mc({ task: L_SHORT, level: 2, audio: "女：你的汉语说得越来越好了！男：谢谢，我每天都跟中国同事练习。", prompt: "男的为什么汉语越来越好？", opts: ["每天跟中国同事练习", "每天看中文电视", "在中国上大学"], explain: "越来越好 (yuè lái yuè hǎo) = makin lama makin baik; 同事 (tóngshì) = rekan kerja." }),
  // Mahir
  mc({ task: L_SHORT, level: 3, audio: "男：我们坐的飞机几点起飞？女：票上写的是下午三点，可是刚才说要晚一个小时。", prompt: "飞机现在几点起飞？", opts: ["下午四点", "下午三点", "下午两点"], explain: "晚一个小时 (wǎn yí ge xiǎoshí) = terlambat satu jam: 3 + 1 = pukul 4 sore." }),
  mc({ task: L_SHORT, level: 3, audio: "女：小王的女朋友长什么样？男：个子不高，头发很长，特别爱笑。", prompt: "关于小王的女朋友，可以知道什么？", opts: ["头发很长", "个子很高", "不爱笑"], explain: "头发很长 (tóufa hěn cháng) = rambutnya panjang; 个子不高 = tidak tinggi; 爱笑 (ài xiào) = suka tersenyum." }),
  mc({ task: L_SHORT, level: 3, audio: "男：这条裤子比那条便宜五十块，你买这条吧。女：可是那条颜色好看，我还是买那条吧。", prompt: "女的要买哪条裤子？", opts: ["颜色好看的那条", "便宜的那条", "两条都买"], explain: "还是买那条 (háishi mǎi nà tiáo) = tetap membeli yang itu, yaitu yang warnanya bagus walau lebih mahal." }),
  mc({ task: L_SHORT, level: 3, audio: "女：你不是说要去看比赛吗？怎么还在家？男：下大雨了，比赛不比了，下个星期再比。", prompt: "男的为什么还在家？", opts: ["比赛不比了", "他生病了", "他没买到票"], explain: "比赛不比了 (bǐsài bù bǐ le) = pertandingan batal karena hujan deras, ditunda ke minggu depan." }),
];

// ---------- 听力 第四部分: 对话理解 (长) ----------

const listenLong: Question[] = [
  // Dasar: empat giliran, satu pertanyaan
  ...dlg(1, "女：明天是你的生日，你想要什么礼物？男：我想要一个新的笔记本。女：是电脑还是写字的？男：写字的，我喜欢用笔记东西。", [
    { q: "男的想要什么礼物？", opts: ["写字的笔记本", "笔记本电脑", "一个新手机"], explain: "笔记本 (bǐjìběn) bisa berarti buku catatan atau laptop; ia menjawab 写字的 (xiě zì de) = untuk menulis." },
  ]),
  ...dlg(1, "男：喂，妈妈，我今天晚上不回家吃饭了。女：怎么了？男：公司要开会，可能很晚才结束。女：好，那你别太累了。", [
    { q: "男的今天晚上为什么不回家吃饭？", opts: ["公司要开会", "要去见朋友", "他生病了"], explain: "开会 (kāihuì) = rapat; 很晚才结束 (hěn wǎn cái jiéshù) = baru selesai larut." },
  ]),
  ...dlg(1, "女：你好，我想借这几本书。男：好，请给我看一下你的学生卡。女：给您。可以借多长时间？男：两个星期。", [
    { q: "书可以借多长时间？", opts: ["两个星期", "两个月", "一个星期"], explain: "两个星期 (liǎng ge xīngqī) = dua minggu." },
  ]),
  // Menengah
  ...dlg(2, "男：你最近怎么瘦了这么多？女：我每天下班以后都去锻炼身体。男：去哪儿锻炼？女：我家附近的公园，一边跑步一边听音乐，很舒服。", [
    { q: "女的为什么瘦了？", opts: ["每天锻炼身体", "吃得很少", "工作太忙"], explain: "锻炼身体 (duànliàn shēntǐ) = berolahraga, setiap hari sesudah pulang kerja." },
    { q: "女的一般在哪儿锻炼？", opts: ["家附近的公园", "公司里", "学校里"], explain: "我家附近的公园 (wǒ jiā fùjìn de gōngyuán) = taman dekat rumah. 一边…一边 (yìbiān… yìbiān) = sambil." },
  ]),
  ...dlg(2, "女：经理，我明天想请一天假。男：有什么事吗？女：我奶奶生病了，我要带她去医院检查一下。男：没问题，你去吧。", [
    { q: "女的为什么要请假？", opts: ["要带奶奶去医院", "她自己生病了", "要去机场接人"], explain: "请假 (qǐngjià) = minta izin; yang sakit neneknya (奶奶 nǎinai), ia mengantar ke rumah sakit untuk 检查 (jiǎnchá) diperiksa." },
  ]),
  ...dlg(2, "男：这个城市的冬天冷吗？女：不太冷，但是经常刮风。男：会下雪吗？女：很少下雪，几年才下一次。", [
    { q: "这个城市的冬天怎么样？", opts: ["经常刮风", "经常下雪", "非常冷"], explain: "经常刮风 (jīngcháng guā fēng) = sering berangin; salju jarang (很少下雪), dan tidak terlalu dingin (不太冷)." },
  ]),
  // Mahir: dua pertanyaan per dialog
  ...dlg(3, "女：你周末去看熊猫了吗？男：去了，可是人太多了，我们等了一个多小时才看到。女：熊猫可爱吗？男：非常可爱！不过它们一直在睡觉，几乎没动。", [
    { q: "男的等了多长时间才看到熊猫？", opts: ["一个多小时", "半个小时", "两个多小时"], explain: "一个多小时 (yí ge duō xiǎoshí) = lebih dari satu jam; 才 (cái) = baru." },
    { q: "熊猫在做什么？", opts: ["一直在睡觉", "一直在吃东西", "在树上玩儿"], explain: "一直在睡觉 (yìzhí zài shuìjiào) = terus tidur; 几乎没动 (jīhū méi dòng) = hampir tidak bergerak." },
  ]),
  ...dlg(3, "男：你的行李箱怎么这么小？只去三天吗？女：不，去一个星期。男：那你带的衣服少了吧？女：那边很热，我只带了几件衬衫和两条裙子。男：别忘了带伞，听说那儿经常下雨。", [
    { q: "女的要去多长时间？", opts: ["一个星期", "三天", "一个月"], explain: "Tebakan laki-laki 三天 dibantah: 不，去一个星期 (yí ge xīngqī) = satu minggu." },
    { q: "男的让女的带什么？", opts: ["伞", "帽子", "衬衫"], explain: "别忘了带伞 (bié wàngle dài sǎn) = jangan lupa bawa payung. Kemeja (衬衫) sudah dibawa si perempuan." },
  ]),
];

// ---------- 阅读 第一部分: 句子匹配 ----------

const MATCH = "Pilih kalimat yang paling cocok dengan kalimat ini.";

const readMatch: Question[] = [
  // Dasar
  mc({ task: R_MATCH, level: 1, passage: "你的作业写完了吗？", prompt: MATCH, opts: ["还没有，还有两个题没做。", "我在学校学习。", "老师很认真。", "明天是星期六。"], explain: "写完了吗 (xiěwán le ma) = sudah selesai belum; dijawab 还没有 (hái méiyǒu) = belum." }),
  mc({ task: R_MATCH, level: 1, passage: "这个周末我们去哪儿玩儿？", prompt: MATCH, opts: ["去河边骑自行车，怎么样？", "我是骑自行车来的。", "公园很大。", "我周末很累。"], explain: "去哪儿 (qù nǎr) = pergi ke mana; jawabannya usul tempat dan kegiatan: 去河边 (qù hé biān) = ke tepi sungai." }),
  mc({ task: R_MATCH, level: 1, passage: "你怎么不高兴了？", prompt: MATCH, opts: ["我的照相机找不到了。", "我很喜欢照相。", "不客气。", "我们一起去吧。"], explain: "怎么不高兴了 (zěnme bù gāoxìng le) = kenapa sedih; dijawab alasan: kameranya tidak ketemu (找不到 zhǎo bu dào)." }),
  // Menengah
  mc({ task: R_MATCH, level: 2, passage: "欢迎你来我家！", prompt: MATCH, opts: ["谢谢，你家真干净啊！", "没关系，下次吧。", "我家在三层。", "请慢慢吃。"], explain: "欢迎 (huānyíng) = selamat datang; tamu menjawab 谢谢 dan memuji rumahnya (干净 gānjìng = bersih)." }),
  mc({ task: R_MATCH, level: 2, passage: "我能用一下你的笔吗？", prompt: MATCH, opts: ["当然可以，给你。", "我的笔是蓝色的。", "我不会写这个字。", "对不起，我来晚了。"], explain: "能…吗 (néng… ma) = bolehkah; dijawab 当然可以 (dāngrán kěyǐ) = tentu boleh." }),
  mc({ task: R_MATCH, level: 2, passage: "这个房间太热了，空调是不是坏了？", prompt: MATCH, opts: ["我已经告诉服务员了，他马上来看看。", "这个房间很安静。", "冬天要多穿衣服。", "我不喜欢开车。"], explain: "空调坏了 (kōngtiáo huài le) = AC rusak; tanggapan yang nyambung: sudah memberi tahu pelayan (服务员)." }),
  // Mahir
  mc({ task: R_MATCH, level: 3, passage: "你觉得这件衬衫怎么样？", prompt: MATCH, opts: ["颜色不错，就是有点儿短。", "我觉得他是个好人。", "我今天穿了一件衬衫。", "这件事很重要。"], explain: "觉得…怎么样 = bagaimana pendapatmu; jawabannya menilai kemeja: warnanya bagus, hanya agak pendek (短 duǎn)." }),
  mc({ task: R_MATCH, level: 3, passage: "你怎么知道明天要下雨？", prompt: MATCH, opts: ["我刚才在电视上看到的。", "明天我不出去了。", "下雨的时候别骑车。", "我也不知道他是谁。"], explain: "怎么知道 (zěnme zhīdào) = dari mana tahu; dijawab sumbernya: melihat di televisi (电视上看到的)." }),
  mc({ task: R_MATCH, level: 3, passage: "除了汉语以外，你还学过什么？", prompt: MATCH, opts: ["我还学过一点儿英语。", "我学了三年汉语了。", "汉语很难，也很有意思。", "我在北京学汉语。"], explain: "除了…以外，还 (chúle… yǐwài, hái) = selain … juga; jawabannya bahasa lain: 还学过英语. Pilihan lain hanya bicara soal bahasa Mandarin." }),
  mc({ task: R_MATCH, level: 3, passage: "我的行李箱太重了，拿不动。", prompt: MATCH, opts: ["别着急，我帮你拿。", "我的行李箱是新的。", "你应该多吃一点儿。", "我也觉得很重要。"], explain: "拿不动 (ná bu dòng) = tidak kuat mengangkat; tanggapannya menawarkan bantuan: 我帮你拿 (wǒ bāng nǐ ná)." }),
];

// ---------- 阅读 第二部分: 选词填空 ----------

const readGap: Question[] = [
  // Dasar
  mc({ task: R_GAP, level: 1, prompt: "我（　）去图书馆借了两本书。", opts: ["刚才", "以后", "明天", "正在"], explain: "刚才 (gāngcái) = barusan, cocok dengan 了 (sudah terjadi). 以后 dan 明天 menunjuk masa depan." }),
  mc({ task: R_GAP, level: 1, prompt: "你看，这只小猫多（　）啊！", opts: ["可爱", "认真", "简单", "清楚"], explain: "多 + kata sifat + 啊 = betapa …!; 可爱 (kě'ài) = lucu/menggemaskan." }),
  mc({ task: R_GAP, level: 1, prompt: "我饿了，我们去吃（　）东西吧。", opts: ["点儿", "本", "双", "张"], explain: "吃点儿东西 (chī diǎnr dōngxi) = makan sedikit sesuatu. 本, 双, 张 adalah kata penggolong untuk buku, pasangan, dan benda tipis." }),
  mc({ task: R_GAP, level: 1, prompt: "这个问题很（　），我会回答。", opts: ["简单", "难", "奇怪", "着急"], explain: "简单 (jiǎndān) = mudah, sehingga ia bisa menjawab (会回答)." }),
  // Menengah: 把, 被, 一边, 应该
  mc({ task: R_GAP, level: 2, prompt: "他（　）妹妹的生日蛋糕吃完了。", opts: ["把", "被", "比", "向"], explain: "Subjek + 把 (bǎ) + objek + kata kerja + hasil: 他把蛋糕吃完了 = ia menghabiskan kuenya." }),
  mc({ task: R_GAP, level: 2, prompt: "我的自行车（　）弟弟骑走了。", opts: ["被", "把", "比", "向"], explain: "Kalimat pasif: benda + 被 (bèi) + pelaku + kata kerja: sepedaku dibawa pergi adik." }),
  mc({ task: R_GAP, level: 2, prompt: "她一边做饭，（　）唱歌。", opts: ["一边", "一起", "一直", "一样"], explain: "一边…一边… (yìbiān… yìbiān…) = sambil; dua kegiatan bersamaan." }),
  mc({ task: R_GAP, level: 2, prompt: "外面很冷，你（　）多穿点儿衣服。", opts: ["应该", "以为", "终于", "已经"], explain: "应该 (yīnggāi) = sebaiknya/seharusnya, untuk memberi saran." }),
  // Mahir: pasangan kata hubung dan nuansa
  mc({ task: R_GAP, level: 3, prompt: "他每天都跟中国朋友练习说汉语，所以说得越来越（　）了。", opts: ["好", "难", "少", "久"], explain: "越来越好 (yuè lái yuè hǎo) = makin baik; hasil yang logis dari latihan setiap hari." }),
  mc({ task: R_GAP, level: 3, prompt: "（　）他每天学习到很晚，但是考试成绩还是不太好。", opts: ["虽然", "因为", "只要", "如果"], explain: "Pasangan 虽然…但是 (suīrán… dànshì) = walaupun … tetapi; 但是 di kalimat kedua adalah petunjuknya." }),
  mc({ task: R_GAP, level: 3, prompt: "只要你认真复习，考试（　）没问题。", opts: ["就", "才", "又", "再"], explain: "Pasangan 只要…就 (zhǐyào… jiù) = asalkan … pasti. 才 dipakai dengan 只有 (只有…才)." }),
  mc({ task: R_GAP, level: 3, prompt: "这件事你别（　），我们一起想办法。", opts: ["着急", "满意", "关心", "同意"], explain: "别着急 (bié zháojí) = jangan cemas; cocok dengan 一起想办法 (mari cari jalan keluar bersama)." }),
];

// ---------- 阅读 第三部分: 阅读理解 ----------

const WANG = "王先生在一家银行工作。他家离银行很远，以前每天开车上班要一个多小时。上个月他搬到了银行附近，现在走路十分钟就到了。他说，搬家以后每天能多睡一个小时，而且还能一边走路一边锻炼身体。";

const readText: Question[] = [
  // Dasar
  mc({ task: R_READ, level: 1, passage: "我叫李明，是一名大学生。我的爱好是踢足球，每个周末都和同学一起去学校旁边的公园踢球。", prompt: "★ 李明的爱好是什么？", opts: ["踢足球", "打篮球", "游泳"], explain: "爱好 (àihào) = hobi; 踢足球 (tī zúqiú) = main sepak bola." }),
  mc({ task: R_READ, level: 1, passage: "今天是阴天，下午可能会下雨，你出门的时候别忘了带伞。", prompt: "★ 说话人让我们带什么？", opts: ["伞", "帽子", "照相机"], explain: "别忘了带伞 (bié wàngle dài sǎn) = jangan lupa bawa payung." }),
  mc({ task: R_READ, level: 1, passage: "这家店的面包很新鲜，每天早上六点就开门，很多人上班前都来这儿买早饭。", prompt: "★ 这家店的面包怎么样？", opts: ["很新鲜", "很贵", "不好吃"], explain: "新鲜 (xīnxiān) = segar. Harga tidak disebut." }),
  // Menengah
  mc({ task: R_READ, level: 2, passage: "我的邻居是一位老奶奶，她一个人住。她的孩子都在国外工作，所以我经常去看看她，帮她打扫房间。", prompt: "★ 老奶奶的孩子在哪儿？", opts: ["在国外", "跟她住在一起", "在她家附近"], explain: "在国外工作 (zài guówài gōngzuò) = bekerja di luar negeri; nenek itu tinggal sendiri (一个人住)." }),
  mc({ task: R_READ, level: 2, passage: "小红小时候很害怕狗。后来邻居家有了一只小狗，非常可爱，小红每天都去跟它玩儿，现在她一点儿也不害怕了。", prompt: "★ 小红现在：", opts: ["不害怕狗了", "还是很害怕狗", "自己买了一只狗"], explain: "一点儿也不害怕了 (yìdiǎnr yě bú hàipà le) = sama sekali tidak takut lagi. Anjingnya milik tetangga (邻居家)." }),
  mc({ task: R_READ, level: 2, passage: "北京的春天很短，常常刮风；夏天比较热，经常下雨；秋天最舒服，不冷也不热，是去北京旅游最好的季节。", prompt: "★ 去北京旅游最好的季节是：", opts: ["秋天", "春天", "夏天"], explain: "秋天最舒服 (qiūtiān zuì shūfu) = musim gugur paling nyaman; 季节 (jìjié) = musim." }),
  // Mahir: satu bacaan untuk dua pertanyaan, lalu kesimpulan
  mc({ task: R_READ, level: 3, passage: WANG, prompt: "★ 王先生上个月做了什么？", opts: ["搬家了", "换工作了", "买了新车"], explain: "搬到了银行附近 (bāndàole yínháng fùjìn) = pindah ke dekat bank. Ia tetap bekerja di bank yang sama." }),
  mc({ task: R_READ, level: 3, passage: WANG, prompt: "★ 关于王先生现在，可以知道什么？", opts: ["每天能多睡一会儿", "每天开车上班", "家离银行很远"], explain: "每天能多睡一个小时 (néng duō shuì yí ge xiǎoshí) = bisa tidur satu jam lebih lama. Naik mobil dan rumah jauh adalah keadaan dulu (以前)." }),
  mc({ task: R_READ, level: 3, passage: "学习汉语，除了每天看书以外，还要多听、多说。只要你经常跟中国人说话，就会发现自己的汉语越来越好。", prompt: "★ 这段话主要告诉我们：", opts: ["学汉语要多跟中国人说话", "学汉语只看书就可以了", "汉语非常难学"], explain: "除了看书以外，还要多听、多说 = selain membaca, juga harus banyak mendengar dan berbicara; 只要…就 menegaskan pentingnya berbicara." }),
  mc({ task: R_READ, level: 3, passage: "我昨天在商店买了一条裤子，回家一试，发现有点儿长。今天我又去了那家商店，服务员很热情，给我换了一条短一点儿的。", prompt: "★ 他今天为什么去商店？", opts: ["换裤子", "再买一条裤子", "买一条裙子"], explain: "有点儿长 (yǒudiǎnr cháng) = agak panjang, jadi 换 (huàn) = ditukar dengan yang lebih pendek, bukan membeli lagi." }),
];

// ---------- 书写 第一部分: 完成句子 ----------

const ARRANGE = "Susun menjadi satu kalimat.";

const order = (level: Lv, items: string[], explain: string): Question => ({ type: "order", task: W_ORDER, level, prompt: ARRANGE, items, joiner: "", explain });

const writeOrder: Question[] = [
  // Dasar: S + (keterangan) + P + O
  order(1, ["我", "非常", "喜欢", "这个城市"], "我非常喜欢这个城市。 (Wǒ fēicháng xǐhuan zhège chéngshì.) = Saya sangat suka kota ini. Kata keterangan 非常 sebelum kata kerja."),
  order(1, ["他哥哥的", "个子", "特别", "高"], "他哥哥的个子特别高。 (Tā gēge de gèzi tèbié gāo.) = Kakaknya sangat tinggi. 特别 (tèbié) = sangat, sebelum kata sifat."),
  order(1, ["请你", "把", "门", "关上"], "请你把门关上。 (Qǐng nǐ bǎ mén guānshang.) = Tolong tutup pintunya. Pola 把 + objek + kata kerja + hasil."),
  order(1, ["爸爸", "正在", "看", "新闻"], "爸爸正在看新闻。 (Bàba zhèngzài kàn xīnwén.) = Ayah sedang menonton berita. 正在 (zhèngzài) = sedang, sebelum kata kerja."),
  // Menengah: 比, 被, 越来越, 把
  order(2, ["我弟弟", "比我", "高", "一点儿"], "我弟弟比我高一点儿。 (Wǒ dìdi bǐ wǒ gāo yìdiǎnr.) = Adik saya sedikit lebih tinggi dari saya. 一点儿 diletakkan sesudah kata sifat."),
  order(2, ["我的自行车", "被", "同事", "骑走了"], "我的自行车被同事骑走了。 (Wǒ de zìxíngchē bèi tóngshì qízǒu le.) = Sepeda saya dipakai pergi oleh rekan kerja. Pasif: benda + 被 + pelaku + kata kerja."),
  order(2, ["天气", "越来越", "冷", "了"], "天气越来越冷了。 (Tiānqì yuè lái yuè lěng le.) = Cuaca makin lama makin dingin. 越来越 + kata sifat, lalu 了 di akhir."),
  order(2, ["我", "把作业", "写完", "了"], "我把作业写完了。 (Wǒ bǎ zuòyè xiěwán le.) = Saya sudah menyelesaikan PR. 写完 = kata kerja + pelengkap hasil."),
  // Mahir: kata hubung berpasangan
  order(3, ["他除了游泳以外", "还", "喜欢", "爬山"], "他除了游泳以外还喜欢爬山。 (Tā chúle yóuyǒng yǐwài hái xǐhuan pá shān.) = Selain berenang, ia juga suka mendaki gunung. 还 (hái) tepat sebelum kata kerja."),
  order(3, ["虽然", "今天很累，", "但是我", "很高兴"], "虽然今天很累，但是我很高兴。 (Suīrán jīntiān hěn lèi, dànshì wǒ hěn gāoxìng.) = Walaupun hari ini capek, saya senang."),
  order(3, ["只要你", "努力", "就一定", "能学好"], "只要你努力就一定能学好。 (Zhǐyào nǐ nǔlì jiù yídìng néng xuéhǎo.) = Asalkan kamu berusaha, pasti bisa menguasainya. 只要…就 = asalkan … maka."),
  order(3, ["我把", "那本书", "放在", "桌子上了"], "我把那本书放在桌子上了。 (Wǒ bǎ nà běn shū fàng zài zhuōzi shang le.) = Saya menaruh buku itu di atas meja. 把 + objek + 放在 + tempat."),
];

// ---------- 书写 第二部分: 写汉字 ----------

const HANZI = "Tulis hanzi untuk pinyin dalam kurung.";

const hanzi = (level: Lv, display: string, answer: string, accept: string[], explain: string): Question => ({
  type: "type",
  task: W_HANZI,
  level,
  prompt: HANZI,
  display,
  answer,
  accept,
  explain,
});

const writeHanzi: Question[] = [
  // Dasar
  hanzi(1, "我很（ài）吃苹果。", "爱", ["愛"], "ài = 爱 (suka/cinta). 爱吃 = suka makan."),
  hanzi(1, "今天是星期（tiān），我不上班。", "天", ["星期天"], "tiān = 天; 星期天 (xīngqītiān) = hari Minggu."),
  hanzi(1, "他明天（zuò）飞机去北京。", "坐", [], "zuò = 坐 (naik/duduk); 坐飞机 = naik pesawat. Jangan tertukar dengan 做 (zuò, membuat) atau 座."),
  hanzi(1, "这本书很有意（si）。", "思", ["意思"], "意思 (yìsi) = arti; 有意思 = menarik. Suku kedua bernada netral."),
  // Menengah
  hanzi(2, "我（kě）了，想喝点儿水。", "渴", [], "kě = 渴 (haus), berradikal air 氵. 可 (kě, boleh) bunyinya sama tetapi artinya lain."),
  hanzi(2, "请（gěi）我一杯茶。", "给", ["給"], "gěi = 给 (memberi/untuk)."),
  hanzi(2, "外面在下（yǔ），别忘了带伞。", "雨", ["下雨"], "yǔ = 雨 (hujan); 下雨 = turun hujan."),
  hanzi(2, "我的汉语水平提（gāo）了很多。", "高", ["提高"], "提高 (tígāo) = meningkatkan; 高 = tinggi."),
  // Mahir
  hanzi(3, "我已经（xí）惯这里的生活了。", "习", ["習", "习惯", "習慣"], "习惯 (xíguàn) = terbiasa. Hanzi 习 sering tertukar dengan 刁."),
  hanzi(3, "她的（tóu）发很长，也很漂亮。", "头", ["頭", "头发", "頭髮"], "头发 (tóufa) = rambut; 头 = kepala."),
  hanzi(3, "医生说我需要多（xiū）息。", "休", ["休息"], "休息 (xiūxi) = istirahat; 休 = orang (亻) bersandar di pohon (木)."),
  hanzi(3, "这个问题很简（dān），大家都会。", "单", ["單", "简单", "簡單"], "简单 (jiǎndān) = sederhana/mudah."),
];

export const hsk3Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenPic, ...listenTf, ...listenShort, ...listenLong, ...readMatch, ...readGap, ...readText, ...writeOrder, ...writeHanzi],
  taskGroups: [
    { name: "听力", tasks: [L_PIC, L_TF, L_SHORT, L_LONG] },
    { name: "阅读", tasks: [R_MATCH, R_GAP, R_READ] },
    { name: "书写", tasks: [W_ORDER, W_HANZI] },
  ],
  taskAlias: {
    判断对错: L_TF,
    听力: L_SHORT,
    对话: L_LONG,
    句子匹配: R_MATCH,
    选词填空: R_GAP,
    句子: R_GAP,
    阅读理解: R_READ,
    完成句子: W_ORDER,
    写汉字: W_HANZI,
  },
};
