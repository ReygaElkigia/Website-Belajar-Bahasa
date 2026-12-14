import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal JLPT N5: bersama soal latihan, minimal 15 soal per jenis tugas, bertahap
 * dari Dasar ke Mahir dalam cakupan N5 (kanji dasar, bentuk です/ます, bentuk て,
 * 〜たい, 〜ている, 〜てもいい). Teks ditulis berspasi per frasa seperti soal N5.
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Item = [prompt: string, opts: string[], explain: string];

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const set = (task: string, level: Lv, items: Item[]): Question[] => items.map(([prompt, opts, explain]) => mc({ task, level, prompt, opts, explain }));

/** 言い換え類義: kalimat dengan bagian bertanda ⟨ ⟩, pilih kalimat yang maknanya paling dekat. */
const paraphrase = (level: Lv, items: Item[]): Question[] =>
  items.map(([s, opts, explain]) => mc({ task: "言い換え類義", level, prompt: `${s} Kalimat mana yang artinya paling dekat?`, opts, explain }));

/**
 * 文の組み立て: `frame` memuat tiga ＿＿ dan satu ★; `pieces` adalah keempat
 * potongan dalam urutan benar. Jawaban = potongan yang jatuh di posisi ★.
 */
const star = (level: Lv, frame: string, pieces: string[], meaning: string): Question => {
  const slots: string[] = frame.match(/＿＿|★/g) ?? [];
  const at = slots.indexOf("★");
  let k = 0;
  const full = frame.replace(/＿＿|★/g, () => pieces[k++]);
  return mc({
    task: "文の組み立て",
    level,
    prompt: `${frame} Potongan mana yang masuk ke ★?`,
    opts: [pieces[at], ...pieces.filter((_, i) => i !== at)],
    explain: `${full} (${meaning}) Urutannya ${pieces.join(" → ")}, jadi ★ = ${pieces[at]}.`,
  });
};

/** Satu bacaan untuk beberapa soal (文章の文法 dan 読解). */
const shared = (task: string, level: Lv, passage: string, items: Item[]): Question[] =>
  items.map(([prompt, opts, explain]) => mc({ task, level, passage, prompt, opts, explain }));

/** 課題理解 / ポイント理解: pengantar + pertanyaan dibacakan dulu, lalu percakapan berlabel 男：/女：. */
const listen = (task: string) => (level: Lv, intro: string, q: string, talk: string, opts: string[], explain: string): Question =>
  mc({ task, level, audio: `${intro}${q}${talk}`, prompt: q, opts, explain });

const kadai = listen("課題理解");
const point = listen("ポイント理解");

/** 発話表現: situasi dibacakan (tanpa gambar), pilih ucapan yang tepat (3 pilihan). */
const hatsuwa = (level: Lv, items: Item[]): Question[] =>
  items.map(([audio, opts, explain]) => mc({ task: "発話表現", level, audio, prompt: "Pilih ucapan yang tepat untuk situasi itu.", opts, explain }));

/** 即時応答: satu kalimat dibacakan, pilih tanggapan yang tepat (3 pilihan). */
const sokuji = (level: Lv, items: Item[]): Question[] =>
  items.map(([audio, opts, explain]) => mc({ task: "即時応答", level, audio, prompt: "Pilih tanggapan yang tepat.", opts, explain }));

// ---------- 言語知識（文字・語彙） ----------

const kanjiYomi: Question[] = [
  ...set("漢字読み", 1, [
    ["わたしの ⟨父⟩ は せんせいです。", ["ちち", "はは", "あに", "ちぢ"], "父 = ちち (ayah saya). はは = ibu, あに = kakak laki-laki."],
    ["⟨木⟩ の 下に ねこが います。", ["き", "ぎ", "もく", "ほん"], "木 dibaca き (pohon). もく adalah bacaan on, dipakai di 木よう日."],
    ["⟨三月⟩ に にほんへ いきます。", ["さんがつ", "さんげつ", "さむがつ", "さんかつ"], "三月 = さんがつ (bulan Maret). Nama bulan memakai がつ, bukan げつ."],
  ]),
  ...set("漢字読み", 2, [
    ["ぎんこうは ⟨四時⟩ までです。", ["よじ", "よんじ", "しじ", "よっじ"], "四時 = よじ (pukul empat). Jam empat tidak dibaca よんじ atau しじ."],
    ["⟨学校⟩ は えきの ちかくに あります。", ["がっこう", "がこう", "がっこ", "がくこう"], "学校 = がっこう (sekolah): ada つ kecil dan vokal panjang こう."],
    ["⟨来週⟩ の 月よう日に テストが あります。", ["らいしゅう", "らいしゅ", "らいじゅう", "こんしゅう"], "来週 = らいしゅう (minggu depan), vokal panjang しゅう. こんしゅう = 今週 (minggu ini)."],
  ]),
  ...set("漢字読み", 3, [
    ["まいにち ⟨八百⟩ メートル およぎます。", ["はっぴゃく", "はちひゃく", "はちびゃく", "はっぴゃっく"], "八百 = はっぴゃく (delapan ratus): はち menjadi はっ dan ひゃく menjadi ぴゃく."],
    ["⟨二十日⟩ は わたしの たんじょうびです。", ["はつか", "はつが", "にじゅうか", "はたか"], "二十日 = はつか (tanggal 20), bacaan khusus seperti ついたち dan ようか."],
    ["⟨外国⟩ の ともだちが います。", ["がいこく", "かいこく", "がいごく", "そとこく"], "外国 = がいこく (luar negeri): が bersuara di depan, こく tidak bersuara."],
  ]),
];

const hyoki: Question[] = [
  ...set("表記", 1, [
    ["まいにち ⟨みず⟩ を のみます。", ["水", "氷", "木", "小"], "みず (air) ditulis 水. 氷 (es) bentuknya mirip tetapi ada titik tambahan."],
    ["⟨くるま⟩ で かいしゃへ いきます。", ["車", "東", "単", "軍"], "くるま (mobil) ditulis 車. 東 (timur) dan 軍 bentuknya mirip."],
    ["あさ ⟨ぱん⟩ を たべます。", ["パン", "バン", "ペン", "パソ"], "Kata serapan ditulis katakana: パン (roti), dengan ゜ (p), bukan ゛ (b). ペン = pulpen."],
  ]),
  ...set("表記", 2, [
    ["⟨やすみ⟩ の 日は なにを しますか。", ["休み", "体み", "木み", "本み"], "やすみ (libur) ditulis 休み. 体 (からだ) mirip, tetapi ada garis tambahan di bawah."],
    ["⟨ともだち⟩ と えいがを みました。", ["友だち", "反だち", "支だち", "女だち"], "ともだち (teman) ditulis 友だち. 反 dan 支 bentuknya mirip 友."],
    ["⟨こーひー⟩ を いっぱい ください。", ["コーヒー", "コーヒ", "コヒー", "ユーヒー"], "コーヒー (kopi) punya dua vokal panjang: コー dan ヒー."],
  ]),
  ...set("表記", 3, [
    ["この ペンは ⟨やすい⟩ です。", ["安い", "女い", "字い", "宇い"], "やすい (murah) ditulis 安い: atap 宀 di atas 女."],
    ["⟨まいしゅう⟩ にちようびに テニスを します。", ["毎週", "毎周", "母週", "海週"], "まいしゅう (setiap minggu) ditulis 毎週. 母 dan 海 mirip dengan 毎."],
    ["ちちは まいあさ ⟨しんぶん⟩ を よみます。", ["新聞", "親聞", "新問", "新間"], "しんぶん (koran) ditulis 新聞: 新 (baru) + 聞 (mendengar, ada 耳 di dalam 門)."],
  ]),
];

const bunmyaku: Question[] = [
  ...set("文脈規定", 1, [
    ["のどが かわきましたから、みずを （　）。", ["のみます", "たべます", "ききます", "よみます"], "Haus (のどが かわく), jadi minum air: のみます."],
    ["へやが くらいです。でんきを （　） ください。", ["つけて", "けして", "きって", "おりて"], "Kamar gelap, jadi nyalakan lampu: でんきを つける. けす = mematikan."],
    ["わたしは 本を よむのが すきです。よく （　） へ いきます。", ["としょかん", "ゆうびんきょく", "びょういん", "ぎんこう"], "Suka membaca buku, jadi sering ke perpustakaan (としょかん)."],
  ]),
  ...set("文脈規定", 2, [
    ["あした テストが ありますから、こんばん （　） べんきょうします。", ["たくさん", "とても", "ぜんぜん", "あまり"], "たくさん べんきょうする = belajar banyak. ぜんぜん dan あまり harus diikuti bentuk negatif; とても untuk kata sifat."],
    ["この かばんは 1まんえんです。（　） ですから、かいません。", ["たかい", "やすい", "ひくい", "みじかい"], "10.000 yen dianggap mahal (たかい), jadi tidak dibeli. ひくい = rendah (tinggi badan, gunung), bukan harga."],
    ["あには めがねを （　） います。", ["かけて", "きて", "はいて", "かぶって"], "Kacamata memakai kata kerja かける. きる untuk baju, はく untuk celana/sepatu, かぶる untuk topi."],
  ]),
  ...set("文脈規定", 3, [
    ["えきで でんしゃを （　）、バスに のりました。", ["おりて", "のって", "でて", "わたって"], "Turun dari kereta = でんしゃを おりる, lalu naik bus."],
    ["せんせい、すみません。しゅくだいを うちに （　）。", ["わすれました", "おしえました", "かしました", "つくりました"], "うちに わすれる = ketinggalan di rumah. Karena itu ia minta maaf."],
    ["すみません、この ことばの （　） を おしえて ください。", ["いみ", "こえ", "え", "なまえ"], "ことばの いみ = arti kata. こえ = suara, え = gambar."],
  ]),
];

const iikae: Question[] = [
  ...paraphrase(1, [
    ["この みちは いつも ⟨にぎやか⟩ です。", ["この みちは いつも ひとが おおいです。", "この みちは いつも しずかです。", "この みちは いつも ひとが すくないです。", "この みちは いつも くらいです。"], "にぎやか = ramai, artinya banyak orang (ひとが おおい)."],
    ["⟨おととい⟩ デパートへ いきました。", ["ふつか まえに デパートへ いきました。", "きのう デパートへ いきました。", "みっか まえに デパートへ いきました。", "せんしゅう デパートへ いきました。"], "おととい = kemarin lusa, yaitu dua hari lalu (ふつか まえ)."],
    ["わたしは ⟨りょうしん⟩ と すんで います。", ["わたしは ちちと ははと すんで います。", "わたしは あにと あねと すんで います。", "わたしは ともだちと すんで います。", "わたしは ひとりで すんで います。"], "りょうしん = kedua orang tua, yaitu ayah dan ibu."],
  ]),
  ...paraphrase(2, [
    ["⟨けさ⟩ さんぽしました。", ["きょうの あさ さんぽしました。", "きのうの あさ さんぽしました。", "きょうの ばん さんぽしました。", "まいあさ さんぽしました。"], "けさ = tadi pagi, yaitu きょうの あさ."],
    ["この しごとは ⟨かんたん⟩ です。", ["この しごとは やさしいです。", "この しごとは むずかしいです。", "この しごとは たいへんです。", "この しごとは おもしろいです。"], "かんたん = mudah, sama dengan やさしい (dalam arti mudah)."],
    ["やまださんは ⟨りょうりが じょうず⟩ です。", ["やまださんは おいしい りょうりを つくります。", "やまださんは りょうりを つくりません。", "やまださんは たべるのが すきです。", "やまださんは りょうりが へたです。"], "りょうりが じょうず = pandai memasak, artinya masakannya enak. へた = tidak pandai."],
  ]),
  ...paraphrase(3, [
    ["ここは ⟨ゆうびんきょく⟩ です。", ["ここで きってを かいます。", "ここで ほんを かります。", "ここで くすりを もらいます。", "ここで でんしゃに のります。"], "ゆうびんきょく = kantor pos, tempat membeli perangko (きって)."],
    ["この えいがは ⟨つまらなかったです⟩。", ["この えいがは おもしろくなかったです。", "この えいがは ながくなかったです。", "この えいがは こわかったです。", "この えいがは たのしかったです。"], "つまらない = membosankan, sama dengan おもしろくない."],
    ["⟨まいばん⟩ にっきを かきます。", ["よるは いつも にっきを かきます。", "あさは いつも にっきを かきます。", "ときどき よる にっきを かきます。", "ひるは いつも にっきを かきます。"], "まいばん = setiap malam, yaitu よるは いつも. ときどき = kadang-kadang."],
  ]),
];

// ---------- 言語知識（文法）・読解 ----------

const bunpo: Question[] = [
  ...set("文法形式の判断", 1, [
    ["わたしは にほんご （　） べんきょうして います。", ["を", "に", "で", "が"], "を menandai objek: にほんごを べんきょうする."],
    ["つくえの うえ （　） ほんが あります。", ["に", "で", "を", "へ"], "Tempat keberadaan benda + あります memakai に."],
    ["A「これは だれの かさですか。」 B「わたし （　） です。」", ["の", "が", "を", "に"], "わたしの (milik saya); kata かさ dihilangkan karena sudah jelas."],
  ]),
  ...set("文法形式の判断", 2, [
    ["きのうは あまり さむく （　）。", ["なかったです", "ないでした", "じゃなかったです", "ありません"], "Kata sifat い bentuk lampau negatif: さむくなかったです. ないでした tidak ada; ありません untuk sekarang."],
    ["あさごはんを たべて （　）、がっこうへ いきます。", ["から", "まえに", "あとで", "ながら"], "〜てから = setelah. まえに dan あとで tidak menempel pada bentuk て."],
    ["この えいがは あまり （　）。", ["おもしろくないです", "おもしろいです", "おもしろかったです", "おもしろくて"], "あまり harus diikuti bentuk negatif: あまり おもしろくない (kurang menarik)."],
  ]),
  ...set("文法形式の判断", 3, [
    ["すみません、ここで しゃしんを とっても （　） か。", ["いいです", "いけません", "ください", "なりません"], "〜ても いいですか = bolehkah saya …? Bentuk lain tidak cocok dengan 〜ても."],
    ["わたしは あたらしい くつが （　）。", ["ほしいです", "ほしくです", "ほしがりです", "ほしいます"], "Ingin memiliki benda: 〜が ほしいです. ほしい adalah kata sifat い, jadi langsung + です."],
    ["A「もう ひるごはんを たべましたか。」 B「いいえ、（　）。」", ["まだです", "もうです", "まだ たべました", "もう たべません"], "Jawaban 'belum' untuk もう 〜ましたか adalah いいえ、まだです."],
  ]),
];

const kumitate: Question[] = [
  star(1, "つくえの ＿＿ ＿＿ ★ ＿＿ あります。", ["うえ", "に", "ほん", "が"], "Ada buku di atas meja."),
  star(1, "A「にちようび ＿＿ ＿＿ ★ ＿＿ か。」 B「こうえんへ いきました。」", ["は", "どこ", "へ", "いきました"], "Hari Minggu pergi ke mana?"),
  star(1, "あには ＿＿ ★ ＿＿ ＿＿ います。", ["とうきょうの", "ぎんこう", "で", "はたらいて"], "Kakak saya bekerja di bank di Tokyo."),
  star(2, "すみません、この ＿＿ ＿＿ ★ ＿＿ ですか。", ["あかい", "かばん", "は", "いくら"], "Permisi, tas merah ini berapa harganya?"),
  star(2, "きのう ＿＿ ＿＿ ★ ＿＿ を みました。", ["ともだち", "と", "いっしょに", "えいが"], "Kemarin saya menonton film bersama teman."),
  star(2, "へやに ＿＿ ＿＿ ★ ＿＿ ください。", ["はいる", "まえに", "くつを", "ぬいで"], "Sebelum masuk kamar, lepaskan sepatu."),
  star(3, "A「その ＿＿ ★ ＿＿ ＿＿ か。」 B「デパートで かいました。」", ["とけいは", "どこ", "で", "かいました"], "Jam itu dibeli di mana?"),
  star(3, "これは ＿＿ ＿＿ ★ ＿＿ です。", ["ちちが", "とった", "やまの", "しゃしん"], "Ini foto gunung yang diambil ayah saya."),
  star(3, "あそこで ＿＿ ＿＿ ★ ＿＿ は たなかさんです。", ["しんぶんを", "よんで", "いる", "ひと"], "Orang yang sedang membaca koran di sana adalah Pak Tanaka."),
];

const GAP_PROMPT = (n: number) => `Pilih yang paling tepat untuk （${n}）.`;

const BUNSHO_1 =
  "「わたしの かぞく」 はなこ\nわたしの かぞくは 4にんです。ちちと ははと あにと わたしです。ちちは かいしゃいんです。まいにち でんしゃ （1） かいしゃへ いきます。ははは りょうりが じょうずです。わたしは ははの カレーが いちばん すきです。\nあには スポーツが すきです。（2）、まいあさ こうえんを はしります。まいしゅう にちようびは、みんなで こうえんへ （3）。";

const BUNSHO_2 =
  "「せんしゅうの にちようび」 リー\nせんしゅうの にちようび、ともだちと うみへ いきました。あさ 8じに えきで あって、でんしゃに のりました。うみは とても （1）。わたしたちは およいだり、ボールで あそんだり しました。ひるごはんは うみの ちかくの みせで さかなを たべました。とても おいしかったです。\n（2）、かえる とき、あめが ふりました。かさが ありませんでしたから、すこし ぬれました。でも、たのしい 一日でした。また うみへ （3）。";

const BUNSHO_3 =
  "「日本の ともだち」 アニタ\nわたしには 日本人の ともだちが います。なまえは ゆかさんです。ゆかさんは きょねん わたしの 国へ 来て、いっしょに 大学で べんきょうしました。いまは 日本に かえって、とうきょうの かいしゃ （1） はたらいて います。\nわたしたちは ときどき メールを します。先月、ゆかさんから 日本の おかしを （2）。わたしは わたしの 国の コーヒーを おくりました。\nらいねん、わたしは 日本へ りょこうに 行きます。そして、ゆかさんと いっしょに ふじさんに （3）。";

const bunsho: Question[] = [
  ...shared("文章の文法", 1, BUNSHO_1, [
    [GAP_PROMPT(1), ["で", "を", "に", "が"], "でんしゃで = dengan kereta; で menandai alat atau sarana."],
    [GAP_PROMPT(2), ["ですから", "でも", "では", "しかし"], "Karena suka olahraga, maka setiap pagi berlari: ですから (karena itu)."],
    [GAP_PROMPT(3), ["いきます", "いきましょう", "いきませんか", "いって ください"], "まいしゅう = kebiasaan, jadi bentuk ます biasa: いきます. Bentuk ajakan atau perintah tidak cocok untuk karangan."],
  ]),
  ...shared("文章の文法", 2, BUNSHO_2, [
    [GAP_PROMPT(1), ["きれいでした", "きれいかったです", "きれいです", "きれくて"], "きれい adalah kata sifat な; lampau: きれいでした (bukan きれいかった)."],
    [GAP_PROMPT(2), ["でも", "それに", "ですから", "では"], "Setelah hal menyenangkan (makan enak) datang hal kurang baik (hujan): でも (tetapi)."],
    [GAP_PROMPT(3), ["いきたいです", "いきたかったです", "いきました", "いって います"], "また 〜たいです = ingin pergi lagi (keinginan untuk ke depan)."],
  ]),
  ...shared("文章の文法", 3, BUNSHO_3, [
    [GAP_PROMPT(1), ["で", "に", "を", "へ"], "Tempat melakukan kegiatan (bekerja) memakai で: かいしゃで はたらく."],
    [GAP_PROMPT(2), ["もらいました", "あげました", "かしました", "うりました"], "〜から もらう = menerima dari. Penulis menerima kue dari Yuka, lalu mengirim kopi."],
    [GAP_PROMPT(3), ["のぼりたいです", "のぼりました", "のぼって いました", "のぼりませんでした"], "らいねん (tahun depan) belum terjadi, jadi keinginan: のぼりたいです."],
  ]),
];

const TANBUN_1A = "はなこへ\nははは かいものに いきます。7じごろ かえります。れいぞうこに ケーキが あります。たべて ください。それから、6じに ねこに ごはんを あげて ください。\nはは";
const TANBUN_1B = "わたしは まいあさ 6じに おきます。あさごはんを たべてから、いぬと さんぽを します。それから シャワーを あびて、8じに がっこうへ いきます。";
const TANBUN_2A = "がくせいの みなさんへ\nあしたは ゆきが たくさん ふりますから、じゅぎょうは ごご 1じからです。ごぜんは がっこうに こないで ください。ひるごはんは うちで たべて きて ください。\nさくら 日本語学校";
const TANBUN_2B = "リンさん\nあした 2じに えきの まえで あいましょうと いいましたが、えきの まえは ひとが おおいです。えきの ちかくの きっさてんで あいませんか。きっさてんは ほんやの となりです。\nキム";
const TANBUN_3A = "わたしは はるが いちばん すきです。なつは あつくて、ふゆは さむいですから、あまり すきじゃ ありません。あきも すきですが、はるの ほうが すきです。はるは さくらが きれいで、こうえんで ともだちと おべんとうを たべたり、しゃしんを とったり します。";
const TANBUN_3B = "やまださんへ\nきょう、たなか先生から でんわが ありました。あしたの クラスは 3がいの 301きょうしつでは ありません。5かいの 502きょうしつです。じかんは かわりません。きょうかしょと じしょを もって きて ください。\nジョン";

const tanbun: Question[] = [
  ...shared("内容理解（短文）", 1, TANBUN_1A, [
    ["はなこさんは 6じに なにを しますか。", ["ねこに ごはんを あげます", "ケーキを たべます", "かいものに いきます", "いえに かえります"], "Ibu meminta: 6じに ねこに ごはんを あげて ください (beri makan kucing pukul 6)."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_1B, [
    ["この ひとは さんぽの まえに なにを しますか。", ["あさごはんを たべます", "シャワーを あびます", "がっこうへ いきます", "いぬに ごはんを あげます"], "あさごはんを たべてから さんぽ: sarapan dulu, baru jalan-jalan. Mandi setelah jalan-jalan."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_2A, [
    ["あした がくせいは どう しますか。", ["うちで ひるごはんを たべてから、がっこうへ いきます", "ごぜん がっこうへ いきます", "がっこうを やすみます", "がっこうで ひるごはんを たべます"], "Pelajaran mulai pukul 1 siang dan makan siang di rumah dulu (うちで たべて きて ください)."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_2B, [
    ["キムさんと リンさんは あした どこで あいますか。", ["ほんやの となりの きっさてん", "えきの まえ", "ほんやの なか", "キムさんの うち"], "Kim mengusulkan bertemu di kafe dekat stasiun, di sebelah toko buku. Depan stasiun terlalu ramai."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_3A, [
    ["この ひとは あきが すきですか。", ["すきですが、はるの ほうが すきです", "あまり すきじゃ ありません", "いちばん すきです", "きらいです"], "あきも すきですが、はるの ほうが すきです: suka musim gugur, tetapi lebih suka musim semi."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_3B, [
    ["やまださんは あした どこへ いきますか。", ["5かいの 502きょうしつ", "3がいの 301きょうしつ", "5かいの 301きょうしつ", "3がいの 502きょうしつ"], "Kelas pindah dari 301 di lantai 3 ke 502 di lantai 5."],
  ]),
];

const CHUBUN_1 =
  "わたしの いえの ちかくに 大きい こうえんが あります。こうえんには いけが あって、さかなが たくさん います。わたしは にちようびの あさ、よく この こうえんへ いきます。こうえんで はしったり、本を よんだり します。こうえんの なかには ちいさい きっさてんも あります。そこの コーヒーは 300えんで、やすくて おいしいです。\nきのうも こうえんへ いきました。きのうは いもうとと いっしょでした。いもうとは いけの さかなが すきです。ずっと さかなを みて いました。";

const CHUBUN_2 =
  "わたしは 3かげつ まえに 日本へ 来ました。いまは 日本語学校で 日本語を べんきょうして います。じゅぎょうは 毎日 9じから 12じまでです。ごごは スーパーで アルバイトを して います。\n日本語の べんきょうは たのしいですが、かんじが むずかしいです。それで、毎ばん ねる まえに かんじを 10こ かきます。せんしゅう、かんじの テストが ありました。20もんの なかで 18もん できました。先生は 「よく できましたね」と いいました。";

const CHUBUN_3 =
  "先週の 土よう日、わたしは はじめて 日本人の ともだちの いえへ あそびに 行きました。ともだちの いえは えきから バスで 20ぷんぐらいの ところに あります。\nいえに つく まえに、えきの ちかくの みせで くだものを かいました。ともだちの おかあさんは くだものが すきだと 聞きましたから。\nいえでは、ともだちの おかあさんが てんぷらを つくりました。わたしは はじめて てんぷらを たべましたが、とても おいしかったです。ごはんの あとで、みんなで しゃしんを とりました。かえる とき、おかあさんは 「また あそびに 来て ください」と いいました。こんどは わたしが 国の りょうりを つくりたいです。";

const chubun: Question[] = [
  ...shared("内容理解（中文）", 1, CHUBUN_1, [
    ["この ひとは にちようびの あさ こうえんで なにを しますか。", ["はしったり 本を よんだり します", "いけで さかなを とります", "きっさてんで はたらきます", "いもうとと テニスを します"], "こうえんで はしったり、本を よんだり します."],
    ["きのう いもうとは なにを しましたか。", ["いけの さかなを みて いました", "コーヒーを のみました", "本を よみました", "こうえんを はしりました"], "いもうとは ずっと さかなを みて いました: adik terus melihat ikan."],
  ]),
  ...shared("内容理解（中文）", 2, CHUBUN_2, [
    ["この ひとは ごご なにを して いますか。", ["スーパーで アルバイトを して います", "日本語の じゅぎょうに でて います", "かんじの テストを して います", "うちで ねて います"], "Pelajaran hanya pukul 9–12; ごごは スーパーで アルバイト."],
    ["かんじの テストは どうでしたか。", ["2もん まちがえました", "ぜんぶ できました", "10もん できました", "18もん まちがえました"], "Dari 20 soal, 18 benar, jadi 2 salah."],
  ]),
  ...shared("内容理解（中文）", 3, CHUBUN_3, [
    ["この ひとは どうして くだものを かいましたか。", ["ともだちの おかあさんが くだものが すきだから", "ともだちが くだものが すきだから", "くだものが やすかったから", "てんぷらに つかうから"], "ともだちの おかあさんは くだものが すきだと 聞きましたから: yang suka buah adalah ibu temannya."],
    ["この ひとは こんど なにを したいですか。", ["国の りょうりを つくりたいです", "また てんぷらを たべたいです", "ひとりで バスに のりたいです", "しゃしんを たくさん とりたいです"], "Kalimat terakhir: こんどは わたしが 国の りょうりを つくりたいです."],
  ]),
];

const JOHO_1 = "きっさ さくら メニュー\nコーヒー　300えん\nこうちゃ　250えん\nジュース　200えん\nケーキ　350えん\nサンドイッチ　400えん\n※ ごぜん 11じまでは、コーヒーと サンドイッチで 600えんです。";
const JOHO_2 =
  "みどり としょかん\n【あいて いる じかん】\n月よう日　やすみ\n火よう日〜金よう日　ごぜん 9じ〜ごご 7じ\n土よう日・日よう日　ごぜん 9じ〜ごご 5じ\n【かりる とき】\n本　ひとり 5さつまで、2しゅうかん\nCD　ひとり 3まいまで、1しゅうかん";
const JOHO_3 =
  "さくら日本語学校　バスりょこうの おしらせ\n日にち：10月12日（日）\nあつまる じかん：ごぜん 8じはん、学校の まえ\nいく ところ：ふじさんと みずうみ\nおかね：3,000えん（ひるごはんは ありません。おべんとうを もって きて ください。）\nもうしこみ：10月5日（日）までに、じむしつの 山田さんに いって ください。\n※ あめの ときは、10月19日（日）に なります。";

const joho: Question[] = [
  ...shared("情報検索", 1, JOHO_1, [
    ["ごご 1じに こうちゃと ケーキを たのみます。いくらですか。", ["600えん", "550えん", "650えん", "700えん"], "こうちゃ 250 + ケーキ 350 = 600えん."],
    ["あさ 10じに コーヒーと サンドイッチと ジュースを たのみます。いくらですか。", ["800えん", "900えん", "700えん", "1,000えん"], "Sebelum pukul 11, kopi + sandwich = 600; ditambah jus 200 = 800えん."],
  ]),
  ...shared("情報検索", 2, JOHO_2, [
    ["としょかんが あいて いる じかんは どれですか。", ["水よう日の ごご 6じ", "月よう日の ごぜん 10じ", "土よう日の ごご 6じ", "日よう日の ごご 5じはん"], "Selasa–Jumat buka sampai pukul 7 malam. Senin tutup; Sabtu–Minggu hanya sampai pukul 5."],
    ["ただしい ものは どれですか。", ["本は 5さつまで かりても いいです。", "CDは 2しゅうかん かりても いいです。", "月よう日も 本を かりても いいです。", "日よう日は ごご 7じまで あいて います。"], "Buku boleh dipinjam sampai 5 buah. CD hanya 1 minggu, Senin tutup, Minggu tutup pukul 5."],
  ]),
  ...shared("情報検索", 3, JOHO_3, [
    ["りょこうの 日に なにを もって いきますか。", ["おべんとうと 3,000えん", "おべんとうだけ", "3,000えんだけ", "かさと 3,000えん"], "Biaya 3.000 yen dan makan siang tidak disediakan, jadi bawa bekal."],
    ["10月12日は あめでした。りょこうは いつに なりますか。", ["10月19日", "10月5日", "10月13日", "りょこうは ありません"], "※ あめの ときは、10月19日（日）に なります."],
  ]),
];

// ---------- 聴解 ----------

const kadaiRikai: Question[] = [
  kadai(
    1,
    "みせで 女の人と 男の人が 話して います。",
    "男の人は なにを かいますか。",
    "女：いらっしゃいませ。男：りんごを 三つ ください。女：はい。みかんも いかがですか。きょうは やすいですよ。男：じゃあ、みかんも 五つ ください。",
    ["りんご 三つと みかん 五つ", "りんご 五つと みかん 三つ", "りんご 三つだけ", "みかん 五つだけ"],
    "Ia membeli apel tiga (りんごを 三つ), lalu juga jeruk lima (みかんも 五つ).",
  ),
  kadai(
    1,
    "先生が 学生に 話して います。",
    "学生は あした なにを もって きますか。",
    "あしたは こうえんで えを かきます。えんぴつと かみは 学校に ありますから、もって こないで ください。おべんとうと のみものを もって きて ください。",
    ["おべんとうと のみもの", "えんぴつと かみ", "えんぴつと おべんとう", "かみと のみもの"],
    "Pensil dan kertas sudah ada di sekolah (もって こないで). Yang dibawa: bekal dan minuman.",
  ),
  kadai(
    1,
    "男の人と 女の人が 話して います。",
    "二人は なんじに あいますか。",
    "男：あした えいがに 行きませんか。女：いいですね。えいがは なんじからですか。男：3じからです。2じはんに えきで あいましょう。女：すみません、2じはんは ちょっと…。2じ45ふんは どうですか。男：いいですよ。",
    ["2じ45ふん", "2じはん", "3じ", "3じ15ふん"],
    "Pukul setengah tiga tidak bisa; wanita mengusulkan 2.45 dan pria setuju (いいですよ).",
  ),
  kadai(
    2,
    "女の人と 男の人が 話して います。",
    "男の人は まず なにを しますか。",
    "女：パーティーの じゅんびを てつだって ください。男：はい。なにを しましょうか。女：まず テーブルの うえを そうじして ください。それから コップを 出して ください。男：わかりました。はなは どう しますか。女：はなは もう かいました。あとで わたしが テーブルに おきます。",
    ["テーブルを そうじする", "コップを 出す", "はなを かいに 行く", "はなを テーブルに おく"],
    "まず (pertama) membersihkan meja, baru mengeluarkan gelas. Bunga sudah dibeli dan akan ditaruh oleh si wanita.",
  ),
  kadai(
    2,
    "男の人と 女の人が 話して います。",
    "女の人は どの バスに のりますか。",
    "女：すみません、びょういんへ 行きたいです。なんばんの バスですか。男：びょういんですか。3ばんと 5ばんの バスが 行きますよ。でも、3ばんは いま 出ましたから、5ばんが いいですよ。女：5ばんは なんぷんごに 来ますか。男：10ぷんごです。",
    ["5ばんの バス", "3ばんの バス", "10ばんの バス", "8ばんの バス"],
    "Bus 3 baru saja berangkat, jadi disarankan bus 5 yang datang 10 menit lagi. 10 adalah menitnya, bukan nomor bus.",
  ),
  kadai(
    2,
    "女の人と 男の人が 話して います。",
    "男の人は なんで くうこうへ 行きますか。",
    "女：あした、くうこうまで なんで 行きますか。タクシーですか。男：タクシーは たかいですから、でんしゃで 行きたいです。でも、にもつが おおいですから…。女：じゃあ、くうこうバスは どうですか。えきの まえから 出ますよ。にもつも だいじょうぶです。男：ああ、いいですね。そう します。",
    ["バス", "でんしゃ", "タクシー", "ともだちの くるま"],
    "Taksi mahal, kereta sulit karena barang banyak; ia setuju naik bus bandara (そう します).",
  ),
  kadai(
    3,
    "学校で 男の 先生と 女の 先生が 話して います。",
    "女の 先生は なんまい コピーしますか。",
    "男：山田先生、この かみを コピーして ください。あしたの クラスは 8にんですから、8まい おねがいします。女：はい。男：あ、それから、田中さんは あした やすみです。田中さんの ぶんは いりません。女：じゃあ、7まいですね。男：あ、でも、あたらしい 学生が ひとり 来ますから、その 人の ぶんも おねがいします。",
    ["8まい", "7まい", "9まい", "10まい"],
    "8 orang, Tanaka libur (−1), ada satu murid baru (+1): jadi tetap 8 lembar.",
  ),
  kadai(
    3,
    "男の人と 女の人が でんわで 話して います。",
    "男の人は なにを かって かえりますか。",
    "男：もしもし、いま スーパーの まえです。なにか かいましょうか。女：ありがとう。ぎゅうにゅうと たまごを おねがいします。男：パンは？ 女：パンは まだ ありますから、いいです。あ、たまごも きのう かいました。ぎゅうにゅうだけ おねがいします。",
    ["ぎゅうにゅう", "ぎゅうにゅうと たまご", "ぎゅうにゅうと パン", "たまご"],
    "Roti masih ada, telur sudah dibeli kemarin: ぎゅうにゅうだけ (hanya susu).",
  ),
  kadai(
    3,
    "学校で 先生が 話して います。",
    "学生は あした なんじに どこへ 行きますか。",
    "あしたは びじゅつかんへ 行きます。8じはんに 学校に あつまって ください。バスで 行きます。あ、すみません。バスの じかんが かわりました。9じに 学校を 出ますから、8じ45ふんに 学校の まえに あつまって ください。",
    ["8じ45ふんに 学校の まえ", "8じはんに 学校", "9じに びじゅつかん", "8じ45ふんに びじゅつかん"],
    "Jadwal bus berubah: berkumpul pukul 8.45 di depan sekolah, berangkat pukul 9.",
  ),
];

const pointRikai: Question[] = [
  point(
    1,
    "男の人と 女の人が 話して います。",
    "女の人の かさは どれですか。",
    "男：この かさは だれのですか。女：あ、わたしのです。男：え、この くろい かさですか。女：いいえ、その となりの あかい かさです。",
    ["あかい かさ", "くろい かさ", "しろい かさ", "あおい かさ"],
    "Bukan yang hitam; payungnya yang merah di sebelahnya (となりの あかい かさ).",
  ),
  point(
    1,
    "女の人と 男の人が 話して います。",
    "男の人は きのうの ごご なにを しましたか。",
    "女：きのうは なにを しましたか。男：としょかんで べんきょうしました。女：一日中ですか。男：いいえ、ごごは ともだちと テニスを しました。",
    ["テニス", "べんきょう", "かいもの", "えいが"],
    "Belajar di perpustakaan hanya pagi; ごごは ともだちと テニス.",
  ),
  point(
    1,
    "男の人と 女の人が 話して います。",
    "女の人の たんじょうびは いつですか。",
    "男：たんじょうびは いつですか。女：7月8日です。男：あ、わたしは 7月18日です。",
    ["7月8日", "7月18日", "8月7日", "8月17日"],
    "Wanita: 7月8日 (しちがつ ようか). 18 Juli adalah ulang tahun pria.",
  ),
  point(
    2,
    "女の人と 男の人が 話して います。",
    "男の人は どうして きのう 学校を やすみましたか。",
    "女：きのう どう しましたか。かぜですか。男：いいえ、げんきです。いなかから ははが 来ましたから、くうこうへ 行きました。",
    ["おかあさんが 来たから", "かぜを ひいたから", "あたまが いたかったから", "あめだったから"],
    "Bukan sakit (げんきです); ibunya datang dari kampung, jadi ia menjemput ke bandara.",
  ),
  point(
    2,
    "男の人と 女の人が 話して います。",
    "女の人は 毎日 なんじかん ねますか。",
    "男：毎日 なんじに ねますか。女：12じごろです。男：おそいですね。なんじに おきますか。女：6じです。",
    ["6じかん", "12じかん", "7じかん", "5じかん"],
    "Tidur pukul 12, bangun pukul 6: 6 jam.",
  ),
  point(
    2,
    "女の人と 男の人が 話して います。",
    "男の人の うちは どこですか。",
    "女：田中さんの うちは えきの ちかくですか。男：いいえ、えきから バスで 15ふんです。大きい びょういんの ちかくです。女：ゆうびんきょくの となりの うちですか。男：いいえ、それは 山田さんの うちです。わたしの うちは びょういんの うしろです。",
    ["びょういんの うしろ", "ゆうびんきょくの となり", "えきの ちかく", "びょういんの となり"],
    "Rumah sebelah kantor pos milik Yamada; rumah Tanaka di belakang rumah sakit.",
  ),
  point(
    3,
    "男の人と 女の人が 話して います。",
    "女の人は あめの 日、なんで かいしゃへ 行きますか。",
    "男：毎日 なんで かいしゃへ 行きますか。女：まえは バスでしたが、いまは じてんしゃです。男：あめの 日もですか。女：あめの 日は あるいて 行きます。",
    ["あるいて", "バス", "じてんしゃ", "でんしゃ"],
    "Biasanya bersepeda (dulu bus), tetapi saat hujan berjalan kaki (あるいて).",
  ),
  point(
    3,
    "女の人と 男の人が 話して います。",
    "男の人の かぞくは なんにんですか。",
    "女：ごかぞくは なんにんですか。男：ちちと ははと あねが 二人と わたしです。女：じゃあ、5にんですね。男：いいえ、いもうとも います。",
    ["6にん", "5にん", "4にん", "7にん"],
    "Ayah, ibu, dua kakak perempuan, dirinya (5), ditambah adik perempuan: 6 orang.",
  ),
  point(
    3,
    "男の人と 女の人が 話して います。",
    "女の人は どうして あの レストランが すきですか。",
    "男：あの レストラン、よく 行きますね。おいしいですか。女：うーん、りょうりは ふつうです。それに、ちょっと たかいです。でも、とても しずかですから、すきです。",
    ["しずかだから", "りょうりが おいしいから", "やすいから", "うちから ちかいから"],
    "Makanannya biasa dan agak mahal; ia suka karena sangat tenang (しずかですから).",
  ),
];

const hatsuwaHyogen: Question[] = [
  ...hatsuwa(1, [
    ["あさ、学校で 先生に あいました。なんと いいますか。", ["おはよう ございます。", "こんばんは。", "おやすみなさい。"], "Salam pagi: おはよう ございます (sopan kepada guru)."],
    ["ごはんを たべました。たべた あとで なんと いいますか。", ["ごちそうさまでした。", "いただきます。", "いってらっしゃい。"], "Setelah makan: ごちそうさまでした. いただきます diucapkan sebelum makan."],
    ["ともだちの うちに 入ります。なんと いいますか。", ["おじゃまします。", "いらっしゃい。", "ただいま。"], "Masuk rumah orang lain: おじゃまします. いらっしゃい diucapkan tuan rumah."],
  ]),
  ...hatsuwa(2, [
    ["みせで、あの シャツを みたいです。みせの 人に なんと いいますか。", ["すみません、あの シャツを みせて ください。", "すみません、あの シャツを みて ください。", "あの シャツは いかがですか。"], "Minta diperlihatkan: みせて ください. みて ください = tolong lihat."],
    ["ともだちに えんぴつを かりたいです。なんと いいますか。", ["えんぴつを かして ください。", "えんぴつを かりて ください。", "えんぴつを かしましょうか。"], "Meminjam = かりる, tetapi memintanya: かして ください (tolong pinjamkan)."],
    ["うちに かえりました。うちの 人に なんと いいますか。", ["ただいま。", "おかえりなさい。", "いってきます。"], "Pulang ke rumah: ただいま. おかえりなさい adalah jawaban orang di rumah."],
  ]),
  ...hatsuwa(3, [
    ["ともだちが びょうきで 学校を やすみました。つぎの 日、ともだちに あいました。なんと いいますか。", ["もう だいじょうぶですか。", "おかげさまで。", "いただきます。"], "Menanyakan keadaan teman yang kemarin sakit: もう だいじょうぶですか."],
    ["先生の へやに 入りたいです。ドアを たたきました。なんと いいますか。", ["しつれいします。", "しつれいしました。", "おじゃましました。"], "Saat masuk: しつれいします. Bentuk lampau しつれいしました dipakai saat keluar."],
    ["えいがの きっぷが 2まい あります。ともだちを さそいます。なんと いいますか。", ["いっしょに えいがを みに 行きませんか。", "いっしょに えいがを みに 行きましたか。", "えいがを みに 行って ください。"], "Mengajak: 〜ませんか (maukah …?). 行きましたか menanyakan masa lalu."],
  ]),
];

const sokujiOto: Question[] = [
  ...sokuji(1, [
    ["おげんきですか。", ["はい、げんきです。", "はい、どうぞ。", "いいえ、けっこうです。"], "Ditanya kabar: はい、げんきです (baik)."],
    ["これは いくらですか。", ["500えんです。", "5こです。", "5じです。"], "いくら menanyakan harga: 500えんです."],
    ["おなまえは？", ["リンです。", "20さいです。", "インドネシアです。"], "Ditanya nama: jawab nama. 20さい = umur."],
  ]),
  ...sokuji(2, [
    ["コーヒー、もう いっぱい いかがですか。", ["ありがとう ございます。いただきます。", "はい、いかがです。", "いいえ、のみました。"], "Ditawari secangkir lagi: terima dengan ありがとう ございます。いただきます."],
    ["どうぞ よろしく おねがいします。", ["こちらこそ、よろしく おねがいします。", "どういたしまして。", "いいえ、おねがいしません。"], "Balasan perkenalan: こちらこそ (saya juga)."],
    ["きのうの パーティーは どうでしたか。", ["とても たのしかったです。", "あした 行きます。", "7じからです。"], "どうでしたか menanyakan kesan: たのしかったです."],
  ]),
  ...sokuji(3, [
    ["すみません、ちょっと まって ください。", ["はい、いいですよ。", "はい、まって ください。", "いいえ、まだです。"], "Diminta menunggu: はい、いいですよ (baik). まって ください justru membalik permintaan."],
    ["あした、いっしょに ひるごはんを たべませんか。", ["いいですね。たべましょう。", "はい、たべませんでした。", "いいえ、たべました。"], "Ajakan 〜ませんか dijawab いいですね / 〜ましょう."],
    ["ペンを かしましょうか。", ["あ、すみません。おねがいします。", "はい、かしましょう。", "いいえ、かして ください。"], "Ditawari pinjaman pulpen: terima dengan おねがいします."],
  ]),
];

// ---------- Tambahan: minimal 15 soal dan 5 per tahap untuk tiap jenis tugas ----------

const kanjiYomi2: Question[] = [
  ...set("漢字読み", 1, [
    ["なつやすみに ⟨山⟩ に のぼりました。", ["やま", "かわ", "さん", "やね"], "山 dibaca やま (gunung) bila berdiri sendiri. さん adalah bacaan on yang dipakai di nama gunung seperti ふじさん. かわ = 川 (sungai), やね = atap."],
    ["⟨白い⟩ シャツを かいました。", ["しろい", "くろい", "あかい", "しらい"], "白い = しろい (putih). くろい = 黒い (hitam), あかい = 赤い (merah), dan しらい bukan bacaan kata sifat ini."],
  ]),
  ...set("漢字読み", 3, [
    ["こどもは 200えん、⟨大人⟩ は 500えんです。", ["おとな", "だいにん", "おおひと", "おとこ"], "大人 punya bacaan khusus おとな (orang dewasa), tidak dibaca per kanji, jadi だいにん dan おおひと salah. おとこ = 男 (laki-laki)."],
    ["⟨今月⟩ は とても いそがしいです。", ["こんげつ", "こんがつ", "いまげつ", "こんつき"], "今月 = こんげつ (bulan ini). Kata 'bulan ini/lalu/depan' memakai げつ (今月, 先月, 来月); がつ dipakai untuk nama bulan seperti 三月, jadi こんがつ salah. いま adalah bacaan 今 bila berdiri sendiri, dan つき (bulan di langit) tidak dipakai di 今月."],
  ]),
];

const hyoki2: Question[] = [
  ...set("表記", 1, [
    ["⟨め⟩ が いたいです。", ["目", "日", "月", "白"], "め (mata) ditulis 目: kotak dengan dua garis di dalam. 日 (hari, matahari) hanya punya satu garis di dalam, 月 = bulan, 白 = putih."],
    ["⟨てーぶる⟩ の うえに おさらが あります。", ["テーブル", "デーブル", "テープル", "テブル"], "テーブル (meja): テ tanpa ゛, ブ dengan ゛ (b), dan ada ー. デーブル salah memberi ゛ pada デ, テープル memakai ゜ (p), テブル kehilangan vokal panjang."],
  ]),
  ...set("表記", 3, [
    ["せんせいの ⟨はなし⟩ を ききました。", ["話", "語", "読", "言"], "はなし (pembicaraan, cerita) ditulis 話 (言 + 舌). 語 dibaca ご (bahasa), 読 dipakai di よむ (membaca), 言 dipakai di いう (berkata)."],
    ["⟨ごぜん⟩ 十時に あいましょう。", ["午前", "牛前", "午後", "干前"], "ごぜん (pagi, sebelum tengah hari) ditulis 午前. 牛 (うし, sapi) mirip 午 tetapi garis tegaknya menembus ke atas; 午後 dibaca ごご (siang/sore); 干 tidak punya coretan miring di atas seperti 午."],
  ]),
];

const bunmyaku2: Question[] = [
  ...set("文脈規定", 1, [
    ["ねむいですから、はやく （　）。", ["ねます", "おきます", "はしります", "うたいます"], "Mengantuk (ねむい), jadi cepat tidur: ねます. おきます = bangun, はしります = berlari, うたいます = bernyanyi; tidak ada yang cocok dengan rasa kantuk."],
    ["この ケーキは とても （　） です。もう ひとつ たべたいです。", ["おいしい", "まずい", "いたい", "わかい"], "Ingin makan satu lagi, jadi kuenya enak: おいしい. まずい = tidak enak (berlawanan), いたい = sakit, わかい = muda (untuk orang)."],
  ]),
  ...set("文脈規定", 3, [
    ["シャツが きたなく なりましたから、（　）。", ["あらいました", "あびました", "みがきました", "はきました"], "Baju yang kotor dicuci: シャツを あらう. あびる dipakai untuk シャワー, みがく untuk gigi (はを みがく), はく untuk celana atau sepatu."],
    ["わたしは まいにち 1じかん ピアノを （　）。", ["ひきます", "かきます", "はきます", "あそびます"], "Bermain piano atau gitar memakai ひく. かく = menulis/menggambar, はく = memakai celana/sepatu, あそぶ = bermain tetapi tidak dipakai untuk alat musik."],
  ]),
];

const iikae2: Question[] = [
  ...paraphrase(1, [
    ["わたしは ⟨にくが きらい⟩ です。", ["わたしは にくが すきじゃ ありません。", "わたしは にくが だいすきです。", "わたしは にくを よく たべます。", "わたしは やさいが きらいです。"], "きらい = tidak suka, sama dengan すきじゃ ありません. だいすき = sangat suka (berlawanan); よく たべます = sering makan, justru menunjukkan suka; やさいが きらい membicarakan sayur, bukan daging."],
    ["きょうは ⟨いい てんき⟩ です。", ["きょうは はれて います。", "きょうは あめが ふって います。", "きょうは ゆきが ふって います。", "きょうは かぜが つよいです。"], "いい てんき = cuaca cerah, yaitu はれて います. Hujan (あめ) bukan cuaca cerah, salju (ゆき) juga bukan, dan かぜが つよい (angin kencang) hanya membicarakan angin."],
  ]),
  ...paraphrase(3, [
    ["たなかさんは いま ⟨でかけて います⟩。", ["たなかさんは いま うちに いません。", "たなかさんは いま うちに います。", "たなかさんは いま ねて います。", "たなかさんは いま かえりました。"], "でかけて います = sedang keluar rumah, jadi うちに いません. うちに います justru kebalikannya, ねて います = sedang tidur (di rumah), いま かえりました = baru pulang sehingga sudah di rumah."],
    ["あには ⟨ぎんこうに つとめて います⟩。", ["あには ぎんこうで はたらいて います。", "あには ぎんこうへ よく 行きます。", "あには ぎんこうの ちかくに すんで います。", "あには ぎんこうに でんわを します。"], "〜に つとめて いる = bekerja (sebagai pegawai) di, sama dengan 〜で はたらいて いる. Sering pergi (行きます) ke bank tidak berarti bekerja di sana, tinggal di dekat bank hanya soal tempat tinggal, dan menelepon bank juga bukan bekerja."],
  ]),
];

const bunpo2: Question[] = [
  ...set("文法形式の判断", 1, [
    ["わたしは きのう ともだち （　） でんわを かけました。", ["に", "を", "で", "や"], "Menelepon seseorang: 人に でんわを かける (に = kepada). を sudah dipakai untuk でんわ, で menandai alat atau tempat, や dipakai untuk menyebut beberapa benda."],
    ["まいにち 7じ （　） おきます。", ["に", "で", "を", "が"], "Jam tertentu memakai に: 7じに おきます. で menandai tempat atau alat, を menandai objek, が menandai subjek; tidak ada yang menandai waktu."],
  ]),
  ...set("文法形式の判断", 3, [
    ["わたしは にほんの アニメを みる （　） が すきです。", ["の", "を", "に", "で"], "Untuk menyukai suatu kegiatan, kata kerja bentuk kamus dibendakan dengan の: みるのが すきです. を menandai objek, に menandai tujuan/waktu, で menandai tempat/alat; tidak ada yang membendakan kata kerja."],
    ["ここは しずか （　） きれいな こうえんです。", ["で", "くて", "に", "の"], "Kata sifat な disambung dengan で: しずかで きれい (tenang dan indah). くて hanya untuk kata sifat い (mis. ひろくて), に membuat keterangan (しずかに はなす), の tidak dipakai langsung setelah kata sifat な."],
  ]),
];

const kumitate2: Question[] = [
  star(1, "ここ ＿＿ ＿＿ ★ ＿＿ ください。", ["に", "なまえ", "を", "かいて"], "Tolong tulis nama di sini."),
  star(1, "A「この ＿＿ ★ ＿＿ ＿＿ か。」 B「いいえ、たなかさんのです。」", ["ノートは", "あなた", "の", "です"], "Apakah buku catatan ini milik Anda?"),
  star(2, "ばんごはんを ＿＿ ＿＿ ★ ＿＿ みます。", ["たべた", "あとで", "テレビ", "を"], "Setelah makan malam, saya menonton TV."),
  star(3, "きのう ＿＿ ＿＿ ★ ＿＿ は とても おもしろかったです。", ["ともだち", "に", "かりた", "本"], "Buku yang kemarin saya pinjam dari teman sangat menarik."),
  star(3, "A「＿＿ ＿＿ ★ ＿＿ か。」 B「はい、どうぞ。」", ["この", "いすに", "すわっても", "いいです"], "Bolehkah saya duduk di kursi ini?"),
];

const BUNSHO_4 =
  "「わたしの 一日」 ケン\nわたしは まいあさ 7じに おきます。あさごはんは パン （1） たまごです。8じに うちを でて、あるいて 学校へ 行きます。ごごは ともだちと サッカーを します。サッカーは とても たのしいです。\nよるは しゅくだいを （2）、11じに ねます。";

const BUNSHO_5 =
  "「わたしの まち」 アリ\nわたしは いま、日本の ちいさい まちに すんで います。まちの なかに 大きい かわが あって、とても きれいです。でも、スーパーや びょういんは うちから とおいです。（1）、かいものの ときは バスに のります。\nまえは とうきょうに すんで いました。この まちは とうきょう （2） しずかで、みどりも おおいです。わたしは この まちが とても すきです。";

const BUNSHO_6 =
  "「はじめての アルバイト」 ナム\nわたしは 先月から えきの ちかくの レストランで アルバイトを して います。はじめは 日本語が よく わかりませんでしたから、たいへんでした。おきゃくさんの 話も はやかったです。\n（1）、みせの 人は みんな やさしかったです。わたしが わからない ときは、ゆっくり もう いちど 話しました。いまは しごとが すこし （2）。もっと 日本語を べんきょうして、おきゃくさんと たくさん 話したいです。";

const bunsho2: Question[] = [
  ...shared("文章の文法", 1, BUNSHO_4, [
    [GAP_PROMPT(1), ["と", "を", "が", "で"], "Menyebut dua benda sekaligus: パンと たまご (roti dan telur). を menandai objek, が menandai subjek, で menandai alat/tempat kegiatan; tidak ada yang berarti 'dan'."],
    [GAP_PROMPT(2), ["して", "した", "する", "しない"], "Dua kegiatan berurutan disambung bentuk て: しゅくだいを して、11じに ねます. した (lampau), する (bentuk kamus), dan しない (negatif) tidak bisa menyambung kalimat dengan 、 seperti ini."],
  ]),
  ...shared("文章の文法", 2, BUNSHO_5, [
    [GAP_PROMPT(1), ["ですから", "でも", "それに", "じゃあ"], "Toko jauh, akibatnya ia naik bus: ですから (karena itu). でも menyatakan pertentangan, それに menambah hal sejenis, じゃあ dipakai untuk menanggapi ucapan lawan bicara."],
    [GAP_PROMPT(2), ["より", "まで", "から", "と"], "Membandingkan: A は B より 〜 (A lebih … daripada B). まで = sampai, から = dari/karena, と = dan/dengan; ketiganya tidak membandingkan."],
  ]),
  ...shared("文章の文法", 3, BUNSHO_6, [
    [GAP_PROMPT(1), ["でも", "ですから", "それに", "では"], "Setelah hal sulit datang hal baik (staf ramah): でも (tetapi). ですから menyatakan akibat, padahal keramahan staf bukan akibat kesulitan; それに menambah hal sejenis; では berarti 'kalau begitu' atau beralih topik."],
    [GAP_PROMPT(2), ["かんたんに なりました", "かんたんく なりました", "かんたんな なりました", "かんたんで なりました"], "かんたん adalah kata sifat な, jadi 'menjadi …' memakai に なる: かんたんに なりました. 〜く なる hanya untuk kata sifat い (mis. やさしく なる); bentuk な dan で tidak bisa langsung diikuti なる."],
  ]),
];

const TANBUN_4A = "ケンさんへ\nわたしは いま ゆうびんきょくへ 行きます。4じごろ かえります。ごごから あめが ふりますから、へやの まどを しめて ください。\nマリ";
const TANBUN_4B = "わたしは まいしゅう 土よう日に プールへ 行きます。プールは うちの ちかくに あります。いつも 1じかん およぎます。およいだ あとで、つめたい ジュースを のみます。";
const TANBUN_4C = "1ねんせいの みなさんへ\nあしたの テストは 9じからです。えんぴつと けしゴムを もって きて ください。じしょは つかっては いけません。\nたなか";
const TANBUN_5A = "きのう、ともだちと えいがを みに 行きました。えいがは 4じからでしたが、わたしたちは 4じ10ぷんに えいがかんに つきました。はじめの 10ぷんは みませんでした。でも、えいがは とても おもしろかったです。";
const TANBUN_6A =
  "リーさんへ\nあしたの ハイキングですが、テレビで あしたは あめだと いって いましたから、らいしゅうの 土よう日に しませんか。あつまる ところは おなじで、えきの まえです。でも、じかんは 9じじゃ なくて、8じはんです。おべんとうは わたしが つくりますから、のみものを おねがいします。\nさとう";
const TANBUN_6B =
  "わたしの うちから 学校まで、バスで 20ぷん、じてんしゃで 30ぷん かかります。バスは はやいですが、あさは ひとが おおくて、たいへんです。それに、おかねも かかります。ですから、わたしは いつも じてんしゃで 学校へ 行きます。でも、あめの 日は バスに のります。";
const TANBUN_6C =
  "きょうは いそがしい 一日でした。ごぜんは 9じから 12じまで 大学で じゅぎょうが ありました。ひるごはんの あとで、としょかんで しゅくだいを すこし しました。5じから 8じまで コンビニで アルバイトを しました。うちに かえってから、また しゅくだいを して、11じに おわりました。";

const tanbun2: Question[] = [
  ...shared("内容理解（短文）", 1, TANBUN_4A, [
    ["ケンさんは なにを しますか。", ["へやの まどを しめます", "ゆうびんきょくへ 行きます", "4じに かえります", "かさを かいます"], "Mari meminta まどを しめて ください (tutup jendela). Yang pergi ke kantor pos adalah Mari, yang pulang sekitar pukul 4 juga Mari, dan membeli payung tidak disebut."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_4B, [
    ["この ひとは およいだ あとで なにを しますか。", ["ジュースを のみます", "1じかん ねます", "ごはんを つくります", "テレビを みます"], "Teks: およいだ あとで、つめたい ジュースを のみます. 1じかん adalah lama berenang, bukan tidur; memasak tidak disebut; menonton TV juga tidak disebut."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_4C, [
    ["あした なにを もって いきますか。", ["えんぴつと けしゴム", "えんぴつと じしょ", "じしょだけ", "けしゴムと じしょ"], "Yang diminta dibawa: えんぴつと けしゴム (pensil dan penghapus). Kamus tidak boleh dipakai (じしょは つかっては いけません), jadi setiap pilihan yang memuat じしょ salah."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_5A, [
    ["えいがかんに ついた とき、えいがは どうでしたか。", ["10ぷん まえに はじまって いました", "まだ はじまって いませんでした", "もう おわって いました", "4じ10ぷんから はじまりました"], "Film mulai pukul 4 dan mereka tiba pukul 4.10, jadi film sudah berjalan 10 menit. 'Belum mulai' salah karena mereka terlambat, 'sudah selesai' salah karena mereka masih menonton, dan 4.10 adalah waktu tiba, bukan waktu mulai."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6A, [
    ["リーさんは らいしゅうの 土よう日 どう しますか。", ["8じはんに えきの まえへ 行って、のみものを もって いきます", "9じに えきの まえへ 行って、のみものを もって いきます", "8じはんに えきの まえへ 行って、おべんとうを もって いきます", "8じはんに やまの まえへ 行って、のみものを もって いきます"], "Jam berubah dari 9 ke 8.30, tempat tetap di depan stasiun, dan Sato membuat bekal sehingga Lee membawa minuman. Pilihan 9じ memakai jam lama, pilihan おべんとう keliru karena bekal dibuat Sato, dan tempatnya bukan di gunung (やまの まえ)."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6B, [
    ["この ひとは どうして いつも じてんしゃで 学校へ 行きますか。", ["バスは ひとが おおくて、おかねも かかるから", "じてんしゃの ほうが はやいから", "バスていが とおいから", "じてんしゃが あたらしいから"], "Alasannya: bus pagi ramai (ひとが おおくて たいへん) dan berbayar (おかねも かかります). Sepeda justru lebih lambat (30 menit, bus 20 menit); halte yang jauh tidak disebut; sepeda baru juga tidak disebut."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6C, [
    ["しゅくだいは いつ おわりましたか。", ["アルバイトの あとで", "ひるごはんの まえに", "じゅぎょうの とき", "アルバイトの まえに"], "Sebelum kerja paruh waktu, di perpustakaan PR baru dikerjakan sedikit (すこし). PR selesai pukul 11 setelah pulang dari kerja paruh waktu. Sebelum makan siang ia kuliah, dan saat kuliah tidak disebut mengerjakan PR."],
  ]),
];

const CHUBUN_4 =
  "わたしの うちには いぬが 2ひき います。大きい いぬは シロで、ちいさい いぬは クロです。\nシロは 5さいで、とても しずかです。いつも にわで ねて います。クロは まだ 1さいで、とても げんきです。よく へやの なかを はしります。\nわたしは まいあさ 学校へ 行く まえに、シロと クロと さんぽします。ばんは あねが さんぽします。日よう日は かぞく みんなで こうえんへ 行きます。";

const CHUBUN_5 =
  "来週の 金よう日は ははの たんじょうびです。きのう、わたしは あねと いっしょに デパートへ プレゼントを かいに 行きました。\nはじめに、かばんの みせへ 行きました。あおい かばんが きれいでしたが、2まんえんでしたから、かいませんでした。それから、はなやへ 行きました。ははは きいろい はなが すきです。でも、はなは 金よう日の あさに かいます。\nさいごに、ハンカチの みせで しろい ハンカチを 2まい かいました。1まいは あねが ははに あげます。もう 1まいは わたしが あげます。";

const CHUBUN_6 =
  "わたしは 大学の 1ねんせいです。きょねんまで、まいあさ 7じはんに おきて いました。でも、いまは 6じに おきます。大学は うちから あるいて 10ぷんですから、とおく ありません。\n先月、ともだちの ゆいさんが 「いっしょに あさ こうえんを はしりませんか」と いいました。それで、いまは まいあさ 6じはんから 7じまで、ゆいさんと こうえんを はしって います。はじめは とても つかれましたが、いまは たのしいです。\nはしった あとで、うちで シャワーを あびて、あさごはんを たべます。あさごはんは まえより おいしいです。";

const chubun2: Question[] = [
  ...shared("内容理解（中文）", 1, CHUBUN_4, [
    ["クロは どんな いぬですか。", ["ちいさくて げんきな いぬ", "大きくて しずかな いぬ", "5さいの いぬ", "いつも にわで ねて いる いぬ"], "クロ adalah anjing kecil dan berumur 1 tahun yang sangat げんき. Besar dan tenang adalah ciri シロ, umur 5 tahun juga シロ, dan yang selalu tidur di halaman pun シロ."],
    ["ばんは だれが いぬと さんぽしますか。", ["あね", "わたし", "ちち", "かぞく みんな"], "ばんは あねが さんぽします (malam hari kakak perempuan). わたし berjalan-jalan pagi sebelum sekolah, ayah tidak disebut, dan keluarga bersama-sama hanya pergi ke taman pada hari Minggu."],
    ["シロは いつも なにを して いますか。", ["にわで ねて います", "へやの なかを はしって います", "こうえんで あそんで います", "学校へ 行きます"], "シロは いつも にわで ねて います. Berlari di dalam kamar adalah kebiasaan クロ, ke taman hanya hari Minggu, dan yang pergi ke sekolah adalah penulis."],
  ]),
  ...shared("内容理解（中文）", 2, CHUBUN_5, [
    ["どうして かばんを かいませんでしたか。", ["たかかったから", "きれいじゃ なかったから", "ははは あおが きらいだから", "みせが やすみだったから"], "Tasnya 2まんえん, jadi tidak dibeli karena mahal. Tasnya justru きれい, tidak disebut bahwa ibu tidak suka biru, dan tokonya buka karena mereka masuk ke sana."],
    ["はなは いつ かいますか。", ["金よう日の あさ", "きのう", "来週の 月よう日", "土よう日の あさ"], "はなは 金よう日の あさに かいます (Jumat pagi, hari ulang tahun ibu). Kemarin mereka hanya mampir ke toko bunga tanpa membeli; Senin dan Sabtu tidak disebut."],
    ["きのう かった ものは どれですか。", ["しろい ハンカチ 2まい", "しろい ハンカチ 1まい", "あおい かばん", "きいろい はな"], "Mereka membeli dua saputangan putih (2まい); 1まい adalah bagian masing-masing untuk diberikan, bukan jumlah yang dibeli. Tas biru tidak dibeli karena mahal, dan bunga kuning baru dibeli Jumat."],
  ]),
  ...shared("内容理解（中文）", 3, CHUBUN_6, [
    ["この ひとは どうして いま 6じに おきますか。", ["ゆいさんと こうえんを はしるから", "大学が とおいから", "あさごはんを つくるから", "じゅぎょうが はやいから"], "Sejak diajak Yui, ia berlari di taman mulai 6.30, jadi bangun pukul 6. Kampus justru dekat (10 menit jalan kaki), membuat sarapan tidak disebut, dan jam kuliah juga tidak disebut."],
    ["この ひとは まいあさ どのぐらい はしりますか。", ["30ぷん", "10ぷん", "1じかん", "1じかんはん"], "Berlari dari 6.30 sampai 7.00, yaitu 30 menit. 10 menit adalah jarak jalan kaki ke kampus, 1 jam adalah selisih bangun (6.00) sampai selesai lari (7.00), dan 1,5 jam adalah selisih jam bangun dulu dan sekarang."],
    ["ただしい ものは どれですか。", ["いまは はしるのが たのしいです", "はじめから ぜんぜん つかれませんでした", "ゆいさんは 大学の 先生です", "あさごはんを たべてから はしります"], "Teks: いまは たのしいです. Awalnya justru sangat lelah (とても つかれました), Yui adalah teman (ともだち), dan sarapan dimakan setelah berlari (はしった あとで)."],
  ]),
];

const JOHO_4 =
  "さくらまち バス　えき → びょういん\nあさ　7:10　7:40　8:10\nひる　12:10　12:40\nよる　6:10　6:40\n※ 土よう日と 日よう日は、ひるの バスは ありません。";
const JOHO_5 =
  "みなみ プール\n【りょうきん】\nおとな（13さいから）　500えん\nこども（6さい〜12さい）　200えん\n5さいまで　0えん\n【じかん】ごぜん 10じ〜ごご 8じ\n水よう日は やすみです。\n※ ひとり 3じかんまで およげます。";
const JOHO_6 =
  "日本語で 話しましょう　スピーチの かい\nとき　3月15日（土）ごご 1じ〜4じ\nところ　しみんセンター 2かい\nスピーチ　ひとり 3ぷん。テーマは 「わたしの くに」か 「すきな たべもの」です。\nもうしこみ　スピーチを したい 人は、3月8日（土）までに、なまえと テーマを メールで おくって ください。\n※ スピーチを 聞くだけの 人も 来て ください。もうしこみは いりません。\n※ 3じから、みんなで おちゃを のみます。";

const joho2: Question[] = [
  ...shared("情報検索", 1, JOHO_4, [
    ["月よう日の あさ 7じ20ぷんに えきの バスていに つきました。つぎの バスは なんじですか。", ["7じ40ぷん", "7じ10ぷん", "8じ10ぷん", "7じ20ぷん"], "Setelah 7.20, bus berikutnya 7.40. 7.10 sudah lewat, 8.10 adalah bus sesudahnya, dan 7.20 adalah jam tiba, bukan jadwal bus."],
    ["日よう日の 12じに えきの バスていに 行きました。つぎの バスは なんじですか。", ["ごご 6じ10ぷん", "12じ10ぷん", "12じ40ぷん", "あさ 7じ10ぷん"], "Sabtu dan Minggu tidak ada bus siang (※), jadi bus berikutnya 6.10 malam. 12.10 dan 12.40 hanya ada pada hari kerja, dan 7.10 pagi sudah lewat."],
    ["この バスは どこへ 行きますか。", ["びょういん", "えき", "がっこう", "デパート"], "えき → びょういん: bus berangkat dari stasiun menuju rumah sakit. えき adalah tempat berangkat, sekolah dan department store tidak disebut."],
  ]),
  ...shared("情報検索", 2, JOHO_5, [
    ["ちちと わたし（10さい）と おとうと（4さい）で 行きます。ぜんぶで いくらですか。", ["700えん", "900えん", "1,000えん", "500えん"], "Ayah 500 + saya (10 tahun) 200 + adik (4 tahun) 0 = 700えん. 900 menghitung adik 200 padahal 5 tahun ke bawah gratis, 1,000 menghitung saya sebagai orang dewasa, dan 500 hanya harga ayah."],
    ["プールが やすみの 日は いつですか。", ["水よう日", "月よう日", "土よう日", "日よう日"], "水よう日は やすみです (Rabu libur). Senin, Sabtu, dan Minggu kolam buka seperti biasa."],
    ["ごご 6じに プールに 入りました。なんじまで およげますか。", ["ごご 8じ", "ごご 9じ", "ごご 7じ", "ごご 6じはん"], "Boleh berenang sampai 3 jam (pukul 9), tetapi kolam tutup pukul 8 malam, jadi hanya sampai 8じ. 9じ melewati jam tutup, sedangkan 7じ dan 6じはん lebih awal tanpa alasan."],
  ]),
  ...shared("情報検索", 3, JOHO_6, [
    ["スピーチを したい 人は なにを しますか。", ["3月8日までに なまえと テーマを メールで おくる", "3月15日に なまえと テーマを いう", "3月8日までに でんわを する", "3月15日までに メールを おくる"], "Pendaftaran pembicara: kirim nama dan tema lewat email paling lambat 8 Maret. 15 Maret adalah hari acara, bukan batas daftar; telepon tidak disebut; batas emailnya 8 Maret, bukan 15 Maret."],
    ["スピーチを 聞くだけの 人は どう しますか。", ["もうしこまないで、3月15日に 行く", "3月8日までに メールを おくる", "3月15日までに もうしこむ", "しみんセンターに でんわを する"], "Pendengar saja tidak perlu daftar (もうしこみは いりません) dan langsung datang. Email sampai 8 Maret hanya untuk pembicara, mendaftar sampai 15 Maret tidak diperlukan, dan menelepon tidak disebut."],
    ["ただしい ものは どれですか。", ["スピーチは ひとり 3ぷんです", "スピーチは ごご 3じから はじまります", "テーマは 「わたしの かぞく」でも いいです", "おちゃは ごご 1じから のみます"], "スピーチ　ひとり 3ぷん. Acara mulai pukul 1 (pukul 3 adalah waktu minum teh), tema hanya 「わたしの くに」 atau 「すきな たべもの」, dan teh diminum mulai pukul 3, bukan pukul 1."],
  ]),
];

const kadaiRikai2: Question[] = [
  kadai(
    1,
    "女の人と 男の人が 話して います。",
    "男の人は かばんを どこに おきますか。",
    "男：この かばん、どこに おきましょうか。女：つくえの うえに おいて ください。あ、つくえの うえは 本が たくさん ありますね。じゃあ、いすの したに おいて ください。男：はい、わかりました。",
    ["いすの した", "つくえの うえ", "いすの うえ", "つくえの した"],
    "Awalnya di atas meja, tetapi meja penuh buku, jadi diganti いすの した. いすの うえ dan つくえの した tidak disebut.",
  ),
  kadai(
    1,
    "先生が 学生に 話して います。",
    "学生は きょう うちで なにを しますか。",
    "きょうの しゅくだいは 15ページです。16ページは あした クラスで します。それから、あしたは かんじの テストが ありますから、うちで かんじも べんきょうして ください。",
    ["15ページと かんじの べんきょう", "16ページと かんじの べんきょう", "15ページだけ", "15ページと 16ページ"],
    "PR halaman 15 ditambah belajar kanji untuk tes besok. Halaman 16 dikerjakan besok di kelas, jadi pilihan yang memuat 16ページ salah; 15ページだけ melupakan belajar kanji.",
  ),
  kadai(
    2,
    "みせで 女の人と 男の人が 話して います。",
    "女の人は どの シャツを かいますか。",
    "女：すみません、この しろい シャツ、もう すこし ちいさいのは ありますか。男：すみません。しろは この 大きいのだけです。くろい シャツは ちいさいのも ありますよ。女：くろは あまり すきじゃ ありません。じゃあ、この しろいのを ください。",
    ["しろくて 大きい シャツ", "しろくて ちいさい シャツ", "くろくて ちいさい シャツ", "くろくて 大きい シャツ"],
    "Kemeja putih hanya ada yang besar, dan ia tidak suka hitam, jadi membeli yang putih besar. Putih kecil tidak tersedia, dan kedua pilihan hitam ditolak (くろは あまり すきじゃ ありません).",
  ),
  kadai(
    3,
    "会社で 女の人と 男の人が 話して います。",
    "男の人は あした なんじに 会社に 来ますか。",
    "女：あしたの かいぎは 10じからです。男：じゃあ、9じはんに 来ます。女：かいぎの まえに へやの じゅんびが ありますから、もう すこし はやく 来て ください。9じに おねがいします。男：わかりました。あ、でも、あしたは 9じに びょういんへ 行きます。女：そうですか。じゃあ、かいぎの はじまる じかんに 来て ください。じゅんびは わたしが します。",
    ["10じ", "9じはん", "9じ", "11じ"],
    "Usul 9.30 diganti 9.00, tetapi pukul 9 ia ke rumah sakit. Akhirnya ia diminta datang saat rapat mulai, yaitu pukul 10. 9じはん dan 9じ adalah rencana yang batal, 11じ tidak disebut.",
  ),
  kadai(
    3,
    "どうぶつえんで 男の人と 女の人が 話して います。",
    "男の人は きっぷを ぜんぶで なんまい かいますか。",
    "男：すみません、おとな 2まいと こども 2まい ください。女：こどもは なんさいですか。5さいまでは きっぷは いりません。男：上の 子は 8さいで、下の 子は 4さいです。女：じゃあ、おとな 2まいと こども 1まいですね。男：あ、それから、ははも いっしょです。おとなを もう 1まい おねがいします。",
    ["4まい", "5まい", "3まい", "6まい"],
    "Anak 4 tahun tidak perlu tiket, lalu ibunya ikut: dewasa 3 + anak 1 = 4 lembar. 5まい masih menghitung anak 4 tahun, 3まい belum menghitung ibu, dan 6まい tidak sesuai hitungan mana pun.",
  ),
];

const pointRikai2: Question[] = [
  point(
    1,
    "女の人と 男の人が 話して います。",
    "男の人は なにを のみますか。",
    "女：なにを のみますか。コーヒーですか。男：いいえ、コーヒーは きょう もう 3ばい のみました。おちゃを おねがいします。女：つめたい おちゃですか。男：いいえ、あたたかい おちゃを ください。",
    ["あたたかい おちゃ", "つめたい おちゃ", "コーヒー", "ジュース"],
    "Ia menolak kopi karena sudah 3 cangkir, lalu meminta teh hangat (あたたかい おちゃ). Teh dingin ditolak (いいえ), dan jus tidak disebut.",
  ),
  point(
    1,
    "男の人と 女の人が 話して います。",
    "女の人の へやは なんがいですか。",
    "男：やまださんの へやは 3がいですか。女：いいえ、3がいは ともだちの へやです。わたしの へやは 5かいです。男：エレベーターは ありますか。女：はい。でも、わたしは いつも かいだんを つかいます。",
    ["5かい", "3がい", "2かい", "8かい"],
    "わたしの へやは 5かいです. Lantai 3 adalah kamar temannya, sedangkan lantai 2 dan 8 tidak disebut.",
  ),
  point(
    3,
    "女の人と 男の人が 話して います。",
    "男の人は どうして あたらしい じてんしゃを かいましたか。",
    "女：あたらしい じてんしゃですね。まえの じてんしゃは ふるかったですか。男：いいえ、まえのも いい じてんしゃでした。いまは おとうとが つかって います。女：そうですか。じゃあ、どうして かいましたか。男：らいげつから 会社が とおく なりますから、もっと はやい じてんしゃが ほしかったです。",
    ["会社が とおく なるから", "まえの じてんしゃが ふるかったから", "おとうとに じてんしゃを あげたかったから", "じてんしゃが やすかったから"],
    "Alasannya: mulai bulan depan kantornya jadi jauh, jadi ia ingin sepeda yang lebih cepat. Sepeda lama masih bagus (いいえ), adiknya memang memakai sepeda lama tetapi itu bukan alasan membeli, dan harga tidak disebut.",
  ),
  point(
    3,
    "男の人と 女の人が 話して います。",
    "二人は いつ テニスを しますか。",
    "男：こんどの 土よう日、いっしょに テニスを しませんか。女：土よう日は アルバイトが あります。日よう日は どうですか。男：日よう日は あめですよ。女：そうですか。じゃあ、来週の 水よう日は どうですか。男：水よう日は 4じまで じゅぎょうが あります。4じはんからは どうですか。女：いいですよ。",
    ["水よう日の 4じはん", "土よう日の ごご", "日よう日の ごご", "水よう日の 4じ"],
    "Sabtu wanita kerja paruh waktu, Minggu hujan, dan Rabu pria kuliah sampai pukul 4, jadi mereka sepakat Rabu pukul 4.30. 水よう日の 4じ salah karena saat itu kuliahnya baru selesai.",
  ),
];

const hatsuwaHyogen2: Question[] = [
  ...hatsuwa(1, [
    ["ねる まえに、かぞくに なんと いいますか。", ["おやすみなさい。", "おはよう ございます。", "いただきます。"], "Sebelum tidur: おやすみなさい. おはよう ございます adalah salam pagi, いただきます diucapkan sebelum makan."],
    ["ともだちに プレゼントを もらいました。なんと いいますか。", ["ありがとう。", "どういたしまして。", "どうぞ。"], "Menerima hadiah: ありがとう. どういたしまして adalah jawaban atas ucapan terima kasih, どうぞ diucapkan saat memberi atau mempersilakan."],
  ]),
  ...hatsuwa(2, [
    ["でんしゃで すわって います。おばあさんが 立って います。おばあさんに なんと いいますか。", ["どうぞ、ここに すわって ください。", "ここに すわっても いいですか。", "おばあさん、すわりましょうか。"], "Menawarkan tempat duduk: どうぞ、ここに すわって ください. すわっても いいですか meminta izin untuk duduk sendiri, dan すわりましょうか menawarkan diri untuk duduk, padahal kita sudah duduk."],
    ["みちが わかりません。えきへ 行きたいです。みちを あるいて いる 人に なんと いいますか。", ["すみません、えきは どこですか。", "すみません、えきへ 行きましょう。", "えきへ 行って ください。"], "Bertanya jalan: すみません、えきは どこですか. 行きましょう adalah ajakan pergi bersama, sedangkan 行って ください adalah permintaan seperti kepada sopir taksi."],
  ]),
  ...hatsuwa(3, [
    ["ともだちが おもい にもつを もって います。てつだいたいです。なんと いいますか。", ["にもつ、もちましょうか。", "にもつ、もって ください。", "にもつ、もちませんか。"], "Menawarkan bantuan memakai 〜ましょうか: もちましょうか (mau saya bawakan?). もって ください justru menyuruh teman membawa, dan もちませんか adalah ajakan agar teman yang membawa."],
    ["じゅぎょうの あとで、先生に しつもんが あります。なんと いいますか。", ["先生、すみません。しつもんを しても いいですか。", "先生、しつもんを して ください。", "先生、しつもんが ありませんか。"], "Meminta izin bertanya: 〜ても いいですか. しつもんを して ください menyuruh guru yang bertanya, dan しつもんが ありませんか menanyakan apakah guru punya pertanyaan."],
  ]),
];

const sokujiOto2: Question[] = [
  ...sokuji(1, [
    ["いま なんじですか。", ["3じはんです。", "3じかんです。", "3がいです。"], "なんじ menanyakan jam: 3じはん (pukul setengah empat). 3じかん = lamanya 3 jam, 3がい = lantai 3."],
    ["おしごとは なんですか。", ["かいしゃいんです。", "げんきです。", "あしたです。"], "Ditanya pekerjaan: かいしゃいんです (karyawan). げんきです menjawab kabar, あしたです menjawab kapan."],
  ]),
  ...sokuji(2, [
    ["この かさ、かりても いいですか。", ["ええ、どうぞ。", "はい、かりました。", "いいえ、かして ください。"], "Dimintai izin meminjam: ええ、どうぞ (silakan). かりました berarti kita sendiri sudah meminjam, dan かして ください justru meminta dipinjami."],
  ]),
  ...sokuji(3, [
    ["けさ、なにか たべましたか。", ["いいえ、なにも たべませんでした。", "はい、なにも たべました。", "いいえ、たべます。"], "なにか (sesuatu) dijawab いいえ、なにも 〜ませんでした (tidak … apa pun). なにも harus diikuti bentuk negatif, jadi なにも たべました salah; たべます adalah bentuk sekarang/akan, padahal yang ditanya tadi pagi."],
    ["この かんじ、なんと よみますか。", ["「やま」と よみます。", "はい、よみます。", "かんじが すきです。"], "なんと よみますか menanyakan cara baca, jadi dijawab dengan bacaannya: 「やま」と よみます. はい、よみます menjawab pertanyaan ya/tidak, dan かんじが すきです tidak menjawab pertanyaan."],
  ]),
];

export const jlptN5Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...kanjiYomi,
    ...hyoki,
    ...bunmyaku,
    ...iikae,
    ...bunpo,
    ...kumitate,
    ...bunsho,
    ...tanbun,
    ...chubun,
    ...joho,
    ...kadaiRikai,
    ...pointRikai,
    ...hatsuwaHyogen,
    ...sokujiOto,
    ...kanjiYomi2,
    ...hyoki2,
    ...bunmyaku2,
    ...iikae2,
    ...bunpo2,
    ...kumitate2,
    ...bunsho2,
    ...tanbun2,
    ...chubun2,
    ...joho2,
    ...kadaiRikai2,
    ...pointRikai2,
    ...hatsuwaHyogen2,
    ...sokujiOto2,
  ],
  taskGroups: [
    { name: "言語知識（文字・語彙）", tasks: ["漢字読み", "表記", "文脈規定", "言い換え類義"] },
    { name: "言語知識（文法）・読解", tasks: ["文法形式の判断", "文の組み立て", "文章の文法", "内容理解（短文）", "内容理解（中文）", "情報検索"] },
    { name: "聴解", tasks: ["課題理解", "ポイント理解", "発話表現", "即時応答"] },
  ],
  taskAlias: {
    文法形式: "文法形式の判断",
    文法: "文法形式の判断",
    "文の組み立て ★": "文の組み立て",
    読解: "内容理解（短文）",
    聴解: "ポイント理解",
  },
};
