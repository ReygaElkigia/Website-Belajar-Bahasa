import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Hindi. */
const data: DrillFile = {
  topics: [
    {
      unit: "kenalan",
      title: "Kata ganti आप, तुम, तू",
      body: "Bahasa Hindi punya tiga kata untuk 'kamu': आप (hormat), तुम (akrab), dan तू (sangat akrab atau kasar). Masing-masing punya kata kerja bantu sendiri: आप हैं, तुम हो, तू है. Jebakannya, आप selalu memakai bentuk jamak हैं walaupun lawan bicaranya hanya satu orang. Kepada orang asing dan orang yang lebih tua, pakailah आप.",
      examples: `
आप कैसे हैं? | āp kaise haiṃ? | Apa kabar? (hormat, kepada pria)
तुम कहाँ से हो? | tum kahāṃ se ho? | Kamu dari mana? (akrab)
क्या आप हिंदी बोलते हैं? | kyā āp hindī bolte haiṃ? | Apakah Anda berbicara bahasa Hindi?`,
    },
    {
      unit: "angka",
      title: "Bentuk jamak: लड़के, किताबें",
      body: "Bahasa Hindi tidak mengulang kata untuk jamak, tetapi mengubah akhirannya. Maskulin berakhiran -ā menjadi -e (लड़का → लड़के), feminin berakhiran -ī menjadi -iyāṃ (लड़की → लड़कियाँ), dan feminin lainnya mendapat -eṃ (किताब → किताबें). Jebakannya, maskulin yang tidak berakhiran -ā tidak berubah: एक घर, दो घर.",
      examples: `
मेरे दो बेटे हैं। | mere do beṭe haiṃ. | Saya punya dua anak laki-laki.
उसकी तीन बेटियाँ हैं। | uskī tīn beṭiyāṃ haiṃ. | Dia punya tiga anak perempuan.
मेज़ पर पाँच किताबें हैं। | mez par pāṃch kitābeṃ haiṃ. | Ada lima buku di atas meja.`,
    },
    {
      unit: "keluarga",
      title: "Kepemilikan: का, की, के",
      body: "Milik dinyatakan dengan का, की, atau के setelah pemiliknya: राम का घर (rumah Ram). Bentuknya mengikuti benda yang dimiliki, bukan pemiliknya: का untuk maskulin tunggal, की untuk feminin, के untuk maskulin jamak. Aturan yang sama berlaku untuk मेरा, मेरी, मेरे. Jebakannya, urutannya terbalik dari bahasa Indonesia: pemilik dulu, baru bendanya.",
      examples: `
यह राम का घर है। | yah Rām kā ghar hai. | Ini rumah Ram.
सीता की माँ डॉक्टर है। | Sītā kī māṃ ḍôkṭar hai. | Ibu Sita seorang dokter.
मेरे भाई दिल्ली में रहते हैं। | mere bhāī Dillī meṃ rahte haiṃ. | Saudara-saudara laki-laki saya tinggal di Delhi.`,
    },
    {
      unit: "makan",
      title: "Meminta dengan sopan: दीजिए",
      body: "Perintah sopan dibentuk dengan akhiran -iye: लाइए (tolong bawakan), बताइए (tolong beri tahu). Beberapa kata kerja tidak beraturan: देना → दीजिए, लेना → लीजिए, करना → कीजिए, पीना → पीजिए. Bentuk -o (लाओ, दो) hanya untuk teman, jadi terdengar kurang sopan kepada pelayan atau orang asing. Tambahkan कृपया di depan agar lebih halus.",
      examples: `
मुझे एक चाय दीजिए। | mujhe ek chāy dījiye. | Tolong beri saya satu teh.
मेनू दिखाइए। | menū dikhāiye. | Tolong perlihatkan menunya.
कृपया बिल लाइए। | kṛpayā bil lāiye. | Tolong bawakan tagihannya.`,
    },
    {
      unit: "waktu",
      title: "Jam dan hari: बजे dan को",
      body: "Jam disebut dengan angka + बजे: पाँच बजे (pukul lima), dan ditanyakan dengan कितने बजे हैं? (jam berapa?). Nama hari diberi को: सोमवार को (pada hari Senin). Jebakannya, setengah dihitung dari jam sebelumnya: साढ़े चार berarti 4.30, yang dalam bahasa Indonesia disebut setengah lima. Untuk 1.30 dan 2.30 ada kata khusus: डेढ़ dan ढाई.",
      examples: `
अभी तीन बजे हैं। | abhī tīn baje haiṃ. | Sekarang pukul tiga.
मैं सात बजे उठता हूँ। | maiṃ sāt baje uṭhtā hūṃ. | Saya (lk) bangun pukul tujuh.
हम शनिवार को मिलेंगे। | ham shanivār ko mileṃge. | Kita akan bertemu hari Sabtu.`,
    },
    {
      unit: "arah",
      title: "Letak: के पास, के सामने, के पीछे",
      body: "Kata letak bahasa Hindi berupa postposisi majemuk dengan के: घर के पास (dekat rumah), बैंक के सामने (di depan bank), स्कूल के पीछे (di belakang sekolah). Semuanya ditaruh setelah kata bendanya, kebalikan dari bahasa Indonesia. Jebakannya, के tidak boleh dihilangkan, dan kata ganti berubah bentuk: मेरे पास, आपके सामने.",
      examples: `
स्टेशन के पास एक होटल है। | sṭeshan ke pās ek hoṭal hai. | Ada sebuah hotel di dekat stasiun.
बैंक डाकघर के सामने है। | baiṃk ḍākghar ke sāmne hai. | Bank ada di depan kantor pos.
गाड़ी घर के पीछे है। | gāṛī ghar ke pīchhe hai. | Mobil ada di belakang rumah.`,
    },
    {
      unit: "kegiatan",
      title: "Sedang berlangsung: रहा है",
      body: "Untuk tindakan yang sedang terjadi, pakai batang kata kerja + रहा, रही, atau रहे + है: मैं खा रहा हूँ (saya sedang makan). रहा mengikuti gender dan jumlah subjek. Jebakannya, bentuk -tā hai berarti kebiasaan, bukan 'sedang': वह चाय पीता है (dia biasa minum teh), sedangkan वह चाय पी रहा है (dia sedang minum teh).",
      examples: `
मैं हिंदी सीख रहा हूँ। | maiṃ hindī sīkh rahā hūṃ. | Saya (lk) sedang belajar bahasa Hindi.
माँ खाना बना रही है। | māṃ khānā banā rahī hai. | Ibu sedang memasak.
बच्चे टीवी देख रहे हैं। | bachche ṭīvī dekh rahe haiṃ. | Anak-anak sedang menonton TV.`,
    },
    {
      unit: "hobi",
      title: "Suka dan butuh: मुझे पसंद है",
      body: "Untuk 'suka' dan 'butuh', bahasa Hindi tidak memakai मैं, tetapi मुझे (kepada saya): मुझे संगीत पसंद है, harfiahnya 'kepada saya musik disukai'. Benda yang disukai atau dibutuhkan menjadi subjek, jadi है atau हैं mengikuti benda itu. Jebakan umum pelajar Indonesia adalah menerjemahkan langsung menjadi मैं पसंद है. Pola yang sama berlaku untuk तुम्हें, उसे, हमें, dan आपको.",
      examples: `
मुझे संगीत पसंद है। | mujhe saṅgīt pasand hai. | Saya suka musik.
क्या आपको क्रिकेट पसंद है? | kyā āpko krikeṭ pasand hai? | Apakah Anda suka kriket?
मुझे एक नई किताब चाहिए। | mujhe ek naī kitāb chāhie. | Saya butuh buku baru.`,
    },
  ],
  drills: {
    "Kata kerja di akhir kalimat": `
मैं छात्र ___। | हूँ {hūṃ} | है {hai} / हैं {haiṃ} | Saya pelajar. | Subjek मैं berpasangan dengan kata kerja bantu हूँ, yang diletakkan di ujung kalimat. | maiṃ chhātra hūṃ.
यह मेरा घर ___। | है {hai} | हूँ {hūṃ} / हो {ho} | Ini rumah saya. | Subjek orang ketiga tunggal (यह, वह) memakai है di ujung kalimat. | yah merā ghar hai.
हम भारत से ___। | हैं {haiṃ} | है {hai} / हूँ {hūṃ} | Kami dari India. | हम (kami) jamak, jadi kata kerja bantunya हैं, tetap di akhir kalimat. | ham Bhārat se haiṃ.
वे मेरे दोस्त ___। | हैं {haiṃ} | है {hai} / हो {ho} | Mereka teman-teman saya. | वे (mereka) jamak dan memakai हैं; kata kerja bantu selalu menutup kalimat. | ve mere dost haiṃ.
? | मैं चाय पीता हूँ। {maiṃ chāy pītā hūṃ.} | मैं पीता चाय हूँ। {maiṃ pītā chāy hūṃ.} / मैं हूँ चाय पीता। {maiṃ hūṃ chāy pītā.} | Saya (lk) minum teh. | Urutannya subjek, objek, kata kerja: चाय sebelum पीता, lalu हूँ paling akhir. | maiṃ chāy pītā hūṃ.
? | राम अख़बार पढ़ता है। {Rām akhbār paṛhtā hai.} | राम पढ़ता अख़बार है। {Rām paṛhtā akhbār hai.} / राम है अख़बार पढ़ता। {Rām hai akhbār paṛhtā.} | Ram membaca koran. | Objek अख़बार datang sebelum kata kerja; kata kerja bantu है di ujung. | Rām akhbār paṛhtā hai.`,

    "Postposisi, bukan preposisi": `
मैं घर ___ हूँ। | में {meṃ} | से {se} / को {ko} | Saya ada di rumah. | में (di dalam) ditaruh setelah kata benda: घर में, harfiahnya 'rumah di'. | maiṃ ghar meṃ hūṃ.
वह दिल्ली ___ आया। | से {se} | में {meṃ} / पर {par} | Dia (lk) datang dari Delhi. | से berarti 'dari' dan diletakkan sesudah nama tempat. | vah Dillī se āyā.
किताब मेज़ ___ है। | पर {par} | से {se} / तक {tak} | Buku itu ada di atas meja. | पर berarti 'di atas' sebuah permukaan dan ditaruh setelah मेज़. | kitāb mez par hai.
यह बस स्टेशन ___ जाती है। | तक {tak} | से {se} / में {meṃ} | Bus ini pergi sampai stasiun. | तक berarti 'sampai', juga diletakkan setelah kata bendanya. | yah bas sṭeshan tak jātī hai.
? | मैं भारत में रहता हूँ। {maiṃ Bhārat meṃ rahtā hūṃ.} | मैं में भारत रहता हूँ। {maiṃ meṃ Bhārat rahtā hūṃ.} / मैं रहता हूँ में भारत। {maiṃ rahtā hūṃ meṃ Bhārat.} | Saya (lk) tinggal di India. | में datang setelah भारत, bukan sebelumnya seperti 'di' dalam bahasa Indonesia. | maiṃ Bhārat meṃ rahtā hūṃ.
? | हम स्कूल से आते हैं। {ham skūl se āte haiṃ.} | हम से स्कूल आते हैं। {ham se skūl āte haiṃ.} / हम आते हैं से स्कूल। {ham āte haiṃ se skūl.} | Kami datang dari sekolah. | से (dari) selalu mengikuti kata bendanya: स्कूल से. | ham skūl se āte haiṃ.`,

    "Gender memengaruhi kata kerja": `
सीता हिंदी ___ है। | बोलती {boltī} | बोलता {boltā} / बोलते {bolte} | Sita berbicara bahasa Hindi. | Sita perempuan, jadi kata kerjanya berakhiran -ī. | Sītā hindī boltī hai.
राम रोज़ दफ़्तर ___ है। | जाता {jātā} | जाती {jātī} / जाते {jāte} | Ram pergi ke kantor setiap hari. | Subjek laki-laki tunggal memakai akhiran -ā. | Rām roz daftar jātā hai.
मैं खाना ___ हूँ। | बनाती {banātī} | बनाता {banātā} / बनाते {banāte} | Saya (pr) memasak. | Pembicara perempuan memakai akhiran -ī, walaupun subjeknya मैं. | maiṃ khānā banātī hūṃ.
लड़के फ़ुटबॉल ___ हैं। | खेलते {khelte} | खेलता {kheltā} / खेलती {kheltī} | Anak-anak laki-laki bermain sepak bola. | Subjek maskulin jamak memakai akhiran -e: खेलते हैं. | laṛke fuṭbôl khelte haiṃ.
? | मेरी माँ चाय पीती है। {merī māṃ chāy pītī hai.} | मेरी माँ चाय पीता है। {merī māṃ chāy pītā hai.} / मेरी माँ चाय पीते है। {merī māṃ chāy pīte hai.} | Ibu saya minum teh. | माँ perempuan, jadi kata kerjanya पीती. | merī māṃ chāy pītī hai.
? | मैं स्कूल जाता हूँ। {maiṃ skūl jātā hūṃ.} | मैं स्कूल जाती हूँ। {maiṃ skūl jātī hūṃ.} / मैं स्कूल जाते हूँ। {maiṃ skūl jāte hūṃ.} | Saya (lk) pergi ke sekolah. | Pembicara laki-laki memakai -ā bersama मैं; -ī untuk perempuan. | maiṃ skūl jātā hūṃ.`,

    "Kata serapan yang sama": `
हिंदी एक सुंदर ___ है। | भाषा {bhāshā} | देश {desh} / पुस्तक {pustak} | Bahasa Hindi adalah bahasa yang indah. | भाषा berasal dari akar Sanskerta yang sama dengan 'bahasa'. | hindī ek sundar bhāshā hai.
इंडोनेशिया एक बड़ा ___ है। | देश {desh} | भाषा {bhāshā} / गुरु {guru} | Indonesia adalah negara yang besar. | देश serumpun dengan 'desa' atau 'negeri', dan berarti negara. | Iṇḍoneshiyā ek baṛā desh hai.
यह ___ बहुत पुरानी है। | पुस्तक {pustak} | गुरु {guru} / देश {desh} | Buku ini sangat tua. | पुस्तक serumpun dengan 'pustaka' dan berarti buku. | yah pustak bahut purānī hai.
हमारे ___ जी योग सिखाते हैं। | गुरु {guru} | देश {desh} / भाषा {bhāshā} | Guru kami mengajarkan yoga. | गुरु sama dengan 'guru'; जी ditambahkan sebagai tanda hormat. | hamāre guru jī yog sikhāte haiṃ.
? | मंत्री आज दिल्ली में हैं। {mantrī āj Dillī meṃ haiṃ.} | राजा आज दिल्ली में हैं। {rājā āj Dillī meṃ haiṃ.} / गुरु आज दिल्ली में हैं। {guru āj Dillī meṃ haiṃ.} | Menteri hari ini ada di Delhi. | मंत्री serumpun dengan 'menteri'; राजा berarti raja dan गुरु berarti guru. | mantrī āj Dillī meṃ haiṃ.
? | समुद्र बहुत सुंदर है। {samudra bahut sundar hai.} | सूर्य बहुत सुंदर है। {sūrya bahut sundar hai.} / भूमि बहुत सुंदर है। {bhūmi bahut sundar hai.} | Laut itu sangat indah. | समुद्र berarti laut (samudra); सूर्य berarti matahari, भूमि berarti tanah atau bumi. | samudra bahut sundar hai.`,

    "Bentuk lampau mengikuti gender": `
सीता कल बाज़ार ___। | गई {gaī} | गया {gayā} / गए {gae} | Sita pergi ke pasar kemarin. | Lampau intransitif mengikuti gender subjek; Sita perempuan, jadi गई. | Sītā kal bāzār gaī.
मैंने एक किताब ___। | पढ़ी {paṛhī} | पढ़ा {paṛhā} / पढ़े {paṛhe} | Saya membaca sebuah buku. | Dengan ने, kata kerja mengikuti objek; किताब feminin, jadi पढ़ी. | maiṃne ek kitāb paṛhī.
राम ___ खाना खाया। | ने {ne} | को {ko} / से {se} | Ram sudah makan. | Kata kerja transitif dalam bentuk lampau membuat subjeknya diberi ने. | Rām ne khānā khāyā.
मेरे दोस्त कल ___। | आए {āe} | आया {āyā} / आई {āī} | Teman-teman saya datang kemarin. | आना intransitif, jadi mengikuti subjek jamak maskulin: akhiran -e. | mere dost kal āe.
? | मैंने चाय पी। {maiṃne chāy pī.} | मैं चाय पी। {maiṃ chāy pī.} / मैंने चाय पिया। {maiṃne chāy piyā.} | Saya minum teh. | पीना transitif: subjek memakai ने, dan kata kerja ikut चाय yang feminin. | maiṃne chāy pī.
? | लड़की ने पत्र लिखा। {laṛkī ne patra likhā.} | लड़की ने पत्र लिखी। {laṛkī ne patra likhī.} / लड़की पत्र लिखी। {laṛkī patra likhī.} | Anak perempuan itu menulis surat. | Dengan ने, kata kerja mengikuti objek पत्र (maskulin), bukan subjek perempuan. | laṛkī ne patra likhā.`,

    "Kebiasaan dan latar masa lalu: करता था, कर रहा था": `
बचपन में राहुल हर गर्मी में नानी के घर ___ था। | जाता {jātā} | जाती {jātī} / गया {gayā} | Waktu kecil, Rahul pergi ke rumah nenek setiap musim panas. | Kebiasaan di masa lalu: batang kata + -tā + था; Rahul laki-laki, jadi जाता. | bachpan meṃ Rāhul har garmī meṃ nānī ke ghar jātā thā.
मेरी माँ पहले स्कूल में ___ थीं। | पढ़ाती {paṛhātī} | पढ़ाता {paṛhātā} / पढ़ाते {paṛhāte} | Dulu ibu saya mengajar di sekolah. | Subjek perempuan memakai -tī; untuk ibu dipakai bentuk hormat थीं, tetapi partisipnya tetap -tī. | merī māṃ pahle skūl meṃ paṛhātī thīṃ.
जब मैं घर पहुँचा, बच्चे टीवी देख ___ थे। | रहे {rahe} | रहा {rahā} / रही {rahī} | Ketika saya tiba di rumah, anak-anak sedang menonton TV. | Kegiatan yang sedang berlangsung di masa lalu: batang kata + रहे थे untuk subjek jamak. | jab maiṃ ghar pahuṃchā, bachche ṭīvī dekh rahe the.
पहले हम गाँव में ___ थे। | रहते {rahte} | रहता {rahtā} / रहती {rahtī} | Dulu kami tinggal di desa. | हम jamak, jadi partisipnya berakhiran -te dan kata bantunya थे. | pahle ham gāṃv meṃ rahte the.
? | वह हर दिन चाय पीता था। {vah har din chāy pītā thā.} | उसने हर दिन चाय पीता था। {usne har din chāy pītā thā.} / वह हर दिन चाय पीती था। {vah har din chāy pītī thā.} | Dulu dia (lk) minum teh setiap hari. | Bentuk kebiasaan lampau tidak memakai ने, dan partisip serta था sama-sama mengikuti subjek. | vah har din chāy pītā thā.
? | सीता खाना बना रही थी। {Sītā khānā banā rahī thī.} | सीता खाना बना रहा थी। {Sītā khānā banā rahā thī.} / सीता ने खाना बना रही थी। {Sītā ne khānā banā rahī thī.} | Sita sedang memasak (saat itu). | रही dan थी sama-sama feminin, dan bentuk sedang berlangsung tidak memakai ने. | Sītā khānā banā rahī thī.`,

    "Masa depan: -ūṃgā dan -egā": `
मैं कल दिल्ली ___। | जाऊँगा {jāūṃgā} | जाएगा {jāegā} / जाऊँगी {jāūṃgī} | Saya (lk) akan pergi ke Delhi besok. | मैं laki-laki memakai akhiran -ūṃgā. | maiṃ kal Dillī jāūṃgā.
वह शाम को फ़ोन ___। | करेगी {karegī} | करेगा {karegā} / करूँगी {karūṃgī} | Dia (pr) akan menelepon nanti sore. | Dia perempuan, jadi akhiran -egā berubah menjadi -egī. | vah shām ko fon karegī.
हम रविवार को क्रिकेट ___। | खेलेंगे {kheleṃge} | खेलेगा {khelegā} / खेलूँगा {khelūṃgā} | Kami akan bermain kriket hari Minggu. | हम memakai akhiran jamak -eṃge. | ham ravivār ko krikeṭ kheleṃge.
क्या आप चाय ___? | पिएँगे {pieṃge} | पिएगा {piegā} / पिऊँगा {piūṃgā} | Apakah Anda (lk) mau minum teh? | आप selalu memakai bentuk jamak -eṃge, walaupun hanya satu orang. | kyā āp chāy pieṃge?
? | मैं कल तुम्हें फ़ोन करूँगी। {maiṃ kal tumheṃ fon karūṃgī.} | मैं कल तुम्हें फ़ोन करेगी। {maiṃ kal tumheṃ fon karegī.} / मैं कल तुम्हें फ़ोन करूँगा। {maiṃ kal tumheṃ fon karūṃgā.} | Saya (pr) akan meneleponmu besok. | मैं memakai -ūṃ-, dan pembicara perempuan mengubah -gā menjadi -gī. | maiṃ kal tumheṃ fon karūṃgī.
? | वे अगले साल भारत आएँगे। {ve agle sāl Bhārat āeṃge.} | वे अगले साल भारत आएगा। {ve agle sāl Bhārat āegā.} / वे अगले साल भारत आऊँगा। {ve agle sāl Bhārat āūṃgā.} | Mereka akan datang ke India tahun depan. | वे (mereka) jamak, jadi akhirannya -eṃge. | ve agle sāl Bhārat āeṃge.`,

    "Perbandingan: से ज़्यादा dan सबसे": `
हाथी घोड़े ___ बड़ा है। | से {se} | में {meṃ} / को {ko} | Gajah lebih besar daripada kuda. | Yang dibandingkan diberi से sesudahnya: घोड़े से berarti 'daripada kuda'. | hāthī ghoṛe se baṛā hai.
यह होटल ___ सस्ता है। | सबसे {sabse} | से {se} / ज़्यादा {zyādā} | Hotel ini yang paling murah. | 'Paling' dinyatakan dengan सबसे di depan kata sifat. | yah hoṭal sabse sastā hai.
मेरी बहन मुझसे ___ लंबी है। | ज़्यादा {zyādā} | सबसे {sabse} / से {se} | Saudara perempuan saya lebih tinggi daripada saya. | Setelah pembanding (मुझसे), ज़्यादा menegaskan 'lebih'; सबसे berarti 'paling'. | merī bahan mujhse zyādā lambī hai.
चाय कॉफ़ी ___ सस्ती है। | से {se} | का {kā} / में {meṃ} | Teh lebih murah daripada kopi. | Pembanding diberi से; ज़्यादा boleh dihilangkan. | chāy kôfī se sastī hai.
? | यह शहर का सबसे अच्छा रेस्टोरेंट है। {yah shahar kā sabse achchhā resṭoreṃṭ hai.} | यह शहर का अच्छा सबसे रेस्टोरेंट है। {yah shahar kā achchhā sabse resṭoreṃṭ hai.} / यह शहर का से अच्छा रेस्टोरेंट है। {yah shahar kā se achchhā resṭoreṃṭ hai.} | Ini restoran terbaik di kota ini. | सबसे selalu tepat di depan kata sifat: सबसे अच्छा. | yah shahar kā sabse achchhā resṭoreṃṭ hai.
? | मेरा भाई मुझसे बड़ा है। {merā bhāī mujhse baṛā hai.} | मेरा भाई मैं से बड़ा है। {merā bhāī maiṃ se baṛā hai.} / मेरा भाई से मैं बड़ा है। {merā bhāī se maiṃ baṛā hai.} | Saudara laki-laki saya lebih tua daripada saya. | से melekat pada pembanding, dan मैं + से menjadi मुझसे. | merā bhāī mujhse baṛā hai.`,

    "Kalimat pasif: जाना": `
यह मंदिर सौ साल पहले बनाया ___ था। | गया {gayā} | गई {gaī} / किया {kiyā} | Kuil ini dibangun seratus tahun yang lalu. | Pasif = partisip lampau + जाना; मंदिर maskulin, jadi गया. | yah mandir sau sāl pahle banāyā gayā thā.
भारत में हिंदी बोली ___ है। | जाती {jātī} | जाता {jātā} / करती {kartī} | Bahasa Hindi dituturkan di India. | Pasif kebiasaan: partisip + जाती है, feminin karena mengikuti हिंदी. | Bhārat meṃ hindī bolī jātī hai.
ये पत्र कल भेजे ___। | जाएँगे {jāeṃge} | जाएगा {jāegā} / जाएगी {jāegī} | Surat-surat ini akan dikirim besok. | Pasif masa depan: जाना ikut पत्र yang jamak maskulin. | ye patra kal bheje jāeṃge.
यह सड़क सरकार ___ बनाई गई। | द्वारा {dvārā} | ने {ne} / को {ko} | Jalan ini dibangun oleh pemerintah. | Dalam pasif resmi, pelaku ditandai द्वारा, bukan ने. | yah saṛak sarkār dvārā banāī gaī.
? | सभी टिकट बेचे गए। {sabhī ṭikaṭ beche gae.} | सभी टिकट बेचा गया। {sabhī ṭikaṭ bechā gayā.} / सभी टिकट बेचे गई। {sabhī ṭikaṭ beche gaī.} | Semua tiket telah dijual. | Partisip dan जाना sama-sama mengikuti टिकट yang jamak maskulin: बेचे गए. | sabhī ṭikaṭ beche gae.
? | इस कमरे में धूम्रपान नहीं किया जाता। {is kamre meṃ dhūmrapān nahīṃ kiyā jātā.} | इस कमरे में धूम्रपान नहीं करा जाता। {is kamre meṃ dhūmrapān nahīṃ karā jātā.} / इस कमरे में धूम्रपान नहीं किया जाती। {is kamre meṃ dhūmrapān nahīṃ kiyā jātī.} | Di ruangan ini orang tidak merokok. | Partisip lampau करना adalah किया; जाता ikut धूम्रपान yang maskulin. | is kamre meṃ dhūmrapān nahīṃ kiyā jātā.`,

    "Pengandaian: अगर … तो": `
अगर तुम जल्दी आओगे, ___ हम साथ खाएँगे। | तो {to} | कि {ki} / और {aur} | Kalau kamu datang lebih awal, kita akan makan bersama. | Anak kalimat अगर dijawab dengan तो di awal induk kalimat. | agar tum jaldī āoge, to ham sāth khāeṃge.
___ बारिश नहीं हुई, तो फ़सल सूख जाएगी। | अगर {agar} | जब {jab} / क्योंकि {kyoṃki} | Kalau hujan tidak turun, tanaman akan kering. | Syarat dibuka dengan अगर, lalu dijawab dengan तो. | agar bārish nahīṃ huī, to fasal sūkh jāegī.
अगर मेरे पास पैसे होते, तो मैं घर ___। | ख़रीदता {kharīdtā} | ख़रीदूँगा {kharīdūṃgā} / ख़रीदा {kharīdā} | Seandainya saya (lk) punya uang, saya akan membeli rumah. | Pengandaian tidak nyata memakai bentuk -tā di kedua bagian kalimat. | agar mere pās paise hote, to maiṃ ghar kharīdtā.
अगर वह मेहनत ___, तो पास हो जाती। | करती {kartī} | करेगी {karegī} / करता {kartā} | Seandainya dia (pr) belajar keras, dia pasti lulus. | Pengandaian tidak nyata memakai -tī untuk subjek perempuan, sejajar dengan जाती. | agar vah mehnat kartī, to pās ho jātī.
? | अगर तुम थके हो, तो आराम करो। {agar tum thake ho, to ārām karo.} | अगर तुम थके हो, कि आराम करो। {agar tum thake ho, ki ārām karo.} / तो तुम थके हो, अगर आराम करो। {to tum thake ho, agar ārām karo.} | Kalau kamu lelah, istirahatlah. | अगर membuka syarat, तो membuka akibatnya; keduanya tidak boleh tertukar. | agar tum thake ho, to ārām karo.
? | यदि आप सहमत हैं, तो हस्ताक्षर कीजिए। {yadi āp sahmat haiṃ, to hastākṣar kījiye.} | यदि आप सहमत हैं, अगर हस्ताक्षर कीजिए। {yadi āp sahmat haiṃ, agar hastākṣar kījiye.} / यदि आप सहमत हैं, क्योंकि हस्ताक्षर कीजिए। {yadi āp sahmat haiṃ, kyoṃki hastākṣar kījiye.} | Jika Anda setuju, silakan tanda tangan. | यदि adalah padanan resmi अगर, dan pasangannya tetap तो. | yadi āp sahmat haiṃ, to hastākṣar kījiye.`,

    "Kalimat relatif: जो … वह": `
जो लड़का वहाँ खड़ा है, ___ मेरा भाई है। | वह {vah} | जो {jo} / तब {tab} | Anak laki-laki yang berdiri di sana adalah saudara saya. | Anak kalimat जो dijawab dengan वह di induk kalimat. | jo laṛkā vahāṃ khaṛā hai, vah merā bhāī hai.
___ तुम जाओगे, वहाँ मैं भी जाऊँगा। | जहाँ {jahāṃ} | जो {jo} / जब {jab} | Ke mana pun kamu pergi, saya (lk) juga akan pergi ke sana. | Pasangan untuk tempat adalah जहाँ … वहाँ. | jahāṃ tum jāoge, vahāṃ maiṃ bhī jāūṃgā.
जब बारिश रुकेगी, ___ हम निकलेंगे। | तब {tab} | वहाँ {vahāṃ} / वह {vah} | Ketika hujan berhenti, kita akan berangkat. | Pasangan untuk waktu adalah जब … तब. | jab bārish rukegī, tab ham nikleṃge.
___ किताब मैंने पढ़ी, वह बहुत अच्छी थी। | जो {jo} | जब {jab} / जहाँ {jahāṃ} | Buku yang saya baca itu sangat bagus. | 'Yang' untuk benda adalah जो, dijawab dengan वह. | jo kitāb maiṃne paṛhī, vah bahut achchhī thī.
? | जिस आदमी से मैं मिला, वह डॉक्टर है। {jis ādmī se maiṃ milā, vah ḍôkṭar hai.} | जो आदमी से मैं मिला, वह डॉक्टर है। {jo ādmī se maiṃ milā, vah ḍôkṭar hai.} / जिस आदमी से मैं मिला, जो डॉक्टर है। {jis ādmī se maiṃ milā, jo ḍôkṭar hai.} | Laki-laki yang saya (lk) temui itu seorang dokter. | Sebelum postposisi (से), जो berubah menjadi जिस; induk kalimat memakai वह. | jis ādmī se maiṃ milā, vah ḍôkṭar hai.
? | जो मेहनत करता है, वह सफल होता है। {jo mehnat kartā hai, vah saphal hotā hai.} | जो मेहनत करता है, तो सफल होता है। {jo mehnat kartā hai, to saphal hotā hai.} / वह मेहनत करता है, जो सफल होता है। {vah mehnat kartā hai, jo saphal hotā hai.} | Siapa yang bekerja keras, dialah yang berhasil. | जो membuka anak kalimat dan वह membuka induknya; urutannya tidak dibalik. | jo mehnat kartā hai, vah saphal hotā hai.`,

    "Kalimat tidak langsung: कहा कि": `
उसने कहा ___ वह कल आएगा। | कि {ki} | की {kī} / तो {to} | Dia bilang dia (lk) akan datang besok. | Ucapan yang dilaporkan diawali कि (vokal pendek), bukan की penanda milik. | usne kahā ki vah kal āegā.
माँ ने ___ कि खाना तैयार है। | बताया {batāyā} | बताई {batāī} / बताए {batāe} | Ibu memberi tahu bahwa makanannya sudah siap. | Dengan ने dan objek berupa anak kalimat, kata kerja memakai bentuk maskulin -ā. | māṃ ne batāyā ki khānā taiyār hai.
डॉक्टर ने पूछा कि ___ मुझे बुख़ार है। | क्या {kyā} | कि {ki} / कौन {kaun} | Dokter bertanya apakah saya demam. | Pertanyaan ya/tidak yang dilaporkan memakai कि क्या (apakah). | ḍôkṭar ne pūchhā ki kyā mujhe bukhār hai.
रवि ___ कहा कि वह थका हुआ है। | ने {ne} | का {kā} / में {meṃ} | Ravi bilang dia lelah. | कहना transitif, jadi dalam bentuk lampau subjeknya diberi ने. | Ravi ne kahā ki vah thakā huā hai.
? | उसने कहा कि वह बीमार है। {usne kahā ki vah bīmār hai.} | उसने कहा वह कि बीमार है। {usne kahā vah ki bīmār hai.} / उसने कि कहा वह बीमार है। {usne ki kahā vah bīmār hai.} | Dia bilang dia sedang sakit. | कि diletakkan langsung setelah kata kerja pelapor, sebelum isi ucapan. | usne kahā ki vah bīmār hai.
? | मैंने पूछा कि दुकान कब खुलती है। {maiṃne pūchhā ki dukān kab khultī hai.} | मैंने पूछा कि दुकान कब खुलता है। {maiṃne pūchhā ki dukān kab khultā hai.} / मैंने पूछा की दुकान कब खुलती है। {maiṃne pūchhā kī dukān kab khultī hai.} | Saya bertanya kapan toko itu buka. | Penghubungnya कि (bukan की), dan kata kerja ikut दुकान yang feminin. | maiṃne pūchhā ki dukān kab khultī hai.`,

    "Kosakata Sanskerta (tatsama) untuk register resmi": `
सभा ठीक दस बजे ___ होगी। | आरंभ {ārambh} | उत्तर {uttar} / प्रयोग {prayog} | Sidang akan dimulai tepat pukul sepuluh. (resmi) | आरंभ होना adalah padanan resmi शुरू होना (mulai). | sabhā ṭhīk das baje ārambh hogī.
कृपया इस ___ का उत्तर लिखिए। | प्रश्न {prashn} | सहायता {sahāyatā} / आवश्यकता {āvashyaktā} | Silakan tulis jawaban pertanyaan ini. (resmi) | प्रश्न adalah kata resmi untuk सवाल dan berpasangan dengan उत्तर (jawaban). | kṛpayā is prashn kā uttar likhiye.
कार्यक्रम शाम पाँच बजे ___ हुआ। | समाप्त {samāpt} | प्रश्न {prashn} / उत्तर {uttar} | Acara selesai pukul lima sore. (resmi) | समाप्त होना adalah padanan resmi ख़त्म होना (selesai). | kāryakram shām pāṃch baje samāpt huā.
सरकार ने बाढ़ पीड़ितों की ___ की। | सहायता {sahāyatā} | आवश्यकता {āvashyaktā} / प्रश्न {prashn} | Pemerintah memberikan bantuan kepada korban banjir. (resmi) | सहायता करना adalah bentuk resmi मदद करना (membantu). | sarkār ne bāṛh pīṛitoṃ kī sahāyatā kī.
? | कृपया आपातकालीन द्वार का प्रयोग करें। {kṛpayā āpātkālīn dvār kā prayog kareṃ.} | कृपया आपातकालीन द्वार का प्रश्न करें। {kṛpayā āpātkālīn dvār kā prashn kareṃ.} / कृपया आपातकालीन द्वार की प्रयोग करें। {kṛpayā āpātkālīn dvār kī prayog kareṃ.} | Mohon gunakan pintu darurat. (resmi) | प्रयोग करना (menggunakan) padanan resmi इस्तेमाल करना; प्रयोग maskulin, jadi का. | kṛpayā āpātkālīn dvār kā prayog kareṃ.
? | रोगी को तुरंत उपचार की आवश्यकता है। {rogī ko turant upchār kī āvashyaktā hai.} | रोगी को तुरंत उपचार का आवश्यकता है। {rogī ko turant upchār kā āvashyaktā hai.} / रोगी को तुरंत उपचार की आवश्यक है। {rogī ko turant upchār kī āvashyak hai.} | Pasien itu segera memerlukan perawatan. (resmi) | आवश्यकता (kebutuhan) feminin, jadi didahului की; आवश्यक adalah kata sifat. | rogī ko turant upchār kī āvashyaktā hai.`,

    "Kata kerja majemuk (संयुक्त क्रिया)": `
मैंने खाना खा ___ है। | लिया {liyā} | दिया {diyā} / गया {gayā} | Saya sudah makan. | Tindakan untuk diri sendiri memakai लेना; जाना tidak dipakai bersama ने. | maiṃne khānā khā liyā hai.
मैंने ड्राइवर को पैसे दे ___। | दिए {die} | लिए {lie} / गए {gae} | Saya sudah memberikan uangnya kepada sopir. | Tindakan yang diarahkan kepada orang lain memakai देना: दे दिए. | maiṃne ḍrāivar ko paise de die.
गिलास अचानक गिर ___। | गया {gayā} | दिया {diyā} / लिया {liyā} | Gelas itu tiba-tiba jatuh. | Kata kerja intransitif perubahan keadaan seperti गिरना dipasangkan dengan जाना. | gilās achānak gir gayā.
बहन ने मेरे लिए चाय बना ___। | दी {dī} | ली {lī} / गई {gaī} | Saudara perempuan saya membuatkan teh untuk saya. | Untuk orang lain (मेरे लिए) dipakai देना; ली berarti untuk dirinya sendiri. | bahan ne mere lie chāy banā dī.
? | मेहमान आ गए हैं। {mehmān ā gae haiṃ.} | मेहमान आ दिए हैं। {mehmān ā die haiṃ.} / मेहमान आ लिए हैं। {mehmān ā lie haiṃ.} | Para tamu sudah datang. | Kata kerja gerak intransitif seperti आना dipasangkan dengan जाना, bukan देना atau लेना. | mehmān ā gae haiṃ.
? | मैंने सारा काम कर लिया। {maiṃne sārā kām kar liyā.} | मैंने सारा काम कर गया। {maiṃne sārā kām kar gayā.} / मैं सारा काम कर लिया। {maiṃ sārā kām kar liyā.} | Saya sudah menyelesaikan semua pekerjaan. | कर लेना berarti tuntas untuk diri sendiri; karena लेना transitif, subjeknya memakai ने. | maiṃne sārā kām kar liyā.`,

    "Penghubung argumen resmi": `
यद्यपि वह बीमार था, ___ वह दफ़्तर गया। | तथापि {tathāpi} | अतः {ataḥ} / अर्थात् {arthāt} | Meskipun sakit, dia tetap pergi ke kantor. | यद्यपि (meskipun) berpasangan dengan तथापि (namun). | yadyapi vah bīmār thā, tathāpi vah daftar gayā.
वर्षा नहीं हुई, ___ फ़सल ख़राब हो गई। | अतः {ataḥ} | जबकि {jabki} / यद्यपि {yadyapi} | Hujan tidak turun; oleh karena itu panen gagal. | अतः menyatakan akibat (oleh karena itu). | varṣā nahīṃ huī, ataḥ fasal kharāb ho gaī.
शहरों में आबादी बढ़ रही है, ___ गाँव ख़ाली हो रहे हैं। | जबकि {jabki} | अतः {ataḥ} / तथापि {tathāpi} | Penduduk kota bertambah, sedangkan desa-desa makin kosong. | जबकि (sedangkan) mempertentangkan dua keadaan yang berjalan bersamaan. | shaharoṃ meṃ ābādī baṛh rahī hai, jabki gāṃv khālī ho rahe haiṃ.
यह नीति, ___ नई शिक्षा नीति, अगले वर्ष लागू होगी। | अर्थात् {arthāt} | अतः {ataḥ} / जबकि {jabki} | Kebijakan ini, yaitu kebijakan pendidikan baru, akan berlaku tahun depan. | अर्थात् (yaitu) memperkenalkan penjelasan atau sebutan lain. | yah nīti, arthāt naī shikṣā nīti, agle varṣ lāgū hogī.
? | शहर महँगा है, इसके विपरीत गाँव सस्ता है। {shahar mahaṃgā hai, iske viparīt gāṃv sastā hai.} | शहर महँगा है, अतः गाँव सस्ता है। {shahar mahaṃgā hai, ataḥ gāṃv sastā hai.} / शहर महँगा है, अर्थात् गाँव सस्ता है। {shahar mahaṃgā hai, arthāt gāṃv sastā hai.} | Kota itu mahal; sebaliknya, desa murah. | इसके विपरीत (sebaliknya) mempertentangkan; अतः menyatakan akibat, अर्थात् penjelasan. | shahar mahaṃgā hai, iske viparīt gāṃv sastā hai.
? | यद्यपि परीक्षा कठिन थी, तथापि सभी छात्र सफल हुए। {yadyapi parīkṣā kaṭhin thī, tathāpi sabhī chhātra saphal hue.} | यद्यपि परीक्षा कठिन थी, अतः सभी छात्र सफल हुए। {yadyapi parīkṣā kaṭhin thī, ataḥ sabhī chhātra saphal hue.} / यद्यपि परीक्षा कठिन थी, जबकि सभी छात्र सफल हुए। {yadyapi parīkṣā kaṭhin thī, jabki sabhī chhātra saphal hue.} | Meskipun ujiannya sulit, semua siswa lulus. | Pasangan baku untuk 'meskipun … namun' adalah यद्यपि … तथापि. | yadyapi parīkṣā kaṭhin thī, tathāpi sabhī chhātra saphal hue.`,

    "Bentuk partisip: करते हुए, किया हुआ": `
वह फ़ोन पर बात करते ___ खाना खा रहा था। | हुए {hue} | हुआ {huā} / हुई {huī} | Dia (lk) makan sambil berbicara di telepon. | Partisip 'sambil' berbentuk tetap -te hue, tidak ikut gender subjek. | vah fon par bāt karte hue khānā khā rahā thā.
मेज़ पर एक खुली ___ किताब है। | हुई {huī} | हुआ {huā} / हुए {hue} | Di atas meja ada sebuah buku yang terbuka. | Partisip keadaan berfungsi seperti kata sifat dan ikut किताब yang feminin. | mez par ek khulī huī kitāb hai.
बच्चे ___ हुए स्कूल गए। | गाते {gāte} | गाता {gātā} / गाया {gāyā} | Anak-anak pergi ke sekolah sambil bernyanyi. | Untuk 'sambil', batang kata kerja diberi -te: गाते हुए. | bachche gāte hue skūl gae.
यह मेरी माँ का बनाया ___ खाना है। | हुआ {huā} | हुई {huī} / हुए {hue} | Ini makanan yang dimasak ibu saya. | खाना maskulin tunggal, jadi partisip keadaannya बनाया हुआ. | yah merī māṃ kā banāyā huā khānā hai.
? | मैंने उसे सड़क पार करते हुए देखा। {maiṃne use saṛak pār karte hue dekhā.} | मैंने उसे सड़क पार करता हुई देखा। {maiṃne use saṛak pār kartā huī dekhā.} / मैंने उसे सड़क पार किया हुए देखा। {maiṃne use saṛak pār kiyā hue dekhā.} | Saya melihat dia sedang menyeberang jalan. | Tindakan yang sedang berlangsung memakai -te hue; किया हुआ menyatakan hasil. | maiṃne use saṛak pār karte hue dekhā.
? | टूटी हुई कुर्सी बाहर रख दो। {ṭūṭī huī kursī bāhar rakh do.} | टूटा हुई कुर्सी बाहर रख दो। {ṭūṭā huī kursī bāhar rakh do.} / टूटते हुए कुर्सी बाहर रख दो। {ṭūṭte hue kursī bāhar rakh do.} | Taruh kursi yang rusak itu di luar. | Partisip keadaan ikut gender benda: कुर्सी feminin, jadi टूटी हुई. | ṭūṭī huī kursī bāhar rakh do.`,

    "Surat resmi (औपचारिक पत्र)": `
___ में, प्रबंधक महोदय | सेवा {sevā} | विषय {viṣay} / भवदीय {bhavdīya} | Kepada Yth. Bapak Manajer | Surat resmi dibuka dengan सेवा में (kepada), lalu jabatan penerima. | sevā meṃ, prabandhak mahoday
___: अवकाश हेतु प्रार्थना-पत्र | विषय {viṣay} | सेवा {sevā} / निवेदन {nivedan} | Perihal: Surat permohonan cuti | विषय menandai perihal surat dan ditulis sebelum salam pembuka. | viṣay: avkāsh hetu prārthanā-patra
सविनय ___ है कि मेरा पता बदल दिया जाए। | निवेदन {nivedan} | विषय {viṣay} / भवदीय {bhavdīya} | Dengan hormat, saya mohon agar alamat saya diubah. | Isi surat dibuka dengan rumus सविनय निवेदन है कि (dengan hormat saya sampaikan). | savinay nivedan hai ki merā patā badal diyā jāe.
___, सुनीता शर्मा | भवदीया {bhavdīyā} | भवदीय {bhavdīya} / महोदया {mahodayā} | Hormat saya, Sunita Sharma | Penulis perempuan menutup dengan भवदीया; भवदीय untuk penulis laki-laki. | bhavdīyā, Sunītā Sharmā
? | माननीय महोदया, {mānanīya mahodayā,} | माननीय महोदय, {mānanīya mahoday,} / माननीय भवदीया, {mānanīya bhavdīyā,} | Ibu yang terhormat, (salam pembuka kepada pejabat perempuan) | महोदया untuk penerima perempuan, महोदय untuk laki-laki; भवदीया adalah penutup. | mānanīya mahodayā,
? | कृपया मेरा आवेदन स्वीकार करें। {kṛpayā merā āvedan svīkār kareṃ.} | कृपया मेरा आवेदन स्वीकार करो। {kṛpayā merā āvedan svīkār karo.} / कृपया मेरा आवेदन स्वीकार कर। {kṛpayā merā āvedan svīkār kar.} | Mohon permohonan saya diterima. (surat resmi) | Surat resmi memakai bentuk hormat -eṃ; करो dan कर terlalu akrab. | kṛpayā merā āvedan svīkār kareṃ.`,

    "Muhavare (मुहावरे) sehari-hari": `
परीक्षा के दिनों में वह ___ का चाँद हो गया है। | ईद {īd} | दिवाली {divālī} / रात {rāt} | Selama masa ujian dia jarang sekali kelihatan. | Muhavare ईद का चाँद होना (jarang kelihatan) berbentuk tetap. | parīkṣā ke dinoṃ meṃ vah īd kā chāṃd ho gayā hai.
बेटा, हाथ पर हाथ धरे मत ___, कुछ काम करो। | बैठो {baiṭho} | सोओ {soo} / चलो {chalo} | Nak, jangan berpangku tangan saja, kerjakan sesuatu. | Ungkapannya हाथ पर हाथ धरे बैठना (berpangku tangan); kata kerjanya selalu बैठना. | beṭā, hāth par hāth dhare mat baiṭho, kuchh kām karo.
इस शोर ने मेरी ___ में दम कर दिया है। | नाक {nāk} | आँख {āṃkh} / कान {kān} | Kebisingan ini membuat saya sangat jengkel. | Muhavare नाक में दम करना (membuat jengkel sekali) selalu memakai नाक. | is shor ne merī nāk meṃ dam kar diyā hai.
छोटी बेटी पिता की आँखों का ___ है। | तारा {tārā} | चाँद {chāṃd} / फूल {phūl} | Putri bungsu adalah anak kesayangan ayahnya. | Ungkapan आँखों का तारा (kesayangan) tidak boleh diganti kata lain. | chhoṭī beṭī pitā kī āṃkhoṃ kā tārā hai.
? | चोर पुलिस को देखकर नौ दो ग्यारह हो गया। {chor pulis ko dekhkar nau do gyārah ho gayā.} | चोर पुलिस को देखकर दस दो ग्यारह हो गया। {chor pulis ko dekhkar das do gyārah ho gayā.} / चोर पुलिस को देखकर नौ दो बारह हो गया। {chor pulis ko dekhkar nau do bārah ho gayā.} | Pencuri itu kabur begitu melihat polisi. | नौ दो ग्यारह होना berarti kabur; angka dalam muhavare tidak boleh diubah. | chor pulis ko dekhkar nau do gyārah ho gayā.
? | मुझे लगता है दाल में कुछ काला है। {mujhe lagtā hai dāl meṃ kuchh kālā hai.} | मुझे लगता है दाल में कुछ सफ़ेद है। {mujhe lagtā hai dāl meṃ kuchh safed hai.} / मुझे लगता है चावल में कुछ काला है। {mujhe lagtā hai chāval meṃ kuchh kālā hai.} | Saya rasa ada yang tidak beres. | दाल में कुछ काला होना (ada yang mencurigakan) berbentuk tetap. | mujhe lagtā hai dāl meṃ kuchh kālā hai.`,

    "Register: Hindi, Urdu, dan Hinglish": `
कृपया थोड़ी देर ___ कीजिए। | प्रतीक्षा {pratīkṣā} | इंतज़ार {intazār} / वेट {veṭ} | Mohon tunggu sebentar. (resmi, nuansa Sanskerta) | Register resmi memakai प्रतीक्षा; इंतज़ार bernuansa Urdu, वेट adalah Hinglish. | kṛpayā thoṛī der pratīkṣā kījiye.
ज़िंदगी में सबसे बड़ी ___ सेहत है। | दौलत {daulat} | संपत्ति {sampatti} / वेल्थ {velth} | Kekayaan terbesar dalam hidup adalah kesehatan. (bernuansa Urdu) | Kalimat bernuansa Urdu (ज़िंदगी, सेहत) memakai दौलत; संपत्ति lebih Sanskerta. | zindagī meṃ sabse baṛī daulat sehat hai.
सम्मेलन का ___ शिक्षा मंत्री करेंगे। | उद्घाटन {udghāṭan} | ओपनिंग {opaniṅg} / शुरुआत {shuruāt} | Pembukaan konferensi akan dilakukan oleh menteri pendidikan. (resmi) | उद्घाटन adalah istilah resmi; शुरुआत feminin sehingga tak cocok dengan का. | sammelan kā udghāṭan shikṣā mantrī kareṃge.
कल मेरी ___ है, मैं बहुत बिज़ी हूँ। | मीटिंग {mīṭiṅg} | बैठक {baiṭhak} / मजलिस {majlis} | Besok aku ada meeting, aku sibuk sekali. (Hinglish) | Hinglish perkotaan memakai kata Inggris seperti मीटिंग dan बिज़ी. | kal merī mīṭiṅg hai, maiṃ bahut bizī hūṃ.
? | कृपया अपना प्रश्न पूछिए। {kṛpayā apnā prashn pūchhiye.} | कृपया अपना सवाल पूछिए। {kṛpayā apnā savāl pūchhiye.} / कृपया अपना क्वेश्चन पूछिए। {kṛpayā apnā kveshchan pūchhiye.} | Silakan ajukan pertanyaan Anda. (resmi, nuansa Sanskerta) | प्रश्न adalah kata Sanskerta; सवाल bernuansa Urdu, क्वेश्चन adalah Hinglish. | kṛpayā apnā prashn pūchhiye.
? | जनाब, मसला संगीन है। {janāb, maslā saṃgīn hai.} | महोदय, समस्या गंभीर है। {mahoday, samasyā gambhīr hai.} / सर, प्रॉब्लम सीरियस है। {sar, prôblam sīriyas hai.} | Tuan, masalahnya serius. (bernuansa Urdu) | जनाब, मसला, dan संगीन berasal dari Urdu; pilihan lain Sanskerta atau Hinglish. | janāb, maslā saṃgīn hai.`,

    "Alaṅkār dalam sastra dan pidato": `
उसके दाँत मोती-___ चमकते हैं। | से {se} | सा {sā} / सी {sī} | Giginya berkilau bagai mutiara. (उपमा) | Penanda perumpamaan -सा menjadi -से untuk kata maskulin jamak seperti दाँत. | uske dāṃt motī-se chamakte haiṃ.
उसकी आवाज़ कोयल ___ मीठी है। | जैसी {jaisī} | जैसा {jaisā} / से {se} | Suaranya merdu seperti burung koel. (उपमा) | जैसा mengikuti gender yang dibandingkan; आवाज़ feminin, jadi जैसी. | uskī āvāz koyal jaisī mīṭhī hai.
शिक्षक ज्ञान का ___ है। | दीपक {dīpak} | दीपक-सा {dīpak-sā} / दीपक जैसा {dīpak jaisā} | Guru adalah pelita ilmu. (रूपक) | रूपक menyamakan langsung tanpa penanda; -सा dan जैसा menjadikannya उपमा. | shikṣak jñān kā dīpak hai.
नदी चाँदी-___ चमक रही है। | सी {sī} | सा {sā} / से {se} | Sungai itu berkilau bagai perak. (उपमा) | नदी feminin, jadi penanda perumpamaannya -सी. | nadī chāṃdī-sī chamak rahī hai.
? | चंचल चिड़िया चहक रही है। {chaṃchal chiṛiyā chahak rahī hai.} | नटखट चिड़िया गा रही है। {naṭkhaṭ chiṛiyā gā rahī hai.} / चंचल पक्षी गा रहा है। {chaṃchal pakṣī gā rahā hai.} | Burung kecil yang lincah itu berkicau. (अनुप्रास: bunyi च berulang) | अनुप्रास mengulang bunyi awal yang sama: च pada चंचल, चिड़िया, चहक. | chaṃchal chiṛiyā chahak rahī hai.
? | बच्चे का चेहरा चाँद-सा गोल है। {bachche kā chehrā chāṃd-sā gol hai.} | बच्चे का चेहरा चाँद-सी गोल है। {bachche kā chehrā chāṃd-sī gol hai.} / बच्चे का चेहरा चाँद से गोल है। {bachche kā chehrā chāṃd se gol hai.} | Wajah anak itu bulat seperti bulan. (उपमा) | चेहरा maskulin, jadi -सा; चाँद से berarti 'lebih bulat daripada bulan'. | bachche kā chehrā chāṃd-sā gol hai.`,

    "Kata ganti आप, तुम, तू": `
आप भारतीय ___? | हैं {haiṃ} | है {hai} / हो {ho} | Apakah Anda orang India? | आप selalu memakai हैं, walaupun lawan bicaranya hanya satu orang. | āp bhāratīya haiṃ?
तुम मेरे अच्छे दोस्त ___। | हो {ho} | है {hai} / हूँ {hūṃ} | Kamu teman baikku. | तुम (akrab) berpasangan dengan हो. | tum mere achchhe dost ho.
___ कैसी हैं, दादी जी? | आप {āp} | तुम {tum} / तू {tū} | Apa kabar, Nenek? | Kepada orang yang lebih tua dipakai आप, dan हैं hanya cocok dengan आप. | āp kaisī haiṃ, dādī jī?
क्या तुम चाय ___? | पीते हो {pīte ho} | पीता है {pītā hai} / पीते हैं {pīte haiṃ} | Apakah kamu (lk) minum teh? | तुम memakai kata kerja berakhiran -te dan kata kerja bantu हो. | kyā tum chāy pīte ho?
? | आप बहुत अच्छा गाते हैं। {āp bahut achchhā gāte haiṃ.} | आप बहुत अच्छा गाता है। {āp bahut achchhā gātā hai.} / आप बहुत अच्छा गाते हो। {āp bahut achchhā gāte ho.} | Anda (lk) bernyanyi dengan sangat bagus. | आप memakai bentuk jamak: -te haiṃ. | āp bahut achchhā gāte haiṃ.
? | तुम कितने साल के हो? {tum kitne sāl ke ho?} | तुम कितने साल के हैं? {tum kitne sāl ke haiṃ?} / तुम कितने साल के है? {tum kitne sāl ke hai?} | Kamu (lk) umur berapa? | तुम selalu berpasangan dengan हो, bukan हैं atau है. | tum kitne sāl ke ho?`,

    "Bentuk jamak: लड़के, किताबें": `
कमरे में चार ___ हैं। | कुर्सियाँ {kursiyāṃ} | कुर्सियों {kursiyoṃ} / कुर्सी-कुर्सी {kursī-kursī} | Ada empat kursi di dalam kamar. | Feminin berakhiran -ī menjadi -iyāṃ; jamak tidak dibentuk dengan pengulangan. | kamre meṃ chār kursiyāṃ haiṃ.
मेरे तीन ___ हैं। | भाई {bhāī} | भाइयाँ {bhāiyāṃ} / भाईयें {bhāīyeṃ} | Saya punya tiga saudara laki-laki. | Maskulin yang tidak berakhiran -ā, seperti भाई, tidak berubah dalam jamak. | mere tīn bhāī haiṃ.
बाज़ार में बहुत ___ हैं। | दुकानें {dukāneṃ} | दुकानों {dukānoṃ} / दुकानियाँ {dukāniyāṃ} | Di pasar ada banyak toko. | Feminin yang tidak berakhiran -ī mendapat -eṃ: दुकान → दुकानें. | bāzār meṃ bahut dukāneṃ haiṃ.
पार्क में पाँच ___ खेल रहे हैं। | लड़के {laṛke} | लड़का {laṛkā} / लड़कों {laṛkoṃ} | Lima anak laki-laki sedang bermain di taman. | Maskulin berakhiran -ā menjadi -e dalam jamak. | pārk meṃ pāṃch laṛke khel rahe haiṃ.
? | मेरी दो बहनें हैं। {merī do bahaneṃ haiṃ.} | मेरी दो बहनियाँ हैं। {merī do bahaniyāṃ haiṃ.} / मेरी दो बहन-बहन हैं। {merī do bahan-bahan haiṃ.} | Saya punya dua saudara perempuan. | बहन feminin dan tidak berakhiran -ī, jadi jamaknya बहनें. | merī do bahaneṃ haiṃ.
? | ये केले बहुत मीठे हैं। {ye kele bahut mīṭhe haiṃ.} | ये केला बहुत मीठे हैं। {ye kelā bahut mīṭhe haiṃ.} / ये केले-केले बहुत मीठे हैं। {ye kele-kele bahut mīṭhe haiṃ.} | Pisang-pisang ini sangat manis. | केला menjadi केले dalam jamak; bahasa Hindi tidak memakai kata ulang untuk jamak. | ye kele bahut mīṭhe haiṃ.`,

    "Kepemilikan: का, की, के": `
यह अनिल ___ बहन है। | की {kī} | का {kā} / के {ke} | Ini saudara perempuan Anil. | Gender pemilik tidak berpengaruh; बहन feminin, jadi की. | yah Anil kī bahan hai.
मेरी दोस्त ___ भाई डॉक्टर है। | का {kā} | की {kī} / के {ke} | Saudara laki-laki teman (perempuan) saya seorang dokter. | भाई maskulin tunggal, jadi का, walaupun pemiliknya perempuan. | merī dost kā bhāī ḍôkṭar hai.
ये ___ बच्चे हैं। | मेरे {mere} | मेरा {merā} / मेरी {merī} | Ini anak-anak saya. | बच्चे maskulin jamak, jadi bentuknya मेरे. | ye mere bachche haiṃ.
___ पत्नी अध्यापिका है। | उसकी {uskī} | उसका {uskā} / उसके {uske} | Istrinya seorang guru. | पत्नी feminin, jadi bentuk miliknya उसकी. | uskī patnī adhyāpikā hai.
? | यह मेरे पिता का कमरा है। {yah mere pitā kā kamrā hai.} | यह मेरा पिता का कमरा है। {yah merā pitā kā kamrā hai.} / यह कमरा का मेरे पिता है। {yah kamrā kā mere pitā hai.} | Ini kamar ayah saya. | Pemilik ditaruh di depan; sebelum का, मेरा berubah menjadi मेरे. | yah mere pitā kā kamrā hai.
? | मेरी माँ की गाड़ी लाल है। {merī māṃ kī gāṛī lāl hai.} | मेरी माँ का गाड़ी लाल है। {merī māṃ kā gāṛī lāl hai.} / गाड़ी की मेरी माँ लाल है। {gāṛī kī merī māṃ lāl hai.} | Mobil ibu saya berwarna merah. | गाड़ी feminin, jadi की; pemilik (मेरी माँ) diletakkan sebelum bendanya. | merī māṃ kī gāṛī lāl hai.`,

    "Meminta dengan sopan: दीजिए": `
कृपया मुझे पानी ___। | दीजिए {dījiye} | देइए {deiye} / दे {de} | Tolong beri saya air. (sopan) | देना tidak beraturan: bentuk sopannya दीजिए, bukan देइए. | kṛpayā mujhe pānī dījiye.
कृपया थोड़ा और चावल ___। | लाइए {lāiye} | लाओ {lāo} / लाता {lātā} | Tolong bawakan sedikit nasi lagi. (sopan, kepada pelayan) | Permintaan sopan memakai -iye; लाओ hanya untuk teman. | kṛpayā thoṛā aur chāval lāiye.
आप यह मिठाई ज़रूर ___। | लीजिए {lījiye} | लो {lo} / लेइए {leiye} | Silakan cicipi manisan ini. (kepada tamu) | लेना tidak beraturan: bentuk sopannya लीजिए; लो tidak cocok dengan आप. | āp yah miṭhāī zarūr lījiye.
कृपया खाने में मिर्च कम ___। | कीजिए {kījiye} | करो {karo} / कर {kar} | Tolong kurangi cabai di makanan saya. (sopan) | करना tidak beraturan: bentuk sopannya कीजिए; करो dan कर terlalu akrab. | kṛpayā khāne meṃ mirch kam kījiye.
? | कृपया एक कॉफ़ी और दीजिए। {kṛpayā ek kôfī aur dījiye.} | कृपया एक कॉफ़ी और देइए। {kṛpayā ek kôfī aur deiye.} / कृपया एक कॉफ़ी और दे। {kṛpayā ek kôfī aur de.} | Tolong beri satu kopi lagi. (sopan) | Bentuk sopan देना adalah दीजिए; दे adalah perintah kasar untuk तू. | kṛpayā ek kôfī aur dījiye.
? | बैठिए, खाना खाइए। {baiṭhiye, khānā khāiye.} | बैठो, खाना खाइए। {baiṭho, khānā khāiye.} / बैठिए, खाना खाओ। {baiṭhiye, khānā khāo.} | Silakan duduk dan makan. (sopan, kepada tamu) | Dalam satu kalimat sopan, semua perintah memakai -iye secara konsisten. | baiṭhiye, khānā khāiye.`,

    "Jam dan hari: बजे dan को": `
ट्रेन आठ ___ आएगी। | बजे {baje} | घंटे {ghaṇṭe} / समय {samay} | Kereta akan datang pukul delapan. | Titik waktu (pukul) memakai बजे; घंटे berarti jam sebagai lama waktu. | ṭren āṭh baje āegī.
हम रविवार ___ मंदिर जाते हैं। | को {ko} | में {meṃ} / पर {par} | Kami pergi ke kuil pada hari Minggu. | Nama hari diberi को (pada). | ham ravivār ko mandir jāte haiṃ.
मेरी क्लास ___ चार बजे शुरू होती है। | साढ़े {sāṛhe} | आधा {ādhā} / डेढ़ {ḍeṛh} | Kelas saya mulai pukul 04.30 (setengah lima). | साढ़े चार berarti empat lebih setengah; setengahnya ditambahkan, bukan dikurangkan. | merī klās sāṛhe chār baje shurū hotī hai.
अभी ___ बजे हैं? | कितने {kitne} | कितना {kitnā} / कब {kab} | Sekarang jam berapa? | Jam ditanyakan dengan कितने बजे, karena बजे berbentuk jamak. | abhī kitne baje haiṃ?
? | मैं ढाई बजे घर पहुँचूँगा। {maiṃ ḍhāī baje ghar pahuṃchūṃgā.} | मैं साढ़े दो बजे घर पहुँचूँगा। {maiṃ sāṛhe do baje ghar pahuṃchūṃgā.} / मैं दो आधा बजे घर पहुँचूँगा। {maiṃ do ādhā baje ghar pahuṃchūṃgā.} | Saya (lk) akan sampai di rumah pukul 02.30. | Pukul 2.30 punya kata khusus ढाई; साढ़े tidak dipakai untuk satu dan dua. | maiṃ ḍhāī baje ghar pahuṃchūṃgā.
? | दफ़्तर शुक्रवार को बंद रहता है। {daftar shukravār ko band rahtā hai.} | दफ़्तर शुक्रवार में बंद रहता है। {daftar shukravār meṃ band rahtā hai.} / दफ़्तर को शुक्रवार बंद रहता है। {daftar ko shukravār band rahtā hai.} | Kantor tutup pada hari Jumat. | को ditaruh setelah nama hari: शुक्रवार को. | daftar shukravār ko band rahtā hai.`,

    "Letak: के पास, के सामने, के पीछे": `
अस्पताल स्कूल ___ पास है। | के {ke} | का {kā} / की {kī} | Rumah sakit ada di dekat sekolah. | Postposisi majemuk selalu memakai के: के पास. | aspatāl skūl ke pās hai.
दुकान मंदिर के ___ है। | सामने {sāmne} | पीछे {pīchhe} / पास {pās} | Toko itu ada di depan kuil. | के सामने berarti di depan; के पीछे di belakang, के पास di dekat. | dukān mandir ke sāmne hai.
बिल्ली मेज़ के ___ है। | नीचे {nīche} | ऊपर {ūpar} / अंदर {aṃdar} | Kucing ada di bawah meja. | के नीचे berarti di bawah; के ऊपर di atas, के अंदर di dalam. | billī mez ke nīche hai.
बस स्टॉप ___ सामने है। | आपके {āpke} | आप {āp} / आपका {āpkā} | Halte bus ada di depan Anda. | Kata ganti sebelum सामने memakai bentuk -के: आपके सामने. | bas sṭôp āpke sāmne hai.
? | पार्क होटल के पीछे है। {pārk hoṭal ke pīchhe hai.} | पार्क पीछे होटल के है। {pārk pīchhe hoṭal ke hai.} / पार्क होटल पीछे है। {pārk hoṭal pīchhe hai.} | Taman ada di belakang hotel. | Kata letak ditaruh setelah kata bendanya, dan के tidak boleh dihilangkan. | pārk hoṭal ke pīchhe hai.
? | मेरा घर बाज़ार के पास है। {merā ghar bāzār ke pās hai.} | मेरा घर पास बाज़ार के है। {merā ghar pās bāzār ke hai.} / मेरा घर बाज़ार का पास है। {merā ghar bāzār kā pās hai.} | Rumah saya dekat pasar. | Urutannya kata benda + के पास, bukan 'dekat pasar' seperti bahasa Indonesia. | merā ghar bāzār ke pās hai.`,

    "Sedang berlangsung: रहा है": `
सीता अभी सो ___ है। | रही {rahī} | रहा {rahā} / रहे {rahe} | Sita sedang tidur sekarang. | रहा mengikuti gender subjek; Sita perempuan, jadi रही. | Sītā abhī so rahī hai.
हम बस का इंतज़ार कर ___ हैं। | रहे {rahe} | रहा {rahā} / रहता {rahtā} | Kami sedang menunggu bus. | Subjek jamak हम memakai रहे हैं. | ham bas kā intazār kar rahe haiṃ.
बाहर बारिश हो ___ है। | रही {rahī} | रहा {rahā} / रहे {rahe} | Di luar sedang hujan. | बारिश feminin, jadi हो रही है. | bāhar bārish ho rahī hai.
मैं अभी काम ___ रहा हूँ। | कर {kar} | करता {kartā} / करना {karnā} | Saya (lk) sedang bekerja sekarang. | Sebelum रहा, kata kerja memakai batang tanpa akhiran: कर, bukan करता. | maiṃ abhī kām kar rahā hūṃ.
? | देखो, वह लड़का दौड़ रहा है। {dekho, vah laṛkā dauṛ rahā hai.} | देखो, वह लड़का दौड़ता है। {dekho, vah laṛkā dauṛtā hai.} / देखो, वह लड़का दौड़ रहा। {dekho, vah laṛkā dauṛ rahā.} | Lihat, anak laki-laki itu sedang berlari. | 'Sedang' memakai रहा है; दौड़ता है berarti kebiasaan, dan है tidak boleh hilang. | dekho, vah laṛkā dauṛ rahā hai.
? | पिताजी अख़बार पढ़ रहे हैं। {pitājī akhbār paṛh rahe haiṃ.} | पिताजी अख़बार पढ़ रहा हैं। {pitājī akhbār paṛh rahā haiṃ.} / पिताजी अख़बार पढ़ रहे है। {pitājī akhbār paṛh rahe hai.} | Ayah sedang membaca koran. | Untuk ayah (hormat) dipakai bentuk jamak lengkap: रहे हैं. | pitājī akhbār paṛh rahe haiṃ.`,

    "Suka dan butuh: मुझे पसंद है": `
___ फ़िल्में देखना पसंद है। | मुझे {mujhe} | मैं {maiṃ} / मेरा {merā} | Saya suka menonton film. | Dengan पसंद, orang yang suka memakai bentuk मुझे, bukan मैं. | mujhe filmeṃ dekhnā pasand hai.
क्या ___ चाय पसंद है? | आपको {āpko} | आप {āp} / आपका {āpkā} | Apakah Anda suka teh? | आप + को menjadi आपको, bentuk yang dipakai dengan पसंद. | kyā āpko chāy pasand hai?
मुझे ये जूते बहुत पसंद ___। | हैं {haiṃ} | हूँ {hūṃ} / हो {ho} | Saya sangat suka sepatu-sepatu ini. | Kata kerja mengikuti benda yang disukai (ये जूते, jamak), bukan orang yang suka. | mujhe ye jūte bahut pasand haiṃ.
उसे एक नया फ़ोन ___। | चाहिए {chāhie} | चाहता {chāhtā} / चाहे {chāhe} | Dia butuh ponsel baru. | 'Butuh' memakai pola उसे + benda + चाहिए. | use ek nayā fon chāhie.
? | हमें तैरना पसंद है। {hameṃ tairnā pasand hai.} | हम तैरना पसंद है। {ham tairnā pasand hai.} / हमें तैरना पसंद हैं। {hameṃ tairnā pasand haiṃ.} | Kami suka berenang. | हम berubah menjadi हमें; kegiatan (तैरना) dihitung tunggal, jadi है. | hameṃ tairnā pasand hai.
? | मुझे थोड़ा पानी चाहिए। {mujhe thoṛā pānī chāhie.} | मैं थोड़ा पानी चाहिए। {maiṃ thoṛā pānī chāhie.} / मुझे थोड़ा पानी चाहिए हूँ। {mujhe thoṛā pānī chāhie hūṃ.} | Saya butuh sedikit air. | Dengan चाहिए, orangnya memakai मुझे dan tidak ada हूँ. | mujhe thoṛā pānī chāhie.`,
  },
};

export default data;
