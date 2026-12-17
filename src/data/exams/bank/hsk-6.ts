import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal HSK 6 (format HSK 2.0: 听力 tiga bagian, yaitu memilih pernyataan
 * yang sesuai rekaman, wawancara, dan monolog panjang; 阅读 empat bagian, yaitu
 * 找出病句, 选词填空, 选句填空, dan 阅读理解; 书写 berupa 缩写). Bertahap dari
 * Dasar (informasi langsung, kesalahan kalimat yang jelas) ke Menengah (parafrase,
 * kolokasi, pasangan kata hubung) dan Mahir (sikap penulis, gagasan utama,
 * kesalahan logika, 成语). Kosakata dijaga di sekitar daftar HSK 1–6. Semua soal
 * ditulis tim Tutur meniru jenis tugas resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

const L_MATCH = "听力: 选择与录音一致";
const L_TALK = "听力: 访谈";
const L_TEXT = "听力: 短文理解";
const R_SICK = "阅读: 找出病句";
const R_WORD = "阅读: 选词填空";
const R_SENT = "阅读: 选句填空";
const R_READ = "阅读: 阅读理解";
const W_SUM = "书写: 缩写";

/** Satu naskah audio untuk beberapa pertanyaan. */
const listen = (task: string, level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task, level, audio, prompt: q, opts, explain }));

/** Satu bacaan untuk beberapa pertanyaan. */
const read = (level: Lv, passage: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: R_READ, level, passage, prompt: q, opts, explain }));

// ---------- 听力 第一部分: 选择与录音一致 ----------

const MATCH = "与录音内容一致的是：";

const hear = (level: Lv, audio: string, opts: string[], explain: string): Question => mc({ task: L_MATCH, level, audio, prompt: MATCH, opts, explain });

const listenMatch: Question[] = [
  // Dasar: informasi disebut langsung
  hear(1, "大熊猫看起来胖乎乎的，动作很慢，但其实它们很会爬树。野生大熊猫遇到危险的时候，常常会迅速爬到树上躲起来。另外，大熊猫每天要花很长时间吃东西，它们主要的食物是竹子。", ["大熊猫擅长爬树", "大熊猫动作很快", "大熊猫每天只吃一顿饭", "大熊猫主要吃水果"], "很会爬树 (hěn huì pá shù) = pandai memanjat pohon, sama dengan 擅长 (shàncháng). Rekaman menyebut 动作很慢 (gerakannya lambat) dan makanannya 竹子 (zhúzi, bambu)."),
  hear(1, "本图书馆从本月十五号起延长开放时间。周一到周五晚上开到十点，周末开到晚上八点。另外，读者可以通过手机预约座位，每次最多预约四个小时。", ["座位可以用手机预约", "周末开到晚上十点", "每次可以预约一整天", "图书馆周末不开放"], "通过手机预约座位 (tōngguò shǒujī yùyuē zuòwèi) = memesan kursi lewat ponsel. Akhir pekan buka sampai pukul 八点 (delapan), dan sekali pesan paling lama 四个小时 (empat jam)."),
  hear(1, "小刘第一次去朋友家做客，带了一束鲜花。朋友的妈妈接过花，笑着说谢谢，可是转身就把花放到了门外。小刘很不解，后来才知道，朋友的妈妈对花粉过敏，一闻到花香就打喷嚏。", ["朋友的妈妈对花粉过敏", "朋友的妈妈不喜欢小刘", "小刘带的是水果", "花被小刘带回去了"], "对花粉过敏 (duì huāfěn guòmǐn) = alergi serbuk sari; itulah sebabnya bunga ditaruh di luar, bukan karena tidak suka Xiao Liu. 不解 (bùjiě) = tidak mengerti."),
  hear(1, "很多人以为骆驼的驼峰里装的是水，其实不然。驼峰里储存的主要是脂肪。在找不到食物的时候，骆驼可以靠这些脂肪维持生命。", ["驼峰里主要是脂肪", "驼峰里装满了水", "骆驼不需要喝水", "骆驼很少吃东西"], "其实不然 (qíshí bùrán) = sebenarnya tidak demikian. 驼峰 (tuófēng, punuk unta) terutama menyimpan 脂肪 (zhīfáng, lemak), bukan air."),
  // Menengah: parafrase dan sebab-akibat
  hear(2, "有些人在网上购物时，喜欢先把东西放进购物车，过几天再决定买不买。心理学家认为，这是一个不错的习惯。因为冷静几天以后，人们往往会发现，很多东西其实并不是非买不可的。", ["推迟购买有助于避免冲动消费", "购物车里的东西会自动降价", "网上购物比商店便宜", "心理学家反对网上购物"], "过几天再决定 = menunda beberapa hari; setelah tenang orang sadar banyak barang 并不是非买不可 (fēi mǎi bùkě, tidak wajib dibeli). Jadi menunda membantu menghindari 冲动消费 (chōngdòng xiāofèi, belanja impulsif)."),
  hear(2, "这位老木匠做了一辈子家具，从来不用一颗钉子。他说，好的家具靠的是木头和木头之间精确的连接，这样做出来的桌椅，用上几十年也不会松动。不少年轻人慕名而来，向他拜师学艺。", ["老木匠的手艺吸引了不少年轻人", "老木匠做家具离不开钉子", "他做的家具很容易松动", "年轻人对传统手艺不感兴趣"], "慕名而来 (mùmíng ér lái) = datang karena mendengar namanya; 拜师学艺 (bàishī xuéyì) = berguru untuk belajar keterampilan. Ia justru 从来不用钉子 (tidak pernah memakai paku)."),
  hear(2, "睡前喝一杯热牛奶有助于睡眠，这是很多人的经验。不过营养专家提醒，乳糖不耐受的人喝了牛奶以后，可能会肚子不舒服，反而睡不好。因此，是否适合睡前喝牛奶，要因人而异。", ["睡前喝牛奶不一定适合每个人", "睡前喝牛奶对所有人都有好处", "乳糖不耐受的人应该多喝牛奶", "专家建议睡前不要喝水"], "因人而异 (yīn rén ér yì) = berbeda-beda menurut orangnya. Orang yang 乳糖不耐受 (rǔtáng bú nàishòu, intoleran laktosa) bisa malah susah tidur, jadi tidak cocok untuk semua orang."),
  hear(2, "在一些城市，公交车站的电子屏能实时显示下一班车还有几分钟到站。乘客有了这个信息，就可以合理安排时间，不必在站台上干等。这个小小的改变，大大提高了乘客的满意度。", ["乘客可以更合理地安排时间", "公交车比以前开得更快", "乘客需要提前一小时到站", "电子屏只显示天气情况"], "实时显示 (shíshí xiǎnshì) = menampilkan secara langsung kapan bus tiba, sehingga penumpang 合理安排时间 (hélǐ ānpái shíjiān) dan 不必干等 (tidak perlu menunggu tanpa kepastian). Busnya sendiri tidak disebut lebih cepat."),
  // Mahir: gagasan utama dan sikap pembicara
  hear(3, "邻居家的孩子每次考试都拿第一，有的家长就拿他来要求自己的孩子。可是，每个孩子都有自己的长处，一味地拿别人的长处去比自己孩子的短处，只会让孩子失去信心。与其盲目攀比，不如发现孩子身上的闪光点。", ["家长不应盲目拿孩子和别人比", "考第一的孩子更有信心", "家长应该多表扬邻居的孩子", "每个孩子都应该拿第一"], "与其盲目攀比，不如… (yǔqí mángmù pānbǐ, bùrú…) = daripada membanding-bandingkan secara membabi buta, lebih baik melihat 闪光点 (shǎnguāngdiǎn, kelebihan) anak sendiri. 一味 (yíwèi) = terus-menerus secara kaku."),
  hear(3, "“塞翁失马”的故事说的是，一位老人丢了一匹马，邻居们都来安慰他，他却说这未必是坏事。没过多久，那匹马竟然带着另一匹好马回来了。这个故事告诉我们，好事和坏事在一定条件下是可以互相转化的。", ["好事和坏事可能互相转化", "老人丢了两匹马", "邻居们都很羡慕老人", "丢了东西一定是好事"], "互相转化 (hùxiāng zhuǎnhuà) = saling berubah menjadi satu sama lain, 在一定条件下 = dalam kondisi tertentu. Pilihan 一定是好事 terlalu mutlak; sang kakek hanya berkata 未必是坏事 (wèibì, belum tentu buruk)."),
  hear(3, "有人说，旅行的意义在于看风景。但我觉得，风景只是旅行的一部分。在陌生的地方，你会遇到不同的人，体验不同的生活方式，也会重新认识自己。旅行真正的收获，往往是路上那些意想不到的经历。", ["说话人认为旅行的收获不只是看风景", "说话人不喜欢看风景", "旅行一定要去陌生的地方", "说话人认为旅行没有意义"], "风景只是旅行的一部分 (yí bùfen) = pemandangan hanya sebagian dari perjalanan; 真正的收获 (shōuhuò) ada pada 意想不到的经历 (pengalaman tak terduga). Ia tidak menolak pemandangan."),
  hear(3, "做事情半途而废的人，往往不是因为能力不够，而是因为一开始就把目标定得太高。目标太遥远，人就容易看不到进步，慢慢失去动力。如果把大目标分成几个小目标，每完成一个都给自己一点儿鼓励，坚持下去就容易多了。", ["把大目标分解更容易坚持", "半途而废是因为能力不够", "目标定得越高越好", "完成目标以后不需要鼓励"], "半途而废 (bàntú ér fèi) = berhenti di tengah jalan. Pola 不是…而是… menolak alasan 能力不够; sarannya 把大目标分成几个小目标 = memecah target besar, sehingga lebih mudah bertahan."),
  // Tambahan: satu soal per tingkat
  hear(1, "海豚睡觉的方式很特别。它们不会像人一样完全睡着，而是让大脑的一半休息，另一半保持清醒。过一段时间，两边再交换。这样，海豚在睡觉的时候也能浮到水面上呼吸，还能注意周围有没有危险。", ["海豚睡觉时只有一半大脑在休息", "海豚从来不睡觉", "海豚睡觉时会沉到海底", "海豚只在白天睡觉"], "让大脑的一半休息，另一半保持清醒 (bǎochí qīngxǐng) = separuh otak beristirahat, separuh lagi tetap terjaga. Jadi lumba-lumba tetap tidur, dan justru bisa 浮到水面上呼吸 (naik ke permukaan untuk bernapas)."),
  hear(2, "我们公司从去年开始，把每周三定为“无会议日”。这一天，除非有特别紧急的情况，任何部门都不安排会议。一开始，有的经理担心沟通会受影响。可是半年下来，大家发现，有了一整天不被打断的时间，很多需要集中精力的工作反而完成得更快了。", ["无会议日让员工能更专心地工作", "公司每天都不开会", "经理们一直反对这个规定", "无会议日以后沟通变得更困难了"], "不被打断的时间 (bú bèi dǎduàn) = waktu tanpa gangguan, sehingga pekerjaan yang butuh 集中精力 (jízhōng jīnglì, konsentrasi) 反而完成得更快. Rapat hanya ditiadakan setiap 周三 (Rabu), dan kekhawatiran manajer hanya 一开始 (di awal)."),
  hear(3, "很多人以为自己很会倾听。其实，别人说话的时候，我们常常在心里准备自己要说的话，只等对方停下来就马上接过话题。这样的“听”，只是表面上的安静。真正的倾听，是先放下急于表达的冲动，努力弄明白对方想说什么，甚至听出话里没有说出来的感受。", ["真正的倾听首先要理解对方", "大多数人都很会倾听", "倾听时应该马上接过话题", "倾听就是保持安静"], "真正的倾听 (qīngtīng) adalah 放下急于表达的冲动 (menahan dorongan ingin segera bicara) lalu 弄明白对方想说什么 (memahami maksud lawan bicara). Sekadar diam disebut 只是表面上的安静 (hanya tenang di permukaan)."),
];

// ---------- 听力 第二部分: 访谈 ----------

const listenTalk: Question[] = [
  // Dasar: informasi langsung
  ...listen(L_TALK, 1, "女：今天我们请到了老街书屋的老板张先生。张先生，您当初为什么会想到开一家书店呢？男：我从小就喜欢看书，大学毕业后在出版社工作了五年。那时候我就想，如果能有一个地方，让大家安安静静地看书、聊天，那该多好。所以后来我辞职开了这家店。女：很多实体书店经营都很困难，您的书店是怎么坚持下来的？男：光靠卖书确实很难。我们店里还卖咖啡，每个周末还会举办读书会，请作者来和读者交流。这些活动吸引了很多年轻人。女：您觉得开书店最大的收获是什么？男：是认识了很多志同道合的朋友。有些读者一开始只是来喝咖啡，后来成了我们读书会的组织者。", [
    { q: "男的开书店以前做什么工作？", opts: ["在出版社工作", "当老师", "开咖啡店", "做记者"], explain: "大学毕业后在出版社工作了五年 (zài chūbǎnshè gōngzuòle wǔ nián) = setelah lulus bekerja lima tahun di penerbit." },
    { q: "这家书店是怎么坚持下来的？", opts: ["增加了咖啡和读书会等活动", "降低了书的价格", "只卖畅销书", "得到了政府的支持"], explain: "光靠卖书确实很难 = hanya menjual buku memang sulit; maka toko itu juga 卖咖啡 dan 举办读书会 (jǔbàn dúshūhuì, mengadakan klub baca)." },
    { q: "男的认为开书店最大的收获是什么？", opts: ["认识了很多志同道合的朋友", "赚了很多钱", "读了很多书", "出版了自己的书"], explain: "志同道合 (zhì tóng dào hé) = sepaham dan sehati. Ini jawaban langsung untuk 最大的收获 (hasil terbesar)." },
  ]),
  // Menengah: alasan dan pendapat
  ...listen(L_TALK, 2, "男：王老师，您学剪纸有多少年了？女：四十多年了。我小时候跟着奶奶学，那时候过年家家户户都要贴窗花，剪纸是生活的一部分。男：愿意学剪纸的年轻人多吗？女：以前确实不多，大家觉得这门手艺又费时间又赚不了钱。不过后来情况有了变化。我们把剪纸和文创产品结合起来，做成书签、灯罩、手机壳，很受年轻人欢迎。男：有人担心，这样做会让传统艺术变得商业化，您怎么看？女：我觉得关键在于把握分寸。形式可以创新，但剪纸的基本技法和它背后的文化含义不能丢。手艺只有被人用起来，才能真正活下去。男：对想学剪纸的人，您有什么建议？女：别急于求成。先把基本功练扎实，剪好一条直线、一个圆，比一开始就剪复杂的图案重要得多。", [
    { q: "女的是怎么开始学剪纸的？", opts: ["跟奶奶学的", "在大学学的", "跟电视节目学的", "在工厂学的"], explain: "我小时候跟着奶奶学 (gēnzhe nǎinai xué) = sejak kecil belajar dari nenek. 窗花 (chuānghuā) = guntingan kertas hiasan jendela." },
    { q: "以前年轻人为什么不愿意学剪纸？", opts: ["费时间又赚不了钱", "剪纸太危险", "没有老师教", "家长不同意"], explain: "又费时间又赚不了钱 (yòu fèi shíjiān yòu zhuàn bu liǎo qián) = makan waktu dan tidak menghasilkan uang." },
    { q: "对于剪纸商业化，女的是什么看法？", opts: ["形式可以创新，但根本不能丢", "应该完全禁止", "商业化没有任何问题", "只应该卖给外国游客"], explain: "把握分寸 (bǎwò fēncun) = tahu batas. 形式可以创新 (bentuk boleh diperbarui), tetapi 基本技法 dan 文化含义 (makna budaya) 不能丢 = tidak boleh hilang." },
    { q: "女的给初学者什么建议？", opts: ["先打好基本功", "先剪复杂的图案", "多参加比赛", "多买工具"], explain: "别急于求成 (jíyú qiúchéng) = jangan ingin cepat berhasil; 先把基本功练扎实 (jīběngōng liàn zhāshi) = latih dasar-dasarnya sampai kokoh dulu." },
  ]),
  // Mahir: pandangan pakar dan sikap
  ...listen(L_TALK, 3, "女：刘教授，您研究拖延现象很多年了。很多人认为拖延就是懒，您同意吗？男：不完全同意。懒是不想做事，而拖延的人往往心里很想把事情做好，却迟迟不肯开始。从某种意义上说，拖延更多和情绪有关，比如害怕失败、担心做得不完美。女：那为什么有的人一到截止日期前就特别有效率呢？男：因为截止日期带来的压力暂时压过了焦虑，人不得不行动。但这种效率是有代价的，熬夜赶工不仅影响健康，质量也难以保证。女：对于想改掉拖延习惯的人，您有什么建议？男：一个简单的办法是降低开始的门槛，比如告诉自己“我只写五分钟”。一旦开始了，人往往会继续做下去。另外，不要因为偶尔拖延就全盘否定自己，过度自责反而会加重拖延。女：听起来，对待拖延也需要一点儿宽容。男：没错，改变习惯是一个循序渐进的过程，不可能一蹴而就。", [
    { q: "男的认为拖延和懒有什么不同？", opts: ["拖延的人其实很想把事做好", "拖延的人不想做任何事", "懒比拖延更难改", "两者没有区别"], explain: "懒是不想做事，而拖延的人往往心里很想把事情做好 = malas berarti tidak mau bekerja, sedangkan penunda (拖延 tuōyán) justru ingin hasilnya baik tetapi 迟迟不肯开始 (lama tidak mau mulai)." },
    { q: "根据访谈，截止日期前人们为什么效率高？", opts: ["压力暂时压过了焦虑", "那时候人最有创造力", "别人会来帮忙", "任务变简单了"], explain: "截止日期 (jiézhǐ rìqī) = tenggat. 压力暂时压过了焦虑 (yālì zànshí yāguòle jiāolǜ) = tekanan untuk sementara mengalahkan kecemasan." },
    { q: "男的提到“我只写五分钟”，是为了说明什么？", opts: ["降低开始的难度", "写作时间不宜太长", "五分钟足够完成任务", "要严格控制时间"], explain: "降低开始的门槛 (jiàngdī kāishǐ de ménkǎn) = menurunkan ambang untuk mulai; setelah mulai, 往往会继续做下去 (biasanya akan lanjut)." },
    { q: "男的对待拖延是什么态度？", opts: ["应该宽容，逐步改变", "必须严厉地批评自己", "拖延根本无法改变", "拖延对人有好处"], explain: "过度自责反而会加重拖延 = terlalu menyalahkan diri justru memperparah. 循序渐进 (xún xù jiàn jìn) = bertahap; 一蹴而就 (yí cù ér jiù) = selesai sekali jadi, yang menurutnya tidak mungkin." },
  ]),
  // Tambahan Dasar: wawancara relawan museum sains
  ...listen(L_TALK, 1, "男：今天我们的嘉宾是科技馆的志愿讲解员李阿姨。李阿姨，听说您退休以前是一名工程师？女：对，我在电力公司做了三十多年工程师。退休以后，在家待了几个月，总觉得闲得慌。正好科技馆招志愿者，我就报了名。男：您主要给什么人讲解呢？女：来参观的大多是中小学生。孩子们的问题特别多，比如“电是从哪儿来的”“为什么不能用湿手摸插座”。我觉得能用自己的专业知识回答他们的问题，特别有意义。男：做讲解员，您觉得最难的是什么？女：最难的是把复杂的道理讲得简单。我刚开始讲的时候，用了很多专业词语，孩子们听得一头雾水。后来我就多用生活中的例子，还自己做了一些小道具，孩子们一下子就听懂了。", [
    { q: "女的退休以前做什么工作？", opts: ["工程师", "中学老师", "科技馆馆长", "医生"], explain: "在电力公司做了三十多年工程师 (gōngchéngshī) = lebih dari tiga puluh tahun menjadi insinyur di perusahaan listrik." },
    { q: "女的为什么去科技馆当志愿者？", opts: ["退休后在家觉得太闲", "想多赚一些钱", "孩子在科技馆工作", "科技馆离家很近"], explain: "闲得慌 (xián de huāng) = merasa terlalu menganggur; 正好科技馆招志愿者 = kebetulan museum sains mencari relawan, jadi ia mendaftar." },
    { q: "女的觉得讲解时最难的是什么？", opts: ["把复杂的道理讲得简单", "回答不了孩子的问题", "每天要站很长时间", "做道具花钱太多"], explain: "最难的是把复杂的道理讲得简单 = paling sulit menjelaskan hal rumit dengan sederhana. 一头雾水 (yì tóu wùshuǐ) = bingung sama sekali; solusinya 生活中的例子 (contoh sehari-hari) dan 小道具 (alat peraga kecil)." },
  ]),
];

// ---------- 听力 第三部分: 短文理解 ----------

const listenText: Question[] = [
  // Dasar: cerita dan informasi langsung
  ...listen(L_TEXT, 1, "有个年轻人去拜访一位有名的画家，问他为什么自己画一幅画只要一天，卖掉它却要等一年。画家回答说，你试试倒过来，用一年的时间去画一幅画，也许一天就能卖掉了。年轻人听了，回去以后开始认真地练习基本功，每一幅画都反复修改。几年以后，他的画果然越来越受欢迎。", [
    { q: "年轻人遇到了什么问题？", opts: ["画卖得很慢", "画画的速度太慢", "找不到老师", "没钱买颜料"], explain: "画一幅画只要一天，卖掉它却要等一年 = melukis hanya sehari, tetapi menjualnya harus menunggu setahun." },
    { q: "画家的意思是什么？", opts: ["作品要用心才能受欢迎", "画画要越快越好", "画家不愿意教他", "画应该卖得便宜一些"], explain: "用一年的时间去画 = melukis dengan waktu setahun, artinya karya yang dikerjakan sungguh-sungguh lebih cepat laku. 果然 (guǒrán) = benar saja, lukisannya makin disukai." },
  ]),
  ...listen(L_TEXT, 1, "在老城区的一条小街上，有一家很特别的邮局。游客可以在这里给未来的自己写一封信。写好的信由邮局保管，到了寄信人指定的日期，再寄到他手上，最长的可以保存十年。很多人把这当作送给自己的一份礼物。一位游客说，十年后打开信，就像和过去的自己见了一面。", [
    { q: "这家邮局有什么特别的地方？", opts: ["能给未来的自己寄信", "只卖明信片", "二十四小时营业", "可以免费寄包裹"], explain: "给未来的自己写一封信 (gěi wèilái de zìjǐ xiě yì fēng xìn) = menulis surat untuk diri sendiri di masa depan; surat 由邮局保管 (bǎoguǎn, disimpan) sampai tanggal yang ditentukan." },
    { q: "信最长可以保存多久？", opts: ["十年", "一年", "五年", "二十年"], explain: "最长的可以保存十年 (zuì cháng de kěyǐ bǎocún shí nián) = paling lama bisa disimpan sepuluh tahun." },
  ]),
  // Menengah: alasan dan saran
  ...listen(L_TEXT, 2, "很多人认为，鼓励孩子的时候，夸他“你真聪明”最有效。可是有心理学研究发现，经常被夸聪明的孩子，反而更害怕失败，遇到难题时容易放弃，因为他们担心失败会证明自己不聪明。相反，那些因为努力而受到表扬的孩子，更愿意接受挑战。所以，表扬孩子的时候，与其夸他聪明，不如具体地夸他付出的努力和使用的方法。", [
    { q: "经常被夸聪明的孩子有什么特点？", opts: ["更害怕失败", "更愿意接受挑战", "成绩更好", "更喜欢学习"], explain: "反而更害怕失败 (fǎn'ér gèng hàipà shībài) = justru lebih takut gagal, karena khawatir kegagalan membuktikan dirinya tidak pintar. Yang 更愿意接受挑战 adalah anak yang dipuji usahanya." },
    { q: "说话人建议怎样表扬孩子？", opts: ["具体地表扬孩子的努力", "多夸孩子聪明", "尽量少表扬孩子", "只在考第一时表扬"], explain: "与其夸他聪明，不如具体地夸他付出的努力和使用的方法 = daripada memuji kepintarannya, lebih baik memuji secara konkret usaha (努力 nǔlì) dan caranya (方法 fāngfǎ)." },
  ]),
  ...listen(L_TEXT, 2, "在沙漠里种树，最难的是什么？是水。当地人想出了一个办法，在树苗旁边埋一个装满水的塑料瓶，瓶底扎几个小孔，水就会一点一点地渗进土里。这样，一瓶水能维持好几天，大大减少了浇水的次数。凭着这样的土办法，沙漠边缘逐渐出现了一片片树林。", [
    { q: "在沙漠里种树最大的困难是什么？", opts: ["缺水", "风太大", "没有树苗", "温度太低"], explain: "最难的是什么？是水。 = yang paling sulit adalah air, artinya kekurangan air (缺水 quē shuǐ)." },
    { q: "塑料瓶起什么作用？", opts: ["让水慢慢渗进土里", "保护树苗不被风吹倒", "收集雨水", "给树苗施肥"], explain: "瓶底扎几个小孔 = dasar botol dilubangi kecil, sehingga 水一点一点地渗进土里 (shèn jìn tǔ li) = air meresap sedikit demi sedikit ke tanah." },
  ]),
  // Mahir: sikap pembicara dan kesimpulan
  ...listen(L_TEXT, 3, "我们常常听到这样一种说法，细节决定成败。这话有一定道理，但也不能绝对化。一个人如果把所有精力都放在细节上，事事追求完美，反而可能抓不住重点，甚至因小失大。比如写一份报告，有人花了大半天时间调整字体和格式，真正重要的分析部分却草草了事。真正高明的做法是先分清主次，在关键的地方精益求精，在次要的地方适可而止。可见，重视细节的前提，是看清全局。", [
    { q: "说话人对“细节决定成败”是什么态度？", opts: ["有道理，但不能绝对化", "完全赞同", "完全反对", "不感兴趣"], explain: "有一定道理，但也不能绝对化 (bù néng juéduìhuà) = ada benarnya, tetapi tidak boleh dimutlakkan." },
    { q: "写报告的例子说明了什么？", opts: ["过分关注细节可能忽视重点", "格式比内容更重要", "写报告要花很长时间", "分析部分最容易写"], explain: "Waktu habis untuk huruf dan format, sedangkan analisis yang penting 草草了事 (cǎocǎo liǎoshì, dikerjakan asal selesai). Ini contoh 因小失大 (yīn xiǎo shī dà) = rugi besar karena hal kecil." },
    { q: "说话人认为高明的做法是什么？", opts: ["先分清主次", "每件事都追求完美", "完全不管细节", "请别人帮忙检查"], explain: "先分清主次 (xiān fēnqīng zhǔcì) = bedakan dulu yang utama dan sampingan; 精益求精 (jīng yì qiú jīng) di bagian penting, 适可而止 (shì kě ér zhǐ) = secukupnya di bagian lain." },
  ]),
  // Tambahan Dasar: informasi ilmiah populer
  ...listen(L_TEXT, 1, "每年秋天，很多候鸟都要飞到几千公里以外的南方过冬。它们是怎么找到方向的呢？科学家发现，候鸟会利用太阳和星星的位置来判断方向，有的还能感觉到地球的磁场。不过，第一次迁徙的小鸟经验不足，它们往往会跟着成年的鸟一起飞，在路上慢慢记住沿途的山川、河流。", [
    { q: "关于候鸟辨别方向，下面哪一项正确？", opts: ["可以利用太阳和星星的位置", "只能靠记住河流", "完全靠运气", "必须由人来带路"], explain: "利用太阳和星星的位置来判断方向 = memakai posisi matahari dan bintang untuk menentukan arah; sebagian juga merasakan 地球的磁场 (dìqiú de cíchǎng, medan magnet bumi)." },
    { q: "第一次迁徙的小鸟通常怎么做？", opts: ["跟着成年的鸟一起飞", "留在北方过冬", "自己选一条新路线", "等到第二年再飞"], explain: "经验不足 (jīngyàn bùzú) = kurang pengalaman, maka 跟着成年的鸟一起飞 (terbang bersama burung dewasa) sambil mengingat 山川、河流 (gunung dan sungai) di sepanjang jalan." },
  ]),
  // Tambahan Mahir: argumen dengan pola 与其…不如…
  ...listen(L_TEXT, 3, "如今，“走出舒适区”几乎成了一句口号，似乎只有不断挑战自己，人生才有意义。可是，一味地逼自己去做力不能及的事，结果往往是焦虑和挫败。心理学家把人的状态分为三个区域：舒适区、学习区和恐慌区。舒适区让人放松，也让人恢复精力；恐慌区里的任务远远超出能力，人只会手足无措；而真正促使人成长的，是介于两者之间的学习区，也就是那些需要“跳一跳才够得着”的任务。所以，与其盲目地冲出舒适区，不如有意识地一点点扩大它。", [
    { q: "说话人对“走出舒适区”这个口号是什么看法？", opts: ["不应盲目跟从，而要逐步扩大舒适区", "完全赞同，越早走出越好", "人应该永远留在舒适区", "这个口号和成长无关"], explain: "与其盲目地冲出舒适区，不如有意识地一点点扩大它 = daripada asal keluar dari zona nyaman, lebih baik memperluasnya sedikit demi sedikit. Memaksa diri secara 一味 (yíwèi, melulu) justru membawa 焦虑和挫败 (cemas dan frustrasi)." },
    { q: "根据录音，“学习区”指的是什么？", opts: ["稍微超出现有能力的任务", "让人完全放松的状态", "远远超出能力的任务", "已经非常熟悉的工作"], explain: "学习区 berada 介于两者之间 (di antara keduanya), yaitu tugas yang 跳一跳才够得着 (harus melompat sedikit baru tergapai), artinya sedikit di atas kemampuan sekarang. Tugas yang 远远超出能力 termasuk 恐慌区 (zona panik)." },
  ]),
];

// ---------- 阅读 第一部分: 找出病句 ----------

const SICK = "请选出有语病的一项：";

/** Opsi pertama adalah kalimat yang salah. */
const sick = (level: Lv, opts: string[], explain: string): Question => mc({ task: R_SICK, level, prompt: SICK, opts, explain });

const readSick: Question[] = [
  // Dasar: kesalahan yang jelas
  sick(1, ["参加这次讲座的大约有两百人左右。", "他把客厅收拾得干干净净，等着客人上门。", "这个突如其来的消息让大家都愣住了。", "公司今年的业绩有了明显的提高。"], "Pengulangan makna (重复): 大约 (dàyuē) dan 左右 (zuǒyòu) sama-sama berarti \"kira-kira\". Pakai salah satu: 大约有两百人 atau 有两百人左右."),
  sick(1, ["他穿着一件灰色的风衣和一顶黑色的帽子。", "这家餐厅的菜价格公道，味道也不错。", "经过反复试验，他们终于找到了问题的原因。", "她从小就对绘画有着浓厚的兴趣。"], "Kolokasi salah (搭配不当): 穿 (chuān) cocok untuk 风衣 (mantel), tetapi topi memakai 戴 (dài). Benar: 他穿着一件灰色的风衣，戴着一顶黑色的帽子。"),
  sick(1, ["妈妈做的菜不仅味道好看，而且营养丰富。", "这座古镇保存得相当完好，吸引了大批游客。", "他做事一向认真，从来不马虎。", "这位老教授学识渊博，讲课深入浅出。"], "Kolokasi salah: 味道 (wèidao, rasa) tidak bisa 好看 (enak dilihat). Benar: 不仅好看，而且好吃 atau 不仅味道好，而且营养丰富. 深入浅出 (shēn rù qiǎn chū) = mendalam tetapi mudah dipahami."),
  sick(1, ["因为天气不好，但是比赛还是按原计划进行了。", "这本书语言朴实，却让人读后久久不能平静。", "他的发言赢得了全场热烈的掌声。", "随着年龄的增长，他对人生有了更深的理解。"], "Pasangan kata hubung salah: 因为 (yīnwèi) berpasangan dengan 所以, bukan 但是. Untuk pertentangan pakai 虽然/尽管…但是/还是: 尽管天气不好，比赛还是按原计划进行了。"),
  // Menengah: letak kata, objek hilang, pasangan kata hubung, bilangan
  sick(2, ["他把作业没有写完就出去玩了。", "这次失败并没有让他灰心，反而让他更加努力。", "这项研究的成果引起了国内外专家的关注。", "我们应该尊重每一个人的选择。"], "Urutan kata (语序不当): kata negasi seperti 没有 (méiyǒu) diletakkan sebelum 把, bukan di antara objek 把 dan kata kerja. Benar: 他没有把作业写完就出去玩了。"),
  sick(2, ["他在会上提出的建议，立刻引起了公司领导。", "为了保护视力，他每看一个小时书就休息一会儿。", "这位老人虽然年过七十，却依然精神饱满。", "面对突发情况，他沉着冷静，处理得井井有条。"], "Objek tidak lengkap (成分残缺): 引起 (yǐnqǐ) butuh objek seperti 重视/注意, bukan orang. Benar: 引起了公司领导的重视。 井井有条 (jǐngjǐng yǒu tiáo) = rapi dan teratur."),
  sick(2, ["只要坚持锻炼，身体才会越来越健康。", "这部纪录片真实地记录了普通人的日常生活。", "他对这座城市的每一条街道都了如指掌。", "无论遇到什么困难，她都没有放弃过。"], "Pasangan kata hubung salah: 只要 (zhǐyào) berpasangan dengan 就, sedangkan 才 berpasangan dengan 只有 (zhǐyǒu). Benar: 只要坚持锻炼，身体就会… atau 只有坚持锻炼，身体才会…. 了如指掌 (liǎo rú zhǐ zhǎng) = hafal betul."),
  sick(2, ["由于采用了新技术，工厂的用电量减少了一倍。", "这家公司的产品深受消费者的信赖。", "他毕业后回到家乡，当了一名乡村教师。", "大家围坐在一起，有说有笑，十分热闹。"], "Bilangan tidak logis: dalam bahasa Mandarin baku, 倍 (bèi) dipakai untuk kenaikan; untuk penurunan pakai 减少了一半 atau 减少了百分之五十. 减少了一倍 berarti berkurang 100% dan tidak masuk akal di sini."),
  // Mahir: struktur campur, logika, subjek-predikat, letak kata hubung
  sick(3, ["他之所以成绩优秀，是因为他平时刻苦努力的结果。", "这项政策的实施，为中小企业创造了更好的发展环境。", "一谈起童年的往事，老人就露出了幸福的笑容。", "这位科学家几十年如一日，默默地坚守在实验室里。"], "Struktur campur (句式杂糅): 之所以…是因为… tercampur dengan …是…的结果. Pilih satu: 之所以成绩优秀，是因为他平时刻苦努力 atau 他成绩优秀，是他平时刻苦努力的结果. 几十年如一日 = tekun tanpa berubah selama puluhan tahun."),
  sick(3, ["他工作认真负责，对学生关怀备至，谁也不能否认他不是一位好老师。", "这次展览展出了上百件珍贵文物，令人大开眼界。", "她提出的方案既节约成本，又切实可行。", "一个人能否成功，在很大程度上取决于他是否肯努力。"], "Negasi berlebihan (否定不当): 不能否认 (tidak bisa menyangkal) + 不是 berarti \"memang bukan guru yang baik\", berlawanan dengan konteks pujian. Benar: 谁也不能否认他是一位好老师。 Kalimat 能否…取决于是否… benar karena kedua sisinya sama-sama dua kemungkinan."),
  sick(3, ["我的同屋来自南方，他的家乡是浙江杭州人。", "这位作家的作品题材广泛，深受读者喜爱。", "面对激烈的市场竞争，公司及时调整了经营策略。", "经过几代人的努力，这片荒山终于变成了茂密的森林。"], "Subjek dan objek tidak cocok (主宾搭配不当): 家乡 (kampung halaman) tidak bisa 是…人 (adalah orang …). Benar: 他的家乡是浙江杭州 atau 他是浙江杭州人。"),
  sick(3, ["不但他会说英语，而且会说法语和德语。", "这家博物馆不但收藏丰富，而且讲解十分专业。", "他说的话虽然不多，却句句切中要害。", "在这次比赛中，主队以三比一战胜了客队。"], "Letak kata hubung: bila kedua klausa bersubjek sama (他), 不但 (búdàn) umumnya diletakkan setelah subjek: 他不但会说英语，而且会说法语和德语。 Bila subjeknya berbeda, 不但 ditaruh sebelum subjek. Bandingkan kalimat museum yang benar."),
  // Tambahan: satu soal per tingkat
  sick(1, ["经过一年的努力，他的汉语水平有了很大的改进。", "这条小河清澈见底，连水里游动的小鱼都看得清清楚楚。", "她一边听音乐，一边把房间收拾得整整齐齐。", "这家工厂今年的产量比去年增加了两成。"], "Kolokasi salah: 水平 (shuǐpíng, kemampuan) berpasangan dengan 提高 (tígāo); 改进 (gǎijìn) dipakai untuk 方法、工作、技术. Benar: 他的汉语水平有了很大的提高。 两成 (liǎng chéng) = dua puluh persen."),
  sick(2, ["通过这次社会实践活动，使我们认识到了团队合作的重要性。", "他虽然年纪不大，却已经是公司的技术骨干了。", "这场雨来得正是时候，大大缓解了当地的旱情。", "对于他的提议，大家都表示赞成。"], "Subjek hilang (成分残缺): adanya 通过… dan 使… sekaligus membuat kalimat tak bersubjek. Hapus salah satu: 这次社会实践活动使我们认识到… atau 通过这次社会实践活动，我们认识到…. 骨干 (gǔgàn) = tenaga inti."),
  sick(3, ["能否保持良好的心态，是在考试中取得好成绩的重要保证。", "这部小说情节曲折，人物形象鲜明，一出版就成了畅销书。", "尽管困难重重，研究团队仍然如期完成了任务。", "他提出的改革方案，得到了大多数员工的支持。"], "Dua sisi lawan satu sisi (两面对一面): 能否 (bisa atau tidak) memuat dua kemungkinan, sedangkan 重要保证 hanya cocok untuk satu sisi. Benar: 保持良好的心态，是在考试中取得好成绩的重要保证。 Bandingkan 能否…取决于是否… yang benar karena kedua sisinya sama-sama dua kemungkinan."),
];

// ---------- 阅读 第二部分: 选词填空 ----------

const GAP = "Pilih kata yang paling tepat untuk setiap rumpang.";

const readWord: Question[] = [
  // Dasar: kosakata dan kolokasi yang jelas
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "中国人喝茶十分[0]，不同的茶要用不同温度的水来泡。比如泡绿茶，水温太高会把茶叶烫熟，[1]影响口感。另外，喝茶也要[2]时间，空腹喝浓茶容易让人感到不舒服。",
    gaps: [
      ["讲究", "讲述", "研究", "追究"],
      ["从而", "然而", "况且", "何况"],
      ["注意", "注视", "注册", "注释"],
    ],
    explain: "讲究 (jiǎngjiu) = cermat/menaruh perhatian pada detail; 讲述 = menceritakan. 从而 (cóng'ér) = sehingga, menyambung sebab-akibat; 然而 = namun, tidak cocok. 注意时间 (zhùyì shíjiān) = memperhatikan waktu; 注视 = menatap.",
  }),
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "小区里新开了一家“共享工具屋”。居民需要用电钻、梯子等工具时，不必[0]去买，只要扫码就可以免费借用，用完后按时[1]就行。这个做法既[2]了居民的经济负担，又减少了资源浪费，受到了大家的一致[3]。",
    gaps: [
      ["专门", "专心", "专业", "专利"],
      ["归还", "还原", "返回", "回复"],
      ["减轻", "减弱", "降落", "缩短"],
      ["好评", "好奇", "好转", "好客"],
    ],
    explain: "专门去买 (zhuānmén qù mǎi) = sengaja pergi membeli. 归还 (guīhuán) = mengembalikan barang pinjaman; 返回 = kembali (orangnya). 减轻负担 (jiǎnqīng fùdān) = meringankan beban. 一致好评 (yízhì hǎopíng) = pujian dari semua orang.",
  }),
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "人们常说“笑一笑，十年少”。笑不仅能让人心情[0]，还能拉近人与人之间的[1]。在陌生的环境里，一个[2]的微笑往往能让对方放下戒备，觉得你容易[3]。",
    gaps: [
      ["舒畅", "流畅", "通畅", "顺畅"],
      ["距离", "范围", "界限", "跨度"],
      ["真诚", "真相", "真理", "认真"],
      ["相处", "相似", "相应", "相对"],
    ],
    explain: "心情舒畅 (xīnqíng shūchàng) = hati lega; 流畅/通畅/顺畅 dipakai untuk aliran, jalan, atau bahasa. 拉近距离 (lājìn jùlí) = mendekatkan jarak. 真诚的微笑 (zhēnchéng) = senyum tulus; 真相 = fakta sebenarnya (kata benda). 容易相处 (róngyì xiāngchǔ) = mudah bergaul.",
  }),
  // Menengah: kata mirip dan kolokasi
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "在一些大城市，“城市农场”正[0]兴起。人们利用屋顶、阳台等[1]的空间种植蔬菜，不但能吃上新鲜的菜，还能体验劳动的乐趣。有专家指出，城市农场的意义不仅在于生产食物，更在于[2]了城市居民与自然之间的联系。当然，要想让城市农场长期[3]下去，还需要解决用水、管理等一系列问题。",
    gaps: [
      ["悄然", "依然", "毅然", "坦然"],
      ["闲置", "放置", "空虚", "空洞"],
      ["重建", "重复", "重叠", "重申"],
      ["维持", "维修", "保管", "保养"],
    ],
    explain: "悄然兴起 (qiǎorán xīngqǐ) = muncul diam-diam; 毅然 = dengan tegas (untuk keputusan). 闲置的空间 (xiánzhì) = ruang yang menganggur; 空虚 = hampa (perasaan). 重建联系 (chóngjiàn liánxì) = membangun kembali hubungan. 维持下去 (wéichí xiàqu) = bertahan terus; 维修/保养 = memperbaiki/merawat mesin.",
  }),
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "有个年轻人总觉得自己怀才不遇，便去请教一位老人。老人从地上捡起一粒沙子，随手扔进沙堆里，问他能不能找出来。年轻人摇了摇头。老人又把一颗珍珠扔进沙堆，年轻人很快就找到了。老人说：“如果你只是一粒沙子，就不要[0]别人一眼就看到你；只有让自己成为一颗珍珠，才能[1]。”年轻人听了，[2]。",
    gaps: [
      ["指望", "指示", "指导", "指点"],
      ["脱颖而出", "半途而废", "不知不觉", "无动于衷"],
      ["恍然大悟", "得意洋洋", "迫不及待", "不可思议"],
    ],
    explain: "怀才不遇 (huái cái bú yù) = berbakat tetapi tak dihargai. 指望 (zhǐwang) = mengharapkan; 指示/指导 = memberi perintah/bimbingan. 脱颖而出 (tuō yǐng ér chū) = menonjol di antara yang lain. 恍然大悟 (huǎngrán dàwù) = tiba-tiba paham; 得意洋洋 = bangga diri, tidak cocok setelah dinasihati.",
  }),
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "睡眠[0]对健康的影响，往往比人们想象的更大。研究表明，长期睡眠不足的人，注意力和记忆力都可能明显[1]，情绪也更容易[2]。因此，与其熬夜工作，[3]早点儿休息，第二天的效率反而更高。",
    gaps: [
      ["质量", "性质", "素质", "体质"],
      ["下降", "下载", "降落", "落后"],
      ["波动", "活动", "流动", "转动"],
      ["不如", "不比", "不及", "不然"],
    ],
    explain: "睡眠质量 (shuìmián zhìliàng) = kualitas tidur; 素质 = kualitas diri seseorang, 体质 = kondisi fisik. 注意力下降 (xiàjiàng) = konsentrasi menurun; 降落 dipakai untuk pesawat. 情绪波动 (qíngxù bōdòng) = suasana hati naik-turun. 与其…不如 (yǔqí… bùrú) = daripada … lebih baik.",
  }),
  // Mahir: 成语 dan kata hubung formal
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "“慢”不一定是坏事。有的人做事[0]，表面上看效率很高，却常常因为考虑不周而返工，结果[1]。相反，有的人在动手之前花时间[2]规划，看似慢了一步，却能少走弯路。俗话说“磨刀不误砍柴工”，说的正是这个[3]。当然，慢也要有[4]，一味拖延和深思熟虑是两回事。",
    gaps: [
      ["急于求成", "按部就班", "从容不迫", "小心翼翼"],
      ["得不偿失", "一举两得", "恰到好处", "名副其实"],
      ["周密", "秘密", "密切", "紧密"],
      ["道理", "道德", "理由", "伦理"],
      ["分寸", "尺寸", "分量", "分数"],
    ],
    explain: "急于求成 (jíyú qiúchéng) = ingin cepat berhasil, cocok dengan 考虑不周 (kurang matang); 按部就班/从容不迫 justru tertib dan tenang. 得不偿失 (dé bù cháng shī) = untungnya tak sebanding ruginya. 周密规划 (zhōumì guīhuà) = perencanaan cermat; 密切 untuk hubungan. 说的正是这个道理 = itulah maksudnya. 有分寸 (yǒu fēncun) = tahu batas.",
  }),
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "人们获取知识的[0]越来越多，但真正能静下心来读完一本书的人似乎越来越少。不少人习惯了[1]地浏览短文章、短视频，久而久之，[2]思考的能力便逐渐[3]。读书的价值，恰恰在于它迫使我们放慢节奏，跟随作者的思路一步步深入。",
    gaps: [
      ["渠道", "频道", "轨道", "跑道"],
      ["走马观花", "全神贯注", "专心致志", "聚精会神"],
      ["独立", "孤立", "独特", "孤单"],
      ["退化", "进化", "开化", "分化"],
    ],
    explain: "获取知识的渠道 (qúdào) = saluran memperoleh pengetahuan; 频道 = kanal TV. 走马观花 (zǒu mǎ guān huā) = melihat sekilas tanpa mendalam; tiga pilihan lain berarti sangat fokus, bertentangan dengan 浏览 (membaca sekilas). 独立思考 (dúlì sīkǎo) = berpikir mandiri. 能力退化 (tuìhuà) = kemampuan merosot; 进化 = berevolusi maju.",
  }),
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "中医讲究“治未病”，[0]在疾病发生之前就采取措施加以预防。这一理念与现代医学所[1]的“预防为主”的思想不谋而合。[2]，许多人往往等到身体出现明显的不适才去看医生，[3]错过了最佳的治疗时机。专家提醒，定期体检、合理饮食、适量运动，看似[4]，却是守护健康的有效方法。",
    gaps: [
      ["即", "则", "乃至", "以致"],
      ["倡导", "引导", "领导", "督促"],
      ["然而", "因而", "从而", "进而"],
      ["以致", "以便", "以免", "为了"],
      ["微不足道", "举足轻重", "千方百计", "精益求精"],
    ],
    explain: "即 (jí) = yaitu, menjelaskan istilah 治未病. 所倡导的思想 (suǒ chàngdǎo) = gagasan yang dianjurkan. 然而 (rán'ér) = namun, kontras antara gagasan dan kenyataan. 以致 (yǐzhì) = sehingga (akibat buruk); 以便/以免 menyatakan tujuan. 看似微不足道 (wēi bù zú dào) = tampak sepele, dikontraskan dengan 却是有效方法.",
  }),
  // Tambahan Dasar
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "近年来，夜跑在年轻人中越来越[0]。下班以后，约上几个朋友沿着河边跑上几公里，既能锻炼身体，又能[1]一天积累的压力。不过，专家提醒，夜跑时最好穿颜色[2]的衣服，并选择灯光充足的路线，[3]发生意外。",
    gaps: [
      ["流行", "流传", "流动", "流利"],
      ["释放", "解放", "开放", "播放"],
      ["鲜艳", "新鲜", "鲜美", "灿烂"],
      ["以免", "以便", "以致", "以为"],
    ],
    explain: "越来越流行 (liúxíng) = makin populer; 流传 = tersebar turun-temurun (cerita, lagu). 释放压力 (shìfàng yālì) = melepaskan stres; 解放 = membebaskan (bangsa, tenaga kerja). 颜色鲜艳 (xiānyàn) = warna mencolok sehingga mudah terlihat; 新鲜/鲜美 untuk makanan, 灿烂 untuk sinar atau senyum. 以免 (yǐmiǎn) = agar tidak; 以便 = agar (tujuan yang diinginkan), 以致 = sehingga (akibat).",
  }),
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "在餐厅吃饭时，不少人习惯点一大桌菜，结果常常吃不完，造成了很大的[0]。为此，许多餐厅[1]推出了“小份菜”，顾客花同样的钱，可以多尝几种口味。服务员也会[2]顾客适量点餐，吃不完的还可以打包带走。这种做法既[3]了顾客，又节约了粮食。",
    gaps: [
      ["浪费", "消费", "费用", "经费"],
      ["纷纷", "偏偏", "白白", "时时"],
      ["提醒", "提高", "提前", "提供"],
      ["方便", "方法", "顺便", "随便"],
    ],
    explain: "造成浪费 (zàochéng làngfèi) = menimbulkan pemborosan; 消费 = konsumsi, 经费 = dana. 纷纷 (fēnfēn) = beramai-ramai, cocok untuk banyak pihak (许多餐厅); 偏偏 = justru (berlawanan harapan), 白白 = sia-sia. 提醒顾客 (tíxǐng) = mengingatkan tamu; 提供 butuh objek barang atau layanan. 方便了顾客 = memudahkan tamu; 顺便/随便 adalah keterangan, bukan kata kerja.",
  }),
  // Tambahan Menengah
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "随着网络技术的发展，网上问诊已经成为不少人看病的新[0]。患者足不出户，就能向医生[1]病情，得到用药建议。对于住在偏远地区的人来说，这无疑[2]了看病难的问题。不过，医生也提醒，网上问诊无法完全[3]面对面的检查，病情严重时仍应及时到医院就诊。",
    gaps: [
      ["选择", "挑选", "选举", "选拔"],
      ["描述", "描写", "评价", "报道"],
      ["缓解", "缓和", "解散", "调解"],
      ["代替", "交替", "接替", "更换"],
    ],
    explain: "新选择 (xuǎnzé) = pilihan baru; 挑选 adalah kata kerja memilih-milih, 选举 = pemilihan umum. 描述病情 (miáoshù bìngqíng) = menggambarkan keluhan; 描写 untuk karya sastra, 报道 untuk berita. 缓解问题 (huǎnjiě) = meringankan masalah; 缓和 dipakai untuk suasana atau hubungan. 代替 (dàitì) = menggantikan; 交替 = bergantian, 接替 = mengambil alih tugas orang lain.",
  }),
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "一些社区推出了“时间银行”：志愿者为老人提供陪伴、买菜等服务，服务时间会被[0]下来，等到自己将来需要帮助时，就可以用这些时间换取别人的服务。这种做法大大[1]了志愿者的积极性，也让邻里之间的关系更加[2]。[3]，这一模式要想长期运行，还需要可靠的管理制度，确保存进去的时间将来真的能“取”出来。",
    gaps: [
      ["记录", "纪律", "纪念", "记忆"],
      ["调动", "调整", "移动", "变动"],
      ["融洽", "恰当", "合适", "适当"],
      ["不过", "况且", "何况", "甚至"],
    ],
    explain: "记录下来 (jìlù xiàlai) = dicatat; 纪律 = disiplin, 纪念 = memperingati. 调动积极性 (diàodòng jījíxìng) = membangkitkan semangat; 调整 = menyesuaikan. 关系融洽 (róngqià) = hubungan harmonis; 恰当/合适 = tepat atau cocok, bukan untuk hubungan. 不过 (búguò) = namun, mengantar catatan atau syarat; 况且/何况 menambah alasan yang searah.",
  }),
  // Tambahan Mahir
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "有些企业一看到某种产品热销，就[0]地跟风生产，结果市场很快饱和，大量产品积压。相反，那些真正有远见的企业往往[1]，在别人还没注意到的领域提前布局。可见，在激烈的竞争中，[2]只能获得一时的利益，唯有持续创新，才能立于[3]之地。",
    gaps: [
      ["盲目", "醒目", "瞩目", "注目"],
      ["独具慧眼", "视而不见", "熟视无睹", "目瞪口呆"],
      ["随波逐流", "精益求精", "别出心裁", "独树一帜"],
      ["不败", "不朽", "不安", "不凡"],
    ],
    explain: "盲目 (mángmù) = membabi buta, cocok dengan 跟风 (ikut-ikutan); 醒目/瞩目 = mencolok atau menarik perhatian. 独具慧眼 (dú jù huì yǎn) = punya pandangan tajam, sejalan dengan 有远见 (berwawasan jauh). 随波逐流 (suí bō zhú liú) = ikut arus, merangkum perilaku 跟风; tiga pilihan lain justru bermakna inovatif. 立于不败之地 (lì yú bú bài zhī dì) = berdiri tak terkalahkan, ungkapan tetap.",
  }),
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "老城区改造[0]涉及居民的切身利益，又关系到城市历史风貌的保护，[1]须慎之又慎。过去，一些地方大拆大建，[2]不少有价值的老建筑毁于一旦。如今，越来越多的城市开始采取“微改造”的方式，在保留原有街巷格局的[3]，逐步改善居民的居住条件。",
    gaps: [
      ["既", "即", "则", "乃"],
      ["故", "然", "却", "虽"],
      ["致使", "促使", "迫使", "驱使"],
      ["同时", "时刻", "时代", "期限"],
    ],
    explain: "既…又… (jì… yòu…) = baik … maupun …; 即 = yaitu. 故 (gù) = karena itu, gaya tulis; 然/却 menyatakan pertentangan, 虽 = meskipun. 致使 (zhìshǐ) = mengakibatkan (hasil buruk); 促使 untuk dorongan positif, 迫使/驱使 butuh pelaku yang dipaksa bertindak. 在…的同时 (tóngshí) = sambil sekaligus. 毁于一旦 (huǐ yú yídàn) = hancur dalam sekejap.",
  }),
];

// ---------- 阅读 第三部分: 选句填空 (lima rumpang, lima kalimat A–E) ----------

const SENT = (n: number) => `第（${n}）空最适合填入哪一句？`;

/** Opsi tetap berurutan A–E untuk satu bacaan; `answer` adalah indeks kalimat yang benar. */
const fill = (level: Lv, passage: string, options: string[], n: number, answer: number, explain: string): Question => ({ type: "mc", task: R_SENT, level, passage, prompt: SENT(n), options, answer, explain });

const COOK =
  "小时候，我对做饭一点儿兴趣也没有。（1）______。直到上了大学，一个人在外地生活，我才发现自己连一碗面都煮不好。\n\n第一次下厨，我照着手机上的视频一步一步地做，（2）______。我尝了一口，咸得差点儿吐出来。原来视频里说的是“一小勺盐”，我却放了一大勺。\n\n后来，我每个周末都会做一两个菜。（3）______，但我从中找到了乐趣。慢慢地，我知道了什么菜要大火炒，什么菜要小火炖。\n\n有一年春节，我回家给全家人做了一桌菜。（4）______，连平时很挑剔的爷爷都说好吃。那一刻我明白了，（5）______。";
const COOK_S = ["虽然失败的次数不比成功少", "每次放学回家，饭菜早就摆在桌子上了", "结果还是把菜做砸了", "看着大家吃得津津有味，我心里特别满足", "做饭不仅是一种生活技能，也是表达爱的方式"];

const REUSE =
  "在我们小区，有一个特别的“旧物改造小组”。（1）______。比如，旧牛仔裤可以做成结实的购物袋，喝完的玻璃瓶可以变成漂亮的花瓶。\n\n小组的发起人是一位退休的美术老师。她发现，很多居民搬家或者换季时，会扔掉大量还能用的东西。（2）______，于是她在社区的公告栏上贴了一张通知，邀请大家每周六上午一起动手改造旧物。\n\n刚开始，只来了三四个人。（3）______。可是慢慢地，大家看到一件件旧物变成了又实用又好看的东西，参加的人越来越多。现在，小组已经有了三十多名成员，（4）______。\n\n在这位老师看来，旧物改造的意义不只在于节约。（5）______，这比改造出来的东西本身更珍贵。";
const REUSE_S = ["她觉得这样太可惜了", "不少人觉得这不过是浪费时间", "小组成员把居民不要的旧东西改造成新的生活用品", "邻居们在一起动手、聊天，彼此之间变得越来越熟悉", "他们的作品还在社区的展览上展出过"];

const FORGET =
  "提起遗忘，大多数人都会把它看作记忆的敌人。（1）______。然而，不少研究者开始重新审视遗忘的作用。\n\n设想一下，如果一个人能记住生活中的每一个细节，（2）______。事实上，大脑每天接收的信息多得惊人，倘若不加筛选地全部保存，真正重要的内容反而会被淹没。从这个意义上说，遗忘就像一位勤劳的园丁，（3）______。\n\n遗忘对情绪同样有益。痛苦的经历如果始终清晰如初，人就很难走出阴影。（4）______，人们才得以放下过去，重新出发。\n\n当然，这并不意味着我们可以对重要的事情掉以轻心。（5）______，这才是记忆与遗忘之间应有的平衡。";
const FORGET_S = ["正是因为时间让这些记忆逐渐模糊", "考试前背的单词转眼就忘，见过的人一时想不起名字，这些都让人懊恼不已", "把该记住的牢牢记住，把无关紧要的轻轻放下", "他的生活恐怕非但不会更方便，反而会被无数琐碎的记忆压得喘不过气来", "不断修剪多余的枝叶，好让有用的部分茁壮成长"];

const readSent: Question[] = [
  // Dasar: cerita pribadi, petunjuk kata hubung yang jelas
  fill(1, COOK, COOK_S, 1, 1, "Kalimat sebelumnya: dulu tidak tertarik memasak. Kalimat B menjelaskan alasannya: tiap pulang sekolah makanan 早就摆在桌子上了 (sudah tersaji di meja)."),
  fill(1, COOK, COOK_S, 2, 2, "照着视频一步一步地做，结果还是把菜做砸了 (zuò zá le, gagal total). Kalimat berikutnya (keasinan) adalah buktinya."),
  fill(1, COOK, COOK_S, 3, 0, "Bagian ini diikuti 但 (dàn), jadi butuh klausa konsesif dengan 虽然 (suīrán): meski sering gagal, tetap menemukan kesenangan."),
  fill(1, COOK, COOK_S, 4, 3, "看着大家吃得津津有味 (jīnjīn yǒu wèi) = melihat semua makan dengan lahap; disusul 连…都说好吃 (bahkan kakek yang pemilih pun bilang enak)."),
  fill(1, COOK, COOK_S, 5, 4, "那一刻我明白了 (pada saat itu aku sadar) butuh sebuah kesimpulan: memasak bukan hanya keterampilan hidup, tetapi juga 表达爱的方式 (cara menyatakan kasih)."),
  // Menengah: hubungan antarparagraf
  fill(2, REUSE, REUSE_S, 1, 2, "Kalimat C menjelaskan apa itu 旧物改造小组 (kelompok daur ulang barang bekas); kalimat sesudahnya dibuka 比如 (misalnya) dengan contoh barang yang diubah."),
  fill(2, REUSE, REUSE_S, 2, 0, "Melihat warga membuang barang yang masih bisa dipakai, ia merasa 太可惜了 (sayang sekali), 于是 (karena itu) memasang pengumuman."),
  fill(2, REUSE, REUSE_S, 3, 1, "Awalnya hanya tiga-empat orang karena banyak yang menganggapnya 浪费时间 (buang waktu); lalu 可是慢慢地 menandai perubahan."),
  fill(2, REUSE, REUSE_S, 4, 4, "Setelah menyebut jumlah anggota, kalimat E menambah pencapaian dengan 还 (juga): karyanya pernah dipamerkan."),
  fill(2, REUSE, REUSE_S, 5, 3, "Makna 不只在于节约 (bukan hanya soal hemat) dilanjutkan dengan manfaat lain: tetangga 彼此熟悉 (saling akrab), yang 比…更珍贵 (lebih berharga)."),
  // Mahir: teks argumentatif, kata hubung formal
  fill(3, FORGET, FORGET_S, 1, 1, "Kalimat B memberi contoh mengapa lupa dianggap 敌人 (musuh): kata hafalan cepat hilang, nama orang tak teringat. Lalu 然而 (namun) membalik pandangan itu."),
  fill(3, FORGET, FORGET_S, 2, 3, "如果… diikuti akibat dengan 恐怕 (kǒngpà, jangan-jangan): bukan lebih praktis, 反而 (malah) tertimbun ingatan remeh. Pola 非但不…反而 = bukan saja tidak … malah."),
  fill(3, FORGET, FORGET_S, 3, 4, "Perumpamaan 园丁 (yuándīng, tukang kebun) dilanjutkan dengan 修剪多余的枝叶 (memangkas cabang berlebih) agar bagian yang berguna 茁壮成长 (tumbuh subur)."),
  fill(3, FORGET, FORGET_S, 4, 0, "Pola 正是因为…才… (justru karena … barulah …): karena waktu mengaburkan kenangan pahit, orang 才得以放下过去 (barulah bisa melepas masa lalu)."),
  fill(3, FORGET, FORGET_S, 5, 2, "Setelah 并不意味着…掉以轻心 (bukan berarti boleh lengah), kalimat C menjelaskan keseimbangan: ingat yang penting, lepaskan yang 无关紧要 (tidak penting). 这才是…平衡 merangkumnya."),
];

// ---------- 阅读 第四部分: 阅读理解 (satu teks panjang, empat pertanyaan) ----------

const WATCH =
  "老街拐角处有一家不起眼的钟表店。店主周师傅六十多岁，修了四十多年的表。店门口没有招牌，墙上却挂满了各式各样的旧钟，每一只都走得分秒不差。\n\n来找周师傅的，大多是拿着老手表的顾客。有的表是父亲留下的，有的是结婚时的纪念。这些表在别的店里常常被认为“没有修的价值”，周师傅却总是耐心地拆开，一个零件一个零件地检查。遇到买不到的零件，他就自己动手做。有时候修一块表要花上一个多月，收的钱却不多。\n\n有人劝他提高价格，他摇摇头说：“很多人拿来的不是一块表，而是一段回忆。我修好的，是他们心里的那份牵挂。”\n\n几年前，周师傅收了一个年轻徒弟。徒弟一开始坐不住，总想学些快的方法。周师傅不急不躁，让他先从擦零件做起，一擦就是三个月。后来，徒弟已经能独立修理大部分手表了。他说，师傅教给他的不只是手艺，更是一种对待工作的态度。";

const SUNK =
  "你有没有过这样的经历：买了一张电影票，看了半个小时就发现电影很无聊，可是想到票已经买了，还是硬着头皮看完了。经济学家把这种已经付出、无法收回的代价称为“沉没成本”。\n\n按照理性的思路，做决定时应该只考虑将来的得失，已经花掉的钱和时间不应该影响判断。因为无论你看不看完，票钱都已经回不来了；继续看下去，只会再搭上一个多小时。然而，大多数人很难做到这一点。我们总觉得，半途而废就等于承认之前的投入白费了，这种感觉让人难以接受。\n\n沉没成本不仅影响看电影这样的小事，也会影响重大的决定。一家公司在一个项目上投入了大量资金，明知前景不妙，却因为“已经投入了这么多”而不肯放手，结果越陷越深。在感情和学业上，类似的情况也屡见不鲜。\n\n当然，坚持本身并没有错。关键在于，我们坚持的理由应该是“它值得”，而不是“我已经付出了太多”。学会及时止损，有时比一味坚持更需要勇气。";

const BORED =
  "在随时随地都能拿起手机的生活里，“无聊”似乎正在消失。排队时刷几条短视频，等车时看几篇新闻，哪怕只有一两分钟的空闲，我们也会本能地把它填满。表面上看，这让生活变得更加充实；可是一些心理学家担心，当我们彻底告别无聊，或许也失去了某些宝贵的东西。\n\n有研究认为，适度的无聊能够激发创造力。当外界没有新鲜的刺激时，大脑并不会真正“停工”，而是转向内部，开始自由地联想、回顾和规划。不少灵感正是在这种看似无所事事的状态中悄然产生的。有人在洗澡时想出了解决难题的办法，有人在散步时突然理清了文章的思路，这些恐怕都并非偶然。\n\n此外，无聊还是一种信号。它提醒我们，眼下的生活可能缺少意义或挑战，从而促使我们去寻找真正感兴趣的事情。如果每次感到无聊都立刻用手机把它打发掉，这个信号就被屏蔽了，我们也就失去了一次反思和改变的机会。\n\n当然，这并不是说无聊越多越好。长期处于无所事事的状态，同样会让人陷入消沉。问题的关键在于，我们是否还愿意给自己留出一点儿空白，让思绪自由地漫游。下一次排队的时候，不妨把手机放进口袋，看看自己的大脑会把你带到哪里。";

const NOISE =
  "很多人在咖啡馆里，反而比在安静的图书馆里更容易集中注意力。这听起来有些奇怪，但心理学家认为，适度的背景声音确实能帮助人专心。\n\n这类声音被称为“白噪音”，比如雨声、风声、海浪声，或者咖啡馆里模糊的说话声。它们的特点是持续、平稳，没有明显的起伏。在绝对安静的环境里，一声咳嗽、一次关门都会显得格外刺耳，让人一下子分了心；而有了白噪音作为“背景”，这些突然出现的声音就不那么明显了。\n\n不过，白噪音并不是对每个人都有效。有些人一听到声音就无法思考，必须在安静的环境中才能工作。此外，专家提醒，使用白噪音时音量不宜过大，以刚好能听见为宜，而且最好不要整夜开着入睡，以免影响听力和睡眠质量。\n\n可见，白噪音只是一种辅助工具。找到适合自己的环境，比盲目跟风更重要。";

const readText: Question[] = [
  // Dasar: cerita, informasi langsung
  ...read(1, WATCH, [
    { q: "关于周师傅的钟表店，可以知道什么？", opts: ["店门口没有招牌", "开在热闹的大街上", "只卖新手表", "墙上一只钟也没有"], explain: "店门口没有招牌 (méiyǒu zhāopai) = tidak ada papan nama. Tokonya 不起眼 (bù qǐyǎn, tidak mencolok) di sudut jalan tua, dan dindingnya 挂满了旧钟 (penuh jam tua)." },
    { q: "顾客为什么来找周师傅？", opts: ["他们的老表在别处常被认为不值得修", "周师傅收费最便宜", "周师傅卖的表质量好", "店离他们家很近"], explain: "在别的店里常常被认为“没有修的价值” = di toko lain sering dianggap tidak layak diperbaiki, sedangkan Zhou 耐心地拆开 (sabar membongkarnya)." },
    { q: "周师傅为什么不提高价格？", opts: ["他认为修表也是在守护顾客的回忆", "他的顾客都很穷", "他已经很有钱了", "价格是别人规定的"], explain: "拿来的不是一块表，而是一段回忆 (huíyì) = yang dibawa bukan sekadar jam, melainkan kenangan; 牵挂 (qiānguà) = rasa rindu/ikatan hati." },
    { q: "第四段主要讲的是什么？", opts: ["周师傅培养徒弟的过程", "徒弟想离开周师傅", "擦零件的方法", "周师傅的家庭"], explain: "Paragraf keempat menceritakan 收了一个年轻徒弟 (túdì, murid) dan cara Zhou melatihnya: 先从擦零件做起 (mulai dari mengelap komponen)." },
  ]),
  // Menengah: konsep, alasan, contoh
  ...read(2, SUNK, [
    { q: "什么是“沉没成本”？", opts: ["已经付出且收不回来的代价", "将来可能获得的收益", "一张电影票的价格", "公司投资带来的利润"], explain: "已经付出、无法收回的代价 (dàijià) = biaya yang sudah dikeluarkan dan tak bisa kembali. Tiket bioskop hanya contohnya." },
    { q: "根据第二段，人们为什么难以放弃？", opts: ["觉得放弃等于承认之前的投入白费了", "觉得电影后面会变得有趣", "怕别人笑话自己", "想把票钱要回来"], explain: "半途而废就等于承认之前的投入白费了 (báifèi le) = berhenti di tengah berarti mengakui investasi sebelumnya sia-sia, dan 这种感觉让人难以接受." },
    { q: "第三段中公司的例子说明了什么？", opts: ["沉没成本也会影响重大决定", "公司应该多投资", "这个项目的前景很好", "公司领导做事很理性"], explain: "Kalimat pembuka paragraf: 也会影响重大的决定 (zhòngdà de juédìng). Perusahaan 明知前景不妙 (tahu prospeknya buruk) tapi tak mau berhenti, 越陷越深 (makin terperosok)." },
    { q: "作者的观点是什么？", opts: ["坚持应该因为值得，而不是因为付出太多", "做任何事都不应该坚持", "电影一定要看完", "放弃比坚持更容易"], explain: "坚持的理由应该是“它值得”，而不是“我已经付出了太多” = alasan bertahan harus karena layak. 及时止损 (jíshí zhǐsǔn, segera menghentikan kerugian) 有时比一味坚持更需要勇气 = kadang butuh keberanian lebih besar, jadi bukan lebih mudah." },
  ]),
  // Mahir: argumen, fungsi contoh, sikap penulis
  ...read(3, BORED, [
    { q: "根据第一段，人们通常怎样对待空闲时间？", opts: ["用手机把它填满", "安静地思考", "和身边的人聊天", "去锻炼身体"], explain: "哪怕只有一两分钟的空闲，我们也会本能地把它填满 (běnnéng de bǎ tā tiánmǎn) = walau hanya semenit-dua menit luang, kita secara naluriah mengisinya, misalnya dengan 刷短视频." },
    { q: "第二段中洗澡和散步的例子是为了说明什么？", opts: ["灵感常在看似无所事事时产生", "洗澡和散步有益健康", "大脑需要完全停止工作", "解决难题主要靠运气"], explain: "Contoh itu mendukung kalimat 灵感正是在这种看似无所事事的状态中悄然产生的 = ilham muncul saat tampak tidak melakukan apa-apa (无所事事 wú suǒ shì shì). Teks justru menyebut otak 并不会真正“停工”." },
    { q: "作者认为无聊作为一种“信号”有什么作用？", opts: ["促使人去寻找真正感兴趣的事", "提醒人该看手机了", "让人陷入消沉", "让生活变得更加充实"], explain: "从而促使我们去寻找真正感兴趣的事情 (cùshǐ… xúnzhǎo) = sehingga mendorong kita mencari hal yang benar-benar menarik. Kalau segera 用手机打发掉, sinyal itu 被屏蔽了 (tertutup)." },
    { q: "作者对无聊的态度是：", opts: ["适度的无聊有益，但并非越多越好", "无聊应该被彻底消除", "无聊越多越好", "无聊和创造力没有关系"], explain: "Paragraf dua: 适度的无聊 (shìdù, secukupnya) bisa memicu kreativitas; paragraf terakhir: 这并不是说无聊越多越好 = bukan berarti makin bosan makin baik." },
  ]),
  // Tambahan Menengah: artikel ilmiah populer, alasan dan saran
  ...read(2, NOISE, [
    { q: "根据第二段，白噪音为什么能帮助人集中注意力？", opts: ["让突然出现的声音不那么明显", "声音越大越能让人兴奋", "能让人很快睡着", "能完全消除周围的声音"], explain: "有了白噪音作为“背景”，这些突然出现的声音就不那么明显了 = dengan latar white noise, suara mendadak (batuk, pintu ditutup) tidak lagi terlalu terasa. White noise tidak 完全消除 (menghapus sama sekali) suara lain." },
    { q: "关于使用白噪音，专家提醒什么？", opts: ["音量以刚好能听见为宜", "最好整夜开着睡觉", "音量越大效果越好", "只能在咖啡馆里使用"], explain: "音量不宜过大，以刚好能听见为宜 (yǐ… wéi yí) = volume jangan terlalu besar, cukup asal terdengar; juga 最好不要整夜开着入睡 (sebaiknya tidak dinyalakan semalaman saat tidur)." },
    { q: "作者对白噪音的看法是：", opts: ["是一种辅助工具，不一定适合每个人", "人人都应该使用白噪音", "白噪音对健康十分有害", "安静的环境对学习没有好处"], explain: "白噪音只是一种辅助工具 (fǔzhù gōngjù) = hanya alat bantu; paragraf ketiga menyebut 并不是对每个人都有效 (tidak efektif untuk semua orang)." },
  ]),
];

// ---------- 书写: 缩写 (versi latihan, teks dan ringkasan lebih pendek) ----------

const NO_OPINION = "Tidak menambahkan pendapat pribadi; pakai kata-kata sendiri, bukan menyalin kalimat panjang.";

/** `len` = target ringkasan; teks asli ujian sekitar 1.000 karakter dengan ringkasan sekitar 400. */
const summary = (level: Lv, passage: string, len: number, min: number, max: number, minutes: number, points: string, model: string, explain: string): Question => ({
  type: "write",
  task: W_SUM,
  level,
  passage,
  prompt: `Di ujian asli teksnya sekitar 1.000 karakter dan ringkasan sekitar 400 karakter. Untuk latihan ini, baca teks dengan saksama, lalu tanpa melihat teks lagi tulis ringkasan sekitar ${len} karakter beserta judul.`,
  unit: "karakter",
  minWords: min,
  maxWords: max,
  minutes,
  checklist: ["Ada judul yang sesuai isi.", points, "Akhir cerita atau pesannya disebutkan.", NO_OPINION, `Panjang sekitar ${len} karakter.`],
  model,
  explain,
});

const UMBRELLA =
  "老李在火车站附近开了一家小面馆。这个地方经常下雨，很多旅客下了车，因为没带伞，只能站在屋檐下等雨停。老李看在眼里，就在店门口放了一个架子，上面挂着二十把雨伞，旁边写着：“免费借用，方便时请还回来。”架子上的伞颜色各不相同，有的是他从家里拿来的，有的是他专门去商场买的。\n\n朋友听说后笑他傻：“这些伞借出去，还能有几把回来？”老李说：“回不来也没关系，就当是做了件好事。”\n\n刚开始，伞确实少了不少，最少的时候只剩下五把。可是老李没有放弃，少了就再买几把补上。慢慢地，奇怪的事情发生了：架子上的伞不但没有变少，反而越来越多。原来，很多借过伞的人还伞时，又多带了一把来；还有人特意把家里不用的伞送了过来。\n\n更让老李没想到的是，面馆的生意也越来越好。很多客人说，他们就是因为借过伞，才专门来吃面的。有人问老李做生意的秘诀，他笑着说：“你对别人好一点儿，别人自然也会对你好一点儿。”后来，那个伞架成了这条街上的一道风景。";

const PIANO =
  "小林搬进新家的第一个星期，每天晚上九点左右，楼上就会传来钢琴声。琴声断断续续，常常弹错，一首简单的曲子要反复弹好几遍。小林白天工作很累，晚上只想安静地休息，心里越来越烦。\n\n一天晚上，他终于忍不住了，写了一张纸条，准备贴到楼上的门上。纸条上写着：“请注意时间，不要影响别人休息。”可是，他刚走到楼上，就听见屋里传来一个小女孩的声音：“妈妈，我是不是弹得太难听了？邻居们会不会讨厌我？”妈妈说：“没关系，每个人刚开始都弹不好，只要坚持练，一定会越来越好的。”\n\n小林站在门口，想起了自己小时候学画画的样子。他把纸条揉成一团，回到家里，重新写了一张：“小朋友，你的琴声越来越好听了，加油！不过，能不能八点半以前练完呢？楼下的叔叔要早点儿睡觉。”\n\n第二天，他家门上多了一张画着笑脸的纸条：“谢谢叔叔！我会早点儿练的。”从那以后，每天八点半以后，楼上就安静了。而小林发现，自己竟然开始期待每天晚上的琴声了。";

const ORANGE =
  "王大姐在山里种了几十亩橘子。有一年，橘子快成熟的时候，下了一场冰雹，很多橘子的表皮被打出了一个个小坑。收购商看了直摇头，把价格压得很低：“这样的橘子，样子太难看，城里人不会买的。”\n\n王大姐尝了尝，发现橘子虽然不好看，味道却比往年更甜。她不甘心就这样低价卖掉，便和在城里工作的女儿商量。女儿想了一个主意：在网上开一家小店，把橘子的照片如实地放上去，还写了一段话：“这些橘子被冰雹砸过，外表有伤，但我们保证，每一个都是甜的。如果不甜，全额退款。”\n\n不少人一开始只是抱着试一试的心态下了单。没想到，收到橘子的顾客纷纷留言，说这是他们吃过的最甜的橘子。还有人说，正是因为卖家说了实话，自己才放心购买。一传十，十传百，小店的订单越来越多，不到一个月，几十亩橘子就全部卖完了，价格比收购商给的高了一倍。\n\n后来，有记者来采访王大姐，问她成功的原因。她想了想说：“我没什么本事，就是不想骗人。东西有毛病，就老老实实告诉人家，人家反而更相信你。”";

const PHONE =
  "小张在一家互联网公司当程序员，平时工作非常忙，一年只回老家一两次。奶奶七十多岁了，一直用一部只能打电话的老手机。\n\n这年春节，小张给奶奶买了一部智能手机，想教她用视频聊天，这样平时也能见面。可是教起来才发现，事情远比想象的难。奶奶的眼睛不好，看不清屏幕上的小字；刚学会的步骤，第二天就忘了。小张有些着急，说话的声音不知不觉就大了起来。奶奶低着头，小声地说：“算了，我老了，学不会这些新东西。”\n\n看着奶奶失落的样子，小张心里很不是滋味。他想起自己小时候，奶奶教他用筷子，教他系鞋带，不知道教了多少遍，从来没有对他发过脾气。\n\n从那天起，小张换了一种方法。他把手机的字体调到最大，把常用的功能放在第一页，又把每一个步骤画在一张大纸上，贴在奶奶的床头。每天晚饭后，他都陪奶奶练半个小时，奶奶做对一步，他就夸她一句。\n\n假期结束时，奶奶已经能自己打视频电话了。回到城里的第一个晚上，小张的手机响了，屏幕上出现了奶奶的笑脸：“孙子，吃饭了没有？”小张一下子红了眼眶。";

const BOWL =
  "陈师傅是镇上有名的陶艺师。他做的茶碗造型朴素，却很受欢迎，常常一出窑就被订购一空。小吴跟着他学艺已经三年了，手艺进步很快，可心里总有一个疙瘩：自己做的碗明明比师傅的更规整、更光滑，为什么客人们还是更喜欢师傅的作品？\n\n有一天，窑里烧出了一只有裂纹的碗。小吴想把它扔掉，陈师傅却拦住了他。只见师傅用细笔蘸上金色的漆，沿着裂纹一点一点地描补。几天以后，那道裂纹变成了一条弯弯曲曲的金线，像一条小河在碗上流淌。后来，这只碗被一位客人一眼看中，以比平常高得多的价钱买走了。\n\n小吴百思不得其解。陈师傅给他倒了一杯茶，慢慢地说：“你做的碗，挑不出毛病，可也让人记不住。做陶不是做机器零件，泥有泥的脾气，火有火的性子，总会有意外。高明的手艺人，不是去消灭所有的意外，而是懂得怎样和它们相处。”\n\n小吴若有所思。从那以后，他不再一味追求完美，而是开始留心每一块泥的特点，试着让作品保留一些自然的痕迹。一年后，他的作品第一次在展览上获了奖。评委在点评中写道：“这件作品不够完美，却很有生命力。”\n\n陈师傅听说后，只是笑了笑，说：“你终于学会了做碗最难的一课。”";

const LIBRARY =
  "在一座小城的图书馆里，有一位姓何的管理员。按照规定，借书逾期要交罚款。何阿姨发现，有个叫阿明的男孩几乎每次还书都要晚好几天，罚款攒下来已经不少了。\n\n一天，阿明又来还书。何阿姨正要开口，却发现这本书被保护得格外好，书页里还夹着一张张写满字的小纸片。她好奇地看了看，原来是阿明抄下来的句子和自己的感想，有的地方还画着图。阿明涨红了脸，低声解释说，家里没有电脑，也买不起书，他每读一本，都要把喜欢的内容抄下来，所以总是来不及按时还。罚款的钱，他一直在用捡废品攒的钱慢慢交。\n\n何阿姨听了，半天没有说话。第二天，她向馆长提了一个建议：为家庭困难的孩子设立“慢读卡”，借书期限延长一倍，并在阅览室里放上免费的笔记本。馆长起初有些犹豫，担心规定一改就乱了套。何阿姨说：“规定是为了让更多的人读书，而不是把想读书的人挡在门外。”馆长被说服了。\n\n“慢读卡”推出以后，来图书馆的孩子明显多了起来。许多年后，一位年轻的作家回到这座小城，把自己的第一本书送给了图书馆。扉页上写着：“送给何阿姨，是您让我相信，读书这条路永远向我敞开。”这位作家，正是当年的阿明。";

const BUS =
  "老马是一名公交车司机，每天早上开第一班车。车开到学校附近的一个站时，他总会多等半分钟，因为有一个背着书包的女孩常常一路小跑着赶过来。\n\n时间长了，车上有乘客不高兴了：“师傅，你这样等来等去，我们上班迟到了怎么办？”老马笑笑说：“就半分钟，孩子上学不容易。”有一次，女孩上车时气喘吁吁，手里还拿着一个没吃完的馒头。老马忍不住问她为什么总是这么晚。女孩低着头说，妈妈生病在家，她每天早上要先给妈妈做好饭，看着她吃完药，才能出门。\n\n这件事很快在常坐这班车的乘客中传开了。从那以后，再也没有人抱怨。到了那个车站，如果女孩还没来，大家甚至会主动提醒老马：“再等等，那个小姑娘还没到。”有位阿姨每天还会多带一个鸡蛋，悄悄塞给女孩。\n\n三年过去了，女孩考上了外地的大学。最后一次坐这班车时，她上车后没有马上坐下，而是向车上的人深深地鞠了一躬，然后把一张贺卡交给老马。贺卡上写着：“谢谢您每天多等的半分钟，也谢谢车上每一位叔叔阿姨。是你们让我知道，这个世界上有很多温暖。”老马把贺卡放在驾驶座旁边，一直舍不得拿下来。";

const writeSum: Question[] = [
  // Dasar: cerita pendek dengan alur sederhana
  summary(1, UMBRELLA, 160, 130, 210, 15, "Kejadian utama tercakup: payung gratis, ditertawakan teman, payung justru bertambah, usaha makin laris.",
    "借伞\n老李在火车站附近开了一家面馆。那里常下雨，很多旅客没带伞，他就在店门口放了二十把伞，让人免费借用。朋友笑他傻，觉得伞借出去就回不来了。刚开始伞确实少了很多，但老李一直买新的补上。后来，借过伞的人还伞时常常多带一把，还有人把家里的伞送来，伞反而越来越多，面馆的生意也越来越好。老李说，你对别人好，别人也会对你好。",
    "Ringkasan memakai urutan waktu: 刚开始…后来… (awalnya … kemudian …). 免费借用 (miǎnfèi jièyòng) = dipinjamkan gratis; 补上 (bǔshàng) = menambal/menambah kembali; 反而 (fǎn'ér) = justru."),
  summary(1, PIANO, 160, 130, 210, 15, "Kejadian utama tercakup: suara piano mengganggu, surat teguran batal, surat baru yang menyemangati, balasan si anak.",
    "两张纸条\n小林搬进新家后，楼上每天晚上都传来不太好听的钢琴声，让他很烦。一天，他写了一张纸条，想贴到楼上的门上，让对方注意时间。可是他在门口听见一个小女孩担心邻居讨厌她，妈妈鼓励她坚持练习。小林改变了主意，重新写了一张纸条，鼓励小女孩，并请她八点半以前练完。第二天，小女孩回了一张感谢的纸条。从那以后，楼上晚上很安静，小林反而开始期待她的琴声了。",
    "Dialog langsung diubah menjadi kalimat tidak langsung: 听见小女孩担心邻居讨厌她. 改变了主意 (gǎibiànle zhǔyi) = berubah pikiran; 期待 (qīdài) = menanti-nanti."),
  // Menengah: sebab-akibat dan pesan tokoh
  summary(2, ORANGE, 200, 160, 250, 18, "Kejadian utama tercakup: hujan es merusak kulit jeruk, harga ditekan, dijual online dengan jujur, laris dan harganya lebih tinggi.",
    "有伤的橘子\n王大姐种了几十亩橘子。橘子快成熟时下了冰雹，很多橘子的表皮被打坏了，收购商把价格压得很低。王大姐发现橘子虽然不好看，但比往年更甜，就和女儿商量在网上卖。女儿如实放上照片，说明橘子外表有伤，并保证不甜就退款。收到橘子的顾客都说很甜，还有人说因为卖家诚实才放心购买。订单越来越多，不到一个月橘子就卖完了，价格比收购商给的高了一倍。王大姐说，东西有毛病就老实告诉别人，别人反而更相信你。",
    "冰雹 (bīngbáo) = hujan es; 收购商 (shōugòushāng) = pengepul; 如实 (rúshí) = apa adanya; 诚实 (chéngshí) = jujur. Peribahasa 一传十，十传百 cukup diringkas menjadi 订单越来越多."),
  summary(2, PHONE, 200, 160, 250, 18, "Kejadian utama tercakup: ponsel pintar untuk nenek, kesulitan dan ketidaksabaran, teringat kesabaran nenek dulu, cara baru, nenek berhasil.",
    "教奶奶用手机\n小张是程序员，工作很忙，很少回老家。春节时，他给七十多岁的奶奶买了一部智能手机，想教她视频聊天。可是奶奶眼睛不好，学了就忘，小张着急得说话声音也大了，奶奶很失落。小张想起小时候奶奶耐心地教他用筷子、系鞋带，从来没发过脾气，心里很难过。于是他换了方法：把字调大，把步骤画在纸上，每天陪奶奶练习，还经常表扬她。假期结束时，奶奶学会了打视频电话。小张回城后接到奶奶的视频电话，感动得红了眼眶。",
    "Bagian kilas balik (想起小时候) wajib masuk karena menjadi alasan perubahan sikap. 失落 (shīluò) = kecewa/kehilangan semangat; 于是 (yúshì) = maka; 红了眼眶 (hóngle yǎnkuàng) = matanya memerah karena haru."),
  summary(2, BUS, 200, 160, 250, 18, "Kejadian utama tercakup: sopir menunggu setengah menit, penumpang mengeluh, alasan si gadis terlambat, penumpang berbalik mendukung, kartu ucapan terima kasih.",
    "多等半分钟\n公交车司机老马每天开早班车，到学校附近的车站时，总会多等半分钟，因为有个女孩常常跑着赶车。有乘客抱怨，担心自己上班迟到。后来老马才知道，女孩的妈妈生病了，她每天早上要先照顾好妈妈才能出门。这件事传开以后，乘客们不再抱怨，反而主动提醒老马等她，还有一位阿姨天天给她带鸡蛋。三年后，女孩考上了大学，最后一次坐车时向大家鞠躬，并送给老马一张贺卡，感谢大家给她的温暖。",
    "Alasan si gadis terlambat adalah titik balik cerita, jadi wajib masuk. 抱怨 (bàoyuàn) = mengeluh; 主动 (zhǔdòng) = atas kemauan sendiri; 鞠躬 (jūgōng) = membungkuk memberi hormat. Dialog penumpang cukup diringkas menjadi kalimat tidak langsung."),
  // Mahir: tokoh, pesan tersirat, kalimat kunci
  summary(3, BOWL, 240, 200, 300, 20, "Kejadian utama tercakup: kebingungan murid, mangkuk retak yang dihias garis emas, nasihat tentang 意外, perubahan murid dan penghargaannya.",
    "有裂纹的碗\n陈师傅是镇上有名的陶艺师，他做的茶碗很朴素，却非常受欢迎。徒弟小吴学了三年，做的碗比师傅的更规整光滑，可客人还是更喜欢师傅的作品，他很不明白。一次，窑里烧出了一只有裂纹的碗，小吴想扔掉，师傅却用金色的漆把裂纹描成了一条金线，后来这只碗被客人高价买走了。师傅告诉小吴，他的碗挑不出毛病，但也让人记不住；做陶总会有意外，好的手艺人要学会和意外相处。从此，小吴不再一味追求完美，而是注意泥的特点，保留自然的痕迹。一年后，他的作品在展览上获奖，评委说它不完美却很有生命力。",
    "Nasihat sang guru adalah inti cerita, jadi diringkas dengan pola 不是…而是… atau 要学会…. 裂纹 (lièwén) = retakan; 一味 (yíwèi) = melulu; 痕迹 (hénjì) = jejak; 生命力 (shēngmìnglì) = daya hidup."),
  summary(3, LIBRARY, 240, 200, 300, 20, "Kejadian utama tercakup: denda keterlambatan, alasan Aming terlambat, usulan 慢读卡 dan alasannya, Aming menjadi penulis.",
    "慢读卡\n小城图书馆的何阿姨发现，男孩阿明每次还书都会晚好几天，攒下了不少罚款。一次，她发现阿明还的书保护得很好，里面夹着很多抄写的句子和感想。原来阿明家里穷，买不起书，只能把喜欢的内容抄下来，所以总来不及还，罚款也是他用捡废品的钱慢慢交的。何阿姨很感动，向馆长建议为困难家庭的孩子设立“慢读卡”，延长借书期限，并提供免费的笔记本。馆长担心乱了规定，何阿姨说，规定是为了让更多人读书，而不是把想读书的人挡在门外。馆长同意了。多年后，阿明成了作家，把自己的第一本书送给了图书馆，感谢何阿姨。",
    "Pengungkapan di akhir (作家正是当年的阿明) harus tetap ada. 逾期 (yúqī) = lewat batas waktu; 罚款 (fákuǎn) = denda; 设立 (shèlì) = mendirikan/mengadakan; 期限 (qīxiàn) = batas waktu."),
];

export const hsk6Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenMatch, ...listenTalk, ...listenText, ...readSick, ...readWord, ...readSent, ...readText, ...writeSum],
  taskGroups: [
    { name: "听力", tasks: [L_MATCH, L_TALK, L_TEXT] },
    { name: "阅读", tasks: [R_SICK, R_WORD, R_SENT, R_READ] },
    { name: "书写", tasks: [W_SUM] },
  ],
  taskAlias: {
    选择与录音一致: L_MATCH,
    访谈: L_TALK,
    听力: L_TALK,
    找出病句: R_SICK,
    病句: R_SICK,
    选词填空: R_WORD,
    选句填空: R_SENT,
    阅读理解: R_READ,
    "缩写（练习版）": W_SUM,
  },
};
