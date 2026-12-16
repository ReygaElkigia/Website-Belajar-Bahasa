import type { Exam } from "./types";
import { gap, mc } from "./build";
import { C1_ESSAY_CHECK, C1_KWT, C1_TASKS as C1 } from "./bank/c1-advanced";
import { C2_ESSAY_CHECK, C2_KWT, C2_TASKS as C2 } from "./bank/c2-proficiency";

/**
 * Cambridge C1 Advanced dan C2 Proficiency. Format, waktu, jumlah soal, dan
 * skala nilai dari cambridgeenglish.org (lihat `sources`). Soal latihan ditulis
 * sendiri meniru jenis tugas aslinya, bukan salinan soal contoh resmi.
 */

const ORG = "Cambridge University Press & Assessment";

// ================= C1 ADVANCED =================

const repair = `Fixing things, and why we stopped

My grandfather could mend almost anything. Toasters, bicycles, the occasional radio: all passed through his garden shed at some point and emerged, if not quite as good as new, then at least serviceable for another few years. I used to assume that this was simply a matter of temperament, that he belonged to a generation that hated waste. I now think the explanation is rather less romantic.

The objects of his day were, quite literally, designed to be opened. Screws rather than glue held them together; spare parts were sold in ordinary hardware shops; manuals often included circuit diagrams. Repair was not an act of heroic thrift but the obvious thing to do. Today, by contrast, many devices are sealed in ways that make opening them without damage all but impossible, and some manufacturers have restricted access to parts and tools to their own approved technicians.

That picture is beginning to change. Legislation in several regions now obliges manufacturers to make spare parts available for a number of years, and volunteer-run 'repair cafés', where people bring broken items to be fixed by skilled amateurs, have sprung up in towns across Europe. I have spent several Saturday mornings at one near my home, and what struck me most was not the technical skill on display, impressive though it was, but the conversations. People arrived apologetic, almost embarrassed to be bringing a lamp that had cost a few pounds, and left having learnt how it worked.

It would be naive to imagine that a few enthusiasts with soldering irons will reverse decades of throwaway habits. But the repair café offers something that legislation cannot: a reminder that the things we own need not be mysterious to us.`;

const attention = `Four reviewers on The Attention Economy by Harriet Cole

A
Harriet Cole's The Attention Economy covers ground that will be familiar to anyone who has followed the debate about technology and distraction, and much of its argument has been made before. What sets it apart is the elegance of the prose: Cole writes with a lightness of touch that makes even the statistics enjoyable. Her closing chapters, which offer a programme for reclaiming concentration, are less successful; the advice is sensible enough, but it places the burden squarely on individuals while letting the technology companies off the hook.

B
There is little in The Attention Economy that is genuinely new; Cole draws heavily on research that has been summarised many times elsewhere. Yet the book is worth reading for its final section, in which she sets out practical, carefully argued measures that governments as well as individuals could adopt. Unfortunately, the writing is uneven, lurching between academic density and a chatty tone that occasionally grates.

C
Cole's central argument, that distraction is not a personal failing but a business model, has rarely been pursued with such rigour, and the book reframes the debate in ways I found genuinely original. The style is crisp and readable, if occasionally a little breezy for so serious a subject. The practical recommendations in the final chapters, aimed at policymakers as much as at readers, are the book's strongest feature.

D
Readers who have followed the debate about technology and distraction will find few surprises here; the argument largely restates what others have said. Cole is an engaging writer, however, with a gift for the telling anecdote. Where the book disappoints is in its conclusion: having diagnosed a problem created by powerful corporations, she prescribes a cure that consists almost entirely of individual self-discipline.`;
const attentionOpts = ["A", "B", "C", "D"];

const swimming = `I had spent forty years pretending I could swim. At the beach I would wade in up to my waist and splash about convincingly; at hotel pools I developed a talent for sitting on the edge looking contemplative.

[1]

The instructor, a softly spoken woman called Jo, had clearly met many people like me. She did not ask me to swim on the first morning. She asked me to put my face in the water and breathe out, and then to do it again, and again, until the panic began to subside.

[2]

By the end of the course I could manage two lengths of slow, inelegant breaststroke. It is not much of an achievement by most standards, but when I reached the end of the second length, I found, rather to my surprise, that I was close to tears.`;
const swimmingOpts = [
  "A. It sounds trivial, but it turned out to be the key. My fear had never really been of drowning; it was of the moment my face went under and I could no longer breathe. Once that moment became familiar, the rest followed, slowly.",
  "B. Jo was unimpressed by my excuses, and within ten minutes she had me attempting front crawl in the deep end.",
  "C. It was my daughter who finally called my bluff. She had started lessons at school and wanted, quite reasonably, to race me. So, one wet January morning, I found myself standing in the shallow end of the local pool with five other adults, all of us trying not to look at each other.",
];

const retrain = `Changing direction: four people who retrained in mid-career

A  Claire, former solicitor, now a gardener
I'd been a solicitor for eighteen years when I enrolled on a horticulture course. The practical work came surprisingly easily; what I found hard was being a beginner again, surrounded by people half my age who seemed to know far more than I did. I've had to learn to ask questions without feeling foolish.

B  Ravi, former IT manager, now a nurse
Retraining as a nurse meant three years on a student's income, and we had to sell the house to make it work. My family were remarkably supportive, though I know my teenagers resented the move at the time. Financially, we're still not where we were, but I wouldn't swap my job for anything.

C  Ingrid, former advertising executive, now a furniture restorer
People assume I was unhappy in advertising, but I enjoyed it. I simply reached a point where I wanted to make something you could hold in your hands. The irony is that I now spend half my time marketing the business, using exactly the skills I thought I'd left behind.

D  Joseph, former sales manager, now a teacher
I'd always wanted to teach, but I talked myself out of it for twenty years, convinced I was too old. A colleague who'd retrained at fifty-five finally shamed me into applying. My only regret is that I didn't do it sooner.`;
const retrainOpts = ["A (Claire)", "B (Ravi)", "C (Ingrid)", "D (Joseph)"];

const festival =
  "Man: How was the festival? You were volunteering, weren't you? Woman: I was, on the information tent. I'd signed up thinking I'd get to see loads of bands for free, which was naive of me. My shifts always seemed to clash with the acts I wanted to see. Man: That's a shame. Woman: Oddly enough, I didn't mind as much as I'd expected. Most of the questions were about lost phones and where the toilets were, but every so often someone would turn up in a real state, a parent who'd lost a child, for instance, and being able to sort it out was incredibly satisfying. Man: Would you do it again? Woman: Definitely, though next time I'll ask for evening shifts.";

const foxes =
  "I've been studying urban foxes for nearly a decade, and the first thing I usually have to do is correct a misconception. Most people assume that foxes moved into cities because they were driven out of the countryside. In fact, foxes have been living in some British cities since at least the 1930s, when suburbs were expanding rapidly and large gardens offered plenty of shelter. Contrary to popular belief, rubbish makes up a fairly small part of their diet. When we analysed what they were eating, the biggest single category was food deliberately left out for them by residents, followed by worms, insects and fruit. One of the most surprising findings from our tracking work is how small their territories are. A fox in the countryside might range over several square kilometres, whereas a city fox can live its whole life within a few streets. The biggest threat they face isn't people or dogs; it's traffic, which accounts for the majority of deaths among young foxes.";

const sleep =
  "Interviewer: Today I'm joined by Dr Aisha Rahman, whose new book on sleep has become an unexpected bestseller. Aisha, why do you think it has struck such a chord? Aisha: I suspect it's because people are exhausted by advice. Every week there's a new study telling them to sleep more, or less, or at different times, and the overall effect is to make them anxious, which of course is the worst thing for sleep. The book tries to cut through all that. Interviewer: You're quite critical of sleep-tracking apps. Aisha: I'm not against them as such. They can be useful for spotting patterns. My concern is that people start to trust the app more than their own experience. I've had patients who felt perfectly rested but were convinced they'd slept badly because their watch told them so. Interviewer: So what's your main advice? Aisha: Consistency, above all. Going to bed and getting up at roughly the same time matters far more than chasing a magic number of hours.";

const courses =
  "Speaker 1: I'd been passed over for promotion twice, and my manager hinted that a lack of data skills was the reason, so I signed up for a course in data analysis. The content was excellent, but with no one to discuss it with, I found it really hard to keep going. " +
  "Speaker 2: I'd always been curious about astronomy, and a long, quiet winter finally gave me the time to do something about it. I enrolled on a free university course, purely for my own enjoyment. What I loved was the forum: people from thirty countries swapping photos of the night sky. " +
  "Speaker 3: My daughter was struggling with her maths homework, and I couldn't help because I'd forgotten everything. So I took a course to brush up. Frankly, it moved far too fast for a beginner, and I gave up halfway through. " +
  "Speaker 4: We were relocating to Portugal, so I did an intensive language course online before we left. It wasn't cheap, but the one-to-one sessions with a tutor were worth every penny. I arrived able to hold a basic conversation. " +
  "Speaker 5: My doctor suggested I find something to take my mind off work, and a friend recommended a creative writing course. I was sceptical, but the weekly deadlines gave my week a structure I hadn't realised I needed.";
const coursesWhy = [
  "A. to help a family member",
  "B. to gain a formal qualification",
  "C. to improve their career prospects",
  "D. to reduce stress",
  "E. to change career",
  "F. to pursue a personal interest",
  "G. to meet new people",
  "H. to prepare for a move",
];
const coursesView = [
  "A. It gave them a useful routine.",
  "B. The content was out of date.",
  "C. Individual attention justified the cost.",
  "D. It was hard to stay motivated alone.",
  "E. The assessments were unfair.",
  "F. They enjoyed contact with other learners.",
  "G. It was better than a face-to-face course.",
  "H. The pace was too demanding.",
];

export const c1Advanced: Exam = {
  id: "c1-advanced",
  lang: "inggris",
  name: "Cambridge C1 Advanced",
  fullName: "C1 Advanced (dulu Certificate in Advanced English, CAE)",
  org: ORG,
  level: "CEFR C1 (Cambridge English Scale 180 sampai 199; hasil dilaporkan dari 160 sampai 210)",
  about:
    "Sertifikat bahasa Inggris tingkat lanjut yang berlaku seumur hidup. Banyak dipakai untuk kuliah S1 dan S2 di universitas berbahasa Inggris, pekerjaan profesional, dan sebagian keperluan visa. Ujian berbasis komputer dan kertas memakai format yang sama; Speaking bisa tatap muka atau dengan penguji daring.",
  format: [
    { name: "Reading and Use of English", time: "1 jam 30 menit", items: "56 soal, 8 bagian", tasks: "Part 1 rumpang pilihan ganda (8), Part 2 rumpang terbuka (8), Part 3 pembentukan kata (8), Part 4 transformasi kalimat (6), Part 5 bacaan pilihan ganda (6), Part 6 menjodohkan lintas empat teks (4), Part 7 paragraf yang hilang (6), Part 8 menjodohkan (10)" },
    { name: "Writing", time: "1 jam 30 menit", items: "2 tugas", tasks: "Part 1 esai wajib yang membahas dua dari tiga poin; Part 2 pilih satu dari tiga: surat/email, proposal, laporan, atau ulasan. 220 sampai 260 kata per tugas" },
    { name: "Listening", time: "sekitar 40 menit", items: "30 soal, 4 bagian", tasks: "Part 1 tiga percakapan pendek (6), Part 2 melengkapi kalimat dari monolog (8), Part 3 wawancara atau diskusi (6), Part 4 lima monolog pendek dengan dua tugas menjodohkan (10); setiap rekaman diputar dua kali" },
    { name: "Speaking", time: "15 menit per pasangan", items: "4 bagian", tasks: "Wawancara (2 menit), long turn membandingkan dua dari tiga foto (1 menit, lalu menanggapi foto pasangan 30 detik), tugas kolaboratif (2 menit diskusi + 1 menit memutuskan), diskusi lanjutan (5 menit)" },
  ],
  scoring: [
    "Nilai akhir adalah rata-rata lima skor Cambridge English Scale: Reading, Use of English, Writing, Listening, dan Speaking. Jadi bobot masing-masing 20%.",
    "Grade A 200 sampai 210 (sertifikat menyatakan level C2), Grade B 193 sampai 199 dan Grade C 180 sampai 192 (C1), 160 sampai 179 mendapat sertifikat level B2. Skor 142 sampai 159 dilaporkan tanpa grade atau sertifikat.",
    "Reading and Use of English: Part 1–3 dan Part 8 bernilai 1 poin per soal, Part 4 sampai 2 poin per soal, Part 5–7 bernilai 2 poin per soal.",
    "Grade A memberi sertifikat C2, tetapi Cambridge menyarankan C2 Proficiency bila kamu ingin membuktikan kemampuan C2 secara utuh.",
  ],
  tips: [
    "Part 4 (key word transformation): 3 sampai 6 kata termasuk kata kunci, dan kontraksi dihitung dua kata. Ada nilai parsial, jadi jangan kosongkan.",
    "Part 6 (cross-text): buat tabel kecil berisi pendapat tiap penulis tentang setiap topik sebelum menjawab. Soal selalu menanyakan siapa yang sependapat atau berbeda.",
    "Writing Part 1: pilih DUA poin saja dan nyatakan tegas mana yang lebih penting. Opini di soal boleh dipakai, tetapi parafrasekan dengan kata-katamu sendiri.",
    "Listening: pembicara sering menyebut pengecoh dulu (I assumed…, People think…) sebelum jawaban sebenarnya.",
    "Speaking Part 2: jawab kedua pertanyaan di atas foto; membandingkan saja tanpa berspekulasi tidak cukup untuk C1.",
  ],
  official: { label: "cambridgeenglish.org", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/format/" },
  sources: [
    { label: "Cambridge English: C1 Advanced exam format", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/format/" },
    { label: "Cambridge English: Understanding the Statement of Results, C1 Advanced (PDF)", url: "https://www.cambridgeenglish.org/images/664448-c1-statement-of-results-factsheet.pdf" },
  ],
  parts: [
    {
      id: "use-of-english",
      section: "Reading and Use of English",
      title: "Use of English: Part 1 sampai 4",
      instructions: "Kerjakan setiap tugas. Untuk isian rumpang terbuka, tulis satu kata saja.",
      minutes: 15,
      questions: [
        gap({
          task: C1.P1,
          prompt: "Read the text and decide which answer (A, B, C or D) best fits each gap.",
          text: "In recent years, so-called digital detox retreats have [0] in popularity, offering stressed professionals the chance to [1] their devices for a weekend in the countryside. Critics, however, [2] that the benefits are short-lived, since participants tend to [3] straight back into old habits the moment they return home.",
          gaps: [
            ["soared", "flown", "raised", "lifted"],
            ["surrender", "resign", "concede", "succumb"],
            ["contend", "dispute", "object", "oppose"],
            ["lapse", "relax", "decline", "recede"],
          ],
          explain: "Soar in popularity = melonjak popularitasnya (raise dan lift butuh objek). Surrender = menyerahkan (perangkat). Contend that = berpendapat bahwa; dispute that justru membantah. Lapse back into old habits = kembali ke kebiasaan lama.",
          level: 2,
        }),
        { type: "type", task: C1.P2, level: 2, prompt: "Think of the word which best fits the gap. Use only ONE word.", display: "___ the risk of sounding ungrateful, I must point out that this isn't what I asked for.", answer: "at", explain: "At the risk of + -ing = meskipun berisiko (terdengar…)." },
        { type: "type", task: C1.P2, level: 2, prompt: "Think of the word which best fits the gap. Use only ONE word.", display: "She refused to comment, ___ was entirely understandable given the circumstances.", answer: "which", explain: "Which setelah koma merujuk ke seluruh klausa sebelumnya (penolakannya berkomentar)." },
        { type: "type", task: C1.P3, level: 2, prompt: "Use the word given in CAPITALS to form a word that fits the gap.", display: "The rapid ___ of the city's population has put enormous pressure on public services. (EXPAND)", answer: "expansion", explain: "Setelah The rapid dibutuhkan kata benda: expand menjadi expansion." },
        { type: "type", task: C1.P3, level: 2, prompt: "Use the word given in CAPITALS to form a word that fits the gap.", display: "His explanation was so ___ that nobody on the committee believed a word of it. (PLAUSIBLE)", answer: "implausible", explain: "Tidak ada yang percaya, jadi maknanya negatif: im- + plausible." },
        { type: "type", task: C1.P4, level: 2, prompt: `${C1_KWT}\n\n"Please don't mention this to anyone."\nKey word: RATHER`, display: "I'd ___ this to anyone.", answer: "rather you did not mention", accept: ["rather you didn't mention"], explain: "Would rather + subjek + past simple untuk keinginan tentang orang lain: I'd rather you didn't mention." },
        { type: "type", task: C1.P4, level: 2, prompt: `${C1_KWT}\n\nThe trip was postponed because of the bad weather.\nKey word: PUT`, display: "Because of the bad weather, ___ off.", answer: "the trip was put", accept: ["the trip had to be put", "the trip has been put", "the trip had been put"], explain: "Postpone = put off; subjeknya the trip, jadi pasif: the trip was put off." },
      ],
    },
    {
      id: "reading-5-6",
      section: "Reading and Use of English",
      title: "Reading Part 5 dan 6: Fixing things · The Attention Economy",
      instructions: "Baca artikel dan jawab Part 5, lalu baca empat ulasan dan jawab Part 6 (menjodohkan lintas teks).",
      minutes: 20,
      questions: [
        mc({ task: C1.P5, level: 2, passage: repair, prompt: "The writer now believes that his grandfather's habit of repairing things was mainly due to", opts: ["the way products were made at the time.", "his dislike of wasting money.", "the values of his generation.", "his professional training."], explain: "Benda zaman itu designed to be opened; reparasi adalah the obvious thing to do. Penjelasan soal generasi justru ditolak." }),
        mc({ task: C1.P5, level: 2, passage: repair, prompt: "What impressed the writer most at the repair café?", opts: ["the exchanges between volunteers and visitors", "the technical skill of the volunteers", "the value of the items being repaired", "the number of people who attended"], explain: "Not the technical skill on display… but the conversations." }),
        mc({ task: C1.P5, level: 3, passage: repair, prompt: "In the final paragraph, the writer suggests that repair cafés", opts: ["help people understand the objects they use.", "will soon change the habits of most consumers.", "are more effective than new laws.", "deserve greater financial support."], explain: "A reminder that the things we own need not be mysterious to us. Penulis menyebutnya menawarkan hal lain dari undang-undang, bukan lebih efektif." }),
        { type: "mc", task: C1.P6, level: 3, passage: attention, prompt: "Which reviewer has a different view from the others about the originality of Cole's argument?", options: attentionOpts, answer: 2, explain: "A, B, dan D menyebut argumennya tidak baru; C menyebutnya genuinely original." },
        { type: "mc", task: C1.P6, level: 3, passage: attention, prompt: "Which reviewer shares A's opinion of the solutions Cole proposes?", options: attentionOpts, answer: 3, explain: "A: solusinya membebani individu dan membebaskan perusahaan. D: solusinya hampir seluruhnya disiplin pribadi. B dan C justru memuji bagian solusi." },
      ],
    },
    {
      id: "reading-7-8",
      section: "Reading and Use of English",
      title: "Reading Part 7 dan 8: Learning to swim · Changing direction",
      instructions: "Part 7: pilih paragraf yang cocok untuk tiap celah (satu paragraf tidak dipakai). Part 8: jodohkan pertanyaan dengan orang yang tepat.",
      minutes: 15,
      questions: [
        { type: "mc", task: C1.P7, level: 2, passage: swimming, prompt: "Which paragraph (A–C) fits gap [1]? There is one extra paragraph which you do not need to use.", options: swimmingOpts, answer: 2, explain: "C menjelaskan bagaimana ia akhirnya ikut kursus, sebelum The instructor diperkenalkan." },
        { type: "mc", task: C1.P7, level: 2, passage: swimming, prompt: "Which paragraph (A–C) fits gap [2]? There is one extra paragraph which you do not need to use.", options: swimmingOpts, answer: 0, explain: "It sounds trivial merujuk pada latihan memasukkan wajah ke air. B bertentangan: Jo tidak menyuruhnya berenang di hari pertama." },
        { type: "mc", task: C1.P8, level: 2, passage: retrain, prompt: "Which person found that skills from their previous career are still useful?", options: retrainOpts, answer: 2, explain: "Ingrid kini memasarkan usahanya using exactly the skills I thought I'd left behind." },
        { type: "mc", task: C1.P8, level: 2, passage: retrain, prompt: "Which person mentions the effect of their decision on other members of their family?", options: retrainOpts, answer: 1, explain: "Ravi menjual rumah, dan anak-anak remajanya resented the move." },
      ],
    },
    {
      id: "writing",
      section: "Writing",
      title: "Writing Part 1 (esai) dan Part 2 (ulasan)",
      instructions: "Tulis kedua tugas, masing-masing 220 sampai 260 kata. Di ujian asli, Part 2 dipilih dari tiga soal.",
      minutes: 90,
      questions: [
        {
          type: "write",
          task: C1.W1,
          level: 2,
          prompt:
            "Your class has watched a documentary about how to reduce the amount of waste people produce. You have made the notes below.\n\nWhich measure would be most effective in reducing household waste?\n• higher charges for rubbish collection\n• better recycling facilities\n• education campaigns\n\nSome opinions expressed in the documentary:\n\"People only change their behaviour when it costs them money.\"\n\"If recycling were easier, everyone would do it.\"\n\"Children can teach their parents better habits.\"\n\nWrite an essay discussing TWO of the measures in your notes. You should explain which measure would be more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the documentary, but you should use your own words as far as possible.\n\nWrite your essay in 220–260 words in an appropriate style.",
          minWords: 220,
          maxWords: 260,
          minutes: 45,
          checklist: C1_ESSAY_CHECK,
          model:
            "Every year, households throw away vast quantities of packaging, food and clothing, much of which ends up in landfill or polluting the oceans. Of the measures often proposed to tackle this, charging more for rubbish collection and improving recycling facilities are perhaps the most widely debated. In my opinion, the second would prove considerably more effective.\n\nHigher charges certainly send a clear message. When people pay according to the amount they throw away, they have a direct financial incentive to waste less. However, this approach has a serious drawback. Some residents respond not by producing less rubbish but by disposing of it illegally, dumping bags in the countryside or in other people's bins. Moreover, the charges fall most heavily on large and low-income families, who may have little room to change their habits.\n\nBetter recycling facilities, on the other hand, make the responsible choice the easy one. Many people are perfectly willing to recycle but are put off by confusing rules, distant collection points or collections that happen only once a month. Where councils have introduced clear guidelines and frequent kerbside collections, recycling rates have tended to rise, without the resentment that new charges inevitably provoke.\n\nTo conclude, while financial penalties may have a role to play, I believe that people respond far better to convenience than to punishment. Investing in simple, accessible recycling services is therefore the most effective way to reduce household waste.",
        },
        {
          type: "write",
          task: C1.W2,
          level: 2,
          prompt:
            "You see this announcement on a website for international students.\n\nReviews wanted: places to study or unwind\nWe're looking for reviews of a place in your town or city where students can study, relax or both: a café, library, park or anywhere else. Describe the place, explain what makes it suitable (or unsuitable) for students, and say whether it is worth travelling to from other parts of the city.\n\nWrite your review in 220–260 words in an appropriate style.",
          minWords: 220,
          maxWords: 260,
          minutes: 45,
          checklist: [
            "Content: mendeskripsikan tempat, menilai kecocokannya untuk mahasiswa, dan menjawab apakah layak didatangi dari jauh.",
            "Communicative Achievement: gaya ulasan yang hidup dan menilai, dengan judul dan rekomendasi jelas.",
            "Organisation: paragraf jelas dan penghubung yang bervariasi.",
            "Language: kosakata deskriptif dan evaluatif C1 (a hidden gem, well worth the trip, the downside is…).",
            "Panjang 220 sampai 260 kata.",
          ],
        },
      ],
    },
    {
      id: "listening",
      section: "Listening",
      title: "Listening Part 1 sampai 4",
      instructions: "Dengarkan setiap rekaman (boleh diputar dua kali seperti ujian asli), lalu jawab.",
      minutes: 20,
      questions: [
        mc({ task: C1.L1, level: 1, audio: festival, prompt: "You hear two friends talking about a music festival. Why did the woman volunteer at the festival?", opts: ["She hoped to see performances without paying.", "She wanted experience of working with the public.", "A friend had asked her to help."], explain: "I'd signed up thinking I'd get to see loads of bands for free." }),
        mc({ task: C1.L1, level: 1, audio: festival, prompt: "What did she find most rewarding about the experience?", opts: ["helping people in difficult situations", "answering a wide range of questions", "working alongside the other volunteers"], explain: "Orang yang datang in a real state, misalnya orang tua yang kehilangan anak, dan membantunya incredibly satisfying." }),
        { type: "type", task: C1.L2, level: 2, audio: foxes, prompt: "Complete the sentence with a word or short phrase that you hear.", display: "Foxes have been living in some British cities since at least the ___.", answer: "1930s", accept: ["1930's", "nineteen thirties", "thirties"], explain: "Since at least the 1930s, ketika pinggiran kota berkembang pesat." },
        { type: "type", task: C1.L2, level: 2, audio: foxes, prompt: "Complete the sentence with a word or short phrase that you hear.", display: "The largest part of urban foxes' diet is food deliberately left out for them by ___.", answer: "residents", accept: ["local residents", "people"], explain: "Rubbish justru kecil porsinya; the biggest single category was food deliberately left out for them by residents." },
        mc({ task: C1.L3, level: 2, audio: sleep, prompt: "Why does Aisha think her book has been so popular?", opts: ["People are confused and worried by conflicting advice.", "It offers a new scientific theory about sleep.", "It is aimed at people with serious sleep disorders.", "It was recommended by a well-known doctor."], explain: "People are exhausted by advice… the overall effect is to make them anxious." }),
        mc({ task: C1.L3, level: 3, audio: sleep, prompt: "What is Aisha's view of sleep-tracking apps?", opts: ["They can undermine people's trust in their own feelings.", "They are too inaccurate to be of any use.", "They should only be used under medical supervision.", "They encourage people to sleep for too long."], explain: "Ia tidak menolaknya; kekhawatirannya orang trust the app more than their own experience." }),
        { type: "mc", task: C1.L4, level: 3, audio: courses, prompt: "TASK ONE: Choose from the list (A–H) why Speaker 2 took an online course.", options: coursesWhy, answer: 5, explain: "Ia lama penasaran pada astronomi dan ikut kursus purely for my own enjoyment." },
        { type: "mc", task: C1.L4, level: 3, audio: courses, prompt: "TASK TWO: Choose from the list (A–H) what Speaker 4 thought of the course.", options: coursesView, answer: 2, explain: "It wasn't cheap, but the one-to-one sessions with a tutor were worth every penny." },
      ],
    },
    {
      id: "speaking",
      section: "Speaking",
      title: "Speaking Part 1 sampai 4",
      instructions: "Jawab keras-keras sesuai waktu. Untuk Part 3, bayangkan ada pasangan dan tanggapi idenya.",
      minutes: 15,
      questions: [
        {
          type: "speak",
          task: C1.S1,
          level: 1,
          prompt: "Examiner: \"What do you find most rewarding about your studies or your work at the moment?\"",
          speakSeconds: 30,
          checklist: ["Menjawab langsung lalu mengembangkan dengan contoh.", "Kosakata yang tepat (rewarding, challenging, fulfilling).", "Lancar dan alami, 3 sampai 4 kalimat."],
          model: "What I find most rewarding at the moment is the research project I'm doing for my final year. It's on how small coffee farmers sell their beans online, and I've been interviewing farmers in the hills near my hometown. It's hard work, but hearing their stories first-hand makes the statistics feel much more real.",
        },
        {
          type: "speak",
          task: C1.S2,
          level: 2,
          prompt:
            "Here are three photographs.\n1. a crowd of commuters waiting on a busy train platform\n2. a family packing a car for a long road trip\n3. a cyclist riding along a mountain road\n\nCompare TWO of the photographs and say:\n• why the people might have chosen to travel in these ways\n• how they might be feeling about their journeys\n\nYou have about a minute.",
          speakSeconds: 60,
          checklist: [
            "Memilih dua foto dan membandingkannya (whereas, while, in contrast).",
            "Menjawab KEDUA pertanyaan dengan spekulasi.",
            "Ungkapan dugaan yang bervariasi (It may well be that…, I'd imagine…).",
            "Berbicara sekitar satu menit.",
          ],
        },
        {
          type: "speak",
          task: C1.S3,
          level: 2,
          prompt:
            "Talk to your partner for about two minutes (practise alone by discussing each idea and responding to an imaginary partner).\n\nHere are some ways in which people can contribute to their local community. How valuable might each of them be?\n- volunteering at a food bank\n- joining a residents' association\n- shopping at local businesses\n- helping elderly neighbours\n- taking part in clean-up days\n\nThen you have about a minute to decide: which would make the biggest difference to a community?",
          prepSeconds: 15,
          speakSeconds: 180,
          checklist: [
            "Membahas beberapa ide secara mendalam.",
            "Interaksi: mengajak dan menanggapi pasangan.",
            "Setuju atau tidak setuju dengan sopan dan beralasan.",
            "Mengarah ke keputusan bersama di menit terakhir.",
          ],
        },
        {
          type: "speak",
          task: C1.S4,
          level: 3,
          prompt: "Examiner: \"Some people say that communities are weaker now than they were in the past. Do you agree?\"",
          speakSeconds: 60,
          checklist: ["Pendapat jelas di awal.", "Argumen dikembangkan dengan contoh.", "Mempertimbangkan sisi lain (That said, Admittedly…).", "Kosakata abstrak dan kalimat kompleks."],
          model: "To some extent, yes. People move far more often than they used to, so they're less likely to know their neighbours, and a lot of social life has shifted online. That said, I'm not sure 'weaker' is quite the right word. Communities have changed shape rather than disappeared: people now belong to groups built around shared interests rather than shared streets, and those can be remarkably supportive.",
        },
      ],
    },
  ],
};

// ================= C2 PROFICIENCY =================

const lost = `The art of getting lost

Not long ago, I found myself in an unfamiliar city with a dead phone battery, and the experience unsettled me more than I would care to admit. It was not that I was in any danger; the streets were busy, the evening mild, and I had a perfectly good tongue in my head with which to ask for directions. What disturbed me was the realisation that I had not navigated by my own wits for the best part of a decade, and that the faculty, if I had ever possessed it, appeared to have withered from neglect.

There is some evidence that my unease was justified. Studies of people who rely heavily on satellite navigation suggest that they form less detailed mental maps of the places they pass through, and that the parts of the brain associated with spatial memory are less engaged when following instructions than when finding one's own way. The findings are preliminary and the effects modest, and I would not want to build too grand an argument on them. But they accord with an experience many of us will recognise: arriving somewhere without the faintest idea of how we got there.

What is lost, I think, is not merely a practical skill but a particular quality of attention. To find one's way unaided is to notice things: the slope of a street, the position of the sun, a shop sign that might serve as a landmark on the way back. The navigation app, by contrast, asks only that we watch a blue dot and obey. It delivers us efficiently to our destination and leaves the journey itself curiously blank.

I have no intention of abandoning the technology; I am too fond of arriving on time. But I have taken, on occasion, to leaving my phone in my pocket on short journeys and seeing where my feet take me. I get lost rather often. I have also, in the process, discovered a second-hand bookshop, a café I now visit weekly, and a route home that is longer, slower and immeasurably more interesting.`;

const smell = `Of all the senses, smell is the one we are most inclined to neglect. Asked which sense they would give up if forced to choose, most people name it without hesitation.

[1]

Yet the evidence suggests we routinely underestimate it. Human beings, long assumed to have a feeble sense of smell compared with dogs or rodents, can in fact distinguish an enormous range of odours, and in one experiment volunteers proved capable of following a scent trail across a field much as a dog does.

[2]

Perhaps the most striking evidence of smell's importance has come from those who have lost it. People with anosmia frequently report not only that food has lost its savour but that their emotional lives have become strangely muted, as if the world had been drained of colour.`;
const smellOpts = [
  "A. Unlike sight and hearing, however, smell has been the subject of intensive research for well over a century, and its workings are now thoroughly understood.",
  "B. Such abilities, it seems, are less a matter of biology than of practice. Perfumers and wine tasters, who train their noses daily, outperform the rest of us not because they were born with superior equipment but because they have learnt to pay attention.",
  "C. Language reflects this indifference. English has a rich vocabulary for colours and sounds, but when it comes to smells we are reduced to naming their sources: something smells of smoke, or of roses, or of the sea.",
];

const historians = `Writing history for a general audience: four historians

A
Academic colleagues sometimes speak of popular history as though it were a lesser form, a matter of simplifying real scholarship for people who can't cope with footnotes. I think that gets it backwards. Writing clearly about a complex subject for a reader with no specialist knowledge is far harder than writing for twenty colleagues who already share your assumptions.

B
My first book for a general readership was, frankly, a mess. I'd tried to include every nuance of the scholarly debate, and the result satisfied nobody. My editor's advice was brutal but correct: decide what the story is and have the courage to leave things out. I still find that the hardest discipline of all.

C
What troubles me about much popular history is its appetite for certainty. Readers, we're told, want a clear narrative with heroes and villains. Perhaps they do. But the past was messy, and I'd rather lose a few readers than pretend otherwise. I've found, in fact, that audiences are far more comfortable with ambiguity than publishers assume.

D
Television has been both a blessing and a curse for my field. It has brought history to millions, and I've enjoyed presenting several series. But the demands of the medium, the need for a dramatic location, a strong visual, a story told in fifty minutes, inevitably shape which periods get attention and which are ignored.`;
const historiansOpts = ["A", "B", "C", "D"];

const immersive =
  "Woman: So what did you make of the production? Man: I'm still not sure. I admired the ambition of it, staging the whole thing in a disused warehouse with the audience wandering from room to room. But I came away feeling I'd seen a series of striking images rather than a play. Woman: I know what you mean, though I'd put that down to the text rather than the staging. Strip away the warehouse and it's a fairly thin script. Man: Maybe. But a conventional theatre would at least have let the actors build some momentum. Every time a scene got going, we were herded into the next room.";

const ice =
  "Over the past two decades, melting ice in the mountains of Norway has begun to release objects that have lain frozen for centuries, and in some cases for thousands of years. My team works on what we call ice patches, rather than glaciers. The distinction matters, because a glacier moves and grinds up whatever it contains, whereas an ice patch is essentially static, so objects can survive in astonishingly good condition. Among the most common finds are arrows, lost by hunters pursuing reindeer, which gathered on the ice in summer to escape biting insects. We've also found a remarkably well-preserved woollen tunic, now one of the oldest complete garments known from the region. The difficult part of the work is timing. Once an object emerges from the ice, it can deteriorate within a single season, so we have to survey the patches every year at the end of the summer, when the melt is at its greatest.";

const novelist =
  "Interviewer: Your last three novels have been written in English, which isn't your first language. What made you switch? Novelist: It wasn't a grand decision. I'd been living in London for years, and English had simply become the language I thought in. Writing in my mother tongue had started to feel like translating from English, which is absurd when you think about it. Interviewer: Do you feel you lose anything? Novelist: Certainly. There's a whole layer of childhood vocabulary, the words for kitchen utensils, games, insults, that I simply don't have in English. But the limitation has been oddly productive. I can't fall back on the phrases that come too easily, so I'm forced to look at every sentence afresh. Interviewer: Some critics have described your style as foreign-sounding. Novelist: They usually mean it as a criticism, and I've decided to take it as a compliment. A native speaker would never have made some of the choices I've made, and I'm not convinced that's a weakness.";

const music =
  "Speaker 1: I first heard it on the car radio, stuck in a traffic jam on the motorway in pouring rain. I didn't catch the name, and it took me months to track it down. I still play it whenever I need reminding that the most ordinary moment can turn into something remarkable. " +
  "Speaker 2: My grandmother used to hum it while she cooked, and I only discovered years later that it was a folk song from the village where she grew up. Now that she's gone, it's the closest thing I have to her voice. " +
  "Speaker 3: A friend dragged me to a concert in a church, and I was bored stiff for the first half. Then the choir started this piece, and I felt the hair on my arms stand up. It made me realise I'd been far too quick to dismiss music I didn't understand. " +
  "Speaker 4: It was the soundtrack to a film I saw as a teenager, and I must have watched that film twenty times. These days it's less the music itself I love than the memory of being sixteen and thinking anything was possible. " +
  "Speaker 5: I heard it played by a busker in an underground station, just before a job interview I was dreading. I got the job, and I've half-jokingly treated it as a lucky charm ever since; I listen to it before anything important.";
const musicWhere = [
  "A. in a film",
  "B. at a friend's wedding",
  "C. at home as a child",
  "D. while travelling by car",
  "E. on a school trip",
  "F. at a live performance",
  "G. in a public place",
  "H. in a shop",
];
const musicWhy = [
  "A. It connects them with a relative.",
  "B. They learnt to play it themselves.",
  "C. It evokes a time of youthful optimism.",
  "D. It helped them through an illness.",
  "E. It challenged a prejudice they held.",
  "F. It introduced them to a new genre.",
  "G. They associate it with good fortune.",
  "H. It reminds them that everyday life can be transformed.",
];

export const c2Proficiency: Exam = {
  id: "c2-proficiency",
  lang: "inggris",
  name: "Cambridge C2 Proficiency",
  fullName: "C2 Proficiency (dulu Certificate of Proficiency in English, CPE)",
  org: ORG,
  level: "CEFR C2 (Cambridge English Scale 200 sampai 230; hasil dilaporkan dari 162 sampai 230)",
  about:
    "Ujian Cambridge English tertinggi, bukti kemampuan bahasa Inggris pada tingkat yang sangat mahir. Sering dipakai untuk studi pascasarjana, mengajar bahasa Inggris, dan pekerjaan akademik atau profesional tingkat tinggi. Sertifikatnya berlaku seumur hidup, dan format ujian berbasis komputer sama dengan versi kertas.",
  format: [
    { name: "Reading and Use of English", time: "1 jam 30 menit", items: "53 soal, 7 bagian", tasks: "Part 1 rumpang pilihan ganda (8), Part 2 rumpang terbuka (8), Part 3 pembentukan kata (8), Part 4 transformasi kalimat (6), Part 5 bacaan pilihan ganda (6), Part 6 paragraf yang hilang (7), Part 7 menjodohkan (10); total bacaan sekitar 3.000 kata" },
    { name: "Writing", time: "1 jam 30 menit", items: "2 tugas", tasks: "Part 1 esai wajib yang merangkum dan menilai dua teks sekitar 100 kata (240 sampai 280 kata); Part 2 pilih satu dari tiga: artikel, surat, laporan, atau ulasan (280 sampai 320 kata)" },
    { name: "Listening", time: "sekitar 40 menit", items: "30 soal, 4 bagian", tasks: "Part 1 tiga rekaman pendek (6), Part 2 melengkapi kalimat dari monolog 3 sampai 4 menit (9), Part 3 wawancara atau diskusi (5), Part 4 lima monolog pendek dengan dua tugas menjodohkan (10); setiap rekaman diputar dua kali" },
    { name: "Speaking", time: "16 menit per pasangan", items: "3 bagian", tasks: "Wawancara (2 menit), tugas kolaboratif dengan gambar (4 menit), long turn sekitar 2 menit per kandidat dari kartu pertanyaan lalu diskusi (sekitar 10 menit)" },
  ],
  scoring: [
    "Setiap bagian (Reading, Use of English, Writing, Listening, Speaking) mendapat skor Cambridge English Scale sendiri, dan nilai akhir adalah rata-ratanya.",
    "Grade A 220 sampai 230, Grade B 213 sampai 219, Grade C 200 sampai 212 (semuanya C2). Skor 180 sampai 199 mendapat sertifikat level C1; 162 sampai 179 hanya dilaporkan di Statement of Results tanpa sertifikat.",
    "Hasil ujian digital biasanya keluar 5 sampai 10 hari kerja, versi kertas 4 sampai 6 minggu; sertifikat menyusul beberapa minggu kemudian.",
  ],
  tips: [
    "Part 4 (key word transformation): 3 sampai 8 kata termasuk kata kunci. Jawaban sering berupa idiom atau kolokasi tetap (out of the question, on the verge of).",
    "Part 6 (gapped text): perhatikan kata rujukan (this, such, that) dan penanda kontras di awal serta akhir tiap paragraf yang hilang.",
    "Writing Part 1: rangkum poin kunci KEDUA teks dengan kata-katamu sendiri, lalu nilai. Esai yang hanya beropini tanpa merangkum kehilangan nilai Content.",
    "Listening Part 2: tulis kata yang benar-benar terdengar dan periksa ejaannya; jawaban 1 sampai 3 kata.",
    "Speaking Part 3: siapkan kerangka cepat (pendapat, dua alasan, kesimpulan) agar dua menit terisi tanpa mengulang.",
  ],
  official: { label: "cambridgeenglish.org", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/format/" },
  sources: [
    { label: "Cambridge English: C2 Proficiency exam format", url: "https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/format/" },
    { label: "Cambridge English: C2 Proficiency results", url: "https://www.cambridgeenglish.org/exams-and-tests/proficiency/results/" },
  ],
  parts: [
    {
      id: "use-of-english",
      section: "Reading and Use of English",
      title: "Use of English: Part 1 sampai 4",
      instructions: "Kerjakan setiap tugas. Untuk isian rumpang terbuka, tulis satu kata saja.",
      minutes: 15,
      questions: [
        gap({
          task: C2.P1,
          prompt: "Read the text and decide which answer (A, B, C or D) best fits each gap.",
          text: "The notion that creativity [0] from isolated flashes of inspiration has proved remarkably [1]. Yet those who study the creative process [2] that sustained effort plays a far greater role, and that inspiration, when it does come, tends to [3] on those who are already hard at work.",
          gaps: [
            ["springs", "leaps", "bounces", "jumps"],
            ["resilient", "resistant", "resolute", "reluctant"],
            ["maintain", "sustain", "retain", "contain"],
            ["descend", "decline", "dismount", "deflate"],
          ],
          explain: "Spring from = berasal dari. Prove resilient = terbukti bertahan; resistant butuh to. Maintain that = bersikukuh bahwa. Descend on = datang menghampiri (seperti tamu tak terduga).",
          level: 2,
        }),
        { type: "type", task: C2.P2, level: 2, prompt: "Think of the word which best fits the gap. Use only ONE word.", display: "She is, ___ all accounts, an exceptionally gifted musician.", answer: "by", explain: "By all accounts = menurut semua orang." },
        { type: "type", task: C2.P2, level: 2, prompt: "Think of the word which best fits the gap. Use only ONE word.", display: "He kept his word, ___ though it cost him dearly.", answer: "even", explain: "Even though = meskipun (lebih tegas dari although)." },
        { type: "type", task: C2.P3, level: 2, prompt: "Use the word given in CAPITALS to form a word that fits the gap.", display: "The report was criticised for its ___ of what are, in reality, highly complex issues. (SIMPLE)", answer: "oversimplification", explain: "Kritik karena masalah rumit disederhanakan berlebihan: over- + simplify + -ication." },
        { type: "type", task: C2.P3, level: 2, prompt: "Use the word given in CAPITALS to form a word that fits the gap.", display: "Despite her relative ___, she was elected leader of the party. (EXPERIENCE)", answer: "inexperience", explain: "Despite menunjukkan kontras, jadi kurang pengalaman: in- + experience." },
        { type: "type", task: C2.P4, level: 2, prompt: `${C2_KWT}\n\nI didn't recognise him until he spoke.\nKey word: WAS`, display: "It ___ that I recognised him.", answer: "was not until he spoke", accept: ["wasn't until he spoke", "was only when he spoke"], explain: "It was not until … that = baru setelah … (kalimat cleft)." },
        { type: "type", task: C2.P4, level: 3, prompt: `${C2_KWT}\n\nThe concert was so popular that tickets sold out in an hour.\nKey word: SUCH`, display: "___ the concert that tickets sold out in an hour.", answer: "such was the popularity of", explain: "Such + be + kata benda di awal kalimat (inversi): Such was the popularity of…" },
      ],
    },
    {
      id: "reading-5-6",
      section: "Reading and Use of English",
      title: "Reading Part 5 dan 6: The art of getting lost · Smell",
      instructions: "Baca artikel dan jawab Part 5, lalu pilih paragraf yang cocok untuk tiap celah di Part 6 (satu paragraf tidak dipakai).",
      minutes: 20,
      questions: [
        mc({ task: C2.P5, level: 2, passage: lost, prompt: "What disturbed the writer about the experience described in the first paragraph?", opts: ["It revealed how dependent on technology he had become.", "He felt vulnerable in an unfamiliar place.", "Nobody was willing to give him directions.", "He could not remember where he was staying."], explain: "Ia tidak dalam bahaya; yang mengganggu adalah sadar sudah sepuluh tahun tidak menavigasi dengan akalnya sendiri." }),
        mc({ task: C2.P5, level: 3, passage: lost, prompt: "The writer's attitude to the research mentioned in the second paragraph is best described as", opts: ["cautiously receptive.", "openly dismissive.", "wholly convinced.", "largely indifferent."], explain: "Hasilnya preliminary and modest dan ia tak mau membangun argumen besar di atasnya, tetapi temuan itu accord with an experience many of us will recognise." }),
        mc({ task: C2.P5, level: 3, passage: lost, prompt: "In the third paragraph, the writer suggests that navigation apps", opts: ["deprive journeys of much of their interest.", "are less efficient than people assume.", "make people less punctual.", "encourage people to travel more widely."], explain: "It delivers us efficiently… and leaves the journey itself curiously blank." }),
        { type: "mc", task: C2.P6, level: 3, passage: smell, prompt: "Which paragraph (A–C) fits gap [1]? There is one extra paragraph which you do not need to use.", options: smellOpts, answer: 2, explain: "This indifference merujuk pada kecenderungan mengabaikan penciuman; Yet the evidence… lalu membantahnya." },
        { type: "mc", task: C2.P6, level: 3, passage: smell, prompt: "Which paragraph (A–C) fits gap [2]? There is one extra paragraph which you do not need to use.", options: smellOpts, answer: 1, explain: "Such abilities merujuk pada kemampuan membedakan bau dan mengikuti jejak aroma. A bertentangan dengan gagasan bahwa penciuman diabaikan." },
      ],
    },
    {
      id: "reading-7",
      section: "Reading and Use of English",
      title: "Reading Part 7: Writing history for a general audience",
      instructions: "Baca keempat bagian, lalu pilih sejarawan (A–D) yang sesuai untuk tiap pertanyaan.",
      minutes: 10,
      questions: [
        { type: "mc", task: C2.P7, level: 2, passage: historians, prompt: "Which historian rejects a view commonly held among fellow academics?", options: historiansOpts, answer: 0, explain: "A menolak anggapan rekan akademisi bahwa sejarah populer lebih rendah: I think that gets it backwards." },
        { type: "mc", task: C2.P7, level: 3, passage: historians, prompt: "Which historian believes that the public's tolerance of uncertainty is underestimated?", options: historiansOpts, answer: 2, explain: "Audiences are far more comfortable with ambiguity than publishers assume." },
        { type: "mc", task: C2.P7, level: 3, passage: historians, prompt: "Which historian acknowledges that a particular medium distorts the coverage of the past?", options: historiansOpts, answer: 3, explain: "Tuntutan televisi inevitably shape which periods get attention and which are ignored." },
      ],
    },
    {
      id: "writing",
      section: "Writing",
      title: "Writing Part 1 (esai) dan Part 2 (artikel)",
      instructions: "Tulis kedua tugas: esai 240 sampai 280 kata, artikel 280 sampai 320 kata. Di ujian asli, Part 2 dipilih dari tiga soal.",
      minutes: 90,
      questions: [
        {
          type: "write",
          task: C2.W1,
          level: 2,
          prompt:
            "Read the two texts below.\n\nA loss to us all\nLinguists warn that a large proportion of the world's languages may no longer be spoken by the end of this century. With each one goes a unique body of knowledge: names for plants and their uses, ways of describing kinship and landscape, oral literature accumulated over centuries. Governments have a duty to support endangered languages through education and broadcasting before this inheritance is lost for good.\n\nLet communities choose\nLanguages have always risen and fallen as communities migrate, trade and intermarry, and there is something patronising about outsiders insisting that people preserve a language they have chosen to abandon. Parents who raise their children in a dominant language usually do so for sound reasons: to give them access to education and employment. Public money might be better spent on those practical needs than on reviving languages few people wish to speak.\n\nWrite an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.\n\nWrite your answer in 240–280 words.",
          minWords: 240,
          maxWords: 280,
          minutes: 45,
          checklist: C2_ESSAY_CHECK,
          model:
            "The two texts examine whether endangered languages should be actively protected, and they arrive at sharply contrasting positions.\n\nThe first text stresses what is at stake when a language disappears. It points out that many of the world's languages are under threat, and that each one embodies knowledge that cannot easily be recovered, from botanical expertise to oral traditions. The writer concludes that governments should intervene, through schools and the media, while there is still time.\n\nThe second text, by contrast, presents language loss as a natural process and suggests that outside efforts to reverse it can be condescending. In its view, parents who switch to a dominant language are making a rational decision in their children's interests, and public funds would be better directed towards education and jobs.\n\nAlthough the second text raises a fair point about respecting communities' choices, I find its argument ultimately unconvincing. The decision to abandon a language is rarely as free as the writer implies; it is often the product of decades of discrimination, in which speakers were taught that their mother tongue was a mark of backwardness. Supporting such languages simply restores a choice that was taken away.\n\nMoreover, the two aims need not compete. Children educated bilingually tend to do at least as well as their peers, so investment in minority languages can go hand in hand with access to opportunity. For these reasons, I believe the first writer is right: the loss of a language diminishes us all, and preventing it is worth a measure of public effort.",
        },
        {
          type: "write",
          task: C2.W2,
          level: 3,
          prompt:
            "You see this announcement in an international magazine.\n\nThe most overrated invention of the last fifty years\nWe invite readers to nominate an invention from the last fifty years that they believe has been overrated. Your article should explain what the invention promised, why you think it has failed to live up to its reputation, and whether anything could be done to make it live up to its promise.\n\nWrite your article in 280–320 words.",
          minWords: 280,
          maxWords: 320,
          minutes: 45,
          checklist: [
            "Content: janji penemuan itu, alasan dianggap overrated, dan apakah bisa diperbaiki.",
            "Communicative Achievement: artikel yang memikat dengan judul, pembuka kuat, nada personal, dan ironi yang terkendali.",
            "Organisation: paragraf yang mengalir dengan penghubung canggih.",
            "Language: kosakata C2 yang kaya dan idiomatis dengan kontrol tata bahasa yang tinggi.",
            "Panjang 280 sampai 320 kata.",
          ],
        },
      ],
    },
    {
      id: "listening",
      section: "Listening",
      title: "Listening Part 1 sampai 4",
      instructions: "Dengarkan setiap rekaman (boleh diputar dua kali seperti ujian asli), lalu jawab.",
      minutes: 20,
      questions: [
        mc({ task: C2.L1, level: 2, audio: immersive, prompt: "You hear two people discussing a theatre production. What does the man say about it?", opts: ["It lacked a sense of continuity.", "The location was poorly chosen.", "The actors were unconvincing."], explain: "Setiap kali adegan mulai berjalan, penonton digiring ke ruang lain, sehingga tidak ada momentum." }),
        mc({ task: C2.L1, level: 3, audio: immersive, prompt: "On what point do the speakers differ?", opts: ["the main cause of the production's weakness", "the quality of the visual images", "the suitability of the play for a warehouse"], explain: "Wanita menyalahkan naskah (the text rather than the staging), pria menyalahkan pementasan yang berpindah-pindah ruang." }),
        { type: "type", task: C2.L2, level: 2, audio: ice, prompt: "Complete the sentence with a word or short phrase that you hear.", display: "Objects survive better in ice patches than in glaciers because ice patches do not ___.", answer: "move", accept: ["move much"], explain: "A glacier moves and grinds up whatever it contains, whereas an ice patch is essentially static." },
        { type: "type", task: C2.L2, level: 3, audio: ice, prompt: "Complete the sentence with a word or short phrase that you hear.", display: "Reindeer gathered on the ice in summer to escape ___.", answer: "biting insects", accept: ["insects"], explain: "Which gathered on the ice in summer to escape biting insects." },
        mc({ task: C2.L3, level: 3, audio: novelist, prompt: "Why did the novelist begin writing in English?", opts: ["It had become the language in which she naturally thought.", "She wanted to reach a wider readership.", "Her publisher advised her to do so.", "She found her first language too limiting."], explain: "English had simply become the language I thought in." }),
        mc({ task: C2.L3, level: 3, audio: novelist, prompt: "How does the novelist regard the critics' description of her style?", opts: ["She has chosen to see it in a positive light.", "She believes it is unfair to non-native writers.", "She accepts that it identifies a genuine weakness.", "She thinks it shows the critics have misread her work."], explain: "They usually mean it as a criticism, and I've decided to take it as a compliment." }),
        { type: "mc", task: C2.L4, level: 3, audio: music, prompt: "TASK ONE: Choose from the list (A–H) where Speaker 3 first heard the piece of music.", options: musicWhere, answer: 5, explain: "Temannya mengajaknya ke konser di gereja: pertunjukan langsung." },
        { type: "mc", task: C2.L4, level: 3, audio: music, prompt: "TASK TWO: Choose from the list (A–H) why the music matters to Speaker 5.", options: musicWhy, answer: 6, explain: "Ia mendapat pekerjaan itu dan menganggap lagunya a lucky charm." },
      ],
    },
    {
      id: "speaking",
      section: "Speaking",
      title: "Speaking Part 1 sampai 3",
      instructions: "Jawab keras-keras sesuai waktu. Untuk Part 2, bayangkan ada pasangan dan tanggapi idenya.",
      minutes: 15,
      questions: [
        {
          type: "speak",
          task: C2.S1,
          level: 1,
          prompt: "Examiner: \"How do you think your life might be different in five years' time?\"",
          speakSeconds: 30,
          checklist: ["Menjawab langsung lalu mengembangkan.", "Struktur masa depan yang bervariasi (I'll probably have…, I'd like to think…).", "Kosakata presisi dan intonasi alami."],
          model: "I'd like to think I'll have settled into a career by then, ideally in urban planning, which is what I'm studying now. Whether I'll still be living in Surabaya is another matter. Part of me is itching to work abroad for a while, but I suspect family ties will pull me back sooner or later.",
        },
        {
          type: "speak",
          task: C2.S2,
          level: 2,
          prompt:
            "Imagine these pictures.\n1. a family eating dinner together with no phones on the table\n2. a teenager video-calling a friend in another country\n3. an elderly man writing a letter by hand\n4. colleagues brainstorming around a whiteboard\n\nFirst, talk together about how the people in two of the pictures might be feeling (about one minute).\n\nNow imagine that a magazine is publishing an article about how communication has changed. Talk together about what each picture suggests about the way we communicate today. Then decide which picture should accompany the article (about three minutes).\n\nPractise alone by discussing the ideas and responding to an imaginary partner.",
          prepSeconds: 15,
          speakSeconds: 240,
          checklist: [
            "Menit pertama: spekulasi yang dikembangkan tentang perasaan orang di gambar.",
            "Membahas gambar secara kritis, bukan sekadar mendeskripsikan.",
            "Interaksi dan negosiasi menuju keputusan.",
            "Kosakata abstrak dan presisi.",
          ],
        },
        {
          type: "speak",
          task: C2.S3,
          level: 3,
          prompt: "Question card:\nWhat makes a city a good place to live?\n• housing\n• green spaces\n• a sense of community\n\nSpeak on your own for about two minutes. You may use the ideas on the card, and you may add your own.",
          prepSeconds: 10,
          speakSeconds: 120,
          checklist: [
            "Menjawab pertanyaan kartu secara langsung dan berargumen.",
            "Memakai ide di kartu dan menambah ide sendiri.",
            "Struktur jelas: pembuka, pengembangan, kesimpulan.",
            "Kosakata C2 dan wacana yang kohesif.",
          ],
          model: "I'd argue that what makes a city liveable is less a matter of grand amenities than of everyday experience. Housing is the obvious starting point. A city can have world-class museums, but if ordinary workers can't afford to live within reach of their jobs, it's failing at the most basic level. Green spaces matter too, and not merely as a luxury. There's growing evidence that access to parks affects people's mental health, and in a dense, hot city, trees are practically infrastructure. But the element I'd single out is a sense of community, partly because it's the hardest to engineer. You can build a park in a couple of years, whereas the feeling that you know your neighbours and that someone would notice if you went missing takes decades to develop, and it can be destroyed remarkably quickly by redevelopment. So if I had to sum up, I'd say a good city is one where people can afford to stay long enough to put down roots. Everything else, in a sense, follows from that.",
        },
        {
          type: "speak",
          task: C2.S3,
          level: 3,
          prompt: "Examiner (discussion): \"Should cities prioritise the needs of residents over those of visitors and businesses?\"",
          speakSeconds: 60,
          checklist: ["Pendapat bernuansa.", "Contoh konkret dan pertimbangan sisi lain.", "Kosakata abstrak dan idiomatis."],
        },
      ],
    },
  ],
};
