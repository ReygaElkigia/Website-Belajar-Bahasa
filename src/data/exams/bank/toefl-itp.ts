import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal TOEFL ITP Level 1: banyak soal per jenis tugas, bertahap dari
 * Dasar (sekitar skor 400–460) ke Menengah (460–543) dan Mahir (543 ke atas).
 * Semua soal, rekaman, dan bacaan ditulis tim Tutur meniru jenis tugas resmi.
 */

type Lv = 1 | 2 | 3;

interface Ask {
  q: string;
  opts: string[];
  explain?: string;
}

// ---------- Pembuat soal per jenis tugas ----------

/** Part A: dua baris percakapan; pertanyaan narator di akhir naskah menjadi perintah soal. */
const shortConv = (level: Lv, audio: string, opts: string[], explain: string): Question =>
  mc({ task: "Part A: Short conversations", level, audio, prompt: audio.slice(audio.lastIndexOf("Narrator: ") + 10), opts, explain });

/** Part B dan C: satu rekaman untuk beberapa soal; pertanyaan dibacakan narator di akhir. */
const shared =
  (task: string) =>
  (level: Lv, audio: string, asks: Ask[]): Question[] =>
    asks.map(({ q, opts, explain }) => mc({ task, level, audio: `${audio} Narrator: ${q}`, prompt: q, opts, explain }));

const longConv = shared("Part B: Longer conversations");
const talk = shared("Part C: Talks");

const st = (level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task: "Structure", level, prompt, opts, explain });

/**
 * Written Expression: empat bagian dalam [kurung siku] menjadi pilihan;
 * `wrong` adalah bagian yang salah (opsi pertama, letaknya diputar).
 */
const we = (level: Lv, sentence: string, wrong: string, explain: string): Question => {
  const parts = [...sentence.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
  return mc({
    task: "Written Expression",
    level,
    passage: sentence,
    prompt: "Bagian bertanda [ ] mana yang salah dan harus diperbaiki?",
    opts: [wrong, ...parts.filter((p) => p !== wrong)],
    explain,
  });
};

const MAIN = "Reading: Main idea";
const DETAIL = "Reading: Detail";
const VOCAB = "Reading: Vocabulary in context";
const INFER = "Reading: Inference";
const REF = "Reading: Reference";
const NOT = "Reading: Not / Except";

const rd = (task: string, level: Lv, passage: string, prompt: string, opts: string[], explain?: string): Question =>
  mc({ task, level, passage, prompt, opts, explain });

const voc = (level: Lv, passage: string, word: string, para: number, opts: string[], explain?: string): Question =>
  rd(VOCAB, level, passage, `The word "${word}" in paragraph ${para} is closest in meaning to`, opts, explain);

/** Reference: `phrase` mengutip potongan kalimat agar kata ganti yang dimaksud tidak tertukar. */
const ref = (level: Lv, passage: string, word: string, para: number, phrase: string, opts: string[], explain?: string): Question =>
  rd(REF, level, passage, `The word "${word}" in paragraph ${para} ("${phrase}") refers to`, opts, explain);

// ---------- Listening Part A: Short conversations ----------

const partA: Question[] = [
  // Dasar
  shortConv(
    1,
    "Woman: Do you want to get some lunch now? Man: I'd love to, but I have a class in ten minutes. Narrator: What does the man mean?",
    ["He cannot go to lunch now.", "He has already eaten lunch.", "He wants to eat in class.", "His class was canceled."],
    "'I'd love to, but…' adalah penolakan halus: ia mau, tetapi ada kelas sebentar lagi.",
  ),
  shortConv(
    1,
    "Man: How did you do on the history exam? Woman: Better than I expected. Narrator: What does the woman mean?",
    ["She did well on the exam.", "She failed the exam.", "She has not taken the exam yet.", "She expected the exam to be easy."],
    "'Better than I expected' berarti hasilnya baik, bahkan melebihi perkiraannya.",
  ),
  shortConv(
    1,
    "Woman: I really enjoyed the concert last night. Man: So did I. Narrator: What does the man mean?",
    ["He also enjoyed the concert.", "He did not go to the concert.", "He wants to go to another concert.", "He thought the concert was too long."],
    "'So did I' menyetujui kalimat positif: ia juga menikmati konsernya.",
  ),
  shortConv(
    1,
    "Man: Is the cafeteria open on Sundays? Woman: Not anymore. Narrator: What does the woman mean?",
    ["The cafeteria used to open on Sundays, but it does not now.", "The cafeteria will open on Sundays soon.", "The cafeteria is open every day.", "She does not know the cafeteria's hours."],
    "'Not anymore' berarti dulu buka hari Minggu, sekarang tidak lagi.",
  ),
  shortConv(
    1,
    "Woman: I can't find my umbrella anywhere. Man: Did you look in the car? Narrator: What does the man suggest?",
    ["Checking the car for the umbrella", "Buying a new umbrella", "Staying inside until the rain stops", "Borrowing his umbrella"],
    "Pertanyaan 'Did you look in…?' di sini berfungsi sebagai saran: coba cari di mobil.",
  ),
  shortConv(
    1,
    "Man: This chemistry homework is taking forever. Woman: Why don't you take a break and finish it later? Narrator: What does the woman suggest?",
    ["Resting for a while before continuing", "Asking the teacher for help", "Doing the homework together", "Skipping the homework"],
    "'Why don't you…' adalah usulan: istirahat dulu, lanjutkan nanti.",
  ),
  // Menengah
  shortConv(
    2,
    "Woman: I've never been so tired in my life. Man: Neither have I. Narrator: What does the man mean?",
    ["He is also extremely tired.", "He has never been tired.", "He is not as tired as the woman.", "He does not believe the woman."],
    "'Neither have I' menyetujui kalimat negatif 'I've never been so tired': ia juga belum pernah selelah ini.",
  ),
  shortConv(
    2,
    "Man: Professor Chang's lecture was really hard to follow. Woman: You can say that again. Narrator: What does the woman mean?",
    ["She agrees that the lecture was difficult.", "She wants him to repeat what he said.", "She did not hear the lecture.", "She thinks the lecture was easy."],
    "Idiom 'You can say that again' berarti sangat setuju, bukan meminta mengulang.",
  ),
  shortConv(
    2,
    "Woman: Should I bring anything to the party on Saturday? Man: Just bring yourself. Narrator: What does the man mean?",
    ["She does not need to bring anything.", "She should come alone.", "She should bring some food.", "The party has been canceled."],
    "'Just bring yourself' berarti cukup datang saja, tidak perlu membawa apa-apa.",
  ),
  shortConv(
    2,
    "Man: Have you finished reading the novel for English class? Woman: I couldn't put it down. Narrator: What does the woman imply?",
    ["She found the novel very interesting.", "She could not find the novel.", "She did not like the novel.", "The novel was too heavy to carry."],
    "'I couldn't put it down' berarti bukunya sangat menarik sehingga terus dibaca.",
  ),
  shortConv(
    2,
    "Woman: I heard the bus fare is going up again. Man: It's not the first time. Narrator: What does the man mean?",
    ["The fare has increased before.", "This is the first fare increase.", "He has never taken the bus.", "The fare will go down soon."],
    "'It's not the first time' berarti kenaikan seperti ini sudah pernah terjadi.",
  ),
  shortConv(
    2,
    "Man: Can you help me move my furniture this weekend? Woman: I'm tied up all weekend. Narrator: What does the woman mean?",
    ["She is too busy to help.", "She will help him tie the furniture.", "She is free on the weekend.", "She has already moved."],
    "Idiom 'tied up' berarti sibuk, bukan terikat secara harfiah. Pengecoh memakai kata yang mirip bunyinya.",
  ),
  // Mahir
  shortConv(
    3,
    "Woman: Did Mark pass his driving test? Man: If he had practiced more, he would have. Narrator: What does the man imply?",
    ["Mark failed the test.", "Mark passed the test easily.", "Mark has not taken the test yet.", "Mark practiced every day."],
    "Kalimat pengandaian tipe 3 (if + had + V3) membicarakan hal yang tidak terjadi: Mark kurang latihan, jadi ia tidak lulus.",
  ),
  shortConv(
    3,
    "Man: I thought the paper was due on Friday. Woman: So did everyone else, until the professor reminded us it's due on Wednesday. Narrator: What can be inferred from the conversation?",
    ["The paper is due earlier than most students thought.", "The professor changed the deadline to Friday.", "The woman has already turned in her paper.", "Only the man misunderstood the deadline."],
    "'So did everyone else' berarti semua orang juga mengira Jumat; ternyata tenggatnya Rabu, lebih awal.",
  ),
  shortConv(
    3,
    "Woman: The new manager seems very strict. Man: His bark is worse than his bite. Narrator: What does the man mean?",
    ["The manager is not as harsh as he seems.", "The manager is even stricter than he looks.", "The manager often loses his temper.", "The manager owns a dog."],
    "Idiom 'his bark is worse than his bite' berarti tampak galak, tetapi sebenarnya tidak berbahaya.",
  ),
  shortConv(
    3,
    "Man: Did you get the apartment near campus? Woman: I would have, had I applied a day earlier. Narrator: What does the woman mean?",
    ["She did not get the apartment because she applied too late.", "She got the apartment one day early.", "She decided not to apply for the apartment.", "She will apply for the apartment tomorrow."],
    "'Had I applied' adalah bentuk inversi dari 'if I had applied' (pengandaian masa lalu): ia terlambat mendaftar sehingga tidak dapat.",
  ),
  shortConv(
    3,
    "Woman: Are you taking the advanced statistics course next term? Man: Not unless they change the time. Narrator: What does the man mean?",
    ["He will take the course only if the schedule changes.", "He will definitely take the course.", "He has already taken the course.", "He wants the course to be easier."],
    "'Not unless…' berarti 'tidak, kecuali jika…': ia hanya ikut bila jadwalnya diubah.",
  ),
  shortConv(
    3,
    "Man: I'm thinking of buying a used car from Tom. Woman: I'd have a mechanic look at it first. Narrator: What does the woman suggest?",
    ["Having the car inspected before buying it", "Buying a new car instead", "Asking Tom to lower the price", "Becoming a mechanic"],
    "'I'd have a mechanic look at it' adalah saran (kalau saya jadi kamu…) dengan kalimat kausatif: minta montir memeriksanya dulu.",
  ),
];

// ---------- Listening Part B: Longer conversations ----------

const partB: Question[] = [
  ...longConv(
    1,
    "Narrator: Listen to a conversation between two students. Man: Hi, Lisa. Where are you going with that big bag? Woman: To the sports center. I just signed up for a beginner swimming class. Man: Really? I didn't know you couldn't swim. Woman: I never learned as a child, and I'm going to the beach with my family this summer. Man: That's a good idea. When does the class meet? Woman: Every Tuesday and Thursday at seven in the morning. Man: Seven? That's early! Woman: I know, but it was the only time that fit my schedule.",
    [
      {
        q: "Why is the woman taking a swimming class?",
        opts: ["She never learned to swim and is going to the beach.", "She wants to join the swimming team.", "Her doctor told her to exercise.", "She needs the class to graduate."],
        explain: "Ia berkata tidak pernah belajar berenang waktu kecil dan akan ke pantai musim panas ini.",
      },
      {
        q: "What does the man think about the time of the class?",
        opts: ["It is very early.", "It is convenient.", "It is too late in the evening.", "It conflicts with his own class."],
        explain: "'Seven? That's early!' menunjukkan menurutnya jam tujuh pagi terlalu pagi.",
      },
    ],
  ),
  ...longConv(
    1,
    "Narrator: Listen to a conversation between two students. Woman: Hi, Ben. You look happy today. Man: I am. I just got a part-time job at the campus bookstore. Woman: Congratulations! What will you be doing? Man: Mostly putting books on the shelves and helping customers at the register. Woman: How many hours a week? Man: About twelve, mostly in the afternoons. I need the money to pay my rent, and the bookstore is only five minutes from my dorm. Woman: That sounds perfect. Maybe you'll get a discount on textbooks, too. Man: I will. Twenty percent!",
    [
      {
        q: "What is the conversation mainly about?",
        opts: ["The man's new job", "The price of textbooks", "The man's new dormitory", "A class the woman is taking"],
        explain: "Seluruh percakapan membahas pekerjaan paruh waktu si pria di toko buku kampus.",
      },
      {
        q: "Why did the man take the job?",
        opts: ["To earn money for his rent", "To get free textbooks", "To meet new people", "To practice his math skills"],
        explain: "Ia berkata 'I need the money to pay my rent'. Diskon buku hanya bonus, dan bukan buku gratis.",
      },
    ],
  ),
  ...longConv(
    2,
    "Narrator: Listen to a conversation between two students in a business class. Woman: Daniel, have you heard from Kevin? Our marketing presentation is on Monday, and he still hasn't sent me his part. Man: I texted him twice yesterday, but he didn't answer. Woman: This is the third time he's missed a deadline. If he doesn't do his section, the whole group's grade will suffer. Man: I know. Maybe we should talk to Professor Miller about it. Woman: I'd rather give Kevin one last chance first. Why don't we call him tonight and tell him we need his slides by Saturday morning? Man: All right. And if he doesn't send them by then, we'll divide his section between us and let the professor know. Woman: That seems fair.",
    [
      {
        q: "What problem are the speakers discussing?",
        opts: ["A group member has not done his part of the work.", "Their presentation has been canceled.", "They disagree about the topic of the presentation.", "The professor gave them a low grade."],
        explain: "Kevin belum mengirim bagiannya dan sudah tiga kali melewati tenggat.",
      },
      {
        q: "What do the speakers decide to do first?",
        opts: ["Call Kevin and give him a new deadline", "Report Kevin to the professor immediately", "Ask the professor for more time", "Find a new group member"],
        explain: "Si wanita ingin memberi Kevin satu kesempatan lagi: menelepon malam ini dengan tenggat Sabtu pagi. Melapor ke dosen baru dilakukan bila gagal.",
      },
    ],
  ),
  ...longConv(
    2,
    "Narrator: Listen to a conversation between a student and an advisor in the study abroad office. Man: Excuse me, I'm interested in spending next year studying in Japan. Woman: Wonderful. We have exchange agreements with three universities there. Have you studied Japanese? Man: Only for one semester. Is that a problem? Woman: Not for the program in Osaka, which offers courses in English. The other two require at least two years of Japanese. Man: Osaka sounds great. What do I need to do? Woman: First, you'll need a letter of recommendation from a professor in your major. Then fill out the online application. The deadline is March first. Man: That gives me about a month. I'll ask my biology professor this week. Woman: Good. And make sure your passport is valid for the whole year.",
    [
      {
        q: "Why is the program in Osaka suitable for the man?",
        opts: ["Its courses are taught in English.", "It is the least expensive program.", "It specializes in biology.", "It accepts late applications."],
        explain: "Program Osaka memakai bahasa Inggris, sedangkan dua lainnya mensyaratkan dua tahun bahasa Jepang.",
      },
      {
        q: "What will the man probably do this week?",
        opts: ["Ask a professor for a letter of recommendation", "Renew his passport", "Start a Japanese language course", "Submit his application"],
        explain: "Ia berkata 'I'll ask my biology professor this week' untuk surat rekomendasi.",
      },
    ],
  ),
  ...longConv(
    3,
    "Narrator: Listen to a conversation between two students in an art history class. Woman: Did you get the e-mail from Dr. Hayes? The field trip to the City Art Museum has been called off. Man: Called off? Why? I was looking forward to seeing the Impressionist paintings in person. Woman: Apparently the museum's east wing is being renovated, and that's where most of the paintings we're studying are kept. Man: What a shame. So what are we supposed to do instead? Woman: The museum has put its collection online, so we'll take a virtual tour and write a two-page response to one painting. Man: Well, at least we won't have to get up early on a Saturday. Woman: True, but it's not the same as standing in front of the real thing. You can't really appreciate the brushwork on a computer screen. Man: I suppose you're right. Maybe we could go together once the renovation is finished.",
    [
      {
        q: "Why was the field trip canceled?",
        opts: ["Part of the museum is being renovated.", "The professor is ill.", "The paintings have been sold.", "Too few students signed up."],
        explain: "'Called off' berarti dibatalkan; sayap timur museum sedang direnovasi.",
      },
      {
        q: "What does the woman imply about the virtual tour?",
        opts: ["It cannot replace seeing the paintings in person.", "It will take longer than the field trip.", "It is more useful than a real visit.", "It will not include any Impressionist paintings."],
        explain: "'It's not the same as standing in front of the real thing' menyiratkan tur daring tidak bisa menggantikan melihat lukisan aslinya.",
      },
    ],
  ),
  ...longConv(
    3,
    "Narrator: Listen to a conversation between two students. Woman: Hi, Marcus. I had a dentist appointment yesterday and missed biology. Could you tell me what Professor Ortiz covered? Man: Sure. She talked about echolocation in bats. Basically, bats make high-pitched sounds and listen for the echoes that bounce back from objects. Woman: So that's how they find their way in the dark. Man: Right, but it's more precise than that. From the time it takes an echo to return, a bat can tell how far away an insect is, and even how fast it's moving. Woman: Amazing. Did she say what would be on the exam? Man: Not exactly, but she spent a long time on why some moths can escape from bats. Some of them can actually hear the bats' calls and drop to the ground. Woman: I'd better borrow your notes, then. Man: No problem, but good luck reading my handwriting.",
    [
      {
        q: "According to the man, what can a bat learn from an echo?",
        opts: ["How far away an insect is and how fast it is moving", "What color an insect is", "How warm the air is", "Where other bats are sleeping"],
        explain: "Dari lamanya gema kembali, kelelawar tahu jarak dan kecepatan serangga.",
      },
      {
        q: "What does the man imply when he mentions moths?",
        opts: ["The topic may appear on the exam.", "Moths are easier to study than bats.", "He did not understand the lecture.", "The professor will cancel the exam."],
        explain: "Dosen membahas ngengat lama sekali; si pria menyiratkan topik itu mungkin keluar di ujian, sehingga si wanita ingin meminjam catatan.",
      },
    ],
  ),
];

// ---------- Listening Part C: Talks ----------

const partC: Question[] = [
  ...talk(
    1,
    "Narrator: Listen to a talk given to a group of new students. Woman: Good morning, and welcome to the Westfield University Library. I'll be showing you around today. The library is open from eight in the morning until eleven at night, seven days a week. On this first floor you'll find the computers and printers. Printing costs ten cents a page. The second floor is the quiet study area, so please don't use your phones there. To borrow books, you'll need your student ID card, so make sure to bring it with you. You may borrow up to ten books at a time for three weeks. Now, let's walk upstairs and look at the study rooms.",
    [
      {
        q: "Who is the speaker?",
        opts: ["A librarian", "A professor", "A new student", "A bookstore owner"],
        explain: "Ia menyambut mahasiswa baru di perpustakaan dan menjelaskan jam buka serta cara meminjam buku: ia pustakawan.",
      },
      {
        q: "What do students need in order to borrow books?",
        opts: ["Their student ID card", "Ten cents for each book", "A letter from a professor", "A library phone number"],
        explain: "'To borrow books, you'll need your student ID card.' Sepuluh sen adalah biaya mencetak, bukan meminjam.",
      },
    ],
  ),
  ...talk(
    1,
    "Narrator: Listen to a professor talking to her class on the first day of the course. Woman: Welcome to Introduction to Psychology. Before we begin, let me explain how you'll be graded. There will be two exams, a midterm in October and a final in December. Together they count for sixty percent of your grade. Another thirty percent comes from a research paper, which is due on November fifteenth. The last ten percent is for attendance and taking part in class discussions. My office hours are on Wednesday afternoons, so please come and see me if you have any questions.",
    [
      {
        q: "What is the main purpose of the talk?",
        opts: ["To explain how students will be graded", "To introduce a new psychology professor", "To review material for an exam", "To describe a research study"],
        explain: "Dosen berkata 'let me explain how you'll be graded', lalu merinci persentase nilai.",
      },
      {
        q: "When is the research paper due?",
        opts: ["On November fifteenth", "In October", "In December", "On Wednesday afternoon"],
        explain: "Makalah riset dikumpulkan 15 November. Oktober dan Desember adalah waktu ujian.",
      },
    ],
  ),
  ...talk(
    2,
    "Narrator: Listen to part of a lecture in an American history class. Man: In 1860, it took weeks for a letter to travel from the eastern United States to California. To speed things up, a private company created the Pony Express, a mail service that used riders on horseback. The route ran about three thousand kilometers from Missouri to California, with stations every fifteen to twenty-five kilometers. At each station, a rider would jump onto a fresh horse and continue. With this system, mail could cross the country in about ten days, which was remarkably fast for the time. Riders were usually young and light, because a smaller rider allowed the horse to run faster. Yet despite its fame, the Pony Express lasted only about eighteen months. In October 1861, the first transcontinental telegraph line was completed, and messages that had taken ten days could now be sent in minutes. The company soon went out of business.",
    [
      {
        q: "What is the lecture mainly about?",
        opts: ["A fast mail service in the American West", "The invention of the telegraph", "How horses were trained in the 1800s", "The early history of California"],
        explain: "Seluruh kuliah membahas Pony Express. Telegraf hanya disebut sebagai penyebab berakhirnya.",
      },
      {
        q: "According to the speaker, why did the Pony Express go out of business?",
        opts: ["The telegraph made it unnecessary.", "It could not find enough riders.", "Its horses were too slow.", "The government banned it."],
        explain: "Setelah jalur telegraf selesai pada 1861, pesan bisa dikirim dalam hitungan menit.",
      },
    ],
  ),
  ...talk(
    2,
    "Narrator: Listen to part of a lecture in a biology class. Woman: Many people believe that chameleons change color to blend in with their surroundings. That's actually a common misunderstanding. Research shows that chameleons change color mainly to communicate and to control their body temperature. Their skin contains special cells with tiny crystals inside. When a chameleon relaxes or excites these cells, the spacing between the crystals changes, and so does the way the skin reflects light. A male, for example, may turn bright red or yellow to warn a rival or to attract a female. A chameleon may also become darker on a cool morning, because dark colors absorb more heat from the sun.",
    [
      {
        q: "What misunderstanding does the professor mention?",
        opts: ["That chameleons change color mainly to hide", "That chameleons cannot see colors", "That only female chameleons change color", "That chameleons live only in deserts"],
        explain: "Banyak orang mengira bunglon berubah warna untuk menyamar; menurut dosen, itu keliru.",
      },
      {
        q: "According to the professor, why might a chameleon become darker in the morning?",
        opts: ["To absorb more heat", "To hide from predators", "To attract a female", "To warn a rival"],
        explain: "Warna gelap menyerap lebih banyak panas matahari pada pagi yang dingin.",
      },
    ],
  ),
  ...talk(
    3,
    "Narrator: Listen to part of a lecture in a geology class. Man: If you walk through certain fields in New England or the American Midwest, you may come across an enormous boulder sitting all by itself, with no similar rock anywhere nearby. For a long time, these boulders puzzled observers. Some suggested they had been carried by great floods. We now know that they were transported by glaciers. During the last ice age, thick sheets of ice moved slowly across the continent, picking up rocks and carrying them hundreds of kilometers. When the climate warmed and the ice melted, the rocks were simply left behind. Geologists call these boulders glacial erratics, from a Latin word meaning to wander. But erratics are more than curiosities. By matching the type of rock in an erratic to its original source, perhaps a mountain range far to the north, geologists can work out the direction in which the ice traveled.",
    [
      {
        q: "According to the professor, how did glacial erratics reach their present locations?",
        opts: ["Moving sheets of ice carried them.", "Great floods washed them there.", "Volcanic eruptions threw them there.", "Early settlers moved them."],
        explain: "Teori banjir disebut sebagai dugaan lama; yang benar, batu itu diangkut gletser lalu tertinggal saat es mencair.",
      },
      {
        q: "Why are glacial erratics useful to geologists?",
        opts: ["They show the direction in which the ice moved.", "They reveal the age of the oceans.", "They contain fossils of ice age animals.", "They help predict the next ice age."],
        explain: "Dengan mencocokkan jenis batu dengan asalnya, ahli geologi tahu arah gerak lapisan es.",
      },
    ],
  ),
  ...talk(
    3,
    "Narrator: Listen to part of a lecture in an economics class. Woman: Today we'll look at a principle called diminishing marginal utility. Utility simply means the satisfaction a person gets from consuming something, and marginal refers to one additional unit. Imagine you're very hungry and you buy a slice of pizza. That first slice gives you a great deal of satisfaction. The second slice is still enjoyable, but a little less so. By the fourth or fifth slice, you might get almost no satisfaction at all; you might even feel worse. In other words, each additional unit of a good tends to add less satisfaction than the one before. This idea helps explain the so-called paradox of value, that is, why water, which we need to survive, is cheap, while diamonds, which we don't need at all, are expensive. Because water is plentiful, the value of one more liter is very low. Diamonds are scarce, so the value of one more diamond is high.",
    [
      {
        q: "What does the pizza example illustrate?",
        opts: ["Each additional unit gives less satisfaction than the one before.", "Hungry people spend more money on food.", "Prices rise when demand falls.", "Food is a necessity rather than a luxury."],
        explain: "Potongan pertama paling memuaskan, berikutnya makin berkurang: itulah diminishing marginal utility.",
      },
      {
        q: "According to the professor, why are diamonds more expensive than water?",
        opts: ["Diamonds are scarce, so one more diamond has a high value.", "Diamonds are more useful than water.", "The satisfaction from diamonds never decreases.", "Water is more expensive to produce."],
        explain: "Air berlimpah sehingga nilai satu liter tambahan rendah; berlian langka sehingga nilai satu tambahan tinggi.",
      },
    ],
  ),
];

// ---------- Structure ----------

const structure: Question[] = [
  // Dasar
  st(
    1,
    "The Mississippi River _______ through ten states before it reaches the Gulf of Mexico.",
    ["flows", "flowing", "it flows", "to flow"],
    "Kalimat belum punya kata kerja utama untuk subjek 'The Mississippi River'. 'it flows' membuat subjek ganda; 'flowing' dan 'to flow' bukan kata kerja utama.",
  ),
  st(
    1,
    "_______ is the largest planet in the solar system.",
    ["Jupiter", "It is Jupiter", "Because Jupiter", "Jupiter, which"],
    "Kalimat butuh subjek untuk kata kerja 'is'. 'Because Jupiter' dan 'Jupiter, which' membuat kalimat tanpa klausa utama; 'It is Jupiter' memberi dua kata kerja.",
  ),
  st(
    1,
    "Thomas Edison, _______ more than one thousand patents, is best known for the electric light bulb.",
    ["who received", "he received", "and received", "receiving it"],
    "Di antara dua koma diperlukan klausa relatif yang menerangkan Edison: 'who received…'. Kata kerja utama kalimat adalah 'is'.",
  ),
  st(
    1,
    "Sugar maple trees produce a sweet sap _______ can be boiled to make syrup.",
    ["that", "it", "what", "who"],
    "Kata ganti relatif untuk benda adalah 'that' atau 'which'. 'who' untuk orang, 'what' tidak dipakai setelah kata benda, dan 'it' membuat dua klausa tanpa penghubung.",
  ),
  st(
    1,
    "Mount Everest is _______ mountain in the world.",
    ["the highest", "higher", "the higher", "highest than"],
    "Membandingkan satu benda dengan semua lainnya ('in the world') memakai superlatif: 'the highest'.",
  ),
  st(
    1,
    "Many students prefer to study in the library _______ it is quieter than the dormitory.",
    ["because", "because of", "despite", "so"],
    "Setelah rumpang ada klausa lengkap (it is quieter), jadi perlu konjungsi 'because'. 'Because of' dan 'despite' harus diikuti frasa benda; 'so' menyatakan akibat, bukan alasan.",
  ),
  st(
    1,
    "The Wright brothers made the first powered airplane flight _______ 1903.",
    ["in", "on", "at", "since"],
    "Tahun memakai preposisi 'in'. 'Since' dipakai dengan present perfect, bukan simple past.",
  ),
  st(
    1,
    "Penguins cannot fly, but they are excellent _______.",
    ["swimmers", "swim", "swimming", "swimmingly"],
    "Setelah adjective 'excellent' diperlukan kata benda jamak yang sesuai dengan 'they': 'swimmers'.",
  ),
  // Menengah
  st(
    2,
    "_______ by the Romans, the city of London was originally called Londinium.",
    ["Founded", "Founding", "It was founded", "The founding"],
    "Kota itu didirikan (pasif), jadi frasa partisip yang dipakai adalah V3 'Founded'. 'It was founded' membuat dua klausa tanpa penghubung.",
  ),
  st(
    2,
    "Not only _______ the first woman to fly solo across the Atlantic, but she also set several speed records.",
    ["was Amelia Earhart", "Amelia Earhart was", "Amelia Earhart", "did Amelia Earhart"],
    "'Not only' di awal kalimat menuntut inversi: kata kerja bantu sebelum subjek. Dengan 'to be', inversinya 'was Amelia Earhart', bukan 'did'.",
  ),
  st(
    2,
    "The giraffe's long neck allows it _______ leaves from tall trees.",
    ["to reach", "reaching", "reach", "reaches"],
    "Pola 'allow + objek + to-infinitive': 'allows it to reach'.",
  ),
  st(
    2,
    "Hydrogen, _______, makes up about three-quarters of the normal matter in the universe.",
    ["the lightest element", "is the lightest element", "it is the lightest element", "which the lightest element"],
    "Di antara dua koma diperlukan aposisi (frasa benda yang menjelaskan 'Hydrogen'). Pilihan lain menambah kata kerja atau tidak lengkap.",
  ),
  st(
    2,
    "The more a muscle is exercised, _______.",
    ["the stronger it becomes", "it becomes stronger", "the strongest it becomes", "stronger it becomes"],
    "Perbandingan ganda berpola 'The + komparatif …, the + komparatif …': 'the stronger it becomes'.",
  ),
  st(
    2,
    "Despite _______ very small, hummingbirds can fly long distances during migration.",
    ["being", "they are", "are", "to be"],
    "'Despite' adalah preposisi, jadi diikuti gerund atau frasa benda, bukan klausa ('they are') atau to-infinitive.",
  ),
  st(
    2,
    "Rarely _______ in the wild for more than twenty years.",
    ["do lions live", "lions live", "lions do live", "living lions"],
    "Kata negatif 'Rarely' di awal kalimat menuntut inversi: 'do + subjek + V1'.",
  ),
  st(
    2,
    "The professor had her students _______ a summary of the article.",
    ["write", "to write", "written", "writing"],
    "Kausatif 'have + orang + V1': 'had her students write'. 'to write' dipakai setelah 'get', bukan 'have'.",
  ),
  // Mahir
  st(
    3,
    "Only after the Civil War ended _______ to expand rapidly across the West.",
    ["did the railroads begin", "the railroads began", "began the railroads", "the railroads did begin"],
    "'Only after + klausa' di awal kalimat menuntut inversi pada klausa utama: 'did the railroads begin'.",
  ),
  st(
    3,
    "Hardly _______ the experiment when the equipment failed.",
    ["had the researchers begun", "the researchers had begun", "had begun the researchers", "the researchers began"],
    "Pola 'Hardly had + subjek + V3 … when …' memakai inversi dengan past perfect.",
  ),
  st(
    3,
    "_______ hotter than Mercury is its thick atmosphere of carbon dioxide.",
    ["What makes Venus", "Venus makes", "That Venus makes", "It makes Venus"],
    "Subjek kalimat berupa klausa benda 'What makes Venus hotter than Mercury', dengan kata kerja utama 'is'.",
  ),
  st(
    3,
    "The amount of rainfall in a desert is much smaller than _______ in a tropical rainforest.",
    ["that", "those", "it", "which"],
    "Perbandingan harus setara: jumlah hujan dengan jumlah hujan. 'that' menggantikan 'the amount of rainfall' (tunggal); 'those' untuk jamak.",
  ),
  st(
    3,
    "Under no circumstances _______ to enter the laboratory without safety glasses.",
    ["are visitors allowed", "visitors are allowed", "visitors allowed", "allowed are visitors"],
    "Frasa negatif 'Under no circumstances' di awal kalimat menuntut inversi: 'are visitors allowed'.",
  ),
  st(
    3,
    "The bald eagle, _______ the national symbol of the United States since 1782, was once close to extinction.",
    ["which has been", "has been", "it has been", "that has been"],
    "Klausa relatif yang diapit koma (non-defining) memakai 'which', bukan 'that'. 'has been' saja membuat dua kata kerja utama.",
  ),
  st(
    3,
    "_______ by the high cost of housing in cities, many young families are moving to the suburbs.",
    ["Discouraged", "Discouraging", "They are discouraged", "To discourage"],
    "Keluarga itu dibuat enggan oleh harga rumah (pasif), jadi partisip V3 'Discouraged'. 'Discouraging' bermakna aktif (merekalah yang membuat enggan).",
  ),
  st(
    3,
    "It was not until 1920 _______ women in the United States gained the right to vote nationally.",
    ["that", "when", "which", "so"],
    "Pola cleft 'It was not until … that …' selalu memakai 'that'. 'when' terasa wajar, tetapi tidak dipakai dalam pola ini.",
  ),
];

// ---------- Written Expression ----------

const writtenExpression: Question[] = [
  // Dasar
  we(
    1,
    "Water [boil] at 100 degrees Celsius [at sea level], but [on high mountains] it boils at a [lower] temperature.",
    "boil",
    "Subjek 'Water' tunggal, jadi kata kerjanya 'boils'.",
  ),
  we(1, "The [childs] in the study [were asked] to draw pictures [of] their [families].", "childs", "Jamak dari 'child' tidak beraturan: 'children'."),
  we(1, "Elephants are the [largest] land animals, and [they] can [weigh] more than six [ton].", "ton", "Setelah angka lebih dari satu, kata benda harus jamak: 'six tons'."),
  we(
    1,
    "Benjamin Franklin, [who] lived in Philadelphia, [was] a writer, scientist, and [a] inventor [of many] useful devices.",
    "a",
    "Sebelum kata yang diawali bunyi vokal ('inventor') dipakai 'an', bukan 'a'.",
  ),
  we(1, "The students [was] excited [about] the field trip [to] the national [park].", "was", "Subjek 'The students' jamak, jadi kata kerjanya 'were'."),
  we(
    1,
    "Honey [never] spoils [because] it contains very [few] water and [a lot of] sugar.",
    "few",
    "'Water' tidak bisa dihitung, jadi memakai 'little', bukan 'few' (untuk benda yang dapat dihitung).",
  ),
  we(1, "Many people [enjoy] [to watch] the stars on [clear] nights [in] the countryside.", "to watch", "Kata kerja 'enjoy' diikuti gerund: 'enjoy watching'."),
  we(
    1,
    "The Pacific Ocean is [more large] than [the] Atlantic Ocean, [which] is the [second-largest] ocean.",
    "more large",
    "Adjective satu suku kata membentuk komparatif dengan -er: 'larger', bukan 'more large'.",
  ),
  // Menengah
  we(
    2,
    "The number of cars [on] American roads [have increased] [dramatically] [since] the 1950s.",
    "have increased",
    "'The number of …' adalah subjek tunggal, jadi 'has increased'. (Bandingkan: 'A number of cars have…' bermakna jamak.)",
  ),
  we(
    2,
    "Photosynthesis [allows] plants [to convert] sunlight, water, and carbon dioxide [into] food and [releasing] oxygen.",
    "releasing",
    "Struktur paralel: 'to convert … and (to) release oxygen'. Kedua kata kerja harus berbentuk sama.",
  ),
  we(
    2,
    "The Grand Canyon [was formed] [gradual] by the Colorado River [over] millions [of years].",
    "gradual",
    "Yang diterangkan adalah kata kerja 'was formed', jadi perlu adverb: 'gradually'.",
  ),
  we(
    2,
    "Each of the planets [in] our solar system [follows] [their] own path [around] the sun.",
    "their",
    "Subjeknya 'Each' (tunggal), jadi kata gantinya 'its own path'.",
  ),
  we(
    2,
    "After the long winter, the [migrating] geese [returned back] to [their] nesting grounds [in] the north.",
    "returned back",
    "Redundansi: 'return' sudah berarti kembali, jadi 'back' berlebihan. Cukup 'returned'.",
  ),
  we(
    2,
    "Albert Einstein, [who] developed the theory of relativity, [he] [was awarded] the Nobel Prize [in] 1921.",
    "he",
    "Subjek ganda: 'Albert Einstein' sudah menjadi subjek, jadi 'he' harus dihapus.",
  ),
  we(
    2,
    "[Although] the cheetah is the fastest land animal, [but] it can [run] at top speed [for] only a short distance.",
    "but",
    "'Although' dan 'but' tidak dipakai bersamaan dalam satu kalimat. Hapus 'but'.",
  ),
  we(
    2,
    "Researchers have [found] [many evidences] that [regular] exercise [improves] memory.",
    "many evidences",
    "'Evidence' tidak bisa dihitung dan tidak dijamakkan: 'much evidence' atau 'a lot of evidence'.",
  ),
  // Mahir
  we(
    3,
    "Not until the late 1800s [electricity became] [widely] available [in] [large] American cities.",
    "electricity became",
    "Kalimat yang diawali 'Not until …' menuntut inversi: 'did electricity become'.",
  ),
  we(
    3,
    "The climate [of] southern Florida is [considerably] warmer [than Maine], [especially] in winter.",
    "than Maine",
    "Perbandingan harus setara: iklim dengan iklim, bukan iklim dengan negara bagian. Perbaikannya 'than that of Maine'.",
  ),
  we(
    3,
    "Neither the professor nor the students [was] [aware] [that] the experiment [had been] canceled.",
    "was",
    "Pada 'neither … nor …', kata kerja mengikuti subjek terdekat ('the students', jamak): 'were'.",
  ),
  we(
    3,
    "[Writing] in a hurry, the report [contained] [many] errors [that] the editor had to correct.",
    "Writing",
    "Partisip menggantung: laporan tidak menulis, tetapi ditulis. Perbaikannya 'Written in a hurry'.",
  ),
  we(
    3,
    "The museum director had the damaged painting [restore] [by] experts [before] it was [displayed] again.",
    "restore",
    "Kausatif pasif 'have + benda + V3': 'had the painting restored'.",
  ),
  we(
    3,
    "The [economical] growth of the region [depended] [largely] on [its] natural resources.",
    "economical",
    "'Economical' berarti hemat; yang dimaksud 'berkaitan dengan ekonomi' adalah 'economic growth'.",
  ),
  we(
    3,
    "Coral reefs are [home] [for] about 25 percent of all marine species, [despite] [covering] less than 1 percent of the ocean floor.",
    "for",
    "Ungkapan bakunya 'be home to', bukan 'home for'.",
  ),
  we(
    3,
    "Since the invention of the microscope, scientists [discovered] [countless] organisms [that] are [invisible] to the naked eye.",
    "discovered",
    "'Since + titik waktu' menuntut present perfect: 'have discovered'.",
  ),
];

// ---------- Reading Comprehension ----------

const seaOtters = `Sea otters live along the coasts of the northern Pacific Ocean, from Japan to California. Unlike most marine mammals, they do not have a thick layer of fat to keep them warm. Instead, they depend on their fur, which is the densest of any animal. A single square centimeter of a sea otter's skin can contain more than 100,000 hairs. Air trapped between these hairs keeps the cold water away from the otter's body.

Because they lose heat quickly, sea otters must eat a great deal. An adult eats about one-quarter of its body weight every day. Its favorite foods include sea urchins, crabs, and clams. To open a hard shell, an otter often floats on its back, places a flat rock on its chest, and strikes the shell against the rock until it breaks. Sea otters are one of the few mammals other than primates known to use tools.

Sea otters also play an important role in their environment. Sea urchins feed on kelp, a large seaweed that forms underwater forests. When otters eat the urchins, the kelp forests can grow, and these forests provide shelter for many kinds of fish.`;

const erieCanal = `In the early 1800s, moving goods across the United States was slow and expensive. Farmers in the western regions had few ways to send their crops to the cities on the East Coast. Roads were rough, and wagons could carry only small loads. To solve this problem, the state of New York decided to build a canal connecting the Hudson River with Lake Erie.

Construction began in 1817. Many people doubted that the project could succeed, and some even called it "Clinton's Ditch," after DeWitt Clinton, the governor who supported it. Thousands of workers dug the canal by hand, using shovels, horses, and simple machines. When it opened in 1825, the canal was 584 kilometers long and had 83 locks, which raised and lowered boats as the height of the land changed.

The canal was an immediate success. The cost of shipping a ton of goods from Buffalo to New York City fell from about $100 to less than $10, and the trip took about eight days instead of several weeks. New York City soon became the busiest port in the country, and towns such as Rochester and Syracuse grew rapidly along the canal's route. Within a few decades, however, railroads began to replace canals as the main way of moving goods.`;

const caves = `Most of the world's large caves are found in limestone, a sedimentary rock made mainly of calcium carbonate. Limestone forms over millions of years from the shells and skeletons of tiny sea creatures that settle on the ocean floor. Although the rock appears solid, it is surprisingly vulnerable to water.

The process begins when rain falls through the atmosphere and absorbs carbon dioxide. As the water soaks through the soil, it picks up even more carbon dioxide from decaying plants, becoming a weak acid known as carbonic acid. When this acidic water seeps into cracks in the limestone, it slowly dissolves the rock. Over tens of thousands of years, the cracks widen into passages, and the passages eventually grow into large chambers. Geologists call landscapes shaped in this way karst. Karst regions are often marked by sinkholes, disappearing streams, and underground rivers.

Once a cave has formed, a second process begins to decorate it. Water dripping from the ceiling of a cave contains dissolved calcium carbonate. When a drop is exposed to the air of the cave, it releases some of its carbon dioxide, and a tiny amount of mineral is left behind. Drop by drop, these deposits build up into icicle-shaped formations called stalactites, which hang from the ceiling. Where the drops land on the floor, similar formations called stalagmites grow upward. In some caves, a stalactite and a stalagmite eventually meet to form a column.

Because these formations grow extremely slowly, often less than a centimeter per century, scientists can study them to learn about past climates. Layers within a stalagmite, much like the rings of a tree, record changes in rainfall and temperature over thousands of years.`;

const hudsonRiver = `The Hudson River School was the first major movement in American painting. It emerged in the 1820s, when a group of artists in New York began producing large, detailed landscapes of the Hudson River Valley and the nearby Catskill and Adirondack Mountains. The movement was not a formal school with classrooms; the name was applied later by critics, some of whom used it with a hint of disrespect.

The founder of the movement is generally considered to be Thomas Cole, an English-born painter who moved to the United States as a young man. Cole was deeply impressed by the wild American scenery, which seemed to him far grander than the carefully farmed countryside of Europe. His paintings often showed towering cliffs, storm clouds, and tiny human figures, suggesting that nature was powerful and that people were small in comparison.

Cole's followers, including Asher Durand and Frederic Church, shared his love of the wilderness, but their styles differed. Durand encouraged artists to make careful sketches outdoors rather than relying on memory, and his works are calm and precise. Church, by contrast, traveled to South America and the icy waters off Labrador in search of dramatic subjects, and his enormous canvases attracted crowds who paid to view them.

By the 1870s, the movement had begun to lose popularity. Many younger artists had studied in Paris and preferred the looser brushwork of French painting. Nevertheless, the Hudson River School had a lasting influence. Its romantic images of untouched land helped shape the way Americans thought about their country and encouraged public support for the creation of national parks.`;

const colonialMoney = `In the American colonies of the seventeenth and eighteenth centuries, coins were persistently scarce. Britain prohibited the colonies from minting their own coins and discouraged the export of British currency to them, while the colonists' frequent purchases of imported goods drained away what little hard money they obtained. Faced with this shortage, colonists turned to a variety of substitutes.

The most widespread of these was commodity money, in which a commonly traded good served as a medium of exchange. In Virginia and Maryland, tobacco filled this role so thoroughly that taxes, fines, and even the salaries of ministers were stated in pounds of tobacco. In New England, settlers adopted wampum, strings of polished shell beads that Native Americans had long exchanged as gifts and as tokens of agreement. Elsewhere, corn, cattle, and animal skins changed hands as payment.

Commodity money, however, had serious drawbacks. Its value fluctuated with harvests and market conditions, so a debt worth a certain amount in spring might be worth considerably less after an abundant autumn crop. Moreover, people naturally paid their debts with the poorest goods they could find while keeping the best for themselves, a tendency that steadily lowered the quality of the commodity in circulation. When colonists learned to manufacture imitation wampum from inferior shells, its value collapsed.

To overcome these difficulties, Massachusetts in 1690 became the first colony to issue paper money, initially to pay soldiers returning from a failed military expedition. Other colonies soon followed. Paper currency was easier to carry and could be produced in whatever quantity a government chose, an advantage that proved to be a temptation. Several colonies printed far more notes than they could later redeem, causing sharp inflation. Alarmed British merchants, who did not wish to be repaid in currency of declining value, persuaded Parliament to restrict colonial paper money in 1751 and again in 1764, a policy that many colonists bitterly resented.`;

const comets = `For most of human history, comets were regarded as omens: sudden, unpredictable visitors whose appearance foretold disaster. It was not until 1705 that the English astronomer Edmond Halley, applying Isaac Newton's laws of motion, demonstrated that the comets observed in 1531, 1607, and 1682 were in fact a single object traveling in a long oval orbit around the Sun. He predicted that it would return in 1758. Halley did not live to see his prediction confirmed, but the comet reappeared on schedule and now bears his name.

Today astronomers describe a comet as a "dirty snowball," a nucleus of frozen water, carbon dioxide, and other ices mixed with rock and dust. The nucleus is typically only a few kilometers across. While a comet remains in the cold outer regions of the solar system, it is virtually inactive. As it approaches the Sun, however, solar heat causes the ices to change directly from solid to gas, releasing dust and forming a glowing cloud called the coma, which can be larger than a planet.

Two distinct tails often stream from the coma. The dust tail, curved and yellowish, reflects sunlight. The ion tail, straight and bluish, consists of electrically charged gas pushed outward by the solar wind, a constant flow of particles from the Sun. Because the solar wind blows away from the Sun, the ion tail points away from it regardless of the direction in which the comet is moving; thus, as a comet leaves the inner solar system, it actually travels tail first.

Comets are of particular interest to scientists because they are thought to be largely unchanged since the solar system formed some 4.6 billion years ago. Some researchers have further proposed that comets striking the young Earth delivered a significant portion of its water, although measurements of the chemical makeup of comet ice have so far produced conflicting evidence.`;

const reading: Question[] = [
  // Dasar: Sea otters
  rd(MAIN, 1, seaOtters, "What is the passage mainly about?", ["How sea otters survive and their role in the ocean", "How kelp forests grow", "Why primates use tools", "The fishing industry in California"], "Ketiga paragraf membahas sea otter: cara bertahan dari dingin, cara makan, dan perannya bagi lingkungan."),
  rd(MAIN, 1, seaOtters, "What is the main idea of the second paragraph?", ["Sea otters need a lot of food and have a special way of eating it.", "Sea otters are the only mammals that use tools.", "Sea urchins are dangerous to sea otters.", "Sea otters sleep while floating on their backs."], "Paragraf 2 membahas banyaknya makanan sea otter dan caranya membuka cangkang dengan batu. 'Only mammals' salah karena primata juga memakai alat."),
  rd(DETAIL, 1, seaOtters, "According to the passage, how do sea otters stay warm?", ["With their very thick fur", "With a thick layer of fat", "By staying near warm beaches", "By floating in the sun"], "Teks menyebut mereka tidak punya lapisan lemak; yang menghangatkan adalah bulu yang sangat rapat."),
  rd(DETAIL, 1, seaOtters, "How much does an adult sea otter eat each day?", ["About one-quarter of its body weight", "About half of its body weight", "About 100,000 small fish", "About one crab"], "'An adult eats about one-quarter of its body weight every day.'"),
  voc(1, seaOtters, "densest", 1, ["thickest", "softest", "darkest", "longest"], "Bulu yang paling 'dense' berarti paling rapat atau tebal: 100.000 helai per sentimeter persegi."),
  voc(1, seaOtters, "strikes", 2, ["hits", "throws", "holds", "cleans"], "'Strike' berarti memukul; cangkang dipukulkan ke batu sampai pecah."),
  rd(INFER, 1, seaOtters, "It can be inferred from paragraph 3 that if sea otters disappeared from an area,", ["the kelp forests there would probably shrink", "the sea urchins there would disappear", "fish there would have more shelter", "the water there would become colder"], "Tanpa sea otter, bulu babi bertambah dan memakan kelp, sehingga hutan kelp menyusut."),
  ref(1, seaOtters, "they", 1, "they do not have a thick layer of fat", ["sea otters", "marine mammals", "coasts", "layers of fat"], "Kalimatnya membandingkan sea otter dengan mamalia laut lain: 'Unlike most marine mammals, they (sea otters) do not have…'."),
  ref(1, seaOtters, "it", 2, "until it breaks", ["the shell", "the rock", "the chest", "the otter"], "Cangkang yang dipukulkan ke batu itulah yang pecah: 'until it (the shell) breaks'."),
  rd(NOT, 1, seaOtters, "Which of the following is NOT mentioned as a food that sea otters eat?", ["Kelp", "Sea urchins", "Crabs", "Clams"], "Kelp dimakan bulu babi, bukan sea otter."),

  // Dasar: Erie Canal
  rd(MAIN, 1, erieCanal, "What does the passage mainly discuss?", ["The building of the Erie Canal and its effects", "The life of DeWitt Clinton", "The history of American railroads", "Farming in the western United States"], "Teks membahas alasan dibangunnya kanal, pembangunannya, dan dampaknya."),
  rd(MAIN, 1, erieCanal, "Which of the following would be the best title for the passage?", ["A Waterway That Transformed Trade", "The Rise of the Railroads", "Farm Life in the 1800s", "The Governors of New York"], "Judul terbaik mencakup seluruh isi: kanal yang mengubah perdagangan. Pilihan lain hanya detail kecil."),
  rd(DETAIL, 1, erieCanal, "According to the passage, what was the purpose of the locks?", ["To raise and lower boats", "To stop floods", "To keep out wagons", "To collect money from boats"], "'83 locks, which raised and lowered boats as the height of the land changed.'"),
  rd(DETAIL, 1, erieCanal, "After the canal opened, how long did the trip from Buffalo to New York City take?", ["About eight days", "Several weeks", "About one day", "About a month"], "'The trip took about eight days instead of several weeks.'"),
  voc(1, erieCanal, "doubted", 2, ["were not sure", "hoped", "announced", "remembered"], "'Doubt' berarti ragu atau tidak yakin."),
  voc(1, erieCanal, "rapidly", 3, ["quickly", "slightly", "quietly", "rarely"], "'Rapidly' berarti dengan cepat."),
  rd(INFER, 1, erieCanal, "It can be inferred from paragraph 2 that the name \"Clinton's Ditch\" was", ["meant to criticize the project", "the official name of the canal", "chosen by Governor Clinton himself", "given after the canal became a success"], "Nama itu dipakai orang yang meragukan proyek; 'ditch' (parit) terdengar meremehkan."),
  rd(INFER, 1, erieCanal, "What can be inferred about the Erie Canal by the late 1800s?", ["It had become less important for moving goods.", "It had been made twice as long.", "It was used only by farmers.", "It had been closed by the government."], "Kalimat terakhir menyebut kereta api mulai menggantikan kanal dalam beberapa dekade."),
  ref(1, erieCanal, "it", 2, "the governor who supported it", ["the project", "the state", "the river", "the name"], "'The governor who supported it' merujuk ke proyek kanal yang diragukan banyak orang."),
  rd(NOT, 1, erieCanal, "According to the passage, all of the following were used to build the canal EXCEPT", ["steam engines", "shovels", "horses", "simple machines"], "Teks hanya menyebut sekop, kuda, dan mesin sederhana."),
  rd(NOT, 1, erieCanal, "Which of the following is NOT mentioned as a result of the canal?", ["Farmers moved to the East Coast.", "Shipping costs fell sharply.", "Towns along the route grew.", "New York City became the busiest port."], "Tidak ada keterangan petani pindah ke pantai timur; yang dikirim adalah hasil panennya."),

  // Menengah: Caves
  rd(MAIN, 2, caves, "What is the passage mainly about?", ["How limestone caves and their formations develop", "The life of sea creatures in ancient oceans", "Methods for exploring underground rivers", "The effects of climate change on caves"], "Teks menjelaskan terbentuknya gua kapur, lalu stalaktit dan stalagmit di dalamnya."),
  rd(DETAIL, 2, caves, "According to the passage, what turns rainwater into a weak acid?", ["Carbon dioxide from the air and from decaying plants", "Calcium carbonate in the limestone", "Minerals in underground rivers", "Salt from the ocean"], "Air hujan menyerap CO₂ dari udara dan dari tumbuhan membusuk di tanah, lalu menjadi asam karbonat."),
  rd(DETAIL, 2, caves, "According to the passage, where do stalagmites form?", ["On the floor of a cave", "On the ceiling of a cave", "In underground rivers", "Inside sinkholes"], "Stalagmit tumbuh ke atas dari lantai tempat tetesan jatuh; stalaktit menggantung di langit-langit."),
  voc(2, caves, "vulnerable", 1, ["easily damaged", "extremely heavy", "completely dry", "highly valuable"], "Kapur tampak padat, tetapi 'vulnerable' (mudah rusak) oleh air yang melarutkannya."),
  voc(2, caves, "seeps", 2, ["flows slowly", "freezes", "explodes", "evaporates"], "'Seep' berarti merembes atau mengalir perlahan melalui celah."),
  rd(INFER, 2, caves, "It can be inferred from paragraph 4 that a stalagmite 50 centimeters tall", ["probably took thousands of years to form", "formed within a few decades", "contains no layers", "grew down from the ceiling"], "Jika tumbuh kurang dari 1 cm per abad, 50 cm butuh setidaknya 5.000 tahun."),
  rd(INFER, 2, caves, "Which of the following can be inferred about karst regions?", ["Water often flows beneath the surface there.", "They receive almost no rainfall.", "They are found only near the ocean.", "They contain very little limestone."], "Ciri karst adalah sungai yang menghilang dan sungai bawah tanah: air mengalir di bawah permukaan."),
  ref(2, caves, "it", 2, "it slowly dissolves the rock", ["the acidic water", "the limestone", "the soil", "the crack"], "'When this acidic water seeps into cracks…, it slowly dissolves the rock': yang melarutkan batu adalah air asam."),
  ref(2, caves, "which", 3, "which hang from the ceiling", ["stalactites", "stalagmites", "minerals", "caves"], "Klausa 'which hang from the ceiling' menerangkan kata benda tepat sebelumnya, stalactites."),
  rd(NOT, 2, caves, "Which of the following is NOT mentioned as a feature of karst landscapes?", ["Volcanic craters", "Sinkholes", "Disappearing streams", "Underground rivers"], "Teks hanya menyebut sinkhole, sungai yang menghilang, dan sungai bawah tanah."),

  // Menengah: Hudson River School
  rd(MAIN, 2, hudsonRiver, "What is the main topic of the passage?", ["An early American art movement and its painters", "Thomas Cole's life in England", "The creation of the national parks", "French influence on American painting"], "Teks membahas Hudson River School: awal mula, tokoh, gaya, dan pengaruhnya."),
  rd(MAIN, 2, hudsonRiver, "What is the main purpose of paragraph 3?", ["To compare the styles of two of Cole's followers", "To describe Cole's childhood", "To explain why the movement declined", "To list where famous paintings are kept"], "Paragraf 3 membandingkan Durand (tenang, teliti) dan Church (dramatis), ditandai 'by contrast'."),
  rd(DETAIL, 2, hudsonRiver, "According to the passage, why did the Hudson River School lose popularity?", ["Younger artists preferred the style of French painting.", "The Hudson River Valley was developed.", "Critics refused to review the paintings.", "The paintings became too expensive to make."], "Pelukis muda belajar di Paris dan menyukai sapuan kuas gaya Prancis."),
  voc(2, hudsonRiver, "grander", 2, ["more impressive", "more peaceful", "more crowded", "more familiar"], "'Grand' berarti megah atau mengesankan; pemandangan liar Amerika terasa lebih megah daripada ladang Eropa."),
  rd(INFER, 2, hudsonRiver, "It can be inferred from paragraph 1 that some critics", ["did not fully respect the artists", "taught classes at the school", "lived in the Catskill Mountains", "invented the landscape style"], "Nama itu diberikan sebagian kritikus 'with a hint of disrespect', jadi mereka tidak sepenuhnya menghargai para pelukis itu."),
  ref(2, hudsonRiver, "Its", 4, "Its romantic images of untouched land", ["the Hudson River School", "French painting", "Paris", "popularity"], "Kalimat sebelumnya membahas pengaruh Hudson River School; 'Its romantic images' adalah lukisan aliran itu."),
  rd(NOT, 2, hudsonRiver, "According to the passage, Thomas Cole's paintings often included all of the following EXCEPT", ["busy city streets", "towering cliffs", "storm clouds", "tiny human figures"], "Cole melukis alam liar, bukan jalanan kota."),
  rd(NOT, 2, hudsonRiver, "Which of the following is NOT mentioned about Frederic Church?", ["He taught painting in Paris.", "He traveled to South America.", "He sailed to Labrador.", "People paid to see his paintings."], "Paris hanya disebut sebagai tempat belajar pelukis muda di paragraf 4, bukan tentang Church."),

  // Mahir: Colonial money
  rd(MAIN, 3, colonialMoney, "What is the passage mainly about?", ["How colonists dealt with a shortage of coins", "Trade between Native Americans and Europeans", "The causes of the American Revolution", "The growing of tobacco in Virginia"], "Seluruh teks membahas kelangkaan koin dan pengganti yang dicoba: uang komoditas lalu uang kertas."),
  rd(MAIN, 3, colonialMoney, "How is the information in the passage organized?", ["A problem is described, followed by attempted solutions and their weaknesses.", "Events are listed in order of their importance.", "Two economic theories are compared, and one is rejected.", "A general rule is stated and then supported with statistics."], "Paragraf 1 masalah (koin langka), paragraf 2–4 solusi beserta kelemahannya."),
  rd(DETAIL, 3, colonialMoney, "According to the passage, why did Massachusetts first issue paper money?", ["To pay soldiers after an unsuccessful military expedition", "To replace tobacco that had been damaged", "To buy goods from Native Americans", "To repay its debts to British merchants"], "'Initially to pay soldiers returning from a failed military expedition.'"),
  rd(DETAIL, 3, colonialMoney, "According to paragraph 1, which of the following contributed to the shortage of coins?", ["Colonists spent their coins on goods from abroad.", "Coins were melted down to make tools.", "Native Americans refused to accept coins.", "Colonial governments hid coins from Britain."], "Pembelian barang impor 'drained away what little hard money they obtained'."),
  voc(3, colonialMoney, "fluctuated", 3, ["changed irregularly", "increased steadily", "remained fixed", "disappeared completely"], "Nilainya naik turun mengikuti panen dan pasar: 'fluctuate'."),
  voc(3, colonialMoney, "redeem", 4, ["exchange for something of value", "print again", "hide", "count"], "Koloni mencetak uang lebih banyak daripada yang bisa ditukar kembali dengan sesuatu yang bernilai, sehingga terjadi inflasi."),
  rd(INFER, 3, colonialMoney, "It can be inferred from paragraph 3 that a colonist who owed someone tobacco would prefer to pay", ["with tobacco of low quality", "with coins instead", "before the autumn harvest", "in imitation wampum"], "Orang membayar utang dengan barang terburuk. Membayar sebelum panen justru lebih mahal, karena nilai tembakau turun setelah panen melimpah."),
  rd(INFER, 3, colonialMoney, "The passage suggests that British merchants opposed colonial paper money mainly because", ["they would be repaid with money that had lost value", "it was too difficult to carry", "it encouraged the use of wampum", "it was printed in Britain"], "Mereka 'did not wish to be repaid in currency of declining value' akibat inflasi."),
  ref(3, colonialMoney, "they", 1, "what little hard money they obtained", ["the colonists", "British officials", "imported goods", "coins"], "'The colonists' frequent purchases … drained away what little hard money they obtained': yang memperoleh uang adalah para kolonis."),
  ref(3, colonialMoney, "its", 3, "its value collapsed", ["wampum", "the debt", "the autumn crop", "tobacco"], "Setelah wampum tiruan dibuat dari kerang murahan, nilai wampum itulah yang jatuh."),
  rd(NOT, 3, colonialMoney, "All of the following are mentioned as forms of commodity money EXCEPT", ["silver bars", "tobacco", "cattle", "animal skins"], "Teks menyebut tembakau, wampum, jagung, ternak, dan kulit hewan; batangan perak tidak disebut."),
  rd(NOT, 3, colonialMoney, "Which of the following is NOT given as a disadvantage of commodity money?", ["Native American traders refused to accept it.", "Its value depended on the size of harvests.", "Its quality tended to decline over time.", "It could be imitated with cheaper materials."], "Penduduk asli justru sudah lama memakai wampum; penolakan tidak pernah disebut."),

  // Mahir: Comets
  rd(MAIN, 3, comets, "What is the passage primarily concerned with?", ["The nature and behavior of comets", "The life of Edmond Halley", "The origin of Earth's oceans", "Newton's laws of motion"], "Halley dan asal air Bumi hanya bagian kecil; inti teks adalah apa itu komet dan bagaimana perilakunya."),
  rd(DETAIL, 3, comets, "According to the passage, what causes the coma to form?", ["Ices in the nucleus turning into gas as the comet nears the Sun", "Collisions between comets", "Sunlight reflecting off the dust tail", "The solar wind freezing the gas around the comet"], "Panas matahari membuat es berubah langsung menjadi gas, melepaskan debu, dan membentuk coma."),
  voc(3, comets, "distinct", 3, ["separate", "bright", "similar", "temporary"], "Dua ekor yang 'distinct' berarti terpisah dan berbeda: ekor debu dan ekor ion."),
  rd(INFER, 3, comets, "It can be inferred from paragraph 1 that before Halley's work, most people believed that comets", ["appeared at random", "traveled around the Sun regularly", "were made mostly of ice", "could be predicted with Newton's laws"], "Komet dianggap 'sudden, unpredictable visitors', yaitu muncul secara acak."),
  rd(INFER, 3, comets, "Which of the following can be inferred about a comet in the outer solar system?", ["It probably has no visible tail.", "Its coma is at its largest.", "Its ion tail points toward the Sun.", "It is heated strongly by the solar wind."], "Jauh dari matahari komet 'virtually inactive'; coma dan ekor baru terbentuk saat mendekati matahari."),
  ref(3, comets, "it", 1, "He predicted that it would return", ["the comet seen in 1531, 1607, and 1682", "Newton's laws of motion", "the orbit", "the Sun"], "Halley meramalkan benda tunggal itu (komet yang terlihat tiga kali) akan kembali pada 1758."),
  ref(3, comets, "it", 3, "the ion tail points away from it", ["the Sun", "the coma", "the comet", "the solar wind"], "Angin matahari bertiup menjauhi matahari, jadi ekor ion 'points away from it (the Sun)'."),
  rd(NOT, 3, comets, "According to the passage, all of the following are true of the ion tail EXCEPT", ["It reflects sunlight.", "It is straight.", "It is bluish.", "It is made of electrically charged gas."], "Yang memantulkan cahaya matahari adalah ekor debu, bukan ekor ion."),
  rd(NOT, 3, comets, "Which of the following is NOT mentioned as a material in a comet's nucleus?", ["Iron", "Frozen water", "Carbon dioxide", "Dust"], "Inti komet: es air, karbon dioksida, es lain, batu, dan debu. Besi tidak disebut."),
];

export const toeflItpBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...partA, ...partB, ...partC, ...structure, ...writtenExpression, ...reading],
  taskGroups: [
    { name: "Listening Comprehension", tasks: ["Part A: Short conversations", "Part B: Longer conversations", "Part C: Talks"] },
    { name: "Structure and Written Expression", tasks: ["Structure", "Written Expression"] },
    { name: "Reading Comprehension", tasks: [MAIN, DETAIL, VOCAB, INFER, REF, NOT] },
  ],
  taskAlias: {
    "Short conversation": "Part A: Short conversations",
    "Longer conversation": "Part B: Longer conversations",
    Talk: "Part C: Talks",
    "Main idea": MAIN,
    Detail: DETAIL,
    Vocabulary: VOCAB,
    Inference: INFER,
    Reference: REF,
  },
};
