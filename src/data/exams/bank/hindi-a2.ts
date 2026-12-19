import type { Exam, Question } from "../types";
import { gap, mc } from "../build";

/**
 * Bank soal latihan Hindi A2: 9 soal per jenis tugas objektif (3 Dasar, 3
 * Menengah, 3 Mahir), 6 soal per tugas tulis, dan 6 soal per tugas lisan.
 * Fokus A2: ने dengan persesuaian objek, bentuk sempurna dan progresif, kala
 * mendatang, सकना/चाहिए/पड़ना, postposisi majemuk (के सामने, की वजह से), dan
 * perbandingan dengan से. Semua soal ditulis tim Tutur meniru jenis tugas
 * program Kendriya Hindi Sansthan dan latihan bergaya CEFR, bukan salinan soal resmi.
 */

type Lv = 1 | 2 | 3;
type Ctx = { audio?: string; passage?: string };

/** Pilihan ganda biasa: opsi pertama benar, letaknya diputar oleh mc(). */
const choose = (task: string, level: Lv, ctx: Ctx, list: [prompt: string, opts: string[], explain: string][]) =>
  list.map(([prompt, opts, explain]) => mc({ task, level, ...ctx, prompt, opts, explain }));

// ---------- Nama tugas ----------

const L_ANN = "सुनना: घोषणा";
const L_DLG = "सुनना: बातचीत";
const L_MSG = "सुनना: छोटा संदेश";
const R_NOTICE = "पढ़ना: सूचना और विज्ञापन";
const R_LETTER = "पढ़ना: संदेश और पत्र";
const R_TEXT = "पढ़ना: छोटा पाठ";
const S_NE = "संरचना: ने-रचना";
const S_POST = "संरचना: परसर्ग और लिंग";
const S_TENSE = "संरचना: काल";
const S_AUX = "संरचना: आदरसूचक और सहायक क्रिया";
const W_MSG = "लिखित अभिव्यक्ति: संदेश";
const W_DESC = "लिखित अभिव्यक्ति: छोटा वर्णन";
const O_INTRO = "मौखिक अभिव्यक्ति: परिचय और दिनचर्या";
const O_ROLE = "मौखिक अभिव्यक्ति: स्थिति में बातचीत";

// ---------- सुनना: घोषणा ----------

const A_METRO = "अगला स्टेशन राजीव चौक है। दरवाज़े बाईं ओर खुलेंगे। कृपया दरवाज़ों से हटकर खड़े हों।";
const A_MALL = "कृपया ध्यान दें। तीसरी मंज़िल पर खिलौनों की एक नई दुकान खुली है। आज हर ग्राहक को एक छोटा तोहफ़ा मुफ़्त मिलेगा।";
const A_FLIGHT =
  "यात्री कृपया ध्यान दें। दिल्ली से कोलकाता जाने वाली उड़ान घने कोहरे के कारण एक घंटा देर से जाएगी। तब तक यात्री प्रतीक्षा कक्ष में आराम कर सकते हैं, जहाँ उन्हें मुफ़्त चाय और नाश्ता दिया जाएगा।";
const A_SPORTS = "सभी छात्र ध्यान दें। शुक्रवार को स्कूल में खेल-दिवस मनाया जाएगा। उस दिन कोई कक्षा नहीं होगी। सभी छात्र सफ़ेद कपड़े पहनकर सुबह आठ बजे मैदान में पहुँचें।";
const A_ROAD =
  "नगर निगम की ओर से सूचना। कल सुबह छह बजे से शाम छह बजे तक मुख्य बाज़ार की सड़क की मरम्मत होगी, इसलिए उस सड़क पर गाड़ियाँ नहीं चल सकेंगी। बस नंबर पंद्रह और बस नंबर बीस स्टेशन रोड से होकर जाएँगी। पैदल चलने वालों के लिए सड़क के बाईं ओर एक रास्ता खुला रहेगा।";

const announcements: Question[] = [
  ...choose(L_ANN, 1, { audio: A_METRO }, [
    ["अगला स्टेशन कौन-सा है?", ["राजीव चौक", "चाँदनी चौक", "कश्मीरी गेट", "नई दिल्ली"], "अगला स्टेशन राजीव चौक है (aglā sṭeshan Rājīv Chauk hai). अगला (aglā) = berikutnya."],
    ["दरवाज़े किस तरफ़ खुलेंगे?", ["बाईं ओर", "दाईं ओर", "दोनों ओर", "पीछे की ओर"], "दरवाज़े बाईं ओर खुलेंगे (darvāze bāīn or khulenge) = pintu akan terbuka di sisi kiri. दाईं (dāīn) = kanan."],
  ]),
  ...choose(L_ANN, 1, { audio: A_MALL }, [
    ["नई दुकान किस चीज़ की है?", ["खिलौनों की", "कपड़ों की", "जूतों की", "किताबों की"], "खिलौनों की नई दुकान (khilaunon kī naī dukān) = toko mainan baru. खिलौना (khilaunā) = mainan; तोहफ़ा (tohfā) = hadiah gratis untuk pembeli."],
  ]),
  ...choose(L_ANN, 2, { audio: A_FLIGHT }, [
    ["उड़ान देर से क्यों जाएगी?", ["घने कोहरे के कारण", "तेज़ बारिश के कारण", "विमान ख़राब होने के कारण", "पायलट के देर से आने के कारण"], "घने कोहरे के कारण (ghane kohre ke kāraṇ) = karena kabut tebal. के कारण (ke kāraṇ) = karena, postposisi majemuk."],
    ["प्रतीक्षा कक्ष में यात्रियों को क्या मिलेगा?", ["मुफ़्त चाय और नाश्ता", "मुफ़्त दोपहर का खाना", "नया टिकट", "टिकट के पैसे वापस"], "उन्हें मुफ़्त चाय और नाश्ता दिया जाएगा (unhen muft chāy aur nāshtā diyā jāegā). Makan siang dan uang kembali tidak disebut."],
  ]),
  ...choose(L_ANN, 2, { audio: A_SPORTS }, [
    ["खेल-दिवस पर छात्रों को क्या करना है?", ["सफ़ेद कपड़े पहनकर आठ बजे मैदान में पहुँचना", "वर्दी पहनकर कक्षा में आना", "सफ़ेद कपड़े पहनकर शुक्रवार शाम को आना", "घर पर रहना, क्योंकि स्कूल बंद है"], "सफ़ेद कपड़े पहनकर (safed kapṛe pahankar) = dengan memakai baju putih, सुबह आठ बजे मैदान में = jam 8 pagi di lapangan. Kelas memang tidak ada, tetapi sekolah tidak libur."],
  ]),
  ...choose(L_ANN, 3, { audio: A_ROAD }, [
    ["कल मुख्य बाज़ार की सड़क पर क्या नहीं हो सकेगा?", ["वहाँ गाड़ियाँ नहीं चल सकेंगी।", "वहाँ लोग पैदल नहीं चल सकेंगे।", "वहाँ की दुकानें नहीं खुलेंगी।", "वहाँ बसें रात को नहीं चलेंगी।"], "गाड़ियाँ नहीं चल सकेंगी (gāṛiyān nahīn chal sakengī) = kendaraan tidak bisa lewat. Pejalan kaki justru tetap punya jalur."],
    ["बस नंबर पंद्रह कल किस रास्ते से जाएगी?", ["स्टेशन रोड से होकर", "मुख्य बाज़ार से होकर", "सड़क के बाईं ओर से", "कल वह बस नहीं चलेगी"], "स्टेशन रोड से होकर जाएँगी (sṭeshan roḍ se hokar jāengī) = akan lewat Station Road. से होकर = melalui."],
    ["पैदल चलने वालों के लिए क्या व्यवस्था है?", ["सड़क के बाईं ओर एक रास्ता खुला रहेगा।", "उन्हें स्टेशन रोड से जाना पड़ेगा।", "उनके लिए मुफ़्त बस चलेगी।", "उन्हें शाम छह बजे के बाद आना होगा।"], "पैदल चलने वाले (paidal chalne vāle) = pejalan kaki; बाईं ओर एक रास्ता खुला रहेगा = satu jalur di sisi kiri tetap terbuka."],
  ]),
];

// ---------- सुनना: बातचीत ----------

const D_NANI = "पुरुष: तुम कल कहाँ थीं? मैंने तुम्हें दो बार फ़ोन किया था। महिला: मैं अपनी नानी के घर गई थी। वहाँ नेटवर्क नहीं था।";
const D_CHOLE = "महिला: भैया, दो प्लेट छोले-भटूरे और एक लस्सी दीजिए। पुरुष: लस्सी मीठी चाहिए या नमकीन? महिला: नमकीन।";
const D_FILM =
  "पुरुष: रविवार को फ़िल्म देखने चलोगी? महिला: रविवार को मुझे अपनी मौसी को स्टेशन से लेने जाना है। शनिवार को चल सकते हैं। पुरुष: ठीक है, शनिवार शाम का शो देखेंगे।";
const D_SHOES = "महिला: भैया, यह जूता मुझे छोटा है। क्या इसमें बड़ा साइज़ है? पुरुष: इस भूरे रंग में नहीं है, पर काले रंग में आठ नंबर है। महिला: ठीक है, काला ही दिखाइए।";
const D_JAIPUR =
  "पुरुष: हम जयपुर ट्रेन से चलें या बस से? महिला: ट्रेन का सफ़र ज़्यादा आरामदायक होता है, पर ट्रेन में अभी कोई सीट ख़ाली नहीं है। पुरुष: तो बस से चलते हैं। बस सुबह सात बजे निकलती है और दोपहर एक बजे पहुँचती है। महिला: ठीक है, पर हमें साढ़े छह बजे तक बस अड्डे पहुँचना पड़ेगा, क्योंकि टिकट वहीं ख़रीदने हैं।";

const dialogues: Question[] = [
  ...choose(L_DLG, 1, { audio: D_NANI }, [
    ["महिला कल कहाँ गई थी?", ["अपनी नानी के घर", "अपने दफ़्तर", "बाज़ार", "डॉक्टर के पास"], "मैं अपनी नानी के घर गई थी (main apnī nānī ke ghar gaī thī). नानी (nānī) = nenek dari pihak ibu."],
  ]),
  ...choose(L_DLG, 1, { audio: D_CHOLE }, [
    ["महिला ने कौन-सी लस्सी माँगी?", ["नमकीन", "मीठी", "आम की", "ठंडी कॉफ़ी"], "Penjual bertanya मीठी या नमकीन (manis atau asin), wanita menjawab नमकीन (namkīn) = asin."],
    ["महिला ने कितनी प्लेट छोले-भटूरे माँगे?", ["दो", "एक", "तीन", "चार"], "दो प्लेट छोले-भटूरे (do pleṭ chhole-bhaṭūre). एक (satu) adalah jumlah lassi."],
  ]),
  ...choose(L_DLG, 2, { audio: D_FILM }, [
    ["वे फ़िल्म कब देखेंगे?", ["शनिवार शाम", "रविवार शाम", "रविवार सुबह", "शनिवार सुबह"], "शनिवार शाम का शो देखेंगे (shanivār shām kā sho dekhenge) = akan menonton pertunjukan Sabtu sore."],
    ["महिला रविवार को क्यों नहीं जा सकती?", ["उसे अपनी मौसी को स्टेशन से लेना है।", "उसे दफ़्तर जाना है।", "वह बीमार है।", "उसे फ़िल्में पसंद नहीं हैं।"], "मुझे अपनी मौसी को स्टेशन से लेने जाना है (mujhe apnī mausī ko sṭeshan se lene jānā hai) = saya harus menjemput bibi di stasiun. मुझे … जाना है = saya harus pergi."],
  ]),
  ...choose(L_DLG, 2, { audio: D_SHOES }, [
    ["दुकानदार अब महिला को कौन-सा जूता दिखाएगा?", ["काले रंग का, आठ नंबर", "भूरे रंग का, आठ नंबर", "भूरे रंग का, छोटा साइज़", "काले रंग का, छोटा साइज़"], "Ukuran besar tidak ada dalam warna भूरा (bhūrā, cokelat), tetapi ada काले रंग में आठ नंबर (hitam, nomor 8). Wanita menjawab काला ही दिखाइए."],
  ]),
  ...choose(L_DLG, 3, { audio: D_JAIPUR }, [
    ["वे बस से क्यों जा रहे हैं?", ["ट्रेन में कोई सीट ख़ाली नहीं है।", "बस ज़्यादा आरामदायक है।", "बस का टिकट सस्ता है।", "ट्रेन बहुत देर से पहुँचती है।"], "ट्रेन में अभी कोई सीट ख़ाली नहीं है (ṭren men abhī koī sīṭ khālī nahīn hai). Justru kereta yang ज़्यादा आरामदायक (lebih nyaman)."],
    ["बस से जयपुर पहुँचने में कितना समय लगेगा?", ["छह घंटे", "सात घंटे", "एक घंटा", "साढ़े छह घंटे"], "Berangkat सात बजे (jam 7) dan tiba दोपहर एक बजे (jam 13), jadi enam jam. Angka 7, 1, dan 6.30 adalah pengecoh."],
    ["उन्हें बस अड्डे पर कब तक पहुँचना होगा, और क्यों?", ["साढ़े छह बजे तक, क्योंकि टिकट वहीं ख़रीदने हैं", "सात बजे तक, क्योंकि बस तभी निकलती है", "साढ़े छह बजे तक, क्योंकि बस में भीड़ होगी", "छह बजे तक, क्योंकि ट्रेन का टिकट लेना है"], "साढ़े छह बजे तक (sāṛhe chhah baje tak) = paling lambat 06.30; क्योंकि टिकट वहीं ख़रीदने हैं = karena tiket harus dibeli di sana. पड़ेगा (paṛegā) = harus."],
  ]),
];

// ---------- सुनना: छोटा संदेश ----------

const M_CRICKET = "हैलो अंकित, मैं कुणाल बोल रहा हूँ। आज शाम को हमारी कॉलोनी में क्रिकेट मैच है। मैं पाँच बजे तुम्हारे घर आऊँगा, फिर हम साथ चलेंगे। अपना बल्ला साथ रखना।";
const M_RAIN = "आज मुंबई में दिन भर बादल छाए रहेंगे और शाम को तेज़ बारिश हो सकती है। शाम को समुद्र के किनारे न जाएँ।";
const M_CLINIC =
  "नमस्ते, मैं सिटी क्लिनिक से बोल रही हूँ। निखिल जी, कल सुबह दस बजे डॉक्टर मेहरा से आपकी मुलाक़ात तय थी, पर डॉक्टर साहब कल नहीं आ पाएँगे। क्या आप परसों इसी समय आ सकते हैं? कृपया हमें फ़ोन करके बताइए।";
const M_GUIDE = "नमस्कार! मेरा नाम हरप्रीत है और आज मैं आपकी गाइड हूँ। पहले हम लाल क़िला देखेंगे। उसके बाद हम चाँदनी चौक में दोपहर का खाना खाएँगे। शाम चार बजे बस हमें होटल वापस ले जाएगी।";
const M_FATIMA =
  "मैं फ़ातिमा हूँ। पहले मैं लखनऊ के एक स्कूल में पढ़ाती थी, पर पिछले साल से बेंगलुरु में एक कंपनी में काम कर रही हूँ। यहाँ का मौसम मुझे लखनऊ से ज़्यादा अच्छा लगता है, क्योंकि यहाँ न ज़्यादा गर्मी पड़ती है, न ज़्यादा सर्दी। पर मुझे अपने घर का खाना बहुत याद आता है, इसलिए मैं हर रविवार ख़ुद बिरयानी बनाती हूँ।";

const messagesHeard: Question[] = [
  ...choose(L_MSG, 1, { audio: M_CRICKET }, [
    ["कुणाल कितने बजे आएगा?", ["पाँच बजे", "चार बजे", "छह बजे", "सात बजे"], "मैं पाँच बजे तुम्हारे घर आऊँगा (main pānch baje tumhāre ghar āūngā). आऊँगा = akan datang."],
    ["अंकित को क्या साथ रखना है?", ["अपना बल्ला", "अपनी गेंद", "पानी की बोतल", "मैच का टिकट"], "अपना बल्ला साथ रखना (apnā ballā sāth rakhnā) = bawa pemukulmu. बल्ला (ballā) = pemukul kriket."],
  ]),
  ...choose(L_MSG, 1, { audio: M_RAIN }, [
    ["आज शाम को मुंबई में क्या हो सकता है?", ["तेज़ बारिश", "तेज़ धूप", "बहुत ठंड", "तेज़ गर्मी"], "शाम को तेज़ बारिश हो सकती है (shām ko tez bārish ho saktī hai) = sore hari bisa hujan deras. हो सकती है = mungkin terjadi."],
  ]),
  ...choose(L_MSG, 2, { audio: M_CLINIC }, [
    ["क्लिनिक ने निखिल जी को फ़ोन क्यों किया?", ["डॉक्टर साहब कल नहीं आ पाएँगे।", "उनकी जाँच की रिपोर्ट आ गई है।", "क्लिनिक का पता बदल गया है।", "उन्हें फ़ीस जमा करनी है।"], "डॉक्टर साहब कल नहीं आ पाएँगे (ḍākṭar sāhab kal nahīn ā pāenge) = dokter besok tidak bisa datang, jadi janji harus dipindah."],
    ["नई मुलाक़ात कब हो सकती है?", ["परसों सुबह दस बजे", "कल सुबह दस बजे", "परसों शाम को", "आज दोपहर को"], "परसों इसी समय (parson isī samay) = lusa pada jam yang sama, yaitu jam 10 pagi. कल dibatalkan."],
  ]),
  ...choose(L_MSG, 2, { audio: M_GUIDE }, [
    ["पर्यटक दोपहर का खाना कहाँ खाएँगे?", ["चाँदनी चौक में", "लाल क़िले में", "होटल में", "बस में"], "उसके बाद हम चाँदनी चौक में दोपहर का खाना खाएँगे (uske bād ham Chāndnī Chauk men dopahar kā khānā khāenge). Lal Qila dikunjungi lebih dulu."],
  ]),
  ...choose(L_MSG, 3, { audio: M_FATIMA }, [
    ["फ़ातिमा पहले क्या करती थी?", ["वह स्कूल में पढ़ाती थी।", "वह कंपनी में काम करती थी।", "वह होटल में खाना बनाती थी।", "वह बेंगलुरु में पढ़ती थी।"], "पहले मैं … स्कूल में पढ़ाती थी (pahle main … skūl men paṛhātī thī): bentuk -ती थी = kebiasaan di masa lalu. Kerja di perusahaan adalah sekarang."],
    ["उसे बेंगलुरु का मौसम क्यों अच्छा लगता है?", ["वहाँ न ज़्यादा गर्मी पड़ती है, न ज़्यादा सर्दी।", "वहाँ हर दिन बारिश होती है।", "वहाँ बहुत सर्दी पड़ती है।", "वहाँ लखनऊ जैसी गर्मी पड़ती है।"], "न ज़्यादा गर्मी, न ज़्यादा सर्दी (na zyādā garmī, na zyādā sardī) = tidak terlalu panas, tidak terlalu dingin. लखनऊ से ज़्यादा अच्छा = lebih baik daripada Lucknow."],
    ["वह हर रविवार बिरयानी क्यों बनाती है?", ["उसे अपने घर का खाना याद आता है।", "हर रविवार उसके दोस्त आते हैं।", "बाज़ार की बिरयानी महँगी है।", "वह खाना बनाना सीख रही है।"], "मुझे अपने घर का खाना बहुत याद आता है, इसलिए … (mujhe apne ghar kā khānā bahut yād ātā hai, isliye) = ia rindu masakan rumah, karena itu memasak sendiri."],
  ]),
];

// ---------- पढ़ना: सूचना और विज्ञापन ----------

const N_CYCLE = "बिक्री के लिए\nपुरानी साइकिल, अच्छी हालत में\nदाम: 1500 रुपये\nसंपर्क: कमरा नंबर 12, लड़कों का हॉस्टल";
const N_CLASS =
  "हिंदी बोलना सीखिए!\nविदेशी छात्रों के लिए शाम की कक्षाएँ\nसोमवार, बुधवार और शुक्रवार\nशाम 6 बजे से 7:30 बजे तक\nफ़ीस: 2000 रुपये महीना\nपहली कक्षा मुफ़्त!";
const N_HEALTH =
  "रेज़िडेंट्स वेलफ़ेयर एसोसिएशन\nसूचना\nरविवार, 12 तारीख़ को सुबह 8 बजे से 11 बजे तक सोसाइटी के पार्क में मुफ़्त स्वास्थ्य जाँच शिविर लगेगा। डॉक्टर ब्लड प्रेशर और शुगर की जाँच करेंगे। जाँच से पहले कुछ न खाएँ, सिर्फ़ पानी पी सकते हैं। नाम लिखवाने के लिए शुक्रवार तक गेट पर गार्ड से मिलें।";

const notices: Question[] = [
  ...choose(R_NOTICE, 1, { passage: "कृपया घास पर न चलें।" }, [
    ["इस सूचना का मतलब क्या है?", ["घास पर चलना मना है।", "घास पर बैठिए।", "घास को पानी दीजिए।", "पार्क आज बंद है।"], "न चलें (na chalen) = jangan berjalan; घास (ghās) = rumput. Jadi berjalan di atas rumput dilarang."],
  ]),
  ...choose(R_NOTICE, 1, { passage: "दवा की दुकान\n24 घंटे खुली\nरविवार को भी" }, [
    ["दवा की दुकान कब खुली रहती है?", ["हर दिन, दिन-रात", "सिर्फ़ रविवार को", "सिर्फ़ दिन में", "रविवार को छोड़कर हर दिन"], "24 घंटे खुली (chaubīs ghanṭe khulī) = buka 24 jam; रविवार को भी (ravivār ko bhī) = hari Minggu juga."],
  ]),
  ...choose(R_NOTICE, 1, { passage: N_CYCLE }, [
    ["साइकिल का दाम कितना है?", ["1500 रुपये", "150 रुपये", "12 रुपये", "15000 रुपये"], "दाम: 1500 रुपये (dām = harga). 12 adalah nomor kamar untuk menghubungi penjual."],
  ]),
  ...choose(R_NOTICE, 2, { passage: N_CLASS }, [
    ["कक्षा हफ़्ते में कितनी बार होती है?", ["तीन बार", "दो बार", "पाँच बार", "हर दिन"], "सोमवार, बुधवार और शुक्रवार (Senin, Rabu, Jumat) = tiga kali seminggu."],
    ["विज्ञापन के अनुसार कौन-सी बात सही है?", ["पहली कक्षा के लिए पैसे नहीं देने हैं।", "कक्षाएँ सुबह होती हैं।", "पूरे साल की फ़ीस 2000 रुपये है।", "कक्षाएँ सिर्फ़ भारतीय छात्रों के लिए हैं।"], "पहली कक्षा मुफ़्त (pahlī kakshā muft) = kelas pertama gratis. Kelasnya sore, biayanya 2000 per महीना (bulan), dan untuk विदेशी (asing)."],
  ]),
  ...choose(R_NOTICE, 2, { passage: "सावधान!\nइस पुल पर भारी वाहन ले जाना मना है।\nसिर्फ़ कार, स्कूटर और साइकिल।" }, [
    ["इस पुल पर कौन-सा वाहन नहीं जा सकता?", ["ट्रक", "कार", "स्कूटर", "साइकिल"], "भारी वाहन (bhārī vāhan) = kendaraan berat, misalnya truk. Mobil, skuter, dan sepeda diizinkan."],
  ]),
  ...choose(R_NOTICE, 3, { passage: N_HEALTH }, [
    ["जाँच वाले दिन सुबह लोगों को क्या करना चाहिए?", ["कुछ खाए बिना आना चाहिए।", "नाश्ता करके आना चाहिए।", "पानी भी नहीं पीना चाहिए।", "पहले गार्ड को पैसे देने चाहिए।"], "जाँच से पहले कुछ न खाएँ, सिर्फ़ पानी पी सकते हैं = jangan makan sebelum pemeriksaan, hanya boleh minum air. खाए बिना (khāe binā) = tanpa makan."],
    ["नाम लिखवाने के लिए क्या करना है?", ["शुक्रवार तक गेट पर गार्ड से मिलना", "रविवार सुबह पार्क में जाना", "डॉक्टर को फ़ोन करना", "एसोसिएशन को पत्र लिखना"], "नाम लिखवाने के लिए शुक्रवार तक गेट पर गार्ड से मिलें = untuk mendaftar, temui satpam di gerbang paling lambat Jumat."],
    ["शिविर के बारे में कौन-सी बात सही है?", ["जाँच के लिए पैसे नहीं लगेंगे।", "शिविर पूरे दिन चलेगा।", "सिर्फ़ आँखों की जाँच होगी।", "शिविर अस्पताल में लगेगा।"], "मुफ़्त स्वास्थ्य जाँच शिविर (muft svāsthya jānch shivir) = kamp periksa kesehatan gratis. Waktunya hanya jam 8–11, di taman, untuk tekanan darah dan gula."],
  ]),
];

// ---------- पढ़ना: संदेश और पत्र ----------

const S_BUS = "माँ, मेरी बस छूट गई। मैं अगली बस से आऊँगी। आधा घंटा देर हो जाएगी।\n– तन्वी";
const S_PAPA = "रोहन,\nमैं दफ़्तर जा रहा हूँ। तुम्हारा नाश्ता रसोई में रखा है। स्कूल जाने से पहले दरवाज़ा बंद करना मत भूलना।\n– पापा";
const S_PUNE =
  "प्रिय इशिता,\nतुम्हारी चिट्ठी मिली, बहुत ख़ुशी हुई। यह जानकर अच्छा लगा कि तुम्हें नई नौकरी मिल गई है। मैं अगले महीने एक कॉन्फ़्रेंस के लिए पुणे आ रही हूँ। मैं वहाँ 5 से 8 तारीख़ तक रहूँगी। क्या हम मिल सकते हैं?\nतुम्हारी सहेली,\nमीनाक्षी";
const S_PICNIC =
  "सभी को नमस्ते! कल की पिकनिक रद्द कर दी गई है, क्योंकि मौसम विभाग ने तेज़ बारिश की चेतावनी दी है। अब हम अगले रविवार को चलेंगे। जिन्होंने पैसे दे दिए हैं, उनके पैसे अगली पिकनिक के लिए रखे जाएँगे।\n– जसप्रीत";
const S_HOTEL =
  "सेवा में,\nप्रबंधक महोदय,\nग्रीन पार्क होटल, शिमला\n\nमहोदय,\nमैं पिछले सप्ताह 10 से 13 तारीख़ तक आपके होटल के कमरा नंबर 204 में ठहरा था। लौटते समय मैं अपना काला चश्मा कमरे की मेज़ की दराज़ में भूल गया। अगर वह आपको मिला हो, तो कृपया उसे मेरे पते पर डाक से भेज दीजिए। डाक का ख़र्च मैं ख़ुद दूँगा।\n\nधन्यवाद सहित,\nराकेश मेहता";

const letters: Question[] = [
  ...choose(R_LETTER, 1, { passage: S_BUS }, [
    ["तन्वी देर से क्यों आएगी?", ["उसकी बस छूट गई।", "वह बीमार है।", "बस ख़राब हो गई।", "वह दफ़्तर में है।"], "मेरी बस छूट गई (merī bas chhūṭ gaī) = bus saya tertinggal (ia terlambat naik). छूटना (chhūṭnā) = tertinggal."],
    ["तन्वी कितनी देर से पहुँचेगी?", ["आधा घंटा", "एक घंटा", "दो घंटे", "दस मिनट"], "आधा घंटा देर हो जाएगी (ādhā ghanṭā der ho jāegī) = akan terlambat setengah jam."],
  ]),
  ...choose(R_LETTER, 1, { passage: S_PAPA }, [
    ["स्कूल जाने से पहले रोहन को क्या करना है?", ["दरवाज़ा बंद करना", "नाश्ता बनाना", "पापा को फ़ोन करना", "रसोई साफ़ करना"], "दरवाज़ा बंद करना मत भूलना (darvāzā band karnā mat bhūlnā) = jangan lupa menutup pintu. Sarapan sudah disiapkan ayah."],
  ]),
  ...choose(R_LETTER, 2, { passage: S_PUNE }, [
    ["मीनाक्षी पुणे क्यों आ रही है?", ["एक कॉन्फ़्रेंस के लिए", "नई नौकरी के लिए", "इशिता की शादी के लिए", "छुट्टियाँ मनाने के लिए"], "एक कॉन्फ़्रेंस के लिए पुणे आ रही हूँ (ek konfrens ke lie … ā rahī hūn) = datang untuk sebuah konferensi. Pekerjaan baru adalah kabar Ishita."],
    ["मीनाक्षी पुणे में कितने दिन रहेगी?", ["चार दिन", "आठ दिन", "पाँच दिन", "एक महीना"], "5 से 8 तारीख़ तक (tanggal 5 sampai 8) = 5, 6, 7, 8, yaitu empat hari."],
  ]),
  ...choose(R_LETTER, 2, { passage: S_PICNIC }, [
    ["पिकनिक क्यों रद्द हुई?", ["तेज़ बारिश की चेतावनी के कारण", "पैसे कम होने के कारण", "जसप्रीत के बीमार होने के कारण", "रविवार को छुट्टी न होने के कारण"], "मौसम विभाग ने तेज़ बारिश की चेतावनी दी है = badan cuaca memberi peringatan hujan deras. रद्द (radd) = batal."],
  ]),
  ...choose(R_LETTER, 3, { passage: S_HOTEL }, [
    ["राकेश जी ने यह पत्र क्यों लिखा?", ["वे अपना चश्मा होटल में भूल गए।", "उन्हें अपना कमरा पसंद नहीं आया।", "वे फिर से कमरा बुक करना चाहते हैं।", "होटल ने उनसे ज़्यादा पैसे लिए।"], "मैं अपना काला चश्मा … भूल गया (main apnā kālā chashmā … bhūl gayā) = saya lupa (meninggalkan) kacamata hitam saya."],
    ["चश्मा कहाँ हो सकता है?", ["मेज़ की दराज़ में", "बिस्तर के नीचे", "बाथरूम में", "रिसेप्शन पर"], "कमरे की मेज़ की दराज़ में (kamre kī mez kī darāz men) = di laci meja kamar. दराज़ (darāz) = laci."],
    ["डाक का ख़र्च कौन देगा?", ["राकेश जी ख़ुद", "होटल", "होटल के प्रबंधक", "डाकघर"], "डाक का ख़र्च मैं ख़ुद दूँगा (ḍāk kā kharch main khud dūngā) = ongkos kirim saya bayar sendiri. दूँगा = akan memberi/membayar."],
  ]),
];

// ---------- पढ़ना: छोटा पाठ ----------

const T_AMRITSAR = "मेरा नाम जसलीन है। मैं अमृतसर में रहती हूँ। मेरे शहर में स्वर्ण मंदिर है। हर दिन हज़ारों लोग वहाँ आते हैं। मुझे वहाँ का लंगर बहुत पसंद है।";
const T_DADA = "मेरे दादा जी सत्तर साल के हैं। वे रोज़ सुबह पार्क में टहलते हैं और फिर अख़बार पढ़ते हैं। शाम को वे मेरे साथ शतरंज खेलते हैं।";
const T_EXAM =
  "मंगलवार\nआज मेरा हिंदी का पहला इम्तहान था। मैं बहुत घबराया हुआ था, पर सवाल आसान थे। मैंने सभी सवालों के जवाब लिखे। इम्तहान के बाद मैंने और मेरे दोस्त इमरान ने कैंटीन में समोसे खाए। अब मुझे नतीजे का इंतज़ार है।\n– दिमास";
const T_DELHI =
  "मैं दो साल से दिल्ली में रह रही हूँ। पहले मैं एक छोटे शहर में रहती थी। दिल्ली मेरे शहर से बहुत बड़ी है और यहाँ हर चीज़ मिलती है, पर यहाँ का जीवन बहुत तेज़ है। मेरे शहर में सब लोग एक-दूसरे को जानते थे; यहाँ पड़ोसी भी एक-दूसरे का नाम नहीं जानते। मुझे दिल्ली की मेट्रो बहुत पसंद है, क्योंकि उससे मैं कम समय में दफ़्तर पहुँच जाती हूँ। फिर भी, छुट्टियों में मैं अपने शहर ज़रूर जाती हूँ।\n– सुनीता";

const texts: Question[] = [
  ...choose(R_TEXT, 1, { passage: T_AMRITSAR }, [
    ["जसलीन कहाँ रहती है?", ["अमृतसर में", "दिल्ली में", "जयपुर में", "लखनऊ में"], "मैं अमृतसर में रहती हूँ (main Amritsar men rahtī hūn)."],
    ["जसलीन को क्या पसंद है?", ["स्वर्ण मंदिर का लंगर", "शहर की भीड़", "अमृतसर का मौसम", "मंदिर की दुकानें"], "मुझे वहाँ का लंगर बहुत पसंद है = saya sangat suka langar (makan gratis bersama) di sana; वहाँ merujuk ke स्वर्ण मंदिर (Kuil Emas)."],
  ]),
  ...choose(R_TEXT, 1, { passage: T_DADA }, [
    ["दादा जी शाम को क्या करते हैं?", ["शतरंज खेलते हैं।", "पार्क में टहलते हैं।", "अख़बार पढ़ते हैं।", "टीवी देखते हैं।"], "शाम को वे मेरे साथ शतरंज खेलते हैं (shām ko ve mere sāth shatranj khelte hain). Jalan-jalan dan membaca koran dilakukan pagi hari."],
  ]),
  ...choose(R_TEXT, 2, { passage: T_EXAM }, [
    ["दिमास का इम्तहान कैसा था?", ["सवाल आसान थे।", "सवाल बहुत मुश्किल थे।", "इम्तहान बहुत लंबा था।", "इम्तहान रद्द हो गया।"], "मैं बहुत घबराया हुआ था, पर सवाल आसान थे (… par savāl āsān the) = saya gugup, tetapi soalnya mudah. पर = tetapi."],
    ["इम्तहान के बाद दिमास ने क्या किया?", ["इमरान के साथ समोसे खाए।", "घर जाकर सो गया।", "अपना नतीजा देखा।", "दूसरा इम्तहान दिया।"], "मैंने और … इमरान ने कैंटीन में समोसे खाए = saya dan Imran makan samosa di kantin. समोसे jamak maskulin, jadi खाए."],
    ["अब दिमास किस चीज़ का इंतज़ार कर रहा है?", ["नतीजे का", "इमरान का", "दूसरे इम्तहान का", "समोसों का"], "अब मुझे नतीजे का इंतज़ार है (ab mujhe natīje kā intazār hai) = sekarang saya menunggu hasilnya. नतीजा (natījā) = hasil."],
  ]),
  ...choose(R_TEXT, 3, { passage: T_DELHI }, [
    ["सुनीता को दिल्ली की मेट्रो क्यों पसंद है?", ["उससे वह कम समय में दफ़्तर पहुँच जाती है।", "मेट्रो बहुत सस्ती है।", "मेट्रो में कभी भीड़ नहीं होती।", "मेट्रो में उसके पड़ोसी मिलते हैं।"], "उससे मैं कम समय में दफ़्तर पहुँच जाती हूँ = dengan metro ia sampai kantor lebih cepat. Harga dan keramaian tidak disebut."],
    ["सुनीता के अनुसार उसके पुराने शहर में क्या अलग था?", ["सब लोग एक-दूसरे को जानते थे।", "वहाँ हर चीज़ मिलती थी।", "वहाँ का जीवन बहुत तेज़ था।", "वह दिल्ली से बड़ा था।"], "मेरे शहर में सब लोग एक-दूसरे को जानते थे = di kotanya semua orang saling kenal. Tiga opsi lain adalah ciri दिल्ली."],
    ["कौन-सी बात सही है?", ["वह छुट्टियों में अपने शहर जाती है।", "वह पाँच साल से दिल्ली में है।", "उसे दिल्ली बिलकुल पसंद नहीं है।", "वह अब फिर अपने शहर में रहती है।"], "छुट्टियों में मैं अपने शहर ज़रूर जाती हूँ = saat libur ia pasti pulang ke kotanya. Ia tinggal di Delhi दो साल से (sudah dua tahun)."],
  ]),
];

// ---------- संरचना: ने-रचना ----------

const neRachna: Question[] = [
  ...choose(S_NE, 1, {}, [
    ["अर्जुन ने एक गिलास पानी ___।", ["पिया", "पी", "पिए", "पीता"], "Dengan ने, kata kerja lampau ikut OBJEK: पानी (pānī) maskulin tunggal → पिया (piyā). पी untuk objek feminin (चाय पी)."],
    ["___ खाना खा लिया है।", ["मैंने", "मैं", "मुझे", "मेरा"], "खाना (makan) transitif dan berbentuk lampau/sempurna, jadi subjek memakai ने: मैं + ने = मैंने (mainne)."],
    ["हमने कल एक हिंदी फ़िल्म ___।", ["देखी", "देखा", "देखे", "देखीं"], "फ़िल्म (film) feminin tunggal → देखी (dekhī). Subjek हम tidak berpengaruh karena ada ने."],
  ]),
  ...choose(S_NE, 2, {}, [
    ["सुनीता ने अपनी माँ को दो चिट्ठियाँ ___।", ["लिखीं", "लिखी", "लिखा", "लिखे"], "Objek चिट्ठियाँ (chiṭṭhiyān) feminin jamak → लिखीं (likhīn) dengan sengau. लिखी untuk satu चिट्ठी."],
    ["लड़कों ने कल का मैच ___।", ["जीता", "जीते", "जीती", "जीतीं"], "Subjek jamak (लड़कों ने), tetapi kata kerja ikut objek मैच (maskulin tunggal) → जीता (jītā)."],
    ["___ मुझे एक सुंदर तोहफ़ा दिया।", ["उन्होंने", "उनने", "वे", "उनको"], "Bentuk ने dari वे (mereka/beliau) adalah उन्होंने (unhonne), bukan उनने. वे tanpa ने salah untuk kata kerja transitif lampau."],
  ]),
  ...choose(S_NE, 3, {}, [
    ["माँ ने बच्चों को खाने के लिए ___।", ["बुलाया", "बुलाए", "बुलाई", "बुलाईं"], "Bila objek diberi को (बच्चों को), kata kerja tidak ikut objek maupun subjek; bentuknya netral maskulin tunggal: बुलाया (bulāyā)."],
    ["कौन-सा वाक्य सही है?", ["मैंने उसे स्टेशन पर देखा।", "मैं उसे स्टेशन पर देखा।", "मैंने उसे स्टेशन पर देखी।", "मुझे उसे स्टेशन पर देखा।"], "देखना transitif → मैंने. उसे = उस को, jadi kata kerja netral देखा, walaupun yang dilihat perempuan. मुझे … देखा tidak gramatikal."],
  ]),
  gap({
    task: S_NE,
    level: 3,
    prompt: "रिक्त स्थान भरिए। (Pilih bentuk kata kerja yang tepat.)",
    text: "कल शाम सिती बाज़ार [0]। उसने वहाँ दो साड़ियाँ [1] और फिर एक कप चाय [2]।",
    gaps: [
      ["गई", "गया", "गए", "गईं"],
      ["ख़रीदीं", "ख़रीदी", "ख़रीदा", "ख़रीदे"],
      ["पी", "पिया", "पिए", "पीं"],
    ],
    explain: "[0] जाना intransitif, tanpa ने: ikut subjek सिती (feminin tunggal) → गई. [1] उसने + objek साड़ियाँ (feminin jamak) → ख़रीदीं. [2] objek चाय feminin tunggal → पी.",
  }),
];

// ---------- संरचना: परसर्ग और लिंग ----------

const postpositions: Question[] = [
  ...choose(S_POST, 1, {}, [
    ["बिल्ली मेज़ ___ नीचे सो रही है।", ["के", "का", "की", "को"], "के नीचे (ke nīche) = di bawah. Postposisi majemuk seperti के नीचे, के ऊपर, के पास, के सामने memakai के (tetapi ada yang memakai की, misalnya की वजह से, की ओर, की तरफ़)."],
    ["यह कमरा बहुत ___ है।", ["बड़ा", "बड़ी", "बड़े", "बड़ों"], "कमरा (kamrā) maskulin tunggal → kata sifat बड़ा (baṛā). बड़ी untuk feminin, बड़े untuk jamak/oblik."],
    ["मैं सुबह सात बजे ___ नौ बजे तक पढ़ता हूँ।", ["से", "को", "में", "पर"], "Pola … से … तक (se … tak) = dari … sampai. सात बजे से नौ बजे तक = dari jam 7 sampai jam 9."],
  ]),
  ...choose(S_POST, 2, {}, [
    ["स्कूल के ___ एक बड़ा पार्क है। (Di belakang sekolah ada taman besar.)", ["पीछे", "सामने", "ऊपर", "अंदर"], "के पीछे (ke pīchhe) = di belakang. के सामने = di depan, के ऊपर = di atas, के अंदर = di dalam."],
    ["मेरा घर स्टेशन ___ ज़्यादा दूर नहीं है।", ["से", "को", "में", "पर"], "Jarak dari suatu tempat memakai से: स्टेशन से दूर (sṭeshan se dūr) = jauh dari stasiun. Seperti pada perbandingan, से di sini berarti 'dari'."],
    ["मेरी गाड़ी ___ है, पर मेरे भाई की गाड़ी नई है।", ["पुरानी", "पुराना", "पुराने", "पुरानों"], "गाड़ी (gāṛī) feminin, jadi kata sifat पुरानी (purānī). Bandingkan नई (naī) di akhir kalimat yang juga feminin."],
  ]),
  ...choose(S_POST, 3, {}, [
    ["बारिश ___ वजह से मैच रद्द हो गया।", ["की", "के", "का", "को"], "वजह (vajah, sebab) feminin, jadi postposisi majemuknya की वजह से (kī vajah se) = karena. Bandingkan के कारण (maskulin)."],
    ["मेरी बहन मुझसे दो साल ___ है।", ["बड़ी", "बड़ा", "बड़े", "बड़ों"], "Perbandingan: मुझसे (mujhse) = daripada saya. Kata sifat ikut subjek बहन (feminin) → बड़ी: kakak lebih tua dua tahun."],
  ]),
  gap({
    task: S_POST,
    level: 3,
    prompt: "रिक्त स्थान भरिए।",
    text: "मेरे घर [0] सामने एक मंदिर है। मंदिर [1] पास एक छोटी-सी दुकान है। उस दुकान [2] मालकिन बहुत अच्छी हैं।",
    gaps: [
      ["के", "का", "की", "को"],
      ["के", "का", "की", "में"],
      ["की", "का", "के", "को"],
    ],
    explain: "[0] dan [1]: postposisi majemuk के सामने dan के पास memakai के. [2] मालकिन (mālkin, pemilik perempuan) feminin → दुकान की मालकिन.",
  }),
];

// ---------- संरचना: काल ----------

const tenses: Question[] = [
  ...choose(S_TENSE, 1, {}, [
    ["देखो, बच्चे पार्क में खेल ___ हैं।", ["रहे", "रहा", "रही", "रहते"], "Bentuk progresif: akar kata + रहा/रही/रहे + है/हैं. बच्चे maskulin jamak → खेल रहे हैं (khel rahe hain)."],
    ["पिछली रात बहुत ठंड ___।", ["थी", "था", "है", "होगी"], "पिछली रात (tadi malam) → lampau; ठंड (ṭhanḍ, dingin) feminin → थी (thī)."],
    ["मैं कल शाम तुम्हें फ़ोन ___।", ["करूँगा", "करेगा", "करोगे", "करेंगे"], "Kala mendatang untuk मैं (laki-laki): करूँगा (karūngā). करेगा untuk वह, करोगे untuk तुम, करेंगे untuk हम/आप/वे."],
  ]),
  ...choose(S_TENSE, 2, {}, [
    ["जब मैं घर पहुँचा, तब माँ खाना बना रही ___।", ["थीं", "हैं", "था", "थे"], "Progresif lampau (sedang … ketika): रही थीं. माँ dihormati, jadi bentuk jamak feminin थीं (thīn); थे untuk maskulin."],
    ["मेरी दोस्त अगले महीने जापान ___।", ["जाएगी", "जाएगा", "जाएँगे", "जाऊँगी"], "अगले महीने (bulan depan) → mendatang; दोस्त di sini perempuan (मेरी) tunggal → जाएगी (jāegī). जाऊँगी untuk मैं."],
    ["क्या तुमने कभी आम का अचार ___ है?", ["खाया", "खाई", "खाते", "खाएगा"], "Pengalaman (pernah) memakai bentuk sempurna: तुमने … खाया है. Dengan ने, kata kerja ikut अचार (maskulin) → खाया."],
  ]),
  ...choose(S_TENSE, 3, {}, [
    ["मैं तीन साल से हिंदी ___।", ["सीख रहा हूँ", "सीखा", "सीखूँगा", "सीख चुका था"], "तीन साल से (sejak tiga tahun) untuk kegiatan yang masih berlangsung memakai progresif kini: सीख रहा हूँ (sīkh rahā hūn)."],
    ["जब मैं छोटा था, तब मैं हर गर्मी में नानी के घर ___।", ["जाता था", "गया", "जाऊँगा", "जा रहा हूँ"], "हर गर्मी में (setiap musim panas) di masa lalu → kebiasaan lampau: जाता था (jātā thā). गया hanya untuk satu kejadian."],
  ]),
  gap({
    task: S_TENSE,
    level: 3,
    prompt: "रिक्त स्थान भरिए।",
    text: "आज रविवार है। अभी पिता जी अख़बार [0] रहे हैं। पिछले रविवार हम सब चिड़ियाघर [1] थे। अगले रविवार हम समुद्र के किनारे [2]।",
    gaps: [
      ["पढ़", "पढ़ते", "पढ़ना", "पढ़ा"],
      ["गए", "गया", "जाएँगे", "जाते"],
      ["जाएँगे", "गए", "जा रहे थे", "जाता"],
    ],
    explain: "[0] अभी (sekarang) → progresif: पढ़ रहे हैं. [1] पिछले रविवार, satu kejadian lampau, subjek हम → गए थे. [2] अगले रविवार → mendatang, हम → जाएँगे.",
  }),
];

// ---------- संरचना: आदरसूचक और सहायक क्रिया ----------

const auxiliaries: Question[] = [
  ...choose(S_AUX, 1, {}, [
    ["दादी जी, कृपया अंदर ___।", ["आइए", "आओ", "आ", "आता"], "Kepada orang yang dihormati (दादी जी) dipakai perintah sopan -इए: आइए (āie). आओ untuk तुम, आ untuk तू."],
    ["मैं थोड़ी-थोड़ी हिंदी बोल ___ हूँ।", ["सकता", "सकना", "सके", "सकते"], "Bisa melakukan = akar kata + सकना: बोल सकता हूँ (bol saktā hūn) untuk मैं laki-laki (perempuan: सकती हूँ)."],
    ["गर्मी में आपको ज़्यादा पानी पीना ___।", ["चाहिए", "चाहता है", "सकता है", "सकते हैं"], "Nasihat = (किसी को) + infinitif + चाहिए: आपको पानी पीना चाहिए (sebaiknya Anda minum air)."],
  ]),
  ...choose(S_AUX, 2, {}, [
    ["मेरी ट्रेन सुबह छह बजे है, इसलिए मुझे जल्दी उठना ___।", ["पड़ेगा", "चाहता", "सकूँगा", "रहा"], "Keharusan karena keadaan = मुझे + infinitif + पड़ना: उठना पड़ेगा (uṭhnā paṛegā) = terpaksa harus bangun."],
    ["क्या आप मेरी थोड़ी मदद ___ हैं?", ["कर सकते", "करना सकते", "कर सकता", "करते सकते"], "सकना selalu didahului akar kata (कर), bukan infinitif. आप memakai bentuk jamak: कर सकते हैं."],
    ["मेरे पिता जी डॉक्टर ___।", ["हैं", "है", "हो", "हूँ"], "Orang yang dihormati (पिता जी) memakai bentuk jamak walaupun satu orang: पिता जी डॉक्टर हैं (hain)."],
  ]),
  ...choose(S_AUX, 3, {}, [
    ["बुख़ार की वजह से कल मुझे दफ़्तर से छुट्टी लेनी ___।", ["पड़ी", "पड़ा", "पड़े", "पड़ीं"], "Dalam pola मुझे … पड़ना, infinitif dan पड़ना ikut objek: छुट्टी feminin tunggal → लेनी पड़ी (lenī paṛī)."],
    ["कौन-सा वाक्य सबसे विनम्र है?", ["क्या आप थोड़ा धीरे बोल सकते हैं?", "धीरे बोलो!", "तुम धीरे बोल सकता है?", "धीरे बोल।"], "क्या आप … सकते हैं? = bisakah Anda …? adalah permintaan paling sopan. बोलो/बोल adalah perintah biasa/kasar, dan तुम … सकता है salah persesuaiannya."],
    ["मैं कल पार्टी में नहीं आ ___, क्योंकि परसों मेरी परीक्षा है। (Pembicara laki-laki.)", ["सकूँगा", "सकूँगी", "सकेगा", "सकोगे"], "Mendatang dari सकना untuk मैं laki-laki: आ सकूँगा (ā sakūngā). सकूँगी untuk perempuan, सकेगा untuk वह, सकोगे untuk तुम."],
  ]),
];

// ---------- लिखित अभिव्यक्ति ----------

const write = (task: string, level: Lv, prompt: string, min: number, max: number, minutes: number, checklist: string[], model: string): Question => ({
  type: "write",
  task,
  level,
  prompt,
  minWords: min,
  maxWords: max,
  minutes,
  checklist,
  model,
});

const writeMessages: Question[] = [
  write(W_MSG, 1,
    "आप दोस्त से मिलने जा रहे/रही हैं, पर आपको देर हो रही है। उसे एक छोटा संदेश लिखिए: आपको देर क्यों हो रही है और आप कब तक पहुँचेंगे/पहुँचेंगी। (Anda terlambat menemui teman: tulis pesan berisi alasan dan kapan Anda tiba.)",
    20, 40, 8,
    ["Sapaan singkat dan permintaan maaf (माफ़ करना).", "Alasan dengan bentuk lampau atau इसलिए (… छूट गई, इसलिए …).", "Waktu tiba dengan … बजे तक पहुँच जाऊँगा/जाऊँगी.", "Kata kerja sesuai gender Anda secara konsisten.", "Nama di akhir pesan."],
    "हाय कुणाल, माफ़ करना, मुझे थोड़ी देर हो जाएगी। मेट्रो में बहुत भीड़ थी, इसलिए मेरी पहली मेट्रो छूट गई। मैं साढ़े छह बजे तक कैफ़े पहुँच जाऊँगा। मेरे लिए एक कॉफ़ी मँगा लेना। – दिमास"),
  write(W_MSG, 1,
    "आपका रूममेट सो रहा है और आप बाहर जा रहे/रही हैं। उसके लिए एक नोट लिखिए: आप कहाँ जा रहे/रही हैं, कब लौटेंगे/लौटेंगी, और पूछिए कि उसे बाज़ार से कुछ चाहिए या नहीं। (Tulis catatan untuk teman sekamar: ke mana Anda pergi, kapan kembali, dan tanyakan apakah ia perlu titip sesuatu.)",
    20, 40, 8,
    ["Tujuan dengan bentuk progresif (मैं … जा रहा/रही हूँ).", "Waktu kembali dengan kala mendatang (लौट आऊँगा/आऊँगी).", "Pertanyaan titipan (तुम्हें कुछ चाहिए?).", "Satu informasi praktis (kunci, makanan) dengan postposisi (पर, में, के पास).", "Nama di akhir."],
    "निखिल, मैं सब्ज़ी मंडी जा रहा हूँ। मैं एक घंटे में लौट आऊँगा। अगर तुम्हें कुछ चाहिए, तो मुझे फ़ोन कर देना। दूध और ब्रेड मैं ले आऊँगा। चाबी दरवाज़े के पास मेज़ पर है। – फ़ाजर"),
  write(W_MSG, 2,
    "आप पिछले हफ़्ते जयपुर में एक भारतीय परिवार के घर तीन दिन रुके/रुकीं। घर लौटकर उन्हें धन्यवाद का संदेश लिखिए: आपको क्या अच्छा लगा, आपने साथ में क्या किया, और उन्हें अपने देश आने का न्योता दीजिए। (Tulis pesan terima kasih untuk keluarga tuan rumah di Jaipur: apa yang Anda sukai, kegiatan bersama, dan undangan ke negara Anda.)",
    35, 60, 12,
    ["Salam hormat (आदरणीय … जी) karena untuk orang yang lebih tua.", "Kabar tiba di rumah dengan bentuk lampau (मैं … पहुँच गया/गई).", "Satu kegiatan bersama dengan ने dan persesuaian objek (हमने … क़िला देखा).", "Ucapan terima kasih (… के लिए बहुत धन्यवाद).", "Undangan sopan dengan bentuk आप (ज़रूर आइए / रुकिए).", "Penutup (आपका/आपकी) dan nama."],
    "आदरणीय शर्मा जी और आंटी जी,\nनमस्ते! मैं कल सही-सलामत जकार्ता पहुँच गई। आपके घर में बिताए तीन दिन मुझे हमेशा याद रहेंगे। आंटी जी का बनाया दाल-बाटी-चूरमा बहुत स्वादिष्ट था, और हमने साथ में आमेर क़िला भी देखा। आपकी मेहमाननवाज़ी के लिए बहुत-बहुत धन्यवाद। अगर आप कभी इंडोनेशिया आएँ, तो ज़रूर मेरे घर रुकिए।\nआपकी,\nसिती"),
  write(W_MSG, 2,
    "आपने नया फ़्लैट लिया है। अपने दोस्तों को पार्टी का न्योता लिखिए: दिन और समय, फ़्लैट तक कैसे पहुँचें, और क्या लाना है (या कुछ नहीं)। (Tulis undangan pesta di flat baru Anda: hari dan jam, cara ke sana, dan apa yang perlu dibawa.)",
    35, 60, 12,
    ["Sapaan untuk teman (प्यारे दोस्तो).", "Kabar dengan ने (मैंने एक नया फ़्लैट लिया है).", "Hari dan jam yang jelas (इस शनिवार शाम सात बजे).", "Petunjuk jalan dengan postposisi majemuk (… के पास, … से पाँच मिनट).", "Apa yang perlu dibawa (कुछ भी लाने की ज़रूरत नहीं / … ले आना).", "Penutup dan nama."],
    "प्यारे दोस्तो,\nमैंने पिछले महीने एक नया फ़्लैट लिया है! इस शनिवार शाम सात बजे मेरे घर पर एक छोटी-सी पार्टी है। मेरा फ़्लैट ग्रीन पार्क मेट्रो स्टेशन के पास है, गेट नंबर दो से सिर्फ़ पाँच मिनट पैदल। कुछ भी लाने की ज़रूरत नहीं है, बस समय पर आ जाना। खाना मैं ख़ुद बनाऊँगा!\nतुम्हारा,\nबुदी"),
  write(W_MSG, 3,
    "अपने मकान-मालिक को एक ईमेल लिखिए: आपके फ़्लैट में दो दिन से एक समस्या है (जैसे पानी नहीं आ रहा या एसी ख़राब है)। समस्या बताइए, आपने अब तक क्या किया, और विनम्रता से पूछिए कि वे इसे कब तक ठीक करवा सकते हैं। (Tulis email kepada pemilik rumah tentang masalah di flat: jelaskan masalahnya, apa yang sudah Anda lakukan, dan tanyakan dengan sopan kapan bisa diperbaiki.)",
    50, 80, 15,
    ["Salam formal (आदरणीय … जी) dan perkenalan singkat (flat nomor berapa).", "Masalah dengan progresif dan से (दो दिनों से … नहीं आ रहा है).", "Apa yang sudah dilakukan dengan ने (मैंने प्लंबर को बुलाया था).", "Keharusan dengan पड़ना atau चाहिए (पाइप बदलना पड़ेगा).", "Permintaan sopan (क्या आप कृपया … करवा सकते हैं?).", "Penutup (धन्यवाद) dan nama."],
    "आदरणीय गुप्ता जी,\nनमस्ते। मैं फ़्लैट नंबर 12 की किरायेदार रिना हूँ। पिछले दो दिनों से रसोई के नल में पानी नहीं आ रहा है। मैंने सोसाइटी के प्लंबर को बुलाया था, पर उसने कहा कि पाइप बदलना पड़ेगा और इसके लिए आपकी अनुमति चाहिए। पानी के बिना खाना बनाना बहुत मुश्किल हो रहा है। क्या आप कृपया इस हफ़्ते के अंदर इसे ठीक करवा सकते हैं? आपके जवाब का इंतज़ार रहेगा।\nधन्यवाद,\nरिना"),
  write(W_MSG, 3,
    "आपने अख़बार में यह विज्ञापन देखा: 'कमरा किराये पर, विश्वविद्यालय के पास'। मकान-मालिक को ईमेल लिखिए: अपना परिचय दीजिए, बताइए कि आपको कमरा कब से और कितने समय के लिए चाहिए, और किराया, बिजली-पानी या खाना बनाने के बारे में कम से कम दो सवाल पूछिए। (Balas iklan kamar sewa: perkenalkan diri, sebut sejak kapan dan berapa lama butuh kamar, dan ajukan minimal dua pertanyaan.)",
    50, 80, 15,
    ["Pembuka yang menyebut iklan (मैंने … आपका विज्ञापन देखा).", "Perkenalan dan alasan dengan इसलिए.", "Waktu dan lama sewa dengan कल mendatang (अगले महीने से … करूँगा/करूँगी).", "Minimal dua pertanyaan क्या … ? yang sopan.", "Usul melihat kamar dengan सकना (… देखने आ सकता/सकती हूँ).", "Penutup dan nama."],
    "नमस्ते,\nमैंने आज अख़बार में आपका विज्ञापन देखा। मेरा नाम रेज़ा है और मैं इंडोनेशिया से हूँ। अगले महीने से मैं दिल्ली विश्वविद्यालय में हिंदी का एक साल का कोर्स करूँगा, इसलिए मुझे विश्वविद्यालय के पास एक कमरा चाहिए। क्या कमरा पहली तारीख़ से ख़ाली है? क्या किराये में बिजली और पानी का ख़र्च शामिल है? क्या वहाँ खाना बनाने की सुविधा है? मैं इस रविवार कमरा देखने आ सकता हूँ।\nधन्यवाद,\nरेज़ा"),
];

const writeDescriptions: Question[] = [
  write(W_DESC, 1,
    "अपने कमरे का वर्णन कीजिए: कमरा कैसा है, उसमें क्या-क्या है, और आपको उसमें क्या सबसे अच्छा लगता है। (Gambarkan kamar Anda: seperti apa, isinya, dan bagian yang paling Anda sukai.)",
    25, 50, 10,
    ["Kalimat pembuka tentang kamar dengan kata sifat yang ikut gender (मेरा कमरा छोटा है).", "Minimal tiga benda dengan … में … है/हैं.", "Letak benda dengan postposisi majemuk (के पास, के ऊपर, के सामने).", "Yang paling disukai dengan सबसे अच्छा/अच्छी लगता/लगती है.", "Satu alasan dengan क्योंकि."],
    "मेरा कमरा छोटा है, पर बहुत साफ़ है। कमरे में एक पलंग, एक मेज़ और दो कुर्सियाँ हैं। मेज़ पर मेरा लैपटॉप और कुछ किताबें हैं। खिड़की के पास एक हरा पौधा है। मुझे यह खिड़की सबसे अच्छी लगती है, क्योंकि यहाँ से पहाड़ दिखते हैं।"),
  write(W_DESC, 1,
    "अपने सबसे अच्छे दोस्त या अपनी सबसे अच्छी सहेली का वर्णन कीजिए: नाम, वह कैसा/कैसी दिखता/दिखती है, क्या काम करता/करती है, और आप दोनों साथ में क्या करते हैं। (Gambarkan sahabat Anda: nama, penampilan, pekerjaan, dan kegiatan bersama.)",
    25, 50, 10,
    ["Nama dengan … का/की नाम … है.", "Penampilan dengan kata sifat yang ikut gender (वह लंबी है, उसके बाल …).", "Pekerjaan dan satu sifat (मेहनती, हँसमुख).", "Kegiatan bersama dengan kala kini kebiasaan (हम हर … साथ में … खेलते हैं).", "Ejaan Devanagari rapi."],
    "मेरी सबसे अच्छी सहेली का नाम इंदाह है। वह लंबी है और उसके बाल घुँघराले हैं। वह एक अस्पताल में नर्स है। वह बहुत मेहनती और हँसमुख है। हम हर शनिवार साथ में बैडमिंटन खेलते हैं और फिर बाहर खाना खाते हैं।"),
  write(W_DESC, 2,
    "अपनी पिछली छुट्टियों के बारे में लिखिए: आप कहाँ गए/गईं, किसके साथ, वहाँ आपने क्या-क्या किया, और आपको सबसे अच्छा क्या लगा। (Ceritakan liburan terakhir Anda: ke mana, dengan siapa, apa saja yang dilakukan, dan apa yang paling berkesan.)",
    40, 65, 12,
    ["Tempat dan waktu dengan kata kerja intransitif lampau (मैं … गया/गई).", "Minimal dua kegiatan dengan ने dan persesuaian objek (हमने सूर्यास्त देखा, मैंने तस्वीरें खींचीं).", "Dengan siapa (… के साथ).", "Kesan dengan सबसे अच्छा … लगा.", "Satu rencana atau keinginan (… जाना चाहता/चाहती हूँ)."],
    "पिछले दिसंबर में मैं अपने परिवार के साथ बाली गया। हम वहाँ पाँच दिन रुके। पहले दिन हमने समुद्र के किनारे सूर्यास्त देखा। अगले दिन मेरी बहन ने सर्फ़िंग सीखी, और मैंने बहुत-सी तस्वीरें खींचीं। हमने वहाँ के पुराने मंदिर भी देखे। मुझे सबसे अच्छा वहाँ का शांत माहौल लगा। मैं अगले साल फिर वहाँ जाना चाहता हूँ।"),
  write(W_DESC, 2,
    "अपने देश के किसी त्योहार का वर्णन कीजिए: वह कब मनाया जाता है, लोग उस दिन क्या करते हैं और क्या खाते हैं, और आप उस दिन क्या करते/करती हैं। (Gambarkan sebuah perayaan di negara Anda: kapan dirayakan, apa yang dilakukan dan dimakan orang, serta apa yang Anda lakukan.)",
    40, 65, 12,
    ["Nama dan waktu perayaan (… के बाद / … महीने में मनाया जाता है).", "Kegiatan orang dengan kala kini kebiasaan (लोग … पहनते हैं).", "Makanan khas dan penjelasan singkatnya.", "Kegiatan Anda sendiri (मैं हर साल …).", "Penghubung फिर, और, इसलिए."],
    "मेरे देश इंडोनेशिया में ईद को लेबारान कहते हैं। यह रमज़ान के महीने के बाद मनाई जाती है। इस दिन लोग नए कपड़े पहनते हैं और सुबह मस्जिद में नमाज़ पढ़ते हैं। फिर सब लोग अपने बड़ों से माफ़ी माँगते हैं। हम केतुपात नाम का चावल का पकवान खाते हैं। मैं हर साल अपने गाँव जाता हूँ, जहाँ पूरा परिवार साथ में खाना खाता है।"),
  write(W_DESC, 3,
    "अपने शहर की तुलना किसी दूसरे शहर से कीजिए जिसे आप जानते/जानती हैं: आकार, मौसम, यातायात और खाना। अंत में बताइए कि आपको कहाँ रहना ज़्यादा पसंद है और क्यों। (Bandingkan kota Anda dengan kota lain yang Anda kenal: ukuran, cuaca, lalu lintas, makanan, dan di mana Anda lebih suka tinggal.)",
    55, 95, 15,
    ["Perbandingan dengan से ज़्यादा / से बड़ा (X Y से बड़ा है).", "Minimal tiga aspek (आकार, मौसम, यातायात, खाना).", "Bentuk lampau untuk pengalaman di kota lain (मैं … में थी).", "Kata sifat ikut gender (ठंडा मौसम, स्वादिष्ट मिसल).", "Kesimpulan dengan फिर भी … क्योंकि.", "Paragraf runtut dengan पर, और, इसलिए."],
    "मैं सुराबाया में रहती हूँ, पर पिछले साल मैं छह महीने के लिए पुणे में थी। सुराबाया पुणे से बड़ा है और वहाँ ज़्यादा गर्मी पड़ती है। पुणे का मौसम सुराबाया से ज़्यादा ठंडा और सुहावना है। दोनों शहरों में ट्रैफ़िक बहुत है, पर पुणे में ज़्यादातर लोग स्कूटर चलाते हैं। पुणे की मिसल-पाव मुझे बहुत पसंद आई, पर मेरे लिए सुराबाया का खाना सबसे स्वादिष्ट है। फिर भी मुझे सुराबाया में रहना ज़्यादा पसंद है, क्योंकि वहाँ मेरा परिवार और मेरे पुराने दोस्त हैं।"),
  write(W_DESC, 3,
    "अगले साल के लिए अपनी योजनाओं के बारे में लिखिए: आप क्या करना चाहते/चाहती हैं, इसके लिए आपको क्या करना पड़ेगा, और आप कौन-सी नई चीज़ सीख सकते/सकती हैं। (Tulis rencana Anda untuk tahun depan: apa yang ingin dilakukan, apa yang harus disiapkan, dan hal baru apa yang bisa dipelajari.)",
    55, 95, 15,
    ["Keinginan dengan चाहना (… करना चाहता/चाहती हूँ).", "Keharusan dengan पड़ना (… करना पड़ेगा, … बचाने पड़ेंगे).", "Kebiasaan sekarang dengan kala kini (अब मैं हर रोज़ …).", "Syarat dengan अगर … तो dan kala mendatang.", "Kemungkinan dengan सकना (… सीख सकता/सकती हूँ).", "Penutup yang merangkum perasaan Anda."],
    "अगले साल मैं भारत में एक साल रहकर हिंदी पढ़ना चाहता हूँ। इसके लिए मुझे पहले छात्रवृत्ति के लिए आवेदन करना पड़ेगा और कुछ पैसे भी बचाने पड़ेंगे। इसलिए अब मैं हर रोज़ एक घंटा हिंदी पढ़ता हूँ और वीकेंड पर एक कैफ़े में काम करता हूँ। अगर मुझे छात्रवृत्ति मिल गई, तो मैं आगरा जाऊँगा। वहाँ मैं हिंदी के साथ-साथ तबला बजाना भी सीख सकता हूँ। मुझे लगता है कि यह साल मेरे लिए बहुत ख़ास होगा।"),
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

const PRON = "Pelafalan jelas: bedakan bunyi aspirasi (क/ख, त/थ, द/ध) dan bunyi retrofleks (ट/त, ड/द).";

const intros: Question[] = [
  speak(O_INTRO, 1, "अपना परिचय दीजिए: नाम, उम्र, आप कहाँ से हैं, और आप क्या करते/करती हैं। (Perkenalkan diri: nama, umur, asal, dan pekerjaan.)", 20, 40,
    ["Salam dan nama (नमस्ते, मेरा नाम … है).", "Umur dengan … साल का/की हूँ sesuai gender.", "Asal dan tempat tinggal (… से हूँ, … में रहता/रहती हूँ).", "Pekerjaan atau studi (मैं … हूँ / … में काम करता/करती हूँ).", PRON],
    "नमस्ते! मेरा नाम इंदाह है। मैं छब्बीस साल की हूँ। मैं इंडोनेशिया से हूँ, पर अभी दिल्ली में रहती हूँ। मैं एक ट्रैवल कंपनी में काम करती हूँ और शाम को हिंदी सीखती हूँ।"),
  speak(O_INTRO, 1, "आप कहाँ रहते/रहती हैं? अपने घर या फ़्लैट के बारे में बताइए: कितने कमरे हैं, आस-पास क्या है। (Ceritakan rumah atau flat Anda: jumlah kamar dan apa yang ada di sekitarnya.)", 20, 40,
    ["Jenis tempat tinggal dan lokasi (मैं … में एक फ़्लैट में रहता/रहती हूँ).", "Jumlah ruangan (… में … कमरे हैं).", "Dua tempat di sekitar dengan postposisi majemuk (… के पास, … के सामने).", "Kata sifat ikut gender (बड़ी रसोई, छोटा बगीचा).", PRON],
    "मैं बांडुंग में एक छोटे घर में रहता हूँ। मेरे घर में दो कमरे, एक रसोई और एक छोटा बगीचा है। घर के पास एक बाज़ार है और घर के सामने एक मस्जिद है। मुझे अपना घर बहुत पसंद है।"),
  speak(O_INTRO, 2, "छुट्टी के दिन आपकी दिनचर्या कैसी होती है? सुबह से रात तक बताइए, और यह भी कि वह आम दिनों से कैसे अलग है। (Ceritakan rutinitas hari libur Anda dari pagi sampai malam dan bedanya dengan hari biasa.)", 30, 60,
    ["Kala kini kebiasaan dengan gender konsisten (उठता/उठती हूँ).", "Urutan waktu (सुबह, दोपहर को, शाम को, रात को; फिर, उसके बाद).", "Perbandingan dengan hari biasa (आम दिनों में … , पर छुट्टी के दिन …).", "Minimal lima kegiatan.", PRON],
    "आम दिनों में मैं छह बजे उठती हूँ, पर छुट्टी के दिन मैं आठ बजे तक सोती हूँ। उठने के बाद मैं आराम से नाश्ता करती हूँ और अख़बार पढ़ती हूँ। दोपहर को मैं अपनी माँ को फ़ोन करती हूँ। शाम को मैं दोस्तों के साथ पार्क में घूमती हूँ या कोई फ़िल्म देखती हूँ। रात को मैं जल्दी सो जाती हूँ, क्योंकि अगले दिन दफ़्तर जाना होता है।"),
  speak(O_INTRO, 2, "अपने शौक़ के बारे में बताइए: आपका शौक़ क्या है, आप उसे कब से और कितनी बार करते/करती हैं, और आपको उसमें क्या अच्छा लगता है। (Ceritakan hobi Anda: apa, sejak kapan, seberapa sering, dan apa yang Anda sukai darinya.)", 30, 60,
    ["Nama hobi (मेरा शौक़ … है / मुझे … का शौक़ है).", "Sejak kapan dengan से + progresif (मैं पाँच साल से … रहा/रही हूँ).", "Frekuensi (हफ़्ते में दो बार, हर रविवार).", "Alasan dengan क्योंकि dan अच्छा लगता है.", PRON],
    "मेरा शौक़ खाना बनाना है। मैं पाँच साल से खाना बना रहा हूँ। मैं हफ़्ते में तीन-चार बार घर पर खाना बनाता हूँ, और हर रविवार कोई नया पकवान सीखता हूँ। मुझे यह शौक़ बहुत अच्छा लगता है, क्योंकि जब मेरे दोस्त मेरा खाना खाकर ख़ुश होते हैं, तो मुझे भी ख़ुशी होती है।"),
  speak(O_INTRO, 3, "अपनी हिंदी सीखने की कहानी बताइए: आप कब से और क्यों सीख रहे/रही हैं, आपको क्या मुश्किल लगता है, और आगे आप क्या करना चाहते/चाहती हैं। (Ceritakan pengalaman belajar Hindi: sejak kapan, mengapa, apa yang sulit, dan rencana ke depan.)", 45, 90,
    ["Sejak kapan dengan से + progresif (… से हिंदी सीख रहा/रही हूँ).", "Alasan dengan क्योंकि atau इसलिए.", "Kesulitan dengan मुश्किल लगता/लगती है (misalnya ने atau gender).", "Rencana dengan कल mendatang atau चाहना.", "Minimal satu kalimat dengan सकना atau पड़ना.", PRON],
    "मैं डेढ़ साल से हिंदी सीख रही हूँ। मैंने हिंदी सीखना इसलिए शुरू किया, क्योंकि मुझे हिंदी गाने और फ़िल्में बहुत पसंद हैं। अब मैं आसान बातचीत समझ सकती हूँ, पर मुझे ने वाले वाक्य अभी भी मुश्किल लगते हैं। शब्दों का लिंग याद रखना भी आसान नहीं है, इसलिए मुझे रोज़ अभ्यास करना पड़ता है। अगले साल मैं भारत जाकर हिंदी का एक कोर्स करना चाहती हूँ।"),
  speak(O_INTRO, 3, "अपने जीवन के किसी यादगार दिन के बारे में बताइए: वह दिन कब था, क्या हुआ, आपने क्या किया, और आपको कैसा लगा। (Ceritakan satu hari yang berkesan: kapan, apa yang terjadi, apa yang Anda lakukan, dan bagaimana perasaan Anda.)", 45, 90,
    ["Waktu kejadian (पिछले साल, … तारीख़ को).", "Bentuk lampau intransitif sesuai gender (मैं … गया/गई, पहुँचा/पहुँची).", "Bentuk lampau transitif dengan ने (मैंने … देखा, हमने … खाया).", "Perasaan dengan था/थी atau लगा (बहुत ख़ुशी हुई).", "Urutan cerita jelas (पहले, फिर, आख़िर में).", PRON],
    "मेरा सबसे यादगार दिन पिछले साल मेरे ग्रेजुएशन का दिन था। उस दिन मेरे माता-पिता गाँव से शहर आए। सुबह हम सब यूनिवर्सिटी पहुँचे। जब मैंने मंच पर अपनी डिग्री ली, तो मेरी माँ की आँखों में आँसू थे। उसके बाद हमने एक अच्छे रेस्तराँ में खाना खाया और बहुत-सी तस्वीरें खींचीं। उस दिन मुझे बहुत गर्व महसूस हुआ।"),
];

const roles: Question[] = [
  speak(O_ROLE, 1, "आप सब्ज़ी वाले के पास हैं। आलू और टमाटर का दाम पूछिए और दोनों एक-एक किलो लीजिए। (Anda di pedagang sayur: tanyakan harga kentang dan tomat, lalu beli masing-masing satu kilo.)", 15, 30,
    ["Sapaan (भैया / नमस्ते).", "Menanyakan harga (… कितने रुपये किलो है?).", "Meminta jumlah (एक किलो … दे दीजिए).", "Menanyakan total dan berterima kasih (कुल कितने हुए?)."],
    "नमस्ते भैया। आलू कितने रुपये किलो है? और टमाटर? ठीक है, एक किलो आलू और एक किलो टमाटर दे दीजिए। कुल कितने हुए? यह लीजिए, धन्यवाद।"),
  speak(O_ROLE, 1, "आपको दवा की दुकान ढूँढनी है। किसी राहगीर से विनम्रता से रास्ता पूछिए। (Anda mencari apotek: tanyakan jalannya kepada orang lewat dengan sopan.)", 15, 30,
    ["Membuka dengan sopan (माफ़ कीजिए / सुनिए).", "Bertanya tempat (यहाँ पास में दवा की दुकान कहाँ है?).", "Memastikan petunjuk (सीधे जाकर बाएँ? / … के पास?).", "Terima kasih."],
    "माफ़ कीजिए, क्या यहाँ पास में कोई दवा की दुकान है? अच्छा, सीधे जाकर दाईं ओर, बैंक के पास? क्या मैं पैदल जा सकता हूँ? बहुत-बहुत धन्यवाद।"),
  speak(O_ROLE, 2, "आप क्लिनिक में फ़ोन करते/करती हैं। डॉक्टर से मिलने का समय माँगिए, अपनी समस्या संक्षेप में बताइए, और पूछिए कि क्या लाना है। (Anda menelepon klinik: minta jadwal bertemu dokter, jelaskan keluhan singkat, dan tanyakan apa yang perlu dibawa.)", 30, 45,
    ["Pembuka telepon (नमस्ते, मैं … बोल रहा/रही हूँ).", "Permintaan dengan सकना (क्या मैं कल … डॉक्टर से मिल सकता/सकती हूँ?).", "Keluhan dengan से + progresif (दो दिन से बुख़ार है / सिर में दर्द हो रहा है).", "Pertanyaan apa yang dibawa (मुझे क्या साथ लाना चाहिए?).", "Mengulang jam yang disepakati dan berterima kasih."],
    "नमस्ते, मैं रिना बोल रही हूँ। क्या मैं कल सुबह डॉक्टर साहब से मिल सकती हूँ? मुझे दो दिन से बुख़ार है और गले में भी दर्द हो रहा है। अच्छा, ग्यारह बजे ठीक है। मुझे क्या साथ लाना चाहिए? ठीक है, मैं अपनी पुरानी रिपोर्ट ले आऊँगी। धन्यवाद।"),
  speak(O_ROLE, 2, "आप ऑटो-रिक्शा से रेलवे स्टेशन जाना चाहते/चाहती हैं। ड्राइवर से किराया पूछिए, कम करवाने की कोशिश कीजिए, और मीटर के बारे में पूछिए। (Anda ingin naik bajaj ke stasiun: tanyakan ongkos, tawar, dan tanyakan soal argo.)", 30, 45,
    ["Menyebut tujuan (भैया, रेलवे स्टेशन चलोगे?).", "Bertanya ongkos (कितना लोगे?).", "Menawar dengan alasan (यह बहुत ज़्यादा है, … रुपये ठीक है).", "Bertanya argo (क्या आप मीटर से चलेंगे?).", "Kesepakatan sopan (ठीक है, चलिए)."],
    "भैया, रेलवे स्टेशन चलोगे? कितना लोगे? दो सौ रुपये? यह तो बहुत ज़्यादा है, स्टेशन ज़्यादा दूर नहीं है। क्या आप मीटर से चल सकते हैं? नहीं? अच्छा, डेढ़ सौ रुपये ठीक रहेगा? ठीक है, चलिए।"),
  speak(O_ROLE, 3, "आपने कल एक दुकान से एक कमीज़ ख़रीदी थी, पर घर जाकर देखा कि उसकी सिलाई फटी हुई है। दुकान पर जाकर समस्या बताइए और कमीज़ बदलने या पैसे वापस करने की विनती कीजिए। (Kemeja yang Anda beli kemarin ternyata jahitannya robek: jelaskan masalahnya di toko dan minta tukar atau uang kembali.)", 45, 60,
    ["Menjelaskan pembelian dengan ने (मैंने कल यह कमीज़ ख़रीदी थी).", "Masalah dengan bentuk lampau (घर जाकर देखा कि …).", "Bukti pembelian (यह रही रसीद).", "Dua pilihan dengan या (बदल दीजिए या पैसे वापस कर दीजिए).", "Tetap sopan tetapi tegas (कृपया, मुझे … चाहिए)."],
    "नमस्ते। मैंने कल आपकी दुकान से यह कमीज़ ख़रीदी थी। घर जाकर मैंने देखा कि इसकी बाँह की सिलाई फटी हुई है। यह रही रसीद। क्या आप कृपया इसे इसी साइज़ की दूसरी कमीज़ से बदल सकते हैं? अगर यह साइज़ नहीं है, तो मुझे पैसे वापस चाहिए। धन्यवाद।"),
  speak(O_ROLE, 3, "आपकी ट्रेन छूट गई है। टिकट खिड़की पर जाकर बताइए क्या हुआ, अगली ट्रेन के बारे में पूछिए, और पूछिए कि क्या आप अपना टिकट बदल सकते/सकती हैं। (Kereta Anda tertinggal: jelaskan di loket, tanyakan kereta berikutnya, dan apakah tiket bisa ditukar.)", 45, 60,
    ["Menjelaskan kejadian (मेरी ट्रेन छूट गई, क्योंकि …).", "Bertanya kereta berikutnya (अगली ट्रेन कितने बजे है?).", "Bertanya penukaran dengan सकना (क्या मैं यह टिकट बदल सकता/सकती हूँ?).", "Bertanya biaya tambahan (क्या मुझे ज़्यादा पैसे देने पड़ेंगे?).", "Mengonfirmasi dan berterima kasih."],
    "नमस्ते। माफ़ कीजिए, मेरी आगरा वाली ट्रेन छूट गई, क्योंकि रास्ते में बहुत ट्रैफ़िक था। आगरा के लिए अगली ट्रेन कितने बजे है? क्या मैं अपना यह टिकट उस ट्रेन के लिए बदल सकता हूँ? क्या मुझे ज़्यादा पैसे देने पड़ेंगे? अच्छा, पचास रुपये। ठीक है, कृपया बदल दीजिए। धन्यवाद।"),
];

export const hindiA2Bank: Pick<Exam, "bank" | "taskGroups" | "taskAlias"> = {
  bank: [
    ...announcements,
    ...dialogues,
    ...messagesHeard,
    ...notices,
    ...letters,
    ...texts,
    ...neRachna,
    ...postpositions,
    ...tenses,
    ...auxiliaries,
    ...writeMessages,
    ...writeDescriptions,
    ...intros,
    ...roles,
  ],
  taskGroups: [
    { name: "सुनना", tasks: [L_ANN, L_DLG, L_MSG] },
    { name: "पढ़ना", tasks: [R_NOTICE, R_LETTER, R_TEXT] },
    { name: "संरचना", tasks: [S_NE, S_POST, S_TENSE, S_AUX] },
    { name: "लिखित अभिव्यक्ति", tasks: [W_MSG, W_DESC] },
    { name: "मौखिक अभिव्यक्ति", tasks: [O_INTRO, O_ROLE] },
  ],
  taskAlias: {
    // Nama tugas di bagian latihan utama hindiLevels.ts (A2).
    "सुनना: मौसम": L_ANN,
    "सुनना: दुकान में": L_DLG,
    "सुनना: डॉक्टर के पास": L_DLG,
    "सुनना: परिचय": L_MSG,
    "पढ़ना: सूचना": R_NOTICE,
    "पढ़ना: विज्ञापन": R_NOTICE,
    "पढ़ना: संदेश": R_LETTER,
    "पढ़ना: डायरी": R_TEXT,
    "संरचना: लिंग": S_POST,
    "संरचना: परसर्ग": S_POST,
    "संरचना: रिक्त स्थान": S_POST,
    "संरचना: भविष्यत् काल": S_TENSE,
    "संरचना: आदरसूचक आप": S_AUX,
    "मौखिक अभिव्यक्ति: परिचय": O_INTRO,
  },
};
