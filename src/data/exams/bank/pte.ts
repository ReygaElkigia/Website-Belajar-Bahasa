import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal PTE Academic: banyak soal per jenis tugas, dipilih satu per satu
 * di menu Bank soal. Semua soal ditulis tim Tutur meniru jenis tugas resmi.
 */

type Lv = 1 | 2 | 3;

// ---------- Pembuat soal per jenis tugas ----------

const ra = (level: Lv, text: string): Question => ({
  type: "speak",
  task: "Read Aloud",
  level,
  prompt: "Bacalah teks berikut dengan suara keras. Anda punya 35 detik persiapan.",
  text,
  prepSeconds: 35,
  speakSeconds: 40,
  checklist: ["Semua kata terbaca tanpa dilewati atau ditambah.", "Jeda wajar di koma dan titik.", "Tidak berhenti lebih dari 3 detik.", "Tekanan kata dan intonasi alami."],
});

const rs = (level: Lv, text: string): Question => ({
  type: "speak",
  task: "Repeat Sentence",
  level,
  prompt: "Dengarkan kalimat, lalu ulangi persis seperti yang Anda dengar.",
  audio: text,
  text,
  speakSeconds: 15,
  checklist: ["Semua kata diulang dengan urutan yang sama.", "Mulai bicara dalam 3 detik.", "Intonasi alami, tidak terputus-putus."],
});

const asq = (level: Lv, audio: string, model: string): Question => ({
  type: "speak",
  task: "Answer Short Question",
  level,
  prompt: "Dengarkan pertanyaan, lalu jawab dengan satu kata atau beberapa kata saja.",
  audio,
  speakSeconds: 10,
  model,
  checklist: ["Jawaban tepat.", "Cukup satu kata atau frasa pendek, tanpa kalimat panjang.", "Pelafalan jelas."],
});

const di = (level: Lv, passage: string, model: string): Question => ({
  type: "speak",
  task: "Describe Image",
  level,
  prompt: "Gambar di ujian asli diganti uraian data berikut. Jelaskan isinya dalam 40 detik: judul, angka penting, tren, dan kesimpulan. Ada 25 detik persiapan.",
  passage,
  prepSeconds: 25,
  speakSeconds: 40,
  model,
  checklist: ["Menyebut topik grafik di awal.", "Menyebut nilai tertinggi dan terendah.", "Menjelaskan tren atau perbandingan.", "Ditutup dengan kesimpulan.", "Bicara lancar tanpa jeda panjang."],
});

const rl = (level: Lv, audio: string, model: string): Question => ({
  type: "speak",
  task: "Re-tell Lecture",
  level,
  prompt: "Dengarkan kuliah singkat, lalu ceritakan kembali isinya dengan kata-kata sendiri. Ada 10 detik persiapan dan 40 detik berbicara.",
  audio,
  prepSeconds: 10,
  speakSeconds: 40,
  model,
  checklist: ["Menyebut topik utama.", "Menyebut dua atau tiga poin penting.", "Memakai penghubung (first, then, finally).", "Ditutup dengan kesimpulan."],
});

const sgd = (level: Lv, audio: string, model: string): Question => ({
  type: "speak",
  task: "Summarize Group Discussion",
  level,
  prompt: "Dengarkan diskusi tiga orang, lalu rangkum pendapat setiap pembicara. Ada 10 detik persiapan dan 2 menit berbicara.",
  audio,
  prepSeconds: 10,
  speakSeconds: 120,
  model,
  checklist: ["Menyebut topik diskusi.", "Merangkum pendapat setiap pembicara.", "Menyebut persamaan atau perbedaan pendapat.", "Kalimat rapi dan berurutan."],
});

const rts = (level: Lv, prompt: string, model: string): Question => ({
  type: "speak",
  task: "Respond to a Situation",
  level,
  prompt: `${prompt} Anda punya 20 detik persiapan dan 40 detik untuk menjawab.`,
  prepSeconds: 20,
  speakSeconds: 40,
  model,
  checklist: ["Menyapa dengan sopan sesuai situasi.", "Menjelaskan masalah atau tujuan dengan jelas.", "Memberi usulan atau permintaan yang konkret.", "Nada sesuai lawan bicara."],
});

const swt = (level: Lv, passage: string, model: string): Question => ({
  type: "write",
  task: "Summarize Written Text",
  level,
  prompt: "Rangkum teks di atas dalam SATU kalimat, 5 sampai 75 kata. Waktu 10 menit.",
  passage,
  minWords: 5,
  maxWords: 75,
  minutes: 10,
  model,
  checklist: ["Hanya satu kalimat (satu titik di akhir).", "Memuat ide pokok dan poin pendukung utama.", "Memakai penghubung (while, although, because).", "Tata bahasa dan ejaan benar."],
});

const we = (level: Lv, prompt: string): Question => ({
  type: "write",
  task: "Write Essay",
  level,
  prompt: `${prompt} Tulis 200 sampai 300 kata dalam 20 menit.`,
  minWords: 200,
  maxWords: 300,
  minutes: 20,
  checklist: [
    "Pendahuluan dengan pendapat yang jelas.",
    "Dua paragraf isi, masing-masing satu ide dengan contoh.",
    "Kesimpulan yang menegaskan pendapat.",
    "Penghubung bervariasi dan kalimat kompleks.",
    "Panjang 200 sampai 300 kata, ejaan benar.",
  ],
});

const sst = (level: Lv, audio: string, model: string): Question => ({
  type: "write",
  task: "Summarize Spoken Text",
  level,
  prompt: "Dengarkan, lalu tulis ringkasan 50 sampai 70 kata. Waktu 10 menit.",
  audio,
  minWords: 50,
  maxWords: 70,
  minutes: 10,
  model,
  checklist: ["Topik utama di kalimat pertama.", "Dua atau tiga poin penting.", "Panjang 50 sampai 70 kata.", "Ejaan dan tata bahasa benar."],
});

const wfd = (level: Lv, text: string): Question => ({
  type: "type",
  task: "Write from Dictation",
  level,
  prompt: "Dengarkan kalimat, lalu ketik persis seperti yang Anda dengar.",
  audio: text,
  answer: text,
});

const lfib = (level: Lv, audio: string, display: string, answer: string): Question => ({
  type: "type",
  task: "Listening: Fill in the Blanks",
  level,
  prompt: "Dengarkan rekaman, lalu ketik kata yang hilang.",
  audio,
  display,
  answer,
});

const smw = (level: Lv, audio: string, opts: string[], explain?: string): Question =>
  mc({ task: "Select Missing Word", level, prompt: "Rekaman berhenti sebelum kata terakhir. Pilih kata atau frasa yang paling tepat melengkapinya.", audio, opts, explain });

const hcs = (level: Lv, audio: string, opts: string[]): Question => mc({ task: "Highlight Correct Summary", level, prompt: "Pilih ringkasan yang paling tepat untuk rekaman ini.", audio, opts });

const lmcs = (level: Lv, audio: string, prompt: string, opts: string[]): Question => mc({ task: "Listening: Multiple Choice, Single Answer", level, audio, prompt, opts });

const rmcs = (level: Lv, passage: string, prompt: string, opts: string[]): Question => mc({ task: "Reading: Multiple Choice, Single Answer", level, passage, prompt, opts });

/** Highlight Incorrect Words: transkrip berisi kata yang berbeda dari rekaman. */
const hiw = (level: Lv, audio: string, shown: string, options: string[], wrong: string[]): Question => ({
  type: "multi",
  task: "Highlight Incorrect Words",
  level,
  prompt: "Transkrip di atas berbeda dari rekaman. Pilih semua kata di bawah yang TIDAK sesuai dengan yang Anda dengar.",
  audio,
  passage: shown,
  options,
  answers: wrong.map((w) => options.indexOf(w)),
});

const multi = (level: Lv, task: string, q: { audio?: string; passage?: string; prompt: string; options: string[]; answers: number[]; explain?: string }): Question => ({ type: "multi", task, level, ...q });

const ro = (level: Lv, items: string[], explain?: string): Question => ({
  type: "order",
  task: "Re-order Paragraphs",
  level,
  prompt: "Susun kalimat-kalimat berikut menjadi paragraf yang runtut.",
  items,
  joiner: " ",
  explain,
});

// ---------- Soal ----------

const readAloud = [
  ra(1, "Libraries have changed a great deal over the past twenty years. Instead of simply lending books, many now offer free internet access, language classes, and quiet spaces where students can work together on projects."),
  ra(1, "The human brain uses about twenty percent of the body's energy, even though it makes up only around two percent of its weight. This is why regular meals and good sleep are so important for concentration."),
  ra(1, "Bamboo is one of the fastest-growing plants on Earth. Some species can grow almost a metre in a single day, which makes bamboo a popular and renewable material for building and furniture."),
  ra(1, "Sleep researchers recommend that adults get between seven and nine hours of sleep each night. People who regularly sleep less than this are more likely to have difficulty remembering information."),
  ra(2, "Many universities now record their lectures and publish them online. Supporters say this helps students review difficult topics, while critics worry that fewer students will attend classes in person."),
  ra(2, "Urban gardens are becoming increasingly common in large cities. They provide fresh vegetables for local residents, create habitats for insects, and give neighbours an opportunity to meet and work together."),
  ra(2, "The first successful vaccine was developed at the end of the eighteenth century. Since then, vaccination programmes have helped to reduce or eliminate many diseases that were once common around the world."),
  ra(2, "Coffee is grown in more than fifty countries, mostly in a narrow band around the equator. The plants need warm temperatures, plenty of rain, and rich soil to produce high-quality beans."),
  ra(3, "Volcanic eruptions can affect the climate far beyond the area where they occur. Large eruptions release fine particles into the upper atmosphere, which reflect sunlight and can lower global temperatures for several years."),
  ra(3, "Electric cars produce no exhaust while driving, but their overall impact on the environment depends on how the electricity that charges them is generated and how their batteries are recycled."),
  ra(3, "Learning a second language does more than help people communicate. Studies suggest that bilingual speakers are often better at switching between tasks and may keep their memory sharper in old age."),
  ra(3, "Online shopping has grown rapidly, especially since mobile phones became the main way people access the internet. As a result, many traditional shops are rethinking how they attract customers."),
];

const repeat = [
  rs(1, "Please submit your assignment before the end of the week."),
  rs(1, "Most of the reading materials are available online."),
  rs(1, "Remember to switch off your phone during the examination."),
  rs(1, "You can find the timetable on the university website."),
  rs(2, "The seminar has been moved to the main lecture hall."),
  rs(2, "The library offers free workshops on academic writing."),
  rs(2, "Our next meeting will focus on the budget for next year."),
  rs(2, "The professor asked us to compare the two theories."),
  rs(3, "Students must show their identification cards at the entrance."),
  rs(3, "The results of the experiment will be published next month."),
  rs(3, "Group presentations will take place in the second week of May."),
  rs(3, "Please return any borrowed equipment to the laboratory."),
];

const shortQuestions = [
  asq(1, "Which organ pumps blood around the body?", "The heart."),
  asq(1, "What is frozen water called?", "Ice."),
  asq(1, "How many sides does a triangle have?", "Three."),
  asq(1, "What do bees produce?", "Honey."),
  asq(2, "What is the name of the place where planes take off and land?", "An airport."),
  asq(2, "If today is Monday, what day was it yesterday?", "Sunday."),
  asq(2, "Which season comes after summer?", "Autumn (fall)."),
  asq(2, "Where would you go to borrow a book?", "A library."),
  asq(3, "What do we call the instrument used to measure temperature?", "A thermometer."),
  asq(3, "How many days are there in a leap year?", "Three hundred and sixty-six."),
  asq(3, "What do you call a person who designs buildings?", "An architect."),
  asq(3, "What do we call a book that lists words and their meanings?", "A dictionary."),
];

const describeImage = [
  di(1,
    "Grafik batang: Jumlah pengunjung museum per bulan (ribu orang)\nJanuari 12 | Maret 15 | Mei 22 | Juli 35 | September 20 | November 14",
    "The bar chart shows the number of museum visitors per month. Visitor numbers rose steadily from twelve thousand in January to a peak of thirty-five thousand in July, probably because of the summer holidays. After that, numbers fell to twenty thousand in September and fourteen thousand in November. Overall, the museum is most popular in the middle of the year.",
  ),
  di(1,
    "Diagram lingkaran: Cara mahasiswa pergi ke kampus\nBus 40% | Sepeda motor 25% | Jalan kaki 15% | Mobil 12% | Sepeda 8%",
    "The pie chart illustrates how students travel to campus. The bus is the most popular option, used by forty percent of students, followed by motorbikes at twenty-five percent. Fifteen percent walk, twelve percent drive, and only eight percent cycle. In conclusion, most students rely on public or motorised transport.",
  ),
  di(2,
    "Grafik garis: Penjualan mobil listrik di sebuah negara (ribu unit)\n2019: 5 | 2020: 8 | 2021: 15 | 2022: 28 | 2023: 45",
    "The line graph shows sales of electric cars between 2019 and 2023. Sales grew every year, from five thousand units in 2019 to forty-five thousand in 2023. The increase was slow at first but became much sharper after 2021. Overall, electric cars have become far more popular in a short time.",
  ),
  di(2,
    "Diagram proses: Daur ulang botol plastik\n1. Botol dikumpulkan → 2. Dipilah menurut jenis → 3. Dicuci → 4. Dicacah menjadi serpihan → 5. Dilelehkan → 6. Dibentuk menjadi produk baru",
    "The diagram shows how plastic bottles are recycled. First, bottles are collected and sorted by type. They are then washed and shredded into small flakes. Next, the flakes are melted and finally formed into new products. Overall, the process has six stages, from collection to manufacturing.",
  ),
  di(3,
    "Tabel: Rata-rata jam tidur per malam menurut usia\n13–17 tahun: 7,5 jam | 18–25: 7 jam | 26–40: 6,8 jam | 41–60: 6,5 jam | 60+: 7,2 jam",
    "The table compares average hours of sleep by age group. Teenagers sleep the most, at seven and a half hours, while people aged forty-one to sixty sleep the least, at six and a half hours. Sleep time falls gradually through adulthood but rises again slightly after sixty. In short, middle-aged adults get the least sleep.",
  ),
];

const lectures = [
  rl(1,
    "Today I'd like to talk about why some cities experience higher temperatures than the surrounding countryside. This is called the urban heat island effect. Buildings and roads absorb heat during the day and release it slowly at night. There are also fewer trees in cities to provide shade and cool the air. Some cities are fighting this by painting roofs white and planting more trees along streets.",
    "The lecture explained the urban heat island effect, which makes cities hotter than the countryside. The speaker said buildings and roads store heat and release it at night, and cities have fewer trees. Finally, the lecturer mentioned solutions such as white roofs and planting more trees.",
  ),
  rl(1,
    "Let's look at how memory works. When we learn something new, it is first stored in short-term memory, which can hold only a few items for less than a minute. To move information into long-term memory, we need to repeat it or connect it to things we already know. This is why reviewing notes several times over a few days is more effective than studying everything the night before an exam.",
    "The speaker discussed how memory works. New information first goes into short-term memory, which is small and brief. To store it in long-term memory, we must repeat it or link it to what we know. Therefore, spaced review over several days is better than last-minute studying.",
  ),
  rl(2,
    "Honeybees play a vital role in agriculture. About one third of the food we eat depends on pollination by insects, mainly bees. However, bee populations have declined in many countries because of pesticides, disease, and the loss of wild flowers. Farmers and governments are now trying to protect bees by limiting certain chemicals and planting flowers along the edges of fields.",
    "The lecture was about the importance of honeybees for food production, since about a third of our food relies on pollination. The speaker explained that bee numbers are falling due to pesticides, disease and habitat loss. In conclusion, measures such as restricting chemicals and planting flowers are being taken to protect them.",
  ),
  rl(2,
    "The invention of the printing press in the fifteenth century changed Europe dramatically. Before it, books were copied by hand and were extremely expensive. Printing made books cheaper and faster to produce, so more people learned to read. Ideas could spread quickly across countries, which helped to drive scientific progress and major religious and political changes.",
    "The lecture described the impact of the printing press. Before it, books were handwritten and costly. Printing made books cheaper and quicker to produce, which increased literacy. As a result, ideas spread faster, contributing to scientific, religious and political change.",
  ),
  rl(3,
    "Why do some products become popular while others fail? Marketing researchers point to something called social proof. People tend to follow the choices of others, especially when they are uncertain. That is why online shops display reviews and ratings so prominently. A product with hundreds of positive reviews feels safer to buy, even if a similar product without reviews is just as good.",
    "The speaker talked about social proof in marketing. People often copy other people's choices when they are unsure. This explains why online shops highlight reviews and ratings, because products with many good reviews seem safer, even when alternatives are equally good.",
  ),
];

const groupDiscussions = [
  sgd(1,
    "David: Our company should let everyone work from home two days a week. People save travel time and are often more productive. Emma: That's true for some jobs, but new employees need to be in the office to learn from experienced colleagues. Farid: I think it depends on the team. We could let each manager decide, as long as everyone is in the office for the weekly meeting.",
    "The speakers talked about working from home. David wanted two home-working days a week because it saves travel time and increases productivity. Emma argued that new staff need to learn in the office. Farid suggested a compromise where each manager decides, with everyone attending the weekly meeting in person.",
  ),
  sgd(2,
    "Grace: I believe schools should teach cooking as a compulsory subject. Many young people can't prepare a simple healthy meal. Hiro: I like the idea, but the timetable is already full. Maybe it could be an after-school club instead. Isla: Cooking also teaches maths and science, like measuring and understanding heat, so it could be combined with existing subjects rather than added separately.",
    "The discussion was about teaching cooking at school. Grace wanted it to be compulsory because many young people cannot cook healthy meals. Hiro worried about the full timetable and proposed an after-school club. Isla suggested combining cooking with maths and science lessons instead of adding a new subject.",
  ),
  sgd(3,
    "Anna: I think the university should make the library open twenty-four hours, especially during exams. Many students work part-time and can only study late at night. Ben: I understand, but it would be very expensive to pay staff overnight. Maybe just extend the hours until two a.m. during exam weeks. Chloe: I agree with Ben about the cost, but safety is also important. If it stays open late, there should be security guards and better lighting on the way to the bus stop.",
    "The group discussed whether the library should open twenty-four hours. Anna supported the idea because many students work and study at night. Ben felt it would be too expensive and suggested opening until two a.m. during exams. Chloe agreed with Ben about costs and added that late opening would need better security and lighting.",
  ),
];

const situations = [
  rts(1,
    "You ordered a textbook online for your course, but the bookstore sent the wrong edition. Call the bookstore's customer service.",
    "Hello, I'm calling about an order I received yesterday. I ordered the fifth edition of 'Introduction to Economics', but I was sent the third edition. I need the correct one for my course next week. Could you please send the right edition as soon as possible and let me know how to return this one? Thank you.",
  ),
  rts(1,
    "Your neighbour plays loud music late every night, and you have early classes. Speak to your neighbour.",
    "Hi, sorry to bother you. I live next door. I just wanted to mention that the music has been quite loud late at night recently, and I have classes at eight every morning. Would it be possible to turn it down after ten o'clock? I'd really appreciate it. Thanks for understanding.",
  ),
  rts(2,
    "Your classmate has not done their part of a group project, and the deadline is in three days. Speak to your classmate.",
    "Hi Sam, do you have a minute? I wanted to check on your part of the project. The deadline is on Friday and we still need your section on market research. Is everything okay? If you're having trouble, maybe we can work on it together tomorrow afternoon. Could you send me a draft by Wednesday?",
  ),
  rts(2,
    "You want to join a university sports club, but registration closed yesterday. Speak to the club coordinator.",
    "Hello, my name is Ahmad. I'm really interested in joining the badminton club, but I just found out that registration closed yesterday. I was away for a family event. Is there any chance I could still join, or is there a waiting list I could be added to? I'd be happy to fill in any forms today.",
  ),
  rts(3,
    "You are sick and cannot attend an important exam tomorrow. Leave a voicemail for your professor.",
    "Good afternoon, Professor Lee. This is Rina Putri from your Tuesday statistics class. I'm sorry, but I have a high fever and my doctor has told me to rest, so I won't be able to attend the exam tomorrow. I can send you a medical certificate. Could you please let me know if it's possible to take the exam on another day? Thank you.",
  ),
  rts(3,
    "Your manager has asked you to work this weekend, but you already have a family event. Speak to your manager.",
    "Hi Mr. Tan, do you have a moment? About working this weekend, I'm afraid I already have an important family event on Saturday that I can't miss. I could work extra hours on Thursday and Friday to finish the report instead, or come in on Sunday afternoon if that helps. Would either of those work for you?",
  ),
];

const summarizeWritten = [
  swt(1,
    "Many companies now offer employees the option of working from home for part of the week. Supporters argue that this arrangement reduces commuting time, lowers stress, and allows people to balance work with family responsibilities. Several studies have found that remote workers are as productive as, or even more productive than, those in the office. However, critics point out that working from home can make it harder for teams to communicate and for new employees to learn from experienced colleagues. Some workers also report feeling isolated. As a result, many organisations are adopting a hybrid model in which staff spend some days at home and others in the office.",
    "Although working from home reduces commuting and stress and can keep productivity high, it may weaken communication and leave workers isolated, so many organisations are choosing a hybrid model.",
  ),
  swt(1,
    "Learning to play a musical instrument offers benefits that go beyond music itself. Research shows that children who take music lessons often develop stronger memory, better concentration, and improved language skills. Playing in a band or orchestra also teaches teamwork and discipline, as musicians must practise regularly and listen carefully to one another. For adults, playing an instrument can reduce stress and may help keep the brain healthy in later life. Despite these advantages, music education is often among the first subjects to be cut when school budgets are reduced.",
    "Playing an instrument improves memory, concentration, language and teamwork in children and reduces stress in adults, yet music education is often cut first when school budgets shrink.",
  ),
  swt(2,
    "Plastic pollution has become one of the most serious environmental problems of our time. Millions of tonnes of plastic enter the oceans every year, where they break down into tiny pieces called microplastics. These particles are eaten by fish and other marine animals and can eventually enter the human food chain. Governments have responded by banning single-use plastic bags and straws, while scientists are developing biodegradable alternatives. Nevertheless, experts argue that real progress requires changes in consumer behaviour, such as reusing containers and reducing unnecessary packaging.",
    "Plastic pollution, which breaks down into microplastics that enter the food chain, is being tackled through bans and biodegradable materials, but experts say lasting progress depends on consumers reducing and reusing plastic.",
  ),
  swt(2,
    "Tourism brings significant economic benefits to many developing countries, creating jobs and encouraging investment in infrastructure such as roads and airports. Yet the rapid growth of tourism can also damage the very attractions that draw visitors. Popular beaches become overcrowded, coral reefs are harmed by boats and divers, and local housing becomes too expensive for residents. To address these problems, some destinations now limit visitor numbers or charge tourist taxes, using the money to protect natural sites and support local communities.",
    "While tourism boosts jobs and infrastructure in developing countries, it can harm attractions and raise living costs, so some destinations limit visitors or charge taxes to fund conservation and local communities.",
  ),
  swt(3,
    "Artificial intelligence is increasingly used in healthcare to analyse medical images, predict which patients are at risk, and recommend treatments. In some studies, AI systems have identified certain cancers in scans as accurately as experienced doctors. These tools could reduce waiting times and help hospitals with limited staff. However, there are concerns about privacy, as AI requires large amounts of patient data, and about responsibility when a system makes a mistake. Most experts therefore believe AI should support, rather than replace, medical professionals.",
    "AI can analyse scans and predict risks as accurately as doctors and may ease staff shortages, but privacy and accountability concerns mean it should support rather than replace medical professionals.",
  ),
];

const essays = [
  we(1, "Technology has made it easier for people to work from anywhere. Do the advantages of remote work outweigh the disadvantages?"),
  we(1, "Some people think that children should start learning a foreign language at primary school rather than secondary school. To what extent do you agree?"),
  we(1, "Social media has changed the way people communicate. Has this change been mostly positive or negative for society?"),
  we(2, "Some people believe that university education should be free for all students, while others think students should pay for their own studies. Discuss both views and give your own opinion."),
  we(2, "Many cities are banning cars from their centres. Is this a positive or negative development?"),
  we(2, "Governments should spend more money on public transport than on building new roads. To what extent do you agree or disagree?"),
  we(3, "Some argue that success in life depends mainly on hard work, while others believe luck plays a bigger role. Discuss both views and give your opinion."),
  we(3, "Tourism brings money to a country but can also damage its environment and culture. What can be done to reduce the negative effects of tourism?"),
];

const rwFib = [
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Before the invention of refrigeration, people relied [0] methods such as salting, smoking and drying to preserve food. These techniques [1] the growth of bacteria by removing moisture, and many of them are still [2] today for their distinctive flavours.",
    gaps: [
      ["on", "in", "at", "with"],
      ["slow", "slowly", "slowness", "slower"],
      ["popular", "popularity", "popularly", "populated"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Volunteering can benefit both communities and the volunteers [0]. People who volunteer regularly report higher levels of happiness and a stronger [1] of purpose. Many employers also [2] volunteer experience when selecting candidates.",
    gaps: [
      ["themselves", "ourselves", "itself", "himself"],
      ["sense", "feeling", "idea", "view"],
      ["value", "valuable", "valuation", "valued"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Fast fashion allows consumers to buy fashionable clothes at very low prices. [0], the industry produces enormous amounts of waste, as many garments are worn only a few times before being [1] away. Some brands now offer repair services to [2] customers to keep their clothes longer.",
    gaps: [
      ["However", "Therefore", "Moreover", "Similarly"],
      ["thrown", "threw", "throwing", "throw"],
      ["encourage", "courage", "encouraging", "encouragement"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 2,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Sleep plays an essential [0] in learning. During deep sleep, the brain [1] information gathered during the day, transferring it from short-term to long-term memory. Students who stay up all night before an exam may therefore [2] less than those who rest properly.",
    gaps: [
      ["role", "job", "place", "position"],
      ["processes", "processing", "process", "processed"],
      ["remember", "remind", "memorise", "recall"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 2,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "The Great Barrier Reef is the world's largest coral reef [0], stretching over 2,300 kilometres. It is home to thousands of species, [1] many that are found nowhere else. In recent years, rising sea temperatures have [2] widespread coral bleaching.",
    gaps: [
      ["system", "family", "group", "network"],
      ["including", "include", "included", "inclusive"],
      ["caused", "made", "led", "resulted"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 2,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "The population of the world's cities is expected to [0] by more than two billion people by 2050. This growth will put [1] on housing, transport and water supplies, and city planners will need to find [2] solutions.",
    gaps: [
      ["increase", "raise", "arise", "lift"],
      ["pressure", "pressing", "press", "pressed"],
      ["innovative", "innovation", "innovate", "innovatively"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Renewable energy sources such as wind and solar power have become much [0] over the past decade. In many countries, building a new solar farm now costs less than [1] a coal power station. Nevertheless, storing energy for times when the sun is not shining [2] a major challenge.",
    gaps: [
      ["cheaper", "cheap", "cheapest", "cheaply"],
      ["operating", "operate", "operation", "operated"],
      ["remains", "stays", "keeps", "rests"],
    ],
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Critical thinking is the ability to analyse information [0] and make reasoned judgements. Universities place great [1] on this skill because students must evaluate sources rather than simply [2] facts.",
    gaps: [
      ["objectively", "objective", "objectivity", "object"],
      ["emphasis", "attention", "focus", "interest"],
      ["memorise", "memory", "memorial", "memorable"],
    ],
  }),
];

const readingFib = [
  gap({
    task: "Reading: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang tepat untuk setiap rumpang. Di ujian asli, kata diseret dari kotak pilihan.",
    text: "Penguins are birds that cannot fly, but they are excellent [0]. Their wings have [1] into flippers, which allow them to move quickly through the water in [2] of fish.",
    gaps: [
      ["swimmers", "runners", "climbers", "flyers"],
      ["evolved", "involved", "revolved", "solved"],
      ["search", "find", "look", "seek"],
    ],
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "The Internet was originally [0] as a way for researchers to share information. Today it [1] billions of people and has transformed almost every [2] of daily life.",
    gaps: [
      ["developed", "discovered", "invented by", "grown"],
      ["connects", "joins up", "attaches", "ties"],
      ["aspect", "side", "corner", "piece"],
    ],
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 2,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Regular exercise improves physical health, but its [0] on mental health are equally important. Even a short daily walk can [1] anxiety and improve mood, [2] to several recent studies.",
    gaps: [
      ["effects", "affects", "results", "causes"],
      ["reduce", "decline", "drop", "fall"],
      ["according", "based", "related", "due"],
    ],
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 2,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "A good night's sleep is not a [0]; it is a biological necessity. Without enough sleep, our ability to concentrate, solve problems and [1] decisions declines [2].",
    gaps: [
      ["luxury", "wealth", "treasure", "comfort"],
      ["make", "do", "take", "get"],
      ["significantly", "significant", "signify", "significance"],
    ],
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Deserts cover about one third of the Earth's land [0]. Although they receive very little rain, many deserts are home to plants and animals that have [1] remarkable ways to [2] water.",
    gaps: [
      ["surface", "area", "ground", "floor"],
      ["developed", "made", "built", "created"],
      ["conserve", "preserve", "reserve", "observe"],
    ],
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Many museums now offer virtual tours, [0] people around the world to view their collections online. This has made art more [1] to those who cannot travel, although most visitors still [2] seeing the real works in person.",
    gaps: [
      ["allowing", "letting", "making", "giving"],
      ["accessible", "approachable", "available to", "reachable"],
      ["prefer", "rather", "choose to", "like better"],
    ],
  }),
];

const readingMcm = [
  multi(1, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Online courses offer flexibility that traditional classes cannot match. Learners can study at any time, repeat lectures as often as they like, and avoid travel costs. However, completion rates for free online courses are often below ten percent. Researchers suggest that the lack of deadlines and personal contact with teachers makes it easy for students to lose motivation.",
    prompt: "What reasons for low completion rates does the passage suggest? Pilih semua yang benar.",
    options: ["No deadlines", "Little contact with teachers", "High travel costs", "Poor internet connections", "Lectures that cannot be repeated"],
    answers: [0, 1],
  }),
  multi(1, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Green roofs, which are covered with plants, are becoming popular in modern buildings. They absorb rainwater, reducing the risk of floods in heavy storms. They also keep buildings cooler in summer, lowering the need for air conditioning, and provide habitats for birds and insects. The main drawbacks are the higher building costs and the need for regular maintenance.",
    prompt: "Which are benefits of green roofs according to the passage? Pilih semua yang benar.",
    options: ["Reducing flood risk", "Lower building costs", "Cooler buildings in summer", "Habitats for wildlife", "No maintenance needed"],
    answers: [0, 2, 3],
  }),
  multi(2, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Cities around the world are experimenting with car-free zones in their centres. In places where this has been tried, air quality has improved and the number of traffic accidents has fallen. Local businesses were initially worried about losing customers, but many found that more people visited on foot and stayed longer. However, residents with mobility difficulties have complained that the zones make it harder for them to reach shops and services.",
    prompt: "According to the passage, which of the following are results of car-free zones? Pilih semua yang benar.",
    options: ["Cleaner air", "Fewer accidents", "Lower rents", "Longer visits by shoppers", "More parking spaces"],
    answers: [0, 1, 3],
  }),
  multi(2, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Octopuses are considered among the most intelligent invertebrates. They can solve puzzles, open jars to reach food, and escape from tanks in aquariums. Each of their eight arms contains a large number of nerve cells, which allows the arms to react to touch and taste almost independently of the brain. Octopuses can also change the colour and texture of their skin within a fraction of a second to hide from predators.",
    prompt: "Which abilities of octopuses are mentioned? Pilih semua yang benar.",
    options: ["Opening jars", "Using tools made of stone", "Changing skin colour", "Arms that react to taste", "Living for many decades"],
    answers: [0, 2, 3],
  }),
  multi(3, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Bilingual children often outperform monolingual children on tasks that require switching attention. Some studies also show that they are better at understanding other people's perspectives. However, bilingual children may have a slightly smaller vocabulary in each language when they are young, although this difference usually disappears by adolescence.",
    prompt: "What does the passage say about bilingual children? Pilih semua yang benar.",
    options: ["They are better at switching attention.", "They may understand others' views better.", "They always have larger vocabularies.", "Their smaller vocabulary in each language is usually temporary.", "They learn to read earlier."],
    answers: [0, 1, 3],
  }),
];

const reorder = [
  ro(1,
    [
      "The bicycle was invented in the early nineteenth century.",
      "Early models had no pedals, so riders pushed themselves along with their feet.",
      "Pedals were added several decades later, making bicycles faster and easier to ride.",
      "Today, bicycles are one of the most popular forms of transport in the world.",
    ],
    "Mulai dari kalimat yang memperkenalkan topik, lalu ikuti urutan waktu: early models → pedals added later → today.",
  ),
  ro(1, [
    "The city council has announced a plan to plant ten thousand trees.",
    "The trees will be planted along major roads and in school grounds.",
    "Officials say this will reduce air pollution and provide shade in summer.",
    "The first trees are expected to be planted next spring.",
  ]),
  ro(2, [
    "Coffee was first grown in Ethiopia.",
    "From there, it spread to Yemen, where it was cultivated in the fifteenth century.",
    "Traders then carried coffee to Europe, where coffee houses became popular meeting places.",
    "These coffee houses were sometimes called 'penny universities' because people exchanged ideas there.",
  ]),
  ro(2, [
    "A recent survey asked office workers how they prefer to communicate.",
    "Most respondents said they preferred email for formal requests.",
    "However, younger workers were more likely to use instant messaging.",
    "This suggests that companies may need to support several communication tools.",
  ]),
  ro(3,
    [
      "Many students find it difficult to manage their time at university.",
      "Unlike at school, they have fewer classes and much more independent study.",
      "As a result, some leave assignments until the last minute.",
      "Universities therefore offer workshops to help students plan their week.",
    ],
    "Kata 'Unlike', 'As a result', dan 'therefore' merujuk ke kalimat sebelumnya, jadi tidak bisa menjadi pembuka.",
  ),
  ro(3, [
    "Glaciers form when snow builds up over many years and turns into ice.",
    "The weight of this ice causes the glacier to move slowly downhill.",
    "As it moves, it shapes the landscape by carving deep valleys.",
    "Many of these valleys can still be seen long after the glacier has melted.",
  ]),
];

const readingMcs = [
  rmcs(1,
    "The Arctic tern makes the longest migration of any animal. Each year it flies from its breeding grounds in the Arctic to the Antarctic and back, a round trip of about 70,000 kilometres. Because it follows the summer in both hemispheres, the tern sees more daylight than any other creature.",
    "Why does the Arctic tern see more daylight than other animals?",
    ["It follows summer in both hemispheres.", "It flies only during the day.", "It lives near the equator.", "It sleeps very little."],
  ),
  rmcs(1,
    "Rather than banning mobile phones completely, the school allows students to use them during lunch breaks but requires them to be switched off in lessons. Teachers report fewer distractions, while parents appreciate being able to contact their children.",
    "What is the school's policy on mobile phones?",
    ["Phones are allowed only during breaks.", "Phones are completely banned.", "Phones can be used in lessons.", "Only teachers may use phones."],
  ),
  rmcs(2,
    "Many people believe that goldfish have a memory of only three seconds. However, experiments have shown that goldfish can be trained to respond to sounds and colours and can remember these lessons for several months.",
    "What is the main point of the passage?",
    ["Goldfish have better memories than commonly believed.", "Goldfish cannot hear sounds.", "Goldfish live for only a few months.", "Goldfish forget everything quickly."],
  ),
  rmcs(2,
    "Although electric scooters are convenient for short trips, several cities have introduced strict rules after a rise in accidents involving pedestrians. In some places, scooters may now only be ridden in bicycle lanes.",
    "Why did some cities introduce rules for electric scooters?",
    ["Accidents involving pedestrians increased.", "Scooters were too expensive.", "Bicycle lanes were empty.", "Scooters caused air pollution."],
  ),
  rmcs(3,
    "The company's profits fell by twelve percent last year, mainly because of higher shipping costs. Sales, however, actually increased slightly, suggesting that demand for its products remains strong.",
    "What can be inferred from the passage?",
    ["Customers still want the company's products.", "The company sold fewer products.", "Shipping costs went down.", "The company closed some stores."],
  ),
  rmcs(3,
    "Researchers found that people who wrote down three things they were grateful for each evening reported better sleep and lower stress after only two weeks. The effect was strongest among participants who described each item in detail.",
    "According to the passage, when was the effect of the exercise strongest?",
    ["When people described each item in detail", "When people wrote in the morning", "When people listed more than three items", "When people did it for two months"],
  ),
];

const spokenSummaries = [
  sst(1,
    "In today's talk I want to discuss fast fashion. Clothing is now cheaper than ever, and the average person buys far more items than twenty years ago. However, the production of clothing uses huge amounts of water and energy, and most garments end up in landfill within a year. Some solutions include buying second-hand, repairing clothes, and choosing brands that use recycled materials.",
    "The speaker discussed fast fashion, explaining that clothes are cheaper and people buy much more than before. Clothing production consumes large amounts of water and energy, and most items are thrown away within a year. Suggested solutions include buying second-hand clothes, repairing garments and supporting brands that use recycled materials to reduce waste.",
  ),
  sst(1,
    "Let me tell you about the benefits of urban green spaces. Parks and gardens in cities help to cool the air, absorb rainwater and reduce noise. Studies also show that people who live near green spaces exercise more and report lower levels of stress. That's why many city planners now include parks in all new housing developments.",
    "The talk explained the benefits of green spaces in cities. Parks cool the air, absorb rainwater and reduce noise. Research also shows that people living near them exercise more and feel less stressed. As a result, many planners now include parks in new housing developments to improve residents' health and wellbeing.",
  ),
  sst(2,
    "Many students ask whether they should study in silence or with music. The research is mixed. Music with lyrics tends to interfere with reading and writing tasks, because the brain processes the words. However, instrumental music at a low volume can improve mood and help some people concentrate, particularly during repetitive tasks like solving maths problems.",
    "The speaker addressed whether students should study with music. Research shows that songs with lyrics often disrupt reading and writing because the brain processes the words. In contrast, quiet instrumental music can lift mood and help concentration, especially during repetitive tasks such as maths exercises, so the effect depends on the task and music.",
  ),
  sst(3,
    "Good morning. Today's topic is the history of writing. The earliest writing systems appeared around five thousand years ago in Mesopotamia, where people pressed marks into clay tablets to record trade. Over time, these symbols became more abstract and eventually represented sounds rather than objects. This change made it possible to write any word, which led to the development of alphabets.",
    "The lecture covered the history of writing, which began about five thousand years ago in Mesopotamia with marks on clay tablets used to record trade. Gradually these symbols became abstract and came to represent sounds instead of objects, allowing any word to be written and eventually leading to the development of alphabets.",
  ),
];

const listeningMcm = [
  multi(1, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "To give a good presentation, start by knowing your audience and what they already understand. Keep your slides simple, with only a few words on each. Practise aloud several times so that you don't need to read from notes. Finally, leave time at the end for questions; this often helps the audience remember your main points.",
    prompt: "What advice does the speaker give? Pilih semua yang benar.",
    options: ["Know your audience", "Use many words on slides", "Practise aloud", "Leave time for questions", "Speak as fast as possible"],
    answers: [0, 2, 3],
  }),
  multi(2, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "The new recycling programme will start in March. Residents will receive two bins, a blue one for paper and cardboard, and a green one for glass and plastic bottles. Food waste will be collected separately every week. Unfortunately, electronic items cannot be collected and must be taken to the recycling centre.",
    prompt: "What will be collected under the new programme? Pilih semua yang benar.",
    options: ["Paper and cardboard", "Glass and plastic bottles", "Food waste", "Electronic items", "Old furniture"],
    answers: [0, 1, 2],
  }),
  multi(2, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Desert plants survive in several clever ways. Many have thick, waxy leaves that reduce water loss. Cacti store water in their stems, and some plants have very long roots that reach water deep underground. Others only grow and flower quickly after rare rainstorms, spending the rest of the time as seeds.",
    prompt: "Which survival strategies are mentioned? Pilih semua yang benar.",
    options: ["Waxy leaves", "Storing water in stems", "Long roots", "Growing only at night", "Large flat leaves"],
    answers: [0, 1, 2],
  }),
  multi(3, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "When choosing a university accommodation, students should consider several factors. Cost is obviously important, but so is the distance to campus, since long journeys can reduce study time. Students should also check whether the accommodation offers quiet study areas. Interestingly, our survey found that the size of the room mattered much less to students than we expected.",
    prompt: "Which factors does the speaker recommend considering? Pilih semua yang benar.",
    options: ["Cost", "Distance to campus", "Room size", "Quiet study areas", "Number of flatmates"],
    answers: [0, 1, 3],
  }),
];

const listeningFib = [
  lfib(1, "The research team collected data from more than three thousand participants over a period of five years.", "The research team collected data from more than three thousand ___ over a period of five years.", "participants"),
  lfib(1, "The government has announced additional funding for renewable energy projects in rural areas.", "The government has announced additional ___ for renewable energy projects in rural areas.", "funding"),
  lfib(2, "Students are encouraged to consult their academic advisor before choosing their elective courses.", "Students are encouraged to ___ their academic advisor before choosing their elective courses.", "consult"),
  lfib(2, "The museum's new exhibition explores the relationship between art and technology in the modern world.", "The museum's new exhibition explores the ___ between art and technology in the modern world.", "relationship"),
  lfib(3, "Climate change is affecting agriculture in many regions, with farmers facing longer droughts and unpredictable rainfall.", "Climate change is affecting agriculture in many regions, with farmers facing longer ___ and unpredictable rainfall.", "droughts"),
  lfib(3, "Regular maintenance can significantly extend the lifespan of most household appliances.", "Regular maintenance can significantly extend the ___ of most household appliances.", "lifespan"),
];

const correctSummary = [
  hcs(1, "The city's new bike-sharing scheme has been more successful than expected. In its first year, riders made over two million trips, and surveys show that a third of users previously travelled by car. The city now plans to double the number of bikes and add stations in the suburbs.", [
    "The bike-sharing scheme was popular, replaced some car trips, and will now be expanded to the suburbs.",
    "The bike-sharing scheme failed because few people used it in its first year.",
    "Most bike-sharing users previously travelled by bus, so traffic did not change.",
    "The city plans to close stations in the suburbs to save money.",
  ]),
  hcs(2, "Many people think that multitasking makes them more productive. However, research shows that the brain cannot focus on two demanding tasks at once. Instead, it switches rapidly between them, which wastes time and increases mistakes. People who focus on one task at a time usually finish faster and with better results.", [
    "Multitasking seems efficient, but switching between tasks wastes time and causes errors, so focusing on one task is more effective.",
    "The brain is able to focus fully on two demanding tasks at the same time.",
    "Multitasking is the best way to finish work faster with fewer mistakes.",
    "Research shows that people should always do several easy tasks together.",
  ]),
  hcs(2, "Volcanoes are often seen only as dangerous, but they also bring benefits. Volcanic ash makes soil extremely fertile, which is why farms are often found near volcanoes. Volcanic areas can also provide geothermal energy, a clean source of electricity used in countries such as Iceland and Indonesia.", [
    "Despite their dangers, volcanoes create fertile soil and can supply clean geothermal energy.",
    "Volcanoes are dangerous, so farms are never built near them.",
    "Geothermal energy is only used in Iceland and is very polluting.",
    "Volcanic ash destroys soil and makes farming impossible.",
  ]),
  hcs(3, "Although chocolate is often seen as unhealthy, dark chocolate contains antioxidants that may benefit the heart. However, these benefits are only found in chocolate with a high cocoa content, and eating large amounts adds a lot of sugar and fat to the diet. Nutritionists recommend enjoying a small piece occasionally.", [
    "Dark chocolate with high cocoa content may help the heart, but it should be eaten only in small amounts.",
    "All chocolate is healthy and can be eaten in large quantities.",
    "Chocolate has no health benefits because it contains sugar.",
    "Nutritionists say dark chocolate should replace fruit in the diet.",
  ]),
];

const listeningMcs = [
  lmcs(1, "I'd like to remind everyone that the deadline for the history essay has been extended by one week because the library was closed for repairs. The new deadline is the fifteenth of November, and essays should still be submitted online.", "Why was the deadline extended?", ["The library was closed.", "The teacher was ill.", "The online system failed.", "Students asked for more time."]),
  lmcs(1, "Many people assume that camels store water in their humps, but the humps actually contain fat. This fat can be broken down for energy when food is scarce, which is why camels can travel long distances in the desert.", "What do camels' humps contain?", ["Fat", "Water", "Muscle", "Air"]),
  lmcs(2, "Our research found that customers are more likely to buy a product when they can see how many other people have bought it. In fact, simply showing the number of previous buyers increased sales by fifteen percent.", "What increased sales by fifteen percent?", ["Showing the number of previous buyers", "Lowering the price", "Offering free delivery", "Using celebrity advertising"]),
  lmcs(2, "Before you start the experiment, make sure you're wearing safety glasses and gloves. Then measure fifty millilitres of water and heat it slowly. Do not add the salt until the water reaches sixty degrees.", "When should the salt be added?", ["When the water reaches sixty degrees", "Before heating the water", "After putting on gloves", "When the water boils"]),
  lmcs(3, "The speaker at today's conference argued that the biggest barrier to online learning in rural areas is not the cost of devices, but unreliable internet connections. Without stable connections, students cannot join live classes or download materials.", "What does the speaker see as the main barrier?", ["Unreliable internet connections", "The cost of devices", "A lack of teachers", "Students' lack of interest"]),
];

const missingWord = [
  smw(1, "Studies show that students who sleep well before an exam perform better than those who stay up late studying. So the best advice the night before a test is to get a good night's", ["sleep.", "work.", "meal.", "exercise."]),
  smw(1, "The library will be closed on Monday for a public holiday. Students who need to return books can use the drop box located next to the main", ["entrance.", "holiday.", "student.", "Monday."]),
  smw(2, "The company's profits rose sharply this year, largely because of strong sales in Asia. Next year, the directors plan to open new offices in", ["Singapore and Tokyo.", "the past.", "every evening.", "slowly."]),
  smw(2, "Renewable energy is becoming cheaper every year. Solar panels, which were once very expensive, are now affordable for many", ["households.", "planets.", "centuries.", "batteries."]),
  smw(3, "Bees visit thousands of flowers every day to collect nectar. As they move from flower to flower, they transfer pollen, which helps plants to", ["reproduce.", "grow taller.", "change colour.", "lose leaves."]),
  smw(3, "Water boils at one hundred degrees Celsius at sea level. However, at the top of a high mountain, where air pressure is lower, water boils at a lower", ["temperature.", "speed.", "height.", "price."]),
];

const incorrectWords = [
  hiw(1,
    "The museum will be open from nine in the morning until six in the evening. Entry is free for students with a valid card.",
    "The museum will be open from nine in the morning until seven in the evening. Entry is cheap for students with a valid card.",
    ["museum", "nine", "seven", "cheap", "students", "valid"],
    ["seven", "cheap"],
  ),
  hiw(1,
    "Students should submit their reports by Friday and include a list of references at the end.",
    "Students should submit their essays by Thursday and include a list of references at the end.",
    ["Students", "submit", "essays", "Thursday", "list", "references"],
    ["essays", "Thursday"],
  ),
  hiw(2,
    "Researchers have discovered a new species of frog in the rainforest. The tiny frog is smaller than a fingernail.",
    "Researchers have discovered a new species of bird in the rainforest. The tiny frog is smaller than a coin.",
    ["Researchers", "species", "bird", "rainforest", "tiny", "coin"],
    ["bird", "coin"],
  ),
  hiw(2,
    "The city plans to build a new bridge across the river to reduce traffic in the centre.",
    "The city plans to build a new tunnel across the river to increase traffic in the centre.",
    ["city", "build", "tunnel", "river", "increase", "centre"],
    ["tunnel", "increase"],
  ),
  hiw(3,
    "Regular exercise improves both physical and mental health, according to a recent study.",
    "Regular exercise improves both physical and emotional health, according to an old study.",
    ["Regular", "physical", "emotional", "health", "old", "study"],
    ["emotional", "old"],
  ),
  hiw(3,
    "Most of the world's fresh water is stored in glaciers and ice caps.",
    "Most of the world's salt water is stored in glaciers and ice sheets.",
    ["Most", "world's", "salt", "stored", "glaciers", "sheets"],
    ["salt", "sheets"],
  ),
];

const dictation = [
  wfd(1, "The lecture will begin at nine o'clock sharp."),
  wfd(1, "Students must register for their courses online."),
  wfd(1, "The professor recommended several books for further reading."),
  wfd(1, "The results suggest a strong link between diet and health."),
  wfd(1, "Please read the instructions carefully before you begin."),
  wfd(2, "The report highlights the importance of early education."),
  wfd(2, "Most participants completed the survey within ten minutes."),
  wfd(2, "The library provides access to thousands of academic journals."),
  wfd(2, "The university has introduced a new scholarship programme."),
  wfd(2, "All assignments must be submitted through the online portal."),
  wfd(3, "Climate change is a global challenge that requires cooperation."),
  wfd(3, "Research findings should be supported by reliable evidence."),
  wfd(3, "Economic growth depends on investment in education and technology."),
  wfd(3, "Public transport can reduce traffic congestion in large cities."),
  wfd(3, "International students often need time to adapt to a new culture."),
];

export const pteBank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...readAloud,
    ...repeat,
    ...describeImage,
    ...lectures,
    ...shortQuestions,
    ...groupDiscussions,
    ...situations,
    ...summarizeWritten,
    ...essays,
    ...rwFib,
    ...readingMcm,
    ...reorder,
    ...readingFib,
    ...readingMcs,
    ...spokenSummaries,
    ...listeningMcm,
    ...listeningFib,
    ...correctSummary,
    ...listeningMcs,
    ...missingWord,
    ...incorrectWords,
    ...dictation,
  ],
  taskGroups: [
    {
      name: "Speaking",
      tasks: ["Read Aloud", "Repeat Sentence", "Describe Image", "Re-tell Lecture", "Answer Short Question", "Summarize Group Discussion", "Respond to a Situation"],
    },
    { name: "Writing", tasks: ["Summarize Written Text", "Write Essay"] },
    {
      name: "Reading",
      tasks: [
        "Reading & Writing: Fill in the Blanks",
        "Reading: Multiple Choice, Multiple Answers",
        "Re-order Paragraphs",
        "Reading: Fill in the Blanks",
        "Reading: Multiple Choice, Single Answer",
      ],
    },
    {
      name: "Listening",
      tasks: [
        "Summarize Spoken Text",
        "Listening: Multiple Choice, Multiple Answers",
        "Listening: Fill in the Blanks",
        "Highlight Correct Summary",
        "Listening: Multiple Choice, Single Answer",
        "Select Missing Word",
        "Highlight Incorrect Words",
        "Write from Dictation",
      ],
    },
    // Soal tata bahasa dan kosakata lama (bukan jenis tugas resmi PTE) diberi grup sendiri.
    { name: "Grammar and vocabulary (latihan dasar)", tasks: ["Grammar", "Vocabulary"] },
  ],
  taskAlias: {
    "Multiple Choice, Choose Multiple Answers": "Reading: Multiple Choice, Multiple Answers",
    "Highlight Incorrect Words (simplified)": "Highlight Incorrect Words",
    "Describe Image (described)": "Describe Image",
    "Reading: fill in the blanks": "Reading: Fill in the Blanks",
    "Reading: multiple choice": "Reading: Multiple Choice, Single Answer",
    "Reading: re-order paragraphs": "Re-order Paragraphs",
    "Listening: highlight correct summary": "Highlight Correct Summary",
    "Listening: select missing word": "Select Missing Word",
    "Listening: multiple choice": "Listening: Multiple Choice, Single Answer",
    "Listening: write from dictation": "Write from Dictation",
  },
};
