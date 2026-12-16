import type { Exam } from "./types";
import * as K from "./bank/a2-key";
import * as P from "./bank/b1-preliminary";

/**
 * Cambridge English A2 Key dan B1 Preliminary (versi umum; versi for Schools
 * formatnya sama). Format, waktu, dan skala nilai dari cambridgeenglish.org
 * (lihat `sources`). Soal ditulis sendiri meniru jenis tugas resmi, bukan
 * salinan soal contoh resmi. Nama tugas dan pembuat soal diambil dari berkas
 * bank masing-masing supaya Bank soal menggabungkannya dengan benar.
 */

const { KEY } = K;
const { PET } = P;

// ================= A2 KEY =================

const petsText = `Our pets

A  Nina
I've got a rabbit called Snowy. She lives in the garden in a big wooden house that my dad built. I clean it every Saturday. Snowy doesn't like being picked up, but she loves eating carrots from my hand.

B  Leo
My dog, Max, is twelve years old, so he's quite old now. He sleeps a lot, but he still enjoys a short walk in the park every evening. When I'm doing my homework, he always lies under my desk.

C  Jess
I have two goldfish. I wanted a cat, but my brother is allergic to them. The fish are easy to look after; I just give them food twice a day. My friends think fish are boring, but I like watching them swim.`;
const petsOpts = ["A (Nina)", "B (Leo)", "C (Jess)"];

const robots = `The boy who builds robots

When Arif Rahman was ten, he found an old radio in his grandfather's garage and took it apart to see how it worked. "I couldn't put it back together," he laughs, "but I wanted to understand everything inside."

Now fifteen, Arif builds small robots from things other people throw away. His best one can pick up rubbish from the floor and put it in a bin. It took him six months to make, and he used parts from old toys and a broken computer.

Last year Arif's robot won second prize in a national science competition. The prize was a visit to a technology company in London, where engineers showed him their newest machines. "It was the best day of my life," he says. Arif wants to study engineering at university, and he already gives free robot-building classes to younger children at his school.`;

const farm =
  "Welcome to Hilltop Farm. Before we start the tour, here's some information. The tour lasts ninety minutes, and we finish at the farm shop, where you can buy fresh milk and cheese. Please don't give food to the animals, because they have a special diet. Today you'll meet our oldest horse, Blackie. He's twenty-eight years old! And if you want to come back another day, we're open every day except Monday.";

const camping =
  "Boy: Mum, can I go camping with Tom's family next weekend? Woman: Where are they going? Boy: To a campsite near the lake, about an hour from here. Woman: How are you getting there? Boy: Tom's dad's driving. We're leaving on Friday after school and coming back on Sunday. Woman: Have you got a sleeping bag? Yours is too small now. Boy: I can borrow Tom's brother's. He's not going. Woman: OK then, but you must take your raincoat. It's going to be wet on Saturday.";

const birthday =
  "Boy: Happy birthday for last week! Did you get some nice presents? Girl: Yes, thanks. My brother gave me a book about football, but I already had it, so I changed it for a T-shirt. Boy: Good idea. And your grandparents? Girl: They gave me some money. I'm going to buy a new bag with it. And my aunt gave me a watch, which I'm wearing now!";
const birthdayOpts = ["A. a bag", "B. a book", "C. a camera", "D. a computer game", "E. flowers", "F. money", "G. a T-shirt", "H. a watch"];

export const a2Key: Exam = {
  id: "a2-key",
  lang: "inggris",
  name: "Cambridge A2 Key",
  fullName: "A2 Key (dulu Key English Test, KET)",
  org: "Cambridge University Press & Assessment",
  level: "CEFR A2 (Cambridge English Scale 120–150; skor 100–119 diberi sertifikat A1)",
  about:
    "Sertifikat bahasa Inggris tingkat dasar yang berlaku seumur hidup. Ujian ini menunjukkan kamu bisa memakai bahasa Inggris sederhana sehari-hari: membaca pengumuman dan pesan pendek, menulis email singkat, dan mengobrol tentang diri sendiri. Cocok sebagai sertifikat pertama sebelum B1 Preliminary. Ada versi umum dan A2 Key for Schools dengan format yang sama. Di Jalur belajar Tutur, A2 Key juga dipakai sebagai target tahap A1, karena skor 100–119 tetap mendapat sertifikat level A1.",
  format: [
    { name: "Reading and Writing", time: "1 jam", items: "32 soal, 7 bagian", tasks: "Part 1–5 membaca: enam teks pendek, menjodohkan dengan tiga teks, bacaan panjang, rumpang pilihan ganda, rumpang terbuka. Part 6 email atau catatan minimal 25 kata; Part 7 cerita bergambar minimal 35 kata" },
    { name: "Listening", time: "sekitar 30 menit (termasuk 6 menit memindahkan jawaban)", items: "25 soal, 5 bagian", tasks: "Dialog pendek dengan pilihan gambar, melengkapi catatan, dialog panjang pilihan ganda, potongan pendek (inti), menjodohkan; setiap rekaman diputar dua kali" },
    { name: "Speaking", time: "8–10 menit per pasangan (13–15 menit bila bertiga)", items: "2 bagian", tasks: "Part 1 wawancara tentang diri sendiri; Part 2 diskusi berpasangan tentang gambar: suka atau tidak, dan alasannya" },
  ],
  scoring: [
    "Bobot nilai: Reading and Writing 50%, Listening 25%, Speaking 25%. Writing Part 6 dan Part 7 masing-masing maksimal 15 nilai.",
    "Setiap keterampilan diberi skor sendiri pada Cambridge English Scale, dan skor keseluruhan adalah rata-ratanya.",
    "Grade A 140–150 (sertifikat setara B1), Grade B 133–139 dan Grade C 120–132 (A2). Dulu ketiga grade ini disebut Pass with Distinction, Pass with Merit, dan Pass.",
    "Skor 100–119 tetap mendapat sertifikat level A1. Itu sebabnya A2 Key juga menjadi target tahap A1 di Jalur. Skor 80–99 hanya tercantum di Statement of Results, tanpa sertifikat.",
    "Hasil ujian digital biasanya keluar 5–10 hari kerja; versi kertas sekitar 4–6 minggu.",
  ],
  tips: [
    "Reading Part 1: pengumuman dan pilihan jawaban jarang memakai kata yang sama. Cari makna yang sama, bukan kata yang sama.",
    "Part 5 (open cloze) biasanya menguji kata kecil: preposisi (in, at, for), kata bantu (do, have, was), dan penghubung (but, because).",
    "Writing Part 6: bahas ketiga poin dan pakai salam pembuka serta penutup. Poin yang terlewat langsung mengurangi nilai.",
    "Writing Part 7: ceritakan ketiga gambar berurutan dengan past simple dan penghubung (First, Then, After that, In the end).",
    "Listening: setiap rekaman diputar dua kali. Di Part 2, nama yang dieja huruf demi huruf harus kamu tulis persis.",
    "Speaking Part 2: selalu beri alasan (because…) dan tanya balik pasanganmu (What about you?).",
  ],
  official: { label: "cambridgeenglish.org", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/" },
  sources: [
    { label: "Cambridge English: A2 Key format", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/" },
    { label: "Cambridge English: A2 Key results", url: "https://www.cambridgeenglish.org/exams-and-tests/key/results/" },
  ],
  note: "Soal mengikuti format A2 Key umum; A2 Key for Schools formatnya sama, hanya topiknya untuk pelajar sekolah. Menurut Cambridge, A2 Key versi kertas dihentikan setelah sesi terakhir Desember 2027 dan setelah itu hanya ada versi digital (A2 Key for Schools tetap tersedia dalam dua versi). Gambar di Listening Part 1, Writing Part 7, dan Speaking Part 2 diganti deskripsi tulisan.",
  parts: [
    {
      id: "reading",
      section: "Reading and Writing",
      title: "Reading Part 1–3: teks pendek, menjodohkan, bacaan panjang",
      instructions: "Baca setiap teks, lalu pilih jawaban yang benar.",
      minutes: 15,
      questions: [
        ...K.choose(KEY.R1, 2, { passage: "SPORTS CENTRE\nTennis courts must be booked one day before you play." }, [
          ["What does the notice say?", ["You can't play tennis without booking first.", "You can only play tennis for one day.", "The tennis courts are closed today."], "Must be booked one day before = harus dipesan sehari sebelumnya."],
        ]),
        ...K.choose(KEY.R1, 2, { passage: "Hi Dad,\nFootball practice has finished early. Can you collect me at 4 instead of 5? I'll wait by the main gate.\nJosh" }, [
          ["Josh wants his dad to", ["come for him an hour earlier", "take him to football practice", "meet him inside the sports hall"], "Collect me at 4 instead of 5 = jemput satu jam lebih awal, di gerbang utama."],
        ]),
        ...K.choose(KEY.R1, 2, { passage: "SALE\nAll jeans £20\nBuy two pairs, get a free T-shirt" }, [
          ["What does the notice say?", ["If you buy two pairs of jeans, you get a T-shirt too.", "T-shirts cost £20 each.", "You can only buy two pairs of jeans."], "Buy two pairs, get a free T-shirt = beli dua celana, dapat kaus gratis."],
        ]),
        K.pick(KEY.R2, 2, { passage: petsText }, "Whose pet lives outside?", petsOpts, 0, "Kelinci Nina tinggal di rumah kayu di kebun."),
        K.pick(KEY.R2, 2, { passage: petsText }, "Who couldn't have the pet they wanted?", petsOpts, 2, "Jess ingin kucing, tetapi kakaknya alergi."),
        K.pick(KEY.R2, 2, { passage: petsText }, "Whose pet keeps them company while they study?", petsOpts, 1, "Anjing Leo selalu berbaring di bawah mejanya saat ia mengerjakan PR."),
        ...K.choose(KEY.R3, 2, { passage: robots }, [
          ["What happened when Arif took the radio apart?", ["He wasn't able to put it back together.", "His grandfather was angry with him.", "He made his first robot from it."], "I couldn't put it back together."],
          ["What does the text say about Arif's best robot?", ["It was made from old things.", "It can clean windows.", "It took him one month to build."], "Ia memakai bagian mainan lama dan komputer rusak; butuh enam bulan, dan robotnya memungut sampah."],
          ["What was Arif's prize?", ["a trip to see a company", "a new computer", "a place at university"], "The prize was a visit to a technology company in London."],
        ]),
      ],
    },
    {
      id: "use",
      section: "Reading and Writing",
      title: "Reading Part 4–5: rumpang pilihan ganda dan rumpang terbuka",
      instructions: "Pilih kata yang tepat untuk tiap rumpang, lalu isi rumpang terbuka dengan satu kata.",
      minutes: 8,
      questions: [
        K.cloze(
          2,
          "The giraffe is the [0] animal in the world. Its neck can be two metres long, but it only has seven bones in it, the [1] number as a human neck.",
          [
            ["tallest", "biggest", "heaviest"],
            ["same", "equal", "like"],
          ],
          "Jerapah hewan paling tinggi (tallest); yang terbesar dan terberat adalah paus biru. The same number as = jumlah yang sama dengan.",
        ),
        K.cloze(
          2,
          "Many people in Britain [0] a cup of tea in the afternoon. The idea of 'afternoon tea' started in the 1840s, when a duchess often felt hungry [1] lunch and dinner.",
          [
            ["enjoy", "spend", "pass"],
            ["between", "during", "among"],
          ],
          "Enjoy a cup of tea = menikmati secangkir teh. Between lunch and dinner = di antara dua waktu makan.",
        ),
        K.open(2, "I'm sorry I didn't reply ___ your message yesterday.", "to", "Reply to + pesan/orang."),
        K.open(2, "We're going to the beach tomorrow. ___ you like to come with us?", "Would", "Ajakan sopan: Would you like to…?"),
        K.open(2, "My brother can't swim, ___ he loves playing on the beach.", "but", "Dua hal yang berlawanan: but."),
      ],
    },
    {
      id: "writing",
      section: "Reading and Writing",
      title: "Writing Part 6–7: email pendek dan cerita bergambar",
      instructions: "Tulis email minimal 25 kata, lalu cerita minimal 35 kata.",
      minutes: 20,
      questions: [
        K.guided(
          2,
          "Your English friend, Kim, has invited you to a party at her house next Saturday. Write an email to Kim.",
          ["say thank you for the invitation", "ask what time the party starts", "offer to bring something"],
          "Hi Kim,\nThank you for inviting me to your party! I'd love to come. What time does it start? I can bring some snacks or my speaker for music if you want.\nSee you on Saturday,\nAyu",
        ),
        K.story(
          2,
          [
            "A girl, Rosa, is painting a picture of a tree in the garden.",
            "It starts to rain, and she runs inside. The painting is still outside.",
            "Rosa's painting has strange colours from the rain, and it wins a prize at school.",
          ],
          "One sunny afternoon, Rosa was painting a tree in her garden. Suddenly, it started to rain, so she ran into the house, but she forgot her picture. When she went back, the colours were all different. She took it to school anyway, and it won first prize!",
        ),
      ],
    },
    {
      id: "listening",
      section: "Listening",
      title: "Listening Part 1–5",
      instructions: "Dengarkan setiap rekaman (boleh diputar dua kali seperti ujian aslinya), lalu jawab.",
      minutes: 15,
      questions: [
        ...K.choose(KEY.L1, 2, { audio: "Woman: Excuse me, how much are these apples? Man: They're forty pence each, or a pound for three. Woman: OK, I'll take six, please. Man: That's two pounds, then." }, [
          ["How much does the woman pay?", ["£2", "£1.20", "£2.40"], "Satu pound untuk tiga apel, jadi enam apel = £2. Harga satuan 40p akan menjadi £2.40."],
        ]),
        ...K.choose(KEY.L1, 2, { audio: "Girl: Have you seen my phone? I think I left it in the kitchen. Boy: It's not there. I've just been in the kitchen. Is it in your bag? Girl: No… oh, here it is, under the sofa cushion! Boy: You always lose it." }, [
          ["Where was the girl's phone?", ["under a cushion on the sofa", "in the kitchen", "in her bag"], "Here it is, under the sofa cushion!"],
        ]),
        K.notes(2, farm, "Hilltop Farm tour\nThe tour finishes at the farm ___", "shop", "We finish at the farm shop."),
        K.notes(2, farm, "Blackie the horse is ___ years old.", "28", "He's twenty-eight years old.", ["twenty-eight", "twenty eight"]),
        ...K.choose(KEY.L3, 2, { audio: camping }, [
          ["When will the boys come home?", ["on Sunday", "on Friday", "on Saturday"], "Berangkat Jumat sepulang sekolah, coming back on Sunday."],
          ["What does the mother tell the boy to take?", ["a raincoat", "a sleeping bag", "a tent"], "You must take your raincoat. Kantong tidur dipinjam dari kakak Tom."],
        ]),
        ...K.choose(KEY.L4, 2, { audio: "I usually read novels, but this one is different. It tells you how to grow vegetables on a balcony, with lots of photos and simple instructions. I've already planted some tomatoes!" }, [
          ["You hear a man talking about a book. What kind of book is it?", ["a gardening book", "a cookbook", "a story"], "Buku cara menanam sayur di balkon: buku berkebun."],
        ]),
        ...K.choose(KEY.L4, 2, { audio: "I've just finished my last exam! I've studied so hard for weeks, and now I can relax for the whole summer. I can't stop smiling." }, [
          ["You hear a girl talking about her day. How does she feel?", ["happy and relaxed", "worried", "tired and bored"], "Ujian terakhir selesai dan ia tak berhenti tersenyum."],
        ]),
        K.pick(KEY.L5, 2, { audio: birthday }, "What did the girl get from her brother in the end?", birthdayOpts, 6, "Buku sepak bola sudah ia punya, so I changed it for a T-shirt."),
        K.pick(KEY.L5, 2, { audio: birthday }, "What did the girl get from her grandparents?", birthdayOpts, 5, "They gave me some money. Tas baru akan ia beli dengan uang itu."),
      ],
    },
    {
      id: "speaking",
      section: "Speaking",
      title: "Speaking Part 1–2",
      instructions: "Jawab keras-keras seperti di depan examiner. Rekam suaramu bila bisa.",
      minutes: 8,
      questions: [
        K.interview(2, "What's your favourite food? Why do you like it?", "My favourite food is fried rice. My mum makes it every Sunday with egg and chicken. I like it because it's tasty and it reminds me of home."),
        K.interview(2, "Now, please tell me something about your best friend."),
        K.discuss(
          2,
          "hobbies",
          ["reading", "playing computer games", "cooking", "playing music", "drawing"],
          "Which of these hobbies do you like best? Why?",
          "I really like reading, because I can learn new things and it's relaxing. I don't like cooking very much, because I'm not good at it! What about you? Do you like playing computer games? … I like playing music too. I play the guitar with my friends. But reading is my favourite.",
        ),
      ],
    },
  ],
};

// ================= B1 PRELIMINARY =================

const museums = `Museums in the city

A  Science Discovery Centre
Over 200 hands-on experiments for all ages. Café and gift shop. Open every day 10 am – 6 pm. Free for under-5s.

B  City Art Gallery
Paintings from the 15th century to today. Free entry. Guided tours in English and French at 11 am and 3 pm. No photos allowed.

C  Railway Museum
Climb aboard real steam trains and see how railways changed the world. A ride on our miniature railway around the gardens is included in the ticket.

D  Fashion Museum
Three hundred years of clothes, from royal dresses to trainers. Visitors can try on copies of historical costumes.

E  Natural History Museum
Dinosaurs, rocks and a living butterfly house. Talks by scientists about their research every Thursday evening. Booking essential for talks.

F  Toy Museum
Toys from the last two hundred years in a small, quiet building. Perfect for older visitors who want to remember their childhood.`;
const museumsOpts = ["A. Science Discovery Centre", "B. City Art Gallery", "C. Railway Museum", "D. Fashion Museum", "E. Natural History Museum", "F. Toy Museum"];
const MUSEUM = "Read the descriptions. Which museum (A–F) would be the most suitable for this person?";

const runner = `The oldest runner in our town

Every Sunday morning, my grandfather, George, puts on his running shoes and heads to the park. He is eighty-one, and last month he completed his fifth half-marathon.

He only started running at seventy. "The doctor told me I needed more exercise," he explains, "so I tried walking, but it was too slow and boring. One day I started jogging a little, and I just kept going."

At first, the family were worried. My mum thought he would hurt himself, and she wanted him to join a gentle exercise class instead. But Grandad was determined. He found a running club that welcomes people of all ages, and the members helped him plan a sensible training programme.

Now he says running has given him much more than fitness. "I've made friends of every age. Some of them are younger than my grandchildren!" he laughs. "And when I cross the finish line, I feel I can still do anything."`;

const firstJob = `When I was sixteen, I got a summer job at a busy seaside café. I thought it would be easy. [1] On my first day, I dropped two plates and gave three customers the wrong orders.

The manager, Rosa, was very patient with me. [2] By the end of the summer, I could carry four plates at once, and I'd saved enough money for a new laptop.`;
const firstJobOpts = [
  "A. I soon discovered that I was wrong.",
  "B. She showed me some simple ways to remember orders.",
  "C. The café was closed for most of the summer.",
  "D. I have never enjoyed working with people.",
];

const pool =
  "Good morning. I'm the manager of the new Parkside Swimming Centre, and I'd like to give you some information before we open. The centre opens on the first of June. The pool is open from six in the morning until ten at night. Children under eight must be with an adult at all times. Swimming lessons for beginners are on Tuesday and Thursday evenings. A monthly ticket costs twenty-five pounds, but students pay only eighteen. To join, you'll need to bring a passport photo.";

const author =
  "Presenter: With me today is Sophie Lane, who has just written her first book at the age of fifteen. Sophie, what's the book about? Sophie: It's an adventure story about a girl who finds a secret door in her school library. I got the idea when I was helping in our real school library last year. Presenter: How long did it take to write? Sophie: About a year. I wrote every evening for an hour, after my homework. Sometimes I didn't feel like it, but my English teacher said the only way to finish a book is to write a little every day, so I did. Presenter: And what did your friends think? Sophie: They were surprised! I hadn't told anyone except my family. Now they all want to be characters in the next book!";

export const b1Preliminary: Exam = {
  id: "b1-preliminary",
  lang: "inggris",
  name: "Cambridge B1 Preliminary",
  fullName: "B1 Preliminary (dulu Preliminary English Test, PET)",
  org: "Cambridge University Press & Assessment",
  level: "CEFR B1 (Cambridge English Scale 140–170; skor 120–139 diberi sertifikat A2)",
  about:
    "Sertifikat bahasa Inggris tingkat menengah yang berlaku seumur hidup. Ujian ini menunjukkan kamu bisa memakai bahasa Inggris untuk keperluan sehari-hari di sekolah, kerja, dan perjalanan: membaca artikel dan pengumuman, menulis email dan cerita pendek, serta berdiskusi dan memberi pendapat. Banyak dipakai sebagai syarat program pertukaran, kursus, atau pekerjaan tingkat awal. Ada versi umum dan B1 Preliminary for Schools dengan format yang sama.",
  format: [
    { name: "Reading", time: "45 menit", items: "32 soal, 6 bagian", tasks: "Lima teks pendek, menjodohkan lima orang dengan delapan teks, bacaan panjang pilihan ganda, kalimat yang hilang, rumpang pilihan ganda, rumpang terbuka" },
    { name: "Writing", time: "45 menit", items: "2 tugas", tasks: "Part 1 email wajib (membalas email dengan empat catatan); Part 2 pilih artikel atau cerita. Masing-masing sekitar 100 kata" },
    { name: "Listening", time: "sekitar 30 menit (termasuk 6 menit memindahkan jawaban)", items: "25 soal, 4 bagian", tasks: "Tujuh potongan pendek dengan pilihan gambar, enam dialog pendek (inti dan sikap), melengkapi catatan, wawancara; setiap rekaman diputar dua kali" },
    { name: "Speaking", time: "10–12 menit per pasangan (15–17 menit bila bertiga)", items: "4 bagian", tasks: "Wawancara, mendeskripsikan satu foto sekitar 1 menit, diskusi berpasangan untuk mengambil keputusan, percakapan umum" },
  ],
  scoring: [
    "Bobot nilai sama: Reading, Writing, Listening, dan Speaking masing-masing 25%. Tiap tugas Writing maksimal 20 nilai.",
    "Setiap keterampilan diberi skor sendiri pada Cambridge English Scale, dan skor keseluruhan adalah rata-ratanya.",
    "Grade A 160–170 (sertifikat setara B2), Grade B 153–159 dan Grade C 140–152 (B1). Dulu ketiga grade ini disebut Pass with Distinction, Pass with Merit, dan Pass.",
    "Skor 120–139 tetap mendapat sertifikat level A2. Skor 102–119 hanya tercantum di Statement of Results, tanpa sertifikat.",
    "Hasil ujian digital biasanya keluar 5–10 hari kerja; versi kertas sekitar 4–6 minggu.",
  ],
  tips: [
    "Reading Part 2: garis bawahi tiga syarat tiap orang, lalu cari teks yang memenuhi semuanya. Teks yang cocok sebagian adalah pengecoh.",
    "Reading Part 4: perhatikan kata rujukan di sekitar rumpang (he, they, this, however, instead). Kalimat yang benar harus nyambung ke depan dan ke belakang.",
    "Writing Part 1: jawab keempat catatan. Satu catatan terlewat langsung menurunkan nilai Content.",
    "Writing Part 2: cerita butuh alur dan akhir yang jelas; artikel harus menjawab semua pertanyaan di pengumuman dan menarik untuk pembaca.",
    "Listening Part 3: jawabannya kata yang kamu dengar, dan ejaannya harus benar. Sebelum rekaman diputar, tebak jenis kata yang dibutuhkan (angka, hari, benda).",
    "Speaking Part 2: kalau lupa sebuah kata, jelaskan dengan kata lain (It's a thing you use for…). Teruslah berbicara sekitar satu menit.",
  ],
  official: { label: "cambridgeenglish.org", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/" },
  sources: [
    { label: "Cambridge English: B1 Preliminary format", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/" },
    { label: "Cambridge English: B1 Preliminary results", url: "https://www.cambridgeenglish.org/exams-and-tests/preliminary/results/" },
  ],
  note: "Soal mengikuti format B1 Preliminary umum; B1 Preliminary for Schools formatnya sama, hanya topiknya untuk pelajar sekolah. Gambar di Listening Part 1 dan foto di Speaking Part 2 diganti deskripsi tulisan. Di latihan ini sebagian tugas dipersingkat (misalnya Reading Part 2 dan Part 4 dengan lebih sedikit pilihan).",
  parts: [
    {
      id: "reading",
      section: "Reading",
      title: "Reading Part 1–3: teks pendek, menjodohkan, bacaan panjang",
      instructions: "Baca setiap teks, lalu pilih jawaban yang paling tepat.",
      minutes: 15,
      questions: [
        ...P.choose(PET.R1, 2, { passage: "PARK CAFÉ\nFrom next Monday, we will only accept card payments. Sorry, no cash." }, [
          ["What does the text say?", ["You won't be able to pay with notes and coins from next week.", "The café will be closed next Monday.", "You can only pay by card on Mondays."], "Only accept card payments, no cash = mulai Senin depan tidak menerima uang tunai sama sekali."],
        ]),
        ...P.choose(PET.R1, 2, { passage: "Hi Jess,\nI've left the spare key under the plant pot by the back door. Could you feed the cat at about six? There's food in the cupboard next to the fridge. Thanks!\nAna" }, [
          ["Ana wants Jess to", ["look after her pet", "buy some cat food", "lock the back door"], "Could you feed the cat? Makanannya sudah ada di lemari."],
        ]),
        P.pick(PET.R2, 2, { passage: museums }, `${MUSEUM}\n\nKim wants to hear an expert talk about their work after she finishes her job in the evening.`, museumsOpts, 4, "Natural History Museum: talks by scientists every Thursday evening."),
        P.pick(PET.R2, 2, { passage: museums }, `${MUSEUM}\n\nJosh's son loves trains and wants to go for a ride on one.`, museumsOpts, 2, "Railway Museum: naik kereta mini termasuk dalam tiket."),
        P.pick(PET.R2, 2, { passage: museums }, `${MUSEUM}\n\nElla is studying design. She wants to see what people wore in the past and to dress up herself.`, museumsOpts, 3, "Fashion Museum: pakaian 300 tahun dan pengunjung boleh mencoba kostum."),
        ...P.choose(PET.R3, 2, { passage: runner }, [
          ["Why did George start running?", ["He found walking too dull.", "His family asked him to.", "A friend invited him to a running club.", "He wanted to win a race."], "Disuruh dokter berolahraga, ia coba berjalan, but it was too slow and boring."],
          ["How did George's daughter react at first?", ["She was afraid he might hurt himself.", "She offered to run with him.", "She thought running was a great idea.", "She found a club for him."], "My mum thought he would hurt himself. Klub dicari George sendiri."],
          ["What does George say he has gained from running?", ["new friends and confidence", "a job as a coach", "better results than younger runners", "a closer relationship with his doctor"], "I've made friends of every age… I feel I can still do anything."],
        ]),
      ],
    },
    {
      id: "use",
      section: "Reading",
      title: "Reading Part 4–6: kalimat yang hilang, rumpang pilihan ganda, rumpang terbuka",
      instructions: "Pilih kalimat dan kata yang tepat, lalu isi rumpang terbuka dengan satu kata.",
      minutes: 10,
      questions: [
        P.pick(PET.R4, 2, { passage: firstJob }, P.gapQ(1, "D"), firstJobOpts, 0, "I thought it would be easy, lalu hari pertama berantakan: ternyata ia salah."),
        P.pick(PET.R4, 2, { passage: firstJob }, P.gapQ(2, "D"), firstJobOpts, 1, "She merujuk ke Rosa yang sabar; triknya membuat ia mahir di akhir musim panas."),
        P.cloze(
          2,
          "Our town has [0] a new library, and it has quickly become one of the most popular places to [1] time. As well as books, it has a café and a room where you can [2] free computer classes.",
          [
            ["opened", "begun", "risen", "raised"],
            ["spend", "lose", "give", "put"],
            ["attend", "assist", "visit", "follow"],
          ],
          "Open a library = membuka perpustakaan. Spend time = menghabiskan waktu. Attend classes = mengikuti kelas; assist berarti membantu.",
        ),
        P.open(2, "I'm not used ___ getting up so early.", "to", "Be used to + -ing = terbiasa."),
        P.open(2, "Have you finished your homework ___?", "yet", "Pertanyaan present perfect di akhir kalimat: yet."),
        P.open(2, "The concert was cancelled ___ of the storm.", "because", "Because of + kata benda."),
      ],
    },
    {
      id: "writing",
      section: "Writing",
      title: "Writing Part 1 dan Part 2",
      instructions: "Tulis email dengan keempat catatan, lalu satu cerita. Masing-masing sekitar 100 kata.",
      minutes: 45,
      questions: [
        P.email(
          2,
          "your English friend, Max",
          "Max",
          "Hi!\nGuess what? My family is moving to your town next month, and I'll be starting at your school in September! (1) What's the school like? (2) Is there anything I should bring on the first day? (3) I love sport, so are there any good clubs? (4)\nSee you soon,\nMax",
          ["Great news!", "Tell Max", "Yes, explain", "Suggest…"],
          "Hi Max,\nThat's great news! I'm so happy you're coming here.\nOur school is quite big, but the teachers are friendly and the students are nice. The best thing is the huge sports field behind the main building.\nOn the first day, bring your timetable and some money for lunch, because the canteen doesn't take cards. You'll also need a PE kit.\nThere's a football club on Tuesdays and a basketball club on Fridays. I'm in the basketball club, so you could join with me. We could also meet before school starts.\nSee you soon,\nBagas",
        ),
        P.story(
          2,
          "I was walking home when I saw something strange in the sky.",
          "I was walking home when I saw something strange in the sky. It was a bright green light, and it was moving very slowly above the trees.\nAt first, I thought it was a plane, but it didn't make any noise. I took out my phone to film it, but my hands were shaking. Then the light suddenly stopped right above my head.\nI was so scared that I started running. When I got home, I told my dad everything. He laughed and showed me the news on his laptop. Some students from the university had been testing a new drone with green lights!",
        ),
      ],
    },
    {
      id: "listening",
      section: "Listening",
      title: "Listening Part 1–4",
      instructions: "Dengarkan setiap rekaman (boleh diputar dua kali seperti ujian aslinya), lalu jawab.",
      minutes: 15,
      questions: [
        ...P.choose(PET.L1, 2, { audio: "Man: What's for dinner tonight? Woman: I was going to make fish, but the shop didn't have any left. So I'm making chicken curry. Man: Great. Shall I make a salad too? Woman: Yes, please." }, [
          ["What will the woman cook tonight?", ["chicken curry", "fish", "a salad"], "Ikan habis di toko, jadi kari ayam. Salad dibuat oleh si laki-laki."],
        ]),
        ...P.choose(PET.L1, 2, { audio: "Woman: Did you find your keys? Man: Yes, finally. I thought I'd left them in the car, and then I looked in my jacket pocket. In the end, they were in the front door! I'd left them there when I came home. Woman: Oh dear." }, [
          ["Where were the man's keys?", ["in the front door", "in the car", "in his jacket pocket"], "In the end, they were in the front door. Mobil dan saku jaket hanya tempat yang ia periksa."],
        ]),
        ...P.choose(PET.L2, 2, { audio: "Boy: Is that your new phone? Girl: Yes. The camera's amazing, but the battery doesn't last long at all. I have to charge it twice a day. Boy: That's annoying. Girl: It is. I'm thinking of taking it back to the shop." }, [
          ["You will hear two friends talking about a new phone. What does the girl think of it?", ["She is unhappy with the battery.", "She doesn't like the camera.", "She thinks the screen is too small."], "Kameranya dipuji; masalahnya baterai yang cepat habis."],
        ]),
        ...P.choose(PET.L2, 2, { audio: "Woman: I thought you were away until Sunday. Man: So did I! The hotel was lovely and the weather was fine, but my boss called on Thursday. There was a problem at work, so I had to come back. Woman: What a pity." }, [
          ["You will hear a man telling a friend about a trip. Why did he come home early?", ["because of a problem at work", "because of the weather", "because the hotel was bad"], "Hotel dan cuaca baik; atasannya menelepon karena ada masalah di kantor."],
        ]),
        P.notes(2, pool, "Parkside Swimming Centre\nOpening date: ___ June", "1", "The centre opens on the first of June.", ["1st", "first", "the first"]),
        P.notes(2, pool, "Lessons for beginners: Tuesday and ___ evenings", "Thursday", "Swimming lessons… on Tuesday and Thursday evenings."),
        P.notes(2, pool, "Monthly ticket for students: £___", "18", "Harga umum £25, pelajar hanya £18.", ["eighteen"]),
        ...P.choose(PET.L4, 2, { audio: author }, [
          ["Where did Sophie get the idea for her story?", ["from helping in a library", "from a dream she had", "from a film she saw"], "I got the idea when I was helping in our real school library."],
          ["Why did Sophie write every day?", ["Her teacher advised her to.", "Her parents told her to.", "She had a deadline from a publisher."], "My English teacher said the only way to finish a book is to write a little every day."],
        ]),
      ],
    },
    {
      id: "speaking",
      section: "Speaking",
      title: "Speaking Part 1–4",
      instructions: "Jawab keras-keras seperti di depan examiner. Rekam suaramu bila bisa.",
      minutes: 10,
      questions: [
        P.interview(2, "What do you like most about your school or job?"),
        P.photo(
          2,
          "people at a train station",
          "a busy train station; a young woman with a big suitcase is looking at the departures board, a man is drinking coffee on a bench and some people are getting off a train",
          "This photo shows a busy train station. On the left, there's a young woman with a big suitcase. She's looking at the board, so I think she's checking the time of her train. Maybe she's going on holiday. In the middle, a man is sitting on a bench and drinking coffee. He looks quite relaxed. In the background, some people are getting off a train, and they're carrying bags. It's probably the morning, because everyone looks busy. I think it's a big city station.",
        ),
        P.collab(2, "A student wants to make some extra money during the school holidays.", ["working in a café", "babysitting", "washing cars", "selling old clothes online", "teaching children to swim"], "which would be the best job for a student."),
        P.chat(2, "Do you think it's a good idea for students to have a part-time job? Why or why not?"),
      ],
    },
  ],
};
