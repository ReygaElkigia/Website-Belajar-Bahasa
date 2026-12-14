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

const lfib = (level: Lv, audio: string, display: string, answer: string, accept?: string[], explain?: string): Question => ({
  type: "type",
  task: "Listening: Fill in the Blanks",
  level,
  prompt: "Dengarkan rekaman, lalu ketik kata yang hilang.",
  audio,
  display,
  answer,
  ...(accept ? { accept } : {}),
  ...(explain ? { explain } : {}),
});

const smw = (level: Lv, audio: string, opts: string[], explain?: string): Question =>
  mc({ task: "Select Missing Word", level, prompt: "Rekaman berhenti sebelum kata terakhir. Pilih kata atau frasa yang paling tepat melengkapinya.", audio, opts, explain });

const hcs = (level: Lv, audio: string, opts: string[], explain?: string): Question => mc({ task: "Highlight Correct Summary", level, prompt: "Pilih ringkasan yang paling tepat untuk rekaman ini.", audio, opts, explain });

const lmcs = (level: Lv, audio: string, prompt: string, opts: string[], explain?: string): Question => mc({ task: "Listening: Multiple Choice, Single Answer", level, audio, prompt, opts, explain });

const rmcs = (level: Lv, passage: string, prompt: string, opts: string[], explain?: string): Question => mc({ task: "Reading: Multiple Choice, Single Answer", level, passage, prompt, opts, explain });

/** Highlight Incorrect Words: transkrip berisi kata yang berbeda dari rekaman. */
const hiw = (level: Lv, audio: string, shown: string, options: string[], wrong: string[], explain?: string): Question => ({
  type: "multi",
  task: "Highlight Incorrect Words",
  level,
  prompt: "Transkrip di atas berbeda dari rekaman. Pilih semua kata di bawah yang TIDAK sesuai dengan yang Anda dengar.",
  audio,
  passage: shown,
  options,
  answers: wrong.map((w) => options.indexOf(w)),
  ...(explain ? { explain } : {}),
});

/** Latihan dasar tata bahasa dan kosakata (bukan jenis tugas resmi PTE). */
const gv = (task: "Grammar" | "Vocabulary", level: Lv, prompt: string, opts: string[], explain: string): Question => mc({ task, level, prompt, opts, explain });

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

// ---------- Tambahan: setiap tugas objektif minimal 15 soal, 5 per tahap ----------

const rwFibMore = [
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Mangrove forests grow along tropical coastlines where the sea meets the land. Their roots [0] the soil in place and protect coastal villages [1] storms. They also provide a safe [2] for young fish.",
    gaps: [
      ["hold", "holds", "holding", "to hold"],
      ["from", "at", "of", "by"],
      ["habitat", "habit", "inhabit", "habitable"],
    ],
    explain: "Subjek jamak «Their roots» butuh kata kerja «hold» (bukan «holds»). Kolokasinya «protect … from». Setelah «a safe» perlu kata benda «habitat» (tempat hidup); «habit» berarti kebiasaan.",
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Walking or cycling to school is good for children's health. It also [0] them to become more independent, because they learn to find their way and make simple decisions on their [1]. In addition, having fewer cars outside schools means that the air is [2] than before.",
    gaps: [
      ["helps", "makes", "lets", "has"],
      ["own", "self", "alone", "single"],
      ["cleaner", "clean", "cleanest", "cleanly"],
    ],
    explain: "«help someone to do» benar, sedangkan dalam kalimat aktif «make», «let», dan «have» diikuti kata kerja tanpa «to». «on their own» = sendiri. Kata «than» menuntut bentuk perbandingan «cleaner».",
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 2,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Tides are caused [0] by the gravitational pull of the Moon. As the Earth rotates, most coastlines experience two high tides and two low tides [1] day. The difference between high and low water [2] greatly from place to place.",
    gaps: [
      ["mainly", "main", "maintain", "mainland"],
      ["each", "all", "whole", "both"],
      ["varies", "various", "variety", "variable"],
    ],
    explain: "Rumpang pertama menerangkan kata kerja «are caused», jadi perlu adverbia «mainly». «each day» = setiap hari; «all day» berarti sepanjang hari. Subjek «The difference» butuh kata kerja tunggal «varies»; «various» adalah adjektiva.",
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Antibiotics have saved millions of lives, but their [0] use has allowed some bacteria to develop resistance. When a patient stops taking the medicine too early, the strongest bacteria may survive and [1]. Health authorities therefore urge doctors to prescribe antibiotics only when they are genuinely [2].",
    gaps: [
      ["inappropriate", "inappropriately", "appropriateness", "inappropriateness"],
      ["multiply", "multiple", "multiplication", "multiplied"],
      ["necessary", "necessity", "necessarily", "necessitate"],
    ],
    explain: "Di antara «their» dan kata benda «use» perlu adjektiva «inappropriate». Setelah modal «may … and» perlu kata kerja bentuk dasar «multiply» (berkembang biak). Setelah «are genuinely» perlu adjektiva «necessary»; «necessarily» adalah adverbia.",
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Before a scientific article is published, it usually [0] a process known as peer review, in which other experts evaluate its methods and conclusions. Although the system is far from perfect, it is widely [1] as an important safeguard against errors. Critics argue, [2], that reviewers rarely have time to check the original data.",
    gaps: [
      ["undergoes", "undertakes", "overcomes", "underlies"],
      ["regarded", "regardless", "regarding", "regard"],
      ["however", "therefore", "accordingly", "as a result"],
    ],
    explain: "«undergo a process» = menjalani proses; «undertake» berarti mengerjakan tugas, bukan dikenai proses. Pasif «is widely regarded as» = dianggap sebagai. Kritik bertentangan dengan kalimat sebelumnya, jadi penghubungnya «however», bukan «therefore».",
  }),
  gap({
    task: "Reading & Writing: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang paling tepat untuk setiap rumpang.",
    text: "Long-term [0] to traffic noise has been linked to poor sleep and higher stress levels. In response, some cities have introduced quieter road surfaces and stricter limits on night-time deliveries. Such measures are relatively inexpensive [1] to other health interventions, yet their benefits are often [2] because noise is less visible than air pollution.",
    gaps: [
      ["exposure", "exposition", "exposed", "exposing"],
      ["compared", "comparing", "comparison", "comparative"],
      ["overlooked", "overseen", "overtaken", "overcome"],
    ],
    explain: "«exposure to» = paparan terhadap; «exposition» berarti uraian atau pameran. «compared to» = dibandingkan dengan. «overlooked» = diabaikan; «overseen» berarti diawasi, jadi tidak cocok dengan «because noise is less visible».",
  }),
];

const readingMcmMore = [
  multi(1, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Sea turtles spend almost their entire lives in the ocean. Females return to land only to lay their eggs, often on the same beach where they themselves hatched. After about two months, the young turtles break out of their shells and head straight for the sea. Unfortunately, bright lights from hotels and roads can confuse them, leading them away from the water.",
    prompt: "Which statements are true according to the passage? Pilih semua yang benar.",
    options: ["Males help to dig the nests.", "Female turtles come onto land to lay eggs.", "Young turtles hatch after about two months.", "Turtles spend most of their lives on beaches.", "Artificial lights can confuse young turtles."],
    answers: [1, 2, 4],
    explain: "Teks menyebut betina naik ke darat untuk bertelur, tukik menetas setelah sekitar dua bulan, dan lampu bisa membingungkan mereka. Penyu jantan tidak disebut, dan penyu justru hampir seumur hidup di laut, bukan di pantai.",
  }),
  multi(1, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "When a primary school started a free breakfast club, teachers noticed that pupils arrived on time more often and seemed more focused in morning lessons. Parents also said the club made their mornings less stressful. The only problem was finding enough volunteers to prepare the food each day.",
    prompt: "What positive effects of the breakfast club are mentioned? Pilih semua yang benar.",
    options: ["Pupils arrived on time more often.", "Pupils got higher exam results.", "Parents had less stressful mornings.", "The school saved money on food.", "Pupils concentrated better in the morning."],
    answers: [0, 2, 4],
    explain: "Yang disebut: datang tepat waktu, lebih fokus di pelajaran pagi, dan pagi orang tua lebih tenang. Nilai ujian dan penghematan uang tidak disebut sama sekali.",
  }),
  multi(1, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Keeping plants indoors has become a popular hobby. Plants make rooms look more attractive, and caring for them can be relaxing. Some people believe that houseplants clean the air, but scientists say a normal room would need a very large number of plants to make a real difference. Most houseplants need light, regular watering and occasional feeding.",
    prompt: "According to the passage, which statements are correct? Pilih semua yang benar.",
    options: ["A few houseplants are enough to clean the air in a room.", "Caring for plants can help people relax.", "Houseplants need no water in winter.", "Plants can make a room more attractive.", "Most houseplants need light."],
    answers: [1, 3, 4],
    explain: "Teks menyebut merawat tanaman menenangkan, membuat ruangan menarik, dan tanaman butuh cahaya. Soal membersihkan udara, ilmuwan justru bilang perlu sangat banyak tanaman, bukan beberapa saja.",
  }),
  multi(2, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "For centuries, lighthouses were operated by keepers who lived on site, often in isolated places. Their duties included keeping the lamp burning through the night, cleaning the lenses and recording the weather. During the twentieth century, most lighthouses were automated, and keepers were gradually withdrawn. Satellite navigation means that ships now rely on lighthouses far less, but many are kept working as a backup, and some have been turned into museums or holiday accommodation.",
    prompt: "Which of the following does the passage state? Pilih semua yang benar.",
    options: ["Keepers recorded weather conditions.", "All lighthouses have now been closed.", "Keepers cleaned the lenses.", "Ships no longer need any navigation equipment.", "Some lighthouses now serve as places to stay."],
    answers: [0, 2, 4],
    explain: "Penjaga mencatat cuaca dan membersihkan lensa, dan sebagian mercusuar kini jadi penginapan (holiday accommodation). Teks justru menyebut banyak mercusuar masih menyala sebagai cadangan, jadi tidak semuanya ditutup.",
  }),
  multi(2, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Sourdough bread is made without commercial yeast. Instead, bakers use a «starter», a mixture of flour and water in which wild yeasts and bacteria grow naturally. The bacteria produce acids that give the bread its slightly sour taste and help it stay fresh for longer. Because the fermentation is slow, making sourdough can take more than a day, which is one reason it is usually more expensive than ordinary bread.",
    prompt: "What does the passage say about sourdough? Pilih semua yang benar.",
    options: ["It goes stale faster than other bread.", "Its starter contains wild yeasts and bacteria.", "It contains more protein than ordinary bread.", "Acids give it a slightly sour flavour.", "It can take over a day to make."],
    answers: [1, 3, 4],
    explain: "Starter berisi ragi liar dan bakteri, asamnya memberi rasa agak asam, dan pembuatannya bisa lebih dari sehari. Teks justru bilang asam itu membuat roti tahan lebih lama, jadi «goes stale faster» salah. Protein tidak disebut.",
  }),
  multi(3, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Citizen science projects invite members of the public to help researchers collect or analyse data. Volunteers might count birds in their gardens, photograph plants, or classify galaxies in online images. Such projects allow scientists to gather information on a scale that would otherwise be unaffordable. Nevertheless, data collected by non-specialists can vary in quality, so most projects include training materials and check a sample of submissions against expert judgements. Participants, for their part, often report a deeper interest in science after taking part.",
    prompt: "Which statements are supported by the passage? Pilih semua yang benar.",
    options: ["Volunteers' data is always as accurate as experts' data.", "Such projects make data collection possible on a scale that would otherwise cost too much.", "Volunteers must have a science degree.", "Many projects check some volunteer data against expert judgements.", "Taking part can increase volunteers' interest in science."],
    answers: [1, 3, 4],
    explain: "«otherwise be unaffordable» = skala sebesar itu terlalu mahal tanpa relawan; sebagian kiriman dicek terhadap penilaian ahli; peserta jadi lebih tertarik pada sains. Teks bilang kualitas data relawan bisa bervariasi, jadi «always as accurate» salah.",
  }),
  multi(3, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "The placebo effect occurs when a patient's condition improves after receiving a treatment with no active ingredient, such as a sugar pill. The effect is strongest for symptoms that depend partly on perception, such as pain and nausea, and much weaker for conditions like infections. Interestingly, some studies have found that placebos can work even when patients are told openly that the pill contains no medicine. Researchers believe that expectation and the ritual of receiving care both contribute to the effect.",
    prompt: "Which of the following can be concluded from the passage? Pilih semua yang benar.",
    options: ["Placebos tend to work better for pain than for infections.", "Placebos only work if patients are deceived.", "Expectation may contribute to the placebo effect.", "Sugar pills contain an active ingredient.", "The experience of being cared for may play a role."],
    answers: [0, 2, 4],
    explain: "Efek terkuat untuk nyeri dan lemah untuk infeksi; harapan dan «ritual of receiving care» ikut berperan. Pilihan bahwa plasebo hanya bekerja bila pasien dibohongi bertentangan dengan studi yang memberi tahu pasien secara terbuka.",
  }),
  multi(3, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "Open-plan offices were introduced partly to encourage collaboration, on the assumption that removing walls would lead colleagues to talk more. However, one widely cited study found that face-to-face interaction actually fell after two companies moved to open-plan layouts, while email and messaging increased. Employees reported that the lack of privacy made them reluctant to start conversations that others could overhear. Supporters of open plans counter that they make better use of space and reduce construction costs.",
    prompt: "According to the passage, which statements are true? Pilih semua yang benar.",
    options: ["Employees used email less after the move.", "Open-plan offices were meant to increase communication.", "Workers worried about being overheard.", "In the study, face-to-face conversation decreased.", "Open-plan offices cost more to build."],
    answers: [1, 2, 3],
    explain: "Tujuan awalnya mendorong kolaborasi, obrolan tatap muka justru turun, dan pegawai enggan bicara karena bisa didengar orang lain. Email malah naik, dan pendukungnya bilang biaya pembangunan lebih rendah, bukan lebih tinggi.",
  }),
  multi(3, "Reading: Multiple Choice, Multiple Answers", {
    passage:
      "In Bali, rice farmers have managed water for centuries through a cooperative system known as subak. Water from rivers and springs is shared among terraced fields through a network of canals, and decisions about planting and irrigation are coordinated by farmers' associations linked to water temples. By synchronising planting across neighbouring fields, farmers can also reduce pest outbreaks. Rapid tourism development, however, has put pressure on the system, as land and water are diverted to hotels and other uses.",
    prompt: "Which statements are supported by the passage? Pilih semua yang benar.",
    options: ["Each farmer decides alone when to plant.", "Water is distributed through canals.", "Tourism has strengthened the subak system.", "Farmers coordinate their decisions collectively.", "Coordinated planting can help limit pests."],
    answers: [1, 3, 4],
    explain: "Air dibagi lewat jaringan kanal, keputusan diatur bersama oleh perkumpulan petani, dan tanam serentak mengurangi hama. Karena keputusan diatur bersama, petani tidak memutuskan sendiri; pariwisata justru menekan sistem subak.",
  }),
];

const reorderMore = [
  ro(1,
    [
      "Maria wanted to improve her English before starting university abroad.",
      "First, she joined an online conversation group that met twice a week.",
      "After a few months, she felt much more confident speaking with strangers.",
      "By the time her course began, she was able to follow lectures without difficulty.",
    ],
    "Kalimat pembuka memperkenalkan Maria dan tujuannya. Lalu urutan waktu: «First» → «After a few months» → «By the time her course began».",
  ),
  ro(1,
    [
      "Getting a library card at the city library is simple.",
      "To begin, visitors fill in a short form at the front desk.",
      "Next, they show a document with their name and address.",
      "Finally, the card is printed and can be used immediately.",
    ],
    "Kalimat umum menjadi pembuka, lalu langkah-langkah ditandai «To begin», «Next», dan «Finally».",
  ),
  ro(1,
    [
      "Dolphins are known for being highly social animals.",
      "They usually live and hunt in groups called pods.",
      "Within these pods, they communicate using clicks and whistles.",
      "Some scientists even believe that each dolphin has its own signature whistle, which works like a name.",
    ],
    "Hanya kalimat yang diawali «Dolphins» yang memperkenalkan subjeknya; «They» merujuk ke sana. «these pods» butuh kalimat yang memperkenalkan «pods», dan kalimat «Some scientists even believe…» tentang «whistle» mengembangkan «clicks and whistles».",
  ),
  ro(2,
    [
      "Before 1840, sending a letter in Britain was expensive, and the cost was usually paid by the person who received it.",
      "Charges depended on the distance the letter travelled and the number of sheets it contained.",
      "Reformer Rowland Hill proposed a single low price for any letter sent within the country, paid in advance by the sender.",
      "His idea led to the introduction of the first adhesive postage stamp, which quickly increased the number of letters people sent.",
    ],
    "Kalimat «Before 1840…» menggambarkan keadaan lama, lalu «Charges depended on…» merinci biayanya. Usul Rowland Hill menjawab masalah itu, dan «His idea» merujuk ke usul tersebut.",
  ),
  ro(3,
    [
      "Desalination, the process of removing salt from seawater, offers a potentially unlimited supply of fresh water.",
      "However, the most common method, reverse osmosis, requires large amounts of energy to push water through fine membranes.",
      "The process also produces a highly concentrated brine, which can harm marine life if it is released carelessly.",
      "For these reasons, desalination is generally seen as a supplement to, rather than a replacement for, water conservation.",
    ],
    "Kalimat pembuka mendefinisikan desalinasi. «However» memulai kekurangannya (energi), «also» menambah kekurangan kedua (air garam pekat), dan «For these reasons» menyimpulkan keduanya.",
  ),
  ro(3,
    [
      "Scientists can estimate where large earthquakes are likely to occur over the coming decades.",
      "What they cannot yet do is predict the exact day or hour on which a particular earthquake will strike.",
      "Because precise prediction remains out of reach, many governments focus instead on early-warning systems.",
      "These systems detect the first, weaker waves of an earthquake and send alerts seconds before the stronger shaking arrives.",
    ],
    "«What they cannot yet do» mengontraskan kalimat tentang apa yang bisa dilakukan ilmuwan. «precise prediction remains out of reach» merangkum keterbatasan itu, dan «These systems» merujuk ke «early-warning systems».",
  ),
  ro(3,
    [
      "Procrastination is often dismissed as simple laziness.",
      "Psychologists, however, increasingly describe it as a problem of managing emotions rather than time.",
      "According to this view, people delay tasks that make them feel anxious or bored in order to gain short-term relief.",
      "Ironically, this relief is usually followed by stronger stress as the deadline approaches.",
    ],
    "Pembuka menyebut anggapan umum, «however» membantahnya. «this view» merujuk ke pendapat psikolog, dan «this relief» merujuk ke «short-term relief».",
  ),
];

const readingFibMore = [
  gap({
    task: "Reading: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Owls hunt mainly at [0]. Their large eyes help them see in low light, and their soft feathers allow them to fly almost [1]. Most owls swallow small animals whole and later bring up the parts they cannot [2], such as bones and fur.",
    gaps: [
      ["night", "dark", "evening", "late"],
      ["silently", "silent", "silence", "silenced"],
      ["digest", "digestion", "digestive", "digested"],
    ],
    explain: "Frasa bakunya «at night»; «at dark» dan «at evening» tidak lazim (yang benar «after dark», «in the evening»). «fly almost silently» memakai adverbia. Setelah «cannot» perlu kata kerja dasar «digest».",
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Paper was first [0] in China about two thousand years ago. Before that, people wrote on materials such as bamboo and silk, which were either heavy or [1]. The new material was light, cheap and easy to [2], so it gradually spread to other parts of the world.",
    gaps: [
      ["made", "done", "built", "grown"],
      ["expensive", "expense", "expensively", "expend"],
      ["produce", "product", "production", "productive"],
    ],
    explain: "Kertas «made» (dibuat); «built» dipakai untuk bangunan. «either heavy or …» butuh adjektiva sejajar «expensive». Setelah «easy to» perlu kata kerja dasar «produce».",
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 1,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Many towns hold a weekly farmers' market where local growers sell fruit and vegetables [0] to customers. Shoppers often say the food tastes fresher, and they enjoy [1] to the people who grew it. For farmers, the markets are a useful [2] of income.",
    gaps: [
      ["directly", "direct", "direction", "director"],
      ["talking", "talk", "to talking", "talked"],
      ["source", "resource", "course", "force"],
    ],
    explain: "«sell … directly» memakai adverbia. «enjoy» diikuti bentuk -ing: «enjoy talking». «a source of income» = sumber penghasilan; «resource» tidak dipakai dalam kolokasi ini.",
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "The concept of a circular economy [0] the traditional model in which products are made, used and thrown away. Instead, it aims to keep materials in use for as long as possible through repair, reuse and recycling. [1] the idea is widely supported, putting it into practice requires manufacturers to design products that can be easily [2].",
    gaps: [
      ["challenges", "challenging", "challenge", "to challenge"],
      ["Although", "Despite", "Because", "However"],
      ["dismantled", "dismissed", "displaced", "disguised"],
    ],
    explain: "Subjek tunggal «The concept» butuh «challenges». «Although» + klausa menunjukkan pertentangan; «Despite» harus diikuti frasa benda, bukan klausa. Produk yang mudah «dismantled» = mudah dibongkar untuk diperbaiki atau didaur ulang; «dismissed» berarti diabaikan.",
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "Some types of spider silk are, weight for weight, stronger than steel, yet they are also remarkably [0]. Scientists have long hoped to produce silk on an industrial scale, but spiders are difficult to farm because they tend to [1] one another. Researchers have therefore turned to genetically modified bacteria and yeast to [2] the proteins that make up the silk.",
    gaps: [
      ["flexible", "fragile", "rigid", "heavy"],
      ["attack", "attach", "attract", "attain"],
      ["manufacture", "manufacturer", "manufacturing", "manufactured"],
    ],
    explain: "«yet … also» menandakan sifat yang mengejutkan di samping kuat, yaitu «flexible» (lentur); «fragile» bertentangan dengan «stronger than steel». Laba-laba sulit diternakkan karena saling «attack» (menyerang). Setelah «to» perlu kata kerja dasar «manufacture».",
  }),
  gap({
    task: "Reading: Fill in the Blanks",
    level: 3,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "The human gut is home to trillions of microorganisms, collectively [0] as the gut microbiome. Far from being mere passengers, these microbes help to break down fibre, produce certain vitamins and [1] the immune system. Researchers are now investigating whether changes in the microbiome may [2] to conditions ranging from allergies to obesity.",
    gaps: [
      ["known", "called", "named", "referred"],
      ["regulate", "regular", "regularly", "regulation"],
      ["contribute", "attribute", "distribute", "constitute"],
    ],
    explain: "Hanya «known» yang cocok dengan «as»: «known as». «called» dan «named» langsung diikuti nama tanpa «as», dan «referred» butuh «to as». Setelah «help to … and» perlu kata kerja «regulate». «contribute to» = turut menyebabkan; «attribute» dipakai sebagai «attribute X to Y».",
  }),
];

const readingMcsMore = [
  rmcs(1,
    "The town museum is free to enter on the first Sunday of every month. On other days, adults pay a small fee, while children under twelve can always enter for free.",
    "When must adults pay to enter the museum?",
    ["On days other than the first Sunday of the month", "Every Sunday", "Only when they bring children", "Never"],
    "Masuk gratis hanya pada Minggu pertama setiap bulan; di hari lain orang dewasa membayar. Jadi tidak setiap Minggu, karena Minggu pertama gratis.",
  ),
  rmcs(1,
    "Hedgehogs are small mammals covered in sharp spines. When they feel threatened, they roll into a tight ball so that only the spines are exposed. This makes it very difficult for most predators to attack them.",
    "Why do hedgehogs roll into a ball?",
    ["To protect themselves from attackers", "To keep warm in winter", "To move more quickly", "To find food"],
    "Landak menggulung saat merasa terancam sehingga pemangsa sulit menyerang. Musim dingin dan rasa hangat tidak disebut di teks.",
  ),
  rmcs(1,
    "Dear students, the computer room on the second floor will be closed on Thursday while new equipment is installed. Students who need to print documents can use the printers in the main library instead.",
    "What should students do if they need to print on Thursday?",
    ["Use the printers in the main library", "Go to the computer room on the second floor", "Wait until Friday", "Ask a teacher to print for them"],
    "Pengumuman menyarankan printer di perpustakaan utama. Ruang komputer lantai dua justru tutup hari Kamis.",
  ),
  rmcs(2,
    "In many countries, the tradition of afternoon naps is disappearing as working hours become longer and more fixed. Yet research suggests that a short nap of twenty minutes or less can improve alertness and performance without making people feel sleepy afterwards. Longer naps, by contrast, may leave people feeling groggy.",
    "According to the passage, what is the advantage of a short nap?",
    ["It improves alertness without causing sleepiness.", "It replaces a full night's sleep.", "It is becoming more common at work.", "It helps people sleep longer at night."],
    "Tidur singkat 20 menit atau kurang meningkatkan kewaspadaan tanpa membuat mengantuk. Teks justru bilang kebiasaan tidur siang makin hilang, jadi «more common at work» salah.",
  ),
  rmcs(3,
    "Historians once assumed that the decline of the ancient city was caused by a single catastrophic war. Excavations, however, have revealed that the population had been shrinking for decades before the conflict, as farmland lost its fertility and trade routes shifted elsewhere. The war, in other words, may have finished off a city that was already in decline.",
    "What is the main point of the passage?",
    ["The city's decline probably began before the war.", "The war was the only cause of the city's decline.", "Trade routes made the city richer over time.", "Historians have stopped studying the city."],
    "Penggalian menunjukkan penduduk sudah berkurang puluhan tahun sebelum perang, jadi kemunduran dimulai lebih dulu. «the only cause» adalah anggapan lama yang justru dibantah teks.",
  ),
  rmcs(3,
    "Critics of standardised testing argue that it encourages teachers to focus narrowly on exam content. Defenders respond that, without common measures, it would be impossible to compare schools fairly or identify those that need extra support. Both sides agree, however, that tests should be only one of several ways of judging a school's quality.",
    "On which point do both sides agree?",
    ["Tests should not be the only measure of school quality.", "Tests should be abolished.", "Teachers focus too narrowly on exams.", "Schools cannot be compared fairly without any tests."],
    "Kalimat terakhir menyebut kedua pihak setuju tes hanya salah satu dari beberapa cara menilai sekolah. «Teachers focus too narrowly» hanya pendapat pengkritik, dan soal perbandingan sekolah hanya pendapat pendukung.",
  ),
  rmcs(3,
    "Few inventions have been praised as lavishly as the smartphone, which promised to free us from our desks. Yet many of us now find ourselves answering work emails at the dinner table, on holiday and in bed. The device that was supposed to liberate us has, it seems, simply extended the working day into every corner of our lives.",
    "What is the writer's attitude towards smartphones?",
    ["Critical of how they have blurred work and private life", "Enthusiastic about their ability to free workers", "Neutral, simply describing their technical features", "Unsure whether they have changed working habits"],
    "Penulis menyindir: alat yang dijanjikan «membebaskan» malah memperpanjang jam kerja ke seluruh hidup. Pujian di awal hanya janji yang dikutip, bukan sikap penulis, jadi «Enthusiastic» salah.",
  ),
];

const listeningMcmMore = [
  multi(1, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Welcome to the university sports centre. Members can use the swimming pool, the gym and the tennis courts at no extra cost. The climbing wall is also available, but you must complete a short safety course first. Please note that the centre is closed on public holidays.",
    prompt: "What can members use without paying extra? Pilih semua yang benar.",
    options: ["The swimming pool", "The café", "The gym", "Personal trainers", "The tennis courts"],
    answers: [0, 2, 4],
    explain: "Rekaman menyebut kolam renang, gym, dan lapangan tenis «at no extra cost». Kafe dan pelatih pribadi tidak disebut sama sekali.",
  }),
  multi(1, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "If you want to save money on food as a student, here are a few tips. Plan your meals for the week before you go shopping, and always take a list with you. Cooking large amounts and freezing some portions is also a good idea. Try not to shop when you are hungry, because you will probably buy things you don't need.",
    prompt: "Which tips does the speaker give? Pilih semua yang benar.",
    options: ["Eat out more often", "Plan meals in advance", "Take a shopping list", "Shop late at night", "Freeze extra portions"],
    answers: [1, 2, 4],
    explain: "Saran yang disebut: rencanakan menu, bawa daftar belanja, dan bekukan sebagian masakan. Makan di luar tidak disarankan, dan waktu belanja yang dibahas adalah saat lapar, bukan malam hari.",
  }),
  multi(1, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Our field trip to the national park is next Friday. The bus leaves from the main gate at eight o'clock. Please bring a packed lunch, a water bottle and comfortable walking shoes. You won't need any money, because entry to the park has already been paid for. Mobile phones are allowed, but there is very little signal in the park.",
    prompt: "What should students bring? Pilih semua yang benar.",
    options: ["A packed lunch", "Money for the entry fee", "A water bottle", "A tent", "Walking shoes"],
    answers: [0, 2, 4],
    explain: "Yang diminta: bekal makan siang, botol air, dan sepatu jalan. Uang tidak perlu karena tiket masuk sudah dibayar.",
  }),
  multi(1, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Cats and dogs are both popular pets, but they need different kinds of care. Dogs usually need to be walked at least once or twice a day, and many enjoy training and games. Cats are more independent and are often happy to stay indoors, although they still need playtime and regular visits to the vet, just like dogs.",
    prompt: "According to the speaker, what do cats need? Pilih semua yang benar.",
    options: ["Daily walks", "Playtime", "Training classes", "Regular visits to the vet", "A garden"],
    answers: [1, 3],
    explain: "Kucing tetap butuh waktu bermain dan kunjungan rutin ke dokter hewan. Jalan-jalan harian dan latihan disebut untuk anjing, bukan kucing.",
  }),
  multi(2, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Our survey of first-year students looked at why some of them changed their degree course. The most common reason was that the course was different from what they had expected. Many also said they had discovered an interest in another subject during their first semester. A smaller group mentioned the workload. Interestingly, the cost of the course did not appear in the results at all.",
    prompt: "Which reasons for changing course did students give? Pilih semua yang benar.",
    options: ["The cost of the course", "The course was not what they expected", "Problems with accommodation", "A new interest in another subject", "The workload"],
    answers: [1, 3, 4],
    explain: "Alasan yang muncul: jurusan tidak sesuai harapan, minat baru, dan beban kerja. Biaya disebut justru tidak muncul sama sekali dalam hasil survei.",
  }),
  multi(2, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "When a bridge is designed, engineers have to consider far more than the weight of the traffic it will carry. Wind can cause a bridge to swing, so its shape is often tested in a wind tunnel first. Temperature matters too, as steel expands in hot weather, which is why bridges have small gaps called expansion joints. In some regions, engineers must also plan for earthquakes.",
    prompt: "Which factors does the speaker say engineers must consider? Pilih semua yang benar.",
    options: ["Wind", "The colour of the bridge", "Temperature changes", "Earthquakes", "The number of tourists"],
    answers: [0, 2, 3],
    explain: "Angin, perubahan suhu (baja memuai), dan gempa disebut. Warna jembatan dan jumlah wisatawan tidak disebut.",
  }),
  multi(2, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "I'd like to tell you about our new mentoring scheme. Each first-year student will be paired with a student in their final year. Mentors can help with things like finding your way around campus, managing your time and preparing for your first exams. However, they're not able to help with your assignments directly, as that would be unfair to other students.",
    prompt: "What can mentors help with? Pilih semua yang benar.",
    options: ["Writing assignments", "Finding your way around campus", "Managing time", "Finding a part-time job", "Preparing for first exams"],
    answers: [1, 2, 4],
    explain: "Mentor membantu mengenal kampus, mengatur waktu, dan bersiap ujian pertama. Tugas kuliah secara langsung justru tidak boleh dibantu karena tidak adil.",
  }),
  multi(3, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "European eels have one of the strangest life cycles of any fish. They are born in the Sargasso Sea, in the western Atlantic, and drift for months on ocean currents towards the coasts of Europe. There they swim up rivers and may live in fresh water for decades. Eventually they make a journey of several thousand kilometres back to the same distant sea in order to breed.",
    prompt: "Which statements about European eels are correct? Pilih semua yang benar.",
    options: ["They breed in European rivers.", "They are born in the Sargasso Sea.", "Ocean currents carry young eels towards Europe.", "They spend their whole lives in the same river.", "They can live in fresh water for many years."],
    answers: [1, 2, 4],
    explain: "Belut lahir di Laut Sargasso, terbawa arus ke Eropa, dan bisa hidup di air tawar puluhan tahun. Mereka kembali ke laut untuk bertelur, jadi tidak berbiak di sungai Eropa.",
  }),
  multi(3, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Today I want to consider why some new words survive while others disappear quickly. Researchers who track new vocabulary have found that successful words tend to fill a genuine gap, naming something that previously required a long explanation. Words that are easy to pronounce and spell also last longer. Surprisingly, whether a word is promoted by celebrities or advertisers seems to make little long-term difference.",
    prompt: "According to the speaker, which features help new words survive? Pilih semua yang benar.",
    options: ["Being used by celebrities", "Filling a real gap in the language", "Being very long and descriptive", "Being easy to pronounce", "Being easy to spell"],
    answers: [1, 3, 4],
    explain: "Kata yang bertahan mengisi kekosongan makna serta mudah diucapkan dan dieja. Promosi selebritas disebut hampir tidak berpengaruh dalam jangka panjang.",
  }),
  multi(3, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "Water scarcity is usually discussed in terms of drinking water, but agriculture is by far the largest user of fresh water worldwide. Some farmers have reduced their consumption by switching to drip irrigation, which delivers water directly to plant roots. Others are growing crop varieties that tolerate drought. A more controversial approach is to change what is grown altogether, replacing water-hungry crops with ones that need less, even if they earn farmers less money.",
    prompt: "Which strategies for saving water in farming are mentioned? Pilih semua yang benar.",
    options: ["Drip irrigation", "Building larger reservoirs", "Drought-tolerant crop varieties", "Recycling household water for farms", "Switching to crops that need less water"],
    answers: [0, 2, 4],
    explain: "Irigasi tetes, varietas tahan kering, dan mengganti tanaman yang boros air disebut. Waduk dan daur ulang air rumah tangga tidak disebut.",
  }),
  multi(3, "Listening: Multiple Choice, Multiple Answers", {
    audio:
      "In our study of remote teams, we expected time-zone differences to be the biggest obstacle. In fact, they ranked only fourth. The problems participants mentioned most often were unclear responsibilities and a lack of informal conversation, which made it hard to build trust. Several teams solved part of the problem by scheduling short weekly video calls with no fixed agenda.",
    prompt: "Which statements reflect the findings of the study? Pilih semua yang benar.",
    options: ["Time-zone differences were the most serious obstacle.", "Unclear responsibilities were a common problem.", "Most teams stopped using video calls.", "A lack of informal conversation made trust harder to build.", "Time-zone differences were not the biggest problem."],
    answers: [1, 3, 4],
    explain: "Perbedaan zona waktu hanya di peringkat keempat, jadi bukan masalah terbesar. Masalah utamanya tanggung jawab yang tidak jelas dan kurangnya obrolan santai. Panggilan video malah ditambah, bukan dihentikan.",
  }),
];

const listeningFibMore = [
  lfib(1, "The library is open from eight in the morning until ten at night during the exam period.", "The library is open from eight in the morning until ten at night during the exam ___.", "period", undefined, "Kata yang terdengar «period»; «exam period» = masa ujian. Tulis bentuk tunggal, bukan «periods»."),
  lfib(1, "Students can find their exam timetable on the noticeboard in the main corridor.", "Students can find their exam timetable on the ___ in the main corridor.", "noticeboard", ["notice board", "notice-board"], "«noticeboard» = papan pengumuman; boleh ditulis terpisah «notice board». Jangan tertukar dengan «notebook»."),
  lfib(1, "Our tutor asked us to choose a favourite topic for the short presentation.", "Our tutor asked us to choose a ___ topic for the short presentation.", "favourite", ["favorite"], "«favourite» (ejaan Inggris Britania) atau «favorite» (Amerika) sama-sama diterima. «favour» tanpa akhiran «-ite» salah."),
  lfib(2, "The organisation provides free legal advice to people on low incomes.", "The ___ provides free legal advice to people on low incomes.", "organisation", ["organization"], "«organisation» dan «organization» sama-sama benar. Perhatikan akhiran «-tion», bukan «-sion»."),
  lfib(2, "Researchers analysed the data using a new statistical method.", "Researchers ___ the data using a new statistical method.", "analysed", ["analyzed"], "Kata kerja lampau «analysed» (Britania) atau «analyzed» (Amerika). Bentuk dasar «analyse» salah karena kalimatnya lampau."),
  lfib(2, "Participants were asked to describe their typical daily routine in detail.", "Participants were asked to describe their typical daily ___ in detail.", "routine", undefined, "«daily routine» = kegiatan rutin sehari-hari. Ejaannya «routine», bukan «rutin» seperti dalam bahasa Indonesia."),
  lfib(3, "The committee will prioritise funding for projects that benefit the wider community.", "The committee will ___ funding for projects that benefit the wider community.", "prioritise", ["prioritize"], "Setelah «will» perlu kata kerja dasar «prioritise» atau «prioritize» (mengutamakan), bukan kata benda «priority»."),
  lfib(3, "These findings challenge the widely held assumption that intelligence is fixed at birth.", "These findings challenge the widely held ___ that intelligence is fixed at birth.", "assumption", undefined, "«widely held assumption» = anggapan yang dipegang banyak orang. Jangan tertukar dengan «consumption» atau «assume»."),
  lfib(3, "Archaeologists believe the settlement was abandoned after a series of severe floods.", "Archaeologists believe the settlement was ___ after a series of severe floods.", "abandoned", undefined, "Kalimat pasif «was abandoned» (ditinggalkan) butuh bentuk -ed. «abandon» tanpa -ed salah secara tata bahasa."),
];

const correctSummaryMore = [
  hcs(1, "Our town's community garden opened on an empty piece of land a few years ago. Local families now grow vegetables there, and the school uses it to teach children about nature. Because so many people want a plot, the council is looking for a second site nearby.", [
    "The community garden is popular with families and the school, so a second site is being sought.",
    "The community garden is closing because few people use it.",
    "The school has replaced the garden with a playground.",
    "Families must pay high fees to use the garden.",
  ], "Kebun dipakai keluarga dan sekolah, dan karena peminatnya banyak, dewan kota mencari lahan kedua. Ringkasan bahwa kebun ditutup karena sepi justru kebalikannya."),
  hcs(1, "Drinking enough water is important, especially in hot weather. Even mild dehydration can cause headaches and make it harder to concentrate. Doctors suggest carrying a bottle of water and drinking small amounts regularly throughout the day.", [
    "Not drinking enough water can affect the body and the mind, so people should drink regularly.",
    "People should drink large amounts of water only once a day.",
    "Mild dehydration has no noticeable effects.",
    "Hot weather makes headaches impossible to prevent.",
  ], "Rekaman menyebut kurang minum menyebabkan sakit kepala dan sulit konsentrasi, dan dokter menyarankan minum sedikit-sedikit sepanjang hari. «once a day» bertentangan dengan saran itu."),
  hcs(1, "Many students think they need a quiet room to study well. But one study found that the most important thing is a regular routine. Students who studied at the same time each day remembered more, whether they worked at home, in a café or in the library.", [
    "A regular study routine matters more than the place where students study.",
    "Students can only study well in a quiet library.",
    "Studying in cafés helps students remember more than studying at home.",
    "Students should study at a different time each day.",
  ], "Inti rekaman: jadwal belajar yang teratur paling penting, di mana pun tempatnya. Kafe hanya disebut sebagai salah satu tempat, bukan tempat yang lebih baik."),
  hcs(1, "Sharks have existed for more than four hundred million years, which means they were swimming in the oceans long before dinosaurs appeared. Today, however, many shark species are in danger because of overfishing. Some countries have created protected areas where fishing is banned to help shark numbers recover.", [
    "Sharks are an ancient group of animals now threatened by overfishing, and some areas protect them.",
    "Sharks appeared after the dinosaurs disappeared.",
    "Shark numbers are growing quickly everywhere.",
    "All countries have banned shark fishing.",
  ], "Ringkasan yang benar memuat tiga poin: hiu sangat tua, terancam penangkapan berlebihan, dan dilindungi di sebagian wilayah. Larangan hanya di «some countries», bukan semua negara."),
  hcs(2, "Supermarkets often place everyday items such as milk and bread at the back of the store. This forces shoppers to walk past many other products, increasing the chance that they will buy something they had not planned to. Sweets and snacks, meanwhile, are frequently placed near the checkout, where customers waiting in line may pick them up on impulse.", [
    "Supermarket layouts are designed to encourage shoppers to make unplanned purchases.",
    "Supermarkets put milk at the front so that shoppers can find it quickly.",
    "Shoppers rarely buy anything they had not planned to buy.",
    "Sweets are placed near the checkout because they are cheap.",
  ], "Kedua contoh (susu di belakang, permen di dekat kasir) sama-sama bertujuan memancing pembelian tak terencana. Alasan permen murah tidak disebut; alasannya pembelian spontan saat antre."),
  hcs(3, "Economists distinguish between two types of unemployment that are often confused. Cyclical unemployment rises when the economy slows and falls again when it recovers. Structural unemployment, by contrast, occurs when workers' skills no longer match the jobs available, perhaps because of new technology. Because it does not disappear when the economy improves, structural unemployment usually requires retraining programmes rather than short-term stimulus.", [
    "Unlike cyclical unemployment, structural unemployment comes from a mismatch of skills and calls for retraining rather than short-term measures.",
    "Both types of unemployment disappear automatically when the economy recovers.",
    "Structural unemployment is caused mainly by economic slowdowns and is best solved by short-term stimulus.",
    "Economists consider cyclical and structural unemployment to be exactly the same.",
  ], "Pengangguran struktural muncul dari ketidakcocokan keterampilan dan butuh pelatihan ulang. Ringkasan yang mengaitkannya dengan perlambatan ekonomi dan stimulus jangka pendek justru menggambarkan pengangguran siklis."),
  hcs(3, "For decades, the standard advice to families with a history of peanut allergy was to keep peanuts away from babies. However, a large clinical trial found that introducing peanut-containing foods early, under medical guidance, actually reduced the risk of developing the allergy. As a result, guidelines in several countries have been revised, though parents are still advised to consult a doctor first, especially if their child already has severe eczema.", [
    "Research showed that early, supervised introduction of peanuts can lower allergy risk, leading to new guidelines that still recommend medical advice.",
    "Doctors now advise parents to give all babies large amounts of peanuts without consulting anyone.",
    "A clinical trial confirmed that avoiding peanuts in infancy is the best way to prevent allergy.",
    "Guidelines have not changed because the trial results were unclear.",
  ], "Uji klinis menunjukkan pengenalan kacang sejak dini dengan pengawasan menurunkan risiko, pedoman diubah, tetapi tetap disarankan konsultasi dokter. Menghindari kacang adalah saran lama yang justru dibantah."),
  hcs(3, "Ancient Roman concrete has survived for two thousand years, while many modern concrete structures begin to crack within decades. Researchers have found that small lumps of lime in the Roman mixture, once thought to be a sign of poor mixing, may in fact allow the material to repair itself. When cracks form and water enters, the lime dissolves and then hardens again, sealing the gaps. Engineers hope to apply this principle to make modern concrete more durable.", [
    "Lime lumps in Roman concrete, once seen as a flaw, may let it seal its own cracks, an idea engineers hope to use today.",
    "Roman concrete lasted because Roman builders mixed it more carefully than modern builders.",
    "Modern concrete is more durable than Roman concrete because it contains no lime.",
    "Water causes Roman concrete to crack and dissolve over time.",
  ], "Gumpalan kapur yang dulu dikira tanda adukan buruk ternyata bisa menambal retakan sendiri. Ringkasan tentang adukan yang lebih teliti keliru, karena gumpalan itu justru dulu dianggap tanda adukan yang kurang rata."),
  hcs(3, "Urban planners once believed that building more roads would ease traffic congestion. Experience has shown, however, that new roads often fill up within a few years, a phenomenon known as induced demand. When driving becomes faster and easier, people make more trips by car, choose to live further from work, or switch from public transport. Many planners now argue that congestion is better managed by improving alternatives to driving.", [
    "Extra roads tend to attract more traffic, so many planners now favour better alternatives to driving.",
    "Building more roads permanently solves congestion because traffic is spread more widely.",
    "Induced demand means people make fewer trips when roads become faster.",
    "Planners argue that public transport increases the need for new roads.",
  ], "Jalan baru cepat penuh lagi karena menarik lebih banyak perjalanan (induced demand), sehingga perencana kini memilih memperbaiki alternatif selain mobil. «fewer trips» kebalikan dari isi rekaman."),
];

const listeningMcsMore = [
  lmcs(1, "Good morning, everyone. Today's chemistry lab has been moved from room twelve to room twenty because the ventilation in room twelve is being repaired. The start time stays the same.", "Why has the lab been moved?", ["The ventilation in room twelve is being repaired.", "Room twenty is larger.", "The start time has changed.", "The teacher is away."], "Alasannya ventilasi ruang dua belas sedang diperbaiki. Jam mulai disebut tetap sama, jadi bukan karena jadwal berubah."),
  lmcs(1, "Sunflowers get their name because their flower heads seem to follow the sun. In fact, only young plants turn to face the sun during the day. Once the flowers are fully grown, most of them face east and stop moving.", "What does the speaker say about fully grown sunflowers?", ["Most of them face east.", "They follow the sun all day.", "They face west in the evening.", "They turn towards water."], "Bunga matahari dewasa kebanyakan menghadap ke timur dan berhenti bergerak. Yang mengikuti matahari hanya tanaman muda."),
  lmcs(1, "If you're planning to borrow a laptop from the IT office, please book at least two days in advance. Laptops can be kept for up to one week, and you'll need to show your student card when you collect it.", "How long can students keep a laptop?", ["Up to one week", "Two days", "One month", "Until the end of term"], "Laptop boleh dipinjam paling lama satu minggu. «Two days» adalah batas waktu memesan, bukan lama peminjaman."),
  lmcs(2, "People often think that the colours of a sunset depend on pollution, but the main reason is the angle of the sun. When the sun is low, its light passes through much more of the atmosphere. Blue light is scattered away, so mostly red and orange light reaches our eyes.", "According to the speaker, what mainly causes the colours of a sunset?", ["The low angle of the sun", "Air pollution", "Clouds reflecting the sea", "Blue light reaching our eyes"], "Penyebab utamanya sudut matahari yang rendah sehingga cahaya menembus lebih banyak atmosfer. Polusi disebut sebagai anggapan umum yang keliru, dan cahaya biru justru dihamburkan."),
  lmcs(2, "When you write your literature review, don't simply summarise one source after another. Group the studies by theme, and show where researchers agree and where they disagree. That's what turns a list of sources into an argument.", "What is the speaker's main advice?", ["Organise sources by theme and compare their findings.", "Summarise each source separately.", "Use as many sources as possible.", "Only include studies that agree with each other."], "Pembicara menyarankan mengelompokkan studi per tema dan menunjukkan persamaan serta perbedaannya. Meringkas sumber satu per satu justru yang dilarang."),
  lmcs(3, "I've been asked whether our new reading app actually improves comprehension. The honest answer is that we don't know yet. Students who used it did read more books, but they also chose to sign up, so they may simply have been keener readers to begin with. We'll need a controlled trial before drawing any conclusions.", "Why is the speaker cautious about the app's results?", ["The students who used it may already have been enthusiastic readers.", "Students read fewer books with the app.", "The app has already been tested in a controlled trial.", "The app is too expensive for schools."], "Pengguna aplikasi mendaftar sendiri, jadi mungkin memang sudah gemar membaca sejak awal. Uji terkontrol baru akan dilakukan, belum pernah."),
  lmcs(3, "The professor began by acknowledging that rent controls can protect tenants from sudden price increases. She went on, however, to point out that if rents are held too low for too long, landlords may stop maintaining their properties or withdraw them from the market altogether, which ultimately reduces the supply of housing.", "What concern does the professor raise about rent controls?", ["They may reduce the supply of housing over time.", "They allow rents to rise suddenly.", "They encourage landlords to build more homes.", "They make tenants less likely to move."], "Kekhawatirannya: pemilik berhenti merawat atau menarik rumahnya dari pasar sehingga pasokan perumahan berkurang. Kenaikan sewa mendadak justru dicegah oleh kontrol sewa."),
  lmcs(3, "Many people picture Antarctica as a frozen desert where nothing lives. Yet its surrounding waters are among the most productive on the planet. Tiny shrimp-like animals called krill feed on algae that grow under the sea ice, and they in turn support whales, seals and penguins. If the sea ice shrinks, the whole food web could be affected.", "Why is sea ice important to Antarctic wildlife?", ["Algae that krill eat grow beneath it.", "It provides drinking water for whales.", "It keeps the water warm for whales.", "It prevents seals from hunting krill."], "Alga yang dimakan krill tumbuh di bawah es laut, dan krill menopang paus, anjing laut, serta penguin. Rekaman tidak menyebut es sebagai sumber air minum atau penghangat."),
  lmcs(3, "What fascinates me about the history of the potato in Europe is how long it took to be accepted. When it first arrived from South America, many people regarded it with suspicion, partly because it grew underground and partly because it belonged to a plant family that includes poisonous species. It was only when governments and scientists actively promoted it, particularly during food shortages, that it became a staple.", "According to the speaker, why were Europeans suspicious of the potato at first?", ["It grew underground and was related to poisonous plants.", "It was too expensive to import.", "It could only grow in South America.", "Governments had banned it."], "Dua alasan disebut: tumbuh di dalam tanah dan sekerabat dengan tanaman beracun. Pemerintah justru mempromosikannya, bukan melarangnya."),
];

const missingWordMore = [
  smw(1, "The weather forecast says it will rain heavily all afternoon, so if you are going out, don't forget to take your", ["umbrella.", "sunglasses.", "swimsuit.", "homework."], "Hujan deras menuntut payung. Kacamata hitam cocok untuk cuaca cerah, bukan hujan."),
  smw(1, "Our first lesson begins at nine. Please arrive ten minutes early, so that we can start", ["on time.", "at night.", "next year.", "very late."], "Datang sepuluh menit lebih awal supaya kelas bisa dimulai «on time» (tepat waktu). «very late» bertentangan dengan tujuan datang lebih awal."),
  smw(1, "Most plants need three things to grow well. They need water, they need nutrients from the soil, and they need plenty of", ["sunlight.", "darkness.", "noise.", "plastic."], "Kebutuhan ketiga tanaman adalah cahaya matahari untuk fotosintesis. Kegelapan justru menghambat pertumbuhan."),
  smw(2, "The first experiment produced unexpected results, so before publishing anything, the team decided to repeat it in order to confirm their", ["findings.", "holidays.", "salaries.", "mistakes."], "Eksperimen diulang untuk memastikan hasil penelitian, yaitu «findings». Orang tidak berusaha «confirm their mistakes»."),
  smw(3, "Rising prices reduce the value of savings. If prices rise by five percent in a year while your savings earn only two percent interest, then in real terms your money is actually", ["losing value.", "growing quickly.", "completely safe.", "earning seven percent."], "Harga naik 5% sementara bunga hanya 2%, jadi daya beli uang turun sekitar 3%. «earning seven percent» keliru menjumlahkan kedua angka."),
  smw(3, "Critics of the proposal argue that it addresses the symptoms of the problem without tackling its underlying causes. In their view, the plan is little more than a temporary", ["fix.", "cause.", "origin.", "foundation."], "Rencana yang hanya mengatasi gejala adalah «a temporary fix» (tambalan sementara). «cause» tidak cocok karena rencana itu tidak menimbulkan masalah."),
  smw(3, "Early maps of the world were often wildly inaccurate, not because mapmakers were careless, but because they had to rely on travellers' reports that were incomplete and sometimes deliberately", ["exaggerated.", "measured.", "accurate.", "photographed."], "Laporan yang membuat peta tidak akurat adalah laporan yang sengaja dilebih-lebihkan. «deliberately accurate» bertentangan dengan «wildly inaccurate»."),
];

const incorrectWordsMore = [
  hiw(1,
    "The café on the ground floor sells hot drinks and sandwiches until three in the afternoon.",
    "The café on the first floor sells hot drinks and salads until three in the afternoon.",
    ["café", "first", "drinks", "salads", "three", "afternoon"],
    ["first", "salads"],
    "Rekaman menyebut «ground floor» dan «sandwiches», bukan «first» dan «salads». Kata lain sama persis dengan rekaman.",
  ),
  hiw(1,
    "Please leave your bags in the lockers before entering the reading room.",
    "Please leave your coats in the lockers before entering the computer room.",
    ["leave", "coats", "lockers", "before", "computer", "room"],
    ["coats", "computer"],
    "Rekaman menyebut «bags» dan «reading room». «room» sendiri benar, yang berbeda kata sebelumnya.",
  ),
  hiw(1,
    "Our biology class will visit the zoo on Wednesday to observe animal behaviour.",
    "Our biology class will visit the farm on Tuesday to observe animal behaviour.",
    ["biology", "visit", "farm", "Tuesday", "observe", "behaviour"],
    ["farm", "Tuesday"],
    "Rekaman menyebut «zoo» dan «Wednesday». Nama hari mudah tertukar, jadi dengarkan dengan teliti.",
  ),
  hiw(2,
    "The survey showed that most young people get their news from social media rather than newspapers.",
    "The survey showed that many young people get their news from social media rather than television.",
    ["survey", "many", "young", "news", "media", "television"],
    ["many", "television"],
    "Rekaman menyebut «most» (sebagian besar) dan «newspapers». «many» mirip makna tetapi bukan kata yang diucapkan.",
  ),
  hiw(2,
    "Engineers are testing a lighter material that could make aircraft more fuel efficient.",
    "Engineers are testing a stronger material that could make aircraft more cost efficient.",
    ["Engineers", "testing", "stronger", "material", "aircraft", "cost"],
    ["stronger", "cost"],
    "Rekaman menyebut «lighter» dan «fuel efficient». «cost» masuk akal secara makna, tetapi tidak diucapkan.",
  ),
  hiw(3,
    "The committee concluded that the proposal was financially viable but environmentally questionable.",
    "The committee concluded that the proposal was economically viable but environmentally acceptable.",
    ["committee", "concluded", "economically", "viable", "environmentally", "acceptable"],
    ["economically", "acceptable"],
    "Rekaman menyebut «financially» dan «questionable». «economically» hampir sinonim, dan «acceptable» malah membalik makna, jadi keduanya harus dipilih.",
  ),
  hiw(3,
    "Historians question the extent to which the reforms improved living conditions in rural areas.",
    "Historians debate the extent to which the reforms improved working conditions in rural areas.",
    ["Historians", "debate", "extent", "reforms", "working", "rural"],
    ["debate", "working"],
    "Rekaman menyebut «question» dan «living conditions». «debate» bermakna mirip, tetapi kata yang diucapkan berbeda.",
  ),
  hiw(3,
    "Preliminary results indicate that the treatment significantly reduces symptoms in most patients.",
    "Preliminary results suggest that the treatment slightly reduces symptoms in most patients.",
    ["Preliminary", "results", "suggest", "treatment", "slightly", "patients"],
    ["suggest", "slightly"],
    "Rekaman menyebut «indicate» dan «significantly». «slightly» membalik kekuatan klaim, sedangkan «suggest» hanya sinonim yang tidak diucapkan.",
  ),
];

const grammarBasics = [
  gv("Grammar", 1, "The results of the survey ___ published next week.", ["will be", "will", "are be", "will being"], "Pasif masa depan: «will be» + bentuk ketiga (published). «will published» tanpa «be» salah karena hasil survei dikenai tindakan."),
  gv("Grammar", 1, "She has lived in Jakarta ___ 2015.", ["since", "for", "from", "during"], "Dengan present perfect, titik awal waktu memakai «since». «for» dipakai untuk lama waktu, mis. «for ten years»."),
  gv("Grammar", 1, "Each student must bring ___ own laptop to the workshop.", ["their", "there", "they're", "them"], "Kata ganti kepemilikan «their» lazim dipakai untuk «each student» tanpa menyebut gender («his or her» juga benar tetapi tidak ada di pilihan). «there» dan «they're» hanya mirip bunyinya."),
  gv("Grammar", 1, "This is the most ___ book I have read this year.", ["interesting", "interested", "interest", "interestingly"], "Benda yang menimbulkan rasa tertarik memakai -ing: «interesting book». «interested» dipakai untuk orang yang merasa tertarik."),
  gv("Grammar", 1, "I am looking forward to ___ you at the conference.", ["seeing", "see", "saw", "be seeing"], "Dalam «look forward to», kata «to» adalah preposisi, jadi diikuti bentuk -ing: «seeing», bukan «see»."),
  gv("Grammar", 2, "A large number of students ___ chosen to study abroad.", ["have", "has", "is", "was"], "«A number of» + kata benda jamak dianggap jamak, jadi «have». Berbeda dengan «The number of», yang memakai kata kerja tunggal."),
  gv("Grammar", 2, "___ the high cost of tuition, the number of applications continued to rise.", ["Despite", "Although", "Because", "However"], "«Despite» diikuti frasa benda (the high cost). «Although» dan «Because» harus diikuti klausa lengkap dengan kata kerja."),
  gv("Grammar", 2, "By the time the ambulance arrived, the patient ___ consciousness.", ["had regained", "has regained", "regains", "was regained"], "Kejadian yang selesai sebelum kejadian lampau lain («arrived») memakai past perfect «had regained». «has regained» tidak cocok dengan cerita lampau."),
  gv("Grammar", 2, "The article, ___ was written by two economists, has been widely cited.", ["which", "that", "who", "what"], "Klausa relatif di antara koma (non-defining) memakai «which» untuk benda; «that» tidak dipakai di klausa jenis ini, dan «who» untuk orang."),
  gv("Grammar", 3, "Not only ___ the experiment fail, but it also damaged the equipment.", ["did", "does", "has", "was"], "Setelah «Not only» di awal kalimat terjadi inversi dengan kata bantu. Kalimatnya lampau («damaged»), jadi «did». «does» tidak sesuai waktunya."),
  gv("Grammar", 3, "Scarcely ___ the meeting begun when the fire alarm went off.", ["had", "has", "did", "was"], "Pola «Scarcely had + subjek + V3 … when» untuk dua kejadian lampau yang beruntun. «did» tidak bisa dipakai dengan bentuk ketiga «begun»."),
  gv("Grammar", 3, "The proposal, together with the supporting documents, ___ to be submitted by Friday.", ["needs", "need", "are needing", "have needed"], "Frasa «together with …» tidak mengubah subjek; subjeknya tetap tunggal «The proposal», jadi «needs». «need» terpancing oleh «documents»."),
  gv("Grammar", 3, "Were the government ___ taxes, consumer spending would likely fall.", ["to raise", "raising", "raised", "raise"], "Pengandaian formal dengan inversi: «Were + subjek + to + V1» = «If the government were to raise». «raised» tidak cocok setelah «Were the government»."),
  gv("Grammar", 3, "It is high time the university ___ its admissions policy.", ["reviewed", "reviews", "review", "has reviewed"], "Setelah «It is high time» + subjek dipakai bentuk lampau (reviewed) walaupun maknanya sekarang. «reviews» terasa benar tetapi tidak sesuai pola ini."),
];

const vocabularyBasics = [
  gv("Vocabulary", 1, "The library will extend its opening hours during the exam period. The word «extend» is closest in meaning to:", ["make longer", "reduce", "close", "announce"], "«extend» = memperpanjang. «reduce» justru kebalikannya (mengurangi)."),
  gv("Vocabulary", 1, "Which word means «to make something better»?", ["improve", "approve", "prove", "remove"], "«improve» = memperbaiki atau meningkatkan. «approve» (menyetujui) hanya mirip bentuknya."),
  gv("Vocabulary", 1, "The word «essential» means:", ["absolutely necessary", "slightly useful", "very expensive", "easy to find"], "«essential» = sangat penting atau wajib ada. «slightly useful» terlalu lemah maknanya."),
  gv("Vocabulary", 1, "The professor asked us to summarise the article. What does «summarise» mean?", ["give the main points briefly", "copy every word", "translate it into another language", "criticise it strongly"], "«summarise» = meringkas, menyampaikan pokok-pokoknya secara singkat. Menyalin semua kata justru kebalikan dari meringkas."),
  gv("Vocabulary", 1, "Regular exercise can ___ the risk of heart disease.", ["reduce", "fall", "decline", "sink"], "«reduce the risk» = mengurangi risiko; «reduce» bisa diikuti objek. «fall» tidak bisa diikuti objek, dan «decline» + objek berarti menolak."),
  gv("Vocabulary", 2, "The findings were consistent with earlier research. «Consistent with» means:", ["in agreement with", "opposed to", "unrelated to", "more recent than"], "«consistent with» = sejalan atau cocok dengan. «opposed to» berarti bertentangan, kebalikannya."),
  gv("Vocabulary", 2, "The government plans to ___ a new tax on sugary drinks.", ["impose", "oppose", "expose", "compose"], "Kolokasinya «impose a tax» = mengenakan pajak. «oppose» berarti menentang, tidak cocok untuk pemerintah yang membuat pajak."),
  gv("Vocabulary", 2, "The word «obsolete» means:", ["no longer used because something newer exists", "extremely valuable", "recently invented", "difficult to repair"], "«obsolete» = usang, tidak dipakai lagi karena sudah ada yang lebih baru. «recently invented» justru kebalikannya."),
  gv("Vocabulary", 2, "Which word is the opposite of «scarce»?", ["plentiful", "rare", "limited", "insufficient"], "«scarce» = langka, jadi lawannya «plentiful» (melimpah). «rare», «limited», dan «insufficient» justru bermakna mirip dengan «scarce»."),
  gv("Vocabulary", 3, "The minister's statement was deliberately ambiguous. This means it was:", ["open to more than one interpretation", "extremely aggressive", "completely clear", "factually incorrect"], "«ambiguous» = bermakna ganda. «factually incorrect» keliru karena pernyataan ambigu belum tentu salah fakta."),
  gv("Vocabulary", 3, "The new evidence undermines the theory. «Undermines» is closest in meaning to:", ["weakens", "supports", "explains", "proves"], "«undermine» = melemahkan. «supports» justru kebalikannya."),
  gv("Vocabulary", 3, "The committee's decision was unanimous. This means:", ["everyone agreed", "most people disagreed", "it was made quickly", "it was kept secret"], "«unanimous» = bulat, semua anggota setuju. Kesepakatan mayoritas saja belum disebut «unanimous»."),
  gv("Vocabulary", 3, "Researchers must ___ for other factors that might explain the results.", ["account", "explain", "consider", "calculate"], "Hanya «account» yang berpasangan dengan «for»: «account for» = memperhitungkan. «consider» dan «explain» langsung diikuti objek tanpa «for»."),
  gv("Vocabulary", 3, "The author makes a tentative suggestion. «Tentative» means:", ["not certain or fixed", "strongly confident", "widely accepted", "completely new"], "«tentative» = sementara atau belum pasti. «strongly confident» kebalikannya."),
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
    ...rwFibMore,
    ...readingMcmMore,
    ...reorderMore,
    ...readingFibMore,
    ...readingMcsMore,
    ...listeningMcmMore,
    ...listeningFibMore,
    ...correctSummaryMore,
    ...listeningMcsMore,
    ...missingWordMore,
    ...incorrectWordsMore,
    ...grammarBasics,
    ...vocabularyBasics,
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
