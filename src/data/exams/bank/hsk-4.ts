import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal HSK 4 (format HSK 2.0: 听力 tiga bagian, dengan 对话 dan 短文 di
 * bagian ketiga dipisah; 阅读 tiga bagian; 书写 dua bagian). Bertahap dari Dasar
 * (informasi langsung, kosakata sehari-hari) ke Menengah (alasan, tempat, sebab-
 * akibat, 如果…就, 不但…而且) dan Mahir (kesimpulan, 连…都, 既…又, 即使…也,
 * 无论…都, 却, 竟然, 难道, 不得不, 并且). Kosakata dijaga di dalam daftar HSK 1–4.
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

const L_TF = "听力: 判断对错";
const L_SHORT = "听力: 对话理解 (短)";
const L_LONG = "听力: 对话理解 (长)";
const L_TEXT = "听力: 短文理解";
const R_GAP = "阅读: 选词填空";
const R_ORDER = "阅读: 排列顺序";
const R_READ = "阅读: 阅读理解";
const W_ORDER = "书写: 完成句子";
const W_PIC = "书写: 看图用词造句";

/** Satu naskah audio untuk beberapa pertanyaan. */
const listen = (task: string, level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task, level, audio, prompt: q, opts, explain }));

/** Satu bacaan untuk beberapa pertanyaan. */
const read = (level: Lv, passage: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: R_READ, level, passage, prompt: q, opts, explain }));

// ---------- 听力 第一部分: 判断对错 ----------

const listenTf: Question[] = [
  // Dasar: informasi disebut langsung
  tf(L_TF, 1, { audio: "我们公司离地铁站很近，走路只要五分钟，所以大部分同事都坐地铁上班。", prompt: "Pernyataan: ★ 公司离地铁站很远。", ok: false, explain: "离地铁站很近 (lí dìtiě zhàn hěn jìn) = dekat dengan stasiun kereta bawah tanah, hanya lima menit jalan kaki." }),
  tf(L_TF, 1, { audio: "这家饭馆的菜不但味道好，而且价格也不贵，所以每天中午都有很多人在这儿吃饭。", prompt: "Pernyataan: ★ 这家饭馆中午客人很多。", ok: true, explain: "每天中午都有很多人 (měitiān zhōngwǔ dōu yǒu hěn duō rén) = setiap siang banyak orang makan di sana. 不但…而且 (búdàn… érqiě) = bukan hanya … tetapi juga." }),
  tf(L_TF, 1, { audio: "我的手机已经用了五年了，最近经常自己关机，我打算这个周末去买一个新的。", prompt: "Pernyataan: ★ 他想换手机。", ok: true, explain: "打算…买一个新的 (dǎsuàn… mǎi yí ge xīn de) = berencana membeli yang baru, karena ponselnya sering mati sendiri (自己关机)." }),
  tf(L_TF, 1, { audio: "小李从小就对音乐很感兴趣，大学学的也是音乐，现在他是一名钢琴老师。", prompt: "Pernyataan: ★ 小李是一名医生。", ok: false, explain: "钢琴老师 (gāngqín lǎoshī) = guru piano, bukan dokter (医生 yīshēng)." }),
  // Menengah: hitungan kecil, 即使…也, parafrase
  tf(L_TF, 2, { audio: "这次出差本来计划三天，后来因为工作没有完成，我又在那儿多留了两天。", prompt: "Pernyataan: ★ 他这次出差一共五天。", ok: true, explain: "本来计划三天 (běnlái jìhuà sān tiān) + 多留了两天 (duō liúle liǎng tiān) = 3 + 2 = lima hari." }),
  tf(L_TF, 2, { audio: "即使明天下雨，运动会也会按时举行，请大家八点以前到学校。", prompt: "Pernyataan: ★ 如果下雨，运动会就推迟。", ok: false, explain: "即使…也 (jíshǐ… yě) = sekalipun … tetap; 按时举行 (ànshí jǔxíng) = diadakan tepat waktu, jadi tidak ditunda (推迟 tuīchí)." }),
  tf(L_TF, 2, { audio: "我妹妹性格很活泼，跟谁都能聊得很高兴，连第一次见面的人都愿意跟她聊天。", prompt: "Pernyataan: ★ 妹妹不爱说话。", ok: false, explain: "活泼 (huópo) = lincah dan ceria; 连…都 (lián… dōu) = bahkan orang yang baru pertama bertemu pun mau mengobrol dengannya." }),
  tf(L_TF, 2, { audio: "为了保护环境，这个城市规定，从下个月开始，超市不再免费提供塑料袋。", prompt: "Pernyataan: ★ 以后在超市要花钱买塑料袋。", ok: true, explain: "不再免费提供 (bú zài miǎnfèi tígōng) = tidak lagi menyediakan gratis, berarti kantong plastik (塑料袋 sùliàodài) harus dibayar." }),
  // Mahir: perlu menyimpulkan
  tf(L_TF, 3, { audio: "很多人以为喝咖啡就不会累了。其实，咖啡只能让人暂时觉得有精神，如果长时间不休息，身体还是会受不了。", prompt: "Pernyataan: ★ 喝咖啡可以代替休息。", ok: false, explain: "暂时 (zànshí) = sementara; 还是会受不了 (háishi huì shòu bu liǎo) = tubuh tetap tidak tahan. Jadi kopi tidak bisa menggantikan (代替 dàitì) istirahat." }),
  tf(L_TF, 3, { audio: "那位作家的第一本小说刚写出来的时候，几乎没有人买。没想到十年以后，这本书竟然成了全国最受欢迎的小说之一。", prompt: "Pernyataan: ★ 那本小说一开始就很受欢迎。", ok: false, explain: "几乎没有人买 (jīhū méiyǒu rén mǎi) = hampir tak ada yang membeli; baru sepuluh tahun kemudian 竟然 (jìngrán, ternyata secara mengejutkan) menjadi populer." }),
  tf(L_TF, 3, { audio: "无论工作多忙，王经理每天晚上都要陪女儿看半个小时书。他说，孩子很快就会长大，这段时间比什么都重要。", prompt: "Pernyataan: ★ 王经理很重视陪孩子。", ok: true, explain: "无论…都 (wúlùn… dōu) = sesibuk apa pun tetap; 比什么都重要 (bǐ shénme dōu zhòngyào) = lebih penting dari apa pun. 重视 (zhòngshì) = menganggap penting." }),
  tf(L_TF, 3, { audio: "上个月我去一家大公司应聘，虽然准备了很长时间，却因为太紧张，把好几个问题都回答错了，最后没被选上。", prompt: "Pernyataan: ★ 他应聘的时候很紧张。", ok: true, explain: "却因为太紧张 (què yīnwèi tài jǐnzhāng) = namun karena terlalu gugup ia salah menjawab. Ia memang gugup, walaupun akhirnya tidak terpilih." }),
];

// ---------- 听力 第二部分: 对话理解 (短) ----------

const listenShort: Question[] = [
  // Dasar
  mc({ task: L_SHORT, level: 1, audio: "女：你怎么每天都带着雨伞？男：这儿的夏天经常突然下雨，带着比较放心。", prompt: "男的为什么每天带雨伞？", opts: ["经常突然下雨", "太阳太大了", "雨伞是新买的", "女的让他带的"], explain: "经常突然下雨 (jīngcháng tūrán xià yǔ) = sering tiba-tiba hujan; 放心 (fàngxīn) = tenang." }),
  mc({ task: L_SHORT, level: 1, audio: "男：我们坐几点的火车？女：十点一刻的，我们九点半出发应该来得及。", prompt: "火车几点开？", opts: ["十点一刻", "九点半", "十点半", "九点一刻"], explain: "十点一刻 (shí diǎn yí kè) = pukul 10.15; 九点半 adalah waktu berangkat dari rumah. 来得及 (lái de jí) = masih sempat." }),
  mc({ task: L_SHORT, level: 1, audio: "女：这个沙发坐着真舒服，多少钱？男：三千八，不过这个周末买可以打九折。", prompt: "关于沙发，可以知道什么？", opts: ["坐着很舒服", "不能打折", "只要三百八", "已经卖完了"], explain: "坐着真舒服 (zuòzhe zhēn shūfu) = nyaman diduduki. Harganya 三千八 (3.800), dan akhir pekan diskon 10% (打九折 dǎ jiǔ zhé)." }),
  mc({ task: L_SHORT, level: 1, audio: "男：你看起来很累，是不是不舒服？女：昨天晚上一直咳嗽，没睡好。", prompt: "女的怎么了？", opts: ["没睡好", "发烧了", "牙疼", "饿了"], explain: "一直咳嗽 (yìzhí késou) = terus batuk, jadi 没睡好 (méi shuì hǎo) = tidak tidur nyenyak." }),
  // Menengah: alasan, tempat, maksud
  mc({ task: L_SHORT, level: 2, audio: "女：听说你要搬家了？男：是啊，现在住的地方离公司太远，每天光在路上就要花两个小时。", prompt: "男的为什么要搬家？", opts: ["离公司太远", "房租太贵", "邻居太吵", "房子太小"], explain: "离公司太远 (lí gōngsī tài yuǎn) = terlalu jauh dari kantor; 光 (guāng) = hanya untuk perjalanan saja dua jam." }),
  mc({ task: L_SHORT, level: 2, audio: "男：小王，这份材料你能帮我翻译成英文吗？女：没问题，不过我手上还有点儿事，明天上午给你行吗？", prompt: "女的是什么意思？", opts: ["明天上午才能翻译好", "她不会说英语", "今天就能翻译好", "她不想帮忙"], explain: "没问题 (méi wèntí) = bisa, tetapi 明天上午给你 (míngtiān shàngwǔ gěi nǐ) = baru besok pagi diberikan karena masih ada pekerjaan lain." }),
  mc({ task: L_SHORT, level: 2, audio: "女：先生，您的行李超过二十公斤了，需要另外付钱。男：那我把这几本书拿出来，放在包里自己带吧。", prompt: "他们最可能在哪儿？", opts: ["机场", "书店", "银行", "邮局"], explain: "行李超过二十公斤 (xíngli chāoguò èrshí gōngjīn) = bagasi lebih dari 20 kg dan 另外付钱 (lìngwài fù qián) = bayar tambahan: ini terjadi di bandara." }),
  mc({ task: L_SHORT, level: 2, audio: "男：你觉得这个房子怎么样？女：交通是挺方便的，就是周围太吵了，我晚上肯定睡不着。", prompt: "女的觉得这个房子怎么样？", opts: ["周围太吵", "交通不方便", "房子太小", "非常安静"], explain: "就是周围太吵了 (jiùshì zhōuwéi tài chǎo le) = hanya saja sekitarnya terlalu bising. Transportasinya justru 挺方便 (tǐng fāngbiàn) = cukup mudah." }),
  // Mahir: 连…都, 难道, 却, makna tersirat
  mc({ task: L_SHORT, level: 3, audio: "女：你不是说今天要去看演出吗？怎么还在办公室？男：别提了，经理突然让我把明天开会用的表格做完再走。", prompt: "男的为什么还在办公室？", opts: ["要把表格做完", "演出取消了", "没买到票", "他不想去看演出"], explain: "别提了 (bié tí le) = jangan ditanya (kesal); 经理突然让我把表格做完 (bǎ biǎogé zuòwán) = manajer tiba-tiba menyuruhnya menyelesaikan tabel." }),
  mc({ task: L_SHORT, level: 3, audio: "男：这次考试你连一道题都没做错，太厉害了！女：哪里，其实很多题我是猜的，只是运气好。", prompt: "女的是什么意思？", opts: ["自己只是运气好", "考试太难了", "她没参加考试", "她做错了很多题"], explain: "连一道题都没做错 (lián yí dào tí dōu méi zuòcuò) = tak satu soal pun salah. 哪里 (nǎli) = merendah; 运气好 (yùnqi hǎo) = beruntung." }),
  mc({ task: L_SHORT, level: 3, audio: "女：难道你不知道明天的会改到下午了吗？男：真的吗？我还以为是上午九点呢，还好你告诉我了。", prompt: "关于明天的会，可以知道什么？", opts: ["改到下午了", "上午九点开始", "已经取消了", "男的不参加"], explain: "难道…吗 (nándào… ma) = masa kamu tidak tahu; 改到下午 (gǎi dào xiàwǔ) = dipindah ke sore. 九点 hanya dugaan lama si laki-laki (以为 yǐwéi)." }),
  mc({ task: L_SHORT, level: 3, audio: "男：你女儿学钢琴几年了？女：快五年了。一开始是我们让她学的，她并不愿意，现在却每天都主动练习。", prompt: "女儿现在怎么样？", opts: ["每天主动练习", "还是不愿意学", "刚开始学钢琴", "想去学画画儿"], explain: "现在却每天都主动练习 (xiànzài què měitiān dōu zhǔdòng liànxí) = sekarang malah berlatih atas kemauan sendiri. 却 menandai perubahan dari 并不愿意 (sama sekali tidak mau)." }),
];

// ---------- 听力 第三部分: 对话理解 (长) ----------

const listenLong: Question[] = [
  // Dasar: empat giliran, informasi langsung
  ...listen(L_LONG, 1, "男：您好，我想办一张银行卡。女：请问您带护照了吗？男：带了，给您。女：好，请先填一下这张表。", [
    { q: "男的想做什么？", opts: ["办银行卡", "换钱", "买机票", "寄信"], explain: "办一张银行卡 (bàn yì zhāng yínháng kǎ) = membuat kartu bank; 填表 (tián biǎo) = mengisi formulir." },
  ]),
  ...listen(L_LONG, 1, "女：你这个周末有空吗？男：周六要加班，周日有空。怎么了？女：我想请你帮我搬一下家具。男：没问题，周日上午我过去。", [
    { q: "男的什么时候去帮忙？", opts: ["周日上午", "周六上午", "周六下午", "周日晚上"], explain: "周六要加班 (jiābān) = Sabtu lembur; ia datang 周日上午 (zhōurì shàngwǔ) = Minggu pagi untuk mengangkat perabot (家具 jiājù)." },
  ]),
  ...listen(L_LONG, 1, "男：这件衬衫你穿着有点儿大吧？女：是有点儿大，我想换小一号的。男：那我陪你去商店换吧，正好我也想买双袜子。女：好，谢谢你。", [
    { q: "女的为什么要去商店？", opts: ["换一件小一点儿的衬衫", "买袜子", "买新裤子", "退还一件毛衣"], explain: "换小一号的 (huàn xiǎo yí hào de) = menukar dengan ukuran lebih kecil. Yang mau membeli kaus kaki (袜子 wàzi) adalah si laki-laki." },
  ]),
  ...listen(L_LONG, 1, "女：喂，李老师，我是小明的妈妈。小明今天发烧了，不能去学校了。男：严重吗？女：三十八度，我一会儿带他去医院。男：好的，让他好好休息。", [
    { q: "小明今天为什么不去学校？", opts: ["发烧了", "去旅游了", "学校放假了", "要去考试"], explain: "发烧 (fāshāo) = demam, 三十八度 = 38 derajat. 严重 (yánzhòng) = parah." },
  ]),
  // Menengah: cara, saran, pendapat
  ...listen(L_LONG, 2, "男：你最近在忙什么呢？女：我在准备一个演讲比赛，下个月就要比了。男：紧张吗？女：有点儿。不过我每天都对着镜子练习，现在好多了。", [
    { q: "女的怎么准备比赛？", opts: ["每天对着镜子练习", "每天去上课", "请老师帮忙", "跟男的一起练习"], explain: "对着镜子练习 (duìzhe jìngzi liànxí) = berlatih di depan cermin; 演讲比赛 (yǎnjiǎng bǐsài) = lomba pidato." },
  ]),
  ...listen(L_LONG, 2, "女：这个房间的空调是不是坏了？一点儿也不凉快。男：我看看，是坏了。女：那怎么办？今天这么热。男：我马上打电话找人来修，你先去会议室坐一会儿吧。", [
    { q: "男的让女的做什么？", opts: ["先去会议室", "打开窗户", "去买空调", "自己打电话找人修"], explain: "你先去会议室坐一会儿吧 (nǐ xiān qù huìyìshì zuò yíhuìr ba) = duduklah dulu di ruang rapat. Yang menelepon tukang adalah si laki-laki sendiri." },
  ]),
  ...listen(L_LONG, 2, "男：听说你去云南旅游了，怎么样？女：景色特别美，就是有点儿累，几乎每天都在爬山。男：吃的东西习惯吗？女：一开始觉得太辣，后来慢慢就习惯了。", [
    { q: "女的觉得那儿的菜怎么样？", opts: ["一开始觉得太辣", "一点儿也不辣", "太甜了", "很便宜"], explain: "一开始觉得太辣 (yì kāishǐ juéde tài là) = awalnya terasa terlalu pedas, lalu 慢慢就习惯了 = lama-lama terbiasa." },
  ]),
  ...listen(L_LONG, 2, "女：你怎么开始骑自行车上班了？男：一是为了锻炼身体，二是现在路上经常堵车，骑车比开车还快。女：可是下雨天怎么办？男：下雨天我就坐地铁。", [
    { q: "男的下雨天怎么上班？", opts: ["坐地铁", "骑自行车", "开车", "坐出租车"], explain: "下雨天我就坐地铁 (xià yǔ tiān wǒ jiù zuò dìtiě) = kalau hujan naik kereta bawah tanah. 堵车 (dǔchē) = macet." },
  ]),
  // Mahir: menyimpulkan, 竟然
  ...listen(L_LONG, 3, "男：王阿姨，您家孩子考上大学了吧？女：考上了，北京的一所大学，学法律。男：那太好了！以后可以当律师了。女：他自己倒是想当老师，我们也不知道他毕业以后会怎么选。", [
    { q: "关于王阿姨的孩子，可以知道什么？", opts: ["考上了北京的大学", "想当律师", "已经毕业了", "在上海上大学"], explain: "考上了 (kǎoshàng le) = sudah diterima, di 北京的一所大学 = sebuah universitas di Beijing. Yang menyebut 律师 (lǜshī, pengacara) si laki-laki; anaknya sendiri ingin jadi guru." },
  ]),
  ...listen(L_LONG, 3, "女：这份工作的工资比你现在的高不少，你怎么不去？男：工资是高，可是要经常出差，一年有一半时间不在家。女：那确实不太方便，孩子还小。男：对，我还是想多陪陪家人。", [
    { q: "男的为什么不去做这份工作？", opts: ["不想经常出差", "工资太低", "不喜欢那家公司", "离家太远"], explain: "要经常出差 (yào jīngcháng chūchāi) = harus sering dinas ke luar kota; ia ingin 多陪陪家人 (duō péipei jiārén) = lebih banyak menemani keluarga. Gajinya justru lebih tinggi." },
  ]),
  ...listen(L_LONG, 3, "男：昨天的足球比赛你看了吗？女：看了，真没想到我们队竟然输了。男：是啊，开始的时候还是二比零呢。女：后来队员们好像都累了，最后二比三。", [
    { q: "比赛的结果怎么样？", opts: ["他们的队二比三输了", "他们的队二比零赢了", "两个队进球一样多", "比赛推迟了"], explain: "竟然输了 (jìngrán shū le) = ternyata kalah. 二比零 (2–0) hanya skor awal; akhirnya 二比三 (2–3)." },
  ]),
  ...listen(L_LONG, 3, "女：你怎么把车卖了？男：公司搬到地铁站旁边了，开车上班还得找地方停车，太麻烦。女：那周末出去玩儿呢？男：需要的时候租一辆就行，比自己有车便宜多了。", [
    { q: "男的为什么把车卖了？", opts: ["坐地铁上班更方便", "车太旧了", "他不会开车", "他要搬家"], explain: "公司搬到地铁站旁边 (bān dào dìtiě zhàn pángbiān) = kantornya pindah ke samping stasiun, jadi naik kereta lebih praktis. Untuk akhir pekan ia cukup 租 (zū) = menyewa." },
  ]),
];

// ---------- 听力 第三部分: 短文理解 (dua pertanyaan per naskah) ----------

const listenText: Question[] = [
  // Dasar
  ...listen(L_TEXT, 1, "我叫张华，在一家电脑公司工作。我每天早上七点起床，先跑半个小时步，然后吃早饭。我住得离公司不远，所以一般骑自行车上班。周末我喜欢去图书馆看书，有时候也和朋友一起去爬山。", [
    { q: "张华在哪儿工作？", opts: ["电脑公司", "图书馆", "银行", "学校"], explain: "在一家电脑公司工作 (zài yì jiā diànnǎo gōngsī gōngzuò) = bekerja di perusahaan komputer. Perpustakaan hanya tempat ia membaca di akhir pekan." },
    { q: "张华一般怎么上班？", opts: ["骑自行车", "坐地铁", "开车", "走路"], explain: "一般骑自行车上班 (yìbān qí zìxíngchē shàngbān) = biasanya bersepeda ke kantor karena rumahnya tidak jauh." },
  ]),
  ...listen(L_TEXT, 1, "各位乘客，欢迎您乘坐本次航班。我们的飞机将在十分钟以后起飞，请大家关闭手机，坐好。本次航班从北京到上海，飞行时间大约两个小时。祝大家旅行愉快。", [
    { q: "这段话最可能在哪儿听到？", opts: ["飞机上", "火车上", "公共汽车上", "船上"], explain: "乘客 (chéngkè) = penumpang; 航班 (hángbān) = penerbangan; 起飞 (qǐfēi) = lepas landas." },
    { q: "飞机大约要飞多长时间？", opts: ["两个小时", "十分钟", "半个小时", "一个小时"], explain: "飞行时间大约两个小时 (dàyuē liǎng ge xiǎoshí) = sekitar dua jam. 十分钟 adalah waktu sampai pesawat lepas landas." },
  ]),
  // Menengah
  ...listen(L_TEXT, 2, "我刚来中国的时候，一句汉语也不会说，连买东西都很困难。后来，我的邻居，一位六十多岁的老师，每天晚上都教我说半个小时汉语。一年以后，我不但能跟别人聊天，而且还能看懂中文报纸了。我非常感谢她。", [
    { q: "他刚来中国的时候怎么样？", opts: ["不会说汉语", "汉语说得很好", "常常去买东西", "认识很多朋友"], explain: "一句汉语也不会说 (yí jù Hànyǔ yě bú huì shuō) = satu kalimat pun tidak bisa; 连买东西都很困难 = bahkan berbelanja pun sulit." },
    { q: "谁教他汉语？", opts: ["他的邻居", "他的同学", "他的女朋友", "公司的经理"], explain: "我的邻居 (línjū), 一位六十多岁的老师 = tetangganya, seorang guru berusia 60-an, yang mengajarinya setiap malam." },
  ]),
  ...listen(L_TEXT, 2, "很多人买东西的时候喜欢跟别人比较，看到别人有什么，自己也想要。其实，适合别人的东西不一定适合自己。买东西以前，最好先问问自己，我真的需要它吗？这样既能省钱，又能少浪费。", [
    { q: "说话人认为买东西以前应该怎么做？", opts: ["想想自己是不是真的需要", "跟别人比较一下", "多问问别人的意见", "去很多商店看看"], explain: "最好先问问自己，我真的需要它吗 = sebaiknya bertanya pada diri sendiri apakah benar-benar butuh. Membandingkan (比较 bǐjiào) dengan orang lain justru dikritik." },
    { q: "这样做有什么好处？", opts: ["能省钱", "能交朋友", "能买到最新的东西", "能让别人高兴"], explain: "既能省钱，又能少浪费 (jì néng shěng qián, yòu néng shǎo làngfèi) = bisa hemat uang sekaligus mengurangi pemborosan. Pola 既…又 = selain … juga." },
  ]),
  // Mahir
  ...listen(L_TEXT, 3, "一个年轻人问一位有名的画家，为什么自己画一张画只需要一天，可是卖掉它却常常要等一年。画家笑着回答，如果你用一年的时间去画一张画，那么也许一天就能把它卖掉。年轻人听了以后，终于明白了。很多时候我们太着急了，只有认真花时间，才能做出好东西。", [
    { q: "年轻人遇到了什么问题？", opts: ["画卖得太慢", "画画儿太慢", "不知道画什么", "画的价格太低"], explain: "卖掉它却常常要等一年 (màidiào tā què chángcháng yào děng yì nián) = untuk menjual lukisannya sering harus menunggu setahun. Melukisnya justru cepat, hanya sehari." },
    { q: "这个故事主要告诉我们什么？", opts: ["做事要认真花时间", "画画儿越快越好", "卖画比画画儿难", "年轻人应该多画画儿"], explain: "只有认真花时间，才能做出好东西 (zhǐyǒu… cái…) = hanya dengan meluangkan waktu sungguh-sungguh baru bisa menghasilkan karya bagus. 卖画比画画儿难 hanya keluhan si pemuda, bukan pesan cerita." },
  ]),
  ...listen(L_TEXT, 3, "现在很多年轻人习惯晚睡，他们觉得晚上比较安静，做事更认真。可是长时间晚睡不但会让人白天没精神，而且会影响身体健康。医生建议，大人每天最好睡七到八个小时，并且尽量在晚上十一点以前上床。即使工作再忙，也要保证睡觉的时间。", [
    { q: "很多年轻人为什么习惯晚睡？", opts: ["觉得晚上比较安静", "白天睡得很多", "晚上要加班", "喜欢晚上看电视"], explain: "觉得晚上比较安静 (juéde wǎnshang bǐjiào ānjìng) = merasa malam lebih tenang sehingga bisa bekerja lebih fokus." },
    { q: "医生建议大家怎么做？", opts: ["十一点以前上床", "每天睡十个小时", "晚上多工作", "白天多休息"], explain: "尽量在晚上十一点以前上床 (jǐnliàng… shàng chuáng) = usahakan tidur sebelum pukul 11 malam, 并且 (bìngqiě) = serta tidur 7–8 jam." },
  ]),
];

// ---------- 阅读 第一部分: 选词填空 ----------

const readGap: Question[] = [
  // Dasar: kosakata sehari-hari
  mc({ task: R_GAP, level: 1, prompt: "我今天忘了带钱包，你能先（　）我五十块钱吗？", opts: ["借", "花", "换", "赢"], explain: "借 (jiè) = meminjamkan/meminjam; lupa dompet, jadi minta dipinjami 50 yuan. 花 = membelanjakan, 赢 = menang." }),
  mc({ task: R_GAP, level: 1, prompt: "这条裤子有点儿长，你可以试试那条短（　）的。", opts: ["一些", "一下", "一切", "一共"], explain: "Kata sifat + 一些 (yìxiē) = sedikit lebih …: 短一些的 = yang sedikit lebih pendek. 一下 dipakai sesudah kata kerja, bukan kata sifat." }),
  mc({ task: R_GAP, level: 1, prompt: "他的（　）是打网球，每个周末都去打两个小时。", opts: ["爱好", "性格", "能力", "经验"], explain: "爱好 (àihào) = hobi. 性格 (xìnggé) = watak, 能力 (nénglì) = kemampuan, 经验 (jīngyàn) = pengalaman; tidak cocok dengan 是打网球." }),
  mc({ task: R_GAP, level: 1, prompt: "我们学校欢迎家长来（　），了解孩子在学校的学习和生活。", opts: ["参观", "散步", "出发", "毕业"], explain: "参观 (cānguān) = berkunjung melihat-lihat suatu tempat. 散步 = jalan-jalan santai, 出发 = berangkat, 毕业 = lulus." }),
  // Menengah: kata hubung dan kata kerja
  mc({ task: R_GAP, level: 2, prompt: "（　）你明天有空，我们就一起去看电影吧。", opts: ["如果", "虽然", "因为", "即使"], explain: "Pasangan 如果…就 (rúguǒ… jiù) = jika … maka. 即使 berpasangan dengan 也, 虽然 dengan 但是." }),
  mc({ task: R_GAP, level: 2, prompt: "这件事你不用担心，我（　）帮你解决。", opts: ["一定", "已经", "刚刚", "从来"], explain: "一定 (yídìng) = pasti; janji untuk masa depan. 已经 dan 刚刚 menunjuk hal yang sudah terjadi, 从来 biasanya dipakai dengan 不/没." }),
  mc({ task: R_GAP, level: 2, prompt: "他学习一直很努力，（　）每次考试成绩都很好。", opts: ["所以", "但是", "虽然", "或者"], explain: "Rajin belajar adalah sebab, nilai bagus akibatnya: 所以 (suǒyǐ) = maka. 但是 bertentangan, 虽然 harus di klausa pertama." }),
  mc({ task: R_GAP, level: 2, prompt: "这个城市的空气越来越好了，这是大家一起（　）环境的结果。", opts: ["保护", "保证", "表扬", "表示"], explain: "保护环境 (bǎohù huánjìng) = melindungi lingkungan. 保证 = menjamin, 表扬 = memuji, 表示 = menyatakan." }),
  // Mahir: pola HSK 4
  mc({ task: R_GAP, level: 3, prompt: "这道题太难了，（　）老师都不会做。", opts: ["连", "就", "却", "才"], explain: "Pola 连…都 (lián… dōu) = bahkan … pun: bahkan guru pun tidak bisa." }),
  mc({ task: R_GAP, level: 3, prompt: "（　）遇到什么困难，他都不会放弃。", opts: ["无论", "虽然", "即使", "因为"], explain: "无论 + kata tanya (什么) + 都 (wúlùn… dōu) = apa pun …, tetap. Kalimat ini memakai 都, jadi pasangannya 无论. 即使 berpasangan dengan 也, 虽然 dengan 但是/可是." }),
  mc({ task: R_GAP, level: 3, prompt: "我以为他会很生气，没想到他（　）笑了。", opts: ["竟然", "果然", "仍然", "当然"], explain: "竟然 (jìngrán) = ternyata (di luar dugaan), cocok dengan 没想到. 果然 = sesuai dugaan, kebalikannya; 当然 = tentu saja." }),
  mc({ task: R_GAP, level: 3, prompt: "因为航班取消了，我们（　）在机场附近的宾馆住了一晚。", opts: ["不得不", "难道", "并且", "既然"], explain: "不得不 (bù dé bù) = terpaksa; penerbangan batal (取消 qǔxiāo) sehingga terpaksa menginap. 难道 untuk pertanyaan retoris, 既然 = karena sudah (berpasangan dengan 就)." }),
];

// ---------- 阅读 第二部分: 排列顺序 ----------

const SEQ = "Urutkan ketiga bagian kalimat.";

const seq = (level: Lv, items: string[], explain: string): Question => ({ type: "order", task: R_ORDER, level, prompt: SEQ, items, joiner: "", explain });

const readOrder: Question[] = [
  // Dasar: urutan waktu dan sebab-akibat sederhana
  seq(1, ["小王是我的大学同学，", "毕业以后他去了上海工作，", "所以我们已经三年没见面了。"], "Kalimat pertama memperkenalkan 小王; 他 (tā) merujuk padanya, dan 所以 (suǒyǐ) = maka, menutup dengan akibat: sudah tiga tahun tidak bertemu."),
  seq(1, ["今天早上我起晚了，", "没来得及吃早饭，", "所以到公司以后觉得特别饿。"], "Urutan sebab-akibat: bangun kesiangan → 没来得及 (méi lái de jí) = tidak sempat sarapan → 所以 sangat lapar di kantor."),
  seq(1, ["这家商店的东西很便宜，", "而且服务员也很热情，", "所以客人一直很多。"], "而且 (érqiě) = lagi pula, menambah alasan kedua; 所以 menutup dengan akibat: pelanggannya selalu banyak."),
  seq(1, ["我妈妈每天早上六点就起床，", "先去公园跑步，", "然后回家给我们做早饭。"], "Bagian dengan subjek (我妈妈) di depan, lalu 先…然后 (xiān… ránhòu) = mula-mula … kemudian."),
  // Menengah: kata hubung berpasangan
  seq(2, ["虽然这次比赛我们输了，", "但是大家都很努力，", "所以老师还是表扬了我们。"], "虽然…但是 (suīrán… dànshì) = walaupun … tetapi; 所以 menutup: guru tetap memuji (表扬 biǎoyáng) kami."),
  seq(2, ["我本来打算今年夏天去海南旅游，", "可是公司突然让我去国外出差，", "只好把旅行推迟到秋天了。"], "本来 (běnlái) = semula merencanakan; 可是 = tetapi ada halangan; 只好 (zhǐhǎo) = terpaksa menunda ke musim gugur."),
  seq(2, ["小李不但会说英语，", "而且法语也说得很流利，", "因此公司经常让他去国外出差。"], "不但…而且 (búdàn… érqiě) = bukan hanya … tetapi juga; 因此 (yīncǐ) = karena itu, akibatnya di akhir."),
  seq(2, ["这本小说的故事非常有意思，", "我拿起来就放不下了，", "结果一个晚上就把它看完了。"], "Subjek 这本小说 di depan; 拿起来就放不下 = begitu dipegang tak bisa dilepas; 结果 (jiéguǒ) = akhirnya, habis dibaca dalam semalam."),
  // Mahir: 即使…也, 无论…都, 却
  seq(3, ["即使你已经很有经验了，", "也不能太相信自己，", "还是应该认真检查每一个地方。"], "即使…也 (jíshǐ… yě) = sekalipun … tetap tidak boleh; 还是应该 (háishi yīnggāi) = tetap harus memeriksa, melanjutkan nasihat itu."),
  seq(3, ["我原来以为这个城市冬天很冷，", "来了以后才发现，", "这里的冬天其实比我老家还暖和。"], "原来以为 (yuánlái yǐwéi) = semula mengira; 才发现 (cái fāxiàn) = baru sadar; 其实 (qíshí) = sebenarnya, isi temuannya di akhir."),
  seq(3, ["无论工作多忙，", "他每个月都会回老家一次，", "看看年纪大的父母。"], "无论…都 (wúlùn… dōu) = sesibuk apa pun tetap; 看看父母 menjelaskan tujuan pulang kampung, jadi di akhir."),
  seq(3, ["小张平时说话很少，", "可是一到讨论问题的时候，", "他却总能提出很好的意见。"], "Bagian dengan nama 小张 di depan; 一到…的时候 (yí dào… de shíhou) = setiap kali tiba saat …; 却 (què) = namun justru, di klausa terakhir bersama 他."),
];

// ---------- 阅读 第三部分: 阅读理解 ----------

const LIU = "刘阿姨今年六十五岁，以前从来没用过电脑。去年她的孙子出国留学了，为了能经常跟孙子聊天，她开始跟邻居学上网。一开始她连打字都不会，可是她每天坚持练习，现在不但能在网上和孙子聊天，而且还在网上开了一家小店，卖自己做的衣服。";

const readText: Question[] = [
  // Dasar: informasi langsung
  mc({ task: R_READ, level: 1, passage: "明天上午九点在三楼会议室开会，请大家准时参加，别忘了带上笔记本。", prompt: "★ 明天的会在哪儿开？", opts: ["三楼会议室", "九楼会议室", "经理办公室", "一楼大厅"], explain: "三楼会议室 (sān lóu huìyìshì) = ruang rapat lantai tiga. 九 adalah jamnya, bukan lantai." }),
  mc({ task: R_READ, level: 1, passage: "我家楼下新开了一家咖啡馆，环境很好，咖啡也不贵。我周末常常带着电脑去那儿写东西，一坐就是一个下午。", prompt: "★ 他周末常去咖啡馆做什么？", opts: ["写东西", "见朋友", "打工", "看电影"], explain: "带着电脑去那儿写东西 (xiě dōngxi) = membawa komputer untuk menulis; 一坐就是一个下午 = sekali duduk sampai sore habis." }),
  mc({ task: R_READ, level: 1, passage: "这种药一天吃三次，每次两片，吃完饭半小时以后再吃。吃这种药的时候不能喝酒。", prompt: "★ 这种药应该什么时候吃？", opts: ["吃完饭半小时以后", "吃饭以前半小时", "睡觉以前", "早上起床以后"], explain: "吃完饭半小时以后 (chīwán fàn bàn xiǎoshí yǐhòu) = setengah jam sesudah makan, tiga kali sehari." }),
  mc({ task: R_READ, level: 1, passage: "小林是个很粗心的人，经常忘记把钥匙放在哪儿了。为了解决这个问题，他在门口放了一个小盒子，每次回家都把钥匙放在里面。", prompt: "★ 小林为什么在门口放了一个盒子？", opts: ["怕找不到钥匙", "用来放信", "用来放鞋", "想送给邻居"], explain: "粗心 (cūxīn) = ceroboh, sering lupa menaruh kunci (钥匙 yàoshi); kotak (盒子 hézi) untuk menyimpan kunci." }),
  // Menengah: gagasan utama dan detail
  mc({ task: R_READ, level: 2, passage: "很多父母认为，孩子考试成绩好就是好孩子。其实，成绩只是一个方面，孩子能不能诚实地对待别人、懂不懂得关心别人，同样重要。", prompt: "★ 这段话主要想说明：", opts: ["判断孩子不能只看成绩", "成绩最重要", "父母应该多关心孩子的学习", "孩子应该多参加考试"], explain: "成绩只是一个方面 (zhǐ shì yí ge fāngmiàn) = nilai hanya satu sisi; kejujuran (诚实 chéngshí) dan kepedulian 同样重要 (tóngyàng zhòngyào) = sama pentingnya." }),
  mc({ task: R_READ, level: 2, passage: "我们公司正在招聘一名翻译，要求英语和汉语都说得很流利，并且有两年以上的工作经验。有兴趣的人请把自己的材料发到公司的电子邮箱。", prompt: "★ 根据这段话，这个工作要求：", opts: ["有两年以上的工作经验", "只会英语就可以", "必须是刚毕业的学生", "会开车"], explain: "招聘 (zhāopìn) = merekrut; 并且有两年以上的工作经验 = serta berpengalaman kerja lebih dari dua tahun. Bahasa Inggris dan Mandarin keduanya harus lancar." }),
  mc({ task: R_READ, level: 2, passage: "上个星期我在网上买了一台冰箱，本来说三天就能送到，结果等了一个星期才到。不过送货的师傅很客气，还帮我把冰箱放好了，所以我也就不生气了。", prompt: "★ 他为什么不生气了？", opts: ["送货的人很客气", "冰箱很便宜", "冰箱三天就到了", "他收到了礼物"], explain: "送货的师傅很客气 (sòng huò de shīfu hěn kèqi) = pengantar barangnya sopan dan membantu menaruh kulkas. Kulkasnya justru telat, seminggu baru sampai." }),
  mc({ task: R_READ, level: 2, passage: "这座城市的公共汽车从早上五点半开到晚上十一点。为了方便晚上下班的人，从下个月起，有几路车会开到夜里十二点。", prompt: "★ 从下个月起：", opts: ["有几路公共汽车开到夜里十二点", "所有公共汽车都开到夜里十二点", "公共汽车早上五点开始开", "公共汽车票更便宜了"], explain: "有几路车 (yǒu jǐ lù chē) = beberapa jalur saja, bukan semua (所有 suǒyǒu). Jam mulai tetap 五点半 (5.30)." }),
  // Mahir: satu bacaan untuk dua pertanyaan, lalu kesimpulan
  ...read(3, LIU, [
    { q: "★ 刘阿姨为什么开始学上网？", opts: ["想跟孙子聊天", "想在网上开店", "邻居让她学", "她要出国留学"], explain: "为了能经常跟孙子聊天 (wèile… gēn sūnzi liáotiān) = agar bisa sering mengobrol dengan cucunya yang kuliah di luar negeri. Toko online datang belakangan." },
    { q: "★ 关于刘阿姨，可以知道什么？", opts: ["在网上卖衣服", "以前常用电脑", "现在还不会打字", "去国外看孙子了"], explain: "在网上开了一家小店，卖自己做的衣服 = membuka toko kecil online, menjual baju buatannya sendiri. 以前从来没用过电脑 = dulu tak pernah memakai komputer." },
  ]),
  mc({ task: R_READ, level: 3, passage: "有人说，说话是一门艺术。同样一件事，用不同的方法说出来，效果可能完全不一样。比如批评别人的时候，如果先说说他做得好的地方，再说他的问题，别人往往更容易接受。", prompt: "★ 根据这段话，批评别人的时候最好：", opts: ["先说他做得好的地方", "直接说他的问题", "不要批评别人", "让别人先说"], explain: "先说说他做得好的地方，再说他的问题 = sebut dulu kelebihannya, baru masalahnya; dengan begitu 往往更容易接受 (wǎngwǎng gèng róngyì jiēshòu) = biasanya lebih mudah diterima." }),
  mc({ task: R_READ, level: 3, passage: "很多人以为成功需要特别的能力。其实，大部分成功的人只是比别人更能坚持。他们也会失败，也会难过，却从来不会因为一次失败就放弃。", prompt: "★ 这段话主要告诉我们：", opts: ["成功需要坚持", "成功的人从来不失败", "能力比坚持更重要", "失败了就应该放弃"], explain: "只是比别人更能坚持 (gèng néng jiānchí) = hanya lebih tekun dari orang lain. Mereka juga gagal (也会失败), tetapi 却从来不会…放弃 = tak pernah menyerah." }),
];

// ---------- 书写 第一部分: 完成句子 ----------

const ARRANGE = "Susun menjadi satu kalimat.";

const order = (level: Lv, items: string[], explain: string): Question => ({ type: "order", task: W_ORDER, level, prompt: ARRANGE, items, joiner: "", explain });

const writeOrder: Question[] = [
  // Dasar: S + (keterangan) + P + O
  order(1, ["这家", "饭馆的", "菜", "很好吃"], "这家饭馆的菜很好吃。 (Zhè jiā fànguǎn de cài hěn hǎochī.) = Masakan restoran ini enak. 这家 + 饭馆的 + kata benda menjadi subjek."),
  order(1, ["他", "把", "钥匙", "弄丢了"], "他把钥匙弄丢了。 (Tā bǎ yàoshi nòngdiū le.) = Ia menghilangkan kuncinya. Pola 把 + objek + kata kerja + hasil."),
  order(1, ["请大家", "把手机", "关一下"], "请大家把手机关一下。 (Qǐng dàjiā bǎ shǒujī guān yíxià.) = Mohon semuanya mematikan ponsel. 请 di awal, lalu 把 + objek + kata kerja + 一下."),
  order(1, ["她的", "性格", "非常", "活泼"], "她的性格非常活泼。 (Tā de xìnggé fēicháng huópo.) = Wataknya sangat lincah. 非常 sebelum kata sifat."),
  // Menengah: 让, 被, 把…成, 比
  order(2, ["这个", "消息", "让他", "很吃惊"], "这个消息让他很吃惊。 (Zhège xiāoxi ràng tā hěn chījīng.) = Kabar ini membuatnya terkejut. 让 (ràng) = membuat, diikuti orang + perasaan."),
  order(2, ["我们", "被", "这个故事", "感动了"], "我们被这个故事感动了。 (Wǒmen bèi zhège gùshi gǎndòng le.) = Kami tersentuh oleh cerita ini. Pasif: penerima + 被 + pelaku + kata kerja."),
  order(2, ["他把", "那份材料", "翻译成了", "英文"], "他把那份材料翻译成了英文。 (Tā bǎ nà fèn cáiliào fānyì chéngle Yīngwén.) = Ia menerjemahkan dokumen itu ke bahasa Inggris. 把 + objek + 翻译成 + bahasa."),
  order(2, ["这次考试的", "成绩", "比上次", "好多了"], "这次考试的成绩比上次好多了。 (Zhè cì kǎoshì de chéngjì bǐ shàng cì hǎo duō le.) = Nilai ujian kali ini jauh lebih baik dari sebelumnya. 比 + pembanding + kata sifat + 多了."),
  // Mahir: 连…都, 既…又, 难道, 竟然
  order(3, ["连", "小孩子", "都", "知道这个道理"], "连小孩子都知道这个道理。 (Lián xiǎo háizi dōu zhīdào zhège dàoli.) = Bahkan anak kecil pun tahu hal ini. 连 + yang ditekankan + 都."),
  order(3, ["他", "既是我的老师", "又是", "我的朋友"], "他既是我的老师又是我的朋友。 (Tā jì shì wǒ de lǎoshī yòu shì wǒ de péngyou.) = Ia guru sekaligus teman saya. 既…又 (jì… yòu) = … sekaligus …."),
  order(3, ["难道你", "还不", "相信", "我说的话吗"], "难道你还不相信我说的话吗？ (Nándào nǐ hái bù xiāngxìn wǒ shuō de huà ma?) = Masa kamu masih tidak percaya kata-kataku? 难道…吗 = pertanyaan retoris."),
  order(3, ["那个问题", "竟然", "被他", "解决了"], "那个问题竟然被他解决了。 (Nàge wèntí jìngrán bèi tā jiějué le.) = Masalah itu ternyata berhasil ia selesaikan. Kata keterangan 竟然 diletakkan sebelum 被."),
];

// ---------- 书写 第二部分: 看图用词造句 ----------

const pic = (level: Lv, scene: string, word: string, model: string, explain: string, extra: string): Question => ({
  type: "write",
  task: W_PIC,
  level,
  prompt: `Di ujian asli ada gambar. Bayangkan gambar ${scene}, lalu buat satu kalimat dengan kata 「${word}」.`,
  unit: "karakter",
  minWords: level === 1 ? 5 : level === 2 ? 6 : 8,
  maxWords: 30,
  minutes: 3,
  checklist: [`Memakai kata ${word}.`, "Kalimat lengkap: ada subjek dan predikat.", "Sesuai dengan gambar.", extra],
  model,
  explain,
});

const writePic: Question[] = [
  // Dasar: kata kerja dan benda konkret
  pic(1, "seorang laki-laki menyapu lantai kamarnya", "打扫", "他正在打扫自己的房间。", "打扫 (dǎsǎo) = membersihkan/menyapu. 正在 (zhèngzài) menunjukkan kegiatan yang sedang berlangsung.", "Bisa memakai 正在 untuk kegiatan yang sedang berlangsung."),
  pic(1, "seorang perempuan tersenyum melihat album foto lama", "照片", "她一边看照片一边笑。", "照片 (zhàopiàn) = foto; 一边…一边 (yìbiān… yìbiān) = sambil.", "Tambahkan detail kecil, mis. siapa atau kapan fotonya."),
  pic(1, "seorang anak laki-laki memegang sikat gigi dan pasta gigi di depan wastafel", "牙膏", "他每天早上用这种牙膏刷牙。", "牙膏 (yágāo) = pasta gigi; 刷牙 (shuāyá) = menggosok gigi.", "Bisa menambah keterangan waktu, mis. 每天早上."),
  // Menengah: kata sifat dan kata kerja keadaan
  pic(2, "seorang siswa duduk di ruang ujian sambil memegang pena dan wajahnya cemas", "紧张", "考试快开始了，他觉得非常紧张。", "紧张 (jǐnzhāng) = gugup/tegang; 快…了 (kuài… le) = sebentar lagi.", "Jelaskan sebab perasaannya, mis. ujian akan dimulai."),
  pic(2, "deretan mobil berhenti di jalan raya pada sore hari", "堵车", "下班的时候，这条路堵车堵得很厉害。", "堵车 (dǔchē) = macet; 堵得很厉害 (dǔ de hěn lìhai) = macetnya parah (pola pelengkap derajat 得).", "Coba pakai pelengkap derajat dengan 得."),
  pic(2, "empat teman mengangkat gelas bersama di meja makan sambil tertawa", "干杯", "为了庆祝小王生日，朋友们一起干杯。", "干杯 (gānbēi) = bersulang; 为了庆祝 (wèile qìngzhù) = untuk merayakan.", "Sebutkan alasan bersulang, mis. 为了庆祝…."),
  // Mahir: kata yang menuntut konteks
  pic(3, "seorang perempuan membuka kotak hadiah dan menutup mulutnya karena kaget", "吃惊", "打开礼物以后，她吃惊得说不出话来。", "吃惊 (chījīng) = terkejut; 说不出话来 (shuō bu chū huà lái) = sampai tak bisa berkata-kata.", "Tunjukkan sebab dan akibat keterkejutannya."),
  pic(3, "seorang perempuan mencoba gaun merah di depan cermin toko", "适合", "这条红裙子很适合她，她决定买下来。", "适合 (shìhé) = cocok untuk, langsung diikuti objek: 适合她. Jangan menulis 对她适合.", "Pakai 适合 + objek dengan susunan yang benar."),
  pic(3, "seorang ibu menepuk bahu anaknya yang menangis setelah kalah lomba", "鼓励", "妈妈鼓励他不要放弃，下次再努力。", "鼓励 (gǔlì) = menyemangati; pola 鼓励 + orang + tindakan.", "Pakai pola 鼓励 + orang + tindakan."),
];

export const hsk4Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenTf, ...listenShort, ...listenLong, ...listenText, ...readGap, ...readOrder, ...readText, ...writeOrder, ...writePic],
  taskGroups: [
    { name: "听力", tasks: [L_TF, L_SHORT, L_LONG, L_TEXT] },
    { name: "阅读", tasks: [R_GAP, R_ORDER, R_READ] },
    { name: "书写", tasks: [W_ORDER, W_PIC] },
  ],
  taskAlias: {
    判断对错: L_TF,
    对话: L_SHORT,
    听力: L_SHORT,
    短文: L_TEXT,
    选词填空: R_GAP,
    排列顺序: R_ORDER,
    阅读理解: R_READ,
    句子: W_ORDER,
    完成句子: W_ORDER,
    看图用词造句: W_PIC,
  },
};
