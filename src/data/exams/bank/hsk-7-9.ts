import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal HSK 7–9 (format HSK 3.0 tingkat lanjut: 听力, 阅读, 写作, 翻译, 口语
 * dalam satu ujian). Bertahap dari Dasar (setara HSK 6 atas: informasi langsung,
 * kolokasi umum) ke Menengah (HSK 7–8: parafrase, sikap narasumber, chengyu umum)
 * dan Mahir (HSK 9: register akademik dan berita, 书面语 seperti 予以、鉴于、诸如、
 * 亦、乃, chengyu dalam konteks). Semua soal ditulis tim Tutur meniru jenis tugas
 * resmi; data grafik dan survei bersifat rekaan.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain: string;
}

const L_TF = "听力: 判断对错";
const L_LONG = "听力: 长对话与讲座";
const R_READ = "阅读: 长文理解";
const R_SENT = "阅读: 选句填空";
const R_WORD = "阅读: 词语与成语";
const W_CHART = "写作: 图表作文";
const W_ESSAY = "写作: 议论文";
const T_WRITE = "翻译: 笔译";
const T_SPEAK = "翻译: 口译";
const S_APPLY = "口语: 应用读说";
const S_LISTEN = "口语: 听说";
const S_READ = "口语: 读说";

// ---------- 听力: 判断对错 (urutan opsi tetap 对/错) ----------

const TF = ["对", "错"];

/** Satu rekaman untuk beberapa pernyataan benar/salah. */
const judge = (level: Lv, audio: string, items: { s: string; ok: boolean; explain: string }[]): Question[] =>
  items.map(({ s, ok, explain }) => ({ type: "mc", task: L_TF, level, audio, prompt: `根据录音，判断下面的说法是否正确。\n★ ${s}`, options: TF, answer: ok ? 0 : 1, explain }));

const listenTf: Question[] = [
  // Dasar: berita lokal, informasi disebut langsung
  ...judge(1, "在不少大城市，独居老人的吃饭问题一直让人牵挂。某市一个社区开设了一家长者食堂，为六十岁以上的老人提供午餐和晚餐。饭菜少油少盐，价格也比外面的餐馆低一些，行动不便的老人还可以打电话预订，由志愿者送餐上门。食堂负责人说，开办之初，他们最担心的是老人吃不惯，于是专门请老人代表参与制定菜单，每个月根据大家的意见调整一次。现在，食堂每天接待的老人已经从最初的二十多位增加到一百多位。不少老人表示，来这里不只是为了吃饭，更是为了和老邻居聊聊天。", [
    { s: "长者食堂只提供午餐。", ok: false, explain: "Rekaman menyebut 提供午餐和晚餐 (tígōng wǔcān hé wǎncān) = menyediakan makan siang dan makan malam, jadi bukan hanya makan siang." },
    { s: "食堂的菜单是在老人参与下制定的。", ok: true, explain: "专门请老人代表参与制定菜单 (cānyù zhìdìng càidān) = sengaja mengundang perwakilan lansia ikut menyusun menu, lalu menu disesuaikan tiap bulan." },
    { s: "老人们去食堂只是为了吃饭。", ok: false, explain: "不只是为了吃饭，更是为了和老邻居聊聊天 = bukan hanya untuk makan, tetapi juga untuk mengobrol dengan tetangga lama. Kata 只是 (hanya) membuat pernyataan ini salah." },
  ]),
  // Menengah: penjelasan ilmiah populer, sebab dan syarat
  ...judge(2, "城市中心的气温往往比周边郊区高，这种现象被称为城市热岛效应。其成因是多方面的。首先，沥青和混凝土路面吸热快、散热慢；其次，高楼林立，阻碍了空气流通；再者，汽车、空调等排放的废热也在不断给城市加温。为了缓解热岛效应，一些城市开始推广屋顶绿化，在楼顶种植草木。研究人员指出，绿化屋顶不仅能降低楼顶表面温度，还能减少室内空调的使用，可谓一举两得。不过，屋顶绿化对建筑的承重和防水要求较高，并非所有老建筑都能直接改造。", [
    { s: "城市热岛效应完全是由汽车排放的废热造成的。", ok: false, explain: "其成因是多方面的 (chéngyīn shì duō fāngmiàn de) = penyebabnya beragam: permukaan jalan, gedung tinggi yang menghambat angin, dan panas buangan. Kendaraan hanya salah satunya." },
    { s: "屋顶绿化有助于减少室内空调的使用。", ok: true, explain: "还能减少室内空调的使用 = juga mengurangi pemakaian AC di dalam ruangan; karena itu disebut 一举两得 (yì jǔ liǎng dé, sekali tindak dua hasil)." },
    { s: "屋顶绿化对建筑的承重有一定要求。", ok: true, explain: "对建筑的承重和防水要求较高 = menuntut daya dukung beban (承重 chéngzhòng) dan kedap air yang cukup tinggi, sehingga 并非所有老建筑都能直接改造 (tidak semua gedung lama bisa langsung diubah)." },
  ]),
  // Mahir: kuliah akademik dengan 书面语
  ...judge(3, "所谓古籍数字化，并非简单地将古书扫描成图片了事。扫描只是第一步，更为关键的是文字的识别与整理，唯有如此，读者方能按字词检索全文。鉴于古籍中存在大量异体字和通假字，机器识别的准确率尚难令人满意，故识别之后仍须专业人员逐字校对。此外，数字化在便于检索与传播的同时，亦对原书起到保护作用。读者无须翻阅原本即可查阅内容，珍本的损耗也随之减少。然而，亦有学者指出，数字化不能取代对原件的保护与修复，二者理应相辅相成，而非此消彼长。", [
    { s: "古籍数字化就是把古书扫描成图片。", ok: false, explain: "并非简单地将古书扫描成图片了事 = bukan sekadar memindai buku kuno menjadi gambar lalu selesai; 扫描只是第一步 (pemindaian hanya langkah pertama)." },
    { s: "机器识别古籍文字以后，仍须专业人员校对。", ok: true, explain: "Karena banyak 异体字 (yìtǐzì, varian aksara) dan 通假字 (tōngjiǎzì, aksara pinjaman), hasil mesin 尚难令人满意 (belum memuaskan), 故 (maka) 仍须专业人员逐字校对 (zhúzì jiàoduì, diperiksa huruf demi huruf)." },
    { s: "有学者认为，古籍数字化以后便无须再修复原件。", ok: false, explain: "Para ahli justru menyatakan 数字化不能取代对原件的保护与修复 (tidak dapat menggantikan perawatan dan restorasi naskah asli); keduanya 相辅相成 (xiāng fǔ xiāng chéng, saling melengkapi)." },
  ]),
  // Tambahan Dasar: pengumuman layanan publik
  ...judge(1, "从下个月起，本市地铁二号线将试行“静音车厢”。每列列车的第一节和最后一节车厢被设为静音车厢，车厢内会张贴明显的标识。在静音车厢里，乘客使用手机时应调成静音或佩戴耳机，交谈时尽量轻声细语。地铁公司表示，静音车厢以倡导为主，不会对乘客进行罚款。试行期为三个月，届时将根据乘客的反馈，决定是否在其他线路推广。", [
    { s: "在静音车厢里，乘客不得交谈。", ok: false, explain: "Penumpang hanya diminta 交谈时尽量轻声细语 (qīng shēng xì yǔ, bicara pelan-pelan), bukan dilarang bicara. Aturannya pun 以倡导为主 (bersifat imbauan) tanpa denda." },
    { s: "试行结束后，地铁公司将决定是否在其他线路推广。", ok: true, explain: "届时将根据乘客的反馈，决定是否在其他线路推广 = pada waktunya (setelah tiga bulan) akan diputuskan, berdasarkan masukan penumpang, apakah diperluas ke jalur lain. 届时 (jièshí) = pada saat itu." },
  ]),
  // Tambahan Menengah: sains populer tentang tidur
  ...judge(2, "不少学生考试前喜欢熬夜复习，认为多花时间总能多记一些。然而，睡眠研究表明，人在睡眠过程中，大脑并没有停止工作，而是在对白天接收的信息进行整理和巩固，把短期记忆转化为长期记忆。因此，牺牲睡眠来换取复习时间，往往得不偿失。此外，研究还发现，二三十分钟的午睡有助于恢复注意力；但午睡一旦超过一个小时，人醒来后反而容易头脑昏沉，需要较长时间才能进入状态。", [
    { s: "睡眠过程中，大脑会对白天的信息进行整理。", ok: true, explain: "大脑并没有停止工作，而是在对白天接收的信息进行整理和巩固 (gǒnggù) = otak tidak berhenti bekerja, melainkan menata dan memperkuat informasi siang hari menjadi ingatan jangka panjang." },
    { s: "午睡的时间越长，恢复注意力的效果越好。", ok: false, explain: "Yang membantu adalah tidur siang 二三十分钟 (20 sampai 30 menit). 午睡一旦超过一个小时 (begitu lebih dari satu jam), orang justru 头脑昏沉 (tóunǎo hūnchén, kepala berat dan linglung)." },
  ]),
  // Tambahan Mahir: kuliah arkeologi dengan 书面语
  ...judge(3, "碳十四测年法是考古学中应用最为广泛的断代手段之一。其原理在于，生物在存活期间不断与外界交换碳元素，体内碳十四的含量与大气大致相当；生物死亡后，交换随即停止，碳十四则按固定速率衰变，其半衰期约为五千七百三十年。据此，测定遗存中碳十四的残余量，即可推算其死亡年代。需要指出的是，该方法仅适用于木炭、骨骼、种子等含碳的有机遗存，石器、陶器本身无法直接测定，通常须借助同一地层中的有机物间接推断。此外，由于历史上大气中碳十四的含量并非恒定不变，所得数据尚须依据树木年轮等资料加以校正，方能转换为较为可靠的日历年代。", [
    { s: "碳十四测年法可以直接测定石器的年代。", ok: false, explain: "该方法仅适用于…含碳的有机遗存 (yíliú, sisa peninggalan) seperti arang, tulang, dan biji; 石器、陶器本身无法直接测定 = alat batu dan gerabah tidak bisa diukur langsung, hanya disimpulkan dari bahan organik di lapisan tanah yang sama." },
    { s: "由于大气中碳十四的含量曾有变化，测定数据需要校正。", ok: true, explain: "大气中碳十四的含量并非恒定不变 (héngdìng, tetap) = kadarnya pernah berubah, sehingga data 尚须…加以校正 (jiàozhèng, dikalibrasi), misalnya dengan data 树木年轮 (lingkaran tahun pohon)." },
  ]),
];

// ---------- 听力: 长对话与讲座 ----------

/** Satu naskah audio untuk beberapa pertanyaan. */
const listen = (level: Lv, audio: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: L_LONG, level, audio, prompt: q, opts, explain }));

const listenLong: Question[] = [
  // Dasar: wawancara tentang kebijakan kantor
  ...listen(1, "女：听说贵公司实行了弹性工作制，员工可以自己安排上下班时间，大家反应怎么样？男：总体来说比较积极。以前早高峰挤地铁，很多人到了公司已经筋疲力尽了。现在只要保证每天上午十点到下午三点在岗，其余时间可以灵活调整，通勤压力小了很多。女：会不会有人趁机偷懒呢？男：一开始管理层也有这个顾虑。后来我们改变了考核方式，不再只看工作时长，而是看任务完成的质量和效率。结果发现，整体业绩不但没有下降，反而略有提升。女：那这种制度有没有什么不足？男：有。比如开会时间不好协调，有时候要等很久才能凑齐人。所以我们规定，重要的会议都安排在大家共同在岗的时间段里。", [
    { q: "员工每天必须在什么时间在岗？", opts: ["上午十点到下午三点", "上午八点到下午五点", "早高峰时段", "完全由员工自己决定"], explain: "只要保证每天上午十点到下午三点在岗 (zài gǎng, berada di tempat kerja); di luar jam itu baru fleksibel, jadi tidak sepenuhnya bebas." },
    { q: "公司怎样防止员工偷懒？", opts: ["改为考核任务完成的质量和效率", "延长每天的工作时间", "要求员工每天打卡两次", "增加开会的次数"], explain: "不再只看工作时长，而是看任务完成的质量和效率 = tidak lagi hanya melihat lama jam kerja, tetapi kualitas dan efisiensi tugas. 偷懒 (tōulǎn) = bermalas-malasan." },
    { q: "弹性工作制带来了什么问题？", opts: ["会议时间难以协调", "整体业绩明显下降", "员工通勤压力变大", "很多员工辞职了"], explain: "开会时间不好协调 (xiétiáo, menyelaraskan). Kinerja justru 略有提升 (sedikit naik) dan tekanan perjalanan 小了很多 (jauh berkurang)." },
  ]),
  // Menengah: wawancara dengan pakar, pendapat dan alasan
  ...listen(2, "男：您长期从事无障碍设计。很多人以为无障碍设施只是为残障人士服务的，您怎么看？女：这是一个常见的误解。就拿坡道来说，坐轮椅的人需要它，推婴儿车的父母、拖着行李箱的旅客同样受益。好的无障碍设计，本质上是让环境适应人，而不是让人去适应环境。男：可现实中，不少设施形同虚设，比如盲道被车辆占用、坡道过陡。问题出在哪儿？女：症结在于设计和使用脱节。有些项目只是为了通过验收，设计时根本没有征求真正使用者的意见。我们现在的做法是，在方案阶段就邀请视障人士和老年人参与试用，发现问题及时修改，这比建成后再返工要省事得多。男：您对年轻设计师有什么忠告？女：设身处地。坐一次轮椅，蒙上眼睛走一段路，你对方便二字的理解会完全不同。", [
    { q: "女的举坡道的例子，是为了说明什么？", opts: ["无障碍设施能让更多人受益", "坡道的造价很高", "坡道只适合轮椅使用者", "婴儿车不应该走坡道"], explain: "Landai (坡道 pōdào) dipakai pengguna kursi roda, orang tua dengan kereta bayi, dan pelancong dengan koper: 同样受益 (tóngyàng shòuyì, sama-sama diuntungkan). Ini membantah anggapan bahwa fasilitas itu hanya untuk penyandang disabilitas." },
    { q: "女的认为设施形同虚设的根本原因是什么？", opts: ["设计与实际使用脱节", "资金严重不足", "使用者不爱护设施", "施工技术落后"], explain: "症结在于设计和使用脱节 (zhēngjié zàiyú… tuōjié) = akar masalahnya desain terputus dari pemakaian; desain hanya demi 通过验收 (lolos pemeriksaan). 形同虚设 (xíng tóng xū shè) = ada tetapi tak berfungsi." },
    { q: "女的给年轻设计师什么建议？", opts: ["亲身体验使用者的处境", "多参加设计比赛", "尽量降低工程造价", "先通过验收再慢慢修改"], explain: "设身处地 (shè shēn chǔ dì) = menempatkan diri pada posisi orang lain, misalnya mencoba kursi roda atau berjalan dengan mata tertutup. Ia justru mengkritik desain yang hanya mengejar 验收." },
  ]),
  // Mahir: kuliah akademik tentang kata serapan
  ...listen(3, "各位同学，今天我们谈谈语言接触中的借词现象。汉语在漫长的发展过程中，曾大量吸收外来成分。早期的借词多采用音译，诸如葡萄、琵琶等词，一般认为源自西域的语言。近代经由日语传入的词语，数量亦相当可观，诸如经济、社会等，其词形虽为汉字，意义却经过了重新诠释。值得注意的是，汉语对外来词并非照单全收。以电话为例，早期曾有音译词德律风，后来逐渐被电话一词所取代。由此可见，汉语倾向于以意译或音意兼顾的方式，将外来概念纳入自身的词汇体系。鉴于此，有学者主张，与其担忧外来词冲击汉语的纯洁性，不如将借词视为语言自我更新的契机。当然，这并不意味着可以滥用外来词。在正式场合，若已有通行的汉语译名，仍以使用译名为宜。", [
    { q: "讲座提到德律风被电话取代，是为了说明什么？", opts: ["汉语倾向于用意译的方式吸收外来概念", "音译词比意译词更准确", "汉语拒绝吸收任何外来词", "电话一词最早由日本传入"], explain: "Kata serapan bunyi (音译 yīnyì) 德律风 (délǜfēng) digantikan 电话, lalu disimpulkan 汉语倾向于以意译…的方式 (yìyì, terjemahan makna). Kuliah tidak menyebut asal kata 电话, dan 并非照单全收 berarti tidak menerima semuanya, bukan menolak semuanya." },
    { q: "关于经由日语传入的词语，可以知道什么？", opts: ["字形是汉字，意义却经过了重新诠释", "数量很少，影响不大", "全部是音译词", "已经被汉语淘汰了"], explain: "其词形虽为汉字，意义却经过了重新诠释 (quánshì) = bentuknya aksara Han, tetapi maknanya ditafsirkan ulang. 数量亦相当可观 (kěguān) = jumlahnya cukup besar, jadi bukan sedikit." },
    { q: "对于外来词，讲座持什么态度？", opts: ["可视为语言更新的契机，但不宜滥用", "应当全面禁止使用", "越多越好，不必加以限制", "正式场合应优先使用外来词"], explain: "与其担忧…不如将借词视为语言自我更新的契机 (qìjī, peluang), tetapi 这并不意味着可以滥用 (lànyòng, memakai berlebihan); di forum resmi 仍以使用译名为宜 (sebaiknya pakai padanan Mandarin)." },
  ]),
  // Tambahan Dasar: wawancara tentang program mentor karyawan baru
  ...listen(1, "男：张经理，听说贵公司为每位新员工都安排了一位“导师”，这个制度是怎么运作的？女：新员工入职后的头半年，我们会从同一部门挑选一位经验丰富的老员工，专门负责带他。导师除了教业务，还要帮新人熟悉公司文化，解答生活上的问题。男：老员工本身工作就很忙，他们愿意当导师吗？女：一开始确实有人觉得是额外负担。所以我们规定，担任导师期间，适当减少他们的日常工作量，带新人的成效也会计入年终考核。现在很多老员工都主动报名。男：这个制度效果怎么样？女：最明显的是新员工的流失率下降了。以前不少人干了两三个月就走了，现在第一年的留任率提高了将近三成。", [
    { q: "公司怎样鼓励老员工担任导师？", opts: ["减少其工作量并计入年终考核", "给导师发一大笔奖金", "规定所有老员工必须当导师", "让导师提前晋升"], explain: "适当减少他们的日常工作量 (beban kerja harian dikurangi) dan 带新人的成效也会计入年终考核 (hasil membimbing dihitung dalam penilaian akhir tahun). Bonus dan kenaikan jabatan tidak disebut." },
    { q: "导师制带来的最明显的变化是什么？", opts: ["新员工的流失率下降了", "老员工的工作更忙了", "公司招聘的人数增加了", "新员工的工资提高了"], explain: "最明显的是新员工的流失率 (liúshīlǜ, tingkat karyawan keluar) 下降了; tingkat bertahan tahun pertama 提高了将近三成 (naik hampir 30%)." },
  ]),
  // Tambahan Menengah: wawancara pakar tentang kota spons
  ...listen(2, "女：最近经常听到“海绵城市”这个说法，能请您解释一下吗？男：简单地说，就是让城市像海绵一样，下雨时能把雨水吸收、储存起来，需要时再释放和利用。传统的做法是修更多、更粗的排水管道，把雨水尽快排走。但是，城市地面大多被水泥和沥青覆盖，雨水渗不下去，一旦降雨超过管道的能力，就会出现内涝。女：那海绵城市具体是怎么做的呢？男：比如铺设透水砖，让雨水能渗进地下；修建下沉式绿地和雨水花园，暂时储存雨水；收集起来的雨水还可以用来浇灌绿地、冲洗道路。女：听起来很理想，推广起来难吗？男：难点主要在老城区。老城区建筑密集、地下管线复杂，改造成本高，而且涉及规划、水务、园林等多个部门，协调起来不容易。所以我们一般是新区全面按标准建设，老城区则结合旧城改造逐步推进。", [
    { q: "与传统做法相比，海绵城市的思路有什么不同？", opts: ["让雨水就地吸收、储存和利用", "修建更粗的排水管道", "用水泥覆盖更多地面", "把雨水尽快排进河里"], explain: "Cara lama adalah 把雨水尽快排走 (membuang air hujan secepatnya lewat pipa), sedangkan kota spons 把雨水吸收、储存起来，需要时再释放和利用 = menyerap, menyimpan, lalu memanfaatkan air hujan." },
    { q: "男的认为在老城区推广海绵城市难在哪里？", opts: ["改造成本高，部门协调难", "居民普遍反对", "缺少专业的技术人员", "老城区很少下雨"], explain: "老城区建筑密集、地下管线复杂，改造成本高 (biaya renovasi tinggi), 而且涉及…多个部门，协调起来不容易 (melibatkan banyak instansi sehingga sulit dikoordinasikan)." },
  ]),
  // Tambahan Mahir: kuliah sosiologi
  ...listen(3, "今天我们讨论社会网络研究中的一个经典命题，即“弱关系的力量”。上世纪七十年代，美国社会学家格兰诺维特调查了一批通过人际关系找到工作的人，发现为他们提供关键信息的，往往并非亲朋好友，而是平时只偶尔联系的熟人。其解释是：强关系中的成员彼此相似，掌握的信息高度重合；弱关系则如同桥梁，连接着不同的社交圈，能够带来圈子之外的新信息。这一发现颇具启发性，但亦不宜将其绝对化。其一，弱关系传递的多为信息，而在需要信任与担保的场合，诸如推荐职位、借贷互助，强关系往往更为关键。其二，在社交媒体高度发达的今天，人们维系弱关系的成本大为降低，弱关系的数量剧增，其价值是否随之稀释，尚有待新的实证研究加以检验。", [
    { q: "根据讲座，弱关系为什么能在求职中发挥作用？", opts: ["能带来社交圈以外的新信息", "弱关系的成员彼此更信任", "熟人比亲友更愿意帮忙", "弱关系的数量比强关系少"], explain: "弱关系则如同桥梁 (qiáoliáng, jembatan)，连接着不同的社交圈 = ikatan lemah menghubungkan lingkaran sosial yang berbeda sehingga membawa informasi baru. Anggota 强关系 (ikatan kuat) saling mirip sehingga informasinya 高度重合 (banyak tumpang tindih)." },
    { q: "讲者对“弱关系的力量”持什么态度？", opts: ["肯定其启发性，但认为不宜绝对化", "认为该理论已经完全过时", "认为强关系没有任何价值", "认为社交媒体证明了该理论完全正确"], explain: "这一发现颇具启发性 (qǐfāxìng, membuka wawasan)，但亦不宜将其绝对化 (tidak boleh dimutlakkan). Ia menyebut dua batas: urusan yang butuh kepercayaan lebih bergantung pada 强关系, dan dampak media sosial 尚有待…检验 (masih perlu diuji)." },
  ]),
];

// ---------- 阅读: 长文理解 ----------

/** Satu bacaan untuk beberapa pertanyaan. */
const read = (level: Lv, passage: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task: R_READ, level, passage, prompt: q, opts, explain }));

const POCKET =
  "在寸土寸金的城市中心，要新建一座大型公园几乎是不可能的。于是，“口袋公园”应运而生。所谓口袋公园，是指利用街角、楼间空地等零散地块建成的小型绿地，面积往往只有几百平方米，却能为周边居民提供一个就近休憩的去处。\n\n与大型公园相比，口袋公园的优势在于“近”。上班族午休时可以出来透透气，老人带着孙辈散步也不必走太远。一般来说，公园离家越近，居民去的次数就越多。\n\n当然，口袋公园也面临一些难题。由于面积小，设施难以面面俱到；有的地块周围车流量大，噪音和尾气影响了使用体验。因此，设计者需要因地制宜，比如用绿植把公园和道路隔开，或者根据周边人群的需求，有所侧重地配置座椅、儿童游乐设施等。";

const LEGACY =
  "当一个人离世后，他留在网络上的照片、文字、聊天记录乃至虚拟财产该何去何从？这一问题值得法律界和公众深思。\n\n一方面，这些数字内容承载着逝者的记忆与情感，对家属而言意义非凡。另一方面，它们往往涉及第三方的隐私：一段聊天记录，记录的不只是逝者一个人的话。倘若家属可以不加限制地查看，难免会侵犯他人的权益。\n\n此外，平台的服务协议通常规定，账号的使用权归注册者本人所有，不得转让。这意味着，即便家属依法继承了逝者的其他财产，也未必能顺利取得其账号。有些平台推出了“纪念账号”功能：账号被设为纪念状态后，内容得以保留，但任何人都无法再登录修改。\n\n专家认为，解决之道在于未雨绸缪。用户可以在生前通过平台提供的功能指定“数字遗产联系人”，或在遗嘱中对数字资产作出安排。如此一来，既尊重了本人的意愿，也减少了日后的纠纷。";

const REPLICATE =
  "科学结论之所以可信，很大程度上在于其可重复性：同一实验在相同条件下由不同研究者实施，理应得出一致的结果。然而，在心理学、医学等领域，诸多曾被广泛引用的研究在重复实验中未能得到验证，学界称之为“可重复性危机”。\n\n究其原因，固然不乏个别学者弄虚作假，但更为普遍的症结在于学术评价体制。期刊倾向于刊发结果“显著”、“新颖”的论文，而结果为阴性或仅是重复前人工作的研究，往往难以发表。研究者为求发表，便可能在数据分析中有意无意地反复尝试，直至得出“理想”的结论。此类做法虽未必构成造假，却大大增加了偶然结果被当作规律的风险。\n\n鉴于此，一些学者倡导“预注册”制度，即研究者在收集数据之前，便将研究假设与分析方法公之于众，以杜绝事后“挑数据”的可能。亦有期刊开始接受重复研究和阴性结果，以期矫正发表偏差。诚然，这些措施并非一劳永逸，但它们至少表明，科学共同体具备自我纠错的能力，而这恰恰是科学有别于其他知识体系的根本所在。";

const NIGHT =
  "夜幕降临，城市里的夜市、深夜食堂、二十四小时书店渐次热闹起来。近年来，许多城市把发展“夜间经济”作为拉动消费的新途径，延长商场和景区的营业时间，增开夜间公交线路。\n\n夜间经济的好处显而易见。对于白天忙于工作的上班族来说，晚上才是购物、休闲的主要时段；对于商家而言，营业时间延长，意味着更多的客流和收入；夜市摊位还为不少人提供了就业和创业的机会。\n\n然而，夜间经济也带来了一些问题。噪音扰民、垃圾增多、交通拥堵，常常引起附近居民的不满。有的城市尝试划定专门的夜市街区，规定营业结束时间，并安排专人负责清扫，力求在热闹与安宁之间找到平衡。";

const FOURDAY =
  "每周工作四天、休息三天，这在过去听起来像是天方夜谭，如今却已在一些国家和企业付诸实践。在一项为期半年的试点中，数十家企业在不降低工资的前提下，将员工的工作时间缩减为每周四天。结果显示，多数企业的营业收入基本持平，员工的病假天数和离职率则有所下降。参与者普遍表示，多出的一天让他们有更多时间陪伴家人、发展爱好，回到岗位后精力更为充沛。\n\n不过，四天工作制并非放之四海而皆准。对于医院、商场、物流等需要持续提供服务的行业而言，简单地减少一天工作，很可能影响服务质量，必须通过轮班等方式重新安排人力。此外，也有员工反映，为了在四天内完成原来五天的任务，工作节奏明显加快，压力反而增大。\n\n由此可见，四天工作制成功与否，关键不在于形式上少上一天班，而在于能否借机精简低效的会议和流程，真正提高单位时间的工作效率。";

const SHAPE =
  "语言是否会影响人的思维？这一问题由来已久。二十世纪上半叶，萨丕尔与沃尔夫的学说被后人概括为“语言相对论”，其强式观点认为，语言决定思维，人无法思考其母语中缺乏相应词汇的概念。此说一度风行，却也招致诸多批评：倘若语言果真决定思维，翻译便无从实现，儿童在掌握语言之前亦无法进行任何思考，这显然与事实不符。\n\n然而，强式观点的式微，并不意味着语言对思维毫无影响。近几十年的实验研究为其弱式观点提供了一定支持。以颜色为例，俄语中浅蓝与深蓝分属两个基本词汇，研究发现，俄语母语者区分这两种颜色的速度略快于英语母语者。由此可见，语言虽不能框定思维的边界，却可能影响人们感知与分类的习惯。\n\n诚然，此类研究的效应往往较为微弱，且易受实验设计的左右，其结论仍需审慎看待。但无论如何，语言与思维的关系已不再被简单地理解为“决定”与“被决定”，而是一种相互作用、彼此塑造的过程。";

const readText: Question[] = [
  // Dasar: artikel kota, kosakata HSK 6 atas
  ...read(1, POCKET, [
    { q: "“应运而生”在文中的意思是：", opts: ["顺应需要而出现", "突然消失", "运气非常好", "被迫拆除"], explain: "应运而生 (yìng yùn ér shēng) = muncul karena memenuhi kebutuhan keadaan; di sini lahan kota sangat mahal (寸土寸金 cùn tǔ cùn jīn) sehingga taman besar mustahil dibangun, maka muncullah taman saku." },
    { q: "与大型公园相比，口袋公园最大的优势是什么？", opts: ["离居民近", "面积大", "设施齐全", "没有噪音"], explain: "口袋公园的优势在于“近” = keunggulannya «dekat». Luasnya justru kecil, fasilitasnya 难以面面俱到 (sulit lengkap), dan sebagian terganggu 噪音 (bising)." },
    { q: "根据最后一段，设计口袋公园时应该：", opts: ["根据具体情况有所侧重", "尽量配置所有设施", "选在车流量大的地方", "不必考虑周边人群"], explain: "因地制宜 (yīn dì zhì yí) = menyesuaikan dengan kondisi setempat; 有所侧重 (yǒu suǒ cèzhòng) = memberi penekanan sesuai kebutuhan warga sekitar, bukan memasang semua fasilitas." },
  ]),
  // Menengah: isu hukum dan sosial, parafrase
  ...read(2, LEGACY, [
    { q: "作者认为，家属不加限制地查看逝者的聊天记录可能会：", opts: ["侵犯第三方的隐私", "导致账号被删除", "让平台承担赔偿", "减少家庭纠纷"], explain: "一段聊天记录，记录的不只是逝者一个人的话 = percakapan juga memuat ucapan orang lain; membacanya tanpa batas 难免会侵犯他人的权益 (sulit dihindari melanggar hak orang lain)." },
    { q: "根据第三段，家属依法继承了逝者的其他财产以后：", opts: ["未必能取得逝者的账号", "一定能取得逝者的账号", "可以随时修改纪念账号", "必须注销逝者的账号"], explain: "即便…也未必能顺利取得其账号 = meski mewarisi harta lain secara sah, belum tentu (未必 wèibì) bisa memperoleh akunnya, karena hak pakai akun 不得转让 (tidak boleh dialihkan). Akun kenangan pun 无法再登录修改." },
    { q: "“未雨绸缪”在文中指的是：", opts: ["在生前提前作出安排", "下雨前修好屋顶", "去世后再由家属处理", "向法院提起诉讼"], explain: "未雨绸缪 (wèi yǔ chóu móu) = bersiap sebelum hujan. Dalam teks artinya 生前 (semasa hidup) menunjuk 数字遗产联系人 atau mengatur aset digital dalam wasiat." },
  ]),
  // Mahir: esai akademik, sikap penulis
  ...read(3, REPLICATE, [
    { q: "作者认为，“可重复性危机”更为普遍的原因是：", opts: ["学术评价体制的导向", "个别学者弄虚作假", "实验设备普遍落后", "研究者能力不足"], explain: "固然不乏个别学者弄虚作假，但更为普遍的症结在于学术评价体制 = memang ada pemalsuan oleh segelintir orang, tetapi akar yang lebih umum adalah sistem penilaian yang hanya gemar menerbitkan hasil «显著» dan «新颖»." },
    { q: "实行“预注册”制度的目的是：", opts: ["防止事后挑选数据", "加快论文的发表", "减少研究经费", "保护研究者的隐私"], explain: "预注册 (yù zhùcè) = mengumumkan hipotesis dan metode sebelum mengumpulkan data, 以杜绝事后“挑数据”的可能 (dùjué, menutup kemungkinan memilih-milih data setelahnya)." },
    { q: "作者对上述改革措施持什么态度？", opts: ["肯定其意义，也承认其局限", "认为能一劳永逸地解决问题", "认为它们毫无作用", "认为它们损害了科学的声誉"], explain: "诚然，这些措施并非一劳永逸 (yì láo yǒng yì, beres sekali untuk selamanya) = mengakui keterbatasannya; 但它们至少表明…自我纠错的能力 = tetap menilai positif." },
  ]),
  // Tambahan Dasar: artikel ekonomi kota
  ...read(1, NIGHT, [
    { q: "根据第二段，下面哪一项不是文中提到的夜间经济的好处？", opts: ["缓解了城市的交通拥堵", "满足了上班族购物休闲的需要", "增加了商家的客流和收入", "提供了就业和创业的机会"], explain: "Paragraf dua menyebut tiga manfaat: waktu belanja bagi 上班族, pemasukan pedagang, dan lapangan kerja. 交通拥堵 (kemacetan) justru disebut di paragraf tiga sebagai masalah yang ditimbulkan, bukan diatasi." },
    { q: "为了解决夜间经济带来的问题，有的城市采取了什么办法？", opts: ["划定专门的夜市街区并规定结束时间", "完全禁止夜市营业", "取消夜间公交线路", "让附近居民搬离市中心"], explain: "划定专门的夜市街区 (menetapkan kawasan khusus pasar malam), 规定营业结束时间 (menentukan jam tutup), dan 安排专人负责清扫 (petugas kebersihan khusus)." },
  ]),
  // Tambahan Menengah: isu ketenagakerjaan, sikap penulis
  ...read(2, FOURDAY, [
    { q: "根据试点结果，可以知道什么？", opts: ["多数企业的收入基本没有减少", "员工的工资普遍降低了", "员工的病假天数增加了", "所有企业都决定继续实行"], explain: "营业收入基本持平 (chípíng, relatif sama) = pendapatan sebagian besar perusahaan tetap. Gaji tidak dipotong (不降低工资), sedangkan cuti sakit dan tingkat keluar justru 有所下降 (agak turun)." },
    { q: "作者认为四天工作制成功的关键是什么？", opts: ["借机精简流程，提高工作效率", "让所有行业都少上一天班", "加快员工的工作节奏", "延长每天的工作时间"], explain: "关键不在于形式上少上一天班，而在于能否借机精简 (jīngjiǎn, merampingkan) 低效的会议和流程. Ritme kerja yang makin cepat justru disebut sebagai masalah, dan 并非放之四海而皆准 berarti tidak cocok untuk semua bidang." },
  ]),
  // Tambahan Mahir: esai linguistik, argumen dan sikap penulis
  ...read(3, SHAPE, [
    { q: "文中批评语言相对论强式观点的理由是：", opts: ["若语言决定思维，翻译与儿童掌握语言前的思考都无从解释", "俄语母语者区分颜色的速度更快", "语言与思维之间毫无关系", "实验研究的效应过于明显"], explain: "倘若语言果真决定思维，翻译便无从实现，儿童在掌握语言之前亦无法进行任何思考 = jika bahasa benar-benar menentukan pikiran, penerjemahan mustahil dan anak sebelum berbahasa tak bisa berpikir, 显然与事实不符 (jelas bertentangan dengan fakta). Data bahasa Rusia justru mendukung versi lemah." },
    { q: "作者对支持弱式观点的研究持什么态度？", opts: ["承认其提供了一定支持，但认为结论须审慎看待", "认为已经彻底证明了语言决定思维", "认为这些研究毫无价值", "认为应当停止相关研究"], explain: "为其弱式观点提供了一定支持 = memberi dukungan tertentu, tetapi 效应往往较为微弱 (efeknya lemah) dan 易受实验设计的左右, sehingga 其结论仍需审慎看待 (shěnshèn, harus disikapi hati-hati)." },
  ]),
];

// ---------- 阅读: 选句填空 (opsi tetap untuk satu bacaan) ----------

const SENT = (n: number) => `第（${n}）空最适合填入哪一句？`;

/** Opsi berurutan tetap untuk satu bacaan; `answer` adalah indeks kalimat yang benar. */
const fill = (level: Lv, passage: string, options: string[], n: number, answer: number, explain: string): Question => ({ type: "mc", task: R_SENT, level, passage, prompt: SENT(n), options, answer, explain });

const NOTES =
  "在课堂上，不少学生用电脑代替纸和笔来记笔记。（1）______。然而，有研究者认为，手写笔记的学生对课堂内容的理解往往更深。\n\n原因并不难理解。打字速度快，学生容易把老师的话一字不差地记下来，（2）______。手写则不同，由于写字速度有限，学生不得不边听边概括，挑出最重要的信息，用自己的话记录下来。这个筛选和加工的过程，本身就是一种学习。\n\n当然，这并不意味着电子设备一无是处。（3）______，用电脑记笔记同样可以帮助理解。说到底，关键在于使用者是否主动思考。";
const NOTES_S = ["却很少停下来思考这些话的意思", "所以手写笔记的学生考试成绩一定更好", "如果能有意识地边听边归纳，用自己的话记下要点", "在许多人看来，这既能提高记录速度，又便于日后整理和检索"];

const SECOND =
  "在一些人眼中，买二手货是囊中羞涩时的无奈之举。（1）______。这些年轻人在二手平台上出售闲置物品，也乐于淘一些价格实惠、成色尚好的旧货。\n\n这种观念的转变，背后有多重因素。一是消费观念趋于理性，人们不再一味追求“新”，而是更看重物品的实用价值；二是环保意识增强，（2）______；三是网络平台降低了交易成本，买卖双方足不出户就能完成交易。\n\n不过，二手交易也存在隐患。商品描述与实物不符、售后无从保障等问题时有发生。（3）______，二手市场才能真正走向成熟。";
const SECOND_S = ["只有平台加强审核、完善评价和售后机制", "然而，对不少年轻人而言，买卖二手货已成为一种寻常的生活方式", "因此，二手商品的价格必然越来越高", "人们意识到，让一件物品多次流转，本身就是在减少浪费"];

const XINDAYA =
  "严复在《天演论》的“译例言”中提出“信、达、雅”三字，此后这一主张长期被中国译界奉为圭臬。（1）______，然而对“雅”的理解，历来众说纷纭。\n\n严复所谓的“雅”，主要指采用汉代以前的古雅文字。（2）______。后世译者则多将“雅”引申为译文的文采与风格，主张译文应与原作风格相称：原作质朴，译文便不宜刻意雕琢。\n\n由此可见，“信、达、雅”之所以历久弥新，（3）______。每一代译者都在其框架内注入新的理解，使之与时俱进。";
const XINDAYA_S = ["这在白话文尚未通行的时代，是为了让译作更易为当时的士大夫所接受", "因此，现代译者应当一律采用文言翻译", "并不在于其定义一成不变，而恰恰在于它留有阐释的空间", "“信”与“达”分别指忠实于原文与译文通顺，对此学界争议不大"];

const SHELF =
  "去年，本市在十几个地铁站设立了“共享书架”。（1）______。乘客可以随手取一本书在车上阅读，看完后放回任意一个站点的书架即可，不需要办理任何手续。\n\n起初，不少人担心书会有借无还。（2）______：一年下来，书架上的书不但没有减少，还多了许多市民主动捐出的旧书。管理人员说，偶尔也有书丢失，但比例很低。\n\n如今，共享书架已经成为地铁站里一道温暖的风景。（3）______，也让这座城市多了一份书香。";
const SHELF_S = ["事实却出人意料", "它不仅让乘客的通勤时间变得更加充实", "书架上摆放着小说、散文、科普读物等各类图书", "所以地铁公司决定向借书的乘客收取押金"];

const ORAL =
  "长期以来，历史书写主要依赖官方档案与文献典籍。（1）______。普通人的日常经验、情感与记忆，往往湮没于宏大叙事之中，鲜有记载。\n\n口述史的兴起，在一定程度上弥补了这一缺憾。研究者通过访谈亲历者，记录其对往事的回忆，使工人、农民、移民等群体得以“发声”。（2）______，这些口述材料常常能够揭示档案中未曾提及的细节，为理解历史提供新的视角。\n\n然而，口述史的局限亦不容忽视。记忆并非对往事的忠实录像，而是会随时间推移、个人立场乃至访谈情境而发生改变。（3）______，方能去伪存真，充分发挥其史料价值。";
const ORAL_S = ["因此，研究者须将口述材料与文献、实物等相互印证", "然而，这些资料大多出自精英之手，关注的多为政治与军事要事", "由此可见，口述材料比档案更为可靠", "与冷冰冰的数字和条文相比"];

const readSent: Question[] = [
  // Dasar: petunjuk kata hubung yang jelas (然而, 却, 当然)
  fill(1, NOTES, NOTES_S, 1, 3, "这 merujuk pada kebiasaan mencatat dengan laptop yang dianggap banyak orang cepat dan mudah dicari; lalu 然而 (rán'ér) membalikkan arah: tulisan tangan justru membantu pemahaman."),
  fill(1, NOTES, NOTES_S, 2, 0, "Diawali 却 (què, namun): mengetik cepat sehingga mencatat kata demi kata (一字不差), tetapi jarang berhenti memikirkan maknanya. Ini dikontraskan dengan 手写则不同 di kalimat berikutnya."),
  fill(1, NOTES, NOTES_S, 3, 2, "Klausa sesudah rumpang (用电脑记笔记同样可以帮助理解) membutuhkan syarat dengan 如果 (rúguǒ): bila mencatat sambil merangkum dengan kata sendiri, laptop pun membantu. Kalimat «一定更好» terlalu mutlak dan bertentangan dengan 当然…并不意味着."),
  // Menengah: struktur paragraf (一是…二是…三是…, 只有…才)
  fill(2, SECOND, SECOND_S, 1, 1, "然而 mengontraskan pandangan lama (barang bekas = tanda kantong tipis, 囊中羞涩 náng zhōng xiū sè) dengan anak muda yang menganggapnya biasa; kalimat sesudahnya dibuka 这些年轻人, jadi «anak muda» harus sudah disebut di rumpang ini."),
  fill(2, SECOND, SECOND_S, 2, 3, "Bagian ini menjelaskan faktor kedua, 环保意识增强 (kesadaran lingkungan meningkat): barang yang berpindah tangan berkali-kali (多次流转 duō cì liúzhuǎn) berarti mengurangi pemborosan."),
  fill(2, SECOND, SECOND_S, 3, 0, "Pasangan 只有…才 (zhǐyǒu… cái): hanya bila platform memperketat verifikasi dan layanan purnajual, pasar barang bekas 才能 menjadi matang. Kalimat tentang harga yang «必然越来越高» tidak didukung teks."),
  // Mahir: esai akademik tentang teori terjemahan
  fill(3, XINDAYA, XINDAYA_S, 1, 3, "Kalimat sesudahnya berbunyi 然而对“雅”的理解，历来众说纷纭 (zhòng shuō fēn yún, pendapat beragam); jadi bagian ini harus menyatakan bahwa 信 dan 达 relatif tidak diperdebatkan."),
  fill(3, XINDAYA, XINDAYA_S, 2, 0, "Melanjutkan penjelasan 雅 versi Yan Fu (bahasa klasik pra-Han) dengan alasan historisnya: pembaca saat itu adalah 士大夫 (shìdàfū, kaum terpelajar). Kalimat «一律采用文言» bertentangan dengan tafsiran para penerjemah sesudahnya."),
  fill(3, XINDAYA, XINDAYA_S, 3, 2, "Menjawab 之所以历久弥新 (lì jiǔ mí xīn, tetap segar meski lama) dengan pola 不在于…而在于…; kalimat berikutnya (每一代译者都…注入新的理解) mendukung gagasan «ruang tafsir»."),
  // Tambahan Dasar: berita kota dengan petunjuk 起初, 不仅…也…
  fill(1, SHELF, SHELF_S, 1, 2, "Kalimat sesudahnya menjelaskan cara meminjam buku, jadi rumpang ini harus lebih dulu memperkenalkan isi rak: 摆放着小说、散文、科普读物等 (berisi novel, esai, buku sains populer, dan lain-lain)."),
  fill(1, SHELF, SHELF_S, 2, 0, "起初…担心 (awalnya khawatir) disusul kenyataan yang berbeda: 事实却出人意料 (kenyataannya justru di luar dugaan); titik dua (：) mengantar rinciannya. Kalimat tentang 押金 (uang jaminan) bertentangan dengan 不需要办理任何手续 (tanpa prosedur apa pun)."),
  fill(1, SHELF, SHELF_S, 3, 1, "Pasangan 不仅…也… (bùjǐn… yě…): rak buku bukan saja membuat waktu perjalanan 更加充实 (lebih berisi), 也让这座城市多了一份书香 (juga menambah suasana gemar membaca di kota)."),
  // Tambahan Mahir: esai historiografi
  fill(3, ORAL, ORAL_S, 1, 1, "Kalimat sesudahnya menyebut pengalaman orang biasa 湮没于宏大叙事 (tenggelam dalam narasi besar); maka rumpang ini menjelaskan sebabnya: arsip dan kitab 出自精英之手 (ditulis kaum elite) dan berfokus pada urusan politik serta militer."),
  fill(3, ORAL, ORAL_S, 2, 3, "与…相比 (dibandingkan dengan …) membuka perbandingan: dibanding angka dan pasal yang kaku (冷冰冰), bahan lisan 能够揭示…细节 (mampu mengungkap detail). Koma sesudah rumpang menunjukkan klausa ini belum selesai."),
  fill(3, ORAL, ORAL_S, 3, 0, "Ingatan bisa berubah, 因此 (karena itu) bahan lisan perlu 相互印证 (xiānghù yìnzhèng, saling dikonfirmasi) dengan dokumen dan benda; pola …方能… (barulah dapat) menutup kalimat. Kalimat «比档案更为可靠» bertentangan dengan paragraf tentang keterbatasan ingatan."),
];

// ---------- 阅读: 词语与成语 ----------

const PICK = "选择最恰当的词语填空。";
const GAP = "Pilih kata yang paling tepat untuk setiap rumpang.";

const readWord: Question[] = [
  // Dasar: chengyu dan kolokasi umum
  mc({ task: R_WORD, level: 1, prompt: `${PICK}\n面对突如其来的变故，她始终（　），有条不紊地安排好了一切。`, opts: ["镇定自若", "手足无措", "心不在焉", "自言自语"], explain: "镇定自若 (zhèndìng zìruò) = tetap tenang, cocok dengan 有条不紊 (yǒu tiáo bù wěn, teratur). 手足无措 = panik, 心不在焉 = melamun, 自言自语 = bicara sendiri." }),
  mc({ task: R_WORD, level: 1, prompt: "“那家老字号经营不善，生意一落千丈。”句中“一落千丈”的意思是：", opts: ["急剧下降", "慢慢好转", "一直很稳定", "突然搬走"], explain: "一落千丈 (yí luò qiān zhàng) = merosot tajam, biasanya tentang usaha, reputasi, atau nilai; cocok dengan 经营不善 (dikelola dengan buruk)." }),
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "这座古城[0]丰富的历史文化资源，大力发展文化旅游，不仅吸引了大量游客，[1]带动了当地居民就业，可谓[2]。",
    gaps: [
      ["凭借", "凭证", "借口", "借鉴"],
      ["而且", "但是", "否则", "因此"],
      ["一举两得", "得不偿失", "画蛇添足", "一事无成"],
    ],
    explain: "凭借 (píngjiè) = mengandalkan; 借鉴 = mengambil pelajaran dari, 凭证 = bukti tertulis. 不仅…而且 (bùjǐn… érqiě) berpasangan. 一举两得 (yì jǔ liǎng dé) = sekali tindak dua hasil: wisatawan datang dan lapangan kerja terbuka; 得不偿失 = rugi lebih besar dari untung.",
  }),
  // Menengah: kata kerja formal dan chengyu yang mirip
  mc({ task: R_WORD, level: 2, prompt: `${PICK}\n这份报告对调查数据（　）了深入的分析，结论令人信服。`, opts: ["进行", "举行", "实行", "施行"], explain: "对…进行分析 (duì… jìnxíng fēnxī) = melakukan analisis terhadap…. 举行 untuk acara (会议、比赛), sedangkan 实行/施行 untuk kebijakan atau peraturan." }),
  mc({ task: R_WORD, level: 2, prompt: `${PICK}\n他的发言虽然简短，却（　），一下子指出了问题的关键。`, opts: ["一针见血", "拐弯抹角", "滔滔不绝", "东拉西扯"], explain: "一针见血 (yì zhēn jiàn xiě) = langsung mengena inti, cocok dengan 指出了问题的关键. 拐弯抹角 = berbelit-belit, 滔滔不绝 = bicara tanpa henti (bertentangan dengan 简短), 东拉西扯 = ngalor-ngidul." }),
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "面对日益[0]的市场竞争，这家企业没有[1]，而是加大研发投入，不断推出新产品，[2]在行业中站稳了脚跟。",
    gaps: [
      ["激烈", "剧烈", "强烈", "热烈"],
      ["坐以待毙", "未雨绸缪", "锦上添花", "推陈出新"],
      ["从而", "况且", "何况", "尽管"],
    ],
    explain: "竞争激烈 (jìngzhēng jīliè) adalah kolokasi tetap; 剧烈 untuk gerakan atau rasa sakit, 热烈 untuk sambutan. 坐以待毙 (zuò yǐ dài bì) = diam menunggu kehancuran, cocok dengan 没有…而是加大投入; 推陈出新 justru sejalan dengan tindakannya sehingga tidak bisa dinegasikan. 从而 (cóng'ér) = sehingga, menyambung tindakan dengan hasilnya.",
  }),
  // Mahir: 书面语 dan chengyu akademik
  mc({ task: R_WORD, level: 3, prompt: `${PICK}\n鉴于该项目存在重大安全隐患，主管部门决定对其（　）叫停。`, opts: ["予以", "赋予", "授予", "寄予"], explain: "予以 (yǔyǐ) + kata kerja dua suku (予以叫停、予以批评) adalah gaya bahasa resmi = memberikan tindakan. 赋予 = memberi (makna/hak), 授予 = menganugerahkan (gelar), 寄予 = menaruh (harapan); ketiganya diikuti nomina, bukan kata kerja." }),
  mc({ task: R_WORD, level: 3, prompt: `${PICK}\n这位学者治学严谨，其论著引证翔实、考据精审，在学界（　）。`, opts: ["有口皆碑", "众说纷纭", "无人问津", "莫衷一是"], explain: "有口皆碑 (yǒu kǒu jiē bēi) = dipuji semua orang, cocok dengan 治学严谨 (zhìxué yánjǐn, cermat dalam keilmuan). 众说纷纭 dan 莫衷一是 = pendapat simpang siur, 无人问津 = tak ada yang peduli." }),
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "此次改革[0]于提升公共服务效率，[1]因涉及多个部门，协调难度颇大，[2]进展未如预期。有关方面表示，将广泛[3]各方意见，适时调整方案。",
    gaps: [
      ["着眼", "着想", "着陆", "着落"],
      ["然", "故", "乃", "亦"],
      ["以致", "以便", "以免", "借以"],
      ["听取", "听从", "夺取", "录取"],
    ],
    explain: "着眼于 (zhuóyǎn yú) = berfokus pada; 着想 dipakai dalam 为…着想. 然 (rán) = namun, gaya tulis untuk kontras; 故 = maka, 亦 = juga. 以致 (yǐzhì) = sehingga (akibat yang tidak diinginkan); 以便/以免 menyatakan tujuan. 听取意见 (tīngqǔ yìjiàn) = mendengarkan masukan; 听从 = menuruti perintah.",
  }),
  // Tambahan Dasar
  mc({ task: R_WORD, level: 1, prompt: `${PICK}\n他做事一向（　），接到任务马上动手，从不拖泥带水。`, opts: ["干脆利落", "优柔寡断", "犹豫不决", "粗心大意"], explain: "干脆利落 (gāncuì lìluo) = cekatan dan tegas, sejalan dengan 从不拖泥带水 (tidak pernah bertele-tele). 优柔寡断 dan 犹豫不决 = ragu-ragu, 粗心大意 = ceroboh." }),
  gap({
    task: R_WORD,
    level: 1,
    prompt: GAP,
    text: "本届城市马拉松共有三千多名志愿者参与服务。他们[0]在补给站、医疗点和终点区域，为选手递水、指路、提供帮助。一位志愿者说，虽然站了一整天很累，但看到选手们[1]地冲过终点，自己也觉得特别有[2]。",
    gaps: [
      ["分布", "分配", "分享", "分析"],
      ["兴高采烈", "无精打采", "垂头丧气", "漫不经心"],
      ["成就感", "好奇心", "自尊心", "方向感"],
    ],
    explain: "分布在 (fēnbù zài) = tersebar di berbagai tempat; 分配 = membagikan dan butuh objek. 兴高采烈 (xìng gāo cǎi liè) = gembira bersemangat; 无精打采/垂头丧气 = lesu atau putus asa, 漫不经心 = acuh tak acuh. 有成就感 (chéngjiùgǎn) = merasa puas karena berhasil berbuat sesuatu.",
  }),
  // Tambahan Menengah
  mc({ task: R_WORD, level: 2, prompt: `${PICK}\n这部悬疑片情节（　），观众直到最后一刻才猜出真相。`, opts: ["扑朔迷离", "一目了然", "平淡无奇", "千篇一律"], explain: "扑朔迷离 (pū shuò mí lí) = rumit dan membingungkan, cocok dengan 直到最后一刻才猜出 (baru tertebak di saat terakhir). 一目了然 = jelas sekilas pandang, 平淡无奇 = datar, 千篇一律 = seragam dan monoton." }),
  gap({
    task: R_WORD,
    level: 2,
    prompt: GAP,
    text: "这家百年老字号曾因产品老化、营销方式[0]而一度陷入困境。近年来，企业在[1]传统工艺的基础上，推出了一系列符合年轻人口味的新品，并借助直播等渠道扩大影响，销量[2]回升。业内人士认为，老字号要想焕发新生，既不能故步自封，也不能[3]，丢掉自身的特色。",
    gaps: [
      ["陈旧", "陈列", "陈述", "悠久"],
      ["坚守", "坚定", "坚强", "坚硬"],
      ["稳步", "稳重", "安稳", "稳妥"],
      ["盲目求新", "因循守旧", "墨守成规", "一成不变"],
    ],
    explain: "营销方式陈旧 (chénjiù) = cara pemasaran usang; 陈列 = memajang, 悠久 untuk sejarah yang panjang. 在坚守…的基础上 (jiānshǒu) = dengan tetap memegang teguh. 稳步回升 (wěnbù huíshēng) = naik kembali secara mantap; 稳重/稳妥 menggambarkan sifat orang atau cara kerja. Pola 既不能…也不能… menuntut dua kesalahan yang berlawanan: 故步自封 (terlalu kolot) dan 盲目求新 (asal mengejar yang baru); tiga pilihan lain bermakna sama dengan 故步自封.",
  }),
  // Tambahan Mahir
  mc({ task: R_WORD, level: 3, prompt: `${PICK}\n本次义卖活动所得款项，将悉数（　）山区学校改善教学设施。`, opts: ["用于", "致力", "着眼", "归咎"], explain: "悉数用于 (xīshù yòngyú) = seluruhnya digunakan untuk. 致力于 dan 着眼于 butuh 于 dan bermakna «berupaya» serta «berfokus», sedangkan 归咎 (guījiù) = menimpakan kesalahan." }),
  gap({
    task: R_WORD,
    level: 3,
    prompt: GAP,
    text: "[0]，人工智能在医学影像识别方面已展现出惊人的准确率，[1]其诊断结论仍须由医生审核确认。究其原因，一方面，算法的判断有赖于训练数据，[2]数据本身存在偏差，结论亦可能失准；另一方面，医疗决策关乎患者生命，一旦出现误诊，责任如何界定，仍[3]进一步明确。",
    gaps: [
      ["诚然", "果然", "居然", "依然"],
      ["但", "故", "则", "乃"],
      ["倘若", "尽管", "无论", "不论"],
      ["有待", "业已", "无须", "姑且"],
    ],
    explain: "诚然 (chéngrán) = memang benar, mengakui satu sisi sebelum berbalik dengan 但 (namun); 故/则/乃 bermakna «maka» sehingga tidak cocok untuk kontras. 倘若 (tǎngruò) = seandainya, berpasangan dengan 亦 (juga) pada akibatnya; 尽管 = meskipun, 无论/不论 butuh pilihan. 仍有待 (yǒudài) = masih perlu; 业已 = sudah, 姑且 = untuk sementara.",
  }),
];

// ---------- 写作: 图表作文 ----------

/** Tugas deskripsi grafik/tabel; data rekaan, sekitar 200 karakter. */
const chart = (level: Lv, prompt: string, table: string[][], points: string[], model: string, explain: string): Question => ({
  type: "write",
  task: W_CHART,
  level,
  prompt: `${prompt} Tulis uraian sekitar 200 karakter: gambarkan data utama, bandingkan, lalu tarik kesimpulan.`,
  table,
  unit: "karakter",
  minWords: 180,
  maxWords: 320,
  minutes: 15,
  checklist: ["Kalimat pembuka menyebut apa yang ditunjukkan data (从图表可以看出 / 该表反映了…).", ...points, "Angka dikutip dengan tepat beserta satuannya.", "Ada kesimpulan atau penjelasan singkat, tanpa mengulang semua angka."],
  model,
  explain,
});

const writeChart: Question[] = [
  // Dasar: satu tren atau satu pembagian
  chart(1, "Tabel berikut menunjukkan jumlah peminjaman e-book di perpustakaan umum sebuah kota (rekaan).", [
    ["年份", "电子书借阅量（万次）"],
    ["2019年", "12"],
    ["2020年", "20"],
    ["2021年", "29"],
    ["2022年", "37"],
    ["2023年", "46"],
  ], ["Menyebut tren keseluruhan (逐年上升).", "Menyebut titik awal dan akhir serta besar perubahannya."],
    "从图表可以看出，2019年至2023年，某市公共图书馆电子书的借阅量呈逐年上升的趋势。2019年，电子书借阅量仅为12万次，此后每年增长8万至9万次，到2023年已达到46万次，将近2019年的四倍。\n电子书借阅量快速增长，主要有两方面的原因。一是智能手机和平板电脑十分普及，读者随时随地都能阅读；二是借阅电子书不受开馆时间限制，手续也十分方便。由此可见，电子阅读在图书馆服务中正占据越来越重要的地位。",
    "呈…趋势 (chéng… qūshì) = menunjukkan tren; 逐年上升 (zhúnián shàngshēng) = naik dari tahun ke tahun; 将近…倍 (jiāngjìn… bèi) = hampir … kali lipat (46 ÷ 12 ≈ 3,8)."),
  chart(1, "Tabel berikut menunjukkan hasil survei terhadap 500 mahasiswa sebuah universitas tentang lama pemakaian ponsel per hari (rekaan).", [
    ["每天使用手机时间", "所占比例"],
    ["不足2小时", "15%"],
    ["2至4小时", "35%"],
    ["4至6小时", "32%"],
    ["6小时以上", "18%"],
  ], ["Mengurutkan kelompok dari yang terbesar ke terkecil (最多…其次…最少).", "Menggabungkan angka untuk kesimpulan (mis. setengah responden lebih dari 4 jam)."],
    "这是一项针对某高校500名学生的调查。从图表可以看出，每天使用手机2至4小时的学生最多，占35%；其次是4至6小时，占32%；6小时以上的占18%；不足2小时的最少，只有15%。\n由此可见，85%的学生每天使用手机超过2小时，而每天使用4小时以上的学生正好占一半。手机已经成为大学生学习和生活中不可缺少的工具，但长时间使用也可能影响学习和健康。因此，大学生应该合理安排使用手机的时间。",
    "其次 (qícì) = berikutnya; 占 (zhàn) = menempati (persentase). 32% + 18% = 50%, jadi 正好占一半 (tepat setengah); 100% − 15% = 85% memakai lebih dari dua jam."),
  // Menengah: perbandingan dua waktu atau dua seri
  chart(2, "Tabel berikut membandingkan pilihan moda perjalanan warga sebuah kota pada dua tahun (rekaan).", [
    ["出行方式", "2015年", "2023年"],
    ["私家车", "38%", "30%"],
    ["公交和地铁", "35%", "41%"],
    ["自行车（含共享单车）", "12%", "18%"],
    ["步行", "10%", "8%"],
    ["其他", "5%", "3%"],
  ], ["Menyebut perubahan peringkat (公交和地铁 menggantikan 私家车 sebagai pilihan utama).", "Memakai 百分点 untuk selisih persentase dan membedakan naik/turun."],
    "图表对比了某市2015年和2023年居民出行方式的变化。总体来看，绿色出行的比例明显上升。\n具体而言，乘坐公交和地铁的比例从35%升至41%，取代私家车，成为居民最主要的出行方式；骑自行车的比例由12%增至18%，增长了一半。与此相反，私家车出行的比例从38%降到30%，减少了8个百分点，降幅在各种方式中最大。此外，步行和其他方式的比例也略有下降。\n这一变化可能与公共交通线路的增加和共享单车的普及有关。这说明，完善公共交通设施能有效引导市民选择绿色出行。",
    "百分点 (bǎifēndiǎn) = poin persentase (38% → 30% turun 8 poin). 取代 (qǔdài) = menggantikan; 增长了一半 = naik separuhnya (12 → 18). 与此相反 (yǔ cǐ xiāngfǎn) = sebaliknya."),
  chart(2, "Tabel berikut menunjukkan penjualan daring dan luring sebuah perusahaan per kuartal dalam satu tahun (rekaan).", [
    ["季度", "线上销售额（万元）", "线下销售额（万元）"],
    ["第一季度", "120", "200"],
    ["第二季度", "150", "190"],
    ["第三季度", "180", "170"],
    ["第四季度", "240", "160"],
  ], ["Menggambarkan dua tren yang berlawanan dan titik persilangannya (第三季度).", "Membandingkan total setahun (线下 720, 线上 690)."],
    "从图表可以看出，某公司全年线上与线下销售额呈现出截然相反的走势。\n线上销售额逐季攀升，从第一季度的120万元增长到第四季度的240万元，翻了一番，其中第四季度增长最快，比上一季度增加了60万元。线下销售额则持续下滑，从200万元降至160万元，减少了20%。第三季度，线上销售额首次超过线下。不过，从全年总额来看，线下（720万元）仍略高于线上（690万元）。\n由此可见，线上渠道已成为该公司新的增长点。公司应加大线上投入，同时设法改善线下门店的体验，使两种渠道优势互补。",
    "截然相反 (jiérán xiāngfǎn) = bertolak belakang; 翻了一番 (fānle yì fān) = menjadi dua kali lipat; 首次超过 (shǒucì chāoguò) = pertama kali melampaui (180 > 170 pada kuartal ketiga)."),
  // Mahir: banyak variabel, laju pertumbuhan, register akademik
  chart(3, "Tabel berikut menunjukkan cara membaca utama warga sebuah kota menurut kelompok usia (rekaan, tiap baris berjumlah 100%).", [
    ["年龄段", "纸质书", "电子书", "有声书"],
    ["18至30岁", "28%", "52%", "20%"],
    ["31至45岁", "40%", "42%", "18%"],
    ["46至60岁", "58%", "27%", "15%"],
    ["60岁以上", "71%", "9%", "20%"],
  ], ["Menyebut hubungan antara usia dan cara membaca (随…而…).", "Menyoroti pola yang tidak biasa (有声书 relatif stabil, tertinggi pada kelompok termuda dan tertua).", "Memberi dugaan penyebab dengan bahasa hati-hati (或可归因于…)."],
    "该表反映了某市不同年龄段居民主要阅读方式的分布情况。总体而言，阅读方式与年龄密切相关。\n纸质书的比例随年龄增长而显著上升，在18至30岁群体中仅为28%，在60岁以上群体中则高达71%。电子书的情况恰恰相反，在18至30岁群体中占52%，居各方式之首，而在60岁以上群体中仅占9%。值得注意的是，有声书的比例在各年龄段之间差异不大，均在15%至20%之间，其中最年轻与最年长的两个群体均为20%。\n上述差异或可归因于两方面：一是年轻人对电子设备更为熟悉；二是有声书无须长时间注视屏幕或纸面，既适合通勤途中的年轻人，也适合视力下降的老年人。鉴于此，公共文化机构在提供阅读服务时，宜针对不同群体有所侧重。",
    "随…而… (suí… ér…) = seiring dengan…; 居…之首 (jū… zhī shǒu) = menempati urutan pertama; 或可归因于 (huò kě guīyīn yú) = barangkali dapat dikaitkan dengan, cara hati-hati menyatakan sebab."),
  chart(3, "Tabel berikut menunjukkan perkembangan e-commerce pedesaan di sebuah provinsi (rekaan).", [
    ["年份", "网店数量（万家）", "网络零售额（亿元）", "从业人数（万人）"],
    ["2019年", "3.2", "85", "21"],
    ["2020年", "4.1", "112", "26"],
    ["2021年", "4.8", "140", "30"],
    ["2022年", "5.3", "158", "32"],
    ["2023年", "5.6", "167", "33"],
  ], ["Membedakan skala (规模) dan laju pertumbuhan (增速): semua naik, tetapi pertumbuhannya melambat.", "Menghitung laju pertumbuhan atau pertambahan tahunan dengan benar.", "Saran yang logis dari data (dari «量» ke «质»)."],
    "该表呈现了某省2019年至2023年农村电商的发展情况。总体来看，各项指标均持续增长，但增速明显放缓。\n就规模而言，网店数量由3.2万家增至5.6万家，网络零售额由85亿元增至167亿元，接近翻番，从业人数亦从21万人增至33万人。就增速而言，网络零售额2020年同比增长约32%，2021年约为25%，2022年降至约13%，2023年仅约6%；网店数量的年增量也从0.9万家逐年缩减至0.3万家。\n究其原因，早期的高速增长得益于基础设施的完善和政策扶持，而随着市场渐趋饱和，单纯依靠扩大规模已难以为继。鉴于此，该省宜着力提升产品品质、打造地方品牌，以实现由“量”到“质”的转变。",
    "增速放缓 (zēngsù fànghuǎn) = laju pertumbuhan melambat; 同比 (tóngbǐ) = dibanding periode yang sama tahun sebelumnya (112 ÷ 85 ≈ 1,32); 接近翻番 = hampir dua kali lipat; 难以为继 (nányǐ wéijì) = sulit dipertahankan."),
];

// ---------- 写作: 议论文 ----------

const essay = (level: Lv, title: string, len: number, min: number, max: number, minutes: number, points: string[], model: string): Question => ({
  type: "write",
  task: W_ESSAY,
  level,
  prompt: `Tulis esai argumentatif sekitar ${len} karakter dengan judul 「${title}」. Nyatakan pendapat dengan jelas, kembangkan dengan alasan dan contoh, tanggapi pandangan lain, lalu simpulkan.`,
  unit: "karakter",
  minWords: min,
  maxWords: max,
  minutes,
  checklist: ["Pendapat jelas di paragraf pertama.", ...points, "Kesimpulan menegaskan kembali pendapat tanpa sekadar mengulang.", `Panjang sekitar ${len} karakter.`],
  model,
});

const writeEssay: Question[] = [
  // Dasar: topik dekat dengan kehidupan, struktur 首先…其次…
  essay(1, "旅行一定要去远方吗？", 400, 350, 500, 35, ["Dua alasan, salah satunya dengan contoh pengalaman pribadi.", "Mengakui sisi lain (当然…但是…) sebelum menutup."],
    "旅行一定要去远方吗？我认为不一定。旅行的价值，不在于走得多远，而在于能否用新的眼光看世界。\n首先，远方固然有迷人的风景，但长途旅行往往花费大、时间长，并不是每个人都能经常实现。如果把旅行等同于“去远方”，很多人就只能一年盼一次假期，平时的生活反而变得单调乏味。\n其次，身边同样有值得发现的地方。我曾经在自己住了十几年的城市里，花一个周末走访老街区。我第一次走进那些藏在小巷里的老字号，听店主讲这条街几十年来的变化，才发现自己对这座城市其实知之甚少。那次“近处的旅行”给我的收获，并不比出国旅游少。\n当然，我并不反对去远方。不同的文化、陌生的环境，确实能开阔眼界。但是，如果缺少好奇心，即使走遍天下，也可能只是拍了一堆照片而已。\n总之，旅行的意义在于发现和感受。只要怀着一颗好奇的心，远方和身边都可以成为旅行的目的地。"),
  essay(1, "大学生应该做兼职吗？", 400, 350, 500, 35, ["Tiga alasan yang tersusun (第一…第二…第三…).", "Menyebut syarat atau batasnya (不能影响学业)."],
    "大学生应不应该做兼职？对此，人们看法不一。在我看来，只要安排得当，适度做兼职对大学生利大于弊。\n第一，兼职可以帮助大学生提前了解社会。校园生活相对单纯，而在工作中，学生需要遵守规章制度，和不同的人打交道，处理各种意想不到的问题。这些经历是课堂上很难学到的。\n第二，兼职能培养独立意识和责任感。自己挣钱的过程，会让人明白每一分钱都来之不易，从而更加珍惜父母的付出，也学会合理消费。\n第三，有些兼职与专业相关，能让学生把理论用于实践。比如学新闻的同学去报社实习，学外语的同学做翻译，都能加深对专业的理解，为将来就业打下基础。\n当然，兼职不能影响学业。如果为了赚钱而经常旷课，甚至熬夜工作，就本末倒置了。因此，大学生应根据自己的时间和精力，选择合适的兼职。\n总而言之，学业是大学生的首要任务，兼职是有益的补充。处理好二者的关系，大学生活才会更加充实。"),
  // Menengah: isu kebijakan dan budaya, sikap bersyarat
  essay(2, "城市应该限制私家车吗？", 500, 420, 650, 40, ["Sikap bersyarat yang jelas (有必要，但不能一刀切).", "Tiga argumen: manfaat, prasyarat, dan keadilan bagi kelompok tertentu.", "Usulan konkret (mis. 换乘停车场, 差别化管理)."],
    "城市规模不断扩大，交通拥堵、停车难、空气污染等问题也随之而来。于是，有人主张通过限行、提高停车费等手段限制私家车。对此，我认为限制私家车有其必要性，但不能“一刀切”，而应与改善公共交通同步推进。\n首先，适度限制私家车是缓解城市病的有效途径。私家车人均占用的道路资源远多于公交车和地铁。在道路资源有限的情况下，如果放任私家车无节制地增长，拥堵只会愈演愈烈，最终每个人的出行效率都会下降。\n其次，限制必须以完善的替代方案为前提。如果公交线路少、班次间隔长，地铁站离家很远，那么限制私家车只会给市民带来不便，甚至引发不满。所以政府在出台限制措施的同时，更应加大对公共交通的投入，优化线路，打通“最后一公里”，让人们愿意主动放弃开车。\n再次，政策应兼顾不同群体的实际需要。对于老人、残障人士以及住在偏远地区、通勤距离较长的居民来说，私家车往往不是奢侈品，而是必需品。对此，可以采取差别化管理，例如为特殊群体发放通行许可，在郊区建设换乘停车场等。\n综上所述，限制私家车不是目的，而是手段。只有疏堵结合、以人为本，才能让城市交通既顺畅又公平。"),
  essay(2, "传统节日需要创新吗？", 500, 420, 650, 40, ["Argumen historis (tradisi selalu berubah) dan contoh konkret inovasi yang berhasil.", "Batas inovasi: makna inti perayaan tidak boleh hilang.", "Chengyu yang tepat (舍本逐末, 历久弥新, dsb.)."],
    "每逢传统节日，总会出现一些新的过节方式：网上拜年、电子红包、国风灯会……对此，有人拍手叫好，也有人担心“年味”越来越淡。我认为，传统节日需要创新，但创新应当守住节日的文化内核。\n第一，创新是传统节日保持生命力的必然要求。任何传统都是在历史中不断演变的。古人过春节的方式与今天就有很大不同，可见节日习俗本来就不是一成不变的。如果只是一味地复制旧形式，节日很可能逐渐与现代生活脱节，年轻人也会失去参与的兴趣。\n第二，恰当的创新能让传统文化走进更多人的生活。比如，一些博物馆在中秋节推出线上猜灯谜活动，参与者不必出门，就能了解与节日有关的诗词和典故。这种形式既新颖又有文化含量，深受年轻人欢迎。\n第三，创新不能偏离节日的核心价值。春节的核心是团圆与辞旧迎新，中秋的核心是思念与团聚。如果所谓的创新只剩下商家的促销和网上的热闹，忘记了陪伴家人、表达祝福，那就是舍本逐末。\n总之，形式可以变，精神不能丢。只有在继承中创新、在创新中继承，传统节日才能历久弥新，真正活在人们的心中。"),
  // Mahir: topik abstrak, kutipan klasik, register 书面语
  essay(3, "论“无用之用”", 600, 500, 800, 45, ["Kutipan atau rujukan klasik dipakai dan dijelaskan, bukan sekadar ditempel.", "Argumen berlapis (个人、学术、社会层面) dengan contoh yang tepat.", "Menanggapi salah paham (并非否定实用) dan memakai 书面语 (亦、皆、倘若、唯有…方…)."],
    "《庄子》中有“人皆知有用之用，而莫知无用之用也”之说。在功利色彩日渐浓厚的社会中，这句古语颇值得深思。所谓“无用之用”，是指那些看似不能带来直接收益的事物，往往蕴含着更为深远的价值。\n从个人层面而言，“无用”的爱好恰恰是精神世界的根基。读诗、习字、观星、听曲，皆难以折算为分数或薪酬，却能涵养心性，使人在纷繁的事务中保有一份从容。倘若人生只剩下可量化的目标，人便容易沦为追逐指标的工具，一旦目标落空，内心亦随之失去依托。\n从学术层面而言，基础研究的意义常常在多年后方才显现。诸多改变世界的发明，皆源于当初被视为“无用”的纯粹探索。数学家研究数论之时，未必能预见其日后在密码学中的应用。若一味以短期效益衡量研究价值，无异于竭泽而渔，最终损害的是创新的源头。\n从社会层面而言，文化与艺术虽不直接创造物质财富，却塑造着一个民族的精神气质与凝聚力。一座城市若只有高楼与工厂，而无博物馆、剧院与书店，纵然繁华，亦不免失之单调。\n当然，强调“无用之用”，并非否定实用的价值，更不是为懒散寻找借口。实用解决的是“如何生存”，而“无用”回答的是“为何而活”。二者相辅相成，缺一不可。\n综上所述，我们在追求效率与收益的同时，理应为“无用”留出一席之地。唯有如此，个人方能活得丰盈，社会方能行稳致远。"),
  essay(3, "论规则与自由", 600, 500, 800, 45, ["Membantah anggapan umum (规则与自由水火不容) dengan argumen yang runtut.", "Contoh dari bidang berbeda (lalu lintas, puisi klasik, dsb.) dan sisi kritis (规则亦须接受审视).", "Penutup yang mengangkat gagasan ke tingkat lebih tinggi, misalnya kutipan 从心所欲，不逾矩."],
    "规则与自由，常被视为一对矛盾：规则意味着约束，自由意味着摆脱约束。然而，细加审视便会发现，二者并非水火不容，规则恰恰是自由得以实现的前提。\n首先，没有规则的“自由”只能是少数强者的自由。试想，若交通无规则可循，人人随心所欲地行驶，道路上便只剩下强行抢道者的“自由”，而守序者寸步难行。正是红绿灯与车道线的存在，才使每一位出行者都能安全、有序地抵达目的地。由此可见，规则所约束的，是对他人自由的侵犯，而非自由本身。\n其次，规则为创造提供了框架。格律诗对平仄、对仗有着严格的要求，却并未束缚杜甫、李商隐等诗人的才情；恰恰相反，他们在方寸之间腾挪变化，留下了千古传诵的佳作。在体育、艺术乃至科学研究中，规则往往不是创造的牢笼，而是创造的舞台。\n再次，规则本身亦须接受审视。规则一旦脱离其初衷，沦为僵化的教条，甚至成为维护少数人利益的工具，便会反过来扼杀自由。因此，健全的社会不仅需要人们遵守规则，更需要合理的机制，使不合理的规则得以及时修正。规则因人而立，亦当因时而变。\n诚然，个人在规则面前难免感到受限。但真正成熟的自由，并非随心所欲，而是孔子所说的“从心所欲，不逾矩”，即在理解规则的基础上，达到内在意愿与外在规范的统一。\n总而言之，规则与自由相辅相成。唯有在良善的规则之下，自由方能落到实处、行之久远。"),
];

// ---------- 翻译: 笔译 (bahasa Indonesia → Mandarin) ----------

const translate = (level: Lv, source: string, min: number, max: number, minutes: number, checklist: string[], model: string, explain: string): Question => ({
  type: "write",
  task: T_WRITE,
  level,
  prompt: "Terjemahkan teks berikut ke dalam bahasa Mandarin tulis yang baku dan wajar. Pertahankan isi dan nada aslinya; jangan menambah atau menghilangkan informasi.",
  passage: source,
  unit: "karakter",
  minWords: min,
  maxWords: max,
  minutes,
  checklist: [...checklist, "Semua informasi teks sumber ada, tanpa tambahan.", "Tanda baca Mandarin (，。、；) dipakai dengan benar."],
  model,
  explain,
});

const writeTrans: Question[] = [
  // Dasar: kalimat sehari-hari, pola umum
  translate(1, "Banyak anak muda lebih suka berbelanja secara daring karena praktis dan hemat waktu. Namun, sebagian orang lanjut usia masih khawatir tentang keamanan pembayaran.", 35, 80, 8,
    ["«lebih suka berbelanja daring» → 更喜欢网上购物.", "«praktis dan hemat waktu» → 既方便又节省时间.", "«khawatir tentang keamanan pembayaran» → 担心支付是否安全 / 担心支付安全问题."],
    "很多年轻人更喜欢网上购物，因为既方便又节省时间。不过，一些老年人仍然担心支付是否安全。",
    "既…又… (jì… yòu…) = sekaligus; 仍然 (réngrán) = masih. «Orang lanjut usia» → 老年人, bukan 父母 (orang tua dalam arti ayah-ibu)."),
  translate(1, "Festival kuliner tahunan di kota ini menarik ribuan pengunjung. Selain mencicipi makanan khas daerah, pengunjung juga dapat belajar memasak langsung dari koki setempat.", 40, 90, 8,
    ["«tahunan» → 一年一度的.", "«ribuan pengunjung» → 成千上万的游客 / 数千名游客.", "«selain…juga…» → 除了…还…."],
    "这座城市一年一度的美食节吸引了成千上万的游客。除了品尝地方特色美食，游客还可以跟当地厨师现场学做菜。",
    "一年一度 (yì nián yí dù) = setahun sekali; 品尝 (pǐncháng) = mencicipi; 现场 (xiànchǎng) = di tempat, padanan «langsung» dalam konteks ini."),
  // Menengah: paragraf dengan sebab-akibat dan saran
  translate(2, "Kerja jarak jauh memberi karyawan keleluasaan dalam mengatur waktu, tetapi juga mengaburkan batas antara pekerjaan dan kehidupan pribadi. Banyak orang mendapati dirinya masih membalas surel kantor hingga larut malam. Para ahli menyarankan agar perusahaan menetapkan aturan yang jelas tentang jam kerja.", 65, 130, 12,
    ["«kerja jarak jauh» → 远程办公.", "«mengaburkan batas» → 模糊了…的界限.", "«menyarankan agar perusahaan…» → 专家建议企业…; «menetapkan aturan» → 制定规定."],
    "远程办公让员工能够更灵活地安排时间，但也模糊了工作与私人生活之间的界限。不少人发现自己到了深夜还在回复工作邮件。专家建议，企业应当就工作时间制定明确的规定。",
    "模糊 (móhu) bisa menjadi kata kerja: 模糊了界限 = mengaburkan batas. 就…制定规定 (jiù… zhìdìng guīdìng) = menetapkan aturan mengenai…, gaya formal."),
  translate(2, "Batik bukan sekadar kain bermotif. Setiap motif menyimpan makna dan cerita tentang daerah asalnya. Sejak diakui UNESCO sebagai Warisan Budaya Takbenda pada tahun 2009, batik semakin dikenal di dunia internasional, dan banyak anak muda Indonesia kembali bangga mengenakannya.", 80, 140, 12,
    ["«bukan sekadar» → 不仅仅是 / 并非只是.", "«Warisan Budaya Takbenda» → 非物质文化遗产; UNESCO → 联合国教科文组织.", "«bangga mengenakannya» → 以穿…为荣 / 自豪地穿…."],
    "印尼蜡染（巴迪克）不仅仅是一块带有图案的布。每一种图案都蕴含着其发源地的意义和故事。自2009年被联合国教科文组织列入人类非物质文化遗产代表作名录以来，蜡染在国际上的知名度不断提高，许多印尼年轻人也重新以穿蜡染服饰为荣。",
    "蕴含 (yùnhán) = mengandung (makna); 自…以来 (zì… yǐlái) = sejak…; 以…为荣 (yǐ… wéi róng) = bangga akan…. Batik boleh disebut 蜡染 atau 巴迪克."),
  // Mahir: register kebijakan dan akademik, 书面语
  translate(3, "Mengingat dampak perubahan iklim yang kian nyata, pemerintah daerah perlu memasukkan pertimbangan ketahanan iklim ke dalam setiap tahap perencanaan kota. Langkah-langkah seperti memperluas ruang terbuka hijau, memperbaiki sistem drainase, dan membatasi pembangunan di kawasan rawan banjir hendaknya tidak dipandang sebagai beban anggaran, melainkan sebagai investasi jangka panjang bagi keselamatan warga.", 85, 170, 15,
    ["«Mengingat…» → 鉴于…, pembuka resmi.", "«langkah-langkah seperti…» → 诸如…等举措.", "«tidak dipandang sebagai…melainkan sebagai…» → 不应被视为…而应被视为…; «kawasan rawan banjir» → 易涝地区 / 洪涝易发地区."],
    "鉴于气候变化的影响日益显现，地方政府有必要将气候适应能力纳入城市规划的各个环节。诸如扩大绿地面积、完善排水系统、限制在易涝地区开发建设等举措，不应被视为财政负担，而应被视为保障市民安全的长远投资。",
    "鉴于 (jiànyú) = mengingat; 纳入 (nàrù) = memasukkan ke dalam (sistem/rencana); 诸如…等 (zhūrú… děng) = seperti … dan sebagainya; 举措 (jǔcuò) = langkah kebijakan."),
  translate(3, "Bahasa daerah bukan hanya alat komunikasi, melainkan juga wadah pengetahuan lokal yang diwariskan lintas generasi. Ketika sebuah bahasa punah, hilang pula cara pandang yang khas terhadap alam dan masyarakat. Oleh karena itu, upaya pelestarian semestinya tidak berhenti pada pendokumentasian, tetapi juga mendorong penggunaan bahasa tersebut dalam keluarga dan sekolah.", 85, 160, 15,
    ["«bukan hanya…melainkan juga…» → 不仅是…更是….", "«diwariskan lintas generasi» → 世代相传的; «wadah» → 载体.", "«tidak berhenti pada…» → 不应止步于…."],
    "地方语言不仅是交际工具，更是世代相传的地方性知识的载体。一种语言一旦消亡，随之消失的还有一种观察自然与社会的独特视角。因此，保护工作不应止步于记录整理，还应鼓励人们在家庭和学校中使用这种语言。",
    "载体 (zàitǐ) = wadah/pembawa; 一旦…随之… (yídàn… suízhī…) = begitu …, ikut pula …; 止步于 (zhǐbù yú) = berhenti pada tahap."),
];

// ---------- 翻译: 口译 (terjemahan lisan dari teks bahasa Indonesia) ----------

const interpret = (level: Lv, source: string, prep: number, sec: number, checklist: string[], model: string): Question => ({
  type: "speak",
  task: T_SPEAK,
  level,
  prompt: "Baca teks bahasa Indonesia berikut sekilas, lalu terjemahkan secara lisan ke dalam bahasa Mandarin (视译).",
  passage: source,
  prepSeconds: prep,
  speakSeconds: sec,
  checklist: [...checklist, "Lancar tanpa berhenti lama; boleh menyusun ulang kalimat asal maknanya utuh."],
  model,
});

const speakTrans: Question[] = [
  // Dasar: pengumuman dan percakapan singkat
  interpret(1, "Selamat datang di kota kami. Hari ini kita akan mengunjungi pasar tradisional dan museum sejarah. Silakan ikuti pemandu dan jangan lupa membawa air minum.", 20, 40,
    ["Sapaan 欢迎来到…", "Rencana kunjungan: 传统市场 dan 历史博物馆.", "Imbauan dengan 请… dan 别忘了…."],
    "欢迎来到我们的城市。今天我们将参观传统市场和历史博物馆。请跟着导游走，别忘了带饮用水。"),
  interpret(1, "Terima kasih atas undangan Anda. Sayangnya, saya ada rapat penting pada hari Jumat. Bolehkah pertemuan kita diundur ke minggu depan?", 20, 40,
    ["Ucapan terima kasih yang sopan (谢谢您的邀请).", "«Sayangnya» → 很遗憾 / 不巧.", "Permintaan menunda: 能不能推迟到下周 / 改到下周."],
    "谢谢您的邀请。很遗憾，我星期五有一个重要的会议。我们的见面能不能推迟到下周？"),
  // Menengah: presentasi produk dan hasil survei
  interpret(2, "Produk baru kami dirancang khusus untuk pengguna lanjut usia. Tombolnya besar, suaranya jelas, dan pengoperasiannya sederhana. Kami berharap produk ini dapat membantu mereka tetap terhubung dengan keluarga.", 30, 50,
    ["«dirancang khusus untuk» → 专门为…设计的.", "Tiga ciri singkat dan sejajar: 按键大、声音清晰、操作简单.", "«tetap terhubung» → 保持联系."],
    "我们的新产品是专门为老年用户设计的。按键大、声音清晰、操作简单。我们希望这款产品能帮助他们与家人保持联系。"),
  interpret(2, "Menurut hasil survei kami, sebagian besar wisatawan memilih tujuan wisata berdasarkan ulasan di media sosial. Karena itu, kami akan memperkuat promosi daring dan meningkatkan kualitas layanan di lokasi.", 30, 50,
    ["«menurut hasil survei» → 调查结果显示 / 根据调查.", "«ulasan di media sosial» → 社交媒体上的评价.", "Dua rencana dengan 将 dan 并: 加强线上宣传，并提高服务质量."],
    "我们的调查结果显示，大部分游客是根据社交媒体上的评价来选择旅游目的地的。因此，我们将加强线上宣传，并提高景区的服务质量。"),
  // Mahir: pidato resmi dan presentasi akademik
  interpret(3, "Atas nama pemerintah daerah, saya menyampaikan penghargaan yang setinggi-tingginya kepada delegasi yang telah hadir. Kerja sama di bidang pendidikan dan kebudayaan antara kedua kota telah membuahkan hasil yang menggembirakan. Kami berharap kemitraan ini terus diperdalam demi kemajuan bersama.", 45, 60,
    ["Pembuka resmi 我谨代表… dan 莅临 untuk «hadir».", "«membuahkan hasil yang menggembirakan» → 取得了令人欣喜的成果.", "«diperdalam demi kemajuan bersama» → 进一步深化…，以实现共同发展."],
    "我谨代表地方政府，向莅临的代表团表示最崇高的敬意和衷心的感谢。两市在教育和文化领域的合作已经取得了令人欣喜的成果。我们希望进一步深化这一伙伴关系，以实现共同发展。"),
  interpret(3, "Penelitian ini menunjukkan bahwa faktor ekonomi saja tidak cukup untuk menjelaskan pola migrasi di wilayah tersebut. Jaringan kekerabatan dan pertimbangan pendidikan anak ternyata memainkan peran yang tidak kalah penting. Temuan ini kiranya dapat menjadi rujukan bagi perumusan kebijakan yang lebih tepat sasaran.", 45, 60,
    ["«faktor ekonomi saja tidak cukup» → 仅凭经济因素不足以….", "«tidak kalah penting» → 同样重要 / 不可忽视.", "«kiranya dapat menjadi rujukan» → 或可为…提供参考; «tepat sasaran» → 更具针对性."],
    "本研究表明，仅凭经济因素不足以解释该地区的人口迁移模式。亲属网络以及对子女教育的考量同样发挥着不可忽视的作用。这一发现或可为制定更具针对性的政策提供参考。"),
];

// ---------- 口语: 应用读说 (membaca bahan praktis, lalu berbicara dalam situasi) ----------

const apply = (level: Lv, passage: string, prompt: string, prep: number, sec: number, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_APPLY,
  level,
  passage,
  prompt,
  prepSeconds: prep,
  speakSeconds: sec,
  checklist: [...checklist, "Register sesuai situasi dan lawan bicara; kalimat utuh dan runtut."],
  model,
});

const speakApply: Question[] = [
  // Dasar: pengumuman dan pesan kerja
  apply(1, "【通知】因系统升级，本馆将于本周六、周日闭馆两天。闭馆期间，自助还书机照常开放；已预约的图书，取书期限顺延三天。如有疑问，请拨打服务台电话。",
    "你的外国朋友看不懂这则通知，他周六想去图书馆还书，顺便取预约的书。请根据通知向他说明情况，并给他提出建议。", 60, 90,
    ["Menyebut tanggal tutup dan alasannya (系统升级).", "Menyebut 自助还书机 tetap buka dan batas ambil buku diperpanjang tiga hari.", "Saran konkret: Sabtu tetap bisa mengembalikan buku, buku pesanan diambil minggu depan."],
    "你周六去的话，图书馆是关门的，因为系统要升级，周六、周日两天都不开。不过你别担心，还书没问题，门口的自助还书机照常开放，你直接把书放进去就行。至于预约的书，取书的期限会往后推三天，所以你不用着急，下周再去取也来得及。要是还有不清楚的地方，可以打服务台的电话问一下。"),
  apply(1, "（王经理给你的留言）原定于周三上午十点与华新公司召开的项目会议，因我方技术负责人临时出差，需改至周五下午两点，地点不变，仍在公司三楼会议室。请你通知对方联系人刘女士，并向她表示歉意。另外，请提醒对方带上上次会议提到的预算方案。",
    "请根据王经理的留言，给刘女士打电话，说明会议变更的情况。", 60, 90,
    ["Sapaan dan perkenalan diri di telepon.", "Jadwal lama, jadwal baru, alasan perubahan, dan tempat yang tetap.", "Permintaan maaf dan pengingat untuk membawa 预算方案."],
    "刘女士，您好！我是王经理的助理小陈。打电话是想跟您说一下项目会议的事。原来定在周三上午十点的会，因为我们的技术负责人临时要出差，只好改到周五下午两点，地点不变，还是在我们公司三楼的会议室。给您添麻烦了，真不好意思。另外，麻烦您到时候把上次会议提到的预算方案带过来。您看周五下午的时间方便吗？"),
  // Menengah: menjelaskan aturan dan menangani keluhan
  apply(2, "【阳光社区垃圾分类新规】一、生活垃圾分为可回收物、厨余垃圾、有害垃圾和其他垃圾四类。二、厨余垃圾须去除包装袋后投放。三、每天投放时间为早上七点至九点、晚上六点至八点，其余时间投放点关闭。四、废旧电池、过期药品等有害垃圾，请投入小区门口的专用收集箱。",
    "你是社区志愿者。一位老人抱怨新规定太麻烦，因为他晚上十点下楼扔垃圾时，发现投放点已经关了。请根据上面的规定，耐心地向他解释，并提出可行的建议。", 90, 120,
    ["Menunjukkan empati sebelum menjelaskan aturan.", "Menyebut jam buang sampah dan alasan aturan dengan bahasa sederhana.", "Saran yang bisa dijalankan (mis. 前一天晚上分好类，早上出门时顺手扔)."],
    "大爷，您说得对，刚开始确实有点儿不习惯，给您添麻烦了。新规定是这样的，每天早上七点到九点、晚上六点到八点可以扔垃圾，别的时间投放点是关着的，主要是为了方便集中清运，也能保持楼下干净。我给您出个主意，您晚上可以先在家把垃圾分好，厨余垃圾记得把袋子去掉，第二天早上出门散步的时候顺手扔了，一点儿也不耽误。要是家里有旧电池、过期的药，就放到小区门口的专用箱子里。您要是哪天不方便下楼，也可以跟我们志愿者说一声，我们帮您想办法。"),
  apply(2, "【退换货说明】自签收之日起七日内，商品未经使用且包装完好的，可无理由退货；十五日内出现质量问题的，可换货或维修。定制类商品、贴身衣物不适用无理由退货。退货运费由买方承担，因质量问题退换的除外。",
    "你是网店客服。一位顾客买了一件定制的印字T恤，签收后第十天才打开，发现印的字有明显错误，要求无理由退货。请根据说明，向顾客解释并提出解决办法。", 90, 120,
    ["Permintaan maaf dan pengakuan atas masalah kualitas.", "Penjelasan bahwa barang custom tidak termasuk 无理由退货 dan sudah lewat tujuh hari.", "Solusi sesuai aturan: tukar atau cetak ulang dalam 15 hari, ongkos kirim ditanggung toko."],
    "您好，非常抱歉给您带来了不好的体验。我们先跟您说明一下，按照我们的退换货规定，定制类商品不适用无理由退货，而且无理由退货要在签收后七天之内申请。不过，您遇到的是印字错误，这属于质量问题，在签收十五天以内都是可以换货的。所以我们可以免费给您重新制作一件，来回的运费都由我们承担。麻烦您先拍一张印字部分的照片发给我们，我们确认以后马上安排。再次向您表示歉意。"),
  // Mahir: pengumuman resmi dan laporan lisan
  apply(3, "【城乡发展论坛日程调整说明】受台风影响，部分外地嘉宾航班取消。一、原定上午九点的主旨演讲推迟至下午两点；二、上午改为分论坛讨论，各分论坛地点见会场指示牌；三、两位无法到场的嘉宾将通过视频连线发言；四、午餐时间与地点不变；五、会后资料将统一发送至与会者的电子邮箱。",
    "你是论坛主持人。请在开幕时用正式、得体的语言向与会者说明日程调整的情况，并对给大家带来的不便表示歉意。", 120, 120,
    ["Pembukaan resmi (各位嘉宾、各位来宾) dan alasan perubahan.", "Kelima perubahan disampaikan runtut (首先…其次…此外…), tanpa ada yang terlewat.", "Permintaan maaf yang santun dan ungkapan resmi seperti 敬请谅解、感谢各位的理解与支持."],
    "各位嘉宾、各位来宾，大家上午好！受台风影响，部分外地嘉宾的航班被迫取消，因此本次论坛的日程需作相应调整，现向各位说明如下。首先，原定于上午九点举行的主旨演讲推迟至下午两点；其次，上午的时间改为分论坛讨论，各分论坛的具体地点请参见会场内的指示牌；第三，两位无法到场的嘉宾将通过视频连线的方式发言。此外，午餐的时间与地点保持不变，会议结束后，相关资料将统一发送至各位的电子邮箱。由此给大家带来的不便，我们深表歉意，敬请谅解。感谢各位的理解与支持！"),
  apply(3, "【员工满意度调查要点】参与人数共412人。满意度最高的三项依次为：同事关系、办公环境、福利待遇。满意度最低的三项依次为：晋升机会、跨部门沟通、加班安排。开放题中出现频率较高的建议包括：公开晋升标准、建立跨部门例会制度、减少临时性加班。",
    "你是人力资源部的职员。请在部门会议上用大约两分钟向领导口头汇报这次调查的要点，并提出一至两条改进建议。", 120, 120,
    ["Laporan singkat: jumlah responden, tiga aspek tertinggi, tiga aspek terendah.", "Merangkum saran karyawan dengan kata sendiri, bukan membaca daftar.", "Usulan yang konkret dan beralasan, dengan ungkapan resmi (建议…, 以便…)."],
    "各位领导，下面我简要汇报一下这次员工满意度调查的结果。本次调查共有四百一十二名员工参与。从结果来看，员工对同事关系、办公环境和福利待遇最为满意；相比之下，满意度最低的是晋升机会、跨部门沟通和加班安排这三项。在开放题中，大家提得比较多的建议有三条，一是公开晋升标准，二是建立跨部门的例会制度，三是减少临时性加班。针对这些问题，我们部门建议，首先尽快制定并公布明确的晋升标准，让员工对自己的发展有清晰的预期；其次，可以试行每月一次的跨部门例会，以便及时解决沟通不畅的问题。我的汇报就到这里，谢谢。"),
];

// ---------- 口语: 听说 (mendengar rekaman, lalu menanggapi) ----------

const hearSpeak = (level: Lv, audio: string, prompt: string, prep: number, sec: number, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_LISTEN,
  level,
  audio,
  prompt,
  prepSeconds: prep,
  speakSeconds: sec,
  checklist: ["Merangkum isi rekaman dengan tepat dan dengan kata-kata sendiri.", ...checklist],
  model,
});

const speakListen: Question[] = [
  // Dasar: saran kesehatan dan percakapan sehari-hari
  hearSpeak(1, "很多人习惯在睡前刷手机，一刷就是一两个小时。专家提醒，手机屏幕发出的光会影响睡眠，而不断刷新的内容又会让大脑一直处于兴奋状态。专家建议，睡前一小时最好放下手机，可以换成看纸质书或者听一些舒缓的音乐。",
    "录音中专家提出了什么建议？你自己睡前有什么习惯？请简单谈谈。", 30, 60,
    ["Menyebut dua alasan (cahaya layar dan otak tetap terjaga) serta saran sejam sebelum tidur.", "Menghubungkan dengan kebiasaan sendiri secara jujur dan konkret."],
    "专家认为，睡前刷手机对睡眠不好，一是屏幕的光会影响睡眠，二是不断刷新的内容让大脑一直很兴奋。所以专家建议睡前一小时放下手机，改成看纸质书或者听舒缓的音乐。说实话，我以前也有睡前刷手机的习惯，常常一不小心就到了半夜。后来我把手机放在客厅充电，睡前看二十分钟书，现在入睡比以前快多了。"),
  hearSpeak(1, "女：你怎么又点外卖了？男：工作太忙了，下班回来根本不想做饭。女：可外卖油大盐多，长期吃对身体不好。你可以周末花一两个小时多做几样菜，分装好放进冰箱，平时回来热一下就能吃。男：这倒是个办法，我这个周末试试。",
    "女的提出了什么办法？你觉得这个办法怎么样？请说明理由。", 30, 60,
    ["Menyebut masalah pria dan saran wanita (masak akhir pekan, dibagi per porsi, dipanaskan).", "Menilai saran itu dengan satu kelebihan dan satu kekurangan atau syarat."],
    "男的因为工作忙，下班后不想做饭，经常点外卖。女的建议他周末花一两个小时多做几样菜，分装好放进冰箱，平时回家热一下就能吃。我觉得这个办法挺实用的，既省时间，又比外卖健康，还能省钱。不过要注意，有些菜不适合放太久，比如绿叶菜，最好当天做当天吃。所以可以多做一些炖菜、肉类，蔬菜每天再简单炒一个。"),
  // Menengah: konsep kota dan wawancara pendidikan
  hearSpeak(2, "所谓15分钟生活圈，是指居民从家出发，步行15分钟左右，就能满足日常生活的基本需要，比如买菜、看病、上学、锻炼和休闲。这一理念的核心，是让城市的规划围绕人的步行尺度展开，而不是围绕汽车。实现这一目标，需要在社区周边合理布局菜市场、社区医院、学校和公园等设施，同时保证步行道路安全、连贯。",
    "请概括录音中15分钟生活圈的含义，并谈谈你所在的城市或社区是否具备这样的条件。", 60, 90,
    ["Definisi yang tepat (jalan kaki sekitar 15 menit, kebutuhan sehari-hari) dan intinya (berpusat pada pejalan kaki, bukan mobil).", "Penilaian kota sendiri dengan contoh fasilitas yang ada dan yang kurang."],
    "录音介绍的15分钟生活圈，是指居民从家里出发，走路15分钟左右就能解决买菜、看病、上学、锻炼这些日常需要。它的核心是城市规划要以人的步行为中心，而不是以汽车为中心。我住的社区基本具备这样的条件，走十分钟就有菜市场和小学，附近还有一个小公园。但是社区医院比较远，看病得坐车，而且有一段路没有人行道，晚上走起来不太安全。所以我觉得，我们社区如果能增加一个社区诊所，再把步行道修好，就是一个比较完整的15分钟生活圈了。"),
  hearSpeak(2, "男：您为什么提倡让孩子做家务？女：做家务不是为了减轻父母的负担，而是让孩子学会对家庭负责。一个从小参与家务的孩子，往往更懂得合作，也更能体谅别人的辛苦。男：可很多家长担心做家务会耽误学习。女：每天十几分钟，耽误不了什么。反倒是什么都替孩子包办，孩子长大以后，可能连照顾自己都成问题。",
    "受访者为什么提倡让孩子做家务？你是否同意她的观点？请说明理由。", 60, 90,
    ["Menyebut alasan narasumber (tanggung jawab, kerja sama, empati) dan jawabannya atas kekhawatiran orang tua.", "Sikap pribadi yang jelas dengan alasan atau contoh sendiri."],
    "受访者认为，让孩子做家务不是为了减轻父母的负担，而是让孩子学会对家庭负责，这样的孩子更懂得合作，也更能体谅别人。对于家长担心耽误学习的问题，她认为每天十几分钟并不会有影响，反而是父母什么都包办，孩子将来可能连自己都照顾不好。我很同意她的看法。我上大学住宿舍以后才发现，有的同学连衣服都不会洗，生活一团糟，学习也受到影响。可见，做家务其实是一种生活能力的培养，和学习并不矛盾。"),
  // Mahir: kuliah tentang media dan pariwisata warisan
  hearSpeak(3, "算法推荐使人们得以高效获取感兴趣的内容。然而，亦有学者担忧，长期只接触与自身观点相近的信息，人们的视野会日渐狭窄，形成所谓的信息茧房。不过，也有研究指出，信息茧房的形成并非算法单方面所致，用户自身的选择偏好同样难辞其咎。因此，打破茧房，既需要平台优化推荐机制，诸如适当推送多元的内容，亦需要个人有意识地拓展阅读的范围。",
    "请概述讲话者关于信息茧房的主要观点，并结合自身经验，谈谈个人应如何应对。", 60, 120,
    ["Rangkuman yang mencakup tiga hal: manfaat algoritma, risiko 信息茧房, dan bahwa penyebabnya juga pilihan pengguna.", "Strategi pribadi yang konkret, dengan register formal (诸如、亦、鉴于此)."],
    "讲话者首先肯定了算法推荐的作用，即帮助人们高效地获取感兴趣的内容。但他也指出，长期只接触观点相近的信息，可能使人视野日渐狭窄，形成信息茧房。值得注意的是，他认为茧房并非完全由算法造成，用户自身的选择偏好同样负有责任。因此，打破茧房需要平台与个人共同努力。就我个人而言，我曾发现自己的推荐页面几乎全是同一类话题。鉴于此，我采取了几项措施，一是每周有意识地阅读一两篇与自己观点相左的深度文章；二是关注不同领域的信息来源，诸如科学、历史类的媒体；三是对感兴趣的话题，尽量查阅原始资料，而非仅看评论。我认为，保持开放与自省，才是走出信息茧房的根本。"),
  hearSpeak(3, "文化遗产一旦被开发为旅游景点，便不可避免地面临保护与利用之间的张力。一方面，旅游收入可为遗产修缮提供资金，亦能让更多人认识遗产的价值；另一方面，过度的商业化可能导致原住民迁出、传统生活方式消失，遗产地沦为徒有其表的布景。有鉴于此，不少地方推行了游客限流、预约参观等措施，力求在二者之间寻得平衡。",
    "请概括录音所说的张力指的是什么，并就如何平衡遗产保护与旅游开发提出你的看法。", 60, 120,
    ["Menjelaskan 张力 sebagai tarik-menarik antara manfaat (dana, pengenalan nilai) dan risiko (komersialisasi, warga asli pindah).", "Usulan sendiri yang melampaui contoh dalam rekaman, dengan argumen berlapis."],
    "录音中所说的张力，是指遗产保护与旅游利用之间相互牵制的关系。一方面，旅游收入能为修缮提供资金，也能让更多人认识遗产的价值；另一方面，过度商业化可能使原住民迁出、传统生活方式消失，使遗产地沦为徒有其表的布景。对此，我认为除了限流和预约之外，还可以从以下两方面着手。其一，让原住民成为旅游开发的受益者，例如由居民经营民宿或担任讲解员，使他们愿意留下来，传统生活也得以延续。其二，将部分门票收入明确用于遗产修缮，并向社会公开账目。总之，开发应以保护为前提，唯有如此，遗产才能既活在当下，又传之后世。"),
];

// ---------- 口语: 读说 (membaca bahan, lalu menyampaikan pendapat) ----------

const readSpeak = (level: Lv, passage: string, prompt: string, prep: number, sec: number, checklist: string[], model: string): Question => ({
  type: "speak",
  task: S_READ,
  level,
  passage,
  prompt,
  prepSeconds: prep,
  speakSeconds: sec,
  checklist: ["Pendapat jelas di awal.", ...checklist, "Penutup yang merangkum."],
  model,
});

const speakRead: Question[] = [
  // Dasar: dua pandangan, pengalaman pribadi
  readSpeak(1, "有人认为，学外语最好的办法是出国留学，在语言环境中自然就能学会；也有人认为，只要方法得当，在国内同样可以学好外语。",
    "你同意哪种看法？请结合自己的经历说明理由。", 60, 90,
    ["Dua alasan, salah satunya dari pengalaman sendiri belajar bahasa Mandarin.", "Mengakui kelebihan pandangan lain."],
    "我比较同意第二种看法。首先，出国留学当然有语言环境，但如果总是和本国同学在一起，进步也不会太大。其次，学习资源很丰富，在国内也能找到很多练习机会。比如我学汉语的时候，每天听中文播客，还和中国朋友进行语言交换，口语提高得很快。当然，出国留学能更深入地了解当地文化，这一点是在国内很难做到的。总之，我认为方法比环境更重要。"),
  readSpeak(1, "某公司规定，员工下班后不得在工作群里发布工作安排，紧急情况除外。公司认为，这样可以保障员工的休息权。",
    "你怎么看这项规定？请谈谈它的好处和可能存在的问题。", 60, 90,
    ["Minimal satu manfaat dan satu masalah yang mungkin timbul.", "Saran perbaikan (mis. definisi 紧急情况 yang jelas)."],
    "我觉得这项规定总体上是好的。它的好处很明显，员工下班后能真正休息，不用一直盯着手机，第二天工作效率反而更高。不过，它也可能存在一些问题。比如什么算紧急情况，如果没有明确的标准，有的领导可能还是会把普通工作说成紧急的。另外，有些跨时区的工作确实需要下班后沟通。所以我建议，公司最好把紧急情况的范围写清楚，再给特殊岗位安排轮流值班。这样既能保障休息，又不影响工作。"),
  // Menengah: isu bahasa dan pilihan karier
  readSpeak(2, "网络流行语层出不穷，其中一些甚至出现在新闻标题和正式文件中。支持者认为，这体现了语言的活力；反对者则担心，流行语泛滥会冲击规范的汉语。",
    "你对网络流行语进入正式场合持什么态度？请举例说明。", 90, 120,
    ["Sikap bersyarat yang jelas, bukan hanya «setuju» atau «tidak setuju».", "Contoh konkret dan kriteria untuk membedakan yang pantas dan tidak."],
    "我的态度是有条件地接受。一方面，语言本来就是不断发展的，一些流行语表达准确、生命力强，进入正式场合是很自然的事。比如点赞这个词，原来只是网络用语，现在已经被广泛使用，意思也很清楚。另一方面，有很多流行语只是昙花一现，意思模糊，甚至带有低俗的色彩，如果随意用在新闻标题或正式文件中，会降低文本的严肃性，也会让不熟悉网络的人看不懂。所以我认为，判断的标准应该是这个词是否已经被大众普遍接受、意思是否明确。正式场合应当谨慎使用，宁缺毋滥。"),
  readSpeak(2, "在一次针对某市大学毕业生的小型调查中，有受访者表示，择业时“兴趣”比“收入”更重要；也有受访者坦言，在生活压力面前，收入才是首先要考虑的因素。",
    "你认为择业时兴趣和收入哪个更重要？如何兼顾二者？", 90, 120,
    ["Menimbang kedua faktor dengan alasan yang realistis.", "Cara konkret untuk menyeimbangkan keduanya (mis. tahapan karier)."],
    "我认为兴趣和收入都很重要，但在不同阶段，侧重点可以不一样。刚毕业的时候，如果经济压力比较大，先选择一份收入稳定的工作，并不丢人。毕竟只有生活有了保障，人才能从容地考虑自己的发展。但是，如果一份工作完全没有兴趣，人很容易产生倦怠，长期来看也很难做出成绩，收入自然也难以提高。所以我的建议是，在选择工作时，尽量在自己感兴趣的领域里找收入还不错的岗位。如果暂时做不到，也可以利用业余时间发展兴趣，等积累了经验和资源，再慢慢向感兴趣的方向转型。"),
  // Mahir: etika ilmu pengetahuan dan pertukaran budaya
  readSpeak(3, "基因编辑技术为治疗遗传性疾病带来了希望，但其在人类胚胎上的应用引发了巨大的伦理争议。有人主张设立严格的国际规范，以防技术滥用；亦有人认为，过度限制将阻碍科学进步，使患者错失治疗的机会。",
    "请就科技发展与伦理约束之间的关系发表你的看法，要求观点明确、论证有层次。", 120, 150,
    ["Argumen berlapis (首先…其次…再者…) yang menimbang kedua pandangan.", "Register 书面语 (鉴于、诸如、亦、予以) dan contoh atau prinsip konkret."],
    "我认为，科技发展与伦理约束并非对立关系，伦理约束恰恰是科技得以健康发展的保障。首先，基因编辑等技术一旦应用于人类胚胎，其影响可能延续至后代，且难以逆转。鉴于风险的不可逆性，设立严格的规范乃是对人类整体负责的表现。其次，伦理约束并不等于一概禁止。对于治疗严重遗传病的临床研究，可在充分评估、严格审批的前提下予以支持；而对于诸如“定制婴儿”之类以增强为目的的应用，则应明令禁止。如此区别对待，既能防范滥用，亦不至于让患者错失治疗的机会。再者，规范的制定不应只是科学家的事，还需要伦理学家、法律界乃至公众的广泛参与，以确保其公正性与公信力。总之，科学的进步离不开自由的探索，但这种自由应当以对生命的敬畏为边界。"),
  readSpeak(3, "《论语》有云：“君子和而不同。”在全球化背景下，不同文化之间的交流十分频繁，误解与冲突亦时有发生。",
    "请结合“和而不同”的含义，谈谈在跨文化交流中应持何种态度。", 120, 150,
    ["Menjelaskan makna 和而不同 dengan tepat (harmonis tanpa harus seragam).", "Penerapan pada komunikasi lintas budaya dengan contoh, termasuk batas toleransi.", "Kutipan klasik dipadukan dengan bahasa formal yang alami."],
    "“和而不同”出自《论语·子路》，意思是君子能够与他人和谐相处，却不必盲目附和，求的是和谐而非整齐划一。我认为，这一思想对跨文化交流颇具启示意义。首先，“和”要求我们尊重差异。不同文化在饮食、礼仪、价值观等方面各有其历史渊源，以自身标准评判他人，往往是误解的根源。比如，有的文化以直言为真诚，有的文化则以委婉为礼貌，若不了解这一点，便容易产生摩擦。其次，“不同”意味着保持自身的文化主体性。尊重他者并不等于丧失自我，在交流中坦诚表达自身立场，反而更能赢得对方的尊重。再者，和而不同并非无原则的包容，对于违背基本人权与公理的行为，仍须明辨是非。总而言之，唯有在尊重差异的基础上求同存异，不同文化方能美美与共，和谐共处。"),
];

export const hsk79Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...listenTf, ...listenLong, ...readText, ...readSent, ...readWord, ...writeChart, ...writeEssay, ...writeTrans, ...speakTrans, ...speakApply, ...speakListen, ...speakRead],
  taskGroups: [
    { name: "听力", tasks: [L_TF, L_LONG] },
    { name: "阅读", tasks: [R_READ, R_SENT, R_WORD] },
    { name: "写作", tasks: [W_CHART, W_ESSAY] },
    { name: "翻译", tasks: [T_WRITE, T_SPEAK] },
    { name: "口语", tasks: [S_APPLY, S_LISTEN, S_READ] },
  ],
  taskAlias: {
    听力: L_LONG,
    阅读理解: R_READ,
    成语: R_WORD,
    词语理解: R_WORD,
    词语辨析: R_WORD,
    病句: R_WORD,
    关联词: R_WORD,
    选词填空: R_WORD,
    议论文: W_ESSAY,
    "翻译（笔译）": T_WRITE,
    口译: T_SPEAK,
    观点表达: S_READ,
  },
};
