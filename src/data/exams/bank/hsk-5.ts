import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal HSK 5 (format HSK 2.0: 听力 dua bagian, dengan dialog pendek, dialog
 * panjang, dan 短文 dipisah; 阅读 tiga bagian; 书写 dua bagian). Bertahap dari
 * Dasar (informasi langsung, kosakata sehari-hari) ke Menengah (alasan, parafrase,
 * 一方面…另一方面, 以免, 难免) dan Mahir (sikap pembicara, gagasan utama, 何况,
 * 宁可…也不, 与其…不如, 哪怕, 凡是, 毕竟, 未必, 简直, 不免). Kosakata dijaga di
 * sekitar daftar HSK 1–5. Gambar di ujian asli diganti deskripsi teks. Semua soal
 * ditulis tim Tutur meniru jenis tugas resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

const L_SHORT = "听力: 对话理解 (短)";
const L_LONG = "听力: 对话理解 (长)";
const L_TEXT = "听力: 短文理解";
const R_GAP = "阅读: 选词填空";
const R_MATCH = "阅读: 选择与文段一致的一项";
const R_READ = "阅读: 阅读理解";
const W_ORDER = "书写: 完成句子";
const W_ESSAY = "书写: 写短文";

/** Satu naskah audio untuk beberapa pertanyaan. */
const listen = (task: string, level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task, level, audio, prompt: q, opts, explain }));

/** Satu bacaan untuk beberapa pertanyaan. */
const read = (level: Lv, passage: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: R_READ, level, passage, prompt: q, opts, explain }));

// ---------- 听力 第一部分: 对话理解 (短) ----------

const listenShort: Question[] = [
  // Dasar: informasi disebut langsung
  mc({ task: L_SHORT, level: 1, audio: "女：你的论文写完了吗？男：还差最后一部分，估计这个周末能交给导师。", prompt: "男的论文怎么样？", opts: ["还没写完", "已经交了", "刚开始写", "被导师退回了"], explain: "还差最后一部分 (hái chà zuìhòu yí bùfen) = masih kurang bagian terakhir; 估计 (gūjì) = memperkirakan baru akhir pekan ini diserahkan ke pembimbing (导师 dǎoshī)." }),
  mc({ task: L_SHORT, level: 1, audio: "男：这台洗衣机是新买的吗？女：不是，用了快十年了，不过一直没出过什么毛病。", prompt: "关于洗衣机，可以知道什么？", opts: ["用了很多年", "刚买不久", "经常出毛病", "已经坏了"], explain: "用了快十年 (yòngle kuài shí nián) = sudah dipakai hampir sepuluh tahun; 没出过毛病 (méi chūguo máobìng) = tidak pernah rusak." }),
  mc({ task: L_SHORT, level: 1, audio: "女：师傅，到国际会展中心大概要多长时间？男：现在不堵车，二十分钟左右就到了。", prompt: "女的最可能在哪儿？", opts: ["出租车上", "会展中心", "飞机上", "地铁站"], explain: "师傅 (shīfu) adalah sapaan untuk sopir; ia bertanya berapa lama sampai ke tujuan dan sopir menjawab 不堵车 (bù dǔchē) = tidak macet. Jadi ia di dalam taksi." }),
  mc({ task: L_SHORT, level: 1, audio: "男：周末的婚礼你去参加吗？女：当然去，新娘是我上大学时最好的朋友。", prompt: "女的和新娘是什么关系？", opts: ["好朋友", "同事", "亲姐妹", "邻居"], explain: "新娘 (xīnniáng) = pengantin perempuan; 上大学时最好的朋友 (zuì hǎo de péngyou) = sahabat terbaik semasa kuliah." }),
  // Menengah: alasan, hitungan kecil, parafrase
  mc({ task: L_SHORT, level: 2, audio: "女：这份方案你觉得哪儿需要修改？男：内容没什么问题，就是格式不太规范，你再调整一下吧。", prompt: "男的认为方案哪儿有问题？", opts: ["格式不规范", "内容太少", "数据不准确", "题目太长"], explain: "就是格式不太规范 (jiùshì géshì bú tài guīfàn) = hanya formatnya kurang sesuai aturan. Isinya justru 没什么问题 = tidak ada masalah; 调整 (tiáozhěng) = menyesuaikan." }),
  mc({ task: L_SHORT, level: 2, audio: "男：听说你报名参加马拉松了？女：是啊，不过我的目标不是拿名次，只要能坚持跑完全程就满足了。", prompt: "女的参加马拉松的目标是什么？", opts: ["跑完全程", "拿第一名", "减肥", "认识新朋友"], explain: "不是拿名次 (bú shì ná míngcì) = bukan untuk meraih peringkat; 只要能坚持跑完全程就满足了 (zhǐyào… jiù mǎnzú le) = asal bisa berlari sampai finis sudah puas." }),
  mc({ task: L_SHORT, level: 2, audio: "女：你怎么把头发剪得这么短？男：最近天气太热了，而且短头发打理起来也省事。", prompt: "男的为什么把头发剪短？", opts: ["天气太热了", "公司要求的", "女朋友喜欢", "理发店打折"], explain: "天气太热了 (tiānqì tài rè le) = cuaca terlalu panas; alasan kedua 省事 (shěngshì) = praktis dirawat. Pilihan lain tidak disebut." }),
  mc({ task: L_SHORT, level: 2, audio: "男：公司的年会定在哪天了？女：原来定在二十号，可是那天会议室被别的部门预订了，只好往后推了一个星期。", prompt: "年会现在定在几号？", opts: ["二十七号", "二十号", "十三号", "二十一号"], explain: "原来定在二十号 (yuánlái dìng zài èrshí hào) = semula tanggal 20, lalu 往后推了一个星期 (wǎng hòu tuīle yí ge xīngqī) = diundur seminggu: 20 + 7 = 27." }),
  // Mahir: sikap pembicara, 难免, 未必, 何况
  mc({ task: L_SHORT, level: 3, audio: "女：小陈这次又没通过驾驶考试，他简直急坏了。男：这也难免，他平时练得太少了，毕竟开车不是看几遍书就能学会的。", prompt: "男的是什么意思？", opts: ["小陈练习得不够", "考试太难了", "小陈不适合开车", "考官太严格了"], explain: "难免 (nánmiǎn) = wajar/tak terhindarkan; 他平时练得太少了 = ia jarang berlatih. 毕竟 (bìjìng) = bagaimanapun juga, menyetir tidak bisa dipelajari hanya dari buku." }),
  mc({ task: L_SHORT, level: 3, audio: "男：这家餐厅网上评价这么高，菜一定很好吃吧？女：那可未必，网上的评价有不少是商家花钱请人写的。", prompt: "女的是什么意思？", opts: ["评价高不一定好吃", "这家的菜很好吃", "她经常在网上写评价", "这家餐厅很便宜"], explain: "未必 (wèibì) = belum tentu; banyak ulasan ditulis orang bayaran (花钱请人写的), jadi nilai tinggi belum tentu berarti enak." }),
  mc({ task: L_SHORT, level: 3, audio: "女：你一个人带两个孩子，还要上班，太辛苦了吧？男：辛苦是辛苦，可是看着他们一天天长大，再累也值得。", prompt: "男的是什么态度？", opts: ["觉得很值得", "想辞职", "非常后悔", "希望有人帮忙"], explain: "Pola A是A，可是… = memang A, tetapi …; 再累也值得 (zài lèi yě zhíde) = selelah apa pun tetap sepadan." }),
  mc({ task: L_SHORT, level: 3, audio: "男：这么简单的问题你都答不上来，何况更难的呢？女：我不是不会，是太紧张了，一下子想不起来。", prompt: "女的为什么没回答出来？", opts: ["太紧张了", "问题太难", "没听清问题", "她没复习"], explain: "何况 (hékuàng) = apalagi (dipakai si laki-laki). Si perempuan menjawab 不是不会，是太紧张了 = bukan tidak bisa, melainkan terlalu gugup, sehingga 一下子想不起来 = seketika tidak ingat." }),
  // Tambahan
  mc({ task: L_SHORT, level: 1, audio: "女：你的护照办好了吗？男：还没有，工作人员说我的材料不全，让我下周再补一张照片。", prompt: "男的护照为什么还没办好？", opts: ["材料不全", "工作人员不在", "他没时间去", "照片拍得不好"], explain: "材料不全 (cáiliào bù quán) = dokumennya belum lengkap, sehingga ia harus 补一张照片 (bǔ yì zhāng zhàopiàn) = melengkapi satu foto minggu depan." }),
  mc({ task: L_SHORT, level: 2, audio: "男：这次体检结果怎么样？女：别的都正常，就是血压有点儿高，医生让我少吃盐，多锻炼。", prompt: "医生建议女的怎么做？", opts: ["少吃盐", "多休息", "马上住院", "按时吃药"], explain: "血压有点儿高 (xuèyā yǒudiǎnr gāo) = tekanan darah agak tinggi, maka dokter menyuruh 少吃盐 (shǎo chī yán) = kurangi garam dan 多锻炼 (duō duànliàn) = banyak berolahraga." }),
  mc({ task: L_SHORT, level: 3, audio: "女：听说你们小组的项目得了一等奖，真了不起！男：哪里哪里，这主要是大家的功劳，我不过是做了一些协调工作。", prompt: "男的是什么意思？", opts: ["成绩属于整个小组", "项目是他一个人完成的", "他对结果不满意", "项目还没有完成"], explain: "哪里哪里 (nǎli nǎli) = ungkapan rendah hati; 大家的功劳 (dàjiā de gōngláo) = jasa semua orang; 不过是 (búguò shì) = hanya, ia cuma mengoordinasi (协调 xiétiáo)." }),
];

// ---------- 听力 第二部分: 对话理解 (长) ----------

const listenLong: Question[] = [
  // Dasar: informasi langsung
  ...listen(L_LONG, 1, "男：您好，我想把这件大衣退了。女：请问是什么原因呢？男：买回去才发现袖子这儿有个小洞。女：真抱歉，您带小票了吗？男：带了，在这儿。", [
    { q: "男的为什么要退大衣？", opts: ["袖子上有个洞", "颜色不喜欢", "大小不合适", "价格太贵"], explain: "袖子这儿有个小洞 (xiùzi zhèr yǒu ge xiǎo dòng) = ada lubang kecil di bagian lengan. 小票 (xiǎopiào) = struk belanja." },
  ]),
  ...listen(L_LONG, 1, "女：喂，是小区管理处吗？我家厨房的水管漏水了。男：您住几号楼？女：五号楼三单元八零二。男：好的，维修师傅半小时内就到。女：太好了，谢谢。", [
    { q: "女的打电话做什么？", opts: ["请人修水管", "交管理费", "投诉邻居", "订外卖"], explain: "水管漏水了 (shuǐguǎn lòu shuǐ le) = pipa air bocor; 维修师傅 (wéixiū shīfu) = tukang reparasi akan datang dalam setengah jam." },
    { q: "女的住在哪儿？", opts: ["五号楼三单元", "三号楼五单元", "八号楼二单元", "二号楼八单元"], explain: "五号楼三单元八零二 = gedung 5, blok (单元 dānyuán) 3, nomor 802. Pilihan lain menukar angkanya." },
  ]),
  ...listen(L_LONG, 1, "男：明天的讲座几点开始？女：下午两点，在图书馆报告厅。男：需要提前报名吗？女：不用，不过座位有限，最好早点儿去。", [
    { q: "关于讲座，可以知道什么？", opts: ["不用提前报名", "在上午举行", "在教室举行", "座位很多"], explain: "需要提前报名吗 → 不用 (bú yòng) = tidak perlu daftar dulu. Acaranya pukul dua siang di 报告厅 (bàogàotīng, aula), dan 座位有限 (zuòwèi yǒuxiàn) = kursinya terbatas." },
  ]),
  // Menengah: perubahan, tugas, rencana
  ...listen(L_LONG, 2, "女：你最近气色不错啊。男：是吗？我最近每天下班都去游泳。女：坚持多久了？男：快三个月了。以前我一到冬天就感冒，今年一次都没有。女：看来运动的效果真明显。", [
    { q: "男的游泳以后有什么变化？", opts: ["今年冬天没感冒", "体重减轻了", "睡得更好了", "工作更忙了"], explain: "以前一到冬天就感冒 (yí dào dōngtiān jiù gǎnmào) = dulu setiap musim dingin pasti flu, 今年一次都没有 = tahun ini sekali pun tidak. 气色 (qìsè) = rona wajah." },
  ]),
  ...listen(L_LONG, 2, "男：听说你们部门要招一个实习生？女：对，主要负责整理资料和翻译。男：我表妹学的是日语专业，明年毕业，她可以试试吗？女：可以啊，你让她先把简历发到我的邮箱吧。", [
    { q: "实习生主要负责什么？", opts: ["整理资料和翻译", "接待客户", "管理财务", "设计广告"], explain: "主要负责整理资料和翻译 (zhǔyào fùzé zhěnglǐ zīliào hé fānyì) = terutama bertugas merapikan dokumen dan menerjemahkan." },
    { q: "女的让男的表妹做什么？", opts: ["发简历", "来公司面试", "给她打电话", "先学日语"], explain: "把简历发到我的邮箱 (bǎ jiǎnlì fā dào wǒ de yóuxiāng) = mengirim CV ke surelnya. Wawancara belum disebut." },
  ]),
  ...listen(L_LONG, 2, "女：这个小区的房子你觉得怎么样？男：位置和环境都不错，就是价格比我们的预算高了二十万。女：要不我们再看看别的？男：我觉得可以先跟房东谈谈，说不定能便宜一些。", [
    { q: "男的打算怎么做？", opts: ["跟房东谈价格", "去看别的房子", "马上买下来", "向银行借钱"], explain: "先跟房东谈谈 (xiān gēn fángdōng tántan) = berunding dulu dengan pemilik rumah, karena 说不定 (shuōbudìng) = siapa tahu bisa lebih murah. Melihat rumah lain adalah usul si perempuan." },
  ]),
  // Mahir: makna tersirat, 与其…不如, 宁可…也不, 何况
  ...listen(L_LONG, 3, "男：你们公司今年还组织员工去旅游吗？女：不去了，改成每人发一千块的旅游补贴。男：那挺好，自己想去哪儿就去哪儿。女：话是这么说，可是大家平时都那么忙，与其说是旅游补贴，不如说是多发了一笔奖金。", [
    { q: "女的是什么意思？", opts: ["大家没时间去旅游", "补贴太少了", "她不喜欢旅游", "公司不发奖金了"], explain: "与其说是 A，不如说是 B (yǔqí shuō shì… bùrú shuō shì…) = lebih tepat disebut B daripada A. Karena semua sibuk, tunjangan wisata (补贴 bǔtiē) akhirnya hanya seperti bonus; artinya mereka tak sempat berwisata." },
  ]),
  ...listen(L_LONG, 3, "女：你怎么突然想辞职开咖啡馆了？男：其实我早就想了，只是一直下不了决心。女：开店的风险可不小，你考虑清楚了吗？男：考虑过了。我宁可失败一次，也不想以后后悔。女：既然这样，那我支持你。", [
    { q: "男的为什么决定开咖啡馆？", opts: ["不想以后后悔", "现在的工作太累", "开店很赚钱", "朋友让他开"], explain: "宁可失败一次，也不想以后后悔 (nìngkě shībài yí cì, yě bù xiǎng yǐhòu hòuhuǐ) = lebih baik gagal sekali daripada menyesal kelak." },
    { q: "女的最后是什么态度？", opts: ["支持", "反对", "怀疑", "生气"], explain: "既然这样，那我支持你 (jìrán zhèyàng, nà wǒ zhīchí nǐ) = kalau begitu, aku mendukungmu. Awalnya ia hanya mengingatkan soal 风险 (fēngxiǎn, risiko)." },
  ]),
  ...listen(L_LONG, 3, "男：这次去上海出差，我们坐高铁还是坐飞机？女：坐高铁吧，虽然时间长一点儿，可是飞机经常晚点。男：何况高铁站离公司近，算下来也差不了多少。女：那就这么定了，我去订票。", [
    { q: "他们最后决定怎么去上海？", opts: ["坐高铁", "坐飞机", "开车", "坐长途汽车"], explain: "Si perempuan mengusulkan 坐高铁 (zuò gāotiě, naik kereta cepat) karena pesawat sering 晚点 (wǎndiǎn, terlambat); si laki-laki menambah alasan dengan 何况 (hékuàng, apalagi) stasiunnya dekat kantor. 就这么定了 = sudah diputuskan." },
  ]),
  // Tambahan
  ...listen(L_LONG, 1, "男：您好，我想办一张银行卡。女：好的，请出示您的身份证。男：给您。办好以后今天就能拿到吗？女：可以，大概需要二十分钟，您先坐在那边等一下，到时候我会叫您。", [
    { q: "男的什么时候能拿到银行卡？", opts: ["今天", "明天", "下个星期", "一个月以后"], explain: "今天就能拿到吗 → 可以 (kěyǐ) = bisa, sekitar 二十分钟 (dua puluh menit). 身份证 (shēnfènzhèng) = kartu identitas." },
  ]),
  ...listen(L_LONG, 2, "男：你们学校下个月的运动会准备得怎么样了？女：基本差不多了，就是志愿者还不够。男：还需要多少人？女：至少还要二十个，主要负责给运动员送水和维持秩序。男：我去问问我们班的同学，应该有人愿意参加。", [
    { q: "运动会现在还缺什么？", opts: ["志愿者", "运动员", "比赛场地", "奖品"], explain: "就是志愿者还不够 (jiùshì zhìyuànzhě hái bú gòu) = hanya relawannya yang belum cukup, masih perlu paling sedikit (至少 zhìshǎo) dua puluh orang." },
  ]),
  ...listen(L_LONG, 3, "女：你上周推荐的那本小说我看完了，说实话，有点儿失望。男：是吗？我还以为你会喜欢呢。女：故事本身挺吸引人的，可是结尾太突然了，好像作者急着把它写完似的。男：这么说倒也是，不少读者都有同感。", [
    { q: "男的最后是什么态度？", opts: ["同意女的的看法", "坚持自己的看法", "觉得女的没看懂", "对女的很不满"], explain: "这么说倒也是 (zhème shuō dào yě shì) = kalau dipikir begitu, memang benar; 有同感 (yǒu tónggǎn) = merasakan hal yang sama. Jadi ia setuju bahwa akhir ceritanya terlalu mendadak." },
  ]),
];

// ---------- 听力 第二部分: 短文理解 (dua atau tiga pertanyaan per naskah) ----------

const listenText: Question[] = [
  // Dasar: pengumuman dan cerita sederhana
  ...listen(L_TEXT, 1, "各位顾客，欢迎光临本超市。为了庆祝开业三周年，从今天起到本周日，所有水果一律打八折，会员购物满二百元，还可以获得一份小礼物。本超市的营业时间为早上八点到晚上十点，欢迎您的光临。", [
    { q: "这段话最可能在哪儿听到？", opts: ["超市", "银行", "医院", "机场"], explain: "顾客 (gùkè) = pelanggan; 欢迎光临本超市 (huānyíng guānglín běn chāoshì) = selamat datang di supermarket kami." },
    { q: "会员购物满二百元可以得到什么？", opts: ["一份小礼物", "打八折", "免费水果", "一张会员卡"], explain: "会员购物满二百元 (huìyuán gòuwù mǎn èrbǎi yuán) = anggota yang berbelanja minimal 200 yuan mendapat 一份小礼物 = hadiah kecil. 打八折 berlaku untuk semua buah." },
  ]),
  ...listen(L_TEXT, 1, "我的爷爷今年八十岁了，身体还非常健康。他每天早上五点半起床，先到公园里打太极拳，然后去菜市场买菜。爷爷常说，保持健康的秘密其实很简单，就是心情好、多运动、按时吃饭睡觉。", [
    { q: "爷爷每天早上先做什么？", opts: ["打太极拳", "买菜", "做早饭", "看报纸"], explain: "先到公园里打太极拳，然后去菜市场买菜 = mula-mula (先 xiān) berlatih taiji di taman, kemudian (然后 ránhòu) berbelanja sayur." },
    { q: "关于爷爷，可以知道什么？", opts: ["身体很健康", "每天睡得很晚", "不爱运动", "今年七十岁"], explain: "身体还非常健康 (shēntǐ hái fēicháng jiànkāng) = masih sangat sehat. Usianya 八十岁 (80 tahun), dan ia justru rajin berolahraga." },
  ]),
  // Menengah: alasan dan pesan
  ...listen(L_TEXT, 2, "现在，越来越多的年轻人喜欢在网上买卖二手商品。一方面，二手商品价格便宜，有的几乎和新的一样；另一方面，把自己不用的东西卖掉，既能节省空间，又能减少浪费。不过专家提醒，买二手电器时一定要仔细检查，以免买到有质量问题的商品。", [
    { q: "年轻人为什么喜欢买二手商品？", opts: ["价格便宜", "质量最好", "售后服务好", "可以送货上门"], explain: "一方面，二手商品价格便宜 (yì fāngmiàn, èrshǒu shāngpǐn jiàgé piányi) = di satu sisi, barang bekas harganya murah." },
    { q: "专家提醒买二手电器时要注意什么？", opts: ["仔细检查质量", "选择名牌", "不要讲价", "只在商场买"], explain: "一定要仔细检查 (zǐxì jiǎnchá) = harus diperiksa teliti, 以免 (yǐmiǎn) = agar tidak membeli barang bermasalah kualitasnya." },
  ]),
  ...listen(L_TEXT, 2, "有一个人在河边钓鱼。他每次钓到大鱼，都把它放回河里，只留下小鱼。旁边的人觉得很奇怪，就问他为什么。他回答说，因为我家的锅只有这么大，大鱼放不进去。大家听了都笑了。其实在生活中，我们也常常因为自己的老习惯，放弃了更好的机会。", [
    { q: "那个人为什么把大鱼放回河里？", opts: ["家里的锅太小", "大鱼不好吃", "他喜欢小鱼", "大鱼太重了"], explain: "我家的锅只有这么大，大鱼放不进去 (dà yú fàng bu jìnqù) = wajannya hanya segini, ikan besar tidak muat." },
    { q: "这个故事告诉我们什么？", opts: ["不要被老习惯限制", "要多吃小鱼", "钓鱼需要耐心", "要保护河里的鱼"], explain: "因为自己的老习惯，放弃了更好的机会 = karena kebiasaan lama, kita melepaskan kesempatan yang lebih baik. Jadi jangan dibatasi (限制 xiànzhì) kebiasaan." },
  ]),
  // Mahir: tiga pertanyaan, 凡是, 与其…不如
  ...listen(L_TEXT, 3, "很多人认为，记忆力不好是因为年纪大了。其实，影响记忆力的因素有很多，比如睡眠不足、压力过大，甚至长时间看手机，都会让人难以集中注意力，自然也就记不住东西。研究人员发现，那些坚持运动的人，记忆力普遍比不运动的人好，因为运动能让大脑更加活跃。所以，与其担心自己的记忆力越来越差，不如从今天开始，每天抽出半个小时去运动。", [
    { q: "根据这段话，下列哪项会影响记忆力？", opts: ["睡眠不足", "经常运动", "多吃水果", "早睡早起"], explain: "影响记忆力的因素 (yīnsù) disebut: 睡眠不足 (shuìmián bùzú, kurang tidur), 压力过大, dan terlalu lama menatap ponsel. Olahraga justru membantu." },
    { q: "关于坚持运动的人，可以知道什么？", opts: ["记忆力普遍较好", "年纪都比较大", "压力都很大", "很少看手机"], explain: "那些坚持运动的人 (nàxiē jiānchí yùndòng de rén) = orang-orang yang rutin berolahraga, 记忆力普遍比不运动的人好 = daya ingatnya umumnya lebih baik." },
    { q: "说话人建议怎么做？", opts: ["每天运动半个小时", "少看书", "多睡午觉", "去医院检查记忆力"], explain: "与其担心…不如…每天抽出半个小时去运动 (yǔqí… bùrú…) = daripada khawatir, lebih baik setiap hari meluangkan setengah jam untuk berolahraga." },
  ]),
  // Tambahan
  ...listen(L_TEXT, 2, "从下个月一号起，本市将正式实行垃圾分类。居民需要把生活垃圾分成四类：可回收物、厨余垃圾、有害垃圾和其他垃圾。每个小区都会设置分类垃圾桶，并安排志愿者在早上七点到九点、晚上六点到八点进行指导。对于不按规定分类的居民，第一次以提醒为主，多次不改的，将被罚款。", [
    { q: "这段话主要介绍的是什么？", opts: ["垃圾分类的规定", "小区的新设施", "志愿者的招聘", "环境污染的原因"], explain: "Teks dibuka dengan 本市将正式实行垃圾分类 (lājī fēnlèi) = kota akan resmi menerapkan pemilahan sampah, lalu menjelaskan aturannya." },
    { q: "第一次不按规定分类的居民会怎么样？", opts: ["被提醒", "被罚款", "被批评", "不能再扔垃圾"], explain: "第一次以提醒为主 (yǐ tíxǐng wéi zhǔ) = pertama kali terutama diingatkan. Denda (罚款 fákuǎn) baru untuk yang berkali-kali tidak berubah." },
  ]),
  ...listen(L_TEXT, 3, "有些人总是把事情拖到最后一刻才做。很多人以为这是因为懒，其实不完全是这样。心理学家发现，拖延的人往往追求完美，他们担心自己做得不够好，干脆迟迟不开始。要改变这种习惯，可以试着把一个大任务分成几个小步骤，每完成一步，就给自己一点儿奖励。哪怕每天只前进一小步，也比原地不动强得多。", [
    { q: "根据这段话，拖延的人往往有什么特点？", opts: ["追求完美", "非常懒", "时间太多", "不爱学习"], explain: "拖延的人往往追求完美 (tuōyán de rén wǎngwǎng zhuīqiú wánměi) = orang yang suka menunda sering perfeksionis. Anggapan 懒 (malas) justru dibantah: 不完全是这样." },
    { q: "说话人建议怎么做？", opts: ["把大任务分成小步骤", "等有了灵感再开始", "一次做完所有事情", "请别人帮忙完成"], explain: "把一个大任务分成几个小步骤 (fēnchéng jǐ ge xiǎo bùzhòu) = memecah tugas besar menjadi langkah kecil. 哪怕…也 (nǎpà… yě) = sekalipun … tetap lebih baik." },
  ]),
];

// ---------- 阅读 第一部分: 选词填空 (teks dengan tiga atau empat rumpang) ----------

const GAP = "Pilih kata yang paling tepat untuk setiap rumpang.";

const readGap: Question[] = [
  // Dasar: kosakata sehari-hari
  gap({
    task: R_GAP,
    level: 1,
    prompt: GAP,
    text: "每个人都有自己的[0]，有的人喜欢运动，有的人喜欢安静地看书。我的爱好是做饭。每到周末，我都会[1]几个好朋友来家里吃饭。看着他们把我做的菜吃得干干净净，我心里特别有[2]。",
    gaps: [
      ["兴趣", "收入", "地址", "身份"],
      ["邀请", "申请", "允许", "承认"],
      ["成就感", "安全感", "方向感", "距离感"],
    ],
    explain: "兴趣 (xìngqù) = minat, dijelaskan oleh contoh olahraga dan membaca. 邀请 (yāoqǐng) = mengundang teman datang makan. 有成就感 (yǒu chéngjiùgǎn) = merasa puas karena berhasil; 安全感 = rasa aman, tidak cocok.",
  }),
  gap({
    task: R_GAP,
    level: 1,
    prompt: GAP,
    text: "小区附近新开了一家健身房，开业第一个月办卡可以[0]八折优惠。我和妻子[1]办了两张年卡。可是三个月过去了，我们只去了两次。看来，办卡很容易，[2]下去才是最难的。",
    gaps: [
      ["享受", "接受", "感受", "承受"],
      ["立刻", "从来", "逐渐", "至今"],
      ["坚持", "支持", "主持", "坚强"],
    ],
    explain: "享受优惠 (xiǎngshòu yōuhuì) = menikmati potongan harga. 立刻 (lìkè) = segera; 从来 biasanya dipakai dengan 不/没 (atau 都) untuk kebiasaan sejak dulu, bukan tindakan sekali; 逐渐 = berangsur-angsur. 坚持下去 (jiānchí xiàqu) = bertahan terus; 支持 = mendukung, 主持 = memandu acara.",
  }),
  gap({
    task: R_GAP,
    level: 1,
    prompt: GAP,
    text: "我小时候性格很内向，一跟陌生人说话就脸红。上初中时，老师[0]我参加学校的演讲比赛。我很[1]，怕自己说不好被同学笑话。老师对我说：“别怕，只要准备充分，你一定能行。”最后，我不但完成了演讲，还[2]了第二名。从那以后，我变得越来越[3]了。",
    gaps: [
      ["鼓励", "禁止", "原谅", "怀疑"],
      ["犹豫", "骄傲", "兴奋", "得意"],
      ["获得", "发现", "达到", "实现"],
      ["自信", "自私", "自由", "自动"],
    ],
    explain: "鼓励 (gǔlì) = menyemangati orang untuk melakukan sesuatu. 犹豫 (yóuyù) = ragu, cocok dengan 怕 (takut). 获得第二名 (huòdé dì-èr míng) = meraih juara dua; 达到 dipakai untuk target/tingkat. 自信 (zìxìn) = percaya diri, kebalikan dari 内向 (pemalu).",
  }),
  // Menengah: kata hubung dan kolokasi
  gap({
    task: R_GAP,
    level: 2,
    prompt: GAP,
    text: "很多人喜欢在办公室里养植物，[0]是为了让环境更美，[1]是为了让心情更好。不过，并不是[2]植物都适合放在办公室里。专家建议，最好选择那些不需要太多阳光、容易[3]的植物，比如绿萝。",
    gaps: [
      ["一方面", "一边", "一下子", "一律"],
      ["另一方面", "于是", "何况", "总之"],
      ["所有的", "个别", "某些", "唯一的"],
      ["养活", "活动", "生动", "活跃"],
    ],
    explain: "Pasangan 一方面…另一方面 (yì fāngmiàn… lìng yì fāngmiàn) = di satu sisi … di sisi lain. 并不是所有的…都 (bìng bú shì suǒyǒu de… dōu) = tidak semua …; 个别/某些 tidak cocok dengan 都. 容易养活 (róngyì yǎnghuó) = mudah dipelihara hidup. 绿萝 (lǜluó) = sirih gading.",
  }),
  gap({
    task: R_GAP,
    level: 2,
    prompt: GAP,
    text: "随着手机支付的[0]，越来越多的人出门不再带现金。只要有一部手机，购物、坐车、交水电费都可以轻松[1]。但是，这也带来了一些问题。比如，很多老年人不太会用手机支付，在生活中[2]会遇到不便。因此，社会应该为他们[3]更多的帮助。",
    gaps: [
      ["发展", "发表", "发挥", "发动"],
      ["完成", "完善", "完整", "完美"],
      ["难免", "未必", "何必", "不必"],
      ["提供", "提倡", "提醒", "提问"],
    ],
    explain: "随着…的发展 (suízhe… de fāzhǎn) = seiring perkembangan …. 轻松完成 (qīngsōng wánchéng) = mudah diselesaikan; 完整/完美 adalah kata sifat, dan 完善 (menyempurnakan) tidak cocok dengan kegiatan seperti belanja atau bayar tagihan. 难免 (nánmiǎn) = mau tak mau pasti; 未必 = belum tentu. 提供帮助 (tígōng bāngzhù) = memberi bantuan.",
  }),
  gap({
    task: R_GAP,
    level: 2,
    prompt: GAP,
    text: "有一位年轻人去应聘，面试官问他：“你最大的缺点是什么？”年轻人想了想，[0]地说：“我有时候太追求完美，做事比较慢。”面试官笑了：“这个回答很常见，你能说一个[1]的缺点吗？”年轻人一时不知道该怎么回答，[2]得满脸通红。",
    gaps: [
      ["认真", "粗心", "糊涂", "熟练"],
      ["真实", "诚恳", "光荣", "合法"],
      ["急", "饿", "困", "渴"],
    ],
    explain: "认真地说 (rènzhēn de shuō) = berkata dengan sungguh-sungguh setelah berpikir. 真实的缺点 (zhēnshí de quēdiǎn) = kekurangan yang sebenarnya; 诚恳 (tulus) dipakai untuk sikap orang, bukan kekurangan. 急得满脸通红 (jí de mǎn liǎn tōnghóng) = panik sampai wajahnya merah.",
  }),
  // Mahir: pola HSK 5
  gap({
    task: R_GAP,
    level: 3,
    prompt: GAP,
    text: "生活中，很多人遇到问题时[0]自己一个人想办法，也不愿意向别人求助。他们担心给别人添麻烦，或者怕别人觉得自己能力不够。其实，[1]一个人苦苦思考，不如听听别人的意见。[2]每个人的经验都是有限的，别人的一句话，[3]就能帮你找到解决问题的办法。",
    gaps: [
      ["宁可", "除非", "只要", "既然"],
      ["与其", "尽管", "假如", "不管"],
      ["毕竟", "难怪", "否则", "从而"],
      ["说不定", "不见得", "不得不", "怪不得"],
    ],
    explain: "宁可…也不 (nìngkě… yě bù) = lebih memilih … daripada. 与其…不如 (yǔqí… bùrú) = daripada … lebih baik. 毕竟 (bìjìng) = bagaimanapun juga, memberi alasan. 说不定 (shuōbudìng) = bisa jadi; 不见得 = belum tentu, berlawanan dengan maksud kalimat.",
  }),
  gap({
    task: R_GAP,
    level: 3,
    prompt: GAP,
    text: "为了吸引更多年轻观众，不少博物馆推出了“夜间开放”活动。观众不仅可以在晚上参观展览，还能参加各种[0]的互动活动。一位工作人员说：“很多上班族白天没有时间来博物馆，夜间开放正好[1]了他们的需求。”不过，也有人担心，晚上人多，文物的安全[2]会受到影响。对此，博物馆表示已经加强了安全[3]。",
    gaps: [
      ["丰富多彩", "莫名其妙", "一模一样", "理所当然"],
      ["满足", "满意", "充满", "满分"],
      ["难免", "何必", "居然", "简直"],
      ["措施", "程度", "性质", "角度"],
    ],
    explain: "丰富多彩 (fēngfù duōcǎi) = beragam dan meriah. 满足需求 (mǎnzú xūqiú) = memenuhi kebutuhan; 满意 tidak berobjek seperti ini. 难免会受到影响 (nánmiǎn huì shòudào yǐngxiǎng) = mau tak mau akan terpengaruh. 安全措施 (ānquán cuòshī) = langkah pengamanan.",
  }),
  gap({
    task: R_GAP,
    level: 3,
    prompt: GAP,
    text: "我的邻居张大爷今年七十多岁了，[0]是周末还是节假日，他每天都去社区图书馆看书。有人问他：“您这么大年纪了，还看这么多书干什么？”他笑着说：“读书使人进步，[1]到了我这个年纪，也应该多学习，[2]跟不上时代。”张大爷的话让我很受[3]。",
    gaps: [
      ["无论", "虽然", "即使", "因为"],
      ["哪怕", "何况", "宁可", "与其"],
      ["以免", "以便", "从而", "因而"],
      ["启发", "欢迎", "表扬", "限制"],
    ],
    explain: "无论…还是…都 (wúlùn… háishi… dōu) = entah … atau …, tetap. 哪怕…也 (nǎpà… yě) = sekalipun … tetap. 以免 (yǐmiǎn) = supaya tidak; 以便 = supaya (positif), tidak cocok dengan 跟不上. 很受启发 (hěn shòu qǐfā) = sangat terinspirasi.",
  }),
  // Tambahan
  gap({
    task: R_GAP,
    level: 1,
    prompt: GAP,
    text: "去年暑假，我和几个同学去云南[0]。那里的风景非常美，空气也很[1]。我们每天都很早起床，去村子里[2]当地人的生活。这次旅行给我们留下了很多美好的[3]。",
    gaps: [
      ["旅行", "出差", "值班", "训练"],
      ["新鲜", "鲜艳", "清楚", "熟练"],
      ["体验", "实验", "经验", "考验"],
      ["回忆", "会议", "意义", "记忆力"],
    ],
    explain: "旅行 (lǚxíng) = berwisata, cocok dengan 暑假 (libur musim panas). 空气新鲜 (kōngqì xīnxiān) = udaranya segar; 鲜艳 dipakai untuk warna. 体验生活 (tǐyàn shēnghuó) = merasakan langsung kehidupan; 经验 adalah kata benda. 留下美好的回忆 (huíyì) = meninggalkan kenangan indah.",
  }),
  gap({
    task: R_GAP,
    level: 2,
    prompt: GAP,
    text: "现在很多公司允许员工在家办公。对员工来说，这样[0]了上下班路上的时间；对公司来说，也可以减少办公室的[1]。不过，在家工作也有缺点，[2]有的人很难把工作和生活分开，结果工作时间反而更长了。因此，在家办公的人要学会[3]自己的时间。",
    gaps: [
      ["节省", "保存", "省略", "存在"],
      ["费用", "作用", "用途", "效果"],
      ["比如", "例外", "假如", "比较"],
      ["管理", "处分", "代理", "整理"],
    ],
    explain: "节省时间 (jiéshěng shíjiān) = menghemat waktu; 省略 = menghilangkan bagian. 减少费用 (fèiyong) = mengurangi biaya. 比如 (bǐrú) = misalnya, memberi contoh kekurangan. 管理时间 (guǎnlǐ shíjiān) = mengelola waktu; 整理 dipakai untuk merapikan barang atau dokumen.",
  }),
  gap({
    task: R_GAP,
    level: 2,
    prompt: GAP,
    text: "很多人习惯一边吃饭一边看手机，他们[0]这样可以节省时间。可是专家指出，吃饭时注意力不集中，不但会影响[1]，而且容易让人不知不觉吃得过多。所以，吃饭的时候最好放下手机，[2]地享受食物的味道。",
    gaps: [
      ["认为", "认识", "承认", "确认"],
      ["消化", "消费", "消失", "消灭"],
      ["专心", "专门", "专业", "专家"],
    ],
    explain: "认为 (rènwéi) = berpendapat; 承认 = mengakui kesalahan atau fakta. 影响消化 (yǐngxiǎng xiāohuà) = mengganggu pencernaan; 消费 = konsumsi belanja. 专心地 (zhuānxīn de) = dengan fokus; 专门 = khusus.",
  }),
  gap({
    task: R_GAP,
    level: 3,
    prompt: GAP,
    text: "说到熊猫，几乎没有人不喜欢它们可爱的样子。然而，几十年前，野生熊猫的数量[0]非常少。为了保护它们，人们建立了多个自然保护区，[1]使熊猫的生存环境得到了明显改善。如今，野生熊猫的数量已经增加了不少。不过专家提醒，保护工作仍然不能放松，[2]熊猫生活的森林遭到破坏，它们的数量[3]会再次减少。",
    gaps: [
      ["曾经", "正在", "终于", "将要"],
      ["从而", "否则", "何况", "难怪"],
      ["一旦", "既然", "尽管", "不管"],
      ["难免", "未必", "何必", "简直"],
    ],
    explain: "曾经 (céngjīng) = dulu pernah, cocok dengan 几十年前. 从而 (cóng'ér) = sehingga, menyambung tindakan dengan hasilnya. 一旦 (yídàn) = begitu/sekali saja terjadi, untuk keadaan yang dikhawatirkan; 既然 dipakai untuk fakta yang sudah terjadi. 难免会 (nánmiǎn huì) = mau tak mau akan; 未必 (belum tentu) berlawanan dengan peringatan ahli.",
  }),
  gap({
    task: R_GAP,
    level: 3,
    prompt: GAP,
    text: "有位作家说过，读书[0]一场旅行，是让心灵去远方。现在很多年轻人抱怨工作太忙，没有时间读书。其实，时间就像海绵里的水，只要愿意挤，[1]还是有的。[2]每天只读二十分钟，一年下来也能读完十几本书。[3]躺在床上刷一个小时手机，不如拿起一本好书，安安静静地读一会儿。",
    gaps: [
      ["好比", "比如", "相比", "对比"],
      ["总", "刚", "却", "竟"],
      ["哪怕", "既然", "除非", "与其"],
      ["与其", "宁可", "不但", "无论"],
    ],
    explain: "好比 (hǎobǐ) = ibarat; 比如 = misalnya, untuk memberi contoh. 总还是有的 (zǒng háishi yǒu de) = pasti tetap ada. 哪怕…也 (nǎpà… yě) = sekalipun … tetap. 与其…不如 (yǔqí… bùrú) = daripada … lebih baik.",
  }),
];

// ---------- 阅读 第二部分: 选择与文段一致的一项 ----------

const MATCH = "根据这段话，可以知道：";

const match = (level: Lv, passage: string, opts: string[], explain: string): Question => mc({ task: R_MATCH, level, passage, prompt: MATCH, opts, explain });

const readMatch: Question[] = [
  // Dasar: informasi langsung, sedikit parafrase
  match(1, "小王大学学的是新闻专业，毕业后在一家报社当了三年记者。去年，他辞职回到家乡，开了一家小书店。虽然收入没有以前高，但他觉得生活比以前轻松多了。", ["小王现在开书店", "小王学的是法律", "小王的收入比以前高", "小王现在还是记者"], "开了一家小书店 (kāile yì jiā xiǎo shūdiàn) = membuka toko buku kecil. Ia belajar 新闻 (xīnwén, jurnalistik), dan 收入没有以前高 = penghasilannya tidak setinggi dulu."),
  match(1, "这家博物馆每周一闭馆，其他时间免费开放。参观者需要提前一天在网上预约，每天限三千人。六岁以下的儿童必须由大人陪同参观。", ["参观需要提前预约", "博物馆周一开放", "参观要买门票", "每天参观人数没有限制"], "需要提前一天在网上预约 (tíqián yì tiān zài wǎngshang yùyuē) = harus reservasi online sehari sebelumnya. 每周一闭馆 (bìguǎn) = tutup tiap Senin; 免费 (miǎnfèi) = gratis; 每天限三千人 = dibatasi 3.000 orang."),
  match(1, "西红柿原产于南美洲。很长一段时间里，人们只把它当作观赏植物，因为很多人以为它有毒，不敢吃。直到十八世纪，人们才慢慢开始把它当作蔬菜。", ["西红柿曾被认为有毒", "西红柿原产于亚洲", "人们一直把西红柿当作蔬菜", "西红柿现在只用来观赏"], "很多人以为它有毒 (yǐwéi tā yǒu dú) = banyak orang mengira tomat beracun. Asalnya 南美洲 (Nán Měizhōu, Amerika Selatan) dan baru 十八世纪 (abad ke-18) dianggap sayur."),
  match(1, "我们公司的上班时间很灵活，员工可以在早上七点到十点之间任何时间上班，只要每天工作满八个小时就行。这样一来，大家可以避开上下班高峰，迟到的人也少了。", ["员工上班时间比较灵活", "员工必须八点上班", "每天要工作十个小时", "迟到的人越来越多"], "上班时间很灵活 (línghuó) = jam masuk fleksibel, antara pukul 7 dan 10. Jam kerjanya 八个小时, dan 迟到的人也少了 = yang terlambat justru berkurang."),
  // Menengah: parafrase dan sebab-akibat
  match(2, "很多人以为吃得越少越容易减肥。其实，如果长期吃得太少，身体会自动减少消耗，减肥反而更难。科学的方法是合理安排饮食，并配合适当的运动。", ["吃得太少不利于减肥", "吃得越少越容易瘦", "减肥不需要运动", "减肥最好不吃晚饭"], "长期吃得太少…减肥反而更难 (fǎn'ér gèng nán) = makan terlalu sedikit dalam jangka panjang justru mempersulit diet. 吃得越少越容易瘦 hanya anggapan orang banyak (以为 yǐwéi)."),
  match(2, "据说古代有个画家，画了一只动物，头像老虎，身体却像马。有人问他画的到底是马还是老虎，他随口回答：“马马虎虎。”后来，人们就用“马马虎虎”来形容做事不认真。", ["这个词现在形容做事不认真", "那个画家做事很认真", "画家画的是一匹马", "这个词来自一本小说"], "人们就用“马马虎虎”来形容做事不认真 (xíngróng zuòshì bú rènzhēn) = dipakai untuk menggambarkan kerja yang asal-asalan. Gambarnya setengah kuda setengah harimau, dan 随口 (suíkǒu) = asal menjawab."),
  match(2, "研究发现，人在心情不好的时候更容易乱花钱，因为购物能让人暂时忘记烦恼，获得满足感。但是这种快乐往往很短暂，等收到账单时，不少人反而更加后悔。", ["心情不好时容易乱花钱", "购物能彻底解决烦恼", "买东西的快乐会持续很久", "心情好时花钱更多"], "心情不好的时候更容易乱花钱 (luàn huā qián) = saat suasana hati buruk lebih mudah boros. 暂时 (zànshí) = sementara dan 短暂 (duǎnzàn) = singkat, jadi bukan 彻底 (tuntas) atau 持续很久 (lama)."),
  match(2, "这次比赛以“节约用水”为主题，参加者需要拍一段不超过三分钟的视频，介绍自己在日常生活中节约用水的好办法。获得一等奖的作品将在电视台播放。", ["视频不能超过三分钟", "比赛的主题是保护动物", "所有作品都会在电视台播放", "参加者需要写一篇文章"], "不超过三分钟的视频 (bù chāoguò sān fēnzhōng de shìpín) = video maksimal tiga menit. Temanya 节约用水 (hemat air), dan hanya 一等奖 (juara satu) yang ditayangkan."),
  // Mahir: kesimpulan, 未必, 凡是, 不免, 毕竟
  match(3, "人们常说“便宜没好货”，意思是价格低的东西质量一般不好。这话有一定道理，但未必完全正确。有些商品价格低，是因为商家减少了广告和包装上的费用，质量其实并不差。所以，买东西时还是要根据实际情况判断。", ["便宜的东西不一定质量差", "价格低的东西质量都不好", "广告越多的商品质量越好", "买东西应该只看价格"], "未必完全正确 (wèibì wánquán zhèngquè) = belum tentu sepenuhnya benar; ada barang murah karena hemat iklan dan kemasan, 质量其实并不差 = kualitasnya sebenarnya tidak buruk."),
  match(3, "凡是去过敦煌的人，没有不被莫高窟的壁画吸引的。这些壁画已经有一千多年的历史，内容非常丰富，记录了古代人们生活的各个方面。为了保护壁画，景区规定每天的参观人数不能超过六千人，而且参观时不能拍照。", ["这些壁画的历史很悠久", "参观时可以拍照", "每天参观人数没有限制", "很多人对壁画不感兴趣"], "已经有一千多年的历史 = sudah berumur lebih dari seribu tahun, artinya 历史很悠久 (lìshǐ hěn yōujiǔ). 凡是…没有不… (fánshì… méiyǒu bù…) = semua yang … pasti …, jadi semua pengunjung tertarik. Memotret dilarang dan pengunjung dibatasi 6.000."),
  match(3, "第一次来到这座城市的人，看到街上有那么多人骑自行车上班，不免感到吃惊。在这里，自行车道又宽又平，几乎每条街上都有。市民们认为，骑车既能锻炼身体，又不用担心堵车，比开车方便得多。", ["这座城市骑车的人很多", "这里的自行车道很窄", "市民们更喜欢开车", "第一次来的人觉得这很正常"], "那么多人骑自行车上班 = begitu banyak orang bersepeda ke kantor. 不免感到吃惊 (bùmiǎn gǎndào chījīng) = mau tak mau terkejut, jadi tidak dianggap biasa. Jalurnya 又宽又平 = lebar dan rata."),
  match(3, "有些家长认为，孩子还小，做家务会耽误学习。其实，做家务不但能培养孩子的责任感，而且能让他们学会照顾自己。毕竟孩子总有一天要离开父母，独立生活。从小学会做家务，对他们的将来很有好处。", ["做家务对孩子成长有好处", "孩子做家务会影响学习", "孩子应该一直和父母住在一起", "家长应该替孩子做家务"], "Penulis menyanggah anggapan 做家务会耽误学习 (dānwu xuéxí) dan menyimpulkan 对他们的将来很有好处 = sangat bermanfaat bagi masa depan mereka. 毕竟 (bìjìng) = bagaimanapun juga, anak suatu hari akan hidup mandiri (独立 dúlì)."),
  // Tambahan
  match(1, "这趟高铁从北京开往广州，全程大约八个小时，中途停靠十二个车站。车上提供免费无线网络，乘客还可以通过手机订餐，饭菜会直接送到座位上。", ["乘客可以用手机订餐", "全程需要十二个小时", "车上的网络要收费", "高铁中途不停车"], "可以通过手机订餐 (tōngguò shǒujī dìng cān) = bisa memesan makanan lewat ponsel. Perjalanannya 八个小时 (8 jam), 十二个车站 adalah jumlah stasiun persinggahan, dan internetnya 免费 (gratis)."),
  match(2, "有些人习惯把重要的事情都记在手机里，结果一旦手机丢了或者坏了，就什么都想不起来了。因此，有专家建议，重要的信息最好同时写在纸上，以免手机出问题时找不到。", ["重要信息最好也写在纸上", "手机比纸更可靠", "专家反对使用手机", "写在纸上的东西容易丢"], "重要的信息最好同时写在纸上 (tóngshí xiě zài zhǐ shang) = informasi penting sebaiknya juga ditulis di kertas, 以免 (yǐmiǎn) = agar tidak hilang saat ponsel bermasalah. Ahli tidak melarang ponsel."),
  match(3, "很多家长觉得孩子学得越早越好，于是让孩子从三四岁起就参加各种培训班。然而，教育专家认为，过早、过多的学习未必能让孩子更聪明，反而可能让他们失去对学习的兴趣。毕竟，对这个年纪的孩子来说，玩儿本身就是一种学习。", ["过早学习可能让孩子失去兴趣", "孩子学得越早越好", "三四岁的孩子不应该玩儿", "培训班能让孩子更聪明"], "反而可能让他们失去对学习的兴趣 (fǎn'ér… shīqù… xìngqù) = justru bisa membuat anak kehilangan minat belajar. 学得越早越好 hanya anggapan orang tua, dan 未必 (wèibì) = belum tentu membuat lebih pintar."),
];

// ---------- 阅读 第三部分: 阅读理解 (satu teks panjang, empat pertanyaan) ----------

const COURIER =
  "李明是一名快递员，每天要送一百多个包裹。刚开始工作的时候，他对周围的道路一点儿也不熟悉，常常迷路，一天下来累得腰酸背疼，送的包裹却比别人少很多。为了提高效率，他每天下班以后都骑着电动车把自己负责的区域走一遍，把每栋楼的位置、哪个门方便进出都记在本子上。两个月以后，他成了站里送得最快的快递员。\n\n有一次，一位老奶奶打电话说，她的包裹里是给孙子的生日礼物，可是她第二天要出门，家里没有人。李明听了，主动提出晚上下班以后再送过去。那天晚上九点多，他才把包裹送到。老奶奶非常感动，后来还专门给快递公司写了一封感谢信。";

const QUEUE =
  "你有没有发现，在超市结账时，我们总觉得别的队伍比自己排的队伍走得快？心理学家认为，这其实是一种错觉。\n\n原因主要有两个。第一，人在等待的时候，会觉得时间过得特别慢。排队时我们无事可做，注意力全都集中在时间上，所以五分钟也像十分钟一样长。第二，我们更容易记住不愉快的经历。如果你换了队伍以后，原来的队伍反而变快了，你会对这件事印象很深；而那些换了以后确实变快的时候，你却很快就忘了。\n\n为了让顾客觉得等待的时间短一些，很多商家想了不少办法。比如，有的餐厅在门口提供免费的小吃和杂志，有的银行在大厅里放了电视。商家明白，顾客实际等了多久并不是最重要的，他们感觉自己等了多久才是关键。";

const FAILURE =
  "“失败是成功之母”这句话大家都很熟悉。可是在现实生活中，真正能从失败中学到东西的人并不多。很多人失败以后，要么怪运气不好，要么怪别人，却很少认真想一想自己的问题。\n\n心理学研究发现，人们之所以不愿意面对失败，是因为失败会让人怀疑自己的能力，这种感觉非常不舒服。为了保护自己，人们常常会找各种理由。可是，如果总是把原因推给别人，下一次就难免犯同样的错误。\n\n那么，怎样才能真正从失败中学习呢？专家建议，与其花时间后悔或者抱怨，不如把注意力放在“下次可以怎么做”上。比如，考试没考好，不要只想着“我太笨了”，而应该分析一下，是复习方法不对，还是时间安排得不合理。另外，失败以后适当地给自己一点儿时间放松也很重要。毕竟，人在情绪不好的时候，未必能冷静地思考问题。\n\n凡是取得成功的人，几乎都经历过失败。区别在于，他们把每一次失败都当成了一次学习的机会。";

const VILLAGE =
  "小刘大学毕业以后，没有像大多数同学那样留在大城市，而是回到了家乡，一个以种苹果出名的小山村。村里的苹果又大又甜，可是因为交通不方便，以前只能低价卖给来收购的商人。农民们辛苦一年，收入却不高。\n\n小刘决定在网上开一家店，帮村民卖苹果。刚开始，几乎没有人买。他每天对着手机直播，介绍苹果是怎么种出来的，有时候一个晚上只有十几个人观看。可是他没有放弃，一边学习拍摄和宣传的技巧，一边想办法改进包装，以免苹果在运输途中被碰坏。\n\n半年以后，网店的订单越来越多，最多的时候一天能卖出两千多箱。现在，村里有三十多户人家跟着他一起在网上卖水果，大家的收入比以前提高了一倍。\n\n有人问小刘后不后悔当初的选择，他笑着说：“在大城市，我只是千万人中的一个；在这里，我能为家乡做点儿实实在在的事。”";

const readText: Question[] = [
  // Dasar: cerita, informasi langsung
  ...read(1, COURIER, [
    { q: "李明刚开始工作时遇到了什么困难？", opts: ["不熟悉道路", "没有电动车", "包裹太重", "同事不帮他"], explain: "对周围的道路一点儿也不熟悉 (yìdiǎnr yě bù shúxī) = sama sekali tidak hafal jalan di sekitar, sehingga 常常迷路 (mílù) = sering tersesat." },
    { q: "李明是怎么提高效率的？", opts: ["下班后熟悉送货区域", "每天很早上班", "请同事帮他送", "买了一辆新车"], explain: "下班以后都骑着电动车把自己负责的区域走一遍 = sepulang kerja ia berkeliling wilayah tugasnya dan mencatat letak tiap gedung." },
    { q: "老奶奶为什么打电话？", opts: ["第二天家里没人", "包裹送错了", "想买生日礼物", "包裹丢了"], explain: "她第二天要出门，家里没有人 (jiāli méiyǒu rén) = besok ia pergi sehingga rumah kosong. Hadiah ulang tahun hanyalah isi paketnya." },
    { q: "关于李明，可以知道什么？", opts: ["晚上九点多把包裹送到了", "每天送二十个包裹", "给公司写了一封信", "后来换了工作"], explain: "那天晚上九点多，他才把包裹送到 = malam itu lewat pukul sembilan baru paketnya sampai. Yang menulis 感谢信 (gǎnxiè xìn, surat terima kasih) adalah si nenek." },
  ]),
  // Menengah: gagasan paragraf dan detail
  ...read(2, QUEUE, [
    { q: "第二段主要讲的是什么？", opts: ["产生这种错觉的原因", "怎样选择最快的队伍", "超市应该多开收银台", "排队时应该做什么"], explain: "Paragraf kedua dibuka dengan 原因主要有两个 (yuányīn zhǔyào yǒu liǎng ge) = ada dua alasan utama, yaitu penyebab ilusi (错觉 cuòjué) itu." },
    { q: "根据第二段，人们为什么觉得排队的时间很长？", opts: ["注意力都集中在时间上", "队伍确实很长", "收银员工作太慢", "别人总是插队"], explain: "无事可做，注意力全都集中在时间上 (zhùyìlì quán dōu jízhōng zài shíjiān shang) = tidak ada kegiatan sehingga perhatian terpusat pada waktu." },
    { q: "餐厅在门口提供免费小吃是为了什么？", opts: ["让顾客觉得等待时间短一些", "推销新产品", "让顾客多花钱", "节约成本"], explain: "Paragraf ketiga: 为了让顾客觉得等待的时间短一些 = agar pelanggan merasa waktu menunggu lebih singkat; camilan dan majalah adalah contohnya." },
    { q: "商家认为什么最重要？", opts: ["顾客感觉等了多久", "顾客实际等了多久", "小吃的味道", "队伍的长短"], explain: "实际等了多久并不是最重要的，…感觉自己等了多久才是关键 (cái shì guānjiàn) = yang penting adalah berapa lama pelanggan merasa menunggu, bukan lamanya yang sebenarnya." },
  ]),
  // Mahir: argumen, saran, judul
  ...read(3, FAILURE, [
    { q: "根据第一段，很多人失败以后会怎么样？", opts: ["把原因推给运气或别人", "认真反思自己的问题", "马上再试一次", "向专家请教"], explain: "要么怪运气不好，要么怪别人 (yàome… yàome…) = kalau tidak menyalahkan nasib, ya menyalahkan orang lain; 却很少认真想一想自己的问题 = jarang memikirkan kesalahan sendiri." },
    { q: "人们为什么不愿意面对失败？", opts: ["失败让人怀疑自己的能力", "失败会浪费很多钱", "别人会批评自己", "失败的次数太多了"], explain: "之所以…是因为… (zhīsuǒyǐ… shì yīnwèi…) = alasan … adalah …: 失败会让人怀疑自己的能力 = kegagalan membuat orang meragukan kemampuannya." },
    { q: "专家建议失败以后应该怎么做？", opts: ["想想下次可以怎么做", "花时间后悔", "马上开始新的工作", "不要再想这件事"], explain: "与其花时间后悔或者抱怨，不如把注意力放在“下次可以怎么做”上 = daripada menyesal atau mengeluh, lebih baik fokus pada apa yang bisa dilakukan lain kali." },
    { q: "最适合做这篇文章标题的是：", opts: ["怎样从失败中学习", "成功的人从不失败", "考试的复习方法", "运气比能力更重要"], explain: "Seluruh teks membahas cara belajar dari kegagalan (怎样才能真正从失败中学习). Paragraf terakhir justru menyebut 凡是取得成功的人，几乎都经历过失败 = orang sukses hampir semuanya pernah gagal." },
  ]),
  // Tambahan: satu teks, dua pertanyaan detail dan dua pertanyaan simpulan
  ...read(2, VILLAGE, [
    { q: "以前村里的苹果为什么卖不出好价钱？", opts: ["交通不方便", "苹果不好吃", "种苹果的人太少", "农民不愿意卖"], explain: "因为交通不方便 (jiāotōng bù fāngbiàn) = karena transportasi sulit, apel hanya bisa dijual murah (低价 dījià) kepada tengkulak. Apelnya justru 又大又甜 = besar dan manis." },
    { q: "小刘为什么要改进包装？", opts: ["防止苹果在运输途中被碰坏", "让包装更漂亮", "降低成本", "顾客提出了要求"], explain: "以免苹果在运输途中被碰坏 (yǐmiǎn… bèi pènghuài) = supaya apel tidak rusak terbentur selama pengiriman." },
  ]),
  ...read(3, VILLAGE, [
    { q: "第三段主要讲的是什么？", opts: ["网店取得的成果", "小刘遇到的困难", "直播的技巧", "村民对网店的意见"], explain: "Paragraf ketiga menyebut pesanan makin banyak, 两千多箱 (lebih dari 2.000 kardus) sehari, dan penghasilan warga 提高了一倍 (naik dua kali lipat). Itu hasil yang dicapai toko daring." },
    { q: "小刘的话说明了什么？", opts: ["他不后悔回到家乡", "他想回大城市工作", "他觉得大城市机会更多", "他对现在的收入不满意"], explain: "在这里，我能为家乡做点儿实实在在的事 (shíshí-zàizài de shì) = di sini aku bisa berbuat sesuatu yang nyata untuk kampung halaman. Jawaban sambil tersenyum ini menunjukkan ia tidak menyesal (后悔 hòuhuǐ)." },
  ]),
];

// ---------- 书写 第一部分: 完成句子 ----------

const ARRANGE = "Susun menjadi satu kalimat.";

const order = (level: Lv, items: string[], explain: string): Question => ({ type: "order", task: W_ORDER, level, prompt: ARRANGE, items, joiner: "", explain });

const writeOrder: Question[] = [
  // Dasar: S + P + O, 把, 被
  order(1, ["他的", "建议", "得到了", "大家的支持"], "他的建议得到了大家的支持。 (Tā de jiànyì dédàole dàjiā de zhīchí.) = Usulnya mendapat dukungan semua orang. 他的 + kata benda menjadi subjek, lalu 得到了 + objek."),
  order(1, ["请把", "这份材料", "复印", "三份"], "请把这份材料复印三份。 (Qǐng bǎ zhè fèn cáiliào fùyìn sān fèn.) = Tolong fotokopi dokumen ini tiga rangkap. 把 + objek + kata kerja + jumlah."),
  order(1, ["这家", "公司的", "产品", "质量非常好"], "这家公司的产品质量非常好。 (Zhè jiā gōngsī de chǎnpǐn zhìliàng fēicháng hǎo.) = Kualitas produk perusahaan ini sangat baik. 这家 + 公司的 + 产品 menjadi subjek."),
  order(1, ["她", "被", "评为", "优秀员工了"], "她被评为优秀员工了。 (Tā bèi píngwéi yōuxiù yuángōng le.) = Ia terpilih sebagai karyawan teladan. Pasif: 被 + 评为 (píngwéi, dinilai sebagai) + gelar."),
  // Menengah: 让, 把…成, 对…的, 难免
  order(2, ["这次", "比赛的结果", "让大家", "感到很意外"], "这次比赛的结果让大家感到很意外。 (Zhè cì bǐsài de jiéguǒ ràng dàjiā gǎndào hěn yìwài.) = Hasil pertandingan kali ini membuat semua orang terkejut. 让 + orang + perasaan."),
  order(2, ["他把", "自己的", "经验", "总结成了一本书"], "他把自己的经验总结成了一本书。 (Tā bǎ zìjǐ de jīngyàn zǒngjié chéngle yì běn shū.) = Ia merangkum pengalamannya menjadi sebuah buku. 把 + objek + 总结成 (zǒngjié chéng) + hasil."),
  order(2, ["我", "对这个城市的", "印象", "越来越深了"], "我对这个城市的印象越来越深了。 (Wǒ duì zhège chéngshì de yìnxiàng yuè lái yuè shēn le.) = Kesan saya terhadap kota ini makin dalam. 对…的印象 = kesan terhadap …."),
  order(2, ["第一次", "上台演讲", "难免", "会有点儿紧张"], "第一次上台演讲难免会有点儿紧张。 (Dì-yī cì shàng tái yǎnjiǎng nánmiǎn huì yǒudiǎnr jǐnzhāng.) = Pertama kali berpidato di panggung wajar kalau agak gugup. 难免 (nánmiǎn) diletakkan sebelum 会."),
  // Mahir: 简直, 毕竟, 未必, 凡是
  order(3, ["这里的", "风景", "简直", "美得像一幅画"], "这里的风景简直美得像一幅画。 (Zhèli de fēngjǐng jiǎnzhí měi de xiàng yì fú huà.) = Pemandangan di sini benar-benar indah seperti lukisan. 简直 (jiǎnzhí) sebelum predikat dengan pelengkap 得."),
  order(3, ["他毕竟", "是第一次", "参加这么重要的", "比赛"], "他毕竟是第一次参加这么重要的比赛。 (Tā bìjìng shì dì-yī cì cānjiā zhème zhòngyào de bǐsài.) = Bagaimanapun, ini pertama kalinya ia ikut lomba sepenting ini. 毕竟 (bìjìng) + 是第一次 + kata kerja."),
  order(3, ["网上的", "这些消息", "未必", "都是真的"], "网上的这些消息未必都是真的。 (Wǎngshang de zhèxiē xiāoxi wèibì dōu shì zhēn de.) = Kabar-kabar di internet ini belum tentu semuanya benar. 未必 (wèibì) sebelum 都是."),
  order(3, ["凡是", "参加过", "这次活动的人", "都说收获很大"], "凡是参加过这次活动的人都说收获很大。 (Fánshì cānjiāguo zhè cì huódòng de rén dōu shuō shōuhuò hěn dà.) = Semua yang pernah ikut kegiatan ini bilang manfaatnya besar. 凡是 (fánshì) + kelompok + 都."),
  // Tambahan
  order(1, ["我们已经", "把", "会议时间", "通知给大家了"], "我们已经把会议时间通知给大家了。 (Wǒmen yǐjīng bǎ huìyì shíjiān tōngzhī gěi dàjiā le.) = Kami sudah memberitahukan waktu rapat kepada semua orang. 已经 sebelum 把 + objek + kata kerja."),
  order(2, ["他", "连一句", "感谢的话", "都没说"], "他连一句感谢的话都没说。 (Tā lián yí jù gǎnxiè de huà dōu méi shuō.) = Ia bahkan tidak mengucapkan sepatah kata terima kasih pun. Pola 连…都 (lián… dōu) = bahkan …."),
  order(3, ["这个问题", "并不像", "大家想象的", "那么复杂"], "这个问题并不像大家想象的那么复杂。 (Zhège wèntí bìng bú xiàng dàjiā xiǎngxiàng de nàme fùzá.) = Masalah ini sama sekali tidak serumit yang dibayangkan orang. Pola 并不像…那么 + sifat."),
];

// ---------- 书写 第二部分: 写短文 ----------

const LEN = "Panjang sekitar 80 karakter.";
const FLOW = "Ada alur: awal, kejadian, akhir.";
const minLen = (level: Lv) => (level === 1 ? 50 : level === 2 ? 60 : 70);

/** Varian 1: memakai lima kata yang diberikan. */
const words = (level: Lv, list: string[], model: string, explain: string, extra: string): Question => ({
  type: "write",
  task: W_ESSAY,
  level,
  prompt: `Tulis paragraf sekitar 80 karakter yang memakai semua kata berikut: ${list.join("、")}。`,
  unit: "karakter",
  minWords: minLen(level),
  maxWords: 110,
  minutes: 12,
  checklist: [`Kelima kata dipakai: ${list.join("、")}.`, FLOW, LEN, extra],
  model,
  explain,
});

/** Varian 2: menulis berdasarkan gambar (di sini diganti deskripsi). */
const picture = (level: Lv, scene: string, model: string, explain: string, extra: string): Question => ({
  type: "write",
  task: W_ESSAY,
  level,
  prompt: `Di ujian asli ada gambar. Bayangkan gambar ${scene}, lalu tulis paragraf sekitar 80 karakter tentang gambar itu.`,
  unit: "karakter",
  minWords: minLen(level),
  maxWords: 110,
  minutes: 12,
  checklist: ["Isi sesuai dengan gambar.", FLOW, LEN, extra],
  model,
  explain,
});

const writeEssay: Question[] = [
  // Dasar: kegiatan sehari-hari
  words(1, ["周末", "打扫", "干净", "邀请", "愉快"], "这个周末，我把家里打扫得非常干净，还邀请了几个好朋友来家里做客。我们一起做饭、聊天、看电影，大家都玩儿得很开心。这是一个非常愉快的周末，我希望以后还能常常这样聚一聚。", "打扫 (dǎsǎo) = membersihkan; 邀请 (yāoqǐng) = mengundang; 愉快 (yúkuài) = menyenangkan. Pola 把…打扫得很干净 menggabungkan dua kata sekaligus.", "Bisa memakai pola 把 + objek + kata kerja + 得 + hasil."),
  words(1, ["生日", "礼物", "惊喜", "准备", "感动"], "下个星期是妈妈的生日，我想给她一个惊喜。我偷偷地准备了一份礼物，是我自己做的一本相册，里面有我们全家这些年的照片。生日那天，妈妈看到礼物以后非常感动，眼睛都红了。", "惊喜 (jīngxǐ) = kejutan menyenangkan; 偷偷地 (tōutōu de) = diam-diam; 感动 (gǎndòng) = terharu.", "Ceritakan reaksi orang yang menerima hadiah di bagian akhir."),
  picture(1, "seorang pemuda membawakan belanjaan seorang nenek dan menuntunnya menyeberang jalan yang ramai", "今天下午，我在路口看见一位老奶奶提着很多东西想过马路，可是路上的车太多了，她有些着急。我走过去帮她拿东西，扶着她慢慢地过了马路。老奶奶一直对我说谢谢。帮助别人让我觉得很快乐。", "过马路 (guò mǎlù) = menyeberang jalan; 扶 (fú) = menuntun/memapah; 着急 (zháojí) = cemas.", "Tutup dengan perasaan atau pelajaran dari kejadian itu."),
  // Menengah: perubahan dan perasaan
  words(2, ["搬家", "邻居", "陌生", "热情", "适应"], "上个月我们搬家了。刚开始，我对这里的一切都很陌生，心里有点儿孤单。没想到邻居们都非常热情，不但帮我们搬东西，还常常给我们介绍附近的超市和医院。现在，我已经慢慢适应了这里的生活。", "陌生 (mòshēng) = asing; 热情 (rèqíng) = ramah; 适应 (shìyìng) = menyesuaikan diri. 没想到 (méi xiǎngdào) menandai perubahan dari perasaan awal.", "Tunjukkan perubahan perasaan dari awal sampai akhir."),
  picture(2, "seorang pekerja kantoran masih duduk di depan laptop pada pukul 12 malam, di sampingnya ada beberapa cangkir kopi", "已经晚上十二点了，小王还坐在电脑前工作。明天上午公司要开一个重要的会议，他负责的报告还没写完。虽然他又困又累，但是为了把工作做好，只好一杯一杯地喝咖啡。他决定以后一定要合理安排时间。", "又困又累 (yòu kùn yòu lèi) = mengantuk dan lelah; 只好 (zhǐhǎo) = terpaksa; 合理安排时间 (hélǐ ānpái shíjiān) = mengatur waktu dengan baik.", "Jelaskan mengapa ia harus bekerja selarut itu."),
  picture(2, "satu keluarga berpiknik di rumput taman pada musim semi, anaknya menerbangkan layang-layang", "春天到了，天气暖和起来了。周末，爸爸妈妈带着孩子来到公园野餐。他们在草地上铺了一块布，摆满了水果和面包。孩子在旁边放风筝，风筝越飞越高，他开心地笑了。一家人度过了一个快乐的下午。", "野餐 (yěcān) = piknik; 放风筝 (fàng fēngzheng) = menerbangkan layang-layang; 越飞越高 (yuè fēi yuè gāo) = makin lama makin tinggi; 度过 (dùguò) = melewatkan waktu.", "Pakai pola 越…越 atau kata keterangan waktu untuk menghidupkan cerita."),
  // Mahir: pendapat dengan pola HSK 5
  words(3, ["手机", "依赖", "效率", "未必", "与其"], "现在很多人离不开手机，做什么事都依赖它。手机确实给生活带来了很多方便，但是一直看手机，学习和工作的效率未必会提高，反而可能下降。与其每天花几个小时看手机，不如把时间用来读书、运动或者陪家人。", "依赖 (yīlài) = bergantung; 效率 (xiàolǜ) = efisiensi; 未必 (wèibì) = belum tentu; 与其…不如 (yǔqí… bùrú) = daripada … lebih baik.", "Pakai 与其 bersama pasangannya 不如."),
  words(3, ["失败", "毕竟", "坚持", "宁可", "目标"], "去年我参加了一次创业比赛，结果失败了。刚开始我很难过，甚至想过放弃。可是朋友对我说，毕竟这是第一次，失败很正常。我想了想，宁可多失败几次，也不能轻易放弃自己的目标。今年我又报了名，我会一直坚持下去。", "毕竟 (bìjìng) = bagaimanapun juga; 宁可…也不 (nìngkě… yě bù) = lebih baik … daripada; 轻易 (qīngyì) = dengan mudah; 坚持下去 = terus bertahan.", "Pakai 宁可 bersama 也不/也不能."),
  picture(3, "sekelompok anak muda memungut botol dan kantong plastik di pantai yang kotor", "周末，一群年轻人来到海边，不过他们不是来玩儿的，而是来捡垃圾的。沙滩上到处都是塑料瓶和塑料袋，大家一边捡一边聊。我认为，凡是来海边玩儿的人，都应该把自己的垃圾带走。保护环境不能只是说说，而要从每个人做起。", "不是…而是… (bú shì… ér shì…) = bukan … melainkan …; 捡垃圾 (jiǎn lājī) = memungut sampah; 凡是…都 (fánshì… dōu) = semua yang ….", "Selain menggambarkan, sampaikan pendapat atau pesan di akhir."),
];

export const hsk5Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenShort, ...listenLong, ...listenText, ...readGap, ...readMatch, ...readText, ...writeOrder, ...writeEssay],
  taskGroups: [
    { name: "听力", tasks: [L_SHORT, L_LONG, L_TEXT] },
    { name: "阅读", tasks: [R_GAP, R_MATCH, R_READ] },
    { name: "书写", tasks: [W_ORDER, W_ESSAY] },
  ],
  taskAlias: {
    对话: L_SHORT,
    听力: L_SHORT,
    短文: L_TEXT,
    选词填空: R_GAP,
    选择与文段一致的一项: R_MATCH,
    阅读理解: R_READ,
    完成句子: W_ORDER,
    写短文: W_ESSAY,
  },
};
