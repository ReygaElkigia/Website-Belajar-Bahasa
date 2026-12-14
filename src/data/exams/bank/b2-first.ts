import type { Exam, Question } from "../types";
import { mc, place } from "../build";

/**
 * Bank soal Cambridge B2 First: Use of English Part 1–4 masing-masing 15 soal,
 * Reading Part 5–7 dan tiap bagian Listening 9 soal, Writing dan Speaking 6
 * soal per tugas. Bertahap dari Dasar (≈ B1+) ke Menengah (≈ B2) dan Mahir
 * (≈ B2 kuat/C1). Semua soal ditulis tim Tutur meniru jenis tugas resmi,
 * bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

// ---------- Nama tugas resmi ----------

const P1 = "Part 1: Multiple-choice cloze";
const P2 = "Part 2: Open cloze";
const P3 = "Part 3: Word formation";
const P4 = "Part 4: Key word transformations";
const P5 = "Part 5: Multiple choice";
const P6 = "Part 6: Gapped text";
const P7 = "Part 7: Multiple matching";
const W1 = "Part 1: Essay";
const W2 = "Part 2: Article / Email / Review / Report";
const L1 = "Part 1: Short extracts";
const L2 = "Part 2: Sentence completion";
const L3 = "Part 3: Multiple matching";
const L4 = "Part 4: Multiple choice";
const S1 = "Part 1: Interview";
const S2 = "Part 2: Long turn";
const S3 = "Part 3: Collaborative task";
const S4 = "Part 4: Discussion";

// ---------- Pembuat soal ----------

/** Pilihan ganda dengan urutan opsi tetap (huruf A–D, nama orang, Speaker). */
const pick = (task: string, level: Lv, ctx: Ctx, prompt: string, options: string[], answer: number, explain: string): Question => ({
  type: "mc",
  task,
  level,
  ...ctx,
  prompt,
  options: [...options],
  answer,
  explain,
});

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Letak jawaban benar tiap rumpang Part 1 (opsi pertama ditaruh di posisi ini). */
const SPOTS = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 1, 0, 0, 1, 2, 3];
let spot = 0;
const cloze = (level: Lv, text: string, gaps: string[][], explain: string): Question => ({
  type: "gap",
  task: P1,
  level,
  prompt: "Read the text and decide which answer (A, B, C or D) best fits each gap.",
  text,
  gaps: gaps.map((g) => place(g, SPOTS[spot++ % SPOTS.length])),
  explain,
});

const open = (level: Lv, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: P2,
  level,
  prompt: "Think of the word which best fits the gap. Use only ONE word.",
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

const form = (level: Lv, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: P3,
  level,
  prompt: "Use the word given in CAPITALS to form a word that fits the gap.",
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

const KWT =
  "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. Write between two and five words, including the word given. Contractions (e.g. don't) count as two words.";

const kwt = (level: Lv, first: string, key: string, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: P4,
  level,
  prompt: `${KWT}\n\n${first}\nKey word: ${key}`,
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

const ESSAY_CHECK = (n1: string, n2: string) => [
  `Content: membahas kedua poin (${n1}; ${n2}) dan menambah satu ide sendiri yang berbeda.`,
  "Communicative Achievement: gaya esai netral-formal, pendapat jelas sampai kesimpulan.",
  "Organisation: pendahuluan, paragraf isi per gagasan, kesimpulan; penghubung bervariasi (Firstly, On the other hand, In conclusion).",
  "Language: kosakata topik yang tepat dan campuran kalimat sederhana dan kompleks (klausa relatif, pasif, kalimat bersyarat).",
  "Panjang 140 sampai 190 kata.",
];

const essay = (level: Lv, topic: string, question: string, n1: string, n2: string, model?: string): Question => ({
  type: "write",
  task: W1,
  level,
  prompt: `In your English class you have been talking about ${topic}. Now, your English teacher has asked you to write an essay.\n\n${question}\n\nNotes. Write about:\n1. ${n1}\n2. ${n2}\n3. ........ (your own idea)\n\nWrite your essay in 140–190 words.`,
  minWords: 140,
  maxWords: 190,
  minutes: 40,
  checklist: ESSAY_CHECK(n1, n2),
  ...(model ? { model } : {}),
});

const part2 = (level: Lv, kind: string, prompt: string, content: string[], model?: string): Question => ({
  type: "write",
  task: W2,
  level,
  prompt: `${prompt}\n\nWrite your ${kind} in 140–190 words.`,
  minWords: 140,
  maxWords: 190,
  minutes: 40,
  checklist: [
    ...content,
    "Organisation: paragraf jelas dan penghubung bervariasi.",
    "Language: kosakata dan struktur bervariasi dengan sedikit kesalahan.",
    "Panjang 140 sampai 190 kata.",
  ],
  ...(model ? { model } : {}),
});

const interview = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S1,
  level,
  prompt: `Examiner: "${q}"`,
  speakSeconds: 30,
  checklist: [
    "Menjawab langsung, lalu menambah alasan atau contoh (2 sampai 3 kalimat).",
    "Tenses sesuai pertanyaan (present, past, present perfect, would).",
    "Kosakata sesuai topik, bukan kata umum saja (good, nice).",
    "Lancar tanpa jeda panjang dan pelafalan jelas.",
  ],
  ...(model ? { model } : {}),
});

const longTurn = (level: Lv, photo1: string, photo2: string, question: string, model?: string): Question => ({
  type: "speak",
  task: S2,
  level,
  prompt: `Imagine two photographs.\nPhoto 1: ${photo1}\nPhoto 2: ${photo2}\n\nCompare the photographs and say ${question} You have about a minute.`,
  speakSeconds: 60,
  checklist: [
    "Membandingkan kedua situasi (whereas, while, both, in contrast), bukan mendeskripsikan satu per satu.",
    "Menjawab pertanyaan utama dengan alasan, bukan hanya mendeskripsikan.",
    "Memakai ungkapan dugaan (They might be…, It looks as if…, I'd imagine…).",
    "Berbicara sekitar satu menit tanpa jeda panjang.",
  ],
  ...(model ? { model } : {}),
});

const collab = (level: Lv, question: string, ideas: string[], decide: string, model?: string): Question => ({
  type: "speak",
  task: S3,
  level,
  prompt: `Talk about this question with a partner for about two minutes (practise alone by discussing each idea and responding to an imaginary partner).\n\n${question}\n- ${ideas.join("\n- ")}\n\nThen spend a minute deciding: ${decide}`,
  prepSeconds: 15,
  speakSeconds: 120,
  checklist: [
    "Membahas beberapa ide secara mendalam, bukan sekadar mendaftar semuanya.",
    "Interaksi: mengajak dan menanggapi pasangan (What do you think?, That's a good point, but…).",
    "Menyatakan setuju dan tidak setuju dengan sopan (I see what you mean, but…).",
    "Mengarah ke keputusan di akhir (So, shall we go for…?).",
  ],
  ...(model ? { model } : {}),
});

const discuss = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S4,
  level,
  prompt: `Examiner: "${q}"`,
  speakSeconds: 45,
  checklist: [
    "Pendapat jelas di awal jawaban.",
    "Alasan dikembangkan dengan contoh atau akibat.",
    "Mempertimbangkan sisi lain (Having said that, On the other hand).",
    "Kalimat kompleks dan kosakata yang lebih abstrak.",
  ],
  ...(model ? { model } : {}),
});

// ================= READING AND USE OF ENGLISH =================

// ----- Part 1: Multiple-choice cloze -----

const part1: Question[] = [
  cloze(
    1,
    "When I first moved to the city, it [0] me a long time to get used to the noise. Now I hardly [1] it at all.",
    [
      ["took", "spent", "made", "passed"],
      ["notice", "watch", "look", "observe"],
    ],
    "It took me a long time to… adalah pola tetap (spent butuh subjek orang: I spent). Notice = menyadari tanpa sengaja; watch, look, observe berarti memperhatikan dengan sengaja.",
  ),
  cloze(
    1,
    "Our teacher asked us to [0] some research about places for the class trip. In the end, most of us voted for the science museum, which [1] out to be a great choice.",
    [
      ["do", "make", "take", "get"],
      ["turned", "came", "went", "looked"],
    ],
    "Kolokasi: do research (bukan make). Turn out to be = ternyata; came/went/looked out tidak bermakna itu.",
  ),
  cloze(
    1,
    "Could you [0] an eye on my bag while I buy a ticket? I'll be back in a [1] of minutes.",
    [
      ["keep", "hold", "put", "take"],
      ["couple", "pair", "few", "double"],
    ],
    "Keep an eye on = mengawasi. A couple of minutes = beberapa menit; a few tidak diikuti of di sini, a pair dipakai untuk benda berpasangan.",
  ),
  cloze(
    1,
    "My brother is very good [0] fixing things, so whenever something breaks, we ask him. Last week he managed to [1] our old washing machine working again.",
    [
      ["at", "in", "on", "for"],
      ["get", "make", "put", "do"],
    ],
    "Good at + -ing. Get something working = membuatnya berfungsi lagi; make butuh bentuk dasar (make it work), bukan working.",
  ),
  cloze(
    1,
    "The concert was [0] off because of the storm, but the organisers promised that everyone would get their money [1].",
    [
      ["called", "turned", "taken", "held"],
      ["back", "again", "return", "over"],
    ],
    "Call off = membatalkan (turn off = mematikan alat). Get your money back = uang kembali.",
  ),
  cloze(
    2,
    "Many people find it hard to [0] up with the latest technology. As soon as they have learnt how to use one device, a newer model [1] its place.",
    [
      ["keep", "come", "stay", "hold"],
      ["takes", "gets", "makes", "brings"],
    ],
    "Keep up with = mengikuti perkembangan (come up with = menemukan ide). Take its place = menggantikannya.",
  ),
  cloze(
    2,
    "[0] her reputation for being strict, the new manager is very approachable. She always [1] time to listen to her staff's concerns.",
    [
      ["Despite", "Although", "However", "Even"],
      ["makes", "does", "gets", "puts"],
    ],
    "Setelah rumpang ada frasa benda (her reputation), jadi Despite; Although butuh klausa lengkap. Make time = meluangkan waktu.",
  ),
  cloze(
    2,
    "Scientists have [0] out a number of experiments to find out whether the new drug has any side effects. So far, the results have been [1] encouraging.",
    [
      ["carried", "made", "done", "brought"],
      ["highly", "widely", "strongly", "deeply"],
    ],
    "Carry out an experiment = melakukan percobaan. Highly encouraging adalah kolokasi umum; widely berarti tersebar luas.",
  ),
  cloze(
    2,
    "If you're thinking of [0] up a new hobby, photography is a good option. You don't need expensive equipment to start, and you can [1] progress quickly.",
    [
      ["taking", "putting", "setting", "getting"],
      ["make", "do", "have", "take"],
    ],
    "Take up a hobby = mulai menekuni hobi (set up = mendirikan). Make progress adalah kolokasi tetap, bukan do progress.",
  ),
  cloze(
    2,
    "The hotel was within walking [0] of the beach, although the rooms were rather small, [1] the price.",
    [
      ["distance", "length", "range", "reach"],
      ["considering", "regarding", "concerning", "according"],
    ],
    "Within walking distance = cukup dekat untuk berjalan kaki. Considering = mengingat (harganya); regarding dan concerning berarti tentang, according butuh to.",
  ),
  cloze(
    3,
    "The report [0] attention to the growing gap between rich and poor, and argues that the government has [1] a blind eye to the problem for too long.",
    [
      ["draws", "pulls", "takes", "catches"],
      ["turned", "closed", "shut", "kept"],
    ],
    "Draw attention to = menarik perhatian pada. Turn a blind eye to = pura-pura tidak melihat; idiom ini tidak bisa diganti closed atau shut.",
  ),
  cloze(
    3,
    "Although the plan seemed sensible on [0], it soon became clear that it had little [1] of succeeding.",
    [
      ["paper", "page", "print", "record"],
      ["prospect", "outlook", "view", "forecast"],
    ],
    "On paper = secara teori. Little prospect of + -ing = kecil harapan untuk; outlook dan view tidak dipakai dengan of succeeding.",
  ),
  cloze(
    3,
    "Few people would [0] issue with the idea that children should spend time outdoors, yet many schools have cut break times to [1] room for extra lessons.",
    [
      ["take", "make", "have", "raise"],
      ["make", "give", "open", "free"],
    ],
    "Take issue with = tidak setuju dengan. Make room for = memberi tempat untuk; give room tidak dipakai dengan for di sini.",
  ),
  cloze(
    3,
    "The company's sudden decision to close the factory [0] many local residents by surprise, and it has since [1] fierce criticism from unions.",
    [
      ["took", "brought", "held", "got"],
      ["attracted", "pulled", "led", "raised"],
    ],
    "Take somebody by surprise = mengejutkan. Attract criticism = menuai kritik; led butuh to, pulled dan raised tidak berkolokasi dengan criticism seperti ini.",
  ),
  cloze(
    3,
    "Her latest novel has been well [0] by critics, who praise the way it [1] the balance between humour and tragedy.",
    [
      ["received", "admitted", "welcomed", "greeted"],
      ["strikes", "hits", "holds", "beats"],
    ],
    "Well received = disambut baik (welcomed tidak dipakai dengan well). Strike a balance = menemukan keseimbangan yang pas.",
  ),
];

// ----- Part 2: Open cloze -----

const part2Open: Question[] = [
  open(1, "We were really tired, ___ we decided to stay at home and watch a film.", "so", "So menyatakan akibat: lelah, karena itu tinggal di rumah. Because akan membalik hubungan sebab-akibat."),
  open(1, "I'm not used ___ getting up so early. It's still dark outside!", "to", "Be used to + -ing = terbiasa dengan. To di sini preposisi, jadi diikuti getting."),
  open(1, "There isn't ___ milk left. Could you buy some on your way home?", "any", "Kalimat negatif dengan kata benda tak terhitung memakai any (much dan enough juga benar).", ["much", "enough"]),
  open(1, "This is the best pizza I have ___ eaten.", "ever", "Superlatif + present perfect sering memakai ever: the best I have ever eaten."),
  open(1, "My sister is two years older ___ me, but people often think she's younger.", "than", "Perbandingan comparative (older) diikuti than."),
  open(2, "___ you hurry up, we're going to miss the train.", "unless", "Unless = if not: kalau kamu tidak bergegas. Rumpang hanya satu kata, jadi bukan If you don't."),
  open(2, "It was ___ a lovely day that we decided to have a picnic in the park.", "such", "Such a + kata sifat + kata benda + that. So dipakai tanpa kata benda (so lovely that)."),
  open(2, "The museum, ___ was built in 1850, has just been renovated.", "which", "Klausa relatif non-defining untuk benda memakai which (that tidak boleh setelah koma)."),
  open(2, "She apologised ___ arriving late to the meeting.", "for", "Apologise for + -ing = meminta maaf atas."),
  open(2, "No ___ how hard I try, I can't remember her name.", "matter", "No matter how = seberapa pun. Ungkapan tetap untuk konsesi."),
  open(3, "Not ___ did he forget my birthday, but he also forgot our anniversary.", "only", "Not only di awal kalimat diikuti inversi (did he forget) dan dipasangkan dengan but also."),
  open(3, "___ it not been for your help, I would never have finished on time.", "had", "Inversi conditional tipe 3: Had it not been for = If it hadn't been for."),
  open(3, "The new system is far from perfect, but it's a lot better than ___ we had before.", "what", "What = the thing(s) which. Setelah than butuh kata yang berfungsi sebagai objek klausa we had.", ["anything"]),
  open(3, "Try ___ she might, she couldn't get the lid off the jar.", "as", "Try as she might = sekeras apa pun ia mencoba. Struktur konsesi formal dengan inversi.", ["though"]),
  open(3, "There is no point ___ complaining; the decision has already been made.", "in", "There is no point in + -ing = tidak ada gunanya. In boleh dihilangkan, tetapi di sini rumpang harus diisi."),
];

// ----- Part 3: Word formation -----

const part3: Question[] = [
  form(1, "The museum is very popular with ___ from all over the world. (VISIT)", "visitors", "Setelah with dan sebelum from all over the world dibutuhkan kata benda orang, jamak: visitors."),
  form(1, "Thank you for your ___. It was really kind of you to help. (KIND)", "kindness", "Setelah your dibutuhkan kata benda: kind + -ness."),
  form(1, "The film was so ___ that I fell asleep halfway through. (BORE)", "boring", "Sifat film (penyebab rasa bosan) memakai -ing; bored untuk perasaan orang."),
  form(1, "It's ___ to swim in this river because the current is very strong. (DANGER)", "dangerous", "It's + kata sifat + to: danger + -ous."),
  form(1, "She answered all the questions ___ and got full marks. (CORRECT)", "correctly", "Menjelaskan kata kerja answered, jadi kata keterangan: correct + -ly."),
  form(2, "Many customers are ___ with the service and have complained to the manager. (SATISFY)", "dissatisfied", "Makna negatif (mereka mengeluh) dan kata sifat setelah are: dis- + satisfied. Bentuk baku dengan with adalah dissatisfied."),
  form(2, "Scientists have found a strong ___ between diet and mental health. (RELATE)", "relationship", "Setelah a strong dibutuhkan kata benda: relationship (relation juga diterima).", ["relation"]),
  form(2, "The ___ of the new shopping centre has created hundreds of jobs. (OPEN)", "opening", "Setelah The dibutuhkan kata benda: opening = pembukaan."),
  form(2, "Her ___ to work hard is what makes her so successful. (WILLING)", "willingness", "Setelah her dan sebelum to work dibutuhkan kata benda: willing + -ness."),
  form(2, "The instructions were so ___ that nobody knew what to do. (CONFUSE)", "confusing", "Sifat instruksi (penyebab bingung) memakai -ing; confused untuk perasaan orang."),
  form(3, "The ___ of the old factory into luxury flats was controversial. (CONVERT)", "conversion", "Setelah The dan sebelum of dibutuhkan kata benda: convert menjadi conversion."),
  form(3, "His comments were completely ___ to the discussion and only wasted time. (RELEVANT)", "irrelevant", "Membuang waktu = tidak relevan: awalan ir- sebelum r."),
  form(3, "The region's heavy ___ on tourism makes it vulnerable during a crisis. (DEPEND)", "dependence", "Setelah heavy dibutuhkan kata benda: dependence on (dependency juga diterima).", ["dependency"]),
  form(3, "The two witnesses gave ___ accounts of the accident, so the police couldn't decide who was telling the truth. (CONSIST)", "inconsistent", "Polisi tidak bisa memutuskan, jadi keterangannya tidak konsisten: in- + consistent (kata sifat sebelum accounts)."),
  form(3, "Several ___ in the data meant that the results had to be checked again. (ACCURATE)", "inaccuracies", "Several + kata benda jamak, bermakna negatif: in- + accuracy, jamak -ies."),
];

// ----- Part 4: Key word transformations -----

const part4: Question[] = [
  kwt(1, "I started working here two years ago.", "FOR", "I ___ two years.", "have worked here for", "Kejadian yang dimulai di masa lalu dan masih berlangsung: present perfect + for + rentang waktu.", [
    "have been working here for",
    "'ve worked here for",
    "'ve been working here for", "have been here for", "'ve been here for",
  ]),
  kwt(1, "It isn't necessary to bring food.", "NEED", "You ___ food.", "don't need to bring", "Tidak perlu = don't need to + verb. Needn't bring juga benar (3 kata).", [
    "do not need to bring",
    "needn't bring",
    "need not bring",
  ]),
  kwt(1, "This is the first time I have visited Paris.", "NEVER", "I ___ Paris before.", "have never visited", "The first time = belum pernah sebelumnya: have never + past participle.", [
    "have never been to",
    "'ve never visited",
    "'ve never been to",
  ]),
  kwt(1, "The film was so boring that we left early.", "SUCH", "It was ___ that we left early.", "such a boring film", "So + kata sifat diubah menjadi such a + kata sifat + kata benda.", ["such a boring movie"]),
  kwt(1, "'I'll call you tomorrow,' Tom said to me.", "WOULD", "Tom said ___ me the next day.", "that he would call", "Kalimat tidak langsung: will menjadi would, I menjadi he. That boleh dihilangkan.", ["he would call", "that he would phone", "he would phone", "that he would ring", "he would ring"]),
  kwt(2, "People say that the castle is haunted.", "SAID", "The castle ___ haunted.", "is said to be", "Pasif pelaporan: subjek + is said to + verb."),
  kwt(2, "I regret not studying harder at school.", "WISH", "I ___ harder at school.", "wish I had studied", "Penyesalan tentang masa lalu: wish + past perfect.", ["wish I'd studied", "wish that I had studied", "wish that I'd studied"]),
  kwt(2, "We didn't go out because of the rain.", "PREVENTED", "The rain ___ out.", "prevented us from going", "Prevent somebody from + -ing. Subjeknya we, jadi objeknya us.", ["prevented us going"]),
  kwt(2, "It isn't worth going to the museum on Mondays because it's always crowded.", "POINT", "There ___ to the museum on Mondays because it's always crowded.", "is no point going", "It isn't worth + -ing = There is no point (in) + -ing.", [
    "is no point in going",
    "'s no point going",
    "'s no point in going",
  ]),
  kwt(2, "Someone is repairing my car at the moment.", "HAVING", "I ___ at the moment.", "am having my car repaired", "Causative have something done dalam present continuous: am having + objek + past participle.", [
    "'m having my car repaired",
  ]),
  kwt(3, "Without your advice, I would have made a terrible mistake.", "HAD", "If it ___ your advice, I would have made a terrible mistake.", "had not been for", "If it hadn't been for = tanpa (conditional tipe 3). Hadn't dihitung dua kata, jadi total tetap empat kata.", [
    "hadn't been for",
  ]),
  kwt(3, "It was only when I got home that I realised I'd lost my keys.", "UNTIL", "I ___ I got home that I'd lost my keys.", "didn't realise until", "Not … until = baru … ketika. Didn't dihitung dua kata.", [
    "did not realise until",
    "didn't realize until",
    "did not realize until", "didn't know until", "did not know until", "didn't notice until", "did not notice until",
  ]),
  kwt(3, "Kate is very likely to win the competition.", "CHANCE", "There is ___ Kate will win the competition.", "a good chance that", "Very likely = there is a good/strong chance (that). Every chance juga benar.", [
    "a good chance",
    "a strong chance that",
    "a strong chance",
    "every chance that",
    "every chance",
    "a very good chance that",
    "a very good chance",
    "a high chance that",
    "a high chance", "a very strong chance that", "a very strong chance", "a really good chance that", "a really good chance", "a very high chance that", "a very high chance",
  ]),
  kwt(3, "The bad weather caused the cancellation of the match.", "CALLED", "The match ___ because of the bad weather.", "was called off", "Cancel = call off, dalam bentuk pasif karena subjeknya the match.", ["had to be called off", "got called off", "has been called off", "had been called off"]),
  kwt(3, "Mark found it difficult to get used to living in the countryside.", "DIFFICULTY", "Mark ___ used to living in the countryside.", "had difficulty getting", "Find it difficult to = have difficulty (in) + -ing.", [
    "had difficulty in getting",
    "had great difficulty getting",
    "had great difficulty in getting",
    "had some difficulty getting",
    "had some difficulty in getting",
  ]),
];

// ----- Part 5: Multiple choice -----

const sailing = `My summer on the water

When my parents suggested a week-long sailing course, I wasn't exactly thrilled. I had never been on a boat smaller than a ferry, and the idea of spending seven days with strangers did not appeal to me. My best friend, Jas, had already done the course twice, though, and she promised me I would love it. In the end I agreed, mostly to stop my parents asking.

The first morning was a disaster. Our instructor, Neil, explained the parts of the boat so quickly that I forgot most of the names immediately. When it was my turn to steer, I turned the wrong way and we ended up stuck in some reeds. Everyone laughed, including me, and that actually helped. After that, I stopped worrying about looking silly.

By the middle of the week, things had started to make sense. Neil rarely gave us direct answers. Instead, he would ask, 'What do you think the wind is doing?' At first this annoyed me, because I just wanted to be told what to do. Later I realised that he was teaching us to think for ourselves, which is exactly what you need when you are alone on the water.

On the last day, we had a race across the lake. My partner and I came fourth out of six boats, which doesn't sound impressive, but we overtook Jas, and she has never let me forget how surprised she looked. More importantly, I had discovered something I was good at without anyone forcing me. I've already signed up for the advanced course next summer.`;

const clockDoctor = `The clock doctor

When Hannah Price left her job in banking at thirty-four to repair antique clocks, most of her colleagues assumed she was having some kind of crisis. 'They were very polite about it,' she says, 'but I could tell they thought I'd be back within six months.' That was eight years ago, and her small workshop in a converted railway arch now has a waiting list of nearly a year.

Hannah insists the change was less dramatic than it appeared. She had been taking evening classes in clock repair for several years, initially as a way of switching off from the pressure of the office. 'I'd spend all day staring at spreadsheets, and then in the evening I'd be holding something that had been ticking for two hundred years. It put things in perspective.' What finally pushed her to leave was not boredom with banking, she says, but the realisation that she was spending her weekends looking forward to Monday evening's class.

The work itself demands a patience that she freely admits she did not always have. A single repair can take weeks, and a mistake with a tiny spring can undo days of progress. 'In banking, if something went wrong, you fixed it by making a phone call. Here, you can't hurry the metal.' Customers, too, require careful handling. Many of the clocks she repairs have little financial value but enormous sentimental importance, and Hannah has learnt to listen to the story behind each one before she opens it up.

Does she miss anything about her old life? She laughs. 'The salary, occasionally. But I've never once woken up and wished I was going back.'`;

const boredom = `In defence of boredom

Few states of mind have been as thoroughly criticised as boredom. We treat it as a problem to be solved, ideally within seconds, and the smartphone has made the solution so readily available that many of us can no longer recall the last time we were genuinely bored. Yet a growing body of research suggests that in eliminating boredom we may have thrown away something of value.

In one frequently cited study, participants who first completed a deliberately tedious task, copying numbers from a telephone directory, subsequently came up with more inventive uses for a pair of plastic cups than those who had skipped it. The researchers' interpretation was that boredom prompts the mind to wander, and that this wandering is precisely the condition in which unexpected connections are made. It is a tidy explanation, and an appealing one, though I suspect it has been embraced rather more enthusiastically than a handful of small laboratory experiments can justify.

What strikes me as more persuasive is the argument that boredom functions as a signal. Like hunger, it is unpleasant precisely so that we will act on it: it tells us that what we are doing is no longer meeting our needs and that we should look for something more meaningful. The trouble with reaching for a phone at the first flicker of boredom is not that we miss out on some creative breakthrough, but that we silence the signal before it has had a chance to tell us anything. We relieve the discomfort without ever addressing its cause.

None of this means we should seek out tedium for its own sake. But the next time a queue or a delayed train leaves you with nothing to do, it may be worth resisting the urge to fill the gap, if only to hear what your boredom has to say.`;

const part5: Question[] = [
  ...choose(P5, 1, { passage: sailing }, [
    [
      "Why did the writer agree to do the sailing course?",
      ["She wanted her parents to stop mentioning it.", "She was keen to meet new people.", "She had enjoyed sailing before.", "Her friend needed a partner for the race."],
      "Mostly to stop my parents asking. Ia justru tidak suka bertemu orang asing dan belum pernah naik perahu kecil.",
    ],
    [
      "How did getting stuck in the reeds affect the writer?",
      ["It helped her to feel more relaxed.", "It made her want to leave the course.", "It made her angry with the instructor.", "It embarrassed her for the rest of the week."],
      "Semua tertawa, termasuk dia, and that actually helped; setelah itu ia berhenti khawatir terlihat konyol.",
    ],
    [
      "Why did Neil's questions annoy the writer at first?",
      ["She wanted to be given clear instructions.", "She thought he did not know the answers.", "She could not hear him because of the wind.", "She felt he asked her more questions than the others."],
      "I just wanted to be told what to do. Belakangan ia sadar Neil melatih mereka berpikir sendiri.",
    ],
  ]),
  ...choose(P5, 2, { passage: clockDoctor }, [
    [
      "What did Hannah's colleagues think when she left banking?",
      ["Her decision would not last.", "She was making a brave choice.", "She had been treated unfairly.", "Her new business would be a success."],
      "Mereka mengira ia akan kembali dalam enam bulan: keputusannya tidak akan bertahan.",
    ],
    [
      "According to Hannah, what finally made her leave her job?",
      ["realising her evening class mattered more to her than her job", "becoming bored with the work she did in the office", "being offered a place in a clock repair workshop", "finding that her classes were taking up too much time"],
      "Ia menegaskan bukan karena bosan (not boredom with banking), tetapi karena sadar akhir pekannya diisi menanti kelas Senin malam.",
    ],
    [
      "What does Hannah mean by saying 'you can't hurry the metal'?",
      ["Repair work cannot be rushed.", "Old clocks are made of weak materials.", "Customers expect quick results.", "Mistakes are easy to correct."],
      "Kalimat itu dikontraskan dengan perbaikan cepat lewat telepon di bank; satu perbaikan bisa butuh berminggu-minggu.",
    ],
  ]),
  ...choose(P5, 3, { passage: boredom }, [
    [
      "What does the writer suggest about the study involving plastic cups?",
      ["Its conclusions may have been accepted too readily.", "Its methods were seriously flawed.", "It proves that boredom leads to creativity.", "It has been ignored by most researchers."],
      "Embraced rather more enthusiastically than a handful of small experiments can justify: diterima terlalu cepat. Penulis tidak mengkritik metodenya.",
    ],
    [
      "Why does the writer compare boredom to hunger in the third paragraph?",
      ["to show that its unpleasantness has a purpose", "to suggest that both feelings are easy to satisfy", "to argue that boredom is a physical need", "to explain why people eat when they are bored"],
      "Like hunger, it is unpleasant precisely so that we will act on it: rasa tidak nyaman itu punya fungsi sebagai sinyal.",
    ],
    [
      "What is the writer's main concern about using phones to escape boredom?",
      ["People deal with the feeling but not with its cause.", "People gradually become less creative.", "People waste time on unimportant tasks.", "People become bored more easily than before."],
      "We relieve the discomfort without ever addressing its cause. Penulis justru berkata masalahnya bukan kehilangan terobosan kreatif.",
    ],
  ]),
];

// ----- Part 6: Gapped text -----

const garden = `Last year, a group of students at Hillcrest School decided to turn an empty corner of the playground into a vegetable garden. [1] The ground was hard and full of stones, and nobody really knew what they were doing.

Fortunately, a retired farmer who lived nearby heard about the project and offered to help. [2] He also taught them which vegetables grow well in the local climate and which ones need too much attention.

By the summer, the garden was producing beans, tomatoes and lettuce. The school kitchen started using them in lunches, and students who had never eaten salad began asking for more. [3] Now the students are planning to sell their extra vegetables at a stall to raise money for new tools.`;
const gardenOpts = [
  "A. He showed the students how to prepare the soil properly before planting anything.",
  "B. At first, it seemed like an impossible task.",
  "C. It seems that food tastes better when you have grown it yourself.",
  "D. Unfortunately, the garden had to close after only a few weeks.",
];

const climbing = `For years I paid for a gym membership that I hardly used. I would go enthusiastically for the first few weeks of January and then gradually find reasons to stay at home. [1] It was simply that running on a machine while staring at a wall bored me to tears.

A friend eventually persuaded me to try an indoor climbing centre. I expected to hate it. [2] Within an hour, though, my arms were shaking and I hadn't checked the time once. Climbing, I discovered, is as much a puzzle as a workout: each route requires you to work out where to put your hands and feet.

The social side surprised me too. Climbers constantly give each other advice and cheer when someone finally reaches the top of a difficult route. [3] That sense of belonging is what keeps me coming back three times a week.`;
const climbingOpts = [
  "A. Gyms have become much cheaper in recent years.",
  "B. Nobody there seemed to care how good or bad you were.",
  "C. The problem wasn't laziness, or at least not entirely.",
  "D. I'm not particularly strong, and I've always been a little afraid of heights.",
];

const nightTrain = `A decade ago, overnight sleeper trains in Europe looked like a relic of a bygone age. Budget airlines could carry passengers between capitals in a couple of hours for a fraction of the price, and one operator after another quietly withdrew its services. [1] Several new routes have opened in recent years, and some existing ones are regularly sold out weeks in advance.

Environmental concern is the most obvious explanation. A journey by rail typically produces a small fraction of the emissions of the equivalent flight. [2] Many passengers say they are drawn by the experience itself: falling asleep in one country and waking up in another has a romance that no airport departure lounge can match.

Yet the revival remains fragile. Sleeper trains are expensive to run, since each carriage holds far fewer passengers than a daytime train, and the charges for using the tracks vary enormously from one country to the next. [3] Until that changes, the night train may remain a niche product for the committed rather than a genuine alternative for the majority.`;
const nightTrainOpts = [
  "A. Without coordinated support from governments, operators struggle to keep fares competitive.",
  "B. As a result, most travellers now prefer to fly short distances.",
  "C. But this is unlikely to be the whole story.",
  "D. Today, the picture looks very different.",
];

const gapQ = (n: number) => `Which sentence (A–D) best fits gap [${n}]? One sentence is not needed.`;

const part6: Question[] = [
  pick(P6, 1, { passage: garden }, gapQ(1), gardenOpts, 1, "Kalimat sesudahnya (tanah keras, tak ada yang paham) menjelaskan mengapa tugas itu tampak mustahil."),
  pick(P6, 1, { passage: garden }, gapQ(2), gardenOpts, 0, "He merujuk ke petani pensiunan, dan He also taught them di kalimat berikutnya butuh kalimat sebelumnya tentang hal lain yang ia ajarkan."),
  pick(P6, 1, { passage: garden }, gapQ(3), gardenOpts, 2, "Murid yang tak pernah makan salad minta tambah: sayur hasil tanam sendiri terasa lebih enak. Kalimat D bertentangan dengan isi teks."),
  pick(P6, 2, { passage: climbing }, gapQ(1), climbingOpts, 2, "It was simply that… melanjutkan penjelasan masalahnya: bukan (hanya) malas, tetapi bosan."),
  pick(P6, 2, { passage: climbing }, gapQ(2), climbingOpts, 3, "Alasan ia mengira akan membencinya (tidak kuat, takut ketinggian), lalu dibantah oleh Within an hour, though."),
  pick(P6, 2, { passage: climbing }, gapQ(3), climbingOpts, 1, "Melanjutkan suasana saling mendukung, lalu That sense of belonging merangkumnya. Kalimat A tidak berhubungan."),
  pick(P6, 3, { passage: nightTrain }, gapQ(1), nightTrainOpts, 3, "Kontras dari masa lalu (layanan ditutup) ke sekarang (rute baru dibuka). Kalimat B bertentangan dengan kebangkitan kereta malam."),
  pick(P6, 3, { passage: nightTrain }, gapQ(2), nightTrainOpts, 2, "Setelah alasan lingkungan, this is unlikely to be the whole story membuka alasan kedua: pengalaman perjalanan itu sendiri."),
  pick(P6, 3, { passage: nightTrain }, gapQ(3), nightTrainOpts, 0, "Until that changes merujuk pada kurangnya dukungan pemerintah yang terkoordinasi, lanjutan masalah biaya antarnegara."),
];

// ----- Part 7: Multiple matching -----

const jobs = `Part-time jobs

A  Sofia, 16
I work in a café on Saturdays. The pay isn't great, but my boss lets me choose my hours around my exams, which really helps. The best part is chatting with the regular customers.

B  Tom, 17
I deliver newspapers before school. Getting up at six in winter is tough, but I've now saved enough to buy my own laptop, which was the whole point of taking the job.

C  Priya, 17
I help out at a pet shop. I'd always loved animals, and now I'm certain I want to become a vet. I've applied for a course in animal care next year.

D  Max, 16
I teach swimming to young children. I was nervous at first because I'd never taught anyone anything, but seeing a child swim their first length is amazing.`;
const jobsOpts = ["A (Sofia)", "B (Tom)", "C (Priya)", "D (Max)"];

const music = `Learning an instrument as an adult

A  Daniel
I picked up the cello at forty-five. My teacher warned me that adults often give up when progress slows, and she was right; around month six I nearly quit. What saved me was joining a beginners' orchestra. Suddenly I had people relying on me to turn up.

B  Grace
I'd played the piano as a child but stopped at twelve. Coming back to it, I was amazed how much my fingers remembered. The frustrating part is that my standards are higher than my skills, so I'm rarely happy with how I play.

C  Omar
I taught myself the guitar using online videos. It was free and I could go at my own pace, but I developed some bad habits that a teacher later spent months correcting. I'd advise anyone to get proper lessons from the start.

D  Lena
I chose the drums partly to prove my teenage son wrong when he said I was too old. Practising at home was impossible because of the neighbours, so I rent a studio once a week. It's expensive, but it's the highlight of my week.`;
const musicOpts = ["A (Daniel)", "B (Grace)", "C (Omar)", "D (Lena)"];

const writers = `How I work: four writers

A  Ruth Okafor, novelist
I used to believe inspiration had to strike before I could write a word. These days I'm at my desk by seven regardless of my mood, and I've found that ideas tend to arrive once I've started rather than before. The discipline felt artificial at first; now I can't imagine working any other way.

B  James Hollis, travel writer
People assume my job is one long holiday. In reality, I spend far more time checking facts and rewriting than I do exploring. I keep detailed notes while I'm on the road, because memory is surprisingly unreliable. Details I was certain of often turn out to be wrong.

C  Ana Ferreira, poet
For years I refused to share early drafts, convinced that criticism would destroy whatever was fragile in them. A friend eventually persuaded me to join a writing group, and although some sessions were painful, the poems that came out of that period are by far my strongest.

D  Kenji Mori, journalist
Deadlines are often described as the enemy of good writing, but I'd argue the opposite. Without the pressure of having to file a story by six o'clock, I suspect I'd polish every sentence endlessly and never finish anything.`;
const writersOpts = ["A (Ruth Okafor)", "B (James Hollis)", "C (Ana Ferreira)", "D (Kenji Mori)"];

const part7: Question[] = [
  pick(P7, 1, { passage: jobs }, "Which person has a job that fits around their studies?", jobsOpts, 0, "Sofia boleh memilih jam kerja di sekitar jadwal ujian."),
  pick(P7, 1, { passage: jobs }, "Which person took the job in order to buy something specific?", jobsOpts, 1, "Tom menabung untuk laptop, which was the whole point of taking the job."),
  pick(P7, 1, { passage: jobs }, "Which person says the job has made them sure about their future career?", jobsOpts, 2, "Priya kini yakin ingin menjadi dokter hewan. Max hanya menikmati mengajar, tidak menyebut rencana karier."),
  pick(P7, 2, { passage: music }, "Who regrets the way they first learnt their instrument?", musicOpts, 2, "Omar belajar dari video dan punya kebiasaan buruk; ia menyarankan les sejak awal."),
  pick(P7, 2, { passage: music }, "Who mentions a problem with where they could practise?", musicOpts, 3, "Lena tidak bisa berlatih di rumah karena tetangga, jadi menyewa studio."),
  pick(P7, 2, { passage: music }, "Who says that being part of a group helped them keep going?", musicOpts, 0, "Daniel hampir berhenti, lalu bergabung dengan orkestra pemula yang membuatnya punya tanggung jawab."),
  pick(P7, 3, { passage: writers }, "Which writer admits that they were wrong to avoid other people's opinions?", writersOpts, 2, "Ana dulu menolak berbagi draf, lalu puisi terbaiknya lahir dari kelompok menulis."),
  pick(P7, 3, { passage: writers }, "Which writer suggests that time pressure improves their work?", writersOpts, 3, "Kenji berpendapat tenggat justru membantu; tanpanya ia tak akan pernah selesai. Ruth bicara soal rutinitas, bukan tekanan waktu."),
  pick(P7, 3, { passage: writers }, "Which writer says that they cannot always trust their recollection of events?", writersOpts, 1, "James mencatat karena memory is surprisingly unreliable."),
];

// ================= WRITING =================

const writing1: Question[] = [
  essay(
    1,
    "where people live",
    "Is it better to live in a city or in the countryside?",
    "transport",
    "the cost of living",
    "Many people dream of a quiet life in the countryside, while others could never imagine leaving the city. In my opinion, both have advantages, but for young people the city is the better choice.\n\nFirstly, transport is much easier in a city. Buses and trains run frequently, so you can get to school, work or the cinema without needing a car. In the countryside, by contrast, people often depend on their parents or have to wait an hour for a bus.\n\nOn the other hand, the cost of living is usually lower outside the city. Houses are cheaper and bigger, and families can afford to have a garden. This is a real advantage for people with children.\n\nAnother point is entertainment. Cities offer concerts, museums and sports centres, which means there is always something to do at the weekend.\n\nTo sum up, although the countryside is cheaper and more peaceful, I believe the city offers more opportunities, especially for students and young workers. Perhaps the countryside is a better place to live later in life.",
  ),
  essay(1, "sport and young people", "Should all young people do some kind of sport every week?", "health", "making friends"),
  essay(
    2,
    "travel and tourism",
    "Some people say that tourism does more harm than good to the places people visit. Do you agree?",
    "jobs for local people",
    "the environment",
    "Every year millions of tourists visit popular destinations, and many people now question whether this is good for the places they visit. In my view, tourism can be very positive, but only if it is properly managed.\n\nThe most obvious benefit is employment. Hotels, restaurants and tour companies create jobs for local people, and in some regions tourism is the main source of income. Without visitors, many young people would have to move away to find work.\n\nHowever, the environmental cost can be serious. Large numbers of visitors produce rubbish, use huge amounts of water and damage fragile places such as beaches and coral reefs. In some cases, the very attractions that tourists come to see are being destroyed.\n\nA further problem is that tourism can push up prices. When flats are rented to holidaymakers, rents rise and local residents can no longer afford to live in the centre of their own town.\n\nIn conclusion, I do not believe that tourism itself does more harm than good. The real problem is uncontrolled tourism, so governments should limit visitor numbers in the most sensitive areas.",
  ),
  essay(2, "school subjects", "Is it important for all students to study history at school?", "understanding the present", "usefulness for future jobs"),
  essay(
    3,
    "science and society",
    "Should governments spend money on space exploration when there are so many problems on Earth?",
    "scientific progress",
    "the cost",
    "Few areas of public spending provoke as much debate as space exploration. Critics argue that, with poverty and climate change still unresolved, sending rockets into orbit is an extravagance. While I understand this view, I believe it rests on a false choice.\n\nTo begin with, space research has produced remarkable scientific progress. Satellites now underpin weather forecasting, navigation and, crucially, the monitoring of climate change itself. Many everyday inventions, from water filters to medical scanners, also owe something to space programmes.\n\nAdmittedly, major missions are enormously expensive, and it is reasonable to ask whether the money could be better spent. Yet space agencies typically receive a tiny fraction of national budgets, far less than defence. Cancelling their programmes would hardly solve the problems we face on Earth.\n\nMoreover, exploration has an inspirational value that is difficult to measure. Ambitious missions encourage young people to study science and engineering, the very skills needed to tackle global challenges.\n\nIn short, rather than choosing between space and Earth, governments should recognise that investment in one often benefits the other.",
  ),
  essay(3, "shopping habits", "Online shopping has more disadvantages than advantages. Do you agree?", "convenience", "the effect on local shops"),
];

const writing2: Question[] = [
  part2(
    1,
    "article",
    "You see this announcement in an English-language magazine for teenagers.\n\nArticles wanted!\nMY PERFECT WEEKEND\nWhere would you go, who would you be with and what would you do? Why would it be perfect for you?\nThe best articles will be published next month.\n\nWrite your article.",
    [
      "Judul menarik dan pembuka yang menyapa pembaca (Have you ever…?).",
      "Menjawab semua pertanyaan: ke mana, dengan siapa, melakukan apa, dan mengapa sempurna.",
      "Nada santai dan hidup; boleh memakai would untuk situasi khayalan.",
    ],
  ),
  part2(
    1,
    "email",
    "You have received this email from your English-speaking friend Sam.\n\nI'm planning to visit your country next year and I'd love to spend a few days in your town. When's the best time of year to come? What should I see there? And is there any food I really must try?\nThanks, Sam\n\nWrite your email.",
    [
      "Salam pembuka dan penutup yang santai (Hi Sam, Best wishes).",
      "Menjawab ketiga pertanyaan: waktu terbaik, tempat yang dikunjungi, makanan.",
      "Nada akrab: contractions, kalimat seru, tawaran membantu.",
    ],
    "Hi Sam,\n\nGreat to hear from you! I'm so excited that you're thinking of coming here.\n\nThe best time to visit is between June and September. That's the dry season, so it hardly ever rains, although it can get very hot in the afternoon. I'd suggest doing most of your sightseeing in the morning.\n\nThere's plenty to see in my town. You definitely have to visit the old market in the centre, where you can buy almost anything, from batik shirts to fresh fruit. If you like nature, we could also take a day trip to the waterfall outside town. It's about an hour away and it's beautiful.\n\nAs for food, you must try the fried rice from the stall near my house. It's the best in town, honestly! You should also try martabak, a kind of thick pancake that people buy from street sellers in the evening.\n\nLet me know when you've booked your flights and I'll plan everything. I can't wait to show you around!\n\nBest wishes,\nRani",
  ),
  part2(
    2,
    "review",
    "You see this announcement on an English-language website.\n\nReviews wanted: a place to eat\nTell us about a café or restaurant you know. Describe the food and the atmosphere, and say whether it is a good place for a group of young people to go.\n\nWrite your review.",
    [
      "Judul dan pembuka yang menarik pembaca.",
      "Menggambarkan makanan dan suasana dengan kosakata deskriptif, plus satu kekurangan.",
      "Menjawab apakah cocok untuk kelompok anak muda, dengan rekomendasi jelas di akhir.",
    ],
    "A Hidden Gem for Hungry Students\n\nIf you're looking for somewhere to eat with friends that won't empty your wallet, Kopi Kita, a small café near the university, is well worth a visit.\n\nThe first thing you notice is the atmosphere. The walls are covered in old photographs of the city, the music is never too loud, and the staff are friendly without being pushy. It's the kind of place where nobody minds if you stay for hours over one drink.\n\nThe menu isn't huge, but everything I've tried has been delicious. Their chicken noodles are generous and full of flavour, and the iced coffee is the best I've had anywhere. My only complaint is that the desserts are rather expensive compared to everything else.\n\nSo is it good for groups? Definitely, as long as you book ahead at weekends. There are a few large tables at the back, and they're happy to split the bill, which saves a lot of arguments!\n\nOverall, I'd give Kopi Kita four stars out of five. Go for the noodles, and stay for the atmosphere.",
  ),
  part2(
    2,
    "report",
    "Your college director wants to improve the facilities for students and has asked you to write a report. In your report you should describe the facilities that students use most, explain what problems there are, and recommend one improvement that would make the biggest difference.\n\nWrite your report.",
    [
      "Judul dan subjudul (Introduction, Current facilities, Problems, Recommendation).",
      "Gaya formal dan objektif, tanpa contractions.",
      "Rekomendasi jelas dengan alasan (I would recommend…, This would mean that…).",
    ],
  ),
  part2(
    3,
    "article",
    "You see this notice in an international magazine.\n\nIS TECHNOLOGY MAKING US LAZY?\nWe all rely on apps and devices to remember things, find our way and even choose what to watch. Is this making life easier, or are we losing important skills? Write an article giving your opinion. We will publish the most interesting ones.\n\nWrite your article.",
    [
      "Judul yang memancing rasa ingin tahu dan pembuka yang menarik (pertanyaan retoris atau anekdot).",
      "Pendapat jelas dengan contoh konkret, dan mengakui sisi lain.",
      "Gaya artikel: menyapa pembaca, variasi kalimat, penutup yang berkesan.",
    ],
  ),
  part2(
    3,
    "report",
    "You work part-time at the tourist information office in your town. The town council wants to attract more young visitors and has asked you to write a report. Describe what the town currently offers young people, explain why it may not be attracting them, and recommend what should be done.\n\nWrite your report.",
    [
      "Struktur laporan dengan subjudul dan tujuan di pendahuluan.",
      "Menilai keadaan sekarang secara objektif dan menjelaskan penyebabnya.",
      "Rekomendasi spesifik dan realistis dengan bahasa formal (I would suggest…, If these measures were introduced…).",
    ],
    "Introduction\nThe aim of this report is to assess how well our town currently caters for young visitors and to recommend ways of attracting more of them.\n\nCurrent situation\nAlthough the town has a beautiful historic centre, most of its attractions are aimed at older tourists. The museums close at four, there are few affordable places to stay, and visitors under twenty-five frequently complain on review sites that there is nothing to do in the evening.\n\nRecommendations\nFirstly, the council should encourage the opening of a hostel or budget guesthouse. Young travellers typically have limited budgets, and the lack of cheap accommodation is likely to be discouraging them before they even arrive.\n\nSecondly, I would suggest organising regular evening events, such as outdoor film screenings or live music in the main square during the summer months. These would cost relatively little and could easily be promoted through social media.\n\nConclusion\nIf these measures were introduced, I am confident that the town would become far more attractive to young people, which would in turn benefit local businesses throughout the year.",
  ),
];

// ================= LISTENING =================

// ----- Part 1: Short extracts -----

const listen1: Question[] = [
  ...choose(L1, 1, { audio: "Woman: So, did you enjoy the film last night? Man: Well, the actors were great, and the music was lovely. But honestly, it went on far too long. I kept checking my watch towards the end. Woman: Oh, I thought it was the perfect length." }, [
    ["You hear two friends talking about a film. What did the man dislike about it?", ["its length", "the acting", "the music"], "Ia memuji aktor dan musik, tetapi it went on far too long."],
  ]),
  ...choose(L1, 1, { audio: "Hi Mum, it's me. Just to let you know, the school trip's running late because the coach broke down on the motorway. We're all fine, and they've sent another coach, so we should be back at school around seven instead of five. Could you pick me up then? Don't bother bringing anything to eat, we've had sandwiches." }, [
    ["You hear a girl leaving a message for her mother. Why is she calling?", ["to ask her mother to collect her later than planned", "to say that she has missed the coach", "to ask her mother to bring some food"], "Bus rusak sehingga mereka tiba pukul tujuh, dan ia minta dijemput saat itu. Makanan justru tidak perlu dibawa."],
  ]),
  ...choose(L1, 1, { audio: "Man: Have you been to the new sports centre yet? Woman: Yes, I went on Saturday. The pool's fantastic, but the changing rooms were really crowded. Man: I heard it's quite expensive. Woman: Actually, it's cheaper than the old one if you're a student." }, [
    ["You hear two friends talking about a new sports centre. What does the woman complain about?", ["the changing rooms", "the price", "the swimming pool"], "Kolam renangnya fantastic; keluhannya ruang ganti yang penuh. Harga justru lebih murah untuk pelajar."],
  ]),
  ...choose(L1, 2, { audio: "I signed up for the photography course thinking it would be mainly about cameras and settings, and there was some of that. But what I really got out of it was learning to notice things. Our tutor would send us out with no camera at all and ask us to describe a street in detail. It sounds strange, but it's changed the way I look at everything." }, [
    ["You hear a woman talking about a photography course. What did she find most valuable about it?", ["It made her more observant.", "It taught her technical camera skills.", "It gave her the chance to explore new places."], "What I really got out of it was learning to notice things. Teknik kamera ada, tetapi bukan yang paling berharga."],
  ]),
  ...choose(L1, 2, { audio: "Man: How's the new flat? Woman: I love the area. There are loads of cafés and the park's just round the corner. The flat itself is tiny, though. Man: Is the rent OK? Woman: That's the thing. It's actually more than I was paying before, but I'd rather pay extra than spend an hour on the bus every day." }, [
    ["You hear a woman talking about her new flat. Why did she choose it?", ["She wanted to spend less time travelling.", "It was cheaper than her old flat.", "It was bigger than she had expected."], "Sewanya lebih mahal dan flatnya kecil; ia memilihnya agar tidak satu jam di bus setiap hari."],
  ]),
  ...choose(L1, 2, { audio: "Right, everyone. I know you're disappointed with the result, and yes, the referee made a couple of strange decisions. But that's not why we lost. We stopped talking to each other in the second half. Nobody was calling for the ball, nobody was warning their teammates. That's what we're working on this week." }, [
    ["You hear a football coach talking to his team. What does he say caused the defeat?", ["poor communication between players", "bad decisions by the referee", "a lack of fitness"], "Keputusan wasit disebut, lalu dibantah (that's not why we lost). Masalahnya pemain berhenti saling bicara."],
  ]),
  ...choose(L1, 3, { audio: "When we started, we assumed the bees were struggling because of pesticides, and they do play a part. But when we compared colonies across the region, the strongest pattern was with the variety of flowers available. Colonies near farmland planted with just one crop were consistently weaker, even where pesticide use was low." }, [
    ["You hear a scientist talking about her research on bees. What did the research mainly show?", ["Bees need a wide range of flowers.", "Pesticides are the main threat to bees.", "Farmland is always harmful to bees."], "Pola terkuat adalah keragaman bunga; koloni dekat ladang satu jenis tanaman lemah walau pestisida rendah."],
  ]),
  ...choose(L1, 3, { audio: "Woman: How do you think the presentation went? Man: The content was solid, I think. Nobody could fault the figures. Woman: I agree. Though I wonder if we tried to cover too much. People's eyes were glazing over by the last few slides. Man: Hmm, I'd assumed that was because it was late in the day. Woman: Partly, maybe. But next time I'd rather go into less detail and leave more time for questions." }, [
    ["You hear two colleagues talking about a presentation. What does the woman think they should change?", ["include less information", "check their figures more carefully", "give the presentation earlier in the day"], "Go into less detail. Angka sudah bagus, dan soal waktu adalah dugaan si pria yang hanya ia setujui sebagian."],
  ]),
  ...choose(L1, 3, { audio: "People keep asking whether the main character is based on my father. The honest answer is that I set out to write about him, but the character refused to cooperate. Every time I tried to make him behave the way my father would, the story felt false. In the end, I let him become someone else entirely, and that's when the book started to work." }, [
    ["You hear an author talking about his latest novel. What does he say about the main character?", ["He developed differently from the original plan.", "He is closely based on the author's father.", "He was inspired by a reader's suggestion."], "Awalnya ingin menulis tentang ayahnya, tetapi tokoh itu akhirnya menjadi orang lain sepenuhnya."],
  ]),
];

// ----- Part 2: Sentence completion -----

const rescue =
  "Hi everyone. I'm going to tell you about my volunteering at the Greenhill Animal Rescue Centre. I started going there last spring, every Saturday morning. Most people think we only look after cats and dogs, but actually the animals I spend most time with are rabbits. My main job is cleaning their cages, which isn't very exciting, but I also help to feed them. The centre depends on donations, and last month we organised a cake sale, which raised over three hundred pounds. If you'd like to volunteer, you need to be at least fourteen, and you'll have to do a short training session first.";

const lighting =
  "I've been a lighting designer in theatres for about twelve years. People often imagine I spend my time climbing ladders, but most of my work actually happens on a computer, long before the actors arrive. I originally trained as an electrician, and I only got into theatre because a friend needed help with a school play. The hardest part of the job isn't the technology, it's the timing. During rehearsals, I might change the lighting for a single scene twenty times. What I love most is when the audience doesn't notice the lighting at all, because that means it's doing its job. For anyone interested, I'd recommend starting with amateur theatre groups, as they're always looking for volunteers.";

const seagrass =
  "Our project began five years ago in a bay where almost all the seagrass had disappeared. Seagrass doesn't get much attention, but it's an extraordinary habitat. It shelters young fish, and it locks carbon into the seabed even faster than tropical forests do. The main cause of the loss in our bay was boat anchors, which tear up the plants every time they're dropped, so the first thing we did was install special moorings that float above the seabed. Then came the planting. We initially tried moving adult plants from healthy meadows, but survival rates were disappointing. What has worked far better is collecting seeds, which local volunteers do by hand each summer, and planting them in small bags that slowly break down. And the bay is now home to a species of seahorse that hadn't been recorded there for decades.";

const SC = "Complete the sentence with a word or short phrase (one to three words) that you hear.";
const fill = (level: Lv, audio: string, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: L2,
  level,
  audio,
  prompt: SC,
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

const listen2: Question[] = [
  fill(1, rescue, "The speaker volunteers at the centre every ___ morning.", "Saturday", "Every Saturday morning. Last spring adalah kapan ia mulai, bukan jadwalnya."),
  fill(1, rescue, "The animals she spends most time with are ___.", "rabbits", "Orang mengira kucing dan anjing, tetapi ia paling banyak bersama kelinci.", ["rabbit"]),
  fill(1, rescue, "Last month the centre held a ___ to raise money.", "cake sale", "We organised a cake sale, which raised over three hundred pounds."),
  fill(2, lighting, "Most of his work is done on a ___ before the actors arrive.", "computer", "Orang mengira ia memanjat tangga, tetapi most of my work actually happens on a computer."),
  fill(2, lighting, "Before working in theatre, he trained as an ___.", "electrician", "I originally trained as an electrician."),
  fill(2, lighting, "He says the most difficult part of his job is the ___.", "timing", "The hardest part isn't the technology, it's the timing. Technology adalah pengecoh."),
  fill(3, seagrass, "The main cause of seagrass loss in the bay was boat ___.", "anchors", "Jangkar kapal merobek tanaman setiap kali dijatuhkan.", ["anchor"]),
  fill(3, seagrass, "The project has had much more success planting ___ than moving adult plants.", "seeds", "Memindahkan tanaman dewasa kurang berhasil; what has worked far better is collecting seeds.", ["seed"]),
  fill(3, seagrass, "A type of ___ that had not been seen for decades now lives in the bay.", "seahorse", "A species of seahorse that hadn't been recorded there for decades.", ["seahorses", "sea horse", "sea horses"]),
];

// ----- Part 3: Multiple matching -----

const cooking =
  "Speaker 1: After a long day at work, chopping vegetables and listening to the radio is the best way I know to calm down. I don't really care what I'm making. It's the process I enjoy. Speaker 2: Since I started university, I've cooked almost everything from scratch. Ready meals and takeaways are so expensive, and I've worked out that I spend about half what my friends spend on food. Speaker 3: Every Sunday I make a big meal, and my kids and my parents all come round. During the week we hardly see each other, so that dinner is really important to all of us.";
const cookingOpts = ["A. It helps them relax.", "B. It saves them money.", "C. It brings their family together.", "D. They learnt it from a grandparent.", "E. They like trying food from other countries."];

const trips =
  "Speaker 1: We'd booked a cabin in the mountains, and the photos online looked amazing, wooden walls and a view of the lake. When we arrived, it turned out to be a damp room above a garage. The lake was there, I suppose, if you stood on the roof. Speaker 2: The plan was to go hiking every day, and the forecast was perfect. Then on the first night I ate some seafood at the hotel, and I spent the next three days in bed. My friends went hiking without me. Speaker 3: Our first flight was delayed by two hours, so by the time we landed in Frankfurt, the plane to Lisbon had already left. We had to spend the night in an airport hotel. Luckily, I still had my passport safe. The man next to us had lost his.";
const tripsOpts = ["A. They lost an important document.", "B. The weather spoiled their plans.", "C. They missed a connection.", "D. They became ill.", "E. Their accommodation was not as advertised."];

const careers =
  "Speaker 1: I'd always assumed law would be a vocation, that I'd be helping people. In practice, it was mostly about billing hours and protecting clients who, frankly, didn't deserve it. By the end, I couldn't see the point of what I was doing. Retraining as a teacher meant a huge pay cut, but I don't regret it. Speaker 2: People think I left nursing because of the long shifts, and they were exhausting, but I'd have stayed if it weren't for my back. After the second injury, my doctor told me plainly that lifting patients was no longer an option. Speaker 3: I was perfectly happy in accounting until I met a woman on a train who ran a small furniture workshop. We talked for three hours, and by the time I got off, I'd more or less decided. She took me on as an apprentice six months later.";
const careersOpts = [
  "A. They wanted more control over their working hours.",
  "B. They were influenced by a particular person.",
  "C. They had become disillusioned with their old profession.",
  "D. They needed to earn more money.",
  "E. Their health forced them to change.",
];

const MM = (n: number, about: string) => `Choose from the list (A–E) what Speaker ${n} says about ${about}. There are two extra letters.`;

const listen3: Question[] = [
  pick(L3, 1, { audio: cooking }, MM(1, "why they enjoy cooking"), cookingOpts, 0, "Cara terbaik untuk menenangkan diri (calm down) = relax."),
  pick(L3, 1, { audio: cooking }, MM(2, "why they enjoy cooking"), cookingOpts, 1, "Ia menghabiskan setengah dari uang makan teman-temannya."),
  pick(L3, 1, { audio: cooking }, MM(3, "why they enjoy cooking"), cookingOpts, 2, "Anak dan orang tuanya datang setiap Minggu; makan malam itu menyatukan keluarga."),
  pick(L3, 2, { audio: trips }, MM(1, "a trip that went wrong"), tripsOpts, 4, "Foto daring menunjukkan kabin indah, kenyataannya kamar lembap di atas garasi."),
  pick(L3, 2, { audio: trips }, MM(2, "a trip that went wrong"), tripsOpts, 3, "Cuaca justru sempurna; ia sakit setelah makan seafood."),
  pick(L3, 2, { audio: trips }, MM(3, "a trip that went wrong"), tripsOpts, 2, "Ketinggalan pesawat lanjutan ke Lisbon. Paspor yang hilang milik orang lain, bukan miliknya."),
  pick(L3, 3, { audio: careers }, MM(1, "why they changed career"), careersOpts, 2, "Ia tak lagi melihat gunanya pekerjaan hukum: kecewa pada profesinya. Gaji justru turun."),
  pick(L3, 3, { audio: careers }, MM(2, "why they changed career"), careersOpts, 4, "Shift panjang disebut, tetapi ia akan bertahan kalau bukan karena cedera punggung."),
  pick(L3, 3, { audio: careers }, MM(3, "why they changed career"), careersOpts, 1, "Pertemuan dengan pemilik bengkel mebel di kereta membuatnya memutuskan berganti karier."),
];

// ----- Part 4: Multiple choice -----

const chess =
  "Interviewer: Today I'm talking to Leo Grant, who won the national junior chess championship this year. Leo, how did you start playing? Leo: My grandfather taught me when I was six. He wasn't a great player, but he was really patient, and he never let me win on purpose, which annoyed me at the time. Interviewer: How much do you practise? Leo: About an hour a day during term time, more in the holidays. People think it's all about memorising openings, but I spend most of my practice time going through my old games and working out where I went wrong. Interviewer: And what's next? Leo: I'd like to keep playing, but I'm not planning to become a professional. I want to study medicine, so chess will probably become more of a hobby.";

const arctic =
  "Interviewer: My guest today is Maya Collins, a wildlife camera operator who has just returned from six months in the Arctic. Maya, what was the most challenging part of the trip? Maya: Most people expect me to say the cold, and it was brutal, but you prepare for that. What I found hardest was the waiting. We spent nineteen days in a hide hoping to film a family of Arctic foxes, and for most of that time absolutely nothing happened. Interviewer: How do you stay motivated? Maya: You have to accept that the animals are in charge. If you start resenting them for not appearing, you'll never last. I also keep a diary, which helps me notice small things, like changes in the light, that I'd otherwise miss. Interviewer: Has the job changed since you started? Maya: Enormously. The cameras are lighter and the drones are incredible, but the biggest change is that audiences now want to know about the threats animals face, not just watch beautiful pictures. That's made the work more meaningful, I think.";

const architect =
  "Interviewer: With me is architect Daniel Osei, whose school buildings have won several awards. Daniel, what do you think most school buildings get wrong? Daniel: I'd say they're designed for supervision rather than learning. Long corridors with classrooms off them make it easy for teachers to keep an eye on pupils, but they send a message that children can't be trusted. Interviewer: So what do you do differently? Daniel: We start by spending time in the existing school, sometimes weeks, before drawing anything. Pupils will often tell you things teachers don't notice. For instance, that the library is the only place where they can't eat, so nobody goes there at lunchtime. Interviewer: Some critics say your buildings are expensive. Daniel: The initial cost can be higher, I won't deny that. But a building that's cheap to construct and expensive to heat isn't cheap at all. Over thirty years, ours tend to cost less. What frustrates me is that budgets are usually set for construction alone, so there's no incentive to think long term.";

const listen4: Question[] = [
  ...choose(L4, 1, { audio: chess }, [
    ["What does Leo say about his grandfather?", ["He never let Leo win deliberately.", "He was a very strong player.", "He made Leo practise every day."], "He never let me win on purpose. Kakeknya justru bukan pemain hebat."],
    ["How does Leo spend most of his practice time?", ["studying games he has already played", "memorising the opening moves of games", "playing against a computer"], "Orang mengira menghafal pembukaan, tetapi ia paling banyak menganalisis permainan lamanya."],
    ["What are Leo's plans for the future?", ["to keep chess as a hobby", "to become a professional player", "to teach chess to children"], "Ia ingin kuliah kedokteran, jadi catur akan menjadi hobi."],
  ]),
  ...choose(L4, 2, { audio: arctic }, [
    ["What did Maya find most difficult during the trip?", ["the long periods with nothing to film", "the extremely low temperatures", "living in a small hide"], "Dingin disebut sebagai jawaban yang diduga orang; yang tersulit adalah menunggu."],
    ["Why does Maya keep a diary?", ["It helps her pay attention to small details.", "She uses it to plan where to film.", "She plans to publish it as a book."], "Diary helps me notice small things, like changes in the light."],
    ["What does Maya say is the biggest change in her work?", ["Viewers are more interested in the threats to wildlife.", "The equipment has become much lighter.", "Drones have replaced traditional cameras."], "Kamera lebih ringan disebut, tetapi the biggest change adalah minat penonton pada ancaman terhadap satwa."],
  ]),
  ...choose(L4, 3, { audio: architect }, [
    ["What criticism does Daniel make of many school buildings?", ["They put control before learning.", "They are too small for modern classes.", "They are expensive to maintain."], "Designed for supervision rather than learning: mengutamakan pengawasan."],
    ["Why does Daniel spend time in schools before he starts designing?", ["Pupils can point out problems that adults overlook.", "Teachers ask him to observe their lessons.", "He needs to measure the existing buildings."], "Pupils will often tell you things teachers don't notice, misalnya soal perpustakaan."],
    ["What frustrates Daniel about the way school projects are funded?", ["Running costs are ignored when budgets are set.", "Construction budgets have been cut.", "Critics care more about appearance than cost."], "Anggaran hanya untuk pembangunan, jadi biaya jangka panjang seperti pemanas tidak diperhitungkan."],
  ]),
];

// ================= SPEAKING =================

const speaking1: Question[] = [
  interview(1, "Where are you from? What do you like about living there?", "I'm from Bandung, in West Java. What I like most is the weather. It's much cooler than Jakarta, so it's pleasant to walk around in the evening. There's also loads of great street food, which is a big plus for me."),
  interview(1, "What do you usually do in your free time?"),
  interview(2, "Tell us about a teacher who has influenced you.", "The teacher who influenced me most was my English teacher in secondary school. She never just corrected our mistakes; she made us work out what had gone wrong ourselves. At the time I found it frustrating, but it's the reason I'm confident enough to take this exam now."),
  interview(2, "Do you prefer to spend time with a big group of friends or with just one or two people? Why?"),
  interview(3, "If you could live in another country for a year, where would you go, and why?", "I think I'd choose Japan. Partly it's the culture, since I've been watching Japanese films for years, but mainly I'd want to experience how a society that's so organised actually works day to day. I'd also love to see whether my very basic Japanese would survive outside the classroom."),
  interview(3, "How has the way you spend your weekends changed over the last few years?"),
];

const speaking2: Question[] = [
  longTurn(
    1,
    "a family having a picnic in a park on a sunny day.",
    "a group of friends eating together in a busy restaurant.",
    "why the people might have chosen to eat in these places.",
    "In both photos people are sharing a meal, but the settings are quite different. In the first one, a family is having a picnic in a park. It looks like a sunny weekend, and I'd imagine they chose the park because it's cheap and the children can run around. In the second photo, some friends are eating in a busy restaurant. They might be celebrating something, like a birthday, and they probably wanted someone else to do the cooking. The restaurant looks lively, whereas the park seems more relaxed. Personally, I'd prefer the picnic, as long as the weather stays nice!",
  ),
  longTurn(1, "a teenager learning to play the guitar alone in a bedroom.", "a group of students learning to dance in a class.", "what the people might enjoy about learning in these different ways."),
  longTurn(
    2,
    "a man working on a laptop at his kitchen table, with a cup of coffee beside him.",
    "several people working together in a large, modern office.",
    "what the advantages of working in these places might be.",
  ),
  longTurn(2, "people travelling to work on a crowded train.", "a woman cycling to work along a quiet road.", "how the people might be feeling about their journeys."),
  longTurn(
    3,
    "volunteers picking up rubbish on a beach.",
    "a young person donating money through an app on their phone.",
    "why people might choose to help others in these different ways.",
    "Both photos show people trying to make a difference, but in very different ways. The volunteers on the beach are giving up their time and doing something physical, and I suspect part of the appeal is that they can see the results immediately, a cleaner beach by the end of the day. They might also enjoy the social side of it. The person using the app, by contrast, is helping in a much more convenient way. It probably only takes a few seconds, which suits people with busy lives, although they never see where the money actually goes. I'd say the beach clean-up is more rewarding personally, while donating may have a bigger impact overall.",
  ),
  longTurn(3, "a family watching a film together at home on a large TV.", "people queuing outside a cinema for the premiere of a new film.", "why people might choose to watch films in these different situations."),
];

const speaking3: Question[] = [
  collab(
    1,
    "Here are some things that students can do to stay healthy. How easy is it for students to do these things?",
    ["eating fresh food", "getting enough sleep", "doing exercise", "spending less time on screens", "drinking more water"],
    "which two things would make the biggest difference to students' health?",
    "Shall we start with sleep? I think that's the hardest for students, because we often stay up late doing homework. What do you think? … Yes, I agree, and screens make it worse. Spending less time on phones sounds easy, but actually it's really difficult. Drinking more water, on the other hand, is very easy; you just carry a bottle. … So, to decide, I'd go for sleep and exercise, because they affect everything else. Do you agree?",
  ),
  collab(
    1,
    "Here are some ideas for a class trip at the end of the school year. Why might these trips be good for students?",
    ["a visit to a science museum", "a day at the beach", "a trip to a theme park", "a cooking class", "a hike in the mountains"],
    "which trip would most students enjoy?",
  ),
  collab(
    2,
    "Here are some ways that a town could reduce traffic in the centre. How effective might each idea be?",
    ["building more cycle lanes", "making public transport cheaper", "charging drivers to enter the centre", "creating pedestrian-only streets", "encouraging people to work from home"],
    "which idea would be the most popular with residents?",
  ),
  collab(
    2,
    "Here are some things that can help people learn a new language. How useful are they?",
    ["watching films and series", "living in another country", "using language apps", "having a private teacher", "talking to native speakers online"],
    "which two are the most useful for someone with very little free time?",
    "Let's start with living abroad. It's obviously the most effective, isn't it? But it's not realistic for most people. … I see what you mean about apps; they're convenient, but I'm not sure they help you speak. Watching series is good for listening, though. … For someone with very little time, I'd choose apps, because you can use them on the bus, and talking to native speakers online, because it gives you real practice. Would you go along with that?",
  ),
  collab(
    3,
    "Here are some things that might influence the choices young people make about their future careers. How much influence do they have?",
    ["parents' expectations", "salary", "social media", "school subjects", "friends' choices"],
    "which has the greatest influence, and is that a good thing?",
  ),
  collab(
    3,
    "Here are some ways that governments could help to protect the environment. How effective would they be?",
    ["banning single-use plastics", "taxing frequent flyers", "investing in renewable energy", "teaching environmental issues in schools", "rewarding companies that reduce waste"],
    "which measure would have the greatest long-term impact?",
  ),
];

const speaking4: Question[] = [
  discuss(1, "Do you think it's important for families to eat together? Why or why not?", "Yes, I think it is. It's often the only time in the day when everyone's in the same place, so it's a chance to talk about what's happened. Having said that, it's not always realistic, because parents work late and teenagers have their own plans. Maybe once or twice a week is enough."),
  discuss(1, "Is it better to have one close friend or lots of friends?"),
  discuss(2, "Some people say that young people spend too much time on social media. Do you agree?", "To some extent, yes. A lot of young people check their phones constantly, and that can affect their sleep and their concentration. On the other hand, social media isn't all bad; it helps people stay in touch and find communities they wouldn't otherwise have. I think the problem is less the amount of time and more how it's used."),
  discuss(2, "Do you think everyone should learn a second language at school? Why?"),
  discuss(3, "Should cities limit the number of tourists who can visit each year?", "I think in some cases it's justified. When a small historic city receives millions of visitors, residents get priced out and the very thing tourists come to see starts to disappear. That said, a strict limit could hurt people whose income depends on tourism. A better approach might be to spread visitors out, encouraging them to travel outside the peak season or visit less famous places."),
  discuss(3, "Do you think people will still work in offices in twenty years' time?"),
];

// ================= EKSPOR =================

export const b2FirstBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...part1,
    ...part2Open,
    ...part3,
    ...part4,
    ...part5,
    ...part6,
    ...part7,
    ...writing1,
    ...writing2,
    ...listen1,
    ...listen2,
    ...listen3,
    ...listen4,
    ...speaking1,
    ...speaking2,
    ...speaking3,
    ...speaking4,
  ],
  taskGroups: [
    { name: "Reading and Use of English", tasks: [P1, P2, P3, P4, P5, P6, P7] },
    { name: "Writing", tasks: [W1, W2] },
    { name: "Listening", tasks: [L1, L2, L3, L4] },
    { name: "Speaking", tasks: [S1, S2, S3, S4] },
  ],
  taskAlias: {
    "Part 4: Key word transformation": P4,
    "Reading Part 7: Multiple matching": P7,
    "Writing Part 2: Review": W2,
    "Listening Part 1": L1,
    "Listening Part 4: Interview": L4,
    "Speaking Part 1: Interview": S1,
    "Speaking Part 2: Long turn": S2,
    "Speaking Part 4: Discussion": S4,
  },
};
