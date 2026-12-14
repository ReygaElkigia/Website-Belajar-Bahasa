import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal JLPT N3: 9 soal per jenis tugas 語彙, 文法 dan 聴解, 6 untuk tiap
 * jenis 読解 (長文: satu teks panjang dengan 3 soal per level, jadi 9), bertahap
 * dari Dasar ke Mahir dalam cakupan N3 (sekitar 650 kanji; 〜ようにする,
 * 〜ことになる, 〜ばかり, 〜わけではない, 〜によって, 〜うちに, 〜ついでに,
 * 〜かわりに, 〜わりに, 〜くせに dan keigo dasar). Teks ditulis tanpa spasi
 * antarkata seperti ujian N3 asli. Semua soal ditulis tim Tutur meniru jenis
 * tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Item = [prompt: string, opts: string[], explain: string];

// ---------- Pembuat soal ----------

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const set = (task: string, level: Lv, items: Item[]): Question[] => items.map(([prompt, opts, explain]) => mc({ task, level, prompt, opts, explain }));

/** 言い換え類義: kalimat dengan bagian bertanda ⟨ ⟩, pilih ungkapan yang maknanya paling dekat. */
const paraphrase = (level: Lv, items: Item[]): Question[] =>
  items.map(([s, opts, explain]) => mc({ task: "言い換え類義", level, prompt: `${s} Mana yang artinya paling dekat dengan bagian ⟨ ⟩?`, opts, explain }));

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
  const full = frame.replace(/＿＿|★/g, () => pieces[k++]).replace(/ /g, "");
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

/**
 * 概要理解: tidak ada pertanyaan di awal. Monolog: pertanyaan dibacakan di akhir.
 * Dialog berlabel: pertanyaan hanya tampil di layar, agar tidak terbaca dengan
 * suara pembicara terakhir.
 */
const gaiyo = (level: Lv, intro: string, talk: string, q: string, opts: string[], explain: string): Question =>
  mc({ task: "概要理解", level, audio: talk.includes("：") ? `${intro}${talk}` : `${intro}${talk}${q}`, prompt: q, opts, explain });

/** 発話表現: situasi dibacakan (tanpa gambar), pilih ucapan yang tepat (3 pilihan). */
const hatsuwa = (level: Lv, items: Item[]): Question[] =>
  items.map(([audio, opts, explain]) => mc({ task: "発話表現", level, audio, prompt: "Pilih ucapan yang tepat untuk situasi itu.", opts, explain }));

/** 即時応答: satu kalimat dibacakan, pilih tanggapan yang tepat (3 pilihan). */
const sokuji = (level: Lv, items: Item[]): Question[] =>
  items.map(([audio, opts, explain]) => mc({ task: "即時応答", level, audio, prompt: "Pilih tanggapan yang tepat.", opts, explain }));

// ---------- 言語知識（文字・語彙） ----------

const kanjiYomi: Question[] = [
  ...set("漢字読み", 1, [
    ["毎朝、⟨近所⟩の公園を散歩しています。", ["きんじょ", "きんしょ", "ちかじょ", "きんじょう"], "近所 = きんじょ (sekitar rumah, tetangga): じょ pendek dan bersuara."],
    ["会議の⟨資料⟩をコピーしておいてください。", ["しりょう", "しりょ", "じりょう", "しいりょう"], "資料 = しりょう (bahan, dokumen): りょう bervokal panjang."],
    ["来月から⟨給料⟩が少し上がるそうです。", ["きゅうりょう", "きゅりょう", "きゅうりょ", "きょうりょう"], "給料 = きゅうりょう (gaji): kedua suku kata bervokal panjang."],
  ]),
  ...set("漢字読み", 2, [
    ["彼は約束の時間には⟨必ず⟩来る人です。", ["かならず", "かなず", "ひっず", "かならづ"], "必ず = かならず (pasti). Ditulis ず, bukan づ."],
    ["山の上から見た町の⟨景色⟩はとてもきれいだった。", ["けしき", "けいしょく", "けいしき", "けしょく"], "景色 dibaca khusus: けしき (pemandangan), bukan けいしき."],
    ["友だちの家に荷物を⟨届けた⟩。", ["とどけた", "とおけた", "とどめた", "とづけた"], "届ける = とどける (mengantarkan). とどめる (止める) adalah kata lain."],
  ]),
  ...set("漢字読み", 3, [
    ["この町の⟨人口⟩は年々減っている。", ["じんこう", "にんこう", "じんぐち", "ひとくち"], "人口 = じんこう (jumlah penduduk). 人 dibaca じん, bukan にん; 口 dibaca こう."],
    ["試験の⟨結果⟩は来週わかります。", ["けっか", "けつか", "けっが", "けいか"], "結果 = けっか (hasil): つ berubah menjadi っ kecil di depan か."],
    ["出かける前に、かぎをかけたかどうか⟨確かめた⟩。", ["たしかめた", "たかめた", "たしためた", "かくめた"], "確かめる = たしかめる (memastikan). 確 dibaca かく hanya dalam kata seperti 確認 (かくにん)."],
  ]),
  ...set("漢字読み", 1, [
    ["好きなテレビ⟨番組⟩を録画しておいた。", ["ばんぐみ", "ばんくみ", "ぱんぐみ", "ばんそ"], "番組 = ばんぐみ (acara TV/radio): 組 (くみ) berubah bersuara menjadi ぐみ di belakang 番."],
    ["駅の⟨売店⟩で新聞と水を買った。", ["ばいてん", "うりてん", "ばいみせ", "まいてん"], "売店 = ばいてん (kios). Dalam kata majemuk ini kedua kanji dibaca on'yomi: 売 = ばい, 店 = てん. うりてん mencampur kun'yomi dan on'yomi."],
  ]),
  ...set("漢字読み", 3, [
    ["目標に向かって、毎日⟨努力⟩を続けている。", ["どりょく", "どりき", "どうりょく", "ぬりょく"], "努力 = どりょく (usaha keras). 力 di sini dibaca りょく; bacaan りき dipakai di kata lain seperti 力士 (りきし)."],
    ["料金の⟨支払い⟩は、カードでもできます。", ["しはらい", "しばらい", "しはらり", "ささばらい"], "支払い = しはらい (pembayaran), tanpa perubahan bunyi. Bentuk ばらい memang muncul di 前払い (まえばらい), sehingga しばらい menjebak."],
  ]),
];

const hyoki: Question[] = [
  ...set("表記", 1, [
    ["来週、仕事で大阪へ⟨しゅっちょう⟩します。", ["出張", "出帳", "出長", "主張"], "しゅっちょう (dinas luar kota) = 出張. 主張 (しゅちょう) berarti pendapat."],
    ["友だちに旅行の写真を⟨おくった⟩。", ["送った", "返った", "遠った", "通った"], "おくる (mengirim) = 送る. 返, 遠, 通 punya bagian ⻌ yang sama, tetapi bacaannya lain."],
    ["この川は⟨あさい⟩ので、子どもも遊べます。", ["浅い", "洗い", "残い", "銭い"], "あさい (dangkal) = 浅い. 洗う = あらう (mencuci) bentuknya mirip."],
  ]),
  ...set("表記", 2, [
    ["新しい仕事に⟨なれる⟩まで、少し時間がかかった。", ["慣れる", "貫れる", "憤れる", "惜れる"], "なれる (terbiasa) = 慣れる, dengan 忄 (hati) di kiri."],
    ["この書類に名前と住所を⟨きにゅう⟩してください。", ["記入", "紀入", "記人", "気入"], "きにゅう (mengisi formulir) = 記入. Perhatikan 入 (masuk), bukan 人 (orang)."],
    ["台風で、公園の木が⟨たおれた⟩。", ["倒れた", "到れた", "例れた", "側れた"], "たおれる (tumbang, roboh) = 倒れる."],
  ]),
  ...set("表記", 3, [
    ["いただいたご意見を⟨さんこう⟩にします。", ["参考", "参孝", "散考", "参講"], "さんこう (referensi, bahan pertimbangan) = 参考. 孝 mirip 考, tetapi berarti bakti."],
    ["子どもの⟨せいちょう⟩は本当に早い。", ["成長", "性長", "成張", "盛長"], "せいちょう (pertumbuhan) = 成長. 張 dibaca ちょう juga, tetapi bukan untuk kata ini."],
    ["このグラフは売り上げの⟨へんか⟩を表している。", ["変化", "変花", "恋化", "変加"], "へんか (perubahan) = 変化. 恋 (こい) bentuknya mirip 変."],
  ]),
  ...set("表記", 1, [
    ["この料理は⟨かんたん⟩に作れます。", ["簡単", "間単", "簡短", "関単"], "かんたん (mudah) = 簡単. 間 dan 関 juga dibaca かん, 短 (みじかい, pendek) dibaca たん, tetapi bukan untuk kata ini."],
    ["道で百円玉を⟨ひろった⟩。", ["拾った", "捨った", "給った", "招った"], "ひろう (memungut) = 拾う. 捨 bentuknya mirip, tetapi 捨てる (すてる) berarti membuang."],
  ]),
  ...set("表記", 3, [
    ["この薬は、飲むとすぐに⟨こうか⟩が出る。", ["効果", "効化", "校果", "郊果"], "こうか (efek, khasiat) = 効果. 校 dan 郊 juga dibaca こう; 化 dibaca か di 変化, tetapi bukan di kata ini."],
    ["警察が事故の⟨げんいん⟩を調べている。", ["原因", "原困", "源因", "元因"], "げんいん (penyebab) = 原因. 困 (こまる) bentuknya mirip 因; 源 dan 元 juga dibaca げん."],
  ]),
];

const bunmyaku: Question[] = [
  ...set("文脈規定", 1, [
    ["毎日練習したので、日本語が（　）上手になった。", ["ずいぶん", "ぜひ", "けっして", "なるべく"], "ずいぶん = cukup jauh, sangat (perubahan yang terasa). けっして dipakai dengan bentuk negatif; ぜひ dan なるべく untuk harapan atau usaha."],
    ["このレストランは人気があるので、（　）しておいたほうがいい。", ["予約", "予定", "用意", "約束"], "Restoran populer: sebaiknya memesan tempat (予約) dulu."],
    ["雨にぬれて、服が（　）になった。", ["びしょびしょ", "ぺこぺこ", "にこにこ", "ぴかぴか"], "びしょびしょ = basah kuyup. ぺこぺこ = lapar sekali, ぴかぴか = berkilau."],
  ]),
  ...set("文脈規定", 2, [
    ["新しい機械の使い方を、店の人に（　）してもらった。", ["説明", "相談", "案内", "紹介"], "使い方を 説明する = menjelaskan cara pakai. 案内 untuk menunjukkan jalan atau tempat."],
    ["お湯で洗ったら、セーターが（　）しまった。", ["ちぢんで", "へこんで", "こぼれて", "ふくらんで"], "ちぢむ (縮む) = menyusut, umum untuk pakaian wol yang dicuci air panas."],
    ["大事な試験なので、（　）準備をしておこう。", ["しっかり", "がっかり", "うっかり", "すっかり"], "しっかり = dengan sungguh-sungguh, matang. うっかり = lengah, がっかり = kecewa."],
  ]),
  ...set("文脈規定", 3, [
    ["長い間乗っていなかった自転車は、タイヤの空気が（　）いた。", ["ぬけて", "ぬれて", "ぬいで", "ぬすんで"], "空気が ぬける = angin (ban) keluar, kempis. ぬぐ = melepas pakaian, ぬすむ = mencuri."],
    ["将来のことを考えて、毎月少しずつ（　）している。", ["貯金", "借金", "料金", "税金"], "貯金 (ちょきん) = menabung. 借金 (しゃっきん) = berutang, tidak cocok dengan 'memikirkan masa depan'."],
    ["会議で出た意見を（　）、報告書を書いた。", ["まとめて", "たたんで", "つつんで", "かさねて"], "意見を まとめる = merangkum pendapat. たたむ (melipat) dan つつむ (membungkus) untuk benda."],
  ]),
  ...set("文脈規定", 1, [
    ["のどが（　）ので、水を一杯ください。", ["かわいた", "すいた", "つかれた", "こんだ"], "のどが かわく = haus, alasan minta air. おなかが すく = lapar, jadi すいた tidak cocok dengan のど."],
    ["駅で三時に会う（　）をしていたのに、友だちは来なかった。", ["約束", "予約", "注意", "経験"], "会う約束をする = berjanji bertemu, cocok dengan のに (tetapi teman tidak datang). 予約 untuk memesan restoran, hotel atau tiket."],
  ]),
  ...set("文脈規定", 3, [
    ["部長の説明は（　）で、何が言いたいのかよくわからなかった。", ["あいまい", "正確", "上手", "明らか"], "あいまい = samar, tidak jelas, sehingga maksudnya tidak dipahami. 正確 (tepat) dan 明らか (jelas) justru berlawanan dengan わからなかった."],
    ["ポケットに入れたまま洗濯したら、メモが（　）になってしまった。", ["ぼろぼろ", "どきどき", "ぴかぴか", "ふらふら"], "ぼろぼろ = hancur, compang-camping (kertas yang ikut dicuci). ぴかぴか = berkilau, どきどき = berdebar-debar, ふらふら = sempoyongan."],
  ]),
];

const iikae: Question[] = [
  ...paraphrase(1, [
    ["弟の部屋は⟨きたない⟩。", ["よごれている", "かたづいている", "せまい", "くらい"], "きたない = kotor, sama dengan よごれている. かたづいている = rapi (lawannya)."],
    ["⟨たまに⟩映画を見に行きます。", ["ときどき", "いつも", "よく", "毎週"], "たまに = sesekali, paling dekat dengan ときどき (kadang-kadang)."],
    ["彼の話は⟨うそだった⟩。", ["本当ではなかった", "おもしろくなかった", "長かった", "わかりにくかった"], "うそ = bohong, artinya tidak benar (本当ではない)."],
  ]),
  ...paraphrase(2, [
    ["一日中歩いて、⟨くたくただ⟩。", ["とてもつかれた", "とてもおなかがすいた", "とても楽しかった", "とても足がいたい"], "くたくた = capek sekali (つかれた), bukan khusus sakit kaki."],
    ["田中さんは⟨うっかり⟩大事な書類を捨ててしまった。", ["不注意で", "わざと", "急いで", "一人で"], "うっかり = karena lengah, tidak hati-hati (不注意で). わざと = sengaja, kebalikannya."],
    ["店の前に人が⟨ならんでいる⟩。", ["列を作っている", "集まって話している", "座っている", "走っている"], "ならぶ = berbaris, sama dengan 列 (れつ) を作る."],
  ]),
  ...paraphrase(3, [
    ["この仕事は⟨ふだん⟩5時に終わる。", ["いつもは", "ときどき", "今日は", "必ず"], "ふだん = biasanya (いつもは). 必ず = pasti, terlalu mutlak."],
    ["久しぶりに会ったが、彼女は⟨相変わらず⟩元気だった。", ["前と同じように", "前よりも", "とても", "思ったより"], "相変わらず (あいかわらず) = seperti biasa, tidak berubah dari dulu."],
    ["会議の資料は⟨そろっていますか⟩。", ["全部ありますか", "新しいですか", "机の上にありますか", "まちがいがありませんか"], "そろう = lengkap, semuanya ada (全部ある)."],
  ]),
  ...paraphrase(1, [
    ["この問題は⟨やさしい⟩。", ["かんたんだ", "おもしろい", "めずらしい", "ふくざつだ"], "やさしい (易しい) = mudah, sama dengan かんたんだ. ふくざつだ (rumit) justru kebalikannya."],
    ["⟨しばらく⟩ここで待っていてください。", ["少しの間", "ずっと", "一人で", "静かに"], "しばらく = sebentar, untuk beberapa waktu (少しの間). ずっと = terus-menerus, terlalu lama."],
  ]),
  ...paraphrase(3, [
    ["会議では⟨ほぼ⟩全員が賛成した。", ["だいたい", "全部", "少しだけ", "半分"], "ほぼ = hampir (だいたい). «全部» berarti semuanya tanpa kecuali, padahal ほぼ menyisakan sedikit."],
    ["その歌手は、新しい曲で⟨たちまち⟩人気者になった。", ["すぐに", "だんだん", "やっと", "ゆっくり"], "たちまち = seketika, dalam waktu singkat (すぐに). だんだん dan ゆっくり menggambarkan perubahan pelan."],
  ]),
];

const yohoQ: Question[] = [
  ...yoho(1, [
    ["ぶつける", ["駐車するとき、車をかべにぶつけてしまった。", "かばんに本をぶつけて入れた。", "道で財布をぶつけてしまった。", "毎晩、日記をぶつけている。"], "ぶつける = membenturkan (benda ke benda lain). Menjatuhkan dompet = 落とす, menulis buku harian = 書く."],
    ["なくす", ["電車の中でかさをなくしてしまった。", "薬を飲んだら、熱がなくして楽になった。", "友だちが国へなくした。", "店のパンが全部なくした。"], "なくす (transitif) = kehilangan barang. Demam turun = 熱が下がる; roti habis = パンがなくなる (intransitif)."],
    ["ゆずる", ["電車でお年寄りに席をゆずった。", "道で人にゆずって転んでしまった。", "駅でバスを30分ゆずった。", "毎朝コーヒーをゆずって飲む。"], "席を ゆずる = memberikan tempat duduk kepada orang lain. Menunggu bus = バスを 待つ."],
  ]),
  ...yoho(2, [
    ["さっぱり", ["汗をかいたので、シャワーを浴びてさっぱりした。", "明日はさっぱり雨が降るでしょう。", "この店のケーキはさっぱり高い。", "友だちにさっぱり会いたい。"], "さっぱり = segar, lega (setelah mandi). Juga dipakai dalam さっぱりわからない (sama sekali tidak paham), bukan untuk 'pasti' atau 'sangat'."],
    ["間に合う", ["走ったので、最終電車に間に合った。", "友だちと駅で間に合った。", "このくつはサイズがわたしに間に合う。", "二人の意見が間に合った。"], "間に合う (まにあう) = keburu, tepat waktu. Bertemu = 会う, ukurannya pas = 合う."],
    ["にぎやか", ["駅前は店が多くて、いつもにぎやかだ。", "彼はにぎやかに勉強した。", "この料理はにぎやかな味がする。", "今日の空はにぎやかに晴れている。"], "にぎやか = ramai, meriah (tempat atau suasana), bukan untuk rasa atau cara belajar."],
  ]),
  ...yoho(3, [
    ["せっかく", ["せっかく作ったのに、だれも食べてくれなかった。", "せっかく雨がやみました。", "彼はせっかく遅刻する。", "明日はせっかく晴れるでしょう。"], "せっかく = susah payah / jarang-jarang (lalu sayang kalau sia-sia), biasanya diikuti のに atau から."],
    ["たまる", ["忙しくて、仕事がたくさんたまっている。", "毎朝6時にたまって会社へ行く。", "友だちの誕生日に花をたまった。", "新しいくつがたまって、足が痛い。"], "たまる = menumpuk (pekerjaan, uang, sampah). Sepatu sempit = くつが きつい."],
    ["さすが", ["さすがプロの料理人だ。どの料理もとてもおいしい。", "さすが雨が降ってきた。", "彼はさすが遅れて来た。", "さすがにもう一度会いましょう。"], "さすが = memang hebat, sesuai reputasinya. Untuk 'akhirnya hujan' dipakai とうとう; untuk 'selalu terlambat' dipakai また atau いつも."],
  ]),
  ...yoho(1, [
    ["かわかす", ["ぬれた服をストーブの前でかわかした。", "のどがかわかしたので、水を飲んだ。", "毎日、花に水をかわかしている。", "暑いので、窓をかわかしてください。"], "かわかす = mengeringkan (sesuatu yang basah). Haus = のどが かわく (intransitif), menyiram bunga = 水を やる, membuka jendela = 開ける."],
    ["むかえる", ["空港まで友だちをむかえに行った。", "毎朝、犬をむかえて公園を歩く。", "先生の質問にむかえた。", "新しいかばんをむかえた。"], "むかえる = menjemput, menyambut orang yang datang. Mengajak anjing jalan = 犬を つれて, menjawab = 答える, membeli tas = 買う."],
  ]),
  ...yoho(2, [
    ["ていねい", ["先生はわからないところをていねいに説明してくれた。", "今日はていねいに暑いですね。", "この道はていねいで、車が多い。", "ていねいな雨が一日中降った。"], "ていねい = teliti, sopan, cermat, dipakai untuk cara orang berbuat (説明する, 書く). Bukan untuk cuaca, jalan atau hujan."],
  ]),
  ...yoho(3, [
    ["ぎりぎり", ["走ったので、授業の開始にぎりぎり間に合った。", "雨がぎりぎり降っている。", "このケーキはぎりぎり甘くて、おいしい。", "友だちとぎりぎり話して、楽しかった。"], "ぎりぎり = nyaris, pas di batas (waktu atau jumlah), seperti ぎりぎり間に合う. Bukan penguat 'sangat' dan bukan untuk lamanya hujan atau mengobrol."],
    ["めったに", ["父はめったに怒らない。", "今日はめったに雨が降っている。", "彼はめったに遅刻する。", "このパンはめったにおいしい。"], "めったに = jarang sekali, dipakai bersama bentuk negatif (〜ない). Kalimat lain memakai bentuk positif, jadi tidak gramatikal."],
  ]),
];

// ---------- 言語知識（文法）・読解 ----------

const bunpo: Question[] = [
  ...set("文法形式の判断", 1, [
    ["健康のために、毎日野菜を食べる（　）しています。", ["ように", "ために", "ところ", "ほど"], "〜ようにしている = membiasakan diri, berusaha agar (rutin)."],
    ["来月から大阪の支店で働く（　）なりました。", ["ことに", "そうに", "ために", "ばかりに"], "〜ことになる = sudah diputuskan (oleh pihak lain/keadaan). Untuk rencana yang sudah pasti di bulan depan."],
    ["弟はゲーム（　）していて、全然勉強しない。", ["ばかり", "しか", "ほど", "まで"], "〜ばかりしている = melulu melakukan sesuatu. しか harus diikuti bentuk negatif."],
  ]),
  ...set("文法形式の判断", 2, [
    ["納豆が苦手な日本人も少なくない。日本人がみんな納豆が好きな（　）。", ["わけではない", "はずだ", "ところだ", "ためだ"], "〜わけではない = tidak berarti (semua orang Jepang suka natto)."],
    ["国（　）、あいさつのしかたが違う。", ["によって", "について", "にとって", "に対して"], "〜によって違う = berbeda-beda tergantung (negara)."],
    ["日本にいる（　）、一度富士山に登ってみたい。", ["うちに", "までに", "ところに", "ついでに"], "〜うちに = selagi (masih di Jepang), sebelum keadaan itu berakhir."],
  ]),
  ...set("文法形式の判断", 3, [
    ["郵便局へ行く（　）、この手紙も出してきてくれる？", ["ついでに", "かわりに", "うちに", "ために"], "〜ついでに = sekalian (pergi ke kantor pos)."],
    ["今日は部長の（　）、わたしが会議に出ます。", ["かわりに", "ついでに", "うちに", "とおりに"], "Nomina + の かわりに = sebagai pengganti (manajer)."],
    ["先生、この本はもう（　）か。", ["お読みになりました", "お読みしました", "お読みいたしました", "読ませました"], "Untuk tindakan guru dipakai sonkeigo お〜になる. お〜する / お〜いたす adalah bentuk merendah untuk diri sendiri."],
  ]),
  ...set("文法形式の判断", 1, [
    ["いくら練習（　）、なかなか上手にならない。", ["しても", "すれば", "したら", "すると"], "いくら〜ても = sebanyak apa pun (berlatih), hasilnya tetap tidak sesuai harapan. ば, たら dan と menyatakan syarat, tidak cocok dengan いくら dan hasil negatif."],
    ["窓を開けた（　）、出かけてしまった。", ["まま", "ながら", "あいだ", "ために"], "〜たまま = dalam keadaan masih (jendela terbuka). ながら butuh bentuk masu (開けながら), dan あいだ biasanya mengikuti bentuk 〜ている."],
  ]),
  ...set("文法形式の判断", 3, [
    ["祖父は七十歳の（　）、とても元気だ。", ["わりに", "かわりに", "くせに", "ために"], "〜のわりに = dibandingkan dengan (usianya), lebih dari yang diduga. くせに juga berarti 'padahal', tetapi bernada mencela, jadi janggal untuk memuji kakek."],
    ["わたしは先生のお宅で、奥様が作った料理を（　）。", ["いただきました", "めしあがりました", "さしあげました", "くださいました"], "Subjeknya わたし: untuk makan dipakai bentuk merendah いただく. めしあがる adalah sonkeigo untuk orang lain, くださる dipakai bila orang lain yang memberi."],
  ]),
];

const kumitate: Question[] = [
  star(1, "健康の ＿＿ ＿＿ ★ ＿＿ しています。", ["ために", "毎朝", "歩く", "ように"], "Demi kesehatan, saya membiasakan jalan kaki setiap pagi."),
  star(1, "雨が ＿＿ ★ ＿＿ ＿＿ 帰りましょう。", ["降り", "出さない", "うちに", "家へ"], "Ayo pulang ke rumah sebelum hujan mulai turun."),
  star(1, "子どもの ＿＿ ＿＿ ★ ＿＿ があります。", ["ころ", "この川で", "泳いだ", "こと"], "Saya pernah berenang di sungai ini waktu kecil."),
  star(2, "料理が ＿＿ ★ ＿＿ ＿＿ 時間がないだけだ。", ["きらいな", "わけ", "では", "なくて"], "Bukan karena tidak suka memasak, hanya tidak punya waktu."),
  star(2, "駅へ ＿＿ ＿＿ ★ ＿＿ 雑誌を買ってきた。", ["行った", "ついでに", "本屋に", "寄って"], "Sekalian ke stasiun, saya mampir ke toko buku dan membeli majalah."),
  star(2, "来週の会議には ＿＿ ＿＿ ★ ＿＿ ことになった。", ["病気の", "部長の", "かわりに", "わたしが出る"], "Di rapat minggu depan, saya yang akan hadir menggantikan manajer yang sakit."),
  star(3, "あの店は ＿＿ ＿＿ ★ ＿＿ いつも込んでいる。", ["値段が", "安い", "わりに", "おいしいので"], "Toko itu selalu ramai karena enak padahal harganya murah."),
  star(3, "先生が ＿＿ ＿＿ ★ ＿＿ 大切に使っています。", ["わたしに", "くださった", "辞書を", "今も"], "Kamus pemberian guru masih saya pakai dengan hati-hati sampai sekarang."),
  star(3, "彼は ＿＿ ＿＿ ＿＿ ★ 、知らないふりをした。", ["その", "ことを", "知っている", "くせに"], "Padahal tahu hal itu, ia pura-pura tidak tahu."),
  star(1, "ご飯を ＿＿ ＿＿ ★ ＿＿ 行きましょう。", ["食べて", "から", "映画を", "見に"], "Ayo pergi menonton film setelah makan."),
  star(1, "寝る ＿＿ ＿＿ ★ ＿＿ ください。", ["前に", "この", "薬を", "飲んで"], "Minumlah obat ini sebelum tidur."),
  star(2, "毎日練習して、 ＿＿ ＿＿ ★ ＿＿ なりました。", ["この曲", "が", "ひける", "ように"], "Karena berlatih setiap hari, saya jadi bisa memainkan lagu ini."),
  star(3, "この本は ＿＿ ＿＿ ★ ＿＿ 人気がある。", ["子ども", "だけで", "なく", "大人にも"], "Buku ini populer bukan hanya di kalangan anak-anak, tetapi juga orang dewasa."),
  star(3, "日本語は ＿＿ ＿＿ ★ ＿＿ と思う。", ["勉強すれば", "する", "ほど", "おもしろくなる"], "Menurut saya, bahasa Jepang makin menarik makin dipelajari."),
];

const GAP_PROMPT = (n: number) => `Pilih yang paling tepat untuk （${n}）.`;

const BUNSHO_1 =
  "「日本の電車」　グエン\n日本に来て驚いたことの一つは、電車の中がとても静かなことです。電話で話している人はほとんどいません。（1）、音楽を聞いている人も、音が外に出ないように気をつけています。\nわたしの国では、電車の中で大きな声で話すのは普通のことです。（2）、はじめはこの静けさに少し緊張しました。でも、今では本を読んだり、窓から景色を見たりして、静かな時間を楽しめる（3）。";

const BUNSHO_2 =
  "「町のお祭り」　マリア\n先月、わたしが住んでいる町で夏祭りがありました。となりに住んでいる佐藤さんに誘われて、初めて参加しました。\nお祭りでは、町の人たちが浴衣を着て踊ります。わたしは踊り方を知らなかったので、見ているだけのつもりでした。（1）、佐藤さんが「大丈夫、すぐ覚えられるよ」と言って、わたしの手を引いてくれました。最初はまちがえて（2）でしたが、まわりの人がやさしく教えてくれたので、最後にはみんなと一緒に踊ることができました。\nお祭りのおかげで、町の人たちと知り合いになれました。来年は国の友だちも（3）つもりです。";

const BUNSHO_3 =
  "「メモの習慣」　チャン\nわたしは会社に入ったばかりのころ、よく仕事の手順を忘れて、先輩に同じことを何度も聞いていました。先輩はいつも親切に教えて（1）が、わたしはだんだん申し訳ない気持ちになりました。\nそこで、教えてもらったことは、すぐにメモを取るようにしました。もちろん、メモを取れば何でも覚えられる（2）。しかし、あとで読み返せば、何をすればいいかがすぐにわかるので、同じ質問をすることはほとんどなくなりました。\n今では後輩にも、メモを取ることを勧めています。小さな習慣（3）、仕事のしかたは大きく変わるのです。";

const BUNSHO_4 =
  "「自転車で出かける」　アリ\nわたしは日本に来てから、自転車を買いました。駅までは歩くと20分かかりますが、自転車なら7分で着きます。（1）、近くのスーパーへ買い物に行くときも便利です。\n先週の日曜日は、自転車で少し遠くの公園まで行ってみました。道はわかりにくかったですが、地図を見（2）走ったので、迷わずに着くことができました。公園では大きな木の下でお弁当を食べました。";

const BUNSHO_5 =
  "「となりのおばあさん」　キム\nわたしが住んでいるアパートでは、朝ほかの住人に会うと、みんな「おはようございます」とあいさつをします。国では、知らない人にあいさつをすることはあまりなかったので、最初は少し驚きました。\nある日、となりの部屋のおばあさんが「いつも元気にあいさつしてくれて、うれしいわ」と言って、わたしにみかんを（1）。それから、わたしたちは会うとよく話すようになりました。\n短い言葉ですが、あいさつ（2）人と人をつなげる言葉はないと思います。";

const BUNSHO_6 =
  "「失敗から学んだこと」　ロペス\n去年、わたしは会社で初めて大きな発表を任されました。準備には自信がありましたが、本番では緊張して、話す順番を間違えてしまいました。発表のあと、わたしはとても落ち込んで、部長に謝りに行きました。\nすると部長は「失敗しない人はいない。大切なのは、次にどうするかだ」と言ってくれました。（1）、わたしは発表の練習を同僚に見てもらうことにしました。人の前で何度も練習する（2）、少しずつ緊張しなくなりました。\n今年の発表はうまくいきました。あのときの失敗がなければ、今のわたしはなかった（3）。";

const bunsho: Question[] = [
  ...shared("文章の文法", 1, BUNSHO_1, [
    [GAP_PROMPT(1), ["また", "しかし", "つまり", "それでは"], "また = selain itu: menambahkan contoh kedua (orang yang mendengarkan musik juga menjaga suara)."],
    [GAP_PROMPT(2), ["だから", "それとも", "ところが", "たとえば"], "Di negaranya kereta ramai, karena itu (だから) ia awalnya canggung dengan suasana sepi."],
    [GAP_PROMPT(3), ["ようになりました", "ことになりました", "ばかりでした", "はずでした"], "Bentuk potensial + ようになる = menjadi bisa (perubahan kemampuan atau kebiasaan)."],
  ]),
  ...shared("文章の文法", 2, BUNSHO_2, [
    [GAP_PROMPT(1), ["ところが", "そのうえ", "だから", "つまり"], "Ia berniat hanya menonton, ternyata (ところが) Sato-san menarik tangannya untuk ikut menari."],
    [GAP_PROMPT(2), ["ばかり", "しか", "ほど", "まで"], "〜てばかりだ = melulu (salah terus). しか butuh bentuk negatif."],
    [GAP_PROMPT(3), ["誘ってみる", "誘われてみる", "誘ってもらう", "誘わせる"], "Penulis sendiri yang akan mengajak teman: 誘ってみる (mencoba mengajak) + つもり."],
  ]),
  ...shared("文章の文法", 3, BUNSHO_3, [
    [GAP_PROMPT(1), ["くださいました", "さしあげました", "いただきました", "まいりました"], "Subjeknya 先輩は (senior berbuat baik kepada penulis): 〜てくださる. いただく butuh pelaku dengan に dan subjek penulis."],
    [GAP_PROMPT(2), ["わけではありません", "ところです", "ばかりです", "ためです"], "〜わけではない = tidak berarti (mencatat membuat ingat semuanya). Kalimat berikutnya dibuka dengan しかし."],
    [GAP_PROMPT(3), ["によって", "にとって", "について", "に対して"], "〜によって = dengan, oleh karena (kebiasaan kecil), cara kerja berubah besar."],
  ]),
  ...shared("文章の文法", 1, BUNSHO_4, [
    [GAP_PROMPT(1), ["それに", "しかし", "それでは", "つまり"], "それに = selain itu: menambah satu kelebihan sepeda lagi (praktis juga untuk belanja). しかし menandai pertentangan, padahal kedua kalimat sama-sama memuji sepeda."],
    [GAP_PROMPT(2), ["ながら", "ても", "たら", "ために"], "見ながら走った = bersepeda sambil melihat peta. 見ても (walaupun melihat) bertentangan dengan 迷わずに着く (tiba tanpa tersesat)."],
  ]),
  ...shared("文章の文法", 2, BUNSHO_5, [
    [GAP_PROMPT(1), ["くれました", "あげました", "もらいました", "いただきました"], "Pelakunya おばあさん dan penerimanya わたし: 〜に…を くれる. もらう / いただく butuh penulis sebagai subjek (おばあさんに もらいました)."],
    [GAP_PROMPT(2), ["ほど", "だけ", "ばかり", "まで"], "N ほど…はない = tidak ada yang se-(menghubungkan orang) seperti salam. だけ dan ばかり tidak membentuk pola perbandingan ini."],
  ]),
  ...shared("文章の文法", 3, BUNSHO_6, [
    [GAP_PROMPT(1), ["そこで", "ところが", "それとも", "たとえば"], "そこで = maka (sebagai tindak lanjut nasihat manajer, ia minta rekan melihat latihannya). ところが menandai hasil yang tak terduga, tidak cocok di sini."],
    [GAP_PROMPT(2), ["うちに", "かわりに", "くせに", "ついでに"], "〜うちに = seiring melakukan sesuatu berulang kali, terjadi perubahan (lama-lama tidak gugup). ついでに = sekalian, tidak menyatakan perubahan bertahap."],
    [GAP_PROMPT(3), ["かもしれません", "ばかりです", "ところです", "ためです"], "Pengandaian (失敗がなければ…なかった) ditutup dengan dugaan かもしれません = mungkin. ところです dan ばかりです menyatakan waktu tindakan, tidak cocok dengan pengandaian."],
  ]),
];

const TANBUN_1A =
  "（会社で、田中さんの机の上にこのメモがある。）\n田中さん\n10時ごろ、ABC商事の森さんから電話がありました。明日の打ち合わせの時間を、2時から4時に変えてほしいそうです。4時だと都合が悪い場合は、今日中に森さんにメールで連絡してください。なお、場所は変わらないそうです。\n12月5日　10:30　山口";
const TANBUN_1B =
  "わたしは毎朝、家から駅まで15分歩いている。以前はバスを使っていたが、運動不足を感じて、歩くことにしたのだ。歩き始めたころは疲れたが、今では体の調子がよく、夜もよく眠れるようになった。雨の日にはバスに乗ることもあるが、できるだけ歩くようにしている。";
const TANBUN_2A =
  "〈市民プールからのお知らせ〉\n7月1日から8月31日まで、営業時間を午後9時まで延長します（ふだんは午後7時まで）。ただし、毎週月曜日は休みです。また、7月20日（日）は水泳大会のため、一般の方は午後1時からご利用いただけます。小学生以下のお子さまは、大人と一緒にご利用ください。";
const TANBUN_2B =
  "「時間がないから料理をしない」と言う人は多い。しかし、料理には必ずしも長い時間がかかるわけではない。週末に野菜を切って冷凍しておけば、平日は10分ほどで夕食が作れる。大切なのは、料理に時間をかけることではなく、少し工夫をすることだと思う。";
const TANBUN_3A =
  "林さん\n来週の日本語スピーチ大会の件で連絡します。発表の原稿は、15日（金）までにメールで送ってください。わたしが読んで、直したほうがいいところに印をつけて、18日（月）にお返しします。それを見て書き直したものを、大会の前日までにもう一度送ってください。大会当日は、原稿を見ながら話してもかまいません。\n日本語クラス　大川";
const TANBUN_3B =
  "子どものころ、わたしは本を読むのが苦手だった。字が多い本を見ると、それだけで嫌になってしまった。そんなわたしを見て、父は毎晩、本を読んで聞かせてくれた。ところが、父はいつも話の途中で「続きは明日」と言って本を閉じてしまう。わたしは続きが気になって仕方がなかった。ある夜、待ちきれずに自分でその本を開いた。それが、わたしが本を好きになったきっかけである。";

const TANBUN_4A =
  "（学校の掲示板に、このお知らせがはってある。）\n留学生のみなさんへ\n11月20日（水）に、日本の家庭料理を作る会を行います。場所は学生会館の2階、時間は午後4時から6時までです。材料費として500円を当日持ってきてください。参加したい人は、11月15日までに、留学生センターの受付で名前を書いてください。エプロンは貸しますので、持ってこなくてもいいです。\n留学生センター";
const TANBUN_4B =
  "わたしの家では、毎週日曜日の夜は、家族みんなで夕食を作ることにしている。父は魚を焼き、母はみそ汁を作り、わたしと妹はサラダを作る。平日はみんな忙しくて、一緒に食事ができない日も多い。だから、日曜日の夕食は、家族で一週間のことを話す大切な時間になっている。";
const TANBUN_5A =
  "〈ごみの出し方が変わります〉\n4月1日から、プラスチックごみを出す日が、毎週火曜日から毎週金曜日に変わります。燃えるごみは、これまでどおり月曜日と木曜日です。ペットボトルは、プラスチックごみとは別の袋に入れて、第2・第4水曜日に出してください。ごみは、収集日の朝8時までに出してください。\nみどり市役所　環境課";
const TANBUN_5B =
  "電車に乗ると、ほとんどの人がスマートフォンを見ている。わたしも以前はそうだった。しかし、ある日スマートフォンを家に忘れて、仕方なく窓の外を見ていたら、季節によって町の様子が少しずつ変わることに気がついた。それからは、電車の中ではときどきスマートフォンをしまって、外を見るようにしている。小さな変化に気がつくのは、意外と楽しいものだ。";
const TANBUN_6A =
  "（会社で、パクさんがこのメールを受け取った。）\nパクさん\nお疲れさまです。来週の木曜日に予定していた新商品の説明会ですが、会場の都合で、金曜日の同じ時間に変更になりました。資料は予定どおり、水曜日の夕方までに用意してください。ただし、説明会の前日に部長が内容を確認したいとのことなので、資料ができたら、印刷する前にデータを部長にも送ってください。参加者への連絡は、わたしのほうでしておきます。\n営業部　中村";
const TANBUN_6B =
  "「早く寝なさい」と言っても、子どもがなかなか寝てくれないと悩む親は多い。しかし、子どもが寝ないのは、親の言うことを聞かないからだとは限らない。寝る直前までテレビやゲームの明るい画面を見ていると、頭が休まらず、眠れなくなるのだという。子どもを寝かせたいなら、言葉で注意するより先に、寝る前の一時間を静かに過ごせるような環境を作ることが大切なのではないだろうか。";

const tanbun: Question[] = [
  ...shared("内容理解（短文）", 1, TANBUN_1A, [
    ["明日の4時に都合が悪い場合、田中さんはどうしなければならないか。", ["今日中に森さんにメールする", "山口さんに電話する", "明日2時にABC商事へ行く", "打ち合わせの場所を変える"], "4時だと都合が悪い場合は、今日中に森さんにメールで連絡 = kirim email ke Mori-san hari ini."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_1B, [
    ["この人について正しいものはどれか。", ["体のために、駅までできるだけ歩くようにしている", "雨の日も必ず駅まで歩いている", "歩き始めてから、夜眠れなくなった", "今も毎朝バスで駅へ行っている"], "Ia berjalan karena kurang olahraga; saat hujan kadang naik bus, jadi 'selalu jalan' salah."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_2A, [
    ["このお知らせの内容と合うものはどれか。", ["8月の火曜日は午後9時まで泳げる", "7月20日は一日中利用できない", "小学生は一人でプールに入れる", "9月も午後9時まで開いている"], "Juli–Agustus buka sampai pukul 9 malam kecuali Senin. 20 Juli bisa dipakai mulai pukul 1 siang."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_2B, [
    ["筆者の考えに合うものはどれか。", ["工夫すれば、短い時間でも料理ができる", "料理には長い時間をかけるべきだ", "忙しい人は料理をしなくてもいい", "平日の朝に野菜を切っておくのがいい"], "大切なのは…少し工夫をすること. Sayur dipotong di akhir pekan (週末), bukan hari kerja."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_3A, [
    ["林さんがしなければならないことはどれか。", ["先生が印をつけた原稿を書き直して、大会の前日までに送る", "15日までに、書き直した原稿を先生に渡す", "18日に先生のところへ原稿を取りに行く", "大会では原稿を見ないで話せるように練習する"], "Urutannya: kirim draf (15), terima koreksi (18), kirim revisi paling lambat sehari sebelum lomba. Boleh melihat naskah saat lomba (かまいません)."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_3B, [
    ["この人が本を好きになったきっかけは何か。", ["話の続きが知りたくて、自分で本を読んだこと", "父に毎晩本を読むように言われたこと", "字の少ない本を父に買ってもらったこと", "父と一緒に図書館へ通ったこと"], "Ayah berhenti di tengah cerita; karena penasaran ia membuka buku sendiri (待ちきれずに自分で開いた)."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_4A, [
    ["参加したい人は、まず何をしなければならないか。", ["15日までに、留学生センターの受付で名前を書く", "15日までに、受付で500円を払う", "20日に、学生会館へエプロンを借りに行く", "20日に、留学生センターに電話する"], "Langkah pertama: menulis nama di resepsionis paling lambat tanggal 15. Uang 500 yen dibawa pada hari acara (当日), bukan saat mendaftar."],
    ["このお知らせの内容と合うものはどれか。", ["エプロンは持っていかなくてもいい", "材料費は申し込みのときに払う", "会は学生会館の1階で行う", "料理は午後6時から始まる"], "エプロンは貸しますので、持ってこなくてもいい. Acara di lantai 2, pukul 4 sampai 6 sore."],
  ]),
  ...shared("内容理解（短文）", 1, TANBUN_4B, [
    ["この人の家の日曜日の夕食について、正しいものはどれか。", ["家族みんなで作って、一緒に食べる", "母が一人で全部作る", "平日と同じように、別々に食べる", "わたしと妹が魚を焼く"], "Setiap Minggu malam semua anggota keluarga memasak bersama; ikan dibakar ayah, bukan penulis dan adiknya."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_5A, [
    ["4月1日から、プラスチックごみはいつ出せばいいか。", ["毎週金曜日の朝8時まで", "毎週火曜日の朝8時まで", "第2・第4水曜日の朝8時まで", "毎週月曜日と木曜日の朝8時まで"], "Sampah plastik pindah dari Selasa ke Jumat. Rabu ke-2 dan ke-4 untuk botol PET, Senin dan Kamis untuk sampah yang bisa dibakar."],
  ]),
  ...shared("内容理解（短文）", 2, TANBUN_5B, [
    ["筆者がときどきスマートフォンをしまうようになったのはなぜか。", ["窓の外の町の変化に気がついて、楽しいと思ったから", "スマートフォンをよく家に忘れるから", "電車の中でスマートフォンを使ってはいけないから", "画面を見ると目が疲れるから"], "Saat ponselnya tertinggal, ia melihat keluar dan menyadari perubahan kota tiap musim; menyadari hal kecil itu ternyata menyenangkan. Lupa ponsel hanya terjadi sekali (ある日)."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6A, [
    ["パクさんがしなければならないことは何か。", ["資料を作って、印刷する前に部長にデータを送る", "参加者に説明会の日にちの変更を知らせる", "金曜日に使える会場を予約する", "説明会の前日に、印刷した資料を部長に渡す"], "Park harus menyiapkan bahan sampai Rabu sore dan mengirim datanya ke manajer sebelum dicetak. Peserta dihubungi oleh Nakamura (わたしのほうでしておきます)."],
    ["説明会について、メールの内容と合うものはどれか。", ["日にちは変わったが、時間は変わらない", "時間は変わったが、日にちは変わらない", "会場が別の場所に変わった", "資料のしめきりも一日遅くなった"], "金曜日の同じ時間に変更: harinya bergeser dari Kamis ke Jumat, jamnya sama. Batas bahan tetap (予定どおり) Rabu sore."],
  ]),
  ...shared("内容理解（短文）", 3, TANBUN_6B, [
    ["筆者の考えに合うものはどれか。", ["子どもを寝かせたいなら、寝る前の過ごし方を変えるのがいい", "子どもが寝ないのは、親の言うことを聞かないからだ", "子どもにはテレビやゲームを全然させないほうがいい", "寝る前には、もっと強く注意したほうがいい"], "Penulis menyarankan menciptakan suasana tenang satu jam sebelum tidur. Ia tidak melarang TV atau game sama sekali, hanya menjelang tidur, dan menyebut sikap tak menurut belum tentu penyebabnya (とは限らない)."],
  ]),
];

const CHUBUN_1 =
  "わたしは今、日本人の大学生二人と一緒に一つの家に住んでいる。いわゆるルームシェアだ。\n一人で部屋を借りるより家賃が安いので、ルームシェアを始めた。しかし、始めてみて一番よかったと思うのは、お金のことではなかった。毎日日本語で話す機会ができたことだ。夕食を一緒に作りながら、教科書にはない言葉をたくさん教えてもらった。\nもちろん、困ることもある。台所やおふろを使う時間が重なったり、掃除のしかたについて意見が合わなかったりする。そこで、わたしたちは月に一度話し合いをして、ルールを決めることにした。今では、大きな問題はほとんどない。";

const CHUBUN_2 =
  "最近、手で字を書く機会が少なくなった。メッセージはスマートフォンで送るし、仕事の書類もパソコンで作る。漢字を読むことはできても、書こうとすると思い出せないという人も多いだろう。\nわたし自身も、手で書くことはほとんどなかった。ところが去年、祖母に誕生日のお祝いをメールで送ろうとしたら、母に「おばあちゃんには手紙を書いたら？」と言われた。下手な字で時間をかけて書いた手紙を、祖母はとても喜んでくれた。今でもその手紙を、机の引き出しに大切にしまっているそうだ。\n便利な道具を使うことが悪いわけではない。しかし、手で書いた字には、書いた人の気持ちが表れる。大切な人に何かを伝えたいときこそ、手で書くことを忘れないようにしたい。";

const CHUBUN_3 =
  "わたしは大学で日本語を教えている。毎年、新しい学生に最初の授業で言うことがある。「この教室では、たくさん間違えてください」ということだ。\n多くの学生は、間違えることを恥ずかしいと思っている。特に、まじめな学生ほど、正しく話せる自信がないときには黙ってしまう。しかし、言葉は使わなければ上手にならない。間違えたところを直してもらって、初めて正しい使い方が身につくのだ。\nもちろん、ただ間違えればいいというわけではない。大切なのは、間違えたあとに、どうして間違えたのかを考えることだ。同じ間違いを何度も繰り返していては、上達しない。\nわたし自身、日本語を勉強していたころ、先生に「間違いは宝物だ」と言われたことがある。そのときはよくわからなかったが、教える側になった今、その意味がよくわかる。";

const CHUBUN_4 =
  "わたしは週に三回、駅の近くのパン屋でアルバイトをしている。日本に来て初めてのアルバイトだ。\n最初の一週間は、とても大変だった。パンの名前がなかなか覚えられなかったし、お客さんの話す日本語が速くて、聞き取れないこともあった。レジでおつりを間違えて、店長に注意されたこともある。\nそこで、わたしは店のパンの写真をスマートフォンで撮って、名前と値段を毎晩覚えることにした。また、お客さんがよく使う言葉をノートに書いて、練習した。一か月たった今では、お客さんと少し話せるようになった。よく来るおばあさんが「日本語が上手になったね」と言ってくれたときは、本当にうれしかった。\nアルバイトは大変だが、教室では学べないことがたくさんある。これからも続けたいと思っている。";

const CHUBUN_5 =
  "最近、わたしの住んでいる町に「道具の図書館」ができた。本ではなく、電気ドリルやテント、大きななべなど、ふだんはあまり使わないけれど、ときどき必要になる道具を借りられる場所だ。\n先月、本棚を作ろうと思って、初めてドリルを借りた。店で買うと一万円以上するが、ここなら一週間三百円で使える。使い方がわからなかったので係の人に聞くと、ていねいに教えてくれた。\n家の中を見回すと、一年に一度しか使わない物が意外と多い。そういう物を一人一人が買って持っているより、みんなで使ったほうが、お金も置く場所も節約できる。物を「持つ」ことより、必要なときに「使える」ことのほうが大切な時代になってきたのかもしれない。";

const CHUBUN_6 =
  "「すみません」という言葉は、とても便利だ。人に謝るときだけでなく、店員を呼ぶときにも、道をあけてもらうときにも使える。さらに、何かをしてもらったとき、「ありがとう」の代わりに「すみません」と言う人も多い。\n留学生の友だちに、「どうして日本人は、お礼を言うときにも謝るのか」と聞かれたことがある。考えてみると、この「すみません」には、相手に手間をかけさせて申し訳ないという気持ちが入っているのだろう。ただ感謝するだけでなく、相手の苦労を思いやる言葉なのだ。\nしかし、わたしは最近、できるだけ「ありがとう」と言うようにしている。以前、重い荷物を持ってくれた人に「すみません」と言ったら、その人が少し困ったような顔をしたからだ。謝られると、相手は「迷惑だったのかな」と感じることもある。相手のことを考えて選んだ言葉が、いつもそのとおりに伝わるとは限らない。気持ちをまっすぐ伝えたいときは、「ありがとう」のほうがいいと思う。";

const chubun: Question[] = [
  ...shared("内容理解（中文）", 1, CHUBUN_1, [
    ["筆者がルームシェアをして一番よかったと思っていることは何か。", ["日本語で話す機会が増えたこと", "家賃が安くなったこと", "料理が上手になったこと", "教科書を安く買えたこと"], "一番よかったのは、お金のことではなかった。毎日日本語で話す機会ができたこと."],
    ["困ることを減らすために、筆者たちは何をしているか。", ["月に一度話し合ってルールを決めている", "台所を使う人を一人に決めた", "掃除を専門の会社に頼んでいる", "別々の家に引っ越すことにした"], "月に一度話し合いをして、ルールを決めることにした."],
  ]),
  ...shared("内容理解（中文）", 2, CHUBUN_2, [
    ["祖母は筆者の手紙をどうしたか。", ["引き出しに大切にしまっている", "母に見せて笑った", "返事をメールで送ってきた", "字が下手だと言った"], "今でもその手紙を、机の引き出しに大切にしまっている."],
    ["筆者が一番言いたいことは何か。", ["大切な気持ちを伝えるときは、手で書くのがいい", "スマートフォンやパソコンを使うのはよくない", "漢字が書けるように毎日練習するべきだ", "手紙はメールより早く届く"], "Kalimat terakhir: 伝えたいときこそ、手で書くことを忘れないようにしたい. Alat praktis tidak dianggap buruk (悪いわけではない)."],
  ]),
  ...shared("内容理解（中文）", 3, CHUBUN_3, [
    ["筆者によると、まじめな学生はどうすることが多いか。", ["自信がないと、何も話さなくなる", "間違えても気にしないで話す", "ほかの学生の間違いを直す", "先生に何度も質問する"], "まじめな学生ほど、正しく話せる自信がないときには黙ってしまう (diam saja)."],
    ["筆者が大切だと考えていることは何か。", ["間違えたあとで、その理由を考えること", "できるだけ間違えないように話すこと", "同じ文を何度も練習すること", "先生の言うことをよく覚えること"], "大切なのは、間違えたあとに、どうして間違えたのかを考えること."],
  ]),
  ...shared("内容理解（中文）", 1, CHUBUN_4, [
    ["筆者はパンの名前を覚えるために何をしたか。", ["パンの写真を撮って、毎晩覚えた", "店長に名前を書いてもらった", "お客さんにパンの名前を聞いた", "毎日パンを買って食べた"], "店のパンの写真をスマートフォンで撮って、名前と値段を毎晩覚える. Buku catatan dipakai untuk kata-kata yang sering diucapkan pelanggan."],
    ["筆者が本当にうれしかったのはどんなときか。", ["お客さんに日本語をほめられたとき", "店長に注意されなかったとき", "アルバイトの時間が増えたとき", "パンの名前を全部覚えたとき"], "Ia sangat senang saat nenek pelanggan berkata 日本語が上手になったね."],
    ["筆者はアルバイトについてどう思っているか。", ["大変だが、教室では学べないことが学べる", "大変なので、早くやめたい", "日本語の勉強には役に立たない", "お金のためだけに続けている"], "Paragraf terakhir: 大変だが、教室では学べないことがたくさんある, dan ia ingin melanjutkannya."],
  ]),
  ...shared("内容理解（中文）", 2, CHUBUN_5, [
    ["筆者によると、「道具の図書館」はどんな場所か。", ["ときどきしか使わない道具を借りられる場所", "古い道具を安く買える場所", "道具の使い方を習うための教室", "本と道具の両方を貸してくれる場所"], "ふだんはあまり使わないけれど、ときどき必要になる道具を借りられる場所. Tempat ini tidak meminjamkan buku (本ではなく)."],
    ["筆者の考えに合うものはどれか。", ["あまり使わない物は、一人一人が買うより、みんなで使ったほうがいい", "道具は自分で持っているほうが安心だ", "道具の図書館はもっと料金を安くするべきだ", "一年に一度しか使わない物は捨てたほうがいい"], "みんなで使ったほうが、お金も置く場所も節約できる. Penulis tidak menyarankan membuang barang."],
  ]),
  ...shared("内容理解（中文）", 3, CHUBUN_6, [
    ["筆者によると、お礼を言うときの「すみません」にはどんな気持ちが入っているか。", ["相手に手間をかけさせて申し訳ないという気持ち", "自分が失敗して恥ずかしいという気持ち", "相手にもう一度手伝ってほしいという気持ち", "相手と話したくないという気持ち"], "相手に手間をかけさせて申し訳ないという気持ち: rasa tidak enak karena merepotkan orang lain."],
    ["荷物を持ってくれた人が困ったような顔をしたのはなぜだと考えられるか。", ["謝られて、手伝ったことが迷惑だったのかと思ったから", "荷物が思ったより重かったから", "筆者の言葉が聞き取れなかったから", "お礼を言われるのが恥ずかしかったから"], "謝られると、相手は「迷惑だったのかな」と感じることもある: orang yang menolong mengira bantuannya merepotkan."],
    ["筆者が一番言いたいことは何か。", ["気持ちをまっすぐ伝えたいときは「ありがとう」と言うほうがいい", "お礼を言うときは必ず「すみません」を使うべきだ", "「すみません」は失礼な言葉なので使わないほうがいい", "留学生にも「すみません」の使い方を教えるべきだ"], "Kalimat terakhir: 気持ちをまっすぐ伝えたいときは、「ありがとう」のほうがいい. Penulis tidak menyebut すみません tidak sopan; ia hanya menjelaskan maknanya."],
  ]),
];

const CHOBUN_1 =
  "わたしの家の近くに、小さなパン屋がある。七十歳を過ぎたおじいさんとおばあさんが、二人で四十年以上続けている店だ。\n毎朝六時に店が開くと、近所の人たちが次々にパンを買いに来る。会社へ行く前の人、散歩の途中のお年寄り、学校へ行く前の子どもたち。おじいさんは客の顔を見ると、名前を呼んで「おはよう」とあいさつをする。わたしも引っ越してきてすぐに名前を覚えてもらった。\n去年の冬、店が一週間閉まっていたことがある。入口に「しばらく休みます」という紙がはってあるだけで、理由は書いていなかった。近所の人たちはみんな心配して、店の前で会うたびに「どうしたんだろう」と話していた。\n八日目の朝、店はまた開いた。おじいさんがひどい風邪をひいて、入院していたのだそうだ。店の前には、朝早くから長い列ができた。おばあさんは「こんなにたくさんの人が待っていてくれたなんて」と言って、目に涙を浮かべていた。\nパンなら、駅前の大きなスーパーでも買える。値段もスーパーのほうが安いかもしれない。それでも、わたしはこれからもこの店に通い続けると思う。わたしが買っているのは、パンだけではないからだ。";

const CHOBUN_2 =
  "わたしは大学に入学するとき、九州から東京に引っ越してきた。東京での生活が始まって、一番困ったのは言葉だった。\nもちろん、わたしも標準語は話せる。テレビで毎日聞いているからだ。しかし、友だちと話していると、つい地元の言葉が出てしまう。ある日、授業のあとで「この本、なおしといて」とクラスメートに頼んだら、不思議そうな顔をされた。わたしの地元では「なおす」は「片付ける」という意味でも使うが、東京では「修理する」という意味でしか使わないのだ。クラスメートは、本がどこか壊れているのかと思ったらしい。\nそれから、わたしは地元の言葉を使わないように気をつけるようになった。しかし、言葉にばかり気をつけていると、話すことが楽しくなくなって、だんだん無口になっていった。\nそんなとき、同じクラスの大阪出身の友だちが、わたしにこう言った。「どうして地元の言葉で話さないの？ぼくは自分の言葉が好きだから、どこでも大阪の言葉で話すよ。わからなかったら、聞いてもらえばいいんだから」。\nその言葉を聞いて、わたしは気持ちが楽になった。方言は通じないこともあるけれど、話す人が生まれ育った場所を伝えてくれるものだ。今では、わたしは方言を無理にかくさずに話している。わからない言葉があれば友だちが聞いてくれるし、そこから会話が広がることも多い。";

const CHOBUN_3 =
  "日本では、まだ食べられるのに捨てられてしまう食べ物が、一年間に五百万トン近くあると言われている。これを「食品ロス」と呼ぶ。その約半分は、店やレストランではなく、家庭から出ているそうだ。\n家庭で食べ物が捨てられる理由として多いのは、「買いすぎて使い切れなかった」「賞味期限が過ぎてしまった」というものだ。ところで、賞味期限とは「おいしく食べられる期限」のことで、その日を過ぎたらすぐに食べられなくなるわけではない。一方、「消費期限」は「安全に食べられる期限」で、こちらは守る必要がある。この二つの違いを知らずに、まだ十分食べられるものを捨ててしまう人も少なくない。\n最近は、食品ロスを減らすための取り組みも増えてきた。例えば、あるスーパーでは、閉店前に、その日のうちに売らなければならない弁当やパンを安くして売っている。また、余った食べ物を集めて、必要としている人たちに届ける活動も広がっている。\nしかし、食品ロスを減らすために一番大切なのは、わたしたち一人一人の行動だろう。買い物の前に冷蔵庫の中を確認する、食べきれる量だけを作る、といった小さなことでも、続ければ大きな変化につながる。「もったいない」という気持ちを、毎日の生活の中で思い出したい。";

const CHOBUN_4 =
  "わたしの祖父は、去年まで東京の会社で働いていた。仕事をやめたあと、祖父は祖母と一緒に、自分が生まれた村に帰ることにした。家族はみんな、「不便な田舎で大丈夫だろうか」と心配した。\n村には大きなスーパーも病院もない。買い物には車で四十分かかる。しかし、祖父は家の前の小さな畑で野菜を作り始め、毎日とても楽しそうだ。電話をすると、いつも「今日はトマトが赤くなった」とか「きゅうりがたくさんとれた」とか、畑の話ばかりする。\n夏休みに、わたしは初めて祖父の村へ遊びに行った。朝早く起きて、祖父と一緒に畑で野菜をとった。とったばかりのトマトをその場で食べてみると、スーパーで買うトマトよりずっと甘くて、驚いた。夜は、家の前に座って星を見た。東京では見たことがないほどたくさんの星が見えた。\n東京に帰る日、祖父は「ここは不便だけど、毎日忙しくて楽しいよ」と笑っていた。家族の心配は必要なかったようだ。便利なことと幸せなことは、同じではないのかもしれない。";

const CHOBUN_5 =
  "わたしは市役所で働いている。この町には外国人の住民が増えていて、窓口にもほとんど毎日、外国人が来る。\n以前、ある外国人の女性が、税金の書類を持って窓口に来た。わたしはいつものように説明したが、女性は困った顔をしているだけだった。英語で説明しようとしたが、女性は英語もあまりわからないようだった。結局、その日は何も手続きができなかった。\nその後、わたしは「やさしい日本語」という考え方を知った。難しい言葉を簡単な言葉に変えたり、一つの文を短くしたりして、外国人にもわかりやすく伝える日本語のことだ。例えば、「記入してください」ではなく「書いてください」と言う。「〜しなければなりません」のような長い言い方より、「〜してください」と短く言う。\n一か月後、あの女性がまた窓口に来た。今度は、やさしい日本語でゆっくり説明してみた。すると、女性はうなずきながら聞いて、自分で書類を書くことができた。帰るとき、女性は「わかりました。ありがとう」と笑顔で言ってくれた。\n外国語が話せなくても、伝え方を工夫すれば、通じることはたくさんある。それに、やさしい日本語は外国人だけでなく、子どもやお年寄りにもわかりやすいはずだ。わたしは今、この考え方を職場のみんなにも広めたいと思っている。";

const CHOBUN_6 =
  "インターネットで買い物をしたり動画を見たりすると、画面に「あなたへのおすすめ」が出てくる。前に見たものや買ったものをもとに、その人が好きそうなものを選んでくれるのだ。とても便利で、わたしもよく利用している。\nしかし、ある日ふと気がついた。最近わたしが読む本は、同じような種類のものばかりになっていたのだ。おすすめに出てくる本を次々に読んでいるうちに、自分で本を選ぶことをしなくなっていた。好きなものに囲まれているのは楽しい。だが、それは自分の知っている世界の中にずっといることでもある。\nそこで、月に一度本屋に行って、ふだんは行かない棚の前に立ってみることにした。料理の本、宇宙の本、古い建物の写真集。最初は、どれも興味がわかないだろうと思っていた。ところが、何となく手に取った鳥の本がおもしろくて、今では散歩のときに鳥を探すのが楽しみになっている。\nおすすめは、わたしたちが好きなものを見つける手伝いをしてくれる。けれども、本当に新しい出会いは、思ってもいなかったところにあることが多い。便利な道具に任せきりにしないで、ときには自分の足で探しに行くことも必要なのではないだろうか。";

const chobun: Question[] = [
  ...shared("内容理解（長文）", 1, CHOBUN_1, [
    ["去年の冬、店が閉まっていたのはなぜか。", ["おじいさんが病気で入院していたから", "パンの材料が手に入らなかったから", "店を新しくしていたから", "二人が旅行に行っていたから"], "おじいさんがひどい風邪をひいて、入院していた."],
    ["店がまた開いた日、どんなことがあったか。", ["朝早くから多くの客が並んだ", "おじいさんが客の名前を忘れていた", "パンの値段が安くなった", "店の前に新しい紙がはられた"], "店の前には、朝早くから長い列ができた (antrean panjang)."],
    ["「わたしが買っているのは、パンだけではない」とあるが、どういう意味か。", ["店の人とのつながりや温かさも感じているということ", "パン以外の物もこの店で買っているということ", "スーパーよりこの店のほうが安いということ", "近所の人の分もパンを買っているということ"], "Penulis tetap datang meski supermarket mungkin lebih murah, karena ada kehangatan: dipanggil namanya dan merasa jadi bagian dari lingkungan."],
  ]),
  ...shared("内容理解（長文）", 2, CHOBUN_2, [
    ["クラスメートが不思議そうな顔をしたのはなぜか。", ["本を修理してほしいと頼まれたと思ったから", "筆者の標準語が聞き取れなかったから", "本を片付けるのがいやだったから", "筆者が九州の出身だと知らなかったから"], "Di Tokyo なおす hanya berarti memperbaiki, jadi ia mengira bukunya rusak (壊れているのかと思った)."],
    ["地元の言葉を使わないように気をつけるようになって、筆者はどうなったか。", ["あまり話さなくなった", "標準語が上手になった", "友だちが増えた", "授業が楽しくなった"], "話すことが楽しくなくなって、だんだん無口になっていった (jadi pendiam)."],
    ["筆者は今、方言についてどう考えているか。", ["通じないことがあっても、自分のことを伝えてくれる大切なものだ", "東京では標準語だけを使うべきだ", "大阪の言葉のほうが九州の言葉よりわかりやすい", "方言はかくしたほうが友だちができる"], "方言は…話す人が生まれ育った場所を伝えてくれるもの; sekarang ia tidak menyembunyikannya lagi."],
  ]),
  ...shared("内容理解（長文）", 3, CHOBUN_3, [
    ["「賞味期限」について、本文の内容と合うものはどれか。", ["過ぎても、すぐに食べられなくなるわけではない", "過ぎたら、すぐに捨てなければならない", "「消費期限」と同じ意味である", "安全に食べられる期限のことである"], "賞味期限 = batas rasa terbaik; lewat sedikit belum tentu tak bisa dimakan. Batas aman adalah 消費期限."],
    ["食品ロスを減らすための取り組みとして、本文で紹介されているものはどれか。", ["閉店前に、その日に売るべき食品を安く売ること", "賞味期限を長くした食品を作ること", "賞味期限が過ぎた食品を無料で配ること", "レストランで料理の量を少なくすること"], "あるスーパーでは、閉店前に…弁当やパンを安くして売っている."],
    ["筆者が一番言いたいことは何か。", ["一人一人が毎日の生活で食べ物を無駄にしないよう気をつけるべきだ", "食品ロスの問題は店やレストランが解決するべきだ", "消費期限が過ぎた物も食べたほうがいい", "余った食べ物を届ける活動にもっと参加するべきだ"], "一番大切なのは、わたしたち一人一人の行動 dan ajakan mengingat rasa もったいない."],
  ]),
  ...shared("内容理解（長文）", 1, CHOBUN_4, [
    ["祖父が村に帰ることになって、家族はどう思ったか。", ["不便な場所で生活できるか心配した", "祖父がうらやましいと思った", "みんなで一緒に村に住みたいと思った", "祖父が仕事をやめることに反対した"], "家族はみんな、「不便な田舎で大丈夫だろうか」と心配した."],
    ["筆者が村で驚いたことは何か。", ["とったばかりのトマトがとても甘かったこと", "村に大きなスーパーがなかったこと", "祖父の畑がとても大きかったこと", "夜になると星が見えなくなったこと"], "…スーパーで買うトマトよりずっと甘くて、驚いた. Ladangnya justru kecil (小さな畑), dan bintang terlihat sangat banyak."],
  ]),
  ...shared("内容理解（長文）", 2, CHOBUN_5, [
    ["女性が初めて窓口に来たとき、どうなったか。", ["説明が伝わらず、手続きができなかった", "英語で説明したら、すぐにわかってもらえた", "女性が自分で書類を書いた", "ほかの職員が英語で手続きをした"], "結局、その日は何も手続きができなかった. Bahasa Inggris pun tidak membantu karena wanita itu kurang paham bahasa Inggris."],
    ["筆者の考えに合うものはどれか。", ["伝え方を工夫すれば、外国語ができなくても伝わることが多い", "市役所の職員はみんな英語を勉強するべきだ", "やさしい日本語は外国人のためだけに使うものだ", "難しい書類はすべてなくしたほうがいい"], "外国語が話せなくても、伝え方を工夫すれば、通じることはたくさんある. やさしい日本語 juga dinilai berguna bagi anak-anak dan lansia, jadi bukan hanya untuk orang asing."],
  ]),
  ...shared("内容理解（長文）", 3, CHOBUN_6, [
    ["「ある日ふと気がついた」とあるが、何に気がついたのか。", ["読む本が同じような種類のものばかりになっていたこと", "おすすめに出てくる本がおもしろくなかったこと", "インターネットで本を買うと高くなること", "本を読む時間が少なくなっていたこと"], "最近わたしが読む本は、同じような種類のものばかりになっていた: karena terus mengikuti rekomendasi, ia berhenti memilih buku sendiri."],
    ["筆者が一番言いたいことは何か。", ["おすすめに頼るだけでなく、ときには自分で新しいものを探したほうがいい", "インターネットのおすすめは使わないほうがいい", "本はインターネットではなく本屋で買うべきだ", "鳥の本は散歩に役立つので読んだほうがいい"], "Penulis tetap memakai rekomendasi dan mengakui manfaatnya, tetapi mengajak sesekali mencari sendiri (任せきりにしないで…自分の足で探しに行く)."],
  ]),
];

const JOHO_1 =
  "さくら市国際センター　日本語教室（4月〜6月）\n①　はじめての日本語　月・水　10:00〜11:30　ひらがなから勉強します　3,000円\n②　会話クラス（初級）　火・木　18:30〜20:00　簡単な会話ができる人　4,000円\n③　漢字クラス（中級）　土　10:00〜12:00　漢字を300字以上知っている人　3,500円\n④　ビジネス日本語　金　13:00〜15:00　仕事で日本語を使う人　5,000円\n※料金は3か月分です。\n※申し込みは3月25日までに、センターの受付でしてください。電話やメールでは受け付けません。";
const JOHO_2 =
  "みどりスポーツクラブ　会員の種類と料金（1か月）\n・レギュラー会員　毎日 9:00〜22:00　8,000円\n・デイ会員　平日 9:00〜17:00　5,000円\n・ナイト会員　平日 17:00〜22:00　6,000円\n・ホリデー会員　土・日・祝日 9:00〜22:00　5,500円\n※入会するときに、入会金2,000円が必要です（学生は無料）。\n※プールを使う場合は、1か月1,000円が加わります。";
const JOHO_3 =
  "〈日帰りバスツアーのご案内〉\nA　富士山と温泉の旅　8月10日（土）　大人9,800円　子ども（小学生）7,000円　昼食付き\nB　ぶどう狩りと動物園　8月11日（日）　大人7,500円　子ども5,000円　昼食なし\nC　夜景と花火大会　8月17日（土）　大人8,500円　子ども6,000円　夕食付き（出発は午後3時）\nD　お寺めぐりと和菓子作り　8月18日（日）　大人6,800円　子ども4,500円　昼食付き\n・小学生未満のお子さまは無料です（座席は大人のひざの上になります）。\n・お申し込みは出発日の5日前までです。それ以降にキャンセルされた場合は、料金の半分をいただきます。";

const JOHO_4 =
  "ひまわり市民センター　10月の教室\n①　ヨガ教室　毎週火曜　10:00〜11:00　1回500円　動きやすい服で来てください\n②　写真教室　第1・第3土曜　14:00〜16:00　1回800円　カメラ（スマートフォンでもかまいません）を持ってきてください\n③　料理教室　第2日曜　11:00〜13:00　1回1,200円　エプロンを持ってきてください\n④　書道教室　毎週木曜　19:00〜20:30　1回600円　道具はセンターで貸します\n※申し込みは、教室の3日前までに、電話でお願いします。\n※どの教室も、市内に住んでいる人か、市内で働いている人が参加できます。";
const JOHO_5 =
  "シネマさくら　料金のご案内\n一般　1,800円\n大学生・専門学生　1,500円（学生証を見せてください）\n高校生以下　1,000円\n60歳以上　1,200円\n・毎月1日（映画の日）は、どなたでも1,100円です。\n・毎週水曜日（レディースデー）は、女性は1,100円です。\n・夜8時以降に始まる回は、一般の方のみ1,300円です。";
const JOHO_6 =
  "〈粗大ごみの出し方〉\n①　収集日の7日前までに、粗大ごみ受付センターに電話かインターネットで申し込んでください。\n②　申し込みのあと、コンビニで「粗大ごみ処理券」を買って、ごみにはってください。\n③　収集日の朝8時までに、決められた場所に出してください。\n料金（1点）\nいす　400円\n自転車　600円\n本棚（高さ1m未満）　600円\n本棚（高さ1m以上）　1,000円\nベッド（1人用）　1,500円\n※テレビ、エアコン、冷蔵庫、洗濯機は粗大ごみとして出せません。買った店に相談してください。";

const joho: Question[] = [
  ...shared("情報検索", 1, JOHO_1, [
    ["アンナさんは会社員で、平日は午後6時まで働いている。簡単な会話はできるので、もっと話す練習がしたい。どのクラスがいいか。", ["②", "①", "③", "④"], "Kelas percakapan ② (Selasa/Kamis 18.30) cocok setelah kerja. ① dan ④ di jam kerja, ③ kelas kanji."],
    ["この日本語教室に申し込みたい人は、どうしなければならないか。", ["3月25日までに、センターの受付で申し込む", "3月25日までに、電話で申し込む", "4月の最初の授業の日に申し込む", "メールで申し込む"], "申し込みは3月25日までに、センターの受付で; telepon dan email tidak diterima."],
  ]),
  ...shared("情報検索", 2, JOHO_2, [
    ["会社員の木村さんは、平日の仕事のあと、夜7時ごろから運動したい。週末は使わない。プールも使いたい。1か月の料金はいくらか（入会金は除く）。", ["7,000円", "6,000円", "9,000円", "8,000円"], "Anggota malam (ナイト) 6.000 yen + kolam 1.000 yen = 7.000 yen."],
    ["大学生のリンさんは、土曜日と日曜日だけ使いたい。プールは使わない。最初の月に払うお金はいくらか。", ["5,500円", "7,500円", "6,500円", "8,000円"], "ホリデー会員 5.500 yen; mahasiswa bebas uang pendaftaran (学生は無料)."],
  ]),
  ...shared("情報検索", 3, JOHO_3, [
    ["山田さんは、夫と小学生の娘と3歳の息子の4人で、日曜日のツアーに参加したい。昼食が付いているツアーがいい。料金は全部でいくらか。", ["18,100円", "22,600円", "20,000円", "13,600円"], "Minggu + makan siang = D: dewasa 6.800 × 2 + anak SD 4.500 + anak 3 tahun gratis = 18.100 yen. B tidak termasuk makan siang."],
    ["8月10日のツアーに申し込んだ人が、8月7日にキャンセルした。どうなるか。", ["料金の半分を払わなければならない", "お金は全部返してもらえる", "料金を全部払わなければならない", "別の日のツアーに無料で変えられる"], "Batas 5 hari sebelum berangkat adalah 5 Agustus; pembatalan 7 Agustus dikenai setengah harga."],
  ]),
  ...shared("情報検索", 1, JOHO_4, [
    ["会社員のサラさんは、月曜日から金曜日まで、夕方6時まで働いている。平日の夜に参加できる教室はどれか。", ["④", "①", "②", "③"], "Hanya kelas kaligrafi ④ yang diadakan hari kerja (Kamis) malam pukul 19.00. ① Selasa pagi, ② dan ③ akhir pekan."],
    ["写真教室に参加する人が持っていかなければならないものは何か。", ["カメラかスマートフォン", "エプロン", "動きやすい服", "書道の道具"], "Kelas foto: カメラ（スマートフォンでもかまいません）. Celemek untuk kelas masak, pakaian olahraga untuk yoga."],
    ["料理教室に参加したい人は、どうすればいいか。", ["教室の3日前までに、電話で申し込む", "当日、センターの受付で申し込む", "前の日までに、メールで申し込む", "申し込まないで、直接センターへ行く"], "申し込みは、教室の3日前までに、電話で. Pendaftaran lewat email atau langsung tidak disebutkan."],
  ]),
  ...shared("情報検索", 2, JOHO_5, [
    ["会社員の田中さん（男性・35歳）は、10日（水）の夜8時半から始まる映画を一人で見る。料金はいくらか。", ["1,300円", "1,100円", "1,800円", "1,500円"], "Tarif umum untuk jadwal mulai pukul 8 malam ke atas = 1.300 yen. Harga 1.100 yen hari Rabu khusus wanita."],
    ["大学生の姉と70歳の祖母が、5日（土）の午後2時からの映画を見る。姉は学生証を家に忘れた。二人で全部でいくらか。", ["3,000円", "2,700円", "2,300円", "3,600円"], "Tanpa kartu mahasiswa, kakak membayar tarif umum 1.800 yen; nenek 1.200 yen (60 tahun ke atas). Total 3.000 yen; 2.700 yen bila tarif mahasiswa dipakai."],
  ]),
  ...shared("情報検索", 3, JOHO_6, [
    ["リーさんは、いすを2つと、高さ1.5mの本棚を1つ捨てたい。処理券は全部でいくら必要か。", ["1,800円", "1,400円", "1,600円", "2,000円"], "Biaya per barang: kursi 400 × 2 = 800, rak setinggi 1 m atau lebih 1.000 yen. Total 1.800 yen; 1.400 yen bila kursi dihitung sekali saja atau rak dihitung 600 yen."],
    ["粗大ごみを出したい人が、最初にしなければならないことは何か。", ["受付センターに申し込む", "コンビニで処理券を買う", "決められた場所にごみを出す", "買った店に相談する"], "Langkah ① adalah mendaftar ke pusat penerimaan; tiket dibeli setelah mendaftar (申し込みのあと)."],
    ["この案内の内容と合うものはどれか。", ["古い冷蔵庫は、粗大ごみとして出すことができない", "処理券は受付センターで買う", "申し込みは収集日の前の日までにすればいい", "ごみは収集日の夜に出す"], "Kulkas, TV, AC dan mesin cuci tidak bisa dibuang sebagai 粗大ごみ (sampah besar). Tiket dibeli di minimarket, daftar paling lambat 7 hari sebelumnya."],
  ]),
];

// ---------- 聴解 ----------

const kadaiRikai: Question[] = [
  kadai(
    1,
    "会社で女の人と男の人が話しています。",
    "男の人はこのあとまず何をしますか。",
    "女：田中さん、明日の会議の資料、もうできた？ 男：はい、できました。今からコピーしようと思っていたところです。女：あ、コピーの前に、課長に一度見てもらってくれる？ 数字が変わったかもしれないって言ってたから。男：わかりました。じゃ、コピーはそのあとにします。女：うん、お願い。会議室の予約はわたしがしておくから。",
    ["課長に資料を見てもらう", "資料をコピーする", "会議室を予約する", "資料の数字を直す"],
    "Sebelum fotokopi, dokumen diperiksa kepala bagian dulu (コピーの前に、課長に見てもらって). Ruang rapat dipesan si wanita.",
  ),
  kadai(
    1,
    "女の人と男の人が電話で話しています。",
    "男の人はこのあとどうしますか。",
    "女：もしもし、今どこ？ 男：駅の北口に着いたところ。女：え、南口って言ったよね。男：ごめん、聞き間違えた。今からそっちに行くよ。女：いいよ、映画館は北口のほうが近いから、わたしがそっちに行く。男：じゃあ、北口のパン屋の前で待ってる。女：わかった。5分で行くね。",
    ["北口のパン屋の前で待つ", "南口へ行く", "先に映画館に入る", "パン屋でパンを買う"],
    "Si wanita yang pindah ke pintu utara; pria menunggu di depan toko roti (パン屋の前で待ってる).",
  ),
  kadai(
    1,
    "家で男の人と女の人が話しています。",
    "男の人は何を買いますか。",
    "男：ちょっとスーパーに行ってくるけど、何か買ってくるものある？ 女：牛乳がなくなりそうだから、お願い。男：卵は？ 女：卵はまだあるから大丈夫。あ、パンもお願いできる？ 男：パンはきのう買ったよ。たなの上にあるでしょう。女：あ、本当だ。じゃ、牛乳だけでいいよ。",
    ["牛乳", "牛乳とパン", "牛乳と卵", "卵とパン"],
    "Telur masih ada, roti sudah dibeli kemarin: hanya susu (牛乳だけでいい).",
  ),
  kadai(
    2,
    "女の人と男の人が引っ越しについて話しています。",
    "男の人はまず何をしますか。",
    "女：来週の引っ越し、準備は進んでる？ 男：うん、だいたいね。段ボールは引っ越し屋さんがくれたし、ガムテープもあるし。女：新しい部屋のカーテンは？ 窓の大きさが違うと、今のは使えないよ。男：あ、それは考えてなかった。じゃあ、窓の大きさを測ってから買いに行くよ。女：電気屋さんには連絡した？ エアコンを付けてもらうんでしょう？ 男：それは先週済ませたよ。",
    ["新しい部屋の窓の大きさを測る", "カーテンを買いに行く", "電気屋さんに連絡する", "段ボールをもらいに行く"],
    "測ってから買いに行く = ukur dulu, baru beli gorden. Toko listrik sudah dihubungi minggu lalu.",
  ),
  kadai(
    2,
    "大学で男の学生と女の先生が話しています。",
    "学生はこのあとまず何をしますか。",
    "男：先生、奨学金の申し込みのことでお聞きしたいんですが。女：ああ、書類はもう書いた？ 男：はい、書きました。あとは先生にサインをいただくだけです。女：サインはするけど、その前に成績の証明書が必要なの。事務室でもらえるから、それを持ってきてくれる？ 男：はい。女：それと、写真を一枚、書類にはってね。男：写真はもうはってあります。",
    ["事務室で成績の証明書をもらう", "先生にサインをもらう", "書類に写真をはる", "申し込みの書類を書く"],
    "Sebelum tanda tangan, perlu surat keterangan nilai dari ruang administrasi. Foto sudah ditempel.",
  ),
  kadai(
    2,
    "市役所で女の人と係の人が話しています。",
    "女の人は今日、まず何をしますか。",
    "女：すみません、住所の変更をしたいんですが。男：引っ越されたんですね。では、この紙に新しいご住所を書いてください。それから、ご本人だとわかるものをお持ちですか。女：在留カードがあります。男：はい、それで大丈夫です。あ、保険証の住所も変更しますので、保険証もお願いします。女：あ、今日は持ってきていないんです。男：そうですか。保険証はまた今度でもいいですよ。今日は住所の変更だけしておきましょう。",
    ["紙に新しい住所を書く", "保険証を取りに帰る", "在留カードを作る", "保険に入る"],
    "Kartu asuransi boleh lain kali (また今度でもいい); hari ini ia menulis alamat baru di formulir.",
  ),
  kadai(
    3,
    "会社で男の人と女の人が話しています。",
    "女の人は何時に会社を出ますか。",
    "男：鈴木さん、午後のABC社との打ち合わせ、3時からだよね。女：はい。ABC社までは電車で30分ぐらいです。男：今日は事故で電車が遅れているらしいよ。さっきニュースで言ってた。女：え、そうですか。じゃあ、タクシーで行きます。タクシーなら20分ぐらいですから。男：でも、この時間は道が込むから、40分は見ておいたほうがいいよ。それに、向こうには10分前に着いていたほうがいいね。女：わかりました。じゃあ、それに間に合うように出ます。",
    ["2時10分", "2時20分", "2時30分", "2時40分"],
    "Tiba 10 menit sebelum pukul 3 = 2.50; taksi diperkirakan 40 menit, jadi berangkat 2.10.",
  ),
  kadai(
    3,
    "会社で男の人と女の人が話しています。",
    "女の人はこのあとまず何をしますか。",
    "男：来週の新入社員の歓迎会だけど、準備を手伝ってもらえる？ 女：はい。何をすればいいですか。男：店の予約はもうしてあるんだ。あとは、みんなに案内のメールを送ることと、記念品を買うこと。女：じゃあ、メールはわたしが送ります。男：あ、メールは課長が送ってくれることになったんだ。課長の名前で送ったほうがいいからって。女：そうですか。じゃあ、記念品を買ってきます。男：うん、お願い。何を買うかは、山田さんと相談して決めてね。女：わかりました。",
    ["山田さんと記念品について相談する", "記念品を買いに行く", "みんなに案内のメールを送る", "店を予約する"],
    "Email dikirim kepala bagian; sebelum membeli kenang-kenangan, ia berunding dulu dengan Yamada-san.",
  ),
  kadai(
    3,
    "女の人と男の人が旅行について話しています。",
    "男の人はまず何をしますか。",
    "女：来月の北海道旅行、ホテルの予約は終わったよ。男：ありがとう。飛行機のチケットは？ 女：それは先週、二人分買っておいた。男：じゃあ、ぼくは何をすればいい？ 女：向こうはまだ寒いみたいだから、厚いコートが要るよ。持ってる？ 男：うん、去年買ったのがある。女：じゃあ、レンタカーの予約をお願いしていい？ 男：あ、ぼく、運転免許の期限が切れてるんだ。先に更新に行かないと。女：え、じゃあ、旅行の前に必ず行ってね。男：うん、今週中に行くよ。予約はそのあとでするね。",
    ["運転免許を更新しに行く", "レンタカーを予約する", "厚いコートを買う", "飛行機のチケットを買う"],
    "SIM-nya kedaluwarsa; perpanjang dulu (先に更新), baru pesan mobil sewaan.",
  ),
  kadai(
    1,
    "図書館で男の学生と係の人が話しています。",
    "男の学生はこのあと何をしますか。",
    "男：すみません、この本を借りたいんですが。女：はい。学生証をお願いします。男：あ、今日は学生証を持ってくるのを忘れてしまいました。女：そうですか。学生証がないと、本は貸し出せないんです。でも、明日まで、このカウンターで取っておくことはできますよ。男：じゃあ、お願いします。明日、学生証を持ってまた来ます。",
    ["明日、学生証を持って図書館に来る", "今すぐ学生証を取りに家へ帰る", "本を棚に戻しに行く", "新しい学生証を作ってもらう"],
    "Buku disimpan di konter sampai besok; ia akan datang lagi besok membawa kartu mahasiswa (明日、学生証を持ってまた来ます).",
  ),
  kadai(
    1,
    "家で女の人と男の人が話しています。",
    "男の人はこのあと何をしますか。",
    "女：ねえ、カレーを作るから、ちょっと手伝ってくれる？ 男：いいよ。何をすればいい？ 女：じゃあ、玉ねぎを切ってくれる？ 男：玉ねぎは目が痛くなるからなあ。じゃがいもじゃだめ？ 女：じゃがいもはもう切っちゃったの。男：そうか。わかった、やるよ。女：ありがとう。わたしはお肉を焼くね。",
    ["玉ねぎを切る", "じゃがいもを切る", "肉を焼く", "ご飯をたく"],
    "Kentang sudah dipotong si wanita, jadi pria akhirnya memotong bawang bombai (わかった、やるよ). Daging dipanggang si wanita.",
  ),
  kadai(
    2,
    "会社で男の人と女の人が話しています。",
    "女の人はこのあとまず何をしますか。",
    "男：佐藤さん、来週の出張だけど、新幹線の切符はもう買った？ 女：いえ、まだです。今日の午後、駅に買いに行こうと思っていました。男：それなら、会社のホームページから予約できるようになったから、そっちでお願い。女：わかりました。ホテルはどうしますか。男：ホテルは向こうの会社が用意してくれるそうだから、いいよ。あ、でも、予約の前に、出張の申請書を部長に出しておいてね。申請が通らないと、予約できないから。女：はい、わかりました。",
    ["部長に出張の申請書を出す", "会社のホームページで新幹線を予約する", "駅へ切符を買いに行く", "ホテルを予約する"],
    "Reservasi baru bisa setelah permohonan dinas disetujui, jadi formulir diserahkan ke manajer dulu (予約の前に). Hotel disiapkan perusahaan mitra.",
  ),
  kadai(
    3,
    "大学で女の学生と男の学生が話しています。",
    "女の学生はこのあとまず何をしますか。",
    "女：ねえ、来週のゼミの発表、資料はもう先生に送った？ 男：うん、きのう送ったよ。そっちは？ 女：まだなの。グラフがあと一つ足りなくて。男：しめきりは明日の朝だよね。女：うん。だから今からグラフを作ろうと思ってるんだけど、使うデータが図書館のパソコンにしか入ってないの。男：図書館、今日は工事で午後から閉まるって書いてあったよ。女：えっ、本当？ じゃあ、すぐ行かなきゃ。データだけ先にコピーして、グラフは家で作ることにする。",
    ["図書館へ行ってデータをコピーする", "家でグラフを作る", "先生に資料を送る", "図書館が閉まる時間を調べる"],
    "Perpustakaan tutup mulai siang, jadi ia segera menyalin datanya dulu; grafik dibuat di rumah sesudahnya.",
  ),
  kadai(
    3,
    "電話で女の人と店の人が話しています。",
    "女の人は何日にソファーを受け取りますか。",
    "女：もしもし、そちらで注文したソファーのことなんですが、いつ届きますか。男：お客様のソファーは、今月の二十日にお届けする予定です。女：二十日ですか。その日は出かける予定があって、家にいないんです。男：では、別の日にしましょうか。配達は火曜日と金曜日だけなんですが、二十日が金曜日ですので、次は二十四日の火曜日になります。女：二十四日ですね。あ、でも、その日は仕事で帰りが遅くなるかもしれないんです。その次はいつですか。男：二十七日の金曜日です。女：じゃあ、その日にお願いします。",
    ["二十七日", "二十日", "二十四日", "三十一日"],
    "Tanggal 20 ia pergi, tanggal 24 mungkin pulang larut; ia memilih jadwal berikutnya, Jumat tanggal 27.",
  ),
];

const pointRikai: Question[] = [
  point(
    1,
    "男の人と女の人が話しています。",
    "女の人はどうして遅れましたか。",
    "男：遅かったね。どうしたの？ 女：ごめん。電車は時間どおりだったんだけど、駅で財布を落としたことに気がついて。男：え、見つかった？ 女：うん、駅員さんが拾ってくれてた。でも、それで30分もかかっちゃった。",
    ["財布を落として、探していたから", "電車が遅れたから", "寝坊したから", "道に迷ったから"],
    "Keretanya tepat waktu; ia terlambat karena dompetnya jatuh di stasiun.",
  ),
  point(
    1,
    "女の人と男の人が話しています。",
    "男の人は週末、何をしましたか。",
    "女：週末、どこか行った？ 男：海に行くつもりだったんだけど、台風が来たからやめたんだ。女：じゃあ、ずっと家にいたの？ 男：うん。たまっていた洗濯をして、あとは部屋の掃除。女：そう。わたしは友だちと買い物に行ったよ。",
    ["家で洗濯や掃除をした", "海へ行った", "友だちと買い物に行った", "台風のニュースを見ていた"],
    "Ke laut batal karena topan; ia mencuci dan bersih-bersih kamar. Belanja dilakukan si wanita.",
  ),
  point(
    1,
    "男の人と女の人が話しています。",
    "女の人はお姉さんから何をもらいましたか。",
    "男：その時計、すてきだね。誕生日にもらったの？ 女：ありがとう。でも、これは自分で買ったの。姉にもらったのはこのかばん。男：へえ、いいね。女：母からは花をもらったんだ。",
    ["かばん", "時計", "花", "服"],
    "姉にもらったのはこのかばん. Jam dibeli sendiri, bunga dari ibu.",
  ),
  point(
    2,
    "女の人と男の人が話しています。",
    "男の人がこの会社を選んだ一番の理由は何ですか。",
    "女：新しい会社、どう？ 男：うん、いいよ。家から少し遠いけど。女：どうしてその会社にしたの？ 給料がいいから？ 男：給料は前の会社とあまり変わらないんだ。それより、海外で働くチャンスがあるっていうのが大きかったね。前から外国で仕事をしてみたかったから。女：そうなんだ。",
    ["海外で働けるかもしれないから", "給料が高いから", "家から近いから", "仕事が楽だから"],
    "Gaji hampir sama dan rumahnya jauh; alasan utamanya peluang bekerja di luar negeri.",
  ),
  point(
    2,
    "男の人と女の人が話しています。",
    "女の人はどうしてアルバイトをやめましたか。",
    "男：あれ、コンビニのアルバイト、やめたの？ 女：うん、先月ね。男：店長と何かあったの？ 女：ううん、店長はいい人だったよ。時給も悪くなかったし。ただ、来年は就職活動があるから、その前に資格の勉強をしておきたくて。男：そうか。えらいね。",
    ["資格の勉強をする時間がほしかったから", "店長と合わなかったから", "時給が安かったから", "就職が決まったから"],
    "Manajer baik dan upah lumayan; ia ingin belajar untuk sertifikat sebelum mencari kerja.",
  ),
  point(
    2,
    "女の人と男の人が話しています。",
    "男の人は一人暮らしで何が一番大変だと言っていますか。",
    "女：一人暮らし、もう慣れた？ 男：うん、だいたいね。料理は好きだから楽しいし、掃除もそんなに嫌いじゃないんだ。女：じゃあ、困ってることはないの？ 男：一番大変なのは、朝起きることかな。もう母が起こしてくれないから、二回も遅刻しちゃったよ。",
    ["朝、自分で起きること", "料理を作ること", "部屋を掃除すること", "洗濯をすること"],
    "一番大変なのは、朝起きること: tidak ada lagi ibu yang membangunkan.",
  ),
  point(
    3,
    "男の人と女の人が話しています。",
    "女の人は新しいスマートフォンの何がよくないと言っていますか。",
    "男：新しいスマートフォン、どう？ 女：うーん。画面が大きくて見やすいし、写真もきれいに撮れるんだけど。男：けど？ 女：重いんだよね。前のより50グラムも重くて、長い時間持っていると手が疲れるの。バッテリーは前より長く持つから、そこはいいんだけど。",
    ["重くて手が疲れること", "画面が小さいこと", "写真がきれいに撮れないこと", "バッテリーがすぐなくなること"],
    "Layar, kamera dan baterai dipuji; kekurangannya berat sehingga tangan pegal.",
  ),
  point(
    3,
    "会社で女の人と男の人が話しています。",
    "男の人が明日の会議に出られない理由は何ですか。",
    "女：課長、明日の会議に出られないって本当ですか。男：うん。最初は大阪の出張と重なっていたんだけど、出張は来週に変わったんだ。女：じゃあ、出られるんじゃないですか。男：それがね、その時間に大事なお客さんが来ることになって。部長に頼まれたから、断れないんだよ。女：そうですか。じゃあ、会議の内容はあとでご報告します。",
    ["大事な客に会わなければならないから", "大阪へ出張するから", "部長と別の会議があるから", "体の調子が悪いから"],
    "Dinas ke Osaka sudah dipindah ke minggu depan; ia harus menemui tamu penting atas permintaan direktur.",
  ),
  point(
    3,
    "男の人と女の人が話しています。",
    "女の人はどうして料理教室に通い始めましたか。",
    "男：最近、料理教室に通ってるんだって？ 結婚するから？ 女：ちがうよ。料理は前から得意だし。男：じゃあ、どうして？ 女：会社の健康診断で、塩分をとりすぎだって言われたの。それで、塩を少なくしてもおいしく作れる方法を習いたくて。男：なるほどね。女：友だちもできて、楽しいよ。",
    ["塩の少ない料理の作り方を習いたかったから", "結婚することになったから", "料理が下手だったから", "友だちを作りたかったから"],
    "Pemeriksaan kesehatan menyebut ia terlalu banyak garam; teman baru hanya bonus.",
  ),
  point(
    1,
    "女の人と男の人が話しています。",
    "男の人はどうして新しい自転車を買いましたか。",
    "女：あれ、自転車、新しくしたの？ 男：うん。前のは、先週だれかに盗まれちゃって。女：えっ、本当？ かぎ、かけてなかったの？ 男：かけてたんだけどね。駅の前に止めておいたら、なくなってたんだ。女：それは大変だったね。",
    ["前の自転車を盗まれたから", "前の自転車が古くなったから", "駅まで遠くなったから", "かぎがこわれたから"],
    "Sepeda lamanya dicuri di depan stasiun walaupun sudah dikunci (盗まれちゃって).",
  ),
  point(
    1,
    "男の人と女の人が話しています。",
    "女の人はどうして今日の食事会に行きませんか。",
    "男：今日の食事会、行くよね？ 女：ごめん、今日はやめておく。男：え、体の調子でも悪いの？ 女：ううん、元気だよ。明日、朝早くから友だちと山に登る約束をしてるの。五時に起きなきゃいけないんだ。男：そうか。じゃあ、また今度ね。",
    ["明日の朝早く出かけるから", "体の調子が悪いから", "お金がないから", "仕事が終わらないから"],
    "Ia sehat (元気だよ), tetapi besok harus bangun pukul lima untuk mendaki gunung bersama teman.",
  ),
  point(
    3,
    "会社で男の人と女の人が話しています。",
    "女の人は新しい計画の何が問題だと言っていますか。",
    "男：山本さん、ぼくが出した新しい計画、読んでくれた？ 女：はい、読みました。アイデアはとてもおもしろいと思います。お客さんにも喜ばれそうですし。男：ありがとう。費用はどうかな。少し高いかなと思ってたんだけど。女：費用は、去年の計画と比べてもそんなに変わらないので、大丈夫だと思います。ただ、準備の期間が二か月しかないのが気になります。この内容だと、少なくとも四か月は必要じゃないでしょうか。男：そうか。それは考えてなかったな。",
    ["準備の時間が足りないこと", "アイデアがおもしろくないこと", "費用が高すぎること", "客に喜ばれないこと"],
    "Ide dan biaya dinilai baik; masalahnya waktu persiapan hanya dua bulan, padahal perlu setidaknya empat bulan.",
  ),
  point(
    3,
    "女の人と男の人が話しています。",
    "男の人がマラソン大会に出ることにした一番の理由は何ですか。",
    "女：来月のマラソン大会に出るんだって？ やせたいから？ 男：いや、体重は別に気にしてないよ。女：じゃあ、健康のため？ 男：それもあるけど、一番は父のことかな。父が若いころ、毎年この大会に出てたんだって。去年、足を悪くして走れなくなったから、代わりにぼくが走って、ゴールの写真を見せたいと思って。女：そうなんだ。すてきだね。",
    ["走れなくなった父の代わりに走りたいから", "やせたいから", "健康のために運動したいから", "父に出るように言われたから"],
    "Kesehatan hanya alasan tambahan (それもあるけど); alasan utamanya berlari menggantikan ayah yang tak bisa lagi berlari.",
  ),
];

const gaiyoRikai: Question[] = [
  gaiyo(
    1,
    "女の人が友だちの留守番電話にメッセージを残しています。",
    "もしもし、さとみです。あしたのお花見のことなんだけど、天気予報によると、あしたは一日中雨らしいの。だから、来週の土曜日に変えない？ 場所と時間は同じで。都合がいいかどうか、今日中に返事をちょうだい。じゃあね。",
    "女の人が一番伝えたいことは何ですか。",
    ["お花見の日を来週に変えたいこと", "お花見の場所を変えたいこと", "あしたは天気がいいこと", "お花見をやめたいこと"],
    "Karena besok hujan, ia mengusulkan pindah ke Sabtu depan; tempat dan jam tetap.",
  ),
  gaiyo(
    1,
    "スーパーで店の人が話しています。",
    "本日はご来店いただき、まことにありがとうございます。ただいまから30分間、野菜と果物のコーナーで、すべての商品を2割引きで販売いたします。りんご、いちご、トマトなど、新鮮な商品をたくさんご用意しております。この機会にぜひご利用ください。",
    "店の人は何について話していますか。",
    ["野菜と果物が安くなること", "店が閉まる時間", "新しい商品の紹介", "果物の選び方"],
    "2割引き = diskon 20% untuk sayur dan buah selama 30 menit.",
  ),
  gaiyo(
    1,
    "男の人と女の人が映画について話しています。",
    "男：きのうの映画、どうだった？ 女：うん、俳優はよかったし、音楽もすてきだったよ。でも、話がちょっと長すぎてね。途中で眠くなっちゃった。男：そうなんだ。女：もう一度見たいとは思わないかな。",
    "女の人は映画についてどう思っていますか。",
    ["あまりおもしろくなかった", "とてもおもしろかった", "音楽がよくなかった", "俳優が下手だった"],
    "Aktor dan musik bagus, tetapi ceritanya terlalu panjang sampai mengantuk dan tak mau menonton lagi.",
  ),
  gaiyo(
    2,
    "ラジオで医者が話しています。",
    "夏になると、熱中症で病院に運ばれる人が増えます。特にお年寄りは、のどがかわいたと感じにくいため、注意が必要です。のどがかわいていなくても、こまめに水を飲むようにしてください。また、部屋の中でも熱中症になることがありますから、エアコンを上手に使いましょう。",
    "医者は何について話していますか。",
    ["熱中症を防ぐ方法", "エアコンの選び方", "お年寄りがかかりやすい病気の種類", "夏の旅行で気をつけること"],
    "Isinya cara mencegah sengatan panas (熱中症): rajin minum dan memakai AC dengan baik.",
  ),
  gaiyo(
    2,
    "大学の授業で先生が話しています。",
    "来週から、グループで発表の準備を始めてもらいます。テーマは自由ですが、自分たちで調べたことを必ず入れてください。インターネットの情報だけではなく、図書館の本や、実際に人に聞いた話なども使うといいでしょう。発表の時間は一つのグループ15分です。",
    "先生は何について話していますか。",
    ["グループ発表の準備のしかた", "図書館の使い方", "インターネットの危険", "試験の日程"],
    "Dosen menjelaskan persiapan presentasi kelompok: tema, sumber dan durasinya.",
  ),
  gaiyo(
    2,
    "会社で女の人と男の人が話しています。",
    "女：新しく入ったアルバイトの林さん、どう？ 男：仕事はていねいなんだけど、ちょっと時間がかかるんだよね。でも、わからないことは自分から聞いてくるし、メモもしっかり取ってる。慣れれば、すぐに速くなると思うよ。",
    "男の人は林さんについてどう思っていますか。",
    ["今は遅いが、これから期待できる", "仕事が速くて、問題がない", "仕事がていねいではない", "質問をしないので、困っている"],
    "Masih lambat tetapi teliti, aktif bertanya dan mencatat: 慣れれば、すぐに速くなる.",
  ),
  gaiyo(
    3,
    "テレビで男の人が話しています。",
    "最近、会社に行かずに家で仕事をする人が増えました。通勤の時間がなくなり、家族と過ごす時間が増えたという人も多いです。一方で、同僚と話す機会が減って、さびしいと感じる人もいます。また、家だと仕事と生活の区別がつきにくく、かえって長く働いてしまうという声もあります。家で働くことには、よい点もあれば、問題点もあるのです。",
    "男の人が一番言いたいことは何ですか。",
    ["家で働くことには、よい面と悪い面がある", "家で働く人をもっと増やすべきだ", "会社で働くほうが楽しい", "家で働くと、働く時間が短くなる"],
    "Kalimat penutup: よい点もあれば、問題点もある. Justru disebut bisa bekerja lebih lama (かえって長く働いてしまう).",
  ),
  gaiyo(
    3,
    "会社の留守番電話に、男の人のメッセージが入っています。",
    "もしもし、さくら電気の木村です。先日ご注文いただいたコピー機の件でお電話いたしました。お届けは明日の午前中の予定でしたが、工場の都合で、商品の到着が一日遅れることになりました。大変申し訳ございません。あさっての午前中にお届けしてもよろしいでしょうか。お手数ですが、お電話をいただけますでしょうか。",
    "男の人が一番伝えたいことは何ですか。",
    ["コピー機を届ける日が一日遅れること", "コピー機が壊れたこと", "注文をキャンセルしてほしいこと", "明日の午前中に届けること"],
    "Pengiriman mundur sehari (一日遅れる), dan ia meminta konfirmasi lewat telepon.",
  ),
  gaiyo(
    3,
    "男の人と女の人が子どもの習い事について話しています。",
    "男：うちの息子、ピアノとサッカーと英語を習ってるんだ。女：へえ、三つも。大変じゃない？ 男：本人がやりたいって言うからね。女：そう。でも、子どもには何もしない時間も必要だと思うな。自由に遊ぶ中で、自分で考える力がつくって言うし。習い事が悪いわけじゃないけど、多すぎるのはどうかな。",
    "女の人は子どもの習い事についてどう思っていますか。",
    ["多すぎると、自由に遊ぶ時間がなくなるのでよくない", "習い事はすべてやめたほうがいい", "子どもがやりたいなら、いくつでもいい", "英語は早く始めたほうがいい"],
    "Les tidak buruk (悪いわけじゃない), tetapi terlalu banyak mengurangi waktu bebas anak.",
  ),
  gaiyo(
    1,
    "駅で駅員が話しています。",
    "本日もご利用いただき、ありがとうございます。ただいま、強い風のため、電車が遅れております。次の電車は、予定より二十分ほど遅れて到着する見込みです。お急ぎのところ、ご迷惑をおかけして申し訳ございません。",
    "駅員は何について話していますか。",
    ["風のために電車が遅れていること", "駅の工事のこと", "切符の買い方", "電車の時刻が新しくなること"],
    "Pengumuman keterlambatan kereta sekitar 20 menit karena angin kencang (強い風のため、電車が遅れております).",
  ),
  gaiyo(
    1,
    "女の人と男の人が新しいレストランについて話しています。",
    "女：駅前に新しくできたイタリア料理の店、行った？ 男：うん、きのう行ったよ。女：どうだった？ 男：店の人は親切だったし、店もきれいだったよ。ただ、料理が出てくるまで四十分も待ったし、量も少なくてね。あの値段なら、もう行かないかな。",
    "男の人はレストランについてどう思っていますか。",
    ["あまりよくない", "とてもいい", "店の人が親切ではない", "値段が安くてうれしい"],
    "Pelayan ramah dan tempatnya bersih, tetapi menunggu lama dan porsinya kecil sehingga ia tak mau datang lagi.",
  ),
  gaiyo(
    2,
    "テレビで女の人が話しています。",
    "みなさんは、朝ご飯を毎日食べていますか。朝ご飯を食べないと、頭がよく働かず、午前中の仕事や勉強に集中できなくなると言われています。時間がない人は、バナナやヨーグルトなど、簡単に食べられるものだけでもかまいません。何か少しでもおなかに入れてから、出かけるようにしましょう。",
    "女の人が一番言いたいことは何ですか。",
    ["少しでもいいから、朝ご飯を食べたほうがいい", "朝ご飯にはバナナが一番いい", "朝ご飯は時間をかけて作るべきだ", "午前中は集中できないので、休んだほうがいい"],
    "Intinya: makan sedikit apa pun sebelum berangkat. Pisang dan yogurt hanya contoh makanan yang praktis.",
  ),
  gaiyo(
    3,
    "ラジオで男の人が話しています。",
    "最近、本を読まない若い人が増えていると言われます。しかし、わたしはそうは思いません。確かに、紙の本を買う人は少なくなりました。でも、スマートフォンで小説を読んだり、インターネットで長い記事を読んだりする若い人はたくさんいます。読む方法が変わっただけで、文章を読むこと自体が嫌いになったわけではないのです。大切なのは、何で読むかではなく、何を読むかではないでしょうか。",
    "男の人が一番言いたいことは何ですか。",
    ["若い人は読む方法が変わっただけで、読むことをやめたわけではない", "若い人はもっと紙の本を買うべきだ", "スマートフォンで本を読むのは目によくない", "最近の若い人は文章を読むのが嫌いだ"],
    "読む方法が変わっただけで…嫌いになったわけではない. Ia membantah anggapan bahwa anak muda tidak membaca lagi.",
  ),
  gaiyo(
    3,
    "男の人と女の人が引っ越し先について話しています。",
    "男：新しい部屋、どっちにするか決めた？ 女：まだ迷ってるの。一つは駅から歩いて三分で、すごく便利なんだけど、部屋が狭くて、窓からとなりのビルしか見えないの。もう一つは駅から十五分かかるけど、広くて明るいし、近くに大きな公園もあるんだよね。男：毎日通勤するなら、駅に近いほうがいいんじゃない？ 女：うん、わたしもそう思ってたんだけど、家で仕事をする日も多いから、長くいる部屋が気持ちいいほうがいいかなって。歩くのもいい運動になるしね。",
    "女の人はどちらの部屋がいいと思っていますか。",
    ["駅から遠いが、広くて明るい部屋", "駅から近いが、狭い部屋", "駅から近くて、広い部屋", "駅から遠くて、暗い部屋"],
    "Ia sering bekerja dari rumah, jadi memilih kamar yang nyaman walau 15 menit dari stasiun; jalan kaki pun dianggap olahraga.",
  ),
];

const hatsuwaHyogen: Question[] = [
  ...hatsuwa(1, [
    ["会社で、先輩に仕事を手伝ってもらいました。何と言いますか。", ["手伝っていただいて、ありがとうございました。", "手伝ってあげて、ありがとうございました。", "手伝ってくださいませんか。"], "Berterima kasih atas bantuan senior: 〜ていただいて、ありがとうございました. «手伝ってくださいませんか。» justru meminta tolong."],
    ["店で、服を着てみたいです。店の人に何と言いますか。", ["これ、着てみてもいいですか。", "これ、着てみませんか。", "これ、着てもらえませんか。"], "Meminta izin mencoba: 〜てみてもいいですか. 着てみませんか menawari orang lain."],
    ["部屋が暑いので、窓を開けたいです。周りの人に何と言いますか。", ["窓を開けてもいいですか。", "窓を開けておきましたか。", "窓が開いていますか。"], "Meminta izin: 〜てもいいですか."],
  ]),
  ...hatsuwa(2, [
    ["会議の資料を忘れてしまいました。となりの人に何と言いますか。", ["すみません、資料を見せてもらえませんか。", "すみません、資料を見てもらえませんか。", "すみません、資料をお見せしましょうか。"], "Ingin ikut melihat: 見せてもらう (diperlihatkan). 見てもらう = minta orang lain memeriksa."],
    ["電話で、相手の声がよく聞こえません。何と言いますか。", ["すみません、お電話が少し遠いようなんですが。", "すみません、もう少し近くに来てください。", "すみません、声を小さくしてください。"], "Ungkapan sopan saat suara di telepon kurang jelas: お電話が遠いようなんですが."],
    ["病気で休んでいた同僚が、久しぶりに会社に来ました。何と言いますか。", ["もう体の調子はいいんですか。", "病気になってよかったですね。", "ゆっくり休んでもいいですか。"], "Menanyakan kesehatan rekan yang baru kembali: もう体の調子はいいんですか."],
  ]),
  ...hatsuwa(3, [
    ["ほかの会社に電話をかけました。山田部長と話したいです。何と言いますか。", ["山田部長はいらっしゃいますか。", "山田部長はおりますか。", "山田部長にいらっしゃいますか。"], "Untuk orang perusahaan lain dipakai sonkeigo いらっしゃる. おる adalah bentuk merendah."],
    ["先生が重そうな荷物を持っています。手伝いたいです。何と言いますか。", ["先生、お持ちしましょうか。", "先生、お持ちになりましょうか。", "先生、持っていただけますか。"], "Menawarkan bantuan dengan kenjougo: お〜しましょうか. お持ちになる dipakai untuk tindakan guru."],
    ["お客さんに、ここで少し待ってほしいです。何と言いますか。", ["こちらで少々お待ちください。", "こちらで少々お待ちしてください。", "こちらで少々待たせてください。"], "Meminta tamu menunggu: お待ちください. お待ちする adalah bentuk merendah untuk diri sendiri."],
  ]),
  ...hatsuwa(1, [
    ["レストランで、注文した料理がなかなか来ません。店の人に何と言いますか。", ["すみません、注文した料理がまだなんですが。", "すみません、注文した料理はもう食べました。", "すみません、料理を注文してもらえませんか。"], "Memberi tahu dengan sopan bahwa pesanan belum datang: 〜がまだなんですが. «注文してもらえませんか» justru meminta pelayan yang memesan."],
    ["授業に遅れて、教室に入ります。先生に何と言いますか。", ["遅れて、すみません。", "お先に失礼します。", "お待ちどおさまでした、どうぞ。"], "Masuk kelas terlambat: 遅れて、すみません. お先に失礼します diucapkan saat pulang lebih dulu."],
  ]),
  ...hatsuwa(3, [
    ["ほかの会社の人が来ました。課長はもうすぐ会議から戻ります。何と言いますか。", ["課長の山田はまもなく戻ってまいりますので、少々お待ちください。", "課長の山田はまもなく戻っていらっしゃいますので、少々お待ちください。", "課長の山田はまもなく戻ってまいりますので、少々お待ちしてください。"], "Kepada tamu dari luar, atasan sendiri dibicarakan dengan bentuk merendah 戻ってまいります (modotte mairimasu) dan namanya tanpa gelar (課長の山田); いらっしゃる meninggikan orang dalam. お待ちして adalah bentuk merendah, salah untuk tindakan tamu."],
    ["先生に作文を読んでもらいたいです。何と言いますか。", ["先生、作文を見ていただけませんか。", "先生、作文を見てさしあげましょうか。", "先生、作文を拝見してもよろしいですか。"], "Meminta guru membaca: 〜ていただけませんか. 拝見する = saya yang melihat (milik guru), jadi arahnya terbalik."],
  ]),
];

const sokujiOto: Question[] = [
  ...sokuji(1, [
    ["これ、どこに置いたらいいですか。", ["あ、その机の上にお願いします。", "はい、置いておきました。", "いいえ、置きません。"], "Ditanya di mana menaruh barang: tunjukkan tempatnya."],
    ["週末、一緒に映画でも見に行かない？", ["いいね。何時ごろにする？", "うん、見に行ったよ。", "映画は見なかったよ。"], "Ajakan dijawab dengan menerima dan menanyakan jamnya."],
    ["すみません、ペンを貸してもらえますか。", ["ええ、どうぞ。", "ええ、貸してもらいます。", "いいえ、借りません。"], "Dimintai pinjam pena: ええ、どうぞ."],
  ]),
  ...sokuji(2, [
    ["田中さん、さっき部長が探していましたよ。", ["そうですか。すぐに行きます。", "いいえ、探していません。", "じゃあ、一緒に探しましょうか。"], "Diberi tahu dicari atasan: segera menemuinya. «じゃあ、一緒に探しましょうか。» salah paham (mengira ada barang hilang)."],
    ["このパソコン、ちょっと使わせてもらってもいい？", ["うん、いいよ。今使ってないから。", "うん、使ってもらったよ。", "ありがとう、助かるよ。"], "使わせてもらう = minta izin memakai; pemilik menjawab boleh. Terima kasih seharusnya diucapkan si peminta."],
    ["あれ、山田さん、髪切った？", ["うん、きのう切ったんだ。", "うん、切ってあげたよ。", "ううん、まだ切れないよ。"], "Ditanya apakah potong rambut: うん、きのう切ったんだ."],
  ]),
  ...sokuji(3, [
    ["せっかく来てくれたのに、何もなくてごめんね。", ["ううん、気にしないで。", "うん、何もないね。", "ありがとう、また来てね。"], "Tuan rumah merendah; tamu menjawab 気にしないで. また来てね adalah ucapan tuan rumah."],
    ["部長、この書類、目を通していただけますか。", ["ああ、そこに置いといて。あとで見ておくよ。", "うん、もう目を通してもらったよ。", "いいえ、どういたしまして。"], "目を通す = membaca sekilas, memeriksa. Atasan menerima dan akan memeriksanya nanti."],
    ["この仕事、明日までに終わらせるのはちょっと無理じゃない？", ["そうですね。部長に相談してみます。", "はい、無理をさせてください。", "ええ、明日は休みです。"], "Setuju bahwa tenggatnya sulit, lalu berencana berkonsultasi dengan atasan."],
  ]),
  ...sokuji(1, [
    ["このクッキー、一ついただいてもいいですか。", ["ええ、どうぞ。たくさんありますから。", "いいえ、いただきません。", "はい、ごちそうさまでした。"], "Dimintai izin mengambil kue: ええ、どうぞ. ごちそうさまでした diucapkan oleh yang selesai makan."],
    ["明日の授業、何時からだっけ？", ["九時からだよ。", "明日は行かなかったよ。", "一時間ぐらいかかるよ。"], "Ditanya jam mulai: 九時から. «一時間ぐらいかかるよ» menjawab lamanya, bukan jam mulai."],
  ]),
  ...sokuji(3, [
    ["会議、三十分延びるみたいだよ。", ["え、じゃあ次の予定に間に合わないかもしれない。", "え、じゃあ早く終わってよかったね。", "うん、三十分前に始まったよ。"], "延びる = diperpanjang, jadi rapat selesai lebih lambat dan jadwal berikutnya terancam. «早く終わってよかった» salah menangkap 延びる sebagai lebih cepat."],
    ["せっかくの休みなのに、雨で残念だったね。", ["うん。でも、家でゆっくりできたからよかったよ。", "うん、雨が降らなくてよかったね。", "ううん、休みの日は仕事だったよ。"], "Lawan bicara bersimpati karena hujan di hari libur; jawabannya mengakui lalu melihat sisi baiknya. «雨が降らなくてよかった» bertentangan dengan 雨で残念."],
  ]),
];

export const jlptN3Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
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
    ...chobun,
    ...joho,
    ...kadaiRikai,
    ...pointRikai,
    ...gaiyoRikai,
    ...hatsuwaHyogen,
    ...sokujiOto,
  ],
  taskGroups: [
    { name: "言語知識（文字・語彙）", tasks: ["漢字読み", "表記", "文脈規定", "言い換え類義", "用法"] },
    {
      name: "言語知識（文法）・読解",
      tasks: ["文法形式の判断", "文の組み立て", "文章の文法", "内容理解（短文）", "内容理解（中文）", "内容理解（長文）", "情報検索"],
    },
    { name: "聴解", tasks: ["課題理解", "ポイント理解", "概要理解", "発話表現", "即時応答"] },
  ],
  taskAlias: {
    文法形式: "文法形式の判断",
    "文の組み立て ★": "文の組み立て",
  },
};
