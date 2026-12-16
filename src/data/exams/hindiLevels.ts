import type { Exam, ExamSection } from "./types";
import { gap, mc } from "./build";

/**
 * Latihan kemahiran Hindi A2 sampai C2. Belum ada ujian internasional Hindi
 * berstandar; jalur resmi penutur asing adalah program Kendriya Hindi Sansthan
 * (Agra). Level CEFR di sini hanya patokan latihan, bukan pemetaan resmi.
 * Soal ditulis sendiri meniru jenis tugas program itu.
 */

const ORG = "Kendriya Hindi Sansthan, Agra (Kementerian Pendidikan India)";
const OFFICIAL = { label: "khsindia.org", url: "https://khsindia.org" };
const SOURCES = [
  { label: "Kedutaan India: info program Kendriya Hindi Sansthan", url: "https://www.eoibogota.gov.in/docs/1616088625Details%20of%20KENDRIYA%20HINDI%20SANSTHAN,%20AGRA.pdf" },
  { label: "Kedutaan India Praha: kursus Hindi untuk mahasiswa internasional", url: "https://eoiprague.gov.in/section/press-releases/hindi-courses-for-international-students-at-kendriya-hindi-sansthan-agra" },
];

const ABOUT_BASE =
  "Belum ada ujian internasional bahasa Hindi yang berstandar seperti JLPT atau TOPIK. Jalur resmi bagi penutur asing adalah program Kendriya Hindi Sansthan di Agra lewat skema Propagation of Hindi Abroad, yang diumumkan Kedutaan Besar India setiap tahun.";

const SCORING = [
  "Di program Kendriya Hindi Sansthan, peserta dinyatakan lulus bila meraih nilai minimal 50%. Peserta di bawah batas itu hanya menerima daftar nilai, tanpa sertifikat atau diploma.",
  "Bobot tiap mata ujian ditetapkan oleh institut dan bisa berubah. Cek prospektus terbaru di khsindia.org atau pengumuman Kedutaan Besar India.",
  "Dalam latihan ini, pilihan ganda dinilai otomatis. Tulisan dan jawaban lisan dinilai sendiri dengan daftar periksa; bila bisa, mintalah guru atau penutur asli memeriksanya.",
];

const NOTE =
  "Pemetaan ke CEFR tidak resmi: level di sini hanya patokan latihan. Sebagai perkiraan kasar, A2 sampai B1 kira-kira sejalan dengan jenjang Certificate dan Diploma, sedangkan B2 sampai C1 dengan Advanced Diploma. Program Kendriya Hindi Sansthan terdiri atas Course 100 Hindi Language Proficiency Certificate (pengumuman 2026–27 membaginya menjadi Basic dan Advance), Course 200 Diploma, Course 300 Advanced Diploma, dan Course 400 Post-Graduate Diploma. Mata ujian yang disebut adalah मौखिक अभिव्यक्ति, लिखित अभिव्यक्ति, dan भाषा संरचना और प्रयोग, ditambah pengantar sejarah sastra Hindi untuk sertifikat. Bagian menyimak dan membaca di sini ditambahkan sebagai latihan pemahaman bergaya CEFR.";

const fmt = (lisan: string, tulis: string, struktur: string, paham: string): ExamSection[] => [
  { name: "मौखिक अभिव्यक्ति Ekspresi lisan", time: "ditetapkan institut", items: "wawancara dan presentasi", tasks: lisan },
  { name: "लिखित अभिव्यक्ति Ekspresi tulis", time: "ditetapkan institut", items: "tugas menulis", tasks: tulis },
  { name: "भाषा संरचना और प्रयोग Struktur dan penggunaan", time: "ditetapkan institut", items: "soal", tasks: struktur },
  { name: "हिंदी साहित्य का परिचय Pengantar sastra", time: "ditetapkan institut", items: "materi kuliah", tasks: "Pengantar sejarah sastra Hindi (bagian dari program sertifikat)" },
  { name: "सुनना और पढ़ना Pemahaman (latihan)", time: "sekitar 25 menit di latihan ini", items: "17–18 soal", tasks: paham },
];

/* ---------------------------------- A2 ---------------------------------- */

const a2: Exam = {
  id: "hindi-a2",
  lang: "hindi",
  name: "Latihan kemahiran Hindi A2",
  fullName: "Latihan bergaya CEFR A2, merujuk program Kendriya Hindi Sansthan",
  org: ORG,
  level: "A2 (patokan CEFR, tidak resmi)",
  about: `${ABOUT_BASE} Latihan A2 ini untuk pemelajar yang sudah bisa memperkenalkan diri dan kini perlu bertahan dalam situasi sehari-hari: pengumuman stasiun, belanja, pesan singkat, iklan kamar, dan janji bertemu.`,
  format: fmt(
    "Memperkenalkan diri, keluarga, dan kegiatan sehari-hari",
    "Pesan atau surat pendek kepada teman (sekitar 40–60 kata)",
    "Postposisi, persesuaian gender, ने pada kalimat lampau, bentuk hormat आप",
    "Pengumuman, dialog pendek, tanda, pesan, dan iklan sederhana",
  ),
  scoring: SCORING,
  tips: [
    "Hafalkan gender kata benda sejak awal: किताब, गाड़ी, दवा feminin; कमरा, पानी, दाम maskulin. Hampir semua kata kerja dan kata sifat ikut gender ini.",
    "Pada kalimat lampau dengan kata kerja transitif (खाना, ख़रीदना, लिखना), subjek mendapat ने dan kata kerja ikut objeknya: मैंने किताब ख़रीदी.",
    "Dalam soal menyimak, perhatikan angka dan kata seperti नहीं, सिर्फ़, पर (tetapi); pengecoh sering memakai angka atau hari yang juga disebut di audio.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "sunna",
      section: "सुनना Menyimak",
      title: "Menyimak: pengumuman dan percakapan pendek",
      instructions: "Dengarkan audionya, lalu pilih jawaban yang paling tepat. Di ujian sungguhan, usahakan menjawab setelah satu atau dua kali dengar.",
      minutes: 8,
      questions: [
        mc({
          task: "सुनना: घोषणा",
          audio: "यात्रियों से निवेदन है कि आगरा जाने वाली गाड़ी आज प्लेटफ़ॉर्म नंबर चार से नहीं, प्लेटफ़ॉर्म नंबर दो से जाएगी।",
          prompt: "आगरा की गाड़ी आज किस प्लेटफ़ॉर्म से जाएगी?",
          opts: ["प्लेटफ़ॉर्म नंबर दो", "प्लेटफ़ॉर्म नंबर चार", "प्लेटफ़ॉर्म नंबर एक", "प्लेटफ़ॉर्म नंबर छह"],
        }),
        mc({
          task: "सुनना: बातचीत",
          audio: "माँ: बेटा, बाज़ार से एक किलो टमाटर और दो दर्जन केले ले आना। दूध मत लाना, घर में है।",
          prompt: "माँ दूध के बारे में क्या कहती हैं?",
          opts: ["दूध घर में है, लाने की ज़रूरत नहीं।", "दो लीटर दूध लाना है।", "दूध ख़त्म हो गया है।", "दूध बाज़ार में नहीं मिलता।"],
        }),
        mc({
          task: "सुनना: बातचीत",
          audio: "माँ: बेटा, बाज़ार से एक किलो टमाटर और दो दर्जन केले ले आना। दूध मत लाना, घर में है।",
          prompt: "बेटे को कितने केले लाने हैं?",
          opts: ["दो दर्जन", "एक दर्जन", "एक किलो", "दो किलो"],
          explain: "एक किलो untuk टमाटर, दो दर्जन (dua lusin) untuk केले.",
        }),
        mc({
          task: "सुनना: बातचीत",
          audio: "रीना: कल मेरा जन्मदिन है। शाम सात बजे मेरे घर आओगे? अमित: ज़रूर आऊँगा, पर थोड़ी देर से, आठ बजे तक।",
          prompt: "अमित रीना के घर कब तक पहुँचेगा?",
          opts: ["आठ बजे तक", "सात बजे", "छह बजे", "नौ बजे के बाद"],
        }),
        mc({
          task: "सुनना: मौसम",
          audio: "आज दिल्ली में बहुत गर्मी रहेगी। दोपहर में तापमान बयालीस डिग्री तक जा सकता है, इसलिए बाहर निकलते समय पानी साथ रखें।",
          prompt: "क्या सलाह दी गई है?",
          opts: ["बाहर जाते समय पानी साथ रखें।", "बारिश के लिए छाता लेकर निकलें।", "गरम कपड़े पहनें।", "दोपहर में ज़रूर बाहर जाएँ।"],
        }),
        mc({
          task: "सुनना: दुकान में",
          audio: "ग्राहक: भैया, यह कुर्ता कितने का है? दुकानदार: आठ सौ रुपये का। आज सभी कपड़ों पर दस प्रतिशत की छूट है।",
          prompt: "आज दुकान में क्या ख़ास है?",
          opts: ["सभी कपड़ों पर दस प्रतिशत की छूट", "सिर्फ़ कुर्तों पर बीस प्रतिशत की छूट", "दो कुर्तों के साथ एक मुफ़्त", "कोई छूट नहीं"],
        }),
        mc({
          task: "सुनना: दुकान में",
          audio: "ग्राहक: भैया, यह कुर्ता कितने का है? दुकानदार: आठ सौ रुपये का। आज सभी कपड़ों पर दस प्रतिशत की छूट है।",
          prompt: "दुकानदार कुर्ते का दाम कितना बताता है?",
          opts: ["आठ सौ रुपये", "अठारह सौ रुपये", "आठ हज़ार रुपये", "अस्सी रुपये"],
          explain: "आठ सौ = 800. अठारह सौ = 1.800, आठ हज़ार = 8.000, अस्सी = 80.",
        }),
        mc({
          task: "सुनना: डॉक्टर के पास",
          audio: "डॉक्टर: यह दवा दिन में दो बार खाना खाने के बाद लीजिए, और तीन दिन तक आराम कीजिए।",
          prompt: "दवा कब लेनी है?",
          opts: ["दिन में दो बार, खाने के बाद", "दिन में तीन बार, खाने से पहले", "सिर्फ़ रात को सोने से पहले", "दिन में एक बार, सुबह खाली पेट"],
        }),
        mc({
          task: "सुनना: परिचय",
          audio: "नमस्ते, मैं आयु हूँ। मैं इंडोनेशिया से हूँ और आगरा में हिंदी पढ़ रही हूँ। मुझे यहाँ का खाना बहुत पसंद है, पर गर्मी बिलकुल पसंद नहीं।",
          prompt: "आयु को क्या पसंद नहीं है?",
          opts: ["गर्मी", "यहाँ का खाना", "हिंदी पढ़ना", "आगरा शहर"],
        }),
      ],
    },
    {
      id: "padhna",
      section: "पढ़ना Membaca",
      title: "Membaca: tanda, pesan, iklan, dan catatan harian",
      instructions: "Baca teksnya, lalu pilih jawaban yang sesuai dengan isi teks.",
      minutes: 10,
      questions: [
        mc({
          task: "पढ़ना: सूचना",
          passage: "पुस्तकालय\nसमय: सोमवार से शनिवार, सुबह 9 बजे से शाम 6 बजे तक\nरविवार को बंद\nअंदर मोबाइल फ़ोन पर बात करना मना है।",
          prompt: "पुस्तकालय कब बंद रहता है?",
          opts: ["रविवार को", "सोमवार को", "शनिवार को", "हर दिन शाम 5 बजे के बाद"],
        }),
        mc({
          task: "पढ़ना: सूचना",
          passage: "पुस्तकालय\nसमय: सोमवार से शनिवार, सुबह 9 बजे से शाम 6 बजे तक\nरविवार को बंद\nअंदर मोबाइल फ़ोन पर बात करना मना है।",
          prompt: "पुस्तकालय के अंदर क्या करना मना है?",
          opts: ["मोबाइल फ़ोन पर बात करना", "किताबें पढ़ना", "शनिवार को आना", "सुबह 9 बजे आना"],
          explain: "मना है = dilarang.",
        }),
        mc({
          task: "पढ़ना: संदेश",
          passage: "प्रिय सुनील,\nमैं आज कक्षा में नहीं आ पाऊँगी, क्योंकि मेरी तबीयत ठीक नहीं है। क्या तुम मुझे आज का होमवर्क भेज सकते हो?\nधन्यवाद,\nप्रिया",
          prompt: "प्रिया सुनील से क्या चाहती है?",
          opts: ["कि वह उसे आज का होमवर्क भेजे", "कि वह उसके साथ डॉक्टर के पास चले", "कि वह आज कक्षा में न जाए", "कि वह उसकी किताब लौटा दे"],
        }),
        mc({
          task: "पढ़ना: संदेश",
          passage: "प्रिय सुनील,\nमैं आज कक्षा में नहीं आ पाऊँगी, क्योंकि मेरी तबीयत ठीक नहीं है। क्या तुम मुझे आज का होमवर्क भेज सकते हो?\nधन्यवाद,\nप्रिया",
          prompt: "प्रिया कक्षा में क्यों नहीं आएगी?",
          opts: ["वह बीमार है।", "वह शहर से बाहर है।", "उसे दफ़्तर जाना है।", "आज कक्षा नहीं है।"],
          explain: "तबीयत ठीक नहीं है = tidak enak badan, sakit.",
        }),
        mc({
          task: "पढ़ना: विज्ञापन",
          passage: "किराये के लिए कमरा\nलाजपत नगर में मेट्रो स्टेशन से पाँच मिनट की दूरी पर एक कमरा ख़ाली है। कमरे में पंखा और बिस्तर है, पर रसोई नहीं है। सिर्फ़ छात्राओं के लिए।\nसंपर्क: श्रीमती वर्मा (शाम 5 बजे के बाद)",
          prompt: "यह कमरा किसके लिए है?",
          opts: ["सिर्फ़ छात्राओं के लिए", "सिर्फ़ छात्रों के लिए", "परिवारों के लिए", "किसी के लिए भी"],
          explain: "छात्रा = mahasiswi/siswi (perempuan); jamak oblik: छात्राओं.",
        }),
        mc({
          task: "पढ़ना: विज्ञापन",
          passage: "किराये के लिए कमरा\nलाजपत नगर में मेट्रो स्टेशन से पाँच मिनट की दूरी पर एक कमरा ख़ाली है। कमरे में पंखा और बिस्तर है, पर रसोई नहीं है। सिर्फ़ छात्राओं के लिए।\nसंपर्क: श्रीमती वर्मा (शाम 5 बजे के बाद)",
          prompt: "विज्ञापन के अनुसार कौन-सी बात सही है?",
          opts: ["कमरे में रसोई नहीं है।", "कमरा मेट्रो स्टेशन से बहुत दूर है।", "कमरे में पंखा नहीं है।", "श्रीमती वर्मा से सुबह संपर्क करना है।"],
        }),
        mc({
          task: "पढ़ना: डायरी",
          passage: "पिछले रविवार हम सब ताजमहल देखने गए। हम सुबह छह बजे घर से निकले, क्योंकि दोपहर में वहाँ बहुत भीड़ होती है। ताजमहल सफ़ेद संगमरमर का बना है और सुबह की धूप में बहुत सुंदर लगता है। लौटते समय हमने आगरा का मशहूर पेठा ख़रीदा।",
          prompt: "वे सुबह जल्दी क्यों निकले?",
          opts: ["क्योंकि दोपहर में वहाँ बहुत भीड़ होती है", "क्योंकि ताजमहल दोपहर में बंद होता है", "क्योंकि उन्हें पेठा ख़रीदना था", "क्योंकि शाम को बारिश होने वाली थी"],
        }),
        mc({
          task: "पढ़ना: डायरी",
          passage: "पिछले रविवार हम सब ताजमहल देखने गए। हम सुबह छह बजे घर से निकले, क्योंकि दोपहर में वहाँ बहुत भीड़ होती है। ताजमहल सफ़ेद संगमरमर का बना है और सुबह की धूप में बहुत सुंदर लगता है। लौटते समय हमने आगरा का मशहूर पेठा ख़रीदा।",
          prompt: "लौटते समय उन्होंने क्या किया?",
          opts: ["आगरा का पेठा ख़रीदा", "दोबारा ताजमहल देखा", "होटल में रात बिताई", "संगमरमर का सामान ख़रीदा"],
        }),
        mc({
          task: "पढ़ना: सूचना",
          passage: "सूचना\nकल पानी की पाइपलाइन की मरम्मत के कारण सुबह 10 बजे से दोपहर 2 बजे तक पानी नहीं आएगा। कृपया पहले से पानी भरकर रखें।\n— सोसाइटी प्रबंधन",
          prompt: "निवासियों से क्या करने को कहा गया है?",
          opts: ["पहले से पानी भरकर रखने को", "पाइपलाइन ख़ुद ठीक करने को", "दोपहर में घर से बाहर रहने को", "प्रबंधन को फ़ोन करने को"],
        }),
      ],
    },
    {
      id: "sanrachna",
      section: "भाषा संरचना और प्रयोग",
      title: "Struktur dan penggunaan bahasa",
      instructions: "Pilih bentuk yang benar untuk mengisi bagian yang kosong. Baca penjelasannya setelah menjawab.",
      minutes: 6,
      questions: [
        mc({
          task: "संरचना: ने-रचना",
          prompt: "कल मैंने एक नई किताब ___। (Kemarin saya membeli sebuah buku baru.)",
          opts: ["ख़रीदी", "ख़रीदा", "ख़रीदे", "ख़रीदीं"],
          explain: "Kata kerja transitif bentuk lampau: subjek mendapat ने (मैंने), lalu kata kerja menyesuaikan diri dengan OBJEK, bukan subjek. किताब feminin tunggal, jadi ख़रीदी. ख़रीदीं untuk objek feminin jamak (किताबें).",
        }),
        mc({
          task: "संरचना: लिंग",
          prompt: "मेरी छोटी बहन कल स्कूल नहीं ___। (Adik perempuan saya kemarin tidak pergi ke sekolah.)",
          opts: ["गई", "गया", "गए", "गईं"],
          explain: "जाना intransitif, jadi tidak memakai ने; kata kerja ikut subjek. बहन feminin tunggal, maka गई. गया maskulin tunggal, गए maskulin jamak/hormat, गईं feminin jamak.",
        }),
        mc({
          task: "संरचना: परसर्ग",
          prompt: "मुझे चाय ___ ज़्यादा कॉफ़ी पसंद है। (Saya lebih suka kopi daripada teh.)",
          opts: ["से", "में", "को", "पर"],
          explain: "Perbandingan memakai से: X से ज़्यादा Y = Y lebih daripada X. मुझे ... पसंद है = saya suka.",
        }),
        mc({
          task: "संरचना: आदरसूचक आप",
          prompt: "आप कहाँ ___ हैं? (Anda tinggal di mana?)",
          opts: ["रहते", "रहता", "रहो", "रहना"],
          explain: "आप (Anda, hormat) selalu memakai bentuk jamak walaupun untuk satu orang: आप रहते हैं. Bila lawan bicara perempuan: आप रहती हैं. रहता dipakai untuk मैं/वह laki-laki, रहो untuk तुम.",
        }),
        gap({
          task: "संरचना: रिक्त स्थान",
          prompt: "रिक्त स्थान भरिए।",
          text: "मेरा नाम अजय है। मैं एक बैंक [0] काम करता हूँ। मेरे पिता जी [1] दो भाई हैं। मुझे हिंदी गाने बहुत अच्छे [2] हैं।",
          gaps: [
            ["में", "को", "पर", "का"],
            ["के", "का", "की", "को"],
            ["लगते", "लगता", "लगती", "लगतीं"],
          ],
          explain: "[0] बैंक में काम करना = bekerja di bank. [1] Kepemilikan kerabat memakai के: पिता जी के दो भाई हैं (ayah punya dua saudara laki-laki). [2] Dalam pola मुझे ... अच्छा लगना, kata kerja ikut benda yang disukai: गाने maskulin jamak, jadi अच्छे लगते हैं.",
        }),
        mc({
          task: "संरचना: भविष्यत् काल",
          prompt: "हम लोग अगले साल भारत ___। (Kami akan pergi ke India tahun depan.)",
          opts: ["जाएँगे", "जाएगा", "जाएगी", "गए"],
          explain: "Kala mendatang untuk हम (jamak): जाएँगे. जाएगा/जाएगी untuk orang ketiga tunggal; गए bentuk lampau, tidak cocok dengan अगले साल (tahun depan).",
        }),
      ],
    },
    {
      id: "likhit",
      section: "लिखित अभिव्यक्ति",
      title: "Ekspresi tulis: pesan kepada teman",
      instructions: "Tulis pesan sesuai tugas. Gunakan huruf Devanagari.",
      minutes: 15,
      questions: [
        {
          type: "write",
          task: "लिखित अभिव्यक्ति: संदेश",
          prompt: "आप अगले हफ़्ते आगरा जा रहे हैं। अपने भारतीय दोस्त राहुल को एक छोटा संदेश लिखिए (लगभग 40–50 शब्द): बताइए कि आप कब पहुँचेंगे, कहाँ रुकेंगे, और उससे मिलने का समय पूछिए।",
          minWords: 35,
          maxWords: 65,
          minutes: 15,
          checklist: [
            "Salam pembuka (प्रिय राहुल, नमस्ते) dan penutup (तुम्हारा दोस्त/तुम्हारी दोस्त).",
            "Kapan tiba: hari dan jam, dengan kala mendatang (पहुँचूँगा/पहुँचूँगी).",
            "Tempat menginap (रुकूँगा/रुकूँगी).",
            "Pertanyaan untuk bertemu (क्या तुम ... ख़ाली हो?).",
            "Kata kerja sesuai gender diri sendiri secara konsisten.",
          ],
          model:
            "प्रिय राहुल,\nनमस्ते! मैं अगले शनिवार को आगरा आ रहा हूँ। मेरी ट्रेन सुबह दस बजे पहुँचेगी। मैं ताजगंज के पास एक छोटे होटल में दो दिन रुकूँगा। क्या तुम रविवार को ख़ाली हो? हम साथ में खाना खा सकते हैं और शहर घूम सकते हैं। जल्दी जवाब देना।\nतुम्हारा दोस्त,\nबुदी",
        },
      ],
    },
    {
      id: "maukhik",
      section: "मौखिक अभिव्यक्ति",
      title: "Ekspresi lisan: memperkenalkan diri",
      instructions: "Siapkan jawaban, lalu bicaralah dengan suara jelas. Rekam bila bisa, lalu periksa dengan daftar periksa.",
      minutes: 3,
      questions: [
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: परिचय",
          prompt: "अपने परिवार और अपनी दिनचर्या के बारे में बताइए: परिवार में कौन-कौन है, वे क्या करते हैं, और आप रोज़ क्या-क्या करते हैं।",
          prepSeconds: 30,
          speakSeconds: 60,
          checklist: [
            "Menyebut jumlah dan anggota keluarga (मेरे परिवार में ... लोग हैं).",
            "Pekerjaan anggota keluarga dengan bentuk hormat (मेरे पिता जी ... करते हैं).",
            "Tiga kegiatan harian dengan kala kini kebiasaan (उठता/उठती हूँ, जाता/जाती हूँ).",
            "Keterangan waktu: सुबह, शाम को, रात को, छुट्टी के दिन.",
          ],
          model:
            "मेरे परिवार में पाँच लोग हैं: मेरे माता-पिता, मेरा बड़ा भाई, मेरी छोटी बहन और मैं। मेरे पिता जी बैंक में काम करते हैं और मेरी माँ अध्यापिका हैं। मैं रोज़ सुबह छह बजे उठता हूँ, नाश्ता करता हूँ और बस से कॉलेज जाता हूँ। शाम को मैं थोड़ी देर फ़ुटबॉल खेलता हूँ और रात को हिंदी पढ़ता हूँ। छुट्टी के दिन हम सब मिलकर खाना खाते हैं।",
        },
      ],
    },
  ],
};

/* ---------------------------------- B1 ---------------------------------- */

const b1: Exam = {
  id: "hindi-b1",
  lang: "hindi",
  name: "Latihan kemahiran Hindi B1",
  fullName: "Latihan bergaya CEFR B1, merujuk program Kendriya Hindi Sansthan",
  org: ORG,
  level: "B1 (patokan CEFR, tidak resmi)",
  about: `${ABOUT_BASE} Latihan B1 ini untuk pemelajar yang mulai mandiri: memahami pengumuman bandara, menelepon klinik, membaca email dan artikel pendek, serta menulis surat pribadi tentang pengalaman dan rencana.`,
  format: fmt(
    "Menceritakan pengalaman, festival, dan rencana; menjawab pertanyaan lanjutan",
    "Surat atau email pribadi (sekitar 80–100 kata)",
    "ने dengan objek berpartikel को, kalimat bersyarat, refleksif अपना, kata kerja पड़ना",
    "Pengumuman, dialog 3–5 kalimat, email, artikel pendek, iklan lowongan, opini forum",
  ),
  scoring: SCORING,
  tips: [
    "Bila objek memakai को (मैंने बच्ची को बुलाया), kata kerja kembali ke bentuk maskulin tunggal -आ, apa pun gender objeknya.",
    "अपना dipakai bila pemilik sama dengan subjek kalimat: राम ने अपने भाई को ... (saudaranya Ram sendiri).",
    "Dalam surat pribadi, tetapkan satu sapaan (तुम atau आप) dan pakai bentuk kata kerja yang sesuai sampai akhir.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "sunna",
      section: "सुनना Menyimak",
      title: "Menyimak: pengumuman dan dialog",
      instructions: "Dengarkan audionya, lalu pilih jawaban yang paling tepat.",
      minutes: 9,
      questions: [
        mc({
          task: "सुनना: घोषणा",
          audio: "कृपया ध्यान दें। जकार्ता से दिल्ली आने वाली उड़ान संख्या तीन सौ बारह ख़राब मौसम के कारण लगभग दो घंटे देर से पहुँचेगी। यात्रियों को लेने आए लोगों से अनुरोध है कि वे आगमन कक्ष में प्रतीक्षा करें। अधिक जानकारी के लिए सूचना काउंटर पर संपर्क करें।",
          prompt: "उड़ान देर से क्यों पहुँचेगी?",
          opts: ["ख़राब मौसम के कारण", "तकनीकी ख़राबी के कारण", "यात्रियों की देरी के कारण", "हवाई अड्डे पर भीड़ के कारण"],
        }),
        mc({
          task: "सुनना: घोषणा",
          audio: "कृपया ध्यान दें। जकार्ता से दिल्ली आने वाली उड़ान संख्या तीन सौ बारह ख़राब मौसम के कारण लगभग दो घंटे देर से पहुँचेगी। यात्रियों को लेने आए लोगों से अनुरोध है कि वे आगमन कक्ष में प्रतीक्षा करें। अधिक जानकारी के लिए सूचना काउंटर पर संपर्क करें।",
          prompt: "यात्रियों को लेने आए लोगों से क्या अनुरोध किया गया है?",
          opts: ["आगमन कक्ष में प्रतीक्षा करने का", "घर लौट जाने का", "सूचना काउंटर पर टिकट ख़रीदने का", "दो घंटे बाद फ़ोन करने का"],
        }),
        mc({
          task: "सुनना: फ़ोन पर बातचीत",
          audio: "अनिल: नमस्ते, मुझे डॉक्टर शर्मा से मिलना है। क्या आज शाम का समय मिल सकता है? रिसेप्शनिस्ट: माफ़ कीजिए, आज शाम सब भरा हुआ है। आप कल सुबह साढ़े दस बजे या परसों शाम पाँच बजे आ सकते हैं। अनिल: सुबह मेरा दफ़्तर होता है, इसलिए परसों शाम ठीक रहेगी। रिसेप्शनिस्ट: ठीक है, आपका नाम लिख लिया है।",
          prompt: "अनिल डॉक्टर से कब मिलेगा?",
          opts: ["परसों शाम पाँच बजे", "कल सुबह साढ़े दस बजे", "आज शाम", "कल शाम पाँच बजे"],
        }),
        mc({
          task: "सुनना: फ़ोन पर बातचीत",
          audio: "अनिल: नमस्ते, मुझे डॉक्टर शर्मा से मिलना है। क्या आज शाम का समय मिल सकता है? रिसेप्शनिस्ट: माफ़ कीजिए, आज शाम सब भरा हुआ है। आप कल सुबह साढ़े दस बजे या परसों शाम पाँच बजे आ सकते हैं। अनिल: सुबह मेरा दफ़्तर होता है, इसलिए परसों शाम ठीक रहेगी। रिसेप्शनिस्ट: ठीक है, आपका नाम लिख लिया है।",
          prompt: "अनिल ने सुबह का समय क्यों नहीं चुना?",
          opts: ["क्योंकि सुबह उसका दफ़्तर होता है", "क्योंकि सुबह डॉक्टर नहीं होते", "क्योंकि वह सुबह देर से उठता है", "क्योंकि सुबह क्लिनिक बंद रहता है"],
        }),
        mc({
          task: "सुनना: दोस्तों की बातचीत",
          audio: "नेहा: इस शनिवार को फ़िल्म देखने चलें? करण: शनिवार को मेरी बुआ की शादी है, मैं नहीं आ पाऊँगा। रविवार कैसा रहेगा? नेहा: रविवार को मुझे दोपहर तक काम है, पर शाम का शो देख सकते हैं। करण: ठीक है, फिर रविवार शाम सात बजे वाला शो।",
          prompt: "करण शनिवार को क्यों नहीं जा सकता?",
          opts: ["उसकी बुआ की शादी है", "उसे दफ़्तर जाना है", "उसकी तबीयत ख़राब है", "उसके पास टिकट के पैसे नहीं हैं"],
        }),
        mc({
          task: "सुनना: दोस्तों की बातचीत",
          audio: "नेहा: इस शनिवार को फ़िल्म देखने चलें? करण: शनिवार को मेरी बुआ की शादी है, मैं नहीं आ पाऊँगा। रविवार कैसा रहेगा? नेहा: रविवार को मुझे दोपहर तक काम है, पर शाम का शो देख सकते हैं। करण: ठीक है, फिर रविवार शाम सात बजे वाला शो।",
          prompt: "दोनों फ़िल्म कब देखेंगे?",
          opts: ["रविवार शाम", "शनिवार शाम", "रविवार दोपहर", "शनिवार दोपहर"],
        }),
        mc({
          task: "सुनना: यातायात समाचार",
          audio: "अब शहर की यातायात जानकारी। एमजी रोड पर एक बस ख़राब होने के कारण लंबा जाम लगा है। पुलिस ने गाड़ियों को रिंग रोड से जाने की सलाह दी है। मेट्रो सेवाएँ सामान्य रूप से चल रही हैं।",
          prompt: "पुलिस ने क्या सलाह दी है?",
          opts: ["रिंग रोड से जाने की", "मेट्रो के बजाय बस लेने की", "एमजी रोड से ही जाने की", "घर से बाहर न निकलने की"],
        }),
        mc({
          task: "सुनना: यातायात समाचार",
          audio: "अब शहर की यातायात जानकारी। एमजी रोड पर एक बस ख़राब होने के कारण लंबा जाम लगा है। पुलिस ने गाड़ियों को रिंग रोड से जाने की सलाह दी है। मेट्रो सेवाएँ सामान्य रूप से चल रही हैं।",
          prompt: "मेट्रो के बारे में क्या बताया गया?",
          opts: ["मेट्रो सामान्य रूप से चल रही है।", "मेट्रो बंद है।", "मेट्रो देर से चल रही है।", "मेट्रो में बहुत भीड़ है।"],
        }),
        mc({
          task: "सुनना: फ़ोन संदेश",
          audio: "नमस्ते मैडम, मैं सुविधा कूरियर से बोल रहा हूँ। आपका पार्सल आज दोपहर पहुँचाना था, पर घर पर कोई नहीं मिला। हम कल फिर आएँगे। अगर कल भी आप घर पर नहीं होंगी, तो पार्सल हमारे दफ़्तर से ले जाइए।",
          prompt: "अगर कल भी कोई घर पर न मिला, तो क्या करना होगा?",
          opts: ["पार्सल कूरियर के दफ़्तर से लेना होगा", "पार्सल वापस भेज दिया जाएगा", "पार्सल पड़ोसी को दे दिया जाएगा", "कूरियर परसों फिर आएगा"],
        }),
      ],
    },
    {
      id: "padhna",
      section: "पढ़ना Membaca",
      title: "Membaca: email, pemberitahuan, artikel, iklan, forum",
      instructions: "Baca teksnya, lalu pilih jawaban yang sesuai dengan isi teks.",
      minutes: 12,
      questions: [
        mc({
          task: "पढ़ना: ईमेल",
          passage:
            "विषय: हिंदी कक्षाओं के बारे में जानकारी\n\nआदरणीय महोदय,\nमैंने आपकी वेबसाइट पर शाम की हिंदी कक्षाओं के बारे में पढ़ा। मैं बांडुंग की रहने वाली हूँ और पिछले छह महीनों से ऑनलाइन हिंदी सीख रही हूँ। अगले महीने से मैं दिल्ली में नौकरी शुरू करूँगी, इसलिए मुझे बोलचाल की हिंदी में सुधार करना है। कृपया बताइए कि कक्षाएँ हफ़्ते में कितने दिन होती हैं और क्या शुरू करने से पहले कोई स्तर-परीक्षा देनी होगी।\n\nधन्यवाद सहित,\nसिंता",
          prompt: "सिंता ने यह ईमेल क्यों लिखा?",
          opts: ["हिंदी कक्षाओं की जानकारी लेने के लिए", "नौकरी के लिए आवेदन करने के लिए", "कक्षा की फ़ीस वापस माँगने के लिए", "अपनी ऑनलाइन कक्षा रद्द करने के लिए"],
        }),
        mc({
          task: "पढ़ना: ईमेल",
          passage:
            "विषय: हिंदी कक्षाओं के बारे में जानकारी\n\nआदरणीय महोदय,\nमैंने आपकी वेबसाइट पर शाम की हिंदी कक्षाओं के बारे में पढ़ा। मैं बांडुंग की रहने वाली हूँ और पिछले छह महीनों से ऑनलाइन हिंदी सीख रही हूँ। अगले महीने से मैं दिल्ली में नौकरी शुरू करूँगी, इसलिए मुझे बोलचाल की हिंदी में सुधार करना है। कृपया बताइए कि कक्षाएँ हफ़्ते में कितने दिन होती हैं और क्या शुरू करने से पहले कोई स्तर-परीक्षा देनी होगी।\n\nधन्यवाद सहित,\nसिंता",
          prompt: "ईमेल के अनुसार कौन-सी बात सही है?",
          opts: ["सिंता अगले महीने दिल्ली में काम शुरू करेगी।", "सिंता ने अभी हिंदी सीखना शुरू नहीं किया है।", "सिंता दिल्ली की रहने वाली है।", "सिंता को लिखने की हिंदी में सुधार करना है।"],
        }),
        mc({
          task: "पढ़ना: सूचना",
          passage: "छात्रावास सूचना\nसभी छात्र-छात्राओं को सूचित किया जाता है कि परीक्षा के दिनों में पुस्तकालय रात ग्यारह बजे तक खुला रहेगा। भोजनालय का समय पहले जैसा ही रहेगा। रात दस बजे के बाद छात्रावास में बाहरी व्यक्तियों का आना मना है।\n— वार्डन",
          prompt: "परीक्षा के दिनों में क्या बदलेगा?",
          opts: ["पुस्तकालय देर रात तक खुला रहेगा", "भोजनालय का समय बदल जाएगा", "बाहरी लोग रात में आ सकेंगे", "पुस्तकालय सुबह जल्दी खुलेगा"],
        }),
        mc({
          task: "पढ़ना: लेख",
          passage:
            "पिछले कुछ वर्षों में कई भारतीय शहरों में साइकिल चलाने वालों की संख्या बढ़ी है। कुछ लोग पेट्रोल का ख़र्च बचाने के लिए साइकिल चलाते हैं, तो कुछ अपनी सेहत के लिए। कई शहरों में अब साइकिल किराये पर देने की सुविधा भी है: मोबाइल ऐप से साइकिल खोलिए, चलाइए और किसी दूसरे स्टैंड पर छोड़ दीजिए। फिर भी समस्याएँ कम नहीं हैं। सड़कों पर साइकिल के लिए अलग रास्ते बहुत कम हैं, और गर्मियों में तेज़ धूप के कारण लंबी दूरी तय करना मुश्किल होता है।",
          prompt: "लेख के अनुसार लोग साइकिल क्यों चलाते हैं?",
          opts: ["ख़र्च बचाने और सेहत के लिए", "क्योंकि शहरों में बसें बंद हो गई हैं", "क्योंकि कार चलाने पर रोक लग गई है", "क्योंकि साइकिल के लिए अलग रास्ते बहुत हैं"],
        }),
        mc({
          task: "पढ़ना: लेख",
          passage:
            "पिछले कुछ वर्षों में कई भारतीय शहरों में साइकिल चलाने वालों की संख्या बढ़ी है। कुछ लोग पेट्रोल का ख़र्च बचाने के लिए साइकिल चलाते हैं, तो कुछ अपनी सेहत के लिए। कई शहरों में अब साइकिल किराये पर देने की सुविधा भी है: मोबाइल ऐप से साइकिल खोलिए, चलाइए और किसी दूसरे स्टैंड पर छोड़ दीजिए। फिर भी समस्याएँ कम नहीं हैं। सड़कों पर साइकिल के लिए अलग रास्ते बहुत कम हैं, और गर्मियों में तेज़ धूप के कारण लंबी दूरी तय करना मुश्किल होता है।",
          prompt: "किराये की साइकिल के बारे में कौन-सी बात सही है?",
          opts: ["उसे किसी दूसरे स्टैंड पर छोड़ा जा सकता है।", "उसे उसी स्टैंड पर लौटाना पड़ता है।", "वह केवल गर्मियों में मिलती है।", "उसके लिए मोबाइल ऐप की ज़रूरत नहीं होती।"],
        }),
        mc({
          task: "पढ़ना: विज्ञापन",
          passage: "आवश्यकता है\nजयपुर के एक होटल को पर्यटकों की मदद के लिए दो सहायकों की ज़रूरत है। उम्मीदवार को हिंदी और अंग्रेज़ी आनी चाहिए; कोई तीसरी विदेशी भाषा जानने वालों को प्राथमिकता दी जाएगी। काम हफ़्ते में छह दिन, शिफ़्टों में। रहने की व्यवस्था होटल की ओर से। आवेदन ईमेल से भेजें।",
          prompt: "किन उम्मीदवारों को प्राथमिकता मिलेगी?",
          opts: ["जो कोई तीसरी विदेशी भाषा जानते हैं", "जो जयपुर के रहने वाले हैं", "जिनके पास अपना घर है", "जो सिर्फ़ हिंदी जानते हैं"],
        }),
        mc({
          task: "पढ़ना: विज्ञापन",
          passage: "आवश्यकता है\nजयपुर के एक होटल को पर्यटकों की मदद के लिए दो सहायकों की ज़रूरत है। उम्मीदवार को हिंदी और अंग्रेज़ी आनी चाहिए; कोई तीसरी विदेशी भाषा जानने वालों को प्राथमिकता दी जाएगी। काम हफ़्ते में छह दिन, शिफ़्टों में। रहने की व्यवस्था होटल की ओर से। आवेदन ईमेल से भेजें।",
          prompt: "इस नौकरी के बारे में कौन-सी बात सही है?",
          opts: ["होटल रहने की जगह देगा।", "काम हफ़्ते में पाँच दिन है।", "आवेदन डाक से भेजना है।", "तीन सहायकों की ज़रूरत है।"],
        }),
        mc({
          task: "पढ़ना: राय",
          passage: "विषय: ऑनलाइन कक्षाएँ, आपकी राय?\nराजेश: ऑनलाइन पढ़ाई से आने-जाने का समय बचता है, पर घर पर मेरा ध्यान बार-बार भटकता है।\nफ़ातिमा: मैं एक गाँव में रहती हूँ। ऑनलाइन कक्षाओं की वजह से ही मैं शहर के अच्छे अध्यापकों से पढ़ पा रही हूँ।",
          prompt: "राजेश को ऑनलाइन पढ़ाई में क्या परेशानी है?",
          opts: ["घर पर ध्यान लगाना मुश्किल है", "इंटरनेट बहुत महँगा है", "आने-जाने में ज़्यादा समय लगता है", "अध्यापक अच्छे नहीं हैं"],
        }),
        mc({
          task: "पढ़ना: राय",
          passage: "विषय: ऑनलाइन कक्षाएँ, आपकी राय?\nराजेश: ऑनलाइन पढ़ाई से आने-जाने का समय बचता है, पर घर पर मेरा ध्यान बार-बार भटकता है।\nफ़ातिमा: मैं एक गाँव में रहती हूँ। ऑनलाइन कक्षाओं की वजह से ही मैं शहर के अच्छे अध्यापकों से पढ़ पा रही हूँ।",
          prompt: "फ़ातिमा ऑनलाइन कक्षाओं को क्यों पसंद करती है?",
          opts: ["क्योंकि गाँव में रहकर भी वह अच्छे अध्यापकों से पढ़ सकती है", "क्योंकि उसे शहर जाना पसंद नहीं", "क्योंकि ऑनलाइन कक्षाएँ मुफ़्त हैं", "क्योंकि घर पर उसका ध्यान कभी नहीं भटकता"],
        }),
      ],
    },
    {
      id: "sanrachna",
      section: "भाषा संरचना और प्रयोग",
      title: "Struktur dan penggunaan bahasa",
      instructions: "Pilih bentuk yang benar. Baca penjelasannya setelah menjawab.",
      minutes: 7,
      questions: [
        mc({
          task: "संरचना: ने-रचना",
          prompt: "हमने बाज़ार से कुछ साड़ियाँ ___।",
          opts: ["ख़रीदीं", "ख़रीदी", "ख़रीदे", "ख़रीदा"],
          explain: "Dengan ने, kata kerja ikut objek tanpa को. साड़ियाँ feminin jamak, jadi ख़रीदीं (dengan bindu penanda jamak). ख़रीदी untuk satu साड़ी, ख़रीदे untuk objek maskulin jamak.",
        }),
        mc({
          task: "संरचना: ने और को",
          prompt: "माँ ने रोती हुई बच्ची को पास ___।",
          opts: ["बुलाया", "बुलाई", "बुलाईं", "बुलाए"],
          explain: "Bila objek diberi को (बच्ची को), kata kerja tidak lagi ikut objek maupun subjek; ia kembali ke bentuk netral maskulin tunggal: बुलाया. Bandingkan: माँ ने चिट्ठी लिखी (objek tanpa को, ikut चिट्ठी).",
        }),
        mc({
          task: "संरचना: शर्त",
          prompt: "अगर कल बारिश ___, तो हम घर पर ही रहेंगे।",
          opts: ["हुई", "हुआ", "होता", "होती"],
          explain: "Syarat yang mungkin terjadi di masa depan sering memakai bentuk lampau: अगर बारिश हुई, तो ... रहेंगे (bentuk होगी juga lazim). बारिश feminin, jadi हुआ/होता salah. होती dipakai untuk pengandaian yang tidak nyata (अगर बारिश होती, तो हम रहते), tidak cocok dengan रहेंगे.",
        }),
        mc({
          task: "संरचना: परसर्ग",
          prompt: "यह तोहफ़ा मैं अपनी माँ ___ लाया हूँ।",
          opts: ["के लिए", "के बारे में", "के ऊपर", "के बाद"],
          explain: "के लिए = untuk. के बारे में = tentang, के ऊपर = di atas, के बाद = setelah; ketiganya tidak cocok dengan makna membawakan hadiah.",
        }),
        mc({
          task: "संरचना: अपना",
          prompt: "राम ने ___ भाई को चिट्ठी लिखी। (भाई = राम का ही भाई)",
          opts: ["अपने", "उसके", "अपना", "उसका"],
          explain: "Bila pemilik sama dengan subjek (राम), dipakai अपना, bukan उसका. Karena भाई diikuti को (bentuk oblik), अपना berubah menjadi अपने. उसके भाई berarti saudara orang lain.",
        }),
        gap({
          task: "संरचना: रिक्त स्थान",
          prompt: "रिक्त स्थान भरिए (वक्ता पुरुष है)।",
          text: "जब मैं स्टेशन [0], तब तक गाड़ी जा चुकी थी। मुझे अगली गाड़ी के लिए दो घंटे इंतज़ार [1] पड़ा। तब से मैं हमेशा समय से पहले घर से [2] हूँ।",
          gaps: [
            ["पहुँचा", "पहुँचे", "पहुँचता", "पहुँचूँ"],
            ["करना", "करने", "करता", "किया"],
            ["निकलता", "निकला", "निकलूँगा", "निकलना"],
          ],
          explain: "[0] पहुँचना intransitif, tanpa ने; subjek मैं laki-laki, jadi पहुँचा. [1] Infinitif + पड़ना = terpaksa: मुझे इंतज़ार करना पड़ा. [2] Kebiasaan sejak saat itu memakai kala kini kebiasaan: निकलता हूँ.",
        }),
      ],
    },
    {
      id: "likhit",
      section: "लिखित अभिव्यक्ति",
      title: "Ekspresi tulis: surat pribadi",
      instructions: "Tulis surat sesuai tugas. Perhatikan sapaan, kala, dan persesuaian gender.",
      minutes: 25,
      questions: [
        {
          type: "write",
          task: "लिखित अभिव्यक्ति: व्यक्तिगत पत्र",
          prompt: "आपके भारतीय मित्र अंकित ने आपको अपनी शादी में बुलाया है, लेकिन आप नहीं जा सकते। उसे एक पत्र लिखिए (लगभग 80–100 शब्द): बधाई दीजिए, न आ पाने का कारण बताइए, बताइए कि आपने क्या भेजा है, और मिलने का कोई दूसरा अवसर सुझाइए।",
          minWords: 75,
          maxWords: 120,
          minutes: 25,
          checklist: [
            "Sapaan dan penutup surat pribadi (प्रिय अंकित, ... तुम्हारा दोस्त/तुम्हारी दोस्त).",
            "Ucapan selamat dan alasan tidak bisa datang (इसलिए, क्योंकि).",
            "Kalimat lampau dengan ने yang benar (मैंने तोहफ़ा भेजा है).",
            "Usul bertemu di lain waktu dengan kala mendatang.",
            "Sapaan तुम dipakai konsisten sampai akhir.",
          ],
          model:
            "प्रिय अंकित,\nतुम्हारी शादी का निमंत्रण पाकर मुझे बहुत ख़ुशी हुई। बधाई हो! मैं सच में आना चाहता था, लेकिन उन्हीं दिनों जकार्ता में मेरी विश्वविद्यालय की अंतिम परीक्षाएँ हैं, इसलिए मैं भारत नहीं आ पाऊँगा। मुझे इस बात का बहुत अफ़सोस है। मैंने तुम दोनों के लिए एक छोटा-सा तोहफ़ा डाक से भेजा है; उम्मीद है कि वह शादी से पहले पहुँच जाएगा। अगले साल मार्च में मैं दिल्ली आने की सोच रहा हूँ। तब हम ज़रूर मिलेंगे और तुम मुझे भाभी से मिलवाना। शादी की तस्वीरें भेजना मत भूलना।\nढेर सारी शुभकामनाओं के साथ,\nतुम्हारा दोस्त,\nरीज़ा",
        },
      ],
    },
    {
      id: "maukhik",
      section: "मौखिक अभिव्यक्ति",
      title: "Ekspresi lisan: menceritakan festival",
      instructions: "Siapkan poin-poin selama waktu persiapan, lalu bicara tanpa membaca naskah.",
      minutes: 4,
      questions: [
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: वर्णन",
          prompt: "अपने देश के किसी त्योहार के बारे में बताइए: वह कब मनाया जाता है, लोग क्या करते हैं, और आपको उसमें सबसे अच्छा क्या लगता है। भारत के किसी त्योहार से तुलना भी कीजिए।",
          prepSeconds: 60,
          speakSeconds: 120,
          checklist: [
            "Pembuka yang menyebut nama festival.",
            "Bentuk pasif sederhana (मनाया जाता है, बनाए जाते हैं).",
            "Urutan kegiatan dengan penghubung (सुबह, फिर, इसके बाद).",
            "Pendapat pribadi (मुझे सबसे अच्छा यह लगता है कि ...).",
            "Perbandingan dengan festival India (भी, समानता, अंतर).",
          ],
          model:
            "मैं इंडोनेशिया के सबसे बड़े त्योहार, लेबरान, यानी ईद के बारे में बताना चाहता हूँ। यह रमज़ान के महीने के बाद मनाया जाता है। इस समय लाखों लोग शहरों से अपने गाँव लौटते हैं, जिसे हम 'मुदिक' कहते हैं। सुबह लोग नमाज़ पढ़ते हैं, फिर बड़ों से माफ़ी माँगते हैं और रिश्तेदारों के घर जाते हैं। घरों में केतुपत और ओपोर अयाम जैसे पकवान बनते हैं। मुझे सबसे अच्छा यह लगता है कि पूरा परिवार एक साथ इकट्ठा होता है। भारत में दिवाली पर भी लोग अपने घर लौटते हैं और मिठाइयाँ बाँटते हैं, इसलिए मुझे दोनों त्योहारों में काफ़ी समानता दिखती है।",
        },
      ],
    },
  ],
};

/* ---------------------------------- B2 ---------------------------------- */

const ERICKSHAW =
  "शहर में ई-रिक्शा पर नए नियम\nनगर निगम ने पुराने शहर की तंग गलियों में बढ़ते जाम को देखते हुए ई-रिक्शा के लिए नए नियम लागू किए हैं। अब हर ई-रिक्शा का पंजीकरण अनिवार्य होगा और चालकों को निगम द्वारा तय किए गए मार्गों पर ही चलना होगा। बिना पंजीकरण के चलने वाले वाहनों को ज़ब्त किया जा सकता है। ई-रिक्शा चालक संघ ने नियमों का विरोध करते हुए कहा है कि तय मार्गों से उनकी कमाई घटेगी, क्योंकि सवारियाँ अक्सर गलियों के भीतर तक जाना चाहती हैं। वहीं, स्थानीय दुकानदारों ने इस फ़ैसले का स्वागत किया है। निगम का कहना है कि तीन महीने बाद नियमों की समीक्षा की जाएगी।";

const HINGLISH =
  "संपादकीय: हिंग्लिश से डर क्यों?\nआजकल अक्सर यह शिकायत सुनाई देती है कि युवा पीढ़ी शुद्ध हिंदी नहीं बोलती और उसकी भाषा में अंग्रेज़ी शब्दों की भरमार है। पर भाषा कोई संग्रहालय में रखी वस्तु नहीं है; वह लोगों की ज़रूरतों के साथ बदलती है। हिंदी ने सदियों से फ़ारसी, अरबी और पुर्तगाली जैसी भाषाओं से शब्द लिए हैं, और 'किताब', 'दुकान' या 'चाबी' जैसे शब्द आज किसी को विदेशी नहीं लगते। चिंता की बात मिश्रण नहीं, बल्कि यह है कि बहुत-से विद्यार्थी हिंदी में एक साफ़-सुथरा अनुच्छेद तक नहीं लिख पाते। इसलिए ज़रूरत भाषा की 'शुद्धता' की पहरेदारी की नहीं, बल्कि पढ़ने-लिखने की आदत को बढ़ावा देने की है।";

const COMPLAINT =
  "सेवा में,\nप्रबंधक महोदय,\nग्राहक सेवा विभाग, सुगम इलेक्ट्रॉनिक्स\n\nविषय: ख़राब वॉशिंग मशीन बदलने हेतु\n\nमहोदय,\nमैंने इसी महीने की तीन तारीख़ को आपकी कंपनी की ऑनलाइन दुकान से एक वॉशिंग मशीन मँगवाई थी। पहली बार चलाते ही मशीन से पानी रिसने लगा। मैंने उसी दिन आपके हेल्पलाइन नंबर पर शिकायत दर्ज कराई, किंतु दस दिन बीत जाने के बाद भी कोई तकनीशियन नहीं आया। मशीन अभी वारंटी के अंतर्गत है। अतः आपसे निवेदन है कि इसे शीघ्र बदला जाए, अन्यथा मुझे उपभोक्ता फ़ोरम का दरवाज़ा खटखटाना पड़ेगा।\n\nभवदीय,\nअर्जुन मेहता";

const b2: Exam = {
  id: "hindi-b2",
  lang: "hindi",
  name: "Latihan kemahiran Hindi B2",
  fullName: "Latihan bergaya CEFR B2, merujuk program Kendriya Hindi Sansthan",
  org: ORG,
  level: "B2 (patokan CEFR, tidak resmi)",
  about: `${ABOUT_BASE} Latihan B2 ini untuk pemelajar yang mengikuti berita, wawancara, dan editorial berbahasa Hindi, menulis surat resmi kepada redaksi, serta berargumen tentang isu sosial dengan register yang lebih formal.`,
  format: fmt(
    "Presentasi pendapat dengan argumen pro dan kontra, bermain peran dalam situasi resmi",
    "Surat resmi atau surat pembaca (sekitar 150–200 kata)",
    "Kalimat pasif dengan द्वारा, kata kerja लाना tanpa ने, चाहिए था, -ते ही, kosakata formal",
    "Berita, wawancara, rapat kantor, editorial, surat keluhan, pengumuman resmi",
  ),
  scoring: SCORING,
  tips: [
    "Berita dan surat resmi memakai kosakata Sanskrit formal: अनिवार्य, निवेदन, शीघ्र, अतः, किंतु. Kenali padanannya dalam bahasa sehari-hari (ज़रूरी, गुज़ारिश, जल्दी, इसलिए, लेकिन).",
    "Ingat kata kerja yang tidak memakai ने walau berobjek: लाना (ले + आना), भूलना, dan kata kerja majemuk dengan जाना atau पड़ना sebagai pembantu.",
    "Pada soal 'कौन-सी बात सही नहीं है', cocokkan setiap opsi dengan teks satu per satu; tiga opsi pasti disebut di teks.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "sunna",
      section: "सुनना Menyimak",
      title: "Menyimak: berita, wawancara, rapat",
      instructions: "Dengarkan audionya, lalu pilih jawaban yang paling tepat.",
      minutes: 10,
      questions: [
        mc({
          task: "सुनना: समाचार",
          audio: "नमस्कार, मुख्य समाचार। राज्य सरकार ने घोषणा की है कि अगले शैक्षिक सत्र से सभी सरकारी विद्यालयों में कक्षा छह से कंप्यूटर शिक्षा अनिवार्य होगी। शिक्षा मंत्री ने बताया कि इसके लिए दो हज़ार नए शिक्षकों की भर्ती की जाएगी। ग्रामीण क्षेत्रों के विद्यालयों में पहले चरण में सौर ऊर्जा से चलने वाली कंप्यूटर प्रयोगशालाएँ बनाई जाएँगी, क्योंकि वहाँ बिजली की आपूर्ति नियमित नहीं है। विपक्ष ने योजना का स्वागत तो किया, पर यह सवाल भी उठाया कि इसके लिए धन कहाँ से आएगा।",
          prompt: "ग्रामीण विद्यालयों में सौर ऊर्जा वाली प्रयोगशालाएँ क्यों बनाई जाएँगी?",
          opts: ["क्योंकि वहाँ बिजली नियमित रूप से नहीं मिलती", "क्योंकि सौर ऊर्जा सबसे सस्ती है", "क्योंकि विपक्ष ने इसकी माँग की थी", "क्योंकि वहाँ शिक्षकों की कमी है"],
        }),
        mc({
          task: "सुनना: समाचार",
          audio: "नमस्कार, मुख्य समाचार। राज्य सरकार ने घोषणा की है कि अगले शैक्षिक सत्र से सभी सरकारी विद्यालयों में कक्षा छह से कंप्यूटर शिक्षा अनिवार्य होगी। शिक्षा मंत्री ने बताया कि इसके लिए दो हज़ार नए शिक्षकों की भर्ती की जाएगी। ग्रामीण क्षेत्रों के विद्यालयों में पहले चरण में सौर ऊर्जा से चलने वाली कंप्यूटर प्रयोगशालाएँ बनाई जाएँगी, क्योंकि वहाँ बिजली की आपूर्ति नियमित नहीं है। विपक्ष ने योजना का स्वागत तो किया, पर यह सवाल भी उठाया कि इसके लिए धन कहाँ से आएगा।",
          prompt: "विपक्ष की प्रतिक्रिया क्या थी?",
          opts: ["उसने योजना का स्वागत किया, पर धन के स्रोत पर सवाल उठाया", "उसने योजना का पूरी तरह विरोध किया", "उसने और शिक्षकों की भर्ती की माँग की", "उसने कोई प्रतिक्रिया नहीं दी"],
        }),
        mc({
          task: "सुनना: साक्षात्कार",
          audio: "प्रस्तोता: आपने इंजीनियरिंग छोड़कर ढाबा क्यों खोला? मीनाक्षी: सच कहूँ तो दफ़्तर की नौकरी में मेरा मन नहीं लगता था। मेरी दादी के हाथ का राजस्थानी खाना पूरे मोहल्ले में मशहूर था, और मैं चाहती थी कि वे नुस्ख़े खो न जाएँ। प्रस्तोता: शुरुआत में क्या मुश्किलें आईं? मीनाक्षी: सबसे बड़ी मुश्किल पैसों की थी। बैंक ने क़र्ज़ देने से मना कर दिया, तो मैंने अपनी बचत और दोस्तों की मदद से काम शुरू किया। पहले साल घाटा हुआ, पर अब हर महीने मुनाफ़ा हो रहा है।",
          prompt: "मीनाक्षी ने ढाबा खोलने का फ़ैसला क्यों किया?",
          opts: ["वह दादी के पारंपरिक नुस्ख़ों को बचाना चाहती थी", "उसकी इंजीनियरिंग की नौकरी छूट गई थी", "बैंक ने उसे सस्ता क़र्ज़ दिया था", "उसके दोस्तों ने उस पर दबाव डाला था"],
        }),
        mc({
          task: "सुनना: साक्षात्कार",
          audio: "प्रस्तोता: आपने इंजीनियरिंग छोड़कर ढाबा क्यों खोला? मीनाक्षी: सच कहूँ तो दफ़्तर की नौकरी में मेरा मन नहीं लगता था। मेरी दादी के हाथ का राजस्थानी खाना पूरे मोहल्ले में मशहूर था, और मैं चाहती थी कि वे नुस्ख़े खो न जाएँ। प्रस्तोता: शुरुआत में क्या मुश्किलें आईं? मीनाक्षी: सबसे बड़ी मुश्किल पैसों की थी। बैंक ने क़र्ज़ देने से मना कर दिया, तो मैंने अपनी बचत और दोस्तों की मदद से काम शुरू किया। पहले साल घाटा हुआ, पर अब हर महीने मुनाफ़ा हो रहा है।",
          prompt: "ढाबे की आर्थिक स्थिति के बारे में क्या पता चलता है?",
          opts: ["पहले साल घाटा हुआ, पर अब मुनाफ़ा हो रहा है", "शुरू से ही मुनाफ़ा हो रहा है", "अब भी हर महीने घाटा हो रहा है", "बैंक के क़र्ज़ से हालत सुधरी"],
        }),
        mc({
          task: "सुनना: रेडियो रिपोर्ट",
          audio: "बेंगलुरु जैसे तेज़ी से बढ़ते शहरों में भूजल का स्तर हर साल नीचे जा रहा है। विशेषज्ञों का कहना है कि इसका मुख्य कारण झीलों पर अतिक्रमण और कंक्रीट का फैलाव है, जिससे बारिश का पानी ज़मीन में नहीं समा पाता। कुछ आवासीय सोसाइटियों ने वर्षा जल संचयन की व्यवस्था करके अपनी पानी की ज़रूरत का लगभग एक-तिहाई हिस्सा ख़ुद पूरा करना शुरू कर दिया है। विशेषज्ञ मानते हैं कि अगर नगर निगम नई इमारतों के लिए यह व्यवस्था अनिवार्य कर दे, तो स्थिति काफ़ी सुधर सकती है।",
          prompt: "विशेषज्ञों के अनुसार भूजल स्तर गिरने का मुख्य कारण क्या है?",
          opts: ["झीलों पर अतिक्रमण और कंक्रीट का फैलाव", "लगातार कई वर्षों से बारिश की कमी", "उद्योगों द्वारा पानी का अधिक उपयोग", "आवासीय सोसाइटियों में वर्षा जल संचयन"],
        }),
        mc({
          task: "सुनना: रेडियो रिपोर्ट",
          audio: "बेंगलुरु जैसे तेज़ी से बढ़ते शहरों में भूजल का स्तर हर साल नीचे जा रहा है। विशेषज्ञों का कहना है कि इसका मुख्य कारण झीलों पर अतिक्रमण और कंक्रीट का फैलाव है, जिससे बारिश का पानी ज़मीन में नहीं समा पाता। कुछ आवासीय सोसाइटियों ने वर्षा जल संचयन की व्यवस्था करके अपनी पानी की ज़रूरत का लगभग एक-तिहाई हिस्सा ख़ुद पूरा करना शुरू कर दिया है। विशेषज्ञ मानते हैं कि अगर नगर निगम नई इमारतों के लिए यह व्यवस्था अनिवार्य कर दे, तो स्थिति काफ़ी सुधर सकती है।",
          prompt: "विशेषज्ञ क्या सुझाव देते हैं?",
          opts: ["नई इमारतों में वर्षा जल संचयन अनिवार्य किया जाए", "झीलों को पाटकर नई सड़कें बनाई जाएँ", "सोसाइटियाँ टैंकरों से पानी ख़रीदें", "भूजल का उपयोग पूरी तरह बंद किया जाए"],
        }),
        mc({
          task: "सुनना: दफ़्तर की बैठक",
          audio: "प्रबंधक: अगले महीने से हम हफ़्ते में दो दिन घर से काम करने की सुविधा देने जा रहे हैं। आप लोगों की क्या राय है? सुधा: यह अच्छा क़दम है। मुझे रोज़ डेढ़ घंटा आने-जाने में लगता है, वह बचेगा। विक्रम: मैं सहमत हूँ, लेकिन मेरी चिंता यह है कि टीम की बैठकें कब होंगी। अगर सब अलग-अलग दिन घर पर रहेंगे, तो आमने-सामने मिलना मुश्किल हो जाएगा। प्रबंधक: अच्छा सवाल है। मंगलवार और गुरुवार को सबके लिए दफ़्तर आना ज़रूरी रहेगा।",
          prompt: "विक्रम की चिंता क्या है?",
          opts: ["टीम के सदस्य आमने-सामने कम मिल पाएँगे", "घर पर इंटरनेट धीमा है", "आने-जाने में बहुत समय लगता है", "घर से काम करने पर वेतन कम हो जाएगा"],
          explain: "आने-जाने का समय adalah alasan सुधा, bukan kekhawatiran विक्रम.",
        }),
        mc({
          task: "सुनना: दफ़्तर की बैठक",
          audio: "प्रबंधक: अगले महीने से हम हफ़्ते में दो दिन घर से काम करने की सुविधा देने जा रहे हैं। आप लोगों की क्या राय है? सुधा: यह अच्छा क़दम है। मुझे रोज़ डेढ़ घंटा आने-जाने में लगता है, वह बचेगा। विक्रम: मैं सहमत हूँ, लेकिन मेरी चिंता यह है कि टीम की बैठकें कब होंगी। अगर सब अलग-अलग दिन घर पर रहेंगे, तो आमने-सामने मिलना मुश्किल हो जाएगा। प्रबंधक: अच्छा सवाल है। मंगलवार और गुरुवार को सबके लिए दफ़्तर आना ज़रूरी रहेगा।",
          prompt: "प्रबंधक इस समस्या का क्या हल बताते हैं?",
          opts: ["मंगलवार और गुरुवार को सबका दफ़्तर आना ज़रूरी होगा", "घर से काम करने की सुविधा रद्द कर दी जाएगी", "सभी बैठकें ऑनलाइन होंगी", "हर व्यक्ति अपना दफ़्तर वाला दिन ख़ुद चुनेगा"],
        }),
      ],
    },
    {
      id: "padhna",
      section: "पढ़ना Membaca",
      title: "Membaca: berita, editorial, surat resmi, pengumuman",
      instructions: "Baca teksnya dengan teliti, lalu pilih jawaban yang sesuai dengan isi teks.",
      minutes: 15,
      questions: [
        mc({
          task: "पढ़ना: समाचार",
          passage: ERICKSHAW,
          prompt: "नए नियम क्यों बनाए गए?",
          opts: ["पुराने शहर की गलियों में बढ़ते जाम के कारण", "ई-रिक्शा चालकों की माँग पर", "दुर्घटनाओं में वृद्धि के कारण", "दुकानदारों की शिकायत पर"],
        }),
        mc({
          task: "पढ़ना: समाचार",
          passage: ERICKSHAW,
          prompt: "चालक संघ नियमों का विरोध क्यों कर रहा है?",
          opts: ["तय मार्गों के कारण उनकी कमाई कम हो जाएगी", "पंजीकरण शुल्क बहुत अधिक है", "दुकानदार उन्हें परेशान करते हैं", "निगम ने समीक्षा से मना कर दिया है"],
        }),
        mc({
          task: "पढ़ना: समाचार",
          passage: ERICKSHAW,
          prompt: "समाचार के अनुसार कौन-सी बात सही नहीं है?",
          opts: ["दुकानदारों ने नियमों का विरोध किया है।", "बिना पंजीकरण वाले वाहन ज़ब्त किए जा सकते हैं।", "नियमों की समीक्षा तीन महीने बाद होगी।", "चालकों को तय मार्गों पर ही चलना होगा।"],
          explain: "Teks menyebut दुकानदारों ने फ़ैसले का स्वागत किया है (menyambut baik), bukan menentang.",
        }),
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HINGLISH,
          prompt: "लेखक के अनुसार असली चिंता की बात क्या है?",
          opts: ["बहुत-से विद्यार्थी हिंदी में ठीक से लिख नहीं पाते", "हिंदी में अंग्रेज़ी शब्दों का मिश्रण", "फ़ारसी और अरबी शब्दों का प्रयोग", "युवा पीढ़ी का हिंदी बोलना छोड़ देना"],
        }),
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HINGLISH,
          prompt: "'भाषा कोई संग्रहालय में रखी वस्तु नहीं है' का आशय क्या है?",
          opts: ["भाषा समय और ज़रूरतों के साथ बदलती रहती है", "भाषा को संग्रहालयों में पढ़ाया जाना चाहिए", "पुरानी भाषा अधिक मूल्यवान होती है", "भाषा को बदलने से रोकना चाहिए"],
        }),
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HINGLISH,
          prompt: "लेखक क्या सुझाव देता है?",
          opts: ["पढ़ने-लिखने की आदत को बढ़ावा दिया जाए", "हिंदी से विदेशी शब्द हटाए जाएँ", "विद्यालयों में अंग्रेज़ी पढ़ाना बंद किया जाए", "भाषा की शुद्धता पर कड़ी निगरानी रखी जाए"],
        }),
        mc({
          task: "पढ़ना: औपचारिक पत्र",
          passage: COMPLAINT,
          prompt: "अर्जुन मेहता कंपनी से क्या चाहते हैं?",
          opts: ["ख़राब मशीन बदल दी जाए", "उन्हें पूरे पैसे वापस मिलें", "मशीन की वारंटी बढ़ाई जाए", "नई मशीन पर छूट दी जाए"],
        }),
        mc({
          task: "पढ़ना: औपचारिक पत्र",
          passage: COMPLAINT,
          prompt: "पत्र में 'उपभोक्ता फ़ोरम का दरवाज़ा खटखटाना' का अर्थ क्या है?",
          opts: ["उपभोक्ता फ़ोरम में शिकायत दर्ज करना", "कंपनी के दफ़्तर जाकर बात करना", "किसी दूसरी दुकान से मशीन ख़रीदना", "तकनीशियन को घर बुलाना"],
          explain: "दरवाज़ा खटखटाना secara harfiah 'mengetuk pintu'; dalam konteks lembaga berarti mengajukan perkara atau pengaduan ke sana.",
        }),
        mc({
          task: "पढ़ना: निर्देश",
          passage: "नगर संग्रहालय: आगंतुकों के लिए निर्देश\n• संग्रहालय सोमवार को बंद रहता है।\n• फ़्लैश के बिना फ़ोटो खींचने की अनुमति है।\n• बड़े बैग प्रवेश-द्वार के क्लॉकरूम में जमा करने होंगे।\n• विद्यार्थियों को पहचान-पत्र दिखाने पर टिकट में छूट मिलेगी।",
          prompt: "निर्देशों के अनुसार कौन-सा काम नहीं किया जा सकता?",
          opts: ["फ़्लैश के साथ फ़ोटो खींचना", "बिना फ़्लैश के फ़ोटो खींचना", "पहचान-पत्र दिखाकर टिकट में छूट लेना", "बड़ा बैग क्लॉकरूम में जमा करना"],
        }),
      ],
    },
    {
      id: "sanrachna",
      section: "भाषा संरचना और प्रयोग",
      title: "Struktur dan penggunaan bahasa",
      instructions: "Pilih bentuk yang benar. Baca penjelasannya setelah menjawab.",
      minutes: 7,
      questions: [
        mc({
          task: "संरचना: कर्मवाच्य",
          prompt: "इस पुल का उद्घाटन अगले महीने मुख्यमंत्री द्वारा ___।",
          opts: ["किया जाएगा", "की जाएगी", "किए जाएँगे", "करेगा"],
          explain: "Pasif = bentuk lampau kata kerja + जाना: किया जाना. Kata kerja ikut subjek pasif उद्घाटन (maskulin tunggal), jadi किया जाएगा. Pelaku ditandai द्वारा, ciri khas bahasa berita dan surat resmi.",
        }),
        mc({
          task: "संरचना: ने का अपवाद",
          prompt: "कौन-सा वाक्य शुद्ध है?",
          opts: ["सीमा बाज़ार से फल लाई।", "सीमा ने बाज़ार से फल लाए।", "सीमा ने बाज़ार से फल लाई।", "सीमा बाज़ार से फल लाए।"],
          explain: "लाना berasal dari ले + आना dan, karena आना intransitif, dalam bahasa baku tidak memakai ने meski punya objek. Kata kerja ikut subjek सीमा (feminin tunggal): लाई.",
        }),
        mc({
          task: "संरचना: चाहिए था",
          prompt: "आपको कल ही डॉक्टर से मिल ___ था।",
          opts: ["लेना चाहिए", "लेनी चाहिए", "लिया चाहिए", "लेते चाहिए"],
          explain: "Infinitif + चाहिए + था = seharusnya (tetapi tidak dilakukan). Di sini tidak ada objek langsung, jadi infinitif tetap bentuk dasar लेना. लेनी चाहिए dipakai bila ada objek feminin, mis. दवा लेनी चाहिए थी.",
        }),
        mc({
          task: "संरचना: कृदंत",
          prompt: "घर ___ ही बारिश शुरू हो गई।",
          opts: ["पहुँचते", "पहुँचता", "पहुँचा", "पहुँचने"],
          explain: "Pola kata kerja + -ते ही = begitu ...: घर पहुँचते ही = begitu sampai di rumah. Bentuk ini tetap -ते, tidak berubah menurut gender.",
        }),
        mc({
          task: "संरचना: शब्दावली",
          prompt: "समाचार में आए शब्द 'अनिवार्य' का अर्थ क्या है?",
          opts: ["जिसे करना ही पड़े, ज़रूरी", "जिसे करना या न करना अपनी इच्छा पर हो", "जो किया ही नहीं जा सकता", "जिसे करने की मनाही हो"],
          explain: "अनिवार्य (Sanskrit) = wajib, padanan sehari-harinya ज़रूरी. Lawannya ऐच्छिक (pilihan). असंभव = mustahil, निषिद्ध = dilarang.",
        }),
        gap({
          task: "संरचना: रिक्त स्थान",
          prompt: "रिक्त स्थान भरिए।",
          text: "[0] छात्र समय पर आवेदन नहीं करेंगे, [1] छात्रवृत्ति नहीं मिलेगी। आवेदन-पत्र के [2] पहचान-पत्र की प्रति लगाना आवश्यक है।",
          gaps: [
            ["जो", "जिस", "जिन", "जिन्हें"],
            ["उन्हें", "वे", "उनका", "उनसे"],
            ["साथ", "बिना", "ऊपर से", "बजाय"],
          ],
          explain: "[0] Kalimat relatif-korelatif: जो ... (subjek bentuk langsung, jamak) ... उन्हें. जिस/जिन adalah bentuk oblik yang perlu postposisi. [1] मिलना memakai penerima dengan को: उन्हें (= उनको) छात्रवृत्ति नहीं मिलेगी. [2] के साथ = bersama/dilampirkan dengan.",
        }),
      ],
    },
    {
      id: "likhit",
      section: "लिखित अभिव्यक्ति",
      title: "Ekspresi tulis: surat kepada redaksi",
      instructions: "Tulis surat resmi sesuai tugas, dengan format surat resmi Hindi.",
      minutes: 40,
      questions: [
        {
          type: "write",
          task: "लिखित अभिव्यक्ति: संपादक के नाम पत्र",
          prompt: "आपके शहर का नगर निगम पुराने शहर में निजी कारों के प्रवेश पर रोक लगाने पर विचार कर रहा है। किसी हिंदी दैनिक के संपादक को पत्र लिखिए (लगभग 150–200 शब्द): अपनी राय दीजिए, कम-से-कम दो तर्क रखिए, एक संभावित समस्या बताइए और ठोस सुझाव दीजिए।",
          minWords: 140,
          maxWords: 230,
          minutes: 40,
          checklist: [
            "Format surat resmi: सेवा में, संपादक महोदय, विषय, महोदय, भवदीय/भवदीया.",
            "Pendapat jelas di paragraf pertama.",
            "Dua argumen dengan penghubung formal (न केवल ... बल्कि, इसके अतिरिक्त).",
            "Satu masalah yang mungkin timbul dan saran konkret (मेरा सुझाव है कि ... करे).",
            "Kosakata formal dan persesuaian ने yang benar.",
          ],
          model:
            "सेवा में,\nसंपादक महोदय,\nदैनिक जनवाणी\n\nविषय: पुराने शहर में निजी कारों पर प्रस्तावित रोक\n\nमहोदय,\nआपके समाचारपत्र में प्रकाशित समाचार से ज्ञात हुआ कि नगर निगम पुराने शहर में निजी कारों के प्रवेश पर रोक लगाने पर विचार कर रहा है। मैं इस प्रस्ताव का सैद्धांतिक रूप से समर्थन करता हूँ। संकरी गलियों में कारों के कारण न केवल रोज़ जाम लगता है, बल्कि पैदल चलने वालों, विशेषकर बुज़ुर्गों और बच्चों, के लिए ख़तरा भी बढ़ गया है। इसके अतिरिक्त, वायु प्रदूषण से ऐतिहासिक इमारतों को भी नुक़सान पहुँच रहा है।\nफिर भी, यह रोक तभी सफल होगी जब इसके साथ विकल्प भी दिए जाएँ। शहर के किनारों पर पर्याप्त पार्किंग, नियमित इलेक्ट्रिक बसें और ई-रिक्शा की व्यवस्था होनी चाहिए। स्थानीय दुकानदारों की चिंताओं को भी सुना जाना चाहिए, ताकि उनका व्यापार प्रभावित न हो। मेरा सुझाव है कि निगम पहले छह महीने के लिए इसे प्रायोगिक तौर पर लागू करे और फिर जनता की राय लेकर अंतिम निर्णय ले।\n\nभवदीय,\nआदित्य वर्मा",
        },
      ],
    },
    {
      id: "maukhik",
      section: "मौखिक अभिव्यक्ति",
      title: "Ekspresi lisan: presentasi pendapat dan bermain peran",
      instructions: "Gunakan waktu persiapan untuk mencatat poin, lalu bicara dengan runtut.",
      minutes: 7,
      questions: [
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: विचार-प्रस्तुति",
          prompt: "विषय: 'क्या विद्यार्थियों को पढ़ाई के साथ अंशकालिक नौकरी करनी चाहिए?' अपनी राय प्रस्तुत कीजिए: पक्ष और विपक्ष के तर्क, अपना अनुभव या कोई उदाहरण, और निष्कर्ष।",
          prepSeconds: 60,
          speakSeconds: 150,
          checklist: [
            "Pembuka yang menyebut topik dan posisi.",
            "Dua argumen pendukung (सबसे पहले, दूसरा).",
            "Satu argumen tandingan (दूसरी ओर, लेकिन).",
            "Contoh atau pengalaman pribadi dengan kala lampau yang benar.",
            "Kesimpulan bersyarat (बशर्ते, इसलिए मेरा निष्कर्ष है कि ...).",
          ],
          model:
            "आज मैं इस प्रश्न पर अपनी राय रखना चाहता हूँ कि क्या विद्यार्थियों को पढ़ाई के साथ अंशकालिक नौकरी करनी चाहिए। मेरे विचार से इसके कई लाभ हैं। सबसे पहले, नौकरी से विद्यार्थी आर्थिक रूप से कुछ हद तक आत्मनिर्भर बनते हैं। दूसरा, वे समय का प्रबंधन करना और ज़िम्मेदारी निभाना सीखते हैं। जब मैं बांडुंग में पढ़ रहा था, तब मैंने सप्ताहांत पर एक कैफ़े में काम किया था, और इससे मेरा आत्मविश्वास काफ़ी बढ़ा। दूसरी ओर, अगर काम के घंटे बहुत ज़्यादा हों, तो पढ़ाई पर बुरा असर पड़ सकता है। इसलिए मेरा निष्कर्ष यह है कि अंशकालिक नौकरी अच्छी है, बशर्ते वह हफ़्ते में पंद्रह-बीस घंटे से अधिक न हो।",
        },
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: भूमिका-निर्वाह",
          prompt: "आप किराये के एक फ़्लैट में रहते हैं। तीन हफ़्ते से रसोई का नल टपक रहा है और मकान-मालिक जवाब नहीं दे रहे। मकान-मालिक शर्मा जी को फ़ोन कीजिए: समस्या समझाइए, अब तक हुए नुक़सान का ज़िक्र कीजिए, और विनम्र पर दृढ़ ढंग से तय समय में मरम्मत की माँग कीजिए।",
          prepSeconds: 30,
          speakSeconds: 90,
          checklist: [
            "Salam dan perkenalan yang sopan dengan आप dan जी.",
            "Masalah dan lamanya (पिछले तीन हफ़्तों से टपक रहा है).",
            "Kerugian yang sudah terjadi.",
            "Permintaan dengan batas waktu dan satu alternatif.",
            "Nada sopan tetapi tegas (मैं चाहता/चाहती हूँ कि ..., आपकी अनुमति से).",
          ],
          model:
            "नमस्ते शर्मा जी, मैं फ़्लैट नंबर बारह से बोल रहा हूँ। माफ़ कीजिए, आपको परेशान कर रहा हूँ, पर रसोई का नल पिछले तीन हफ़्तों से टपक रहा है। मैंने आपको दो बार संदेश भी भेजा था, पर जवाब नहीं मिला। अब नीचे की अलमारी में नमी आने लगी है और लकड़ी फूलने लगी है। मैं चाहता हूँ कि इस शुक्रवार तक कोई प्लंबर आकर इसे ठीक कर दे। अगर आपके लिए मुश्किल हो, तो आपकी अनुमति से मैं ख़ुद प्लंबर बुला लूँगा और उसका ख़र्च अगले महीने के किराये में समायोजित कर दूँगा। आप बताइए, आपके लिए कौन-सा तरीक़ा ठीक रहेगा?",
        },
      ],
    },
  ],
};

/* ---------------------------------- C1 ---------------------------------- */

const GIRMIT =
  "आज के व्याख्यान में हम गिरमिटिया प्रवास की चर्चा करेंगे। उन्नीसवीं सदी में दास-प्रथा समाप्त होने के बाद यूरोपीय उपनिवेशों के बाग़ानों में मज़दूरों की भारी कमी हो गई। इस कमी को पूरा करने के लिए लाखों भारतीयों को अनुबंध पर मॉरीशस, फ़िजी, त्रिनिदाद और सूरीनाम जैसे देशों में ले जाया गया। 'गिरमिट' शब्द अंग्रेज़ी के 'एग्रीमेंट' का ही बदला हुआ रूप है। इनमें से अधिकतर लोग आज के उत्तर प्रदेश और बिहार के भोजपुरी और अवधी भाषी क्षेत्रों से थे। ध्यान देने की बात यह है कि अपनी मातृभूमि से कटने के बावजूद इन समुदायों ने अपनी भाषा को जीवित रखा, और समय के साथ फ़िजी हिंदी और सरनामी जैसी नई भाषाई क़िस्में विकसित हुईं। इसलिए इन्हें 'बिगड़ी हुई हिंदी' कहना भाषाविज्ञान की दृष्टि से उचित नहीं है; वे अपने-आप में पूर्ण भाषाएँ हैं।";

const AI_PANEL =
  "संचालक: क्या कृत्रिम बुद्धिमत्ता के उपकरण विद्यार्थियों की सोचने की क्षमता को कमज़ोर कर रहे हैं? डॉ. रश्मि: मैं इसे इतने सरल ढंग से नहीं देखती। कैलकुलेटर आने पर भी यही आशंका जताई गई थी। असली प्रश्न यह है कि हम मूल्यांकन कैसे करते हैं। अगर परीक्षा केवल रटी हुई जानकारी को परखती है, तो मशीन उसे आसानी से दोहरा देगी। प्रो. अहमद: मैं आंशिक रूप से असहमत हूँ। कैलकुलेटर गणना करता था, तर्क नहीं गढ़ता था। जब निबंध का पूरा ढाँचा ही मशीन तैयार कर दे, तो विद्यार्थी विचारों को क्रम देने का अभ्यास खो देता है। इसलिए मैं प्रतिबंध के पक्ष में तो नहीं हूँ, पर कुछ लेखन-कार्य कक्षा में ही, बिना उपकरणों के, करवाने का समर्थन करता हूँ।";

const MONSOON =
  "इस बार मानसून सामान्य से लगभग दो सप्ताह देर से पहुँचा, जिससे ख़रीफ़ की बुवाई पिछड़ गई। हालाँकि जुलाई के अंत में हुई भारी वर्षा ने मौसम की कुल वर्षा के आँकड़े को औसत के क़रीब पहुँचा दिया, लेकिन कृषि विशेषज्ञ इस औसत को भ्रामक मानते हैं। उनका तर्क है कि फ़सल के लिए वर्षा की कुल मात्रा से अधिक महत्त्वपूर्ण उसका वितरण है। कम समय में अत्यधिक वर्षा से मिट्टी का कटाव होता है और पानी ज़मीन में रिसने के बजाय बह जाता है। विशेषज्ञों ने सरकार को सुझाव दिया है कि सूखा या बाढ़ घोषित करने के मानदंडों में साप्ताहिक वितरण को भी शामिल किया जाए।";

const TRANSLATOR =
  "साक्षात्कारकर्ता: आप इंडोनेशियाई उपन्यासों का हिंदी में अनुवाद करती हैं। सबसे कठिन क्या होता है? अनुवादिका: शब्द नहीं, संदर्भ। मसलन, इंडोनेशियाई शब्द 'गोतोंग-रोयोंग' का शाब्दिक अनुवाद 'मिलकर काम करना' हो सकता है, पर उसमें सामुदायिक दायित्व का जो भाव है, वह खो जाता है। ऐसे में मैं कभी-कभी मूल शब्द ही रहने देती हूँ और पहली बार आने पर संदर्भ से उसका अर्थ खोल देती हूँ। फ़ुटनोटों से मैं बचती हूँ, क्योंकि वे पाठक की लय तोड़ते हैं। मेरा मानना है कि अच्छा अनुवाद वह है जो पाठक को यह भूलने न दे कि वह किसी दूसरी संस्कृति में है, पर उसे बार-बार ठोकर भी न लगने दे।";

const HERITAGE =
  "संपादकीय: विरासत और विकास का द्वंद्व\nपुराने शहरों के पुनर्विकास की हर योजना के साथ एक परिचित बहस छिड़ जाती है: क्या संकरी गलियों और जर्जर हवेलियों को उनके हाल पर छोड़ देना ही विरासत का संरक्षण है? इस प्रश्न का उत्तर न तो अंधाधुंध तोड़फोड़ में है और न ही हर ईंट को पवित्र मानने वाली जड़ता में। विरासत केवल इमारतें नहीं, बल्कि उनके इर्द-गिर्द पनपा जीवन भी है: कारीगरों की बस्तियाँ, मोहल्लों के बाज़ार, और वे सामाजिक रिश्ते जो पीढ़ियों में बने हैं। दुर्भाग्य से अधिकांश योजनाएँ इमारतों के अग्रभाग को सजाकर निवासियों को ही विस्थापित कर देती हैं, जिससे शहर एक सुंदर किंतु निर्जीव संग्रहालय बनकर रह जाता है। आवश्यकता ऐसी नीति की है जिसमें स्थानीय समुदायों को योजना-निर्माण में भागीदार बनाया जाए, पारंपरिक व्यवसायों को आर्थिक सहायता मिले, और आधुनिक सुविधाएँ पुराने ढाँचे के अनुरूप जोड़ी जाएँ। विकास यदि स्मृति को मिटाकर होगा, तो वह विकास नहीं, विस्मृति होगी।";

const POEM =
  "नदी ने कभी नहीं पूछा\nकिनारों से उनका नाम,\nबस बहती रही चुपचाप\nगाँव-गाँव, सुबह-शाम।\n\nपत्थर ने रोका, तो मुड़ गई,\nबाँधों ने बाँधा, तो ठहर गई,\nपर ढलान जहाँ भी मिली उसे,\nवह गाती हुई फिर बह गई।\n\n(कविता: इस अभ्यास के लिए लिखी गई)";

const SURVEY =
  "प्रतिवेदन-सार: डिजिटल साक्षरता सर्वेक्षण\nतीन ज़िलों के बारह सौ परिवारों पर किए गए इस सर्वेक्षण से ज्ञात हुआ कि स्मार्टफ़ोन की उपलब्धता और डिजिटल साक्षरता के बीच कोई सीधा अनुपात नहीं है। यद्यपि अस्सी प्रतिशत से अधिक परिवारों में कम-से-कम एक स्मार्टफ़ोन था, तथापि केवल एक-तिहाई उत्तरदाता ही ऑनलाइन धोखाधड़ी के सामान्य संकेत पहचान सके। महिलाओं और साठ वर्ष से अधिक आयु के उत्तरदाताओं में यह अनुपात और भी कम पाया गया, जिसका प्रमुख कारण उपकरण तक स्वतंत्र पहुँच का अभाव था। प्रतिवेदन अनुशंसा करता है कि प्रशिक्षण कार्यक्रम केवल उपकरण चलाना सिखाने तक सीमित न रहकर सुरक्षित व्यवहार पर केंद्रित हों तथा पंचायत स्तर पर आयोजित किए जाएँ।";

const c1: Exam = {
  id: "hindi-c1",
  lang: "hindi",
  name: "Latihan kemahiran Hindi C1",
  fullName: "Latihan bergaya CEFR C1, merujuk program Kendriya Hindi Sansthan",
  org: ORG,
  level: "C1 (patokan CEFR, tidak resmi)",
  about: `${ABOUT_BASE} Latihan C1 ini untuk pemelajar tingkat mahir: memahami kuliah dan diskusi panel, editorial bergaya शुद्ध हिंदी, laporan resmi, dan puisi pendek, serta menulis esai argumentatif dan berbicara secara runtut tentang topik abstrak.`,
  format: fmt(
    "Monolog tentang topik abstrak, menanggapi pernyataan yang memancing debat",
    "Esai argumentatif (sekitar 250 kata di latihan ini)",
    "Register formal, ने pada kata kerja majemuk, bentuk hormat, idiom, konjungsi berpasangan",
    "Kuliah, diskusi panel, analisis berita, wawancara, editorial, puisi, laporan resmi",
  ),
  scoring: SCORING,
  tips: [
    "Kuasai pasangan konjungsi formal: यद्यपि ... तथापि, न केवल ... बल्कि, चूँकि ... इसलिए, जो ... वह. Keduanya harus cocok makna dan bentuknya.",
    "Pada kata kerja majemuk, pakai ने hanya bila kata kerja pokok dan pembantunya sama-sama transitif (सौंप दी, लिख लिया); dengan जाना, पड़ना, उठना tidak memakai ने (हँस पड़े, बैठ गई).",
    "Dalam esai, satu paragraf satu gagasan. Tunjukkan argumen tandingan, lalu bantah atau batasi dengan alasan.",
    "Untuk soal puisi, cari gambaran (बिंब) dan apa yang dilambangkan, bukan arti kata demi kata saja.",
  ],
  official: OFFICIAL,
  sources: SOURCES,
  note: NOTE,
  parts: [
    {
      id: "sunna",
      section: "सुनना Menyimak",
      title: "Menyimak: kuliah, diskusi, analisis berita, wawancara",
      instructions: "Dengarkan audionya, lalu pilih jawaban yang paling tepat. Jawaban harus didasarkan pada isi audio.",
      minutes: 12,
      questions: [
        mc({
          task: "सुनना: व्याख्यान",
          audio: GIRMIT,
          prompt: "व्याख्यान के अनुसार गिरमिटिया प्रवास का तात्कालिक कारण क्या था?",
          opts: ["दास-प्रथा समाप्त होने के बाद बाग़ानों में मज़दूरों की कमी", "भारत में अंग्रेज़ी शिक्षा का प्रसार", "भोजपुरी और अवधी क्षेत्रों में नई भाषाओं का विकास", "यूरोप में भारतीय वस्तुओं की बढ़ती माँग"],
        }),
        mc({
          task: "सुनना: व्याख्यान",
          audio: GIRMIT,
          prompt: "फ़िजी हिंदी और सरनामी के बारे में वक्ता का मत क्या है?",
          opts: ["वे अपने-आप में पूर्ण भाषाएँ हैं, बिगड़ी हुई हिंदी नहीं", "वे हिंदी के अशुद्ध रूप हैं", "वे अब लगभग लुप्त हो चुकी हैं", "वे मूलतः अंग्रेज़ी से विकसित हुई हैं"],
        }),
        mc({
          task: "सुनना: परिचर्चा",
          audio: AI_PANEL,
          prompt: "डॉ. रश्मि के अनुसार असली समस्या कहाँ है?",
          opts: ["मूल्यांकन की पद्धति में", "कैलकुलेटर के प्रयोग में", "विद्यार्थियों के आलस्य में", "शिक्षकों के प्रशिक्षण में"],
        }),
        mc({
          task: "सुनना: परिचर्चा",
          audio: AI_PANEL,
          prompt: "प्रो. अहमद क्या प्रस्ताव रखते हैं?",
          opts: ["कुछ लेखन-कार्य कक्षा में बिना उपकरणों के करवाए जाएँ", "कृत्रिम बुद्धिमत्ता के उपकरणों पर पूर्ण प्रतिबंध लगे", "रटने पर आधारित परीक्षाएँ जारी रहें", "निबंध का ढाँचा मशीन से ही बनवाया जाए"],
          explain: "Ia berkata मैं प्रतिबंध के पक्ष में तो नहीं हूँ (tidak mendukung larangan), tetapi mendukung sebagian tugas menulis dikerjakan di kelas tanpa alat.",
        }),
        mc({
          task: "सुनना: समाचार-विश्लेषण",
          audio: MONSOON,
          prompt: "विशेषज्ञ कुल वर्षा के औसत को भ्रामक क्यों मानते हैं?",
          opts: ["क्योंकि फ़सल के लिए वर्षा का वितरण अधिक महत्त्वपूर्ण है", "क्योंकि आँकड़े ग़लत तरीक़े से जुटाए गए", "क्योंकि इस बार वर्षा औसत से बहुत अधिक हुई", "क्योंकि मानसून समय से पहले आ गया"],
        }),
        mc({
          task: "सुनना: समाचार-विश्लेषण",
          audio: MONSOON,
          prompt: "कम समय में अत्यधिक वर्षा का कौन-सा दुष्प्रभाव बताया गया है?",
          opts: ["मिट्टी का कटाव और पानी का ज़मीन में न रिसना", "भूजल स्तर का तेज़ी से बढ़ना", "बुवाई का समय से पहले शुरू होना", "फ़सलों में कीड़ों का प्रकोप"],
        }),
        mc({
          task: "सुनना: साक्षात्कार",
          audio: TRANSLATOR,
          prompt: "कठिन सांस्कृतिक शब्दों के लिए अनुवादिका कौन-सा तरीक़ा अपनाती हैं?",
          opts: ["मूल शब्द रखकर संदर्भ से उसका अर्थ स्पष्ट करती हैं", "हर बार फ़ुटनोट में अर्थ लिखती हैं", "ऐसे शब्दों को पूरी तरह छोड़ देती हैं", "उनकी जगह कोई हिंदी मुहावरा रख देती हैं"],
        }),
        mc({
          task: "सुनना: साक्षात्कार",
          audio: TRANSLATOR,
          prompt: "उनके अनुसार अच्छा अनुवाद कैसा होना चाहिए?",
          opts: ["जो दूसरी संस्कृति का एहसास बनाए रखे, पर पढ़ने में बार-बार रुकावट न डाले", "जो मूल संस्कृति के सभी निशान मिटा दे", "जो हर शब्द का शाब्दिक अनुवाद करे", "जिसमें अधिक-से-अधिक फ़ुटनोट हों"],
        }),
      ],
    },
    {
      id: "padhna",
      section: "पढ़ना Membaca",
      title: "Membaca: editorial, puisi, laporan resmi",
      instructions: "Baca teksnya dengan teliti. Beberapa soal menanyakan makna tersirat dan sikap penulis.",
      minutes: 18,
      questions: [
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HERITAGE,
          prompt: "संपादकीय के अनुसार अधिकांश पुनर्विकास योजनाओं की मुख्य कमी क्या है?",
          opts: ["वे इमारतों को सजाती हैं, पर निवासियों को ही विस्थापित कर देती हैं", "वे पुरानी इमारतों को पूरी तरह गिरा देती हैं", "उनमें आधुनिक सुविधाओं की कोई जगह नहीं होती", "वे पर्यटकों को आकर्षित नहीं कर पातीं"],
        }),
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HERITAGE,
          prompt: "लेखक 'जड़ता' शब्द से किस दृष्टिकोण की आलोचना करता है?",
          opts: ["हर पुरानी ईंट को अछूता बनाए रखने का आग्रह", "पुरानी इमारतों को तोड़ने की जल्दबाज़ी", "स्थानीय समुदायों को योजना में शामिल करना", "पारंपरिक व्यवसायों को सहायता देना"],
          explain: "जड़ता = kebekuan, sikap tidak mau berubah. Di teks, kata ini menggambarkan sikap yang menganggap setiap bata suci (हर ईंट को पवित्र मानने वाली जड़ता), lawan dari अंधाधुंध तोड़फोड़.",
        }),
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HERITAGE,
          prompt: "अंतिम वाक्य 'वह विकास नहीं, विस्मृति होगी' का आशय क्या है?",
          opts: ["स्मृति और पहचान मिटाकर किया गया बदलाव सच्ची प्रगति नहीं है", "विकास के लिए पुरानी स्मृतियाँ भूलना आवश्यक है", "पुराने शहरों का विकास असंभव है", "विस्मृति ही विकास का पहला चरण है"],
        }),
        mc({
          task: "पढ़ना: संपादकीय",
          passage: HERITAGE,
          prompt: "निम्नलिखित में से कौन-सा सुझाव संपादकीय में नहीं दिया गया है?",
          opts: ["पुराने मोहल्लों में ऊँची इमारतें बनाने की अनुमति देना", "स्थानीय समुदायों को योजना-निर्माण में भागीदार बनाना", "पारंपरिक व्यवसायों को आर्थिक सहायता देना", "आधुनिक सुविधाएँ पुराने ढाँचे के अनुरूप जोड़ना"],
        }),
        mc({
          task: "पढ़ना: कविता",
          passage: POEM,
          prompt: "कविता में नदी किस गुण का प्रतीक है?",
          opts: ["बाधाओं के बीच भी राह निकाल लेने वाली अनुकूलनशीलता", "सब कुछ तोड़कर आगे बढ़ने वाला क्रोध", "एक ही जगह टिके रहने वाली स्थिरता", "दूसरों की पहचान जानने की जिज्ञासा"],
          explain: "Sungai berbelok saat dihalangi batu (मुड़ गई), berhenti saat dibendung (ठहर गई), lalu mengalir lagi begitu ada lereng: lambang daya lentur dan ketekunan, bukan kekerasan atau diam di tempat.",
        }),
        mc({
          task: "पढ़ना: कविता",
          passage: POEM,
          prompt: "'नदी ने कभी नहीं पूछा किनारों से उनका नाम' पंक्ति से कौन-सा भाव व्यक्त होता है?",
          opts: ["बिना भेदभाव के सबको समान रूप से अपनाना", "किनारों के प्रति अनादर", "गाँवों से दूर रहने की इच्छा", "नाम जानने में असमर्थता"],
          explain: "Sungai mengalir ke setiap desa tanpa menanyakan nama tepiannya: ia memberi kepada semua tanpa membeda-bedakan.",
        }),
        mc({
          task: "पढ़ना: प्रतिवेदन",
          passage: SURVEY,
          prompt: "सर्वेक्षण का मुख्य निष्कर्ष क्या है?",
          opts: ["स्मार्टफ़ोन होने का अर्थ डिजिटल रूप से साक्षर होना नहीं है", "अधिकांश परिवारों के पास स्मार्टफ़ोन नहीं है", "अधिकतर लोग ऑनलाइन धोखाधड़ी पहचान लेते हैं", "बुज़ुर्गों में डिजिटल साक्षरता सबसे अधिक है"],
        }),
        mc({
          task: "पढ़ना: प्रतिवेदन",
          passage: SURVEY,
          prompt: "महिलाओं और बुज़ुर्गों में अनुपात कम होने का प्रमुख कारण क्या बताया गया है?",
          opts: ["उपकरण तक स्वतंत्र पहुँच का अभाव", "प्रशिक्षण कार्यक्रमों की अधिकता", "स्मार्टफ़ोन की ऊँची क़ीमत", "पंचायतों का विरोध"],
        }),
        mc({
          task: "पढ़ना: प्रतिवेदन",
          passage: SURVEY,
          prompt: "प्रतिवेदन किस प्रकार के प्रशिक्षण की अनुशंसा करता है?",
          opts: ["सुरक्षित व्यवहार पर केंद्रित, पंचायत स्तर पर आयोजित प्रशिक्षण", "केवल उपकरण चलाना सिखाने वाला प्रशिक्षण", "ज़िला मुख्यालय में होने वाला ऑनलाइन प्रशिक्षण", "केवल युवाओं के लिए प्रशिक्षण"],
        }),
      ],
    },
    {
      id: "sanrachna",
      section: "भाषा संरचना और प्रयोग",
      title: "Struktur dan penggunaan bahasa",
      instructions: "Pilih jawaban yang paling tepat dari segi tata bahasa dan register. Baca penjelasannya setelah menjawab.",
      minutes: 8,
      questions: [
        mc({
          task: "प्रयोग: औपचारिक शैली",
          prompt: "'सरकार ने इस मामले की जाँच का हुक्म दिया है।' इस वाक्य का औपचारिक (शुद्ध हिंदी) और व्याकरण-सम्मत रूप कौन-सा है?",
          opts: ["शासन ने इस प्रकरण की जाँच के आदेश दिए हैं।", "सरकार ने इस मैटर की इंक्वायरी का ऑर्डर दिया है।", "सरकार ने इस मामले की जाँच का हुक्म दी है।", "शासन ने इस प्रकरण की जाँच के आदेश दिया है।"],
          explain: "Register formal memakai kosakata Sanskrit: शासन, प्रकरण, आदेश. आदेश maskulin; dalam bentuk jamak (के आदेश) kata kerjanya दिए हैं. Opsi berbahasa Inggris campuran benar tata bahasanya tetapi bukan register formal; dua opsi lain salah persesuaian (हुक्म maskulin, jadi दिया; के आदेश jamak, jadi दिए).",
        }),
        mc({
          task: "संरचना: संयुक्त क्रिया और ने",
          prompt: "कौन-सा वाक्य शुद्ध है?",
          opts: ["समिति ने अपनी रिपोर्ट कल ही सौंप दी।", "समिति ने अपनी रिपोर्ट कल ही सौंप दिया।", "समिति अपनी रिपोर्ट कल ही सौंप दी।", "समिति ने अपने रिपोर्ट कल ही सौंप दी।"],
          explain: "सौंप देना: kata kerja pokok dan pembantu (देना) sama-sama transitif, jadi subjek memakai ने dan kata kerja ikut objek रिपोर्ट (feminin): सौंप दी. Karena रिपोर्ट feminin, posesifnya अपनी, bukan अपने.",
        }),
        mc({
          task: "संरचना: आदरसूचक और संयुक्त क्रिया",
          prompt: "मेरी बात सुनते ही दादा जी ठहाका मारकर ___।",
          opts: ["हँस पड़े", "हँस पड़ा", "हँस पड़ीं", "हँसने पड़े"],
          explain: "पड़ना sebagai kata kerja pembantu bersifat intransitif, jadi tidak ada ने dan kata kerja ikut subjek. दादा जी dihormati, maka memakai bentuk jamak maskulin: हँस पड़े. हँस पड़ा terdengar tidak sopan, हँस पड़ीं feminin.",
        }),
        mc({
          task: "प्रयोग: मुहावरा",
          prompt: "'नाकों चने चबाना' मुहावरे का अर्थ क्या है?",
          opts: ["बहुत अधिक कठिनाई का सामना करना", "स्वादिष्ट भोजन का आनंद लेना", "किसी का खुलेआम अपमान करना", "बिना लड़े हार मान लेना"],
          explain: "Secara harfiah 'mengunyah buncis lewat hidung', artinya mengalami kesulitan luar biasa. Bentuk kausatifnya नाकों चने चबवाना = membuat orang lain sangat kesulitan.",
        }),
        mc({
          task: "संरचना: योजक",
          prompt: "___ परियोजना की लागत बढ़ गई है, ___ सरकार इसे समय पर पूरा करने के लिए प्रतिबद्ध है।",
          opts: ["यद्यपि ... तथापि", "चूँकि ... इसलिए", "यदि ... तो", "जैसे ही ... वैसे ही"],
          explain: "Hubungan pertentangan (konsesif): biaya naik, NAMUN pemerintah tetap berkomitmen. Pasangan formalnya यद्यपि ... तथापि (= हालाँकि ... फिर भी). चूँकि ... इसलिए menyatakan sebab-akibat, यदि ... तो syarat, जैसे ही ... वैसे ही 'begitu ... saat itu juga'.",
        }),
        gap({
          task: "प्रयोग: औपचारिक शब्दावली",
          prompt: "रिक्त स्थान भरिए।",
          text: "समिति ने प्रस्ताव पर विस्तार से [0] की। अंततः प्रस्ताव सर्वसम्मति से [1] हुआ, यद्यपि दो सदस्य मतदान के समय [2] रहे।",
          gaps: [
            ["चर्चा", "चर्चित", "चर्चाएँ", "चर्चे"],
            ["पारित", "पराजित", "प्रचलित", "पारंगत"],
            ["अनुपस्थित", "उपस्थित", "अनुपस्थिति", "उपस्थिति"],
          ],
          explain: "[0] चर्चा करना (feminin tunggal), cocok dengan की; चर्चाएँ jamak tidak cocok dengan की, चर्चित adalah kata sifat. [1] प्रस्ताव पारित होना = usul disahkan; पराजित (kalah) bertentangan dengan सर्वसम्मति. [2] यद्यपि menuntut pertentangan: walau disahkan bulat, dua anggota tidak hadir (अनुपस्थित, kata sifat setelah रहे); अनुपस्थिति/उपस्थिति adalah kata benda.",
        }),
      ],
    },
    {
      id: "likhit",
      section: "लिखित अभिव्यक्ति",
      title: "Ekspresi tulis: esai argumentatif",
      instructions: "Tulis esai dengan judul, pendahuluan, isi berimbang, dan kesimpulan. Gunakan register formal.",
      minutes: 50,
      questions: [
        {
          type: "write",
          task: "लिखित अभिव्यक्ति: निबंध",
          prompt: "विषय: 'पर्यटन स्थानीय संस्कृति का संरक्षक है या उसका शत्रु?' अपने देश (जैसे बाली या योग्यकार्ता) और भारत (जैसे गोवा या वाराणसी) के उदाहरण लेकर एक तर्कपूर्ण निबंध लिखिए। यह अभ्यास है, इसलिए लगभग 250 शब्द पर्याप्त हैं।",
          minWords: 220,
          maxWords: 320,
          minutes: 50,
          checklist: [
            "Judul dan pendahuluan yang merumuskan masalah.",
            "Argumen pendukung dan argumen tandingan, masing-masing dengan contoh dari Indonesia dan India.",
            "Kosakata formal dan konjungsi seperti परंतु, यद्यपि, अतः, दूसरी ओर.",
            "Posisi pribadi yang jelas dengan syarat atau batasan.",
            "Persesuaian gender, ने, dan bentuk pasif diperiksa ulang.",
          ],
          model:
            "पर्यटन: संरक्षण या क्षरण?\n\nपर्यटन को प्रायः आर्थिक विकास का सबसे सुगम मार्ग माना जाता है। यह रोज़गार देता है, विदेशी मुद्रा लाता है और दूर-दराज़ के क्षेत्रों को विश्व-मानचित्र पर ला खड़ा करता है। परंतु प्रश्न यह है कि इस समृद्धि की क़ीमत कौन चुकाता है।\n\nपर्यटन के समर्थकों का तर्क है कि इसने अनेक लुप्तप्राय कलाओं को नया जीवन दिया है। बाली के नृत्य हों या वाराणसी के घाटों पर होने वाली संगीत-सभाएँ, पर्यटकों की रुचि के कारण ही कलाकारों को आजीविका और युवा पीढ़ी को इन्हें सीखने की प्रेरणा मिली है। स्थानीय हस्तशिल्प को भी नए बाज़ार मिले हैं।\n\nदूसरी ओर, इसका एक अँधेरा पक्ष भी है। जब कोई अनुष्ठान पर्यटकों की समय-सारिणी के अनुसार दिन में तीन बार 'प्रस्तुत' किया जाने लगे, तो वह आस्था नहीं, प्रदर्शन बन जाता है। गोवा और बाली दोनों में ज़मीन की बढ़ती क़ीमतों ने अनेक स्थानीय निवासियों को अपने ही गाँवों से बाहर धकेल दिया है, और पानी जैसे संसाधनों पर होटलों का दबाव लगातार बढ़ रहा है।\n\nमेरे विचार में समस्या पर्यटन नहीं, बल्कि उसका अनियंत्रित स्वरूप है। यदि स्थानीय समुदायों को निर्णय-प्रक्रिया में वास्तविक भागीदारी मिले, पर्यटकों की संख्या क्षेत्र की वहन-क्षमता के अनुसार सीमित की जाए और आय का उचित हिस्सा संस्कृति के संरक्षण पर ख़र्च हो, तो पर्यटन संस्कृति का शत्रु नहीं, संरक्षक बन सकता है। अंततः वही संस्कृति जीवित रहती है जिसे उसके अपने लोग जीते हैं, केवल दिखाते नहीं।",
        },
      ],
    },
    {
      id: "maukhik",
      section: "मौखिक अभिव्यक्ति",
      title: "Ekspresi lisan: monolog dan tanggapan atas pernyataan",
      instructions: "Bicaralah secara runtut dengan register formal. Rekam jawaban, lalu periksa dengan daftar periksa.",
      minutes: 10,
      questions: [
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: एकालाप",
          prompt: "विषय: 'डिजिटल युग में सार्वजनिक पुस्तकालयों की प्रासंगिकता'। लगभग तीन मिनट बोलिए: पुस्तकालयों की बदलती भूमिका, उनके सामने की चुनौतियाँ, और भविष्य के लिए आपके सुझाव।",
          prepSeconds: 120,
          speakSeconds: 180,
          checklist: [
            "Pendahuluan yang merumuskan pertanyaan pokok.",
            "Peran perpustakaan dulu dan sekarang, dengan contoh.",
            "Setidaknya dua tantangan dan dua saran.",
            "Penanda wacana formal (सर्वप्रथम, इसके अतिरिक्त, अंततः).",
            "Kesimpulan yang menjawab pertanyaan pokok.",
          ],
          model:
            "आज का प्रश्न यह है कि जब लगभग हर जानकारी मोबाइल पर उपलब्ध है, तब क्या सार्वजनिक पुस्तकालयों की कोई प्रासंगिकता बची है। मेरा उत्तर है: हाँ, पर उनकी भूमिका बदल गई है। सर्वप्रथम, पुस्तकालय अब केवल किताबें उधार देने की जगह नहीं, बल्कि ऐसे सार्वजनिक स्थान हैं जहाँ हर वर्ग का व्यक्ति बिना पैसे ख़र्च किए पढ़ सकता है, इंटरनेट इस्तेमाल कर सकता है और प्रतियोगी परीक्षाओं की तैयारी कर सकता है। इसके अतिरिक्त, सूचना की बाढ़ के इस दौर में विश्वसनीय स्रोतों तक पहुँचाने वाले प्रशिक्षित पुस्तकालयाध्यक्ष पहले से अधिक ज़रूरी हैं। चुनौतियाँ भी कम नहीं हैं: बजट घट रहा है और युवा पाठक कम आते हैं। मेरे सुझाव हैं कि पुस्तकालय डिजिटल साक्षरता की कक्षाएँ चलाएँ, स्थानीय भाषाओं में ई-पुस्तकें उपलब्ध कराएँ, और विद्यालयों के साथ मिलकर पठन-कार्यक्रम आयोजित करें। अंततः, पुस्तकालय की प्रासंगिकता इमारत में नहीं, समुदाय से उसके रिश्ते में है।",
        },
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: प्रतिक्रिया",
          prompt: "परीक्षक कहता है: 'अंग्रेज़ी विश्व-भाषा है, इसलिए हिंदी या इंडोनेशियाई जैसी भाषाओं में उच्च शिक्षा देना समय की बर्बादी है।' इस कथन पर संतुलित उत्तर दीजिए: सहमति के बिंदु स्वीकार कीजिए, प्रतिवाद कीजिए और निष्कर्ष दीजिए।",
          prepSeconds: 60,
          speakSeconds: 120,
          checklist: [
            "Mengakui sisi yang benar dari pernyataan (यह सही है कि ...).",
            "Bantahan dengan setidaknya dua alasan (pemahaman konsep, akses, kekayaan istilah).",
            "Contoh konkret dari Indonesia atau India.",
            "Kesimpulan yang seimbang, bukan sekadar menolak.",
          ],
          model:
            "यह सही है कि अंग्रेज़ी आज विज्ञान और व्यापार की प्रमुख संपर्क-भाषा है, और इसे सीखना हर विद्यार्थी के लिए लाभदायक है। परंतु इससे यह निष्कर्ष निकालना उचित नहीं कि अपनी भाषा में उच्च शिक्षा समय की बर्बादी है। पहली बात, कोई भी व्यक्ति कठिन अवधारणाएँ अपनी भाषा में अधिक गहराई से समझता है। दूसरी बात, अगर उच्च शिक्षा केवल अंग्रेज़ी में होगी, तो गाँवों और छोटे शहरों के लाखों प्रतिभाशाली विद्यार्थी पीछे छूट जाएँगे। इंडोनेशिया इसका अच्छा उदाहरण है, जहाँ विश्वविद्यालयों में अधिकांश पढ़ाई इंडोनेशियाई में होती है और फिर भी शोधकर्ता अंतरराष्ट्रीय स्तर पर काम करते हैं। इसलिए मेरा निष्कर्ष है कि प्रश्न 'या' का नहीं, 'और' का है: शिक्षा मातृभाषा में हो, और अंग्रेज़ी एक सशक्त अतिरिक्त भाषा के रूप में सिखाई जाए।",
        },
      ],
    },
  ],
};

//* ---------------------------------- C2 ---------------------------------- */

// Course 400 diambil dari pengumuman beasiswa Kedutaan India di Bern (2022–23).
// Nama Hindi mata kuliah di `format` adalah terjemahan kami dari nama Inggrisnya.
const C2_SOURCES = [
  { label: "Kedutaan India Bern: beasiswa Kendriya Hindi Sansthan 2022–23 (mata kuliah Course 400)", url: "https://www.indembassybern.gov.in/section/news/scholarship-for-the-academic-session-2022-23-under-the-scheme-of-propagation-of-hindi-abroad-at-kendriya-hindi-sansthan-agra/" },
  { label: "Kedutaan India Praha: kursus Hindi untuk mahasiswa internasional", url: "https://eoiprague.gov.in/section/press-releases/hindi-courses-for-international-students-at-kendriya-hindi-sansthan-agra" },
];

const C2_NOTE =
  "Pemetaan ke CEFR tidak resmi: level di sini hanya patokan latihan. Latihan C2 ini disusun dengan melirik jenjang tertinggi program Kendriya Hindi Sansthan, Course 400 Post-Graduate Diploma in Hindi, tetapi institut tidak memakai skala CEFR, jadi jangan anggap latihan ini setara resmi dengan diploma itu. Menurut pengumuman beasiswa 2022–23, mata kuliah Course 400 adalah General Linguistics and Hindi Language; Text (Prose and Poetry); Indian Culture; satu pilihan dari Art of Communication, Translation: Theory and Practice, atau Teaching Material Production: Theory and Practice; serta satu studi khusus, Premchand atau Maithili Sharan Gupta. Daftar ini bisa berubah tiap tahun, jadi cek prospektus terbaru. Bagian menyimak, membaca, menulis, dan berbicara di sini adalah latihan bergaya CEFR, bukan tiruan makalah ujian Course 400.";

const C2_BOLI =
  "आज की संगोष्ठी में मैं एक पुराने प्रश्न को नए सिरे से उठाना चाहता हूँ: भाषा और बोली में अंतर क्या है? सामान्यतः माना जाता है कि भाषा व्यवस्थित और समृद्ध होती है, जबकि बोली अनगढ़ और सीमित। किंतु इतिहास इस धारणा का समर्थन नहीं करता। मध्यकाल में ब्रज और अवधी उत्तर भारत की प्रमुख साहित्यिक भाषाएँ थीं; सूरदास ने ब्रज में और तुलसीदास ने अवधी में वह साहित्य रचा जिसे आज भी कालजयी माना जाता है। उन्नीसवीं सदी में दिल्ली-मेरठ क्षेत्र की खड़ी बोली छापेखाने, पत्रकारिता और शिक्षा के सहारे मानक हिंदी का आधार बन गई, और वही ब्रज, जिसमें कभी अमर काव्य रचा गया था, बोली कहलाने लगी। स्पष्ट है कि किसी भाषिक रूप को भाषा या बोली कहने का निर्णय उसकी संरचना से कम, और उसके बोलने वालों की सामाजिक और राजनीतिक प्रतिष्ठा से अधिक तय होता है। इसलिए मानक भाषा का सम्मान करते हुए भी हमें बोलियों को उसकी बिगड़ी हुई संतान मानने की भूल नहीं करनी चाहिए; वे उसकी सहोदर हैं।";

const C2_SARAL =
  "संचालक: इन दिनों कई प्रकाशक प्रेमचंद जैसे लेखकों की कहानियों के सरल संस्करण निकाल रहे हैं, जिनमें कठिन शब्द बदल दिए जाते हैं और लंबे वर्णन काट दिए जाते हैं। क्या यह साहित्य की सेवा है या उसके साथ अन्याय? डॉ. सुधा: मेरी दृष्टि में यह अन्याय है, भले ही इरादा नेक हो। किसी कहानी का अर्थ केवल उसकी घटनाओं में नहीं, उसकी भाषा की बनावट में भी होता है। जब आप हल्कू की ठिठुरती रात के वर्णन को तीन वाक्यों में समेट देते हैं, तो पाठक को कथानक तो मिल जाता है, अनुभव नहीं मिलता। श्री विनोद: मैं डॉ. सुधा की चिंता समझता हूँ, पर व्यावहारिक स्थिति देखिए। जो किशोर मूल पाठ के पहले पन्ने पर ही हार मान लेता है, वह कुछ भी नहीं पढ़ता। सरल संस्करण उसके लिए एक सीढ़ी हो सकता है, बशर्ते उस पर साफ़ लिखा हो कि यह रूपांतर है, और मूल पाठ तक पहुँचने का रास्ता भी सुझाया गया हो। डॉ. सुधा: सीढ़ी वाली बात से मैं इनकार नहीं करती। मेरी आपत्ति तब है जब विद्यालय सीढ़ी को ही छत मान लेते हैं और पाठ्यक्रम में मूल पाठ की जगह रूपांतर ही पढ़ाया जाने लगता है।";

const C2_GIG =
  "अब समाचार-विश्लेषण। राज्य विधानसभा ने कल ऐप-आधारित मंचों से जुड़े कर्मियों, जैसे डिलीवरी-कर्मियों और कैब-चालकों, के लिए एक कल्याण-विधेयक पारित किया। विधेयक के अनुसार एक कल्याण-कोष बनाया जाएगा, जिसके लिए धन मंच-कंपनियों से प्रत्येक लेन-देन पर लिए जाने वाले एक छोटे उपकर के रूप में जुटाया जाएगा। इस कोष से दुर्घटना-बीमा और स्वास्थ्य-सहायता दी जाएगी। श्रम-अर्थशास्त्री डॉ. मीनाक्षी राव ने इसे सही दिशा में उठाया गया क़दम बताया, किंतु साथ ही दो आशंकाएँ भी जताईं। पहली, कंपनियाँ उपकर का भार चुपचाप ग्राहकों पर या स्वयं कर्मियों पर डाल सकती हैं। दूसरी, जब तक कर्मियों का पंजीकरण सरल और स्वचालित नहीं होगा, तब तक अधिकतर पात्र लोग योजना से बाहर ही रह जाएँगे। उन्होंने कहा कि इस क़ानून की सफलता उसके पाठ से नहीं, उसके क्रियान्वयन से आँकी जाएगी।";

const C2_KOSH =
  "साक्षात्कारकर्ता: आप तीस वर्षों से हिंदी कोश बना रहे हैं। किसी नए शब्द को कोश में जगह देने का आपका पैमाना क्या है? कोशकार: पैमाना एक ही है: प्रयोग। शब्द कहाँ से आया, यह इतिहास का प्रश्न है; कोश का प्रश्न यह है कि लोग उसे बरत रहे हैं या नहीं, और कितने समय से। मोबाइल शब्द अंग्रेज़ी से आया, पर आज गाँव की चौपाल में भी बोला जाता है, तो उसे बाहर रखना आँखें मूँद लेने जैसा होगा। साक्षात्कारकर्ता: शुद्धतावादी कहते हैं कि इससे हिंदी का स्वरूप बिगड़ रहा है। कोशकार: उनकी चिंता का मैं आदर करता हूँ, क्योंकि बिना सोचे-समझे शब्द उधार लेना आलस्य भी हो सकता है। पर भाषा कोई संग्रहालय नहीं, बहती नदी है। हिंदी ने अरबी, फ़ारसी, तुर्की और पुर्तगाली से शब्द लिए और फिर भी हिंदी ही रही। कमरा शब्द पुर्तगाली से आया है और क़लम अरबी से, पर क्या आज कोई इन्हें पराया मानता है?";

const C2_CHAAK =
  "कहानी-अंश: चाक\nबुधई कुम्हार का चाक पिछले तीन बरस से चुप था। बेटा शहर के किसी कारख़ाने में प्लास्टिक की बाल्टियाँ बनाता था और हर दीवाली पर आकर समझाता, 'बाबू, अब कौन मिट्टी का घड़ा ख़रीदता है? चाक बेच दो, कुछ पैसे ही मिल जाएँगे।' बुधई हर बार हामी भरता और हर बार चाक को उसी कोने में पड़ा रहने देता, जैसे कोई बूढ़ा अपने पुराने साथी को घर से निकालने की बात सुनकर अनसुनी कर दे।\nइस बार बेटा ख़रीदार भी साथ लाया था। उस आदमी ने चाक को उलट-पलटकर देखा, जैसे कसाई बकरी को देखता है, और दाम बताया। बुधई कुछ नहीं बोला। बस झुककर चाक के किनारे पर जमी धूल अँगूठे से पोंछने लगा। अँगूठा रुका तो उसके नीचे वह पुराना निशान उभर आया, जो उसके बाप ने कभी लोहे की कील से खोदा था।\n'अगले बरस,' उसने धीरे से कहा, 'अगले बरस बेच देंगे।'\nबेटा झुँझलाया, पर ख़रीदार हँस पड़ा। शायद वह जानता था कि कुछ सौदे दाम पर नहीं पटते।\n(कहानी: इस अभ्यास के लिए लिखी गई)";

const C2_BARAMDA =
  "ललित निबंध-अंश: बरामदे का अवसान\nपुराने घरों में बरामदा केवल एक वास्तु-अंग नहीं था; वह घर और संसार के बीच की देहरी था। यहाँ बैठकर दादी आते-जाते लोगों का हाल पूछ लेती थीं, डाकिया घड़ी भर सुस्ता लेता था, और पड़ोस का बच्चा बिना पूछे आकर बैठ जाता था। बरामदा न पूरी तरह भीतर था, न पूरी तरह बाहर; और शायद इसी अधूरेपन में उसकी सार्थकता थी। वह अतिथि को भीतर बुलाए बिना भी उसका स्वागत कर सकता था।\nआज के बहुमंज़िला आवासों में बरामदे की जगह बालकनी ने ले ली है, जो बाहर की ओर तो खुलती है, पर किसी की ओर नहीं खुलती। सुरक्षा के नाम पर हमने दरवाज़ों पर तीन-तीन ताले लगाए और निजता के नाम पर पड़ोसी का नाम तक जानना छोड़ दिया। हम मानते रहे कि हम एकांत ख़रीद रहे हैं; बिल में जो आया, वह अकेलापन था।";

const C2_GYAPAN =
  "कार्यालय ज्ञापन (अभ्यास हेतु नमूना)\nविषय: ई-फ़ाइल प्रणाली में टिप्पण हिंदी अथवा द्विभाषी रूप में प्रस्तुत करने के संबंध में।\nअधोहस्ताक्षरी को यह कहने का निदेश हुआ है कि निदेशालय में ई-फ़ाइल प्रणाली लागू होने के उपरांत भी अनेक अनुभाग टिप्पण केवल अंग्रेज़ी में प्रस्तुत कर रहे हैं, जो राजभाषा संबंधी निर्देशों के अनुरूप नहीं है। अतः एतद्द्वारा सभी अनुभागों को निर्देशित किया जाता है कि आगामी माह की पहली तारीख़ से सभी टिप्पण हिंदी अथवा द्विभाषी रूप में ही प्रस्तुत किए जाएँ। तकनीकी शब्दों के लिए आयोग द्वारा प्रकाशित मानक शब्दावली का प्रयोग किया जाए; जहाँ उपयुक्त हिंदी पर्याय उपलब्ध न हो, वहाँ अंग्रेज़ी शब्द कोष्ठक में दिया जा सकता है। जिन कर्मचारियों को हिंदी टंकण में कठिनाई हो, वे अपने अनुभाग-अधिकारी के माध्यम से प्रशिक्षण हेतु नामांकन करा सकते हैं। इस ज्ञापन का अनुपालन सुनिश्चित करने का दायित्व संबंधित अनुभाग-अधिकारियों का होगा।\nयह सक्षम प्राधिकारी के अनुमोदन से जारी किया जाता है।";

const C2_BAOLI =
  "राजस्थान और गुजरात के अनेक नगरों में सदियों पुरानी बावड़ियाँ आज भी खड़ी हैं। ये सीढ़ीदार कुएँ केवल जल-भंडार नहीं थे; गर्मियों में इनके ठंडे गलियारे लोगों के मिलने-बैठने के स्थान भी थे, और कई बावड़ियों की नक़्क़ाशी स्थापत्य-कला का उत्कृष्ट उदाहरण मानी जाती है। इनकी रचना इस समझ पर आधारित थी कि वर्षा का पानी कम समय में आता है पर साल भर काम आना चाहिए, इसलिए उसे धरती के भीतर सहेजना ही बुद्धिमानी है। नलों और नलकूपों के आने के बाद ये बावड़ियाँ उपेक्षित हो गईं। कई कूड़ाघर बन गईं, तो कई पर अतिक्रमण हो गया। विडंबना यह है कि आज वही नगर भूजल के तेज़ी से गिरते स्तर से जूझ रहे हैं। पिछले कुछ वर्षों में कुछ नगरपालिकाओं और नागरिक समूहों ने बावड़ियों की सफ़ाई और पुनर्जीवन का काम शुरू किया है, जिससे आसपास के कुओं का जल-स्तर सुधरा है। विशेषज्ञ मानते हैं कि इन संरचनाओं को केवल पर्यटन-स्थल के रूप में सजाने के बजाय जल-प्रबंधन की जीवित व्यवस्था के रूप में बहाल किया जाना चाहिए।";

const c2: Exam = {
  id: "hindi-c2",
  lang: "hindi",
  name: "Latihan kemahiran Hindi C2",
  fullName: "Latihan bergaya CEFR C2, merujuk program Kendriya Hindi Sansthan",
  org: ORG,
  level: "C2 (patokan CEFR, tidak resmi)",
  about: `${ABOUT_BASE} Latihan C2 ini untuk pemelajar yang sudah hampir setara penutur asli terdidik. Bahannya diarahkan ke jenjang tertinggi program itu, Course 400 Post-Graduate Diploma in Hindi (tanpa klaim setara resmi): cerpen dan ललित निबंध, kuliah tentang bahasa dan sastra, analisis berita, ज्ञापन resmi, मुहावरे dan लोकोक्तियाँ, kosakata तत्सम, serta esai, ringkasan (सार-लेखन), dan kuliah singkat secara lisan.`,
  format: [
    {
      name: "General Linguistics and Hindi Language (भाषाविज्ञान और हिंदी भाषा)",
      time: "ditetapkan institut",
      items: "makalah ujian",
      tasks: "Linguistik umum dan struktur bahasa Hindi. Di latihan ini: bagian संरचना और प्रयोग (संधि, समास, तत्सम, ejaan, kalimat baku)",
    },
    {
      name: "Text: Prose and Poetry (गद्य और पद्य)",
      time: "ditetapkan institut",
      items: "makalah ujian",
      tasks: "Kajian teks prosa dan puisi Hindi. Di latihan ini: cerpen dan ललित निबंध di bagian पढ़ना",
    },
    {
      name: "Indian Culture (भारतीय संस्कृति)",
      time: "ditetapkan institut",
      items: "makalah ujian",
      tasks: "Budaya India. Di latihan ini muncul lewat bacaan, peribahasa, dan topik esai",
    },
    {
      name: "Mata kuliah pilihan dan studi khusus",
      time: "ditetapkan institut",
      items: "satu pilihan + satu studi khusus",
      tasks: "Art of Communication, Translation: Theory and Practice, atau Teaching Material Production; studi khusus Premchand atau Maithili Sharan Gupta",
    },
    {
      name: "सुनना, पढ़ना, लिखना, बोलना (latihan bergaya CEFR)",
      time: "sekitar 2 jam 15 menit di latihan ini",
      items: "27 soal",
      tasks: "Kuliah, diskusi, analisis berita, wawancara; cerpen, esai, ज्ञापन; esai dan सार-लेखन; kuliah singkat dan tanggapan lisan",
    },
  ],
  scoring: SCORING,
  tips: [
    "Di tingkat C2, soal sering menanyakan nada dan sikap: व्यंग्य (ironi), आत्मालोचना, tidak setuju sebagian. Cari kata yang membawa penilaian (दुर्भाग्य से, भले ही, विडंबना यह है) dan metafora di kalimat penutup.",
    "Bedakan मुहावरा dan लोकोक्ति: मुहावरा adalah frasa yang berubah bentuk mengikuti kalimat (नाकों चने चबाना → नाकों चने चबाए), sedangkan लोकोक्ति adalah kalimat utuh yang dikutip apa adanya (का बरखा जब कृषि सुखाने).",
    "Kenali pasangan तत्सम dan तद्भव (अग्नि/आग, क्षेत्र/खेत, कर्म/काम). Teks resmi dan akademik memakai bentuk तत्सम; pilih satu register dan pertahankan sampai akhir.",
    "Ejaan tatsama sering keliru bahkan di tulisan penutur asli: उज्ज्वल, आशीर्वाद, प्रामाणिक, अत्यधिक, साम्राज्य. Hafalkan bentuk bakunya.",
    "Untuk सार-लेखन, buang contoh dan pengulangan, pertahankan gagasan pokok beserta hubungan sebab-akibatnya, beri judul, dan tulis dengan kata-katamu sendiri sekitar sepertiga panjang teks asli.",
  ],
  official: OFFICIAL,
  sources: C2_SOURCES,
  note: C2_NOTE,
  parts: [
    {
      id: "sunna",
      section: "सुनना Menyimak",
      title: "Menyimak: seminar, diskusi panel, analisis berita, wawancara",
      instructions: "Dengarkan audionya, lalu pilih jawaban yang paling tepat. Beberapa soal menanyakan maksud dan sikap pembicara, bukan hanya fakta.",
      minutes: 15,
      questions: [
        mc({
          task: "सुनना: व्याख्यान",
          audio: C2_BOLI,
          prompt: "वक्ता के अनुसार किसी भाषिक रूप को 'भाषा' या 'बोली' कहने का निर्णय मुख्यतः किससे तय होता है?",
          opts: ["बोलने वालों की सामाजिक और राजनीतिक प्रतिष्ठा से", "उसकी व्याकरणिक संरचना की जटिलता से", "उसके शब्द-भंडार के आकार से", "उसमें रचे गए साहित्य की मात्रा से"],
          explain: "Pembicara berkata keputusan itu ditentukan संरचना से कम, प्रतिष्ठा से अधिक. Opsi 'jumlah karya sastra' terbantah oleh contoh ब्रज: sastranya agung, tetapi tetap disebut बोली.",
        }),
        mc({
          task: "सुनना: व्याख्यान",
          audio: C2_BOLI,
          prompt: "वक्ता ब्रज का उदाहरण किस बात को सिद्ध करने के लिए देता है?",
          opts: ["जो रूप कभी साहित्यिक भाषा था, वह परिस्थितियाँ बदलने पर बोली कहलाने लगा", "ब्रज खड़ी बोली से अधिक व्यवस्थित भाषा है", "महाकाव्य केवल मानक भाषा में ही रचे जा सकते हैं", "छापेखाने ने ब्रज साहित्य को नष्ट कर दिया"],
        }),
        mc({
          task: "सुनना: परिचर्चा",
          audio: C2_SARAL,
          prompt: "डॉ. सुधा के अनुसार सरल संस्करण पढ़ने वाला पाठक क्या खो देता है?",
          opts: ["भाषा की बनावट से मिलने वाला अनुभव", "कहानी का कथानक", "लेखक का नाम और परिचय", "कहानी के मुख्य पात्र"],
          explain: "पाठक को कथानक तो मिल जाता है, अनुभव नहीं मिलता: alur tetap didapat, yang hilang adalah pengalaman yang lahir dari tekstur bahasanya.",
        }),
        mc({
          task: "सुनना: परिचर्चा",
          audio: C2_SARAL,
          prompt: "चर्चा के अंत तक दोनों वक्ताओं में किस बात पर सहमति दिखती है?",
          opts: ["सरल संस्करण मूल पाठ तक पहुँचने का साधन बन सकता है, उसका विकल्प नहीं", "विद्यालयों में केवल रूपांतर पढ़ाए जाने चाहिए", "सरल संस्करणों पर तुरंत रोक लगनी चाहिए", "किशोरों के लिए प्रेमचंद बहुत कठिन हैं, इसलिए उन्हें छोड़ देना चाहिए"],
          explain: "Dr. Sudha menerima gagasan 'tangga' (सीढ़ी वाली बात से मैं इनकार नहीं करती). Keberatannya hanya bila sekolah menganggap tangga itu sebagai atap (सीढ़ी को ही छत मान लेना), yaitu versi sederhana menggantikan teks asli.",
        }),
        mc({
          task: "सुनना: समाचार-विश्लेषण",
          audio: C2_GIG,
          prompt: "विधेयक के अनुसार कल्याण-कोष के लिए धन कैसे जुटाया जाएगा?",
          opts: ["मंच-कंपनियों से हर लेन-देन पर लिए जाने वाले उपकर से", "कर्मियों के वेतन से मासिक कटौती द्वारा", "राज्य के वार्षिक बजट से", "ग्राहकों से सीधे लिए जाने वाले दान से"],
          explain: "Undang-undangnya memungut उपकर (pungutan) dari perusahaan platform per transaksi. Bahwa bebannya bisa digeser ke pelanggan atau pekerja adalah kekhawatiran analis, bukan isi undang-undang.",
        }),
        mc({
          task: "सुनना: समाचार-विश्लेषण",
          audio: C2_GIG,
          prompt: "डॉ. राव की दूसरी आशंका किससे जुड़ी है?",
          opts: ["जटिल पंजीकरण के कारण पात्र कर्मियों का योजना से बाहर रह जाना", "बीमा कंपनियों द्वारा दावे ठुकराया जाना", "विधेयक का न्यायालय में अटक जाना", "कंपनियों का राज्य छोड़कर चले जाना"],
        }),
        mc({
          task: "सुनना: साक्षात्कार",
          audio: C2_KOSH,
          prompt: "कोशकार किसी शब्द को कोश में शामिल करने का मुख्य आधार क्या मानते हैं?",
          opts: ["लोगों में उसका प्रचलित प्रयोग", "उसका संस्कृत से उद्गम", "उसकी वर्तनी की सरलता", "शुद्धतावादियों की स्वीकृति"],
        }),
        mc({
          task: "सुनना: साक्षात्कार",
          audio: C2_KOSH,
          prompt: "शुद्धतावादियों के प्रति कोशकार का रवैया कैसा है?",
          opts: ["वे उनकी चिंता को आंशिक रूप से उचित मानते हैं, पर उनके निष्कर्ष से असहमत हैं", "वे उनसे पूरी तरह सहमत हैं", "वे उनका उपहास और तिरस्कार करते हैं", "वे इस बहस को निरर्थक मानकर उदासीन रहते हैं"],
          explain: "उनकी चिंता का मैं आदर करता हूँ ... पर भाषा कोई संग्रहालय नहीं: ia menghargai kekhawatiran itu (meminjam kata tanpa pikir bisa jadi kemalasan), tetapi menolak kesimpulan bahwa kata serapan merusak bahasa Hindi.",
        }),
      ],
    },
    {
      id: "padhna",
      section: "पढ़ना Membaca",
      title: "Membaca: cerpen, ललित निबंध, ज्ञापन resmi",
      instructions: "Baca teksnya dengan teliti. Soal menanyakan makna tersirat, majas, nada, dan istilah resmi.",
      minutes: 25,
      questions: [
        mc({
          task: "पढ़ना: कहानी",
          passage: C2_CHAAK,
          prompt: "बुधई हर बार हामी भरकर भी चाक क्यों नहीं बेचता?",
          opts: ["चाक से उसका भावनात्मक और पारिवारिक लगाव है", "उसे और ऊँचा दाम मिलने की आशा है", "वह फिर से घड़े बनाकर बेचना चाहता है", "बेटा भीतर से चाक बेचना नहीं चाहता"],
          explain: "Roda itu digambarkan seperti sahabat lama (पुराने साथी), dan di bawah debunya muncul tanda yang dulu diukir ayahnya: ikatan emosional dan warisan keluarga, bukan soal harga.",
        }),
        mc({
          task: "पढ़ना: कहानी",
          passage: C2_CHAAK,
          prompt: "'जैसे कसाई बकरी को देखता है' उपमा से ख़रीदार के बारे में क्या संकेत मिलता है?",
          opts: ["वह चाक को केवल बिकाऊ वस्तु मानकर, बिना किसी भावना के परख रहा है", "वह पशुओं का व्यापारी है", "वह चाक से डरता है", "वह बुधई के प्रति गहरी सहानुभूति रखता है"],
        }),
        mc({
          task: "पढ़ना: कहानी",
          passage: C2_CHAAK,
          prompt: "अंतिम वाक्य 'कुछ सौदे दाम पर नहीं पटते' का आशय क्या है?",
          opts: ["कुछ चीज़ों का मूल्य पैसे से तय नहीं होता, इसलिए उनका सौदा मोल-भाव से पूरा नहीं होता", "ख़रीदार ने और कम दाम देने का निश्चय किया", "बुधई ने चाक बहुत ऊँचे दाम पर बेच दिया", "बेटे और ख़रीदार में झगड़ा हो गया"],
          explain: "सौदा पटना = kesepakatan jual-beli tercapai. Pembeli tertawa karena paham: 'tahun depan' Budhai berarti tidak akan pernah, dan harga berapa pun tidak akan mengubahnya.",
        }),
        mc({
          task: "पढ़ना: ललित निबंध",
          passage: C2_BARAMDA,
          prompt: "लेखक के अनुसार बरामदे की सार्थकता किसमें थी?",
          opts: ["भीतर और बाहर के बीच की उसकी स्थिति में, जो बिना औपचारिकता के मेल-जोल संभव बनाती थी", "उसकी सुंदर वास्तुकला में", "घर की सुरक्षा बढ़ाने में", "अतिथियों को घर से दूर रखने में"],
          explain: "न पूरी तरह भीतर था, न पूरी तरह बाहर; और शायद इसी अधूरेपन में उसकी सार्थकता थी: maknanya justru pada posisi 'setengah' itu, ruang tempat tamu disambut tanpa harus diundang masuk.",
        }),
        mc({
          task: "पढ़ना: ललित निबंध",
          passage: C2_BARAMDA,
          prompt: "'बालकनी बाहर की ओर तो खुलती है, पर किसी की ओर नहीं खुलती' का आशय क्या है?",
          opts: ["बालकनी से दृश्य तो मिलता है, पर लोगों से संवाद या संबंध का अवसर नहीं मिलता", "बालकनी के दरवाज़े ठीक से नहीं खुलते", "बालकनी केवल ऊँची मंज़िलों पर बनाई जाती है", "बालकनी से किसी को भी घर में आने की अनुमति नहीं होती"],
        }),
        mc({
          task: "पढ़ना: ललित निबंध",
          passage: C2_BARAMDA,
          prompt: "अंतिम वाक्य में लेखक का स्वर कैसा है?",
          opts: ["व्यंग्यपूर्ण और आत्मालोचनात्मक", "उत्साहपूर्ण और प्रशंसात्मक", "तटस्थ और केवल सूचनात्मक", "क्रोधपूर्ण और दूसरों पर आरोप लगाने वाला"],
          explain: "Penulis memakai हम (kita, termasuk dirinya) dan metafora belanja: kita kira membeli एकांत (kesendirian yang dipilih), tetapi tagihannya berisi अकेलापन (kesepian). Itu ironi yang mengkritik diri sendiri, bukan menuduh orang lain.",
        }),
        mc({
          task: "पढ़ना: कार्यालयी हिंदी",
          passage: C2_GYAPAN,
          prompt: "यह ज्ञापन किस स्थिति को सुधारना चाहता है?",
          opts: ["ई-फ़ाइल में टिप्पण केवल अंग्रेज़ी में प्रस्तुत किए जाना", "कर्मचारियों का ई-फ़ाइल प्रणाली का प्रयोग न करना", "निदेशालय में तकनीकी शब्दावली का अभाव", "अनुभाग-अधिकारियों का प्रशिक्षण न लेना"],
        }),
        mc({
          task: "पढ़ना: कार्यालयी हिंदी",
          passage: C2_GYAPAN,
          prompt: "ज्ञापन में प्रयुक्त 'अधोहस्ताक्षरी' शब्द का अर्थ क्या है?",
          opts: ["नीचे हस्ताक्षर करने वाला, अर्थात् ज्ञापन जारी करने वाला अधिकारी", "जिसके हस्ताक्षर अभी होने बाक़ी हैं", "ज्ञापन पाने वाला कर्मचारी", "हस्ताक्षर की प्रमाणित प्रति"],
          explain: "अधः (bawah) + हस्ताक्षरी (penanda tangan) = yang bertanda tangan di bawah ini. Surat dinas Hindi lazim dibuka dengan अधोहस्ताक्षरी को यह कहने का निदेश हुआ है कि ...",
        }),
        mc({
          task: "पढ़ना: कार्यालयी हिंदी",
          passage: C2_GYAPAN,
          prompt: "ज्ञापन के अनुसार निम्नलिखित में से कौन-सी बात सही नहीं है?",
          opts: ["तकनीकी शब्दों के लिए अंग्रेज़ी का प्रयोग पूरी तरह वर्जित है", "हिंदी टंकण के प्रशिक्षण के लिए अनुभाग-अधिकारी के माध्यम से नामांकन कराया जा सकता है", "अनुपालन सुनिश्चित करने का दायित्व अनुभाग-अधिकारियों का है", "टिप्पण द्विभाषी रूप में भी प्रस्तुत किए जा सकते हैं"],
          explain: "Memo membolehkan kata Inggris dalam kurung (कोष्ठक में) bila padanan Hindi yang tepat belum ada, jadi tidak 'dilarang sama sekali'.",
        }),
      ],
    },
    {
      id: "sanrachna",
      section: "संरचना और प्रयोग",
      title: "Struktur dan penggunaan: मुहावरे, लोकोक्तियाँ, तत्सम, ejaan",
      instructions: "Pilih jawaban yang paling tepat dari segi makna, tata bahasa, dan ejaan baku. Baca penjelasannya setelah menjawab.",
      minutes: 8,
      questions: [
        mc({
          task: "प्रयोग: मुहावरा",
          prompt: "बिहारी के दोहों के बारे में प्रायः कहा जाता है कि उन्होंने दो पंक्तियों में ___।",
          opts: ["गागर में सागर भर दिया", "ऊँट के मुँह में जीरा डाल दिया", "तिल का ताड़ बना दिया", "बाल की खाल निकाल दी"],
          explain: "गागर में सागर भरना = memuat makna luas dalam bentuk yang sangat ringkas, pujian klasik untuk doha Bihari. तिल का ताड़ बनाना = membesar-besarkan, बाल की खाल निकालना = terlalu cerewet pada hal remeh, ऊँट के मुँह में जीरा = jauh terlalu sedikit.",
        }),
        mc({
          task: "प्रयोग: लोकोक्ति",
          prompt: "बाढ़ का पानी उतर जाने के दो सप्ताह बाद राहत-सामग्री गाँव पहुँची। गाँव वालों के लिए कौन-सी लोकोक्ति सबसे उपयुक्त है?",
          opts: ["का बरखा जब कृषि सुखाने", "नाच न जाने आँगन टेढ़ा", "आम के आम गुठलियों के दाम", "जिसकी लाठी उसकी भैंस"],
          explain: "का बरखा जब कृषि सुखाने (dari रामचरितमानस) = apa gunanya hujan setelah tanaman kering: bantuan yang datang terlambat tidak berguna. नाच न जाने आँगन टेढ़ा = menyalahkan keadaan atas ketidakmampuan sendiri; आम के आम गुठलियों के दाम = untung ganda; जिसकी लाठी उसकी भैंस = yang kuat yang berkuasa.",
        }),
        mc({
          task: "प्रयोग: तत्सम शब्दावली",
          prompt: "'कृतघ्न' का विलोम शब्द कौन-सा है?",
          opts: ["कृतज्ञ", "कृतार्थ", "कृत्रिम", "कृपण"],
          explain: "कृतघ्न = tidak tahu berterima kasih; lawannya कृतज्ञ = tahu berterima kasih. कृतार्थ = merasa terpenuhi maksudnya, कृत्रिम = buatan, कृपण = kikir.",
        }),
        mc({
          task: "संरचना: वाक्य-शुद्धि",
          prompt: "कौन-सा वाक्य शुद्ध है?",
          opts: ["प्रत्येक विद्यार्थी को अपना परिचय-पत्र साथ लाना है।", "प्रत्येक विद्यार्थियों को अपना परिचय-पत्र साथ लाना है।", "हर एक प्रत्येक विद्यार्थी को अपना परिचय-पत्र साथ लाना है।", "प्रत्येक विद्यार्थी को अपनी परिचय-पत्र साथ लाना है।"],
          explain: "प्रत्येक sudah bermakna 'setiap', jadi diikuti kata benda tunggal (विद्यार्थी, bukan विद्यार्थियों) dan tidak digandakan dengan हर एक. परिचय-पत्र maskulin (पत्र), maka अपना.",
        }),
        mc({
          task: "संरचना: वर्तनी",
          prompt: "किस विकल्प में तीनों शब्दों की वर्तनी शुद्ध है?",
          opts: ["आशीर्वाद, उज्ज्वल, प्रामाणिक", "आर्शीवाद, उज्ज्वल, प्रामाणिक", "आशीर्वाद, उज्वल, प्रामाणिक", "आशीर्वाद, उज्ज्वल, प्रमाणिक"],
          explain: "आशीः + वाद → आशीर्वाद (र् sebelum व, bukan sesudah ई). उत् + ज्वल → उज्ज्वल (ज dobel). प्रमाण + इक → प्रामाणिक (vokal pertama memanjang, seperti इतिहास → ऐतिहासिक).",
        }),
        gap({
          task: "प्रयोग: तत्सम शब्दावली",
          prompt: "उपन्यास की इस समीक्षा में रिक्त स्थान भरिए।",
          text: "इस उपन्यास में लेखक ने ग्रामीण जीवन का [0] चित्रण किया है। कथा का [1] इतना सुगठित है कि पाठक अंत तक बँधा रहता है, यद्यपि कहीं-कहीं वर्णन [2] प्रतीत होता है।",
          gaps: [
            ["यथार्थपरक", "अलौकिक", "अप्रासंगिक", "अनुपयुक्त"],
            ["विन्यास", "विन्यस्त", "विनाश", "विनय"],
            ["अतिविस्तृत", "सुगठित", "प्रभावशाली", "मर्मस्पर्शी"],
          ],
          explain: "[0] Ulasan ini memuji, dan potret kehidupan desa yang dipuji adalah यथार्थपरक (realistis); अप्रासंगिक dan अनुपयुक्त bernada mencela, अलौकिक (gaib) tidak cocok. [1] विन्यास = susunan (kata benda); विन्यस्त adalah kata sifat. [2] यद्यपि menuntut kritik: deskripsi kadang अतिविस्तृत (terlalu panjang); tiga opsi lain justru pujian.",
        }),
      ],
    },
    {
      id: "likhit",
      section: "लिखित अभिव्यक्ति",
      title: "Ekspresi tulis: esai dan ringkasan (सार-लेखन)",
      instructions: "Kerjakan dua tugas. Gunakan register formal yang konsisten dan periksa ejaan tatsama.",
      minutes: 75,
      questions: [
        {
          type: "write",
          task: "लिखित अभिव्यक्ति: निबंध",
          prompt: "विषय: 'साहित्य समाज का दर्पण है।' क्या यह कथन डिजिटल युग में भी उतना ही सार्थक है? हिंदी या इंडोनेशियाई साहित्य से कम-से-कम एक उदाहरण लेकर एक विचारोत्तेजक निबंध लिखिए (लगभग 300 शब्द)।",
          minWords: 260,
          maxWords: 380,
          minutes: 60,
          checklist: [
            "Judul yang bernas dan pendahuluan yang mempersoalkan pernyataan, bukan sekadar mengulanginya.",
            "Contoh sastra yang tepat (misalnya Premchand atau novelis Indonesia) dan dijelaskan relevansinya.",
            "Batas metafora 'cermin' diuji: penulis memilih sudut pandang; sastra juga 'pelita' (दीपक).",
            "Kaitan dengan media digital dan kesimpulan yang memperhalus posisi awal.",
            "Kosakata तत्सम dan konjungsi formal (किंतु, अतः, यद्यपि, इसीलिए) dipakai dengan tepat; ejaan diperiksa.",
          ],
          model:
            "साहित्य: दर्पण, दीपक या दोनों?\n\n'साहित्य समाज का दर्पण है' यह उक्ति हिंदी आलोचना में इतनी बार दोहराई गई है कि इस पर प्रश्न उठाना लगभग धृष्टता लगती है। फिर भी डिजिटल युग में, जब हर व्यक्ति के हाथ में अपनी अभिव्यक्ति का मंच है, इस कथन की पुनर्परीक्षा आवश्यक है।\n\nइसमें संदेह नहीं कि श्रेष्ठ साहित्य अपने समय का प्रामाणिक दस्तावेज़ होता है। प्रेमचंद की कहानियों से बीसवीं सदी के आरंभिक दशकों के किसान-जीवन की जो छवि मिलती है, वह किसी सरकारी प्रतिवेदन से अधिक जीवंत और विश्वसनीय है। इंडोनेशिया में प्रमुद्य अनंत तूर के उपन्यास भी औपनिवेशिक समाज के अंतर्विरोधों को इसी प्रकार उजागर करते हैं।\n\nकिंतु दर्पण की उपमा की अपनी सीमाएँ हैं। दर्पण केवल प्रतिबिंबित करता है, चुनाव नहीं करता; जबकि लेखक तय करता है कि क्या दिखाना है और किस कोण से। इसीलिए साहित्य को दर्पण के साथ-साथ दीपक भी कहा गया है, जो केवल यथार्थ नहीं दिखाता, बल्कि संभावित भविष्य की ओर संकेत भी करता है। आज की स्थिति और भी जटिल है। सोशल मीडिया पर प्रतिदिन करोड़ों शब्द लिखे जाते हैं, जो समाज की तात्कालिक प्रतिक्रियाओं को तो दर्ज करते हैं, पर उनमें वह ठहराव और गहराई प्रायः नहीं होती जो साहित्य की पहचान है। यदि दर्पण का अर्थ केवल प्रतिबिंब है, तो यह काम अब डिजिटल मंच साहित्य से कहीं अधिक तेज़ी से कर रहे हैं।\n\nअतः मेरा निष्कर्ष है कि डिजिटल युग में यह कथन अप्रासंगिक नहीं हुआ, बल्कि उसकी ज़िम्मेदारी बढ़ गई है। जब प्रतिबिंबों की बाढ़ हो, तब साहित्य का दायित्व है कि वह शोर में से अर्थ छाँटे, क्षणिक को स्थायी से अलग करे, और पाठक को केवल यह न दिखाए कि समाज कैसा है, बल्कि यह भी सुझाए कि वह कैसा हो सकता है।",
        },
        {
          type: "write",
          task: "लिखित अभिव्यक्ति: सार-लेखन",
          prompt: "नीचे दिए गद्यांश का सार लगभग एक-तिहाई शब्दों में (60–90 शब्द) अपने शब्दों में लिखिए और उसे एक उपयुक्त शीर्षक दीजिए।",
          passage: C2_BAOLI,
          minWords: 60,
          maxWords: 90,
          minutes: 15,
          checklist: [
            "Judul yang mencakup inti teks, bukan hanya satu detailnya.",
            "Empat gagasan pokok tercakup: fungsi बावड़ी dulu, pengabaian, ironi krisis air tanah, dan saran para ahli.",
            "Contoh rinci (koridor sejuk, ukiran, tempat sampah) diringkas atau dibuang.",
            "Kalimat sendiri, bukan salinan kalimat teks; tanpa pendapat pribadi.",
            "Panjang 60–90 kata.",
          ],
          model:
            "बावड़ियाँ: विरासत से जल-समाधान तक\n\nराजस्थान और गुजरात की पुरानी बावड़ियाँ वर्षा-जल को धरती में सहेजने की सूझबूझ पर बनी थीं और सामाजिक मेल-जोल के स्थान भी थीं। आधुनिक जल-आपूर्ति आने पर वे उपेक्षा और अतिक्रमण की शिकार हुईं, जबकि वही नगर आज भूजल-संकट झेल रहे हैं। हाल में कुछ स्थानों पर उनके पुनर्जीवन से जल-स्तर सुधरा है। विशेषज्ञों के अनुसार उन्हें केवल पर्यटन के लिए सजाने के बजाय जल-प्रबंधन के जीवित साधन के रूप में बहाल करना चाहिए।",
        },
      ],
    },
    {
      id: "maukhik",
      section: "मौखिक अभिव्यक्ति",
      title: "Ekspresi lisan: kuliah singkat dan tanggapan",
      instructions: "Bicaralah dengan register formal dan runtut, seolah di depan penguji. Rekam jawaban, lalu periksa dengan daftar periksa.",
      minutes: 12,
      questions: [
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: व्याख्यान",
          prompt: "विषय: 'प्रेमचंद की कहानियों में ग्रामीण भारत'। कल्पना कीजिए कि आप स्नातकोत्तर कक्षा के सामने लगभग चार मिनट का संक्षिप्त व्याख्यान दे रहे हैं। कम-से-कम दो कहानियों का उल्लेख कीजिए और अंत में उनकी आज की प्रासंगिकता पर अपना मत दीजिए।",
          prepSeconds: 180,
          speakSeconds: 240,
          checklist: [
            "Pembukaan yang menyebut pokok bahasan dan alasan pentingnya.",
            "Dua atau tiga poin bernomor (सबसे पहले, दूसरे, तीसरे) dengan contoh cerita yang tepat (पूस की रात, कफ़न, ईदगाह, dan lainnya).",
            "Analisis, bukan hanya ringkasan alur: apa yang ditunjukkan cerita tentang kemiskinan, utang, atau ketidakadilan.",
            "Penutup dengan pendapat tentang relevansi masa kini.",
            "Pelafalan jelas, termasuk bunyi aspirasi dan retrofleks, serta tempo yang tenang.",
          ],
          model:
            "आज मैं प्रेमचंद की कहानियों में ग्रामीण भारत के चित्रण पर कुछ बातें रखना चाहता हूँ। प्रेमचंद को कथा-सम्राट कहा जाता है, और इसका एक बड़ा कारण यह है कि उन्होंने हिंदी कहानी को राजा-रानियों और चमत्कारों की दुनिया से निकालकर खेत-खलिहान तक पहुँचाया। सबसे पहले, उनके पात्र साधारण किसान, मज़दूर और स्त्रियाँ हैं, जिनकी समस्याएँ कर्ज़, ग़रीबी और सामाजिक अन्याय से जुड़ी हैं। पूस की रात का हल्कू कर्ज़ चुकाने के कारण अपने लिए कंबल तक नहीं ख़रीद पाता, और अंत में खेत उजड़ जाने पर भी एक अजीब राहत महसूस करता है, क्योंकि अब उसे ठंड में रात भर पहरा नहीं देना पड़ेगा। यह अंत बताता है कि ग़रीबी मनुष्य की संवेदना को किस तरह बदल देती है। दूसरे, प्रेमचंद गाँव को आदर्श बनाकर नहीं दिखाते। कफ़न जैसी कहानी दिखाती है कि लगातार शोषण ने कुछ पात्रों को कितना संवेदनहीन बना दिया है। तीसरे, उनकी भाषा सहज हिंदुस्तानी है, जिसमें उर्दू और ग्रामीण बोलचाल के शब्द स्वाभाविक रूप से घुले हैं। मेरे विचार में यही कारण है कि लगभग सौ वर्ष बाद भी उनकी कहानियाँ पुरानी नहीं लगतीं। जब तक गाँवों में कर्ज़ और असमानता है, तब तक हल्कू और होरी हमारे समकालीन हैं।",
        },
        {
          type: "speak",
          task: "मौखिक अभिव्यक्ति: प्रतिक्रिया",
          prompt: "परीक्षक कहता है: 'अनुवाद में मूल रचना की आत्मा हमेशा खो जाती है, इसलिए साहित्य को केवल मूल भाषा में ही पढ़ना चाहिए।' इस कथन पर सूक्ष्म और संतुलित उत्तर दीजिए।",
          prepSeconds: 60,
          speakSeconds: 150,
          checklist: [
            "Mengakui bagian yang benar dari pernyataan dengan contoh (permainan kata, irama puisi, idiom).",
            "Menunjukkan kelemahan logikanya: tanpa terjemahan, kebanyakan pembaca tidak akan mengenal sastra dunia sama sekali.",
            "Contoh konkret, misalnya terjemahan karya Hindi ke bahasa Indonesia atau sebaliknya.",
            "Kesimpulan yang bernuansa, bukan sekadar 'setuju' atau 'tidak setuju'.",
          ],
          model:
            "इस कथन में सच्चाई का एक अंश अवश्य है। कविता की लय, शब्दों का खेल और मुहावरों की ध्वनि किसी दूसरी भाषा में पूरी तरह नहीं उतर पाती। 'गागर में सागर' जैसे प्रयोग का अनुवाद करते ही उसका सौंदर्य आधा रह जाता है। परंतु इससे यह निष्कर्ष निकालना कि साहित्य केवल मूल भाषा में पढ़ा जाए, मुझे अव्यावहारिक और कुछ हद तक अभिजात्य लगता है। कोई भी व्यक्ति दस-बीस भाषाएँ नहीं सीख सकता। यदि अनुवाद न होते, तो अधिकांश भारतीय पाठक टॉलस्टॉय को और अधिकांश इंडोनेशियाई पाठक प्रेमचंद को कभी जान ही न पाते। अनुवाद में कुछ खोता है, यह सच है, पर बहुत कुछ मिलता भी है: एक पूरी संस्कृति से परिचय। इसलिए मेरा मत है कि प्रश्न अनुवाद को त्यागने का नहीं, अच्छे अनुवाद की माँग करने का है। और जहाँ संभव हो, अनुवाद को मूल भाषा सीखने की पहली सीढ़ी बनाया जाए।",
        },
      ],
    },
  ],
};

export const hindiHigher: Exam[] = [a2, b1, b2, c1, c2];
