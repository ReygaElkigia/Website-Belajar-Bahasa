/** Teks bacaan A1–B2 bahasa Hindi, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsBasic.ts. */
const texts: Record<string, string> = {
  budi: `
नमस्ते! मेरा नाम बुदी है। | namaste! merā nām Budī hai.
मैं इंडोनेशिया से हूँ। | maiṃ Iṇḍoneshiyā se hūṃ.
मैं सुराबाया में रहता हूँ। | maiṃ Surābāyā meṃ rahtā hūṃ.
मैं एक शिक्षक हूँ। | maiṃ ek shikṣak hūṃ.
अब मैं हिंदी सीख रहा हूँ। | ab maiṃ hindī sīkh rahā hūṃ.
आपसे मिलकर ख़ुशी हुई! | āpse milkar khushī huī!`,
  lina: `
आज लीना का जन्मदिन है। | āj Līnā kā janmdin hai.
वह सात साल की है। | vah sāt sāl kī hai.
उसका बड़ा भाई दस साल का है। | uskā baṛā bhāī das sāl kā hai.
घर में आठ दोस्त हैं। | ghar meṃ āṭh dost haiṃ.
वे एक बड़ा केक खा रहे हैं। | ve ek baṛā kek khā rahe haiṃ.
लीना को तीन तोहफ़े मिले हैं। | Līnā ko tīn tohfe mile haiṃ.`,
  ani: `
यह मेरा परिवार है। | yah merā parivār hai.
मेरे पिताजी डॉक्टर हैं, और मेरी माँ शिक्षिका हैं। | mere pitājī ḍôkṭar haiṃ, aur merī māṃ shikṣikā haiṃ.
मेरा एक बड़ा भाई है और एक छोटी बहन है। | merā ek baṛā bhāī hai aur ek chhoṭī bahan hai.
मेरा भाई लंबा है, और मेरी बहन अभी छोटी है। | merā bhāī lambā hai, aur merī bahan abhī chhoṭī hai.
हमारे पास एक बिल्ली है। | hamāre pās ek billī hai.
हमारी बिल्ली का नाम मोची है। | hamārī billī kā nām Mochī hai.
मैं अपने परिवार से प्यार करती हूँ। | maiṃ apne parivār se pyār kartī hūṃ.`,
  kafe: `
नमस्ते! आप क्या लेना चाहेंगी? | namaste! āp kyā lenā chāheṃgī?
मुझे एक दूध वाली कॉफ़ी दीजिए। | mujhe ek dūdh vālī kôfī dījie.
गरम या ठंडी? | garam yā ṭhaṇḍī?
ठंडी दीजिए। क्या यहाँ ब्रेड मिलती है? | ṭhaṇḍī dījie. kyā yahāṃ breḍ miltī hai?
जी हाँ, चॉकलेट ब्रेड भी है और चीज़ ब्रेड भी। | jī hāṃ, chôkleṭ breḍ bhī hai aur chīz breḍ bhī.
तो मैं चीज़ ब्रेड लूँगी। | to maiṃ chīz breḍ lūṃgī.
ठीक है। कृपया थोड़ा इंतज़ार कीजिए। | ṭhīk hai. kṛpayā thoṛā intazār kījie.
शुक्रिया! | shukriyā!`,
  jalan: `
माफ़ कीजिए, स्टेशन कहाँ है? | māf kījie, sṭeshan kahāṃ hai?
स्टेशन? सीधे ट्रैफ़िक लाइट तक चलिए। | sṭeshan? sīdhe ṭraifik lāiṭ tak chalie.
फिर दाईं ओर मुड़िए। | phir dāīṃ or muṛie.
क्या यह यहाँ से दूर है? | kyā yah yahāṃ se dūr hai?
नहीं, पैदल लगभग दस मिनट का रास्ता है। | nahīṃ, paidal lagbhag das minaṭ kā rāstā hai.
स्टेशन एक बड़े बैंक के बगल में है। | sṭeshan ek baṛe baiṃk ke bagal meṃ hai.
बहुत-बहुत धन्यवाद! | bahut-bahut dhanyavād!
कोई बात नहीं। ध्यान से जाइए! | koī bāt nahīṃ. dhyān se jāie!`,
  pasar: `
हर शनिवार सुबह वाती जी बाज़ार जाती हैं। | har shanivār subah Vātī jī bāzār jātī haiṃ.
वे सब्ज़ियाँ, फल और मछली ख़रीदती हैं। | ve sabziyāṃ, phal aur machhlī kharīdtī haiṃ.
उनके हिसाब से बाज़ार में टमाटर सुपरमार्केट से सस्ते होते हैं। | unke hisāb se bāzār meṃ ṭamāṭar supermārkeṭ se saste hote haiṃ.
वाती जी हमेशा पहले दाम पूछती हैं। | Vātī jī hameshā pahle dām pūchhtī haiṃ.
अगर दाम बहुत ज़्यादा हो, तो वे विनम्रता से मोल-भाव करती हैं। | agar dām bahut zyādā ho, to ve vinamratā se mol-bhāv kartī haiṃ.
फल वाला उनका पुराना दोस्त है, इसलिए उन्हें अक्सर एक सेब मुफ़्त मिलता है। | phal vālā unkā purānā dost hai, islie unheṃ aksar ek seb muft miltā hai.
वाती जी अपना थैला साथ लाती हैं, क्योंकि वे प्लास्टिक की थैलियाँ इस्तेमाल नहीं करना चाहतीं। | Vātī jī apnā thailā sāth lātī haiṃ, kyoṃki ve plāsṭik kī thailiyāṃ istemāl nahīṃ karnā chāhtīṃ.`,
  festival: `
सिंता, इस वीकेंड तुम्हारा कोई प्लान है? | Sintā, is vīkeṇḍ tumhārā koī plān hai?
अभी नहीं। क्यों? | abhī nahīṃ. kyoṃ?
जयपुर में एक म्यूज़िक फ़ेस्टिवल है। क्यों न हम साथ चलें? | Jaypur meṃ ek myūzik fesṭival hai. kyoṃ na ham sāth chaleṃ?
सुनने में मज़ेदार लगता है! पर टिकट महँगे होंगे, है ना? | sunne meṃ mazedār lagtā hai! par ṭikaṭ mahaṃge hoṃge, hai na?
अगर हम शुक्रवार से पहले टिकट ख़रीद लें, तो तीस प्रतिशत की छूट मिलेगी। | agar ham shukravār se pahle ṭikaṭ kharīd leṃ, to tīs pratishat kī chhūṭ milegī.
ठीक है। हम ट्रेन से चलें या बस से? | ṭhīk hai. ham ṭren se chaleṃ yā bas se?
ट्रेन से जाना बेहतर है, क्योंकि वह तेज़ है और जाम में नहीं फँसती। | ṭren se jānā behtar hai, kyoṃki vah tez hai aur jām meṃ nahīṃ phaṃstī.
मैं सहमत हूँ। मैं आज रात रहने की जगह बुक कर दूँगी। | maiṃ sahmat hūṃ. maiṃ āj rāt rahne kī jagah buk kar dūṃgī.
बढ़िया! तो टिकट मैं ख़रीदूँगा। | baṛhiyā! to ṭikaṭ maiṃ kharīdūṃgā.`,
  surat: `
हैलो टिका, कैसी हो? | hailo Ṭikā, kaisī ho?
मुझे जयपुर में रहते हुए तीन महीने हो गए हैं, और मैं तुम्हें कुछ बताना चाहती हूँ। | mujhe Jaypur meṃ rahte hue tīn mahīne ho gae haiṃ, aur maiṃ tumheṃ kuchh batānā chāhtī hūṃ.
शुरू में मुझे अकेलापन महसूस होता था, क्योंकि मेरा कोई दोस्त नहीं था। | shurū meṃ mujhe akelāpan mahsūs hotā thā, kyoṃki merā koī dost nahīṃ thā.
भाषा भी मेरी सोच से ज़्यादा मुश्किल निकली। | bhāṣā bhī merī soch se zyādā mushkil niklī.
लेकिन अब मैं एक फ़ोटोग्राफ़ी क्लब में शामिल हो गई हूँ, और उसके सदस्य बहुत मिलनसार हैं। | lekin ab maiṃ ek foṭogrāfī klab meṃ shāmil ho gaī hūṃ, aur uske sadasya bahut milansār haiṃ.
मेरे हिसाब से, भाषा सीखने का सबसे अच्छा तरीक़ा स्थानीय लोगों से बात करना है। | mere hisāb se, bhāṣā sīkhne kā sabse achchhā tarīqā sthānīya logoṃ se bāt karnā hai.
कभी-कभी मुझे अब भी इंडोनेशियाई खाने की याद आती है, ख़ासकर माँ के हाथ के खाने की। | kabhī-kabhī mujhe ab bhī Iṇḍoneshiyāī khāne kī yād ātī hai, khāskar māṃ ke hāth ke khāne kī.
अगर अगले महीने तुम्हारे पास समय हो, तो यहाँ ज़रूर आना! | agar agle mahīne tumhāre pās samay ho, to yahāṃ zarūr ānā!
मैं तुम्हें अपनी पसंदीदा जगहों पर घुमाने ले चलूँगी। | maiṃ tumheṃ apnī pasandīdā jagahoṃ par ghumāne le chalūṃgī.
ढेर सारा प्यार, माया। | ḍher sārā pyār, Māyā.`,
  nenek: `
जब मैं छोटी थी, हमारे गाँव में बिजली नहीं थी। | jab maiṃ chhoṭī thī, hamāre gāṃv meṃ bijlī nahīṃ thī.
हर रात हम लालटेन की रोशनी में पढ़ते थे। | har rāt ham lālṭen kī roshnī meṃ paṛhte the.
मैं रोज़ एक घंटा पैदल चलकर स्कूल जाती थी। | maiṃ roz ek ghaṇṭā paidal chalkar skūl jātī thī.
हमारे पास टीवी नहीं था, इसलिए हम अक्सर दादाजी की कहानियाँ सुनते थे। | hamāre pās ṭīvī nahīṃ thā, islie ham aksar dādājī kī kahāniyāṃ sunte the.
अब सब कुछ बदल गया है। | ab sab kuchh badal gayā hai.
मेरे पोते-पोतियाँ मोटरसाइकिल से स्कूल जाते हैं और लैपटॉप पर पढ़ते हैं। | mere pote-potiyāṃ moṭarsāikil se skūl jāte haiṃ aur laipṭôp par paṛhte haiṃ.
ज़िंदगी अब सचमुच ज़्यादा आसान है, लेकिन लोग पहले से कम मिलते-जुलते हैं। | zindagī ab sachmuch zyādā āsān hai, lekin log pahle se kam milte-julte haiṃ.
कभी-कभी मुझे उन शांत रातों की याद आती है। | kabhī-kabhī mujhe un shānt rātoṃ kī yād ātī hai.
इसीलिए हर रविवार मैं पूरे परिवार को साथ खाना खाने के लिए बुलाती हूँ। | isīlie har ravivār maiṃ pūre parivār ko sāth khānā khāne ke lie bulātī hūṃ.`,
  medsos: `
क्या सोलह साल से कम उम्र के किशोरों के सोशल मीडिया इस्तेमाल करने पर पाबंदी लगनी चाहिए? | kyā solah sāl se kam umr ke kishoroṃ ke soshal mīḍiyā istemāl karne par pābandī lagnī chāhie?
मेरे विचार से, हाँ। मेरे कई छात्र देर रात तक फ़ोन चलाने की वजह से पूरी नींद नहीं ले पाते। | mere vichār se, hāṃ. mere kaī chhātra der rāt tak fon chalāne kī vajah se pūrī nīṃd nahīṃ le pāte.
मैं आपकी चिंता समझता हूँ, लेकिन पाबंदी इसका हल नहीं है। | maiṃ āpkī chintā samajhtā hūṃ, lekin pābandī iskā hal nahīṃ hai.
हम सोशल मीडिया का इस्तेमाल पढ़ाई और दोस्तों से बातचीत के लिए भी करते हैं। | ham soshal mīḍiyā kā istemāl paṛhāī aur dostoṃ se bātchīt ke lie bhī karte haiṃ.
तो फिर, आपका क्या सुझाव है? | to phir, āpkā kyā sujhāv hai?
स्कूलों को सोशल मीडिया का समझदारी से इस्तेमाल करना सिखाना चाहिए। | skūloṃ ko soshal mīḍiyā kā samajhdārī se istemāl karnā sikhānā chāhie.
यह अच्छा विचार है, बशर्ते माता-पिता भी निगरानी रखें। | yah achchhā vichār hai, basharte mātā-pitā bhī nigrānī rakheṃ.
तो क्या आप दोनों इस बात पर सहमत हैं कि पाबंदी से ज़्यादा ज़रूरी शिक्षा है? | to kyā āp donoṃ is bāt par sahmat haiṃ ki pābandī se zyādā zarūrī shikṣā hai?
जी हाँ, हालाँकि स्पष्ट नियम फिर भी ज़रूरी हैं। | jī hāṃ, hālāṃki spaṣṭ niyam phir bhī zarūrī haiṃ.`,
  iklim: `
इस साल की गर्मी को पिछले पचास वर्षों में जयपुर की सबसे गर्म गर्मी के रूप में दर्ज किया गया है। | is sāl kī garmī ko pichhle pachās varṣoṃ meṃ Jaypur kī sabse garm garmī ke rūp meṃ darj kiyā gayā hai.
विशेषज्ञों के अनुसार, इसकी एक वजह शहर के केंद्र में हरियाली का कम होना है। | visheṣajñoṃ ke anusār, iskī ek vajah shahar ke kendra meṃ hariyālī kā kam honā hai.
कंक्रीट और डामर दिन में गर्मी सोख लेते हैं और रात में उसे छोड़ देते हैं। | kaṅkrīṭ aur ḍāmar din meṃ garmī sokh lete haiṃ aur rāt meṃ use chhoṛ dete haiṃ.
नतीजतन, शहर के केंद्र का तापमान बाहरी इलाक़ों की तुलना में कई डिग्री ज़्यादा हो सकता है। | natījatan, shahar ke kendra kā tāpmān bāharī ilāqoṃ kī tulnā meṃ kaī ḍigrī zyādā ho saktā hai.
इस समस्या से निपटने के लिए नगर प्रशासन ने तीन साल में दस हज़ार पेड़ लगाने की योजना बनाई है। | is samasyā se nipaṭne ke lie nagar prashāsan ne tīn sāl meṃ das hazār peṛ lagāne kī yojnā banāī hai.
इसके अलावा, नई इमारतों की छतों को पौधों से ढकना या सफ़ेद रंग से रंगना अनिवार्य किया गया है। | iske alāvā, naī imāratoṃ kī chhatoṃ ko paudhoṃ se ḍhaknā yā safed raṅg se raṅgnā anivārya kiyā gayā hai.
कुछ निवासियों ने इस योजना का स्वागत किया है, लेकिन कुछ लोग इसके नतीजों पर संदेह भी जता रहे हैं। | kuchh nivāsiyoṃ ne is yojnā kā svāgat kiyā hai, lekin kuchh log iske natījoṃ par sandeh bhī jatā rahe haiṃ.
एक दुकानदार ने कहा कि नए पेड़ों को बड़ा होने में कई साल लगते हैं। | ek dukāndār ne kahā ki nae peṛoṃ ko baṛā hone meṃ kaī sāl lagte haiṃ.
शोधकर्ता इस बात पर सहमत हैं कि अगर लगातार उठाए जाएँ, तो छोटे क़दम भी मदद कर सकते हैं। | shodhkartā is bāt par sahmat haiṃ ki agar lagātār uṭhāe jāeṃ, to chhoṭe qadam bhī madad kar sakte haiṃ.
यह योजना सफल होगी या नहीं, यह आने वाले कुछ वर्षों में ही पता चलेगा। | yah yojnā saphal hogī yā nahīṃ, yah āne vāle kuchh varṣoṃ meṃ hī patā chalegā.`,
  kerja: `
पिछले साल जयपुर की एक सॉफ़्टवेयर कंपनी ने हफ़्ते में चार दिन काम की व्यवस्था आज़माई। | pichhle sāl Jaypur kī ek sôfṭveyar kampanī ne hafte meṃ chār din kām kī vyavasthā āzmāī.
कर्मचारियों ने सोमवार से गुरुवार तक रोज़ आठ घंटे काम किया, और उनकी तनख़्वाह में कोई कटौती नहीं हुई। | karmachāriyoṃ ne somvār se guruvār tak roz āṭh ghaṇṭe kām kiyā, aur unkī tankhvāh meṃ koī kaṭautī nahīṃ huī.
छह महीने बाद नतीजों ने बहुत से लोगों को हैरान कर दिया। | chhah mahīne bād natījoṃ ne bahut se logoṃ ko hairān kar diyā.
उत्पादकता घटी नहीं, बल्कि थोड़ी बढ़ गई। | utpādaktā ghaṭī nahīṃ, balki thoṛī baṛh gaī.
बीमारी की छुट्टी लेने वाले कर्मचारियों की संख्या भी लगभग एक चौथाई कम हो गई। | bīmārī kī chhuṭṭī lene vāle karmachāriyoṃ kī saṅkhyā bhī lagbhag ek chauthāī kam ho gaī.
इसके बावजूद, सभी कर्मचारियों को इससे फ़ायदा महसूस नहीं हुआ। | iske bāvjūd, sabhī karmachāriyoṃ ko isse fāydā mahsūs nahīṃ huā.
कुछ टीमों को वही काम कम समय में पूरा करना पड़ा, जिससे वे ज़्यादा दबाव महसूस करने लगीं। | kuchh ṭīmoṃ ko vahī kām kam samay meṃ pūrā karnā paṛā, jisse ve zyādā dabāv mahsūs karne lagīṃ.
इसके बाद प्रबंधन ने तय किया कि हर टीम अपना शेड्यूल ख़ुद तय कर सकती है। | iske bād prabandhan ne tay kiyā ki har ṭīm apnā sheḍyūl khud tay kar saktī hai.
अब उस शहर की दूसरी कंपनियाँ भी ऐसी ही व्यवस्था पर विचार कर रही हैं। | ab us shahar kī dūsrī kampaniyāṃ bhī aisī hī vyavasthā par vichār kar rahī haiṃ.
लेकिन विशेषज्ञ चेतावनी देते हैं कि यह व्यवस्था हर तरह के काम के लिए उपयुक्त नहीं है। | lekin visheṣajña chetāvanī dete haiṃ ki yah vyavasthā har tarah ke kām ke lie upyukt nahīṃ hai.`,
};

export default texts;
