import type { Exam, Question } from "../types";
import { mc, place } from "../build";

/**
 * Bank soal Cambridge B1 Preliminary (format umum; B1 Preliminary for Schools
 * sama formatnya): Reading Part 1–6, Writing Part 1–2, Listening Part 1–4,
 * Speaking Part 1–4. Bertahap dari Dasar (≈ A2+) ke Menengah (≈ B1) dan Mahir
 * (≈ B1 kuat/B2). Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan
 * salinan soal resmi. Gambar di Listening Part 1 dan foto di Speaking Part 2
 * diganti deskripsi tulisan.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

// ---------- Nama tugas resmi (dipakai juga oleh bagian latihan) ----------

export const PET = {
  R1: "Part 1: Multiple choice (short texts)",
  R2: "Part 2: Matching",
  R3: "Part 3: Multiple choice (long text)",
  R4: "Part 4: Gapped text",
  R5: "Part 5: Multiple-choice cloze",
  R6: "Part 6: Open cloze",
  W1: "Part 1: Email",
  W2: "Part 2: Article or story",
  L1: "Part 1: Multiple choice (pictures)",
  L2: "Part 2: Multiple choice (short dialogues)",
  L3: "Part 3: Gap fill",
  L4: "Part 4: Multiple choice (interview)",
  S1: "Part 1: Interview",
  S2: "Part 2: Extended turn",
  S3: "Part 3: Collaborative task",
  S4: "Part 4: General conversation",
} as const;
const { R1, R2, R3, R4, R5, R6, W1, W2, L1, L2, L3, L4, S1, S2, S3, S4 } = PET;

// ---------- Pembuat soal (diekspor untuk bagian latihan) ----------

/** Pilihan ganda dengan urutan opsi tetap (huruf A–H). */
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

/** Letak jawaban benar tiap rumpang Part 5 (empat opsi A–D). */
const SPOTS = [3, 1, 0, 2, 2, 0, 1, 3, 0, 3, 2, 1];
let spot = 0;
export const cloze = (level: Lv, text: string, gaps: string[][], explain: string): Question => ({
  type: "gap",
  task: R5,
  level,
  prompt: "Read the text. Choose the correct word (A, B, C or D) for each gap.",
  text,
  gaps: gaps.map((g) => place(g, SPOTS[spot++ % SPOTS.length])),
  explain,
});

export const open = (level: Lv, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: R6,
  level,
  prompt: "Write ONE word for the gap.",
  display,
  answer,
  ...(accept ? { accept } : {}),
  explain,
});

export const gapQ = (n: number, last: string) => `Which sentence (A–${last}) best fits gap [${n}]? There are extra sentences that you do not need.`;

const WORDS = "Panjang sekitar 100 kata (90–120).";

export const email = (level: Lv, from: string, name: string, body: string, notes: string[], model?: string): Question => ({
  type: "write",
  task: W1,
  level,
  prompt: `Read this email from ${from} and the notes you have made.\n\n${body}\n\nYour notes: ${notes.map((n, i) => `(${i + 1}) ${n}`).join("  ")}\n\nWrite your email to ${name} using all the notes. Write about 100 words.`,
  minWords: 90,
  maxWords: 120,
  minutes: 22,
  checklist: [
    "Content: keempat catatan dijawab, masing-masing dengan detail.",
    "Communicative Achievement: gaya sesuai pembaca (santai untuk teman, lebih sopan untuk guru), ada salam pembuka dan penutup.",
    "Organisation: paragraf pendek dan penghubung (and, but, because, so, also, however).",
    "Language: kosakata sehari-hari yang tepat dan beberapa struktur lebih panjang (I'd like to…, If you…, which…).",
    WORDS,
  ],
  ...(model ? { model } : {}),
});

export const article = (level: Lv, notice: string, model?: string): Question => ({
  type: "write",
  task: W2,
  level,
  prompt: `You see this notice in an English-language magazine.\n\n${notice}\n\nWrite your article in about 100 words.`,
  minWords: 90,
  maxWords: 120,
  minutes: 23,
  checklist: [
    "Content: semua pertanyaan di pengumuman dijawab.",
    "Communicative Achievement: menarik untuk pembaca majalah; boleh pakai judul dan menyapa pembaca (Have you ever…?).",
    "Organisation: pembuka, isi, dan penutup dengan penghubung.",
    "Language: kosakata yang beragam (bukan hanya good, nice) dan kalimat bervariasi.",
    WORDS,
  ],
  ...(model ? { model } : {}),
});

export const story = (level: Lv, first: string, model?: string): Question => ({
  type: "write",
  task: W2,
  level,
  prompt: `Your English teacher has asked you to write a story.\nYour story must begin with this sentence:\n\n${first}\n\nWrite your story in about 100 words.`,
  minWords: 90,
  maxWords: 120,
  minutes: 23,
  checklist: [
    "Content: dimulai dengan kalimat yang diberikan dan nyambung dengannya.",
    "Communicative Achievement: alur jelas (awal, masalah, akhir) yang menarik dibaca.",
    "Organisation: penghubung waktu (At first, Then, Suddenly, A few minutes later, In the end).",
    "Language: past simple dan past continuous dengan benar; kosakata perasaan (scared, relieved, amazed).",
    WORDS,
  ],
  ...(model ? { model } : {}),
});

const NOTES = "Listen and complete the notes. Write one or two words, or a number, or a date, or a time.";
export const notes = (level: Lv, audio: string, display: string, answer: string, explain: string, accept?: string[]): Question => ({
  type: "type",
  task: L3,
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
  speakSeconds: 30,
  checklist: [
    "Menjawab langsung, lalu menambah alasan atau contoh (2 sampai 3 kalimat).",
    "Tenses sesuai pertanyaan (present simple, past simple, going to, would).",
    "Kosakata cukup beragam, bukan hanya good atau nice.",
    "Lancar tanpa jeda panjang dan pelafalan jelas.",
  ],
  ...(model ? { model } : {}),
});

export const photo = (level: Lv, shows: string, details: string, model?: string): Question => ({
  type: "speak",
  task: S2,
  level,
  prompt: `Examiner: "Now, I'd like you to talk on your own about something. Here is your photograph. It shows ${shows}. Please tell us what you can see in the photograph."\n\n(Photo: ${details})`,
  speakSeconds: 60,
  checklist: [
    "Menyebut tempat dan orang-orangnya (In this photo I can see…, It looks like…).",
    "Mendeskripsikan kegiatan dengan present continuous (They're sitting…, A man is holding…).",
    "Memakai kata posisi: on the left/right, in the background, next to.",
    "Bila lupa sebuah kata, jelaskan dengan kata lain (It's a thing you use for…).",
    "Berbicara sekitar satu menit tanpa jeda panjang.",
  ],
  ...(model ? { model } : {}),
});

export const collab = (level: Lv, situation: string, ideas: string[], decide: string, model?: string): Question => ({
  type: "speak",
  task: S3,
  level,
  prompt: `Examiner: "I'm going to describe a situation to you. ${situation} Here are some ideas: ${ideas.join(", ")}. Talk together about the different things, and then decide ${decide}" (Practise alone by discussing each idea and answering an imaginary partner.)`,
  prepSeconds: 10,
  speakSeconds: 120,
  checklist: [
    "Membahas beberapa ide dengan alasan, bukan hanya membaca daftar.",
    "Memberi saran: Why don't we…?, How about…?, I think … would be good because…",
    "Menanggapi pasangan: I agree, That's a good idea, but…, What do you think?",
    "Mengambil keputusan di akhir: So, shall we choose…?",
  ],
  ...(model ? { model } : {}),
});

export const chat = (level: Lv, q: string, model?: string): Question => ({
  type: "speak",
  task: S4,
  level,
  prompt: `Examiner: "${q}"`,
  speakSeconds: 40,
  checklist: [
    "Pendapat atau kebiasaanmu disebut dengan jelas.",
    "Alasan dan contoh dari pengalaman sendiri.",
    "Menanggapi atau bertanya balik ke pasangan (What about you?).",
    "Tenses dan penghubung yang tepat (because, so, although, when).",
  ],
  ...(model ? { model } : {}),
});

// ================= READING =================

// ----- Part 1: Multiple choice (short texts) -----

const NOTICE = "What does the text say?";

const reading1: Question[] = [
  ...choose(R1, 1, { passage: "STUDENTS' NOTICEBOARD\nGuitar for sale: good condition, comes with case. Would suit a beginner. Text Ryan for details." }, [
    ["What does Ryan say about the guitar?", ["It would be suitable for someone learning to play.", "It is too old to play well.", "He will sell the case separately."], "Would suit a beginner = cocok untuk pemula. Tasnya ikut dijual (comes with case)."],
  ]),
  ...choose(R1, 1, { passage: "Hi Leah,\nThe dentist's rang. Your appointment on Thursday has been moved to Friday at the same time. Ring them if that's a problem.\nMum" }, [
    ["What should Leah do?", ["contact the dentist only if Friday is not possible", "ring the dentist to make an appointment", "go to the dentist on Thursday"], "Ring them if that's a problem = hubungi hanya kalau jadwal baru bermasalah."],
  ]),
  ...choose(R1, 1, { passage: "QUIET STUDY ROOM\nPhones must be switched off, not just on silent." }, [
    [NOTICE, ["Phones must not be on in this room.", "You can use your phone if it makes no noise.", "You must leave your phone outside the room."], "Switched off, not just on silent = harus dimatikan, mode senyap tidak cukup."],
  ]),
  ...choose(R1, 2, { passage: "To: Coach Simmons\nFrom: Daniel\nSorry, I won't be at training tonight, as I've hurt my ankle. The doctor says I should be fine for Saturday's match, though." }, [
    ["Why has Daniel written to his coach?", ["to explain why he will miss training", "to say he can't play on Saturday", "to ask for advice about an injury"], "Ia tidak ikut latihan malam ini karena pergelangan kakinya cedera; pertandingan Sabtu justru kemungkinan bisa."],
  ]),
  ...choose(R1, 2, { passage: "CITY BUS PASS\nUnlimited travel on all city buses for 7 days from first use. Not valid on the Airport Express." }, [
    [NOTICE, ["You cannot use this pass on the airport bus.", "The pass can be used for seven journeys.", "The pass starts on the day you buy it."], "Not valid on the Airport Express. Berlaku 7 hari sejak pertama dipakai, bukan sejak dibeli, dan perjalanannya tak terbatas."],
  ]),
  ...choose(R1, 2, { passage: "Kai,\nI've borrowed your blue jacket for tonight. Hope that's OK! Mine got covered in paint at art club. I'll wash yours before I give it back.\nZoe" }, [
    ["Zoe is", ["explaining why she took something of Kai's", "asking Kai if she can borrow a jacket", "apologising for damaging Kai's jacket"], "Jaketnya sudah dipinjam (I've borrowed); yang kena cat adalah jaket Zoe sendiri."],
  ]),
  ...choose(R1, 3, { passage: "COOKING COURSE\nMaximum 10 people per class. Full payment is required when booking and cannot be returned unless we cancel the class." }, [
    [NOTICE, ["You will only get your money back if the centre cancels the class.", "You can pay part of the price when you book.", "Classes are cancelled if fewer than 10 people book."], "Cannot be returned unless we cancel = uang kembali hanya jika penyelenggara membatalkan. 10 adalah batas maksimum, bukan minimum."],
  ]),
  ...choose(R1, 3, { passage: "Hi everyone,\nNext Friday's film club will be in Room 6, as the hall is being used for exams. We'll start half an hour later than usual to give people time to get there.\nMr Ellis" }, [
    ["What is Mr Ellis telling the film club?", ["The meeting will be somewhere different and start later.", "The meeting has been cancelled because of exams.", "Members should arrive half an hour early on Friday."], "Pindah ke Room 6 dan mulai setengah jam lebih lambat. Yang dipakai ujian adalah aulanya."],
  ]),
];

// ----- Part 2: Matching -----

const courses = `Weekend courses at Greenfield College

A  Digital Photography
Learn to take better photos with your phone or camera. We spend Saturday morning in the classroom and the afternoon taking photos in the old town. Suitable for complete beginners. Please bring your own camera or phone.

B  Bread and Baking
Spend a Sunday in our professional kitchen learning to bake five kinds of bread. All ingredients are included, and you take home everything you make.

C  Guitar in a Weekend
Never played before? By Sunday evening you'll know ten chords and be able to play three popular songs. Guitars can be borrowed for the weekend at no extra cost.

D  First Aid
A practical two-day course in dealing with emergencies, from cuts and burns to more serious injuries. You receive a certificate at the end, which many employers recognise.

E  Creative Writing
Whether you want to write stories, poems or a blog, this friendly Saturday group will give you ideas and confidence. Bring something you've written if you'd like to share it.

F  Mountain Bike Skills
Improve your riding on the forest paths near the college. You'll need your own bike and helmet, and you should already be able to ride confidently on rough ground.

G  Vegetarian Cooking
Discover how to make tasty meals without meat in this one-day course. You'll cook a three-course lunch and eat it together at the end. Recipe cards are provided to take home.

H  Sketching Outdoors
Spend a relaxing Sunday drawing the gardens around the college. All materials are provided. Some drawing experience is helpful but not essential. In bad weather, we'll work in the greenhouse.`;
const coursesOpts = ["A. Digital Photography", "B. Bread and Baking", "C. Guitar in a Weekend", "D. First Aid", "E. Creative Writing", "F. Mountain Bike Skills", "G. Vegetarian Cooking", "H. Sketching Outdoors"];

const stays = `Places to stay in the Lake District

A  Lakeside Hostel
Cheap beds in shared rooms right on the lake shore. There's a shared kitchen, and bikes and kayaks can be hired at reception. Popular with groups of young people, so it can be noisy at night.

B  Fell View Farm
Stay in a quiet cottage on a working farm. Children can help feed the animals every morning. The cottage sleeps six and has its own garden. Minimum stay one week.

C  The Old Mill Hotel
A small, luxury hotel with a well-known restaurant serving local food. All rooms look out over the lake. Not suitable for children under 12.

D  Woodland Camping
Bring your own tent or hire one of ours. Hot showers, a small shop and a campfire area. The nearest town is eight kilometres away, and there is no bus.

E  Station Guesthouse
Comfortable rooms next to the railway station, with buses to all the main walking routes. Breakfast is included, and we can prepare packed lunches for walkers.

F  Riverside Apartments
Modern flats in the centre of town, close to shops and restaurants. Each flat has a kitchen and sleeps up to four. Stays from two nights.

G  Hilltop Yurts
Sleep in a traditional round tent with a real bed and a wood stove. Wonderful views, but there is no electricity or wifi, so it's perfect if you want to escape from technology.

H  Lakeview Spa Hotel
A large hotel with a pool, spa and gym. Family rooms are available, and there's a kids' club every afternoon during the school holidays.`;
const staysOpts = ["A. Lakeside Hostel", "B. Fell View Farm", "C. The Old Mill Hotel", "D. Woodland Camping", "E. Station Guesthouse", "F. Riverside Apartments", "G. Hilltop Yurts", "H. Lakeview Spa Hotel"];

const COURSE = "Read the course descriptions. Which course (A–H) would be the most suitable for this person?";
const STAY = "Read the descriptions. Which place (A–H) would be the most suitable for these people?";

const reading2: Question[] = [
  pick(R2, 2, { passage: courses }, `${COURSE}\n\nHannah wants to learn to play a musical instrument, but she doesn't own one. She is only free at weekends.`, coursesOpts, 2, "Kursus gitar untuk pemula, dan gitar bisa dipinjam tanpa biaya tambahan."),
  pick(R2, 2, { passage: courses }, `${COURSE}\n\nTom works at a children's summer camp. He wants a qualification that shows he can help if someone gets hurt.`, coursesOpts, 3, "First Aid menangani luka dan memberi sertifikat yang diakui pemberi kerja."),
  pick(R2, 2, { passage: courses }, `${COURSE}\n\nPriya has just bought a camera and wants to learn how to use it. She has never done a course before and would like to explore the town.`, coursesOpts, 0, "Fotografi untuk pemula, sore harinya memotret di kota tua. Sketching juga di luar ruangan, tetapi itu menggambar."),
  pick(R2, 2, { passage: courses }, `${COURSE}\n\nMarcus has stopped eating meat and wants to learn some new dishes. He'd like to be able to make them again at home.`, coursesOpts, 6, "Vegetarian Cooking, dan kartu resep dibawa pulang. Bread and Baking membawa pulang roti, bukan cara membuat hidangan tanpa daging."),
  pick(R2, 3, { passage: courses }, `${COURSE}\n\nSofia loves art and wants to spend a day outside. She doesn't want to buy any equipment.`, coursesOpts, 7, "Sketching Outdoors: menggambar di taman dan semua bahan disediakan. Fotografi meminta peserta membawa kamera sendiri."),
  pick(R2, 3, { passage: stays }, `${STAY}\n\nGrace and her husband want a peaceful weekend without their children. They love good food and want to see the water from their room.`, staysOpts, 2, "Hotel kecil dengan restoran terkenal, semua kamar menghadap danau, dan tidak untuk anak di bawah 12 tahun."),
  pick(R2, 3, { passage: stays }, `${STAY}\n\nOliver plans to walk a different route every day. He won't have a car, and he wants to eat before he sets off.`, staysOpts, 4, "Ada bus ke semua rute jalan kaki dan sarapan sudah termasuk. Woodland Camping tidak punya bus."),
  pick(R2, 3, { passage: stays }, `${STAY}\n\nThe Clarks have three young children who love animals. They want somewhere with outdoor space for a two-week holiday.`, staysOpts, 1, "Pondok di peternakan, anak-anak boleh memberi makan hewan, ada kebun, minimal seminggu (cocok untuk dua minggu)."),
  pick(R2, 3, { passage: stays }, `${STAY}\n\nLena wants a few days away from her phone and laptop, and she is happy to stay somewhere simple.`, staysOpts, 6, "Tanpa listrik dan wifi: perfect if you want to escape from technology."),
];

// ----- Part 3: Multiple choice (long text) -----

const turtles = `A year with the turtles
by Ellie Watson

After I finished school, most of my friends went straight to university. I wasn't sure what I wanted to study, so I decided to spend a year as a volunteer at a turtle protection project in Costa Rica.

The first weeks were tough. We worked at night, walking along the beach to find turtles laying their eggs, and then moved the eggs to a safe place where people and animals couldn't reach them. I was always tired, and the insects were terrible! But when I saw the first baby turtles running towards the sea, I forgot about all of that.

I also had to learn Spanish quickly, because most of the local staff didn't speak English. I took classes in the village twice a week, and by the end of the year I could chat to everyone easily.

The experience helped me decide what to do next. I'm now studying marine biology, and I hope to work in ocean conservation. My advice to anyone who isn't sure about their future is not to rush. Sometimes you need time away from the classroom to discover what you really care about.`;

const foodApp = `Jamal's app

When sixteen-year-old Jamal Brooks noticed how much food was thrown away at his school canteen, he decided to do something about it. "Every day, trays of sandwiches and fruit went in the bin," he says. "And I knew there were families near the school who couldn't always afford enough to eat."

Jamal had taught himself to code by watching online videos, so he spent the summer holidays creating a simple app. Shops and cafés use it to post food that they haven't sold, and local people can collect it for free at the end of the day. At first only the school canteen and one bakery took part, but after a local newspaper wrote about the app, more than forty businesses joined.

Not everything has gone smoothly. "Some shops forgot to update the app, so people arrived and found nothing there," Jamal explains. "That was embarrassing." He solved the problem by adding a reminder that appears on shop owners' phones at closing time.

Jamal admits he has been busy, and his maths teacher jokes that his homework has suffered. But he says the project has taught him more than any lesson. "I've learnt how to talk to adults in business, how to solve problems, and how to keep going when things go wrong."`;

const noCar = `Life without a car

Two years ago, when my old car finally broke down, I decided not to replace it. Friends thought I was mad. I live in a small town, my office is twelve kilometres away, and the bus service is, to put it politely, unreliable. But I was tired of spending a fortune on fuel and repairs, and I'd started to feel guilty about the pollution I was causing.

I bought a second-hand bike instead. For the first month I arrived at work hot, tired and in a bad mood. Gradually, though, the journey became easier, and now I actually look forward to it. I've lost weight, I sleep better, and I've discovered quiet country roads I never knew existed.

I won't pretend it's always pleasant. Cycling in heavy rain in November is nobody's idea of fun, and on those days I sometimes share a lift with a colleague. Shopping is also more complicated; I have to plan what I buy and can't just pop to the supermarket whenever I like.

Would I go back to driving? Not at the moment. But I'm not someone who tells everyone else to sell their cars. For people with young children, or those who live far from anywhere, a car may be essential. It simply turned out that, for me, it wasn't.`;

const reading3: Question[] = [
  ...choose(R3, 1, { passage: turtles }, [
    ["Why did Ellie decide to work as a volunteer?", ["She didn't know what subject to study yet.", "Her friends were also going abroad.", "She wanted to learn to speak Spanish.", "She hadn't got a place at university."], "I wasn't sure what I wanted to study. Teman-temannya justru langsung kuliah."],
    ["What does Ellie say about the first few weeks?", ["They were hard, but seeing the baby turtles made it worth it.", "Working at night was easier than she had expected.", "She was too tired to enjoy anything.", "The insects stopped her from doing her job."], "The first weeks were tough… when I saw the first baby turtles… I forgot about all of that."],
    ["What advice does Ellie give?", ["Take time to find out what interests you.", "Go to university as soon as possible.", "Always learn the local language before you travel.", "Choose a job that involves animals."], "Not to rush… time away from the classroom to discover what you really care about."],
  ]),
  ...choose(R3, 2, { passage: foodApp }, [
    ["What gave Jamal the idea for his app?", ["seeing food wasted at school", "a lesson about poverty", "a video he watched online", "a request from a local bakery"], "Ia melihat banyak makanan kantin dibuang. Video hanya cara ia belajar coding."],
    ["Why did more businesses start using the app?", ["They read about it in the newspaper.", "The school canteen recommended it.", "Jamal visited every shop in town.", "The app began sending them reminders."], "After a local newspaper wrote about the app, more than forty businesses joined."],
    ["What problem does Jamal describe?", ["The information on the app was sometimes out of date.", "Some people took too much food.", "Shops did not want to give food away.", "The app stopped working at closing time."], "Toko lupa memperbarui aplikasi, jadi orang datang dan tidak menemukan apa-apa."],
  ]),
  ...choose(R3, 3, { passage: noCar }, [
    ["Why did the writer decide not to buy another car?", ["Running a car was expensive and bad for the environment.", "The bus service near his home had improved.", "His office had moved closer to his home.", "His friends persuaded him to try cycling."], "Spending a fortune on fuel and repairs + feel guilty about the pollution. Bus justru unreliable dan teman-temannya menganggapnya gila."],
    ["How does the writer feel about cycling to work now?", ["He enjoys it.", "He still finds it very tiring.", "He wishes he could take the bus instead.", "He thinks it takes too long."], "Now I actually look forward to it = kini ia menantikannya. Rasa lelah hanya di bulan pertama."],
    ["What is the writer's opinion about cars in general?", ["Some people really need one.", "Everyone should try to live without one.", "They will soon be unnecessary in small towns.", "They are only useful for shopping."], "I'm not someone who tells everyone else to sell their cars… a car may be essential."],
  ]),
];

// ----- Part 4: Gapped text -----

const bees = `My interest in bees started by accident. A few years ago, a group of bees made a home in the wall of our garden shed. [1] Instead, he called a local beekeeper, who came to collect them.

I was fascinated as I watched her work. She moved calmly and slowly, and she didn't seem worried at all. [2] She explained that bees only sting when they feel in danger, so the most important thing is to stay relaxed.

That afternoon, she invited me to visit her hives. I went the following weekend and have been helping her ever since. [3] Last summer, for the first time, I collected honey from my own hive, and I gave jars of it to all my neighbours.`;
const beesOpts = [
  "A. My dad didn't want to kill them.",
  "B. When I asked her how she did it, she laughed.",
  "C. After two years, she helped me to buy my first hive.",
  "D. Bees are now in danger in many parts of the world.",
  "E. Honey is easy to make at home with the right equipment.",
];

const noHomework = `Last year, our school decided to try something unusual: no homework for a whole term. Many parents were worried when they first heard the news. [1] The head teacher, however, explained that students would spend more time reading for pleasure and doing activities with their families.

At first, some students didn't know what to do with their free evenings. [2] But after a few weeks, things started to change. Some joined sports clubs, others started learning to cook, and the school library lent out twice as many books as before.

At the end of the term, the school compared exam results with those of the year before. [3] As a result, the school has decided to continue the experiment, although teachers may still set occasional projects.`;
const noHomeworkOpts = [
  "A. They thought their children would fall behind in their studies.",
  "B. Many of them simply spent more time playing video games.",
  "C. To everyone's surprise, they were slightly better.",
  "D. Homework was first introduced in schools hundreds of years ago.",
  "E. The teachers decided to give extra homework at weekends instead.",
];

const reading4: Question[] = [
  pick(R4, 2, { passage: bees }, gapQ(1, "E"), beesOpts, 0, "Instead, he called… butuh kalimat sebelumnya tentang seorang laki-laki (he) yang tidak mau melakukan sesuatu: ayahnya tidak mau membunuh lebah."),
  pick(R4, 2, { passage: bees }, gapQ(2, "E"), beesOpts, 1, "She explained that… adalah jawaban atas pertanyaan penulis: When I asked her how she did it."),
  pick(R4, 2, { passage: bees }, gapQ(3, "E"), beesOpts, 2, "Kalimat berikutnya menyebut my own hive, jadi sebelumnya ia harus sudah punya sarang sendiri."),
  pick(R4, 3, { passage: noHomework }, gapQ(1, "E"), noHomeworkOpts, 0, "They merujuk ke orang tua yang khawatir; However di kalimat berikutnya membantah kekhawatiran itu."),
  pick(R4, 3, { passage: noHomework }, gapQ(2, "E"), noHomeworkOpts, 1, "Murid tidak tahu harus apa, jadi main game. But after a few weeks, things started to change menandai perubahan dari situ."),
  pick(R4, 3, { passage: noHomework }, gapQ(3, "E"), noHomeworkOpts, 2, "They merujuk ke exam results. As a result, eksperimen dilanjutkan: hasilnya pasti tidak lebih buruk."),
];

// ----- Part 5: Multiple-choice cloze -----

const reading5: Question[] = [
  cloze(
    1,
    "I've always wanted to [0] part in a marathon, so last year I started training. I went running three times a week, and I slowly [1] my distance.",
    [
      ["take", "make", "have", "do"],
      ["increased", "raised", "grew", "rose"],
    ],
    "Take part in = ikut serta. Increase my distance = menambah jarak; grew dan rose tidak bisa diberi objek, raised tidak dipakai untuk jarak.",
  ),
  cloze(
    1,
    "When we arrived at the hotel, the receptionist [0] us that our room wasn't ready. We decided to leave our bags and go for a walk while we were [1].",
    [
      ["told", "said", "spoke", "talked"],
      ["waiting", "expecting", "hoping", "staying"],
    ],
    "Tell + orang + that (said tidak langsung diikuti orang). While we were waiting = sambil menunggu; expecting dan hoping butuh objek.",
  ),
  cloze(
    1,
    "My grandmother is very good [0] remembering names. She never [1] anyone's birthday, either.",
    [
      ["at", "in", "on", "with"],
      ["forgets", "loses", "drops", "leaves"],
    ],
    "Good at + -ing. Forget a birthday = lupa ulang tahun; lose dipakai untuk benda yang hilang.",
  ),
  cloze(
    2,
    "If you're [0] of joining the drama club, come to the hall after school. Rehearsals [1] place every Wednesday, and new members are always welcome.",
    [
      ["thinking", "considering", "planning", "wondering"],
      ["take", "have", "make", "get"],
    ],
    "Think of + -ing = berniat; considering dan planning tidak diikuti of. Take place = berlangsung.",
  ),
  cloze(
    2,
    "The new exhibition was so popular that we had to [0] a long queue to get in. [1], it was worth the wait.",
    [
      ["join", "enter", "take", "follow"],
      ["However", "Although", "Despite", "Even"],
    ],
    "Join a queue = ikut mengantre. However di awal kalimat untuk kontras; Although dan Despite butuh klausa atau frasa setelahnya.",
  ),
  cloze(
    2,
    "Online shopping is convenient, but it can be hard to [0] whether clothes will fit. That's why many people [1] up sending back half of what they buy.",
    [
      ["tell", "say", "speak", "talk"],
      ["end", "finish", "stop", "close"],
    ],
    "Tell whether = mengetahui/membedakan apakah. End up + -ing = akhirnya (melakukan sesuatu).",
  ),
  cloze(
    3,
    "The new sports centre has been [0] criticised by local residents, who say it is too expensive. The council has promised to [1] its prices next year.",
    [
      ["heavily", "hardly", "deeply", "largely"],
      ["review", "repeat", "return", "remind"],
    ],
    "Heavily criticised = dikritik keras; hardly berarti hampir tidak. Review prices = meninjau ulang harga.",
  ),
  cloze(
    3,
    "Although she had little [0] of winning, Maria decided to enter the competition anyway. In the end, she came second, which was far better than she had [1].",
    [
      ["chance", "luck", "fortune", "opportunity"],
      ["expected", "waited", "looked", "prepared"],
    ],
    "Little chance of winning = peluang menang kecil. Better than she had expected = lebih baik dari dugaannya.",
  ),
];

// ----- Part 6: Open cloze -----

const reading6: Question[] = [
  open(1, "I'm really looking forward ___ seeing you next week.", "to", "Look forward to + -ing; to di sini preposisi."),
  open(1, "This is the ___ interesting book I've ever read.", "most", "Superlatif kata sifat panjang: the most interesting."),
  open(1, "We waited for the bus ___ over half an hour.", "for", "For + lamanya waktu."),
  open(2, "She's the girl ___ brother plays in the school band.", "whose", "Kepemilikan dalam klausa relatif: whose brother."),
  open(2, "I'd rather stay at home ___ go out tonight.", "than", "Would rather A than B."),
  open(2, "If I ___ more free time, I'd learn another language.", "had", "Kalimat pengandaian tipe 2: If + past simple, would + verb."),
  open(3, "___ it was raining, we went for a long walk.", "Although", "Kontras dengan klausa lengkap: Although (Though juga benar).", ["though"]),
  open(3, "The film was ___ boring that I fell asleep.", "so", "So + kata sifat + that = begitu … sehingga."),
  open(3, "You can borrow my bike as long ___ you bring it back by six.", "as", "As long as = asalkan."),
];

// ================= WRITING =================

const writing1: Question[] = [
  email(
    1,
    "your English friend, Alex",
    "Alex",
    "Hi!\nI'm so excited that I'm coming to stay with you next month! (1) What's the weather like at that time of year? (2) What would you like to do while I'm there? (3) Should I bring anything special? (4)\nSee you soon,\nAlex",
    ["Me too!", "Tell Alex", "Suggest…", "Yes, explain"],
    "Hi Alex,\nI'm really excited too! I can't wait to show you my city.\nNext month is the rainy season, so it's usually hot in the morning and it often rains in the afternoon. Don't worry, though, because the rain doesn't usually last long.\nI'd love to take you to the old town to try some street food, and we could also go to the beach at the weekend if the weather is good.\nYes, please bring a light raincoat and some comfortable shoes, because we'll do lots of walking.\nSee you soon,\nRaka",
  ),
  email(
    2,
    "your English teacher, Mrs Dawson",
    "Mrs Dawson",
    "Dear students,\nWe're organising an end-of-year class trip. (1) Would you prefer a day at the beach or a visit to a theme park? (2) We could travel by coach or by train. (3) Also, what should everyone bring with them? (4)\nBest wishes,\nMrs Dawson",
    ["Great idea!", "Say which and why", "Train, because…", "Tell Mrs Dawson"],
  ),
  email(
    2,
    "your English friend, Jordan",
    "Jordan",
    "Hi!\nI've just joined a climbing club and it's brilliant! (1) Have you ever tried climbing? (2) The club has a beginners' session on Saturday mornings. Do you want to come with me? (3) If not, what sport do you enjoy at the moment? (4)\nJordan",
    ["Brilliant!", "Explain", "No, because…", "Tell Jordan"],
    "Hi Jordan,\nThat's brilliant news! I'm really happy you've found a sport you love.\nI tried climbing once on a school trip two years ago. It was fun, but I was quite scared when I looked down!\nUnfortunately, I can't come on Saturday mornings, because I have a part-time job in my uncle's shop. Maybe we could go together in the holidays?\nAt the moment I'm really into badminton. I play with my cousins twice a week after school, and I'm getting much better. You should try it with me one day!\nTalk soon,\nDewi",
  ),
  email(
    3,
    "your English cousin, Nadia",
    "Nadia",
    "Hi!\nIt's Grandma and Grandad's fortieth wedding anniversary next month, and I want to organise a surprise party for them. (1) Where do you think we should have it? (2) Who should we invite? (3) Can you help me with anything? (4)\nLove,\nNadia",
    ["What a lovely idea!", "Suggest…", "Tell Nadia", "Yes, offer…"],
  ),
  email(
    3,
    "your English friend, Luca",
    "Luca",
    "Hi!\nI've decided to learn a new language this year, but I'm not sure how to start. (1) You speak two languages, so what's the best way to learn? (2) Do you think apps are useful? (3) And how much time should I spend on it every day? (4)\nLuca",
    ["Good for you!", "Explain", "Yes and no, because…", "Suggest…"],
  ),
];

const writing2: Question[] = [
  article(
    1,
    "Articles wanted!\nMY FAVOURITE PLACE\nWhere do you love to go? Why do you like it? What do you do there?\nThe best articles will be published in our magazine.",
    "My secret garden\nEveryone has a special place, and mine is my grandmother's garden in a small village near Yogyakarta.\nIt isn't big, but it's full of flowers, mango trees and noisy birds. I love it because it's so peaceful. In the city there's always traffic, but there I can only hear the wind and the birds.\nWhen I visit, I usually help my grandmother water the plants. Then we sit under the biggest tree, drink sweet tea and talk for hours. Sometimes I just read a book there all afternoon.\nIf you ever feel stressed, find a place like this. It really works!",
  ),
  article(
    2,
    "Articles wanted!\nCOULD YOU LIVE WITHOUT YOUR PHONE?\nHow do you use your phone every day? Could you live without it for a week? Why or why not?\nWrite an article answering these questions and we'll publish the most interesting ones.",
  ),
  article(
    3,
    "Articles wanted!\nA PERSON WHO HAS TAUGHT ME SOMETHING\nTell us about someone who taught you something important. Who is this person? What did they teach you? How has it changed your life?\nThe best article will win a prize.",
  ),
  story(
    1,
    "When I opened the door, I couldn't believe my eyes.",
    "When I opened the door, I couldn't believe my eyes. All my friends were standing in the living room, shouting \"Happy birthday!\" I had thought everyone had forgotten.\nEarlier that day, nobody at school had said anything to me. Even my best friend, Tia, just said goodbye and walked home quickly. I felt really sad all afternoon.\nBut now I understood why. Tia and my mum had planned the whole party together. There was a huge chocolate cake on the table and balloons everywhere.\nWe played games and danced until late. In the end, it was the best birthday I've ever had.",
  ),
  story(2, "It was the last day of the holiday, and Sam had one more thing to do."),
  story(3, "The phone rang in the middle of the night."),
];

// ================= LISTENING =================

// ----- Part 1: Multiple choice (pictures) -----

const listen1: Question[] = [
  ...choose(L1, 1, { audio: "Girl: Did you get that new fantasy novel you wanted? Boy: No, they'd sold out. I'll have to order it online. But I did find a really good map of the city, which I needed for my project, and the shop assistant gave me a free bookmark. Girl: Nice." }, [
    ["What did the boy buy at the bookshop?", ["a map", "a novel", "a bookmark"], "Novelnya habis; pembatas buku diberi gratis. Yang ia beli adalah peta kota."],
  ]),
  ...choose(L1, 1, { audio: "Man: Shall we meet outside the cinema at seven? Woman: It'll be really busy there. Why don't we meet at the café across the road? Then we can get a drink first. Man: Good idea. See you there." }, [
    ["Where will the friends meet?", ["at a café", "outside the cinema", "at the station"], "Usul bertemu di depan bioskop diganti: the café across the road. Good idea."],
  ]),
  ...choose(L1, 1, { audio: "And now the weather. Today's been sunny but cold. Tomorrow, Saturday, we're expecting strong winds in the morning, but they'll drop by lunchtime. Then on Sunday there'll be heavy rain for most of the day, so take your umbrella." }, [
    ["What will the weather be like on Sunday?", ["rainy", "windy", "sunny"], "Angin kencang hari Sabtu; Sunday: heavy rain for most of the day."],
  ]),
  ...choose(L1, 2, { audio: "Man: Is your brother still working at the hospital? Woman: No, he left last year. He was a nurse for ten years, but he wanted a change. He's training to be a pilot now. Man: Wow, that's a big change! Woman: I know. He's always loved planes." }, [
    ["What is the woman's brother doing now?", ["learning to fly planes", "working as a nurse", "working in a hospital office"], "Ia dulu perawat, sekarang training to be a pilot."],
  ]),
  ...choose(L1, 2, { audio: "Boy: How was the activity camp? Girl: Brilliant. I'd done sailing before, and the horse riding was the same as at home, but I'd never been rock climbing. That was the best part. Boy: Weren't you scared? Girl: A bit, at the beginning." }, [
    ["Which activity did the girl try for the first time?", ["rock climbing", "sailing", "horse riding"], "I'd never been rock climbing. Berlayar dan berkuda sudah pernah."],
  ]),
  ...choose(L1, 2, { audio: "Here is an announcement for passengers. The ten thirty train to London is on time. The ten fifteen train to Oxford has been cancelled. Passengers for Oxford should take the next train, which leaves at ten forty-five from platform three." }, [
    ["When can passengers for Oxford leave?", ["10.45", "10.15", "10.30"], "Kereta 10.15 ke Oxford batal; kereta berikutnya 10.45. Kereta 10.30 menuju London."],
  ]),
  ...choose(L1, 3, { audio: "Woman: That's a nice jacket. Was it expensive? Man: It was eighty pounds originally, but it was in the sale for half price. And then, because there was a small mark on the sleeve, they took another ten pounds off. Woman: What a bargain!" }, [
    ["How much did the man pay for his jacket?", ["£30", "£40", "£70"], "£80 setengah harga = £40, lalu dipotong £10 lagi = £30."],
  ]),
  ...choose(L1, 3, { audio: "Boy: Have you got everything for tomorrow's exam? Girl: I think so. We need a black pen, not blue, and a pencil for the drawing part. Calculators aren't allowed this time. Boy: What about your student card? Girl: Oh yes, they said we must show it at the door. I'd better put it in my bag now." }, [
    ["What does the girl decide to put in her bag now?", ["her student card", "a calculator", "a blue pen"], "Kartu pelajar harus ditunjukkan di pintu: I'd better put it in my bag now. Kalkulator tidak boleh dan pena harus hitam."],
  ]),
];

// ----- Part 2: Multiple choice (short dialogues) -----

const listen2: Question[] = [
  ...choose(L2, 1, { audio: "Girl: Did you have a good time at Jack's party? Boy: Not really. I didn't know anyone except Jack, and he was busy all evening. I just stood in the corner most of the time. Girl: Oh no. Next time come with me." }, [
    ["You will hear two friends talking about a party. How did the boy feel at the party?", ["uncomfortable", "excited", "angry"], "Tidak kenal siapa pun dan berdiri di sudut sepanjang malam: canggung, tidak nyaman."],
  ]),
  ...choose(L2, 1, { audio: "Man: How was the new Thai restaurant? Woman: Well, it's a bit far from the centre, and it's not cheap. But the staff were so friendly. They explained every dish and gave us a free dessert. Man: Sounds nice." }, [
    ["You will hear a woman telling a friend about a restaurant. What did she like about it?", ["the staff", "the location", "the prices"], "Lokasinya jauh dan tidak murah; yang dipuji adalah pelayannya."],
  ]),
  ...choose(L2, 2, { audio: "Boy: I think we should do our project on recycling. Girl: Everyone's doing that. What about something on local history? Boy: Hmm, that could be interesting. We'd have to visit the museum, though. Girl: That's fine. It's free, and it's near the school. Boy: OK, let's do it." }, [
    ["You will hear two students talking about a project. What do they agree to do?", ["a project about local history", "a project about recycling", "a project about the school"], "OK, let's do it menanggapi usul sejarah lokal. Daur ulang ditolak karena semua orang sudah memilih topik itu."],
  ]),
  ...choose(L2, 2, { audio: "Woman: You saw the new space film, didn't you? Man: Yeah. Everyone said it was amazing, and the special effects were good, I suppose. But the story was so predictable. I knew how it would end after twenty minutes. Woman: Oh, that's a shame." }, [
    ["You will hear a man talking about a film. What's his opinion of it?", ["It was disappointing.", "It was too long.", "It was frightening."], "Semua bilang luar biasa, tetapi ceritanya mudah ditebak: mengecewakan."],
  ]),
  ...choose(L2, 2, { audio: "Woman: What's the matter, Amy? Girl: I didn't get into the school volleyball team. Woman: Oh, I'm sorry. Girl: The thing is, I played well in the trial. But the coach chose older students. He says I can try again next year. Woman: Well, that's something." }, [
    ["You will hear a girl talking to her mother. Why is she upset?", ["She wasn't chosen for a team.", "She played badly in a match.", "Her coach was unkind to her."], "I didn't get into the school volleyball team. Ia justru bermain baik saat seleksi."],
  ]),
  ...choose(L2, 3, { audio: "Man: How are your driving lessons going? Woman: Better than I expected, actually. I was really nervous at first, but my instructor's very calm, and he explains everything clearly. The only problem is the cost. I can only afford one lesson a week. Man: Still, you're doing well." }, [
    ["You will hear two friends talking about driving lessons. What does the woman say about her lessons?", ["She's making progress, although they're expensive.", "She's still too nervous to drive.", "She wants to change her instructor."], "Better than I expected, masalahnya hanya biaya. Gugupnya hanya di awal."],
  ]),
  ...choose(L2, 3, { audio: "Girl: Dad's birthday's on Sunday. What shall we get him? Boy: Another shirt? Girl: He's got loads. How about tickets for a football match? Boy: They're really expensive. Why don't we cook him a special dinner instead? He'd love that. Girl: Good idea. And we can buy a cake." }, [
    ["You will hear a brother and sister talking about a present for their dad. What do they decide to do?", ["make him a meal", "buy him a shirt", "take him to a football match"], "Kemeja ditolak (sudah banyak), tiket terlalu mahal; mereka sepakat memasak makan malam."],
  ]),
  ...choose(L2, 3, { audio: "Woman: Are you ready for the meeting with the new clients tomorrow? Man: I think so. I've prepared everything, and I've practised my presentation twice. I'm not worried about that. It's just that I'm not sure what they'll ask afterwards. Woman: You'll be fine." }, [
    ["You will hear two colleagues talking about a meeting. How does the man feel about it?", ["a little unsure about the questions", "confident about everything", "nervous about the presentation"], "Presentasi siap (I'm not worried about that); ia hanya ragu soal pertanyaan sesudahnya."],
  ]),
];

// ----- Part 3: Gap fill -----

const sportsCamp =
  "Hi everyone, and welcome to Summer Sports Camp. I'm Rachel, and I'm in charge this week. Let me tell you how things work. Every morning, we meet in the main hall at nine o'clock for a short meeting. After that, you'll do two different sports. This week you can choose from tennis, basketball and kayaking. If you want to do kayaking, you'll need to show us a swimming certificate, so please bring that tomorrow. Lunch is served in the dining room at half past twelve. Don't forget your water bottle, because it's going to be very hot this week. On Friday afternoon, we'll have a competition between the teams, and parents are welcome to come and watch. The prizes will be given by a famous local athlete, the runner Joe Mitchell.";

const market =
  "Welcome to Old Market Street. There's been a market here for over three hundred years, although the building you can see was only added in 1890. Originally, farmers came here to sell sheep and cows, but today you'll mostly find food, clothes and second-hand books. The busiest day is Saturday, when there are more than two hundred stalls, but if you want to avoid the crowds, come on a Thursday morning. One stall I really recommend is the cheese stall at the far end, run by the same family for five generations. And before you leave, look up at the clock above the main entrance. It was a gift from our twin town in Germany, and it plays a short tune every hour.";

const listen3: Question[] = [
  notes(2, sportsCamp, "Summer Sports Camp\nMorning meeting: in the main ___", "hall", "We meet in the main hall at nine o'clock."),
  notes(2, sportsCamp, "For kayaking, bring a swimming ___", "certificate", "You'll need to show us a swimming certificate."),
  notes(2, sportsCamp, "Lunch: in the dining room at ___", "12.30", "Half past twelve = 12.30.", ["12:30", "half past twelve", "twelve thirty"]),
  notes(3, sportsCamp, "Prizes given by Joe Mitchell, a famous ___", "runner", "The runner Joe Mitchell. Athlete juga ia sebut, jadi diterima.", ["athlete", "local athlete"]),
  notes(2, market, "Old Market Street\nIn the past, farmers sold ___ here.", "sheep and cows", "Farmers came here to sell sheep and cows.", ["sheep", "cows"]),
  notes(2, market, "Quietest time to visit: ___ morning", "Thursday", "To avoid the crowds, come on a Thursday morning. Sabtu adalah hari tersibuk."),
  notes(3, market, "The market building was added in ___", "1890", "Pasarnya sudah 300 tahun, tetapi gedungnya baru ditambah tahun 1890."),
  notes(3, market, "The clock was a gift from a town in ___", "Germany", "A gift from our twin town in Germany."),
];

// ----- Part 4: Multiple choice (interview) -----

const bikeRepair =
  "Presenter: Today I'm talking to Ryan Cole, who runs a bike repair business at the age of seventeen. Ryan, how did it all start? Ryan: Well, I've always loved bikes, but I never planned to start a business. My neighbour's bike had a problem, and I fixed it for him. He told his friends, and soon people were knocking on my door every weekend. Presenter: Where do you do the repairs? Ryan: At first, in my parents' garage, but it got too crowded. Now I rent a small space at the back of a sports shop in town. The owner gives me a good price because I send customers to his shop. Presenter: How do you manage school and work? Ryan: It's not easy. I only work on Saturdays and two evenings a week, and I never do repairs during exam time. My parents were very clear about that. Presenter: What are your plans? Ryan: I'd like to study engineering at university, but I'll probably keep the business going. Maybe a friend can help me run it.";

const wildlife =
  "Presenter: My guest today is Nadia Hassan, a wildlife photographer whose pictures have appeared in magazines around the world. Nadia, did you always want to do this job? Nadia: Not at all. I studied law and worked in an office for six years. Photography was just a hobby. Then I went on holiday to Kenya, and a photo I took of an elephant won a competition. That gave me the confidence to change careers. Presenter: What's the hardest part of the job? Nadia: People expect me to say the heat or the insects, but honestly, it's the waiting. You can sit in the same place for days and see nothing. You need a lot of patience, and I'm not naturally a patient person! Presenter: Do you have any advice for young photographers? Nadia: Don't worry about expensive equipment. Some of my favourite pictures were taken with a cheap camera. What matters is learning about the animals, understanding how they behave, so you know where to be and when.";

const listen4: Question[] = [
  ...choose(L4, 2, { audio: bikeRepair }, [
    ["How did Ryan's business begin?", ["He helped a neighbour, who then told other people.", "He decided to start a company after leaving school.", "A sports shop asked him to repair bikes."], "Ia memperbaiki sepeda tetangga, lalu tetangga itu bercerita ke teman-temannya."],
    ["Why does Ryan pay less for his workspace?", ["He sends customers to the shop owner.", "It belongs to his parents.", "It is very small and crowded."], "The owner gives me a good price because I send customers to his shop."],
    ["What does Ryan say about his future?", ["He hopes to keep the business while he studies.", "He wants to open a bigger shop.", "He will give the business to a friend."], "Kuliah teknik, tetapi I'll probably keep the business going; teman hanya mungkin membantu."],
  ]),
  ...choose(L4, 3, { audio: wildlife }, [
    ["What made Nadia decide to become a professional photographer?", ["success in a competition", "losing her office job", "advice from a magazine editor"], "Fotonya menang lomba, dan That gave me the confidence to change careers."],
    ["What does Nadia find most difficult about her work?", ["having to wait for a long time", "working in hot weather", "dealing with insects"], "Orang mengira panas atau serangga, but honestly, it's the waiting."],
    ["What is Nadia's advice to young photographers?", ["Learn as much as possible about animals.", "Buy the best camera you can afford.", "Study photography at university."], "Jangan pikirkan alat mahal; What matters is learning about the animals."],
  ]),
];

// ================= SPEAKING =================

const speaking1: Question[] = [
  interview(1, "Where do you live? Do you like living there?", "I live in Surabaya, which is a big city in East Java. I like living there because there are lots of good places to eat, but the traffic can be terrible, especially in the evening."),
  interview(1, "What do you enjoy doing in your free time?"),
  interview(2, "Tell us about your best friend.", "My best friend is called Putri. We've known each other since primary school. She's really funny and kind, and she always helps me when I have problems. We usually go to the mall together at the weekend."),
  interview(2, "What did you do last weekend?"),
  interview(3, "Do you think you will live in another country in the future? Why or why not?", "Maybe for a few years. I'd like to study abroad, perhaps in Australia, because it would help my English and I'd meet people from different cultures. But I think I'll come back in the end, because my family is here."),
  interview(3, "Tell us about something you would like to learn to do."),
];

const speaking2: Question[] = [
  photo(
    1,
    "a family having a picnic",
    "a family of four is sitting on a blanket in a park on a sunny day, with sandwiches and fruit; a dog is lying next to them and children are playing in the background",
    "In this photo I can see a family having a picnic in a park. I think it's summer, because the sun is shining and they're wearing T-shirts. There are four people: a mother, a father and two children. They're sitting on a big blanket, and they're eating sandwiches and fruit. Next to them there's a brown dog. It looks very relaxed. In the background, I can see some trees and other children playing. Everyone looks happy. I think it's a weekend, and they're enjoying spending time together.",
  ),
  photo(
    2,
    "students doing an experiment",
    "three teenagers in white coats are in a school science laboratory; one is pouring a blue liquid into a glass while the others watch and write notes",
  ),
  photo(
    2,
    "people shopping at a street market",
    "a busy outdoor market with stalls selling fruit and vegetables; a woman is paying a seller and a man is carrying a large bag",
  ),
  photo(
    3,
    "friends cooking together",
    "four young people are in a small kitchen; one is cutting vegetables, another is stirring a pot and two are laughing while they wash the dishes",
  ),
  photo(
    3,
    "a man repairing a bicycle",
    "a man is kneeling on the pavement outside a shop and fixing the wheel of a bike; a girl in a school uniform is standing next to him and watching",
  ),
];

const speaking3: Question[] = [
  collab(
    1,
    "A young man is going to university in another city. He's never lived away from home before.",
    ["a laptop", "family photos", "a cooking pot", "a bicycle", "warm clothes"],
    "which thing is the most important for him to take.",
    "Shall we start with the laptop? I think that's really important, because he'll need it for his studies. What do you think? … Yes, I agree. Family photos are a nice idea too, because he might feel homesick. … A bicycle? Hmm, it could be useful, but it's difficult to carry on the train. … OK, so do we agree that the laptop is the most important? Great.",
  ),
  collab(2, "A school wants to make break time more fun for students.", ["a games room", "music in the playground", "more sports equipment", "a school garden", "a quiet reading area"], "which would be the best idea."),
  collab(2, "A family wants to plan a special day out for their grandmother's seventieth birthday.", ["a boat trip", "a meal in a restaurant", "a visit to a museum", "a concert", "a picnic in the countryside"], "which would be the best for her."),
  collab(3, "A town wants to encourage more people to use public transport instead of their cars.", ["cheaper tickets", "more bus routes", "free wifi on buses", "bike lanes to stations", "fewer car parks in the centre"], "which idea would work best."),
];

const speaking4: Question[] = [
  chat(1, "Do you prefer spending your free time at home or going out? Why?", "I usually prefer going out, because I like being with my friends and trying new places. But when I've had a busy week at school, I'm happy to stay at home and watch a series. What about you?"),
  chat(2, "What do you usually do on your birthday?"),
  chat(2, "When you are a student, is it better to live with your family or on your own? Why?"),
  chat(3, "Do you think public transport in your town is good enough? Why or why not?", "Not really. There are buses, but they don't come very often, and they're usually crowded in the morning. That's why a lot of people use motorbikes, which makes the traffic worse. I think if the buses were more frequent, more people would use them."),
  chat(3, "What can young people do to help older people in their community?"),
];

// ================= EKSPOR =================

export const b1PreliminaryBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...reading1,
    ...reading2,
    ...reading3,
    ...reading4,
    ...reading5,
    ...reading6,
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
    { name: "Reading", tasks: [R1, R2, R3, R4, R5, R6] },
    { name: "Writing", tasks: [W1, W2] },
    { name: "Listening", tasks: [L1, L2, L3, L4] },
    { name: "Speaking", tasks: [S1, S2, S3, S4] },
  ],
};
