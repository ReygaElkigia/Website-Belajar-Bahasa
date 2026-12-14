import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal JLPT N4: 9 soal per jenis tugas (6 untuk tiap jenis 読解), bertahap
 * dari Dasar ke Mahir dalam cakupan N4 (sekitar 300 kanji; bentuk potensial,
 * pasif, kausatif, 〜そうだ, 〜ようにする/なる, 〜てしまう, ungkapan memberi-menerima
 * dan keigo dasar). Semua soal ditulis tim Tutur meniru jenis tugas resmi,
 * bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Item = [prompt: string, opts: string[], explain: string];

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const set = (task: string, level: Lv, items: Item[]): Question[] => items.map(([prompt, opts, explain]) => mc({ task, level, prompt, opts, explain }));

/** 言い換え類義: kalimat dengan bagian bertanda ⟨ ⟩, pilih kalimat yang maknanya paling dekat. */
const paraphrase = (level: Lv, items: Item[]): Question[] =>
  items.map(([s, opts, explain]) => mc({ task: "言い換え類義", level, prompt: `${s} Kalimat mana yang artinya paling dekat?`, opts, explain }));

/** 用法: pilih kalimat yang memakai kata itu dengan benar. */
const yoho = (level: Lv, items: Item[]): Question[] =>
  items.map(([word, opts, explain]) => mc({ task: "用法", level, prompt: `「${word}」 dipakai dengan benar di kalimat mana?`, opts, explain }));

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
    ["毎朝 ⟨牛乳⟩ を 飲みます。", ["ぎゅうにゅう", "ぎゅにゅう", "ぎゅうにゅ", "うしちち"], "牛乳 = ぎゅうにゅう (susu sapi): kedua suku kata bervokal panjang."],
    ["⟨春⟩ に なると、さくらが さきます。", ["はる", "ばる", "しゅん", "あき"], "春 dibaca はる (musim semi). しゅん adalah bacaan on, mis. 春分."],
    ["この 道は 夜に なると ⟨暗い⟩ です。", ["くらい", "ぐらい", "くろい", "あかい"], "暗い = くらい (gelap). くろい = hitam (黒い), あかい = merah (赤い); terang adalah あかるい (明るい)."],
  ]),
  ...set("漢字読み", 2, [
    ["子どもの ころから ピアノを ⟨習って⟩ います。", ["ならって", "なろって", "ならて", "かよって"], "習う = ならう (belajar dari guru); bentuk て: ならって, dengan つ kecil."],
    ["父は 車の ⟨運転⟩ が 上手です。", ["うんてん", "うんでん", "うんてい", "うってん"], "運転 = うんてん (menyetir), てん tidak bersuara."],
    ["熱が あるので、⟨医者⟩ に みて もらいました。", ["いしゃ", "いじゃ", "いいしゃ", "いしゃあ"], "医者 = いしゃ (dokter), pendek dan tidak bersuara."],
  ]),
  ...set("漢字読み", 3, [
    ["今日は わたしの たんじょうびなので、⟨特別⟩ な 日です。", ["とくべつ", "とくべち", "どくべつ", "とっべつ"], "特別 = とくべつ (istimewa)."],
    ["⟨地図⟩ を 見ながら 町を 歩きました。", ["ちず", "ちづ", "じず", "ちと"], "地図 = ちず (peta). Ditulis ず, bukan づ."],
    ["ふじさんは ⟨世界⟩ でも 有名な 山です。", ["せかい", "せいかい", "せがい", "よかい"], "世界 = せかい (dunia): せ pendek, かい tidak bersuara."],
  ]),
];

const hyoki: Question[] = [
  ...set("表記", 1, [
    ["日本の 夏は とても ⟨あつい⟩ です。", ["暑い", "晴い", "暗い", "昼い"], "あつい untuk cuaca ditulis 暑い. 暗い dibaca くらい (gelap)."],
    ["⟨あに⟩ は 銀行で 働いて います。", ["兄", "弟", "足", "見"], "あに (kakak laki-laki) = 兄. 弟 = おとうと (adik laki-laki)."],
    ["週末、友だちと ⟨えいが⟩ を 見に 行きます。", ["映画", "英画", "映両", "央画"], "えいが (film) = 映画. 英 (えい) bunyinya sama, tetapi berarti Inggris."],
  ]),
  ...set("表記", 2, [
    ["部屋を 出る とき、⟨でんき⟩ を けして ください。", ["電気", "電汽", "雷気", "電机"], "でんき (listrik/lampu) = 電気. 雷 (petir) mirip 電."],
    ["駅で 友だちを ⟨まって⟩ います。", ["待って", "持って", "特って", "侍って"], "まつ (menunggu) = 待つ. 持つ = もつ (memegang); bentuknya mirip."],
    ["母の ⟨りょうり⟩ は とても おいしいです。", ["料理", "科理", "料里", "料埋"], "りょうり (masakan) = 料理. 科 mirip 料; 里 dan 埋 mirip 理."],
  ]),
  ...set("表記", 3, [
    ["わからない ことを 先生に ⟨しつもん⟩ しました。", ["質問", "質間", "員問", "質聞"], "しつもん (pertanyaan) = 質問: 問 berisi 口 (mulut). 間 (あいだ) dan 聞 (きく) mirip."],
    ["授業の 前に ⟨きょうしつ⟩ を そうじします。", ["教室", "数室", "教屋", "教空"], "きょうしつ (ruang kelas) = 教室. 数 (かず) mirip 教."],
    ["来週、日本語の ⟨しけん⟩ が あります。", ["試験", "試険", "誠験", "試検"], "しけん (ujian) = 試験. 険 dan 検 dibaca けん juga, tetapi bukan untuk kata ini."],
  ]),
];

const bunmyaku: Question[] = [
  ...set("文脈規定", 1, [
    ["わたしは 日本の 文化に （　） が あります。", ["きょうみ", "しゅみ", "よてい", "けいかく"], "〜に きょうみが ある = tertarik pada. しゅみ (hobi) tidak dipakai dengan に 〜が ある."],
    ["この 本は もう 読んだので、図書館に （　）。", ["かえします", "かります", "かします", "ひろいます"], "Buku sudah dibaca, jadi dikembalikan ke perpustakaan: かえす."],
    ["寒いので、ストーブを （　） ください。", ["つけて", "けして", "あけて", "おして"], "Dingin, jadi nyalakan pemanas: つける."],
  ]),
  ...set("文脈規定", 2, [
    ["大切な かぎなので、（　） かばんに 入れて ください。", ["かならず", "ぜんぜん", "なかなか", "たまに"], "かならず = pasti/selalu: kunci penting harus selalu dimasukkan ke tas. ぜんぜん dan なかなか dipakai dengan bentuk negatif, dan たまに (kadang-kadang) tidak cocok untuk barang penting."],
    ["友だちが 結婚するので、お（　） の 手紙を 書きました。", ["いわい", "みまい", "みやげ", "まつり"], "おいわい = ucapan selamat (pernikahan). おみまい untuk orang sakit."],
    ["朝から 頭が いたいので、会社を （　）。", ["休みました", "やめました", "おくれました", "かよいました"], "Sakit kepala, jadi tidak masuk kerja: 会社を 休む."],
  ]),
  ...set("文脈規定", 3, [
    ["電車の 中に かさを （　） しまいました。", ["わすれて", "ひろって", "うって", "かざって"], "〜に わすれる = ketinggalan di suatu tempat; 〜てしまう menunjukkan penyesalan."],
    ["かぜを ひいたので、病院で 薬を （　）。", ["もらいました", "あげました", "はらいました", "ひろいました"], "Menerima obat dari rumah sakit: 薬を もらう."],
    ["新しい 仕事に まだ （　） ので、毎日 つかれます。", ["なれて いない", "なおって いない", "たりて いない", "かまって いない"], "〜に なれる = terbiasa. Belum terbiasa dengan pekerjaan baru, jadi lelah."],
  ]),
];

const iikae: Question[] = [
  ...paraphrase(1, [
    ["この ケーキは ⟨あまい⟩ です。", ["この ケーキは さとうが たくさん 入って います。", "この ケーキは しおが たくさん 入って います。", "この ケーキは からいです。", "この ケーキは つめたいです。"], "あまい = manis, artinya banyak gula (さとう)."],
    ["弟は 今朝 ⟨ねぼう⟩ しました。", ["弟は 今朝 おそく 起きました。", "弟は 昨日の 夜 おそく ねました。", "弟は 今朝 早く 起きました。", "弟は 昨日の 夜 よく ねむれませんでした。"], "ねぼう = bangun kesiangan (起きるのが おそい)."],
    ["⟨しょくどう⟩ で 昼ごはんを 食べました。", ["ごはんを 食べる ところで 昼ごはんを 食べました。", "本を 読む ところで 昼ごはんを 食べました。", "薬を もらう ところで 昼ごはんを 食べました。", "スポーツを する ところで 昼ごはんを 食べました。"], "しょくどう (食堂) = kantin, tempat makan."],
  ]),
  ...paraphrase(2, [
    ["父は 去年 ⟨たばこを やめました⟩。", ["父は 今 たばこを すって いません。", "父は 去年 たばこを すい始めました。", "父は 今も たばこを たくさん すって います。", "父は 去年 たばこを 買いに 行きました。"], "やめる = berhenti, jadi sekarang tidak merokok lagi."],
    ["この 道は 夜 ⟨きけん⟩ です。", ["この 道は 夜 あぶないです。", "この 道は 夜 あんぜんです。", "この 道は 夜 せまいです。", "この 道は 夜 にぎやかです。"], "きけん (危険) = berbahaya, sama dengan あぶない. あんぜん = aman."],
    ["山田さんは 今 ⟨るす⟩ です。", ["山田さんは 今 家に いません。", "山田さんは 今 家に います。", "山田さんは 今 ねて います。", "山田さんは 今 病気です。"], "るす = sedang tidak di rumah."],
  ]),
  ...paraphrase(3, [
    ["⟨さっき⟩ 田中さんから 電話が ありました。", ["少し 前に 田中さんから 電話が ありました。", "きのう 田中さんから 電話が ありました。", "少し あとで 田中さんから 電話が あります。", "毎日 田中さんから 電話が あります。"], "さっき = tadi, beberapa saat yang lalu (少し 前)."],
    ["あの 店は ⟨いつも すいて います⟩。", ["あの 店は いつも 客が 少ないです。", "あの 店は いつも 客が 多いです。", "あの 店は いつも 開いて います。", "あの 店は いつも 安いです。"], "すいて いる = sepi, sedikit orang. Hati-hati: あいて いる = buka."],
    ["弟は 先生に ⟨しかられました⟩。", ["先生は 弟を おこりました。", "先生は 弟を ほめました。", "先生は 弟を しょうかいしました。", "先生は 弟を 手伝いました。"], "しかられる (pasif dari しかる) = dimarahi, sama dengan 先生が おこった."],
  ]),
];

const yohoQ: Question[] = [
  ...yoho(1, [
    ["こしょう", ["この エレベーターは こしょうして いるので、階段を 使って ください。", "道で ころんで、足が こしょうしました。", "かぜで のどが こしょうしました。", "雨で サッカーの 試合が こしょうしました。"], "こしょう = rusak, untuk mesin atau alat. Kaki atau tenggorokan tidak こしょうする."],
    ["おつり", ["1,000円 出したら、200円の おつりを もらいました。", "旅行の おつりに、友だちに おかしを 買いました。", "毎月 家の おつりを はらって います。", "空から おつりが ふって きました。"], "おつり = uang kembalian. Oleh-oleh = おみやげ, sewa rumah = やちん."],
    ["ひろう", ["道で さいふを ひろったので、交番に とどけました。", "友だちに 本を ひろって あげました。", "毎朝 電車に ひろって 会社へ 行きます。", "毎晩 シャワーを ひろいます。"], "ひろう = memungut barang dari tanah atau jalan."],
  ]),
  ...yoho(2, [
    ["ねっしん", ["弟は ねっしんに ピアノを れんしゅうして います。", "この スープは ねっしんで、飲めません。", "外は ねっしんな 雨が ふって います。", "部屋が ねっしんで、とても きれいです。"], "ねっしん = tekun, bersemangat (orang yang melakukannya)."],
    ["ちょうど", ["今 ちょうど 12時に なりました。", "あしたは ちょうど 雨が ふるかもしれません。", "ちょうど 来週 また 来て ください。", "手伝って くれて、ちょうど ありがとう。"], "ちょうど = tepat, persis (waktu atau jumlah)."],
    ["たてる", ["夏休みの 旅行の 計画を たてました。", "毎朝 6時に たてて、顔を あらいます。", "友だちに 電話を たてました。", "シャツに アイロンを たてました。"], "計画を たてる = menyusun rencana. Bangun tidur = 起きる, menelepon = 電話を かける."],
  ]),
  ...yoho(3, [
    ["すっかり", ["友だちとの やくそくを すっかり わすれて いました。", "あしたは すっかり 雨が ふるでしょう。", "今日は すっかり 寒いですね。", "来週 すっかり 会いましょう。"], "すっかり = sama sekali, benar-benar (lupa, berubah, selesai)."],
    ["にあう", ["その 赤い セーター、よく にあって いますね。", "二人の 意見が にあいました。", "この かぎは ドアに にあいません。", "駅で 先生に にあいました。"], "にあう = cocok dipakai (pakaian, gaya). Pendapat sama = 意見が 合う."],
    ["えんりょ", ["どうぞ、えんりょしないで たくさん 食べて ください。", "えんりょが あるので、先に 帰ります。", "雨が えんりょして、試合が 中止に なりました。", "この 部屋は えんりょで、気持ちが いいです。"], "えんりょしないで = jangan sungkan. 用事が ある = ada keperluan."],
  ]),
];

// ---------- 言語知識（文法）・読解 ----------

const bunpo: Question[] = [
  ...set("文法形式の判断", 1, [
    ["毎日 練習したので、漢字が 読める ように （　）。", ["なりました", "しました", "いました", "ありました"], "Bentuk potensial + ように なる = menjadi bisa. ように する = berusaha agar."],
    ["雨が ふりそう （　）、かさを 持って 行きます。", ["なので", "なのに", "ので", "けど"], "〜そうだ diperlakukan seperti kata sifat な: ふりそうなので (karena sepertinya akan hujan)."],
    ["この 写真は 父 （　） とられました。", ["に", "を", "で", "へ"], "Kalimat pasif: pelaku ditandai に (difoto oleh ayah)."],
  ]),
  ...set("文法形式の判断", 2, [
    ["母は 子どもに 野菜を （　）。", ["食べさせました", "食べられました", "食べさせられました", "食べて いました"], "Kausatif: ibu menyuruh anak makan sayur = 子どもに 食べさせる."],
    ["天気よほうに よると、あしたは 雪が ふる （　） です。", ["そう", "ところ", "つもり", "ばかり"], "〜に よると … 〜そうです = menurut … katanya (hearsay)."],
    ["電車が おくれて いるので、会議に 間に合わない （　）。", ["かもしれません", "ことに します", "ように します", "つもりです"], "Kemungkinan (mungkin tidak keburu): 〜かもしれません. Bentuk lain menyatakan kehendak."],
  ]),
  ...set("文法形式の判断", 3, [
    ["先生が あした 何時に （　） か、知って いますか。", ["いらっしゃる", "まいる", "いただく", "おる"], "Hormat (sonkeigo) untuk 'datang' milik guru: いらっしゃる. まいる dan おる adalah bentuk merendah."],
    ["宿題を 忘れない （　）、手に 書いて おきました。", ["ように", "ことに", "のに", "ところ"], "〜ないように = supaya tidak; dipakai dengan kata kerja yang tak bisa dikendalikan seperti 忘れる."],
    ["部屋の 電気が （　） まま、出かけて しまいました。", ["ついた", "つけた", "つく", "つけて"], "電気が (intransitif) → ついた まま. つけた まま butuh partikel を."],
  ]),
];

const kumitate: Question[] = [
  star(1, "この かばんは ＿＿ ＿＿ ★ ＿＿ 使って います。", ["軽くて", "じょうぶ", "なので", "毎日"], "Tas ini ringan dan kuat, jadi saya pakai setiap hari."),
  star(1, "母に ＿＿ ＿＿ ★ ＿＿ 言われました。", ["部屋を", "そうじ", "する", "ように"], "Saya disuruh ibu membersihkan kamar."),
  star(1, "日本へ ＿＿ ＿＿ ★ ＿＿ います。", ["留学する", "ために", "アルバイトを", "して"], "Saya bekerja paruh waktu untuk belajar ke Jepang."),
  star(2, "この 本は ＿＿ ＿＿ ★ ＿＿ やさしいですよ。", ["子ども", "でも", "読める", "ぐらい"], "Buku ini cukup mudah sampai anak-anak pun bisa membacanya."),
  star(2, "わたしは ＿＿ ＿＿ ★ ＿＿ ことが あります。", ["日本の", "おまつりを", "見に", "行った"], "Saya pernah pergi melihat festival Jepang."),
  star(2, "会議が ＿＿ ＿＿ ★ ＿＿ おきました。", ["始まる", "前に", "資料を", "コピーして"], "Sebelum rapat dimulai, saya sudah memfotokopi dokumennya."),
  star(3, "A「その ケーキ、＿＿ ＿＿ ★ ＿＿ か。」 B「ええ、どうぞ。」", ["一つ", "食べて", "みても", "いいです"], "Bolehkah saya mencoba makan satu kue itu?"),
  star(3, "これは ＿＿ ＿＿ ★ ＿＿ お寺です。", ["600年前に", "たてられた", "と", "言われて いる"], "Ini kuil yang konon dibangun 600 tahun lalu."),
  star(3, "母に ＿＿ ＿＿ ★ ＿＿ しまいました。", ["たのまれた", "買い物を", "すっかり", "忘れて"], "Saya benar-benar lupa belanjaan yang dititipkan ibu."),
];

const GAP_PROMPT = (n: number) => `Pilih yang paling tepat untuk （${n}）.`;

const BUNSHO_1 =
  "「日本の 食べ物」 アリ\nわたしは 去年から 大阪に 住んで います。大阪には おいしい 食べ物が たくさん あります。（1）、たこやきが いちばん 好きです。\nはじめて たこやきを 食べた とき、とても あつかったので、口の 中を やけどして しまいました。（2）、今では 毎週 食べて います。\n来月、国から 母が 来ます。母にも ぜひ たこやきを （3） と 思って います。";

const BUNSHO_2 =
  "「スマートフォン」 キム\nわたしは 毎日 スマートフォンを 使って います。電話や メールだけでは なく、地図を 見たり、辞書で ことばを 調べたり する ことも できて、とても 便利です。\n（1）、使いすぎるのは よくないと 思います。わたしは 前、夜 おそくまで スマートフォンで ゲームを して いたので、朝 起きられない ことが よく ありました。授業にも 何回か （2）。\nそれで、先月から 夜 11時に なったら、スマートフォンを 使わない （3）。今は 毎朝 早く 起きられるように なりました。";

const BUNSHO_3 =
  "「ボランティア」 マリオ\n先週の 日曜日、わたしは 町の 公園で そうじの ボランティアを しました。朝 8時に 集まった 人は 30人ぐらいで、子どもから おとしよりまで、いろいろな 人が いました。\n公園には ごみが 思ったより 多くて、びっくりしました。特に、ペットボトルや おかしの ふくろが たくさん （1）。でも、みんなで 2時間 そうじを したら、公園は とても きれいに なりました。\nそうじの あと、となりで そうじを して いた おじいさんが、「外国の 方も 来て くださって、うれしいです」と （2）。わたしも 町の 人の やくに 立てて、うれしかったです。\n来月も ボランティアが あるそうです。今度は 友だちも （3） と 思って います。";

const bunsho: Question[] = [
  ...shared("文章の文法", 1, BUNSHO_1, [
    [GAP_PROMPT(1), ["その 中でも", "それでは", "それに", "ところで"], "その 中でも = di antara semua itu; memilih satu dari 'banyak makanan enak'."],
    [GAP_PROMPT(2), ["でも", "だから", "それに", "たとえば"], "Pengalaman pertama buruk (lidah terbakar), tetapi sekarang tiap minggu makan: でも (tetapi)."],
    [GAP_PROMPT(3), ["食べて もらいたい", "食べて あげたい", "食べさせられたい", "食べて くれたい"], "〜て もらいたい = ingin (ibu) melakukan sesuatu untuk saya. くれたい tidak ada; あげたい berarti saya yang makan untuk ibu."],
  ]),
  ...shared("文章の文法", 2, BUNSHO_2, [
    [GAP_PROMPT(1), ["しかし", "だから", "そして", "たとえば"], "Paragraf 1 memuji kepraktisan, paragraf 2 menyebut sisi buruk: しかし (namun)."],
    [GAP_PROMPT(2), ["おくれて しまいました", "おくれて おきました", "おくれて みました", "おくれて あげました"], "〜て しまう = terlanjur (hal yang disesali): terlambat masuk kelas."],
    [GAP_PROMPT(3), ["ことに しました", "ように 見えました", "ところでした", "そうです"], "〜ことに する = memutuskan sendiri. Ia memutuskan tidak memakai ponsel setelah pukul 11."],
  ]),
  ...shared("文章の文法", 3, BUNSHO_3, [
    [GAP_PROMPT(1), ["すてられて いました", "すてて いました", "すてさせて いました", "すてて おきました"], "Sampah yang menjadi subjek (ペットボトルが) dibuang orang: pasif すてられて いました."],
    [GAP_PROMPT(2), ["言って くださいました", "言って さしあげました", "言って いただきました", "申し上げました"], "Kakek (pelaku, ditandai が) berbuat baik kepada penulis: 〜て くださる. いただく butuh partikel に; さしあげる dan 申し上げる merendahkan pelaku."],
    [GAP_PROMPT(3), ["さそおう", "さそわれよう", "さそえ", "さそって"], "Bentuk kehendak + と 思う = berniat: 友だちも さそおうと 思って います (berniat mengajak teman)."],
  ]),
];

const TANBUN_1A = "リーさんへ\n田中さんから 電話が ありました。あしたの サッカーの 練習は、雨が ふったら 中止だそうです。中止の ときは、朝 7時までに 田中さんが メールを 送るそうです。メールが 来なかったら、9時に グラウンドに 来て ください。\n山本";
const TANBUN_1B = "わたしは 料理が にがてでしたが、先月から 料理教室に かよい始めました。先生が ていねいに 教えて くださるので、だんだん 上手に なって きました。先週は 友だちを 家に よんで、教室で 習った カレーを 作りました。友だちは おいしいと 言って くれました。";
const TANBUN_2A = "マンションの みなさんへ\n来週の 水曜日、10時から 15時まで エレベーターの てんけんを します。その 間は エレベーターが 使えませんので、階段を 使って ください。重い 荷物を 運ぶ 予定が ある 方は、前の 日までに かんりにんに 連絡して ください。かんりにんが 運ぶのを 手伝います。\nかんりにん";
const TANBUN_2B = "ワンさん\n先週 貸した 本は もう 読みましたか。あの 本は 来週の 授業で 使うので、月曜日までに 研究室に 持って きて ください。わたしが いない ときは、ドアの 前の 箱に 入れて おいて ください。\n木村";
const TANBUN_3A = "日本に 来て おどろいたのは、電車が 時間どおりに 来る ことです。わたしの 国では、電車が 10分や 20分 おくれるのは めずらしく ありません。だから、はじめは 日本でも 少し おそめに 駅に 行って いました。でも、何回か 電車に 乗りおくれてから、前より 5分 早く 家を 出るように して います。";
const TANBUN_3B = "お知らせ\nさくら書店では、本を 3,000円 以上 買った お客様に、次の 買い物で 使える 300円の 券を さしあげます。券は 1か月の 間 使えます。でも、ざっしと 辞書は 3,000円の 中に 入りませんので、ご注意ください。";

const tanbun: Question[] = [
  ...shared("内容理解（短文）", 1, TANBUN_1A, [
    ["朝 7時までに メールが 来なかったら、リーさんは どう しますか。", ["9時に グラウンドへ 行く", "田中さんに 電話する", "家で 待つ", "7時に グラウンドへ 行く"], "Tidak ada email berarti latihan jadi: datang ke lapangan pukul 9."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_1B, [
    ["この 人に ついて 正しい ものは どれですか。", ["教室で 習った 料理を 友だちに 作った", "前から 料理が とくいだった", "友だちと いっしょに 料理教室に かよって いる", "先生の 家で カレーを 作った"], "Ia memasak kari yang dipelajari di kelas untuk teman di rumahnya. Dulu ia justru tidak pandai memasak (にがて)."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_2A, [
    ["水曜日に 重い 荷物を 運びたい 人は どう しなければ なりませんか。", ["火曜日までに かんりにんに 連絡する", "10時までに 荷物を 運ぶ", "15時まで 待つ", "自分で 階段を 使って 運ぶ"], "前の 日までに = paling lambat sehari sebelumnya, yaitu hari Selasa."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_2B, [
    ["ワンさんは 何を しなければ なりませんか。", ["月曜日までに 本を 返す", "来週の 授業までに 本を 読む", "木村先生が いる ときに 本を 返す", "新しい 本を 借りる"], "Buku harus dibawa ke ruang dosen paling lambat Senin; bila dosen tidak ada, boleh dimasukkan ke kotak."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_3A, [
    ["この 人は 今、どう して いますか。", ["前より 早く 家を 出て いる", "前より おそく 駅に 行って いる", "国の 電車に 乗って いる", "電車が おくれるのを 待って いる"], "Setelah beberapa kali ketinggalan kereta, ia berangkat 5 menit lebih awal (早く 家を 出るように して いる)."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_3B, [
    ["300円の 券を もらえるのは どの 人ですか。", ["小説を 2,000円と まんがを 1,500円 買った 人", "辞書を 3,500円 買った 人", "ざっしを 1,000円と 小説を 2,500円 買った 人", "小説を 2,800円 買った 人"], "Novel + manga = 3.500 yen. Kamus dan majalah tidak dihitung, jadi pilihan lain di bawah 3.000 yen."],
  ]),
];

const CHUBUN_1 =
  "わたしは 先月から コンビニで アルバイトを して います。週に 3回、夕方 5時から 10時まで 働いて います。\nはじめは、レジの 使い方が わからなくて、何回も まちがえて しまいました。お客さんを 長い 時間 待たせて しまった ことも あります。でも、店長や ほかの アルバイトの 人が ていねいに 教えて くれたので、今は 一人で レジが できるように なりました。\nアルバイトを 始めてから、日本語で 話す ことが 多く なりました。お客さんと 話すのは まだ 少し きんちょうしますが、とても いい 練習に なって います。";

const CHUBUN_2 =
  "わたしは 子どもの ころ、雨の 日が きらいでした。外で 遊べないし、学校へ 行く とき、くつが ぬれて しまうからです。\nでも、大人に なって、雨の 日が 好きに なりました。ある 雨の 日、かさを 持って いなかった わたしは、近くの 小さな きっさてんに 入りました。店の 中は 静かで、雨の 音を 聞きながら 飲んだ コーヒーは とても おいしかったです。\nそれから、雨の 日には その 店へ 行って、本を 読むように なりました。晴れの 日は お客さんが 多いですが、雨の 日は すいて いて、ゆっくり できるのです。";

const CHUBUN_3 =
  "日本に 来て はじめて アパートに 住んだ とき、いちばん むずかしかったのは ごみの 出し方でした。わたしの 町では、ごみを 「もえる ごみ」「もえない ごみ」「しげん ごみ」に 分けて、きめられた 曜日に 出さなければ なりません。もえる ごみは 月曜日と 木曜日、もえない ごみは 毎月 2回、しげん ごみは 毎週 金曜日です。\nある 日、わたしは まちがえて、もえる ごみを 水曜日に 出して しまいました。次の 日、ごみおきばに わたしの ごみが そのまま のこって いて、「今日は 出せません」と 書いた 紙が はって ありました。となりの 人に 聞いて、やっと ルールが わかりました。\n今は れいぞうこに ごみの カレンダーを はって おいて、出す 前に かならず 見るように して います。";

const chubun: Question[] = [
  ...shared("内容理解（中文）", 1, CHUBUN_1, [
    ["はじめ、この 人は どうして こまりましたか。", ["レジの 使い方が わからなかったから", "店長が こわかったから", "日本語が ぜんぜん 話せなかったから", "働く 時間が 長かったから"], "はじめは、レジの 使い方が わからなくて、何回も まちがえた."],
    ["アルバイトを 始めてから、どう なりましたか。", ["日本語で 話す ことが 多く なった", "お客さんと 話しても きんちょうしなく なった", "週に 5回 働くように なった", "ほかの 人に レジを 教えるように なった"], "日本語で 話す ことが 多く なりました. Ia masih sedikit gugup, jadi «お客さんと 話しても きんちょうしなく なった» salah."],
  ]),
  ...shared("内容理解（中文）", 2, CHUBUN_2, [
    ["この 人が 子どもの ころ 雨の 日が きらいだったのは どうしてですか。", ["外で 遊べなくて、くつも ぬれるから", "きっさてんに 行けないから", "かさを 持って いなかったから", "雨の 音が こわかったから"], "外で 遊べないし、くつが ぬれて しまうから."],
    ["この 人は どうして 雨の 日に その 店へ 行きますか。", ["店が すいて いて、ゆっくり できるから", "雨の 日は コーヒーが 安いから", "晴れの 日は 店が 休みだから", "店で かさを 借りられるから"], "Kalimat terakhir: 雨の 日は すいて いて、ゆっくり できる."],
  ]),
  ...shared("内容理解（中文）", 3, CHUBUN_3, [
    ["水曜日に ごみを 出した あと、どう なりましたか。", ["ごみが 次の 日も そのまま のこって いた", "となりの 人に しかられた", "次の 日に ごみが 持って いかれた", "町の 人に ルールを 書いて もらった"], "Sampahnya tidak diangkut (そのまま のこって いて) dan ditempeli kertas peringatan."],
    ["今、この 人は ごみを 出す 前に 何を しますか。", ["れいぞうこに はった カレンダーを 見る", "となりの 人に 聞く", "ごみおきばの 紙を 読む", "町の じむしょに 電話する"], "れいぞうこに カレンダーを はって おいて、出す 前に かならず 見る."],
  ]),
];

const JOHO_1 =
  "みどり市民センター 料理教室（4月）\nA　日本の 家庭料理　毎週 火曜日　10:00〜12:00　1回 1,500円\nB　パンを 作ろう　第1・第3 土曜日　13:00〜15:30　1回 2,000円\nC　かんたん おかし　毎週 木曜日　18:30〜20:00　1回 1,200円\nD　親子で 料理　第2 日曜日　10:00〜12:00　親子 2人で 2,500円（子どもは 6さい 以上）\n※ もうしこみは 1週間前までに 電話で お願いします。";
const JOHO_2 =
  "アパート 情報\n① さくら荘　駅から 歩いて 5分　やちん 65,000円　2階（エレベーター あり）　ペット ×\n② ひまわりハイツ　駅から バスで 15分　やちん 48,000円　1階　ペット ○\n③ もみじマンション　駅から 歩いて 12分　やちん 55,000円　3階（エレベーター なし）　ペット ×\n④ あおば荘　駅から 歩いて 8分　やちん 58,000円　2階（エレベーター なし）　ペット ○";
const JOHO_3 =
  "市立図書館　年末年始の お知らせ\n・12月27日（日）は 午後3時までです。\n・12月28日（月）〜1月3日（日）は 休みです。\n・1月4日（月）は 9:00〜20:00 開きます。1月5日からは ふつうの 時間です。\n（ふつうの 時間：火〜金 9:00〜20:00、土・日 9:00〜17:00、月曜日 休み）\n・休みの 間に 本を 返したい 方は、入口の 横の 本の ポストに 入れて ください。CDと DVDは ポストに 入れないで ください。";

const joho: Question[] = [
  ...shared("情報検索", 1, JOHO_1, [
    ["リーさんは 平日は 毎日 17時まで 仕事が あります。土曜日も 仕事です。一人で 行ける クラスは どれですか。", ["クラス C", "クラス A", "クラス B", "クラス D"], "Hari kerja sampai pukul 17 dan Sabtu bekerja: hanya C (Kamis 18.30). D untuk orang tua dan anak."],
    ["田中さんは 8さいの むすこと Dに 1回、一人で Bに 1回 行きます。全部で いくらですか。", ["4,500円", "5,000円", "4,000円", "6,500円"], "D 2.500 yen (berdua) + B 2.000 yen = 4.500 yen."],
  ]),
  ...shared("情報検索", 2, JOHO_2, [
    ["ねこを かって いる 人が、駅から 歩いて 10分 以内の 部屋を さがして います。どれが いいですか。", ["④", "②", "①", "③"], "Boleh hewan: ② dan ④. ② harus naik bus, jadi ④ (jalan kaki 8 menit)."],
    ["やちんは 60,000円 以下で、階段を 使わないで 部屋に 入りたいです。どれが いいですか。", ["②", "①", "③", "④"], "Tanpa tangga: lantai 1 atau ada lift (① dan ②). ① sewanya 65.000 yen, jadi ②."],
  ]),
  ...shared("情報検索", 3, JOHO_3, [
    ["12月30日に 本を 返したいです。どう しますか。", ["入口の 横の ポストに 入れる", "図書館の 中で 返す", "1月3日に 図書館で 返す", "1月4日まで 返す ことが できない"], "28 Desember–3 Januari tutup; buku bisa dimasukkan ke kotak pengembalian."],
    ["1月4日の 午後6時に DVDを 返しに 行きます。どう なりますか。", ["図書館が 開いて いるので、返す ことが できる", "月曜日は 休みなので、返す ことが できない", "DVDは ポストに 入れなければ ならない", "午後5時までなので、返す ことが できない"], "1月4日（月）は 9:00〜20:00 開きます: meski hari Senin, perpustakaan buka sampai pukul 8 malam."],
  ]),
];

// ---------- 聴解 ----------

const kadaiRikai: Question[] = [
  kadai(
    1,
    "男の人と 女の人が 話して います。",
    "女の人は 何を 持って 行きますか。",
    "女：あしたの ハイキング、何を 持って 行けば いいかな。男：おべんとうと 水は 持って 行った ほうが いいよ。山の 上には 店が ないから。女：かさは？ 男：天気よほうでは 晴れだって。でも、山は 天気が 変わりやすいから、ぼくは 持って 行くよ。女：じゃあ、わたしも そう する。",
    ["おべんとうと 水と かさ", "おべんとうと 水", "水と かさ", "おべんとうと かさ"],
    "Bekal dan air disarankan; payung juga dibawa karena cuaca gunung mudah berubah (わたしも そう する).",
  ),
  kadai(
    1,
    "店で 男の人と 店の 人が 話して います。",
    "男の人は いくら はらいますか。",
    "男：この シャツ、いくらですか。女：3000円です。でも、今日は セールで、2まい 買うと 5000円に なります。男：じゃあ、白いのと 青いのを ください。あ、それと この くつしたも。女：くつしたは 500円です。",
    ["5,500円", "6,500円", "3,500円", "5,000円"],
    "Dua kemeja harga obral 5.000 yen + kaus kaki 500 yen = 5.500 yen.",
  ),
  kadai(
    1,
    "会社で 女の人と 男の人が 話して います。",
    "男の人は これから 何を しますか。",
    "女：山下さん、会議室の じゅんび、もう 終わった？ 男：いすは もう ならべました。あとは プロジェクターの じゅんびです。女：プロジェクターは わたしが やるから、お茶を 買って きて くれる？ 男：はい、わかりました。",
    ["お茶を 買いに 行く", "いすを ならべる", "プロジェクターを じゅんびする", "会議に 出る"],
    "Kursi sudah ditata, proyektor diurus si wanita; pria diminta membeli teh.",
  ),
  kadai(
    2,
    "大学で 学生と 先生が 話して います。",
    "学生は レポートを どう しますか。",
    "男：先生、レポートは メールで 出しても いいですか。女：いいえ、メールでは なくて、紙に いんさつして 出して ください。男：はい。いつまでですか。女：金曜日の 5時までに、じむしつの 前の 箱に 入れて ください。わたしの 研究室では ありませんよ。",
    ["いんさつして、じむしつの 前の 箱に 入れる", "メールで 先生に 送る", "いんさつして、研究室に 持って 行く", "いんさつして、先生に わたす"],
    "Tidak lewat email; dicetak dan dimasukkan ke kotak di depan ruang administrasi, bukan ke ruang dosen.",
  ),
  kadai(
    2,
    "女の人と 男の人が 電話で 話して います。",
    "男の人は 駅に 着いたら、まず 何を しますか。",
    "女：もしもし、今 どこ？ 男：今 電車の 中。あと 10分で 駅に 着くよ。女：じゃあ、駅に 着いたら 電話して。車で むかえに 行くから。男：わかった。あ、駅の 前の パン屋で 何か 買って 行こうか。女：ありがとう。でも それは あとで いっしょに 行こう。",
    ["女の人に 電話する", "パン屋で パンを 買う", "タクシーに 乗る", "歩いて 家へ 帰る"],
    "Begitu sampai, ia menelepon agar dijemput. Ke toko roti nanti bersama-sama.",
  ),
  kadai(
    2,
    "病院で 受付の 人と 男の人が 話して います。",
    "男の人は まず 何を しますか。",
    "女：今日は はじめてですか。男：はい。女：では、この 紙に お名前と ご住所を 書いて ください。書いたら、カードと いっしょに こちらに 出して ください。それから、2階で お待ちください。",
    ["紙に 名前と 住所を 書く", "カードを 出す", "2階へ 行く", "名前を 呼ばれるまで 待つ"],
    "Urutannya: tulis nama dan alamat dulu, lalu serahkan bersama kartu, baru ke lantai 2.",
  ),
  kadai(
    3,
    "会社で 男の人と 女の人が 話して います。",
    "女の人は あした 何時に 会社に 来ますか。",
    "男：あしたの 会議だけど、10時からに なったよ。女：え、9時からでは ないんですか。男：うん。お客さんの 飛行機が おくれるそうで。だから、ふだんどおり 9時に 来れば いいよ。女：でも、資料の じゅんびが ありますから、少し 早めに 来ます。8時半には 来ます。男：そう。ありがとう。",
    ["8時半", "9時", "10時", "9時半"],
    "Rapat mundur ke pukul 10 dan boleh datang pukul 9, tetapi ia datang pukul 8.30 untuk menyiapkan dokumen.",
  ),
  kadai(
    3,
    "大学で 女の学生と 男の学生が 話して います。",
    "男の学生は このあと 何を しますか。",
    "女：来週の 発表、だれが 何を するか 決めようか。わたしは 資料を 作るね。男：じゃあ、ぼくは インターネットで データを 調べるよ。女：ありがとう。あ、でも データは 先週 田中くんが 調べて くれたよ。男：そうなんだ。じゃあ、ぼくは 図書館で 本を さがして みる。女：うん、お願い。",
    ["図書館で 本を さがす", "インターネットで データを 調べる", "発表の 資料を 作る", "田中くんに 連絡する"],
    "Data sudah dicari Tanaka, jadi ia beralih mencari buku di perpustakaan.",
  ),
  kadai(
    3,
    "駅で 男の人と 駅の 人が 話して います。",
    "男の人は どの 電車で 行きますか。",
    "男：すみません、さくら駅へ 行きたいんですが。女：さくら駅なら、急行が 早いですよ。でも、急行は さくら駅に 止まらないので、みどり駅で ふつう電車に 乗りかえて ください。男：乗りかえるのは ちょっと…。ふつう電車で 行くと、どのぐらいですか。女：乗りかえなしで 40分ぐらいです。急行で 行って 乗りかえると 25分です。男：時間は ありますから、乗りかえない ほうで 行きます。",
    ["ふつう電車で 乗りかえなしで 行く", "急行で 行って、みどり駅で 乗りかえる", "急行だけで 行く", "みどり駅から バスに 乗る"],
    "Ia tidak mau ganti kereta dan waktunya cukup, jadi naik kereta biasa langsung (40 menit).",
  ),
];

const pointRikai: Question[] = [
  point(
    1,
    "男の人と 女の人が 話して います。",
    "女の人は どうして きのうの パーティーに 来ませんでしたか。",
    "男：きのうの パーティー、どうして 来なかったの？ 女：行く つもりだったんだけど、急に 熱が 出ちゃって。男：え、大丈夫？ 女：うん、もう 下がったよ。",
    ["熱が 出たから", "仕事が あったから", "パーティーを 忘れて いたから", "道に まよったから"],
    "急に 熱が 出ちゃって = tiba-tiba demam.",
  ),
  point(
    1,
    "女の人と 男の人が 話して います。",
    "男の人は 旅行で 何が いちばん よかったと 言って いますか。",
    "女：北海道旅行、どうだった？ 男：料理も おいしかったし、雪まつりも きれいだったよ。でも、いちばん よかったのは スキーかな。はじめて やったけど、楽しかった。",
    ["スキー", "料理", "雪まつり", "おんせん"],
    "いちばん よかったのは スキー. Makanan dan festival salju hanya disebut sebagai hal baik lainnya.",
  ),
  point(
    1,
    "男の人と 女の人が 話して います。",
    "二人は 何時の 映画を 見ますか。",
    "男：映画、何時のに する？ 1時と 3時半と 6時が あるけど。女：1時は ちょっと 早いね。昼ごはんを 食べてから 行きたいな。男：じゃあ、3時半？ 女：うん。6時だと 帰りが おそく なるから。",
    ["3時半", "1時", "6時", "2時半"],
    "Pukul 1 terlalu awal, pukul 6 pulangnya terlalu malam: pukul 3.30.",
  ),
  point(
    2,
    "会社で 女の人と 男の人が 話して います。",
    "男の人は どうして 新しい パソコンを 買いませんか。",
    "女：パソコン、古く なったね。新しいのを 買わないの？ 男：うん、買おうと 思ったんだけど、来月 会社が 新しいのを くれる ことに なったんだ。女：それは よかったね。",
    ["来月 会社から もらえるから", "お金が ないから", "古い パソコンが まだ 使えるから", "新しい パソコンは 使いにくいから"],
    "会社が 新しいのを くれる ことに なった: kantor akan memberinya bulan depan.",
  ),
  point(
    2,
    "女の人と 男の人が 話して います。",
    "男の人は 土曜日に 何を しましたか。",
    "女：週末は 何か した？ 男：土曜日は 友だちと テニスを する 予定だったんだけど、雨で できなかったから、家で 映画を 見たよ。日曜日は 引っこしの 手伝い。女：へえ、だれの？ 男：兄の。",
    ["家で 映画を 見た", "友だちと テニスを した", "兄の 引っこしを 手伝った", "映画館へ 行った"],
    "Tenis batal karena hujan, jadi menonton film di rumah. Membantu pindahan itu hari Minggu.",
  ),
  point(
    2,
    "男の人と 女の人が 話して います。",
    "女の人は 料理教室の 何が いちばん いいと 言って いますか。",
    "男：料理教室、どう？ 女：楽しいよ。先生が やさしいし、料理も おぼえられるし。でも、いちばん いいのは、いろいろな 国の 人と 友だちに なれる ことかな。",
    ["いろいろな 国の 人と 友だちに なれる こと", "先生が やさしい こと", "料理が おぼえられる こと", "料金が 安い こと"],
    "いちばん いいのは … 友だちに なれる こと. Dua hal lain hanya alasan tambahan.",
  ),
  point(
    3,
    "女の人と 男の人が 話して います。",
    "男の人は どうして 引っこしを しますか。",
    "女：引っこすんだって？ 今の 部屋、駅から 近くて 便利だったのに。男：うん。便利なんだけど、となりの 部屋の 人が 毎晩 さわがしくて、よく ねられないんだ。女：そうか。それは 大変だね。男：やちんは 少し 高く なるけど、しかたないよ。",
    ["となりが うるさくて ねられないから", "駅から 遠いから", "やちんが 高いから", "部屋が せまいから"],
    "Tetangga berisik setiap malam sehingga tidak bisa tidur. Sewa baru justru lebih mahal.",
  ),
  point(
    3,
    "男の人と 女の人が 話して います。",
    "女の人は 今 何曜日に アルバイトを して いますか。",
    "男：アルバイト、週に 何回？ 女：前は 月、水、金の 3回だったんだけど、授業が ふえたから 水曜日を やめたの。男：じゃあ、今は 2回？ 女：うん。でも 店長に たのまれて、来月から 土曜日も 行く ことに なったんだ。",
    ["月曜日と 金曜日", "月曜日と 水曜日と 金曜日", "月曜日と 金曜日と 土曜日", "水曜日と 土曜日"],
    "Rabu sudah berhenti; Sabtu baru mulai bulan depan. Sekarang: Senin dan Jumat.",
  ),
  point(
    3,
    "大学で 男の学生と 女の学生が 話して います。",
    "女の学生は どうして 留学を やめましたか。",
    "男：来年 アメリカに 留学するんでしょう？ 女：それが、やめたの。男：え、どうして？ お金の こと？ 女：ううん、お金は 大学が 出して くれる ことに なって いたの。でも、父が 病気に なって、家の 仕事を 手伝わなきゃ いけなく なったの。",
    ["家の 仕事を 手伝わなければ ならなく なったから", "お金が たりないから", "自分が 病気に なったから", "英語の 試験に 落ちたから"],
    "Biaya ditanggung kampus; ayahnya sakit sehingga ia harus membantu usaha keluarga.",
  ),
];

const hatsuwaHyogen: Question[] = [
  ...hatsuwa(1, [
    ["先生の 部屋で 話が 終わりました。部屋から 出ます。何と 言いますか。", ["失礼しました。", "おじゃまします。", "ただいま。"], "Saat keluar ruangan atasan: 失礼しました. おじゃまします untuk masuk rumah orang, ただいま saat pulang ke rumah sendiri."],
    ["友だちが かぜで 休んで います。お見まいに 行って、帰る ときに 何と 言いますか。", ["おだいじに。", "おかげさまで。", "おつかれさまでした。"], "Kepada orang sakit saat berpamitan: おだいじに (semoga lekas sembuh)."],
    ["仕事が 終わって、ほかの 人より 先に 会社を 出ます。何と 言いますか。", ["お先に 失礼します。", "お先に どうぞ。", "いってらっしゃい。"], "Pulang lebih dulu dari rekan kerja: お先に 失礼します. お先に どうぞ = silakan duluan."],
  ]),
  ...hatsuwa(2, [
    ["道が わかりません。歩いて いる 人に 聞きたいです。何と 言いますか。", ["すみません、駅へは どう 行けば いいですか。", "すみません、駅へ 行っても いいですか。", "すみません、駅まで あんないしましょうか。"], "Menanyakan jalan: どう 行けば いいですか. 行っても いいですか meminta izin; あんないしましょうか menawarkan bantuan."],
    ["友だちの 荷物が とても 重そうです。何と 言いますか。", ["一つ 持ちましょうか。", "一つ 持って くれませんか。", "一つ 持って いただけますか。"], "Menawarkan bantuan: 〜ましょうか. Dua pilihan lain justru meminta tolong."],
    ["レストランで、ちゅうもんした 料理が なかなか 来ません。店の 人に 何と 言いますか。", ["すみません、さっき ちゅうもんした 料理が まだなんですが。", "すみません、料理を ちゅうもんして もらえますか。", "ごちそうさまでした。おいしかったです。"], "Memberi tahu pesanan belum datang: 〜が まだなんですが (dengan nada halus)."],
  ]),
  ...hatsuwa(3, [
    ["先生に 作文を 見て もらいたいです。何と 言いますか。", ["先生、作文を 見て いただけませんか。", "先生、作文を 見て さしあげましょうか。", "先生、作文を 見せて いただきます。"], "Meminta tolong dengan sopan: 〜て いただけませんか. さしあげる berarti menawarkan untuk guru."],
    ["会議の とちゅうで、どうしても 電話を かけなければ なりません。部長に 何と 言いますか。", ["すみません、ちょっと 失礼しても よろしいですか。", "すみません、ちょっと 電話を かけて いただけませんか。", "部長、電話を かけて さしあげます。"], "Meminta izin keluar sebentar: 失礼しても よろしいですか."],
    ["お客さんを 部屋に あんないしました。いすに すわって もらいたいです。何と 言いますか。", ["どうぞ、おかけ ください。", "どうぞ、おかけに なりましたか。", "どうぞ、すわらせて ください。"], "Mempersilakan tamu duduk: おかけ ください (keigo). すわらせて ください = izinkan saya duduk."],
  ]),
];

const sokujiOto: Question[] = [
  ...sokuji(1, [
    ["あしたの 会議、何時からか 知ってる？", ["うん、10時からだよ。", "うん、2時間ぐらいだよ。", "うん、会議室でだよ。"], "Ditanya mulai jam berapa: 10時から. Pilihan lain menjawab lama dan tempat."],
    ["この 本、借りても いい？", ["うん、いいよ。", "うん、借りたよ。", "うん、貸して。"], "Diminta izin meminjam: うん、いいよ (boleh)."],
    ["おそく なって すみません。", ["いいえ、わたしも 今 来た ところです。", "いいえ、どういたしまして。", "はい、おそいです。"], "Menanggapi permintaan maaf karena terlambat: 今 来た ところ (saya juga baru datang)."],
  ]),
  ...sokuji(2, [
    ["ちょっと 手伝って もらえる？", ["いいよ。何を すれば いい？", "うん、手伝って もらったよ。", "ありがとう、たすかったよ。"], "Dimintai tolong: terima dan tanyakan apa yang harus dikerjakan."],
    ["田中さん、もう 帰りましたか。", ["いいえ、まだ 会議室に いますよ。", "はい、まだ 帰りません。", "いいえ、もう 帰りました。"], "いいえ (belum pulang) cocok dengan まだ 会議室に います. Dua pilihan lain bertentangan sendiri."],
    ["あ、雨が ふって きましたね。", ["ええ、かさを 持って くれば よかったです。", "ええ、晴れて よかったですね。", "ええ、雨が ふりそうですね。"], "Hujan sudah turun: menyesal tidak membawa payung (〜ば よかった)."],
  ]),
  ...sokuji(3, [
    ["このあいだは ごちそうさまでした。", ["いいえ、また いっしょに 食べに 行きましょう。", "はい、いただきます。", "いいえ、ごちそうしました。"], "Ucapan terima kasih karena ditraktir dibalas dengan rendah hati dan ajakan lagi."],
    ["その かばん、重そうですね。持ちましょうか。", ["ありがとう ございます。じゃあ、お願いします。", "いいえ、重くないです。持って ください。", "はい、持ちましょう。"], "Ditawari bantuan: terima dengan お願いします."],
    ["先生、あした 研究室に うかがっても よろしいですか。", ["ええ、午後なら いますよ。", "ええ、うかがって ください。", "いいえ、いらっしゃいません。"], "Guru menjawab izin berkunjung: ええ、午後なら いますよ. うかがう adalah bentuk merendah, tidak dipakai untuk lawan bicara."],
  ]),
];

export const jlptN4Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...kanjiYomi,
    ...hyoki,
    ...bunmyaku,
    ...iikae,
    ...yohoQ,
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
  ],
  taskGroups: [
    { name: "言語知識（文字・語彙）", tasks: ["漢字読み", "表記", "文脈規定", "言い換え類義", "用法"] },
    { name: "言語知識（文法）・読解", tasks: ["文法形式の判断", "文の組み立て", "文章の文法", "内容理解（短文）", "内容理解（中文）", "情報検索"] },
    { name: "聴解", tasks: ["課題理解", "ポイント理解", "発話表現", "即時応答"] },
  ],
  taskAlias: {
    文法形式: "文法形式の判断",
    文法: "文法形式の判断",
    "文の組み立て ★": "文の組み立て",
    読解: "内容理解（短文）",
    聴解: "課題理解",
  },
};
