import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal latihan Hindi A1: 9–12 soal per jenis tugas objektif, 9 isian
 * formulir, 6 pesan tulis, dan 6 soal per tugas lisan, bertahap dari Dasar
 * (kalimat है/हूँ, sapaan) ke Mahir (A1 atas: ने, था, teks lebih panjang).
 * Semua soal ditulis tim Tutur meniru jenis tugas program Kendriya Hindi
 * Sansthan dan latihan bergaya CEFR, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

// ---------- Nama tugas ----------

const L_DLG = "छोटी बातचीत";
const L_ANN = "घोषणा";
const R_SIGN = "सूचना और संकेत";
const R_TEXT = "छोटा पाठ";
const S_GRAM = "व्याकरण";
const S_VOC = "शब्दावली";
const W_FORM = "फ़ॉर्म भरना";
const W_MSG = "छोटा संदेश";
const O_INTRO = "अपना परिचय";
const O_ROLE = "स्थिति पर बातचीत";

// ---------- सुनना: छोटी बातचीत ----------

const D_NAME = "महिला: आपका नाम क्या है? पुरुष: मेरा नाम अमित है। महिला: आप कहाँ से हैं? पुरुष: मैं पुणे से हूँ।";
const D_TEA = "पुरुष: यह चाय कितने की है? महिला: बीस रुपये की। पुरुष: और समोसा? महिला: समोसा दस रुपये का है।";
const D_PEN = "महिला: क्या आपके पास पेन है? पुरुष: हाँ, यह लीजिए। महिला: बहुत धन्यवाद।";
const D_MARKET = "पुरुष: आज शाम को क्या कर रही हो? महिला: मैं बाज़ार जा रही हूँ। मुझे सब्ज़ियाँ ख़रीदनी हैं। पुरुष: मैं भी चलूँ? महिला: हाँ, छह बजे मिलते हैं।";
const D_BANK = "महिला: माफ़ कीजिए, बैंक कहाँ है? पुरुष: सीधे जाइए, फिर बाएँ मुड़िए। बैंक पोस्ट ऑफ़िस के सामने है।";
const D_FAMILY = "पुरुष: तुम्हारे परिवार में कितने लोग हैं? महिला: पाँच। मेरे माता-पिता, मेरी दो बहनें और मैं।";
const D_DOCTOR =
  "महिला: नमस्ते, क्या मैं आज डॉक्टर शर्मा से मिल सकती हूँ? पुरुष: माफ़ कीजिए, डॉक्टर साहब आज नहीं हैं। कल सुबह दस बजे आइए। महिला: क्या मैं कल ग्यारह बजे आ सकती हूँ? पुरुष: हाँ, ग्यारह बजे भी ठीक है।";
const D_PARTY =
  "पुरुष: कल तुम पार्टी में क्यों नहीं आईं? महिला: मैं आना चाहती थी, पर मेरी माँ बीमार थीं। मैं उनके साथ घर पर थी। पुरुष: अब वे कैसी हैं? महिला: अब ठीक हैं, धन्यवाद।";

const dialogues: Question[] = [
  ...choose(L_DLG, 1, { audio: D_NAME }, [
    ["पुरुष का नाम क्या है?", ["अमित", "अनिल", "अजय", "आमिर"], "Pria berkata मेरा नाम अमित है (merā nām Amit hai), 'nama saya Amit'."],
    ["पुरुष कहाँ से है?", ["पुणे", "पटना", "पुरी", "पानीपत"], "मैं पुणे से हूँ (main Puṇe se hūn): से (se) = dari. Nama kota lain hanya mirip bunyinya."],
  ]),
  ...choose(L_DLG, 1, { audio: D_TEA }, [
    ["समोसा कितने का है?", ["दस रुपये", "बीस रुपये", "तीस रुपये", "दो रुपये"], "समोसा दस रुपये का है (samosā das rupaye kā hai). बीस (bīs) = 20 adalah harga चाय (chāy)."],
  ]),
  ...choose(L_DLG, 1, { audio: D_PEN }, [
    ["महिला को क्या चाहिए?", ["पेन", "किताब", "पानी", "फ़ोन"], "Wanita bertanya क्या आपके पास पेन है? (kyā āpke pās pen hai?), 'apakah Anda punya pulpen?'."],
  ]),
  ...choose(L_DLG, 2, { audio: D_MARKET }, [
    ["महिला बाज़ार क्यों जा रही है?", ["सब्ज़ियाँ ख़रीदने", "कपड़े ख़रीदने", "दोस्त से मिलने", "खाना खाने"], "मुझे सब्ज़ियाँ ख़रीदनी हैं (mujhe sabziyān kharīdnī hain), 'saya harus membeli sayur'."],
    ["वे कितने बजे मिलेंगे?", ["छह बजे", "सात बजे", "पाँच बजे", "आठ बजे"], "छह बजे मिलते हैं (chhah baje milte hain), 'kita bertemu jam enam'."],
  ]),
  ...choose(L_DLG, 2, { audio: D_BANK }, [
    ["बैंक कहाँ है?", ["पोस्ट ऑफ़िस के सामने", "पोस्ट ऑफ़िस के पीछे", "स्कूल के पास", "अस्पताल के सामने"], "के सामने (ke sāmne) = di depan; पोस्ट ऑफ़िस (posṭ ofis) = kantor pos. बाएँ (bāen) = ke kiri hanya petunjuk arah."],
  ]),
  ...choose(L_DLG, 2, { audio: D_FAMILY }, [
    ["महिला की कितनी बहनें हैं?", ["दो", "तीन", "पाँच", "एक"], "मेरी दो बहनें (merī do bahnen) = dua saudara perempuan. पाँच (pānch) adalah jumlah seluruh anggota keluarga."],
  ]),
  ...choose(L_DLG, 3, { audio: D_DOCTOR }, [
    ["महिला डॉक्टर से मिलने कब आएगी?", ["कल ग्यारह बजे", "कल दस बजे", "आज ग्यारह बजे", "आज दस बजे"], "Petugas menyarankan jam sepuluh, tetapi wanita minta ग्यारह बजे (gyārah baje) dan disetujui: ग्यारह बजे भी ठीक है."],
    ["डॉक्टर शर्मा के बारे में क्या सही है?", ["वे आज नहीं हैं।", "वे आज शाम को आएँगे।", "वे हर दिन ग्यारह बजे आते हैं।", "वे दूसरे अस्पताल में हैं।"], "डॉक्टर साहब आज नहीं हैं (ḍākṭar sāhab āj nahīn hain), 'pak dokter hari ini tidak ada'. Opsi lain tidak disebut."],
  ]),
  ...choose(L_DLG, 3, { audio: D_PARTY }, [
    ["महिला पार्टी में क्यों नहीं आई?", ["उसकी माँ बीमार थीं।", "वह ख़ुद बीमार थी।", "वह दफ़्तर में थी।", "उसे पार्टी पसंद नहीं है।"], "मेरी माँ बीमार थीं (merī mān bīmār thīn), 'ibu saya sakit'; ia menemani ibunya di rumah. थीं = bentuk lampau hormat untuk ibu."],
    ["अब उसकी माँ कैसी हैं?", ["ठीक हैं", "बहुत बीमार हैं", "अस्पताल में हैं", "घर पर नहीं हैं"], "अब ठीक हैं (ab ṭhīk hain), 'sekarang sudah baik'. अब (ab) = sekarang."],
  ]),
];

// ---------- सुनना: घोषणा ----------

const A_SHOP = "कृपया ध्यान दें। आज दुकान रात नौ बजे बंद होगी। धन्यवाद।";
const A_BUS = "बस नंबर बारह गेट नंबर पाँच से जाएगी। बस नंबर बारह, गेट नंबर पाँच।";
const A_SCHOOL = "सूचना। कल सोमवार को स्कूल बंद रहेगा। मंगलवार को स्कूल फिर खुलेगा।";
const A_TRAIN = "कृपया ध्यान दें। दिल्ली से जयपुर जाने वाली गाड़ी बीस मिनट देर से आएगी। गाड़ी अब दस बजकर बीस मिनट पर आएगी।";
const A_SALE = "नमस्कार! आज हमारे सुपरमार्केट में सभी फलों पर छूट है। एक किलो आम सिर्फ़ साठ रुपये में। यह छूट सिर्फ़ आज के लिए है।";
const A_MUSEUM =
  "सभी दर्शकों को सूचित किया जाता है कि संग्रहालय आधे घंटे में बंद होगा। कृपया अपना सामान काउंटर से ले लीजिए। संग्रहालय की दुकान बंद हो चुकी है, पर कैफ़े अभी खुला है।";

const announcements: Question[] = [
  ...choose(L_ANN, 1, { audio: A_SHOP }, [
    ["दुकान कितने बजे बंद होगी?", ["रात नौ बजे", "रात दस बजे", "रात आठ बजे", "शाम छह बजे"], "रात नौ बजे (rāt nau baje) = jam sembilan malam. बंद (band) = tutup."],
  ]),
  ...choose(L_ANN, 1, { audio: A_BUS }, [
    ["बस नंबर बारह किस गेट से जाएगी?", ["गेट नंबर पाँच", "गेट नंबर बारह", "गेट नंबर दो", "गेट नंबर पंद्रह"], "बारह (bārah) = 12 adalah nomor bus; gerbangnya पाँच (pānch) = 5."],
  ]),
  ...choose(L_ANN, 1, { audio: A_SCHOOL }, [
    ["स्कूल किस दिन फिर खुलेगा?", ["मंगलवार", "सोमवार", "बुधवार", "रविवार"], "सोमवार (somvār, Senin) sekolah tutup; मंगलवार (mangalvār, Selasa) buka lagi. खुलना (khulnā) = buka."],
  ]),
  ...choose(L_ANN, 2, { audio: A_TRAIN }, [
    ["गाड़ी अब कितने बजे आएगी?", ["दस बजकर बीस मिनट पर", "ठीक दस बजे", "साढ़े दस बजे", "नौ बजकर बीस मिनट पर"], "दस बजकर बीस मिनट (das bajkar bīs minaṭ) = 10.20. Kereta terlambat बीस मिनट (20 menit)."],
    ["यह गाड़ी कहाँ जा रही है?", ["जयपुर", "दिल्ली", "आगरा", "मुंबई"], "दिल्ली से जयपुर जाने वाली (Dillī se Jaipur jāne vālī) = yang berangkat dari Delhi menuju Jaipur. से (se) = dari."],
  ]),
  ...choose(L_ANN, 2, { audio: A_SALE }, [
    ["आज किस चीज़ पर छूट है?", ["फलों पर", "सब्ज़ियों पर", "कपड़ों पर", "दूध पर"], "सभी फलों पर छूट है (sabhī phalon par chhūṭ hai): छूट (chhūṭ) = diskon, फल (phal) = buah."],
  ]),
  ...choose(L_ANN, 3, { audio: A_MUSEUM }, [
    ["संग्रहालय कब बंद होगा?", ["आधे घंटे में", "एक घंटे में", "दो घंटे में", "अभी"], "आधे घंटे में (ādhe ghanṭe men) = dalam setengah jam. Yang sudah tutup adalah toko museum, bukan museumnya."],
    ["अभी क्या खुला है?", ["कैफ़े", "संग्रहालय की दुकान", "पुस्तकालय", "सिनेमाघर"], "कैफ़े अभी खुला है (kaife abhī khulā hai). दुकान बंद हो चुकी है (dukān band ho chukī hai) = toko sudah tutup."],
    ["दर्शकों को क्या करना है?", ["काउंटर से अपना सामान लेना", "दुकान से टिकट ख़रीदना", "कैफ़े में इंतज़ार करना", "कल फिर आना"], "अपना सामान काउंटर से ले लीजिए (apnā sāmān kāunṭar se le lījie) = ambil barang Anda di loket."],
  ]),
];

// ---------- पढ़ना: सूचना और संकेत ----------

const N_PARKING = "पार्किंग\nकार: 40 रुपये प्रति घंटा\nस्कूटर: 20 रुपये प्रति घंटा\nरात 11 बजे के बाद पार्किंग बंद";
const N_LIBRARY =
  "पुस्तकालय की सूचना\nकिताबें दो हफ़्ते के लिए मिलती हैं।\nदेर से लौटाने पर हर दिन 5 रुपये जुर्माना।\nशनिवार को पुस्तकालय दोपहर 1 बजे तक खुला रहता है। रविवार को बंद।";

const signs: Question[] = [
  ...choose(R_SIGN, 1, { passage: "यहाँ धूम्रपान मना है।" }, [
    ["इस सूचना का मतलब क्या है?", ["यहाँ सिगरेट नहीं पी सकते।", "यहाँ खाना नहीं खा सकते।", "यहाँ फ़ोटो नहीं ले सकते।", "यहाँ गाड़ी खड़ी नहीं कर सकते।"], "धूम्रपान (dhūmrapān) = merokok, मना (manā) = dilarang."],
  ]),
  ...choose(R_SIGN, 1, { passage: "निकास →" }, [
    ["यह संकेत क्या बताता है?", ["बाहर जाने का रास्ता", "अंदर आने का रास्ता", "शौचालय का रास्ता", "टिकट घर"], "निकास (nikās) = jalan keluar. Lawannya प्रवेश (pravesh) = masuk."],
  ]),
  ...choose(R_SIGN, 1, { passage: "दुकान खुली है\nसुबह 10 बजे से रात 8 बजे तक" }, [
    ["दुकान कितने बजे खुलती है?", ["सुबह 10 बजे", "रात 8 बजे", "सुबह 8 बजे", "रात 10 बजे"], "सुबह 10 बजे से (subah das baje se) = dari jam 10 pagi; रात 8 बजे तक (tak) = sampai jam 8 malam, yaitu jam tutup."],
  ]),
  ...choose(R_SIGN, 1, { passage: "शौचालय ↑\nपहली मंज़िल" }, [
    ["शौचालय कहाँ है?", ["पहली मंज़िल पर", "दूसरी मंज़िल पर", "इमारत के बाहर", "दुकान के अंदर"], "शौचालय (shauchālay) = toilet; पहली मंज़िल (pahlī manzil) = lantai pertama; di India artinya satu tingkat di atas lantai dasar (ग्राउंड फ़्लोर), setara 'lantai dua' di Indonesia."],
  ]),
  ...choose(R_SIGN, 2, { passage: N_PARKING }, [
    ["स्कूटर के लिए एक घंटे का कितना देना है?", ["20 रुपये", "40 रुपये", "11 रुपये", "60 रुपये"], "स्कूटर: 20 रुपये प्रति घंटा. प्रति घंटा (prati ghanṭā) = per jam; 40 rupee untuk mobil."],
    ["रात 11 बजे के बाद क्या होता है?", ["पार्किंग बंद हो जाती है।", "पार्किंग मुफ़्त हो जाती है।", "किराया दुगना हो जाता है।", "सिर्फ़ स्कूटर खड़े हो सकते हैं।"], "के बाद (ke bād) = setelah; पार्किंग बंद = parkir tutup."],
  ]),
  ...choose(R_SIGN, 2, { passage: "मंदिर\nकृपया जूते यहाँ उतारें।" }, [
    ["मंदिर में जाने से पहले लोगों को क्या करना है?", ["जूते उतारने हैं", "जूते पहनने हैं", "टिकट लेना है", "फ़ोन बंद करना है"], "उतारना (utārnā) = melepas; जूते (jūte) = sepatu. Lawannya पहनना (pahannā) = memakai."],
  ]),
  ...choose(R_SIGN, 2, { passage: "सावधान!\nफ़र्श गीला है।" }, [
    ["यह सूचना क्या कहती है?", ["ध्यान से चलिए, फ़र्श पर पानी है।", "यहाँ पीने का पानी मिलता है।", "कृपया फ़र्श साफ़ कीजिए।", "यहाँ बैठना मना है।"], "सावधान (sāvdhān) = hati-hati; गीला (gīlā) = basah. Jadi lantai licin, berjalanlah pelan."],
  ]),
  ...choose(R_SIGN, 3, { passage: N_LIBRARY }, [
    ["कोई किताब तीन दिन देर से लौटाए तो कितना जुर्माना देना होगा?", ["15 रुपये", "5 रुपये", "3 रुपये", "10 रुपये"], "हर दिन 5 रुपये (har din pānch rupaye) × 3 hari = 15 rupee. जुर्माना (jurmānā) = denda."],
    ["शनिवार शाम चार बजे पुस्तकालय के बारे में क्या सही है?", ["वह बंद होता है।", "वह खुला रहता है।", "वह सिर्फ़ किताबें लौटाने के लिए खुला रहता है।", "वह शाम चार बजे खुलता है।"], "Hari Sabtu perpustakaan buka दोपहर 1 बजे तक (sampai jam 1 siang), jadi jam 4 sore sudah tutup."],
  ]),
  ...choose(R_SIGN, 3, { passage: "लिफ़्ट ख़राब है।\nकृपया सीढ़ियों का इस्तेमाल करें।\nअसुविधा के लिए खेद है।" }, [
    ["लोगों को क्या करना चाहिए?", ["सीढ़ियों से ऊपर-नीचे जाना", "लिफ़्ट से जाना", "लिफ़्ट ठीक करना", "नीचे इंतज़ार करना"], "ख़राब (kharāb) = rusak; सीढ़ियाँ (sīṛhiyān) = tangga; इस्तेमाल करें (istemāl karen) = gunakanlah."],
  ]),
  ...choose(R_SIGN, 3, { passage: "टिकट\nदिल्ली → आगरा\nतारीख़: 15 मार्च\nगाड़ी चलने का समय: सुबह 6:10\nडिब्बा: S4, सीट: 32" }, [
    ["यात्री की सीट कहाँ है?", ["डिब्बा S4, सीट 32", "डिब्बा 32, सीट 4", "डिब्बा S15, सीट 6", "डिब्बा S6, सीट 10"], "डिब्बा (ḍibbā) = gerbong, सीट (sīṭ) = kursi. 15 adalah tanggal, 6:10 jam berangkat."],
  ]),
];

// ---------- पढ़ना: छोटा पाठ ----------

const T_VIKAS = "यह मेरा दोस्त विकास है। वह बीस साल का है। वह छात्र है। उसकी बहन का नाम नेहा है।";
const T_HOUSE = "मेरे घर में तीन कमरे हैं। रसोई छोटी है, पर बैठक बड़ी है। घर के सामने एक पेड़ है।";
const T_NOTE = "प्रिय अनु,\nमैं बाज़ार जा रही हूँ। दोपहर का खाना मेज़ पर है। दूध फ़्रिज में है। मैं चार बजे तक घर आ जाऊँगी।\nमम्मी";
const T_RAMESH = "मैं रोज़ सुबह छह बजे उठता हूँ। सात बजे नाश्ता करता हूँ और आठ बजे बस से दफ़्तर जाता हूँ। शाम को मैं पार्क में दौड़ता हूँ।\n– रमेश";
const T_GOA =
  "नमस्ते रवि,\nपिछले हफ़्ते मैं अपने परिवार के साथ गोवा गई थी। मौसम बहुत अच्छा था, पर समुद्र का पानी ठंडा था। हमने बहुत मछली खाई। मेरे भाई को मछली पसंद नहीं है, इसलिए उसने सिर्फ़ दाल-चावल खाया। अगले महीने हम शिमला जाएँगे।\nतुम्हारी दोस्त,\nमीरा";
const T_DIARY =
  "सोमवार\nआज मैं सुबह जल्दी उठी, पर बस देर से आई, इसलिए मैं क्लास में दस मिनट देर से पहुँची। अध्यापक नाराज़ नहीं थे। क्लास के बाद मैंने अपनी दोस्त लता के साथ कैंटीन में चाय पी।\n– सारा";

const texts: Question[] = [
  ...choose(R_TEXT, 1, { passage: T_VIKAS }, [
    ["विकास कितने साल का है?", ["बीस", "बारह", "दो", "तीस"], "वह बीस साल का है (vah bīs sāl kā hai) = umurnya 20 tahun."],
    ["नेहा कौन है?", ["विकास की बहन", "विकास की माँ", "विकास की दोस्त", "विकास की अध्यापिका"], "उसकी बहन का नाम नेहा है (uskī bahan kā nām Nehā hai): बहन (bahan) = saudara perempuan."],
  ]),
  ...choose(R_TEXT, 1, { passage: T_HOUSE }, [
    ["घर में क्या छोटा है?", ["रसोई", "बैठक", "पेड़", "घर"], "रसोई छोटी है (rasoī chhoṭī hai) = dapurnya kecil; बैठक (baiṭhak, ruang tamu) justru बड़ी (besar)."],
    ["घर के सामने क्या है?", ["एक पेड़", "एक दुकान", "एक स्कूल", "एक कार"], "घर के सामने एक पेड़ है (ghar ke sāmne ek peṛ hai) = di depan rumah ada sebatang pohon."],
  ]),
  ...choose(R_TEXT, 2, { passage: T_NOTE }, [
    ["दोपहर का खाना कहाँ है?", ["मेज़ पर", "फ़्रिज में", "रसोई में", "बाज़ार में"], "दोपहर का खाना मेज़ पर है (dopahar kā khānā mez par hai). Yang di फ़्रिज (lemari es) adalah susu."],
    ["मम्मी कब तक घर आएँगी?", ["चार बजे तक", "दो बजे तक", "शाम छह बजे", "कल सुबह"], "चार बजे तक घर आ जाऊँगी (chār baje tak ghar ā jāūngī) = paling lambat jam empat sudah pulang."],
  ]),
  ...choose(R_TEXT, 2, { passage: T_RAMESH }, [
    ["रमेश दफ़्तर कैसे जाता है?", ["बस से", "कार से", "पैदल", "ट्रेन से"], "बस से दफ़्तर जाता हूँ (bas se daftar jātā hūn): से (se) di sini = dengan (alat transportasi)."],
    ["रमेश शाम को क्या करता है?", ["पार्क में दौड़ता है।", "दफ़्तर जाता है।", "नाश्ता करता है।", "बस चलाता है।"], "शाम को मैं पार्क में दौड़ता हूँ (shām ko main pārk men dauṛtā hūn) = sore hari saya berlari di taman."],
  ]),
  ...choose(R_TEXT, 3, { passage: T_GOA }, [
    ["मीरा पिछले हफ़्ते कहाँ गई थी?", ["गोवा", "शिमला", "जयपुर", "मुंबई"], "पिछले हफ़्ते (pichhle hafte, minggu lalu) ke गोवा. शिमला adalah rencana अगले महीने (bulan depan)."],
    ["मीरा के भाई ने क्या खाया?", ["दाल-चावल", "मछली", "मछली और चावल", "कुछ नहीं"], "Ia tidak suka ikan, इसलिए (isliye, karena itu) उसने सिर्फ़ दाल-चावल खाया (hanya makan nasi dan dal)."],
    ["कौन-सी बात सही है?", ["समुद्र का पानी ठंडा था।", "मौसम ख़राब था।", "मीरा अकेली गई थी।", "वे अगले हफ़्ते शिमला जाएँगे।"], "पानी ठंडा था (pānī ṭhanḍā thā) = airnya dingin. Cuacanya अच्छा (bagus), ia pergi bersama keluarga, dan Shimla bulan depan."],
  ]),
  ...choose(R_TEXT, 3, { passage: T_DIARY }, [
    ["सारा क्लास में देर से क्यों पहुँची?", ["बस देर से आई।", "वह देर से उठी।", "वह कैंटीन में थी।", "अध्यापक देर से आए।"], "Ia जल्दी उठी (jaldī uṭhī, bangun pagi), पर बस देर से आई (tetapi busnya terlambat). इसलिए = karena itu."],
  ]),
];

// ---------- भाषा संरचना: व्याकरण ----------

const grammar: Question[] = [
  ...choose(S_GRAM, 1, {}, [
    ["ये मेरे दोस्त ___।", ["हैं", "है", "हूँ", "हो"], "ये (ye, mereka/ini jamak) memakai हैं (hain). है untuk tunggal, हूँ untuk मैं, हो untuk तुम."],
    ["मैं छात्र ___।", ["हूँ", "है", "हैं", "हो"], "Subjek मैं (main, saya) selalu memakai हूँ (hūn)."],
    ["यह राम ___ घर है।", ["का", "की", "के", "को"], "घर (ghar) maskulin tunggal, jadi kepemilikan memakai का (kā): राम का घर = rumah Ram."],
    ["तुम कहाँ ___?", ["हो", "है", "हूँ", "हैं"], "Subjek तुम (tum, kamu akrab) memakai हो (ho)."],
  ]),
  ...choose(S_GRAM, 2, {}, [
    ["सीता ___ बहन दिल्ली में रहती है।", ["की", "का", "के", "को"], "बहन (bahan) feminin, jadi का berubah menjadi की (kī): सीता की बहन."],
    ["मेरी बहन रोज़ सुबह योग ___ है।", ["करती", "करता", "करते", "करना"], "Present habitual: subjek perempuan tunggal → करती है (kartī hai). करता untuk laki-laki, करते untuk jamak/hormat."],
    ["आप कृपया यहाँ ___।", ["बैठिए", "बैठो", "बैठ", "बैठता"], "Perintah sopan untuk आप (āp) berakhiran -इए: बैठिए (baiṭhie). बैठो untuk तुम, बैठ untuk तू."],
  ]),
  gap({
    task: S_GRAM,
    level: 2,
    prompt: "Pilih kata yang tepat untuk setiap rumpang.",
    text: "मेरा नाम अली है। मैं ईरान [0] हूँ। मेरे भाई [1] बच्चे स्कूल में पढ़ते हैं। हम दिल्ली में [2] हैं।",
    gaps: [
      ["से", "में", "पर", "को"],
      ["के", "का", "की", "ने"],
      ["रहते", "रहता", "रहती", "रहो"],
    ],
    explain: "ईरान से हूँ (se = dari). बच्चे (bachche) jamak → के (ke). Subjek हम (ham, kami) → रहते हैं (rahte hain).",
  }),
  ...choose(S_GRAM, 3, {}, [
    ["पिछले हफ़्ते राहुल घर पर नहीं ___।", ["था", "थी", "है", "थे"], "पिछले हफ़्ते (pichhle hafte) = minggu lalu → lampau; राहुल maskulin tunggal → था (thā). थी untuk perempuan, थे untuk jamak/hormat."],
    ["मैंने एक किताब ___।", ["पढ़ी", "पढ़ा", "पढ़े", "पढ़ता"], "Dengan ने (ne), kata kerja lampau mengikuti objek: किताब (kitāb) feminin → पढ़ी (paṛhī)."],
    ["___ चाय पी।", ["उसने", "वह", "उसको", "उसका"], "Kata kerja lampau transitif पीना (minum) membuat subjek memakai ने: वह + ने = उसने (usne)."],
    ["ये लड़कियाँ हिंदी ___ हैं।", ["सीखती", "सीखते", "सीखता", "सीखना"], "Feminin jamak tetap berakhiran -ती: लड़कियाँ सीखती हैं (laṛkiyān sīkhtī hain). Bentuk -ते hanya untuk maskulin jamak."],
  ]),
];

// ---------- भाषा संरचना: शब्दावली ----------

const vocab: Question[] = [
  ...choose(S_VOC, 1, {}, [
    ["'घर' का मतलब क्या है?", ["rumah", "sekolah", "pasar", "kantor"], "घर (ghar) = rumah. स्कूल = sekolah, बाज़ार = pasar, दफ़्तर = kantor."],
    ["इनमें से कौन-सा शब्द रंग है?", ["लाल", "लंबा", "रात", "लड़का"], "लाल (lāl) = merah. लंबा = panjang/tinggi, रात = malam, लड़का = anak laki-laki."],
    ["'सात' कितना है?", ["7", "6", "17", "70"], "सात (sāt) = 7. छह = 6, सत्रह = 17, सत्तर = 70."],
  ]),
  ...choose(S_VOC, 2, {}, [
    ["मुझे प्यास लगी है। मुझे ___ चाहिए।", ["पानी", "कुर्सी", "कपड़ा", "चाबी"], "प्यास लगना (pyās lagnā) = haus, jadi butuh पानी (pānī, air)."],
    ["कौन-सा शब्द बाक़ी से अलग है?", ["गाजर", "आम", "केला", "सेब"], "गाजर (gājar, wortel) sayuran; आम (mangga), केला (pisang), सेब (apel) buah-buahan."],
    ["आज सोमवार है। कल ___ होगा।", ["मंगलवार", "रविवार", "बुधवार", "शुक्रवार"], "होगा (hogā, akan) menunjukkan कल = besok. Setelah सोमवार (Senin) adalah मंगलवार (Selasa)."],
  ]),
  ...choose(S_VOC, 3, {}, [
    ["'सस्ता' का उल्टा क्या है?", ["महँगा", "छोटा", "नया", "ठंडा"], "सस्ता (sastā) = murah, lawannya महँगा (mahangā) = mahal. उल्टा (ulṭā) = lawan kata."],
    ["डॉक्टर और नर्स ___ में काम करते हैं।", ["अस्पताल", "डाकघर", "रेलवे स्टेशन", "पुस्तकालय"], "अस्पताल (aspatāl) = rumah sakit. डाकघर = kantor pos, पुस्तकालय = perpustakaan."],
    ["सर्दी में लोग ___ कपड़े पहनते हैं।", ["गरम", "ठंडे", "गीले", "फटे"], "सर्दी (sardī) = musim dingin, jadi orang memakai baju गरम (garam, hangat). गीले = basah, फटे = robek."],
  ]),
];

// ---------- लिखित अभिव्यक्ति: फ़ॉर्म भरना ----------

type Field = [display: string, answer: string, accept: string[], explain: string];
const FORM_PROMPT = "Baca teksnya, lalu isi kolom formulir dengan informasi yang tepat (tulis dalam aksara Devanagari).";
const fields = (level: Lv, passage: string, list: Field[]): Question[] =>
  list.map(([display, answer, accept, explain]): Question => ({ type: "type", task: W_FORM, level, passage, prompt: FORM_PROMPT, display, answer, accept, explain }));

const F_ANJALI = "मेरा नाम अंजलि वर्मा है। मैं पच्चीस साल की हूँ। मैं लखनऊ में रहती हूँ। मैं अध्यापिका हूँ।";
const F_BUDI = "नमस्ते, मेरा नाम बुदी संतोसो है। मैं इंडोनेशिया से हूँ। मैं इंजीनियर हूँ। मुझे होटल में तीन रातों के लिए एक कमरा चाहिए।";
const F_LIA = "मेरा नाम लीसा है। मेरे पति का नाम योहानेस है। हम जर्मनी से हैं, पर अब पुणे में रहते हैं। मैं जर्मन और अंग्रेज़ी बोलती हूँ, और थोड़ी हिंदी भी।";

const forms: Question[] = [
  ...fields(1, F_ANJALI, [
    ["नाम: ___", "अंजलि वर्मा", ["अंजली वर्मा", "Anjali Verma"], "मेरा नाम अंजलि वर्मा है (merā nām Anjali Varmā hai). Tulis nama lengkap."],
    ["उम्र: ___ साल", "25", ["पच्चीस", "२५"], "मैं पच्चीस साल की हूँ: पच्चीस (pachchīs) = 25. उम्र (umr) = umur."],
    ["शहर: ___", "लखनऊ", ["Lucknow", "लखनउ"], "मैं लखनऊ में रहती हूँ (main Lakhnaū men rahtī hūn). शहर (shahar) = kota."],
  ]),
  ...fields(2, F_BUDI, [
    ["देश: ___", "इंडोनेशिया", ["इन्डोनेशिया", "Indonesia"], "मैं इंडोनेशिया से हूँ: देश (desh) = negara."],
    ["पेशा: ___", "इंजीनियर", ["इन्जीनियर", "engineer", "Engineer"], "पेशा (peshā) = pekerjaan; मैं इंजीनियर हूँ (main injīniyar hūn)."],
    ["कितनी रातें: ___", "3", ["तीन", "३"], "तीन रातों के लिए (tīn rāton ke lie) = untuk tiga malam."],
  ]),
  ...fields(3, F_LIA, [
    ["लिंग (पुरुष / महिला): ___", "महिला", ["स्त्री", "औरत"], "Kata kerja बोलती हूँ (boltī hūn) dan kata पति (pati, suami) menunjukkan penulisnya perempuan: महिला (mahilā)."],
    ["पति का नाम: ___", "योहानेस", ["Yohanes", "Johannes", "योहानस"], "मेरे पति का नाम योहानेस है: पति (pati) = suami. लीसा adalah nama penulis sendiri."],
    ["अभी का शहर: ___", "पुणे", ["पूना", "Pune", "पुना"], "हम जर्मनी से हैं, पर अब पुणे में रहते हैं: जर्मनी adalah negara asal, अब (ab, sekarang) tinggal di पुणे."],
  ]),
];

// ---------- लिखित अभिव्यक्ति: छोटा संदेश ----------

const message = (level: Lv, prompt: string, min: number, max: number, minutes: number, checklist: string[], model: string): Question => ({
  type: "write",
  task: W_MSG,
  level,
  prompt,
  minWords: min,
  maxWords: max,
  minutes,
  checklist,
  model,
});

const messages: Question[] = [
  message(
    1,
    "अपने दोस्त को एक छोटा संदेश लिखिए: आप अभी कहाँ हैं और कितने बजे घर आएँगे। (Tulis pesan pendek kepada teman: di mana Anda sekarang dan jam berapa pulang.)",
    10,
    25,
    6,
    ["Ada sapaan (प्रिय …, नमस्ते).", "Tempat sekarang dengan में + हूँ (मैं … में हूँ).", "Jam pulang dengan … बजे.", "Bentuk kata kerja sesuai gender Anda (आऊँगा / आऊँगी).", "Nama di akhir pesan."],
    "प्रिय रोहन, मैं अभी लाइब्रेरी में हूँ। मैं शाम छह बजे घर आऊँगा। फिर मिलते हैं। – अजय",
  ),
  message(
    1,
    "अपनी दोस्त को जन्मदिन की बधाई का छोटा संदेश लिखिए। (Tulis ucapan ulang tahun singkat untuk teman perempuan Anda.)",
    10,
    25,
    6,
    ["Ucapan selamat (जन्मदिन मुबारक हो / जन्मदिन की बधाई).", "Satu rencana atau hadiah (मैं … आऊँगा/आऊँगी, तुम्हारे लिए …).", "Kepemilikan benar (तुम्हारा / तुम्हारी / तुम्हारे).", "Nama di akhir pesan."],
    "प्रिय नेहा, जन्मदिन मुबारक हो! आज शाम को मैं तुम्हारे घर आऊँगी। मेरे पास तुम्हारे लिए एक तोहफ़ा है। – सारा",
  ),
  message(
    2,
    "अपने पड़ोसी को संदेश लिखिए: आप तीन दिन के लिए बाहर जा रहे हैं। उनसे पौधों को पानी देने के लिए कहिए और बताइए कि चाबी कहाँ है। (Tulis pesan untuk tetangga: Anda pergi tiga hari, minta tolong menyiram tanaman, dan beri tahu letak kunci.)",
    20,
    40,
    10,
    ["Sapaan sopan (नमस्ते … जी).", "Ke mana dan berapa lama pergi (… के लिए … जा रहा/रही हूँ).", "Permintaan sopan dengan आप (क्या आप … दे सकते हैं?).", "Letak kunci dengan postposisi (के पास, पर, में).", "Terima kasih dan nama."],
    "नमस्ते शर्मा जी, मैं कल से तीन दिन के लिए मुंबई जा रही हूँ। क्या आप मेरे पौधों को पानी दे सकते हैं? चाबी नीचे चौकीदार के पास है। बहुत धन्यवाद! – मरियम",
  ),
  message(
    2,
    "अपने दोस्त को संदेश लिखिए: आज आप कॉफ़ी पीने नहीं आ सकते। कारण बताइए और कोई दूसरा दिन सुझाइए। (Tulis pesan kepada teman: hari ini Anda tidak bisa datang minum kopi; beri alasan dan usulkan hari lain.)",
    20,
    40,
    10,
    ["Minta maaf (माफ़ करना).", "Menolak dengan नहीं आ सकता/सकती.", "Satu alasan jelas (मेरी तबीयत ठीक नहीं है, मुझे काम है).", "Usul hari dan jam (क्या हम … को मिल सकते हैं?).", "Nama di akhir pesan."],
    "हाय विकास, माफ़ करना, आज मैं कॉफ़ी के लिए नहीं आ सकता। मेरी तबीयत ठीक नहीं है। क्या हम शनिवार को मिल सकते हैं? शाम पाँच बजे ठीक रहेगा? – दानी",
  ),
  message(
    3,
    "हिंदी के अध्यापक को एक छोटा ईमेल लिखिए: अपना परिचय दीजिए, बताइए कि आप हिंदी क्यों सीखना चाहते/चाहती हैं, और क्लास के समय और फ़ीस के बारे में पूछिए। (Tulis email singkat kepada guru Hindi: perkenalkan diri, alasan belajar Hindi, dan tanyakan jadwal serta biaya kelas.)",
    35,
    60,
    15,
    ["Salam formal (आदरणीय … जी, नमस्ते).", "Perkenalan: nama, asal, pekerjaan.", "Alasan dengan इसलिए atau क्योंकि.", "Dua pertanyaan sopan (क्या …?, कृपया … बताइए).", "Bentuk आप dan kata kerja sesuai gender konsisten.", "Penutup (धन्यवाद) dan nama."],
    "आदरणीय गुप्ता जी, नमस्ते। मेरा नाम रिना है और मैं इंडोनेशिया से हूँ। मैं अभी दिल्ली में काम करती हूँ, इसलिए हिंदी सीखना चाहती हूँ। मुझे हिंदी फ़िल्में भी बहुत पसंद हैं। क्या आपकी क्लास शाम को होती है? कृपया फ़ीस भी बताइए। धन्यवाद, रिना",
  ),
  message(
    3,
    "छुट्टी से अपनी दोस्त को एक पोस्टकार्ड लिखिए: आप कहाँ हैं, कल आपने क्या किया, मौसम कैसा था, और आप कब लौटेंगे/लौटेंगी। (Tulis kartu pos dari tempat liburan: di mana Anda, apa yang Anda lakukan kemarin, cuacanya, dan kapan pulang.)",
    35,
    60,
    15,
    ["Sapaan dan tempat sekarang (मैं इस हफ़्ते … में हूँ).", "Kegiatan kemarin dengan ने dan kata kerja yang ikut objek (मैंने ताजमहल देखा).", "Cuaca dalam bentuk lampau (था / थी).", "Rencana pulang dengan bentuk akan (लौटूँगा / लौटूँगी).", "Penutup (तुम्हारा दोस्त / तुम्हारी दोस्त) dan nama."],
    "प्रिय अनीता, मैं इस हफ़्ते आगरा में हूँ। कल मैंने ताजमहल देखा। वह बहुत सुंदर था! मौसम थोड़ा गरम था, पर शाम को ठंडी हवा चल रही थी। यहाँ का खाना भी बहुत अच्छा है। मैं रविवार को दिल्ली लौटूँगी। जल्दी मिलेंगे! तुम्हारी दोस्त, सिती",
  ),
];

// ---------- मौखिक अभिव्यक्ति ----------

const speak = (task: string, level: Lv, prompt: string, prepSeconds: number, speakSeconds: number, checklist: string[], model: string): Question => ({
  type: "speak",
  task,
  level,
  prompt,
  prepSeconds,
  speakSeconds,
  checklist,
  model,
});

const PRON = "Pelafalan jelas: bedakan bunyi aspirasi (क/ख, त/थ) dan vokal panjang (ि/ी).";

const intros: Question[] = [
  speak(O_INTRO, 1, "अपना नाम बताइए और बताइए कि आप कहाँ से हैं और कहाँ रहते/रहती हैं। (Sebutkan nama, asal, dan tempat tinggal Anda.)", 15, 30,
    ["Salam pembuka (नमस्ते).", "मेरा नाम … है।", "मैं … से हूँ। dan मैं … में रहता/रहती हूँ।", PRON],
    "नमस्ते। मेरा नाम दिमास है। मैं इंडोनेशिया से हूँ। मैं जकार्ता में रहता हूँ। आपसे मिलकर ख़ुशी हुई।"),
  speak(O_INTRO, 1, "अपने परिवार के बारे में दो-तीन वाक्य बोलिए। (Ceritakan keluarga Anda dalam dua atau tiga kalimat.)", 15, 30,
    ["Jumlah anggota keluarga (मेरे परिवार में … लोग हैं).", "Kata keluarga dengan मेरा/मेरी/मेरे yang tepat (मेरी माँ, मेरे पिता).", "Satu informasi tambahan (pekerjaan atau umur).", PRON],
    "मेरे परिवार में चार लोग हैं। मेरे पिता, मेरी माँ, मेरी छोटी बहन और मैं। मेरे पिता डॉक्टर हैं और मेरी बहन छात्रा है।"),
  speak(O_INTRO, 2, "अपनी दिनचर्या के बारे में बताइए: आप सुबह, दोपहर और शाम को क्या करते/करती हैं? (Ceritakan rutinitas harian Anda.)", 30, 45,
    ["Present habitual yang benar (उठता/उठती हूँ, जाता/जाती हूँ).", "Waktu dengan … बजे dan सुबह/दोपहर/शाम को.", "Minimal empat kegiatan berurutan (फिर, उसके बाद).", "Gender kata kerja konsisten.", PRON],
    "मैं रोज़ सुबह छह बजे उठती हूँ। सात बजे नाश्ता करती हूँ और फिर बस से दफ़्तर जाती हूँ। दोपहर को मैं दोस्तों के साथ खाना खाती हूँ। शाम को घर आकर हिंदी पढ़ती हूँ।"),
  speak(O_INTRO, 2, "अपने काम या पढ़ाई के बारे में बताइए, और यह भी कि आप हिंदी क्यों सीखते/सीखती हैं। (Ceritakan pekerjaan atau kuliah Anda dan alasan belajar Hindi.)", 30, 45,
    ["Pekerjaan atau bidang studi (मैं … हूँ / मैं … पढ़ता/पढ़ती हूँ).", "Tempat kerja atau kampus dengan में.", "Alasan dengan क्योंकि (kyonki).", "Satu hal yang disukai (मुझे … पसंद है/हैं).", PRON],
    "मैं यूनिवर्सिटी में छात्र हूँ। मैं जकार्ता में इतिहास पढ़ता हूँ। मैं हिंदी सीखता हूँ क्योंकि मुझे भारत की संस्कृति बहुत पसंद है। अगले साल मैं दिल्ली जाना चाहता हूँ।"),
  speak(O_INTRO, 3, "अपने शहर के बारे में बताइए: वह कहाँ है, वहाँ क्या-क्या है, और आपको वहाँ क्या पसंद है या क्या पसंद नहीं है। (Ceritakan kota Anda: letaknya, apa yang ada, serta yang Anda sukai dan tidak.)", 45, 60,
    ["Letak kota (… में है, … के पास है).", "Minimal dua tempat atau ciri (वहाँ … है/हैं).", "Suka dan tidak suka (मुझे … पसंद है, पर … पसंद नहीं).", "Kata sifat ikut gender (बड़ा शहर, सुंदर इमारतें, साफ़ सड़कें).", "Penghubung पर, और, इसलिए.", PRON],
    "मैं बांडुंग में रहती हूँ। यह शहर पश्चिम जावा में है, जकार्ता से लगभग तीन घंटे दूर। बांडुंग में बहुत पहाड़ हैं, इसलिए मौसम ठंडा रहता है। यहाँ का खाना बहुत स्वादिष्ट है। मुझे यहाँ के बाज़ार बहुत पसंद हैं, पर वीकेंड में सड़कों पर बहुत ट्रैफ़िक होता है।"),
  speak(O_INTRO, 3, "पिछले वीकेंड आपने क्या किया? कहाँ गए/गईं, किसके साथ, और कैसा लगा? (Ceritakan akhir pekan lalu dengan bentuk lampau.)", 45, 60,
    ["Bentuk lampau intransitif sesuai gender (मैं … गया/गई).", "Bentuk lampau transitif dengan ने (मैंने … खाया/देखी).", "Dengan siapa (… के साथ).", "Perasaan dengan था/थी (बहुत अच्छा था, मज़ा आया).", PRON],
    "पिछले शनिवार को मैं अपने दोस्तों के साथ समुद्र के किनारे गया। हमने वहाँ मछली खाई और फ़ुटबॉल खेला। मौसम बहुत अच्छा था। रविवार को मैंने घर पर एक हिंदी फ़िल्म देखी। वीकेंड बहुत मज़ेदार था।"),
];

const roles: Question[] = [
  speak(O_ROLE, 1, "आप दुकान में हैं। पानी की बोतल का दाम पूछिए और दो बोतलें माँगिए। (Anda di toko: tanyakan harga sebotol air dan minta dua botol.)", 15, 30,
    ["Sapaan (भैया / नमस्ते).", "Menanyakan harga (… कितने की है?).", "Meminta dengan sopan (मुझे दो बोतलें दीजिए).", "Terima kasih (धन्यवाद / शुक्रिया)."],
    "नमस्ते भैया। पानी की बोतल कितने की है? बीस रुपये? ठीक है, मुझे दो बोतलें दीजिए। धन्यवाद।"),
  speak(O_ROLE, 1, "आप सड़क पर हैं। किसी से पूछिए कि रेलवे स्टेशन कहाँ है और कितना दूर है। (Anda di jalan: tanyakan letak dan jarak stasiun kereta.)", 15, 30,
    ["Membuka dengan sopan (माफ़ कीजिए).", "Bertanya tempat (… कहाँ है?).", "Bertanya jarak (कितना दूर है?).", "Terima kasih."],
    "माफ़ कीजिए, रेलवे स्टेशन कहाँ है? क्या यह यहाँ से बहुत दूर है? क्या मैं पैदल जा सकता हूँ? बहुत धन्यवाद।"),
  speak(O_ROLE, 2, "आप रेस्तराँ में हैं। एक थाली और एक लस्सी मँगाइए, और पूछिए कि खाने में मिर्च ज़्यादा है या नहीं। (Anda di restoran: pesan satu thali dan satu lassi, lalu tanyakan apakah makanannya pedas.)", 20, 40,
    ["Memesan dengan sopan (मुझे … चाहिए / … लाइए).", "Pertanyaan ya/tidak dengan क्या.", "Permintaan khusus (कम मिर्च वाला / मिर्च कम डालिए).", "Menanyakan harga atau tagihan di akhir (बिल लाइए)."],
    "नमस्ते। मुझे एक थाली और एक मीठी लस्सी चाहिए। क्या इस थाली में मिर्च ज़्यादा है? मुझे ज़्यादा मिर्च पसंद नहीं, कृपया कम मिर्च डालिए। धन्यवाद।"),
  speak(O_ROLE, 2, "आप टिकट खिड़की पर हैं। कल सुबह आगरा के लिए दो टिकट माँगिए और गाड़ी का समय और किराया पूछिए। (Anda di loket: minta dua tiket ke Agra untuk besok pagi, tanyakan jam dan harga.)", 20, 40,
    ["Tujuan dan waktu (कल सुबह आगरा के लिए).", "Jumlah tiket (दो टिकट दीजिए).", "Bertanya jam (गाड़ी कितने बजे चलती है?).", "Bertanya harga (किराया कितना है?)."],
    "नमस्ते। मुझे कल सुबह आगरा के लिए दो टिकट चाहिए। गाड़ी कितने बजे चलती है? और एक टिकट का किराया कितना है? ठीक है, दो टिकट दीजिए।"),
  speak(O_ROLE, 3, "आपका दोस्त आपको शनिवार को फ़िल्म देखने बुलाता है, पर आप उस दिन व्यस्त हैं। धन्यवाद कहिए, मना कीजिए, कारण बताइए और दूसरा दिन सुझाइए। (Teman mengajak menonton film hari Sabtu, tetapi Anda sibuk: tolak dengan sopan, beri alasan, usulkan hari lain.)", 30, 45,
    ["Berterima kasih atas ajakan.", "Menolak dengan sopan (माफ़ करना, … नहीं आ सकता/सकती).", "Alasan dengan क्योंकि.", "Usul hari lain dengan क्या हम … ?", "Nada ramah dan lancar."],
    "बुलाने के लिए बहुत धन्यवाद! पर माफ़ करना, शनिवार को मैं नहीं आ सकती, क्योंकि उस दिन मेरी बहन की शादी है। क्या हम रविवार शाम को फ़िल्म देख सकते हैं? सात बजे का शो ठीक रहेगा?"),
  speak(O_ROLE, 3, "आप होटल में हैं। आपके कमरे का पंखा काम नहीं कर रहा और गरम पानी नहीं आ रहा। रिसेप्शन पर शिकायत कीजिए और विनम्रता से मदद माँगिए। (Anda di hotel: kipas di kamar tidak berfungsi dan air panas tidak keluar; laporkan dengan sopan dan minta bantuan.)", 30, 45,
    ["Menyebut nomor kamar (मेरा कमरा नंबर … है).", "Dua masalah dengan नहीं (… काम नहीं कर रहा, … नहीं आ रहा).", "Permintaan sopan dengan आप (क्या आप … भेज सकते हैं?).", "Menanyakan kapan diperbaiki (कब तक?).", "Tetap sopan (कृपया, धन्यवाद)."],
    "नमस्ते, मेरा कमरा नंबर दो सौ बारह है। मेरे कमरे का पंखा काम नहीं कर रहा, और बाथरूम में गरम पानी भी नहीं आ रहा। क्या आप कृपया किसी को भेज सकते हैं? यह कब तक ठीक होगा? धन्यवाद।"),
];

export const hindiA1Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [...dialogues, ...announcements, ...signs, ...texts, ...grammar, ...vocab, ...forms, ...messages, ...intros, ...roles],
  taskGroups: [
    { name: "सुनना", tasks: [L_DLG, L_ANN] },
    { name: "पढ़ना", tasks: [R_SIGN, R_TEXT] },
    { name: "भाषा संरचना", tasks: [S_GRAM, S_VOC] },
    { name: "लिखित अभिव्यक्ति", tasks: [W_FORM, W_MSG] },
    { name: "मौखिक अभिव्यक्ति", tasks: [O_INTRO, O_ROLE] },
  ],
  taskAlias: {
    // Bagian latihan utama tanpa task (bagian "Campuran"): sebagian besar soal struktur.
    Campuran: S_GRAM,
    "भाषा संरचना": S_GRAM,
    शब्द: S_VOC,
    सुनना: L_DLG,
    श्रवण: L_DLG,
    पढ़ना: R_TEXT,
    पठन: R_SIGN,
    लिखना: W_MSG,
  },
};
