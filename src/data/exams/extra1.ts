import type { PracticePart, Question } from "./types";
import { gap, mc } from "./build";

/**
 * Bagian latihan tambahan agar setiap ujian punya minimal 15 soal.
 * Ditempelkan ke ujian sesuai id di data/exams/index.ts.
 */

const tf = (q: { task: string; audio?: string; passage?: string; prompt: string; ok: boolean; opts?: string[]; explain?: string }): Question => ({
  type: "mc",
  task: q.task,
  audio: q.audio,
  passage: q.passage,
  prompt: q.prompt,
  explain: q.explain,
  options: q.opts ?? ["Sesuai (✓)", "Tidak sesuai (✗)"],
  answer: q.ok ? 0 : 1,
});

export const EXTRA_1: Record<string, PracticePart[]> = {
  ielts: [
    {
      id: "more",
      section: "Reading · Listening",
      title: "Latihan tambahan",
      instructions: "Answer the questions. Write NO MORE THAN TWO WORDS for completion items.",
      minutes: 10,
      questions: [
        mc({
          task: "Matching headings",
          passage:
            "Urban beekeeping has grown rapidly in the last decade. While rooftop hives are often promoted as a way to save bees, ecologists warn that too many honeybee colonies in one city can compete with wild bees for limited flowers.",
          prompt: "Choose the most suitable heading for the paragraph.",
          opts: ["An unexpected downside of a popular trend", "How to start a rooftop hive", "Why wild bees are disappearing in the countryside", "The history of beekeeping"],
        }),
        tf({
          task: "True / False / Not Given",
          passage: "The museum, which opened in 1998, attracts about two million visitors a year. Entry to the permanent collection is free, although special exhibitions require a ticket.",
          prompt: "Visitors must pay to see the permanent collection.",
          opts: ["TRUE", "FALSE", "NOT GIVEN"],
          ok: false,
          explain: "The text says entry to the permanent collection is free.",
        }),
        {
          type: "type",
          task: "Note completion",
          audio: "Right, so the guided tour leaves from the main entrance every hour, and it lasts about forty-five minutes. Please remember that you'll need to bring your ticket with you, because it's checked at the start of the tour.",
          prompt: "Complete the note. Write ONE WORD AND/OR A NUMBER.",
          display: "Tour length: about ___ minutes",
          answer: "45",
          accept: ["forty-five", "forty five"],
        },
        {
          type: "speak",
          task: "Discussion (Part 3)",
          prompt: "Some people say technology has made people less sociable. To what extent do you agree?",
          prepSeconds: 10,
          speakSeconds: 90,
          checklist: ["Clear opinion.", "Reasons with examples.", "Some concession (Having said that…).", "Range of vocabulary."],
        },
      ],
    },
  ],

  pte: [
    {
      id: "more",
      section: "Reading · Listening",
      title: "Latihan tambahan",
      instructions: "Complete each task.",
      minutes: 10,
      questions: [
        mc({
          task: "Reading: Multiple Choice, Single Answer",
          passage: "Although electric cars produce no exhaust emissions, their overall environmental impact depends heavily on how the electricity that charges them is generated.",
          prompt: "What is the main point of the passage?",
          opts: [
            "The benefit of electric cars depends on the energy source.",
            "Electric cars produce no pollution at all.",
            "Electric cars are cheaper than petrol cars.",
            "Charging stations are hard to find.",
          ],
        }),
        gap({
          task: "Reading: Fill in the Blanks",
          prompt: "Choose the correct word for each gap.",
          text: "The study was [0] over five years and [1] more than two thousand participants.",
          gaps: [
            ["conducted", "conduct", "conducting", "conductor"],
            ["involved", "invested", "invented", "inverted"],
          ],
        }),
        {
          type: "type",
          task: "Write from Dictation",
          audio: "The library will be closed for renovation until the end of March.",
          prompt: "Type the sentence exactly as you hear it.",
          answer: "The library will be closed for renovation until the end of March.",
        },
        mc({
          task: "Highlight Incorrect Words (simplified)",
          audio: "Most students prefer to study in the morning, when they feel more focused.",
          passage: "Most students prefer to study in the evening, when they feel more focused.",
          prompt: "Which word in the transcript differs from what you heard?",
          opts: ["evening", "students", "prefer", "focused"],
        }),
        {
          type: "speak",
          task: "Describe Image (described)",
          prompt: "A bar chart shows that 60% of people commute by car, 25% by public transport and 15% by bicycle. Describe it in 40 seconds.",
          prepSeconds: 25,
          speakSeconds: 40,
          checklist: ["Intro: what the chart shows.", "Highest and lowest values.", "One comparison.", "Brief conclusion."],
        },
      ],
    },
  ],

  toefl: [
    {
      id: "more",
      section: "Reading · Listening · Writing",
      title: "Latihan tambahan",
      instructions: "Complete each task.",
      minutes: 12,
      questions: [
        {
          type: "type",
          task: "Complete the Words",
          passage: "Volcanoes form where molten rock reaches the surface. Some erupt viol___, while others release lava slowly.",
          prompt: "Complete the word.",
          display: "Some erupt viol___, …",
          answer: "violently",
        },
        mc({
          task: "Read an Academic Passage",
          passage:
            "Coral reefs cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Rising sea temperatures cause corals to expel the algae that feed them, a process known as bleaching.",
          prompt: "According to the passage, what causes coral bleaching?",
          opts: ["Higher sea temperatures", "Too many fish", "Pollution from ships", "Lack of sunlight"],
        }),
        mc({
          task: "Listen and Choose a Response",
          audio: "Do you know if the professor has posted the reading list yet?",
          prompt: "Choose the best response.",
          opts: ["I think it went up on the course website this morning.", "Yes, I read it twice.", "The professor is very tall.", "No, I don't like lists."],
        }),
        mc({
          task: "Listen to a Conversation",
          audio: "Student: Hi, I'd like to change my lab section. Advisor: Sure. Which one are you in now? Student: Tuesday afternoon, but it conflicts with my new job. Advisor: There's a free seat on Thursday morning.",
          prompt: "Why does the student want to change sections?",
          opts: ["It conflicts with a job.", "The lab is too difficult.", "The professor is absent.", "The room is too small."],
        }),
        {
          type: "write",
          task: "Write for an Academic Discussion",
          prompt: "Your professor asks: \"Should universities require all students to take a public-speaking course?\" Two classmates disagree. Write a post that states and supports your opinion (at least 100 words).",
          minWords: 100,
          minutes: 10,
          checklist: ["Clear position.", "Reason with example.", "Reference to a classmate's idea.", "Varied sentences."],
        },
        {
          type: "speak",
          task: "Take an Interview",
          prompt: "Interviewer: \"Tell me about a skill you learned outside school and how it has helped you.\"",
          prepSeconds: 0,
          speakSeconds: 45,
          checklist: ["Name the skill.", "How you learned it.", "Concrete benefit."],
        },
      ],
    },
  ],

  toafl: [
    {
      id: "ziyadah",
      section: "Istima' · Tarakib · Qira'ah",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang paling tepat.",
      minutes: 10,
      questions: [
        mc({ task: "Tarakib", prompt: "رأيتُ ______ في السوق.", opts: ["صديقَك", "صديقُك", "صديقِك", "صديقك"], explain: "Maf'ul bih manshub: صديقَك." }),
        mc({ task: "Tarakib", prompt: "الطلابُ ______ في الفصل.", opts: ["مجتهدون", "مجتهدين", "مجتهدان", "مجتهدٌ"], explain: "Khabar jamak mudzakkar salim marfu': مجتهدون." }),
        mc({ task: "Tarakib", prompt: "كان الجوُّ ______.", opts: ["جميلًا", "جميلٌ", "جميلٍ", "الجميلُ"], explain: "Khabar kāna manshub: جميلًا." }),
        mc({ task: "Tarakib", prompt: "لن ______ الطالبُ متأخرًا.", opts: ["يأتيَ", "يأتي", "يأتِ", "أتى"], explain: "لن menashabkan fi'il mudhari': يأتيَ." }),
        mc({ task: "Tarakib", prompt: "لم ______ الواجبَ بعدُ.", opts: ["أكتبْ", "أكتبُ", "أكتبَ", "كتبتُ"], explain: "لم menjazmkan fi'il mudhari': أكتبْ." }),
        mc({
          task: "Istima'",
          audio: "المكتبة مفتوحة من الساعة الثامنة صباحًا حتى الرابعة عصرًا، ومغلقة يوم الجمعة.",
          prompt: "متى تُغلق المكتبة؟",
          opts: ["يوم الجمعة", "يوم السبت", "كل يوم", "يوم الأحد"],
        }),
        mc({
          task: "Qira'ah",
          passage: "يحرص كثير من الناس على شرب الماء بكثرة في فصل الصيف، لأن الجسم يفقد كمية كبيرة من السوائل بسبب الحرارة والتعرّق.",
          prompt: "لماذا يشرب الناس الماء بكثرة في الصيف؟",
          opts: ["لأن الجسم يفقد السوائل", "لأن الماء رخيص", "لأن الطعام مالح", "لأن الأطباء يمنعون العصير"],
        }),
        mc({
          task: "Qira'ah",
          passage: "العلمُ نورٌ يهتدي به الإنسانُ في ظلمات الجهل.",
          prompt: "ما المقصود بكلمة «نور» في الجملة؟",
          opts: ["الهداية والمعرفة", "ضوء الشمس", "المصباح الكهربائي", "النار"],
          explain: "Kata نور dipakai secara kiasan (majāz) untuk petunjuk dan ilmu.",
        }),
      ],
    },
  ],

  "cu-tfl": [
    {
      id: "phoem",
      section: "Menyimak · Membaca · Menulis",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang paling tepat.",
      minutes: 12,
      questions: [
        mc({ task: "คำลักษณนาม", prompt: "ฉันซื้อหนังสือสาม ___", opts: ["เล่ม", "ตัว", "คัน", "คน"], explain: "เล่ม untuk buku." }),
        mc({ task: "คำลักษณนาม", prompt: "บ้านนี้มีรถสอง ___", opts: ["คัน", "เล่ม", "ใบ", "ตัว"], explain: "คัน untuk kendaraan." }),
        mc({ task: "ไวยากรณ์", prompt: "เขา ___ กินข้าวอยู่ ตอนที่ฉันโทรไป", opts: ["กำลัง", "เคย", "จะ", "ได้"], explain: "กำลัง … อยู่ = sedang." }),
        mc({ task: "ไวยากรณ์", prompt: "ฉัน ___ ไปเชียงใหม่สองครั้งแล้ว", opts: ["เคย", "กำลัง", "จะ", "ต้อง"], explain: "เคย = pernah." }),
        mc({ task: "คำศัพท์", prompt: "คำว่า 'โรงพยาบาล' หมายถึงอะไร", opts: ["Rumah sakit", "Sekolah", "Pasar", "Bank"] }),
        mc({
          task: "การฟัง",
          audio: "ขอโทษค่ะ ห้องน้ำอยู่ที่ไหนคะ อยู่ชั้นสอง ข้างลิฟต์ค่ะ",
          prompt: "ห้องน้ำอยู่ที่ไหน",
          opts: ["ชั้นสอง ข้างลิฟต์", "ชั้นหนึ่ง", "นอกอาคาร", "ชั้นสาม ข้างบันได"],
        }),
        mc({
          task: "การฟัง",
          audio: "ร้านเปิดทุกวันตั้งแต่สิบโมงเช้าถึงสามทุ่ม ยกเว้นวันจันทร์",
          prompt: "ร้านปิดวันไหน",
          opts: ["วันจันทร์", "วันอาทิตย์", "ทุกวัน", "วันศุกร์"],
        }),
        mc({
          task: "การอ่าน",
          passage: "ประกาศ: งดใช้ลิฟต์ชั่วคราวในวันเสาร์นี้ เนื่องจากมีการซ่อมบำรุง กรุณาใช้บันไดแทน",
          prompt: "ประกาศนี้บอกอะไร",
          opts: ["วันเสาร์นี้ใช้ลิฟต์ไม่ได้", "ลิฟต์ใหม่เปิดวันเสาร์", "บันไดปิดซ่อม", "ห้ามขึ้นชั้นบน"],
        }),
        mc({
          task: "การอ่าน",
          passage: "สมชายตื่นนอนตอนหกโมงเช้า ออกกำลังกายครึ่งชั่วโมง แล้วจึงอาบน้ำและกินข้าวเช้า",
          prompt: "สมชายทำอะไรก่อนอาบน้ำ",
          opts: ["ออกกำลังกาย", "กินข้าวเช้า", "ไปทำงาน", "นอนต่อ"],
        }),
        mc({ task: "ภาษาสุภาพ", prompt: "Kalimat mana yang paling sopan untuk meminta tolong kepada orang yang lebih tua?", opts: ["รบกวนช่วยหน่อยได้ไหมคะ", "ช่วยหน่อย", "เอามานี่", "ทำให้หน่อยสิ"] }),
        {
          type: "write",
          task: "การเขียน",
          prompt: "เขียนข้อความสั้นๆ ถึงเพื่อน เล่าว่าวันหยุดที่ผ่านมาทำอะไรบ้าง (Tulis pesan pendek kepada teman tentang kegiatan liburan lalu, sekitar 40 karakter atau lebih.)",
          unit: "karakter",
          minWords: 40,
          minutes: 10,
          checklist: ["Salam kepada teman.", "Dua kegiatan dengan kata lampau (ได้…, …แล้ว).", "Perasaan (สนุกมาก).", "Penutup."],
        },
      ],
    },
  ],

  "hindi-a1": [
    {
      id: "aur",
      section: "Campuran",
      title: "Latihan tambahan",
      instructions: "Pilih jawaban yang paling tepat.",
      minutes: 10,
      questions: [
        mc({ task: "व्याकरण", prompt: "यह मेरी ___ है।", opts: ["किताब", "किताबें", "किताबों", "किताबे"], explain: "Tunggal: किताब." }),
        mc({ task: "व्याकरण", prompt: "लड़का खाना ___ है।", opts: ["खाता", "खाती", "खाते", "खाना"], explain: "Subjek laki-laki tunggal → खाता." }),
        mc({ task: "व्याकरण", prompt: "हम कल दिल्ली ___।", opts: ["जाएँगे", "जाऊँगा", "जाएगी", "जाता"], explain: "हम (kami) → जाएँगे." }),
        mc({ task: "व्याकरण", prompt: "मेज़ ___ किताब है।", opts: ["पर", "में", "से", "को"], explain: "पर = di atas." }),
        mc({ task: "शब्द", prompt: "'पानी' का मतलब क्या है?", opts: ["Air", "Api", "Nasi", "Roti"] }),
        mc({ task: "शब्द", prompt: "'सोमवार' kapan?", opts: ["Senin", "Minggu", "Jumat", "Rabu"] }),
        mc({
          task: "सुनना",
          audio: "यह सेब कितने का है? एक किलो सौ रुपये का है।",
          prompt: "एक किलो सेब कितने का है?",
          opts: ["सौ रुपये", "दस रुपये", "पचास रुपये", "हज़ार रुपये"],
        }),
        mc({
          task: "सुनना",
          audio: "ट्रेन सुबह सात बजे जाएगी, प्लेटफ़ॉर्म नंबर तीन से।",
          prompt: "ट्रेन किस प्लेटफ़ॉर्म से जाएगी?",
          opts: ["तीन", "सात", "एक", "दो"],
        }),
        mc({
          task: "पढ़ना",
          passage: "मेरा नाम सीमा है। मैं जयपुर में रहती हूँ। मेरे दो भाई हैं। मुझे चाय पसंद है।",
          prompt: "सीमा के कितने भाई हैं?",
          opts: ["दो", "एक", "तीन", "कोई नहीं"],
        }),
        mc({
          task: "पढ़ना",
          passage: "मेरा नाम सीमा है। मैं जयपुर में रहती हूँ। मेरे दो भाई हैं। मुझे चाय पसंद है।",
          prompt: "सीमा को क्या पसंद है?",
          opts: ["चाय", "कॉफ़ी", "दूध", "पानी"],
        }),
        {
          type: "write",
          task: "लिखना",
          prompt: "अपने बारे में तीन वाक्य लिखिए: नाम, शहर, और पसंद। (Tulis tiga kalimat tentang diri Anda.)",
          minWords: 10,
          minutes: 8,
          checklist: ["मेरा नाम … है।", "मैं … में रहता/रहती हूँ।", "मुझे … पसंद है।"],
          model: "मेरा नाम रीना है। मैं जकार्ता में रहती हूँ। मुझे संगीत पसंद है।",
        },
      ],
    },
  ],
};
