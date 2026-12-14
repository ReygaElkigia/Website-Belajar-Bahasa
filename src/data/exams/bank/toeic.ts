import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal TOEIC Listening & Reading: semua Part 1 sampai 7, bertahap dari
 * Dasar (≈ skor 400) ke Menengah (≈ 650) dan Mahir (≈ 850 ke atas).
 * Situasinya selalu dunia kerja, seperti ujian aslinya. Semua soal, naskah,
 * dan bacaan ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain?: string;
}

const L = ["A", "B", "C", "D"];
const letters = (n: number) => L.slice(0, n).map((x) => `(${x})`);

// ---------- Pembuat soal ----------

const P1 = "Part 1: Photographs";
const P2 = "Part 2: Question-Response";
const P3 = "Part 3: Conversations";
const P4 = "Part 4: Talks";
const P5 = "Part 5: Incomplete Sentences";
const P6 = "Part 6: Text Completion";
const P7S = "Part 7: Single Passages";
const P7M = "Part 7: Multiple Passages";

/**
 * Part 1: foto digambarkan dengan kata-kata (bahasa Indonesia, agar jawaban tidak
 * bisa dicocokkan kata per kata); empat pernyataan hanya dibacakan, opsinya huruf.
 */
const photo = (level: Lv, scene: string, says: string[], answer: number, explain: string): Question => ({
  type: "mc",
  task: P1,
  level,
  passage: `Foto: ${scene}`,
  audio: says.map((s, i) => `(${L[i]}) ${s}`).join(" "),
  prompt: "Choose the statement that best describes the photograph.",
  options: letters(says.length),
  answer,
  explain: `(${L[answer]}) "${says[answer]}" ${explain}`,
});

/** Part 2: pertanyaan dan tiga tanggapan hanya dibacakan, dua suara bergantian. */
let voice = 0;
const qr = (level: Lv, said: string, replies: [string, string, string], answer: number, explain: string): Question => {
  const [ask, reply] = voice++ % 2 ? ["Man", "Woman"] : ["Woman", "Man"];
  return {
    type: "mc",
    task: P2,
    level,
    audio: `${ask}: ${said} ${reply}: ${replies.map((r, i) => `(${L[i]}) ${r}`).join(" ")}`,
    prompt: "Choose the best response to the question or statement.",
    options: letters(3),
    answer,
    explain: `"${said}" → (${L[answer]}) "${replies[answer]}". ${explain}`,
  };
};

/** Part 3 dan 4: satu rekaman untuk beberapa soal; grafik (bila ada) tampil sebagai bacaan. */
const shared =
  (task: string) =>
  (level: Lv, audio: string, asks: Ask[], graphic?: string): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, audio, ...(graphic ? { passage: graphic } : {}), prompt: q, opts, explain }));

const conv = shared(P3);
const talk = shared(P4);

const inc = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: P5, level, prompt, opts, explain });

const text = (level: Lv, body: string, gaps: string[][], explain: string): Question =>
  gap({ task: P6, level, prompt: "Choose the best word, phrase, or sentence for each blank.", text: body, gaps, explain });

const read = (task: string, level: Lv, passage: string, asks: Ask[]): Question[] =>
  asks.map(({ q, opts, explain }) => mc({ task, level, passage, prompt: q, opts, explain }));

/** Part 7: soal sisip kalimat; posisi [1]–[4] berurutan tetap. */
const insert = (level: Lv, passage: string, sentence: string, answer: number, explain: string): Question => ({
  type: "mc",
  task: P7S,
  level,
  passage,
  prompt: `In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"${sentence}"`,
  options: ["[1]", "[2]", "[3]", "[4]"],
  answer,
  explain,
});

// ---------- Part 1: Photographs ----------

const part1: Question[] = [
  // Dasar
  photo(
    1,
    "Seorang pria duduk di meja kantor dan sedang mengetik di laptop.",
    ["He's drinking from a cup.", "He's typing on a laptop.", "He's hanging a picture.", "He's closing a window."],
    1,
    "Hanya tindakan mengetik yang terlihat di foto; pilihan lain menyebut tindakan yang tidak dilakukan.",
  ),
  photo(
    1,
    "Dua wanita berpakaian kerja saling berjabat tangan di depan meja resepsionis.",
    ["They're shaking hands.", "They're opening a door.", "They're sitting at a table.", "They're reading a sign."],
    0,
    "Keduanya berdiri dan berjabat tangan, bukan duduk atau membuka pintu.",
  ),
  photo(
    1,
    "Di dalam gudang, seorang pekerja mendorong troli berisi beberapa kardus.",
    ["He's lifting a ladder.", "He's sweeping the floor.", "He's driving a truck.", "He's pushing a cart with boxes."],
    3,
    "'Cart' = troli. Pekerja itu mendorong, bukan mengangkat tangga atau menyapu.",
  ),
  // Menengah
  photo(
    2,
    "Beberapa orang duduk mengelilingi meja rapat. Seorang wanita berdiri dan menunjuk grafik di layar proyektor.",
    ["Some people are leaving the room.", "The chairs are stacked against the wall.", "A woman is pointing at a screen.", "A man is turning off a projector."],
    2,
    "Orang-orang masih duduk (tidak pergi), kursi dipakai (tidak ditumpuk), dan tidak ada yang mematikan proyektor.",
  ),
  photo(
    2,
    "Ruang tunggu kantor yang kosong. Kursi-kursi berjajar di sepanjang dinding dan ada tanaman besar di sudut ruangan.",
    ["Some people are waiting in line.", "A plant has been placed in the corner.", "Chairs are being repaired.", "A carpet is being rolled up."],
    1,
    "Tidak ada orang di foto, jadi bentuk 'is/are being …' (sedang dikerjakan seseorang) pasti salah. 'Has been placed' menggambarkan keadaan: tanaman sudah diletakkan.",
  ),
  photo(
    2,
    "Di lokasi konstruksi, seorang pria memakai helm proyek sambil memegang papan klip.",
    ["He's taking off his helmet.", "He's climbing some stairs.", "He's painting a fence.", "He's wearing a safety helmet."],
    3,
    "'Wearing' = keadaan sedang memakai. 'Taking off' = tindakan melepas, pengecoh yang memakai kata 'helmet' yang sama.",
  ),
  // Mahir
  photo(
    3,
    "Rak-rak di sebuah toko penuh kaleng yang tersusun rapi. Tidak ada orang di foto.",
    ["Shelves are being stocked with cans.", "Some cans have been arranged on shelves.", "A shopper is reaching for a can.", "Some shelves are being assembled."],
    1,
    "'Have been arranged' = sudah tersusun (keadaan). 'Are being stocked/assembled' berarti ada orang yang sedang mengerjakannya, padahal foto kosong.",
  ),
  photo(
    3,
    "Di lobi kantor, seorang wanita menyirami deretan tanaman pot dengan gembor. Di belakangnya ada eskalator.",
    ["She's planting some flowers.", "A watering can is being filled.", "She's tending to some plants.", "She's riding an escalator."],
    2,
    "'Tend to' = merawat; menyiram termasuk merawat tanaman. Ia tidak menanam, tidak mengisi gembor, dan tidak naik eskalator.",
  ),
  photo(
    3,
    "Kantor terbuka dengan monitor di setiap meja dan lampu menyala. Semua kursi didorong rapat ke bawah meja; tidak ada orang.",
    ["Workers are arranging the furniture.", "Some lights are being installed.", "The desks are occupied.", "Chairs have been pushed under the desks."],
    3,
    "'Occupied' = sedang ditempati orang, padahal kantor kosong. 'Have been pushed' menggambarkan hasil tindakan yang sudah selesai.",
  ),
];

// ---------- Part 2: Question-Response ----------

const part2: Question[] = [
  // Dasar
  qr(1, "Where is the photocopier?", ["Yes, I made ten copies.", "Next to the supply room.", "At three o'clock."], 1, "'Where' menanyakan tempat. (A) menjawab ya/tidak dan memakai kata mirip 'copies'; (C) menjawab waktu."),
  qr(1, "Who's giving the presentation tomorrow?", ["A new projector.", "It was very interesting.", "Mr. Reyes from Sales."], 2, "'Who' butuh nama orang. (B) memakai bentuk lampau, padahal presentasinya besok."),
  qr(1, "When will the new computers arrive?", ["Sometime next week.", "In the storage room.", "They're very fast."], 0, "'When' menanyakan waktu; (B) menjawab tempat, (C) menjelaskan komputernya."),
  qr(1, "Would you like some coffee?", ["The café downstairs.", "No, thanks, I just had some.", "He likes it."], 1, "Tawaran dijawab dengan menerima atau menolak dengan sopan."),
  qr(1, "How many people are coming to the meeting?", ["Twelve, I think.", "In Room 4.", "Every Monday."], 0, "'How many' menanyakan jumlah. (B) tempat, (C) frekuensi."),
  // Menengah
  qr(2, "Why was the flight to Chicago delayed?", ["A window seat, please.", "I'd check the airline's website.", "To meet a client."], 1, "Jawaban tidak langsung: pembicara tidak tahu, lalu menyarankan cek situs maskapai. (C) menjawab tujuan perjalanan, bukan alasan keterlambatan."),
  qr(2, "Should we hold the training session in the morning or the afternoon?", ["The morning works better for most staff.", "Yes, we should.", "A two-hour session."], 0, "Pertanyaan pilihan (A or B) tidak dijawab dengan 'Yes'. Jawaban yang tepat memilih salah satu."),
  qr(2, "You've met our new accountant, haven't you?", ["We need to count them.", "Not yet, but I'm looking forward to it.", "The account was closed."], 1, "Tag question dijawab ya/belum. (A) dan (C) memakai kata yang bunyinya mirip ('count', 'account'), pengecoh khas Part 2."),
  qr(2, "Can you send me the sales figures by the end of the day?", ["The figures were higher.", "At the end of the hall.", "I'll have them to you by four."], 2, "Permintaan dijawab dengan kesanggupan. (A) dan (B) mengulang kata 'figures' dan 'end'."),
  qr(2, "Isn't the store supposed to open at nine?", ["I bought nine of them.", "The manager is running late this morning.", "It's open-plan."], 1, "Jawaban tidak langsung menjelaskan mengapa toko belum buka. (A) dan (C) mengulang 'nine' dan 'open'."),
  // Mahir
  qr(3, "Who's going to replace Ms. Tanaka while she's on leave?", ["Management hasn't decided yet.", "She left the lease on your desk.", "I'll place it over there."], 0, "Jawaban 'belum diputuskan' tetap relevan. 'Lease' mirip 'leave', 'place' mirip 'replace'."),
  qr(3, "Why don't we ask the vendor for a discount on bulk orders?", ["Because the order arrived late.", "About two hundred units.", "They turned us down last quarter."], 2, "'Why don't we…' adalah usulan, bukan pertanyaan alasan. Tanggapan (C) menyiratkan usulan itu kecil kemungkinan berhasil; (A) salah karena menjawab 'why' secara harfiah."),
  qr(3, "The quarterly report needs to be revised before the board meeting.", ["I'll clear my schedule this afternoon.", "The board was made of oak.", "It was reported quarterly."], 0, "Tanggapan atas pernyataan: pembicara menyiratkan akan mengerjakan revisinya. (B) memakai arti lain 'board' (papan), (C) mengulang kata."),
  qr(3, "Do you know whether the client signed the contract?", ["Please sign at the bottom.", "Linda's been handling that account.", "It's a two-year contract."], 1, "Jawaban tidak langsung: tanyakan Linda, yang mengurus klien itu. (A) dan (C) hanya mengulang 'sign' dan 'contract'."),
  qr(3, "Wouldn't it be cheaper to ship the samples by sea?", ["They have to be at the trade fair by Friday.", "The sea was calm.", "Yes, they're cheap samples."], 0, "Pembicara menyiratkan kiriman laut terlalu lambat karena sampel harus tiba Jumat. (C) salah paham: yang murah ongkosnya, bukan sampelnya."),
];

// ---------- Part 3: Conversations ----------

const directory = `BUILDING DIRECTORY
Floor 2   Pacific Accounting
Floor 3   Hart & Lowe Law Office
Floor 4   Meridian Travel
Floor 5   Sunrise Dental Clinic`;

const shipping = `Shipping Option | Delivery Time | Cost per Box
Standard | 7–10 days | $12
Express | 3–4 days | $25
Priority | 2 days | $38
Overnight | 1 day | $60`;

const part3: Question[] = [
  // Dasar
  ...conv(
    1,
    "Woman: Hi, I ordered five hundred business cards from your shop last week. I'm calling to check if they're ready. Man: Let me look. Can I have your name, please? Woman: It's Rachel Owens. Man: Yes, Ms. Owens, your cards were printed this morning. You can pick them up any time before six. Woman: Great. I'll come by after work, around five thirty.",
    [
      { q: "Why is the woman calling?", opts: ["To check on an order", "To apply for a job", "To change an address", "To report a broken printer"], explain: "Ia menelepon untuk mengecek apakah kartu nama pesanannya sudah siap." },
      { q: "What does the man ask for?", opts: ["The woman's name", "A receipt number", "A phone number", "Payment details"], explain: "'Can I have your name, please?'" },
      { q: "When will the woman most likely visit the shop?", opts: ["At about five thirty", "This morning", "Before lunch", "Tomorrow morning"], explain: "'I'll come by after work, around five thirty.' 'This morning' adalah waktu kartunya dicetak." },
    ],
  ),
  ...conv(
    1,
    "Man: Kate, is the sales meeting still in Room 3 this afternoon? Woman: No, it's been moved to the big conference room on the fifth floor. A lot more people signed up. Man: Oh, OK. Should I bring anything? Woman: Just your laptop. Daniel will hand out the printed agenda.",
    [
      { q: "Where will the meeting be held?", opts: ["On the fifth floor", "In Room 3", "In the cafeteria", "At a hotel"], explain: "Rapat dipindah dari Room 3 ke ruang konferensi di lantai lima." },
      { q: "What should the man bring?", opts: ["His laptop", "The agenda", "Some snacks", "A projector"], explain: "'Just your laptop.' Agenda dibagikan oleh Daniel." },
    ],
  ),
  // Menengah
  ...conv(
    2,
    "Man: Excuse me, I have a ten o'clock appointment with Ms. Hart, the lawyer, but I can't find her office. Woman: Hart and Lowe? They moved last month. They're on the same floor as the travel agency now. Man: Oh, so the directory hasn't been updated. Woman: No, sorry about that. The elevators are just behind you, and you'll need to sign in at their front desk when you arrive.",
    [
      { q: "Why is the man visiting the building?", opts: ["To meet with a lawyer", "To book a trip", "To see a dentist", "To deliver some documents"], explain: "Ia punya janji dengan Ms. Hart, seorang pengacara." },
      { q: "Look at the graphic. Which floor will the man go to?", opts: ["Floor 4", "Floor 3", "Floor 2", "Floor 5"], explain: "Kantor hukum itu sudah pindah ke lantai yang sama dengan agen perjalanan (Meridian Travel), yaitu Floor 4. Floor 3 adalah info lama di papan." },
      { q: "What does the woman tell the man to do?", opts: ["Sign in at a front desk", "Show an ID card", "Wait in the lobby", "Take the stairs"], explain: "'You'll need to sign in at their front desk.'" },
    ],
    directory,
  ),
  ...conv(
    2,
    "Woman: Tom, the client in Lisbon just emailed. They want the revised design by Wednesday instead of Friday. Man: Wednesday? Half the team is at the trade show until Tuesday. Woman: I know. Could we ask the freelance designer we used in March to help out? Man: That's worth a try. I'll call her this afternoon and see if she's available.",
    [
      {
        q: `What does the man imply when he says, "Half the team is at the trade show until Tuesday"?`,
        opts: ["The new deadline will be hard to meet.", "He would like to attend the trade show.", "The trade show has been canceled.", "The design is already finished."],
        explain: "Separuh tim baru kembali Selasa, padahal tenggat dimajukan ke Rabu, jadi waktunya sangat sempit.",
      },
      { q: "What will the man do this afternoon?", opts: ["Contact a freelance designer", "Email the client", "Revise the design himself", "Travel to Lisbon"], explain: "'I'll call her this afternoon': 'her' adalah desainer lepas." },
    ],
  ),
  // Mahir
  ...conv(
    3,
    "Sofia: Thanks for joining me, Martin and Greg. As you know, our customer satisfaction scores dropped again last quarter, mostly because of long wait times on the support line. Martin: I've looked into it. Most calls are simple password resets, and they take up nearly forty percent of our agents' time. Greg: Then why not let customers reset passwords themselves through the app? The developers say they could build that in about six weeks. Sofia: Six weeks is longer than I'd hoped, but it's still the most practical fix. Greg, could you draft a proposal with a cost estimate before Friday's budget meeting? Greg: I'll have it on your desk by Thursday.",
    [
      { q: "What problem are the speakers discussing?", opts: ["Customers wait too long for support.", "The company app keeps crashing.", "Support agents need more training.", "The department budget has been cut."], explain: "Skor kepuasan turun 'mostly because of long wait times on the support line'." },
      { q: "According to one of the men, what takes up much of the agents' time?", opts: ["Helping customers reset passwords", "Processing refunds", "Answering complaints about prices", "Updating customer records"], explain: "Martin: panggilan reset kata sandi memakan hampir 40% waktu agen." },
      { q: "What does the woman ask Greg to do?", opts: ["Prepare a proposal with costs", "Hire additional agents", "Speak to the developers again", "Lead the budget meeting"], explain: "'Could you draft a proposal with a cost estimate before Friday's budget meeting?'" },
    ],
  ),
  ...conv(
    3,
    "Man: Hi, Naomi. The display stands for the Toronto trade fair are boxed and ready to go. How do you want to ship them? Woman: Well, the fair opens on Monday and today's Wednesday, so the standard option won't get them there in time. Man: Right. And overnight seems excessive. They'd only sit in storage for days. Woman: Agreed. But I'd rather not cut it too close either, so let's pay a bit more for the two-day option. Man: OK, I'll book it now. By the way, the organizers want our booth layout by Friday. Woman: Hmm. I still haven't heard back from the electrician about where the power outlets will be.",
    [
      { q: "Look at the graphic. How much will the company pay per box?", opts: ["$38", "$25", "$60", "$12"], explain: "Wanita itu memilih opsi dua hari, yaitu Priority, seharga $38 per kotak. Express ($25) terlalu mepet, Overnight ($60) berlebihan." },
      {
        q: `Why does the woman say, "I still haven't heard back from the electrician"?`,
        opts: ["To suggest the booth layout may not be ready on time", "To ask the man to find a different electrician", "To explain why the display stands need repairs", "To propose canceling the booth"],
        explain: "Denah stan butuh info letak stopkontak; karena teknisi listrik belum menjawab, denah mungkin belum bisa selesai Jumat.",
      },
    ],
    shipping,
  ),
];

// ---------- Part 4: Talks ----------

const workshop = `Small Business Growth Workshop: Saturday Schedule
9:00   Opening remarks
9:30   Social Media Marketing (Ana Ruiz)
11:00  Budget Planning (Peter Cole)
13:00  Customer Retention (Lily Wong)
14:30  Panel discussion`;

const part4: Question[] = [
  // Dasar
  ...talk(
    1,
    "Attention, shoppers. Thank you for shopping at Greenway Supermarket. Today only, all fresh fruit is twenty percent off. You'll find the fruit section near the main entrance. Please also note that the store will close early today, at seven p.m., because of a staff training event. We're sorry for any inconvenience.",
    [
      { q: "What is on sale today?", opts: ["Fresh fruit", "Bread", "Kitchen tools", "Frozen food"], explain: "'Today only, all fresh fruit is twenty percent off.'" },
      { q: "Why will the store close early?", opts: ["Staff will attend training.", "It is a public holiday.", "Repairs are being made.", "The weather is bad."], explain: "Toko tutup pukul tujuh 'because of a staff training event'." },
    ],
  ),
  ...talk(
    1,
    "Hello, this is Mark Ellison from Ridgeway Car Rentals, calling for Ms. Jenna Price. You reserved a car with us for next Tuesday. Unfortunately, the small car you asked for isn't available that day. However, we can give you a larger car for the same price. Please call me back at 555-0148 to confirm. Thank you.",
    [
      { q: "Why is the speaker calling?", opts: ["To explain a problem with a reservation", "To ask for a payment", "To sell car insurance", "To change a pickup location"], explain: "Mobil kecil yang dipesan tidak tersedia pada hari itu." },
      { q: "What does the speaker offer?", opts: ["A bigger car at no extra cost", "A discount on a future rental", "A free taxi ride", "A different pickup date"], explain: "'A larger car for the same price': mobil lebih besar dengan harga sama." },
    ],
  ),
  // Menengah
  ...talk(
    2,
    "Welcome to the Halvorsen Chocolate factory. Before we begin, please leave any bags in the lockers by the entrance, as they aren't permitted in the production area. The tour will last about forty minutes. We'll start in the roasting room, where the cocoa beans are heated, and then move on to the packaging line. Photography isn't allowed on the factory floor, but you're welcome to take pictures in the gift shop at the end, where every visitor will receive a free sample bar.",
    [
      { q: "What are the listeners asked to do before the tour begins?", opts: ["Store their bags in lockers", "Wash their hands", "Buy their tickets", "Sign a safety form"], explain: "'Please leave any bags in the lockers by the entrance.'" },
      { q: "Where are the listeners allowed to take photographs?", opts: ["In the gift shop", "In the roasting room", "On the packaging line", "On the factory floor"], explain: "Foto dilarang di area pabrik, tetapi boleh di toko suvenir di akhir tur." },
    ],
  ),
  ...talk(
    2,
    "Good morning, and welcome to the Small Business Growth Workshop. Before we start, a quick update. Unfortunately, Peter Cole's flight has been delayed, so he won't be able to give his talk this morning. Instead, he'll take Lily Wong's afternoon slot, and Ms. Wong has kindly agreed to speak in his place. Also, lunch will be served on the garden terrace rather than in the dining hall, which is being set up for an evening event.",
    [
      { q: "Look at the graphic. What time will Lily Wong give her talk?", opts: ["11:00", "9:30", "13:00", "14:30"], explain: "Lily Wong bertukar jadwal dengan Peter Cole, jadi ia bicara pada slot Peter pukul 11:00. Pukul 13:00 adalah jadwal lamanya." },
      { q: "Where will lunch be served?", opts: ["On the garden terrace", "In the dining hall", "In the hotel lobby", "At a nearby restaurant"], explain: "Ruang makan sedang disiapkan untuk acara malam, jadi makan siang dipindah ke teras taman." },
    ],
    workshop,
  ),
  // Mahir
  ...talk(
    3,
    "In business news, Corvane Motors announced yesterday that it will close its assembly plant in Dayton by the end of next year, ending nearly four decades of production in the city. The company describes the move as part of its shift toward electric vehicles, which will be built at a new facility in Tennessee. Corvane has offered to relocate any Dayton employees who wish to transfer, and those who stay will receive retraining support funded jointly with the state. Local officials, while disappointed, noted that a battery recycling firm has expressed interest in taking over the site.",
    [
      { q: "According to the speaker, why is the plant closing?", opts: ["The company is focusing on electric vehicles.", "Sales have fallen sharply.", "The building is unsafe.", "The state has raised taxes."], explain: "Penutupan itu 'part of its shift toward electric vehicles'." },
      { q: "What is mentioned about the Dayton site?", opts: ["Another company may use it.", "It will become a public park.", "It will be used for retraining.", "It has been sold to the state."], explain: "Sebuah perusahaan daur ulang baterai berminat mengambil alih lokasi itu. Pelatihan ulang didanai bersama negara bagian, tetapi tidak disebut bertempat di pabrik itu." },
    ],
  ),
  ...talk(
    3,
    "Before we wrap up, a word about the new expense software. Starting next month, all receipts must be uploaded within five business days, and claims submitted after that won't be reimbursed until the following quarter. I know some of you have said the old paper forms were simpler. Well, the finance team processed over three thousand of them last year, by hand. So I'd encourage everyone to sign up for one of the short tutorials this week. They're only twenty minutes long, and they'll save you a lot of frustration later.",
    [
      {
        q: `What does the speaker imply when she says, "the finance team processed over three thousand of them last year, by hand"?`,
        opts: ["The old system created a lot of work.", "The finance team needs more staff.", "Expense claims have been increasing.", "Paper forms will still be accepted."],
        explain: "Ia menanggapi keluhan bahwa formulir kertas lebih sederhana: bagi tim keuangan, memproses ribuan formulir secara manual justru sangat merepotkan.",
      },
      { q: "What does the speaker encourage the listeners to do?", opts: ["Attend a short tutorial", "Submit their receipts today", "Keep using paper forms", "Contact the finance team"], explain: "'I'd encourage everyone to sign up for one of the short tutorials this week.'" },
    ],
  ),
];

// ---------- Part 5: Incomplete Sentences ----------

const part5: Question[] = [
  // Dasar
  inc(1, "Please contact the IT department _______ your computer stops working.", ["if", "but", "so", "or"], "Kalimat butuh syarat: hubungi IT jika komputer mati. 'But', 'so', dan 'or' tidak bermakna syarat."),
  inc(1, "The new employees will attend an orientation session _______ Monday morning.", ["on", "at", "in", "to"], "Nama hari (termasuk 'Monday morning') memakai preposisi 'on'."),
  inc(1, "Mr. Patel _______ the sales department since 2019.", ["has managed", "manages", "is managing", "managed"], "'Since 2019' (sejak dulu sampai sekarang) menuntut present perfect."),
  inc(1, "All staff members must wear _______ identification badges at all times.", ["their", "they", "them", "theirs"], "Sebelum kata benda 'badges' dibutuhkan kata ganti kepemilikan 'their'."),
  inc(1, "The conference room is too _______ for our team of thirty people.", ["small", "smallest", "smaller", "smallness"], "Setelah 'too' dipakai adjective bentuk dasar, bukan bentuk perbandingan."),
  inc(1, "Ms. Lee was very _______ with the results of the customer survey.", ["pleased", "pleasing", "pleasure", "please"], "'Pleased with' = merasa puas dengan. 'Pleasing' berarti menyenangkan (sifat sesuatu), bukan perasaan orang."),
  inc(1, "Our office will be closed _______ the national holiday.", ["during", "while", "among", "between"], "Sebelum frasa benda dipakai preposisi 'during'. 'While' adalah konjungsi yang diikuti klausa."),
  inc(1, "The package was _______ delivered to the wrong address.", ["accidentally", "accident", "accidental", "accidents"], "Yang diterangkan kata kerja 'delivered', jadi perlu adverb."),
  // Menengah
  inc(2, "The marketing team _______ a new advertising campaign when the budget was suddenly cut.", ["was developing", "develops", "has developed", "will develop"], "Past continuous untuk kegiatan yang sedang berlangsung ketika peristiwa lain (anggaran dipotong) terjadi."),
  inc(2, "Applicants should submit a résumé _______ two letters of reference.", ["along with", "as well", "in addition", "together"], "'Along with' = beserta. 'As well' dan 'in addition' butuh 'as'/'to', 'together' butuh 'with'."),
  inc(2, "The factory increased production _______ investing in new machinery.", ["by", "from", "of", "with"], "'By + V-ing' menyatakan cara: dengan berinvestasi pada mesin baru."),
  inc(2, "Neither the manager _______ her assistant was available to answer questions.", ["nor", "or", "and", "but"], "Pasangan tetap: neither … nor."),
  inc(2, "Customers who wish to return an item must present the _______ receipt.", ["original", "originally", "originate", "origin"], "Di antara 'the' dan kata benda 'receipt' dibutuhkan adjective."),
  inc(2, "The board will make a final decision _______ reviewing all the proposals.", ["after", "during", "until", "unless"], "Keputusan akhir diambil setelah meninjau proposal. 'During' tidak diikuti V-ing seperti ini, 'until' dan 'unless' tidak logis."),
  inc(2, "Ms. Rossi is the architect _______ proposal was selected for the new city library.", ["whose", "who", "whom", "which"], "Kata ganti relatif kepemilikan: proposal milik arsitek itu → 'whose proposal'."),
  inc(2, "Due to high _______, the workshop will be repeated next month.", ["demand", "demanding", "demanded", "demandingly"], "Setelah adjective 'high' dibutuhkan kata benda; 'high demand' = permintaan tinggi."),
  // Mahir
  inc(3, "The CEO requested that every department head _______ a detailed budget by March 1.", ["submit", "submits", "submitted", "will submit"], "Setelah 'request that' dipakai subjunctive: kata kerja bentuk dasar tanpa -s."),
  inc(3, "_______ you have any questions about your order, please contact our customer service team.", ["Should", "Would", "Unless", "Whether"], "Inversi 'Should you have…' = 'If you have…'. 'Unless' membalik maknanya, 'Whether' butuh 'or (not)'."),
  inc(3, "Only after the safety inspection was completed _______ allowed to resume work.", ["were the employees", "the employees were", "the employees had been", "had the employees"], "Kalimat yang diawali 'Only after …' memakai inversi: kata bantu sebelum subjek. Kalimatnya pasif, jadi 'were … allowed'."),
  inc(3, "The merger is expected to proceed, _______ the approval of regulators in both countries.", ["subject to", "regardless", "in case", "as though"], "'Subject to' = bergantung pada (persetujuan regulator). 'Regardless' butuh 'of'; 'in case' dan 'as though' diikuti klausa."),
  inc(3, "Sales of the compact model have exceeded projections, _______ the company to expand production.", ["prompting", "prompted", "to prompt", "prompts"], "Klausa partisip aktif menyatakan akibat: penjualan yang tinggi mendorong perusahaan menambah produksi."),
  inc(3, "The consultant's recommendations were _______ received by the board, which adopted them almost unanimously.", ["favorably", "favorable", "favor", "favorite"], "Yang diterangkan kata kerja 'received', jadi adverb: 'favorably received' = diterima dengan baik."),
  inc(3, "The new travel policy will take _______ on the first of next month.", ["effect", "affect", "effective", "effectively"], "Kolokasi tetap 'take effect' = mulai berlaku. 'Affect' adalah kata kerja."),
  inc(3, "_______ the delays in shipping, the product launch went ahead as scheduled.", ["Notwithstanding", "Even though", "Whereas", "Provided that"], "'Notwithstanding' adalah preposisi (= meskipun ada) yang diikuti frasa benda. 'Even though', 'whereas', dan 'provided that' butuh klausa lengkap."),
];

// ---------- Part 6: Text Completion ----------

const part6: Question[] = [
  // Dasar
  text(
    1,
    "Dear Ms. Grant,\n\nThank you for [0] to our monthly newsletter. Every month, you will receive news about our products and special offers. Your first issue will [1] next Monday. [2] If you have any questions, please contact us at help@blueriverkitchen.com.\n\nBest regards,\nBlue River Kitchenware",
    [
      ["subscribing", "subscribe", "subscribed", "subscription"],
      ["arrive", "arrival", "arrives", "arriving"],
      ["As a welcome gift, it will include a 10% discount code.", "Our factory was built in 1985.", "Please pay the overdue invoice immediately.", "We are sorry your order was late."],
    ],
    "Setelah preposisi 'for' dipakai V-ing (subscribing); setelah 'will' kata kerja dasar (arrive). Kalimat sisipan harus menyambung pembahasan edisi pertama buletin.",
  ),
  text(
    1,
    "NOTICE TO ALL OFFICE TENANTS\n\nThe parking garage will be [0] on Saturday, 12 April, from 8 a.m. to 4 p.m. Workers will repaint the lines and clean the floors. [1] this time, please park on Elm Street. [2] We thank you for your [3].",
    [
      ["closed", "closing", "close", "closes"],
      ["During", "While", "Since", "Among"],
      ["Parking there is free on weekends.", "Our building has a new receptionist.", "New tenants must sign a lease.", "The painters were hired last year."],
      ["cooperation", "cooperate", "cooperative", "cooperatively"],
    ],
    "'Will be closed' (pasif); 'During this time' (preposisi + frasa benda); kalimat sisipan menjelaskan parkir di Elm Street; setelah 'your' dibutuhkan kata benda.",
  ),
  text(
    1,
    "To: All Staff\nFrom: Human Resources\n\nOur annual company picnic [0] place on Friday, 20 June, at Lakeside Park. Buses will leave the office at 11 a.m. Lunch and drinks will be provided [1] charge. [2] Please tell your manager by 13 June [3] you plan to attend.",
    [
      ["will take", "took", "has taken", "taking"],
      ["free of", "out of", "in spite of", "instead of"],
      ["Family members are also welcome to join.", "The park was closed last summer.", "Our sales rose by ten percent.", "Please return your laptop to IT."],
      ["whether", "what", "which", "who"],
    ],
    "Acara akan datang → 'will take place'. Kolokasi 'free of charge' = gratis. 'Whether' = apakah (ikut atau tidak).",
  ),
  text(
    1,
    "Need help with your office move? Swift Movers has helped local businesses [0] over twenty years. Our team packs, moves, and sets up your furniture [1]. [2] Call 555-0192 today for a free [3].",
    [
      ["for", "since", "ago", "during"],
      ["quickly and safely", "quick and safe", "quicker and safer", "quickness and safety"],
      ["We can even move you on a weekend so your business does not have to close.", "Your order has been shipped.", "Thank you for your recent payment.", "Our new manager starts next week."],
      ["estimate", "estimated", "estimating", "estimates"],
    ],
    "'For + lama waktu' (for over twenty years). Adverb menerangkan cara bekerja. Setelah 'a free' dibutuhkan kata benda tunggal 'estimate'.",
  ),
  // Menengah
  text(
    2,
    "Dear Mr. Haddad,\n\nWe are writing to let you know that your order of 40 ergonomic chairs (Order #8812) has been [0] delayed. Our supplier has informed us that a shortage of materials has slowed production. [1], we now expect to ship your order on 3 May rather than 22 April. [2] We sincerely apologize for the inconvenience and appreciate your [3].\n\nSincerely,\nCarla Mendes\nCustomer Relations, Officeline Supplies",
    [
      ["slightly", "slight", "slighter", "slightness"],
      ["As a result", "Otherwise", "Nevertheless", "For example"],
      ["To make up for the delay, we will not charge you a delivery fee.", "Our chairs come in three colors.", "Please submit your order by 22 April.", "We are pleased to announce our new catalog."],
      ["patience", "patient", "patiently", "patients"],
    ],
    "Adverb menerangkan 'delayed'. 'As a result' = akibatnya (kekurangan bahan → pengiriman mundur). Sisipan menawarkan kompensasi. 'Patience' = kesabaran; 'patients' = pasien.",
  ),
  text(
    2,
    "HARLOW FOODS TO OPEN REGIONAL CENTER\n\nHarlow Foods announced on Tuesday that it will open a new distribution center in Millbrook next spring. The facility is expected to [0] around 150 jobs. [1] the center opens, Harlow will be able to deliver to stores across the region within a single day. Company spokesperson Ellen Marsh said the location was chosen [2] its easy access to major highways. [3]",
    [
      ["create", "creation", "creative", "creating"],
      ["Once", "Unless", "Although", "Whereas"],
      ["because of", "because", "due", "so that"],
      ["Construction is scheduled to begin in August.", "Ms. Marsh has worked as a chef for ten years.", "The store's opening hours have not changed.", "Customers praised the new flavor."],
    ],
    "'Expected to + kata kerja dasar'. 'Once' = begitu (pusat itu dibuka). 'Because of' + frasa benda; 'because' butuh klausa. Kalimat penutup melanjutkan berita tentang pusat distribusi.",
  ),
  text(
    2,
    "To: All Employees\nSubject: New security badges\n\nStarting Monday, 2 June, all employees will need a new electronic badge to enter the building. The old badges will no longer [0]. Please collect your new badge from the security office on the ground floor [1] Friday, 30 May. [2] Staff who are traveling that week should contact Security to arrange a [3] time.",
    [
      ["work", "working", "worked", "works"],
      ["no later than", "no sooner than", "as long as", "in case of"],
      ["Remember to bring photo identification when you collect it.", "The building was renovated in 2015.", "The cafeteria menu changes every week.", "Our quarterly sales results were strong."],
      ["convenient", "convenience", "conveniently", "conveniences"],
    ],
    "'Will no longer + kata kerja dasar'. 'No later than' = paling lambat. Sisipan memberi petunjuk saat mengambil kartu. Sebelum kata benda 'time' dibutuhkan adjective.",
  ),
  text(
    2,
    "To the Manager,\n\nI recently stayed at the Bayview Hotel for a three-day business conference, and I wanted to share my experience. The meeting rooms were well equipped, and the staff responded [0] to every request. [1], I was disappointed with the Wi-Fi, which was often too slow for video calls. [2] I hope this can be improved [3] my next visit in October.\n\nKind regards,\nOwen Fischer",
    [
      ["promptly", "prompt", "prompted", "promptness"],
      ["However", "Therefore", "Similarly", "In addition"],
      ["Since my work depends on these calls, this caused some problems.", "My room had a lovely view of the harbor.", "I booked my flight through a travel agent.", "The hotel restaurant serves breakfast until ten."],
      ["before", "since", "until", "among"],
    ],
    "Adverb 'promptly' menerangkan 'responded'. 'However' menandai peralihan dari pujian ke keluhan. Sisipan menjelaskan dampak Wi-Fi lambat. 'Before my next visit' = sebelum kunjungan berikutnya.",
  ),
  // Mahir
  text(
    3,
    "FOR IMMEDIATE RELEASE\n\nDENVER — Altura Software today announced that it has acquired Pinecrest Analytics, a start-up specializing in supply-chain forecasting. The [0] will allow Altura to offer clients real-time inventory predictions within its existing platform. All 45 Pinecrest employees will be retained, and the company's founder, Dev Malhotra, will [1] a newly created forecasting division. [2] Financial terms of the deal were not disclosed. [3], analysts had estimated the start-up's value at roughly $60 million earlier this year.",
    [
      ["acquisition", "acquire", "acquired", "acquiring"],
      ["head", "heading", "be headed", "heads"],
      ["Mr. Malhotra will report directly to Altura's chief executive.", "Interested candidates should apply online by Friday.", "Pinecrest has since closed its doors permanently.", "The forecast calls for heavy snow this weekend."],
      ["However", "Therefore", "Likewise", "Consequently"],
    ],
    "Setelah 'The' dibutuhkan kata benda (acquisition). 'Will head' = akan memimpin (aktif). Sisipan melanjutkan peran Malhotra; 'Pinecrest has since closed' bertentangan dengan karyawan yang dipertahankan. 'However' mengontraskan nilai yang dirahasiakan dengan perkiraan analis.",
  ),
  text(
    3,
    "Dear Valued Client,\n\nEffective 1 September, Northgate Bank will [0] its fee structure for business accounts. Monthly maintenance fees will be waived for accounts that maintain a minimum balance of $5,000, [1] accounts below this threshold will be charged $15 per month. [2] Clients who wish to discuss which account best suits their needs are encouraged to schedule a consultation with a relationship manager. We remain [3] to providing you with transparent and competitive banking services.\n\nSincerely,\nNorthgate Bank",
    [
      ["revise", "revision", "revised", "revising"],
      ["whereas", "so that", "in order", "because of"],
      ["Fees for international wire transfers will remain unchanged.", "Our branch hours are posted on the front door.", "Thank you for applying for a personal loan.", "Our bank was founded more than a century ago."],
      ["committed", "committing", "commitment", "commit"],
    ],
    "'Will + kata kerja dasar'. 'Whereas' membandingkan dua keadaan yang berlawanan (saldo cukup vs. kurang). Sisipan tetap membahas biaya. 'Remain committed to + V-ing' = tetap berkomitmen.",
  ),
  text(
    3,
    "Hi team,\n\nAs many of you know, the Lindqvist account has been [0] demanding over the past few months. I want to thank everyone for the extra hours you have put in. [1] Starting next week, Marta will act as the main point of contact for the client, [2] should free up the rest of you to focus on your other projects. If you have any concerns about this [3], please let me know before Friday.\n\nBest,\nJonas",
    [
      ["particularly", "particular", "particularity", "particulars"],
      ["Your dedication has not gone unnoticed by senior management.", "The Lindqvist account was first opened in Oslo.", "Please submit your vacation requests by December.", "Our new printer is located near the kitchen."],
      ["which", "what", "who", "that"],
      ["arrangement", "arrange", "arranged", "arranging"],
    ],
    "Adverb 'particularly' menerangkan adjective 'demanding'. Sisipan melanjutkan ucapan terima kasih. Setelah koma, klausa relatif yang merujuk seluruh kalimat memakai 'which', bukan 'that'. Setelah 'this' dibutuhkan kata benda.",
  ),
  text(
    3,
    "More companies are rethinking the traditional annual performance review. Critics argue that a single yearly meeting is too [0] to give employees useful feedback. In response, firms such as Vexa Retail have replaced it with brief monthly check-ins. [1] Managers at Vexa report that problems are now addressed [2] they become serious. Still, some experts caution that frequent reviews can become time-consuming [3] managers are given proper training.",
    [
      ["infrequent", "infrequently", "frequency", "frequent"],
      ["Early results suggest the change has been well received.", "Vexa Retail was founded in Stockholm in 2004.", "Annual reviews were first introduced in the 1950s.", "The company also sells home furniture."],
      ["before", "after", "until", "because"],
      ["unless", "so that", "in case", "as if"],
    ],
    "Setahun sekali terlalu jarang (infrequent). Sisipan memberi hasil awal perubahan itu. Masalah kini ditangani sebelum menjadi serius. 'Unless' = kecuali jika manajer dilatih dengan baik.",
  ),
];

// ---------- Part 7: Single Passages ----------

const gymAd = `Riverside Fitness Center
Now open near Central Station!

Special offer for office workers: join before 31 March and pay only $25 per month (regular price $40).

• Open 6 a.m. to 10 p.m., Monday to Saturday
• Free towels and lockers
• Group classes at lunchtime (12:15–12:45)

Show your company ID card at the front desk to receive the discount.`;

const textChain = `Ken Ito (9:12 A.M.)
Hi Mia, the client meeting at 10 has moved to 11. Can you tell the others?

Mia Park (9:14 A.M.)
Sure. Is it still in Room B?

Ken Ito (9:15 A.M.)
No, Room B is being cleaned. We'll use Room D.

Mia Park (9:16 A.M.)
Got it. I'll print the handouts too.`;

const hotelEmail = `To: Priya Nair <pnair@coastline-media.com>
From: Guest Services, Hotel Maribel
Date: 4 August
Subject: Your reservation

Dear Ms. Nair,

Thank you for choosing Hotel Maribel for your stay from 18 to 21 August. Your reservation for a deluxe room with a harbor view is confirmed.

As you indicated that you will be attending the Digital Media Summit, we would like to remind you that our complimentary shuttle runs to the Bayfront Convention Center every 30 minutes from 7:30 a.m. Summit participants also receive 15 percent off meals at our rooftop restaurant on presentation of their conference badge.

Please note that check-in begins at 3:00 p.m. If you expect to arrive earlier, we will be happy to store your luggage.

We look forward to welcoming you.

Guest Services Team`;

const jobAd = `Assistant Office Manager — Talbot & Reyes Architects

Talbot & Reyes, a mid-sized architecture firm in Portland, is seeking an organized and friendly assistant office manager. Responsibilities include ordering supplies, scheduling client meetings, and greeting visitors. The successful candidate will also help coordinate our annual design exhibition.

Requirements: at least two years of office experience and strong computer skills. Experience with accounting software is preferred but not required.

This is a full-time position with flexible start and finish times. To apply, send a résumé and cover letter to careers@talbotreyes.com by 15 May. Only shortlisted applicants will be contacted.`;

const bakery = `Local Bakery Rises to the Challenge

When flour prices nearly doubled last year, many small bakeries in Ashford raised their prices or cut their hours. Corner Crust, a family-run shop on Mill Street, took a different approach. — [1] —

Owner Hana Brooks began buying grain directly from two farms outside town and milling it on site with a stone mill she found at an auction. "It was a gamble," Brooks admits. "The mill needed months of repair, and for a while we were losing money on every loaf." — [2] —

The gamble paid off. Customers soon noticed the richer flavor, and weekend lines now stretch down the block. — [3] — The bakery has since hired four new employees and begun supplying three local restaurants. Brooks says she has no plans to open a second location, however. — [4] — "Growing too fast is how small businesses lose what made them special," she says.`;

const chat = `Elena Vasquez [2:03 P.M.]
The printer says the brochures for the Osaka trade fair won't be ready until Thursday.

Robert Lang [2:04 P.M.]
Our flight leaves Wednesday night.

Elena Vasquez [2:05 P.M.]
Exactly. Could they be shipped directly to the venue?

Ayumi Sato [2:07 P.M.]
I've done that before with a courier in Osaka. It took two days and cost about $200.

Robert Lang [2:08 P.M.]
That's well within budget. Ayumi, can you set it up?

Ayumi Sato [2:09 P.M.]
Consider it done. I'll send you both the tracking number once I have it.`;

const part7Single: Question[] = [
  // Dasar
  ...read(P7S, 1, gymAd, [
    { q: "Who is the special offer mainly for?", opts: ["Office workers", "University students", "Train drivers", "Fitness instructors"], explain: "'Special offer for office workers.'" },
    { q: "What is the regular monthly price?", opts: ["$40", "$25", "$15", "$65"], explain: "'$25 per month (regular price $40)': $25 adalah harga promo." },
    { q: "What must people show to receive the discount?", opts: ["A company ID card", "A train ticket", "A membership card", "A bank statement"], explain: "'Show your company ID card at the front desk.'" },
  ]),
  ...read(P7S, 1, textChain, [
    { q: "What time does the client meeting start now?", opts: ["At 11:00", "At 9:00", "At 10:00", "At 12:00"], explain: "Rapat dipindah dari pukul 10 ke pukul 11." },
    { q: `At 9:16 A.M., what does Ms. Park mean when she writes, "Got it"?`, opts: ["She understands the change of room.", "She has received a package.", "She has found the handouts.", "She has booked Room B."], explain: "'Got it' = saya mengerti. Ia menanggapi kabar bahwa rapat pindah ke Room D." },
  ]),
  // Menengah
  ...read(P7S, 2, hotelEmail, [
    { q: "Why is Ms. Nair traveling?", opts: ["To attend a conference", "To visit her family", "To interview for a job", "To inspect the hotel"], explain: "Ia akan menghadiri Digital Media Summit." },
    { q: "What is indicated about the shuttle?", opts: ["It is free of charge.", "It runs once an hour.", "It must be booked in advance.", "It operates only in the afternoon."], explain: "'Complimentary' = gratis. Bus berangkat tiap 30 menit mulai 7:30 pagi." },
    { q: "What can Ms. Nair do if she arrives before 3:00 p.m.?", opts: ["Leave her luggage at the hotel", "Check in immediately", "Have a free lunch", "Upgrade her room"], explain: "Check-in mulai pukul 3 sore, tetapi hotel bersedia menyimpan kopernya." },
  ]),
  ...read(P7S, 2, jobAd, [
    { q: "What is NOT mentioned as a responsibility of the position?", opts: ["Preparing architectural drawings", "Ordering supplies", "Arranging client meetings", "Welcoming visitors"], explain: "Tugasnya memesan perlengkapan, menjadwalkan rapat, menyambut tamu, dan membantu pameran. Menggambar desain arsitektur tidak disebut." },
    { q: "What is suggested about experience with accounting software?", opts: ["It is an advantage but not necessary.", "It is required of all applicants.", "It will be taught during training.", "It is needed to run the exhibition."], explain: "'Preferred but not required' = diutamakan, tetapi tidak wajib." },
  ]),
  // Mahir
  ...read(P7S, 3, bakery, [
    { q: `The phrase "paid off" in paragraph 3, line 1, is closest in meaning to`, opts: ["succeeded", "was repaid", "ended", "cost money"], explain: "'The gamble paid off' = taruhannya berhasil. 'Was repaid' adalah arti harfiah (melunasi utang) yang tidak cocok di sini." },
  ]),
  insert(3, bakery, "Rather than pass the extra cost on to customers, it decided to change where its flour came from.", 0, "Kalimat ini menjelaskan 'a different approach' di akhir paragraf 1, dan paragraf 2 lalu merinci caranya (membeli gandum langsung dari petani)."),
  ...read(P7S, 3, bakery, [
    { q: "What is indicated about Ms. Brooks?", opts: ["She does not intend to open another shop.", "She bought her mill from a farm.", "She has stopped supplying restaurants.", "She raised her prices last year."], explain: "Ia 'has no plans to open a second location'. Penggilingan dibeli di lelang, dan toko itu justru mulai memasok restoran." },
  ]),
  ...read(P7S, 3, chat, [
    {
      q: `At 2:04 P.M., what does Mr. Lang most likely mean when he writes, "Our flight leaves Wednesday night"?`,
      opts: ["The brochures will not be ready before they leave.", "He has not booked his flight yet.", "He would prefer to fly on Thursday.", "The trade fair has been postponed."],
      explain: "Brosur baru siap Kamis, sedangkan mereka berangkat Rabu malam. Elena membalas 'Exactly', tanda keduanya melihat masalah yang sama.",
    },
    { q: "What will Ms. Sato most likely do next?", opts: ["Arrange a delivery to Osaka", "Contact the printer", "Change the flight", "Ask for a larger budget"], explain: "'Consider it done': ia akan mengatur pengiriman lewat kurir di Osaka dan mengirim nomor pelacakan." },
  ]),
];

// ---------- Part 7: Multiple Passages ----------

const cleaning = `Brightway Office Cleaning

Basic Plan: $120 per month
Weekly cleaning of floors and desks

Standard Plan: $200 per month
Cleaning twice a week, including kitchens and restrooms

Premium Plan: $320 per month
Daily cleaning, including kitchens, restrooms, and windows

New customers pay only half price for the first month!`;

const cleaningEmail = `To: info@brightwayclean.com
From: Tom Becker
Subject: Cleaning service

Hello,

I manage a small design office with eight employees. We would like our office cleaned twice a week, and the kitchen and restroom need to be included. We do not need our windows cleaned. Could someone visit our office next Monday to look at the space?

Thank you,
Tom Becker`;

const invoice = `Lumen Print Co.
Invoice #4471     Date: 2 October
Customer: Harbor Dental Group

Item | Quantity | Unit Price | Total
Appointment cards | 1,000 | $0.08 | $80.00
Letterhead paper | 500 | $0.20 | $100.00
Posters (A2) | 10 | $6.00 | $60.00
Delivery | | | $15.00
Amount due | | | $255.00

Payment is due within 30 days. Orders over $200 (before delivery) qualify for free delivery.`;

const invoiceEmail = `To: billing@lumenprint.com
From: Grace Kim, Office Manager, Harbor Dental Group
Date: 6 October
Subject: Invoice #4471

Hello,

Thank you for the prompt delivery of our order. However, I believe there are two errors on the invoice. According to the note at the bottom, we should not have been charged for delivery. Also, we ordered only five posters, not ten, and only five arrived. Could you please send a corrected invoice?

Best regards,
Grace Kim`;

const venue = `Kestrel Conference Center: Room Rates (per day)

Aspen Room: seats 20, $300, projector included
Birch Room: seats 50, $550, projector and sound system included
Cedar Hall: seats 120, $1,100, full audiovisual package and stage

Catering is available for groups of 25 or more. Bookings made at least 60 days in advance receive a 10% discount on the room rate.`;

const venueAsk = `To: events@kestrelcc.com
From: Amir Sadeghi, Fennwick Pharmaceuticals
Date: 10 January
Subject: Booking for regional sales meeting

Hello,

I would like to reserve a room for our regional sales meeting on 14 March. We expect about 40 participants, and we will need a sound system, as several presenters will be speaking. We would also like lunch to be provided. Could you confirm availability and send me a quote?

Regards,
Amir Sadeghi`;

const venueReply = `To: Amir Sadeghi
From: Julia Brandt, Events Coordinator
Date: 11 January
Subject: RE: Booking for regional sales meeting

Dear Mr. Sadeghi,

Thank you for your inquiry. The room best suited to your group is available on 14 March, and since your booking is more than 60 days in advance, the discount will apply. Our caterer offers a buffet lunch at $22 per person; I have attached a menu.

Please note that a 25% deposit is required to secure the booking. We must receive it by 24 January, or the room will be released to other clients.

Best regards,
Julia Brandt`;

const twoTexts = (...t: string[]) => t.join("\n\n---\n\n");

const part7Multiple: Question[] = [
  // Dasar
  ...read(P7M, 1, twoTexts(cleaning, cleaningEmail), [
    { q: "Which plan will Mr. Becker most likely choose?", opts: ["The Standard Plan", "The Basic Plan", "The Premium Plan", "None of the plans"], explain: "Ia butuh pembersihan dua kali seminggu termasuk dapur dan toilet, tanpa jendela: itu Standard Plan." },
    { q: "How much will Mr. Becker probably pay for the first month?", opts: ["$100", "$200", "$60", "$160"], explain: "Standard Plan $200, dan pelanggan baru membayar setengah harga pada bulan pertama: $100. Soal ini menuntut Anda menggabungkan kedua teks." },
    { q: "What does Mr. Becker ask for?", opts: ["A visit to his office", "A printed price list", "A discount for his employees", "Cleaning on Sundays"], explain: "'Could someone visit our office next Monday to look at the space?'" },
  ]),
  // Menengah
  ...read(P7M, 2, twoTexts(invoice, invoiceEmail), [
    { q: "Why did Ms. Kim write the email?", opts: ["To request a corrected invoice", "To order more posters", "To complain about a late delivery", "To change the delivery address"], explain: "Ia menemukan dua kesalahan dan meminta faktur yang sudah diperbaiki. Pengirimannya justru cepat ('prompt delivery')." },
    { q: "Which item on the invoice shows the wrong quantity?", opts: ["Posters", "Appointment cards", "Letterhead paper", "Delivery"], explain: "Ia hanya memesan dan menerima lima poster, bukan sepuluh." },
    { q: "What will the amount due on the corrected invoice most likely be?", opts: ["$210", "$225", "$240", "$195"], explain: "Lima poster × $6 = $30, jadi subtotal $80 + $100 + $30 = $210. Karena di atas $200, ongkos kirim tetap gratis. $225 dan $240 hanya memperbaiki salah satu kesalahan." },
  ]),
  // Mahir
  ...read(P7M, 3, twoTexts(venue, venueAsk, venueReply), [
    { q: "Which room is Mr. Sadeghi most likely to book?", opts: ["The Birch Room", "The Aspen Room", "Cedar Hall", "None of the rooms"], explain: "Untuk sekitar 40 orang dengan sistem suara, Birch Room (50 kursi, sistem suara) paling sesuai. Aspen terlalu kecil; Cedar Hall jauh lebih besar dan mahal." },
    { q: "How much will Mr. Sadeghi most likely pay for the room for one day?", opts: ["$495", "$550", "$990", "$270"], explain: "Birch Room $550 dikurangi diskon 10% karena dipesan lebih dari 60 hari sebelumnya = $495. $990 dan $270 adalah harga Cedar Hall dan Aspen Room setelah diskon." },
    { q: "According to Ms. Brandt, what will happen if the deposit arrives after 24 January?", opts: ["The room may be booked by someone else.", "The discount will be canceled.", "Lunch will no longer be available.", "The deposit will increase to 25 percent."], explain: "'We must receive it by 24 January, or the room will be released to other clients.'" },
  ]),
];

export const toeicBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7Single, ...part7Multiple],
  taskGroups: [
    { name: "Listening", tasks: [P1, P2, P3, P4] },
    { name: "Reading", tasks: [P5, P6, P7S, P7M] },
  ],
  taskAlias: {
    "Part 7: Reading Comprehension": P7S,
    "Part 7: Multiple passages": P7M,
  },
};
