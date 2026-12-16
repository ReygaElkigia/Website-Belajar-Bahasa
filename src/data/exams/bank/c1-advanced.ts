import type { Exam, Question } from "../types";
import { mc, place } from "../build";

/**
 * Bank soal Cambridge C1 Advanced. Format mengikuti cambridgeenglish.org:
 * Reading and Use of English 8 bagian, Writing 2 tugas (220–260 kata),
 * Listening 4 bagian, Speaking 4 bagian. Bertahap dari Dasar (≈ B2 kuat) ke
 * Menengah (≈ C1) dan Mahir (≈ C1 kuat/C2). Semua soal ditulis tim Tutur
 * meniru jenis tugas resmi, bukan salinan soal contoh resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

// ---------- Nama tugas resmi (dipakai juga oleh bagian latihan di cambridgeUpper.ts) ----------

export const C1_TASKS = {
  P1: "Part 1: Multiple-choice cloze",
  P2: "Part 2: Open cloze",
  P3: "Part 3: Word formation",
  P4: "Part 4: Key word transformations",
  P5: "Part 5: Multiple choice",
  P6: "Part 6: Cross-text multiple matching",
  P7: "Part 7: Gapped text",
  P8: "Part 8: Multiple matching",
  W1: "Part 1: Essay",
  W2: "Part 2: Letter / Email / Proposal / Report / Review",
  L1: "Part 1: Multiple choice",
  L2: "Part 2: Sentence completion",
  L3: "Part 3: Multiple choice",
  L4: "Part 4: Multiple matching",
  S1: "Part 1: Interview",
  S2: "Part 2: Long turn",
  S3: "Part 3: Collaborative task",
  S4: "Part 4: Discussion",
} as const;

const { P1, P2, P3, P4, P5, P6, P7, P8, W1, W2, L1, L2, L3, L4, S1, S2, S3, S4 } = C1_TASKS;

// ---------- Pembuat soal ----------

/** Pilihan ganda dengan urutan opsi tetap (huruf A–H, nama orang, paragraf). */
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

const SPOTS = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2, 1, 3, 3, 1, 2, 0];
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

export const C1_KWT =
  "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. Write between three and six words, including the word given. Contractions (e.g. don't) count as two words.";

const kwt = (level: Lv, first: string, key: string, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: P4,
  level,
  prompt: `${C1_KWT}\n\n${first}\nKey word: ${key}`,
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

export const C1_ESSAY_CHECK = [
  "Content: membahas DUA dari tiga poin di catatan, lalu menyatakan dengan jelas mana yang lebih penting atau efektif beserta alasannya.",
  "Communicative Achievement: gaya esai formal-akademik yang meyakinkan; opini dari diskusi boleh dipakai, tetapi dengan kata-katamu sendiri.",
  "Organisation: pendahuluan, satu paragraf per poin, kesimpulan; penanda wacana bervariasi (Admittedly, By contrast, On balance).",
  "Language: kosakata C1 (kolokasi, ungkapan penilaian seperti a legitimate concern, prohibitively expensive) dan struktur kompleks.",
  "Panjang 220 sampai 260 kata.",
];

const essay = (level: Lv, context: string, question: string, notes: string[], opinions: string[], which: string, model?: string): Question => ({
  type: "write",
  task: W1,
  level,
  prompt: `Your class has ${context}. You have made the notes below.\n\n${question}\n• ${notes.join("\n• ")}\n\nSome opinions expressed in the discussion:\n${opinions.map((o) => `"${o}"`).join("\n")}\n\nWrite an essay discussing TWO of the points in your notes. You should explain ${which}, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.\n\nWrite your essay in 220–260 words in an appropriate style.`,
  minWords: 220,
  maxWords: 260,
  minutes: 45,
  checklist: C1_ESSAY_CHECK,
  ...(model ? { model } : {}),
});

const part2 = (level: Lv, kind: string, prompt: string, content: string[], model?: string): Question => ({
  type: "write",
  task: W2,
  level,
  prompt: `${prompt}\n\nWrite your ${kind} in 220–260 words in an appropriate style.`,
  minWords: 220,
  maxWords: 260,
  minutes: 45,
  checklist: [
    ...content,
    "Organisation: paragraf jelas sesuai jenis teks dan penghubung yang bervariasi.",
    "Language: kosakata C1 yang tepat dan struktur kompleks dengan sedikit kesalahan.",
    "Panjang 220 sampai 260 kata.",
  ],
  ...(model ? { model } : {}),
});

const SPEAK_LANG = "Language: kosakata dan struktur C1 (ungkapan dugaan, klausa kompleks), bukan kata umum saja.";

const interview = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S1,
  level,
  prompt: `Examiner: "${q}"`,
  speakSeconds: 30,
  checklist: [
    "Menjawab langsung, lalu mengembangkan dengan alasan atau contoh (3 sampai 4 kalimat).",
    "Tenses dan ungkapan sesuai pertanyaan (present perfect, would, I'd imagine…).",
    SPEAK_LANG,
    "Lancar, alami, dan pelafalan jelas.",
  ],
  ...(model ? { model } : {}),
});

const longTurn = (level: Lv, pictures: string[], q1: string, q2: string, model?: string): Question => ({
  type: "speak",
  task: S2,
  level,
  prompt: `Here are three photographs.\n1. ${pictures[0]}\n2. ${pictures[1]}\n3. ${pictures[2]}\n\nCompare TWO of the photographs and say:\n• ${q1}\n• ${q2}\n\nYou have about a minute.`,
  speakSeconds: 60,
  checklist: [
    "Memilih dua foto dan membandingkannya (whereas, while, in contrast), bukan mendeskripsikan satu per satu.",
    "Menjawab KEDUA pertanyaan dengan spekulasi yang dikembangkan.",
    "Ungkapan dugaan yang bervariasi (It may well be that…, I'd imagine…, They're probably…).",
    "Berbicara sekitar satu menit tanpa jeda panjang.",
  ],
  ...(model ? { model } : {}),
});

const collab = (level: Lv, question: string, ideas: string[], decide: string, model?: string): Question => ({
  type: "speak",
  task: S3,
  level,
  prompt: `Talk to your partner for about two minutes (practise alone by discussing each idea and responding to an imaginary partner).\n\n${question}\n- ${ideas.join("\n- ")}\n\nThen you have about a minute to decide: ${decide}`,
  prepSeconds: 15,
  speakSeconds: 180,
  checklist: [
    "Membahas beberapa ide secara mendalam, bukan sekadar mendaftar semuanya.",
    "Interaksi: mengajak, menanggapi, dan mengembangkan ide pasangan (That's a fair point, but…, Shall we move on to…?).",
    "Menyatakan setuju atau tidak setuju dengan sopan dan berargumen.",
    "Mengarah ke keputusan bersama di menit terakhir, tidak harus sepakat sepenuhnya.",
  ],
  ...(model ? { model } : {}),
});

const discuss = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S4,
  level,
  prompt: `Examiner: "${q}"`,
  speakSeconds: 60,
  checklist: [
    "Pendapat jelas di awal jawaban.",
    "Argumen dikembangkan dengan contoh, akibat, atau perbandingan.",
    "Mempertimbangkan sisi lain dan menimbangnya (That said, Admittedly, It depends to some extent on…).",
    "Kosakata abstrak dan kalimat kompleks yang tetap lancar.",
  ],
  ...(model ? { model } : {}),
});

// ================= USE OF ENGLISH =================

// ----- Part 1: Multiple-choice cloze -----

const part1: Question[] = [
  cloze(
    1,
    "The council's decision to close the library has [0] a storm of protest from local residents, many of whom feel they were not properly [1] before the plan was announced.",
    [
      ["provoked", "inflicted", "imposed", "exerted"],
      ["consulted", "negotiated", "deliberated", "conferred"],
    ],
    "Provoke a storm of protest = memicu gelombang protes. Consult somebody = meminta pendapat seseorang; confer harus diikuti with, deliberate dan negotiate tidak cocok dengan orang sebagai objek di sini.",
  ),
  cloze(
    1,
    "Although she had no formal training, Maria had a natural [0] for languages and within two years she had become [1] in Portuguese.",
    [
      ["flair", "habit", "trait", "leaning"],
      ["fluent", "flowing", "vocal", "verbal"],
    ],
    "A flair for something = bakat alami. Fluent in a language = fasih; flowing menggambarkan rambut atau air, vocal dan verbal tidak dipakai dengan in + bahasa.",
  ),
  cloze(
    1,
    "It goes [0] saying that a project of this size will [1] a heavy toll on the small team of volunteers who run it.",
    [
      ["without", "beyond", "beside", "past"],
      ["take", "make", "pay", "put"],
    ],
    "It goes without saying = sudah jelas dengan sendirinya. Take a (heavy) toll on = berdampak berat pada.",
  ),
  cloze(
    2,
    "The minister's remarks were widely [0] as an attempt to [1] attention away from the scandal.",
    [
      ["regarded", "thought", "believed", "held"],
      ["divert", "avert", "convert", "invert"],
    ],
    "Regarded as = dianggap sebagai; thought, believed, held harus diikuti to be. Divert attention (away) from = mengalihkan perhatian; avert berarti mencegah atau memalingkan pandangan.",
  ),
  cloze(
    2,
    "Few would [0] that the new regulations are well-intentioned, but critics argue that they will do little to [1] the root causes of the problem.",
    [
      ["dispute", "object", "oppose", "protest"],
      ["address", "attend", "deal", "cope"],
    ],
    "Dispute that = membantah bahwa (few would dispute = hampir semua setuju); object harus diikuti to, oppose tidak diikuti that. Address a problem = menangani; attend, deal, cope butuh preposisi (to, with).",
  ),
  cloze(
    2,
    "The film [0] a fine line between comedy and tragedy, and it is to the director's [1] that it never tips over into sentimentality.",
    [
      ["treads", "steps", "paces", "strides"],
      ["credit", "favour", "merit", "praise"],
    ],
    "Tread a fine line = berada di batas tipis. It is to somebody's credit that = patut dipuji bahwa; ungkapan ini tetap.",
  ),
  cloze(
    3,
    "Her account of the expedition is meticulously researched, though at times the sheer [0] of detail threatens to [1] the narrative.",
    [
      ["weight", "charge", "freight", "cargo"],
      ["overwhelm", "overtake", "overturn", "overcome"],
    ],
    "The sheer weight of = banyaknya yang membebani. Overwhelm = menenggelamkan atau menguasai; overtake berarti menyalip, overturn membalikkan, overcome mengatasi (rintangan).",
  ),
  cloze(
    3,
    "The company has come under [0] for its handling of customer data, and its chief executive has been at [1] to stress that no financial information was compromised.",
    [
      ["fire", "blame", "charge", "shot"],
      ["pains", "lengths", "efforts", "trouble"],
    ],
    "Come under fire = dikecam. Be at pains to = berusaha keras untuk; lengths dipakai dalam go to great lengths, bukan at lengths.",
  ),
];

// ----- Part 2: Open cloze -----

const part2Open: Question[] = [
  open(1, "She's been working on the report on ___ off for months, whenever she has a spare moment.", "and", "On and off = sesekali, tidak terus-menerus. Ungkapan tetap."),
  open(1, "It was not ___ I read the reviews that I understood why the play was so controversial.", "until", "It was not until … that = baru setelah … (penekanan waktu)."),
  open(1, "The proposal was rejected on the grounds ___ it would cost far too much.", "that", "On the grounds that + klausa = dengan alasan bahwa."),
  open(2, "Much ___ I admire her work, I can't agree with her conclusions.", "as", "Much as = meskipun sangat (konsesi): Much as I admire…"),
  open(2, "There is little, ___ any, evidence to support the claim.", "if", "Little, if any = sedikit, bahkan mungkin tidak ada sama sekali."),
  open(2, "The decision was taken, ___ to say, without consulting the staff.", "needless", "Needless to say = tak perlu dikatakan lagi (sudah bisa ditebak)."),
  open(3, "___ it not for the generosity of a few donors, the gallery would have closed years ago.", "were", "Inversi kalimat bersyarat formal: Were it not for = If it were not for."),
  open(3, "So complex ___ the regulations that few small businesses fully understand them.", "are", "So + kata sifat di awal kalimat diikuti inversi: So complex are the regulations that…"),
];

// ----- Part 3: Word formation -----

const part3: Question[] = [
  form(1, "The new manager is extremely well ___ and has never missed a deadline. (ORGANISE)", "organised", "Well + kata sifat dari past participle: well organised. Ejaan Inggris Britania memakai -ise.", ["organized"]),
  form(1, "There has been a ___ increase in the cost of housing over the past decade. (DRAMA)", "dramatic", "Sebelum kata benda increase dibutuhkan kata sifat: drama menjadi dramatic."),
  form(1, "Many viewers found the comedian's jokes deeply ___ and complained to the broadcaster. (OFFEND)", "offensive", "Setelah deeply dibutuhkan kata sifat: offend menjadi offensive."),
  form(2, "The report highlights the growing ___ of young people from mainstream politics. (ALIEN)", "alienation", "Setelah the growing dan sebelum of dibutuhkan kata benda: alien, alienate, alienation."),
  form(2, "Her ___ to compromise eventually led to the collapse of the talks. (WILLING)", "unwillingness", "Perundingan gagal, jadi maknanya negatif: un- + willing + -ness (kata benda setelah her)."),
  form(2, "The museum's collection is ___ the finest of its kind in Europe. (ARGUE)", "arguably", "Kata keterangan sebelum frasa superlatif: arguably = bisa dibilang."),
  form(3, "Critics have accused the government of ___ the scale of the problem in order to avoid alarming the public. (STATE)", "understating", "Agar publik tidak cemas, pemerintah mengecilkan masalah: under- + state + -ing setelah preposisi of."),
  form(3, "The two theories are not mutually exclusive; in fact, they are entirely ___. (RECONCILE)", "reconcilable", "Kontras dengan mutually exclusive: bisa didamaikan, reconcile + -able."),
];

// ----- Part 4: Key word transformations -----

const part4: Question[] = [
  kwt(1, "I'm sure she didn't mean to upset you.", "HAVE", "She ___ to upset you.", "can't have meant", "Kepastian negatif tentang masa lalu: can't/couldn't have + past participle. Can't dihitung dua kata.", [
    "cannot have meant",
    "couldn't have meant",
    "could not have meant",
  ]),
  kwt(1, "It was a mistake for me to lend him the money.", "SHOULD", "I ___ him the money.", "should not have lent", "Penyesalan tentang masa lalu: should not have + past participle.", ["shouldn't have lent"]),
  kwt(1, "People say the actor is very difficult to work with.", "REPUTED", "The actor ___ very difficult to work with.", "is reputed to be", "Pasif pelaporan: be reputed to + verb = konon."),
  kwt(2, "I didn't realise how much work was involved until I started.", "IDEA", "Until I started, I ___ how much work was involved.", "had no idea", "Didn't realise = had no idea. Past perfect karena terjadi sebelum ia mulai.", ["had not got any idea", "didn't have any idea", "did not have any idea"]),
  kwt(2, "It is unlikely that the prime minister will resign.", "LIKELIHOOD", "There is ___ the prime minister resigning.", "little likelihood of", "Unlikely = there is little likelihood of + -ing.", ["not much likelihood of", "very little likelihood of"]),
  kwt(2, "People believe that the painting was stolen in the 1970s.", "BELIEVED", "The painting ___ stolen in the 1970s.", "is believed to have been", "Pasif pelaporan untuk kejadian lampau: is believed to have been + past participle."),
  kwt(3, "As soon as she arrived, the meeting started.", "SOONER", "No ___ than the meeting started.", "sooner had she arrived", "No sooner … than diikuti inversi past perfect: No sooner had she arrived than…"),
  kwt(3, "Everyone was surprised when Tom won the award.", "CAME", "Tom's winning the award ___ everyone.", "came as a surprise to", "Come as a surprise to somebody = mengejutkan seseorang.", ["came as a big surprise to", "came as a complete surprise to", "came as a great surprise to"]),
];

// ================= READING =================

// ----- Part 5: Multiple choice -----

const genius = `The myth of the lone genius

Every few years a biography appears that recasts some celebrated breakthrough as the triumph of a solitary mind. The formula seldom varies: an unconventional thinker, dismissed by the establishment, labours in obscurity until a flash of insight changes everything. It makes for gripping reading, and publishers are well aware of it. What it rarely makes for is accurate history.

Anyone who has spent time in a modern laboratory will recognise how misleading this picture is. Research today is overwhelmingly collaborative: papers routinely carry dozens of names, and even the most original ideas tend to emerge from conversations in corridors rather than from a single person staring at a blackboard. Yet the habit of crediting one individual persists, partly because prizes and promotions depend on it, and partly because a story with a hero is simply easier to tell.

It would be tempting to conclude that the lone genius is a modern invention, a by-product of celebrity culture. The historical record suggests otherwise. Scientists of earlier centuries were every bit as dependent on correspondents, assistants and instrument-makers as their successors are today; the difference is that those contributors were seldom acknowledged, and their names have largely vanished. In that sense, the myth is less a distortion of the past than a faithful reflection of whom the past chose to remember.

None of this is to deny that some individuals possess exceptional ability. The danger lies elsewhere. When young researchers absorb the idea that real discoveries are made alone, they may come to regard asking for help as a sign of weakness, or to guard their ideas jealously in the hope of claiming sole credit. Ironically, these are precisely the habits most likely to stifle the kind of breakthrough they aspire to.`;

const translator = `On not being invisible

For most of my working life I accepted, without much thought, the received wisdom that a good translation is one in which the translator disappears. Readers, I was told, should be able to forget that the novel in their hands was ever written in another language. Praise, when it came, took the form of a compliment I learnt to treasure: 'It doesn't read like a translation.'

I have come to distrust that compliment, or at least to wonder what it conceals. A text that reads as though it had been written in English has, almost by definition, been made to conform to English expectations: its rhythms smoothed, its idioms swapped for familiar equivalents, its stranger turns of phrase quietly ironed out. Something is gained in fluency, but something is lost too, and what is lost is frequently the very quality that made the original worth translating.

This is not an argument for clumsiness. A translation that is merely awkward does the original no favours, and there is a certain kind of literal rendering that hides behind 'faithfulness' to excuse a lack of craft. The challenge is subtler: to produce English that is fully alive while allowing the reader to sense, now and then, that they are standing on unfamiliar ground. Readers, in my experience, are far more willing to tolerate that sensation than publishers tend to assume.

What has changed most is my sense of whose voice the reader is hearing. I used to think of myself as a pane of glass. I now think of myself as something closer to a musician performing a score: bound by what is on the page, certainly, but making choices at every bar that another performer would make differently. To pretend otherwise is not modesty; it is a kind of misrepresentation.`;

const part5: Question[] = [
  ...choose(P5, 2, { passage: genius }, [
    [
      "What does the writer suggest about the biographies described in the first paragraph?",
      ["They put a satisfying story before historical accuracy.", "They are mostly written by people with no scientific training.", "They have become less popular with publishers in recent years.", "They tend to underestimate how difficult scientific work is."],
      "It makes for gripping reading… What it rarely makes for is accurate history: cerita yang memikat lebih diutamakan daripada ketepatan sejarah.",
    ],
    [
      "In the third paragraph, the writer argues that the myth of the lone genius",
      ["mirrors the way earlier societies recorded achievement.", "originated with the rise of modern celebrity culture.", "was deliberately promoted by scientists of earlier centuries.", "has been disproved by recent historical research."],
      "A faithful reflection of whom the past chose to remember. Penulis justru menolak gagasan bahwa mitos ini lahir dari budaya selebritas.",
    ],
    [
      "What is the writer's main concern in the final paragraph?",
      ["The myth may encourage behaviour that hinders discovery.", "Exceptional individuals are receiving too little recognition.", "Young researchers are becoming overly dependent on others.", "Scientific prizes are being awarded unfairly."],
      "Peneliti muda bisa enggan minta tolong dan menyimpan ide sendiri, justru kebiasaan yang most likely to stifle the kind of breakthrough they aspire to.",
    ],
  ]),
  ...choose(P5, 3, { passage: translator }, [
    [
      "Why does the writer mention the compliment 'It doesn't read like a translation'?",
      ["to introduce a standard of quality the writer has since come to doubt", "to show how rarely the writer's work was praised", "to illustrate a criticism often made by readers", "to explain why the writer chose to become a translator"],
      "Paragraf kedua dibuka dengan I have come to distrust that compliment: pujian itu adalah ukuran mutu yang kini dipertanyakan.",
    ],
    [
      "What does the writer say about translations that read as though they were written in English?",
      ["Their smoothness may come at the expense of what is distinctive in the original.", "They are usually the result of insufficient research.", "They are easier to produce than more literal versions.", "They tend to be less popular with readers."],
      "Something is gained in fluency, but… what is lost is frequently the very quality that made the original worth translating.",
    ],
    [
      "In the third paragraph, the writer is careful to",
      ["distinguish the approach being proposed from mere literalism.", "admit that publishers' assumptions about readers are justified.", "defend translators who value faithfulness above all else.", "suggest that awkwardness can be a deliberate artistic choice."],
      "This is not an argument for clumsiness: penulis membedakan gagasannya dari terjemahan harfiah yang canggung. Soal penerbit, ia justru tidak setuju.",
    ],
  ]),
];

// ----- Part 6: Cross-text multiple matching -----

const remote = `Remote working: four views

A  Priya Raman, economist
Whatever its critics may claim, the data on output are now fairly unambiguous: in most office-based sectors, people working from home produce at least as much as they did before, and often more. That is not to say the arrangement is cost-free. Those who stand to lose most are recent graduates, who once picked up the unwritten rules of their profession simply by overhearing more experienced colleagues. Managers, meanwhile, will have to abandon the comfortable habit of equating visibility with commitment and learn to assess people on what they actually deliver. Whether they like it or not, there is no going back: employees who have tasted flexibility will not surrender it lightly.

B  Tom Hadley, journalist
Early surveys suggested a surge in efficiency, but those findings deserve rather more scepticism than they have received. Much of the apparent gain came from longer hours rather than better work, and more recent studies paint a far more mixed picture. Where I part company with many commentators is over the supposed plight of junior staff. In my experience, younger employees have been among the main beneficiaries: freed from long, expensive commutes and from the performative busyness of the open-plan office, many have flourished. In any case, the debate about a return to the office is largely academic. Remote and hybrid work are now so embedded in employees' expectations that reversing them would be all but impossible.

C  Anna Kowalczyk, organisational psychologist
It is too early to say with any confidence whether remote work makes people more productive; the measures we rely on are crude, and the results so far point in different directions. What does seem clear is that those at the start of their careers are paying a price. Without the casual conversations that happen around a shared desk, they are slower to build networks and slower to learn. The answer, I would argue, is for managers to schedule far more frequent one-to-one check-ins, even if this feels like closer supervision. Either way, the genie is out of the bottle: the five-day office week is unlikely ever to return as the norm.

D  Marcus Bell, business consultant
Productivity, by most of the measures companies actually use, has held up remarkably well and in many cases improved. The cost has been borne disproportionately by the least experienced, who miss out on the informal mentoring that used to happen almost by accident. Much of the friction I see stems from managers who still judge their teams by how busy they look rather than by the results they achieve; until that changes, remote arrangements will continue to breed mistrust. That said, I suspect the pendulum will swing back further than many expect. As firms tighten their belts, the pressure to bring people back to their desks for most of the week will become hard to resist.`;
const remoteOpts = ["A (Priya Raman)", "B (Tom Hadley)", "C (Anna Kowalczyk)", "D (Marcus Bell)"];

const part6: Question[] = [
  pick(P6, 2, { passage: remote }, "Which commentator shares B's view of the evidence about productivity?", remoteOpts, 2, "B meragukan data efisiensi (more mixed picture); C juga berkata hasilnya point in different directions. A dan D yakin produktivitas naik."),
  pick(P6, 2, { passage: remote }, "Which commentator has a different opinion from the others about how remote work has affected younger employees?", remoteOpts, 1, "A, C, dan D berkata karyawan muda dirugikan; hanya B yang menyebut mereka among the main beneficiaries."),
  pick(P6, 3, { passage: remote }, "Which commentator expresses a similar view to D about what managers need to change?", remoteOpts, 0, "D: manajer harus menilai hasil, bukan kesibukan yang terlihat. A: stop equating visibility with commitment, assess people on what they deliver. C justru menyarankan pengawasan lebih rapat."),
  pick(P6, 3, { passage: remote }, "Which commentator takes a different view from A on whether the shift to remote working is permanent?", remoteOpts, 3, "A, B, dan C yakin perubahan ini tak bisa dibalik; D menduga the pendulum will swing back."),
];

// ----- Part 7: Gapped text -----

const darkSky = `When the parish council of a small hill village voted to switch off its street lights after midnight, the decision was taken largely to save money. Few residents imagined that, within five years, the village would be attracting visitors from across the country.

[1]

The turning point came when a local amateur astronomer, Ruth Akers, began holding informal stargazing evenings on the village green. At first, a handful of neighbours came along out of curiosity. Before long, word had spread, and coaches were arriving from cities where the Milky Way has not been visible for generations.

[2]

Not everyone has welcomed the attention. Some residents complain about cars parked along narrow lanes late at night, and a few argue that the village has sacrificed its tranquillity for the sake of tourism. Akers is sympathetic but unrepentant.

[3]

She may well be right. Several neighbouring villages are now considering similar schemes, and the county council has begun replacing its harsher street lamps with shielded, warmer lights that direct their glow downwards.`;
const darkSkyOpts = [
  "A. 'People talk as though darkness were something we've lost,' she says, 'but it's actually something we've regained. If that brings a few more cars, it seems a small price to pay for being able to show a child the sky as our grandparents saw it.'",
  "B. Unfortunately, the scheme was abandoned after a single winter, when residents complained that the lanes had become too dangerous to walk along at night.",
  "C. There was, admittedly, some initial resistance. Older residents in particular worried that dark streets would encourage crime, and one councillor resigned in protest. In the event, recorded crime in the village has fallen slightly, although nobody is quite sure why.",
  "D. The surge in interest has transformed the local economy. The village pub now opens late on clear nights, and two farms have converted outbuildings into accommodation for visiting astronomers, some of whom arrive with telescopes worth more than a small car.",
];

const mending = `Behind an unmarked door in the basement of the university library, Elena Moss spends her days repairing books that most people would have thrown away. Some arrive in pieces; others have been nibbled by insects or warped by a century of damp. Her task, as she puts it, is 'to give them another two hundred years'.

[1]

That philosophy sets her apart from an earlier generation of conservators, who thought nothing of replacing a worn binding with a handsome new one or bleaching away the stains on a page. The results were often beautiful. They were also, in Moss's view, a kind of vandalism.

[2]

This insistence on restraint can frustrate the library's visitors, who sometimes expect a restored book to look new. Moss is used to explaining that a book which looks untouched has usually lost something.

[3]

Increasingly, it is a view shared well beyond her workshop. Museums and archives that once commissioned extensive restorations now favour what conservators call 'minimal intervention', and several have begun the painstaking work of undoing repairs made fifty years ago.`;
const mendingOpts = [
  "A. 'Bleaching a page may make it prettier,' she says, 'but a stain tells you something. It might show that a book was read by candlelight, or carried through a flood. Remove it and you remove part of the book's history.'",
  "B. To do so, she follows two strict rules. Every repair must be reversible, so that future conservators with better techniques can undo it, and every material she adds must be distinguishable, to a trained eye at least, from the original. What she does not attempt is to make a book look new.",
  "C. Moss trained originally as a chemist and only discovered conservation by chance, when a friend asked her to help rescue a collection of flood-damaged letters.",
  "D. Most visitors, she says, come round once the reasoning is explained. 'Nobody would want a medieval cathedral scrubbed until it looked as if it had been built last week. Why should a book be any different?'",
];

const gapQ = (n: number) => `Which paragraph (A–D) fits gap [${n}]? There is one extra paragraph which you do not need to use.`;

const part7: Question[] = [
  pick(P7, 2, { passage: darkSky }, gapQ(1), darkSkyOpts, 2, "Sebelum The turning point came perlu tahap awal: penolakan warga ketika lampu dimatikan (C). B bertentangan dengan isi teks (skema itu tidak dihentikan)."),
  pick(P7, 2, { passage: darkSky }, gapQ(2), darkSkyOpts, 3, "Setelah rombongan bus berdatangan, D menjelaskan dampaknya pada ekonomi desa; Not everyone has welcomed the attention lalu menampilkan sisi negatifnya."),
  pick(P7, 2, { passage: darkSky }, gapQ(3), darkSkyOpts, 0, "Sympathetic but unrepentant dibuktikan oleh kutipan Akers di A, dan She may well be right menanggapi kutipan itu."),
  pick(P7, 3, { passage: mending }, gapQ(1), mendingOpts, 1, "To do so merujuk ke 'give them another two hundred years', dan aturan di B adalah that philosophy yang disebut sesudahnya."),
  pick(P7, 3, { passage: mending }, gapQ(2), mendingOpts, 0, "A menyebut bleaching yang baru saja dikritik sebagai vandalisme, lalu This insistence on restraint merangkum sikap Moss."),
  pick(P7, 3, { passage: mending }, gapQ(3), mendingOpts, 3, "D melanjutkan reaksi pengunjung, dan it is a view shared well beyond her workshop merujuk pada pandangan dalam kutipan itu. C tidak tersambung ke gagasan mana pun."),
];

// ----- Part 8: Multiple matching -----

const founders = `Starting out: four business founders

A  Lena Fischer, refill shop
I'd worked in retail for years, so the practical side held few surprises. What I hadn't anticipated was how lonely it would be. In a large company there is always someone to bounce ideas off; as a sole trader, every decision lands on your desk, and there's nobody to share the blame when things go wrong. Joining a network of local business owners made an enormous difference. We meet once a month, and half the value lies simply in discovering that everyone else is wrestling with the same problems.

B  Kwame Asante, app developer
My biggest mistake was assuming that a good product would sell itself. I spent eighteen months perfecting the app and almost nothing on marketing, and when we launched, hardly anyone noticed. It was humbling. If I were starting again, I'd release a rough version far earlier and let users tell me what to improve, rather than guessing in isolation. These days I'm almost suspicious of anything that feels finished.

C  Sofia Marín, bakery
People warned me that borrowing from family was a recipe for disaster, and I can see why. In my case, though, it worked out well, largely because we drew up a formal agreement from the outset, just as we would have done with a bank. The money was the easy part. Much harder was learning to delegate. For the first two years I insisted on doing every early shift myself, and I came close to burning out before I accepted that my staff could do the job perfectly well without me.

D  Hamid Rahimi, cycle courier firm
I set up the business almost by accident. I was delivering parcels for another company and kept noticing how many clients complained about late deliveries, so I offered a few of them a more reliable service on my own account. Growth since then has been steady rather than spectacular, and that suits me. Several investors have approached us, but I've turned them all down; I'd rather expand slowly than answer to people whose priorities might not match mine.`;
const foundersOpts = ["A (Lena Fischer)", "B (Kwame Asante)", "C (Sofia Marín)", "D (Hamid Rahimi)"];

const turning = `Turning points: four researchers

A  Ecologist
For years I measured things that were easy to measure. Then a farmer I was interviewing pointed out, quite politely, that my sampling dates coincided with the one week each year when his fields looked least like themselves. It was a salutary lesson in how much local knowledge academics overlook, and I've built conversations with land managers into every project since.

B  Physicist
The experiment that defined my career was, by any conventional measure, a failure. We were trying to confirm a prediction and spent three years getting results that stubbornly refused to cooperate. Only when a new doctoral student asked, with the naivety of the newcomer, whether the prediction itself might be wrong did we start to make progress. I've tried ever since to make sure the most junior people in the room feel able to ask awkward questions.

C  Historian
I'd always worked alone in archives, and I was rather proud of it. A grant that required me to collaborate with computer scientists struck me at first as an imposition. I was wrong. Their methods allowed us to trace patterns across thousands of letters that I could never have read in a lifetime, although I'd still insist that it takes a historian to know which patterns matter.

D  Psychologist
The turning point for me was a failed replication. A finding I had built much of my early work on simply didn't hold up when another lab repeated the study with a larger sample. It was painful, but it changed how I work: I now publish my methods before collecting any data, so that nobody, including me, can be tempted to adjust the analysis after the event.`;
const turningOpts = ["A (Ecologist)", "B (Physicist)", "C (Historian)", "D (Psychologist)"];

const part8: Question[] = [
  pick(P8, 2, { passage: founders }, "Which person regrets not seeking feedback from customers earlier?", foundersOpts, 1, "Kwame kini akan merilis versi kasar lebih awal and let users tell me what to improve."),
  pick(P8, 2, { passage: founders }, "Which person describes the benefit of contact with others in a similar position?", foundersOpts, 0, "Lena bergabung dengan jaringan pemilik usaha lokal; nilainya adalah tahu bahwa yang lain menghadapi masalah serupa."),
  pick(P8, 2, { passage: founders }, "Which person found it difficult to hand over responsibility to others?", foundersOpts, 2, "Sofia: Much harder was learning to delegate; ia hampir kelelahan karena mengerjakan semua shift pagi sendiri."),
  pick(P8, 3, { passage: turning }, "Which researcher was initially reluctant to take part in a particular kind of partnership?", turningOpts, 2, "Sejarawan itu menganggap kolaborasi dengan ilmuwan komputer an imposition, lalu mengakui I was wrong."),
  pick(P8, 3, { passage: turning }, "Which researcher now takes steps to guard against their own possible bias?", turningOpts, 3, "Psikolog itu menerbitkan metodenya sebelum mengumpulkan data agar nobody, including me, bisa mengubah analisis."),
  pick(P8, 3, { passage: turning }, "Which researcher made progress thanks to a question from someone less experienced?", turningOpts, 1, "Kemajuan datang ketika a new doctoral student bertanya apakah prediksinya yang salah. Di A, yang membantu adalah petani, bukan orang yang kurang berpengalaman di bidangnya."),
];

// ================= WRITING =================

const writing1: Question[] = [
  essay(
    1,
    "attended a panel discussion on what governments can do to encourage people to lead healthier lives",
    "Which measure would be most effective?",
    ["taxes on unhealthy food and drink", "free public sports facilities", "health education in schools"],
    ["Taxes simply punish families who are already struggling.", "If facilities were free, far more people would use them.", "Habits that last a lifetime are formed in childhood."],
    "which measure would be more effective",
    "Governments around the world are grappling with rising rates of obesity and related illnesses, and there is no shortage of proposed remedies. Two of the most frequently discussed are taxing unhealthy food and drink and providing free sports facilities. In my view, the former is likely to prove considerably more effective.\n\nAdmittedly, free facilities have obvious appeal. Gym membership and swimming lessons can be prohibitively expensive, and removing that barrier might encourage some people to become more active. However, cost is rarely the only obstacle. Long working hours, family commitments and simple lack of motivation mean that many of those who would benefit most are unlikely to take advantage of facilities, however accessible they may be. There is a real risk that the money would largely subsidise people who already exercise.\n\nTaxes on sugary drinks and heavily processed snacks, by contrast, influence the choices of everyone, every day, without requiring any special effort. Where such measures have been introduced, manufacturers have often responded by reducing the sugar content of their products, so the benefits extend even to consumers who never change their habits. Critics argue that these taxes hit low-income families hardest, and this is a legitimate concern. Yet it could be addressed by using the revenue to make fresh fruit and vegetables cheaper.\n\nOn balance, therefore, I believe that taxation offers the most practical way of improving public health, provided that it is designed fairly and its proceeds are reinvested in healthier alternatives.",
  ),
  essay(
    2,
    "listened to a radio debate about how museums and galleries could attract more young visitors",
    "Which approach would be most successful?",
    ["interactive exhibitions", "free entry for under-25s", "a stronger presence on social media"],
    ["Young people don't want to stand and stare at things behind glass.", "Price isn't the problem; relevance is.", "If it isn't online, it doesn't exist for most teenagers."],
    "which approach would be more successful",
  ),
  essay(
    3,
    "attended a lecture on how societies can protect minority languages and cultures",
    "Which action would do most to protect them?",
    ["teaching minority languages in schools", "broadcasting and publishing in those languages", "public funding for traditional festivals and crafts"],
    ["A language that isn't used at school is a language children abandon.", "Young people need to hear their language in the media they actually consume.", "Festivals risk turning living cultures into tourist attractions."],
    "which action would do more to protect minority languages and cultures",
    "When a language disappears, it takes with it a store of knowledge, humour and ways of seeing the world that can never be fully recovered. It is therefore encouraging that many governments now accept some responsibility for protecting minority languages. The question is where their efforts should be concentrated. Of the options available, I would argue that teaching these languages in schools would achieve considerably more than expanding broadcasting and publishing.\n\nThe case for the media is not without merit. Teenagers are unlikely to value a language they never hear outside their grandparents' kitchen, and radio stations, television channels and online content in that language can lend it a certain prestige. However, media of this kind largely serves people who already speak the language. It does little to create new speakers, and without them, even the best-funded channel will eventually lose its audience.\n\nSchools, on the other hand, reach every child, including those whose parents have stopped using the language at home. Where a minority language is used as a medium of instruction rather than merely taught for an hour a week, children tend to become genuinely fluent, and the language comes to be associated with education and opportunity rather than with poverty or the past. This shift in status is arguably as important as fluency itself.\n\nUltimately, a language survives only if children speak it. For that reason, investment in classrooms and teachers should take priority, with broadcasting playing a valuable but supporting role.",
  ),
];

const writing2: Question[] = [
  part2(
    1,
    "review",
    "You see this announcement on a website about films and television.\n\nDocumentaries that matter\nWe are looking for reviews of a documentary film or series that made you think differently about an issue. Describe the documentary, explain what made it effective and say who you would recommend it to.",
    [
      "Content: mendeskripsikan dokumenter, menjelaskan mengapa efektif, dan untuk siapa direkomendasikan.",
      "Communicative Achievement: gaya ulasan yang hidup dan menilai, bukan sekadar meringkas isi.",
    ],
  ),
  part2(
    2,
    "proposal",
    "The principal of your college wants to improve student well-being and has invited students to submit proposals. In your proposal, you should explain what pressures students currently face, suggest two changes the college could make, and say how these changes would benefit students.",
    [
      "Content: menjelaskan tekanan yang dihadapi mahasiswa, dua usulan perubahan, dan manfaatnya.",
      "Communicative Achievement: gaya proposal formal dan persuasif, ditujukan kepada kepala kampus.",
      "Subjudul yang jelas (Introduction, Current pressures, Recommendations, Conclusion).",
    ],
    "Introduction\nThe purpose of this proposal is to outline the main pressures affecting students at our college and to recommend two practical measures that would improve their well-being.\n\nCurrent pressures\nIn conversations with classmates across several departments, two concerns came up repeatedly. The first is the clustering of deadlines: because assignments for different subjects are set independently, students frequently find that three or four major pieces of work are due in the same week. The second is a lack of quiet space. The library is overcrowded at lunchtime, and many students who live in shared accommodation have nowhere peaceful to study at home.\n\nRecommendations\nFirstly, I would suggest introducing a shared assessment calendar, so that heads of department can see when other subjects have set deadlines and spread the workload more evenly. This would cost virtually nothing, yet it could significantly reduce the peaks of stress that many students currently experience.\n\nSecondly, the college could convert one of the underused seminar rooms on the second floor into a silent study area, open until nine in the evening. Even a modest space of this kind would give students who struggle to work at home a calm environment in which to concentrate.\n\nConclusion\nNeither measure would require major investment, but together they would address two of the most common sources of anxiety among students. I am confident that, if implemented, they would lead not only to happier students but also to better results.",
  ),
  part2(
    2,
    "letter",
    "You have read in your local newspaper that the council plans to close the community centre in your area and sell the building. Write a letter to the editor of the newspaper, explaining what the centre offers local people, why you believe closing it would be a mistake, and what alternatives the council should consider.",
    [
      "Content: menjelaskan manfaat pusat komunitas, alasan penutupan adalah kesalahan, dan alternatifnya.",
      "Communicative Achievement: surat formal kepada redaksi yang tegas tetapi sopan (Dear Sir or Madam, Yours faithfully).",
    ],
  ),
  part2(
    3,
    "report",
    "An international volunteering organisation is planning to send volunteers to your area and has asked you to write a report. In your report, you should describe the kinds of voluntary work that are most needed locally, evaluate any difficulties volunteers might face, and recommend how the organisation could prepare them.",
    [
      "Content: jenis kerja sukarela yang paling dibutuhkan, penilaian kesulitan, dan rekomendasi persiapan.",
      "Communicative Achievement: laporan formal dan objektif dengan subjudul dan tujuan di pendahuluan.",
    ],
  ),
];

// ================= LISTENING =================

// ----- Part 1: Multiple choice (three extracts) -----

const speakingCourse =
  "Woman: So what did you make of the public speaking course? Man: Better than I'd feared, to be honest. I'd assumed it would be one of those sessions where you're made to stand up and perform in front of a room full of strangers on the very first morning. Woman: And it wasn't? Man: Not at all. The trainer spent most of the first day getting us to listen to recordings of ourselves, which was excruciating, but incredibly revealing. I had no idea how often I trail off at the end of sentences. Woman: I'm thinking of signing up for the next one. Man: You should. Just don't expect instant results. It's the kind of thing that only starts to pay off once you've been practising for a few weeks.";

const adaptation =
  "Man: Have you watched the new adaptation of The Salt Road? Woman: I've seen the first three episodes. I can't decide whether I like it. Man: I thought they'd taken far too many liberties with the plot. Woman: Oddly enough, that didn't bother me. A novel and a series are different animals; you can't just film the book page by page. What I found harder to forgive was what they'd done to the narrator. In the novel he's this quiet, watchful figure, and they've turned him into a wisecracking hero. Man: Well, I suppose they needed someone to carry the series. Woman: Perhaps. But it changes the whole tone. The book's power comes from what he doesn't say.";

const birdSurvey =
  "Woman: Have you had a chance to look at the volunteer data from the garden bird survey? Man: I have, and I'll admit I was sceptical going in. I assumed amateurs would make far too many identification errors for the results to be usable. Woman: And? Man: Errors there certainly are, but across such a large sample they tend to cancel each other out. What concerns me more is where the volunteers live. They're overwhelmingly in leafy suburbs, so we've got almost nothing from inner cities or remote farmland. Woman: That's a fair point, though it's hardly unique to this survey. Man: No, but it does mean we should be careful about claiming the trends apply to the whole country.";

const listen1: Question[] = [
  ...choose(L1, 1, { audio: speakingCourse }, [
    ["You hear two colleagues talking about a course. What had the man expected the course to be like?", ["intimidating from the very start", "too basic for someone of his level", "focused mainly on theory"], "Ia mengira akan disuruh tampil di depan orang asing pada pagi pertama: menegangkan sejak awal."],
    ["What does the man advise the woman to do?", ["be patient about seeing progress", "practise before the course begins", "ask for a different trainer"], "Don't expect instant results; hasilnya baru terasa setelah berlatih beberapa minggu."],
  ]),
  ...choose(L1, 2, { audio: adaptation }, [
    ["You hear two friends discussing a television series. What do they disagree about?", ["whether changes to the plot are acceptable", "the quality of the original novel", "how many episodes the series should have"], "Pria mengeluh plot terlalu banyak diubah; wanita berkata that didn't bother me."],
    ["The woman's main criticism of the series is that", ["a central character has been fundamentally altered.", "the story moves too slowly.", "the acting is uneven."], "Narator yang pendiam diubah menjadi pahlawan yang suka melucu, dan itu changes the whole tone."],
  ]),
  ...choose(L1, 3, { audio: birdSurvey }, [
    ["You hear two researchers discussing a survey. What was the man initially doubtful about?", ["the accuracy of the volunteers' identifications", "the number of volunteers taking part", "the willingness of volunteers to submit data"], "I assumed amateurs would make far too many identification errors."],
    ["What does the man now see as the main weakness of the survey?", ["It does not represent all types of habitat.", "Its sample is too small to be reliable.", "Its methods differ from those of earlier surveys."], "Relawan kebanyakan tinggal di pinggiran kota yang hijau, jadi hampir tak ada data dari pusat kota atau lahan pertanian terpencil. Sampelnya justru besar."],
  ]),
];

// ----- Part 2: Sentence completion -----

const dialects =
  "Hello, I'm Clare, and for the past four years I've been working on a project recording the dialects of fishing communities along the east coast. When we started, we assumed the biggest challenge would be persuading older people to talk to us. In fact, most were delighted to be asked. The real difficulty turned out to be background noise, since many of the best conversations happened on the quayside, with gulls and boat engines competing for attention. We ended up investing in directional microphones, which made an enormous difference. One thing that struck me early on was how much of the vocabulary relates to the weather. There are something like thirty different words for types of fog, many of which have no equivalent in standard English. Perhaps the most rewarding outcome has been the reaction of younger residents. We expected them to be indifferent, but several schools have used our recordings in history lessons, and a group of teenagers has started a podcast in the local dialect.";

const heat =
  "I'd like to talk about something that affects almost everyone who lives in a city, often without their realising it: the urban heat island effect. On a still summer night, a city centre can be as much as seven degrees warmer than the surrounding countryside. The reasons are fairly well understood. Dark surfaces such as asphalt absorb heat during the day and release it slowly after sunset, and tall buildings trap that warmth at street level. What's less widely appreciated is the human cost. Heatwaves are among the deadliest natural hazards in Europe, and the victims are disproportionately elderly people living alone in upper-floor flats. Planting trees is the obvious response, and it works, but trees take decades to mature. In the meantime, some of the most promising results have come from something far more mundane: painting roofs white. In one trial, it lowered indoor temperatures in top-floor flats by around two degrees. We're now looking at whether the same approach could work on pavements, although there are concerns about glare for pedestrians.";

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
  fill(2, dialects, "Clare says the main difficulty during recording turned out to be ___.", "background noise", "Persuading older people adalah dugaan awal; the real difficulty turned out to be background noise.", ["noise"]),
  fill(2, dialects, "Clare mentions that there are around thirty words for different kinds of ___.", "fog", "Thirty different words for types of fog. Weather adalah kategori umumnya, bukan jawaban."),
  fill(2, dialects, "A group of teenagers has started a ___ in the local dialect.", "podcast", "A group of teenagers has started a podcast. History lessons adalah penggunaan rekaman oleh sekolah."),
  fill(3, heat, "On a still summer night, a city centre can be up to ___ warmer than the countryside.", "seven degrees", "As much as seven degrees warmer. Two degrees adalah hasil uji coba atap putih.", ["7 degrees", "seven", "7"]),
  fill(3, heat, "The speaker says that those most at risk are elderly people living alone in ___.", "upper-floor flats", "Disproportionately elderly people living alone in upper-floor flats.", ["upper floor flats", "upper-floor flat", "upper floor flat"]),
  fill(3, heat, "One concern about painting pavements white is ___ for pedestrians.", "glare", "There are concerns about glare for pedestrians."),
];

// ----- Part 3: Multiple choice (interview or discussion) -----

const canteen =
  "Interviewer: My guest today is Hannah Okafor, who two years ago closed her award-winning restaurant to run the kitchen of a primary school. Hannah, most people would see that as a step down. Hannah: I know, and I'd be lying if I said I hadn't had moments of doubt. But the restaurant had started to feel like a treadmill. We were cooking for the same sort of people every night, and I'd begun to wonder who it was really for. Interviewer: What's the biggest difference? Hannah: The budget, obviously. I have a little over a pound per child per meal, which concentrates the mind wonderfully. But the real shock was the paperwork. Every ingredient has to be traced and every allergen recorded, and there's no team of managers to do it for you. Interviewer: And the children? Are they won over? Hannah: Some are, some aren't. I made the mistake early on of introducing too many new dishes at once, and a lot of food came back untouched. Now I slip one unfamiliar thing onto the menu each week alongside something they know. It's slower, but it works. Interviewer: Would you ever go back? Hannah: Never say never. But I'd find it very hard now to cook food that only a few people can afford.";

const handwriting =
  "Interviewer: With me are Julia Marsh, an educational psychologist, and Mark Ellison, who designs typefaces. Julia, are we right to worry that children are writing less by hand? Julia: I think the anxiety is somewhat overblown, but it isn't baseless. There's reasonable evidence that taking notes by hand encourages people to process information rather than simply transcribe it, because you can't write fast enough to get everything down. You're forced to decide what matters. Mark: Though I'd add that the same could be said of a slow typist. Julia: True. It's the selection that helps, not the pen as such. Interviewer: Mark, you'd think a typeface designer would be glad to see the back of handwriting. Mark: You'd think so. But almost every typeface I've designed started as sketches on paper. There's a kind of thinking that happens through the hand, and I'd be sorry to see children lose it entirely. What I'm less sentimental about is joined-up writing. Insisting that every child master it strikes me as an odd priority. Julia: I'd go along with that, up to a point. For some children with motor difficulties it's genuinely liberating to be allowed to print. Interviewer: So what should schools do? Julia: Teach legible handwriting early, then let children choose the right tool for the task.";

const listen3: Question[] = [
  ...choose(L3, 2, { audio: canteen }, [
    ["Why did Hannah leave her restaurant?", ["She had begun to question the purpose of her work.", "She was offered a better salary elsewhere.", "She was finding it difficult to attract customers.", "She wanted to spend more time with her family."], "I'd begun to wonder who it was really for: ia mulai mempertanyakan untuk siapa ia memasak."],
    ["What surprised Hannah most about her new job?", ["the amount of administration involved", "the small budget for each meal", "the lack of kitchen equipment", "the long working hours"], "Anggaran disebut 'obviously'; the real shock was the paperwork."],
    ["What does Hannah say about introducing new dishes?", ["She has learnt to do it gradually.", "The children generally refuse to eat them.", "Parents have asked for more variety.", "She leaves it to the other cooks."], "Kini ia menambah satu menu baru per minggu bersama makanan yang sudah dikenal: It's slower, but it works."],
  ]),
  ...choose(L3, 3, { audio: handwriting }, [
    ["What does Julia say about taking notes by hand?", ["Its benefit comes from having to select information.", "It helps people remember information word for word.", "It is less effective than typing for most students.", "Its advantages have been exaggerated by researchers."], "It's the selection that helps, not the pen as such."],
    ["What do Mark and Julia agree about?", ["Not every child should have to master joined-up writing.", "Typing is better than handwriting for creative work.", "Handwriting should no longer be taught in schools.", "Slow typists learn more effectively than fast ones."], "Mark menganggap kewajiban tulisan sambung odd priority; Julia: I'd go along with that, up to a point."],
    ["Mark's attitude towards handwriting is that", ["it supports a way of thinking he values.", "it is mainly of nostalgic interest.", "it has little relevance to his profession.", "it should be preserved in its traditional form."], "There's a kind of thinking that happens through the hand. Ia justru tidak sentimental soal tulisan sambung."],
  ]),
];

// ----- Part 4: Multiple matching (two tasks) -----

const abroad =
  "Speaker 1: I'd been in the same accounting job for nine years and, if I'm honest, I could have done it in my sleep. When a vacancy came up in our Singapore office, I applied mainly to find out whether I still had it in me to start from scratch. What I hadn't bargained for was the climate. I'd imagined the heat would be pleasant, like a permanent holiday, but working through it every day is a different matter entirely. It took months before I stopped feeling drained by lunchtime. " +
  "Speaker 2: My partner had been offered a research post in Montreal, and it seemed unfair to stand in the way, so I gave up my teaching job and went along. I assumed the language would be the main hurdle, but my school French came back surprisingly quickly. The hard part was professional: none of my qualifications were recognised, so I had to retrain before I could work in a classroom again. That was a real blow to my confidence. " +
  "Speaker 3: I'd spent years telling everyone I wanted to work in fashion, and Milan was where the industry was, so when a design house offered me an internship, there was no question. The work itself was exhilarating. What wore me down was the isolation. My colleagues were friendly enough at work, but they all had their own lives, and I spent most weekends wandering around on my own. It was nearly a year before I had a circle of friends. " +
  "Speaker 4: Honestly, it was the money. Salaries for nurses in Dubai were roughly three times what I was earning at home, and I had student loans to pay off. I won't pretend I fell in love with the place, but the hospital was well run, and I cleared my debts in two years. What I struggled with was the distance from my family. Video calls are all very well, but I missed my niece's first steps, and that still stings. " +
  "Speaker 5: I'd travelled through Japan as a student and always promised myself I'd go back and live there properly, so when my company opened a branch in Osaka, I jumped at it. Day-to-day life was easier than I'd feared; the trains run like clockwork, and people were endlessly patient with my terrible Japanese. What I found genuinely difficult were the unwritten rules of the office: when to speak in meetings, how to disagree without causing offence. I made a few clumsy mistakes before I got the hang of it.";

const abroadWhy = [
  "A. to improve their financial situation",
  "B. to escape a difficult situation at work",
  "C. to fulfil a long-held wish to live in that country",
  "D. to take on a personal challenge",
  "E. to learn a new language",
  "F. to support a partner's career",
  "G. to be nearer to relatives",
  "H. to pursue an ambition in a particular industry",
];
const abroadHard = [
  "A. learning the local language",
  "B. being far from their family",
  "C. adapting to the weather",
  "D. coping with a heavy workload",
  "E. understanding workplace etiquette",
  "F. getting their qualifications accepted",
  "G. feeling lonely outside work",
  "H. finding somewhere to live",
];
const T1 = (n: number) => `TASK ONE: Choose from the list (A–H) the main reason Speaker ${n} gives for moving abroad to work.`;
const T2 = (n: number) => `TASK TWO: Choose from the list (A–H) what Speaker ${n} found most challenging.`;

const listen4: Question[] = [
  pick(L4, 2, { audio: abroad }, T1(1), abroadWhy, 3, "Ia ingin tahu apakah masih sanggup start from scratch: tantangan pribadi. Pekerjaannya membosankan, bukan situasi sulit (B)."),
  pick(L4, 2, { audio: abroad }, T1(2), abroadWhy, 5, "Pasangannya mendapat pekerjaan riset di Montreal, dan ia ikut."),
  pick(L4, 2, { audio: abroad }, T1(3), abroadWhy, 7, "Ia sudah lama ingin bekerja di dunia mode, dan Milan where the industry was."),
  pick(L4, 2, { audio: abroad }, T1(4), abroadWhy, 0, "Honestly, it was the money: gaji tiga kali lipat untuk melunasi pinjaman."),
  pick(L4, 2, { audio: abroad }, T1(5), abroadWhy, 2, "Sejak kuliah ia berjanji kembali dan tinggal di Jepang. Bahasa Jepang disebut, tetapi bukan alasannya."),
  pick(L4, 3, { audio: abroad }, T2(1), abroadHard, 2, "What I hadn't bargained for was the climate: panas membuatnya lelah."),
  pick(L4, 3, { audio: abroad }, T2(2), abroadHard, 5, "Bahasa ternyata mudah; yang sulit ijazahnya tidak diakui sehingga harus mengulang pelatihan."),
  pick(L4, 3, { audio: abroad }, T2(3), abroadHard, 6, "What wore me down was the isolation: akhir pekan dihabiskan sendirian."),
  pick(L4, 3, { audio: abroad }, T2(4), abroadHard, 1, "What I struggled with was the distance from my family."),
  pick(L4, 3, { audio: abroad }, T2(5), abroadHard, 4, "Aturan tak tertulis di kantor (kapan bicara, cara tidak setuju). Orang sabar dengan bahasa Jepangnya, jadi bukan A."),
];

// ================= SPEAKING =================

const speaking1: Question[] = [
  interview(1, "What do you enjoy most about the place where you live?", "What I enjoy most is probably the sense of community. I live in a fairly small neighbourhood on the edge of Yogyakarta, and people genuinely look out for one another. If you're ill, someone will turn up with soup before you've even mentioned it. The downside, I suppose, is that everyone knows your business!"),
  interview(1, "How do you usually like to spend your holidays?"),
  interview(2, "If you could learn a completely new skill, what would it be, and why?", "I've always rather envied people who can draw. I spend most of my working day staring at a screen, so I think I'd find it really satisfying to create something with my hands. And I suspect it would make me notice things I normally walk straight past, like the way light falls on a building."),
  interview(3, "Do you think you'll be doing the same kind of work in ten years' time? Why or why not?"),
];

const speaking2: Question[] = [
  longTurn(
    1,
    ["a student taking notes in a large lecture hall", "a parent teaching a child to ride a bicycle", "an adult at an evening pottery class"],
    "what the people might find challenging about learning in these situations",
    "how important the teacher might be in each situation",
    "I'll talk about the lecture hall and the child on the bike. The student in the lecture is probably finding it hard to keep up; with hundreds of people there, she can't really ask questions, so she's having to work things out for herself. The child, on the other hand, is likely to be struggling with something much more physical, keeping his balance, and he may well be a bit frightened of falling. As for the teacher, I'd say the parent is absolutely crucial here, because the child needs someone to hold the bike and reassure him. Whereas in the lecture, the lecturer matters, of course, but a lot of the real learning will probably happen later, when the student goes over her notes alone.",
  ),
  longTurn(
    2,
    ["a family at a wedding reception", "a sports team celebrating a victory", "colleagues at a retirement party in an office"],
    "why the people might be celebrating in these ways",
    "how memorable the occasion might be for them",
  ),
  longTurn(
    3,
    ["a couple looking round a house for sale", "a doctor discussing test results with a patient", "a shopper comparing two products in a supermarket"],
    "what the people might be considering",
    "how difficult the decision might be for them",
    "Let me compare the couple and the patient. The couple are presumably weighing up whether this house is right for them, so they'll be thinking about practical things like space and location, but also something less tangible: whether they can imagine their life there. The patient's situation is quite different. She's probably being presented with treatment options, and she may be trying to balance the risks of each one against how they'd affect her daily life. In terms of difficulty, I'd imagine the patient's decision is far harder. If the couple choose the wrong house, it's expensive and frustrating, but they can always move. Whereas a medical decision can be irreversible, and she may feel she simply doesn't have enough knowledge to judge.",
  ),
];

const speaking3: Question[] = [
  collab(
    1,
    "Here are some things that can help people to manage stress at work. How effective might they be?",
    ["taking regular breaks", "flexible working hours", "exercising before or after work", "talking to colleagues", "switching off phones after work"],
    "which one would make the biggest difference?",
    "Shall we start with regular breaks? I think they're underrated, actually. Even ten minutes away from your desk can clear your head. What do you think? … Yes, that's a fair point, they only help if the workload is reasonable in the first place. Flexible hours seem more fundamental, because they give people control. … I'm less convinced about switching off phones. It sounds sensible, but in some jobs it just isn't realistic. … So, if we have to choose one, I'd go for flexible hours, because they make it easier to do several of the other things too, like exercising. Would you go along with that?",
  ),
  collab(
    2,
    "Here are some reasons why people choose to live in big cities. How important are they?",
    ["job opportunities", "cultural life", "public transport", "a diverse population", "being anonymous"],
    "which reason is likely to become less important in the future?",
  ),
  collab(
    3,
    "Here are some developments that might change the way people learn in the future. What impact might they have?",
    ["AI tutors", "free online courses", "virtual reality", "shorter, more specialised qualifications", "learning in the workplace"],
    "which development will have the greatest impact?",
    "Let's start with AI tutors, since they're the most talked about. I can see the appeal: they're available at any hour and endlessly patient. But I wonder whether they can motivate people the way a good human teacher does. … That's an interesting point about virtual reality. For practical subjects like surgery or engineering, it could be transformative, although I suspect it'll stay expensive for some time. … As for shorter qualifications, I think they reflect the way careers are changing; people retrain several times now. … So, for the greatest impact, I'm torn between AI tutors and workplace learning. I'd probably go for AI tutors, simply because they could reach so many people. Does that seem reasonable to you?",
  ),
];

const speaking4: Question[] = [
  discuss(1, "Some people say that we rely too much on technology to make decisions for us. What do you think?", "I think there's some truth in that. We let apps choose our routes, our music and even, increasingly, our news, and I suspect we lose something when we stop making those small choices ourselves. That said, a lot of these tools genuinely make life easier, and nobody would want to go back to paper maps. The key, I think, is to stay aware of when we're delegating a decision, rather than doing it without noticing."),
  discuss(2, "Is it more important for a job to be well paid or to be interesting?"),
  discuss(2, "Should university education be free for everyone? Why or why not?", "In principle, I'd say yes, because talent isn't distributed according to wealth, and fees put off a lot of capable students from poorer families. Having said that, someone has to pay, and if it's funded entirely through taxes, people who never go to university are subsidising those who do. Perhaps a fairer approach would be to make it free at the point of entry, with graduates repaying something only once they earn above a certain level."),
  discuss(3, "To what extent should governments try to influence the way people live, for example what they eat or how much they exercise?", "It's a difficult balance. On the one hand, governments end up paying for the consequences of unhealthy lifestyles through the health service, so it's understandable that they want a say. On the other, there's something uncomfortable about the state telling adults how to live. I'd draw a distinction between nudging and forcing. Clear labelling or taxes on sugary drinks seem reasonable to me, whereas banning things outright usually just drives the behaviour underground."),
];

// ================= EKSPOR =================

export const c1AdvancedBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...part1,
    ...part2Open,
    ...part3,
    ...part4,
    ...part5,
    ...part6,
    ...part7,
    ...part8,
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
    { name: "Use of English (Reading and Use of English Part 1–4)", tasks: [P1, P2, P3, P4] },
    { name: "Reading (Reading and Use of English Part 5–8)", tasks: [P5, P6, P7, P8] },
    { name: "Writing", tasks: [W1, W2] },
    { name: "Listening", tasks: [L1, L2, L3, L4] },
    { name: "Speaking", tasks: [S1, S2, S3, S4] },
  ],
};
