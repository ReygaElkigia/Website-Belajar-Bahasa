import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal Duolingo English Test, dikelompokkan per keluarga tugas (Reading,
 * Listening, Writing, Speaking) dan bertahap dari Dasar (≈ skor DET 75–95) ke
 * Menengah (≈ 100–120) dan Mahir (≈ 125+). Semua soal ditulis tim Tutur meniru
 * jenis tugas resmi, bukan salinan soal Duolingo.
 */

type Lv = 1 | 2 | 3;
/** [perintah, opsi (yang pertama benar), penjelasan] */
type Item = [prompt: string, opts: string[], explain: string];

// ---------- Pembuat soal ----------

/** C-test: separuh akhir kata dihapus (untuk kata ganjil, bagian yang dihapus lebih panjang). */
const cut = (w: string) => `${w.slice(0, Math.floor(w.length / 2))}___`;

/**
 * Read and Complete: paragraf dengan beberapa kata bertanda {kata}. Tiap tanda
 * menjadi satu soal; di soal itu hanya kata tersebut yang terpotong.
 */
const readComplete = (level: Lv, paragraph: string, explains: string[]): Question[] => {
  const marks = [...paragraph.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
  return marks.map((answer, i): Question => {
    let k = 0;
    const passage = paragraph.replace(/\{(\w+)\}/g, (_, w: string) => (k++ === i ? cut(w) : w));
    const display = passage.split(/(?<=[.!?])\s+/).find((s) => s.includes("___"));
    return {
      type: "type",
      task: "Read and Complete",
      level,
      prompt: "Type the missing letters to complete the text. Type the whole word.",
      passage,
      display,
      answer,
      explain: explains[i],
    };
  });
};

/** Urutan tetap tetapi tampak acak, agar kata asli dan palsu bercampur. */
const hash = (w: string) => [...w].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);

/** Read and Select: pilih kata Inggris yang asli dari daftar kata asli dan kata buatan. */
const readSelect = (level: Lv, real: string[], fake: string[], note: string): Question => {
  const all = [...real, ...fake].sort((a, b) => hash(a) - hash(b));
  return {
    type: "multi",
    task: "Read and Select",
    level,
    prompt: "Select the real English words in this list. Choosing a word that is not real lowers your score.",
    options: all,
    answers: all.flatMap((w, i) => (real.includes(w) ? [i] : [])),
    explain: `Kata asli: ${real.join(", ")}. Kata buatan: ${fake.join(", ")}. ${note}`,
  };
};

/**
 * Fill in the Blanks: satu kalimat dengan kata bertanda {kata:n}; n huruf pertama
 * ditampilkan, sisanya diganti satu garis bawah per huruf.
 */
const fillBlank = (level: Lv, sentence: string, explain: string, accept: string[] = []): Question => {
  const m = sentence.match(/\{(\w+):(\d+)\}/)!;
  const [mark, answer, n] = [m[0], m[1], Number(m[2])];
  const rest = answer.slice(n);
  return {
    type: "type",
    task: "Fill in the Blanks",
    level,
    prompt: "Complete the word in the sentence. Each _ stands for one missing letter. Type the whole word.",
    display: sentence.replace(mark, `${answer.slice(0, n)} ${Array.from(rest, () => "_").join(" ")}`),
    answer,
    accept: [rest, ...accept],
    explain,
  };
};

const reading = (level: Lv, passage: string, items: Item[]) =>
  items.map(([prompt, opts, explain]) => mc({ task: "Interactive Reading", level, passage, prompt, opts, explain }));

const highlight = (level: Lv, passage: string, question: string, answer: string, accept: string[], explain: string): Question => ({
  type: "type",
  task: "Interactive Reading",
  level,
  passage,
  prompt: `Highlight the Answer: type the words from the passage that answer the question. ${question}`,
  answer,
  accept,
  explain,
});

const dictation = (level: Lv, text: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: "Listen and Type",
  level,
  audio: text,
  prompt: "Type the statement that you hear.",
  answer: text,
  ...(accept ? { accept } : {}),
  explain,
});

/**
 * Interactive Listening: tiap giliran memperdengarkan percakapan sejauh ini
 * (termasuk balasan benar sebelumnya), lalu satu soal ringkasan di akhir.
 */
const conversation = (level: Lv, scenario: string, turns: { audio: string; opts: string[]; explain: string }[], summary: { audio: string; opts: string[]; explain: string }): Question[] => [
  ...turns.map((t) => mc({ task: "Interactive Listening", level, audio: t.audio, prompt: `${scenario} Choose the best thing to say next.`, opts: t.opts, explain: t.explain })),
  mc({ task: "Interactive Listening", level, audio: summary.audio, prompt: `${scenario} Which sentence best summarises the conversation?`, opts: summary.opts, explain: summary.explain }),
];

const writeTask = (task: string, minWords: number, minutes: number, checklist: Record<Lv, string[]>) =>
  (level: Lv, prompt: string, extra: { passage?: string; model?: string } = {}): Question => ({
    type: "write",
    task,
    level,
    prompt,
    ...extra,
    minWords,
    minutes,
    checklist: checklist[level],
  });

const speakTask = (task: string, prepSeconds: number, speakSeconds: number, checklist: Record<Lv, string[]>) =>
  (level: Lv, prompt: string, extra: { passage?: string; audio?: string; model?: string } = {}): Question => ({
    type: "speak",
    task,
    level,
    prompt,
    ...extra,
    prepSeconds,
    speakSeconds,
    checklist: checklist[level],
  });

// ================= READING =================

// ----- Read and Complete -----

const readAndComplete = [
  ...readComplete(1, "My neighbour has a small dog called Pepper. Every morning, she {takes} him for a walk in the park near our {school}. Pepper loves to chase birds, but he never {catches} them.", [
    "Pola take someone for a walk (mengajak jalan-jalan). Subjek she, jadi kata kerja ber-s: takes.",
    "Setelah near our perlu kata benda tempat; sch- hanya bisa menjadi school.",
    "Never + present simple untuk kebiasaan; subjek he, jadi catches (catch + es).",
  ]),
  ...readComplete(1, "Water is important for good health. Doctors say that adults should {drink} about two litres every day. When it is hot, our bodies lose water {quickly}, so we need even more.", [
    "Setelah should perlu kata kerja dasar; yang cocok dengan water adalah drink.",
    "Adverbia (-ly) menerangkan lose water. Quietly juga diawali qui-, tetapi tidak masuk akal di sini.",
  ]),
  ...readComplete(2, "Many people believe that goldfish can only remember things for a few seconds. In fact, {scientists} have shown that goldfish can be trained to {respond} to sounds and colours, and they can {remember} what they have learned for several months.", [
    "Kata kerjanya have (jamak), jadi subjeknya kata benda jamak: scientists. Science tunggal dan tidak cocok dengan have.",
    "Pola trained to + kata kerja dasar; respond to (bereaksi terhadap) cocok dengan sounds and colours.",
    "Setelah can perlu kata kerja dasar; remember menyambung gagasan ingatan ikan di awal paragraf.",
  ]),
  ...readComplete(2, "The city has decided to close the main road to cars every Sunday. The {decision} was made after a survey showed that most residents wanted more space for walking and cycling. Local shop owners were worried at first, but many now say business has actually {improved}.", [
    "Setelah The perlu kata benda; decision adalah bentuk kata benda dari decided di kalimat sebelumnya.",
    "Present perfect has + V3: has improved. Kata but menandakan kebalikan dari worried, jadi bisnis membaik.",
  ]),
  ...readComplete(3, "Urban heat islands form when cities replace natural land with concrete and asphalt, which {absorb} heat during the day and release it slowly at night. As a {consequence}, city centres can be several degrees warmer than the surrounding countryside. Planting trees and installing reflective roofs are among the most {effective} ways to reduce this effect.", [
    "Kata kerja jamak (subjek concrete and asphalt) yang sejajar dengan release: absorb (menyerap).",
    "Ungkapan tetap As a consequence (akibatnya) untuk menyatakan hasil.",
    "Setelah the most perlu adjektiva sebelum ways: effective (efektif).",
  ]),
  ...readComplete(3, "Although the printing press is often {credited} with spreading literacy, its impact was {initially} limited, because books remained too expensive for most households.", [
    "Pola pasif be credited with (dianggap berjasa atas sesuatu).",
    "Adverbia waktu sebelum adjektiva limited: initially (pada awalnya). Kata because menjelaskan mengapa dampaknya terbatas di awal.",
  ]),
];

// ----- Read and Select -----

const readAndSelect = [
  readSelect(1, ["garden", "kitchen", "yellow", "money"], ["grustle", "mardow", "snavel", "prindle"], "Kata buatan meniru pola huruf bahasa Inggris (-le, -ow, -el), tetapi tidak ada di kamus."),
  readSelect(1, ["happy", "window", "river", "teacher"], ["clobe", "wember", "fostle", "smorn"], "Clobe mirip globe dan wember mirip member, tetapi bukan kata asli."),
  readSelect(1, ["bread", "simple", "sleep", "mountain"], ["nusty", "zennet", "tarnest", "spleat"], "Nusty mirip rusty dan spleat mirip splat atau pleat. Teliti setiap huruf."),
  readSelect(2, ["fierce", "borrow", "shallow", "ancient"], ["glamber", "crovid", "morgle", "spantic", "brontle"], "Kata buatan dibentuk dari potongan kata asli (glam-, -ic, -le), jadi terlihat wajar."),
  readSelect(2, ["recipe", "gather", "sudden", "nervous"], ["feltish", "jurvish", "quellow", "vindery", "hustrate"], "Hustrate mirip frustrate, dan feltish memakai akhiran -ish yang lazim, tetapi keduanya tidak ada."),
  readSelect(2, ["polite", "complain", "wealthy", "hesitate"], ["plenture", "tranish", "lorrible", "blusive", "cramish"], "Lorrible mirip horrible dan blusive mirip elusive. Pilih hanya kata yang yakin Anda kenal."),
  readSelect(3, ["meticulous", "ubiquitous", "candid", "lenient", "frugal"], ["obrantic", "calvency", "dispurate", "ludicate", "stramulous"], "Dispurate mirip disparate dan ludicate mirip ludicrous; akhiran Latin (-ous, -ate, -ency) membuat kata buatan terlihat akademik."),
  readSelect(3, ["scrutiny", "plausible", "thwart", "tedious", "resilient"], ["fendric", "mestive", "quarnish", "probalent", "sequestic"], "Probalent mirip prevalent dan sequestic mirip sequester, tetapi bukan kata asli."),
  readSelect(3, ["adamant", "coerce", "mundane", "prudent", "conspicuous"], ["nefarial", "garrulent", "insipitant", "renticle", "contemptulate"], "Kata asli yang mirip: nefarious, garrulous, insipid, reticule, contemplate. Bentuk buatannya tidak ada di kamus."),
];

// ----- Fill in the Blanks -----

const fillInTheBlanks = [
  fillBlank(1, "I always {brush:2} my teeth before I go to bed.", "Brush your teeth = menggosok gigi; kolokasi tetap."),
  fillBlank(1, "It's very cold outside, so please wear a warm {jacket:2}.", "Pakaian hangat yang dipakai saat dingin, enam huruf diawali ja-: jacket."),
  fillBlank(1, "We bought fresh fruit and vegetables at the {market:3}.", "Tempat membeli buah dan sayur segar: market (pasar)."),
  fillBlank(1, "My sister is a {nurse:2} at the city hospital.", "Pekerjaan di rumah sakit, lima huruf diawali nu-: nurse (perawat)."),
  fillBlank(2, "The meeting was {postponed:3} until next week because the manager was ill.", "Pola be postponed until (ditunda sampai). Until next week menunjukkan rapat dipindah ke waktu lain."),
  fillBlank(2, "You need to {apply:2} for a visa at least a month before you travel.", "Kolokasi apply for a visa (mengajukan visa)."),
  fillBlank(2, "Regular exercise can {reduce:3} the risk of heart disease.", "Kolokasi reduce the risk (mengurangi risiko)."),
  fillBlank(2, "She gave a very {convincing:4} argument, so everyone agreed with her.", "Adjektiva sebelum argument; so everyone agreed menunjukkan argumennya meyakinkan (convincing)."),
  fillBlank(3, "The new policy has been {criticised:4} for ignoring the needs of small businesses.", "Pasif has been + V3; be criticised for (dikritik karena). Ejaan Amerika criticized juga diterima.", ["criticized", "icized"]),
  fillBlank(3, "Despite years of research, the cause of the disease remains {elusive:3}.", "Despite years of research menyiratkan penyebabnya belum ditemukan: elusive (sulit dipahami atau ditemukan)."),
  fillBlank(3, "The committee reached a {unanimous:3} decision, with every member voting in favour.", "Every member voting in favour berarti semua setuju: unanimous (bulat)."),
  fillBlank(3, "The company was forced to {abandon:3} the project when the funding ran out.", "Dana habis, jadi proyek harus ditinggalkan: abandon (menghentikan, meninggalkan)."),
];

// ----- Interactive Reading -----

const irFridge = `In some neighbourhoods, people have started putting a "community fridge" outside a shop or library. Anyone can leave food that they do not need, and anyone can take food for free. Most of the food comes from local bakeries and supermarkets that would otherwise throw it away at the end of the day. Volunteers check the fridge every morning and remove anything that is too old. The idea is simple, but it helps in two ways: families save money, and less food ends up in the rubbish.`;

const irPaths = `Walk through almost any park and you will notice narrow dirt tracks cutting across the grass. Planners call these "desire lines": routes created not by designers but by thousands of people choosing the shortest or most convenient way to get somewhere. For decades, many cities treated them as a nuisance, putting up fences or signs to keep people on the official paths. More recently, some planners have begun to see them as useful information. Before paving a new campus or park, they wait several months to see where people actually walk, and only then decide where the paths should go. The approach saves money, because paths are built where they will be used, and it produces spaces that feel more natural to the people who use them.`;

const irRetrieval = `Most students prepare for exams by rereading their notes and highlighting key passages. These strategies feel productive, largely because the material becomes increasingly familiar with each reading. Familiarity, however, is not the same as learning. A substantial body of research suggests that a far more effective method is retrieval practice: deliberately trying to recall information without looking at it, for instance by answering practice questions or explaining a topic from memory. The effort involved in retrieval appears to strengthen the memory itself, making it easier to access later. Paradoxically, the very difficulty that makes retrieval feel unproductive is what makes it work. Students who rely on rereading, by contrast, often overestimate how much they know, and are surprised when their performance in the exam fails to match their confidence.`;

const interactiveReading = [
  ...reading(1, irFridge.replace("would otherwise throw", "would _______ throw"), [
    ["Complete the Sentences: choose the best word for the blank.", ["otherwise", "however", "although", "therefore"], "Otherwise (kalau tidak) = tanpa kulkas komunitas, toko akan membuang makanan itu. Although perlu anak kalimat, sedangkan however dan therefore tidak cocok maknanya."],
  ]),
  ...reading(1, irFridge.replace("Volunteers check the fridge every morning and remove anything that is too old.", "[ ________ ]"), [
    [
      "Complete the Passage: select the sentence that best fills the gap.",
      ["Volunteers check the fridge every morning and remove anything that is too old.", "This means that the fridge is always empty.", "Many people do not like eating vegetables.", "Supermarkets are usually open until late at night."],
      "Kalimat tentang relawan yang memeriksa kulkas melanjutkan penjelasan cara kerja kulkas. Kulkas selalu kosong bertentangan dengan isi teks; dua pilihan lain keluar dari topik.",
    ],
  ]),
  highlight(1, irFridge, "Where does most of the food come from?", "local bakeries and supermarkets", ["from local bakeries and supermarkets", "bakeries and supermarkets"], "Kalimat ketiga: Most of the food comes from local bakeries and supermarkets."),
  ...reading(1, irFridge, [
    ["Title the Passage: select the best title for the passage.", ["Free Food for the Neighbourhood", "How to Keep Food Fresh at Home", "Why Supermarkets Are So Expensive", "A New Library Opens in Town"], "Seluruh teks membahas kulkas komunitas yang membagikan makanan gratis. Judul lain hanya menyinggung kata dari teks (food, supermarket, library)."],
  ]),
  ...reading(2, irPaths.replace("treated them as a nuisance", "treated them as a _______"), [
    ["Complete the Sentences: choose the best word for the blank.", ["nuisance", "benefit", "solution", "decoration"], "Kota memasang pagar dan rambu agar orang tidak lewat jalur itu, jadi jalur itu dianggap gangguan (nuisance). Benefit dan solution bertentangan dengan tindakan memasang pagar."],
  ]),
  highlight(2, irPaths, "How do some planners decide where to build paths?", "they wait several months to see where people actually walk", ["wait several months to see where people actually walk", "see where people actually walk", "they wait several months to see where people actually walk, and only then decide where the paths should go"], "Kalimat kelima: Before paving…, they wait several months to see where people actually walk."),
  ...reading(2, irPaths, [
    ["Identify the Idea: what is the main idea of the passage?", ["Paths made by walkers can help planners design better public spaces.", "Cities should put up more fences to protect their parks.", "Dirt tracks cause serious damage to the grass in parks.", "Paved paths are always more expensive than dirt tracks."], "Teks berpindah dari jalur pintas sebagai gangguan ke jalur pintas sebagai informasi berguna bagi perencana. Pilihan pagar adalah pandangan lama yang ditinggalkan."],
    ["Title the Passage: select the best title for the passage.", ["Learning from the Shortcuts People Take", "The History of City Parks", "Why Grass Needs Protection", "How to Build a Cheap Fence"], "Inti teks adalah perencana belajar dari jalur pintas pejalan kaki (desire lines)."],
  ]),
  ...reading(3, irRetrieval.replace("often overestimate how much", "often _______ how much"), [
    ["Complete the Sentences: choose the best word for the blank.", ["overestimate", "underestimate", "overestimated", "estimation"], "Mereka terkejut karena nilai ujian tidak sesuai rasa percaya diri, jadi mereka menilai pengetahuannya terlalu tinggi (overestimate). Setelah often perlu kata kerja present, bukan V3 atau kata benda."],
  ]),
  ...reading(3, irRetrieval.replace("Familiarity, however, is not the same as learning.", "[ ________ ]"), [
    [
      "Complete the Passage: select the sentence that best fills the gap.",
      ["Familiarity, however, is not the same as learning.", "As a result, rereading remains the best way to prepare for most exams.", "Highlighting is especially popular among university students.", "Many exams now include multiple-choice questions."],
      "Kalimat sebelumnya memuji rasa akrab dengan materi, dan kalimat sesudahnya menawarkan metode yang far more effective. Perlu kalimat pembalik (however) yang menjembatani keduanya.",
    ],
  ]),
  highlight(3, irRetrieval, "Why does retrieval practice help students remember?", "The effort involved in retrieval appears to strengthen the memory itself", ["the effort involved in retrieval", "strengthen the memory itself", "the effort involved in retrieval appears to strengthen the memory itself, making it easier to access later"], "Kalimat kelima menjelaskan alasannya: usaha mengingat memperkuat ingatan itu sendiri."),
  ...reading(3, irRetrieval, [
    ["Identify the Idea: which statement best expresses the author's view?", ["Trying to recall information is more effective than rereading it, even though it feels harder.", "Rereading notes is effective because it makes the material familiar.", "Students should avoid practice questions because they cause stress.", "Highlighting is the most reliable way to remember key passages."], "Penulis menyatakan retrieval practice far more effective dan kesulitannya justru yang membuatnya berhasil. Rereading hanya terasa produktif."],
  ]),
];

// ================= LISTENING =================

// ----- Listen and Type -----

const listenAndType = [
  dictation(1, "Can you turn off the lights when you leave?", "Turn off = mematikan. Perhatikan bunyi lights (jamak) dan leave, bukan live."),
  dictation(1, "We usually eat dinner at around seven.", "At around seven = sekitar pukul tujuh. Angka 7 juga diterima.", ["We usually eat dinner at around 7."]),
  dictation(1, "The shop on the corner sells fresh bread.", "Sells ber-s karena subjek the shop tunggal. Jangan lewatkan on the corner."),
  dictation(1, "She forgot her umbrella at the station.", "Forgot adalah bentuk lampau forget. Eja umbrella dengan dua l."),
  dictation(2, "The museum is free for students on the first Sunday of every month.", "Kalimat panjang: tangkap kelompok frasa (for students, on the first Sunday, of every month)."),
  dictation(2, "I would have called you if I had known you were in town.", "Conditional ketiga: would have + V3 … if + had + V3. Would have sering terdengar seperti would've.", ["I would've called you if I had known you were in town.", "I would have called you if I'd known you were in town."]),
  dictation(2, "Most of the passengers were asleep when the plane finally landed.", "Asleep (tertidur) satu kata; landed berakhiran -ed yang terdengar samar."),
  dictation(2, "Could you remind me what time the presentation starts?", "Pertanyaan tidak langsung: what time the presentation starts, bukan what time does the presentation start."),
  dictation(3, "The government's proposal was met with considerable resistance from local businesses.", "Government's memakai apostrof kepemilikan; be met with resistance = mendapat penolakan."),
  dictation(3, "Had the results been published earlier, the policy might have been changed.", "Inversi conditional: Had + subjek + V3 = If the results had been published."),
  dictation(3, "Researchers remain divided over whether the findings can be applied more widely.", "Divided over whether = berbeda pendapat tentang apakah. Eja whether, bukan weather."),
  dictation(3, "Despite the heavy rain, the volunteers managed to complete the survey on schedule.", "Despite langsung diikuti kata benda (the heavy rain), tanpa of. On schedule = tepat waktu."),
];

// ----- Interactive Listening -----

const ilLibrary1 = "Librarian: Hello! Can I help you find something?";
const ilLibrary2 = `${ilLibrary1} Student: Yes, I'm looking for a book for my history essay, but it isn't on the shelf. Librarian: Let me check. Ah, someone borrowed it last week. It should be back on Friday. Would you like me to reserve it for you?`;
const ilLibrary3 = `${ilLibrary2} Student: Yes, please. My essay is due next Wednesday, so Friday is fine. Librarian: Great. I'll send you an email when it arrives.`;

const ilProfessor1 = "Professor: Hi, come in. You wanted to see me?";
const ilProfessor2 = `${ilProfessor1} Student: Yes. I'm sorry I missed Tuesday's lecture. I was ill, and I wanted to ask what I should do to catch up. Professor: I'm sorry to hear that. Are you feeling better now? The slides are online, but we also did a group activity that's important for the next assignment.`;
const ilProfessor3 = `${ilProfessor2} Student: Much better, thanks. Is there any way I could make up the group activity? Professor: You could join my Thursday seminar group. They're doing the same activity this week. Student: That would be perfect. Thank you so much.`;

const ilConcert1 = "Maya: Hey, have you got a minute? I've just found out that the main hall is double-booked on the day of our charity concert.";
const ilConcert2 = `${ilConcert1} Student: Oh no. Do we know whether there's any flexibility on the other booking, or should we look at alternative dates? Maya: The other booking is a graduation ceremony, so it definitely won't move. I was thinking we could push the concert back a week, but some of the performers might not be available.`;
const ilConcert3 = `${ilConcert2} Student: That makes sense. Why don't we contact the performers first and only confirm the new date once we know who can make it? Maya: Good idea. I'll draft a message to them tonight, and we can decide by Friday.`;

const interactiveListening = [
  ...conversation(
    1,
    "Scenario: you need a book for your history essay, but you cannot find it on the shelf, so you go to the library help desk.",
    [
      {
        audio: ilLibrary1,
        opts: ["Yes, I'm looking for a book for my history essay, but it isn't on the shelf.", "No, I don't like history very much.", "Yes, I found the book on the shelf already.", "The library opens at nine in the morning."],
        explain: "Balasan harus menyampaikan masalah Anda: buku untuk esai tidak ada di rak. Pilihan lain tidak menjawab tawaran bantuan.",
      },
      {
        audio: ilLibrary2,
        opts: ["Yes, please. My essay is due next Wednesday, so Friday is fine.", "No, thanks. I borrowed it last week.", "Yes, I returned it on Friday.", "Friday is my favourite day of the week."],
        explain: "Pustakawan menawarkan reservasi; balasan terbaik menerimanya dan menjelaskan bahwa Jumat masih cukup waktu. Yang meminjam minggu lalu adalah orang lain.",
      },
    ],
    {
      audio: ilLibrary3,
      opts: ["The student reserved a book that another person had borrowed.", "The student returned a late book and paid a fine.", "The librarian said the book is no longer available.", "The student decided to write about a different topic."],
      explain: "Buku sedang dipinjam orang lain dan kembali Jumat, jadi mahasiswa memesannya (reserve).",
    },
  ),
  ...conversation(
    2,
    "Scenario: you missed a class because you were ill, and you go to talk to your professor about it.",
    [
      {
        audio: ilProfessor1,
        opts: ["Yes. I'm sorry I missed Tuesday's lecture. I was ill, and I wanted to ask what I should do to catch up.", "Yes. I wanted to say that Tuesday's lecture was really interesting.", "No, I'm just waiting for a friend.", "Yes. I think I'll be ill again next Tuesday."],
        explain: "Tujuan Anda datang adalah menjelaskan ketidakhadiran dan bertanya cara mengejar materi. Memuji kuliah Selasa bertentangan dengan fakta bahwa Anda absen.",
      },
      {
        audio: ilProfessor2,
        opts: ["Much better, thanks. Is there any way I could make up the group activity?", "Yes, and I already finished the group activity on Tuesday.", "I'm not really interested in the assignment.", "The slides were too long, so I didn't read them."],
        explain: "Balasan menjawab pertanyaan kabar lalu menanggapi info penting dari dosen (kegiatan kelompok). Anda tidak hadir Selasa, jadi tidak mungkin sudah mengerjakannya.",
      },
    ],
    {
      audio: ilProfessor3,
      opts: ["The student explained an absence and arranged to do a missed activity with another group.", "The student asked the professor for a later deadline.", "The professor refused to help the student catch up.", "The student complained that the slides were not online."],
      explain: "Mahasiswa menjelaskan sakitnya, lalu dosen mengizinkannya ikut kelompok seminar hari Kamis untuk kegiatan yang sama.",
    },
  ),
  ...conversation(
    3,
    "Scenario: you and another student, Maya, are organising a charity concert. Maya has some news about the event.",
    [
      {
        audio: ilConcert1,
        opts: ["Oh no. Do we know whether there's any flexibility on the other booking, or should we look at alternative dates?", "Great, so we'll have twice as many people at the concert.", "I'm so glad the concert went well.", "I didn't know you played in a band."],
        explain: "Double-booked berarti aula dipesan dua acara sekaligus, jadi ini masalah. Balasan terbaik menanggapi masalah dan mencari solusi; konser juga belum berlangsung.",
      },
      {
        audio: ilConcert2,
        opts: ["That makes sense. Why don't we contact the performers first and only confirm the new date once we know who can make it?", "Then let's ask them to move the graduation ceremony instead.", "Since all the performers are free, let's announce the new date right away.", "Maybe the concert should start a week before the graduation."],
        explain: "Maya bilang wisuda tidak bisa dipindah dan belum tentu semua pengisi acara bisa hadir. Usul menghubungi mereka dulu menjawab kekhawatiran itu.",
      },
    ],
    {
      audio: ilConcert3,
      opts: ["Because of a booking clash, the students will check the performers' availability before moving the concert.", "The students cancelled the concert because the performers were unavailable.", "The students asked the graduation ceremony to change its date.", "The concert will take place in the main hall as originally planned."],
      explain: "Aula bentrok dengan wisuda; keduanya sepakat menghubungi pengisi acara dulu dan memutuskan tanggal baru paling lambat Jumat.",
    },
  ),
];

// ================= WRITING =================

const photoWrite = writeTask("Write About the Photo", 30, 1, {
  1: ["Menyebut apa yang terlihat: orang, tempat, dan kegiatan utama.", "Kalimat lengkap dengan present continuous (is sitting, are playing).", "Minimal dua sampai tiga kalimat, ejaan benar."],
  2: ["Menggambarkan suasana umum lalu detail (warna, letak, ekspresi).", "Ungkapan letak: in the background, on the left, next to.", "Kalimat bervariasi, termasuk satu kalimat majemuk (and, while, because)."],
  3: ["Deskripsi tersusun dari gambaran umum ke detail.", "Kosakata tepat dan spesifik, bukan kata umum (nice, thing).", "Boleh menyimpulkan dengan hati-hati (seems to, probably).", "Tata bahasa rapi dengan kalimat kompleks."],
});

const PHOTO = "Write one or more sentences that describe the image. You have 1 minute.";

const writeAboutPhoto = [
  photoWrite(1, PHOTO, {
    passage: "Photo: a family is having a picnic in a park on a sunny day. Two adults are sitting on a blue blanket, two children are playing with a ball, and there is a basket of food next to them.",
    model: "In this photo, a family is having a picnic in a park on a sunny day. The parents are sitting on a blue blanket, and two children are playing with a ball. There is a basket of food next to them.",
  }),
  photoWrite(1, PHOTO, { passage: "Photo: a man in a grey coat is standing at a bus stop in the rain. He is holding a black umbrella and looking at his watch. A red bus is coming down the street." }),
  photoWrite(2, PHOTO, {
    passage: "Photo: a busy outdoor market. Several stalls are full of fruit and vegetables. A seller is weighing tomatoes for a customer, and many people are walking between the stalls carrying shopping bags.",
    model: "This picture shows a busy outdoor market, probably on a weekend morning. In the foreground, a seller is weighing tomatoes for a customer, while the stalls around them are piled high with colourful fruit and vegetables. In the background, crowds of shoppers are walking between the stalls with full bags.",
  }),
  photoWrite(2, PHOTO, { passage: "Photo: a young woman is working on a laptop at a small table in a café. There is a cup of coffee and a notebook beside her. Behind the counter, a barista is making drinks." }),
  photoWrite(3, PHOTO, {
    passage: "Photo: a crowded train platform during rush hour. A sign above the platform shows that a train is delayed. Some passengers are checking their phones, while others look tired and impatient.",
    model: "The image captures a crowded train platform during the evening rush hour. A display board overhead indicates that the next train has been delayed, which seems to explain the frustration on many faces. While some commuters are scrolling through their phones, others are glancing anxiously along the track, clearly eager to get home.",
  }),
  photoWrite(3, PHOTO, { passage: "Photo: in a small garage, an elderly man is showing a teenage girl how to repair a bicycle. The bicycle is upside down, and there are tools on the floor. The girl is holding a wrench and listening carefully." }),
];

const readWrite = writeTask("Read and Write", 50, 5, {
  1: ["Menjawab pertanyaan secara langsung di kalimat pertama.", "Dua alasan atau detail sederhana.", "Minimal 50 kata, ejaan dan tanda baca benar."],
  2: ["Pendapat atau jawaban jelas di awal.", "Dua alasan, masing-masing dengan contoh.", "Penghubung bervariasi (because, for example, however).", "Minimal 50 kata, sedikit kesalahan."],
  3: ["Posisi jelas, boleh bernuansa (to some extent).", "Alasan dikembangkan dan mengakui sisi lain.", "Kosakata tepat dan kalimat kompleks yang tetap jelas.", "Minimal 50 kata, tanpa salah ketik."],
});

const READ_WRITE = "Write about the topic below for at least 50 words. You have 5 minutes.";

const readAndWrite = [
  readWrite(1, `${READ_WRITE} Describe your favourite meal. What is it, and why do you like it?`),
  readWrite(1, `${READ_WRITE} Write about a person who has helped you. Who are they, and how did they help you?`),
  readWrite(2, `${READ_WRITE} Some people prefer to live in a big city, while others prefer a small town. Which do you prefer, and why?`, {
    model: "I would rather live in a small town than in a big city. The main reason is the pace of life. In a small town, people are not always in a hurry, and you can walk or cycle almost everywhere instead of sitting in traffic. Another reason is community. My grandparents live in a small town, and their neighbours know each other well and help each other. Of course, big cities offer more jobs and entertainment, but for me a calm and friendly environment is more important.",
  }),
  readWrite(2, `${READ_WRITE} Describe a skill you would like to learn in the future. Why do you want to learn it, and how will you learn it?`),
  readWrite(3, `${READ_WRITE} Should governments make public transport free for everyone? Explain your view.`),
  readWrite(3, `${READ_WRITE} Some people say that social media has made us less patient. Do you agree or disagree? Explain your answer.`),
];

const sampleWrite = writeTask("Writing Sample", 100, 5, {
  1: ["Menjawab topik dengan jelas.", "Ada pembuka, isi dengan detail, dan penutup singkat.", "Minimal 100 kata; tulisan ini dikirim ke kampus, jadi periksa ejaan."],
  2: ["Gagasan utama jelas di awal.", "Isi dikembangkan dengan contoh atau cerita pribadi.", "Paragraf runtut dengan penghubung.", "Minimal 100 kata dan bebas salah ketik."],
  3: ["Argumen terstruktur: posisi, alasan, sisi lain, kesimpulan.", "Contoh spesifik yang mendukung alasan.", "Kosakata akademik dan kalimat bervariasi.", "Minimal 100 kata, rapi, karena dibaca langsung oleh kampus."],
});

const SAMPLE = "Write for 5 minutes about the topic below. Your response will be shared with the institutions that receive your results. Write at least 100 words.";

const writingSample = [
  sampleWrite(1, `${SAMPLE} Describe a holiday or trip that you remember well. Where did you go, and what did you do?`),
  sampleWrite(1, `${SAMPLE} What do you like to do at the weekend? Explain why you enjoy it.`),
  sampleWrite(2, `${SAMPLE} Describe a challenge you faced and explain how you dealt with it.`, {
    model: "One of the biggest challenges I have faced was moving to a new school in the middle of the year. I did not know anyone, and the other students had already formed their own groups. For the first few weeks, I felt lonely and often ate lunch by myself.\n\nTo deal with this, I decided to join the school's photography club, because photography was already one of my hobbies. At the club, I met students who shared my interests, and we started going on photo walks together at the weekend. Slowly, I became more confident and made several close friends.\n\nThis experience taught me that taking a small first step can change a difficult situation.",
  }),
  sampleWrite(2, `${SAMPLE} Do you think students should have part-time jobs while they are studying? Why or why not?`),
  sampleWrite(3, `${SAMPLE} Some people argue that universities should focus on practical job skills rather than academic knowledge. To what extent do you agree?`),
  sampleWrite(3, `${SAMPLE} In today's job market, is it better to be a specialist in one field or to have a broad range of skills? Explain your view.`),
];

const interactiveWrite = writeTask("Interactive Writing", 100, 8, {
  1: ["Bagian pertama (5 menit): menjawab pertanyaan awal dengan beberapa detail.", "Bagian kedua (3 menit): menjawab pertanyaan lanjutan, bukan mengulang jawaban pertama.", "Total minimal 100 kata, kalimat lengkap."],
  2: ["Bagian pertama menjawab topik dengan alasan dan contoh.", "Bagian lanjutan menambah gagasan baru yang relevan.", "Penghubung jelas antarkalimat.", "Total minimal 100 kata, sedikit kesalahan."],
  3: ["Bagian pertama berargumen dengan jelas dan seimbang.", "Bagian lanjutan menanggapi sudut pandang baru secara kritis.", "Kosakata tepat dan kalimat kompleks.", "Total minimal 100 kata, tanpa salah ketik."],
});

const interactive = (prompt: string, followUp: string) =>
  `Part 1 (5 minutes): ${prompt} Part 2 (3 minutes): when you finish, answer the follow-up question: ${followUp} Write at least 100 words in total.`;

const interactiveWriting = [
  interactiveWrite(1, interactive("Describe your hometown. What is it like, and what can people do there?", "What is one thing you would change about your hometown if you could?")),
  interactiveWrite(1, interactive("Tell me about your favourite way to relax after a busy day.", "Do you think people today have enough time to relax? Why or why not?")),
  interactiveWrite(2, interactive("Many people now work or study from home. What are the advantages and disadvantages of this?", "What could employers or schools do to support people who work or study from home?"), {
    model: "Working or studying from home has clear advantages. People save the time and money they would spend travelling, and they can often organise their day more flexibly. For example, my brother starts work early so that he can pick up his children from school. However, there are disadvantages too. It can be lonely, and it is sometimes hard to separate work from home life.\n\nEmployers and schools could help in several ways. They could pay for basic equipment, such as a good chair or a faster internet connection. They could also organise regular video meetings or occasional days in the office, so that people still feel part of a team.",
  }),
  interactiveWrite(2, interactive("Some people prefer to travel alone, while others prefer to travel with friends or family. Which do you prefer, and why?", "Describe a problem that can happen when travelling with other people, and how it can be solved.")),
  interactiveWrite(3, interactive("Should museums and art galleries be free to visit? Discuss the arguments on both sides.", "If museums charge entry fees, who should be allowed to enter for free, and why?")),
  interactiveWrite(3, interactive("Some cities have banned cars from their centres. Do you think this is a good idea?", "How might a ban on cars affect small businesses in the city centre?")),
];

// ================= SPEAKING =================

const readAloud = (level: Lv, text: string, tips: string[]): Question => ({
  type: "speak",
  task: "Read Aloud",
  level,
  prompt: "Record yourself saying the statement below.",
  text,
  speakSeconds: 20,
  checklist: ["Semua kata terbaca tanpa dilewati atau ditambah.", ...tips, "Kecepatan wajar dengan jeda di tanda baca."],
});

const readAloudItems = [
  readAloud(1, "My friends and I like to play football in the park after school.", ["Bunyi akhir -nd pada friends dan and terdengar.", "Tekanan pada FOOTball, bukan footBALL."]),
  readAloud(1, "Please remember to close the window before you leave the room.", ["Bunyi ee panjang pada please dan leave.", "Close dibaca /kləʊz/ (menutup), bukan /kləʊs/."]),
  readAloud(2, "The new library will open next month, and it will stay open until midnight during exams.", ["Library dibaca LAI-bruh-ree dengan tiga suku kata.", "Jeda singkat setelah koma."]),
  readAloud(2, "Thirty-three students passed the test, which was three more than last year.", ["Bunyi th pada thirty, three, dan the dibedakan dari t.", "Passed dibaca /pɑːst/, satu suku kata."]),
  readAloud(3, "Although the research was thorough, several questions about its methodology remain unanswered.", ["Thorough dibaca THUH-ruh, berbeda dari through.", "Tekanan pada methoDOLogy dan unANswered."]),
  readAloud(3, "The archaeologists' discovery fundamentally changed our understanding of the region's history.", ["Archaeologists dibaca ar-kee-OL-uh-jists.", "Fundamentally dan understanding diucapkan lengkap tanpa menelan suku kata."]),
];

const OPEN_SPEAK: Record<Lv, string[]> = {
  1: ["Langsung menjawab pertanyaan di kalimat pertama.", "Menambah dua atau tiga detail sederhana.", "Bicara minimal 30 detik tanpa jeda panjang."],
  2: ["Jawaban jelas di awal, lalu alasan dan contoh.", "Penghubung (first, also, for example, so).", "Bicara lancar sekitar satu menit.", "Tenses sesuai (past untuk cerita, present untuk kebiasaan)."],
  3: ["Pendapat jelas dan bernuansa.", "Alasan dikembangkan dengan contoh dan sisi lain.", "Kosakata tepat dan kalimat kompleks yang tetap jelas.", "Bicara lancar hingga mendekati 90 detik, ditutup kesimpulan singkat."],
};

const listenSpeak = speakTask("Listen, then Speak", 20, 90, OPEN_SPEAK);
const LISTEN_SPEAK = "Listen to the question, then record yourself answering it. Speak for 30 to 90 seconds.";

const listenThenSpeak = [
  listenSpeak(1, LISTEN_SPEAK, { audio: "What do you usually do in the morning before school or work?" }),
  listenSpeak(1, LISTEN_SPEAK, {
    audio: "Tell me about your favourite place to relax.",
    model: "My favourite place to relax is a small café near my house. It is quiet, and the chairs are very comfortable. I usually go there on Saturday afternoon with a book. I order a cup of hot chocolate and read for an hour or two. I like it because nobody is in a hurry there, and the staff are very friendly.",
  }),
  listenSpeak(2, LISTEN_SPEAK, { audio: "Describe a time when you helped someone. What happened, and how did you feel?" }),
  listenSpeak(2, LISTEN_SPEAK, { audio: "Do you prefer studying alone or with other people? Why?" }),
  listenSpeak(3, LISTEN_SPEAK, { audio: "Some people believe that technology makes us more isolated from each other. What is your opinion?" }),
  listenSpeak(3, LISTEN_SPEAK, { audio: "If you could change one thing about the education system in your country, what would it be, and why?" }),
];

const PHOTO_SPEAK: Record<Lv, string[]> = {
  1: ["Menyebut orang, tempat, dan kegiatan utama.", "Present continuous (is walking, are eating).", "Bicara minimal 30 detik."],
  2: ["Dari gambaran umum ke detail.", "Ungkapan letak (in the foreground, on the right, behind).", "Menebak suasana atau alasan dengan wajar (they might be…).", "Bicara lancar sekitar satu menit."],
  3: ["Deskripsi runtut dan rinci.", "Kosakata spesifik dan ungkapan dugaan (it appears that, presumably).", "Menghubungkan detail menjadi cerita atau interpretasi.", "Bicara lancar mendekati 90 detik."],
};

const photoSpeak = speakTask("Speak About the Photo", 20, 90, PHOTO_SPEAK);
const PHOTO_TALK = "Speak for 30 to 90 seconds about the image below.";

const speakAboutPhoto = [
  photoSpeak(1, PHOTO_TALK, { passage: "Photo: two children are building a sandcastle on a beach. Their father is sitting under a big umbrella behind them, and there are boats on the sea." }),
  photoSpeak(1, PHOTO_TALK, { passage: "Photo: a woman is cooking in a small kitchen. There are vegetables on the table, a pot on the stove, and a cat is sitting on the windowsill." }),
  photoSpeak(2, PHOTO_TALK, {
    passage: "Photo: a group of volunteers in orange vests is picking up rubbish along a river. Some are holding large bags, and one person is pulling a tyre out of the water.",
    model: "This photo shows a group of volunteers cleaning up a river. They are all wearing orange vests, so they are probably part of an organised event. In the foreground, a man is pulling an old tyre out of the water, and behind him two women are holding large bags full of plastic bottles. It looks like hard work, but the volunteers seem cheerful. I think events like this are a great way to protect the environment and bring a community together.",
  }),
  photoSpeak(2, PHOTO_TALK, { passage: "Photo: a classroom where students are working in small groups. One group is building a model out of cardboard, and the teacher is kneeling beside them to help." }),
  photoSpeak(3, PHOTO_TALK, { passage: "Photo: a street at night after a heavy storm. A fallen tree is blocking the road, the street lights are off, and a few neighbours are using torches to look at the damage." }),
  photoSpeak(3, PHOTO_TALK, { passage: "Photo: a large open-plan office. Most desks are empty, but a few employees are joining a video call on a big screen, while one person is working standing up at a tall desk." }),
];

const readSpeak = speakTask("Read, then Speak", 20, 90, OPEN_SPEAK);
const READ_SPEAK = "Read the prompt, then speak for 30 to 90 seconds. Try to answer all the points.";

const readThenSpeak = [
  readSpeak(1, `${READ_SPEAK} Talk about a friend you like spending time with. Say who the friend is, how you met, and what you do together.`),
  readSpeak(1, `${READ_SPEAK} Describe a shop or market you often visit. Say where it is, what you buy there, and why you like it.`),
  readSpeak(2, `${READ_SPEAK} Talk about a goal you want to achieve in the next five years. Say what the goal is, why it is important to you, and what you are doing to reach it.`, {
    model: "In the next five years, I want to finish a master's degree abroad, ideally in environmental engineering. This goal is important to me because my city has serious problems with flooding, and I would like to help solve them. At the moment, I am preparing in two ways. First, I am improving my English, because most good programmes require a high test score. Second, I am volunteering at a local organisation that monitors rivers, which gives me practical experience. I know it will be difficult, but I feel motivated.",
  }),
  readSpeak(2, `${READ_SPEAK} Describe a piece of technology that you use every day. Say what it is, how you use it, and how your life would be different without it.`),
  readSpeak(3, `${READ_SPEAK} Talk about a decision that was difficult for you to make. Explain what the options were, how you decided, and whether you would make the same choice today.`),
  readSpeak(3, `${READ_SPEAK} Some people think that famous athletes and entertainers are paid too much. Explain whether you agree, give reasons, and say what a fair system might look like.`),
];

const sampleSpeak = speakTask("Speaking Sample", 30, 180, {
  1: ["Menjawab topik dengan jelas sejak awal.", "Cerita atau penjelasan berurutan (first, then, finally).", "Bicara minimal satu menit; rekaman ini dikirim ke kampus."],
  2: ["Struktur rapi: pembuka, isi dengan contoh, penutup.", "Penghubung bervariasi dan tenses tepat.", "Bicara lancar satu sampai tiga menit."],
  3: ["Argumen atau cerita terstruktur dengan refleksi.", "Kosakata kaya dan kalimat kompleks.", "Pelafalan jelas dan intonasi alami.", "Bicara lancar mendekati tiga menit dengan kesimpulan."],
});

const SAMPLE_SPEAK = "You have 30 seconds to prepare. Then speak for 1 to 3 minutes. Your response will be shared with the institutions that receive your results.";

const speakingSample = [
  sampleSpeak(1, `${SAMPLE_SPEAK} Talk about your favourite festival or celebration. What happens, and why do you enjoy it?`),
  sampleSpeak(1, `${SAMPLE_SPEAK} Describe your best friend. How did you meet, and why are you good friends?`),
  sampleSpeak(2, `${SAMPLE_SPEAK} Talk about a teacher who influenced you. What did they do, and how did they change you?`),
  sampleSpeak(2, `${SAMPLE_SPEAK} Why do you want to study abroad, and what do you hope to gain from the experience?`),
  sampleSpeak(3, `${SAMPLE_SPEAK} Talk about a time when you changed your mind about something important. What made you change your opinion?`),
  sampleSpeak(3, `${SAMPLE_SPEAK} Some people say that failure is a better teacher than success. Do you agree? Use examples from your own life.`),
];

export const duolingoBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...readAndComplete,
    ...readAndSelect,
    ...fillInTheBlanks,
    ...interactiveReading,
    ...listenAndType,
    ...interactiveListening,
    ...writeAboutPhoto,
    ...readAndWrite,
    ...writingSample,
    ...interactiveWriting,
    ...readAloudItems,
    ...listenThenSpeak,
    ...speakAboutPhoto,
    ...readThenSpeak,
    ...speakingSample,
  ],
  taskGroups: [
    { name: "Reading", tasks: ["Read and Complete", "Read and Select", "Fill in the Blanks", "Interactive Reading"] },
    { name: "Listening", tasks: ["Listen and Type", "Interactive Listening"] },
    { name: "Writing", tasks: ["Write About the Photo", "Read and Write", "Writing Sample", "Interactive Writing"] },
    { name: "Speaking", tasks: ["Read Aloud", "Listen, then Speak", "Speak About the Photo", "Read, then Speak", "Speaking Sample"] },
  ],
  taskAlias: {
    "Complete the Sentences": "Interactive Reading",
    "Identify the Idea": "Interactive Reading",
    "Highlight the Answer": "Interactive Reading",
    "Title the Passage": "Interactive Reading",
    "Read, Then Write": "Read and Write",
    "Listen, Then Speak": "Listen, then Speak",
  },
};
