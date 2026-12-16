import type { Exam, Question } from "../types";
import { mc, place } from "../build";

/**
 * Bank soal Cambridge C2 Proficiency. Format mengikuti cambridgeenglish.org:
 * Reading and Use of English 7 bagian, Writing 2 tugas (esai 240–280 kata,
 * Part 2 280–320 kata), Listening 4 bagian, Speaking 3 bagian. Bertahap dari
 * Dasar (≈ C1 kuat) ke Menengah (≈ C2) dan Mahir (≈ C2 kuat). Semua soal
 * ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal contoh resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

// ---------- Nama tugas resmi (dipakai juga oleh bagian latihan di cambridgeUpper.ts) ----------

export const C2_TASKS = {
  P1: "Part 1: Multiple-choice cloze",
  P2: "Part 2: Open cloze",
  P3: "Part 3: Word formation",
  P4: "Part 4: Key word transformations",
  P5: "Part 5: Multiple choice",
  P6: "Part 6: Gapped text",
  P7: "Part 7: Multiple matching",
  W1: "Part 1: Essay",
  W2: "Part 2: Article / Letter / Report / Review",
  L1: "Part 1: Multiple choice",
  L2: "Part 2: Sentence completion",
  L3: "Part 3: Multiple choice",
  L4: "Part 4: Multiple matching",
  S1: "Part 1: Interview",
  S2: "Part 2: Collaborative task",
  S3: "Part 3: Long turn and discussion",
} as const;

const { P1, P2, P3, P4, P5, P6, P7, W1, W2, L1, L2, L3, L4, S1, S2, S3 } = C2_TASKS;

// ---------- Pembuat soal ----------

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

const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

const SPOTS = [3, 1, 2, 0, 0, 2, 1, 3, 2, 3, 0, 1, 1, 0, 3, 2];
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

const typed = (task: string, prompt: string) => (level: Lv, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task,
  level,
  prompt,
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

const open = typed(P2, "Think of the word which best fits the gap. Use only ONE word.");
const form = typed(P3, "Use the word given in CAPITALS to form a word that fits the gap.");

export const C2_KWT =
  "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. Write between three and eight words, including the word given. Contractions (e.g. don't) count as two words.";

const kwt = (level: Lv, first: string, key: string, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: P4,
  level,
  prompt: `${C2_KWT}\n\n${first}\nKey word: ${key}`,
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

export const C2_ESSAY_CHECK = [
  "Content: merangkum DAN menilai poin kunci KEDUA teks, lalu menambahkan pendapatmu sendiri.",
  "Parafrase: memakai kata-katamu sendiri, bukan menyalin frasa dari teks.",
  "Organisation: alur argumen yang rapi; tiap paragraf punya fungsi jelas (ringkasan teks 1, teks 2, penilaian, kesimpulan).",
  "Language: kosakata C2 yang presisi dan idiomatis, struktur kompleks yang terkendali, register formal yang konsisten.",
  "Panjang 240 sampai 280 kata.",
];

const essay = (level: Lv, title1: string, text1: string, title2: string, text2: string, model?: string): Question => ({
  type: "write",
  task: W1,
  level,
  prompt: `Read the two texts below.\n\n${title1}\n${text1}\n\n${title2}\n${text2}\n\nWrite an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.\n\nWrite your answer in 240–280 words.`,
  minWords: 240,
  maxWords: 280,
  minutes: 45,
  checklist: C2_ESSAY_CHECK,
  ...(model ? { model } : {}),
});

const part2 = (level: Lv, kind: string, prompt: string, content: string[], model?: string): Question => ({
  type: "write",
  task: W2,
  level,
  prompt: `${prompt}\n\nWrite your ${kind} in 280–320 words.`,
  minWords: 280,
  maxWords: 320,
  minutes: 45,
  checklist: [
    ...content,
    "Organisation: paragraf dan penghubung yang canggih sehingga teks mengalir.",
    "Language: kosakata C2 yang kaya dan tepat sasaran, termasuk ungkapan idiomatis, dengan kontrol tata bahasa yang tinggi.",
    "Panjang 280 sampai 320 kata.",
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
    "Menjawab langsung lalu mengembangkan dengan contoh atau alasan yang menarik.",
    "Kosakata presisi dan idiomatis, bukan kata umum.",
    "Struktur bervariasi dan terkendali (inversi, klausa partisipel, would/might).",
    "Lancar dan alami, dengan intonasi yang hidup.",
  ],
  ...(model ? { model } : {}),
});

const collab = (level: Lv, pictures: string[], warmUp: string, task: string, model?: string): Question => ({
  type: "speak",
  task: S2,
  level,
  prompt: `Imagine these pictures.\n${pictures.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\nFirst, talk together about ${warmUp} (about one minute).\n\nNow ${task} (about three minutes).\n\nPractise alone by discussing the ideas and responding to an imaginary partner.`,
  prepSeconds: 15,
  speakSeconds: 240,
  checklist: [
    "Menit pertama: menanggapi pertanyaan tentang gambar dengan spekulasi yang dikembangkan.",
    "Membahas gambar-gambar secara kritis, bukan sekadar mendeskripsikan isinya.",
    "Interaksi: memulai, menanggapi, dan mengembangkan ide pasangan; bernegosiasi menuju keputusan.",
    "Kosakata abstrak dan presisi (evoke, convey, underline the contrast between…).",
  ],
  ...(model ? { model } : {}),
});

const longTurn = (level: Lv, question: string, ideas: string[], model?: string): Question => ({
  type: "speak",
  task: S3,
  level,
  prompt: `Question card:\n${question}\n• ${ideas.join("\n• ")}\n\nSpeak on your own for about two minutes. You may use the ideas on the card, and you may add your own.`,
  prepSeconds: 10,
  speakSeconds: 120,
  checklist: [
    "Menjawab pertanyaan kartu secara langsung dan berargumen, bukan sekadar mendaftar ide.",
    "Memakai ide di kartu (tidak wajib semua) dan menambah ide sendiri.",
    "Struktur jelas: pembuka, pengembangan, kesimpulan dalam dua menit.",
    "Kosakata C2 dan wacana yang kohesif (Granted, …; This is not to say that…; Ultimately…).",
  ],
  ...(model ? { model } : {}),
});

const discussion = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S3,
  level,
  prompt: `Examiner (discussion): "${q}"`,
  speakSeconds: 60,
  checklist: [
    "Pendapat yang bernuansa, bukan hitam-putih.",
    "Argumen dikembangkan dengan contoh konkret dan pertimbangan sisi lain.",
    "Menanggapi dan mengembangkan pendapat orang lain (Building on what you said…).",
    "Kosakata abstrak dan idiomatis yang dipakai dengan tepat.",
  ],
  ...(model ? { model } : {}),
});

// ================= USE OF ENGLISH =================

// ----- Part 1: Multiple-choice cloze -----

const part1: Question[] = [
  cloze(
    1,
    "The minister's resignation came as no great surprise; rumours of a rift with the prime minister had been [0] for weeks, and her position had become [1].",
    [
      ["circulating", "revolving", "rotating", "orbiting"],
      ["untenable", "unaccountable", "unattainable", "inaccessible"],
    ],
    "Rumours circulate = kabar beredar. An untenable position = posisi yang tak bisa dipertahankan; unattainable berarti tak bisa diraih.",
  ),
  cloze(
    1,
    "Despite his years of experience, the coach was at a [0] to explain his team's dismal performance, which he eventually put [1] to a lack of concentration.",
    [
      ["loss", "miss", "fault", "gap"],
      ["down", "off", "out", "across"],
    ],
    "At a loss to explain = tak mampu menjelaskan. Put something down to = menganggap sesuatu sebagai penyebab.",
  ),
  cloze(
    1,
    "The novel's ending has been the [0] of much debate among critics, some of whom feel it [1] the subtlety of everything that precedes it.",
    [
      ["subject", "matter", "heart", "core"],
      ["undermines", "underlies", "undergoes", "undertakes"],
    ],
    "The subject of much debate = topik perdebatan. Undermine = melemahkan; underlie = mendasari, undergo = mengalami, undertake = mengerjakan.",
  ),
  cloze(
    2,
    "The scheme was launched with great [0] and ceremony, but within a year it had been quietly [1].",
    [
      ["pomp", "pride", "glamour", "flourish"],
      ["shelved", "stacked", "stocked", "boxed"],
    ],
    "Pomp and ceremony = kemegahan resmi (pasangan tetap). Shelve a plan = menunda atau membekukan rencana.",
  ),
  cloze(
    2,
    "Her latest collection of essays is [0] with wit, though some readers may find that her fondness for digression [1] on the self-indulgent.",
    [
      ["laced", "tied", "bound", "knotted"],
      ["verges", "edges", "rims", "brinks"],
    ],
    "Laced with = dibumbui (humor, ironi). Verge on = nyaris menjadi; edge, rim, brink tidak dipakai sebagai kata kerja dengan on dalam makna ini.",
  ),
  cloze(
    2,
    "It is [0] that the report was published just days before the election, and few believe the timing was [1].",
    [
      ["telling", "speaking", "saying", "showing"],
      ["coincidental", "incidental", "occasional", "consequential"],
    ],
    "It is telling that = cukup mengungkapkan bahwa (ada maksud tersembunyi). Coincidental = kebetulan; incidental berarti sampingan atau kecil.",
  ),
  cloze(
    3,
    "The ambassador's remarks, though couched in the most [0] of terms, were widely read as a thinly [1] rebuke.",
    [
      ["diplomatic", "tactical", "strategic", "political"],
      ["veiled", "clad", "wrapped", "clothed"],
    ],
    "Couched in diplomatic terms = dibungkus bahasa diplomatis. A thinly veiled rebuke = teguran yang nyaris terang-terangan; kolokasi tetap.",
  ),
  cloze(
    3,
    "Having thrown down the [0] to his critics, the author can hardly complain now that they have [1] him up on it.",
    [
      ["gauntlet", "glove", "baton", "banner"],
      ["taken", "brought", "held", "set"],
    ],
    "Throw down the gauntlet = menantang. Take somebody up on something = menerima tawaran atau tantangan seseorang.",
  ),
];

// ----- Part 2: Open cloze -----

const part2Open: Question[] = [
  open(1, "She has, to all ___ and purposes, been running the department single-handedly.", "intents", "To all intents and purposes = pada praktiknya. Ungkapan tetap."),
  open(1, "I wouldn't have believed it ___ I not seen it with my own eyes.", "had", "Inversi conditional tipe 3: had I not seen = if I hadn't seen."),
  open(1, "The film was nothing ___ as good as the reviews had led me to expect.", "like", "Nothing like as good as = jauh kurang bagus dari. Nothing near juga dipakai.", ["near"]),
  open(2, "___ for the timely intervention of a passer-by, the fire could have spread to neighbouring houses.", "but", "But for + kata benda = kalau bukan karena."),
  open(2, "He is by ___ means the only person to have raised concerns about the project.", "no", "By no means = sama sekali bukan."),
  open(2, "Little ___ they realise how close they had come to disaster.", "did", "Kata negatif little di awal kalimat diikuti inversi: Little did they realise."),
  open(3, "Talented ___ she undoubtedly is, she still has a great deal to learn.", "as", "Kata sifat + as/though + subjek + verb = meskipun: Talented as she is.", ["though"]),
  open(3, "The proposals have met with fierce opposition, not ___ from the very people they were designed to help.", "least", "Not least = terutama (dan ini penting): oposisi datang terutama dari orang yang hendak dibantu."),
];

// ----- Part 3: Word formation -----

const part3: Question[] = [
  form(1, "The government's response to the crisis has been widely criticised as woefully ___. (ADEQUATE)", "inadequate", "Woefully + kata sifat bermakna negatif: in- + adequate."),
  form(1, "There is a growing ___ that the current pension system is unsustainable. (RECOGNISE)", "recognition", "Setelah a growing dibutuhkan kata benda: recognise menjadi recognition."),
  form(1, "The museum houses a ___ collection of medieval manuscripts that could never be replaced. (PRICE)", "priceless", "Could never be replaced: tak ternilai harganya, price + -less."),
  form(2, "His ___ remarks about the victims caused deep offence. (THINK)", "thoughtless", "Ucapan yang menyinggung = tanpa dipikir: think, thought, thoughtless."),
  form(2, "The ___ of the old warehouse into an arts centre took three years. (FURBISH)", "refurbishment", "Setelah The dibutuhkan kata benda: re- + furbish + -ment."),
  form(2, "The two accounts of the meeting are ___ different, so one of them must be wrong. (RADICAL)", "radically", "Kata keterangan sebelum kata sifat different: radical + -ly."),
  form(3, "Critics argue that the policy has had the ___ effect of increasing inequality. (INTEND)", "unintended", "Efek yang tidak dimaksudkan: un- + intend + -ed sebagai kata sifat."),
  form(3, "The scandal led to widespread ___ with the political establishment. (CHANT)", "disenchantment", "Disenchantment with = kekecewaan (hilang rasa kagum) terhadap: dis- + en- + chant + -ment."),
];

// ----- Part 4: Key word transformations -----

const part4: Question[] = [
  kwt(1, "I had no intention of offending anyone.", "WHATSOEVER", "I had ___ anyone.", "no intention whatsoever of offending", "Whatsoever menegaskan no + kata benda dan diletakkan tepat setelahnya: no intention whatsoever of + -ing."),
  kwt(1, "It's possible that the letter was never sent.", "MAY", "The letter ___ sent.", "may never have been", "Kemungkinan di masa lalu dalam pasif: may (never) have been + past participle.", ["may not have been", "may not ever have been"]),
  kwt(1, "It was a mistake to trust him so readily.", "OUGHT", "I ___ him so readily.", "ought not to have trusted", "Penyesalan masa lalu: ought not to have + past participle.", ["oughtn't to have trusted"]),
  kwt(2, "Jane only realised what had happened when she read the newspaper.", "DID", "Only when she read the newspaper ___ what had happened.", "did Jane realise", "Only when + klausa di awal kalimat diikuti inversi pada klausa utama: did Jane realise.", ["did jane realize", "did she realise", "did she realize"]),
  kwt(2, "I was just about to leave when the phone rang.", "VERGE", "I ___ when the phone rang.", "was on the verge of leaving", "Be on the verge of + -ing = hampir saja."),
  kwt(2, "There's no way she will agree to such terms.", "QUESTION", "Her agreeing to such terms ___.", "is out of the question", "Out of the question = mustahil, tidak mungkin terjadi."),
  kwt(3, "The company's profits have fallen sharply, so job cuts are inevitable.", "ESCAPING", "Given the sharp fall in the company's profits, ___ job cuts.", "there is no escaping", "There is no escaping + kata benda = tidak bisa dihindari.", ["there's no escaping"]),
  kwt(3, "She was annoyed that nobody had consulted her.", "NOSE", "Her ___ by the fact that nobody had consulted her.", "nose was put out of joint", "Put somebody's nose out of joint = membuat orang tersinggung karena merasa dilangkahi; di sini dalam pasif.", ["nose had been put out of joint"]),
];

// ================= READING =================

// ----- Part 5: Multiple choice -----

const nostalgia = `In praise of nostalgia

For most of its history, nostalgia has had a poor press. The word was coined in the late seventeenth century by a Swiss physician to describe a debilitating homesickness observed in soldiers serving far from home, and for the next two hundred years it was treated as a disorder, at times a fatal one. Even after it shed its medical connotations, the term retained a faint air of disapproval. To call someone nostalgic is still, more often than not, to imply that they are sentimental, backward-looking or simply unable to cope with the present.

It is only in the past couple of decades that psychologists have begun to take a more charitable view. Their findings, broadly speaking, are that nostalgia is not the melancholy indulgence it has been made out to be. People who are prompted to recall a cherished memory tend afterwards to report feeling more socially connected, more optimistic and, intriguingly, more inclined to pursue their goals. Far from trapping us in the past, it seems, nostalgia may furnish us with the resources to face the future.

I find these results persuasive as far as they go, but I am wary of the enthusiasm with which they have been greeted. It is one thing to show that a brief bout of reminiscence lifts the mood of undergraduates in a laboratory; it is quite another to conclude that nostalgia is good for us as a society. Political movements of all stripes have long understood the power of an idealised past, and the golden age they invoke is invariably one that never quite existed. The comfort of the remembered past derives precisely from its having been edited: the tedium, the injustice and the uncertainty quietly cut, leaving only the warm glow of the highlights.

Perhaps the distinction that matters is between nostalgia as a resource and nostalgia as a destination. To return in memory to a summer of one's childhood and come back refreshed is one thing; to wish to remain there, or to persuade others that the whole country should move back in, is something else entirely. The psychologists are right that the former does us no harm. Whether we can enjoy it without sliding into the latter is a question their experiments are not designed to answer.`;

const drawing = `Learning to see

I came to drawing absurdly late, in my early sixties, and for reasons I would rather not dignify with the word 'artistic'. A long illness had left me housebound for the best part of a winter, and a friend, exasperated by my complaints, arrived one afternoon with a sketchbook, a box of pencils and the brisk instruction to 'draw what's in front of you and stop moaning'. I did as I was told, chiefly to spite her. What I produced that first afternoon, a coffee cup of startling lopsidedness, I still keep in a drawer as a reminder of how little I knew.

What I knew least, it turned out, was how to look. I had assumed, as I suspect most non-artists do, that the difficulty of drawing lay in the hand: that the eye perceived the world accurately and the fingers simply failed to keep up. It took me months to grasp that the opposite was nearer the truth. My eye, schooled by sixty years of getting things done, had learnt to see only what it needed. It recognised a cup as a cup and promptly lost interest, supplying in place of the object itself a kind of mental diagram: round rim, straight sides, handle on the right. It was this diagram I had drawn, not the cup.

Unlearning it has been the work of years, and is far from complete. The books I consulted were full of exercises designed to outwit the diagram-making part of the brain: drawing objects upside down, drawing only the spaces between things, drawing without looking at the paper at all. Some of these struck me as faintly ridiculous, and I approached them with the scepticism of a man who has sat through too many corporate away-days. Most of them, irritatingly, worked.

The unexpected consequence has been that I now find it difficult to switch the habit off. A queue in the post office has become an exhibition of the ways in which light falls on a coat sleeve; a dull meeting, a study in the geometry of tired faces. I would not claim that I see the world more truly than I did. But I see a great deal more of it, and I have the uncomfortable suspicion that I spent most of my adult life walking past it.`;

const part5: Question[] = [
  ...choose(P5, 2, { passage: nostalgia }, [
    [
      "The writer refers to the origins of the word 'nostalgia' in order to",
      ["explain why the concept has long carried negative associations.", "show how far scientific understanding has advanced since then.", "suggest that the original diagnosis was more accurate than modern ones.", "emphasise how common the condition was among soldiers."],
      "Istilah ini lahir sebagai nama penyakit, dan karena itu still retained a faint air of disapproval.",
    ],
    [
      "What reservation does the writer express in the third paragraph?",
      ["Findings from limited experiments are being applied too broadly.", "The experiments measured the wrong emotions.", "Nostalgia affects older people more strongly than students.", "Politicians have deliberately ignored the research."],
      "It is one thing to show… in a laboratory; it is quite another to conclude that nostalgia is good for us as a society.",
    ],
    [
      "The writer uses the phrase 'nostalgia as a destination' to refer to",
      ["a desire to recreate an idealised past.", "a wish to revisit the places of one's childhood.", "the final stage of a psychological process.", "a brief escape from present difficulties."],
      "To wish to remain there, or to persuade others that the whole country should move back in: keinginan menghidupkan kembali masa lalu yang diidealkan. Pelarian singkat justru nostalgia as a resource.",
    ],
  ]),
  ...choose(P5, 3, { passage: drawing }, [
    [
      "What does the writer suggest about his reasons for taking up drawing?",
      ["They had little to do with any artistic ambition.", "He had long wanted to try it but lacked the time.", "He hoped it would speed his recovery from illness.", "He wanted to impress the friend who had encouraged him."],
      "Reasons I would rather not dignify with the word 'artistic'; ia menggambar chiefly to spite her, bukan untuk membuat terkesan.",
    ],
    [
      "According to the second paragraph, the writer's early drawings were poor because",
      ["he drew what he expected to see rather than what was there.", "his hand was not steady enough to record what he saw.", "he chose objects that were too complex to draw.", "he was impatient to produce finished pictures."],
      "Matanya hanya memberi a kind of mental diagram, dan it was this diagram I had drawn, not the cup. Anggapan soal tangan justru dibantah.",
    ],
    [
      "How does the writer feel about the exercises described in the third paragraph?",
      ["grudgingly impressed by their effectiveness", "embarrassed that he had ever doubted them", "frustrated by how slowly they produced results", "amused by how seriously other learners took them"],
      "Ia skeptis dan menganggapnya konyol, tetapi Most of them, irritatingly, worked: terkesan meski dengan berat hati.",
    ],
  ]),
];

// ----- Part 6: Gapped text -----

const beavers = `When a family of beavers was released into a fenced enclosure on a farm in the west of England some years ago, the event attracted a modest amount of local press coverage and a good deal of grumbling from neighbouring landowners. Beavers had been absent from Britain for around four hundred years, hunted to extinction for their fur, their meat and a secretion prized by perfumers.

[1]

Within months the animals had begun to reshape the stream that ran through the enclosure. Dams appeared, then ponds, then a labyrinth of channels, until what had been a straight, fast-flowing ditch became a sprawling wetland. The effects downstream were striking. During heavy rain, the peak flow leaving the site was markedly lower than the flow entering it, and the water that emerged was noticeably cleaner.

[2]

Not everyone is persuaded. Farmers whose fields border beaver territory point out that a dam can flood a field of crops overnight, and that the trees the animals fell are not always ones their owners are happy to lose. Their concerns are not easily dismissed, and the more thoughtful advocates of reintroduction acknowledge as much.

[3]

That may prove the decisive factor. Schemes that pay landowners to accommodate wildlife have a mixed record, but where they are generous and simple to administer, resistance has a way of softening.`;
const beaversOpts = [
  "A. Within a few years, however, the enclosure had been dismantled and the beavers returned to the captive population from which they had come.",
  "B. Most now argue that the question is not whether beavers should return but how the costs of their presence should be shared, and several have proposed a compensation scheme funded jointly by government and the water companies that benefit from cleaner rivers.",
  "C. For a village a few miles downstream, which had flooded repeatedly in recent decades, this was more than an ecological curiosity. Residents who had initially dismissed the project as a fad began to ask whether beavers might succeed where costly flood defences had failed.",
  "D. Their return, then, was always going to be contentious. What few anticipated was how quickly the sceptics would be confronted with evidence of the animals' usefulness.",
];

const silence = `Ask a composer what is hardest to write and you may be surprised by the answer. It is not the grand climax or the intricate fugue but the rest: the bar, or half-bar, in which nothing at all is played.

[1]

The difficulty lies in the fact that a silence in music is never empty in the way that the silence of an unoccupied room is empty. It is shaped by what has come before and charged with the expectation of what will follow; the listener's ear, far from resting, is working at its hardest.

[2]

Performers know this instinctively, which is why the same rest can feel quite different in different hands. A pianist who releases the final chord of a phrase too abruptly, or who hurries into the next, can undo in a fraction of a second the tension the composer laboured to create. Conversely, a well-judged pause can lend an unremarkable passage a weight it does not possess on paper.

[3]

I have come to suspect that our growing discomfort with silence in daily life has made it harder for audiences to hear what composers intend. We fill every gap, in conversation and in our headphones, and a concert hall in which a thousand people sit motionless while nothing is played has become, for many, an almost unbearable experience.`;
const silenceOpts = [
  "A. Placing such a moment correctly is therefore a matter of exquisite judgement. A rest that comes a beat too early feels like a stumble; one that comes a beat too late can dissipate the energy of an entire movement. Yet even the most precisely notated silence is, in the end, at the mercy of whoever performs it.",
  "B. Some contemporary composers have taken this idea to its logical conclusion, writing entire works in which no notes are played at all.",
  "C. To anyone who has never written music, this may seem perverse. Surely, they might reason, the absence of sound requires no skill at all: one simply stops. Yet composers return to the problem with striking consistency.",
  "D. If performers understand the power of silence, audiences seem increasingly to have forgotten it. Applause now routinely erupts before the final chord has died away, as though the music ended at the moment the players stopped.",
];

const gapQ = (n: number) => `Which paragraph (A–D) fits gap [${n}]? There is one extra paragraph which you do not need to use.`;

const part6: Question[] = [
  pick(P6, 2, { passage: beavers }, gapQ(1), beaversOpts, 3, "D merangkum paragraf pertama (gerutu pemilik lahan = contentious) dan membuka bukti kegunaan berang-berang di paragraf berikutnya."),
  pick(P6, 2, { passage: beavers }, gapQ(2), beaversOpts, 2, "This merujuk pada banjir yang berkurang dan air yang lebih bersih; Not everyone is persuaded lalu membalikkan arah."),
  pick(P6, 2, { passage: beavers }, gapQ(3), beaversOpts, 1, "Most (advocates) melanjutkan the more thoughtful advocates, dan That may prove the decisive factor merujuk pada skema kompensasi. A bertentangan dengan seluruh teks."),
  pick(P6, 3, { passage: silence }, gapQ(1), silenceOpts, 2, "This may seem perverse menanggapi klaim bahwa jeda adalah yang tersulit, lalu The difficulty lies in… menjelaskan alasannya."),
  pick(P6, 3, { passage: silence }, gapQ(2), silenceOpts, 0, "A diakhiri at the mercy of whoever performs it, lalu Performers know this instinctively melanjutkannya."),
  pick(P6, 3, { passage: silence }, gapQ(3), silenceOpts, 3, "D beralih dari pemain ke penonton, yang dibahas di paragraf terakhir. B tidak punya rujukan yang jelas untuk this idea dan memutus alur."),
];

// ----- Part 7: Multiple matching -----

const museums = `Rethinking the museum: four directors

A
When I took over, the galleries were arranged exactly as they had been in the 1960s, by country and by century. It was orderly, authoritative and, to most visitors, utterly impenetrable. We rehung the entire collection around themes such as work, faith and the sea, and attendance rose by a third in the first year. Some scholars complained that we had sacrificed rigour for accessibility; I would argue that a collection nobody visits has no rigour worth defending.

B
The question that occupies me most is restitution. A significant part of our collection was acquired during the colonial period in circumstances that would not bear scrutiny today. Returning objects is not a simple matter, legally or practically, but I no longer accept the argument that they are safer with us. That argument was always more convenient than it was convincing.

C
People talk about digital technology as though it were a threat to museums, a reason to stay at home. Our experience has been the reverse. Putting high-resolution images of the whole collection online, free of charge, has brought in visitors who had never set foot in a museum and who came, in the end, because they wanted to see the real thing.

D
My predecessors measured success by the number of people coming through the doors. I'm more interested in how long they stay and what they take away. We've reduced the number of objects on display by almost half, so that each has room to breathe, and introduced quiet hours with no school groups. Visitor numbers have dipped slightly. I don't lose sleep over it.`;
const museumsOpts = ["A", "B", "C", "D"];

const prize = `Judging a literary prize: four panel members

A
Reading a hundred and sixty novels in five months is not, whatever my friends imagine, a pleasure. By the third month I was reading with a kind of grim efficiency that I suspect did a disservice to some of the quieter books. If I were to do it again, I would insist on fewer entries, or more time, or both.

B
The disagreements on the panel were fierce but, to my surprise, rarely personal. What divided us was less taste than a fundamental difference of opinion about what a prize is for: rewarding the best book, or drawing attention to a book that would otherwise be overlooked. We never resolved that question, and I'm not convinced it can be resolved.

C
I came to the panel suspicious of prizes, which seemed to me to reduce literature to a horse race. I leave it rather less certain. The winner has sold more copies in a month than in the previous two years, and its author has been able to give up her day job. If that's a horse race, it's one that occasionally pays out to the right people.

D
What I hadn't anticipated was the public reaction. Within hours of the shortlist's announcement, we were being accused of everything from snobbery to political bias, often by people who freely admitted they hadn't read the books. I've learnt to treat such criticism with equanimity, though I can't pretend it didn't sting at first.`;
const prizeOpts = ["A", "B", "C", "D"];

const part7: Question[] = [
  pick(P7, 2, { passage: museums }, "Which director dismisses a justification traditionally given for a museum's practices?", museumsOpts, 1, "B menolak alasan bahwa benda-benda itu safer with us: more convenient than it was convincing."),
  pick(P7, 2, { passage: museums }, "Which director has deliberately accepted a fall in one measure of success?", museumsOpts, 3, "D mengurangi pajangan dan memberi jam tenang; jumlah pengunjung turun dan ia I don't lose sleep over it."),
  pick(P7, 2, { passage: museums }, "Which director describes an initiative that had the opposite effect to the one some people predicted?", museumsOpts, 2, "Teknologi digital dianggap membuat orang tinggal di rumah; nyatanya koleksi daring mendatangkan pengunjung baru."),
  pick(P7, 3, { passage: prize }, "Which panel member has revised an earlier scepticism?", prizeOpts, 2, "C dulu curiga pada hadiah sastra (horse race), kini rather less certain setelah melihat dampaknya pada pemenang."),
  pick(P7, 3, { passage: prize }, "Which panel member suggests that the workload may have affected the fairness of their judgements?", prizeOpts, 0, "A membaca dengan grim efficiency yang did a disservice to some of the quieter books."),
  pick(P7, 3, { passage: prize }, "Which panel member identifies a question of principle that remained unsettled?", prizeOpts, 1, "B: perbedaan soal tujuan hadiah; We never resolved that question. D membahas kritik publik, bukan soal prinsip."),
];

// ================= WRITING =================

const writing1: Question[] = [
  essay(
    1,
    "The case for travel",
    "Tourism is often blamed for crowded streets and inflated rents, yet for many regions it is a lifeline. It sustains millions of jobs, many of them in places where few other industries exist, and the income it brings can fund the preservation of historic buildings and natural sites that might otherwise be neglected. Travel also broadens the mind: encountering unfamiliar customs and ways of life can challenge prejudices in a way that no book or documentary quite manages.",
    "Loving places to death",
    "In the most popular destinations, the sheer volume of visitors now threatens the very qualities that attracted them in the first place. Residents are priced out of city centres as flats are converted into holiday lets, and fragile ecosystems suffer under the weight of foot traffic. Nor is it clear that mass tourism broadens many minds; visitors who spend a day ticking off sights from a coach window may return home with their assumptions entirely intact.",
    "Both texts address the impact of tourism, but they reach strikingly different conclusions about whether its benefits outweigh its costs.\n\nThe first text emphasises the economic importance of tourism, pointing out that it provides employment in areas with few alternatives and generates revenue that can be used to maintain heritage sites and landscapes. It also claims that travel has an educational value, exposing people to other cultures in a way that challenges their preconceptions.\n\nThe second text takes a far more critical view. It argues that in the most visited places, tourism is undermining the very attractions that draw people there, driving residents out of their own neighbourhoods and damaging delicate environments. Moreover, it questions whether mass tourism really broadens anyone's outlook, suggesting that hurried sightseeing leaves visitors' assumptions unchallenged.\n\nIn my view, both writers are right, but about different kinds of tourism. The economic argument in the first text is persuasive, particularly for remote regions, yet the second text is surely correct that the benefits are not shared equally; in overcrowded cities, the profits often go to property owners while residents bear the costs. Similarly, whether travel broadens the mind seems to me to depend less on the destination than on the traveller's willingness to engage with it.\n\nThe challenge, therefore, is not to discourage tourism but to manage it: spreading visitors more evenly across regions and seasons, and ensuring that local communities, rather than distant investors, receive a fair share of the income. Without such measures, the warnings in the second text may well prove prophetic.",
  ),
  essay(
    2,
    "Competition as a spur",
    "Competition has an undeservedly poor reputation in education. Rankings, prizes and examinations give students clear goals and a reason to push themselves beyond what they believed they could achieve. Life after school is competitive, whether in applying for university places or jobs, and young people who have never experienced winning and losing are poorly prepared for it.",
    "The costs of comparison",
    "When students are constantly ranked against one another, learning becomes a means to an end rather than a source of satisfaction. Those near the top may thrive, but many others conclude early on that they are simply 'not clever', and stop trying. Competitive classrooms also discourage collaboration, even though the ability to work with others is precisely what employers say they value most.",
  ),
  essay(
    3,
    "Why the arts need public money",
    "Left to the market, the arts would gravitate towards whatever sells most reliably: familiar musicals, blockbuster exhibitions, sequels. Public funding allows theatres, orchestras and galleries to take risks on new and difficult work that may only find its audience years later. It also keeps ticket prices within reach of people on modest incomes, ensuring that culture is not the preserve of the wealthy.",
    "The hidden cost of subsidy",
    "Generous subsidies can insulate cultural institutions from the people they are supposed to serve. Freed from the need to attract audiences, some organisations produce work that appeals chiefly to critics and funding committees. There is also a question of fairness: every pound spent on opera is a pound not spent on hospitals or schools, and those who benefit from subsidised culture are, disproportionately, the already well-off.",
    "The two texts consider whether the arts should be supported by public money, and while both raise valid points, they draw opposite conclusions.\n\nAccording to the first text, commercial pressures would push the arts towards safe, profitable productions, whereas public funding enables institutions to experiment with challenging work whose value may not be recognised immediately. The writer also argues that subsidies keep culture affordable, so that access does not depend on income.\n\nThe second text, however, contends that subsidy can breed complacency, encouraging institutions to stage work designed to please critics and funders rather than the public. It also raises the issue of fairness, claiming that money spent on the arts is diverted from essential services and largely benefits wealthier citizens.\n\nI find the first text more convincing, although the second identifies a genuine risk. Much of the culture we now regard as indispensable was initially commercially unviable, and it is hard to imagine new composers or playwrights emerging if every production had to turn a profit. Nevertheless, the question of who benefits deserves to be taken seriously. If subsidised theatres and concert halls are attended mainly by the affluent, the case for public money is considerably weakened.\n\nThe answer, it seems to me, is not to withdraw funding but to attach conditions to it. Institutions that receive public money should be expected to reach beyond their traditional audiences, through work in schools, cheaper tickets for young people and performances in neighbourhoods that rarely see them. Funded in this way, the arts would serve society as a whole rather than a privileged section of it.",
  ),
];

const writing2: Question[] = [
  part2(
    1,
    "review",
    "A literary magazine has asked readers to send in reviews of a book that changed the way they think about a particular subject. Your review should describe the book, explain how it changed your thinking and evaluate whether it would have the same effect on other readers.",
    [
      "Content: mendeskripsikan buku, menjelaskan perubahan cara pandang, dan menilai dampaknya bagi pembaca lain.",
      "Communicative Achievement: ulasan yang menarik dan evaluatif dengan suara penulis yang khas.",
    ],
  ),
  part2(
    2,
    "letter",
    "You recently read an article in an international magazine claiming that young people no longer read books and that this will damage their ability to think deeply. Write a letter to the magazine, responding to the points made in the article and giving your own views on young people's reading habits.",
    [
      "Content: menanggapi poin-poin artikel dan menyampaikan pandangan sendiri tentang kebiasaan membaca anak muda.",
      "Communicative Achievement: surat formal kepada redaksi yang tegas, berimbang, dan persuasif (Dear Editor, Yours faithfully).",
    ],
    "Dear Editor,\n\nI read with interest your recent article 'The Last Readers', which argued that young people have abandoned books and that their capacity for sustained thought is suffering as a result. While I share some of the writer's concerns, I believe the picture is considerably more complicated than the article suggests.\n\nTo begin with, the claim that young people no longer read is not borne out by my own experience. As a university student, I am surrounded by people who read voraciously; what has changed is what and how they read. Many of my friends devour long-form journalism, graphic novels and serialised fiction, often on their phones. These may not be the books the writer has in mind, but they demand concentration and, in many cases, considerable sophistication.\n\nThat said, the article is right to identify a genuine problem. The constant interruptions of notifications make it difficult to read anything for more than a few minutes at a time, and I have noticed this in myself. The fault, however, lies less with young people than with the design of the devices we all use. It seems unfair to single out one generation for a habit that is equally visible among their parents.\n\nI would also question the assumption that deep thinking depends solely on reading printed books. Podcasts, documentaries and even well-designed games can prompt genuine reflection and debate. Reading remains uniquely valuable, but it is not the only route to a thoughtful mind.\n\nRather than lamenting the decline of reading, perhaps we should be asking how schools and libraries can help young people protect their attention, and how books can become a natural part of their lives rather than a duty.\n\nYours faithfully,\nDewi Santoso",
  ),
  part2(
    2,
    "report",
    "The local council is considering how to improve a public park, square or other open space in your area, and has asked residents to submit reports. Your report should describe how the space is currently used and by whom, assess its main shortcomings, and recommend changes that would benefit the whole community.",
    [
      "Content: penggunaan ruang publik saat ini, penilaian kekurangannya, dan rekomendasi untuk seluruh warga.",
      "Communicative Achievement: laporan formal dan objektif dengan subjudul; rekomendasi yang terukur dan realistis.",
    ],
  ),
  part2(
    3,
    "article",
    "An international magazine is running a series called 'Advice I'm glad I ignored'. Readers are invited to submit articles about a piece of advice they were given but chose not to follow. Describe the advice and the circumstances in which it was given, explain why you decided to ignore it, and reflect on what the experience taught you about advice in general.",
    [
      "Content: nasihat dan situasinya, alasan mengabaikannya, dan refleksi tentang nasihat secara umum.",
      "Communicative Achievement: artikel yang memikat pembaca, dengan pembuka yang kuat, nada personal, dan penutup yang berkesan.",
    ],
  ),
];

// ================= LISTENING =================

// ----- Part 1: Multiple choice (three short extracts) -----

const biography =
  "Interviewer: Your biography of the composer has been praised for its candour. Did you have any qualms about including some of the less flattering material? Author: Qualms, certainly, but not about whether to include it. My concern was always proportion. It's terribly easy, once you've unearthed something scandalous, to let it swallow the rest of the life. A biographer has to resist the temptation to treat the most dramatic episode as the most revealing one. Interviewer: And did the family cooperate? Author: Up to a point. They gave me access to the letters, which was generous, but they drew the line at the diaries. I can't say I blame them, though it does mean there are gaps I've had to acknowledge rather than fill.";

const carFree =
  "Woman: So, a year on, what's your verdict on the car-free centre? Man: I was dead against it, as you know. I was convinced the shops would be deserted. Woman: And? Man: Well, some of the smaller shops did struggle at first, I'm not going to pretend otherwise. But footfall has actually gone up overall, and the cafés are doing a roaring trade. What I'd underestimated was how much more pleasant it is simply to walk around. Woman: I'm glad you've come round. Man: I wouldn't go quite that far. The buses are still hopeless in the evenings, and until that's sorted, people from the outlying villages are effectively shut out.";

const soundArchive =
  "People often ask why we bother preserving recordings of everyday sounds: traffic, factory machinery, the hubbub of a railway station. They assume an archive should be reserved for great performances or historic speeches. But I'd argue that it's precisely the sounds nobody thought worth keeping that tell us most about how people actually lived. We have countless photographs of Victorian streets, for instance, but not one of them can tell us how loud those streets were, or what it was like to try to hold a conversation in them. The irony is that the sounds of our own time are vanishing just as fast. The dial tone, the clatter of a typewriter, the whirr of a cassette rewinding: within a generation, they'll be as remote as the clip-clop of a horse-drawn cab.";

const listen1: Question[] = [
  ...choose(L1, 1, { audio: biography }, [
    ["You hear part of an interview with a biographer. What was the author's main concern about the unflattering material?", ["giving it more weight than it deserved", "upsetting the composer's surviving relatives", "being unable to verify its accuracy"], "My concern was always proportion: jangan sampai skandal menelan seluruh kisah hidup."],
    ["How does the author feel about the family's decision regarding the diaries?", ["understanding, despite the limitations it imposed", "resentful that it was made so late", "relieved, as the diaries added little of value"], "I can't say I blame them, meski ada celah yang harus ia akui."],
  ]),
  ...choose(L1, 2, { audio: carFree }, [
    ["You hear two friends discussing a change in their city. What does the man admit about his earlier opinion?", ["He misjudged the effect on the overall number of visitors.", "He exaggerated the difficulties faced by small shops.", "He was influenced by the woman's arguments."], "Ia yakin toko akan sepi, padahal footfall has actually gone up overall. Kesulitan toko kecil memang terjadi."],
    ["What reservation does the man still have?", ["The scheme disadvantages people who live outside the city.", "The cafés have benefited at the expense of other businesses.", "The centre has become too crowded in the evenings."], "Bus malam buruk sehingga warga desa sekitar effectively shut out."],
  ]),
  ...choose(L1, 3, { audio: soundArchive }, [
    ["You hear a sound archivist talking about his work. What point does he make about everyday sounds?", ["They reveal aspects of daily life that other records cannot.", "They are easier to preserve than recordings of performances.", "They were once considered more valuable than they are now."], "Foto jalanan zaman Victoria tak bisa memberi tahu seberapa bising jalan itu; bunyi sehari-hari tell us most about how people actually lived."],
    ["What does he suggest about the sounds of our own time?", ["They are as much at risk of being lost as those of earlier eras.", "They are already better documented than those of the past.", "They are less interesting than the sounds of earlier periods."], "The irony is that the sounds of our own time are vanishing just as fast."],
  ]),
];

// ----- Part 2: Sentence completion -----

const treeRings =
  "I'd like to tell you about dendrochronology, or tree-ring dating, which is how I've spent most of the last fifteen years. The basic principle is simple. Each year a tree adds a ring of new wood, and because growing conditions vary from year to year, the pattern of wide and narrow rings forms a kind of barcode. By matching the barcode from a piece of timber against a reference sequence, we can often say not just roughly but precisely when the tree was felled, sometimes even the season. Most of my work involves historic buildings. Owners frequently come to us convinced their house is far older than it really is, usually because of a date carved above the fireplace. More often than not, the timber tells a less romantic story. The most exciting project I've worked on, though, was a shipwreck found in an estuary in the north. The oak in its hull turned out to have come not from Britain at all, but from the Baltic, which forced historians to rethink the trade routes of the period. One thing people rarely appreciate is how much depends on the bark edge, the outermost ring. Without it, we can only give a range of dates rather than a single year.";

const forecast =
  "When the first public weather forecasts were published in a British newspaper in the 1860s, they were greeted with a mixture of fascination and ridicule. The man behind them, a naval officer who had been appointed to gather weather data for the benefit of shipping, was convinced that storms could be predicted from telegraphed reports of wind and pressure. He deliberately chose the word 'forecast' to make clear that he was offering a scientific judgement rather than fortune-telling. His early efforts were often wrong, and the newspapers were not slow to point this out. What's less often remembered is that his storm warnings for ships proved remarkably effective, and their suspension after his death provoked an outcry from fishermen and shipowners alike. Today, of course, forecasting relies on supercomputers running models of the entire atmosphere. Yet the fundamental limitation remains the one that dogged those early forecasters: the atmosphere is chaotic, so tiny errors in the initial measurements grow rapidly over time. That's why, despite all our technology, a reliable forecast rarely extends much beyond ten days.";

const SC = "Complete the sentence with a word or short phrase that you hear.";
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
  fill(2, treeRings, "The speaker compares the pattern of wide and narrow rings to a ___.", "barcode", "The pattern of wide and narrow rings forms a kind of barcode.", ["bar code"]),
  fill(2, treeRings, "House owners' mistaken beliefs about age are often based on a date carved above the ___.", "fireplace", "A date carved above the fireplace."),
  fill(2, treeRings, "Without the ___, the speaker can only give a range of dates.", "bark edge", "How much depends on the bark edge, the outermost ring.", ["outermost ring"]),
  fill(3, forecast, "The officer chose the word 'forecast' to distinguish his work from ___.", "fortune-telling", "A scientific judgement rather than fortune-telling.", ["fortune telling", "fortunetelling"]),
  fill(3, forecast, "Stopping the storm warnings led to protests from fishermen and ___.", "shipowners", "An outcry from fishermen and shipowners alike.", ["ship owners", "ship-owners"]),
  fill(3, forecast, "Forecasting is still limited because the atmosphere is ___.", "chaotic", "The atmosphere is chaotic, so tiny errors… grow rapidly over time."),
];

// ----- Part 3: Multiple choice (interview) -----

const deExtinction =
  "Interviewer: With me are Dr Helen Carver, a conservation geneticist, and Simon Achebe, who writes about the ethics of science. Helen, the idea of bringing extinct species back to life has moved from science fiction to something researchers are seriously attempting. How close are we? Helen: Closer than most people realise, but not in the way the headlines suggest. What's being produced isn't a resurrected mammoth. It's an elephant that's been genetically edited to carry certain mammoth traits: thick hair, a layer of fat, tolerance of cold. Whether you call that a mammoth is as much a philosophical question as a scientific one. Simon: And that's where I'd want to slow things down a little. The language of de-extinction implies that extinction is reversible, and I worry about what that does to public attitudes. If people come to believe that lost species can simply be recreated, the urgency of protecting the ones we still have starts to drain away. Helen: I understand that concern, though I'm not sure the evidence supports it. If anything, these projects seem to have drawn attention to conservation, not distracted from it. Interviewer: What about cost? Helen: That's the stronger objection, in my view. The sums involved would fund the protection of a great many living species for years. The projects are largely privately funded, so it isn't a straight trade-off, but the opportunity cost is real. Simon: I'd add that there's a question nobody seems keen to answer: where would these animals actually live? The habitats they evolved for have, in many cases, disappeared along with them. Helen: Which is why the more serious proposals are framed around restoring ecosystems rather than just producing animals. Whether they can deliver that is, frankly, unproven.";

const listen3: Question[] = choose(L3, 3, { audio: deExtinction }, [
  ["What point does Helen make about the animals being created by current research?", ["Whether they count as the extinct species is debatable.", "They are unlikely to survive outside a laboratory.", "They are genetically identical to the extinct species.", "They are being produced faster than expected."], "Whether you call that a mammoth is as much a philosophical question as a scientific one."],
  ["Simon's main concern about the term 'de-extinction' is that it", ["may weaken people's commitment to protecting existing species.", "is too technical for the general public to understand.", "was adopted mainly to attract investors.", "will discourage young people from studying science."], "Jika orang mengira spesies bisa diciptakan ulang, the urgency of protecting the ones we still have starts to drain away."],
  ["How does Helen respond to Simon's concern?", ["She doubts that the available evidence supports it.", "She agrees that it is the strongest objection to the projects.", "She suggests that it applies only to private research.", "She accepts it but argues that the benefits outweigh it."], "I'm not sure the evidence supports it. Ia menyebut biaya, bukan kekhawatiran Simon, sebagai the stronger objection."],
  ["What does Helen consider the most serious objection to the projects?", ["the resources they divert from other conservation work", "the absence of suitable habitats", "the lack of public support", "the involvement of private investors"], "Biaya: dana itu bisa melindungi banyak spesies yang masih hidup; the opportunity cost is real."],
  ["What does Helen say about proposals to restore ecosystems?", ["Their effectiveness has yet to be demonstrated.", "They answer most of Simon's objections.", "They are less ambitious than earlier projects.", "They have attracted more funding than other proposals."], "Whether they can deliver that is, frankly, unproven."],
]);

// ----- Part 4: Multiple matching (two tasks) -----

const mentors =
  "Speaker 1: Margaret ran the newsroom where I got my first job, and she was terrifying. She'd hand back my copy covered in red ink without a word of explanation, and it was up to me to work out what was wrong. At the time I thought she was simply unkind. It's only now, having trained young reporters myself, that I appreciate the faith she was showing in me: she assumed I could solve the problem. I just wish I'd thanked her before she retired. " +
  "Speaker 2: My supervisor at the lab, Dr Ansari, had a habit of introducing me to everyone. Conferences, dinners, even chance meetings in the corridor: I was always 'my brilliant student'. I found it mortifying then, but those introductions led to almost every opportunity I've had since. We're colleagues now, co-authors on several papers, and these days the ideas flow in both directions. " +
  "Speaker 3: Tomás taught me guitar for six years, and what he gave me above all was permission to make mistakes. He'd say that a wrong note played with conviction was better than a right one played timidly. I still believe that on stage. What I'm less sure about now is his insistence that formal theory would kill my creativity. I took him at his word and avoided it for years, and I've had to work very hard since to fill the gaps. " +
  "Speaker 4: When I joined the firm, Rosa was the only other woman among the senior engineers, and she took it upon herself to show me how things really worked: which meetings mattered, whose opinions carried weight, how to get a proposal past the board. None of that was written down anywhere. She moved to Canada about ten years ago, and somehow we drifted apart. I keep meaning to write to her. I really ought to. " +
  "Speaker 5: Mr Okoye was my history teacher, and what I remember is that he never told us what to think. He'd present two historians who completely contradicted each other and make us decide which was more convincing, and why. I'm a teacher myself now, and I've tried to run my classroom the same way, although with thirty-two students and an exam syllabus, it's harder than he made it look.";

const mentorDid = [
  "A. gave them detailed feedback on their weaknesses",
  "B. taught them to weigh up conflicting points of view",
  "C. helped them through a personal crisis",
  "D. made them work out problems for themselves",
  "E. explained how their organisation actually operated",
  "F. introduced them to people who could help their career",
  "G. persuaded them to change career",
  "H. gave them the confidence to risk making mistakes",
];
const mentorNow = [
  "A. try to pass on what they learnt to others",
  "B. still rely on them for guidance",
  "C. regret not having expressed their gratitude",
  "D. feel they never lived up to the mentor's expectations",
  "E. have lost touch and would like to reconnect",
  "F. now work alongside them as an equal",
  "G. resent the pressure they were put under",
  "H. have come to question some of their advice",
];
const T1 = (n: number) => `TASK ONE: Choose from the list (A–H) what Speaker ${n} valued most about their mentor.`;
const T2 = (n: number) => `TASK TWO: Choose from the list (A–H) how Speaker ${n} feels about the relationship now.`;

const listen4: Question[] = [
  pick(L4, 2, { audio: mentors }, T1(1), mentorDid, 3, "Margaret tidak menjelaskan kesalahannya; it was up to me to work out what was wrong. Umpan balik justru tidak rinci (bukan A)."),
  pick(L4, 2, { audio: mentors }, T1(2), mentorDid, 5, "Dr Ansari memperkenalkannya ke semua orang, dan itu membuka hampir semua peluangnya."),
  pick(L4, 2, { audio: mentors }, T1(3), mentorDid, 7, "Permission to make mistakes: nada salah yang dimainkan dengan yakin lebih baik daripada yang benar tetapi ragu."),
  pick(L4, 2, { audio: mentors }, T1(4), mentorDid, 4, "Rosa menunjukkan how things really worked: rapat penting, pendapat siapa yang berpengaruh."),
  pick(L4, 2, { audio: mentors }, T1(5), mentorDid, 1, "Pak Okoye menyajikan dua sejarawan yang saling bertentangan dan meminta murid menilai mana yang lebih meyakinkan."),
  pick(L4, 3, { audio: mentors }, T2(1), mentorNow, 2, "I just wish I'd thanked her before she retired. Ia memang melatih wartawan muda, tetapi perasaannya tentang hubungan itu adalah penyesalan."),
  pick(L4, 3, { audio: mentors }, T2(2), mentorNow, 5, "We're colleagues now, co-authors, and the ideas flow in both directions: setara."),
  pick(L4, 3, { audio: mentors }, T2(3), mentorNow, 7, "What I'm less sure about now is his insistence that formal theory would kill my creativity."),
  pick(L4, 3, { audio: mentors }, T2(4), mentorNow, 4, "We drifted apart. I keep meaning to write to her."),
  pick(L4, 3, { audio: mentors }, T2(5), mentorNow, 0, "Kini ia guru dan berusaha mengajar dengan cara yang sama."),
];

// ================= SPEAKING =================

const speaking1: Question[] = [
  interview(1, "Where are you living at the moment, and what do you like about it?", "I'm living in Malang at the moment, in East Java. What I appreciate most is the pace of life. It's large enough to have everything you need, but it hasn't succumbed to the gridlock you get in Jakarta, and on a clear morning you can see the volcanoes from the end of my street. It's hard to feel too stressed with a view like that."),
  interview(1, "What kind of things do you like to read?"),
  interview(2, "How important is it for you to have a routine in your daily life?", "More than I'd like to admit, actually. I used to pride myself on being spontaneous, but I've noticed that when my days have no structure at all, I fritter away hours without getting anything meaningful done. So these days I keep the mornings fairly rigid and leave the evenings open. It's a compromise between the person I am and the person I'd like to be."),
  interview(2, "If you could spend a year studying anything at all, what would you choose?"),
  interview(3, "Is there a tradition in your country that you think deserves to be better known abroad?", "I'd single out gotong royong, which is the idea of communal mutual help. Whole neighbourhoods turn out to repair a road or help a family rebuild after a flood, without anyone expecting payment. It's not a festival, so it rarely features in travel guides, but I'd argue it says far more about the country than any dance performance put on for tourists."),
];

const speaking2: Question[] = [
  collab(
    1,
    ["a woman fishing alone on a lake at dawn", "a man reading in an empty library", "a hiker standing on a mountain ridge", "an artist painting alone in a studio"],
    "how relaxed the people in two of the pictures seem",
    "imagine that a magazine is publishing an article about the value of spending time alone. Talk together about what aspects of solitude these pictures show. Then decide which picture would be most suitable to accompany the article",
    "Looking at the woman on the lake, she seems utterly at peace. There's that stillness you only get very early in the morning, and I imagine she's there as much for the quiet as for the fish. The man in the library looks absorbed, but not necessarily relaxed; he might be working against a deadline. … Now, for the article. I'd say the pictures show quite different facets of solitude. The hiker suggests a kind of exhilaration, being alone with something vast, whereas the painter represents solitude as a condition for creative work. … I take your point about the hiker being the most striking image, but doesn't it risk implying that you need to climb a mountain to be alone? The library seems more relatable. … All right, if we're agreed that the article is aimed at ordinary readers, shall we go for the library?",
  ),
  collab(
    2,
    ["a robot arm assembling cars in a factory", "people working at shared desks in a co-working space", "a farmer using a drone over a field", "a woman working from a laptop at her kitchen table"],
    "how the people in two of the pictures might be feeling about their work",
    "imagine that these pictures are going to be used in an exhibition about the future of work. Talk together about what each picture suggests about how work is changing. Then decide which picture should open the exhibition",
  ),
  collab(
    3,
    ["a crowded market square", "teenagers skateboarding in a concrete plaza", "older people practising tai chi in a park", "children playing in a public fountain"],
    "what these public spaces might mean to the people using them",
    "imagine that a city council is producing a leaflet to encourage residents to make more use of public spaces. Talk together about what each picture suggests about the value of shared spaces. Then decide which picture would be most effective on the cover of the leaflet",
    "The tai chi group fascinates me. For older people who might otherwise be quite isolated, a park like that offers structure and company, so it may mean far more to them than simply a place to exercise. The skateboarders, on the other hand, have probably appropriated a space that wasn't designed for them at all, which is rather the point: public spaces are at their best when people can reinvent them. … For the leaflet, I'd be wary of the market square. It's vibrant, certainly, but it could put off people who dislike crowds. The fountain is joyful and it cuts across generations; parents would be watching too. … So, unless you feel strongly about the tai chi, shall we settle on the fountain?",
  ),
  collab(
    3,
    ["scaffolding around a historic building being restored", "tourists photographing a famous monument", "an elderly craftsman teaching a young apprentice", "a technician scanning old documents for a digital archive"],
    "what the people in two of the pictures might be trying to achieve",
    "imagine that these pictures are going to be used in a campaign about protecting heritage. Talk together about the different ideas of heritage these pictures represent. Then decide which picture conveys the message of the campaign most powerfully",
  ),
];

const speaking3: Question[] = [
  longTurn(
    1,
    "Why do people enjoy collecting things?",
    ["memories", "a sense of achievement", "connections with other collectors"],
    "I think the impulse to collect is far more widespread than we tend to assume. Most people collect something, even if it's only postcards from places they've visited. For many, the appeal lies in memory: each object acts as a kind of anchor for an experience, and the collection as a whole becomes a sort of autobiography. Then there's the sense of achievement. Completing a set, or tracking down that one elusive item, offers a very tangible satisfaction, which is perhaps why collecting often appeals to people whose work is rather abstract. I'd also mention the social side. Collectors form remarkably close communities, swapping knowledge and trading items, and for some people, that sense of belonging probably matters more than the objects themselves. Having said that, I think there can be a darker side. When the hunt becomes more important than the pleasure, collecting can tip into something close to compulsion. But on the whole, I'd say it's a way of imposing order and meaning on a world that often seems to have neither.",
  ),
  longTurn(2, "How important is it to preserve old buildings?", ["cultural identity", "cost", "the need for new housing"]),
  longTurn(
    3,
    "To what extent should individuals be responsible for tackling climate change?",
    ["personal lifestyle choices", "government policy", "the role of business"],
    "This is a question I find genuinely difficult, because the honest answer is that individuals matter, but far less than we're often encouraged to believe. Granted, personal choices about how we travel, what we eat and how much we consume do add up, and they send signals to the market. But the idea of the individual carbon footprint was, as I understand it, popularised partly by the fossil fuel industry, which tells you something about whose interests it serves. The decisions with the greatest impact, such as how electricity is generated, how cities are planned and how goods are transported, are taken by governments and large companies, not by individuals in a supermarket. This is not to say that personal responsibility is irrelevant. Citizens can vote, campaign and put pressure on businesses, and arguably that's where individual responsibility really lies: not in agonising over a plastic bag, but in demanding systemic change. Ultimately, then, I'd say individuals have a responsibility to act, but primarily as citizens rather than as consumers.",
  ),
  discussion(2, "Some people say that the pace of modern life leaves no time for reflection. What's your view?", "I'd broadly agree, although I think the problem is less the pace itself than the way we fill every spare moment. People in earlier eras often worked longer hours than we do, yet they had more unoccupied time: walking to work, waiting for a bus without a phone. Those gaps were where reflection happened. So perhaps the answer isn't to slow everything down, which isn't realistic, but to protect a few of those empty moments deliberately."),
  discussion(3, "Is it ever right for a government to restrict freedom of expression?"),
  discussion(3, "How far do you think our tastes are shaped by the society we grow up in?", "Far more than most of us would care to admit. We like to think our taste in music or food is a matter of personal discovery, but it's remarkable how closely it tends to track our upbringing, our class and our generation. That said, I wouldn't go as far as saying it's entirely determined. People do develop passions that run counter to everything around them, and travel or simple curiosity can expose us to things our society never offered. I'd put it this way: society deals the cards, but we have some say in how we play them."),
];

// ================= EKSPOR =================

export const c2ProficiencyBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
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
  ],
  taskGroups: [
    { name: "Use of English (Reading and Use of English Part 1–4)", tasks: [P1, P2, P3, P4] },
    { name: "Reading (Reading and Use of English Part 5–7)", tasks: [P5, P6, P7] },
    { name: "Writing", tasks: [W1, W2] },
    { name: "Listening", tasks: [L1, L2, L3, L4] },
    { name: "Speaking", tasks: [S1, S2, S3] },
  ],
};
