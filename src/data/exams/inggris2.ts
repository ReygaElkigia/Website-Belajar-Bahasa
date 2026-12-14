import type { Exam, PracticePart, Question } from "./types";
import { gap, mc } from "./build";

/**
 * Ujian bahasa Inggris tambahan: TOEFL ITP, TOEIC, Cambridge B2 First, dan
 * Duolingo English Test. Format dari situs penyelenggara (lihat `sources`);
 * soal ditulis sendiri meniru jenis tugasnya.
 */

/** Written Expression: bagian dalam [kurung siku] adalah pilihan; opsi pertama yang salah. */
const errorId = (sentence: string, opts: string[], explain: string): Question =>
  mc({
    task: "Written Expression",
    passage: sentence,
    prompt: "Bagian bertanda [ ] mana yang salah dan harus diperbaiki?",
    opts,
    explain,
  });

const itpTalk =
  "Narrator: Listen to part of a lecture in a geology class. Professor: Today I want to talk about geysers. A geyser is a hot spring that sends water and steam into the air from time to time. For a geyser to form, three things are needed. These are a supply of water, a source of heat deep underground, and a narrow system of cracks in the rock. Rainwater seeps down through the cracks and is heated by hot rock. Because the cracks are so narrow, the water cannot rise easily, so pressure builds up until the water bursts out at the surface. About half of the world's geysers are found in Yellowstone National Park in the United States.";

const itpReading = `The Monarch Butterfly Migration

Each autumn, millions of monarch butterflies leave Canada and the northern United States and fly as far as 4,000 kilometres to the mountains of central Mexico. No single butterfly makes the round trip. The monarchs that fly south in autumn are the great-grandchildren of those that left Mexico the previous spring.

Scientists have long wondered how insects that have never made the journey find their way. Research suggests that monarchs use the position of the sun as a compass, correcting for the time of day with an internal clock located in their antennae. On cloudy days, they may also rely on the Earth's magnetic field.

The migration is now under threat. Milkweed, the only plant on which monarch caterpillars feed, has disappeared from large areas of farmland. In response, many communities have begun planting milkweed in gardens and along roadsides.`;

export const toeflItp: Exam = {
  id: "toefl-itp",
  lang: "inggris",
  name: "TOEFL ITP",
  fullName: "TOEFL ITP (Institutional Testing Program) Level 1",
  org: "ETS (Educational Testing Service)",
  level: "Skor 310 sampai 677",
  about:
    "Tes institusional berbentuk pilihan ganda yang diselenggarakan oleh kampus atau lembaga, bukan pendaftaran perorangan. Di Indonesia sering dipakai untuk syarat masuk atau lulus kuliah, penempatan kelas, dan seleksi beasiswa dalam negeri. Skornya berlaku di lembaga yang menerimanya.",
  format: [
    { name: "Listening Comprehension", time: "35 menit", items: "50 soal", tasks: "Percakapan pendek, percakapan panjang, dan ceramah singkat; audio diputar sekali" },
    { name: "Structure and Written Expression", time: "25 menit", items: "40 soal", tasks: "Melengkapi kalimat dan menemukan bagian kalimat yang salah" },
    { name: "Reading Comprehension", time: "55 menit", items: "50 soal", tasks: "Beberapa teks akademik pendek dengan soal ide pokok, detail, kosakata, dan rujukan" },
  ],
  scoring: [
    "Total 140 soal dalam 115 menit. Setiap bagian diberi skor skala (Listening dan Structure 31 sampai 68, Reading 31 sampai 67), lalu dijumlahkan dan dikonversi menjadi skor total 310 sampai 677.",
    "Tidak ada pengurangan nilai untuk jawaban salah, jadi jangan biarkan soal kosong.",
    "Versi digital Level 1 punya tes Speaking opsional sekitar 15 menit (4 tugas) dengan skor terpisah.",
  ],
  tips: [
    "Di percakapan pendek, jawaban biasanya ada pada ucapan pembicara kedua. Waspadai pilihan yang hanya mengulang kata yang terdengar mirip.",
    "Structure sering menguji subjek dan kata kerja yang hilang, klausa relatif, dan bentuk paralel. Cek dulu apakah kalimat sudah punya subjek dan kata kerja utama.",
    "Di Written Expression, periksa kesesuaian subjek dan kata kerja, bentuk kata (adjective atau adverb), serta bentuk jamak.",
    "Reading memakan waktu paling lama: sekitar satu menit per soal. Baca pertanyaan dulu, lalu cari bagian teks yang relevan.",
  ],
  official: { label: "ets.org/toefl/itp", url: "https://www.ets.org/toefl/itp.html" },
  sources: [{ label: "ETS: TOEFL ITP test content", url: "https://www.ets.org/content/ets-org/language-master/en/home/toefl/itp/test-content.html" }],
  parts: [
    {
      id: "listening",
      section: "Listening Comprehension",
      title: "Percakapan pendek, percakapan panjang, dan ceramah",
      instructions: "Dengarkan audio, lalu pilih jawaban terbaik. Di ujian asli, audio hanya diputar sekali.",
      minutes: 8,
      questions: [
        mc({
          task: "Short conversation",
          audio: "Man: I can't believe how long this line is. Woman: You should have bought your tickets online like I did. Narrator: What does the woman imply?",
          prompt: "What does the woman imply?",
          opts: ["The man could have avoided waiting.", "She is also waiting in the line.", "The tickets are sold out.", "The website is not working."],
          explain: "'You should have bought…' berarti seharusnya pria itu membeli daring, jadi ia tidak perlu antre.",
        }),
        mc({
          task: "Short conversation",
          audio: "Woman: Are you going to Professor Lee's review session tonight? Man: I wouldn't miss it for the world. Narrator: What does the man mean?",
          prompt: "What does the man mean?",
          opts: ["He will definitely attend.", "He is not sure about the time.", "He has to travel tonight.", "He missed the last session."],
          explain: "Ungkapan 'I wouldn't miss it for the world' berarti pasti datang.",
        }),
        mc({
          task: "Short conversation",
          audio: "Man: Could you lend me your notes from Monday's chemistry class? Woman: I would if I hadn't left them in the lab. Narrator: What does the woman mean?",
          prompt: "What does the woman mean?",
          opts: ["She does not have her notes with her.", "She did not attend the class.", "She will meet him in the lab.", "She already lent the notes to someone."],
          explain: "Kalimat pengandaian 'I would if I hadn't left them' menunjukkan catatannya tertinggal di lab.",
        }),
        mc({
          task: "Longer conversation",
          audio:
            "Woman: Hi Tom, did you hear that the library is changing its hours? Man: No, what's happening? Woman: Starting next month, it will close at ten instead of midnight on weekdays. Man: That's a problem. I usually study there late because my apartment is so noisy. Woman: The student centre will stay open until one, though. They're adding more study tables there. Man: Oh, good. I'll try that instead.",
          prompt: "Why is the man worried about the change?",
          opts: ["He often studies late in the library.", "He works at the library.", "He lives far from campus.", "He needs to return some books."],
        }),
        mc({
          task: "Longer conversation",
          audio:
            "Woman: Hi Tom, did you hear that the library is changing its hours? Man: No, what's happening? Woman: Starting next month, it will close at ten instead of midnight on weekdays. Man: That's a problem. I usually study there late because my apartment is so noisy. Woman: The student centre will stay open until one, though. They're adding more study tables there. Man: Oh, good. I'll try that instead.",
          prompt: "What will the man probably do?",
          opts: ["Study at the student centre.", "Move to a quieter apartment.", "Complain to the library.", "Study in the morning."],
        }),
        mc({
          task: "Talk",
          audio: itpTalk,
          prompt: "What is the main topic of the talk?",
          opts: ["How geysers form", "The history of Yellowstone National Park", "Why rainwater is clean", "The dangers of volcanoes"],
        }),
        mc({
          task: "Talk",
          audio: itpTalk,
          prompt: "According to the professor, why does pressure build up underground?",
          opts: ["The cracks in the rock are narrow.", "The water is too cold to move.", "There is too much rain.", "The rock is soft."],
        }),
      ],
    },
    {
      id: "structure",
      section: "Structure and Written Expression",
      title: "Structure dan Written Expression",
      instructions: "Structure: pilih kata atau frasa yang melengkapi kalimat. Written Expression: pilih bagian yang salah.",
      minutes: 6,
      questions: [
        mc({
          task: "Structure",
          prompt: "_______ in 1869, the Suez Canal shortened the sea route between Europe and Asia.",
          opts: ["Opened", "It opened", "Was opened", "When it opening"],
          explain: "Kalimat utama sudah lengkap (the Suez Canal shortened…), jadi bagian depan cukup frasa partisip: 'Opened in 1869,'.",
        }),
        mc({
          task: "Structure",
          prompt: "The first successful vaccine _______ by Edward Jenner in 1796.",
          opts: ["was developed", "developing", "it was developed", "to develop"],
          explain: "Kalimat butuh kata kerja utama dalam bentuk pasif: 'was developed by…'.",
        }),
        mc({
          task: "Structure",
          prompt: "Honeybees communicate the location of food _______ a series of movements called a dance.",
          opts: ["by performing", "they perform", "performed", "and performing"],
          explain: "Setelah klausa lengkap, 'by + -ing' menjelaskan caranya.",
        }),
        mc({
          task: "Structure",
          prompt: "Not until the invention of the telescope _______ the moons of Jupiter.",
          opts: ["did astronomers observe", "astronomers observed", "astronomers did observe", "observed astronomers"],
          explain: "Kalimat yang diawali 'Not until…' memakai inversi: kata bantu (did) sebelum subjek.",
        }),
        mc({
          task: "Structure",
          prompt: "The more carefully a scientist records data, _______ the results are likely to be.",
          opts: ["the more reliable", "more reliable", "the most reliable", "reliable more"],
          explain: "Pola perbandingan ganda: 'The more…, the more…'.",
        }),
        errorId(
          "The Pacific Ocean, [which covering] about one-third [of the Earth's surface], [is the largest] of the [world's oceans].",
          ["which covering", "of the Earth's surface", "is the largest", "world's oceans"],
          "Klausa relatif butuh kata kerja lengkap: 'which covers'.",
        ),
        errorId(
          "Each of the [students] in the program [are required] to complete [a research project] [before graduating].",
          ["are required", "students", "a research project", "before graduating"],
          "Subjeknya 'Each', yang tunggal, jadi kata kerjanya 'is required'.",
        ),
        errorId(
          "Early settlers built their houses [close] to rivers [because] water was [easy] available [for drinking].",
          ["easy", "close", "because", "for drinking"],
          "Yang diterangkan adalah adjective 'available', jadi perlu adverb: 'easily available'.",
        ),
        errorId(
          "Coffee plants grow [best] in regions [that have] warm temperatures, [plenty] rainfall, and [rich soil].",
          ["plenty", "best", "that have", "rich soil"],
          "'Plenty' perlu 'of' sebelum kata benda: 'plenty of rainfall'.",
        ),
        errorId(
          "The museum's new exhibit [includes] paintings, sculptures, and [photographed] taken [by local] [artists].",
          ["photographed", "includes", "by local", "artists"],
          "Daftar harus paralel (kata benda): 'paintings, sculptures, and photographs'.",
        ),
      ],
    },
    {
      id: "reading",
      section: "Reading Comprehension",
      title: "Reading: The Monarch Butterfly Migration",
      instructions: "Baca teks, lalu jawab pertanyaannya.",
      minutes: 8,
      questions: [
        mc({ task: "Main idea", passage: itpReading, prompt: "What is the passage mainly about?", opts: ["The long journey of monarch butterflies and the threats to it", "How to grow milkweed in a garden", "The climate of central Mexico", "Why butterflies have antennae"] }),
        mc({
          task: "Detail",
          passage: itpReading,
          prompt: "According to the passage, which butterflies fly south in autumn?",
          opts: ["Descendants of those that left Mexico in spring", "The same butterflies that left Mexico in spring", "Only the oldest butterflies", "Butterflies born in Mexico"],
          explain: "Teks menyebut 'great-grandchildren of those that left Mexico the previous spring'.",
        }),
        mc({ task: "Vocabulary", passage: itpReading, prompt: "The word \"rely\" in paragraph 2 is closest in meaning to", opts: ["depend", "wait", "fly", "comment"] }),
        mc({
          task: "Detail",
          passage: itpReading,
          prompt: "Where is the monarch's internal clock located?",
          opts: ["In its antennae", "In its wings", "In its eyes", "In its legs"],
        }),
        mc({
          task: "Inference",
          passage: itpReading,
          prompt: "It can be inferred from paragraph 3 that planting milkweed helps monarchs because",
          opts: ["caterpillars need it for food", "it protects butterflies from rain", "it attracts the sun", "it replaces farmland"],
          explain: "Milkweed adalah satu-satunya makanan ulat monarch, jadi menanamnya menyediakan makanan.",
        }),
        mc({ task: "Reference", passage: itpReading, prompt: "The word \"those\" in paragraph 1 refers to", opts: ["butterflies", "kilometres", "mountains", "great-grandchildren"] }),
      ],
    },
  ],
};

const toeicTalk =
  "Good morning, everyone, and welcome to Brightline Logistics. My name is Sara Patel, and I'll be leading your orientation today. This morning we'll tour the warehouse and introduce you to the safety team. Please remember to wear the yellow vests you received at the front desk at all times. After lunch in the staff cafeteria, you'll meet your department managers, who will show you to your workstations. If you haven't yet submitted your bank details for payroll, please see Mr. Kim in Human Resources before three o'clock.";

const toeicMemo = `To: All staff
From: Facilities Department
Subject: Elevator maintenance

Please note that the two elevators on the east side of the building will be out of service from Monday, 9 June, to Wednesday, 11 June, while new control systems are installed. The west elevators will operate as usual. Staff who need assistance moving heavy equipment during this period should contact the Facilities Department at extension 214 at least one day in advance.`;

export const toeic: Exam = {
  id: "toeic",
  lang: "inggris",
  name: "TOEIC Listening & Reading",
  fullName: "Test of English for International Communication: Listening and Reading",
  org: "ETS (Educational Testing Service)",
  level: "Skor 10 sampai 990",
  about:
    "Tes bahasa Inggris untuk dunia kerja. Situasinya kantor, rapat, perjalanan dinas, dan layanan pelanggan, bukan akademik. Banyak perusahaan, maskapai, dan instansi memakainya untuk rekrutmen dan promosi.",
  format: [
    { name: "Listening", time: "45 menit", items: "100 soal", tasks: "Part 1 Photographs, Part 2 Question-Response, Part 3 Conversations, Part 4 Talks" },
    { name: "Reading", time: "75 menit", items: "100 soal", tasks: "Part 5 Incomplete Sentences, Part 6 Text Completion, Part 7 Reading Comprehension" },
  ],
  scoring: [
    "Semua soal pilihan ganda. Total sekitar 2,5 jam termasuk sekitar 30 menit untuk mengisi data diri.",
    "Listening dan Reading masing-masing diberi skor 5 sampai 495, sehingga totalnya 10 sampai 990.",
  ],
  tips: [
    "Part 2 punya tiga pilihan dan tidak tertulis. Pilihan yang memakai kata yang sama dengan pertanyaan sering pengecoh.",
    "Di Part 3 dan 4, baca pertanyaan sebelum audio dimulai agar tahu informasi apa yang dicari.",
    "Part 5 sering menguji bentuk kata (noun, verb, adjective, adverb) dan preposisi. Lihat kata di sekitar rumpang.",
    "Part 7 paling panjang: jangan terlalu lama di satu soal.",
  ],
  official: { label: "ets.org/toeic", url: "https://www.ets.org/toeic/about/listening-reading.html" },
  sources: [{ label: "ETS: About the TOEIC Listening and Reading Test", url: "https://www.ets.org/toeic/about/listening-reading.html" }],
  note: "Part 1 (Photographs) memakai foto. Di latihan per bagian belum ada; di Bank soal, fotonya diganti uraian teks.",
  parts: [
    {
      id: "listening",
      section: "Listening",
      title: "Question-Response, Conversations, dan Talks",
      instructions: "Dengarkan, lalu pilih jawaban terbaik.",
      minutes: 8,
      questions: [
        mc({ task: "Part 2: Question-Response", audio: "When does the quarterly meeting start?", prompt: "Choose the best response.", opts: ["At ten thirty in Room B.", "In the meeting room.", "Yes, it started well."] }),
        mc({ task: "Part 2: Question-Response", audio: "Who's in charge of ordering office supplies?", prompt: "Choose the best response.", opts: ["Maria handles that.", "Some pens and paper.", "It was ordered last week."] }),
        mc({ task: "Part 2: Question-Response", audio: "Why don't we take a taxi to the airport?", prompt: "Choose the best response.", opts: ["Good idea, it's faster.", "Because the flight was late.", "The airport is in the north."] }),
        mc({ task: "Part 2: Question-Response", audio: "Have the new brochures been printed yet?", prompt: "Choose the best response.", opts: ["They'll be ready tomorrow.", "Print them in color.", "Yes, I read it."] }),
        mc({
          task: "Part 3: Conversations",
          audio:
            "Woman: Hi, this is Linda from Carver Design. I'm calling about the conference room we booked for Thursday. Man: Yes, Ms. Carver, I have your booking here for twenty people. Woman: Actually, we now expect around thirty-five. Is there a larger room available? Man: Our Harbor Room seats forty, but it costs fifty dollars more. Woman: That's fine. Please switch us to that one.",
          prompt: "Why is the woman calling?",
          opts: ["To change a room booking", "To cancel a conference", "To order catering", "To ask for directions"],
        }),
        mc({
          task: "Part 3: Conversations",
          audio:
            "Woman: Hi, this is Linda from Carver Design. I'm calling about the conference room we booked for Thursday. Man: Yes, Ms. Carver, I have your booking here for twenty people. Woman: Actually, we now expect around thirty-five. Is there a larger room available? Man: Our Harbor Room seats forty, but it costs fifty dollars more. Woman: That's fine. Please switch us to that one.",
          prompt: "What does the man say about the Harbor Room?",
          opts: ["It is more expensive.", "It is already booked.", "It has a sea view.", "It seats thirty people."],
        }),
        mc({ task: "Part 4: Talks", audio: toeicTalk, prompt: "Who most likely are the listeners?", opts: ["New employees", "Delivery customers", "Safety inspectors", "Restaurant staff"] }),
        mc({ task: "Part 4: Talks", audio: toeicTalk, prompt: "What are the listeners asked to wear?", opts: ["Yellow vests", "Name badges", "Safety helmets", "Company uniforms"] }),
        mc({ task: "Part 4: Talks", audio: toeicTalk, prompt: "Why should some listeners see Mr. Kim?", opts: ["To submit payment information", "To collect a parking permit", "To book a training session", "To choose a workstation"] }),
      ],
    },
    {
      id: "reading",
      section: "Reading",
      title: "Incomplete Sentences, Text Completion, dan Reading Comprehension",
      instructions: "Pilih kata atau frasa yang paling tepat, lalu jawab soal bacaan.",
      minutes: 10,
      questions: [
        mc({ task: "Part 5: Incomplete Sentences", prompt: "Ms. Ortega asked the team to submit their reports _______ Friday afternoon.", opts: ["by", "until", "since", "during"], explain: "'By' = paling lambat pada waktu itu. 'Until' menunjukkan keadaan yang berlangsung sampai waktu itu." }),
        mc({ task: "Part 5: Incomplete Sentences", prompt: "The new software has made the billing process much more _______.", opts: ["efficient", "efficiently", "efficiency", "efficiencies"], explain: "Setelah 'more' dan sebelum titik, yang dibutuhkan adjective pelengkap: efficient." }),
        mc({ task: "Part 5: Incomplete Sentences", prompt: "All visitors must sign in at the reception desk _______ entering the building.", opts: ["before", "while", "unless", "whether"] }),
        mc({ task: "Part 5: Incomplete Sentences", prompt: "Mr. Chen will be out of the office next week, so please direct any questions to _______ assistant.", opts: ["his", "him", "he", "himself"] }),
        mc({ task: "Part 5: Incomplete Sentences", prompt: "Sales of the new model have increased _______ since the advertising campaign began.", opts: ["steadily", "steady", "steadiness", "steadied"], explain: "Yang diterangkan kata kerja 'increased', jadi perlu adverb: steadily." }),
        gap({
          task: "Part 6: Text Completion",
          prompt: "Lengkapi email berikut.",
          text: "Dear Mr. Abbott,\n\nThank you for [0] your order with Greenleaf Office Furniture. Unfortunately, the desk you selected is [1] out of stock. We expect new stock to [2] on 15 May. If you prefer, we can offer a similar model at the same price. [3], please let us know by replying to this email.\n\nSincerely,\nCustomer Service",
          gaps: [
            ["placing", "place", "placed", "places"],
            ["currently", "current", "currency", "currents"],
            ["arrive", "arrival", "arriving", "arrived"],
            ["In either case", "However", "As a result", "For instance"],
          ],
        }),
        mc({ task: "Part 7: Reading Comprehension", passage: toeicMemo, prompt: "What is the purpose of the memo?", opts: ["To announce temporary elevator closures", "To introduce new staff", "To request equipment purchases", "To change office hours"] }),
        mc({ task: "Part 7: Reading Comprehension", passage: toeicMemo, prompt: "How long will the work take?", opts: ["Three days", "One day", "One week", "Two days"] }),
        mc({ task: "Part 7: Reading Comprehension", passage: toeicMemo, prompt: "What should staff do if they need help moving heavy items?", opts: ["Contact Facilities a day ahead", "Use the east elevators", "Wait until Thursday", "Ask their manager"] }),
      ],
    },
  ],
};

const fceReading = `The day I swapped my phone for a notebook

Last spring my editor challenged me to spend a month without a smartphone. I agreed, partly out of curiosity and partly because I suspected the experiment would make a good story. The first week was harder than I had expected. I kept reaching for my pocket whenever I had a spare moment, only to find it empty. Without maps, I got lost twice on my way to meetings and had to ask strangers for directions, something I had not done in years.

By the second week, however, something had changed. I started carrying a small notebook and found myself writing down ideas I would previously have forgotten. Conversations with friends lasted longer, partly because neither of us was glancing at a screen. When the month ended, I did go back to my phone, but I deleted several apps and now leave it in another room when I work.`;

const fceListening =
  "Woman: So, how did the cooking course go? Man: Well, I enjoyed it more than I expected. To be honest, I only signed up because my sister had booked it and then couldn't go. The teacher was brilliant, really patient, though the classes were a bit crowded, so you didn't always get much attention. I'd definitely do another one, maybe in a smaller group.";

export const cambridgeFirst: Exam = {
  id: "b2-first",
  lang: "inggris",
  name: "Cambridge B2 First",
  fullName: "B2 First (dulu First Certificate in English, FCE)",
  org: "Cambridge University Press & Assessment",
  level: "CEFR B2 (skor Cambridge English Scale 140 sampai 190)",
  about:
    "Sertifikat bahasa Inggris tingkat B2 yang berlaku seumur hidup, diakui untuk kuliah, kerja, dan pertukaran pelajar. Ada versi untuk umum dan untuk pelajar sekolah (B2 First for Schools) dengan format yang sama.",
  format: [
    { name: "Reading and Use of English", time: "1 jam 15 menit", items: "52 soal, 7 bagian", tasks: "Rumpang pilihan ganda, rumpang terbuka, pembentukan kata, transformasi kalimat, bacaan pilihan ganda, kalimat yang hilang, menjodohkan" },
    { name: "Writing", time: "1 jam 20 menit", items: "2 tugas", tasks: "Part 1 esai wajib; Part 2 pilih satu dari artikel, email/surat, laporan, atau ulasan. 140 sampai 190 kata per tugas" },
    { name: "Listening", time: "sekitar 40 menit", items: "30 soal, 4 bagian", tasks: "Potongan pendek, melengkapi kalimat, menjodohkan pembicara, wawancara; setiap rekaman diputar dua kali" },
    { name: "Speaking", time: "14 menit per pasangan", items: "4 bagian", tasks: "Wawancara, berbicara tentang dua foto, diskusi berpasangan, diskusi lanjutan" },
  ],
  scoring: [
    "Bobot nilai: Reading and Use of English 40%, Writing 20%, Listening 20%, Speaking 20%.",
    "Skala Cambridge English: 180 sampai 190 = Grade A (setara C1), 173 sampai 179 = Grade B, 160 sampai 172 = Grade C (B2), 140 sampai 159 = sertifikat level B1.",
    "Hasil ujian berbasis komputer biasanya keluar 5 sampai 10 hari kerja; versi kertas 4 sampai 6 minggu.",
  ],
  tips: [
    "Use of English Part 4 (key word transformation): kata kunci tidak boleh diubah, dan jawabannya 2 sampai 5 kata.",
    "Part 3 (word formation) sering butuh awalan negatif (un-, dis-, im-) atau bentuk jamak. Baca seluruh kalimat.",
    "Di Writing, rencanakan dulu dan jaga batas 140 sampai 190 kata. Esai Part 1 harus membahas kedua poin yang diberikan plus satu ide Anda sendiri.",
    "Speaking dinilai juga dari interaksi: tanggapi pasangan Anda, jangan hanya bicara sendiri.",
  ],
  official: { label: "cambridgeenglish.org", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/" },
  sources: [
    { label: "Cambridge English: B2 First format", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/" },
    { label: "Cambridge English: B2 First results", url: "https://www.cambridgeenglish.org/exams-and-tests/first/results/" },
  ],
  parts: [
    {
      id: "use-of-english",
      section: "Reading and Use of English",
      title: "Use of English: Part 1 sampai 4",
      instructions: "Kerjakan setiap tugas. Untuk isian, tulis satu kata kecuali diminta lain.",
      minutes: 12,
      questions: [
        gap({
          task: "Part 1: Multiple-choice cloze",
          prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
          text: "Volunteering abroad has become increasingly popular among young people. Many say it gave them the [0] to develop skills that are hard to gain at home. However, experts advise volunteers to [1] research before choosing a programme, as not all of them [2] up to their promises. It is also worth [3] in mind that the most useful projects are usually run by local organisations.",
          gaps: [
            ["chance", "luck", "occasion", "possibility"],
            ["do", "make", "take", "have"],
            ["live", "come", "keep", "hold"],
            ["bearing", "carrying", "holding", "taking"],
          ],
        }),
        { type: "type", task: "Part 2: Open cloze", prompt: "Isi dengan satu kata.", display: "I've been learning the guitar ___ I was twelve years old.", answer: "since", explain: "Present perfect + titik awal waktu: since." },
        { type: "type", task: "Part 2: Open cloze", prompt: "Isi dengan satu kata.", display: "___ the bad weather, the match went ahead as planned.", answer: "despite", explain: "'Despite' diikuti kata benda. 'In spite of' bermakna sama, tetapi terdiri dari tiga kata." },
        { type: "type", task: "Part 2: Open cloze", prompt: "Isi dengan satu kata.", display: "She is one of the few people ___ opinion I really trust.", answer: "whose" },
        { type: "type", task: "Part 3: Word formation", prompt: "Ubah kata dalam kurung agar cocok dengan kalimat.", display: "There has been a huge ___ in the number of tourists this year. (GROW)", answer: "growth", explain: "Setelah 'a huge' dibutuhkan kata benda: growth." },
        { type: "type", task: "Part 3: Word formation", prompt: "Ubah kata dalam kurung agar cocok dengan kalimat.", display: "It was ___ of him to leave without saying goodbye. (POLITE)", answer: "impolite", explain: "Maknanya negatif, jadi perlu awalan im-: impolite." },
        { type: "type", task: "Part 3: Word formation", prompt: "Ubah kata dalam kurung agar cocok dengan kalimat.", display: "The ___ of the new bridge took almost three years. (CONSTRUCT)", answer: "construction", explain: "Setelah 'The' dibutuhkan kata benda: construction." },
        { type: "type", task: "Part 4: Key word transformation", prompt: "Lengkapi kalimat kedua agar maknanya sama, memakai kata kunci tanpa diubah (2 sampai 5 kata). Kalimat 1: \"I haven't seen Paul for three months.\" Kata kunci: LAST", display: "It's three months ___ Paul.", answer: "since I last saw", explain: "It's three months since I last saw Paul." },
        { type: "type", task: "Part 4: Key word transformation", prompt: "Kalimat 1: \"'Don't touch the paintings,' the guide told us.\" Kata kunci: NOT", display: "The guide told us ___ the paintings.", answer: "not to touch", explain: "Perintah negatif dalam kalimat tidak langsung: told us not to + verb." },
        { type: "type", task: "Part 4: Key word transformation", prompt: "Kalimat 1: \"It's possible that Anna missed the train.\" Kata kunci: HAVE", display: "Anna ___ the train.", answer: "may have missed", accept: ["might have missed", "could have missed"], explain: "Kemungkinan di masa lalu: may/might/could have + past participle." },
      ],
    },
    {
      id: "reading",
      section: "Reading and Use of English",
      title: "Reading Part 5: The day I swapped my phone for a notebook",
      instructions: "Baca artikel, lalu pilih jawaban terbaik.",
      minutes: 8,
      questions: [
        mc({ task: "Part 5: Multiple choice", passage: fceReading, prompt: "Why did the writer agree to the challenge?", opts: ["He was curious and thought it would make a good article.", "His phone had stopped working.", "He wanted to save money.", "His friends had asked him to do it."] }),
        mc({ task: "Part 5: Multiple choice", passage: fceReading, prompt: "What does the writer say about the first week?", opts: ["It was more difficult than he had predicted.", "He hardly noticed the change.", "He stopped going to meetings.", "He bought a new map."] }),
        mc({ task: "Part 5: Multiple choice", passage: fceReading, prompt: "How has the experiment changed the writer's habits?", opts: ["He keeps his phone away while working.", "He no longer owns a smartphone.", "He only uses his phone for maps.", "He writes all his articles by hand."] }),
      ],
    },
    {
      id: "writing",
      section: "Writing",
      title: "Writing Part 1: Essay",
      instructions: "Tulis esai 140 sampai 190 kata.",
      minutes: 40,
      questions: [
        {
          type: "write",
          task: "Part 1: Essay",
          prompt:
            "In your English class you have been talking about technology and young people. Your teacher has asked you to write an essay.\n\nIs it a good idea for schools to ban mobile phones during the school day?\n\nNotes. Write about:\n1. concentration in class\n2. safety\n3. ........ (your own idea)",
          minWords: 140,
          maxWords: 190,
          minutes: 40,
          checklist: [
            "Membahas kedua poin (concentration, safety) dan satu ide sendiri.",
            "Pendahuluan, paragraf isi, dan kesimpulan dengan pendapat yang jelas.",
            "Memakai penghubung seperti 'On the one hand', 'Furthermore', 'In conclusion'.",
            "Kosakata dan struktur bervariasi (kalimat bersyarat, pasif, klausa relatif).",
            "Panjang 140 sampai 190 kata.",
          ],
          model:
            "Mobile phones have become part of almost every teenager's life, so it is not surprising that many schools are considering banning them. In my view, a ban during lessons makes sense, but a complete ban is unnecessary.\n\nFirstly, phones are a constant distraction. Even when they are silent, students are tempted to check messages, which makes it harder to concentrate on what the teacher is saying. Removing phones from classrooms would almost certainly improve attention.\n\nOn the other hand, many parents want their children to be able to contact them, especially on the way to and from school. A total ban could make families feel less safe.\n\nAnother point to consider is that phones can be useful learning tools. Students can look up information, record lectures or use language apps if teachers allow it.\n\nIn conclusion, I believe the best solution is to keep phones in lockers during lessons while allowing students to use them before and after school. This would reduce distraction without taking away the benefits.",
        },
      ],
    },
    {
      id: "listening-speaking",
      section: "Listening · Speaking",
      title: "Listening Part 1 dan Speaking",
      instructions: "Dengarkan dan jawab, lalu latih Speaking dengan menjawab keras-keras.",
      minutes: 8,
      questions: [
        mc({ task: "Listening Part 1", audio: fceListening, prompt: "Why did the man go on the cooking course?", opts: ["His sister was unable to use her place.", "He wanted to become a chef.", "A friend recommended it.", "He won it as a prize."] }),
        mc({ task: "Listening Part 1", audio: fceListening, prompt: "What did he dislike about the course?", opts: ["There were too many students.", "The teacher was impatient.", "It was too expensive.", "The recipes were too simple."] }),
        {
          type: "speak",
          task: "Speaking Part 2: Long turn",
          prompt:
            "Bayangkan dua foto: (1) orang-orang belajar bersama di perpustakaan, (2) seseorang belajar sendirian di rumah sambil mendengarkan musik. Bandingkan kedua foto dan katakan: why might people choose to study in these different ways?",
          speakSeconds: 60,
          checklist: [
            "Membandingkan, bukan sekadar mendeskripsikan tiap foto (whereas, while, both).",
            "Menjawab pertanyaan 'why' dengan alasan.",
            "Memakai ungkapan dugaan: 'They might be…', 'It looks as if…'.",
            "Berbicara sekitar satu menit tanpa jeda panjang.",
          ],
        },
        {
          type: "speak",
          task: "Speaking Part 4: Discussion",
          prompt: "Examiner: \"Do you think people will still read printed books in twenty years? Why or why not?\"",
          speakSeconds: 40,
          checklist: ["Pendapat jelas.", "Alasan dan contoh.", "Mengakui pandangan lain (Having said that, …)."],
        },
      ],
    },
  ],
};

const detPassage = `Many cities are replacing traditional street lights with LED lamps. LEDs use about half as much electricity and can last more than fifteen years. Some cities have gone further, installing lights that dim automatically when no one is around and brighten when sensors detect a pedestrian or car. Critics, however, point out that the bluish light of some LEDs can disturb the sleep of nearby residents and confuse night-flying insects. As a result, newer models use a warmer, more yellow light.`;

export const duolingo: Exam = {
  id: "duolingo",
  lang: "inggris",
  name: "Duolingo English Test",
  fullName: "Duolingo English Test (DET)",
  org: "Duolingo",
  level: "Skor 10 sampai 160",
  about:
    "Tes daring yang dikerjakan dari rumah tanpa jadwal, sekitar satu jam, dan hasilnya keluar dalam dua hari. Diterima ribuan kampus di luar negeri dan biayanya lebih murah dari tes lain. Tesnya adaptif: soal makin sulit atau mudah mengikuti jawaban Anda.",
  note: "Jenis soal DET sering diperbarui. Soal di sini meniru jenis tugas yang umum; cek daftar jenis soal terbaru di panduan resmi setelah membuat akun.",
  format: [
    { name: "Persiapan dan verifikasi", time: "5 menit", items: "-", tasks: "Cek kamera, mikrofon, dan identitas" },
    { name: "Tes bernilai", time: "45 menit", items: "adaptif", tasks: "Contoh: Read and Complete, Read and Select, Listen and Type, Read Aloud, Interactive Reading, Interactive Listening, menulis dan berbicara tentang gambar atau topik" },
    { name: "Writing Sample dan Speaking Sample", time: "10 menit", items: "2 tugas", tasks: "Jawaban tulis dan rekaman bicara yang dikirim apa adanya ke kampus tujuan" },
  ],
  scoring: [
    "Semua skor pada skala 10 sampai 160 dengan kenaikan 5.",
    "Sertifikat memuat subskor Speaking, Writing, Reading, dan Listening, yang rata-ratanya adalah skor keseluruhan. Ada juga subskor gabungan: Production, Literacy, Comprehension, dan Conversation.",
    "Tabel resmi Duolingo menyetarakan skor dengan CEFR, IELTS, dan TOEFL iBT, misalnya sekitar 120 setara IELTS 7.",
  ],
  tips: [
    "Siapkan ruangan tenang, tanpa orang lain, dengan wajah dan telinga terlihat kamera. Pelanggaran aturan bisa membuat hasil tidak sah.",
    "Read and Complete: lengkapi huruf yang hilang sesuai tata bahasa kalimat, termasuk akhiran -s, -ed, atau -ing.",
    "Read and Select: pilih hanya kata Inggris yang benar-benar ada. Pilihan yang salah mengurangi nilai.",
    "Writing dan Speaking Sample dibaca langsung oleh kampus. Jawab topiknya dengan struktur yang rapi.",
  ],
  official: { label: "englishtest.duolingo.com", url: "https://englishtest.duolingo.com/applicants" },
  sources: [
    { label: "Duolingo English Test: for test takers", url: "https://englishtest.duolingo.com/applicants" },
    { label: "Duolingo English Test: understand scoring", url: "https://englishtest.duolingo.com/test_takers/scores" },
  ],
  parts: [
    {
      id: "literacy",
      section: "Reading · Writing",
      title: "Read and Complete, Read and Select",
      instructions: "Lengkapi kata dan pilih kata Inggris yang asli.",
      minutes: 5,
      questions: [
        { type: "type", task: "Read and Complete", passage: "Bees are important for farming because they car___ pollen from one flower to another.", prompt: "Lengkapi kata yang terpotong. Ketik kata utuhnya.", display: "… because they car___ pollen …", answer: "carry" },
        { type: "type", task: "Read and Complete", passage: "Most of the students fin___ their homework before dinner.", prompt: "Lengkapi kata yang terpotong. Ketik kata utuhnya.", display: "Most of the students fin___ their homework …", answer: "finish", accept: ["finished"] },
        { type: "type", task: "Read and Complete", passage: "The museum was so crow___ that we could hardly see the paintings.", prompt: "Lengkapi kata yang terpotong. Ketik kata utuhnya.", display: "The museum was so crow___ …", answer: "crowded" },
        {
          type: "multi",
          task: "Read and Select",
          prompt: "Pilih semua kata yang merupakan kata bahasa Inggris asli.",
          options: ["whisper", "plimber", "careful", "frandle", "explain", "unbrisk"],
          answers: [0, 2, 4],
          explain: "whisper, careful, dan explain adalah kata asli. plimber, frandle, dan unbrisk hanya terdengar mirip kata Inggris.",
        },
        {
          type: "multi",
          task: "Read and Select",
          prompt: "Pilih semua kata yang merupakan kata bahasa Inggris asli.",
          options: ["thrumpet", "journey", "blasion", "honest", "neighbour", "glosk"],
          answers: [1, 3, 4],
        },
      ],
    },
    {
      id: "listening",
      section: "Listening · Speaking",
      title: "Listen and Type, Read Aloud, Interactive Listening",
      instructions: "Dengarkan dan ketik, baca keras-keras, lalu jawab soal percakapan.",
      minutes: 6,
      questions: [
        { type: "type", task: "Listen and Type", audio: "The library closes early on Fridays.", prompt: "Ketik kalimat yang Anda dengar.", answer: "The library closes early on Fridays." },
        { type: "type", task: "Listen and Type", audio: "Please send me the report before lunch.", prompt: "Ketik kalimat yang Anda dengar.", answer: "Please send me the report before lunch." },
        { type: "type", task: "Listen and Type", audio: "My brother has never been to Japan.", prompt: "Ketik kalimat yang Anda dengar.", answer: "My brother has never been to Japan." },
        {
          type: "speak",
          task: "Read Aloud",
          text: "Although the weather was terrible, hundreds of people came to watch the race.",
          prompt: "Baca kalimat ini keras-keras.",
          speakSeconds: 20,
          checklist: ["Semua kata terbaca.", "Pelafalan 'although' dan 'weather' jelas.", "Jeda wajar setelah koma."],
        },
        mc({
          task: "Interactive Listening",
          audio: "Student: Hi, I'm interested in joining the photography club. Organiser: Great! We meet every Wednesday evening at six. Student: Do I need my own camera? Organiser: Not at first. We lend cameras to new members for the first month.",
          prompt: "Choose the best reply for the student to say next.",
          opts: ["That's helpful. How do I sign up?", "I don't like Wednesdays at all.", "Cameras are very expensive in shops.", "Yes, I joined last year."],
        }),
        mc({
          task: "Interactive Listening",
          audio: "Student: Hi, I'm interested in joining the photography club. Organiser: Great! We meet every Wednesday evening at six. Student: Do I need my own camera? Organiser: Not at first. We lend cameras to new members for the first month.",
          prompt: "What did the organiser say about cameras?",
          opts: ["New members can borrow one for a month.", "Members must buy their own camera.", "Cameras are only for advanced members.", "The club sells cameras cheaply."],
        }),
      ],
    },
    {
      id: "interactive-reading",
      section: "Reading",
      title: "Interactive Reading",
      instructions: "Baca teks, lalu jawab.",
      minutes: 5,
      questions: [
        mc({ task: "Complete the Sentences", passage: detPassage.replace("about half as much electricity", "about half as much _______"), prompt: "Choose the best word for the blank.", opts: ["electricity", "lightning", "electrician", "electric"] }),
        mc({ task: "Identify the Idea", passage: detPassage, prompt: "What is the main idea of the passage?", opts: ["LED street lights save energy but have some drawbacks.", "Insects are attracted to all street lights.", "Cities should turn off lights at night.", "LED lamps are too expensive for most cities."] }),
        { type: "type", task: "Highlight the Answer", passage: detPassage, prompt: "Ketik bagian teks yang menjawab: How long can LEDs last?", answer: "more than fifteen years", accept: ["fifteen years", "more than 15 years", "15 years"] },
        mc({ task: "Title the Passage", passage: detPassage, prompt: "Choose the best title for the passage.", opts: ["Smarter, Warmer Street Lights", "How Insects See at Night", "The History of Electricity", "Why Cities Are Getting Darker"] }),
      ],
    },
    {
      id: "samples",
      section: "Writing · Speaking",
      title: "Writing Sample dan Speaking Sample",
      instructions: "Jawaban ini dikirim apa adanya ke kampus. Jawab dengan rapi.",
      minutes: 8,
      questions: [
        {
          type: "write",
          task: "Writing Sample",
          prompt: "Describe a place in your city that you think visitors should see. Explain why it is special.",
          minWords: 50,
          minutes: 5,
          checklist: ["Menyebut tempatnya dengan jelas.", "Dua alasan dengan detail.", "Kalimat bervariasi dan bebas salah ketik.", "Kalimat penutup."],
        },
        {
          type: "speak",
          task: "Speaking Sample",
          prompt: "Talk about a time when you had to learn something new quickly. What was it, and how did you do it?",
          prepSeconds: 30,
          speakSeconds: 90,
          checklist: ["Cerita berurutan (first, then, finally).", "Menjelaskan caranya belajar.", "Refleksi: apa yang Anda pelajari.", "Bicara 1 sampai 3 menit dengan lancar."],
        },
      ],
    },
  ],
};

// ---------- Latihan tambahan: sekitar 25 soal per ujian, setara ujian lain ----------

const toeicEmail = `From: Dana Whitfield <d.whitfield@northpeak.com>
To: Events Team
Subject: Training day schedule

Hi all,
The customer-service training day will now take place on Tuesday, 14 October, instead of Monday, because the main hall is being repainted on Monday. Please check the attached schedule. Lunch will be provided, but please tell me by Friday if you have any dietary requirements.
Dana`;

const toeicSchedule = `Customer-Service Training Day: Tuesday, 14 October (Main Hall)

9:00 – 10:30   Handling complaints (Raj Mehta)
10:45 – 12:00  Phone and email etiquette (Lena Ortiz)
12:00 – 13:00  Lunch (Staff Cafeteria)
13:00 – 14:30  Using the new ticketing system (Raj Mehta)
14:45 – 15:30  Questions and feedback`;

const fceMatching = `A  Kofi, 19: "I chose a gap year working on an organic farm. The work was exhausting, but I learned more about responsibility than in any classroom."
B  Mei, 22: "I studied abroad for a semester. At first I was lonely, but joining a sports club helped me make friends from all over the world."
C  Lucas, 20: "I did an online course in programming while working part-time. It was hard to stay motivated without classmates, so I set myself weekly targets."
D  Aisha, 21: "I volunteered at a museum. I was surprised how much I enjoyed talking to visitors, and now I'm thinking of a career in education."`;

const fceInterview =
  "Interviewer: Today I'm talking to Rosa Delgado, who started a mobile library for children in rural areas. Rosa, how did it begin? Rosa: When I was a teacher, I noticed that many of my pupils had never owned a book. I bought an old van, filled it with second-hand books, and started visiting villages at weekends. Interviewer: What was the biggest challenge? Rosa: Honestly, it wasn't money. People were very generous with donations. The hardest part was persuading some parents that reading for fun was not a waste of time. Interviewer: And now? Rosa: We have three vans and twenty volunteers, and the children write reviews of the books they borrow.";

const detPassage2 = `In many countries, people are working fewer days a week as part of a trial. In one study in the United Kingdom, more than sixty companies allowed staff to work four days while keeping the same pay. At the end of six months, most companies decided to continue. Employees reported less stress and better sleep, and many managers said productivity stayed the same. Critics note, however, that the model is harder to apply in jobs such as nursing or teaching, where someone must be present every day.`;

const MORE: Record<string, PracticePart[]> = {
  "toefl-itp": [
    {
      id: "more",
      section: "Listening · Structure",
      title: "Latihan tambahan",
      instructions: "Dengarkan atau baca, lalu pilih jawaban terbaik.",
      minutes: 3,
      questions: [
        mc({
          task: "Short conversation",
          audio: "Woman: The bookstore was out of the textbook for our economics class. Man: Why don't you check the library's reserve desk? Narrator: What does the man suggest?",
          prompt: "What does the man suggest?",
          opts: ["Looking for the book at the library", "Buying the book online", "Asking the professor for a copy", "Dropping the economics class"],
          explain: "'Why don't you…' adalah usulan: cek meja cadangan perpustakaan.",
        }),
        mc({
          task: "Short conversation",
          audio: "Man: Did you finish the lab report last night? Woman: I'd hardly started when the power went out. Narrator: What does the woman mean?",
          prompt: "What does the woman mean?",
          opts: ["She did not finish the report.", "She finished early.", "She worked in the dark.", "The lab was closed."],
          explain: "'I'd hardly started when…' berarti baru mulai lalu terhenti, jadi laporannya belum selesai.",
        }),
      ],
    },
  ],
  toeic: [
    {
      id: "more",
      section: "Listening · Reading",
      title: "Latihan tambahan: Part 2, Part 5, dan Part 7 (dua teks)",
      instructions: "Dengarkan atau baca, lalu pilih jawaban terbaik.",
      minutes: 8,
      questions: [
        mc({ task: "Part 2: Question-Response", audio: "Would you like me to book a table for the client lunch?", prompt: "Choose the best response.", opts: ["Yes, for four people, please.", "The client is from Seoul.", "I booked a flight yesterday."] }),
        mc({ task: "Part 2: Question-Response", audio: "Where can I find the updated price list?", prompt: "Choose the best response.", opts: ["It's on the shared drive.", "About ten percent higher.", "Last Thursday afternoon."] }),
        mc({ task: "Part 5: Incomplete Sentences", prompt: "The marketing report must be reviewed _______ the director before it is sent to clients.", opts: ["by", "for", "at", "with"] }),
        mc({ task: "Part 5: Incomplete Sentences", prompt: "_______ the heavy traffic, all of the speakers arrived on time.", opts: ["Despite", "Although", "Because", "Unless"], explain: "'Despite' diikuti frasa benda (the heavy traffic); 'Although' butuh klausa lengkap." }),
        mc({ task: "Part 7: Multiple passages", passage: `${toeicEmail}\n\n---\n\n${toeicSchedule}`, prompt: "Why was the training day moved?", opts: ["The hall is being repainted.", "A speaker is unavailable.", "The cafeteria is closed.", "Too few people registered."] }),
        mc({ task: "Part 7: Multiple passages", passage: `${toeicEmail}\n\n---\n\n${toeicSchedule}`, prompt: "What are staff asked to do by Friday?", opts: ["Report any dietary needs", "Register for a session", "Send their feedback", "Book a room"] }),
        mc({
          task: "Part 7: Multiple passages",
          passage: `${toeicEmail}\n\n---\n\n${toeicSchedule}`,
          prompt: "What is suggested about Raj Mehta?",
          opts: ["He will lead two sessions.", "He organised the training day.", "He works in the cafeteria.", "He will answer questions at 14:45."],
          explain: "Nama Raj Mehta muncul di dua sesi pada jadwal. Soal seperti ini menuntut Anda membaca seluruh teks, bukan satu kalimat.",
        }),
      ],
    },
  ],
  "b2-first": [
    {
      id: "more",
      section: "Reading · Listening · Writing · Speaking",
      title: "Latihan tambahan: Part 7, Listening Part 4, Writing Part 2, Speaking Part 1",
      instructions: "Kerjakan setiap tugas.",
      minutes: 30,
      questions: [
        mc({ task: "Reading Part 7: Multiple matching", passage: fceMatching, prompt: "Which person discovered a possible future career?", opts: ["D (Aisha)", "A (Kofi)", "B (Mei)", "C (Lucas)"] }),
        mc({ task: "Reading Part 7: Multiple matching", passage: fceMatching, prompt: "Which person found a way to stay motivated while studying alone?", opts: ["C (Lucas)", "A (Kofi)", "B (Mei)", "D (Aisha)"] }),
        mc({ task: "Reading Part 7: Multiple matching", passage: fceMatching, prompt: "Which person overcame loneliness through a group activity?", opts: ["B (Mei)", "A (Kofi)", "C (Lucas)", "D (Aisha)"] }),
        mc({ task: "Listening Part 4: Interview", audio: fceInterview, prompt: "What gave Rosa the idea for the mobile library?", opts: ["Many of her pupils had no books at home.", "She was given an old van.", "A village asked her for help.", "She wanted to sell second-hand books."] }),
        mc({ task: "Listening Part 4: Interview", audio: fceInterview, prompt: "What does Rosa say was the hardest part?", opts: ["Convincing some parents of the value of reading", "Raising enough money", "Finding volunteers", "Driving to distant villages"] }),
        {
          type: "write",
          task: "Writing Part 2: Review",
          prompt:
            "You see this announcement on an English-language website:\n\nReviews wanted! Have you used an app that helped you learn something new? Write a review telling us what the app does, what you liked and disliked about it, and whether you would recommend it to other students.\n\nWrite your review.",
          minWords: 140,
          maxWords: 190,
          minutes: 40,
          checklist: [
            "Judul yang menarik.",
            "Menjelaskan fungsi aplikasi, yang disukai, dan yang tidak disukai.",
            "Rekomendasi jelas di akhir.",
            "Nada santai tapi rapi, menyapa pembaca (Have you ever…?).",
            "Panjang 140 sampai 190 kata.",
          ],
        },
        {
          type: "speak",
          task: "Speaking Part 1: Interview",
          prompt: "Examiner: \"What do you enjoy doing at the weekend? Has that changed since you were younger?\"",
          speakSeconds: 30,
          checklist: ["Menjawab kedua pertanyaan.", "Kalimat lengkap, bukan satu kata.", "Memakai past simple dan present perfect dengan benar."],
        },
      ],
    },
  ],
  duolingo: [
    {
      id: "more",
      section: "Reading · Listening · Writing · Speaking",
      title: "Latihan tambahan",
      instructions: "Kerjakan setiap tugas.",
      minutes: 10,
      questions: [
        { type: "type", task: "Read and Complete", passage: "She was too tir___ to finish the movie, so she went to bed early.", prompt: "Lengkapi kata yang terpotong. Ketik kata utuhnya.", display: "She was too tir___ …", answer: "tired" },
        { type: "type", task: "Read and Complete", passage: "We need to lea___ the house by seven or we will miss the bus.", prompt: "Lengkapi kata yang terpotong. Ketik kata utuhnya.", display: "We need to lea___ the house …", answer: "leave" },
        { type: "type", task: "Listen and Type", audio: "The weather was much colder than we expected.", prompt: "Ketik kalimat yang Anda dengar.", answer: "The weather was much colder than we expected." },
        {
          type: "speak",
          task: "Read Aloud",
          text: "Thousands of volunteers helped to clean the beaches after the storm.",
          prompt: "Baca kalimat ini keras-keras.",
          speakSeconds: 20,
          checklist: ["Semua kata terbaca.", "Bunyi 'th' pada 'thousands' dan 'the' jelas.", "Tekanan kata wajar."],
        },
        mc({ task: "Identify the Idea", passage: detPassage2, prompt: "What is the main idea of the passage?", opts: ["Four-day work weeks have shown benefits but do not suit every job.", "Nurses should work fewer days.", "Most companies stopped the trial after six months.", "Workers earn more in a four-day week."] }),
        mc({ task: "Complete the Sentences", passage: detPassage2.replace("reported less stress", "reported less _______"), prompt: "Choose the best word for the blank.", opts: ["stress", "stressful", "stressed", "stresses"] }),
        {
          type: "write",
          task: "Read, Then Write",
          prompt: "Some people think everyone should learn to cook at school. Do you agree? Explain your answer with reasons and examples.",
          minWords: 50,
          minutes: 5,
          checklist: ["Pendapat jelas di kalimat pertama.", "Dua alasan dengan contoh.", "Penghubung (because, for example, however).", "Bebas salah ketik."],
        },
        {
          type: "speak",
          task: "Listen, Then Speak",
          audio: "Tell me about a book, film, or series that changed the way you think about something.",
          prompt: "Dengarkan pertanyaannya, lalu jawab.",
          prepSeconds: 20,
          speakSeconds: 90,
          checklist: ["Menyebut judulnya dan isinya singkat.", "Menjelaskan apa yang berubah dalam cara berpikir Anda.", "Bicara lancar selama sekitar satu menit atau lebih."],
        },
      ],
    },
  ],
};

for (const e of [toeflItp, toeic, cambridgeFirst, duolingo]) e.parts.push(...(MORE[e.id] ?? []));

export const inggrisExams2 = [toeflItp, toeic, cambridgeFirst, duolingo];
