import type { Exam, Question } from "../types";
import { mc, place } from "../build";

/**
 * Bank soal Cambridge A2 Key (format umum; A2 Key for Schools sama formatnya):
 * Reading and Writing Part 1–7, Listening Part 1–5, Speaking Part 1–2.
 * Bertahap dari Dasar (≈ A1+) ke Menengah (≈ A2) dan Mahir (≈ A2 kuat/B1).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal
 * resmi. Gambar (Listening Part 1, Writing Part 7, Speaking Part 2) diganti
 * deskripsi tulisan.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

// ---------- Nama tugas resmi (dipakai juga oleh bagian latihan) ----------

export const KEY = {
  R1: "Part 1: Multiple choice (short texts)",
  R2: "Part 2: Multiple matching",
  R3: "Part 3: Multiple choice (long text)",
  R4: "Part 4: Multiple-choice cloze",
  R5: "Part 5: Open cloze",
  W6: "Part 6: Guided writing",
  W7: "Part 7: Picture story",
  L1: "Part 1: Multiple choice (pictures)",
  L2: "Part 2: Gap fill",
  L3: "Part 3: Multiple choice (dialogue)",
  L4: "Part 4: Multiple choice (short extracts)",
  L5: "Part 5: Matching",
  S1: "Part 1: Interview",
  S2: "Part 2: Discussion",
} as const;
const { R1, R2, R3, R4, R5, W6, W7, L1, L2, L3, L4, L5, S1, S2 } = KEY;

// ---------- Pembuat soal (diekspor untuk bagian latihan) ----------

/** Pilihan ganda dengan urutan opsi tetap (nama orang, huruf A–H). */
export const pick = (task: string, level: Lv, ctx: Ctx, prompt: string, options: string[], answer: number, explain: string): Question => ({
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
export const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

/** Letak jawaban benar tiap rumpang Part 4 (tiga opsi A, B, C). */
const SPOTS = [1, 0, 2, 2, 1, 0, 0, 2, 1, 1, 2, 0];
let spot = 0;
export const cloze = (level: Lv, text: string, gaps: string[][], explain: string): Question => ({
  type: "gap",
  task: R4,
  level,
  prompt: "Read the text. Choose the correct word (A, B or C) for each gap.",
  text,
  gaps: gaps.map((g) => place(g, SPOTS[spot++ % SPOTS.length])),
  explain,
});

export const open = (level: Lv, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: R5,
  level,
  prompt: "Write ONE word for the gap.",
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

export const guided = (level: Lv, situation: string, points: string[], model?: string): Question => ({
  type: "write",
  task: W6,
  level,
  prompt: `${situation}\n\nIn your ${situation.includes("note") ? "note" : "email"}:\n- ${points.join("\n- ")}\n\nWrite 25 words or more.`,
  minWords: 25,
  minutes: 10,
  checklist: [
    `Ketiga poin dibahas: ${points.join("; ")}.`,
    "Ada salam pembuka (Hi …, Dear …) dan penutup (See you, Love, Best wishes) dengan namamu.",
    "Kalimat lengkap dengan penghubung sederhana (and, but, because, so).",
    "Tenses tepat untuk tiap poin (will/going to untuk rencana, past simple untuk kejadian).",
    "Minimal 25 kata.",
  ],
  ...(model ? { model } : {}),
});

export const story = (level: Lv, pictures: [string, string, string], model?: string): Question => ({
  type: "write",
  task: W7,
  level,
  prompt: `Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: ${pictures[0]}\nPicture 2: ${pictures[1]}\nPicture 3: ${pictures[2]}\n\nWrite 35 words or more.`,
  minWords: 35,
  minutes: 15,
  checklist: [
    "Ketiga gambar diceritakan berurutan; tidak ada yang terlewat.",
    "Memakai past simple dengan benar (walked, saw, was, went).",
    "Penghubung urutan waktu: First, Then, After that, Suddenly, In the end.",
    "Kosakata yang cocok untuk benda dan kegiatan di gambar.",
    "Minimal 35 kata.",
  ],
  ...(model ? { model } : {}),
});

const NOTES = "Listen and complete the notes. Write one word, or a number, or a date, or a time.";
export const notes = (level: Lv, audio: string, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: L2,
  level,
  audio,
  prompt: NOTES,
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

export const interview = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S1,
  level,
  prompt: `Examiner: "${q}"`,
  speakSeconds: level === 1 ? 20 : 30,
  checklist: [
    "Menjawab pertanyaannya langsung dengan kalimat lengkap, bukan satu kata.",
    "Menambah satu atau dua detail (because…, and…, usually…).",
    "Tenses sesuai pertanyaan (present simple, past simple, would like).",
    "Pelafalan jelas dan tidak berhenti terlalu lama.",
  ],
  ...(model ? { model } : {}),
});

export const discuss = (level: Lv, topic: string, pictures: string[], followUp: string, model?: string): Question => ({
  type: "speak",
  task: S2,
  level,
  prompt: `Examiner: "Here are some pictures that show different ${topic}." (Pictures: ${pictures.join(", ")}.)\n\n"Do you like these different ${topic}? Say why or why not. Talk together." (Practise alone: give your opinion about each picture, then answer the examiner.)\n\nExaminer: "${followUp}"`,
  prepSeconds: 10,
  speakSeconds: 90,
  checklist: [
    "Memberi pendapat tentang beberapa gambar (I like…, I don't like…, … is OK).",
    "Selalu memberi alasan (because it's fun/expensive/boring/healthy).",
    "Mengajak pasangan bicara: What about you? Do you like…?",
    "Menjawab pertanyaan lanjutan examiner dengan alasan.",
  ],
  ...(model ? { model } : {}),
});

// ================= READING AND WRITING =================

// ----- Part 1: Multiple choice (short texts) -----

const NOTICE = "What does the notice say?";

const reading1: Question[] = [
  ...choose(R1, 1, { passage: "SWIMMING POOL\nChildren under 8 must swim with an adult." }, [
    [NOTICE, ["Young children cannot be in the pool alone.", "Adults cannot use the pool.", "Children under 8 cannot swim here."], "Must swim with an adult = harus berenang bersama orang dewasa. Anak kecil tetap boleh berenang, asal tidak sendirian."],
  ]),
  ...choose(R1, 1, { passage: "Hi Tom,\nI can't come to the cinema tonight. I've got a bad cold. Can we go on Saturday instead?\nBen" }, [
    ["Why did Ben write this message?", ["to change the day of their plan", "to invite Tom to the cinema for the first time", "to ask Tom to buy him some medicine"], "Ben tidak bisa datang malam ini dan mengusulkan Saturday instead, jadi ia mengganti hari."],
  ]),
  ...choose(R1, 1, { passage: "RIVER CAFÉ\nOpen every day 8 am – 6 pm\nClosed on Mondays in January" }, [
    [NOTICE, ["In January, you cannot visit the café on Mondays.", "The café is closed every Monday.", "The café closes at 6 pm only in January."], "Kafe hanya tutup hari Senin pada bulan Januari. Di bulan lain buka setiap hari sampai pukul 6 sore."],
  ]),
  ...choose(R1, 2, { passage: "FOR SALE\nGirl's bike, blue, two years old. Only used a few times. £40 or best offer. Call Sara after 5 pm." }, [
    ["What does Sara say about the bike?", ["It is almost like new.", "She has ridden it every day for two years.", "You must pay exactly £40 for it."], "Only used a few times = baru dipakai beberapa kali, jadi hampir baru. Or best offer berarti harga masih bisa ditawar."],
  ]),
  ...choose(R1, 2, { passage: "Mum,\nI've taken your umbrella because mine is broken. I'll buy a new one in town after school.\nLily" }, [
    ["What does Lily tell her mother?", ["She is using her mother's umbrella today.", "She needs money to buy an umbrella.", "She has broken her mother's umbrella."], "Lily membawa payung ibunya karena payungnya sendiri (mine) yang rusak."],
  ]),
  ...choose(R1, 2, { passage: "LIBRARY\nBooks must be returned within three weeks. You can renew them on our website." }, [
    [NOTICE, ["You can keep a book longer if you renew it online.", "You must return books on the website.", "You can only borrow three books."], "Renew = memperpanjang masa pinjam. Bukunya dikembalikan ke perpustakaan, bukan lewat situs."],
  ]),
  ...choose(R1, 3, { passage: "STUDENTS\nThe school trip to the science museum is now on 14 May, not 7 May. Please give your forms to Mr Hall by Friday." }, [
    ["What should students do?", ["hand in a form before the end of the week", "go to the museum on 7 May", "pay Mr Hall on 14 May"], "Give your forms to Mr Hall by Friday = serahkan formulir paling lambat Jumat. Tanggal 7 Mei sudah dibatalkan."],
  ]),
  ...choose(R1, 3, { passage: "Hi Anna,\nThanks for lending me your notes. I've copied the ones I need, so I'll give them back tomorrow in maths, unless you need them tonight? Let me know.\nKate" }, [
    ["Kate wants Anna to", ["tell her if she needs the notes earlier", "lend her some more notes", "help her with her maths homework"], "Unless you need them tonight? Let me know = beri tahu kalau catatannya dibutuhkan malam ini, lebih awal dari rencana."],
  ]),
  ...choose(R1, 3, { passage: "TRAIN PASSENGERS\nTickets bought on the train cost more than tickets bought at the station or online." }, [
    [NOTICE, ["It is cheaper to buy your ticket before you get on.", "You cannot buy tickets on the train.", "Online tickets are more expensive than station tickets."], "Tiket di kereta lebih mahal, jadi beli sebelum naik (di stasiun atau daring) lebih murah. Tiket di kereta tetap bisa dibeli."],
  ]),
];

// ----- Part 2: Multiple matching -----

const daysOut = `My favourite day out

A  Lucy
My favourite day out is at the beach near my grandparents' house. We usually go by car, and it takes about an hour. I love swimming in the sea, but the water is always cold! In the evening, my grandmother cooks fish for everyone.

B  Sam
I really enjoy going to the zoo in the city. I go with my older brother on the bus. My favourite animals are the monkeys because they are so funny. We always take sandwiches with us because the café there is very expensive.

C  Mia
On my perfect day out, I go to the mountains with my dad. We walk for four or five hours and take lots of photos. I don't like getting up early, but you have to start before eight o'clock. At the end of the day, we're always tired but happy.`;
const daysOutOpts = ["A (Lucy)", "B (Sam)", "C (Mia)"];

const jobs = `Our part-time jobs

A  Daniel
I work in a bookshop on Saturdays. The pay isn't very good, but I can buy books for half price, which I love. The shop is quiet in the morning, so I have time to read. In the afternoon it's much busier.

B  Rosa
I teach swimming to young children twice a week after school. I've been a good swimmer since I was little, so it's easy for me. The children are sometimes noisy, but I enjoy it. I'm saving my money for a trip to Spain next summer.

C  Ahmed
I deliver newspapers every morning before school. I have to get up at half past five, even in winter when it's dark and cold. I don't mind, because I like riding my bike and I can listen to music. My parents say the job has made me more organised.`;
const jobsOpts = ["A (Daniel)", "B (Rosa)", "C (Ahmed)"];

const cooks = `Learning to cook

A  Ellie
I started cooking last year when my mum went back to work. At first I could only make pasta, but now I cook dinner for the family twice a week. I use recipes from the internet, though I often change them a little. My little brother is my hardest critic!

B  Marco
My grandfather was a chef, and he taught me everything. We cook together every Sunday, and he never uses a recipe; he just knows. I'd like to work in a restaurant one day, but my parents want me to go to university first.

C  Hana
I took a cooking course at the community centre because I was tired of eating the same things. There were eight of us, all different ages, and I made some good friends. The course has finished now, but we still meet once a month to cook for each other.`;
const cooksOpts = ["A (Ellie)", "B (Marco)", "C (Hana)"];

const reading2: Question[] = [
  pick(R2, 1, { passage: daysOut }, "Who travels by public transport?", daysOutOpts, 1, "Sam pergi ke kebun binatang naik bus (on the bus). Lucy naik mobil, Mia berjalan kaki di gunung."),
  pick(R2, 1, { passage: daysOut }, "Who says the day starts too early for them?", daysOutOpts, 2, "Mia: I don't like getting up early, but you have to start before eight o'clock."),
  pick(R2, 1, { passage: daysOut }, "Who eats a meal cooked by a family member?", daysOutOpts, 0, "Nenek Lucy memasak ikan untuk semua orang. Sam membawa roti lapis sendiri."),
  pick(R2, 2, { passage: jobs }, "Who gets a discount at work?", jobsOpts, 0, "Daniel bisa membeli buku setengah harga (half price) di toko tempatnya bekerja."),
  pick(R2, 2, { passage: jobs }, "Who is working to pay for a holiday?", jobsOpts, 1, "Rosa menabung untuk perjalanan ke Spanyol musim panas depan."),
  pick(R2, 2, { passage: jobs }, "Who says that their job has changed them in a good way?", jobsOpts, 2, "Orang tua Ahmed bilang pekerjaannya membuatnya lebih teratur (more organised)."),
  pick(R2, 3, { passage: cooks }, "Who started cooking because of a change in their family's routine?", cooksOpts, 0, "Ellie mulai memasak saat ibunya kembali bekerja, jadi rutinitas keluarga berubah."),
  pick(R2, 3, { passage: cooks }, "Who doesn't follow written instructions when they cook?", cooksOpts, 1, "Kakek Marco never uses a recipe. Ellie memakai resep dari internet walau sedikit mengubahnya."),
  pick(R2, 3, { passage: cooks }, "Who still sees people they met while learning?", cooksOpts, 2, "Kursus Hana sudah selesai, tetapi mereka masih bertemu sebulan sekali."),
];

// ----- Part 3: Multiple choice (long text) -----

const newSchool = `A new school in a new country

Last September, thirteen-year-old Pablo moved with his family from Spain to Manchester because of his mother's job. "I was really worried before my first day," he says. "My English was OK, but I didn't know anyone."

On the first morning, his teacher asked a boy called Owen to show Pablo around. "Owen was great. He helped me find my classrooms and sat with me at lunch." Pablo found some lessons difficult at first, especially history, because there were so many new words. Maths was easier, because numbers are the same in every language!

Now Pablo plays in the school football team and has lots of friends. "The only thing I don't like is the weather," he laughs. "It rains much more than in Spain. But I'm happy here."`;

const sailing = `Sailing round Britain

When Kitty Morgan was eight, her uncle took her out on his small boat for the first time. "I was sick all afternoon," she remembers, "but I still wanted to go again the next weekend." Eight years later, Kitty has just become one of the youngest people to sail all the way around Britain alone.

The journey took her 62 days. She stopped at harbours along the coast to buy food and sleep, and her parents followed her progress on a phone app. "The hardest part wasn't the big waves," she says. "It was feeling lonely at night. I talked to my family on the radio every evening, and that really helped."

Kitty raised more than £5,000 for a charity that teaches city children to sail. Next year she plans to take a break from long trips and concentrate on her school exams. "After that," she says, "who knows?"`;

const streetArt = `Ben Carter's street art tours

Five years ago, Ben Carter was working in a bank in Bristol and spending his lunch breaks walking around the city. He started taking photos of the paintings he saw on walls and putting them online. "I didn't expect anyone to be interested," he says, "but people began asking me where to find them."

So Ben decided to offer a free walking tour one Saturday. Twelve people came. A month later, he was running three tours a week, and soon afterwards he left the bank. Today his company has four guides, and tours are available in English, French and Spanish.

Ben says the job is not always easy. "Street art changes all the time. A painting that's here this week may be covered by a new one next week, so I have to check the route every morning." But that is also what he loves about it. "Every tour is different, even for me."`;

const reading3: Question[] = [
  ...choose(R3, 1, { passage: newSchool }, [
    ["Why did Pablo's family move to Manchester?", ["because of his mother's work", "because Pablo wanted to learn English", "because they had friends there"], "Bacaan: because of his mother's job."],
    ["Which subject did Pablo find hard at the beginning?", ["history", "maths", "football"], "Sejarah sulit karena banyak kata baru. Matematika justru lebih mudah."],
    ["What does Pablo say about his life in Manchester now?", ["He is happy, but he doesn't like the rain.", "He wants to go back to Spain.", "He still doesn't have many friends."], "The only thing I don't like is the weather… But I'm happy here."],
  ]),
  ...choose(R3, 2, { passage: sailing }, [
    ["What happened the first time Kitty went sailing?", ["She felt ill, but she wanted to go again.", "She was too frightened to go again.", "Her uncle gave her his boat."], "I was sick all afternoon, but I still wanted to go again the next weekend."],
    ["What did Kitty find most difficult during the journey?", ["being alone at night", "sailing in big waves", "finding places to buy food"], "The hardest part wasn't the big waves. It was feeling lonely at night."],
    ["What is Kitty going to do next year?", ["focus on her studies", "sail around another country", "start working for a charity"], "Concentrate on her school exams = fokus pada ujian sekolah."],
  ]),
  ...choose(R3, 3, { passage: streetArt }, [
    ["How did Ben's business begin?", ["People wanted to know where the paintings in his photos were.", "His manager at the bank asked him to start it.", "He studied art and wanted to share what he knew."], "Orang mulai bertanya di mana lukisan dalam fotonya, lalu ia membuka tur gratis."],
    ["What does the text say about Ben's company now?", ["It offers tours in more than one language.", "Ben does all the tours himself.", "It still offers free tours on Saturdays."], "Tours are available in English, French and Spanish. Kini ada empat pemandu, dan tur gratis hanya di awal."],
    ["Why does Ben enjoy his job?", ["because the tours are never exactly the same", "because he can paint on the walls himself", "because it is easier than working in a bank"], "Lukisan terus berganti, jadi Every tour is different, even for me."],
  ]),
];

// ----- Part 4: Multiple-choice cloze -----

const reading4: Question[] = [
  cloze(
    1,
    "The panda is a large animal that [0] in the mountains of China. Pandas eat bamboo for about twelve hours [1] day.",
    [
      ["lives", "stays", "goes"],
      ["a", "the", "one"],
    ],
    "Hewan yang tinggal di suatu habitat: lives in. Untuk frekuensi dipakai a: twelve hours a day (sehari).",
  ),
  cloze(
    1,
    "The first bicycles did not [0] pedals. People moved them by pushing their feet on the ground. Today, there are more than one billion bikes [1] the world.",
    [
      ["have", "get", "take"],
      ["in", "on", "at"],
    ],
    "Benda yang punya bagian: have pedals. In the world = di dunia (bukan on atau at).",
  ),
  cloze(
    1,
    "Chocolate comes [0] the seeds of the cacao tree. These trees only grow in hot countries, [1] as Ghana and Brazil.",
    [
      ["from", "of", "by"],
      ["such", "like", "so"],
    ],
    "Come from = berasal dari. Such as = seperti (memberi contoh); like tidak diikuti as.",
  ),
  cloze(
    2,
    "The London Underground, which opened in 1863, was the first underground railway in the world. Millions of passengers [0] it every day, and many people call it 'the Tube' [1] of the shape of its tunnels.",
    [
      ["use", "spend", "carry"],
      ["because", "since", "so"],
    ],
    "Penumpang memakai kereta: use it. Because of + kata benda = karena; since dan so tidak bisa diikuti of.",
  ),
  cloze(
    2,
    "Mount Everest is the highest mountain in the world. Every year, hundreds of climbers [0] Nepal to climb it, but the weather can [1] it very dangerous. Most people need about two months to [2] the climb.",
    [
      ["visit", "travel", "arrive"],
      ["make", "do", "get"],
      ["finish", "close", "pass"],
    ],
    "Visit + tempat tanpa preposisi (travel dan arrive butuh to/in). Make it dangerous = membuatnya berbahaya. Finish the climb = menyelesaikan pendakian.",
  ),
  cloze(
    2,
    "Kites were invented in China more than two thousand years ago. At first, people did not fly them for fun. Soldiers used them to [0] messages, and farmers [1] them to frighten birds away from their fields.",
    [
      ["send", "post", "say"],
      ["used", "did", "worked"],
    ],
    "Send messages = mengirim pesan; post dipakai untuk surat lewat pos. Use something to do something = memakai sesuatu untuk.",
  ),
  cloze(
    3,
    "Coffee is one of the world's most popular drinks, but nobody knows [0] who first made it. One old story says that a goat farmer in Ethiopia [1] that his goats had lots of energy after eating the red fruit of a certain plant. Today, Brazil [2] more coffee than any other country.",
    [
      ["exactly", "really", "clearly"],
      ["noticed", "watched", "looked"],
      ["produces", "creates", "builds"],
    ],
    "Nobody knows exactly = tak ada yang tahu pasti. Notice that = menyadari bahwa; watch dan look tidak diikuti that. Produce coffee = menghasilkan kopi.",
  ),
  cloze(
    3,
    "Many people believe that goldfish can only remember things for three seconds, but this is not [0]. Scientists have [1] that goldfish can learn to recognise sounds and colours, and they can remember them for months.",
    [
      ["true", "sure", "real"],
      ["shown", "taught", "told"],
    ],
    "This is not true = ini tidak benar. Show that = membuktikan/menunjukkan bahwa; tell butuh objek orang (told us that).",
  ),
];

// ----- Part 5: Open cloze -----

const reading5: Question[] = [
  open(1, "Hi Sam, thanks ___ your email.", "for", "Thanks for + kata benda: thanks for your email."),
  open(1, "We stayed ___ a small hotel near the beach.", "in", "Stay in/at a hotel.", ["at"]),
  open(1, "Last week there ___ lots of people at the party.", "were", "Past simple, jamak: there were."),
  open(2, "My sister is two years older ___ me.", "than", "Perbandingan: older than."),
  open(2, "Have you ___ been to Scotland? I'd love to go one day.", "ever", "Have you ever been…? = pernahkah kamu…?"),
  open(2, "Can you send me a photo ___ your new bedroom?", "of", "A photo of something = foto (dari) sesuatu."),
  open(2, "I'm going to the cinema tonight. Would you like to come ___ me?", "with", "Come with me = ikut bersamaku."),
  open(3, "I didn't go to the party ___ I was feeling ill.", "because", "Alasan dalam klausa lengkap: because.", ["as", "since"]),
  open(3, "We've lived in this flat ___ 2019.", "since", "Present perfect + titik awal waktu: since."),
  open(3, "Let me know ___ you can come on Saturday or not.", "whether", "… or not menunjukkan pilihan: whether (if juga diterima).", ["if"]),
];

// ----- Part 6: Guided writing -----

const writing6: Question[] = [
  guided(
    1,
    "You want to go to the cinema with your English friend, Alex. Write an email to Alex.",
    ["say which film you want to see", "suggest a day to go", "say how you will get there"],
    "Hi Alex,\nWould you like to see the new space film with me? Let's go on Saturday afternoon. We can take the number 12 bus to the cinema together, and my mum can drive us home.\nSee you,\nDina",
  ),
  guided(
    1,
    "Your English friend, Jo, is coming to your house tomorrow. Write a note to Jo.",
    ["tell Jo what time to come", "say what you will do together", "say what Jo should bring"],
  ),
  guided(
    2,
    "You borrowed a book from your classmate, Chris, but you have lost it. Write an email to Chris.",
    ["say sorry", "explain what happened", "say what you will do"],
    "Hi Chris,\nI'm really sorry, but I've lost your book. I think I left it on the bus on Monday. I called the bus company, but they haven't found it. I'll buy you a new one this weekend.\nRiko",
  ),
  guided(
    2,
    "You have just started a new hobby. Write an email to your English friend, Sam.",
    ["say what the hobby is", "say where and when you do it", "say why you like it"],
  ),
  guided(
    3,
    "Your English teacher, Mrs Wilson, wants to know about a school trip you went on last week. Write an email to Mrs Wilson.",
    ["say where you went", "say what you enjoyed most", "say what you didn't like"],
    "Dear Mrs Wilson,\nLast week our class went to the national museum. I enjoyed the old maps most because they were beautiful. I didn't like the long bus journey, though. It took three hours!\nBest wishes,\nNadia",
  ),
];

// ----- Part 7: Picture story -----

const writing7: Question[] = [
  story(
    1,
    [
      "A boy, Leo, is walking his dog in the park.",
      "The dog runs after a ball and jumps into a lake.",
      "Leo and the wet dog are at home. Leo's mum is laughing and holding a towel.",
    ],
    "Last Sunday, Leo took his dog to the park. He threw a ball, but it went into the lake. The dog ran after it and jumped into the water! Then they walked home. The dog was very wet and dirty, and Leo's mum laughed and gave him a towel.",
  ),
  story(2, [
    "A girl, Emma, is waiting at a bus stop in the rain.",
    "The bus drives past without stopping.",
    "Her friend's mother stops her car, and Emma arrives at school smiling.",
  ]),
  story(
    2,
    [
      "Two friends, Tom and Ali, are making a cake in the kitchen.",
      "They are watching TV, and there is smoke coming from the oven.",
      "The black cake is on the table, and the boys are eating pizza.",
    ],
    "On Saturday, Tom and Ali decided to make a chocolate cake. They put it in the oven and then went to watch a football match on TV. After an hour, they saw smoke in the kitchen. The cake was black! In the end, they ordered a pizza and laughed about it.",
  ),
  story(3, [
    "A woman, Mrs Brown, finds a wallet on a seat on a train.",
    "She takes the wallet to the ticket office at the station.",
    "A young man gives Mrs Brown some flowers and says thank you.",
  ]),
];

// ================= LISTENING =================

// ----- Part 1: Multiple choice (pictures) -----

const listen1: Question[] = [
  ...choose(L1, 1, { audio: "Girl: Mum, what time does the film start tonight? Woman: Well, the doors open at seven fifteen, and the film starts half an hour later, at quarter to eight. Girl: So we need to leave home at seven? Woman: Yes, that's right." }, [
    ["What time does the film start?", ["7.45", "7.15", "7.00"], "Pintu dibuka 7.15, film mulai setengah jam kemudian: quarter to eight (7.45). Pukul 7.00 adalah waktu berangkat."],
  ]),
  ...choose(L1, 1, { audio: "Man: Did you buy anything at the market? Woman: Well, I wanted some new shoes, but they were too expensive. I got this hat instead, and a T-shirt for my brother's birthday. Man: The hat's nice." }, [
    ["What did the woman buy for herself?", ["a hat", "some shoes", "a T-shirt"], "Sepatunya terlalu mahal. Kaus untuk adiknya, jadi untuk dirinya sendiri ia membeli topi."],
  ]),
  ...choose(L1, 1, { audio: "Boy: How are you getting to the football match on Saturday? Girl: I usually go by bus, but my dad's driving there this time, so he's taking me in the car. Do you want to come with us? Boy: Yes, please! My bike's broken." }, [
    ["How will the girl travel to the match?", ["by car", "by bus", "by bike"], "Biasanya naik bus, tetapi kali ini ayahnya mengantar dengan mobil."],
  ]),
  ...choose(L1, 2, { audio: "Woman: Excuse me, where's the library? Man: Go along this street, past the bank, and turn left at the post office. The library's opposite the park. Woman: Opposite the park. Thanks." }, [
    ["Where is the library?", ["opposite the park", "next to the bank", "behind the post office"], "The library's opposite the park. Bank dan kantor pos hanya penunjuk jalan."],
  ]),
  ...choose(L1, 2, { audio: "Woman: What's the weather going to be like for our walk tomorrow? Man: The forecast says it'll be cloudy in the morning, but it won't rain. Then it'll be sunny in the afternoon. Woman: Great, let's go after lunch then." }, [
    ["What will the weather be like when they go for their walk?", ["sunny", "cloudy", "rainy"], "Mereka pergi setelah makan siang, saat cuaca cerah (sunny in the afternoon)."],
  ]),
  ...choose(L1, 2, { audio: "Boy: Is that your sister in the photo, the one with long hair? Girl: No, that's my cousin. My sister's the one next to her, with short hair and glasses. Boy: Oh, she looks like you!" }, [
    ["Which girl is the girl's sister?", ["the girl with short hair and glasses", "the girl with long hair", "the girl with long hair and glasses"], "Yang berambut panjang adalah sepupunya. Saudarinya berambut pendek dan berkacamata."],
  ]),
  ...choose(L1, 3, { audio: "Man: How much is a ticket to the museum? Woman: It's twelve pounds for adults and six for children, but on Wednesdays it's half price for everyone. Man: It's Wednesday today, isn't it? So for me that's… Woman: Six pounds, yes." }, [
    ["How much does the man pay?", ["£6", "£12", "£3"], "Harga dewasa £12, hari Rabu setengah harga: £6. £3 adalah harga anak-anak hari Rabu."],
  ]),
  ...choose(L1, 3, { audio: "Girl: Did you enjoy your holiday? Boy: Yes, it was great. I wanted to go to the beach, and my parents wanted a hotel in the mountains, but in the end we all agreed on camping. We stayed in a tent by a lake. Girl: Sounds lovely." }, [
    ["Where did the boy stay on holiday?", ["in a tent by a lake", "in a hotel in the mountains", "in a flat near the beach"], "In the end we all agreed on camping… in a tent by a lake. Pantai dan hotel hanya keinginan awal."],
  ]),
];

// ----- Part 2: Gap fill -----

const castle =
  "Hello everyone. I'd like to tell you about next week's school trip to Bramley Castle. We're going on Thursday, not Wednesday as I said before. The coach leaves from the school car park at half past eight, so please arrive ten minutes early. The trip costs fifteen pounds, and that includes the ticket for the castle. You'll need to bring your own lunch, and please wear comfortable shoes, because we'll be walking a lot. At the castle, a guide called Mrs Fenwick will show us around. That's F, E, N, W, I, C, K. If you have any questions, come and see me in room twelve.";

const artCourse =
  "This summer, the Riverside Art Centre is running a painting course for young people aged twelve to sixteen. The course is on every Tuesday and Friday afternoon in July, from two until four. Classes are in the big room on the first floor. You don't need to bring anything, because we'll give you paper and paints, but you might want to bring an old shirt to wear. The teacher is Martin Douglas, who has painted pictures for lots of children's books. The course costs forty pounds, and you can book on our website.";

const listen2: Question[] = [
  notes(1, castle, "School trip to Bramley Castle\nDay: ___", "Thursday", "We're going on Thursday, not Wednesday."),
  notes(1, castle, "Coach leaves at: ___ a.m.", "8.30", "Half past eight = 8.30. Datang sepuluh menit lebih awal hanya saran.", ["8:30", "half past eight", "eight thirty"]),
  notes(1, castle, "Cost: £___", "15", "The trip costs fifteen pounds.", ["fifteen"]),
  notes(2, castle, "Name of guide: Mrs ___", "Fenwick", "Nama dieja: F, E, N, W, I, C, K. Di Part 2 ejaan nama harus tepat."),
  notes(2, artCourse, "Summer painting course\nDays: Tuesday and ___", "Friday", "Every Tuesday and Friday afternoon in July."),
  notes(2, artCourse, "Room: on the ___ floor", "first", "In the big room on the first floor.", ["1st"]),
  notes(2, artCourse, "Bring: an old ___", "shirt", "Kertas dan cat disediakan; yang perlu dibawa hanya an old shirt."),
  notes(3, artCourse, "The teacher has painted pictures for children's ___", "books", "Martin Douglas has painted pictures for lots of children's books."),
];

// ----- Part 3: Multiple choice (dialogue) -----

const party =
  "Jack: Hi Sophie. Are you coming to Megan's birthday party on Saturday? Sophie: I'd love to, but I've got a swimming competition in the morning. What time does the party start? Jack: At three o'clock. Sophie: Oh, that's fine. The competition finishes at twelve. Where is it? Jack: Not at her house. Her mum's booked the bowling centre in town, and afterwards we're having pizza at the café there. Sophie: Great. What are you giving her? Jack: I wanted to get her a book, but her brother said she's got lots. So I've bought her a game for her computer. Sophie: Hmm, I don't know what to get her. Maybe some earrings? She loves jewellery. Jack: Good idea. Shall we go to the party together? My dad can take us. Sophie: Thanks! Can you pick me up at the sports centre?";

const gardenJob =
  "Dad: How was the interview at the garden centre, Maya? Maya: Good, I think. They've offered me the job! Dad: Well done! What will you be doing? Maya: Mostly watering the plants and helping customers carry things to their cars. I asked if I could work on the till, but they said I need more experience first. Dad: And how many days a week? Maya: They wanted me five days, but I said I could only do three because of my guitar lessons. They were fine with that. Dad: And the pay? Maya: It's not great, but staff get a discount, so I can buy some flowers for Grandma's garden. Dad: She'll like that. When do you start? Maya: Next Monday. I need to buy some strong boots before then, though. Dad: We can go shopping on Saturday.";

const listen3: Question[] = [
  ...choose(L3, 2, { audio: party }, [
    ["What is Sophie doing on Saturday morning?", ["taking part in a swimming competition", "going bowling", "buying a present"], "I've got a swimming competition in the morning. Bowling baru sore hari."],
    ["Where is the party?", ["at the bowling centre", "at Megan's house", "at the swimming pool"], "Not at her house. Her mum's booked the bowling centre in town."],
    ["What has Jack bought for Megan?", ["a computer game", "a book", "some earrings"], "Buku batal karena Megan sudah punya banyak; anting adalah ide Sophie."],
    ["Where will Jack's dad collect Sophie?", ["at the sports centre", "at her house", "in town"], "Can you pick me up at the sports centre?"],
  ]),
  ...choose(L3, 3, { audio: gardenJob }, [
    ["What does Maya want to do at work but can't do yet?", ["work on the till", "water the plants", "help customers"], "Ia bertanya apakah boleh di kasir (till), tetapi butuh pengalaman dulu."],
    ["How many days a week will Maya work?", ["three", "five", "two"], "Mereka ingin lima hari, tetapi Maya hanya bisa tiga dan itu disetujui."],
    ["Why is Maya pleased about the staff discount?", ["She can buy flowers for her grandmother.", "She needs cheap boots for work.", "It makes the pay very good."], "Diskon karyawan membuatnya bisa membeli bunga untuk kebun neneknya. Gajinya sendiri not great."],
    ["What does Maya need to buy before she starts?", ["boots", "a guitar", "flowers"], "I need to buy some strong boots before then."],
  ]),
];

// ----- Part 4: Multiple choice (short extracts) -----

const listen4: Question[] = [
  ...choose(L4, 1, { audio: "Hello, I'd like to make an appointment, please. My tooth has been hurting since yesterday, and it's getting worse. Is there any time this afternoon? Half past four? Yes, that's fine. Thank you." }, [
    ["You hear a woman on the phone. Who is she talking to?", ["someone at a dentist's", "someone at a hairdresser's", "someone at a restaurant"], "Ia membuat janji karena giginya sakit (my tooth has been hurting)."],
  ]),
  ...choose(L4, 1, { audio: "On Saturday I went to see my favourite band. I waited all year for that concert! But when we arrived, they said the singer was ill and the concert was cancelled. I couldn't believe it. We just went home." }, [
    ["You hear a boy talking about his weekend. How did he feel?", ["disappointed", "excited", "bored"], "Konser yang ditunggu setahun dibatalkan: kecewa."],
  ]),
  ...choose(L4, 2, { audio: "Good afternoon, shoppers. Don't forget that today only, all summer clothes are half price on the second floor. That's T-shirts, shorts and swimwear, all at fifty per cent off. The offer ends when the shop closes at eight." }, [
    ["You hear an announcement in a shop. What is it about?", ["a special price", "a new shop", "the closing time"], "Pengumuman tentang diskon setengah harga. Jam tutup hanya disebut sebagai batas penawaran."],
  ]),
  ...choose(L4, 2, { audio: "Girl: What do you think? This one's nice, but it's a bit big. Boy: Try the blue one. Girl: Hmm, it fits better, but I don't really like the colour. Boy: Well, they've got it in green too. Ask the shop assistant." }, [
    ["You hear two friends talking. What are they doing?", ["choosing some clothes", "buying a present", "painting a room"], "It's a bit big, it fits better, shop assistant: mereka memilih pakaian."],
  ]),
  ...choose(L4, 2, { audio: "Right, everyone, before you go. The test is next Monday, so please look at chapters four and five again this weekend. You don't need to do the exercises at the end of the chapters; just read them carefully. See you on Monday." }, [
    ["You hear a teacher talking to her class. What does she want the students to do?", ["read some chapters again", "do some exercises", "come to school on Saturday"], "Look at chapters four and five again… just read them carefully. Latihan tidak perlu dikerjakan."],
  ]),
  ...choose(L4, 3, { audio: "I've been working at the hotel for three months now. The hours are long, and the pay is about the same as at my old job. But the people I work with are really friendly, and that makes such a difference. We often go out together after work." }, [
    ["You hear a man talking about his new job. What does he like most about it?", ["the people he works with", "the hours", "the money"], "Jam kerja panjang dan gaji biasa saja; yang membuat beda adalah rekan kerja yang ramah."],
  ]),
  ...choose(L4, 3, { audio: "Hi Ellie, it's Grace. Listen, I'm at the station and I've just realised I left my purse at your house. I think it's on the kitchen table. Could you keep it for me? I'll come and get it tomorrow after school. Thanks!" }, [
    ["You hear a girl leaving a message for her friend. Why is she phoning?", ["to ask her friend to look after something", "to invite her friend somewhere", "to say she will be late"], "Dompetnya tertinggal; Could you keep it for me? = tolong simpankan."],
  ]),
  ...choose(L4, 3, { audio: "We went to that new Italian place on Friday. The food was delicious, really fresh, but we waited almost an hour for our main course, and the waiter never said sorry. I'd go back for the food, but I hope the service gets better." }, [
    ["You hear a woman talking about a restaurant. What does she think of it?", ["The food was good, but the service was slow.", "The food and the service were both excellent.", "It was too expensive for what it was."], "Makanannya enak, tetapi menunggu hampir sejam dan pelayan tidak minta maaf."],
  ]),
];

// ----- Part 5: Matching -----

const picnic =
  "Boy: Mrs Kent asked me to check what everyone's bringing to the class picnic. Girl: OK. What's Ollie bringing? Boy: He said sandwiches at first, but his mum's making a big cake, so he's bringing that instead. Girl: Lovely. And Freya? Boy: Freya's bringing drinks. She wanted to make a salad, but she hasn't got time. Girl: What about Sam? Boy: Sam's dad has a shop, so he's bringing lots of fruit. Girl: Great. I'm bringing plates, by the way.";
const picnicOpts = ["A. bread", "B. cake", "C. crisps", "D. drinks", "E. fruit", "F. plates", "G. salad", "H. sandwiches"];

const neighbours =
  "Woman: So, Dad, you know all the neighbours. What do they do? Man: Well, Mr Patel at number ten used to be a teacher, but now he drives a taxi. Woman: And Mrs Green? Man: She's a nurse at the hospital. Her husband's the one who works at the bank. Woman: What about the young man next door, Lewis? Man: Lewis? He wants to be a pilot one day, but at the moment he works in a café.";
const neighboursOpts = ["A. bank worker", "B. café worker", "C. doctor", "D. nurse", "E. pilot", "F. police officer", "G. taxi driver", "H. teacher"];

const listen5: Question[] = [
  pick(L5, 2, { audio: picnic }, "What is Ollie bringing to the picnic?", picnicOpts, 1, "Awalnya sandwiches, tetapi ibunya membuat kue besar, so he's bringing that instead."),
  pick(L5, 2, { audio: picnic }, "What is Freya bringing to the picnic?", picnicOpts, 3, "Freya's bringing drinks. Salad batal karena tidak sempat."),
  pick(L5, 2, { audio: picnic }, "What is Sam bringing to the picnic?", picnicOpts, 4, "Ayah Sam punya toko, jadi ia membawa banyak buah. Piring dibawa oleh si perempuan."),
  pick(L5, 3, { audio: neighbours }, "What is Mr Patel's job now?", neighboursOpts, 6, "Used to be a teacher (dulu), but now he drives a taxi."),
  pick(L5, 3, { audio: neighbours }, "What is Mrs Green's job?", neighboursOpts, 3, "She's a nurse at the hospital. Yang bekerja di bank adalah suaminya."),
  pick(L5, 3, { audio: neighbours }, "What is Lewis's job at the moment?", neighboursOpts, 1, "Pilot hanya cita-cita; at the moment he works in a café."),
];

// ================= SPEAKING =================

const speaking1: Question[] = [
  interview(1, "What's your name? Where do you live?", "My name's Rani, and I live in Bandung. It's a big city in Indonesia. I live with my parents and my little brother."),
  interview(1, "Do you have any brothers or sisters?"),
  interview(2, "What do you usually do at the weekend?", "I usually play badminton with my friends on Saturday morning. On Sunday, I often visit my grandparents, and in the evening I watch films with my family."),
  interview(2, "Now, please tell me something about your favourite teacher."),
  interview(3, "Please tell me about a place you'd like to visit in the future.", "I'd really like to visit Japan, especially Kyoto. I want to see the old temples and try the food. My cousin went there last year, and she said it was beautiful in spring."),
  interview(3, "Please tell me about something you did last summer."),
];

const speaking2: Question[] = [
  discuss(
    1,
    "ways of travelling",
    ["a bus", "a bike", "a plane", "a train", "walking"],
    "Which of these ways of travelling do you like best?",
    "I like travelling by train because it's comfortable and you can look out of the window. I don't like buses very much, because they're often crowded. What about you? Do you like flying? … I like riding my bike too, because it's good exercise. I like trains best.",
  ),
  discuss(2, "places to eat", ["a restaurant", "a picnic in the park", "a café", "a fast-food restaurant", "at home with family"], "Do you prefer eating at home or in a restaurant? Why?"),
  discuss(
    2,
    "weekend activities",
    ["shopping", "playing football", "watching TV", "visiting family", "going to the cinema"],
    "Which of these things do you like doing best at the weekend?",
    "I love going to the cinema because I enjoy action films. I don't like shopping, because it's boring for me. What about you? … Yes, playing football is fun, but I'm not very good at it! I like visiting my family too, because my grandmother cooks delicious food. I think the cinema is my favourite.",
  ),
  discuss(3, "school subjects", ["art", "science", "music", "sport", "geography"], "Which of these subjects do you think is the most useful? Why?"),
  discuss(3, "jobs", ["a doctor", "a chef", "a pilot", "a farmer", "a firefighter"], "Which of these jobs would you like to do in the future? Why?"),
];

// ================= EKSPOR =================

export const a2KeyBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...reading1,
    ...reading2,
    ...reading3,
    ...reading4,
    ...reading5,
    ...writing6,
    ...writing7,
    ...listen1,
    ...listen2,
    ...listen3,
    ...listen4,
    ...listen5,
    ...speaking1,
    ...speaking2,
  ],
  taskGroups: [
    { name: "Reading and Writing: Reading", tasks: [R1, R2, R3, R4, R5] },
    { name: "Reading and Writing: Writing", tasks: [W6, W7] },
    { name: "Listening", tasks: [L1, L2, L3, L4, L5] },
    { name: "Speaking", tasks: [S1, S2] },
  ],
};
