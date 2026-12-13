import type { Exam, Question } from "../types";
import { mc } from "../build";

/**
 * Bank soal TOEFL iBT (format baru sejak 21 Januari 2026): banyak soal per jenis
 * tugas, bertahap dari Dasar (≈B1) ke Menengah (≈B2) dan Mahir (≈C1). Semua soal
 * ditulis tim Tutur meniru jenis tugas resmi, bukan salinan soal ETS.
 */

type Lv = 1 | 2 | 3;
/** [perintah, opsi (yang pertama benar), penjelasan] */
type Item = [prompt: string, opts: string[], explain?: string];

// ---------- Pembuat soal per jenis tugas ----------

/** C-test: separuh akhir kata dihapus (untuk kata ganjil, bagian yang dihapus lebih panjang). */
const cut = (w: string) => `${w.slice(0, Math.floor(w.length / 2))}___`;

/**
 * Complete the Words: paragraf dengan beberapa kata bertanda {kata}. Tiap tanda
 * menjadi satu soal; di soal itu hanya kata tersebut yang terpotong.
 */
const ctw = (level: Lv, paragraph: string, explains: string[]): Question[] => {
  const marks = [...paragraph.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
  return marks.map((answer, i): Question => {
    let k = 0;
    const passage = paragraph.replace(/\{(\w+)\}/g, (_, w: string) => (k++ === i ? cut(w) : w));
    const display = passage.split(/(?<=[.!?])\s+/).find((s) => s.includes("___"));
    return {
      type: "type",
      task: "Complete the Words",
      level,
      prompt: "Complete the word with the missing letters. Type the whole word.",
      passage,
      display,
      answer,
      explain: explains[i],
    };
  });
};

const withPassage = (task: string) => (level: Lv, passage: string, items: Item[]) =>
  items.map(([prompt, opts, explain]) => mc({ task, level, passage, prompt, opts, explain }));

const withAudio = (task: string) => (level: Lv, audio: string, items: Item[]) =>
  items.map(([prompt, opts, explain]) => mc({ task, level, audio, prompt, opts, explain }));

const daily = withPassage("Read in Daily Life");
const academic = withPassage("Read an Academic Passage");
const conversation = withAudio("Listen to a Conversation");
const announcement = withAudio("Listen to an Announcement");
const talk = withAudio("Listen to an Academic Talk");

const respond = (level: Lv, audio: string, opts: string[], explain: string): Question =>
  mc({ task: "Listen and Choose a Response", level, audio, prompt: "Choose the best response to what you hear.", opts, explain });

/** Build a Sentence: `items` = kata/frasa kalimat jawaban dalam urutan benar. */
const build = (level: Lv, said: string, items: string[], full: string, note: string): Question => ({
  type: "order",
  task: "Build a Sentence",
  level,
  prompt: `Put the words in order to make a correct response to: "${said}"`,
  items,
  explain: `${full} ${note}`,
});

const emailChecklist = [
  "Salam pembuka dan penutup sesuai penerima.",
  "Tujuan email jelas sejak kalimat pertama atau kedua.",
  "Ketiga poin dalam perintah terjawab semua.",
  "Nada sesuai penerima: santai untuk teman, sopan dan formal untuk dosen atau kantor.",
  "Minimal 80 kata, ejaan dan tata bahasa benar.",
];

const email = (level: Lv, prompt: string, model?: string): Question => ({
  type: "write",
  task: "Write an Email",
  level,
  prompt: `${prompt} Write at least 80 words. You have 7 minutes.`,
  minWords: 80,
  minutes: 7,
  checklist:
    level === 3
      ? [...emailChecklist, "Memakai ungkapan sopan tidak langsung (I was wondering if…, Would it be possible…) agar permintaan tidak terdengar memaksa."]
      : emailChecklist,
  model,
});

const discussionChecklist = [
  "Pendapat Anda jelas sejak kalimat pertama.",
  "Ada minimal satu alasan yang dikembangkan dengan contoh atau penjelasan.",
  "Menanggapi ide salah satu mahasiswa (setuju atau tidak, lalu menambah ide baru), bukan sekadar mengulangnya.",
  "Minimal 100 kata, kalimat bervariasi, ejaan benar.",
];

const discussion = (level: Lv, subject: string, board: string, model?: string): Question => ({
  type: "write",
  task: "Write for an Academic Discussion",
  level,
  prompt: `Your professor is teaching a class on ${subject}. Write a post responding to the professor's question. Express and support your opinion and make a contribution to the discussion in your own words. Write at least 100 words. You have 10 minutes.`,
  passage: board,
  minWords: 100,
  minutes: 10,
  checklist:
    level === 3
      ? [...discussionChecklist, "Mengakui sisi lain (Admittedly…, While it is true that…) lalu menjelaskan mengapa pendapat Anda tetap lebih kuat."]
      : discussionChecklist,
  model,
});

const repeat = (level: Lv, context: string, text: string): Question => ({
  type: "speak",
  task: "Listen and Repeat",
  level,
  prompt: `${context} Listen, then repeat the sentence exactly as you heard it.`,
  audio: text,
  text,
  speakSeconds: level === 1 ? 8 : level === 2 ? 10 : 14,
  checklist: ["Semua kata terulang dengan urutan yang sama, tanpa ditambah atau dilewati.", "Mulai bicara segera setelah audio selesai.", "Pelafalan jelas dan intonasi alami."],
});

const interviewChecklist: Record<Lv, string[]> = {
  1: ["Langsung menjawab pertanyaan di kalimat pertama.", "Memberi satu atau dua alasan dengan contoh pribadi.", "Bicara lancar sampai waktu hampir habis, tanpa jeda panjang."],
  2: [
    "Pendapat jelas di awal jawaban.",
    "Dua alasan, masing-masing dengan contoh konkret.",
    "Memakai penghubung (first, another reason, for example).",
    "Bicara lancar sampai waktu hampir habis.",
  ],
  3: [
    "Posisi jelas dan bernuansa (to some extent, it depends on…).",
    "Membahas kelebihan dan kekurangan atau sudut pandang lain.",
    "Kosakata akademik dan kalimat kompleks yang tetap jelas.",
    "Ditutup dengan kesimpulan singkat sebelum waktu habis.",
  ],
};

const interview = (level: Lv, question: string, model?: string): Question => ({
  type: "speak",
  task: "Take an Interview",
  level,
  prompt: `Interviewer: "${question}" Answer in 45 seconds.`,
  speakSeconds: 45,
  checklist: interviewChecklist[level],
  model,
});

// ---------- Reading: Complete the Words ----------

const completeWords = [
  ...ctw(1, "Bees are small insects, but they are very important. They carry pollen from one flower to {another}, which helps plants produce fruit. Without bees, many of the foods we eat {would} become rare and expensive.", [
    "Pola from one … to another (dari satu … ke yang lain).",
    "Kalimat pengandaian tanpa lebah: would + kata kerja dasar (would become).",
  ]),
  ...ctw(1, "The first bicycles were made of wood and had no pedals. Riders pushed against the ground with {their} feet to move forward. Later, inventors added pedals and rubber tyres, which made cycling much {faster} and more comfortable.", [
    "Kata ganti kepunyaan untuk riders (jamak): their.",
    "Setelah much dan sejajar dengan more comfortable, perlu bentuk perbandingan: faster.",
  ]),
  ...ctw(1, "Sleep helps the brain store new information. Students who sleep well before an exam often {remember} more than students who stay up late.", [
    "Butuh kata kerja setelah often; subjek jamak (students) jadi tanpa -s: remember.",
  ]),
  ...ctw(2, "Glaciers are large masses of ice that move slowly across the land. As they move, they {gradually} shape deep valleys in the rock beneath them. {Because} glaciers react quickly to changes in temperature, scientists {consider} them useful indicators of climate change.", [
    "Adverbia (-ly) menerangkan kata kerja shape; cocok dengan gerak glasier yang lambat.",
    "Anak kalimat yang menyatakan alasan: Because + subjek + kata kerja.",
    "Pola consider + objek + sifat (consider them useful = menganggap mereka berguna).",
  ]),
  ...ctw(2, "In many cities, public libraries have changed their role. Instead of {simply} lending books, they now offer computer classes, study rooms, and community events. This shift reflects the {growing} demand for free public spaces.", [
    "Adverbia simply (sekadar) sebelum gerund lending.",
    "Adjektiva bentuk -ing sebelum kata benda demand: growing demand (permintaan yang terus naik).",
  ]),
  ...ctw(3, "The placebo effect occurs when patients improve after receiving a treatment with no active ingredient. Researchers {believe} that expectations play a central role, since patients who are convinced a pill will help often report {measurable} relief. This makes the effect {particularly} difficult to control in clinical trials.", [
    "Kata kerja setelah subjek jamak Researchers, diikuti that-clause: believe.",
    "Adjektiva sebelum relief; akhiran -able (dapat diukur) melengkapi measu-.",
    "Adverbia penguat sebelum adjektiva difficult: particularly (terutama, sangat).",
  ]),
  ...ctw(3, "Early maps were often {shaped} by politics as much as by geography. Rulers commissioned maps that placed their own territory at the centre, {thereby} reinforcing a sense of national importance.", [
    "Kalimat pasif were + V3: shaped by politics (dibentuk oleh politik).",
    "Thereby + -ing menyatakan akibat (dengan demikian). Therefore tidak lazim langsung diikuti -ing seperti ini.",
  ]),
];

// ---------- Reading: Read in Daily Life ----------

const cafeHours = `Campus Café: Opening Hours
Monday to Friday: 7:30 a.m. – 6:00 p.m.
Saturday: 9:00 a.m. – 2:00 p.m.
Sunday: Closed

Students who show their student ID get 10% off all hot drinks.
Free refills on filter coffee before 10 a.m.`;

const studyTexts = `Maya (4:15 p.m.): Hi Leo! Are you still coming to the study session tonight?
Leo (4:17 p.m.): Yes, but my bus is running late. I might get there around 7:20 instead of 7.
Maya (4:18 p.m.): No problem. We're in Room 204 now, not 210. The projector in 210 is broken.
Leo (4:19 p.m.): Got it. Should I bring anything?
Maya (4:20 p.m.): Just your notes from Chapter 5.`;

const libraryEmail = `From: University Library
To: Julia Santos
Subject: Item due soon

Dear Julia,
The following item is due on 14 March: "Introduction to Marine Biology" (3rd edition).
Items can usually be renewed online up to two times, unless another reader has placed a hold request. This item currently has a hold request, so it cannot be renewed. Please return it by the due date to avoid a fine of $0.50 per day.

Library Services`;

const fitnessNotice = `Riverside Fitness Centre: Changes from 1 June

• The swimming pool will close for repairs from 1 to 21 June.
• During this period, members may use the pool at Eastgate Leisure Centre free of charge by showing their membership card.
• Group classes will move from the main hall to Studio B.
• Monthly fees will not change, but members who use only the pool may request a 50% refund for June at reception.`;

const labMemo = `To: All research assistants
From: Dr. Hannah Okafor, Lab Manager
Re: Microscope booking

Effective immediately, the confocal microscope must be booked through the online calendar at least 48 hours in advance. Sessions are limited to three hours, although longer sessions may be approved at weekends, when demand is lower. Anyone who fails to cancel an unused booking at least 12 hours beforehand will lose booking privileges for one week. These measures follow several complaints about the microscope sitting idle during reserved slots while others were waiting to use it.`;

const gardenNotice = `Greenfield Community Garden: Plot Allocation 2027

Applications for individual plots open on 3 February and close on 17 February. Because demand has exceeded the number of available plots for three consecutive years, plots will be allocated by lottery rather than on a first-come, first-served basis. Previous plot holders who attended at least 80% of the monthly work days will be exempt from the lottery and offered their existing plot. Successful applicants must pay the annual fee of $40 within ten days of notification; otherwise, the plot will be reassigned to the next person on the waiting list.`;

const readDaily = [
  ...daily(1, cafeHours, [
    ["When can a customer get a free refill?", ["On filter coffee before 10 a.m.", "On any hot drink on Saturday", "On all drinks after 6 p.m.", "On tea on Sunday morning"], "Baris terakhir: free refills on filter coffee before 10 a.m."],
    ["What do students need to get a discount?", ["Their student ID", "A coupon from the website", "A café membership card", "A receipt from an earlier visit"], "Diskon 10% untuk students who show their student ID."],
  ]),
  ...daily(1, studyTexts, [
    ["Why has the study session moved to a different room?", ["The projector in Room 210 is not working.", "Room 204 is larger.", "Leo's bus is late.", "Room 210 is closed in the evening."], "Maya menulis: The projector in 210 is broken."],
    ["What will Leo probably do?", ["Arrive about twenty minutes late", "Skip the study session", "Go to Room 210", "Bring a new projector"], "Sesi mulai pukul 7, Leo memperkirakan tiba sekitar 7:20."],
  ]),
  ...daily(2, libraryEmail, [
    ["What is the main purpose of the email?", ["To remind Julia to return a book that cannot be renewed", "To tell Julia that she owes a fine", "To offer Julia a newer edition of a book", "To explain how to place a hold request"], "Email mengingatkan tanggal kembali dan menjelaskan buku itu tidak bisa diperpanjang. Denda baru berlaku bila terlambat."],
    ["What can be inferred about the book?", ["Another reader wants to borrow it.", "Julia has already renewed it twice.", "It is no longer in the library's collection.", "It was returned damaged."], "Ada hold request, artinya pembaca lain sudah memesan buku itu."],
  ]),
  ...daily(2, fitnessNotice, [
    ["What is offered to members while the pool is closed?", ["Free use of another centre's pool", "A discount on group classes", "Longer opening hours in Studio B", "A free personal training session"], "Anggota boleh memakai kolam di Eastgate Leisure Centre free of charge."],
    ["Who can ask for a partial refund?", ["Members who use only the pool", "All members who attend group classes", "New members who join in June", "Members of Eastgate Leisure Centre"], "Refund 50% hanya untuk members who use only the pool."],
  ]),
  ...daily(3, labMemo, [
    ["Why were the new booking rules introduced?", ["Reserved time on the microscope was often wasted.", "The microscope had been damaged.", "Weekend demand had increased sharply.", "The online calendar had stopped working."], "Kalimat terakhir: mikroskop sitting idle (tidak dipakai) pada jam yang sudah dipesan."],
    ["A research assistant needs the microscope for five hours. When is this most likely to be approved?", ["On a Saturday", "On a weekday morning", "When it is booked 12 hours in advance", "Only after a one-week waiting period"], "Sesi lebih dari tiga jam hanya mungkin at weekends, when demand is lower."],
  ]),
  ...daily(3, gardenNotice, [
    ["Why has the garden changed the way plots are allocated?", ["More people want plots than there are plots available.", "Too many applications arrived after the deadline.", "The annual fee has increased.", "Previous holders rarely attended work days."], "Demand has exceeded the number of available plots, jadi dipakai undian."],
    ["The word \"exempt\" in the notice is closest in meaning to", ["not required to take part", "removed permanently", "given priority on the waiting list", "asked to pay extra"], "Exempt from the lottery = dibebaskan dari undian; mereka langsung mendapat petak lama."],
  ]),
];

// ---------- Reading: Read an Academic Passage ----------

const camels = `Camels are famous for surviving in hot, dry deserts, and scientists have identified several features that make this possible. Many people believe that a camel's hump stores water, but it actually stores fat. When food is scarce, the camel's body breaks down this fat for energy. Camels also lose very little water. Their kidneys produce highly concentrated urine, and their body temperature can rise by several degrees during the day before they begin to sweat. As a result, they save water that other animals would lose through sweating. In addition, when a camel finds water, it can drink more than 100 litres in about ten minutes. Thick eyelashes and nostrils that can close protect it from blowing sand. Together, these adaptations allow camels to travel long distances where few other large animals could survive.`;

const desirePaths = `Anyone who has walked across a university campus has probably noticed narrow dirt tracks cutting across the grass. Urban planners call these "desire paths": informal routes created when many people choose a shorter or more convenient way than the paved paths provided. For a long time, such tracks were treated as damage to be repaired, and fences or signs were added to keep walkers on the official routes. More recently, however, some planners have begun to view desire paths as valuable data. Because they form only where large numbers of people walk repeatedly, they reveal how a space is actually used rather than how designers imagined it would be used. Several universities have even delayed paving new walkways until a year after a building opens, waiting to see where paths appear naturally and then paving those routes. Critics point out that not every desire path should be made official; some cross sensitive habitats or create safety risks near roads. Nevertheless, the idea that users' behaviour can guide design has become increasingly influential.`;

const halfSleep = `Most animals must choose between sleeping and remaining alert to danger, but some species have evolved a remarkable compromise. In unihemispheric slow-wave sleep, one half of the brain enters deep sleep while the other half stays awake. Bottlenose dolphins, for example, rest one hemisphere at a time, which allows them to keep swimming and to surface regularly to breathe. Because the eye connected to the awake hemisphere remains open, the animal can also continue to watch for predators.

Birds display a similar ability, and experiments with mallard ducks suggest that it is not simply automatic. When ducks slept in a row, those at the ends of the row spent significantly more time in one-sided sleep than those in the middle, and they tended to keep open the eye facing away from the group. This suggests that birds can adjust their sleep according to perceived risk.

Researchers have speculated that a weaker version of the same mechanism may exist in humans. Studies of people sleeping in an unfamiliar place for the first time have found that one hemisphere remains more responsive to unusual sounds, which may explain why many travellers sleep poorly on their first night in a hotel. If so, this "first-night effect" would be a faint echo of a strategy that, in other species, is essential for survival.`;

const readAcademic = [
  ...academic(1, camels, [
    ["According to the passage, what does a camel's hump contain?", ["Fat that can be used for energy", "Water for long journeys", "Extra blood", "Undigested food"], "Teks mengoreksi anggapan umum: the hump actually stores fat."],
    ["The word \"scarce\" in the passage is closest in meaning to", ["hard to find", "expensive", "dangerous", "fresh"], "When food is scarce = saat makanan langka, lalu unta memakai cadangan lemaknya."],
    ["What can be inferred about animals that begin sweating at a lower body temperature than camels?", ["They lose more water than camels.", "They can survive longer without food.", "They have thicker eyelashes.", "They drink water faster than camels."], "Unta menunda berkeringat sehingga menghemat air yang would be lost oleh hewan lain lewat keringat."],
    ["Why does the author mention that many people believe the hump stores water?", ["To correct a common misunderstanding", "To show that camels need a lot of water", "To explain how a camel's kidneys work", "To compare camels with other desert animals"], "Kalimat berikutnya dimulai dengan but it actually stores fat, tanda penulis meluruskan mitos."],
  ]),
  ...academic(2, desirePaths, [
    ["According to the passage, how did planners traditionally respond to desire paths?", ["They tried to keep people off them.", "They paved them immediately.", "They studied them as useful data.", "They ignored them completely."], "Dulu jalur itu dianggap kerusakan; pagar dan papan dipasang to keep walkers on the official routes."],
    ["The word \"reveal\" in the passage is closest in meaning to", ["show", "hide", "change", "measure"], "Jalur itu menunjukkan (reveal) cara ruang benar-benar dipakai."],
    ["Why have some universities waited a year before paving new walkways?", ["To pave the routes that people actually choose", "To save money on construction", "To protect new grass while it grows", "To let students vote on the design"], "Mereka menunggu jalur muncul alami, then paving those routes."],
    ["Why does the author mention sensitive habitats and roads?", ["To show that not every desire path should become an official route", "To explain why desire paths form", "To argue that desire paths are always dangerous", "To describe where universities are usually built"], "Disebut sebagai alasan kritik: not every desire path should be made official. Kata always terlalu mutlak."],
  ]),
  ...academic(3, halfSleep, [
    ["According to the passage, how does one-sided sleep help dolphins?", ["It lets them keep swimming and breathing while they rest.", "It allows them to close both eyes safely.", "It helps them sleep more deeply than other animals.", "It reduces the total amount of sleep they need."], "Paragraf 1: allows them to keep swimming and to surface regularly to breathe."],
    ["The word \"perceived\" in the passage is closest in meaning to", ["sensed", "actual", "increased", "shared"], "Perceived risk = bahaya sebagaimana dirasakan atau ditangkap hewan itu, belum tentu bahaya nyata."],
    ["What can be inferred about the ducks in the middle of the row?", ["They felt safer than the ducks at the ends.", "They kept both eyes open.", "They did not sleep at all.", "They were younger than the other ducks."], "Bebek di tengah lebih jarang tidur setengah otak; artinya mereka merasa lebih terlindungi oleh kelompok."],
    ["Why does the author mention travellers sleeping in hotels?", ["To suggest that humans may have a weaker form of one-sided sleep", "To argue that hotels should be quieter", "To show that humans sleep more deeply than birds", "To explain how dolphins choose where to sleep"], "Contoh hotel mendukung dugaan a weaker version of the same mechanism may exist in humans."],
  ]),
];

// ---------- Listening: Listen and Choose a Response ----------

const chooseResponse = [
  respond(1, "Would you like to grab lunch after class?", ["Sure. How about the café near the library?", "I had lunch at noon yesterday.", "The class starts at nine.", "Yes, I grabbed it carefully."], "Ajakan dijawab dengan menerima sekaligus mengusulkan tempat. Grab lunch = makan siang cepat, bukan meraih benda."),
  respond(1, "Excuse me, is this seat taken?", ["No, go ahead and sit down.", "Yes, I took it from the store.", "It's a very comfortable chair.", "I usually sit by the window."], "Is this seat taken? = apakah kursi ini sudah ada yang menempati. Jawaban No berarti kosong, silakan duduk."),
  respond(1, "How long does it take to get to the station from here?", ["About fifteen minutes on foot.", "The station is very big.", "I took the train last week.", "It leaves from platform two."], "How long menanyakan durasi, jadi jawabannya lama waktu."),
  respond(1, "Oh no, I left my umbrella at home, and it's starting to rain.", ["You can share mine if you like.", "I really love sunny weather.", "Yes, it's at home.", "Umbrellas are quite expensive."], "Pembicara menyampaikan masalah; tanggapan yang wajar menawarkan bantuan."),
  respond(2, "Have you finished the reading for Professor Kim's seminar?", ["Almost. I've got one chapter left.", "Professor Kim is a great reader.", "The seminar room is on the second floor.", "I finished it next week."], "Almost menjawab pertanyaan have you finished. I finished it next week salah karena past tense tidak cocok dengan next week."),
  respond(2, "Do you mind if I open the window? It's really warm in here.", ["Not at all. Go ahead.", "Yes, it's really warm.", "I don't mind the window.", "No, I opened it yesterday."], "Do you mind if…? dijawab Not at all untuk memberi izin. Jawaban Yes justru berarti keberatan."),
  respond(2, "I can't believe the bookstore has already sold out of the textbook.", ["Maybe you could check the library for a copy.", "Yes, I believe the bookstore.", "The textbook has ten chapters.", "I sold my old books last year."], "Pembicara mengeluh; tanggapan terbaik memberi jalan keluar. Opsi lain hanya mengulang kata (believe, sold)."),
  respond(2, "Why don't we move the meeting to Thursday?", ["That works for me. Thursday is better anyway.", "Because it was on Tuesday.", "We met on Thursday last month.", "I don't know why we moved."], "Why don't we…? adalah usulan, bukan pertanyaan alasan. Jawaban dengan Because adalah jebakan."),
  respond(3, "You wouldn't happen to have a phone charger I could borrow, would you?", ["Sorry, I only have one for a different phone.", "No, I wouldn't happen.", "I borrowed it yesterday.", "Yes, it happened last night."], "Kalimat ini permintaan sopan. Jawaban yang tepat menolak dengan alasan; opsi lain memainkan kata happen dan borrow."),
  respond(3, "I thought the deadline for the lab report was today, not Friday.", ["So did I, until I checked the syllabus again.", "The lab is open until Friday.", "I reported it to the lab today.", "Yes, today is Friday."], "So did I = saya juga mengira begitu; menunjukkan tenggatnya memang Jumat. Opsi lain mengulang kata lab, report, Friday."),
  respond(3, "If you're not too busy, I'd appreciate a second pair of eyes on my presentation.", ["Of course. Send me the slides and I'll look at them tonight.", "My eyes have been tired lately.", "I'm too busy to appreciate it.", "Your presentation was very short."], "A second pair of eyes = minta orang lain ikut memeriksa. Tanggapan yang pas menyanggupi dan menyebut caranya."),
  respond(3, "Weren't you supposed to be at the career fair this morning?", ["It was postponed because of the storm.", "Yes, I'm supposed to.", "The career fair is a good idea.", "I didn't suppose anything."], "Pertanyaan negatif ini mengungkapkan heran mengapa orangnya masih di sini. Jawaban terbaik memberi alasan."),
];

// ---------- Listening: Listen to a Conversation ----------

const sweaterTalk = `Woman: Hi, I'd like to return this sweater. I bought it last week, but it's too small. Man: Do you have the receipt? Woman: Yes, here it is. Man: Great. Would you like a refund or a different size? Woman: A larger size, please. Man: Let me check. Sorry, we only have the larger size in blue. Woman: That's fine. Blue is okay.`;

const printerTalk = `Student: Excuse me, I need to print my essay, but the printer says my account is empty. Librarian: You can add money at the machine by the entrance. It takes cash or a student card. Student: I don't have any cash, only my card. Librarian: That's fine. Each page costs ten cents. Student: Great, thanks for your help.`;

const sourcesTalk = `Student: Professor Lin, do you have a minute? Professor: Sure, come in. Student: It's about the research paper. I've chosen my topic, renewable energy on small islands, but I'm having trouble finding enough recent sources. Professor: That's a common problem with narrow topics. Have you tried the government reports database? It isn't in the main library catalogue, but it has a lot of regional data. Student: I didn't know that existed. Professor: You could also broaden the topic slightly, say, renewable energy in coastal communities. Student: That makes sense. I'll try the database first.`;

const heaterTalk = `Woman: Did you see the email about the dorm inspections? Man: No. When are they? Woman: Next Tuesday. They're checking for things like candles and electric heaters. Man: Oh no. I have a small heater. My room gets so cold at night. Woman: Why don't you report the cold to maintenance? If the radiator isn't working properly, they're supposed to fix it. Man: I didn't think of that. I just assumed it was an old building. Woman: It's worth a try. Otherwise you'll have to keep the heater somewhere else.`;

const majorTalk = `Student: I'm thinking about adding a second major in economics. Advisor: Okay. You're a second-year student in environmental science, right? Student: Yes. I've already taken two economics courses, and I really enjoyed them. Advisor: Well, a double major would mean about eleven more courses, and several of them have prerequisites that are only offered in the fall. Realistically, you'd probably need an extra semester. Student: Hmm. I was hoping to graduate on time. Advisor: Then you might consider a minor instead. It's six courses, and both of the ones you've taken would count. And honestly, for environmental policy jobs, employers care more about what you can do with economic data than about the title of your degree. Student: So a minor plus a good statistics course might be enough. Advisor: That's what I'd recommend.`;

const slidesTalk = `Man: Did you see Daniel's section of our presentation? Woman: I did. It's very detailed. Man: Detailed? It's twenty slides. We only have fifteen minutes for the whole thing. Woman: I know. But he clearly put a lot of work into it, and he's sensitive about feedback. Man: So what do we do, let him talk for ten minutes? Woman: No. What if we suggest moving most of his data to a handout? That way nothing he did is wasted, and the audience can read the details later. Man: That could work, as long as you're the one who suggests it. Woman: Fine. I'll message him tonight.`;

const conversations = [
  ...conversation(1, sweaterTalk, [
    ["Why does the woman want to return the sweater?", ["It is too small.", "It is the wrong colour.", "It is damaged.", "She found it cheaper elsewhere."], "Ia berkata: it's too small."],
    ["What will the woman probably do?", ["Take a larger sweater in blue", "Get her money back", "Come back next week", "Choose a different item"], "Ukuran besar hanya ada warna biru, dan ia menjawab Blue is okay."],
  ]),
  ...conversation(1, printerTalk, [
    ["What is the student's problem?", ["The student's printing account has no money.", "The printer is broken.", "The essay is too long to print.", "The student has lost a student card."], "The printer says my account is empty."],
    ["How will the student pay?", ["With a student card", "With cash", "Online", "At the help desk"], "Mahasiswa tidak punya uang tunai, hanya kartu, dan mesinnya menerima kartu."],
  ]),
  ...conversation(2, sourcesTalk, [
    ["Why does the student go to see the professor?", ["To get help finding sources", "To ask for more time on the paper", "To change to a different class", "To discuss a grade"], "Masalahnya: trouble finding enough recent sources."],
    ["What does the professor suggest first?", ["Using a database that is not in the main catalogue", "Choosing a completely new topic", "Writing a shorter paper", "Interviewing people who live on islands"], "Saran pertama: the government reports database. Topik hanya diperluas sedikit, bukan diganti."],
  ]),
  ...conversation(2, heaterTalk, [
    ["What is the man worried about?", ["He owns an item that may not be allowed.", "He will miss the inspection.", "His room is too small.", "He did not receive the email."], "Pemeriksaan mencari pemanas listrik, dan ia punya satu."],
    ["What does the woman suggest?", ["Reporting the cold room to maintenance", "Buying a bigger heater", "Moving to a different building", "Asking for the inspection to be delayed"], "Why don't you report the cold to maintenance? adalah sarannya."],
  ]),
  ...conversation(3, majorTalk, [
    ["What is the advisor's main concern about the double major?", ["It might delay the student's graduation.", "The student has no background in economics.", "The economics courses are too difficult.", "Employers do not value economics."], "Penasihat menyebut you'd probably need an extra semester, padahal mahasiswa ingin lulus tepat waktu."],
    ["What does the advisor imply about employers in environmental policy?", ["They value practical skills more than degree titles.", "They prefer candidates with two majors.", "They rarely hire environmental science graduates.", "They require a degree in statistics."], "Employers care more about what you can do with economic data than about the title of your degree."],
  ]),
  ...conversation(3, slidesTalk, [
    ["What does the woman mean when she says Daniel's section is \"very detailed\"?", ["It is too long for the presentation.", "It is the best part of the project.", "It contains several errors.", "It is not finished yet."], "Ia memperhalus kritik. Pria langsung menegaskan: twenty slides untuk waktu lima belas menit."],
    ["What will the woman do?", ["Suggest that Daniel put his data in a handout", "Ask the professor for more time", "Rewrite Daniel's slides herself", "Present Daniel's section for him"], "Usulnya memindahkan data ke handout, lalu I'll message him tonight."],
  ]),
];

// ---------- Listening: Listen to an Announcement ----------

const trainAnn = `Good morning, passengers. The ten fifteen train to Riverside will leave from platform four today, instead of platform two. The train is running about five minutes late. We're sorry for the delay.`;

const artAnn = `Hello, everyone, and welcome to the student art exhibition. The exhibition is open every day this week from ten a.m. to five p.m. in the Morrison Gallery. Please don't touch the artwork. On Friday at four o'clock, the artists will be here to talk about their work, and snacks will be provided.`;

const examAnn = `Before we start today, a few reminders. First, the midterm exam has been moved from Wednesday to the following Monday, because the exam room is being used for a conference. Second, the review session will still take place on Tuesday evening, but it will be online instead of in this room. I'll post the link on the course page by Monday night. And finally, if you have a conflict with the new exam date, you must email me by this Friday. After that, I can't guarantee an alternative.`;

const museumAnn = `Attention, visitors. The museum will close in thirty minutes. The gift shop on the ground floor will remain open for an extra fifteen minutes after closing. Visitors who have left bags in the lockers are reminded that lockers are emptied at the end of each day, and any items left inside will be taken to the security office. The café on the third floor has already closed for the evening. Thank you for visiting, and we hope to see you again soon.`;

const libraryAnn = `Good afternoon. I'd like to update you on the renovation of Hartley Library. As many of you know, the work was originally scheduled to finish in January. Unfortunately, the discovery of water damage in the basement means the reopening will be delayed until at least April. In the meantime, the temporary reading room in the Science Building will extend its hours to midnight, Sunday through Thursday. Special collections, which were moved off campus during the work, can still be requested, but please allow five working days rather than the usual two. We realise this is frustrating, particularly for students writing theses this spring, so the library has arranged for graduate students to borrow up to forty books at a time instead of twenty.`;

const waterAnn = `This is an announcement from the city water authority. Because of the unusually dry winter, reservoir levels are now below sixty percent of capacity. Starting Monday, stage two water restrictions will be in effect. Under stage two, lawns and gardens may be watered only before eight a.m. or after seven p.m., and only on two assigned days per week, based on your street address. Washing cars at home with a hose is no longer permitted, although commercial car washes that recycle their water may continue to operate. The restrictions will be reviewed at the end of each month. Residents should be aware that if levels fall below fifty percent, stricter measures will follow.`;

const announcements = [
  ...announcement(1, trainAnn, [
    ["Where will the train leave from today?", ["Platform four", "Platform two", "Platform ten", "Platform five"], "Instead of platform two berarti peron dua tidak dipakai; kereta berangkat dari peron empat."],
    ["What else does the speaker say about the train?", ["It is a few minutes late.", "It has been cancelled.", "It is completely full.", "It will stop at a new station."], "The train is running about five minutes late."],
  ]),
  ...announcement(1, artAnn, [
    ["Where is the exhibition being held?", ["In the Morrison Gallery", "In the student cafeteria", "In the main library", "In the art classroom"], "Disebut jelas: in the Morrison Gallery."],
    ["What will happen on Friday?", ["The artists will talk about their work.", "The gallery will close early.", "Visitors will be able to buy the artwork.", "A new exhibition will open."], "Jumat pukul empat, the artists will be here to talk about their work."],
  ]),
  ...announcement(2, examAnn, [
    ["Why has the midterm exam been moved?", ["The exam room is needed for a conference.", "The professor will be away on Wednesday.", "Students asked for more time to study.", "The review session was cancelled."], "Alasannya: the exam room is being used for a conference."],
    ["What must students with a scheduling conflict do?", ["Email the professor by Friday", "Attend the review session in person", "Take the exam on Wednesday instead", "Post a message on the course page"], "You must email me by this Friday. Sesi review justru pindah ke online."],
  ]),
  ...announcement(2, museumAnn, [
    ["What does the speaker say about the gift shop?", ["It stays open for a short time after the museum closes.", "It is on the third floor.", "It has already closed.", "It is offering a discount today."], "Toko suvenir buka extra fifteen minutes after closing. Yang di lantai tiga dan sudah tutup adalah kafe."],
    ["What will happen to items left in the lockers?", ["They will be taken to the security office.", "They will be thrown away.", "They will stay in the lockers until tomorrow.", "They will be posted to their owners."], "Loker dikosongkan tiap hari dan barangnya dibawa ke security office."],
  ]),
  ...announcement(3, libraryAnn, [
    ["Why will the library reopen later than planned?", ["Water damage was found in the basement.", "The renovation budget was reduced.", "The special collections were moved off campus.", "Students asked for longer opening hours."], "The discovery of water damage in the basement means the reopening will be delayed."],
    ["What can be inferred about students writing theses?", ["They are likely to need many library resources.", "They will be given private study rooms.", "They must finish their theses by January.", "They are not allowed to request special collections."], "Batas pinjam dinaikkan khusus untuk mereka, jadi mereka diperkirakan butuh banyak buku."],
  ]),
  ...announcement(3, waterAnn, [
    ["Why are the water restrictions being introduced?", ["Reservoir levels are low after a dry winter.", "The water pipes are being repaired.", "Water prices have risen.", "Too many car washes have opened."], "Unusually dry winter membuat waduk di bawah enam puluh persen."],
    ["What does the speaker imply about the coming months?", ["The rules may become stricter if conditions get worse.", "The restrictions will end next month.", "Commercial car washes will soon be closed.", "Residents will be able to choose their own watering days."], "If levels fall below fifty percent, stricter measures will follow. Aturan hanya ditinjau tiap bulan, bukan pasti berakhir."],
  ]),
];

// ---------- Listening: Listen to an Academic Talk ----------

const leavesTalk = `Today we're going to talk about why leaves change colour in autumn. Leaves are green because they contain chlorophyll, which plants use to make food from sunlight. But leaves also contain yellow and orange substances. During the summer, there is so much chlorophyll that we can't see these other colours. In autumn, the days get shorter, and trees stop making chlorophyll. As the green disappears, the yellow and orange colours finally become visible.`;

const timeZonesTalk = `Professor: Let's start with a simple question. Why do we have time zones? Before the eighteen eighties, most towns set their clocks by the sun, so noon was the moment when the sun was highest in the sky. Student: So every town had a slightly different time? Professor: Exactly. That wasn't a problem when people travelled by horse. But when railways arrived, train companies found it almost impossible to publish clear timetables. So they agreed on standard time zones, and later, governments adopted them too.`;

const keystoneTalk = `Professor: Today I want to introduce the idea of a keystone species. In architecture, a keystone is the stone at the top of an arch that holds the other stones in place. Remove it, and the arch collapses. Ecologists borrowed the term for species that have a much larger effect on their ecosystem than their numbers would suggest. A classic example is the sea otter. Sea otters eat sea urchins, and sea urchins eat kelp, a large seaweed. When otters disappeared from parts of the Pacific coast because of hunting, urchin populations exploded, and the urchins destroyed huge kelp forests, along with many of the fish that lived in them.`;

const zeigarnikTalk = `Professor: Have you ever noticed that you remember unfinished tasks better than finished ones? This is often called the Zeigarnik effect, after the psychologist Bluma Zeigarnik. In the nineteen twenties, she observed that waiters could remember complicated orders perfectly until the bill was paid, and then forget them almost immediately. In her experiments, people who were interrupted before completing a task recalled it much better than people who were allowed to finish. Student: So is that why I keep thinking about an essay I haven't finished? Professor: Quite possibly. Some researchers even suggest that starting a task, even for just a few minutes, can make it easier to return to later.`;

const writingTalk = `Professor: When we talk about the history of writing, it's tempting to imagine a single invention that was passed from culture to culture. The evidence, however, points to at least three independent inventions, in Mesopotamia, in China, and in Mesoamerica, and possibly a fourth in Egypt. What's interesting is that, at least in Mesopotamia, writing didn't begin as a way to record language at all. The earliest clay tablets are essentially accounting records, small pictures of goods like grain or sheep, alongside marks for numbers. Only over several centuries did symbols begin to represent sounds, which allowed scribes to write names, and eventually entire sentences. Student: So writing was invented for bookkeeping, not for literature? Professor: In that case, yes. And that tells us something about how innovations often develop. They appear not for their eventual purpose, but to solve a practical, immediate problem.`;

const choiceTalk = `Professor: Let's consider what economists call the paradox of choice. Classical economic theory assumes that more options always make consumers better off, because each person can find exactly what suits them. But in a well-known experiment, a supermarket set up a tasting table with either six or twenty-four varieties of jam. The larger display attracted more visitors, yet shoppers who saw only six varieties were roughly ten times more likely to actually buy a jar. Now, I should add that later attempts to repeat this experiment have produced mixed results. The effect seems to appear mainly when options are hard to compare, or when people don't have clear preferences. So rather than concluding that choice is bad, it's more accurate to say that the way choices are presented matters a great deal.`;

const academicTalks = [
  ...talk(1, leavesTalk, [
    ["What is the talk mainly about?", ["Why leaves change colour in autumn", "How trees grow taller", "Why some trees lose their leaves in summer", "How plants absorb water"], "Kalimat pertama menyebut topiknya: why leaves change colour in autumn."],
    ["According to the speaker, why do yellow colours appear in autumn?", ["The green chlorophyll disappears.", "Trees produce new yellow substances.", "Sunlight becomes stronger.", "Leaves absorb more water."], "Warna kuning sudah ada sejak awal; terlihat setelah klorofil hilang."],
  ]),
  ...talk(1, timeZonesTalk, [
    ["Why were standard time zones created?", ["Railways needed consistent timetables.", "Farmers wanted more daylight.", "Towns could not see the sun clearly.", "Governments wanted people to travel less."], "Perusahaan kereta sulit membuat jadwal karena tiap kota punya jam sendiri."],
    ["How did most towns set their clocks before standard time?", ["By the position of the sun", "By the train schedule", "By a national radio signal", "By the time in the capital city"], "Most towns set their clocks by the sun."],
  ]),
  ...talk(2, keystoneTalk, [
    ["Why does the professor mention the stone at the top of an arch?", ["To explain where the term keystone species comes from", "To describe how sea otters build shelters", "To compare kelp forests to buildings", "To show that ecosystems are very old"], "Istilah ekologi itu dipinjam dari arsitektur: tanpa batu kunci, lengkungan runtuh."],
    ["What happened when sea otters disappeared from the coast?", ["Sea urchins increased and destroyed the kelp forests.", "The kelp forests grew larger.", "The sea urchins disappeared as well.", "Fish populations increased."], "Pemangsa landak laut hilang, landak laut meledak jumlahnya dan menghabiskan kelp."],
  ]),
  ...talk(2, zeigarnikTalk, [
    ["What did Zeigarnik observe about waiters?", ["They forgot orders soon after the bill was paid.", "They remembered orders for many days.", "They wrote down every order.", "They preferred simple orders to complicated ones."], "Pelayan ingat pesanan until the bill was paid, lalu langsung lupa."],
    ["What does the professor suggest about starting a task for just a few minutes?", ["It may make the task easier to continue later.", "It usually wastes time.", "It helps people forget the task.", "It works only for simple tasks."], "Starting a task… can make it easier to return to later."],
  ]),
  ...talk(3, writingTalk, [
    ["What does the professor say about the earliest Mesopotamian tablets?", ["They were mainly used to record goods and quantities.", "They contained stories and poems.", "They were based on Chinese writing.", "They used symbols for sounds rather than objects."], "Tablet tertua adalah catatan akuntansi: gambar barang dan tanda angka. Simbol bunyi baru muncul berabad-abad kemudian."],
    ["What broader point does the professor make at the end?", ["Innovations often begin as solutions to practical problems.", "Writing was invented only once.", "Literature is older than accounting.", "Most inventions spread from Egypt."], "Kesimpulan: innovations appear… to solve a practical, immediate problem."],
  ]),
  ...talk(3, choiceTalk, [
    ["What was surprising about the jam experiment?", ["Fewer options led to more purchases.", "Most visitors preferred the smaller display.", "Shoppers bought more jars from the larger display.", "No one bought jam at the tasting table."], "Pajangan besar menarik lebih banyak pengunjung, tetapi pajangan kecil menghasilkan pembelian sekitar sepuluh kali lebih sering."],
    ["What is the professor's attitude toward the original finding?", ["Cautious, because later studies did not always confirm it", "Completely convinced that more choice is harmful", "Dismissive, because the experiment was badly designed", "Uninterested, because it concerns only supermarkets"], "Profesor menyebut mixed results dan menolak menyimpulkan choice is bad: sikap hati-hati."],
  ]),
];

// ---------- Writing: Build a Sentence ----------

const buildSentence = [
  build(1, "What time does the library close today?", ["I", "think", "it", "closes", "at nine"], "I think it closes at nine.", "I think + kalimat lengkap (subjek + kata kerja); closes memakai -s karena subjeknya it."),
  build(1, "Can you help me carry these boxes?", ["sure", "where", "do", "you", "want", "them"], "Sure, where do you want them?", "Kalimat tanya: kata tanya + do + subjek + kata kerja."),
  build(1, "What did you do last weekend?", ["we", "went", "hiking", "in the", "mountains"], "We went hiking in the mountains.", "Go + -ing untuk kegiatan (go hiking); went karena kejadian lampau."),
  build(1, "Is the cafeteria open now?", ["no", "it", "doesn't", "open", "until", "noon"], "No, it doesn't open until noon.", "Not … until = baru … pada (baru buka siang hari)."),
  build(2, "Did you finish the assignment?", ["not yet", "but", "I", "will", "submit", "it", "before the deadline"], "Not yet, but I will submit it before the deadline.", "Will + kata kerja dasar untuk rencana; objek it langsung setelah submit."),
  build(2, "Why weren't you at the meeting?", ["I", "had", "to", "take", "my sister", "to the doctor"], "I had to take my sister to the doctor.", "Had to + kata kerja dasar = harus (lampau); pola take someone to a place."),
  build(2, "Could you tell me where the registration office is?", ["it's", "on", "the second floor", "of", "the student centre"], "It's on the second floor of the student centre.", "On untuk lantai; of menghubungkan lantai dengan gedungnya."),
  build(2, "What did the professor say about the exam?", ["she", "said", "it", "would", "cover", "chapters", "one", "through", "five"], "She said it would cover chapters one through five.", "Kalimat tidak langsung: will berubah menjadi would setelah said."),
  build(3, "Do you know when the results will be announced?", ["I", "have", "no idea", "when", "they", "will", "be", "posted"], "I have no idea when they will be posted.", "Pertanyaan tersisip memakai urutan pernyataan: when they will be, bukan when will they be."),
  build(3, "Why did the experiment fail?", ["the samples", "had", "been", "contaminated", "before we tested them"], "The samples had been contaminated before we tested them.", "Past perfect pasif (had been + V3) untuk kejadian yang lebih dulu dari tested."),
  build(3, "Should I sign up for the advanced course?", ["only", "if", "you", "have", "completed", "the introductory one"], "Only if you have completed the introductory one.", "Jawaban singkat bersyarat: Only if + kalimat; one menggantikan course."),
  build(3, "What did you think of the guest lecture?", ["I", "wish", "it", "had", "lasted", "longer", "than", "an hour"], "I wish it had lasted longer than an hour.", "Wish + past perfect untuk penyesalan tentang masa lalu."),
];

// ---------- Writing: Write an Email ----------

const emails = [
  email(
    1,
    "You borrowed a camera from your friend Alex for a weekend trip, but you accidentally scratched the lens. Write an email to Alex. In your email, (1) thank Alex for lending you the camera, (2) explain what happened, and (3) offer a way to solve the problem.",
    "Hi Alex,\n\nThank you so much for lending me your camera for the trip to the mountains. The photos came out beautifully, and everyone in the group was impressed.\n\nUnfortunately, I have some bad news. On the last day, I put the camera down on a rock to tie my shoe, and the lens got scratched. I'm really sorry. I should have been more careful.\n\nI'd like to fix this. I found a camera shop near campus that repairs lenses, and they said it would take about a week. I will pay for the repair, of course. If you prefer, I can buy you a new lens instead. Just let me know which option you'd like.\n\nSorry again,\nRina",
  ),
  email(1, "Your English teacher, Ms. Carter, is organising a class trip to the science museum next month. You would like to go. Write an email to Ms. Carter. In your email, (1) say that you want to join the trip, (2) ask a question about the cost or transport, and (3) offer to help with the trip in some way."),
  email(1, "You recently moved into a new apartment, and the heater does not work. Write an email to the building manager, Mr. Harris. In your email, (1) describe the problem, (2) explain how it is affecting you, and (3) ask when it can be repaired."),
  email(
    2,
    "You missed an important lecture last week because you were ill. Write an email to your professor, Dr. Patel. In your email, (1) explain why you were absent, (2) ask how you can get the material you missed, and (3) ask whether your absence affects an upcoming assignment.",
    "Dear Dr. Patel,\n\nI am writing to explain my absence from last Thursday's lecture on market structures. I had a high fever that day, and my doctor advised me to stay at home. I can provide a medical note if needed.\n\nI would like to catch up on the material as soon as possible. Are the lecture slides available on the course website, or could you recommend a classmate I could ask for notes? I would also be happy to come to your office hours in case anything important was discussed that is not in the slides.\n\nFinally, I noticed that the case-study assignment is due next week. Were any of the instructions for it given during the lecture I missed? I want to make sure I complete it correctly.\n\nThank you for your understanding.\n\nBest regards,\nAndi Pratama",
  ),
  email(2, "You ordered a laptop from an online store. It arrived on time, but the keyboard layout is different from the one shown on the website. Write an email to the store's customer service team. In your email, (1) describe the problem, (2) explain why the keyboard layout matters to you, and (3) say what solution you would prefer."),
  email(2, "You are the president of a student club. A local photographer, Ms. Rivera, has agreed to give a talk next week, but the room you booked is no longer available. Write an email to Ms. Rivera. In your email, (1) apologise and explain the change, (2) suggest two alternatives, and (3) ask whether she needs any equipment for her talk."),
  email(
    3,
    "Your research group is preparing a joint report with a partner university, and you need data from their team. The report is due in two weeks. Their team leader, Dr. Nakamura, has not replied to your two previous messages. Write an email to Dr. Nakamura. In your email, (1) politely remind him of your request without sounding impatient, (2) explain why the deadline matters, and (3) suggest a way to make the process easier for his team.",
    "Dear Dr. Nakamura,\n\nI hope this message finds you well. I am following up on my earlier emails about the survey data for our joint report on urban water use. I understand that your team must be very busy at this point in the semester, so I wanted to check whether my previous messages reached you.\n\nThe report is due to the funding committee on 28 May, and our team needs about a week to analyse the figures and write the discussion section. If we could receive the data by 20 May, we would be able to meet the deadline comfortably.\n\nTo save your team time, there is no need to format the data. Raw spreadsheets would be perfectly fine, and we would be happy to handle the cleaning on our side. Alternatively, I would be glad to arrange a short video call if it would be easier to discuss what is needed.\n\nThank you very much for your help.\n\nKind regards,\nSari Wibowo",
  ),
  email(3, "You have been offered a summer internship at a technology company, but the start date overlaps with your final exams by one week. Write an email to the hiring manager, Ms. Okoro. In your email, (1) express your enthusiasm for the position, (2) explain the conflict, and (3) propose a solution and ask whether it would be acceptable."),
  email(3, "Your university plans to close its 24-hour computer lab to save money. Write an email to the Dean of Students. In your email, (1) explain how students currently use the lab, (2) describe the likely effects of closing it, and (3) propose a compromise that would still reduce costs."),
];

// ---------- Writing: Write for an Academic Discussion ----------

const discussions = [
  discussion(
    1,
    "education",
    `Dr. Morgan: Next week we will discuss student life. Before then, I'd like your opinion. Is it better for first-year university students to live on campus or at home with their families? Why?

Lena: I think living on campus is better. You meet more people and you learn to be independent, for example by managing your own money and cooking for yourself.

Omar: I disagree. Living at home is much cheaper, and your family can support you when the first year feels stressful. You can still make friends in class.`,
    "In my opinion, first-year students should live on campus if they can afford it. Lena is right that it helps students become independent, but I think the biggest advantage is time. Students who live on campus do not spend an hour or more on buses every day, so they have more time to study, join clubs, and use the library. For example, my cousin lived at home during her first year and often missed evening study groups because the last bus left early. Omar makes a fair point about cost, but many universities offer scholarships or cheaper shared rooms. Overall, the benefits of living on campus are worth it.",
  ),
  discussion(
    1,
    "public health",
    `Professor Diaz: Many universities are trying to help students eat more healthily. One idea is to stop selling sugary drinks, such as soda, in campus cafeterias. Do you think this is a good idea? Why or why not?

Kenji: Yes, I support it. Sugary drinks cause health problems, and if they are not available, students will choose water or tea instead.

Priya: I don't think it will work. Students are adults, and they can simply buy soda at a shop outside the campus. It is better to give them information about healthy choices.`,
  ),
  discussion(
    1,
    "media studies",
    `Dr. Hassan: Young people today get news from many places. Some people prefer social media, while others prefer traditional news websites. Which do you think is the better source of news for students, and why?

Mia: Social media is better because it is fast. I often see important news on my phone before it appears on news websites.

Daniel: I prefer news websites. Social media has a lot of false information, and journalists at news organisations check facts before they publish a story.`,
  ),
  discussion(
    2,
    "urban planning",
    `Professor Clarke: Several cities around the world have experimented with making public transportation completely free. Supporters say this reduces traffic and pollution, while critics worry about the cost to taxpayers. Should cities make public transportation free? Explain your view.

Aisha: I think it is a great idea. If buses and trains are free, more people will leave their cars at home, and the air in cities will be cleaner.

Lucas: I'm not convinced. Free transport costs a lot of money, and that money could be used to make services more frequent and reliable. People care more about reliability than price.`,
    "I partly agree with Lucas, but I would go further. In my view, cities should not make transport completely free; instead, they should make it free for specific groups, such as students and low-income residents. Aisha assumes that price is the main reason people drive, but in many cities the real problem is that buses are slow and crowded. If transport becomes free for everyone, demand could rise so quickly that services become even more uncomfortable, which might push people back into their cars. Targeted discounts would help the people who need it most while leaving enough funding to add more routes and run buses more often. This balanced approach is more likely to reduce traffic in the long term.",
  ),
  discussion(
    2,
    "business management",
    `Dr. Romero: Some companies have tested a four-day work week, in which employees work fewer hours for the same salary. Do you think a four-day work week is a good idea for most companies? Why or why not?

Hana: Yes. Research shows that rested employees are more productive, so companies do not lose much output, and workers are happier and less likely to quit.

Ben: It depends on the industry. A software company might manage it, but hospitals, shops, and restaurants need staff every day. A four-day week would create serious problems for them.`,
  ),
  discussion(
    2,
    "environmental science",
    `Professor Wright: Individuals can reduce their environmental impact in many ways. Which do you think is the most effective change a person can make: eating less meat, flying less, or buying fewer new products? Explain your choice.

Yuki: I would choose flying less. A single long-distance flight can produce more emissions than many months of driving.

Carlos: I think buying fewer products matters most, because everything we buy, from clothes to phones, requires energy and materials to produce and transport. Most people buy things far more often than they fly.`,
  ),
  discussion(
    3,
    "technology and society",
    `Dr. Feld: Many companies now use artificial intelligence to screen job applications, for example by ranking CVs or analysing video interviews. Should governments strictly regulate the use of AI in hiring decisions, or should companies be free to decide how they use it? Explain your position.

Nadia: Governments must regulate it. AI systems learn from past hiring data, so they can repeat old biases against women or minorities without anyone noticing.

Tom: Strict rules could slow down innovation. Human recruiters are biased too, and AI can actually be more consistent. Companies should be trusted to test their own systems.`,
    "I believe governments should regulate AI in hiring, but the rules should focus on transparency rather than banning the technology. Tom makes a valid point that human recruiters are far from neutral, and a well-designed system could in fact be more consistent. However, the key difference is accountability. When a human manager rejects a candidate unfairly, the decision can be questioned; when an algorithm does so, applicants often do not even know why they were rejected. Nadia's concern about inherited bias is therefore serious, because unfair patterns could be repeated across thousands of applications at once. A sensible approach would require companies to audit their systems regularly and to tell applicants when AI has been used. This would protect candidates without stopping useful innovation.",
  ),
  discussion(
    3,
    "museum studies",
    `Professor Adeyemi: Many major museums hold artefacts that were taken from other countries during periods of colonial rule. Some of those countries are now asking for the objects to be returned. Should museums return such artefacts to their countries of origin? Why or why not?

Sofia: Yes. These objects are part of a nation's cultural identity, and they were often taken without consent. Keeping them only continues an old injustice.

James: It is more complicated than that. Large museums can preserve fragile objects and display them to millions of visitors from around the world. Returning them might put some artefacts at risk.`,
  ),
  discussion(
    3,
    "educational psychology",
    `Dr. Lindqvist: Some educators argue that universities should replace letter grades with a simple pass or fail system, at least in the first year. They claim this would reduce stress and encourage students to take intellectual risks. Others worry that students would stop working hard. Would a pass/fail system improve learning? Explain your view.

Grace: I think it would. Students today focus so much on grades that they choose easy courses and avoid challenging topics. Without grades, they could explore subjects they are curious about.

Ravi: I disagree. Grades give useful feedback and motivation. Without them, many students would do only the minimum required to pass, and employers would have less information about graduates.`,
  ),
];

// ---------- Speaking: Listen and Repeat ----------

const tour = "You are on a campus tour for new students.";
const museum = "You are listening to a guide at a history museum.";
const science = "You are attending an orientation at a science centre.";

const listenRepeat = [
  repeat(1, tour, "Welcome to the main library on campus."),
  repeat(1, tour, "The cafeteria opens at seven every morning."),
  repeat(1, tour, "Please keep your student card with you."),
  repeat(1, tour, "The bookstore is next to the bus stop."),
  repeat(2, museum, "This painting was finished more than three hundred years ago."),
  repeat(2, museum, "Please do not use flash photography in this part of the gallery."),
  repeat(2, science, "Before starting the experiment, make sure you are wearing safety glasses."),
  repeat(2, science, "If you have any questions, the staff at the information desk can help."),
  repeat(3, museum, "Visitors who would like a guided tour should meet at the main entrance at half past two."),
  repeat(3, science, "The new research centre, which opened last spring, houses laboratories for both chemistry and biology."),
  repeat(3, tour, "Students are encouraged to book study rooms in advance, especially during the busy weeks before final exams."),
  repeat(3, museum, "Although the original building was badly damaged in the fire, most of the historic documents were saved."),
];

// ---------- Speaking: Take an Interview ----------

const interviews = [
  interview(
    1,
    "We're doing research on how students spend their free time. What do you usually do on weekends, and why do you enjoy it?",
    "On weekends, I usually play badminton with my friends on Saturday morning and then spend Sunday at home with my family. I enjoy badminton because it helps me relax after a busy week of classes, and it keeps me healthy. It's also a good way to stay in touch with my friends, because during the week we're all too busy to meet. On Sunday, I like to cook lunch with my mother. It's a simple activity, but it gives me energy for the next week.",
  ),
  interview(
    1,
    "Tell me about a place in your city that you like to visit. What makes it special?",
    "One place I really like is a small park near the river in my city. It's special to me because it's quiet, even though it's close to the city centre. There are big old trees, so it's cool even in the afternoon. I often go there to read or just to walk when I feel stressed. In the evening, there are food stalls selling local snacks, and many families come to relax. For me, it's the best place to take a break from the busy city.",
  ),
  interview(1, "How do you usually travel to school or work? Would you like to change the way you travel? Why or why not?"),
  interview(
    2,
    "Many universities now offer courses completely online. Would you prefer to take an online course or an in-person course? Please explain why.",
    "I would prefer an in-person course, for two main reasons. First, I learn better when I can ask questions immediately. In an online course, I often have to wait for an email reply, and by then I've lost my focus. Second, in-person classes make it easier to build relationships with classmates. For example, last semester I joined a study group that I met in class, and it really helped me prepare for exams. That said, online courses are useful for people who work, so I think universities should offer both.",
  ),
  interview(
    2,
    "Some people think university students should have part-time jobs while they study. Do you agree? Please give reasons and examples.",
    "I generally agree, as long as the job doesn't take too many hours. One reason is that a part-time job teaches practical skills that you can't learn in class, like communicating with customers and managing time. When I worked at a bookshop, I learned how to stay calm with difficult customers. Another reason is financial independence. Earning some money reduces pressure on your family and teaches you to budget. However, I think students should work no more than about fifteen hours a week, or their grades might suffer.",
  ),
  interview(2, "Think about a time when you had to learn something difficult. How did you manage it, and what did you learn about yourself?"),
  interview(
    3,
    "Some experts predict that artificial intelligence will replace many teachers in the future. To what extent do you think this is likely, and would it be a positive change?",
    "I think AI will change teaching significantly, but it's unlikely to replace teachers entirely. AI tools are already very good at explaining facts and giving instant feedback on exercises, so they could take over some routine tasks, like marking grammar quizzes. That would actually be positive, because teachers would have more time for individual students. However, teaching is not only about transferring information. Good teachers notice when a student is losing motivation, and they build trust. Those human skills are very difficult to automate. So, overall, I'd expect teachers' roles to shift rather than disappear.",
  ),
  interview(
    3,
    "Many cities are trying to reduce car traffic in their centres. What are the advantages and disadvantages of this policy for residents and businesses?",
    "There are clear advantages for residents. With fewer cars, the air is cleaner, streets are quieter, and it becomes safer to walk or cycle. Some studies even show that people spend more time in shops when they can walk around comfortably. On the other hand, the policy can hurt certain groups. Elderly people or those with disabilities may find it harder to reach the centre, and businesses that rely on deliveries may face higher costs. So I think the policy works best when it comes with good public transport and exceptions for deliveries and people who truly need a car.",
  ),
  interview(3, "Should governments spend more money on space exploration, or would that money be better spent solving problems here on Earth? Please explain your position."),
];

export const toeflBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...completeWords,
    ...readDaily,
    ...readAcademic,
    ...chooseResponse,
    ...conversations,
    ...announcements,
    ...academicTalks,
    ...buildSentence,
    ...emails,
    ...discussions,
    ...listenRepeat,
    ...interviews,
  ],
  taskGroups: [
    { name: "Reading", tasks: ["Complete the Words", "Read in Daily Life", "Read an Academic Passage"] },
    { name: "Listening", tasks: ["Listen and Choose a Response", "Listen to a Conversation", "Listen to an Announcement", "Listen to an Academic Talk"] },
    { name: "Writing", tasks: ["Build a Sentence", "Write an Email", "Write for an Academic Discussion"] },
    { name: "Speaking", tasks: ["Listen and Repeat", "Take an Interview"] },
  ],
  taskAlias: {
    "Reading: factual information": "Read an Academic Passage",
    "Reading: vocabulary": "Read an Academic Passage",
    "Reading: inference": "Read an Academic Passage",
    "Listening: conversation": "Listen to a Conversation",
    "Listening: lecture": "Listen to an Academic Talk",
    "Writing: academic discussion": "Write for an Academic Discussion",
    "Speaking: independent": "Take an Interview",
  },
};
