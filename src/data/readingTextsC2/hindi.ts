/** Teks bacaan C2, satu kalimat per baris: `teks | romanisasi`. Urutan sama dengan readingsC2.ts. */
const texts: Record<string, string> = {
  jam: `
मेरे दादाजी की छोड़ी हुई दीवार घड़ी की टिक-टिक उसी रात थम गई, जिस रात वे चल बसे। | mere dādājī kī chhoṛī huī dīvār ghaṛī kī ṭik-ṭik usī rāt tham gaī, jis rāt ve chal base.
घर में किसी की हिम्मत नहीं हुई कि उसमें फिर से चाबी भरे, मानो समय को भी कुछ देर सुस्ताने का हक़ हो। | ghar meṃ kisī kī himmat nahīṃ huī ki usmeṃ phir se chābī bhare, māno samay ko bhī kuchh der sustāne kā haq ho.
दादाजी बातों के धनी नहीं थे; अपना स्नेह वे उन छोटी-छोटी चीज़ों को सौंप देते थे, जिन्हें वे बिना किसी के कहे ठीक कर देते थे। | dādājī bātoṃ ke dhanī nahīṃ the; apnā sneh ve un chhoṭī-chhoṭī chīzoṃ ko sauṃp dete the, jinheṃ ve binā kisī ke kahe ṭhīk kar dete the.
उतरी चेन वाली साइकिल, डगमगाते पायों वाली कुर्सी, टूटी तीलियों वाला छाता: उनके हाथों में आकर सब फिर से साबुत हो जाते थे। | utrī chen vālī sāikil, ḍagmagāte pāyoṃ vālī kursī, ṭūṭī tīliyoṃ vālā chhātā: unke hāthoṃ meṃ ākar sab phir se sābut ho jāte the.
उनके जाने के बाद ही मुझे समझ आया कि चीज़ें ठीक करना ही उनका वह सब कहने का ढंग था, जो वे ज़बान से कभी कह नहीं पाए। | unke jāne ke bād hī mujhe samajh āyā ki chīzeṃ ṭhīk karnā hī unkā vah sab kahne kā ḍhaṅg thā, jo ve zabān se kabhī kah nahīṃ pāe.
बरसों बाद, मैंने वह घड़ी जयपुर के बाहरी छोर पर बैठने वाले एक बूढ़े घड़ीसाज़ को दिखाई। | barsoṃ bād, maiṃne vah ghaṛī Jaypur ke bāharī chhor par baiṭhne vāle ek būṛhe ghaṛīsāz ko dikhāī.
उन्होंने ढक्कन खोला और मुस्कुराकर कहा कि मशीन में कोई ख़राबी नहीं है, बस उसमें चाबी भरने की ज़रूरत है। | unhoṃne ḍhakkan kholā aur muskurākar kahā ki mashīn meṃ koī kharābī nahīṃ hai, bas usmeṃ chābī bharne kī zarūrat hai.
घर लौटते समय मन में एक ऐसा भाव था जिसे कोई नाम देना कठिन था: आधी शर्म, आधी राहत। | ghar lauṭte samay man meṃ ek aisā bhāv thā jise koī nām denā kaṭhin thā: ādhī sharm, ādhī rāhat.
उस रात, दस साल में पहली बार, उसकी टिक-टिक फिर से पूरी बैठक में गूँज उठी। | us rāt, das sāl meṃ pahlī bār, uskī ṭik-ṭik phir se pūrī baiṭhak meṃ gūṃj uṭhī.
तब समझ आया कि कुछ दुख ऐसे होते हैं जो भरने की राह नहीं देखते, बस फिर से चल पड़ने की इजाज़त की राह देखते हैं। | tab samajh āyā ki kuchh dukh aise hote haiṃ jo bharne kī rāh nahīṃ dekhte, bas phir se chal paṛne kī ijāzat kī rāh dekhte haiṃ.`,
  algoritma: `
हर सुबह करोड़ों लोग अपना फ़ोन खोलते हैं और उनके सामने ख़बरें, गाने और सामान परोस दिए जाते हैं, जिन्हें कथित तौर पर ख़ास उन्हीं के लिए चुना गया है। | har subah karoṛoṃ log apnā fon kholte haiṃ aur unke sāmne khabreṃ, gāne aur sāmān paros die jāte haiṃ, jinheṃ kathit taur par khās unhīṃ ke lie chunā gayā hai.
यह सुविधा इतनी सहज है कि हम शायद ही कभी पूछते हैं कि असल में चुन कौन रहा है। | yah suvidhā itnī sahaj hai ki ham shāyad hī kabhī pūchhte haiṃ ki asal meṃ chun kaun rahā hai.
सिफ़ारिश करने वाला एल्गोरिदम ज़ोर-ज़बरदस्ती नहीं करता; वह बस सामने रखता है, दोहराता है, और धैर्य से प्रतीक्षा करता है। | sifārish karne vālā elgoridam zor-zabardastī nahīṃ kartā; vah bas sāmne rakhtā hai, dohrātā hai, aur dhairya se pratīkṣā kartā hai.
और ठीक इसीलिए कि वह ज़बरदस्ती नहीं करता, उसके असर को पहचानना कठिन है, उसका विरोध करना तो और भी कठिन। | aur ṭhīk isīlie ki vah zabardastī nahīṃ kartā, uske asar ko pahchānnā kaṭhin hai, uskā virodh karnā to aur bhī kaṭhin.
इसके समर्थकों का तर्क है कि एल्गोरिदम केवल उन रुचियों को प्रतिबिंबित करता है जो हमारे भीतर पहले से मौजूद हैं। | iske samarthakoṃ kā tark hai ki elgoridam keval un ruchiyoṃ ko pratibimbit kartā hai jo hamāre bhītar pahle se maujūd haiṃ.
इस तर्क में कुछ सच्चाई ज़रूर है, पर यह एक बात को अनदेखा कर देता है: रुचि कोई जड़ वस्तु नहीं, बल्कि ऐसी चीज़ है जो लगातार गढ़ी जाती है। | is tark meṃ kuchh sachchāī zarūr hai, par yah ek bāt ko andekhā kar detā hai: ruchi koī jaṛ vastu nahīṃ, balki aisī chīz hai jo lagātār gaṛhī jātī hai.
जो हमें बार-बार दिखाया जाता है, वही धीरे-धीरे वह बन जाता है जिसे हम अपनी चाहत समझ बैठते हैं। | jo hameṃ bār-bār dikhāyā jātā hai, vahī dhīre-dhīre vah ban jātā hai jise ham apnī chāhat samajh baiṭhte haiṃ.
इसका अर्थ यह नहीं कि स्वतंत्र इच्छा लुप्त हो चुकी है, पर शायद उसका दायरा हमारी सोच से कहीं ज़्यादा सँकरा है। | iskā arth yah nahīṃ ki svatantra ichchhā lupt ho chukī hai, par shāyad uskā dāyrā hamārī soch se kahīṃ zyādā saṃkrā hai.
समाधान तकनीक को ठुकराना नहीं, बल्कि यह माँग करना है कि उसके काम करने के तरीक़े में पारदर्शिता हो। | samādhān taknīk ko ṭhukrānā nahīṃ, balki yah māṃg karnā hai ki uske kām karne ke tarīqe meṃ pārdarshitā ho.
क्योंकि चुनने की आज़ादी का शायद ही कोई अर्थ रह जाता है, अगर हमें यही न पता हो कि विकल्पों की सूची बनाता कौन है। | kyoṃki chunne kī āzādī kā shāyad hī koī arth rah jātā hai, agar hameṃ yahī na patā ho ki vikalpoṃ kī sūchī banātā kaun hai.`,
  pidato: `
माननीय मंत्रिगण, आदरणीय राजदूतगण, और यहाँ उपस्थित सभी देवियो और सज्जनो। | mānnīya mantrigaṇ, ādarṇīya rājdūtgaṇ, aur yahāṃ upasthit sabhī deviyo aur sajjano.
इस अंतरराष्ट्रीय खाद्य सुरक्षा सम्मेलन का उद्घाटन करना मेरे लिए अत्यंत सम्मान की बात है। | is antarrāṣṭrīya khādya surakṣā sammelan kā udghāṭan karnā mere lie atyant sammān kī bāt hai.
सबसे पहले, मुझे अनुमति दें कि मैं आयोजन समिति का आभार व्यक्त करूँ, जिसने महीनों तक अथक परिश्रम किया है। | sabse pahle, mujhe anumati deṃ ki maiṃ āyojan samiti kā ābhār vyakt karūṃ, jisne mahīnoṃ tak athak parishram kiyā hai.
आदरणीय अतिथिगण, हम जिन चुनौतियों का सामना कर रहे हैं, वे देशों की सीमाएँ नहीं पहचानतीं। | ādarṇīya atithigaṇ, ham jin chunautiyoṃ kā sāmnā kar rahe haiṃ, ve deshoṃ kī sīmāeṃ nahīṃ pahchāntīṃ.
दुनिया के एक हिस्से में फ़सल ख़राब होने से कुछ ही हफ़्तों में दूसरे हिस्से में रोटी के दाम चढ़ सकते हैं। | duniyā ke ek hisse meṃ fasal kharāb hone se kuchh hī haftoṃ meṃ dūsre hisse meṃ roṭī ke dām chaṛh sakte haiṃ.
अतः कोई भी देश इस समस्या का समाधान अकेले नहीं कर सकता। | ataḥ koī bhī desh is samasyā kā samādhān akele nahīṃ kar saktā.
हम यहाँ एक-दूसरे पर दोष मढ़ने नहीं, बल्कि साझा आधार खोजने आए हैं। | ham yahāṃ ek-dūsre par doṣ maṛhne nahīṃ, balki sājhā ādhār khojne āe haiṃ.
मेरी आशा है कि यह सम्मेलन केवल सुंदर भाषणों का संग्रह बनकर न रह जाए, बल्कि ठोस और मापने योग्य प्रतिबद्धताओं को जन्म दे। | merī āshā hai ki yah sammelan keval sundar bhāṣaṇoṃ kā saṅgrah bankar na rah jāe, balki ṭhos aur māpne yogya pratibaddhatāoṃ ko janm de.
इतिहास यह याद नहीं रखेगा कि हमने इस सभागार में क्या कहा, बल्कि यह कि यहाँ से निकलने के बाद हमने क्या किया। | itihās yah yād nahīṃ rakhegā ki hamne is sabhāgār meṃ kyā kahā, balki yah ki yahāṃ se nikalne ke bād hamne kyā kiyā.
इन्हीं शब्दों के साथ, इस सम्मेलन के विधिवत उद्घाटन की घोषणा की जाती है। | inhīṃ shabdoṃ ke sāth, is sammelan ke vidhivat udghāṭan kī ghoṣṇā kī jātī hai.`,
  seminar: `
नगर निगम पुराने बाज़ार भवन को गिराकर उसकी जगह एक आधुनिक शॉपिंग मॉल बनाने की योजना बना रहा है। महोदया, महोदय, इस पर आपकी क्या राय है? | nagar nigam purāne bāzār bhavan ko girākar uskī jagah ek ādhunik shôpiṅg môl banāne kī yojnā banā rahā hai. mahodayā, mahoday, is par āpkī kyā rāy hai?
सच कहूँ तो, वह इमारत अब सुरक्षित नहीं रही; छत टपकती है और ढाँचे में कई जगह दरारें पड़ चुकी हैं। | sach kahūṃ to, vah imārat ab surakṣit nahīṃ rahī; chhat ṭapaktī hai aur ḍhāṃche meṃ kaī jagah darāreṃ paṛ chukī haiṃ.
मैं इससे इनकार नहीं करता, लेकिन जर्जर इमारत किसी शहर की स्मृति मिटा देने का कारण नहीं हो सकती। | maiṃ isse inkār nahīṃ kartā, lekin jarjar imārat kisī shahar kī smṛti miṭā dene kā kāraṇ nahīṃ ho saktī.
पूरे सम्मान के साथ कहूँ तो, स्मृति ढहती हुई छत को थाम नहीं सकती। | pūre sammān ke sāth kahūṃ to, smṛti ḍhahtī huī chhat ko thām nahīṃ saktī.
बिल्कुल नहीं। इसीलिए तो मैं जीर्णोद्धार का प्रस्ताव रख रहा हूँ, उसे यूँ ही छोड़ देने का नहीं। | bilkul nahīṃ. isīlie to maiṃ jīrṇoddhār kā prastāv rakh rahā hūṃ, use yūṃ hī chhoṛ dene kā nahīṃ.
पर क्या जीर्णोद्धार नया भवन बनाने से कहीं ज़्यादा महँगा नहीं पड़ता? | par kyā jīrṇoddhār nayā bhavan banāne se kahīṃ zyādā mahaṃgā nahīṃ paṛtā?
आम तौर पर हाँ, हालाँकि लंबी अवधि में उसकी लागत अक्सर उतनी नहीं होती जितनी सोची जाती है। | ām taur par hāṃ, hālāṃki lambī avadhi meṃ uskī lāgat aksar utnī nahīṃ hotī jitnī sochī jātī hai.
और फिर, ऐसे शॉपिंग मॉल तो हर जगह हैं, जबकि वह बाज़ार पूरे शहर में एक ही है। | aur phir, aise shôpiṅg môl to har jagah haiṃ, jabki vah bāzār pūre shahar meṃ ek hī hai.
ठीक है, मैं मानती हूँ कि जीर्णोद्धार पर विचार होना चाहिए, बशर्ते वह इमारत बाज़ार के रूप में ज़िंदा रहे और महज़ एक संग्रहालय बनकर न रह जाए। | ṭhīk hai, maiṃ māntī hūṃ ki jīrṇoddhār par vichār honā chāhie, basharte vah imārat bāzār ke rūp meṃ zindā rahe aur mahaz ek saṅgrahālay bankar na rah jāe.
तो लगता है हम सब इस बात पर सहमत हैं कि दाँव पर सिर्फ़ एक इमारत नहीं, बल्कि इस शहर की आत्मा भी है। | to lagtā hai ham sab is bāt par sahmat haiṃ ki dāṃv par sirf ek imārat nahīṃ, balki is shahar kī ātmā bhī hai.`,
};

export default texts;
