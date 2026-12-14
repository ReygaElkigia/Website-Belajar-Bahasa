import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal IELTS Academic: 12 soal per jenis tugas objektif dan 9 per tugas
 * Writing/Speaking, bertahap dari Dasar (≈ band 5) ke Mahir (≈ band 7.5+).
 * Semua soal ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Fill = [display: string, answer: string, accept: string[] | undefined, explain: string];

// ---------- Pembuat soal ----------

/** Isian (form, note, sentence completion): satu naskah atau bacaan untuk beberapa rumpang. */
function fills(task: string, level: Lv, ctx: { audio?: string; passage?: string }, prompt: string, items: Fill[]): Question[] {
  return items.map(([display, answer, accept, explain]): Question => ({ type: "type", task, level, ...ctx, prompt, display, answer, ...(accept ? { accept } : {}), explain }));
}

/** Pilihan ganda dengan urutan opsi tetap (huruf peta, daftar heading, TRUE/FALSE/NOT GIVEN). */
const pick = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, prompt: string, options: string[], answer: number, explain: string): Question => ({
  type: "mc",
  task,
  level,
  ...ctx,
  prompt,
  options: [...options],
  answer,
  explain,
});

const KEY = { T: 0, F: 1, NG: 2, Y: 0, N: 1 } as const;
type Verdict = keyof typeof KEY;

const tfng = (level: Lv, passage: string, list: [string, "T" | "F" | "NG", string][]) =>
  list.map(([s, k, explain]) => pick("Reading: True / False / Not Given", level, { passage }, s, ["TRUE", "FALSE", "NOT GIVEN"], KEY[k as Verdict], explain));

const ynng = (level: Lv, passage: string, list: [string, "Y" | "N" | "NG", string][]) =>
  list.map(([s, k, explain]) => pick("Reading: Yes / No / Not Given", level, { passage }, s, ["YES", "NO", "NOT GIVEN"], KEY[k as Verdict], explain));

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: { audio?: string; passage?: string }, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

const T1_CHART = [
  "Task Achievement: ada ikhtisar (overview) yang merangkum tren atau perbedaan utama.",
  "Memilih fitur penting dan mendukungnya dengan angka, tidak menyalin semua data.",
  "Membandingkan data, bukan sekadar mendaftar satu per satu.",
  "Coherence and Cohesion: pengantar, ikhtisar, lalu dua paragraf isi yang dikelompokkan dengan logis.",
  "Lexical Resource: kosakata tren dan perbandingan bervariasi (rise, decline, remain stable, twice as many).",
  "Grammatical Range and Accuracy: tenses sesuai waktu data, ada kalimat kompleks.",
  "Tidak memberi pendapat pribadi; minimal 150 kata.",
];

const T1_PROCESS = [
  "Task Achievement: ikhtisar menyebut jumlah tahap serta awal dan akhir proses.",
  "Semua tahap utama disebut berurutan, termasuk detail penting (waktu, suhu).",
  "Coherence and Cohesion: penanda urutan bervariasi (first, once, after that, finally).",
  "Lexical Resource: kata kerja proses yang tepat, tidak mengulang kata dari soal terus-menerus.",
  "Grammatical Range and Accuracy: kalimat pasif dipakai dengan benar (are picked, is heated).",
  "Minimal 150 kata.",
];

const T1_MAP = [
  "Task Achievement: ikhtisar menyebut perubahan terbesar (mis. lahan pertanian menjadi permukiman).",
  "Membandingkan kedua peta, bukan menjelaskannya terpisah.",
  "Coherence and Cohesion: dikelompokkan per wilayah atau per jenis perubahan.",
  "Lexical Resource: ungkapan letak (to the north of, opposite, alongside) dan perubahan (was replaced by, was converted into).",
  "Grammatical Range and Accuracy: pasif dalam past simple dan present perfect.",
  "Minimal 150 kata.",
];

const task1 = (level: Lv, prompt: string, checklist: string[], extra: { table?: string[][]; passage?: string; model?: string }): Question => ({
  type: "write",
  task: "Writing Task 1 (Academic)",
  level,
  prompt: `${prompt} Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  ...extra,
  minWords: 150,
  minutes: 20,
  checklist,
});

const task2 = (level: Lv, prompt: string, response: string, model?: string): Question => ({
  type: "write",
  task: "Writing Task 2",
  level,
  prompt: `${prompt} Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
  minWords: 250,
  minutes: 40,
  checklist: [
    `Task Response: ${response}`,
    "Coherence and Cohesion: pendahuluan, paragraf isi dengan satu gagasan utama masing-masing, dan kesimpulan.",
    "Lexical Resource: kosakata bervariasi dan tepat, tidak mengulang kata dari soal.",
    "Grammatical Range and Accuracy: campuran kalimat sederhana dan kompleks dengan sedikit kesalahan.",
    "Minimal 250 kata.",
  ],
  ...(model ? { model } : {}),
});

const speak1 = (level: Lv, prompt: string, model?: string): Question => ({
  type: "speak",
  task: "Speaking Part 1",
  level,
  prompt,
  speakSeconds: 30,
  checklist: ["Menjawab pertanyaan secara langsung di kalimat pertama.", "Menambah alasan atau contoh (2 sampai 3 kalimat).", "Lancar tanpa jeda panjang.", "Kosakata sesuai topik dan pelafalan jelas."],
  ...(model ? { model } : {}),
});

const speak2 = (level: Lv, prompt: string, model?: string): Question => ({
  type: "speak",
  task: "Speaking Part 2 (Long turn)",
  level,
  prompt: `${prompt} You have one minute to prepare, then speak for one to two minutes.`,
  prepSeconds: 60,
  speakSeconds: 120,
  checklist: [
    "Membahas semua poin di kartu topik.",
    "Berbicara mendekati 2 menit tanpa berhenti lama.",
    "Memakai penghubung (first of all, after that, the main reason is).",
    "Tenses bervariasi (past, present perfect, would).",
    "Kosakata deskriptif, bukan kata umum saja (good, nice).",
  ],
  ...(model ? { model } : {}),
});

const speak3 = (level: Lv, prompt: string, model?: string): Question => ({
  type: "speak",
  task: "Speaking Part 3 (Discussion)",
  level,
  prompt,
  speakSeconds: 60,
  checklist: [
    "Pendapat jelas di awal jawaban.",
    "Alasan dikembangkan dengan contoh atau akibat.",
    "Mempertimbangkan sisi lain (That said, On the other hand).",
    "Kosakata abstrak dan kalimat kompleks (although, which, if).",
  ],
  ...(model ? { model } : {}),
});

// ================= LISTENING =================

// ----- Form completion -----

const formSports =
  "Woman: Good afternoon, Riverside Sports Centre. How can I help you? Man: Hello. I'd like to join the gym, please. Woman: Of course. Can I take your name? Man: Yes, it's Daniel Harper. That's H, A, R, P, E, R. Woman: Thank you, Mr Harper. We have two types of membership, standard and student. Which one would you like? Man: Student, please. I'm studying at the college. Woman: Then it's eighteen pounds a month. And when would you like to start? Man: Next Monday, if that's possible. Woman: That's fine. We'll see you then.";

const formLost =
  "Man: Lost property office. How can I help? Woman: Hi. I left a bag on one of your trains yesterday. Man: I'm sorry to hear that. What kind of bag was it? Woman: Well, I'd call it a backpack, but actually it's more like a small suitcase. It has wheels. Man: OK, so a small suitcase. And what colour is it? Woman: Dark green. People often think it's black, but it's definitely green. Man: Which train were you on? Woman: The five fifteen from Oxford. Oh no, sorry, I missed that one. It was the five forty-five. Man: The five forty-five from Oxford. And what was inside? Woman: Mostly clothes, and my laptop. I thought my camera was in there too, but I found it at home this morning. Man: So, clothes and a laptop. We'll call you if it turns up.";

const formConference =
  "Woman: Good morning, conference registration. Man: Hello, I'd like to register for the conference on urban water management next month. Woman: Certainly. Could I have your family name? Man: It's Okonkwo. O, K, O, N, K, W, O. Woman: Thank you. Will you be attending all three days? Man: That was the plan, but my flight's been rescheduled, so I'll miss the opening day. Woman: In that case you'd pay the two-day rate, which is three hundred and forty dollars rather than the full four hundred and sixty. Man: That's fine. Woman: Do you need accommodation? Man: Yes, please. I'd originally asked for the Harbour View, but a colleague recommended the Lindenhurst, as it's much closer to the venue. Woman: The Lindenhurst. Is that L, I, N, D, E, N, H, U, R, S, T? Man: That's right. Woman: And do you have any dietary requirements? Man: Well, I mostly avoid red meat, but that's just a preference. The important thing is that I can't eat nuts. I'm allergic.";

const FORM = "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.";

const formCompletion = [
  ...fills("Listening: Form completion", 1, { audio: formSports }, FORM, [
    ["Surname: ___", "Harper", undefined, "Nama dieja H-A-R-P-E-R. Di IELTS, ejaan yang salah dihitung salah."],
    ["Type of membership: ___", "student", undefined, "Ada dua pilihan (standard dan student); ia memilih student karena kuliah di college."],
    ["Monthly fee: £___", "18", ["eighteen", "£18"], "Eighteen pounds a month. Menulis angka 18 lebih aman dari salah eja."],
    ["Start date: next ___", "Monday", undefined, "Ia ingin mulai next Monday."],
  ]),
  ...fills("Listening: Form completion", 2, { audio: formLost }, FORM, [
    ["Item lost: small ___ with wheels", "suitcase", undefined, "Ia awalnya menyebut backpack, lalu mengoreksi: lebih mirip small suitcase. Jawaban akhir yang dihitung."],
    ["Colour: dark ___", "green", ["dark green"], "Orang sering mengira hitam (black), tetapi ia menegaskan dark green. Kata dark sudah tertulis, jadi cukup tulis green."],
    ["Train: the ___ from Oxford", "5:45", ["5.45", "five forty-five", "five forty five", "17:45", "5:45 pm", "5.45 pm"], "Five fifteen adalah pengecoh; ia ketinggalan kereta itu dan naik yang five forty-five."],
    ["Contents: clothes and a ___", "laptop", undefined, "Kamera ternyata ada di rumah, jadi isinya hanya pakaian dan laptop."],
  ]),
  ...fills("Listening: Form completion", 3, { audio: formConference }, FORM, [
    ["Family name: ___", "Okonkwo", undefined, "Nama tak lazim dieja huruf per huruf: O-K-O-N-K-W-O."],
    ["Fee: $___", "340", ["$340", "three hundred and forty", "340 dollars"], "Karena hanya ikut dua hari, ia membayar 340, bukan tarif penuh 460."],
    ["Hotel: the ___", "Lindenhurst", [], "Harbour View adalah permintaan awal; ia beralih ke Lindenhurst yang lebih dekat."],
    ["Allergy: ___", "nuts", ["nut"], "Menghindari daging merah hanya preferensi; alerginya adalah kacang (nuts)."],
  ]),
];

// ----- Note completion -----

const notesGarden =
  "Hello everyone, and welcome to Greenfield Community Garden. The garden is open every day from eight in the morning until sunset. All the tools are kept in the shed next to the gate, and you can borrow them for free. Please bring your own gloves, because we don't provide them. Our volunteers meet every Saturday morning at nine to plan the week's work. If you have any questions, the best way to contact us is by email, because our phone isn't always answered.";

const notesBicycle =
  "Today we're looking at the early history of the bicycle. The first machine, built in Germany in 1817, had no pedals at all. Riders pushed themselves along with their feet, and the frame was made almost entirely of wood. In the 1860s, French makers attached pedals directly to the front wheel. To go faster, designers kept making that front wheel bigger, which led to the so-called penny-farthing. These machines were fast but dangerous; a rider who hit a stone could be thrown over the handlebars. The real breakthrough came in the 1880s with the safety bicycle, which used a chain to drive the back wheel, and soon afterwards air-filled tyres made riding far more comfortable. Interestingly, cycling gave many women a new sense of independence, and it even influenced fashion, since long skirts were impractical on a bike.";

const notesMangrove =
  "In this part of the lecture I want to focus on mangrove forests and their role in what has become known as blue carbon. Although mangroves cover less than one percent of the world's tropical forest area, they store a disproportionate amount of carbon, and crucially, most of it isn't in the trees themselves but in the waterlogged soil beneath them. Because that soil contains very little oxygen, organic matter decomposes extremely slowly, so carbon can remain locked away for centuries. The problem is that when mangroves are cleared, typically to make way for shrimp farming, the soil is exposed and the stored carbon is released. Restoration projects have had mixed results. Early efforts often failed because seedlings were planted on mudflats where mangroves had never naturally grown. The more successful projects have concentrated instead on restoring the natural flow of the tides, allowing seeds to arrive and settle on their own.";

const NOTES = "Complete the notes. Write ONE WORD ONLY for each answer.";

const noteCompletion = [
  ...fills("Listening: Note completion", 1, { audio: notesGarden }, NOTES, [
    ["Tools are kept in the ___ next to the gate.", "shed", undefined, "All the tools are kept in the shed next to the gate."],
    ["Visitors must bring their own ___.", "gloves", ["glove"], "Kebun tidak menyediakan sarung tangan, jadi harus membawa sendiri."],
    ["Volunteers meet every ___ morning at nine.", "Saturday", undefined, "Every Saturday morning at nine."],
    ["Best way to contact the garden: by ___", "email", ["e-mail"], "Telepon tidak selalu diangkat, jadi email adalah cara terbaik."],
  ]),
  ...fills("Listening: Note completion", 2, { audio: notesBicycle }, NOTES, [
    ["1817: no pedals; frame made mainly of ___", "wood", [], "Made almost entirely of wood. Catatan memakai parafrase mainly untuk almost entirely."],
    ["1860s: pedals attached to the ___ wheel", "front", undefined, "Pedal dipasang langsung pada roda depan (front wheel)."],
    ["Safety bicycle: a ___ drove the back wheel", "chain", undefined, "Used a chain to drive the back wheel."],
    ["Social impact: more ___ for women", "independence", undefined, "Bersepeda memberi perempuan a new sense of independence."],
  ]),
  ...fills("Listening: Note completion", 3, { audio: notesMangrove }, NOTES, [
    ["Most carbon is stored in the ___, not in the trees.", "soil", undefined, "Not in the trees themselves but in the waterlogged soil."],
    ["Little ___ in the soil slows decomposition.", "oxygen", undefined, "Tanah hampir tanpa oksigen, sehingga bahan organik terurai sangat lambat."],
    ["Main reason for clearing: ___ farming", "shrimp", undefined, "Typically to make way for shrimp farming."],
    ["Successful projects restore the natural flow of the ___.", "tides", ["tide"], "Proyek yang berhasil memulihkan aliran pasang surut (tides), bukan menanam bibit di lumpur."],
  ]),
];

// ----- Multiple choice -----

const mcTrip =
  "Woman: Shall we go to the beach on Saturday? Man: The forecast says it's going to rain all day on Saturday. How about Sunday instead? Woman: Sunday's fine. Should we take the bus or drive? Man: Let's take the train. Parking near the beach is so expensive. Woman: Good idea.";

const mcLab =
  "Attention, please. Because of repairs to the heating system, the language lab will be closed all this week. Classes that normally take place in the lab will move to Room 12 on the first floor. The computer room on the ground floor will stay open as usual. The language lab will reopen next Monday.";

const mcEssay =
  "Man: Hi, Dr Evans. You wanted to see me about my essay? Woman: Yes, Tom. Your research was thorough; you clearly read very widely. What let it down was the structure. Your main argument doesn't appear until page four. Man: I see. Should I cut some of the background information? Woman: Not necessarily. The background is useful. But move your main argument into the introduction, so the reader knows where you're going from the start.";

const mcBikes =
  "The city's new bike-sharing scheme launches next month. Unlike last year's trial, which only operated in the city centre, the new scheme will also cover the suburbs. Bikes can be hired with a phone app, and the first thirty minutes of every journey are free. Council officials admit that the main problem during the trial was not cost but vandalism, so the new bikes have been fitted with stronger locks and GPS trackers.";

const mcPaths =
  "Planners use the term desire lines for the informal paths that people wear into grass when they take a shortcut. For a long time these paths were treated as a nuisance, and fences were put up to stop people using them. My argument today is that planners should see them differently. A desire line is effectively free data about how people actually want to move through a space. Some campuses have even delayed paving their paths until they could see where students walked. I would add one caution, though. Desire lines record the choices of people who can easily cross rough ground. Someone in a wheelchair, or pushing a pram, leaves no trace, so if we simply pave every desire line, we risk designing only for the majority.";

const mcWaste =
  "Woman: So for our project on food waste in the cafeteria, I thought we could weigh the leftover food each day. Man: That would give us totals, but it won't tell us why the food is wasted. Woman: True. We could add a questionnaire. Man: The trouble is, students tend to say what they think we want to hear. Just observing which dishes come back untouched would be more reliable. Woman: OK, but observation every day would take far too long. Let's weigh the waste every day and observe on two days a week, and forget the questionnaire. Man: Agreed.";

const listeningMc = [
  ...choose("Listening: Multiple choice", 1, { audio: mcTrip }, [
    ["When will they go to the beach?", ["on Sunday", "on Saturday", "on Friday"], "Sabtu diperkirakan hujan, jadi mereka setuju pergi hari Minggu."],
    ["How will they travel?", ["by train", "by bus", "by car"], "Bus dan mobil hanya disebut; mereka memilih kereta karena parkir mahal."],
  ]),
  ...choose("Listening: Multiple choice", 1, { audio: mcLab }, [
    ["Why is the language lab closed?", ["The heating is being repaired.", "The computers are being replaced.", "The room is being painted."], "Because of repairs to the heating system."],
    ["Where will the language lab classes take place this week?", ["in Room 12 on the first floor", "in the computer room on the ground floor", "in Room 20 on the second floor"], "Ruang komputer tetap buka, tetapi kelas lab pindah ke Room 12."],
  ]),
  ...choose("Listening: Multiple choice", 2, { audio: mcEssay }, [
    ["What does the tutor say is the main weakness of Tom's essay?", ["the way it is organised", "the range of sources used", "the amount of background information"], "Bacaannya luas (thorough); masalahnya struktur, argumen utama baru muncul di halaman empat."],
    ["What does the tutor advise Tom to do?", ["state his main argument earlier", "remove the background section", "find more sources"], "Ia tidak perlu memotong latar belakang; cukup pindahkan argumen utama ke pendahuluan."],
  ]),
  ...choose("Listening: Multiple choice", 2, { audio: mcBikes }, [
    ["How is the new scheme different from the trial?", ["It covers a larger area.", "It is cheaper to use.", "It uses electric bikes."], "Uji coba hanya di pusat kota; skema baru juga mencakup pinggiran kota (suburbs)."],
    ["What was the main problem during the trial?", ["damage to the bikes", "the high cost of hiring", "a lack of users"], "Not cost but vandalism. Vandalism diparafrasekan menjadi damage to the bikes."],
  ]),
  ...choose("Listening: Multiple choice", 3, { audio: mcPaths }, [
    ["What is the speaker's main point about desire lines?", ["They give useful information about how people move.", "They show that people tend to ignore rules.", "They should be prevented by fences."], "Ia menyebut desire line sebagai free data; pagar adalah pandangan lama yang ia tolak."],
    ["What reservation does the speaker express?", ["They may not reflect the needs of all users.", "They are expensive to pave.", "They cause lasting damage to the environment."], "Pengguna kursi roda atau kereta bayi tidak meninggalkan jejak, jadi desire line hanya mewakili mayoritas."],
  ]),
  ...choose("Listening: Multiple choice", 3, { audio: mcWaste }, [
    ["Why does the man object to the questionnaire?", ["Students' answers may not be honest.", "It would take too long to analyse.", "Too few students would complete it."], "Mahasiswa cenderung menjawab apa yang ingin didengar peneliti. Terlalu lama adalah keberatan terhadap observasi setiap hari."],
    ["Which method do they finally agree on?", ["weighing waste daily and observing on some days", "weighing waste and using a questionnaire", "observing the cafeteria every day"], "Timbang sisa setiap hari, observasi dua hari seminggu, kuesioner dibatalkan."],
  ]),
];

// ----- Matching -----

const matchCentre =
  "Here's what's happening at the community centre this week. On Monday evening we have our popular yoga class. Tuesday is film night, and this week we're showing a comedy. On Wednesday the art workshop has been cancelled, so instead there'll be a chess club in the main hall. And on Thursday the art workshop will finally go ahead, with painting for beginners.";
const centreOpts = ["art workshop", "swimming lessons", "film screening", "yoga class", "chess club"];

const matchFestival =
  "Woman: So, who's doing what for the festival? Man: Well, Sarah was going to handle the tickets, but she's now in charge of publicity, since she has experience with social media. Woman: Then who's doing tickets? Man: Kevin offered. He did it last year too. Woman: And the food? Man: Leila has already contacted the food vendors, so that's hers. Woman: What about first aid? Raj is a trained first aider, isn't he? Man: He is, but he'll be busy with the stage equipment all day. So we've asked a local volunteer group to cover first aid.";
const festivalOpts = ["first aid", "publicity", "stage equipment", "ticket sales", "cleaning", "food vendors"];

const matchStudies =
  "Let me summarise four studies on urban green space. The long-term study followed thousands of people from childhood and found that those who grew up near green space had a lower risk of mental illness as adults, although the authors were careful to say this showed an association, not a cause. The street-tree study took a different approach. Residents of tree-lined streets rated their own health as highly as people several years younger. The forest-walk experiment focused on the body itself; participants who walked in a forest had lower levels of stress hormones than those who walked in the city. Finally, the housing study questioned the idea that more parks are always good, finding that in some neighbourhoods new parks pushed up property prices and forced long-term residents to move away.";
const studyOpts = [
  "A physical change in the body was measured.",
  "The benefits may not be shared equally.",
  "A link was found, but not proof of a cause.",
  "Residents reported health similar to that of younger people.",
  "Children's school results improved.",
];

const matching = [
  pick("Listening: Matching", 1, { audio: matchCentre }, "What is happening at the community centre on Monday?", centreOpts, 3, "On Monday evening we have our popular yoga class."),
  pick("Listening: Matching", 1, { audio: matchCentre }, "What is happening on Tuesday?", centreOpts, 2, "Tuesday is film night: pemutaran film."),
  pick("Listening: Matching", 1, { audio: matchCentre }, "What is happening on Wednesday?", centreOpts, 4, "Art workshop hari Rabu dibatalkan dan diganti chess club."),
  pick("Listening: Matching", 1, { audio: matchCentre }, "What is happening on Thursday?", centreOpts, 0, "Art workshop akhirnya diadakan hari Kamis. Swimming lessons tidak disebut sama sekali."),
  pick("Listening: Matching", 2, { audio: matchFestival }, "What is Sarah now responsible for?", festivalOpts, 1, "Sarah awalnya mengurus tiket, tetapi sekarang publicity. Perhatikan kata now."),
  pick("Listening: Matching", 2, { audio: matchFestival }, "What is Kevin responsible for?", festivalOpts, 3, "Kevin menawarkan diri mengurus tiket, seperti tahun lalu."),
  pick("Listening: Matching", 2, { audio: matchFestival }, "What is Leila responsible for?", festivalOpts, 5, "Leila sudah menghubungi penjual makanan."),
  pick("Listening: Matching", 2, { audio: matchFestival }, "What is Raj responsible for?", festivalOpts, 2, "Raj terlatih P3K, tetapi ia sibuk dengan peralatan panggung; first aid diserahkan ke relawan."),
  pick("Listening: Matching", 3, { audio: matchStudies }, "Which finding does the speaker mention for the long-term study?", studyOpts, 2, "An association, not a cause: ada hubungan, tetapi bukan bukti sebab-akibat."),
  pick("Listening: Matching", 3, { audio: matchStudies }, "Which finding does the speaker mention for the street-tree study?", studyOpts, 3, "Warga menilai kesehatannya setara orang beberapa tahun lebih muda."),
  pick("Listening: Matching", 3, { audio: matchStudies }, "Which finding does the speaker mention for the forest-walk experiment?", studyOpts, 0, "Hormon stres yang lebih rendah adalah perubahan fisik yang diukur pada tubuh."),
  pick("Listening: Matching", 3, { audio: matchStudies }, "Which finding does the speaker mention for the housing study?", studyOpts, 1, "Taman baru menaikkan harga rumah dan mengusir warga lama: manfaatnya tidak merata."),
];

// ----- Map/plan labelling -----

const planPark =
  "Plan of Hillside Park (the main entrance is at the bottom, on the south side)\nA: just inside the main entrance, on the left\nB: just inside the main entrance, on the right\nC: in the centre of the park, beside the fountain\nD: in the top left (north-west) corner\nE: in the top right (north-east) corner\nF: on the east side, halfway up";
const mapPark =
  "Welcome to Hillside Park. As you come in through the main entrance, the café is immediately on your right. Opposite the café, on your left, you'll see the toilets. Walk straight ahead to the centre of the park and you'll reach the fountain. The information board is right beside it. The children's playground is in the far corner on the left, at the top of the park, and the car park is in the opposite corner, at the top right.";

const planBuilding =
  "Ground floor of the Student Services Building (you enter through the main door on the south side into reception; a corridor runs north from reception)\nA: first room on the left of the corridor\nB: first room on the right of the corridor\nC: second room on the left\nD: second room on the right\nE: at the end of the corridor, facing you\nF: to the right of reception, before the corridor\nG: to the left of reception, before the corridor";
const mapBuilding =
  "Man: Right, so you're at reception now. The careers office used to be the first room on the left, but it's moved. It's now the second room on the right, opposite the counselling service. Woman: So counselling is the second room on the left? Man: That's right. The first room on the left is now the accommodation office. And the IT help desk is at the very end of the corridor. You can't miss it. Woman: Is there a café? Man: Not in this building, I'm afraid, but there are vending machines just to the left of reception.";

const planWetland =
  "Plan of Marsh Lane Wetland Reserve (the visitor centre is in the south-west corner; a path goes round a large central lake)\nA: on the western shore of the lake, about a third of the way up\nB: at the northern tip of the lake\nC: on the small island in the middle of the lake\nD: on the eastern shore, directly opposite A\nE: in the woodland in the north-east corner, away from the path\nF: on the southern shore, near where the path returns to the visitor centre";
const mapWetland =
  "Leaving the visitor centre, follow the path clockwise, heading north along the western shore. The first thing you'll come to is the main bird hide, about a third of the way up, looking out across the water. Keep going and, at the northernmost point of the lake, you'll find the viewing tower. We had hoped to build a second hide on the island, but birds nest there, so it has been left completely undisturbed. Coming down the eastern shore, the picnic area is directly across the water from the main hide. And the pond-dipping platform for school groups is the last thing you'll pass on the southern shore before you get back to the centre. The woodland in the north-east isn't open to visitors this season.";

const AF = ["A", "B", "C", "D", "E", "F"];
const AG = ["A", "B", "C", "D", "E", "F", "G"];

const mapLabelling = [
  pick("Listening: Map/plan labelling", 1, { audio: mapPark, passage: planPark }, "Which letter marks the café?", AF, 1, "Immediately on your right saat masuk dari pintu utama: B."),
  pick("Listening: Map/plan labelling", 1, { audio: mapPark, passage: planPark }, "Which letter marks the toilets?", AF, 0, "Opposite the café, on your left: A."),
  pick("Listening: Map/plan labelling", 1, { audio: mapPark, passage: planPark }, "Which letter marks the information board?", AF, 2, "Di tengah taman, tepat di samping air mancur: C."),
  pick("Listening: Map/plan labelling", 1, { audio: mapPark, passage: planPark }, "Which letter marks the children's playground?", AF, 3, "Far corner on the left, at the top: sudut kiri atas (barat laut), D."),
  pick("Listening: Map/plan labelling", 2, { audio: mapBuilding, passage: planBuilding }, "Which letter marks the careers office?", AG, 3, "Dulu ruang pertama di kiri (pengecoh), sekarang ruang kedua di kanan: D."),
  pick("Listening: Map/plan labelling", 2, { audio: mapBuilding, passage: planBuilding }, "Which letter marks the counselling service?", AG, 2, "Berseberangan dengan careers office, ruang kedua di kiri: C."),
  pick("Listening: Map/plan labelling", 2, { audio: mapBuilding, passage: planBuilding }, "Which letter marks the accommodation office?", AG, 0, "The first room on the left is now the accommodation office: A."),
  pick("Listening: Map/plan labelling", 2, { audio: mapBuilding, passage: planBuilding }, "Which letter marks the IT help desk?", AG, 4, "At the very end of the corridor: E."),
  pick("Listening: Map/plan labelling", 3, { audio: mapWetland, passage: planWetland }, "Which letter marks the main bird hide?", AF, 0, "Tepi barat, sepertiga jalan ke utara: A. Hide di pulau (C) batal dibangun."),
  pick("Listening: Map/plan labelling", 3, { audio: mapWetland, passage: planWetland }, "Which letter marks the viewing tower?", AF, 1, "At the northernmost point of the lake: B."),
  pick("Listening: Map/plan labelling", 3, { audio: mapWetland, passage: planWetland }, "Which letter marks the picnic area?", AF, 3, "Directly across the water from the main hide: tepi timur, berseberangan dengan A, yaitu D."),
  pick("Listening: Map/plan labelling", 3, { audio: mapWetland, passage: planWetland }, "Which letter marks the pond-dipping platform?", AF, 5, "Hal terakhir di tepi selatan sebelum kembali ke visitor centre: F."),
];

// ----- Sentence completion -----

const sentRecycling =
  "From next month, the city will collect recycling every Tuesday instead of every Friday. Every home will receive a new blue bin for paper and cardboard. Glass bottles and jars should still go in the green box. Old electrical items, such as kettles and phones, can be taken to the recycling centre on Station Road, which is open seven days a week.";

const sentAnts =
  "Desert ants face a remarkable navigation problem. When they leave the nest to search for food, they wander along a winding route, yet once they find something, they return in an almost straight line. Researchers have shown that the ants don't rely on smell, because the hot sand quickly destroys any scent trail. Instead, they use the sun as a compass. To measure distance, they appear to count their steps. In one experiment, ants given tiny stilts walked too far and passed the nest, while ants whose legs had been shortened stopped too early.";

const sentRailway =
  "Before the mid-nineteenth century, towns set their clocks by local solar time, so noon in one town might be several minutes different from noon in a town fifty kilometres to the west. For most people this hardly mattered, because travel was slow. It was the expansion of the railways that turned these differences into a genuine problem. Timetables became almost impossible to interpret, and in the worst cases, inconsistent times contributed to collisions on single-track lines. Railway companies therefore adopted a standard time across their networks long before governments made it a legal requirement. Not everyone welcomed the change. Some critics saw it as an imposition by commercial interests, and a number of towns kept two clocks on their public buildings for decades, one showing local time and the other railway time.";

const SENT = "Complete the sentence. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.";

const listeningSentences = [
  ...fills("Listening: Sentence completion", 1, { audio: sentRecycling }, SENT, [
    ["Recycling will be collected every ___.", "Tuesday", undefined, "Every Tuesday instead of every Friday. Friday adalah jadwal lama."],
    ["Paper and cardboard go in the new ___ bin.", "blue", undefined, "A new blue bin for paper and cardboard."],
    ["Glass should be put in the green ___.", "box", undefined, "Glass bottles and jars should still go in the green box."],
    ["The recycling centre is on ___ Road.", "Station", undefined, "The recycling centre on Station Road."],
  ]),
  ...fills("Listening: Sentence completion", 2, { audio: sentAnts }, SENT, [
    ["Scent trails do not work because the hot ___ destroys them.", "sand", undefined, "The hot sand quickly destroys any scent trail."],
    ["The ants use the ___ as a compass.", "sun", ["the sun"], "Instead, they use the sun as a compass."],
    ["Ants seem to measure distance by counting their ___.", "steps", undefined, "They appear to count their steps."],
    ["Ants with shortened legs stopped too ___.", "early", undefined, "Semut berkaki egrang berjalan terlalu jauh; semut berkaki pendek berhenti terlalu cepat (too early)."],
  ]),
  ...fills("Listening: Sentence completion", 3, { audio: sentRailway }, SENT, [
    ["Before standardisation, towns used local ___ time.", "solar", undefined, "Towns set their clocks by local solar time."],
    ["Inconsistent times sometimes led to ___ on single-track lines.", "collisions", ["collision"], "Inconsistent times contributed to collisions. Led to adalah parafrase contributed to."],
    ["Railway companies used standard time before it became a ___ requirement.", "legal", undefined, "Long before governments made it a legal requirement."],
    ["Some towns had two ___ on public buildings.", "clocks", undefined, "Two clocks: satu waktu lokal, satu waktu kereta api."],
  ]),
];

// ================= READING =================

// ----- True / False / Not Given -----

const pencil =
  "The pencil\nPencils are among the most common writing tools in the world. Despite the name 'lead pencil', pencils have never contained lead. The dark core is made from graphite mixed with clay. The more clay that is added, the harder the core becomes and the lighter the line it makes. Most pencils are made from cedar wood, because it is soft and easy to sharpen. Many pencils also have a small rubber at one end, held in place by a metal band.";

const lightPollution =
  "Light at night\nArtificial light at night has increased dramatically over the past century. Satellite images show that the brightness of the night sky over populated areas grew by roughly two percent a year in the decade to 2016, and some scientists believe the true figure is higher, because satellites cannot detect the blue light produced by many modern LED lamps.\nLight pollution affects wildlife in many ways. Newly hatched sea turtles, which normally find the ocean by moving towards the brightest horizon, are often drawn inland by street lights. Migrating birds can become disoriented by illuminated buildings, and many collide with windows. Insects are also affected: a single street lamp can attract insects from hundreds of metres away, reducing the number available to pollinate plants.\nSome towns have responded by switching off street lights after midnight. Early studies suggest that this has not led to an increase in crime, although researchers say more data is needed.";

const agriculture =
  "The origins of farming\nFor much of the twentieth century, the adoption of agriculture was portrayed as an unambiguous advance: once humans learned to cultivate crops, the story went, they gladly abandoned the precarious life of the hunter-gatherer. This narrative has been substantially revised. Skeletal remains from several early farming communities in south-west Asia indicate that the first farmers were, on average, shorter than their foraging predecessors and showed more signs of nutritional stress and dental disease, probably reflecting a diet dominated by a narrow range of starchy cereals. Population density, by contrast, rose sharply, which suggests that farming's principal advantage lay not in improving individual well-being but in supporting more people per unit of land.\nNor was the transition sudden. Archaeobotanical evidence indicates that wild cereals were harvested for perhaps two thousand years before domesticated varieties became dominant, and in some regions communities appear to have alternated between cultivation and foraging for generations. Why agriculture arose independently in at least seven regions within a few thousand years of one another remains contested. Climatic stabilisation at the end of the last ice age is frequently cited as a precondition, though few researchers now regard it as a sufficient explanation on its own.";

const trueFalse = [
  ...tfng(1, pencil, [
    ["Pencils have always contained a small amount of lead.", "F", "Teks berkata pensil tidak pernah (never) mengandung timbal. Pernyataan bertentangan, jadi FALSE."],
    ["The core of a pencil contains clay as well as graphite.", "T", "The dark core is made from graphite mixed with clay."],
    ["Cedar is the most expensive wood used to make pencils.", "NG", "Teks hanya menyebut cedar lunak dan mudah diraut. Harganya tidak dibahas."],
    ["Cedar is popular for pencils partly because it is easy to sharpen.", "T", "Because it is soft and easy to sharpen."],
  ]),
  ...tfng(2, lightPollution, [
    ["Satellite measurements may underestimate how quickly the night sky is getting brighter.", "T", "Angka sebenarnya diduga lebih tinggi karena satelit tidak menangkap cahaya biru LED."],
    ["Adult sea turtles are more affected by artificial light than newly hatched ones.", "NG", "Teks hanya membahas tukik (newly hatched). Penyu dewasa tidak disebut, jadi tidak bisa dibandingkan."],
    ["Early research shows that switching off street lights after midnight leads to more crime.", "F", "Studi awal justru menunjukkan tidak ada kenaikan kejahatan."],
    ["Insects may be drawn to a single street lamp from a considerable distance.", "T", "From hundreds of metres away = from a considerable distance."],
  ]),
  ...tfng(3, agriculture, [
    ["The earliest farmers in south-west Asia were generally in better health than the foragers before them.", "F", "Petani awal lebih pendek dan lebih banyak tanda kurang gizi serta penyakit gigi."],
    ["Farming enabled a given area of land to support a larger population.", "T", "Supporting more people per unit of land."],
    ["Wild cereals were harvested for a longer period in south-west Asia than in other regions.", "NG", "Teks menyebut sekitar dua ribu tahun, tetapi tidak membandingkan antarwilayah."],
    ["A more stable climate is now widely considered insufficient on its own to explain the origins of farming.", "T", "Few researchers now regard it as a sufficient explanation on its own: kebanyakan menganggapnya tidak cukup."],
  ]),
];

// ----- Yes / No / Not Given -----

const homework =
  "Too much homework?\nIn my opinion, primary school children are given too much homework. After six hours at school, young children need time to play, rest and be with their families. Some parents argue that homework teaches children to be responsible, and I agree that this is a useful skill. However, I believe it can be learned in other ways, such as helping with jobs at home. Reading for pleasure is different: I think every child should spend a few minutes reading a book at home each day. Schools should replace written homework with a simple reading diary.";

const fourDay =
  "The four-day week: not so fast\nAdvocates of the four-day working week often present it as a simple solution to burnout, and the results of several trials have certainly been encouraging. Yet I suspect that the enthusiasm has run ahead of the evidence. Most trials so far have involved office-based companies that volunteered to take part, and such firms are hardly representative of the economy as a whole. It is far from obvious how a hospital or a bus company could compress the same service into four days without hiring more staff.\nThat said, I do not accept the claim, made by some business groups, that shorter weeks inevitably reduce output. In many knowledge-based jobs, the number of hours spent at a desk was never a good measure of productivity in the first place. What is needed now are trials in the sectors where the practical obstacles are greatest.";

const rewilding =
  "The trouble with selling rewilding\nRewilding, the restoration of ecosystems by reintroducing species and then largely stepping back, has acquired an almost evangelical following, and it is easy to see why. After decades in which conservation seemed to consist of managing decline, here at last is an agenda that promises abundance. I share much of that optimism, but I am uneasy about the way rewilding is frequently sold. Its advocates tend to describe the reintroduction of large predators as if it reliably triggers a cascade of ecological benefits, citing one or two celebrated cases as though they were the rule. The evidence from elsewhere is considerably more equivocal: outcomes depend heavily on local conditions, and the same species can have markedly different effects in different landscapes.\nNone of this is an argument against rewilding; it is an argument for humility in how its benefits are communicated. Overpromising is not a victimless habit. When ambitious projects fail to deliver what was advertised, it is local communities, farmers in particular, who often bear the costs of reintroduced predators, whose trust is lost, and that trust is far harder to rebuild than any ecosystem.";

const yesNo = [
  ...ynng(1, homework, [
    ["Primary school children receive more homework than they should.", "Y", "In my opinion, primary school children are given too much homework."],
    ["Learning to be responsible is not an important skill for children.", "N", "Penulis setuju tanggung jawab adalah keterampilan yang berguna; ia hanya berpendapat bisa dipelajari dengan cara lain."],
    ["Children who do homework get better exam results.", "NG", "Penulis tidak membahas hasil ujian sama sekali."],
    ["Children should read at home every day.", "Y", "Every child should spend a few minutes reading a book at home each day."],
  ]),
  ...ynng(2, fourDay, [
    ["The results of four-day week trials so far have been positive.", "Y", "The results of several trials have certainly been encouraging."],
    ["The companies in existing trials are typical of most businesses.", "N", "Hardly representative of the economy as a whole = tidak mewakili."],
    ["Reducing the working week will inevitably cause a fall in output.", "N", "I do not accept the claim that shorter weeks inevitably reduce output."],
    ["Hospitals that have tried a four-day week have had to hire extra staff.", "NG", "Penulis hanya meragukan bagaimana rumah sakit bisa melakukannya; tidak ada uji coba rumah sakit yang dilaporkan."],
  ]),
  ...ynng(3, rewilding, [
    ["The writer understands why rewilding has become so popular.", "Y", "It is easy to see why: penulis memahami alasannya."],
    ["Reintroducing large predators reliably produces the same ecological effects.", "N", "Outcomes depend heavily on local conditions; spesies yang sama bisa berdampak sangat berbeda."],
    ["Regaining the trust of local communities is harder than restoring an ecosystem.", "Y", "That trust is far harder to rebuild than any ecosystem."],
    ["Farmers are generally opposed to the reintroduction of predators.", "NG", "Penulis berkata petani menanggung biaya dan kehilangan kepercayaan bila proyek gagal, tetapi tidak berkata mereka umumnya menentang."],
  ]),
];

// ----- Matching headings -----

const penguins =
  "A\nPenguins are birds, but they cannot fly. Instead, their wings have become strong flippers that help them swim fast. Some penguins can swim at more than 30 kilometres per hour.\n\nB\nMost penguins live in the southern half of the world. Many people think they only live in very cold places, but some species live on warm islands near the equator.\n\nC\nPenguins eat fish, squid and tiny sea animals called krill. They catch their food underwater and swallow it whole.\n\nD\nToday, many penguin species are in danger. Warmer seas mean there is less food for them, and oil pollution can damage their feathers.";
const penguinHeads = ["How penguins raise their young", "Threats to survival", "Built for water, not air", "Penguins in zoos", "What penguins eat", "Not only in the cold"];

const containers =
  "A\nBefore the 1950s, loading a cargo ship was slow and labour-intensive. Goods arrived at the docks in sacks, barrels and crates of every shape, and teams of workers carried them on board piece by piece. A ship could spend more time in port than at sea.\n\nB\nThe solution was surprisingly simple: a standard steel box that could be moved directly from a lorry to a train or ship without being opened. Because every container had the same dimensions, cranes, vehicles and ships could all be designed around it.\n\nC\nThe effect on costs was dramatic. Loading times fell from days to hours, theft declined because goods were sealed inside, and the price of shipping goods across oceans dropped so far that it became a minor part of a product's final cost.\n\nD\nNot everyone benefited. Thousands of dock workers lost their jobs, and traditional port areas in many cities fell into decline as new container terminals were built on cheaper land further away.";
const containerHeads = [
  "Why containers are made of steel",
  "The losers of a revolution",
  "An inefficient system",
  "Future challenges for ports",
  "Standardisation as the key",
  "Cheaper and safer transport",
  "The invention of the steamship",
];

const languages =
  "A\nOf the roughly seven thousand languages spoken today, linguists estimate that as many as half may cease to be spoken by the end of this century. Yet raw numbers can mislead: many endangered languages have never had more than a few thousand speakers, and small speech communities have always been a normal feature of human linguistic diversity rather than a symptom of crisis.\n\nB\nWhat distinguishes the present period is not smallness but the interruption of transmission. A language with only a few hundred speakers may be perfectly healthy if children are still acquiring it at home, whereas one with a million speakers is in jeopardy if parents have stopped passing it on. Linguists therefore pay closer attention to the age profile of speakers than to their absolute number.\n\nC\nThe reasons parents abandon a language are seldom a matter of simple coercion, although explicit prohibition in schools has played a role in many countries. More often the decision reflects economic calculation: families conclude, not unreasonably, that fluency in a dominant language offers their children better prospects, and the heritage language comes to be associated with poverty or backwardness.\n\nD\nRevitalisation efforts have produced some notable successes, but the most effective have rarely relied on dictionaries and recordings alone. Documentation preserves a record of a language; it does not, by itself, create new speakers. Programmes that place young children in immersion settings, where the language is used for everyday activities rather than studied as a subject, have generally achieved far more.";
const languageHeads = [
  "Practical motives behind language shift",
  "The cost of producing dictionaries",
  "A misleading statistic?",
  "How new languages are born",
  "Using a language versus recording it",
  "Transmission matters more than size",
  "The role of governments in protecting languages",
];

const HEAD = (p: string) => `Choose the correct heading for paragraph ${p}.`;

const headings = [
  pick("Reading: Matching headings", 1, { passage: penguins }, HEAD("A"), penguinHeads, 2, "Sayap menjadi sirip untuk berenang, bukan terbang."),
  pick("Reading: Matching headings", 1, { passage: penguins }, HEAD("B"), penguinHeads, 5, "Gagasan utamanya: penguin tidak hanya hidup di tempat dingin."),
  pick("Reading: Matching headings", 1, { passage: penguins }, HEAD("C"), penguinHeads, 4, "Seluruh paragraf membahas makanan penguin."),
  pick("Reading: Matching headings", 1, { passage: penguins }, HEAD("D"), penguinHeads, 1, "In danger, less food, oil pollution: ancaman bagi kelangsungan hidup."),
  pick("Reading: Matching headings", 2, { passage: containers }, HEAD("A"), containerHeads, 2, "Paragraf menggambarkan sistem lama yang lambat dan boros tenaga."),
  pick("Reading: Matching headings", 2, { passage: containers }, HEAD("B"), containerHeads, 4, "Kuncinya ukuran yang sama (same dimensions). Steel hanya disebut sekilas, jadi heading tentang baja adalah pengecoh."),
  pick("Reading: Matching headings", 2, { passage: containers }, HEAD("C"), containerHeads, 5, "Biaya turun (cheaper) dan pencurian berkurang (safer)."),
  pick("Reading: Matching headings", 2, { passage: containers }, HEAD("D"), containerHeads, 1, "Not everyone benefited: pekerja dermaga dan pelabuhan lama dirugikan. Paragraf ini tentang masa lalu, bukan tantangan masa depan."),
  pick("Reading: Matching headings", 3, { passage: languages }, HEAD("A"), languageHeads, 2, "Yet raw numbers can mislead: angka setengah bahasa punah dipertanyakan."),
  pick("Reading: Matching headings", 3, { passage: languages }, HEAD("B"), languageHeads, 5, "Yang penting pewarisan ke anak (transmission), bukan jumlah penutur."),
  pick("Reading: Matching headings", 3, { passage: languages }, HEAD("C"), languageHeads, 0, "Alasan utamanya perhitungan ekonomi. Larangan sekolah hanya disebut sebagai faktor tambahan, jadi heading tentang pemerintah kurang tepat."),
  pick("Reading: Matching headings", 3, { passage: languages }, HEAD("D"), languageHeads, 4, "Dokumentasi (recording) tidak menciptakan penutur baru; imersi (using) lebih berhasil."),
];

// ----- Matching information -----

const tea =
  "A\nTea was first drunk in China thousands of years ago. At first, people used it as a medicine, not as an everyday drink.\n\nB\nIn the 1600s, Dutch traders brought tea to Europe. It was very expensive, so only rich families could buy it.\n\nC\nTea became cheaper in the 1800s, when large tea farms were started in India and Sri Lanka. Soon, workers in Britain were drinking tea every day.\n\nD\nToday, tea is the second most popular drink in the world after water. There are many types, such as green, black and herbal tea.";

const desalination =
  "A\nAround the world, demand for fresh water is rising faster than supplies. In coastal regions, one increasingly popular answer is desalination: removing salt from seawater to make it drinkable.\n\nB\nMost modern plants use a process called reverse osmosis, in which seawater is forced at high pressure through membranes with tiny pores. Water molecules pass through, while salt and other impurities are left behind.\n\nC\nThe main drawback is energy. Pushing water through membranes requires large amounts of electricity, which makes desalinated water several times more expensive than water from rivers or underground sources. Where that electricity comes from fossil fuels, desalination also adds to carbon emissions.\n\nD\nA second concern is brine, the very salty liquid left over after treatment. When it is pumped back into the sea, it can sink and harm organisms living on the sea floor. Some plants now dilute the brine or extract useful minerals from it before releasing it.\n\nE\nDespite these problems, several dry countries now meet a significant share of their water needs in this way, and engineers expect costs to keep falling as membranes improve and solar power becomes cheaper.";

const citizenScience =
  "A\nThe participation of amateurs in scientific research is hardly new: much early knowledge of bird migration and variable stars was gathered by enthusiasts with no formal training. What has changed is scale. Online platforms now allow hundreds of thousands of volunteers to classify galaxies, transcribe historical weather records or report sightings of invasive species, generating datasets that no professional team could assemble alone.\n\nB\nScepticism about the quality of such data has been persistent. Critics point out that volunteers vary enormously in skill. Yet studies comparing volunteer and expert classifications have often found agreement rates comparable to those between experts themselves, particularly when each item is assessed independently by several participants and the results are aggregated.\n\nC\nSpatial bias is harder to correct. Reports of a given species are more likely to come from accessible parks than from remote wetlands, so an apparent increase in sightings may reflect changing patterns of human activity rather than any change in the species itself. Statistical techniques can partially compensate, but only if the circumstances of each observation, such as the time spent searching, are recorded.\n\nD\nThere are also ethical questions that enthusiasm for citizen science sometimes obscures. Volunteers contribute substantial unpaid labour, and when their work feeds into commercially valuable products, the question of who should benefit becomes pressing. Some projects have responded by listing contributors as co-authors or by making all data openly available.\n\nE\nPerhaps the most underrated benefit is not scientific at all. Participants frequently report a deeper understanding of how research works, including an appreciation of uncertainty, and there is some evidence that involvement increases trust in scientific institutions, a not inconsiderable outcome at a time when that trust is under strain.";

const P4 = ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"];
const P5 = [...P4, "Paragraph E"];
const INFO = (x: string) => `Which paragraph contains the following information? ${x}`;

const matchingInfo = [
  pick("Reading: Matching information", 1, { passage: tea }, INFO("the reason tea was first used"), P4, 0, "Paragraf A: awalnya dipakai sebagai obat (medicine)."),
  pick("Reading: Matching information", 1, { passage: tea }, INFO("a comparison with another drink"), P4, 3, "Paragraf D membandingkan teh dengan air."),
  pick("Reading: Matching information", 1, { passage: tea }, INFO("who could afford tea when it first reached Europe"), P4, 1, "Paragraf B: hanya keluarga kaya yang mampu membelinya."),
  pick("Reading: Matching information", 1, { passage: tea }, INFO("places where tea began to be grown on a large scale"), P4, 2, "Paragraf C: large tea farms di India dan Sri Lanka."),
  pick("Reading: Matching information", 2, { passage: desalination }, INFO("a description of how the most common method works"), P5, 1, "Most modern plants use reverse osmosis, lalu dijelaskan cara kerjanya."),
  pick("Reading: Matching information", 2, { passage: desalination }, INFO("ways of reducing harm to marine life"), P5, 3, "Paragraf D: brine diencerkan atau mineralnya diambil sebelum dibuang."),
  pick("Reading: Matching information", 2, { passage: desalination }, INFO("the reason desalinated water is more expensive than other sources"), P5, 2, "Paragraf C: butuh listrik besar, sehingga beberapa kali lebih mahal."),
  pick("Reading: Matching information", 2, { passage: desalination }, INFO("a prediction about future costs"), P5, 4, "Paragraf E: engineers expect costs to keep falling."),
  pick("Reading: Matching information", 3, { passage: citizenScience }, INFO("an explanation of why a rise in reported sightings could be misleading"), P5, 2, "Kenaikan laporan bisa mencerminkan perubahan aktivitas manusia, bukan perubahan spesies."),
  pick("Reading: Matching information", 3, { passage: citizenScience }, INFO("a method that improves the accuracy of volunteers' work"), P5, 1, "Setiap item dinilai beberapa orang lalu digabungkan (aggregated)."),
  pick("Reading: Matching information", 3, { passage: citizenScience }, INFO("a concern that volunteers may not be fairly rewarded"), P5, 3, "Unpaid labour dan pertanyaan siapa yang seharusnya mendapat manfaat."),
  pick("Reading: Matching information", 3, { passage: citizenScience }, INFO("an effect on how participants view science"), P5, 4, "Peserta lebih memahami ketidakpastian dan lebih percaya pada lembaga ilmiah."),
];

// ----- Multiple choice -----

const paperMoney =
  "The first paper money\nThe first paper money was used in China more than a thousand years ago. Before that, people carried heavy coins made of metal. Merchants who travelled long distances found the coins difficult to carry, so they began leaving their coins with a trusted person and receiving a paper receipt instead. Later, the government began to print official notes. Paper money did not reach Europe until the 1600s, and at first many people did not trust it, because the paper itself had no real value.";

const procrastination =
  "Why we put things off\nProcrastination is often dismissed as simple laziness, but psychologists increasingly see it as a problem of emotional regulation rather than time management. According to this view, people delay tasks not because they are unaware of deadlines but because the task triggers unpleasant feelings, such as boredom, anxiety or self-doubt, and putting it off provides immediate relief. The relief is temporary, however, and the stress returns, usually stronger, as the deadline approaches.\nThis explains why traditional advice, such as making detailed schedules, often fails: a timetable does nothing to address the feelings that cause the delay. More promising approaches include breaking tasks into very small first steps, which makes starting less threatening, and practising self-compassion. In one study, students who forgave themselves for procrastinating before a first exam were less likely to procrastinate before the next one, apparently because they no longer associated studying with guilt.";

const gdp =
  "Beyond GDP\nGross domestic product was never intended as a measure of national welfare. Its principal architects warned explicitly that the welfare of a nation could scarcely be inferred from a measure of national income, yet within a few decades GDP growth had become the pre-eminent yardstick of governmental success. The reasons are partly practical: GDP is calculated according to internationally agreed conventions, is published frequently, and correlates, at least at low levels of income, with many things people value, such as life expectancy and literacy.\nIts limitations are nonetheless well rehearsed. It records the output of activities that merely repair damage, so rebuilding after a flood adds to GDP, while it ignores the depletion of natural assets and assigns no value to unpaid work in the home. Attempts to construct alternatives have proliferated, from composite indices that blend income with health and education to surveys asking citizens directly how satisfied they are with their lives. Each, however, introduces difficulties of its own. Composite indices require someone to decide how much weight each component should carry, a choice that is inescapably political, while self-reported satisfaction appears to be influenced by factors as transient as the weather on the day of the survey. It is perhaps for this reason that most proponents of reform now argue not for replacing GDP but for supplementing it with a small dashboard of indicators.";

const readingMc = [
  ...choose("Reading: Multiple choice", 1, { passage: paperMoney }, [
    ["Why did merchants begin using paper receipts?", ["Coins were too heavy to carry long distances.", "Paper was cheaper than metal.", "The government ordered them to.", "Coins were often stolen."], "Merchants found the coins difficult to carry over long distances."],
    ["Who first printed official paper notes?", ["the government", "merchants", "European banks", "trusted friends"], "Later, the government began to print official notes."],
    ["Why did many Europeans distrust paper money at first?", ["The paper had no real value.", "It came from China.", "It was easy to copy.", "It was too expensive to print."], "Because the paper itself had no real value."],
    ["What is the best title for the passage?", ["How paper money began", "The value of metal coins", "Trade between China and Europe", "Famous merchants of China"], "Seluruh teks menceritakan asal-usul uang kertas; pilihan lain hanya detail kecil."],
  ]),
  ...choose("Reading: Multiple choice", 2, { passage: procrastination }, [
    ["According to psychologists, procrastination is mainly caused by", ["difficulty coping with negative feelings.", "poor awareness of deadlines.", "a genuine lack of time.", "laziness."], "A problem of emotional regulation; orang menunda bukan karena tidak tahu tenggatnya."],
    ["Why does the writer say detailed schedules often fail?", ["They do not deal with the emotional cause.", "They are too difficult to create.", "They make deadlines seem closer.", "People forget to follow them."], "A timetable does nothing to address the feelings that cause the delay."],
    ["Breaking a task into small steps helps because it", ["makes starting less threatening.", "reduces the total amount of work.", "allows people to finish earlier.", "creates a clear timetable."], "Which makes starting less threatening."],
    ["The study of students suggests that forgiving oneself", ["reduced later procrastination.", "improved exam scores.", "increased feelings of guilt.", "made students study for longer."], "Mereka lebih jarang menunda sebelum ujian berikutnya. Nilai ujian tidak disebut."],
  ]),
  ...choose("Reading: Multiple choice", 3, { passage: gdp }, [
    ["What does the writer say about the people who designed GDP?", ["They cautioned against using it to judge welfare.", "They intended it to measure quality of life.", "They expected it to become the main measure of success.", "They were unaware of its practical limitations."], "Its principal architects warned explicitly: perancangnya sendiri sudah memperingatkan."],
    ["The example of rebuilding after a flood shows that GDP", ["counts spending that only restores what was lost.", "falls sharply after natural disasters.", "measures the value of people's homes.", "is calculated using inconsistent methods."], "Activities that merely repair damage tetap menambah GDP."],
    ["According to the writer, a problem with composite indices is that", ["weighting their components involves value judgements.", "they are affected by the weather on the survey day.", "they leave out health and education.", "they are published less often than GDP."], "Inescapably political = melibatkan penilaian nilai. Cuaca adalah masalah survei kepuasan, bukan indeks gabungan."],
    ["What does the writer suggest is the most widely supported approach?", ["GDP should be complemented by other measures rather than abandoned.", "GDP should be replaced by life-satisfaction surveys.", "Composite indices are more reliable than GDP.", "GDP is no longer useful at any income level."], "Not for replacing GDP but for supplementing it."],
  ]),
];

// ----- Sentence completion -----

const camels =
  "Camels\nCamels are well suited to life in the desert. Their wide, flat feet stop them from sinking into the sand. Thick eyelashes protect their eyes, and they can close their nostrils during sandstorms. Contrary to popular belief, a camel's hump does not store water. It stores fat, which the camel can use for energy when food is scarce. A thirsty camel can drink up to 100 litres of water in just a few minutes.";

const stethoscope =
  "The first stethoscope\nBefore the nineteenth century, doctors who wanted to listen to a patient's heart had to press an ear directly against the chest. In 1816, the French physician René Laennec was examining a young woman and felt that this method was inappropriate. Remembering that sound travels well through solid materials, he rolled several sheets of paper into a tight tube, placed one end on her chest and listened through the other. To his surprise, the heartbeat was louder and clearer than he had ever heard it. Laennec went on to design a hollow wooden cylinder for the purpose, and he spent the following years linking the sounds he heard to diseases that he later identified during post-mortem examinations. The modern version, with two earpieces and flexible tubing, appeared several decades later.";

const halfSleep =
  "Sleeping with half a brain\nAmong the more remarkable adaptations documented by sleep researchers is unihemispheric slow-wave sleep, in which one half of the brain sleeps while the other remains alert. The phenomenon is best characterised in dolphins and certain other marine mammals, for which complete unconsciousness would be incompatible with the need to surface regularly to breathe. It has also been observed in birds, where it appears to serve a vigilance function: ducks positioned at the edge of a sleeping group spend considerably more time in unihemispheric sleep than those in the centre, and they tend to keep open the eye facing away from the group, towards potential predators.\nMore recently, electroencephalographic recordings from frigatebirds, seabirds that remain in the air for weeks at a time, have demonstrated that they sleep in flight, though for strikingly brief periods amounting to less than an hour a day, compared with over twelve hours on land. How the birds compensate for such severe sleep restriction without apparent impairment remains unresolved.";

const RSENT = "Complete the sentence. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.";

const readingSentences = [
  ...fills("Reading: Sentence completion", 1, { passage: camels }, RSENT, [
    ["A camel's wide feet stop it from sinking into the ___.", "sand", undefined, "Their wide, flat feet stop them from sinking into the sand."],
    ["Camels can close their ___ during a sandstorm.", "nostrils", undefined, "They can close their nostrils during sandstorms."],
    ["A camel's hump is used to store ___.", "fat", undefined, "Bukan air seperti anggapan umum, tetapi lemak (fat)."],
    ["A thirsty camel can drink 100 litres in a few ___.", "minutes", undefined, "In just a few minutes."],
  ]),
  ...fills("Reading: Sentence completion", 2, { passage: stethoscope }, RSENT, [
    ["Laennec felt that putting his ear on the woman's chest was ___.", "inappropriate", undefined, "Felt that this method was inappropriate."],
    ["His first instrument was made from rolled sheets of ___.", "paper", undefined, "He rolled several sheets of paper into a tight tube."],
    ["Later, he designed a hollow wooden ___.", "cylinder", undefined, "A hollow wooden cylinder for the purpose."],
    ["He connected sounds to diseases he identified during ___ examinations.", "post-mortem", ["post mortem", "postmortem"], "Diseases that he later identified during post-mortem examinations."],
  ]),
  ...fills("Reading: Sentence completion", 3, { passage: halfSleep }, RSENT, [
    ["Dolphins cannot become fully unconscious because they need to ___ regularly to breathe.", "surface", undefined, "The need to surface regularly to breathe."],
    ["Ducks at the ___ of a sleeping group spend more time in unihemispheric sleep.", "edge", undefined, "Positioned at the edge of a sleeping group."],
    ["Sleep in flight was shown by ___ recordings from frigatebirds.", "electroencephalographic", [], "Electroencephalographic recordings: rekaman aktivitas listrik otak. Di ujian asli, tulis kata persis dari bacaan (singkatan EEG tidak ada di teks)."],
    ["On land, frigatebirds sleep for more than ___ hours a day.", "twelve", ["12"], "Compared with over twelve hours on land. Over = more than."],
  ]),
];

// ----- Summary completion -----

const balloons =
  "Hot-air balloons\nThe first hot-air balloon flight carrying people took place in Paris in 1783. The balloon was made of paper and silk, and it was built by two brothers who owned a paper factory. A balloon rises because hot air is lighter than cold air. The pilot uses a burner to heat the air inside the balloon. To go down, the pilot lets the air cool or opens a small vent at the top. Pilots cannot steer a balloon; they can only change height to find winds blowing in different directions.";

const coral =
  "Coral bleaching\nCorals are animals, but most reef-building species depend on microscopic algae that live inside their tissues. The algae produce food through photosynthesis and share it with the coral, which in return provides shelter and nutrients. This partnership is also responsible for the bright colours of many reefs. When water temperatures rise even one or two degrees above the normal summer maximum for several weeks, the relationship breaks down and the corals expel the algae. Without them, the coral's white skeleton becomes visible through its transparent tissue, a process known as bleaching.\nBleached corals are not dead, and if temperatures fall quickly enough, the algae can return. However, prolonged bleaching leaves corals starving and vulnerable to disease, and large areas may die. Scientists are now experimenting with breeding corals that tolerate heat better, although most agree that this cannot replace reducing global emissions.";

const defaults =
  "The power of defaults\nStandard economic models assume that individuals, presented with a choice, will select the option that best serves their interests regardless of how the alternatives are framed. A substantial body of research suggests otherwise. Among the most robust findings is the power of defaults: when one option is pre-selected, a large proportion of people keep it, even when switching would be costless and would leave them better off. Enrolment in workplace pension schemes, for instance, has been shown to rise dramatically when employees are enrolled automatically and must actively opt out, compared with schemes in which they must actively opt in.\nSeveral mechanisms have been proposed. Inertia plays a part, as does the tendency to interpret a default as an implicit recommendation from whoever designed the choice. Loss aversion may also contribute: once an option is framed as the status quo, abandoning it is experienced as a loss. Critics have raised two objections. The first is ethical: if defaults are so influential, those who set them hold considerable power with little accountability. The second is empirical: automatic enrolment raises participation but may also anchor contributions at the default rate, so that some employees end up saving less than they would have chosen to do actively.";

const SUMMARY = "Complete the summary. Choose the correct word for each gap.";
const summ = (level: Lv, passage: string, text: string, gaps: string[][], explain: string) =>
  gap({ task: "Reading: Summary completion", level, passage, prompt: SUMMARY, text, gaps, explain });

const summaries = [
  summ(1, balloons, "The first balloon with passengers flew in [0] in 1783. It was built by two brothers who owned a [1].", [["Paris", "London", "Rome"], ["paper factory", "silk shop", "farm"]], "Took place in Paris; two brothers who owned a paper factory."),
  summ(1, balloons, "A balloon goes up because hot air is [0] than cold air.", [["lighter", "heavier", "colder"]], "Because hot air is lighter than cold air."),
  summ(1, balloons, "The pilot heats the air with a [0], and can open a [1] at the top to come down.", [["burner", "vent", "engine"], ["vent", "burner", "door"]], "Burner memanaskan udara; vent dibuka untuk turun."),
  summ(1, balloons, "Pilots are unable to [0] a balloon, so they change [1] to find winds going in other directions.", [["steer", "heat", "land"], ["height", "speed", "colour"]], "Pilots cannot steer a balloon; they can only change height."),
  summ(2, coral, "Most reef-building corals rely on tiny [0] living in their tissues, which supply them with [1].", [["algae", "fish", "bacteria"], ["food", "oxygen", "calcium"]], "Alga berfotosintesis dan berbagi makanan dengan karang."),
  summ(2, coral, "If the water stays unusually [0] for several weeks, corals push out the algae and turn white.", [["warm", "cold", "salty"]], "Suhu naik satu atau dua derajat di atas maksimum musim panas: air terlalu hangat."),
  summ(2, coral, "Bleaching does not immediately [0] the coral, and recovery is possible if temperatures drop [1].", [["kill", "feed", "colour"], ["quickly", "slowly", "permanently"]], "Bleached corals are not dead; algae can return if temperatures fall quickly enough."),
  summ(2, coral, "Scientists are breeding heat-[0] corals, but most believe that cutting [1] is still essential.", [["tolerant", "sensitive", "damaged"], ["emissions", "fishing", "tourism"]], "Corals that tolerate heat better; this cannot replace reducing global emissions."),
  summ(3, defaults, "Traditional economic theory assumes that the way options are [0] has no effect on people's decisions.", [["presented", "calculated", "restricted", "rewarded"]], "Regardless of how the alternatives are framed: framed diparafrasekan menjadi presented."),
  summ(3, defaults, "When employees are enrolled [0] in pension schemes, participation rises sharply, even though they are free to [1].", [["automatically", "voluntarily", "temporarily"], ["leave", "complain", "invest"]], "Enrolled automatically and must actively opt out: mereka tetap boleh keluar."),
  summ(3, defaults, "People may treat a default as a hidden [0] from the person who designed the choice, and leaving the status quo can feel like a [1].", [["recommendation", "warning", "reward"], ["loss", "gain", "risk"]], "An implicit recommendation; abandoning it is experienced as a loss (loss aversion)."),
  summ(3, defaults, "Critics argue that those who set defaults hold power without [0], and that defaults may [1] contributions at a low level.", [["accountability", "knowledge", "payment"], ["anchor", "increase", "double"]], "Little accountability; may anchor contributions at the default rate."),
];

// ================= WRITING =================

const writingTask1 = [
  task1(
    1,
    "The bar chart below (data shown in the table) gives the favourite after-school activities of 100 boys and 100 girls at a secondary school, in percentages.",
    T1_CHART,
    {
      table: [
        ["Activity", "Boys (%)", "Girls (%)"],
        ["Sports", "45", "25"],
        ["Video games", "30", "15"],
        ["Reading", "10", "30"],
        ["Music", "10", "20"],
        ["Other", "5", "10"],
      ],
      model:
        "The bar chart compares the after-school activities that 100 boys and 100 girls at a secondary school said they liked best. Overall, sports and video games were far more popular among boys, while girls showed a much stronger preference for reading and music.\nSports was the most popular activity for boys, chosen by 45% of them, which was almost twice the figure for girls (25%). A similar pattern can be seen for video games: 30% of boys selected this activity, compared with only 15% of girls, exactly half the proportion.\nBy contrast, reading was the favourite activity among girls, at 30%, whereas just one in ten boys preferred it. Music was also more popular with girls, with 20% choosing it, double the proportion of boys. Finally, only a small minority of students named other activities, 5% of boys and 10% of girls.\nIn summary, the two groups had quite different tastes, although sports was a popular choice for both boys and girls.",
    },
  ),
  task1(1, "The pie charts below (data shown in the table) show how an average family in one country spent its monthly income in 2000 and 2020.", T1_CHART, {
    table: [
      ["Category", "2000 (%)", "2020 (%)"],
      ["Housing", "30", "38"],
      ["Food", "35", "24"],
      ["Transport", "15", "15"],
      ["Leisure", "8", "13"],
      ["Other", "12", "10"],
    ],
  }),
  task1(1, "The line graph below (data shown in the table) shows the average number of cups of three drinks sold per day at a café from January to June.", T1_CHART, {
    table: [
      ["Month", "Hot coffee", "Iced tea", "Fruit juice"],
      ["January", "120", "20", "40"],
      ["February", "115", "25", "40"],
      ["March", "100", "40", "45"],
      ["April", "80", "60", "50"],
      ["May", "60", "85", "55"],
      ["June", "50", "110", "60"],
    ],
  }),
  task1(2, "The table below shows the percentage of electricity generated from different sources in Country X in 1990, 2005 and 2020.", T1_CHART, {
    table: [
      ["Source", "1990", "2005", "2020"],
      ["Coal", "55%", "45%", "25%"],
      ["Natural gas", "20%", "30%", "35%"],
      ["Nuclear", "15%", "15%", "12%"],
      ["Renewables", "5%", "8%", "26%"],
      ["Oil", "5%", "2%", "2%"],
    ],
    model:
      "The table shows the proportion of electricity generated from five sources in Country X in 1990, 2005 and 2020. Overall, the country moved away from coal towards natural gas and renewable energy, while nuclear power and oil played a relatively minor and stable role.\nIn 1990, coal was by far the dominant source, accounting for more than half of all electricity (55%). Over the following thirty years, however, its share fell steadily, first to 45% and then to just 25% in 2020. Natural gas followed the opposite trend, rising from a fifth of the total in 1990 to 35% in 2020, which made it the largest single source by the end of the period.\nThe most dramatic change was in renewable energy. Its contribution grew only slightly between 1990 and 2005, from 5% to 8%, but it then more than tripled to 26%, narrowly overtaking coal. Nuclear power remained constant at 15% before dipping slightly to 12%, while oil, which supplied 5% of electricity in 1990, became almost insignificant, at only 2% in both later years.",
  }),
  task1(2, "The diagram below (described in the text) shows how black tea and green tea are produced.", T1_PROCESS, {
    passage:
      "Tea production\n1. Picking: young leaves are picked by hand from tea bushes.\n2. Withering: the leaves are spread on racks for 12 to 18 hours to lose moisture.\n3. Rolling: the leaves are rolled to break their cell walls.\n4. Oxidation (black tea only): the rolled leaves are left in a warm, humid room for up to 3 hours and turn dark brown. Green tea skips this stage.\n5. Drying: the leaves are heated to about 120°C to stop the process and remove the remaining moisture.\n6. Sorting and packing: the dried leaves are sorted by size and packed for sale.",
  }),
  task1(2, "The two maps below (described in the text) show the village of Westford in 2000 and today.", T1_MAP, {
    passage:
      "Westford in 2000\n- A main road runs north to south through the centre of the village.\n- West of the road: farmland and a small primary school.\n- East of the road: a large forest, with a river along the eastern edge.\n- A post office stands at the crossroads in the centre.\n\nWestford today\n- The farmland west of the road has been replaced by a housing estate, and the school has been extended.\n- Half of the forest has been cleared for a supermarket with a car park.\n- The post office has become a café.\n- A footbridge now crosses the river to a new park on the far side.\n- The main road has been widened, and a roundabout has replaced the crossroads.",
  }),
  task1(
    3,
    "The table below shows the percentage of graduates in employment six months after graduation and their average starting salary, by field of study, in 2015 and 2025.",
    T1_CHART,
    {
      table: [
        ["Field of study", "Employed 2015", "Employed 2025", "Salary 2015", "Salary 2025"],
        ["Engineering", "88%", "91%", "$42,000", "$51,000"],
        ["Computer science", "85%", "93%", "$45,000", "$58,000"],
        ["Business", "80%", "78%", "$38,000", "$41,000"],
        ["Arts and humanities", "65%", "61%", "$29,000", "$30,000"],
        ["Nursing", "94%", "96%", "$35,000", "$44,000"],
      ],
      model:
        "The table compares employment rates six months after graduation and average starting salaries for graduates in five fields in 2015 and 2025. Overall, nursing, computer science and engineering graduates enjoyed both the strongest job prospects and the fastest salary growth, whereas business and, in particular, arts and humanities graduates fell further behind.\nNursing consistently had the highest employment rate, at 94% in 2015 and 96% in 2025. Computer science saw the largest improvement, climbing eight percentage points to 93%, while engineering rose more modestly, from 88% to 91%. By contrast, the figures for business and for arts and humanities declined slightly, to 78% and 61% respectively, the latter remaining the lowest by a considerable margin.\nIn terms of pay, computer science graduates earned the most in both years, and their average starting salary increased by $13,000 to $58,000. Engineering and nursing salaries also rose substantially, by $9,000 each, to $51,000 and $44,000. Meanwhile, salaries in business grew by only $3,000, and those in arts and humanities were almost unchanged at around $30,000. As a result, the gap between the highest- and lowest-paid fields widened from $16,000 to $28,000.",
    },
  ),
  task1(3, "The diagram below (described in the text) shows how olive oil is produced commercially.", T1_PROCESS, {
    passage:
      "Olive oil production\n1. Harvesting (October to December): machines shake the trees and the olives fall onto nets.\n2. Transport: the olives are taken to the mill within 24 hours.\n3. Washing: leaves and dirt are removed and the olives are washed.\n4. Crushing: the whole olives, including the stones, are ground into a paste.\n5. Malaxation: the paste is mixed slowly for 30 to 40 minutes at below 27°C.\n6. Separation: a centrifuge separates the oil from the water and solids. The solid waste (pomace) is used as fuel or fertiliser.\n7. Storage and bottling: the oil is stored in stainless-steel tanks, filtered if required, and bottled.",
  }),
  task1(3, "The line graph below (data shown in the table) shows the average one-way commuting time, in minutes, in four cities between 2000 and 2025.", T1_CHART, {
    table: [
      ["Year", "City A", "City B", "City C", "City D"],
      ["2000", "25", "40", "30", "55"],
      ["2005", "28", "42", "32", "52"],
      ["2010", "32", "45", "31", "48"],
      ["2015", "38", "44", "30", "45"],
      ["2020", "42", "38", "29", "47"],
      ["2025", "45", "35", "30", "50"],
    ],
  }),
];

const writingTask2 = [
  task2(
    1,
    "Some people think that children should start learning a foreign language at primary school rather than at secondary school. Do you agree or disagree?",
    "pendapat setuju/tidak setuju dinyatakan jelas di pendahuluan dan dipertahankan sampai kesimpulan.",
    "Nowadays, learning a foreign language is seen as an essential skill. Some people believe that children should begin learning a second language at primary school instead of waiting until secondary school. I completely agree with this view for two main reasons.\nFirstly, young children learn languages more easily than teenagers or adults. At the age of six or seven, children are curious and not afraid of making mistakes, so they are happy to repeat new words and copy new sounds. As a result, they often develop better pronunciation than people who start later. For example, many children in my country who started English lessons early can speak with a natural accent, while their parents find this very difficult.\nSecondly, starting early gives students more time to reach a high level. Learning a language takes many years, and if lessons begin at primary school, students can build a strong foundation of basic vocabulary and grammar. When they reach secondary school, they can then focus on more difficult skills, such as writing essays or reading longer texts. This would prepare them better for university and for jobs that require international communication.\nSome people argue that young children should focus on their first language and on subjects like mathematics. However, I believe that a few short and enjoyable lessons each week, using songs and games, would not harm their other studies. In fact, many experts say that learning a second language can even help children understand their own language better.\nIn conclusion, I strongly believe that foreign language learning should start at primary school, because young children learn quickly and an early start helps them to achieve a higher level in the future.",
  ),
  task2(1, "Many people now prefer to shop online rather than in shops. What are the advantages and disadvantages of this?", "membahas keuntungan DAN kerugian secara seimbang, masing-masing dengan contoh."),
  task2(1, "Some people prefer to live in a big city, while others prefer to live in a small town. Discuss both views and give your own opinion.", "kedua pandangan dibahas dan pendapat pribadi dinyatakan jelas."),
  task2(
    2,
    "Some people believe that university education should be free for all students. Others think that students should pay for their own studies. Discuss both views and give your own opinion.",
    "kedua pandangan dibahas secara adil dan pendapat pribadi jelas serta didukung alasan.",
    "Whether university education should be funded by the state or by students themselves is a question that divides opinion in many countries. While there are reasonable arguments on both sides, I believe that tuition should be free, or at least heavily subsidised, for all students.\nThose who believe that students should pay make two main points. Firstly, graduates usually earn considerably more than non-graduates over their lifetimes, so it seems fair that they, rather than taxpayers who may never have attended university, should cover the cost. Secondly, when education is free, universities may become overcrowded and underfunded, which can lower the quality of teaching. Fees, it is argued, encourage students to choose their courses carefully and to take their studies seriously.\nOn the other hand, supporters of free education argue that it is the only way to guarantee equal opportunity. High fees discourage talented young people from low-income families, who are often unwilling to take on large debts. As a result, access to the professions can come to depend on family wealth rather than ability. Moreover, society as a whole benefits from a highly educated population through higher productivity, better public health and greater innovation, so it is reasonable for society to share the cost.\nIn my view, the second argument is more convincing. The concern about fairness to taxpayers can be addressed through progressive taxation, since graduates who earn more will also pay more tax. Meanwhile, losing talented students because of cost is a loss that no country can afford.\nIn conclusion, although charging fees may appear fairer and could protect the quality of universities, I believe free higher education is the better option because it widens access and benefits society in the long term.",
  ),
  task2(2, "In many countries, fewer young people are choosing to become teachers. What are the causes of this problem, and what measures could be taken to solve it?", "menjawab kedua bagian: penyebab dan solusi, dan setiap solusi terkait dengan penyebabnya."),
  task2(2, "International tourism brings economic benefits to many countries, but it can also damage local cultures and the environment. Do the advantages outweigh the disadvantages?", "menyatakan dengan jelas apakah keuntungan lebih besar dari kerugian, bukan hanya mendaftar keduanya."),
  task2(
    3,
    "It is sometimes argued that algorithms which recommend news and entertainment online are narrowing people's perspectives. To what extent do you agree or disagree?",
    "posisi yang bernuansa (mis. sebagian setuju) dinyatakan jelas dan dipertahankan secara konsisten.",
    "Recommendation algorithms now determine much of what people read, watch and listen to, and it is frequently claimed that by feeding users more of what they already like, these systems confine them to ever narrower perspectives. While I accept that this danger is real, I believe the claim is somewhat overstated, and that the extent of the narrowing depends largely on how platforms are designed and how individuals use them.\nThere is certainly some truth in the argument. Algorithms are typically optimised for engagement, and content that confirms existing beliefs or provokes strong emotions tends to hold attention most effectively. A user who clicks on a handful of videos expressing one political view may soon find that opposing views have all but disappeared from their feed. Over time, this can create the impression that one's own opinions are universally shared, which in turn makes compromise and constructive debate more difficult.\nHowever, the picture is more complicated than this account suggests. Before algorithmic curation, most people also consumed a limited range of sources, typically a single newspaper and a handful of television channels that reflected their own outlook. Online platforms, by contrast, expose users to an enormous variety of material, and algorithms occasionally introduce unfamiliar content precisely in order to sustain interest. Furthermore, users are not passive recipients: those with genuine curiosity can, and frequently do, seek out dissenting views.\nThe more reasonable conclusion, in my view, is that algorithms amplify existing tendencies rather than create them. For this reason, the most effective responses are likely to be greater transparency about how recommendations are generated, together with education that encourages people to diversify their sources of information deliberately.\nIn conclusion, while recommendation systems can reinforce narrow perspectives, I only partly agree that they are the cause, since human habits and platform design play an equally decisive role.",
  ),
  task2(3, "In some countries, an increasing number of people are choosing to live alone. What are the reasons for this, and is it a positive or negative development?", "menjelaskan alasan yang mendalam dan memberi penilaian positif/negatif yang jelas, bukan hanya deskripsi."),
  task2(
    3,
    "Many museums hold objects that were taken from other countries during periods of colonial rule. Some people argue that these objects should be returned to their countries of origin, while others believe they should remain where they are accessible to more visitors. Discuss both views and give your own opinion.",
    "kedua pandangan dibahas secara mendalam dan pendapat pribadi dinyatakan dengan alasan yang meyakinkan.",
  ),
];

// ================= SPEAKING =================

const speakingPart1 = [
  speak1(1, "Let's talk about where you live. Do you live in a house or an apartment?", "I live in an apartment on the fifth floor of a building near the city centre. It's quite small, but it's really convenient, because I can walk to the station and there are lots of shops nearby."),
  speak1(1, "What do you usually eat for breakfast?"),
  speak1(1, "Do you like your hometown? Why or why not?"),
  speak1(2, "How do you usually spend your weekends? Has this changed in recent years?", "These days I usually spend Saturday mornings catching up on housework, and then I meet friends in the afternoon, often for coffee or a film. A few years ago I used to go out much more, but since I started working, I value having a quieter weekend to recharge."),
  speak1(2, "Do you prefer reading paper books or e-books? Why?"),
  speak1(2, "How often do you use public transport? What do you think of it?"),
  speak1(3, "Do you think handwriting will still be important in the future?", "Honestly, I think it'll become less important for everyday tasks, since most of us type far more than we write. That said, I doubt it'll disappear entirely. Writing notes by hand seems to help people remember things, and a handwritten card still feels much more personal than a message."),
  speak1(3, "Is there a skill you would like to learn that people don't usually learn at school?"),
  speak1(3, "Do you prefer to plan your free time carefully or to be spontaneous?"),
];

const speakingPart2 = [
  speak2(
    1,
    "Describe a person in your family who you admire. You should say: who this person is, what they are like, what they do, and explain why you admire them.",
    "I'd like to talk about my grandmother, who I admire more than anyone else in my family. She lives in a small town about two hours from my city, and I visit her during the school holidays. She's seventy-five now, but she's still very active. Every morning she gets up early, works in her garden and cooks for the whole family. When she was young, she didn't have the chance to finish school, because she had to help her parents on their farm. Even so, she taught herself to read and write, and later she opened a small shop, which she ran for more than thirty years. What I admire most is her patience and her positive attitude. Whenever I have a problem, she listens carefully and gives me practical advice. She never complains, even when life is difficult. I think she has taught me that hard work and kindness matter more than anything else, and I hope I can be like her when I'm older.",
  ),
  speak2(1, "Describe your favourite food. You should say: what it is, how it is made, when you usually eat it, and explain why you like it."),
  speak2(1, "Describe a gift you gave to someone. You should say: what the gift was, who you gave it to, why you chose it, and explain how the person felt about it."),
  speak2(
    2,
    "Describe a time when you helped someone. You should say: who you helped, what the situation was, how you helped them, and explain how you felt afterwards.",
    "I'm going to talk about a time I helped an elderly neighbour of mine, Mr Budi, who lives alone in the house next to ours. About two years ago, he fell and broke his wrist, so for around six weeks he couldn't cook, carry shopping or even open jars. His children live in another city, and they were really worried about him. So every afternoon after work, I'd pop round to check on him. I did his grocery shopping twice a week, helped him sort out his medicine, and sometimes my mother and I brought him dinner. What I didn't expect was how much I'd enjoy his company. He used to be a sailor, so he had amazing stories about travelling around Asia, and we often ended up chatting for an hour. When his wrist healed, he gave me an old map from one of his voyages as a thank-you, which I still have on my wall. I felt genuinely proud, not because I'd done anything heroic, but because a small amount of time had made a big difference to someone. It also made me realise that a lot of older people are quite isolated, even in busy neighbourhoods.",
  ),
  speak2(2, "Describe a website or app that you use often. You should say: what it is, how you found out about it, what you use it for, and explain why you find it useful."),
  speak2(2, "Describe a skill you learned outside school. You should say: what the skill is, who taught you or how you learned it, how long it took, and explain how this skill has helped you."),
  speak2(
    3,
    "Describe a time when you changed your opinion about something important. You should say: what the opinion was, what made you change it, how long it took, and explain how this change has affected you.",
    "I'd like to describe how my view of failure changed during my first year at university. Growing up, I was the kind of student who saw any mistake as a disaster. I'd been near the top of my class throughout school, so I'd built my whole identity around getting things right. Then, in my first semester, I failed a statistics exam quite badly, and at first I was convinced it meant I'd chosen the wrong degree. What changed my mind was a conversation with my lecturer. Rather than reassuring me, she showed me her own exam results from university, which included a couple of fails, and explained that the students who eventually did well weren't the ones who never struggled, but the ones who analysed what had gone wrong. It took me most of that year to really absorb this, because old habits die hard. But gradually I started treating mistakes as information rather than as a verdict on my ability. The impact has been huge. I'm far more willing to take on challenges I might not succeed at, like applying for a competitive internship last year, which I'd never have dared to do before. Ironically, being less afraid of failing has made me more successful.",
  ),
  speak2(3, "Describe a decision you made that other people disagreed with. You should say: what the decision was, who disagreed with you, why they disagreed, and explain whether you think it was the right decision."),
  speak2(3, "Describe a rule or law that you think should be introduced or changed in your country. You should say: what the rule or law is, why it is needed, how it would affect people, and explain whether you think most people would support it."),
];

const speakingPart3 = [
  speak3(1, "Why do people like to eat in restaurants?", "I think there are a few reasons. First, it's a chance to relax, because you don't have to cook or wash up. It's also a social activity: people often eat out to celebrate birthdays or to catch up with friends. And of course, restaurants let you try dishes that are difficult to make at home, like food from other countries."),
  speak3(1, "What are the benefits of having a hobby?"),
  speak3(1, "Do you think children should help with housework? Why?"),
  speak3(2, "How has the way people shop changed in your country in recent years?", "The biggest change is definitely the shift to online shopping. Ten years ago most people went to markets or malls, but now many people, especially in cities, order almost everything through apps, even groceries. That's partly because delivery has become very cheap and fast. On the other hand, I think traditional markets are still important for fresh food, because people like to see and choose it themselves. So the change is real, but it hasn't completely replaced the old way of shopping."),
  speak3(2, "Should employers allow their staff to work from home? Why or why not?"),
  speak3(2, "Why do some people find it difficult to change their opinions?"),
  speak3(3, "To what extent should governments try to influence what people eat?", "I'd say governments have a legitimate role, but it should be limited to making healthy choices easier rather than banning things outright. For example, taxes on sugary drinks have reduced consumption in several countries without taking away anyone's freedom to buy them. Clear labelling and healthy school meals are also fairly uncontroversial. Where I'd draw the line is at measures that feel paternalistic, like restricting what adults can order in restaurants, because that tends to provoke a backlash. So, in short, governments should shape the environment, but leave the final decision to individuals."),
  speak3(3, "Is it possible for economic growth to be environmentally sustainable?"),
  speak3(3, "Do you think the role of experts in society is changing? Why?"),
];

// ================= TAMBAHAN: minimal 15 soal per tugas objektif =================

// ----- Listening: Form completion -----

const formSwim =
  "Woman: Hello, Lakeside Pool. How can I help? Man: Hi. I'd like to book swimming lessons for my daughter. Woman: Of course. What's her first name? Man: Chloe. That's C, H, L, O, E. Woman: Thank you. And how old is she? Man: She's seven. Woman: For her age group, lessons are on Wednesday afternoons or Saturday mornings. Man: Wednesday is difficult for us, so Saturday, please. Woman: Lovely. The course is six lessons, and it costs forty-two pounds in total. Man: That's fine.";

const formRemoval =
  "Man: Good morning, Swift Removals. Woman: Hi. I'm moving house at the end of the month and I'd like to book a van and a team. Man: Certainly. What's the address you're moving from? Woman: Forty-seven Brackley Crescent. Brackley is B, R, A, C, K, L, E, Y. Man: Thanks. And the date? Woman: I'd pencilled in the twenty-eighth, but the people in my new flat can't move out until the thirtieth, so it'll have to be the thirtieth. Man: The thirtieth, then. Do you need any packing materials? Woman: We've collected plenty of boxes from the supermarket, thanks. What we're short of is bubble wrap, mainly for a couple of large mirrors. Man: No problem. Now, our standard insurance covers your belongings up to five thousand pounds. Woman: Is that enough? My piano alone is worth more than that. Man: Then I'd recommend our extended cover, which goes up to twelve thousand. Woman: Yes, let's do that.";

const formCompletion2 = [
  ...fills("Listening: Form completion", 1, { audio: formSwim }, FORM, [
    ["Child's first name: ___", "Chloe", undefined, "Nama dieja huruf per huruf: C-H-L-O-E. Ejaan yang salah dihitung salah."],
    ["Age: ___", "7", ["seven"], "She's seven. Angka boleh ditulis sebagai digit."],
    ["Day of lessons: ___", "Saturday", ["Saturdays"], "Rabu memang ditawarkan, tetapi sang ayah berkata Rabu sulit, jadi ia memilih Sabtu."],
    ["Total cost: £___", "42", ["forty-two", "forty two", "£42"], "Forty-two pounds in total. Angka 6 adalah jumlah pelajaran, bukan harga."],
  ]),
  ...fills("Listening: Form completion", 3, { audio: formRemoval }, FORM, [
    ["Address: 47 ___ Crescent", "Brackley", undefined, "Nama jalan dieja B-R-A-C-K-L-E-Y; tulis persis seperti ejaan itu."],
    ["Moving date: the ___", "30th", ["30", "thirtieth"], "Tanggal 28 hanya rencana awal (pengecoh). Penghuni rumah barunya baru keluar tanggal 30, jadi tanggal pindahnya the thirtieth."],
    ["Packing material needed: ___ wrap", "bubble", undefined, "Kardus sudah cukup banyak (pengecoh); yang kurang adalah bubble wrap untuk cermin."],
    ["Insurance cover: up to £___", "12,000", ["12000", "twelve thousand", "£12,000", "£12000"], "Asuransi standar hanya sampai 5.000 pound, tidak cukup untuk pianonya, jadi ia memilih extended cover sampai 12.000."],
  ]),
];

// ----- Listening: Note completion -----

const notesHostel =
  "Welcome to Seaview Youth Hostel. I'll just go through a few things. Breakfast is served in the dining room from seven until nine. Towels aren't included in the price, but you can rent one at reception. Please keep any valuables in the lockers on the ground floor. You'll need a padlock, so bring your own or buy one from us. The kitchen is open until eleven at night, and please wash up after you've finished. Oh, and the wifi password is on the board beside the stairs.";

const notesIce =
  "In today's lecture I'll explain how ice cores are used to reconstruct past climates. When snow falls on an ice sheet and is gradually buried, it's compressed into ice, trapping tiny bubbles of air. These bubbles are effectively samples of the ancient atmosphere, so by analysing them, scientists can measure how much carbon dioxide was present many thousands of years ago. Temperature, however, can't be read directly. Instead, researchers rely on the ratio of different forms of oxygen in the ice itself, which varies with the temperature at the time the snow fell. Layers of volcanic ash are also extremely useful, not for climate as such, but for dating, since major eruptions can be matched to known events. One limitation that's often overlooked is that near the bottom of a sheet, the ice flows and folds under its own weight, which can scramble the sequence of layers, so the oldest sections have to be interpreted with great caution.";

const noteCompletion2 = [
  ...fills("Listening: Note completion", 1, { audio: notesHostel }, NOTES, [
    ["Breakfast: in the ___ room, 7 to 9", "dining", undefined, "Breakfast is served in the dining room from seven until nine."],
    ["Towels: can be rented at ___", "reception", undefined, "Handuk tidak termasuk harga, tetapi bisa disewa di resepsionis (reception)."],
    ["Lockers: bring your own ___ or buy one", "padlock", undefined, "You'll need a padlock, so bring your own or buy one from us."],
    ["Wifi password: on the board beside the ___", "stairs", undefined, "The board beside the stairs. Ground floor adalah letak loker, bukan papan."],
  ]),
  ...fills("Listening: Note completion", 3, { audio: notesIce }, NOTES, [
    ["Air bubbles: samples of the ancient ___", "atmosphere", undefined, "These bubbles are effectively samples of the ancient atmosphere."],
    ["Temperature: estimated from the ___ of different forms of oxygen", "ratio", undefined, "Suhu tidak bisa dibaca langsung; peneliti memakai rasio (ratio) berbagai bentuk oksigen di dalam es."],
    ["Volcanic ash: useful mainly for ___", "dating", undefined, "Abu vulkanik berguna bukan untuk iklim, melainkan untuk penanggalan (dating), karena letusan besar bisa dicocokkan dengan peristiwa yang sudah diketahui."],
    ["Problem: near the bottom, the ice ___ and folds, mixing up the layers", "flows", undefined, "The ice flows and folds under its own weight. Kata folds sudah tertulis di catatan, jadi jawabannya flows."],
  ]),
];

// ----- Listening: Multiple choice -----

const mcGift =
  "Man: What shall we get Anna for her birthday? Woman: She loves cooking. How about a recipe book? Man: She's already got loads of those. What about a plant for her new flat? Woman: She travels so much for work that it would probably die. Why don't we get her a place on a cooking class instead? Man: Great idea. Woman: There's one on Thursday evening and one on Sunday morning. Man: She often works late on Thursdays, so let's book Sunday.";

const mcPhotos =
  "Most of us assume that taking photographs in a museum helps us to remember what we saw. A series of experiments suggests the opposite. Participants who photographed objects later recalled fewer details about them than participants who simply looked at them. The usual explanation is that people unconsciously hand the job of remembering over to the camera. What's interesting, though, is that when participants were asked to zoom in on one particular part of an object, their memory wasn't impaired, either for that part or for the rest of the object. So it seems that the camera itself isn't the problem. The problem is the lack of attention that so often goes with using it. I'd add one note of caution. These were laboratory studies with fairly small groups, so we shouldn't assume the effect is equally strong in every real gallery.";

const listeningMc2 = [
  ...choose("Listening: Multiple choice", 1, { audio: mcGift }, [
    ["What will they give Anna?", ["a place on a cooking class", "a recipe book", "a plant for her flat"], "Buku resep ditolak karena Anna sudah punya banyak; tanaman ditolak karena Anna sering bepergian sehingga tanamannya bisa mati."],
    ["When is the class they choose?", ["on Sunday morning", "on Thursday evening", "on Saturday afternoon"], "Kamis malam ditolak karena Anna sering lembur hari Kamis; Sabtu tidak disebut sama sekali."],
  ]),
  ...choose("Listening: Multiple choice", 3, { audio: mcPhotos }, [
    [
      "What does the zoom experiment suggest?",
      ["Paying close attention can prevent the loss of memory.", "Zooming in helps people remember only the part they photograph.", "Any use of a camera reduces memory."],
      "Saat diminta zoom, daya ingat tidak menurun, baik untuk bagian itu maupun bagian lainnya, jadi masalahnya kurang perhatian. «Only the part» salah karena bagian lain juga tetap diingat; «any use of a camera» salah karena pembicara berkata kamera itu sendiri bukan masalahnya.",
    ],
    [
      "What caution does the speaker give?",
      ["The results may not apply equally to real museums.", "The studies involved too many different objects.", "Museums should stop allowing photography."],
      "Laboratory studies with fairly small groups: hasilnya belum tentu sama kuat di galeri sungguhan. Jumlah benda tidak pernah dikritik, dan pembicara tidak menyarankan larangan memotret.",
    ],
  ]),
];

// ----- Listening: Matching -----

const matchStore =
  "Welcome to Bramley's department store. Here's a quick guide to help you find your way around. Shoes and bags are on the ground floor, near the main entrance. Kitchen equipment is down in the basement. Children's clothes are on the second floor, next to the toys. Sports clothes used to be on the first floor, but they've moved up to the third floor. And our café is right at the top, on the fourth floor, with lovely views over the city.";
const floorOpts = ["basement", "ground floor", "first floor", "second floor", "third floor", "fourth floor"];

const matchStay =
  "Woman: Have you looked at the options for the field trip accommodation? Man: Yes. The campsite is the cheapest, but it's a long way from the coast, so we'd need a minibus every day. Woman: And the youth hostel? Man: It's in a perfect spot, right by the harbour, but it's fully booked for our dates. Woman: Shame. What about the guesthouse? Man: It's lovely, and they'd cook breakfast for us, but for twenty students it would cost about twice our budget. Woman: And the university field centre? Man: That's the one I'd choose. The rooms are basic, but meals are included, and there's a lab where we could analyse our samples in the evenings.";
const stayOpts = ["It has useful facilities.", "It is too noisy.", "It is too far from the coast.", "It does not provide meals.", "It is too expensive.", "It has no space available."];

const matchTraffic =
  "In this part of the lecture I'll compare how four cities have tried to deal with traffic congestion. Stockbridge introduced a congestion charge. Traffic fell immediately, but the effect has weakened year by year as drivers have grown used to paying. Halford built a ring road to divert through traffic away from the centre. The centre did become quieter, but the queues simply reappeared in the suburbs along the new road. Kingsmere invested heavily in trams. Car use there has barely changed, but the trams are full, largely with people who previously didn't travel into the centre at all. Finally, Ashworth closed several central streets to cars altogether. Shopkeepers predicted that trade would collapse, yet the number of shoppers actually rose.";
const trafficOpts = [
  "Fears about its economic impact proved wrong.",
  "It was abandoned after protests.",
  "The initial benefit has faded over time.",
  "It reduced pollution but not congestion.",
  "It mainly attracted new journeys rather than replacing car trips.",
  "The problem was moved to another area.",
];

const matching2 = [
  pick("Listening: Matching", 1, { audio: matchStore }, "Where can shoppers find kitchen equipment?", floorOpts, 0, "Kitchen equipment is down in the basement."),
  pick("Listening: Matching", 1, { audio: matchStore }, "Where can shoppers find sports clothes?", floorOpts, 4, "Dulu di lantai satu (pengecoh), sekarang sudah pindah ke lantai tiga (third floor)."),
  pick("Listening: Matching", 1, { audio: matchStore }, "Where is the café?", floorOpts, 5, "Right at the top, on the fourth floor."),
  pick("Listening: Matching", 2, { audio: matchStay }, "What does the man say about the campsite?", stayOpts, 2, "Paling murah, tetapi a long way from the coast, jadi perlu minibus setiap hari."),
  pick("Listening: Matching", 2, { audio: matchStay }, "What does the man say about the youth hostel?", stayOpts, 5, "Letaknya sempurna, tetapi fully booked: tidak ada tempat."),
  pick("Listening: Matching", 2, { audio: matchStay }, "What does the man say about the guesthouse?", stayOpts, 4, "Mereka akan memasak sarapan, jadi «does not provide meals» salah; masalahnya biayanya dua kali anggaran."),
  pick("Listening: Matching", 2, { audio: matchStay }, "What does the man say about the field centre?", stayOpts, 0, "Ada lab untuk menganalisis sampel: fasilitas yang berguna. Makan malah sudah termasuk, jadi «does not provide meals» salah."),
  pick("Listening: Matching", 3, { audio: matchTraffic }, "Which comment does the speaker make about Stockbridge?", trafficOpts, 2, "Lalu lintas langsung turun, tetapi efeknya melemah tiap tahun: manfaat awal memudar."),
  pick("Listening: Matching", 3, { audio: matchTraffic }, "Which comment does the speaker make about Halford?", trafficOpts, 5, "Pusat kota lebih sepi, tetapi antrean muncul lagi di pinggiran kota: masalahnya hanya pindah tempat."),
  pick("Listening: Matching", 3, { audio: matchTraffic }, "Which comment does the speaker make about Kingsmere?", trafficOpts, 4, "Pemakaian mobil hampir tidak berubah; trem diisi orang yang sebelumnya tidak bepergian ke pusat kota. Polusi tidak pernah disebut."),
  pick("Listening: Matching", 3, { audio: matchTraffic }, "Which comment does the speaker make about Ashworth?", trafficOpts, 0, "Pemilik toko meramalkan perdagangan runtuh, tetapi jumlah pembeli justru naik."),
];

// ----- Listening: Map/plan labelling -----

const planSchool =
  "Plan of Oakfield Primary School (you enter through the gate on the south side; the playground is in the middle)\nA: just inside the gate, on the left\nB: just inside the gate, on the right\nC: on the west side of the playground\nD: on the east side of the playground\nE: at the back (north side) of the playground, on the left\nF: at the back (north side) of the playground, on the right";
const mapSchool =
  "Welcome to Oakfield Primary School. As you come in through the gate, the school office is just on your left, and the building on your right is the music room. The big building on the west side of the playground is the hall, where the children have lunch. The classrooms are on the east side. And if you walk straight across the playground, you'll find the library at the back, on the right-hand side.";

const planMuseum =
  "Ground floor of the Harbour Museum (you enter from the street on the south side into the entrance hall; a corridor runs east from the hall)\nA: in the entrance hall, on the wall facing the main door\nB: first room on the north side of the corridor\nC: first room on the south side of the corridor\nD: second room on the north side of the corridor\nE: second room on the south side of the corridor\nF: at the far (east) end of the corridor";
const mapMuseum =
  "Woman: Excuse me, where's the cloakroom? Man: It's right here in the entrance hall, on the wall opposite the main door. Woman: Thanks. And the shipwreck exhibition? Man: Go along the corridor. The first room on your left, on the north side, is the maps gallery. The shipwreck exhibition used to be next to it, but it's been moved to the very end of the corridor because it needed more space. Woman: So what's in the second room on the left now? Man: That's the children's activity room. And the gift shop is the first room on the south side, opposite the maps gallery.";

const planCastle =
  "Plan of Castle Hill (the car park is at the southern foot of the hill; the castle ruins are on the summit)\nA: halfway up the western path\nB: halfway up the eastern path\nC: inside the castle ruins on the summit\nD: on the summit, just north of the ruins\nE: at the foot of the hill on the north side\nF: beside the car park";
const mapCastle =
  "From the car park, two paths lead up the hill. The western path is steeper, and halfway up it there's a viewpoint with the best views of the river. The café used to be beside the car park, but it has moved to the summit, just outside the northern edge of the ruins, so you can have a drink after the climb. The eastern path is gentler, and about halfway along it you'll find the picnic area. Please note that there are no facilities inside the ruins themselves. And if you carry on down the far side of the hill, you'll find the old well at the bottom, on the north side.";

const mapLabelling2 = [
  pick("Listening: Map/plan labelling", 1, { audio: mapSchool, passage: planSchool }, "Which letter marks the school office?", AF, 0, "Just on your left saat masuk gerbang: A. Gedung di kanan (B) adalah ruang musik."),
  pick("Listening: Map/plan labelling", 1, { audio: mapSchool, passage: planSchool }, "Which letter marks the hall?", AF, 2, "On the west side of the playground: C. Sisi timur (D) adalah ruang kelas."),
  pick("Listening: Map/plan labelling", 1, { audio: mapSchool, passage: planSchool }, "Which letter marks the library?", AF, 5, "Di seberang taman bermain, at the back, on the right-hand side: F."),
  pick("Listening: Map/plan labelling", 2, { audio: mapMuseum, passage: planMuseum }, "Which letter marks the shipwreck exhibition?", AF, 5, "Dulu di sebelah maps gallery (pengecoh), sekarang di ujung koridor: F."),
  pick("Listening: Map/plan labelling", 2, { audio: mapMuseum, passage: planMuseum }, "Which letter marks the children's activity room?", AF, 3, "Ruang kedua di kiri (sisi utara) koridor: D."),
  pick("Listening: Map/plan labelling", 2, { audio: mapMuseum, passage: planMuseum }, "Which letter marks the gift shop?", AF, 2, "Ruang pertama di sisi selatan, berseberangan dengan maps gallery (B): C."),
  pick("Listening: Map/plan labelling", 3, { audio: mapCastle, passage: planCastle }, "Which letter marks the café?", AF, 3, "Dulu di samping tempat parkir (F, pengecoh), sekarang di puncak, tepat di luar sisi utara reruntuhan: D."),
  pick("Listening: Map/plan labelling", 3, { audio: mapCastle, passage: planCastle }, "Which letter marks the picnic area?", AF, 1, "Halfway along the eastern path: B. Jalur barat (A) adalah viewpoint."),
  pick("Listening: Map/plan labelling", 3, { audio: mapCastle, passage: planCastle }, "Which letter marks the old well?", AF, 4, "Turun di sisi seberang bukit, di kaki bukit sebelah utara: E."),
];

// ----- Listening: Sentence completion -----

const sentTrip =
  "Here's some information about tomorrow's trip to the science museum. The coach will leave at half past eight from the front of the school, so please don't be late. Bring a packed lunch, because the museum café is closed for repairs. You should wear your school uniform, not your own clothes. We'll be back at school by four o'clock.";

const sentLighthouse =
  "The lighthouse you're standing in front of was completed in 1842, after a series of shipwrecks on the rocks below. The first lamp burned whale oil. This was later replaced by paraffin, and the light was finally converted to electricity in the 1950s. For more than a century, keepers lived here with their families, and their children travelled to school on the mainland by boat. Today the light is fully automatic and is monitored from a control centre, so nobody lives here any more. The keepers' cottages have been turned into a small museum.";

const sentOffice =
  "Open-plan offices were promoted as a way to encourage collaboration, on the assumption that removing walls would lead colleagues to talk to each other more. One frequently cited study tracked employees at two companies before and after a move to open-plan space, using wearable sensors to record their interactions. Face-to-face interaction actually fell sharply, while the volume of email and messaging rose. The researchers' interpretation was that, deprived of physical privacy, workers created a kind of virtual privacy instead, wearing headphones and avoiding eye contact. It would be a mistake, however, to conclude that walls are always better. What seems to matter most is choice. Employees who can move between quiet rooms and shared areas report higher satisfaction than those confined to either.";

const listeningSentences2 = [
  ...fills("Listening: Sentence completion", 1, { audio: sentTrip }, SENT, [
    ["The coach leaves from the ___ of the school.", "front", undefined, "From the front of the school."],
    ["Students need to bring a packed ___.", "lunch", undefined, "Kafe museum tutup untuk perbaikan, jadi siswa membawa bekal (packed lunch)."],
    ["Students must wear their school ___.", "uniform", undefined, "Wear your school uniform, not your own clothes."],
    ["The group will be back at school by ___.", "four o'clock", ["4 o'clock", "4:00", "4.00", "4", "four", "4 pm", "4pm", "4.00 pm", "16:00", "4 p.m.", "4:00 pm", "4:00pm", "4.00pm", "four pm", "16.00"], "We'll be back by four o'clock. Setengah sembilan adalah jam berangkat, bukan jam kembali."],
  ]),
  ...fills("Listening: Sentence completion", 2, { audio: sentLighthouse }, SENT, [
    ["The lighthouse was built after several ___ on the rocks.", "shipwrecks", undefined, "After a series of shipwrecks on the rocks below."],
    ["The first lamp burned ___ oil.", "whale", undefined, "The first lamp burned whale oil. Paraffin adalah bahan bakar penggantinya."],
    ["The keepers' children went to school by ___.", "boat", undefined, "Their children travelled to school on the mainland by boat."],
    ["The keepers' cottages are now a ___.", "museum", ["small museum"], "The cottages have been turned into a small museum."],
  ]),
  ...fills("Listening: Sentence completion", 3, { audio: sentOffice }, SENT, [
    ["Interactions were recorded with ___ sensors.", "wearable", undefined, "Using wearable sensors to record their interactions."],
    ["After the move, the amount of email and ___ increased.", "messaging", undefined, "The volume of email and messaging rose, sementara interaksi tatap muka turun."],
    ["Workers responded by creating virtual ___.", "privacy", undefined, "Kehilangan privasi fisik, pekerja menciptakan virtual privacy (memakai headphone, menghindari kontak mata)."],
    ["According to the speaker, the most important factor for satisfaction is ___.", "choice", undefined, "What seems to matter most is choice. Pembicara justru menolak kesimpulan bahwa dinding selalu lebih baik."],
  ]),
];

// ----- Reading: True / False / Not Given -----

const honey =
  "Honey\nHoney is made by bees from the nectar of flowers. A single bee makes only a very small amount of honey in its whole life. Honey does not go bad if it is kept in a closed jar, because it contains very little water and bacteria cannot grow in it. Its colour and taste depend on the flowers that the bees visit. For example, honey from orange flowers is light and sweet, while honey from some forest trees is dark and strong.";

const palimpsest =
  "Reading the erased\nParchment was costly in medieval Europe, and scribes frequently scraped or washed the ink from older manuscripts so that the sheets could be reused. The resulting documents, known as palimpsests, preserve beneath their visible text faint traces of the earlier writing. For centuries these traces were largely illegible. Nineteenth-century scholars sometimes applied chemical reagents to make the lower text reappear, but the treatment often stained the parchment permanently and, in some cases, destroyed the very writing it was meant to reveal.\nModern multispectral imaging avoids this damage entirely. The manuscript is photographed under a sequence of narrow bands of light, from ultraviolet to infrared, and because the residues of the original ink respond differently from the later ink, software can separate the two layers. The technique has recovered works that were otherwise unknown. It is not, however, universally successful: where the scraping was especially thorough, little or nothing of the lower text survives to be imaged.";

const trueFalse2 = [
  ...tfng(1, honey, [
    ["Honey quickly goes bad, even in a closed jar.", "F", "Teks berkata honey does not go bad if it is kept in a closed jar. Teks membahas hal ini dan menyatakan kebalikannya, jadi FALSE, bukan NOT GIVEN."],
    ["Dark honey is healthier than light honey.", "NG", "Teks hanya membandingkan warna dan rasa (light and sweet, dark and strong). Kesehatan tidak disebut sama sekali, jadi teks tidak membenarkan maupun membantah: NOT GIVEN."],
    ["The flowers that bees visit affect the taste of honey.", "T", "Its colour and taste depend on the flowers that the bees visit."],
  ]),
  ...tfng(3, palimpsest, [
    [
      "Nineteenth-century chemical treatments revealed hidden writing without permanently affecting the parchment.",
      "F",
      "Teks berkata perlakuan kimia itu often stained the parchment permanently. Pernyataan ini bertentangan langsung dengan teks, jadi FALSE.",
    ],
    [
      "Medieval scribes usually reused parchment on the orders of church authorities.",
      "NG",
      "Teks hanya menyebut perkamen mahal dan juru tulis sering memakainya ulang. Siapa yang menyuruh tidak dibahas sama sekali; tidak ada kalimat yang membantahnya, jadi NOT GIVEN, bukan FALSE.",
    ],
    ["The original ink and the later ink react to light in different ways.", "T", "The residues of the original ink respond differently from the later ink. Respond differently = react in different ways."],
    [
      "Multispectral imaging can recover the lower text even where the parchment was scraped very thoroughly.",
      "F",
      "Where the scraping was especially thorough, little or nothing survives to be imaged. Teks menyatakan kebalikannya, jadi FALSE.",
    ],
  ]),
];

// ----- Reading: Yes / No / Not Given -----

const walking =
  "Walk to work\nIn my view, more people should walk to work if they live close enough. Walking is free, and it is good for both the body and the mind. I used to drive the three kilometres to my office, but now I walk every day, and I feel much less stressed. Some people say that walking takes too long, but for short journeys I believe the difference is small, because drivers often spend a long time looking for a parking space. Of course, walking is not practical for everyone. People who live far from their workplace should take the bus or train instead.";

const freeMuseums =
  "Free museums: a complete answer?\nWhen national museums abolish entrance fees, visitor numbers usually rise, and supporters of free entry often treat this as proof that the policy works. I am less convinced. Much of the increase tends to come from people who were already regular museum-goers and now simply visit more often; the policy does far less to attract groups who rarely visit at all. That does not mean I favour reintroducing fees. A modest charge would raise relatively little money once the cost of collecting it is taken into account, and it would deter precisely the occasional visitors that museums most need. My objection is rather that free entry is too often presented as a complete answer. Reaching new audiences requires sustained work with schools and local communities, and this deserves at least as much funding as the buildings themselves.";

const translation =
  "Machine translation and the case for learning languages\nIt has become fashionable to argue that improvements in machine translation will soon make foreign-language learning redundant. The argument is not absurd: for routine transactions, such as reading a menu or following a set of instructions, current tools are often entirely adequate, and it would be perverse to deny it. Yet the argument rests on a narrow conception of what languages are for. It treats language as a mere conduit for information, when much of what matters in human communication, such as humour, tact and the gradual building of trust, depends on the speaker's own command of the language rather than on an intermediary, however accurate.\nI would go further. The decline in language study that many universities have reported began before the recent advances in translation software, which suggests that technology is being blamed for a retreat whose causes lie elsewhere, not least in the way language courses have been funded and marketed. Whether better tools will accelerate that decline is another question, and one to which I suspect nobody yet knows the answer.";

const yesNo2 = [
  ...ynng(1, walking, [
    ["People who live a short distance from work should walk there.", "Y", "More people should walk to work if they live close enough."],
    ["Everyone should walk to work, however far away they live.", "N", "Penulis berkata berjalan kaki tidak praktis untuk semua orang; yang tinggal jauh sebaiknya naik bus atau kereta."],
    ["Walking to work is more popular now than it was in the past.", "NG", "Penulis hanya menceritakan kebiasaannya sendiri; ia tidak membahas apakah berjalan kaki makin populer secara umum."],
  ]),
  ...ynng(2, freeMuseums, [
    ["The rise in visitor numbers proves that free entry attracts new audiences.", "N", "I am less convinced: kenaikan itu kebanyakan dari pengunjung lama yang datang lebih sering, bukan kelompok baru."],
    ["Work with schools and local communities should receive at least as much funding as museum buildings.", "Y", "This deserves at least as much funding as the buildings themselves."],
    ["Free entry has made museums uncomfortably crowded.", "NG", "Penulis tidak menyebut keramaian sama sekali; ia membahas siapa pengunjungnya, bukan seberapa padat museumnya."],
  ]),
  ...ynng(3, translation, [
    ["Machine translation is good enough for some everyday tasks.", "Y", "For routine transactions current tools are often entirely adequate, dan penulis berkata menyangkalnya would be perverse."],
    ["Recent improvements in translation software are the main reason fewer people study languages.", "N", "Penurunan itu dimulai sebelum kemajuan teknologi tersebut, dan penulis berkata penyebabnya lie elsewhere."],
    [
      "Better translation tools will make the decline in language study happen faster.",
      "NG",
      "Penulis sengaja tidak berpendapat: ia berkata nobody yet knows the answer. Karena ia tidak setuju maupun tidak menolak, jawabannya NOT GIVEN, bukan NO.",
    ],
  ]),
];

// ----- Reading: Matching headings -----

const owls =
  "A\nOwls hunt mainly at night. Their very large eyes collect as much light as possible, so they can see well in the dark.\n\nB\nAn owl cannot move its eyes. Instead, it can turn its head a very long way round, so it can look behind itself without moving its body.\n\nC\nThe edges of an owl's feathers are soft, so it makes almost no sound when it flies. Its prey does not hear it coming.\n\nD\nOwls usually swallow small animals whole. Later, they bring up the bones and fur that they cannot digest in a small ball called a pellet.";
const owlHeads = ["Silent flight", "Seeing in the dark", "Where owls build nests", "Getting rid of what cannot be eaten", "Owls in stories and myths", "Turning to see"];

const openSource =
  "A\nOpen-source software, whose code anyone may inspect, modify and redistribute, now underpins much of the digital infrastructure on which commerce and government depend. Web servers, encryption libraries and programming languages maintained largely by volunteers are embedded in products used by enormous numbers of people.\n\nB\nThat ubiquity conceals a fragility. A component used by thousands of companies may be maintained by one or two individuals working in their spare time, and when a serious flaw is discovered, there may be no one with the time or resources to fix it promptly. Several widely publicised security incidents have been traced to precisely such neglected projects.\n\nC\nWhy, then, do volunteers contribute at all? Surveys of contributors point less to pure altruism than to a mixture of motives: the satisfaction of solving difficult problems, the desire to build a professional reputation, and, increasingly, the fact that employers pay staff to work on projects their businesses rely on.\n\nD\nProposals to put the system on a firmer footing range from foundations that pool corporate donations to government grants for critical projects. Each carries risks. Corporate money may steer development towards the priorities of the largest donors, while public funding raises awkward questions about which projects count as critical and who should decide.";
const openSourceHeads = [
  "Hidden dependence on overstretched maintainers",
  "Why people give their time",
  "The risks of paying for maintenance",
  "How open-source licences differ",
  "Invisible but everywhere",
  "A history of software piracy",
  "Governments as software developers",
];

const headings2 = [
  pick("Reading: Matching headings", 1, { passage: owls }, HEAD("A"), owlHeads, 1, "Mata besar mengumpulkan cahaya sehingga burung hantu bisa melihat dalam gelap."),
  pick("Reading: Matching headings", 1, { passage: owls }, HEAD("B"), owlHeads, 5, "Mata tidak bisa bergerak, jadi burung hantu memutar kepalanya untuk melihat ke belakang. Melihat dalam gelap adalah isi paragraf A."),
  pick("Reading: Matching headings", 1, { passage: owls }, HEAD("C"), owlHeads, 0, "Bulu bertepi lembut membuatnya hampir tanpa suara saat terbang."),
  pick("Reading: Matching headings", 1, { passage: owls }, HEAD("D"), owlHeads, 3, "Tulang dan bulu yang tidak bisa dicerna dimuntahkan dalam bentuk pellet. Sarang tidak dibahas di paragraf mana pun."),
  pick("Reading: Matching headings", 3, { passage: openSource }, HEAD("B"), openSourceHeads, 0, "Komponen yang dipakai ribuan perusahaan dirawat satu atau dua orang di waktu luang: ketergantungan tersembunyi pada perawat yang kewalahan."),
  pick("Reading: Matching headings", 3, { passage: openSource }, HEAD("C"), openSourceHeads, 1, "Paragraf ini menjawab mengapa relawan mau berkontribusi: kepuasan, reputasi, dan dibayar perusahaan."),
  pick(
    "Reading: Matching headings",
    3,
    { passage: openSource },
    HEAD("D"),
    openSourceHeads,
    2,
    "Each carries risks: dana perusahaan bisa mengarahkan pengembangan, dana pemerintah memunculkan pertanyaan siapa yang memutuskan. Pemerintah hanya disebut sebagai pemberi hibah, bukan pengembang perangkat lunak.",
  ),
];

// ----- Reading: Matching information -----

const market =
  "A\nHarwick market began more than three hundred years ago, when farmers from nearby villages came to sell sheep and cheese in the town square.\n\nB\nIn 1890, a roof of glass and iron was built over the square, so that the market could stay open in all weathers.\n\nC\nToday the market opens on Fridays and Saturdays. Shoppers can buy fresh fruit, bread, flowers and clothes from more than sixty stalls.\n\nD\nNext year, the town plans to add an evening food market in the summer, with live music and stalls selling dishes from around the world.";

const heatIsland =
  "A\nCities are often several degrees warmer than the surrounding countryside, a phenomenon known as the urban heat island. Dark surfaces such as asphalt and roofing absorb sunlight during the day and release the heat slowly at night.\n\nB\nOne of the simplest responses is to paint roofs white or cover them with reflective materials. A reflective roof can stay much cooler on a sunny afternoon than a dark one, reducing the need for air conditioning in the rooms below.\n\nC\nTrees offer a different kind of cooling. Besides providing shade, they release water vapour through their leaves, which cools the surrounding air. However, they need space, water and years to grow, and in some dense neighbourhoods there is simply no room to plant them.\n\nD\nReflective surfaces are not without drawbacks. In winter, a white roof can increase heating costs, and at street level, light reflected from pale pavements can make pedestrians feel hotter rather than cooler.\n\nE\nResearchers increasingly argue that no single measure is enough, and that the most effective strategies combine reflective materials, vegetation and changes to building design suited to each city's climate.";

const replication =
  "A\nOver the past two decades, attempts to repeat well-known experiments in psychology have frequently failed to reproduce the original findings. Large collaborative projects, in which many laboratories repeat the same study using an agreed protocol, have found that a substantial proportion of published effects are weaker than reported or disappear altogether.\n\nB\nPart of the explanation lies in the incentives facing researchers. Journals have historically preferred striking, positive results, and careers depend on publication. Under such pressure, it is tempting, often without any conscious dishonesty, to try several analyses and report the one that produces a significant result.\n\nC\nStatistical practice has also come under scrutiny. Many early studies relied on small samples, which not only reduce the chance of detecting a genuine effect but also mean that, when an effect is detected, its size is likely to be exaggerated.\n\nD\nReforms are now widespread. Pre-registration, in which researchers publish their hypotheses and analysis plan before collecting data, makes it harder to adjust analyses after the fact, and some journals now agree to publish studies on the basis of their design, regardless of the results.\n\nE\nNot everyone accepts the language of crisis. Some argue that a failure to replicate may reflect subtle differences between populations or settings rather than a flaw in the original study, and that the episode shows science correcting itself as it should.";

const matchingInfo2 = [
  pick("Reading: Matching information", 1, { passage: market }, INFO("a plan for the future"), P4, 3, "Paragraf D: next year, the town plans to add an evening food market."),
  pick("Reading: Matching information", 1, { passage: market }, INFO("the reason a roof was built"), P4, 1, "Paragraf B: atap dibangun agar pasar tetap buka di segala cuaca."),
  pick("Reading: Matching information", 1, { passage: market }, INFO("the number of stalls at the market today"), P4, 2, "Paragraf C: more than sixty stalls."),
  pick("Reading: Matching information", 2, { passage: heatIsland }, INFO("a lack of space that prevents one solution being used"), P5, 2, "Paragraf C: di lingkungan yang padat tidak ada ruang untuk menanam pohon."),
  pick("Reading: Matching information", 2, { passage: heatIsland }, INFO("a disadvantage for people walking in the street"), P5, 3, "Paragraf D: pantulan cahaya dari trotoar pucat membuat pejalan kaki merasa lebih panas."),
  pick("Reading: Matching information", 2, { passage: heatIsland }, INFO("an explanation of why cities stay warm at night"), P5, 0, "Paragraf A: permukaan gelap menyerap sinar matahari siang hari dan melepaskan panasnya perlahan pada malam hari."),
  pick("Reading: Matching information", 3, { passage: replication }, INFO("a reason why small studies may overstate their findings"), P5, 2, "Paragraf C: sampel kecil membuat ukuran efek yang terdeteksi cenderung dilebih-lebihkan."),
  pick("Reading: Matching information", 3, { passage: replication }, INFO("a way of preventing researchers from changing their analysis after seeing the data"), P5, 3, "Paragraf D: pre-registration membuat analisis sulit diubah setelah data terkumpul. Paragraf B hanya menjelaskan godaannya, bukan cara mencegahnya."),
  pick("Reading: Matching information", 3, { passage: replication }, INFO("the view that a failed replication does not necessarily mean the original study was wrong"), P5, 4, "Paragraf E: kegagalan replikasi bisa mencerminkan perbedaan populasi atau situasi, bukan cacat studi asli."),
];

// ----- Reading: Multiple choice -----

const autumnLeaves =
  "Autumn leaves\nIn many countries, tree leaves turn yellow, orange and red in autumn. Leaves are green in spring and summer because they contain a green substance called chlorophyll, which helps the tree make food from sunlight. In autumn, the days become shorter and the tree stops making chlorophyll. As the green colour disappears, the yellow and orange colours, which were in the leaf all the time, can be seen. Red colours are different: they are made in autumn, and they are brightest after sunny days and cool nights.";

const jamChoice =
  "Too much choice?\nA widely cited experiment found that shoppers offered twenty-four varieties of jam were more likely to stop and look than those offered six, but far less likely to buy. The finding seemed to confirm an intuition that excessive choice paralyses rather than liberates, and it was soon invoked to justify everything from simplified pension menus to shorter restaurant menus.\nSubsequent research has complicated the picture. A large analysis combining dozens of similar studies found that, averaged across them, the effect of the number of options on people's willingness to choose was close to zero. This does not mean the original result was spurious; rather, it appears that choice overload occurs only under particular conditions, for instance when options are difficult to compare, when people have no clear preference beforehand, or when they must decide quickly.\nThe practical lesson, then, is not that fewer options are always better, but that the way options are organised matters. Grouping items into categories or highlighting a small number of recommended choices can preserve variety while reducing the burden of deciding.";

const readingMc2 = [
  ...choose("Reading: Multiple choice", 1, { passage: autumnLeaves }, [
    ["Why are leaves green in summer?", ["They contain chlorophyll.", "They receive a lot of rain.", "The nights are cool.", "They are full of red colour."], "Leaves are green because they contain chlorophyll. Hujan tidak disebut; malam yang sejuk dan warna merah berkaitan dengan musim gugur."],
    [
      "What does the passage say about yellow and orange colours?",
      ["They are in the leaf all year.", "They are made only in autumn.", "They are brightest after cool nights.", "They help the tree make food."],
      "Which were in the leaf all the time. Yang dibuat pada musim gugur dan paling terang setelah malam sejuk adalah warna merah; yang membantu membuat makanan adalah klorofil.",
    ],
    ["When are red leaves brightest?", ["after sunny days and cool nights", "after rainy days and warm nights", "in spring and summer", "when the tree makes more chlorophyll"], "Brightest after sunny days and cool nights. Warna merah dibuat pada musim gugur, saat klorofil justru berhenti dibuat."],
  ]),
  ...choose("Reading: Multiple choice", 3, { passage: jamChoice }, [
    [
      "What does the writer say about the later large analysis?",
      ["It found no clear overall effect of the number of options.", "It showed that the jam experiment was dishonest.", "It confirmed that more options always reduce buying.", "It only examined food products."],
      "Rata-ratanya close to zero. Penulis menegaskan hasil awal tidak palsu (not spurious), efeknya tidak selalu muncul, dan jenis produk yang diteliti tidak disebut.",
    ],
    [
      "According to the writer, choice overload is most likely to occur when people",
      ["have no clear preference in advance.", "see options grouped into categories.", "have plenty of time to decide.", "are offered only a few options."],
      "No clear preference beforehand adalah salah satu kondisinya. Pengelompokan justru mengurangi beban; yang disebut adalah keputusan cepat, bukan waktu luang; opsi sedikit tidak memicu overload.",
    ],
    [
      "What is the writer's main conclusion?",
      ["The way options are organised is important, not simply their number.", "Shops should always offer fewer products.", "The original jam experiment should be ignored.", "People prefer to have no choice at all."],
      "Not that fewer options are always better, but that the way options are organised matters. Penulis tidak menyuruh mengabaikan eksperimen awal, dan tidak ada yang berkata orang ingin tanpa pilihan.",
    ],
  ]),
];

// ----- Reading: Sentence completion -----

const hedgehogs =
  "Hedgehogs\nHedgehogs are small animals covered in thousands of sharp spines. When they are frightened, they roll into a tight ball to protect their soft faces and stomachs. They mainly eat insects, worms and snails, so many gardeners are happy to see them. In winter, when food is hard to find, hedgehogs hibernate, often in piles of leaves. They are most active at night.";

const glassFrogs =
  "Now you see it\nGlass frogs, which inhabit the rainforests of Central and South America, are named for the translucent skin on their undersides, through which their internal organs are visible. For a long time, biologists assumed that such transparency could never be complete in a vertebrate, since circulating blood, rich in red cells, absorbs and scatters light and would betray the animal's outline. Research on resting frogs has revealed an ingenious solution. While the frogs sleep, the great majority of their red blood cells are withdrawn from circulation and packed into the liver, whose mirror-like casing conceals them; when the frogs become active, the cells are released again. Remarkably, this dense packing does not appear to cause the dangerous clotting that a comparable concentration of cells would produce in humans, a finding that has attracted the interest of medical researchers.";

const readingSentences2 = [
  ...fills("Reading: Sentence completion", 1, { passage: hedgehogs }, RSENT, [
    ["When it is frightened, a hedgehog rolls into a tight ___.", "ball", undefined, "They roll into a tight ball."],
    ["Gardeners like hedgehogs because they eat insects, worms and ___.", "snails", undefined, "They mainly eat insects, worms and snails."],
    ["In winter, hedgehogs often hibernate in piles of ___.", "leaves", undefined, "Hedgehogs hibernate, often in piles of leaves."],
  ]),
  ...fills("Reading: Sentence completion", 3, { passage: glassFrogs }, RSENT, [
    ["While glass frogs sleep, most of their red blood cells are stored in the ___.", "liver", ["the liver"], "Packed into the liver selama katak tidur; saat aktif, sel-sel itu dilepas lagi."],
    ["The cells are hidden by the liver's ___ casing.", "mirror-like", ["mirror like", "mirrorlike"], "Whose mirror-like casing conceals them."],
    ["Medical researchers are interested because the packed cells do not cause dangerous ___.", "clotting", undefined, "Does not appear to cause the dangerous clotting; pada manusia, kepadatan sel seperti itu akan menimbulkan penggumpalan."],
  ]),
];

// ----- Reading: Summary completion -----

const kites =
  "Kites\nKites were first flown in ancient China. Early kites were made of silk and bamboo, and some were used by soldiers to send messages. Later, kites spread to other parts of Asia, where they became popular at festivals. Today, people fly kites for fun, and some sports, such as kitesurfing, use large kites to pull riders across the water. To fly well, a kite needs a steady wind, not a strong and gusty one.";

const sourdough =
  "Sourdough\nSourdough bread is made without commercial yeast. Instead, bakers use a starter, a mixture of flour and water in which wild yeasts and bacteria have been allowed to grow. The yeasts produce carbon dioxide, which makes the dough rise, while the bacteria produce acids that give the bread its sour taste. Because these microorganisms work more slowly than commercial yeast, sourdough often needs to rise for many hours, sometimes overnight. Bakers must also 'feed' the starter regularly with fresh flour and water to keep it active. Some people find sourdough easier to digest than ordinary bread, although the scientific evidence for this is still limited.";

const seedBanks =
  "Banking on seeds\nSeed banks store the seeds of crops and wild plants at low temperature and humidity, conditions under which many species can remain viable for decades or even centuries. The best known, built into a mountainside on a remote Arctic archipelago, holds duplicate samples deposited by institutions around the world, functioning less as a working collection than as a backup should national collections be lost to war, natural disaster or simple mismanagement.\nStorage of this kind has clear limitations. A substantial minority of plants, including many tropical trees, produce so-called recalcitrant seeds, which cannot survive drying and therefore cannot be stored conventionally. Moreover, a seed frozen in a vault is also frozen in evolutionary time: populations growing in the field continue to adapt to changing climates and diseases, whereas stored samples do not. For this reason, most conservationists regard seed banks as a complement to, rather than a substitute for, protecting plants in their natural habitats and on farms.";

const summaries2 = [
  summ(1, kites, "Kites were first flown in [0], and early ones were made of silk and [1].", [["China", "Japan", "India"], ["bamboo", "paper", "plastic"]], "Kites were first flown in ancient China; early kites were made of silk and bamboo. Asia lain baru disebut belakangan, dan kertas atau plastik tidak disebut."),
  summ(1, kites, "Soldiers sometimes used kites to send [0]. A kite flies best in a [1] wind.", [["messages", "food", "weapons"], ["steady", "strong", "cold"]], "Some were used by soldiers to send messages; a kite needs a steady wind, not a strong and gusty one."),
  summ(2, sourdough, "Instead of commercial yeast, sourdough uses a [0] containing wild yeasts and bacteria. The yeasts make the dough [1], and the bacteria give it a sour taste.", [["starter", "sugar", "salt"], ["rise", "sweet", "dry"]], "Bakers use a starter; carbon dioxide dari ragi makes the dough rise. Gula dan garam tidak disebut, dan adonan tidak menjadi manis atau kering."),
  summ(2, sourdough, "Sourdough rises [0] than bread made with commercial yeast, and the scientific [1] that it is easier to digest is still limited.", [["more slowly", "more quickly", "more evenly"], ["evidence", "flavour", "demand"]], "These microorganisms work more slowly; the scientific evidence for this is still limited."),
  summ(3, seedBanks, "The Arctic vault serves mainly as a [0] in case national collections are [1].", [["backup", "laboratory", "marketplace"], ["lost", "expanded", "shared"]], "Less as a working collection than as a backup should national collections be lost. Koleksi yang bertambah atau dibagi bukan alasan adanya cadangan."),
  summ(
    3,
    seedBanks,
    "Some species produce [0] seeds that do not survive drying, and stored seeds, unlike wild populations, cannot [1] to new conditions. Seed banks are therefore seen as a [2] to conservation in natural habitats.",
    [["recalcitrant", "dormant", "hybrid"], ["adapt", "return", "belong"], ["complement", "substitute", "threat"]],
    "Recalcitrant seeds cannot survive drying; benih yang disimpan tidak ikut beradaptasi (adapt). Teks berkata a complement to, rather than a substitute for, jadi substitute adalah pengecoh.",
  ),
];

// ----- Writing Task 1 (Academic): bahasa laporan -----

const W1 = "Writing Task 1 (Academic)";

const writingTask1Mc = [
  ...choose(W1, 1, {}, [
    [
      "Complete the sentence: The number of visitors rose ___ 2,000 in 2015 to 5,000 in 2020.",
      ["from", "since", "by", "at"],
      "Pola from X to Y menyebut nilai awal dan akhir. Since diikuti titik waktu (since 2015), bukan angka; by menyatakan besarnya perubahan (rose by 3,000); at tidak dipakai dengan rose untuk nilai awal.",
    ],
    [
      "Prices increased from $10 to $15. Complete the sentence: Prices increased ___ $5.",
      ["by", "to", "of", "with"],
      "By menyatakan selisih perubahan (naik sebesar $5). To menyatakan nilai akhir, padahal nilai akhirnya $15, bukan $5; increased of dan increased with tidak gramatikal.",
    ],
    [
      "Which phrase describes a figure that did not change?",
      ["remained stable", "fluctuated", "peaked", "plummeted"],
      "Remained stable = tetap. Fluctuated berarti naik-turun, peaked berarti mencapai titik tertinggi, plummeted berarti anjlok tajam.",
    ],
    [
      "Which sentence is NOT suitable for a Task 1 report?",
      ["I think the government should build more parks.", "The area used for parks doubled over the period.", "Parks accounted for the largest share of land use.", "By 2020, the area of parks had reached 40 hectares."],
      "Task 1 hanya melaporkan data, tanpa pendapat pribadi atau saran. Tiga kalimat lainnya melaporkan perubahan, proporsi, dan angka, jadi semuanya cocok.",
    ],
    [
      "The table shows data for 1990. Which sentence uses the correct tense?",
      ["In 1990, 40% of homes had a computer.", "In 1990, 40% of homes have a computer.", "In 1990, 40% of homes has had a computer.", "In 1990, 40% of homes will have a computer."],
      "Data tahun lampau memakai past simple (had). Have adalah present, has had adalah present perfect yang tidak cocok dengan keterangan waktu lampau in 1990, dan will have adalah masa depan.",
    ],
  ]),
  ...choose(W1, 2, {}, [
    [
      "A line graph shows car, bus and bicycle use from 2000 to 2020. Which sentence is the best overview?",
      [
        "Overall, car use increased over the period, while bus and bicycle use both declined.",
        "In 2000, 45% of people travelled by car.",
        "The graph shows how people travelled between 2000 and 2020.",
        "Bicycle use was 12% in 2005 and 9% in 2010.",
      ],
      "Overview merangkum tren utama semua kategori tanpa angka rinci. Kalimat 45% dan 12%/9% hanyalah detail; kalimat The graph shows... adalah pendahuluan (parafrase soal), bukan ikhtisar.",
    ],
    [
      "In a survey, 60 students chose French and 30 chose German. Which sentence is correct?",
      ["Twice as many students chose French as German.", "Twice as much students chose French than German.", "French was two times more popular as German.", "Half as many students chose French as German."],
      "Pola twice as many ... as ... benar dan sesuai data. Much tidak dipakai untuk benda yang dapat dihitung dan as tidak dipasangkan dengan than; more popular harus diikuti than, bukan as; half as many membalik data (French justru lebih banyak).",
    ],
    [
      "The figure was 49%. Which phrase describes it most accurately?",
      ["just under half", "just over half", "exactly half", "about a quarter"],
      "49% sedikit di bawah 50%: just under half. Just over half berarti di atas 50%, exactly half berarti tepat 50%, dan a quarter adalah 25%.",
    ],
    [
      "Complete the sentence: There was a sharp ___ in the number of tourists in 2018.",
      ["rise", "rose", "risen", "arisen"],
      "Setelah a sharp dibutuhkan kata benda: rise. Rose adalah bentuk lampau kata kerja, risen adalah past participle, dan arisen berarti muncul (past participle arise), bukan kenaikan.",
    ],
  ]),
  ...choose(W1, 3, {}, [
    [
      "Country A: 20% in 2000 and 50% in 2020. Country B: 35% in 2000 and 45% in 2020. Which sentence is accurate?",
      ["Country A overtook Country B over the period.", "Country B's figure grew more than Country A's.", "Both countries' figures more than doubled.", "The gap between the two countries widened."],
      "A mula-mula di bawah B (20 vs 35) lalu di atasnya (50 vs 45): overtook. B hanya naik 10 poin dibanding A 30 poin; B tidak berlipat dua (35 ke 45); selisihnya menyempit dari 15 menjadi 5 poin, bukan melebar.",
    ],
    [
      "Unemployment fell from 10% to 8%. Which description is exactly correct?",
      ["It fell by two percentage points.", "It fell by 2%.", "It fell by eight percentage points.", "It fell to two percentage points."],
      "Selisih dua angka persen disebut percentage points. Fell by 2% berarti turun 2% dari 10%, yaitu menjadi 9,8% (secara relatif penurunannya 20%); eight adalah nilai akhir, bukan selisih; fell to two salah karena nilai akhirnya 8%.",
    ],
    [
      "Which sentence correctly describes a stage in a process diagram?",
      [
        "Once the grapes have been crushed, the juice is transferred to large tanks.",
        "Once the grapes have crushed, the juice is transferred to large tanks.",
        "Once the grapes are crushing, the juice is transferring to large tanks.",
        "Once the grapes crushed, the juice is transferred to large tanks.",
      ],
      "Anggur tidak menghancurkan dirinya sendiri, jadi perlu pasif: have been crushed dan is transferred. Have crushed dan crushed membuat anggur menjadi pelaku; are crushing/is transferring juga aktif dan memakai continuous yang tidak cocok untuk tahapan proses.",
    ],
    [
      "Two maps show a town in 1990 and 2020. A factory in 1990 has become flats by 2020. Which sentence is best?",
      ["The factory was converted into flats.", "The factory was converted by flats.", "The factory has been converting into flats.", "The flats were replaced by the factory."],
      "Was converted into: pasif dengan preposisi into untuk hasil perubahan. By flats menjadikan flat sebagai pelaku; has been converting aktif seolah pabrik sendiri yang mengubah; «The flats were replaced by the factory» membalik arah perubahan.",
    ],
    [
      "Which sentence correctly combines these two facts? Oil fell to 15%. Solar power rose to 18%.",
      ["Oil fell to 15%, whereas solar power rose to 18%.", "Oil fell to 15%, despite solar power rose to 18%.", "Oil fell to 15%, however solar power rose to 18%.", "Oil fell to 15%, which solar power rose to 18%."],
      "Whereas adalah konjungsi pembanding yang bisa menghubungkan dua klausa dengan koma. Despite harus diikuti kata benda/-ing, bukan klausa; however setelah koma saja membuat comma splice (perlu titik koma); which tidak bisa menghubungkan klausa lengkap kedua.",
    ],
  ]),
];

// ----- Writing Task 2: bahasa esai -----

const W2 = "Writing Task 2";

const writingTask2Mc = [
  ...choose(W2, 1, {}, [
    [
      "Complete the sentence: Public transport is cheap. ___, it is good for the environment.",
      ["Moreover", "However", "Instead", "Otherwise"],
      "Kalimat kedua menambah keuntungan lain, jadi perlu penanda tambahan: Moreover. However menandai pertentangan, instead berarti sebagai gantinya, dan otherwise berarti jika tidak.",
    ],
    [
      "Complete the sentence: Many people drive to work ___ buses are slow and crowded.",
      ["because", "although", "so", "unless"],
      "Bus yang lambat adalah alasan orang menyetir: because. Although menandai pertentangan, so membalik sebab-akibat (bus lambat karena orang menyetir), dan unless berarti kecuali jika.",
    ],
    [
      "Which sentence is most suitable for an academic essay?",
      ["Many young people spend several hours a day online.", "Loads of kids are online all the time.", "Young people are, like, always on their phones.", "Tons of teens just chill online, you know."],
      "Esai akademik memakai bahasa formal. Loads of, kids, like, tons of, chill, dan you know adalah bahasa lisan informal.",
    ],
    [
      "The essay question ends: To what extent do you agree or disagree? What must your answer include?",
      ["your own position on the statement", "a description of a chart", "only other people's opinions", "a list of advantages and disadvantages only"],
      "Pertanyaan agree/disagree menuntut posisi Anda sendiri. Deskripsi grafik adalah Task 1; hanya pendapat orang lain atau sekadar daftar untung-rugi tidak menjawab seberapa jauh Anda setuju.",
    ],
    [
      "Which phrase is best for starting the final paragraph of an essay?",
      ["In conclusion,", "For example,", "Firstly,", "In addition,"],
      "In conclusion menandai kesimpulan. For example memperkenalkan contoh, Firstly membuka poin pertama, dan In addition menambah poin baru, bukan menutup.",
    ],
  ]),
  ...choose(W2, 2, {}, [
    [
      "Essay question: Should zoos be closed? Which sentence is the best thesis statement?",
      [
        "I believe zoos should remain open, but only if they focus on conservation and education rather than entertainment.",
        "Zoos are places where people can see animals.",
        "There are many zoos in the world.",
        "This essay will talk about zoos.",
      ],
      "Thesis statement menyatakan posisi dan arah argumen. «Zoos are places where people can see animals» dan «There are many zoos in the world» hanya fakta umum tanpa posisi, dan This essay will talk about zoos menyebut topik tanpa menjawab pertanyaan.",
    ],
    [
      "Which sentence is the best topic sentence for a paragraph about the benefits of working from home?",
      ["One major advantage of working from home is the time saved on commuting.", "My friend works from home on Tuesdays.", "For instance, some people commute for two hours a day.", "Working from home and the office."],
      "Topic sentence menyatakan gagasan utama paragraf. Cerita teman terlalu pribadi dan sempit, kalimat For instance adalah contoh pendukung, dan «Working from home and the office» bukan kalimat lengkap.",
    ],
    [
      "Complete the sentence: ___ online courses are flexible, many students find it hard to stay motivated.",
      ["Although", "Despite", "However", "Because of"],
      "Although diikuti klausa lengkap (online courses are flexible). Despite dan because of harus diikuti kata benda atau -ing, bukan klausa; however tidak bisa menghubungkan dua klausa dalam satu kalimat seperti ini.",
    ],
    [
      "Choose the correct collocation: Governments should ___ measures to reduce traffic.",
      ["take", "do", "make", "give"],
      "Kolokasi bakunya take measures (mengambil langkah). Do measures, make measures, dan give measures tidak lazim dalam bahasa Inggris.",
    ],
  ]),
  ...choose(W2, 3, {}, [
    [
      "Which sentence makes the most appropriately cautious claim?",
      ["Social media may contribute to feelings of loneliness among some teenagers.", "Social media always makes teenagers lonely.", "Every teenager who uses social media is lonely.", "Social media is the only cause of loneliness."],
      "May contribute dan some teenagers adalah hedging yang tepat untuk klaim yang sulit dibuktikan mutlak. Always, every, dan the only adalah generalisasi berlebihan yang mudah dibantah.",
    ],
    [
      "Which sentence best presents an opposing view and then responds to it?",
      [
        "Critics argue that space exploration wastes money; however, much of the technology it produces, such as satellite weather forecasting, benefits life on Earth.",
        "Space exploration is good and also bad.",
        "Some people like space exploration, and some people do not like it.",
        "Space exploration wastes money, and it also takes a long time.",
      ],
      "«Critics argue…» menyebut pendapat lawan lalu membantahnya dengan contoh. Good and also bad dan some people like... hanya menyebut dua sisi tanpa tanggapan; «Space exploration wastes money, and it also takes a long time» hanya menambah kritik tanpa jawaban.",
    ],
    [
      "Complete the text: Many countries now charge customers for plastic bags. ___ measure has greatly reduced the number of bags used in some places.",
      ["This", "These", "Those", "It"],
      "This merujuk ke kebijakan pada kalimat sebelumnya dan cocok dengan measure tunggal. These dan those berbentuk jamak, tidak cocok dengan measure; it tidak bisa langsung diikuti kata benda.",
    ],
    [
      "Which version is the most academic?",
      [
        "The rapid growth of cities has placed considerable pressure on housing.",
        "Cities are growing really fast, so housing is getting tough.",
        "Because cities grow quick, houses is a big problem.",
        "Cities grow fast and that's bad for housing, I reckon.",
      ],
      "«The rapid growth of cities…» memakai frasa benda (the rapid growth of cities) dan kosakata formal (considerable pressure). Really fast/getting tough informal; grow quick dan houses is salah tata bahasa; I reckon terlalu santai.",
    ],
    [
      "Essay question: What are the causes of youth unemployment, and what measures could be taken to solve it? Which essay plan answers the question fully?",
      [
        "Body 1: two main causes. Body 2: a solution for each cause.",
        "Body 1: advantages of having a job. Body 2: disadvantages of having a job.",
        "Body 1: causes. Body 2: more causes, with no solutions.",
        "Body 1: my own job history. Body 2: my future plans.",
      ],
      "Soal punya dua bagian: penyebab dan solusi. Rencana untung-rugi bekerja tidak menjawab soal, rencana yang hanya membahas penyebab melewatkan solusi, dan riwayat pribadi keluar dari topik.",
    ],
  ]),
];

// ----- Speaking Part 3 (Discussion): strategi menjawab -----

const S3 = "Speaking Part 3 (Discussion)";

const speakingPart3Mc = [
  ...choose(S3, 1, {}, [
    [
      "Examiner: «Why do people like keeping pets?» Which answer is most effective?",
      ["Mainly for company, I think. A pet can make people feel less lonely, especially if they live alone.", "Yes, I like pets.", "Dogs.", "I don't have a pet, sorry."],
      "Jawaban terbaik memberi alasan lalu mengembangkannya. Yes, I like pets tidak menjawab mengapa, Dogs hanya satu kata, dan I don't have a pet menghindari pertanyaan yang bersifat umum.",
    ],
    [
      "You do not understand the word «urbanisation» in the examiner's question. What is the best thing to say?",
      ["Sorry, could you explain what you mean by «urbanisation»?", "What?", "I don't know. Next question, please.", "Urbanisation is a long word."],
      "Meminta penjelasan dengan sopan dan spesifik itu wajar di Part 3. What? terdengar kasar dan tidak jelas, melewatkan soal membuang kesempatan berbicara, dan komentar soal panjang kata tidak menjawab apa pun.",
    ],
    [
      "Which phrase is the most natural way to begin giving your opinion?",
      ["Personally, I think...", "In the table...", "Yours sincerely...", "To summarise the chart..."],
      "Personally, I think menandai pendapat pribadi. In the table dan to summarise the chart adalah bahasa deskripsi data (Writing Task 1), sedangkan Yours sincerely adalah penutup surat.",
    ],
    [
      "Examiner: «Is it better to study alone or with friends?» Which answer is most effective?",
      ["I'd say with friends, because they can explain things you don't understand.", "With friends.", "Studying is important.", "I studied yesterday."],
      "Jawaban terbaik memilih dan memberi alasan. With friends tanpa alasan terlalu pendek, Studying is important tidak memilih, dan I studied yesterday tidak relevan.",
    ],
    [
      "Which phrase introduces an example?",
      ["For instance,", "On the other hand,", "As a result,", "In contrast,"],
      "For instance = misalnya. On the other hand dan in contrast memperkenalkan sisi berlawanan, sedangkan as a result menyatakan akibat.",
    ],
  ]),
  ...choose(S3, 2, {}, [
    [
      "Examiner: «Should children be allowed to have smartphones?» Which answer is most effective?",
      [
        "It depends on their age. Teenagers probably need one for safety, but I'm not sure young children do, because they can easily become addicted to games.",
        "Smartphones are expensive.",
        "No. Never. Smartphones are terrible.",
        "I have a smartphone and I use it every day.",
      ],
      "«It depends on their age…» bernuansa, membedakan usia, dan memberi alasan. Smartphones are expensive tidak menjawab boleh atau tidak, «No. Never.» hanya memberi penilaian kasar (terrible) tanpa alasan yang jelas, dan «I have a smartphone…» hanya tentang diri sendiri.",
    ],
    [
      "Examiner: «How might shopping change in the future?» Which answer is most appropriate?",
      ["I imagine more people will probably use virtual fitting rooms instead of trying on clothes in shops.", "I went shopping last weekend.", "Shopping changed a lot in the past.", "Most shops are open until nine."],
      "Pertanyaan tentang masa depan perlu spekulasi (I imagine, will probably). Kalimat lain membahas pengalaman pribadi, masa lalu, atau fakta sekarang, bukan masa depan.",
    ],
    [
      "Which is the most natural way to give yourself a moment to think?",
      ["That's an interesting question. I've never really thought about it, but...", "Um... um... um...", "Can I skip this one?", "Wait, I need to check my phone."],
      "Frasa pengisi yang wajar memberi waktu berpikir sambil tetap lancar. Um berulang terdengar tidak lancar, meminta melewatkan soal membuang kesempatan, dan memeriksa ponsel tidak diizinkan saat ujian.",
    ],
    [
      "Examiner: «How has family life changed compared with the past?» Which answer is most effective?",
      ["Families used to be much bigger, whereas nowadays many couples have only one or two children.", "My family is big.", "Families are important.", "In the future, families will change."],
      "Pertanyaan meminta perbandingan dulu dan sekarang: used to ... whereas nowadays. My family is big terlalu pribadi, Families are important tidak membahas perubahan, dan «In the future, families will change» membahas masa depan.",
    ],
  ]),
  ...choose(S3, 3, {}, [
    [
      "Which phrase best introduces a point that partly contradicts what you have just said?",
      ["That said,", "What's more,", "In other words,", "As I mentioned,"],
      "That said = meski begitu, untuk mengakui sisi lain. What's more menambah poin searah, in other words mengulang dengan kata lain, dan as I mentioned merujuk ke hal yang sudah dikatakan.",
    ],
    [
      "Examiner: «Do international sporting events bring countries together?» Which answer is most effective?",
      [
        "To some extent. They create a shared experience, but they can also intensify national rivalries, so the effect probably depends on how the event is reported.",
        "I like football.",
        "Yes, because sport is good.",
        "The Olympics take place every four years.",
      ],
      "«To some extent…» menimbang dua sisi dan menyimpulkan dengan syarat. I like football tidak menjawab, sport is good alasannya terlalu dangkal, dan fakta jadwal Olimpiade tidak relevan.",
    ],
    [
      "Examiner: «Why do some people distrust scientists?» Which answer is most effective?",
      [
        "Partly because scientific advice sometimes changes as new evidence emerges, which some people interpret as inconsistency rather than progress.",
        "Because scientists are bad.",
        "Science is very, very difficult.",
        "I don't trust scientists, because yes.",
      ],
      "«Partly because scientific advice…» memakai kosakata abstrak yang tepat dan menjelaskan mekanismenya. Scientists are bad adalah generalisasi tanpa dasar, very, very difficult tidak menjelaskan ketidakpercayaan, dan because yes bukan alasan.",
    ],
    [
      "Examiner: «But wouldn't banning cars from city centres hurt local businesses?» Which response best develops the discussion?",
      [
        "Possibly in the short term, but pedestrian streets can attract more shoppers, because people tend to stay longer when there's no traffic.",
        "No.",
        "Cars are useful.",
        "I don't have a car, so I don't care.",
      ],
      "Respons terbaik mengakui keberatan penguji lalu memberi argumen balik dengan alasan. No terlalu singkat, cars are useful tidak membahas bisnis, dan I don't care menutup diskusi.",
    ],
    [
      "Examiner: «What are the long-term effects of people living longer?» Which answer is most effective?",
      [
        "One likely consequence is that governments will have to spend more on healthcare and pensions, which may mean people need to work for longer.",
        "My grandmother is eighty.",
        "People live long now.",
        "Old people are very nice.",
      ],
      "«One likely consequence…» menjelaskan rangkaian sebab-akibat jangka panjang dengan hedging (likely, may). Umur nenek hanya contoh pribadi tanpa analisis, people live long now mengulang pertanyaan, dan old people are very nice tidak relevan.",
    ],
  ]),
];

export const ieltsBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...formCompletion,
    ...noteCompletion,
    ...listeningMc,
    ...matching,
    ...mapLabelling,
    ...listeningSentences,
    ...trueFalse,
    ...yesNo,
    ...headings,
    ...matchingInfo,
    ...readingMc,
    ...readingSentences,
    ...summaries,
    ...writingTask1,
    ...writingTask2,
    ...speakingPart1,
    ...speakingPart2,
    ...speakingPart3,
    ...formCompletion2,
    ...noteCompletion2,
    ...listeningMc2,
    ...matching2,
    ...mapLabelling2,
    ...listeningSentences2,
    ...trueFalse2,
    ...yesNo2,
    ...headings2,
    ...matchingInfo2,
    ...readingMc2,
    ...readingSentences2,
    ...summaries2,
    ...writingTask1Mc,
    ...writingTask2Mc,
    ...speakingPart3Mc,
  ],
  taskGroups: [
    {
      name: "Listening",
      tasks: [
        "Listening: Form completion",
        "Listening: Note completion",
        "Listening: Multiple choice",
        "Listening: Matching",
        "Listening: Map/plan labelling",
        "Listening: Sentence completion",
      ],
    },
    {
      name: "Reading",
      tasks: [
        "Reading: True / False / Not Given",
        "Reading: Yes / No / Not Given",
        "Reading: Matching headings",
        "Reading: Matching information",
        "Reading: Multiple choice",
        "Reading: Sentence completion",
        "Reading: Summary completion",
      ],
    },
    { name: "Writing", tasks: ["Writing Task 1 (Academic)", "Writing Task 2"] },
    { name: "Speaking", tasks: ["Speaking Part 1", "Speaking Part 2 (Long turn)", "Speaking Part 3 (Discussion)"] },
  ],
  taskAlias: {
    "Form completion": "Listening: Form completion",
    "Listening: form completion": "Listening: Form completion",
    "Note completion": "Listening: Note completion",
    "Multiple choice": "Listening: Multiple choice",
    Listening: "Listening: Multiple choice",
    "Listening: lecture": "Listening: Multiple choice",
    "True / False / Not Given": "Reading: True / False / Not Given",
    "Matching headings": "Reading: Matching headings",
    "Reading: matching headings": "Reading: Matching headings",
    "Sentence completion": "Reading: Sentence completion",
    "Reading: vocabulary": "Reading: Multiple choice",
    "Academic Task 1": "Writing Task 1 (Academic)",
    "Writing Task 1: language": "Writing Task 1 (Academic)",
    "Task 2": "Writing Task 2",
    Cohesion: "Writing Task 2",
    "Long turn (Part 2)": "Speaking Part 2 (Long turn)",
    "Discussion (Part 3)": "Speaking Part 3 (Discussion)",
    "Speaking Part 3": "Speaking Part 3 (Discussion)",
  },
};
