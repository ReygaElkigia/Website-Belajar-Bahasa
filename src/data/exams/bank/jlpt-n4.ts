import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal JLPT N4: bersama soal latihan, minimal 15 soal per jenis tugas, bertahap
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
    ["先生、あした 研究室に うかがっても よろしいですか。", ["ええ、午後なら いますよ。", "ええ、うかがって ください。", "いいえ、いらっしゃいません。"], "Guru menjawab izin berkunjung: ええ、午後なら いますよ. うかがう adalah bentuk merendah, tidak dipakai untuk lawan bicara. いらっしゃる adalah bentuk hormat, tidak dipakai guru untuk dirinya sendiri, dan いいえ menolak padahal tidak ada alasan."],
  ]),
];

// ---------- Tambahan: minimal 15 soal dan 5 per tahap untuk tiap jenis tugas ----------

const kanjiYomi2: Question[] = [
  ...set("漢字読み", 1, [
    ["⟨夕方⟩ から 雨が ふるそうです。", ["ゆうがた", "ゆうかた", "ゆがた", "ゆうほう"], "夕方 = ゆうがた (sore hari): ゆう panjang dan かた menjadi bersuara (がた). ゆうかた tidak bersuara, ゆがた kehilangan bunyi panjang, dan ゆうほう memakai bacaan ほう dari 方 yang tidak dipakai di kata ini."],
    ["毎日 ⟨自転車⟩ で 学校へ 行きます。", ["じてんしゃ", "じでんしゃ", "じてんじゃ", "じどうしゃ"], "自転車 = じてんしゃ (sepeda). じでんしゃ dan じてんじゃ salah bersuara; じどうしゃ adalah 自動車 (mobil)."],
  ]),
  ...set("漢字読み", 3, [
    ["大学で 日本語の 教え方を ⟨研究⟩ して います。", ["けんきゅう", "けんきゅ", "げんきゅう", "けんく"], "研究 = けんきゅう (penelitian), dengan きゅう panjang. けんきゅ memendekkan bunyi, げんきゅう menjadikan け bersuara, dan けんく menghilangkan ゅう."],
    ["先生の ⟨説明⟩ は とても わかりやすかったです。", ["せつめい", "せつめ", "ぜつめい", "せいめい"], "説明 = せつめい (penjelasan). せつめ menghilangkan い, ぜつめい salah bersuara, dan せいめい adalah kata lain (生命, kehidupan)."],
  ]),
];

const hyoki2: Question[] = [
  ...set("表記", 1, [
    ["スーパーで ⟨にく⟩ を 買いました。", ["肉", "内", "円", "同"], "にく (daging) = 肉. 内 dibaca うち/ない (dalam), 円 = えん (yen), 同 = おな(じ) (sama); bentuknya mirip, artinya lain."],
    ["妹は ⟨あたらしい⟩ 自転車が ほしいそうです。", ["新しい", "親しい", "新い", "薪しい"], "あたらしい = 新しい. 親しい dibaca したしい (akrab); 新い salah okurigana; 薪 (たきぎ, kayu bakar) hanya mirip bentuknya."],
  ]),
  ...set("表記", 3, [
    ["ここに お名前と ご⟨じゅうしょ⟩ を 書いて ください。", ["住所", "往所", "注所", "住近"], "じゅうしょ (alamat) = 住所 (住 tinggal + 所 tempat). 往 (おう, pergi) dan 注 (ちゅう, menuang) mirip 住; 近 dibaca ちか(い), bukan しょ."],
    ["わたしの 家は 駅から 少し ⟨とおい⟩ です。", ["遠い", "違い", "達い", "園い"], "とおい (jauh) = 遠い. 違い = ちがい (perbedaan), 達 = たち (mis. 友達), dan 園 = えん (taman); bentuknya mirip 遠."],
  ]),
];

const bunmyaku2: Question[] = [
  ...set("文脈規定", 1, [
    ["雨に ぬれたので、タオルで 体を （　）。", ["ふきました", "あらいました", "みがきました", "ぬりました"], "タオルで 体を ふく = mengelap badan dengan handuk. あらう = mencuci, みがく = menggosok (gigi, sepatu), ぬる = mengoles; tidak cocok untuk handuk setelah kehujanan."],
    ["この シャツは 小さいので、もっと （　） のを 見せて ください。", ["大きい", "短い", "細い", "古い"], "Kemejanya kekecilan, jadi minta yang lebih besar: 大きい. 短い (pendek) dan 細い (ramping) justru membuatnya makin kecil, dan 古い (lama) tidak berhubungan dengan ukuran."],
  ]),
  ...set("文脈規定", 3, [
    ["友だちが 引っこしを 手伝って くれたので、（　） に 晩ごはんを ごちそうしました。", ["おれい", "おわび", "おいわい", "おみまい"], "おれいに = sebagai tanda terima kasih atas bantuan pindahan. おわび = permintaan maaf (tidak ada kesalahan), おいわい = ucapan selamat / hadiah perayaan (teman hanya membantu, tidak ada yang dirayakan untuk teman itu), おみまい = menjenguk orang sakit."],
    ["この 店は パンの （　） が 多くて、えらぶのが 楽しいです。", ["しゅるい", "ねだん", "ばしょ", "きかい"], "パンの しゅるいが 多い = jenis rotinya banyak, jadi asyik memilih. ねだん (harga) memakai 高い/安い, bukan 多い; ばしょ (tempat) dan きかい (kesempatan/mesin) tidak membuat orang bisa memilih roti."],
  ]),
];

const iikae2: Question[] = [
  ...paraphrase(1, [
    ["わたしの ⟨そふ⟩ は 80さいです。", ["わたしの 父の 父は 80さいです。", "わたしの 父の 兄は 80さいです。", "わたしの 母の 母は 80さいです。", "わたしの 父の 弟は 80さいです。"], "そふ = kakek, yaitu ayah dari ayah (atau dari ibu). 父の 兄 dan 父の 弟 adalah paman (おじ); 母の 母 adalah nenek (そぼ)."],
    ["この 問題は ⟨やさしい⟩ です。", ["この 問題は かんたんです。", "この 問題は むずかしいです。", "この 問題は 親切です。", "この 問題は 大切です。"], "Untuk soal (問題), やさしい = mudah, sama dengan かんたん. むずかしい (sulit) kebalikannya; 親切 (しんせつ, baik hati) adalah arti やさしい untuk orang, bukan soal; 大切 (たいせつ) = penting."],
  ]),
  ...paraphrase(3, [
    ["林さんの むすこは ⟨しょうらい⟩ 医者に なりたいそうです。", ["林さんの むすこは 大人に なったら 医者に なりたいそうです。", "林さんの むすこは 子どもの とき 医者に なりたかったそうです。", "林さんの むすこは 今すぐ 医者に 行きたいそうです。", "林さんの むすこは 医者に なって よかったそうです。"], "しょうらい = masa depan, di sini «setelah dewasa nanti» (大人に なったら). «子どもの とき» menunjuk masa lalu, «今すぐ 医者に 行きたい» berarti ingin berobat sekarang, dan «医者に なって よかった» berarti sudah menjadi dokter."],
    ["弟は 部屋を ⟨かたづけました⟩。", ["弟は 部屋を きれいに しました。", "弟は 部屋を きたなく しました。", "弟は 部屋を 出て いきました。", "弟は 部屋を かりました。"], "かたづける = merapikan, membereskan, jadi kamarnya menjadi rapi (きれいに した). きたなく した kebalikannya, 出て いった = keluar dari kamar, かりた = menyewa kamar."],
  ]),
];

const yoho2: Question[] = [
  ...yoho(1, [
    ["あつまる", ["駅の 前に 人が たくさん あつまって います。", "わたしは 切手を あつまって います。", "毎朝 歯を あつまります。", "かぜで 熱が あつまりました。"], "あつまる (intransitif) = berkumpul: 人が あつまる. Mengoleksi perangko memakai transitif 切手を あつめる; gigi digosok (歯を みがく); demam muncul memakai 熱が 出る."],
    ["うえる", ["庭に 小さな 木を うえました。", "シャツに ボタンを うえました。", "かべに 写真を うえました。", "コップに 水を うえました。"], "うえる = menanam tanaman ke tanah. Kancing dipasang (ボタンを つける), foto digantung atau ditempel (かける/はる), air dituang (入れる)."],
  ]),
  ...yoho(2, [
    ["まじめ", ["林さんは まじめな 学生で、宿題を 一度も 忘れた ことが ありません。", "この ケーキは まじめな 味が します。", "今日は まじめな 天気ですね。", "外は まじめに 雨が ふって います。"], "まじめ = serius, rajin; sifat orang atau sikapnya. Rasa kue (味), cuaca (天気), dan hujan tidak bisa disebut まじめ."],
  ]),
  ...yoho(3, [
    ["とどく", ["きのう 送った 荷物が もう 友だちの 家に とどきました。", "毎朝 電車で 8時に 会社に とどきます。", "弟は 来月 10さいに とどきます。", "わたしは 先生に 手紙を とどきました。"], "とどく = sampai (barang atau surat tiba di tujuan). Orang tiba di kantor memakai つく; umur memakai 10さいに なる; とどく intransitif, jadi 手紙を butuh とどける atau 送る."],
    ["そろそろ", ["もう 10時ですね。そろそろ 帰りましょう。", "きのうは そろそろ 雨が ふりました。", "この 本は そろそろ おもしろいです。", "わたしは そろそろ 3年前に 日本へ 来ました。"], "そろそろ = sudah hampir waktunya, untuk hal yang akan segera dilakukan atau terjadi. Tidak dipakai untuk kejadian yang sudah lewat (きのう, 3年前) dan tidak menerangkan kata sifat seperti おもしろい."],
  ]),
];

const bunpo2: Question[] = [
  ...set("文法形式の判断", 1, [
    ["わたしは まだ さしみを 食べた （　） が ありません。", ["こと", "もの", "ところ", "の"], "〜た ことが ない = belum pernah. もの dan の tidak bisa: さしみを sudah menjadi objek 食べた, jadi tidak ada tempat untuk «benda yang dimakan». 〜た ところ berarti «baru saja» dan tidak dipakai dengan 〜が ありません."],
    ["姉は ピアノを ひき （　） 歌を 歌って います。", ["ながら", "ても", "たり", "たら"], "Bentuk ます tanpa ます + ながら = sambil: ひきながら. ても, たり, dan たら harus menempel pada bentuk て/た (ひいても, ひいたり, ひいたら), bukan pada ひき."],
  ]),
  ...set("文法形式の判断", 3, [
    ["きのう 雨に （　）、かぜを ひいて しまいました。", ["ふられて", "ふって", "ふらせて", "ふりそうで"], "Pasif penderitaan: 雨に ふられる = kehujanan (merugikan), lalu bentuk て menyambung ke akibatnya. ふって dan ふりそうで butuh 雨が, bukan 雨に (dan ふりそう berarti hujan belum turun); ふらせて adalah kausatif (membuat hujan turun)."],
    ["もっと 早く 家を （　）、電車に 間に合ったのに。", ["出れば", "出ても", "出るなら", "出て"], "Pengandaian hal yang tidak terjadi + のに (sayang sekali): 出れば … 間に合ったのに. 出ても (meskipun keluar) berlawanan arti, 出るなら dipakai untuk rencana yang belum terjadi, dan 出て tidak mengandung syarat."],
  ]),
];

const kumitate2: Question[] = [
  star(1, "わたしは ＿＿ ＿＿ ★ ＿＿ です。", ["音楽を", "聞く", "ことが", "好き"], "Saya suka mendengarkan musik."),
  star(1, "テーブルの ＿＿ ＿＿ ★ ＿＿ ください。", ["上に", "ある", "ペンを", "取って"], "Tolong ambilkan pena yang ada di atas meja."),
  star(2, "雨が ＿＿ ＿＿ ★ ＿＿ 行きます。", ["ふって", "いても", "テニスの", "練習に"], "Meskipun hujan, saya tetap pergi latihan tenis."),
  star(3, "田中さんは あしたの ＿＿ ＿＿ ★ ＿＿ いました。", ["パーティーに", "来られない", "と", "言って"], "Tanaka bilang dia tidak bisa datang ke pesta besok."),
  star(3, "この 漢字の ＿＿ ＿＿ ★ ＿＿ ください。", ["読み方を", "知って", "いたら", "教えて"], "Kalau tahu cara membaca kanji ini, tolong beri tahu saya."),
];

const BUNSHO_4 =
  "「わたしの 週末」 ソフィア\nわたしは 毎週 土曜日の 朝、近くの 川の そばで ジョギングを して います。朝 早い 時間は 人が 少なくて、空気も きれいです。（1）、走った あとは 朝ごはんが とても おいしく 感じられます。\n先週は 足が いたかったので、走らないで 歩く ことに しました。歩いて いると、いつもは 気が つかない 花や 鳥が よく 見えました。（2）、ときどき 歩くのも いいと 思いました。\n来週は 友だちの アナと いっしょに 走る 予定です。アナは ジョギングを した ことが ないので、はじめは ゆっくり （3） つもりです。";

const BUNSHO_5 =
  "「美容院」 ナタリア\n日本に 来て 3か月 たった ころ、かみが 長く なったので、はじめて 日本の 美容院に 行きました。日本語で 自分の したい かみがたを うまく 説明できるか、とても しんぱいでした。\nそこで、行く 前に、インターネットで 好きな かみがたの 写真を さがして おきました。美容院で その 写真を 見せると、店の 人は すぐに わかって （1）。\n終わった あと、かがみを 見て びっくりしました。写真と ほとんど 同じだったからです。（2）、ことばが 上手に 話せなくても、伝える 方法は いろいろ あるのだと 思いました。";

const bunsho2: Question[] = [
  ...shared("文章の文法", 1, BUNSHO_4, [
    [GAP_PROMPT(1), ["それに", "でも", "それでは", "たとえば"], "それに = selain itu: menambah satu hal baik lagi (sarapan terasa enak). でも mempertentangkan, padahal kedua hal sama-sama baik; それでは (kalau begitu) dipakai untuk menarik kesimpulan atau berganti kegiatan; たとえば (misalnya) butuh contoh dari kalimat sebelumnya."],
    [GAP_PROMPT(2), ["それで", "しかし", "ところで", "または"], "それで = karena itu: melihat bunga dan burung → berpikir jalan kaki juga baik. しかし mempertentangkan, ところで mengganti topik, dan または (atau) memberi pilihan."],
  ]),
  ...shared("文章の文法", 2, BUNSHO_4, [
    [GAP_PROMPT(3), ["走る", "走って", "走ろう", "走れ"], "つもり menempel pada bentuk kamus (atau bentuk ない): ゆっくり 走る つもり = berniat berlari pelan-pelan. Bentuk て (走って), bentuk kehendak (走ろう), dan bentuk perintah (走れ) tidak bisa diikuti つもり."],
  ]),
  ...shared("文章の文法", 3, BUNSHO_5, [
    [GAP_PROMPT(1), ["くれました", "あげました", "もらいました", "さしあげました"], "Pelaku (店の 人は) berbuat baik kepada penulis: 〜て くれる. あげました dan さしあげました berarti berbuat untuk orang lain, arahnya terbalik; もらいました butuh penulis sebagai subjek dan pelaku ditandai に."],
    [GAP_PROMPT(2), ["それで", "ところで", "それとも", "たとえば"], "それで = oleh karena itu: hasilnya sama dengan foto → penulis menyimpulkan ada banyak cara menyampaikan maksud. ところで mengganti topik, それとも (ataukah) hanya dipakai dalam pertanyaan pilihan, dan たとえば (misalnya) memberi contoh, bukan kesimpulan."],
  ]),
];

const TANBUN_4A = "マリアさんへ\nれいぞうこに ケーキが 三つ 入って います。きのう となりの 人に もらいました。一つ 食べても いいですよ。でも、チョコレートの ケーキは 弟の なので、食べないで ください。\n山田";
const TANBUN_4B = "わたしの しゅみは 写真を とる ことです。週末は よく カメラを 持って 山や 海へ 行きます。先月、わたしが とった 花の 写真が 町の コンテストで 3番に なりました。とても うれしかったです。次は 1番に なりたいので、毎日 練習して います。";
const TANBUN_4C = "ケンさん\n今度の 日曜日に みんなで バーベキューを します。場所は さくら公園で、11時からです。肉や 野菜は わたしが 買って おきます。ケンさんは 飲み物を 持って 来て もらえませんか。\nサラ";
const TANBUN_5A = "近くの スーパーでは、少し 前から レジ袋が 1まい 5円に なりました。わたしは はじめ、ふべんだと 思いましたが、今は いつも 自分の 袋を 持って 行くように なりました。袋の お金も いらないし、家の ごみも へったので、よかったと 思って います。";
const TANBUN_6A = "社員の みなさんへ\n来月から、会社の となりの ちゅうしゃじょうが 使えなく なります。車で 来る 方は、駅前の ちゅうしゃじょうを 使って ください。料金は 会社が はらいますが、使った 日を 毎月 月末までに 森に メールで 知らせて ください。知らせが ない 場合は、自分で はらって いただきます。\nじむ 森";
const TANBUN_6B = "わたしは 毎晩 ねる 前に、その 日に あった いい ことを 三つ ノートに 書いて います。はじめは、毎日 三つも いい ことが あるとは 思えませんでした。でも、続けて いると、「コーヒーが おいしかった」のような 小さな ことでも いい ことだと 気が つくように なりました。今では、前より 毎日が 楽しく 感じられます。";
const TANBUN_6C = "市民体育館からの お知らせ\n4月から、予約の 方法が 変わります。これまでは 電話でも 予約できましたが、4月からは インターネットだけに なります。でも、インターネットが 使えない 方は、体育館の 受付で 予約する ことが できます。予約は 使う 日の 1か月前から できます。";

const tanbun2: Question[] = [
  ...shared("内容理解（短文）", 1, TANBUN_4A, [
    ["マリアさんは どの ケーキを 食べても いいですか。", ["チョコレートでは ない ケーキを 一つ", "チョコレートの ケーキを 一つ", "ケーキを 三つ 全部", "どの ケーキも 食べては いけない"], "Boleh makan satu (一つ 食べても いい), tetapi kue cokelat milik adik (食べないで ください). «ケーキを 三つ 全部» melebihi izin, dan «どの ケーキも 食べては いけない» bertentangan dengan memo."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_4B, [
    ["この 人に ついて 正しい ものは どれですか。", ["花の 写真が コンテストで 3番に なった", "コンテストで 1番に なった", "毎日 山や 海へ 行って いる", "先月 はじめて カメラを 買った"], "Foto bunganya meraih juara 3 (3番). Juara 1 baru cita-citanya (次は 1番に なりたい), ke gunung dan laut hanya di akhir pekan, dan soal membeli kamera tidak disebut."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_4C, [
    ["ケンさんは 何を しますか。", ["飲み物を 持って 公園へ 行く", "肉と 野菜を 買う", "11時に サラさんの 家へ 行く", "バーベキューの 場所を さがす"], "Sara meminta Ken membawa minuman (飲み物を 持って 来て もらえませんか). Daging dan sayur dibeli Sara sendiri, tempatnya taman Sakura (bukan rumah Sara), dan tempatnya sudah ditentukan."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_5A, [
    ["この 人が よかったと 思って いるのは どうしてですか。", ["袋の お金が いらないし、ごみも へったから", "レジ袋が 安く なったから", "スーパーが 近く なったから", "レジ袋を 買うのが 楽しいから"], "Alasannya: tidak perlu bayar kantong dan sampah rumah berkurang. Kantong justru jadi berbayar 5 yen (bukan lebih murah), letak supermarket tidak berubah, dan ia tidak membeli kantong lagi."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6A, [
    ["どんな とき、自分で 料金を はらわなければ なりませんか。", ["使った 日を 月末までに 知らせなかった とき", "駅前の ちゅうしゃじょうを 使った とき", "会社の となりの ちゅうしゃじょうを 使った とき", "使った 日を メールで 知らせた とき"], "知らせが ない 場合は、自分で はらう: bayar sendiri bila tidak melapor sampai akhir bulan. Parkir di depan stasiun dibayar kantor asal dilaporkan, parkir di sebelah kantor sudah tidak bisa dipakai, dan melapor lewat email justru syarat agar dibayar kantor."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6B, [
    ["この 人は 書く ことを 続けて、どう 変わりましたか。", ["小さな ことにも いい ことを 見つけられるように なった", "毎日 大きな いい ことが あるように なった", "ノートを 書くのが いやに なった", "ねる 前に コーヒーを 飲むように なった"], "Ia jadi sadar hal kecil pun termasuk hal baik (小さな ことでも いい ことだと 気が つく). Tidak dikatakan ada hal besar setiap hari, ia tidak bosan menulis, dan kopi hanya contoh hal kecil, bukan kebiasaan baru sebelum tidur."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6C, [
    ["4月から、インターネットが 使えない 人は どう すれば いいですか。", ["体育館の 受付で 予約する", "電話で 予約する", "予約しないで 体育館へ 行く", "使う 日の 1か月前に 電話を かける"], "インターネットが 使えない 方は、体育館の 受付で 予約できる. Mulai April reservasi lewat telepon tidak bisa lagi, dan datang tanpa reservasi tidak disebut."],
  ]),
];

const CHUBUN_4 =
  "わたしは タイから 来ました。タイでは 雪が ふらないので、日本に 来る 前から、雪を 見るのが とても 楽しみでした。\n去年の 12月、朝 起きて まどを 開けると、外が まっ白でした。わたしは うれしくて、すぐに 外に 出ました。でも、雪の 上を 歩くのは 思ったより むずかしくて、駅に 行く とちゅうで 2回も ころんで しまいました。\nその 日、学校で 友だちに 話すと、雪の 日に はく くつを 教えて くれました。次の 日、わたしは その くつを 買いに 行きました。今は 雪の 日でも ころばないで 歩けます。";

const CHUBUN_5 =
  "去年の 夏、わたしは 2週間、北海道の 山田さんの 家に ホームステイを しました。山田さんの 家は 牛を そだてて いて、家族は 5人でした。\n毎朝 5時に 起きて、牛に えさを やったり、そうじを したり する 仕事を 手伝いました。はじめの 3日間は 朝が つらくて、ごはんを 食べながら ねむって しまう ことも ありました。でも、お父さんが 「むりを しないで」と 言って、仕事を 少しずつ 教えて くれたので、だんだん なれて きました。\n帰る 日に、お母さんが 家族みんなの 写真を くれました。今も その 写真を 部屋に かざって います。来年は 冬の 北海道に 行って、雪の 中の 牛を 見たいと 思って います。";

const CHUBUN_6 =
  "わたしは 日本の 会社で 働き始めて 半年に なります。はじめの ころ、いちばん こまったのは、部長の 話を 一回で おぼえられない ことでした。日本語の 説明を 聞いて、その ときは わかったと 思っても、あとで 何を すれば いいか 忘れて しまうのです。同じ ことを 何回も 聞くのは 失礼だと 思って、聞けない ことも ありました。\nある 日、となりの 席の せんぱいが、小さな ノートを くれました。「わたしも 入った ばかりの ころは よく 忘れたよ。聞いた ことは すぐ 書いて おくと いいよ」と 言って くれたのです。\nそれから、わたしは いつも ノートを ポケットに 入れて、話を 聞きながら メモを とるように して います。わからない ことばも 書いて おいて、あとで 調べます。今では、仕事の まちがいが 前より ずっと 少なく なりました。";

const chubun2: Question[] = [
  ...shared("内容理解（中文）", 1, CHUBUN_4, [
    ["この 人は どうして 日本で 雪を 見るのが 楽しみでしたか。", ["国では 雪が ふらないから", "雪の 上を 歩くのが 好きだから", "友だちと 雪で 遊びたかったから", "12月に 日本に 来たから"], "タイでは 雪が ふらないので: di negaranya tidak turun salju. Berjalan di salju justru sulit baginya, bermain dengan teman tidak disebut, dan Desember adalah waktu salju turun, bukan waktu ia datang."],
    ["雪の 日の 朝、どんな ことが ありましたか。", ["駅へ 行く とちゅうで ころんだ", "雪で 学校に 行けなかった", "まどが 開かなかった", "くつを なくした"], "駅に 行く とちゅうで 2回も ころんで しまいました. Ia tetap ke sekolah (bercerita kepada teman di sekolah), jendelanya bisa dibuka, dan sepatunya tidak hilang."],
    ["次の 日、この 人は 何を しましたか。", ["雪の 日に はく くつを 買いに 行った", "友だちに くつを 借りた", "学校を 休んだ", "友だちと 雪で 遊んだ"], "次の 日、その くつを 買いに 行きました. Teman hanya memberi tahu jenis sepatunya, tidak meminjamkan; bolos sekolah dan bermain salju tidak disebut."],
  ]),
  ...shared("内容理解（中文）", 2, CHUBUN_5, [
    ["はじめの 3日間、この 人は どうでしたか。", ["朝 早く 起きるのが 大変だった", "牛が こわくて 近くに 行けなかった", "仕事を ぜんぜん 手伝わなかった", "家族と 話せなくて さびしかった"], "朝が つらくて、ごはんを 食べながら ねむって しまう ことも: bangun pagi terasa berat. Ia tetap membantu sejak awal; takut sapi dan rasa kesepian tidak disebut."],
    ["この 人が だんだん なれて きたのは どうしてですか。", ["お父さんが 仕事を 少しずつ 教えて くれたから", "仕事が 少なく なったから", "朝 おそく 起きても よく なったから", "毎日 家族の 写真を とったから"], "お父さんが … 仕事を 少しずつ 教えて くれたので: karena diajari sedikit demi sedikit. Pekerjaan dan jam bangun tidak dikatakan berubah, dan foto keluarga baru diberikan pada hari pulang."],
    ["この 人は 来年 何を したいと 思って いますか。", ["冬の 北海道で 雪の 中の 牛を 見る", "もう 一度 夏に ホームステイを する", "山田さんの 家族の 写真を とる", "牛を そだてる 仕事を する"], "来年は 冬の 北海道に 行って、雪の 中の 牛を 見たい. Ia ingin datang di musim dingin, bukan musim panas; foto keluarga sudah ia terima, dan bekerja beternak tidak disebut."],
  ]),
  ...shared("内容理解（中文）", 3, CHUBUN_6, [
    ["はじめの ころ、この 人は 何に こまりましたか。", ["聞いた 説明を あとで 忘れて しまう こと", "日本語の 説明が ぜんぜん わからない こと", "部長が 同じ ことを 何回も 聞く こと", "となりの 席の 人と 話せない こと"], "Saat mendengar ia merasa paham (その ときは わかった), tetapi kemudian lupa. Jadi «ぜんぜん わからない» salah; yang enggan bertanya berulang kali adalah penulis, bukan manajer; dan ia justru dibantu rekan di sebelahnya."],
    ["せんぱいが 言いたかった ことは 何ですか。", ["聞いた ことを すぐ 書けば 忘れにくい", "わからない ことは 何回でも 聞いた ほうが いい", "入った ばかりの 人は 忘れても いい", "ノートは いつも ポケットに 入れる ほうが いい"], "聞いた ことは すぐ 書いて おくと いい: segera catat yang didengar. Senior tidak menyarankan bertanya berulang kali; ia hanya bercerita dulu juga sering lupa, bukan bilang lupa itu boleh; dan menyimpan buku di saku adalah kebiasaan penulis sendiri."],
    ["今、この 人は どう して いますか。", ["話を 聞きながら メモを とって いる", "わからない ことを 何回も 部長に 聞いて いる", "わからない ことばを その 場で せんぱいに 聞いて いる", "ノートを 家に おいて 仕事を して いる"], "話を 聞きながら メモを とるように して います. Kata yang tidak dimengerti dicatat lalu dicari sendiri nanti (あとで 調べます), bukan ditanyakan kepada manajer atau senior, dan bukunya selalu di saku, bukan di rumah."],
  ]),
];

const JOHO_4 =
  "みなと美術館　入館料\n大人　800円\n高校生・大学生　500円\n中学生 以下　無料\n65さい 以上　400円\n※ 毎月 第1 日曜日は、どなたも 無料です。\n開館時間　10:00〜18:00（月曜日 休み）";
const JOHO_5 =
  "さくらスポーツクラブ　会員の しゅるい\n① 全日会員　毎日 7:00〜22:00　1か月 9,000円\n② 平日会員　月〜金 7:00〜22:00　1か月 7,000円\n③ 夜会員　毎日 18:00〜22:00　1か月 6,000円\n④ 朝会員　毎日 7:00〜10:00　1か月 5,000円\n※ 学生は どの 会員も 1か月 1,000円 安く なります。";
const JOHO_6 =
  "みどり市 市民マラソン大会\n日にち　10月12日（日）\n・5キロの 部　小学生 以上　参加費 1,000円（小学生・中学生は 500円）\n・10キロの 部　高校生 以上　参加費 2,000円\n・ハーフマラソンの 部　18さい 以上　参加費 3,000円\n申し込み　8月1日〜9月15日（インターネットで）\n※ 9月1日から 申し込む 人は、参加費が 500円 高く なります。\n※ 大会の 日に 申し込む ことは できません。";

const joho2: Question[] = [
  ...shared("情報検索", 1, JOHO_4, [
    ["大学生の リンさんが 土曜日に 一人で 行きます。いくら はらいますか。", ["500円", "800円", "400円", "無料"], "高校生・大学生 = 500 yen. 800 yen harga dewasa umum, 400 yen untuk usia 65 ke atas, dan gratis hanya untuk SMP ke bawah atau hari Minggu pertama tiap bulan, bukan hari Sabtu."],
    ["高校生の わたしは、70さいの 祖父と 中学生の 妹と 水曜日に 行きます。3人で いくらですか。", ["900円", "1,300円", "1,400円", "500円"], "Saya 500 + kakek (65 ke atas) 400 + adik SMP gratis = 900 yen. 1.300 yen bila kakek dihitung harga dewasa, 1.400 yen bila adik ikut membayar 500, dan 500 yen hanya biaya saya."],
    ["美術館に 入る ことが できないのは いつですか。", ["月曜日の 午後2時", "第1 日曜日の 午前11時", "土曜日の 午後5時", "火曜日の 午前10時"], "月曜日 休み: Senin tutup. Minggu pertama tetap buka (malah gratis), Sabtu pukul 17 masih dalam jam buka sampai 18.00, dan Selasa pukul 10 tepat saat buka."],
  ]),
  ...shared("情報検索", 2, JOHO_5, [
    ["会社員の 木村さんは、土曜日と 日曜日の 午後2時ごろに 運動したいです。どの 会員に なれば いいですか。", ["①", "②", "③", "④"], "Akhir pekan pukul 14 hanya tercakup ① (setiap hari 7.00–22.00). ② hanya Senin–Jumat, ③ mulai pukul 18, dan ④ hanya sampai pukul 10."],
    ["大学生の ハンさんは 毎朝 8時から 1時間 運動したいです。いちばん 安い 会員に なると、1か月 いくらですか。", ["4,000円", "5,000円", "6,000円", "8,000円"], "④ (pagi setiap hari) 5.000 − potongan pelajar 1.000 = 4.000 yen. 5.000 yen lupa potongan pelajar, 6.000 yen adalah ② setelah potongan tetapi ② tidak mencakup akhir pekan, dan 8.000 yen adalah ① setelah potongan, lebih mahal."],
  ]),
  ...shared("情報検索", 3, JOHO_6, [
    ["中学生の 弟と 高校生の わたしが、二人とも 5キロの 部に 出ます。8月20日に 申し込みます。全部で いくらですか。", ["1,500円", "1,000円", "2,500円", "2,000円"], "Adik SMP 500 + saya (SMA) 1.000 = 1.500 yen; mendaftar sebelum 1 September, jadi tanpa tambahan. 1.000 yen bila saya dihitung tarif SMP, 2.500 yen bila ditambah 500 per orang, dan 2.000 yen bila keduanya membayar 1.000."],
    ["17さいの 高校生が 出る ことが できるのは どれですか。", ["5キロの 部と 10キロの 部", "10キロの 部だけ", "全部の 部", "5キロの 部だけ"], "5 km (SD ke atas) dan 10 km (SMA ke atas) boleh; half marathon khusus 18 tahun ke atas. Jadi «全部の 部» salah, sedangkan «10キロの 部だけ» dan «5キロの 部だけ» melewatkan salah satu yang boleh."],
    ["40さいの 田中さんは 9月10日に ハーフマラソンの 部に 申し込みます。参加費は いくらですか。", ["3,500円", "3,000円", "2,500円", "申し込む ことが できない"], "Pendaftaran sampai 15 September, jadi masih bisa, tetapi mulai 1 September biaya naik 500: 3.000 + 500 = 3.500 yen. 3.000 yen lupa tambahannya, dan 2.500 yen justru menguranginya."],
  ]),
];

const kadaiRikai2: Question[] = [
  kadai(
    1,
    "家で お母さんと 男の子が 話して います。",
    "男の子は これから まず 何を しますか。",
    "女：たけし、ばんごはんの 前に しゅくだいを して しまいなさい。男：えー、先に ゲームを したいな。女：だめ。それから、しゅくだいの 前に 犬の さんぽにも 行って きてね。男：はーい。じゃあ、さんぽに 行って くるね。",
    ["犬の さんぽに 行く", "しゅくだいを する", "ゲームを する", "ばんごはんを 食べる"],
    "Ibu minta jalan-jalan dengan anjing sebelum PR (しゅくだいの 前に), dan anak langsung berangkat. PR dikerjakan sesudahnya, game dilarang (だめ), dan makan malam paling akhir.",
  ),
  kadai(
    1,
    "スーパーで 男の人と 女の人が 話して います。",
    "男の人は 何を 買いますか。",
    "男：カレーを 作るから、たまねぎと にんじんを 買おうか。女：にんじんは 家に まだ あるよ。たまねぎだけで いいよ。男：肉は？ 女：あ、肉は ないから 買わないと。",
    ["たまねぎと 肉", "たまねぎと にんじん", "にんじんと 肉", "たまねぎと にんじんと 肉"],
    "Wortel masih ada di rumah, jadi tidak dibeli; daging tidak ada, jadi harus dibeli. Semua pilihan yang memuat にんじん salah.",
  ),
  kadai(
    3,
    "会社で 女の人と 男の人が 話して います。",
    "男の人は このあと まず 何を しますか。",
    "女：中村さん、来週の 出張の ホテル、もう 予約した？ 男：いえ、まだです。きょう 予約しようと 思って いました。女：じゃあ、その 前に 部長に 出張の 日にちを 確認して くれる？ 予定が 一日 変わるかもしれないの。男：わかりました。新幹線の きっぷは どう しますか。女：それは ホテルが 決まってからで いいよ。",
    ["部長に 出張の 日にちを 確認する", "ホテルを 予約する", "新幹線の きっぷを 買う", "出張の 予定を 変える"],
    "Sebelum memesan hotel (その 前に), ia harus memastikan tanggal ke manajer. Hotel menyusul sesudahnya, tiket shinkansen setelah hotel pasti, dan jadwal belum tentu berubah.",
  ),
  kadai(
    3,
    "大学の 図書館で 男の学生と 図書館の 人が 話して います。",
    "男の学生は 本を 借りる ために、まず 何を しなければ なりませんか。",
    "男：すみません、この 本を 借りたいんですが。女：では、学生証を 見せて ください。男：あ、きょうは 持って いないんです。女：そうですか。学生証が なくても、カウンターの 横の パソコンで 名前と 学生番号を 入れれば、借りる ための 紙が 出ますよ。それを ここに 持って きて ください。男：わかりました。",
    ["パソコンで 名前と 学生番号を 入れる", "学生証を とりに 帰る", "紙に 名前を 書いて 出す", "カウンターで 学生番号を 言う"],
    "Tanpa kartu mahasiswa, ia memasukkan nama dan nomor di komputer; kertasnya keluar dari komputer, bukan ditulis tangan. Pulang mengambil kartu tidak perlu, dan nomor tidak cukup disebutkan di loket.",
  ),
];

const pointRikai2: Question[] = [
  point(
    1,
    "女の人と 男の人が 話して います。",
    "男の人は きょう 何で 会社に 来ましたか。",
    "女：けさは 雨が ひどかったね。いつもの 自転車で 来たの？ 男：ううん、きょうは バスに しようと 思ったんだけど、バスていに 人が たくさん いたから、歩いて 来たよ。女：え、大変だったね。",
    ["歩いて", "自転車で", "バスで", "電車で"],
    "Biasanya naik sepeda, hari ini berniat naik bus, tetapi halte penuh sehingga berjalan kaki (歩いて 来た). Kereta tidak disebut.",
  ),
  point(
    1,
    "店で 店の 人と 女の人が 話して います。",
    "女の人は どうして その かばんを 買いませんか。",
    "男：この かばん、いかがですか。軽くて 人気が ありますよ。女：色も 形も いいですね。でも、ちょっと 小さいですね。パソコンが 入らないと こまるんです。男：そうですか。",
    ["小さくて パソコンが 入らないから", "重いから", "色が 好きでは ないから", "ねだんが 高いから"],
    "Tasnya terlalu kecil untuk laptop. Tas itu justru ringan (軽くて), warna dan bentuknya disukai, dan harga tidak dibicarakan.",
  ),
  point(
    2,
    "男の人と 女の人が 話して います。",
    "女の人は 週末 何を しますか。",
    "男：週末、どこか 行くの？ 女：本当は 友だちと 海に 行く 予定だったんだけど、友だちが 仕事に なっちゃって。男：じゃあ、家で ゆっくり する？ 女：ううん、せっかくだから、一人で 美術館に 行って みる。",
    ["一人で 美術館に 行く", "友だちと 海に 行く", "家で ゆっくり する", "仕事に 行く"],
    "Rencana ke laut batal karena temannya bekerja; usul bersantai di rumah ditolak (ううん), jadi ia pergi sendiri ke museum seni. Yang bekerja adalah temannya.",
  ),
  point(
    3,
    "会社で 男の人と 女の人が 話して います。",
    "女の人は どうして きのう 会社を 休みましたか。",
    "男：きのう 休んだけど、かぜ？ 女：ううん、わたしは 元気なの。男：じゃあ、子どもさんが 病気とか？ 女：子どもも 元気なんだけど、子どもの 学校の 先生たちが かぜを ひいて、学校が 休みに なっちゃったの。子どもを 見て くれる 人が いなくて。",
    ["子どもの 学校が 休みに なったから", "自分が かぜを ひいたから", "子どもが 病気に なったから", "学校の 先生に 会いに 行ったから"],
    "Sekolah anaknya libur karena para gurunya flu, dan tidak ada yang menjaga anaknya. Ia sendiri dan anaknya sehat; yang sakit adalah guru sekolah, dan ia tidak pergi menemui guru itu.",
  ),
  point(
    3,
    "大学で 女の学生と 男の学生が 話して います。",
    "男の学生は 何が いちばん 大変だと 言って いますか。",
    "女：新しい アルバイト、どう？ レストランだったよね。男：うん。料理を 運ぶのは もう なれたし、お客さんも やさしい 人が 多いよ。女：じゃあ、大変な ことは ないの？ 男：うーん、メニューが 多くて、全部 おぼえるのが いちばん 大変かな。毎晩 家で 練習して いるんだ。",
    ["メニューを 全部 おぼえる こと", "料理を 運ぶ こと", "お客さんと 話す こと", "毎晩 おそくまで 働く こと"],
    "いちばん 大変 = menghafal semua menu. Membawa makanan sudah terbiasa, pelanggan kebanyakan ramah, dan yang dilakukan tiap malam adalah berlatih di rumah, bukan bekerja.",
  ),
];

const hatsuwaHyogen2: Question[] = [
  ...hatsuwa(1, [
    ["友だちの 家に 着きました。中に 入る とき、何と 言いますか。", ["おじゃまします。", "失礼しました。", "いってきます。"], "Masuk ke rumah orang: おじゃまします. 失礼しました diucapkan saat keluar ruangan atasan, いってきます saat berangkat dari rumah sendiri."],
    ["友だちに 消しゴムを 借りたいです。何と 言いますか。", ["消しゴム、貸して くれない？", "消しゴム、借りて くれない？", "消しゴム、貸して あげようか。"], "Minta dipinjami: 貸して くれない？ (pinjamkan aku?). 借りて くれない berarti meminta teman meminjam untuknya, dan 貸して あげようか justru menawarkan meminjamkan."],
  ]),
  ...hatsuwa(2, [
    ["店で 気に 入った シャツが ありますが、少し 小さいです。店の 人に 何と 言いますか。", ["すみません、これの 大きい サイズは ありますか。", "すみません、これを 大きく して あげますか。", "すみません、大きい サイズを 見せましょうか。"], "Menanyakan ukuran lebih besar: 大きい サイズは ありますか. 大きく して あげますか memakai あげる (berbuat untuk orang lain), arahnya salah dan bukan cara menanyakan ukuran, dan 見せましょうか adalah tawaran yang biasanya diucapkan pegawai."],
  ]),
  ...hatsuwa(3, [
    ["先生に 借りた 本を 返します。何と 言いますか。", ["先生、お借りした 本を お返しします。ありがとう ございました。", "先生、お貸しした 本を 返して ください。", "先生、本を 借りて いただきました。"], "Bentuk merendah untuk tindakan sendiri: お借りした, お返しします. お貸しした berarti saya yang meminjamkan kepada guru; 借りて いただきました berarti guru yang meminjam untuk saya."],
    ["アルバイトの 店で、お客さんを 長く 待たせて しまいました。お客さんに 何と 言いますか。", ["たいへん お待たせいたしました。", "たいへん お待ちして いました。", "たいへん お待ちに なりました。"], "Minta maaf karena membuat tamu menunggu: お待たせいたしました. お待ちして いました = saya sudah menunggu Anda (menyambut tamu yang datang), dan お待ちに なりました hanya menyatakan tamu telah menunggu, bukan permintaan maaf."],
  ]),
];

const sokujiOto2: Question[] = [
  ...sokuji(1, [
    ["その 時計、すてきですね。", ["ありがとう。誕生日に もらったんです。", "どういたしまして。", "はい、時計を 見ましょう。"], "Dipuji: ucapkan terima kasih. どういたしまして menjawab ucapan terima kasih, bukan pujian, dan «時計を 見ましょう» tidak nyambung."],
    ["いっしょに 昼ごはんを 食べに 行きませんか。", ["いいですね。行きましょう。", "はい、行きませんでした。", "いいえ、食べに 行って ください。"], "〜ませんか adalah ajakan: いいですね。行きましょう. 行きませんでした bentuk lampau, dan «食べに 行って ください» menyuruh orang lain pergi sendiri."],
  ]),
  ...sokuji(2, [
    ["あしたの テスト、どこまで 勉強すれば いいか わかる？", ["たしか 5課までだったと 思うよ。", "うん、あしたは テストだよ。", "うん、図書館で 勉強するよ。"], "Ditanya batas materi: たしか 5課まで. «あしたは テストだよ» hanya mengulang hal yang sudah diketahui, dan «図書館で 勉強するよ» menjawab di mana belajar, bukan sampai mana."],
  ]),
  ...sokuji(3, [
    ["部長、この 資料、ご覧に なりましたか。", ["ああ、さっき 見たよ。よく できて いたね。", "ああ、さっき ご覧に なったよ。", "ああ、さっき はいけんしたよ。"], "Manajer menjawab tentang dirinya dengan bentuk biasa: 見たよ. ご覧に なる adalah bentuk hormat yang tidak dipakai untuk diri sendiri, dan はいけんする adalah bentuk merendah yang tidak dipakai atasan kepada bawahannya."],
    ["この 仕事、あしたまでに やって おいて もらえる？", ["はい、わかりました。あしたの 朝までに やって おきます。", "はい、やって もらいます。", "はい、やって おいて ください。"], "Dimintai tolong: terima dan katakan akan dikerjakan (やって おきます). やって もらいます berarti menyuruh orang lain, dan やって おいて ください membalikkan permintaan kepada si penanya."],
  ]),
];

const tambahan: Question[] = [
  ...kanjiYomi2,
  ...hyoki2,
  ...bunmyaku2,
  ...iikae2,
  ...yoho2,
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
    ...tambahan,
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
