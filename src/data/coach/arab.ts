import type { CoachFile } from "./types";

/** Trik guru les bahasa arab. */
const data: CoachFile = {
  intro: {
    'Kalimat tanpa "adalah"': {
      analogy:
        "Seperti status WhatsApp 'Aku capek', kalimat Arab cukup menyebut siapa lalu keadaannya. Kata 'adalah' tidak perlu dicari, memang tidak ada.",
      formula: "S + P",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya pelajar.",
        "Tandai bagiannya: saya (S), pelajar (P).",
        "Ganti tiap kata dengan bahasa Arab, urutannya tetap: أَنَا طَالِبٌ.",
        "Kata sifat juga ditaruh setelah bendanya: بَيْتٌ كَبِيرٌ, rumah besar.",
      ],
      parse: `أَنَا ~ anā : S / طَالِبٌ ~ ṭālib : P : tanpa "adalah" => Saya : S / pelajar : P
الْبَيْتُ ~ al-baytu : S : ال = itu / كَبِيرٌ ~ kabīr : P => Rumah itu : S / besar : P`,
    },
    "Setiap kata benda punya jenis kelamin": {
      analogy:
        "Anggap ة seperti pita rambut. Kata yang memakainya biasanya feminin, dan kata sifat atau kata kerja di dekatnya ikut menyesuaikan.",
      formula: "kata maskulin + ة",
      steps: [
        "Lihat ujung kata bendanya: ada ة? Biasanya feminin.",
        "Pelajar laki-laki طَالِبٌ, pelajar perempuan tinggal tambah ة: طَالِبَةٌ.",
        "Pilih kata ganti yang cocok: هُوَ untuk dia laki-laki, هِيَ untuk dia perempuan.",
      ],
      parse: `هُوَ ~ huwa : S : dia (lk) / طَالِبٌ ~ ṭālib : P => Dia : S / pelajar : P
هِيَ ~ hiya : S : dia (pr) / طَالِبَةٌ ~ ṭāliba : P : ة penanda feminin => Dia : S / pelajar : P`,
    },
    "Kata kerja berubah menurut pelaku": {
      analogy:
        "Awalan kata kerja Arab itu seperti nama pengirim di chat grup. Dari أ, ت, atau ي saja kamu sudah tahu siapa pelakunya.",
      formula: "أ / ت / ي + kata kerja",
      steps: [
        "Tentukan pelakunya: saya, kamu, atau dia?",
        "Pasang awalannya: أ untuk saya, ت untuk kamu (lk), ي untuk dia (lk).",
        "Di kalimat kata kerja, P biasanya di depan, baru S lalu O. Bahasa Indonesia justru S dulu.",
      ],
      parse: `يَكْتُبُ ~ yaktubu : P : ي = dia (lk) / أَحْمَدُ ~ aḥmadu : S / كِتَابًا ~ kitāban : O => Ahmad : S / menulis : P / buku : O
أَكْتُبُ ~ aktubu : P : أ = saya => (Saya) : S : tidak diucapkan / menulis : P`,
    },
    'ال berarti "itu" atau "tersebut"': {
      analogy:
        "ال itu seperti jari yang menunjuk. بَيْتٌ cuma 'sebuah rumah', tapi begitu ditunjuk jadi الْبَيْتُ, rumah itu yang sudah kita kenal.",
      formula: "ال + benda",
      steps: [
        "Benda yang belum jelas yang mana? Tanpa ال: كِتَابٌ, sebuah buku.",
        "Benda yang sudah jelas? Tempel ال di depan: الْكِتَابُ, buku itu.",
        "Di kalimat, S biasanya pakai ال, P tanpa ال.",
      ],
      parse: `الْكِتَابُ ~ al-kitābu : S : ال = itu / جَدِيدٌ ~ jadīd : P : tanpa ال => Buku itu : S / baru : P`,
    },
  },
  topics: {
    "Kalimat tanpa 'adalah'": {
      analogy:
        "Kalimat nominal Arab itu seperti tulisan di papan pengumuman: 'Kantin tutup'. Sebut bendanya, lalu keadaannya, tanpa 'adalah'.",
      formula: "ال + S + P",
      steps: [
        "Sebut S dengan ال: الْبَيْتُ, rumah itu.",
        "Sambung P tanpa ال: كَبِيرٌ, besar.",
        "Kalau P ikut diberi ال, hasilnya cuma frasa 'rumah besar itu', belum kalimat.",
      ],
      parse: `الْبَيْتُ ~ al-baytu : S / كَبِيرٌ ~ kabīr : P : tanpa ال => Rumah itu : S / besar : P
الْبَيْتُ الْكَبِيرُ ~ al-baytu al-kabīr : S : masih frasa / جَمِيلٌ ~ jamīl : P => Rumah besar itu : S / indah : P`,
    },
    "Maskulin dan feminin": {
      analogy:
        "Mirip baju couple waktu kondangan: kalau kata bendanya pakai ة, kata sifatnya ikut pakai ة supaya serasi.",
      formula: "S + ة + P + ة",
      steps: [
        "Cek kata bendanya: berakhiran ة? Feminin.",
        "Hafalkan juga yang feminin tanpa ة, misalnya شَمْسٌ (matahari).",
        "Kalau bendanya feminin, kata sifatnya diberi ة.",
      ],
      parse: `السَّيَّارَةُ ~ as-sayyāra : S : feminin / صَغِيرَةٌ ~ ṣaghīra : P : ikut feminin => Mobil itu : S / kecil : P
الشَّمْسُ ~ ash-shams : S : feminin tanpa ة / حَارَّةٌ ~ ḥārra : P => Matahari : S / panas : P`,
    },
    "Kata sandang ال": {
      analogy:
        "Anggap ال seperti kata 'si' waktu ngobrol: 'ada kucing', lalu 'si kucing tadi'. Benda yang baru muncul tanpa ال, yang sudah dikenal pakai ال.",
      formula: "ال + benda",
      steps: [
        "Disebut pertama kali? Tanpa ال: بَيْتٌ, sebuah rumah.",
        "Disebut lagi atau sudah jelas? Pakai ال: الْبَيْتُ.",
        "Bicara hal umum seperti 'suka teh'? Bahasa Arab tetap pakai ال.",
      ],
      parse: `هٰذَا ~ hādhā : S / بَيْتٌ ~ bayt : P : tanpa ال = sebuah => Ini : S / (sebuah) rumah : P
أُحِبُّ ~ uḥibbu : P : أ = saya / الشَّايَ ~ ash-shāy : O : ال untuk hal umum => (Saya) : S : tidak diucapkan / suka : P / teh : O`,
    },
    "Akar tiga huruf": {
      analogy:
        "Akar tiga huruf itu seperti adonan kue yang dicetak di cetakan berbeda. Adonan ك ت ب bisa jadi 'buku', 'penulis', atau 'kantor'.",
      formula: "akar + pola",
      steps: [
        "Cari tiga huruf akarnya: ك ت ب, berhubungan dengan menulis.",
        "Lihat polanya: فَاعِل untuk pelaku, مَفْعَل untuk tempat.",
        "Gabungkan: كَاتِب berarti penulis, مَكْتَب berarti kantor.",
      ],
      parse: `أَبِي ~ abī : S / كَاتِبٌ ~ kātib : P : pola فَاعِل = pelaku => Ayah saya : S / penulis : P
يَعْمَلُ ~ yaʿmalu : P / أَبِي ~ abī : S / فِي الْمَكْتَبِ ~ fī al-maktab : K : pola مَفْعَل = tempat => Ayah saya : S / bekerja : P / di kantor : K`,
    },
    "Bilangan 3–10: gender terbalik": {
      analogy:
        "Anggap angka 3 sampai 10 seperti kutub magnet yang selalu berlawanan. Bendanya maskulin, angkanya pakai ة. Bendanya feminin, angkanya lepas ة.",
      formula: "angka + benda jamak",
      steps: [
        "Lihat bentuk tunggal bendanya: كِتَاب maskulin, تُفَّاحَة feminin.",
        "Balik gendernya untuk angka: maskulin pakai ثَلَاثَة, feminin pakai ثَلَاث.",
        "Taruh bendanya sesudah angka, dalam bentuk jamak.",
      ],
      parse: `قَرَأْتُ ~ qaraʾtu : P : تُ = saya / ثَلَاثَةَ كُتُبٍ ~ thalāthata kutub : O : ada ة karena كِتَاب maskulin => (Saya) : S : tidak diucapkan / membaca : P / tiga buku : O
اِشْتَرَيْتُ ~ ishtaraytu : P / خَمْسَ تُفَّاحَاتٍ ~ khams tuffāḥāt : O : tanpa ة karena تُفَّاحَة feminin => (Saya) : S : tidak diucapkan / membeli : P / lima buah apel : O`,
    },
    "Akhiran kepemilikan: ـي, ـك, ـه, ـها": {
      analogy:
        "Akhiran ini seperti stiker nama di botol minum, ditempel langsung di bendanya. بَيْت ditempel ـي jadi بَيْتِي, rumahku.",
      formula: "benda + ـي / ـكَ / ـهُ / ـهَا",
      steps: [
        "Ambil kata bendanya, tanpa ال.",
        "Tempel akhiran pemilik: ـي saya, ـكَ kamu (lk), ـكِ kamu (pr), ـهُ dia (lk), ـهَا dia (pr).",
        "Berakhiran ة? Ubah jadi ت dulu: زَوْجَة jadi زَوْجَتِي.",
      ],
      parse: `هٰذِهِ ~ hādhihi : S / أُمِّي ~ ummī : P : ـي = saya => Ini : S / ibu saya : P
زَوْجُهَا ~ zawjuhā : S : ـهَا = dia (pr) / طَبِيبٌ ~ ṭabīb : P => Suaminya : S / (seorang) dokter : P`,
    },
    "Iḍāfa: كوب شاي dan قائمة الطعام": {
      analogy:
        "Iḍāfa itu seperti gerbong kereta yang digandeng. Gerbong depan tidak boleh pasang ال, cuma gerbong paling belakang yang menentukan 'itu' atau tidak.",
      formula: "benda tanpa ال + benda",
      steps: [
        "Urutannya sama dengan bahasa Indonesia: 'restoran' dulu, baru 'hotel'.",
        "Jangan beri ال pada kata pertama.",
        "Kata pertama berakhiran ة? Bacanya -at: قَائِمَةُ الطَّعَامِ, qāʾimat aṭ-ṭaʿām.",
      ],
      parse: `مَطْعَمُ الْفُنْدُقِ ~ maṭʿam al-funduq : S : kata pertama tanpa ال / مُغْلَقٌ ~ mughlaq : P => Restoran hotel itu : S / tutup : P
أُرِيدُ ~ urīdu : P / كُوبَ شَايٍ ~ kūb shāy : O : tanpa ال = segelas => (Saya) : S : tidak diucapkan / mau : P / segelas teh : O`,
    },
    "Menyebut jam: الساعة الثالثة": {
      analogy:
        "Jam Arab itu seperti nomor antrean: bukan 'jam tiga', tapi 'jam yang ketiga'. Karena سَاعَة feminin, angka urutannya juga feminin.",
      formula: "السَّاعَةُ + angka urutan",
      steps: [
        "Mulai dengan السَّاعَةُ (jam).",
        "Pakai angka urutan feminin ber-ال: الثَّالِثَةُ, الْخَامِسَةُ. Jam satu: الْوَاحِدَةُ.",
        "Setengah? Tambah وَالنِّصْفُ ke jam yang sudah lewat: setengah enam = الْخَامِسَةُ وَالنِّصْفُ.",
      ],
      parse: `السَّاعَةُ ~ as-sāʿa : S / الْخَامِسَةُ وَالنِّصْفُ ~ al-khāmisa wa-n-niṣf : P : = setengah enam => Jam : S / setengah enam : P
يَبْدَأُ ~ yabdaʾu : P / الدَّرْسُ ~ ad-dars : S / فِي السَّاعَةِ التَّاسِعَةِ ~ fī as-sāʿa at-tāsiʿa : K => Pelajaran : S / dimulai : P / pukul sembilan : K`,
    },
    "Kalimat perintah dan larangan: اذهب, لا تذهب": {
      analogy:
        "Bikin perintah itu seperti memotong kepala kata kerja: تَذْهَبُ dibuang ت-nya, lalu diberi ا di depan, jadi اِذْهَبْ. Larangan tidak dipotong, cukup diberi لَا.",
      formula: "لَا + kata kerja kini",
      steps: [
        "Mulai dari kata kerja kini untuk 'kamu': تَذْهَبُ.",
        "Perintah: buang ت, tambah ا di depan, ujungnya dimatikan: اِذْهَبْ.",
        "Larangan: jangan pakai bentuk perintah. Pakai لَا + kata kerja kini: لَا تَذْهَبْ.",
      ],
      parse: `اِنْعَطِفْ ~ inʿaṭif : P : perintah (lk) / يَمِينًا ~ yamīnan : K / عِنْدَ الْإِشَارَةِ ~ ʿinda al-ishāra : K => (Kamu) : S : tidak diucapkan / belok : P / kanan : K / di lampu lalu lintas : K
لَا تَعْبُرُوا ~ lā taʿburū : P : larangan, banyak orang / الشَّارِعَ ~ ash-shāriʿ : O / هُنَا ~ hunā : K => Jangan menyeberangi : P / jalan : O / di sini : K`,
    },
    "Kata tunjuk: هذا, هذه, ذلك, تلك": {
      analogy:
        "Pakai patokan tangan: هٰذَا dan هٰذِهِ untuk yang bisa kamu sentuh, ذٰلِكَ dan تِلْكَ untuk yang jauh di seberang. Lalu sesuaikan dengan gender bendanya.",
      formula: "هٰذَا + ال + benda",
      steps: [
        "Dekat atau jauh? هٰذَا atau هٰذِهِ untuk 'ini', ذٰلِكَ atau تِلْكَ untuk 'itu'.",
        "Cek gendernya: maskulin هٰذَا dan ذٰلِكَ, feminin هٰذِهِ dan تِلْكَ.",
        "Mau bilang 'kemeja ini'? Beri ال pada bendanya: هٰذَا الْقَمِيصُ. Tanpa ال artinya 'ini kemeja'.",
      ],
      parse: `هٰذَا الْقَمِيصُ ~ hādhā al-qamīṣ : S : هٰذَا + ال = kemeja ini / جَمِيلٌ ~ jamīl : P => Kemeja ini : S / bagus : P
تِلْكَ السَّيَّارَةُ ~ tilka as-sayyāra : S : تِلْكَ untuk feminin / غَالِيَةٌ ~ ghāliya : P => Mobil itu : S / mahal : P`,
    },
    "Kata kerja kini: أدرس, تدرس, يدرس": {
      analogy:
        "Awalan kata kerja kini itu seperti nomor punggung pemain bola. Begitu lihat أ, ت, ي, atau ن, kamu langsung tahu pelakunya, jadi kata gantinya boleh tidak disebut.",
      formula: "awalan + kata kerja",
      steps: [
        "Pilih awalan pelaku: أَ saya, تَ kamu (lk), يَ dia (lk), نَ kami.",
        "Kamu perempuan? Pakai تَ ditambah akhiran ـِينَ: تَدْرُسِينَ.",
        "Mau menyangkal? Taruh لَا di depan kata kerjanya.",
      ],
      parse: `أَعْمَلُ ~ aʿmalu : P : أ = saya / فِي مَكْتَبٍ ~ fī maktab : K / كُلَّ يَوْمٍ ~ kull yawm : K => (Saya) : S : tidak diucapkan / bekerja : P / di kantor : K / setiap hari : K
لَا يَنَامُ ~ lā yanāmu : P : لَا = tidak / أَخِي ~ akhī : S / مُبَكِّرًا ~ mubakkiran : K => Saudara laki-laki saya : S / tidak tidur : P / cepat : K`,
    },
    "Suka dan ingin: أحب, أريد أن": {
      analogy:
        "Anggap أَنْ seperti lem di antara dua kata kerja. Bahasa Indonesia boleh langsung 'ingin menonton', bahasa Arab harus direkatkan dulu: أُرِيدُ أَنْ أُشَاهِدَ.",
      formula: "أُرِيدُ + أَنْ + P",
      steps: [
        "Suka sesuatu? أُحِبُّ + kata benda ber-ال: أُحِبُّ السِّبَاحَةَ.",
        "Ingin melakukan sesuatu? أُرِيدُ + أَنْ + kata kerja kini.",
        "Kedua kata kerja ikut pelakunya: نُرِيدُ أَنْ نُشَاهِدَ untuk 'kami'.",
      ],
      parse: `نُرِيدُ أَنْ نُشَاهِدَ ~ nurīdu an nushāhida : P : أَنْ wajib ada / فِيلْمًا ~ fīlman : O => (Kami) : S : tidak diucapkan / ingin menonton : P / film : O
تُحِبُّ ~ tuḥibbu : P / أُخْتِي ~ ukhtī : S / الطَّبْخَ ~ aṭ-ṭabkh : O : kata benda ber-ال => Saudara perempuan saya : S / suka : P / memasak : O`,
    },
    // A2–B1
    "Kata kerja lampau (al-māḍī)": {
      analogy:
        "Kata kerja lampau Arab itu seperti struk belanja yang sudah dicetak: bentuk dasarnya كَتَبَ, lalu ujungnya distempel nama pembayarnya. ـتُ untuk saya, ـنَا untuk kami, ـتْ untuk dia perempuan.",
      formula: "P + akhiran pelaku + K",
      steps: [
        "Ambil bentuk dasar 'dia (lk)': ذَهَبَ, pergi.",
        "Tempel akhiran pelaku di ujungnya: ـتُ saya, ـتَ kamu (lk), ـنَا kami, ـتْ dia (pr).",
        "Jangan pakai bentuk dasar untuk semua orang. Bukan نَحْنُ شَرِبَ, tapi شَرِبْنَا.",
      ],
      parse: `ذَهَبْتُ ~ dhahabtu : P : ـتُ = saya / إِلَى السُّوقِ ~ ilā as-sūq : K => (Saya) : S : tidak diucapkan / pergi : P / ke pasar : K
زُرْنَا ~ zurnā : P : ـنَا = kami / الْمَتْحَفَ ~ al-matḥaf : O / أَمْسِ ~ ams : K => (Kami) : S : tidak diucapkan / mengunjungi : P / museum : O / kemarin : K`,
    },
    "Negasi: لا, لم, dan ليس": {
      analogy:
        "Anggap tiga kata ini seperti tiga kunci untuk tiga pintu: لَا untuk kata kerja sekarang, لَمْ untuk kejadian yang sudah lewat, لَيْسَ untuk kalimat tanpa kata kerja. Salah kunci, pintunya tidak terbuka.",
      formula: "لَمْ + P (bentuk kini) + K",
      steps: [
        "Lihat kalimatnya: kata kerja kini, kata kerja lampau, atau tanpa kata kerja?",
        "Kini: لَا + kata kerja kini, misalnya لَا أَعْرِفُ.",
        "Lampau: لَمْ + kata kerja bentuk kini yang ujungnya dimatikan: لَمْ أَذْهَبْ. Jangan tulis لَمْ ذَهَبْتُ.",
        "Tanpa kata kerja: pakai لَيْسَ yang ikut subjeknya, misalnya لَسْتُ untuk saya.",
      ],
      parse: `لَمْ أَذْهَبْ ~ lam adhhab : P : لَمْ + bentuk kini = tidak (lampau) / إِلَى الْعَمَلِ ~ ilā al-ʿamal : K / أَمْسِ ~ ams : K => (Saya) : S : tidak diucapkan / tidak pergi : P / ke tempat kerja : K / kemarin : K
لَسْتُ ~ lastu : P : لَيْسَ untuk saya / طَالِبًا ~ ṭāliban : Pel => (Saya) : S : tidak diucapkan / bukan : P / mahasiswa : Pel`,
    },
    "Masa depan dengan سـ dan سوف": {
      analogy:
        "سَـ itu seperti tiket keberangkatan yang ditempel di depan kata kerja, tujuannya besok. سَوْفَ adalah tiket yang sama, cuma dipegang terpisah. Isinya tetap kata kerja bentuk kini.",
      formula: "سَـ / سَوْفَ + P (bentuk kini) + K",
      steps: [
        "Buat kata kerja bentuk kini sesuai pelaku: أُسَافِرُ, saya bepergian.",
        "Tempel سَـ di depannya (سَأُسَافِرُ), atau taruh سَوْفَ sebagai kata terpisah.",
        "'Tidak akan' pakai لَنْ tanpa سَـ: لَنْ أَذْهَبَ. Jangan gabung jadi لَنْ سَأَذْهَبُ.",
      ],
      parse: `سَأُسَافِرُ ~ sa-usāfiru : P : سَـ = akan / غَدًا ~ ghadan : K => (Saya) : S : tidak diucapkan / akan bepergian : P / besok : K
سَوْفَ نَدْرُسُ ~ sawfa nadrusu : P : سَوْفَ = akan / الْعَرَبِيَّةَ ~ al-ʿarabiyya : O => (Kami) : S : tidak diucapkan / akan belajar : P / bahasa Arab : O`,
    },
    "Perbandingan pola أفعل": {
      analogy:
        "Pola أَفْعَلُ itu seperti cetakan yang membuat kata sifat naik level. سَرِيعٌ (cepat) masuk cetakan, keluar أَسْرَعُ (lebih cepat). Kata 'daripada' cukup مِنْ.",
      formula: "S + أَفْعَلُ + مِنْ + pembanding",
      steps: [
        "Cari tiga huruf akar kata sifatnya: سَرِيعٌ, akarnya س ر ع.",
        "Masukkan ke pola أَفْعَلُ: أَسْرَعُ.",
        "Tambah مِنْ + pembanding. Bentuknya tetap walau bendanya feminin, dan jangan tambah أَكْثَرُ.",
      ],
      parse: `الْقِطَارُ ~ al-qiṭār : S / أَسْرَعُ ~ asraʿ : P : pola أَفْعَلُ = lebih / مِنَ الْحَافِلَةِ ~ min al-ḥāfila : K : مِنْ = daripada => Kereta : S / lebih cepat : P / daripada bus : K
أَخِي ~ akhī : S / أَكْبَرُ ~ akbar : P / مِنِّي ~ minnī : K : مِنْ + saya => Saudara laki-laki saya : S / lebih tua : P / daripada saya : K`,
    },
    // B2
    "Pasif: الفعل المبني للمجهول": {
      analogy:
        "Pasif Arab itu seperti ganti seragam, bukan tambah aksesori. كَتَبَ (menulis) cukup diganti vokalnya jadi كُتِبَ (ditulis), dan pelakunya biasanya tidak disebut, seperti berita 'dompet dicuri'.",
      formula: "P (pola fuʿila / yufʿalu) + S + K",
      steps: [
        "Pakai pasif kalau pelakunya tidak penting atau tidak diketahui.",
        "Lampau: ubah vokalnya ke pola fuʿila, كَتَبَ jadi كُتِبَ.",
        "Kini: ubah ke pola yufʿalu, يَكْتُبُ jadi يُكْتَبُ.",
        "Benda yang dikenai jadi S. Pelakunya tidak usah disebut.",
      ],
      parse: `كُتِبَ ~ kutiba : P : pola fuʿila = di- / التَّقْرِيرُ ~ at-taqrīr : S / أَمْسِ ~ ams : K => Laporan itu : S / ditulis : P / kemarin : K
يُعْقَدُ ~ yuʿqadu : P : pola yufʿalu / الِاجْتِمَاعُ ~ al-ijtimāʿ : S / كُلَّ أُسْبُوعٍ ~ kull usbūʿ : K => Rapat : S / diadakan : P / setiap minggu : K`,
    },
    "Kalimat pengandaian: إذا, إن, لو": {
      analogy:
        "Tiga 'kalau' Arab itu seperti ramalan cuaca. إِذَا untuk 'kalau nanti hujan', yang memang mungkin terjadi. لَوْ untuk 'seandainya kemarin aku bawa payung', yang sudah tidak mungkin.",
      formula: "إِذَا + P lampau + K, + P",
      steps: [
        "Syaratnya masih mungkin terjadi? Pakai إِذَا, biasanya dengan kata kerja lampau walau maknanya nanti.",
        "Cuma angan-angan yang tidak nyata? Pakai لَوْ, dan awali jawabannya dengan لَـ.",
        "Jangan pakai لَوْ untuk rencana yang masih mungkin. Itu tugas إِذَا atau إِنْ.",
      ],
      parse: `إِذَا دَرَسْتَ جَيِّدًا ~ idhā darasta jayyidan : K : anak kalimat pengandaian / نَجَحْتَ ~ najaḥta : P : lampau, maknanya nanti => Kalau kamu belajar dengan baik : K / (kamu) : S : tidak diucapkan / akan lulus : P
لَوْ كَانَ عِنْدِي وَقْتٌ ~ law kāna ʿindī waqt : K : pengandaian tidak nyata / لَسَافَرْتُ ~ la-sāfartu : P : لَـ pembuka jawaban / مَعَكَ ~ maʿak : K => Seandainya saya punya waktu : K / (saya) : S : tidak diucapkan / pasti pergi : P / bersamamu : K`,
    },
    "Kata sambung relatif: الذي, التي, الذين": {
      analogy:
        "الَّذِي dan kawan-kawannya seperti gantungan kunci yang warnanya ikut kuncinya: benda maskulin pakai الَّذِي, feminin pakai الَّتِي. Gantungan ini cuma dipasang pada benda yang sudah ber-ال.",
      formula: "S (ال + benda) + الَّذِي + anak kalimat + P",
      steps: [
        "Lihat kata bendanya: sudah ber-ال? Pakai kata sambung. Tanpa ال? Langsung sambung anak kalimatnya.",
        "Pilih sesuai gender dan jumlah: الَّذِي (lk), الَّتِي (pr atau jamak benda), الَّذِينَ (jamak lk).",
        "Jangan tulis رَجُلًا الَّذِي. Benda tanpa ال tidak memakai الَّذِي.",
      ],
      parse: `الزَّمِيلُ الَّذِي سَاعَدَنِي ~ az-zamīl alladhī sāʿadanī : S : الَّذِي karena ال + maskulin / مِنَ الْقَاهِرَةِ ~ min al-qāhira : P => Rekan kerja yang membantu saya : S / berasal dari Kairo : P
رَأَيْتُ ~ raʾaytu : P / رَجُلًا يَقْرَأُ كِتَابًا ~ rajulan yaqraʾu kitāban : O : tanpa ال, jadi tanpa الَّذِي => (Saya) : S : tidak diucapkan / melihat : P / seorang laki-laki yang sedang membaca buku : O`,
    },
    "Kalimat tidak langsung: قال إنّ dan سأل عن/إذا": {
      analogy:
        "Melaporkan ucapan itu seperti meneruskan pesan di grup: 'Dia bilang bahwa…'. Bahasa Arab punya dua 'bahwa': إِنَّ khusus setelah قَالَ, dan أَنَّ setelah kata kerja lain.",
      formula: "قَالَ + إِنَّ + S + P",
      steps: [
        "Setelah قَالَ pakai إِنَّ (kasra). Setelah أَعْلَنَ, ذَكَرَ, dan lainnya pakai أَنَّ (fatḥa).",
        "Sesudah إِنَّ atau أَنَّ harus kata benda atau kata ganti melekat: إِنَّهُ, bukan إِنَّ ذَهَبَ.",
        "Pertanyaan tidak langsung: سَأَلَ + kata tanya, misalnya سَأَلَنِي أَيْنَ أَسْكُنُ.",
      ],
      parse: `قَالَ ~ qāla : P / إِنَّهُ مُتْعَبٌ ~ innahu mutʿab : O : anak kalimat sebagai objek => (Dia) : S : tidak diucapkan / bilang : P / bahwa dia lelah : O
سَأَلَنِي ~ saʾalanī : P : ـنِي = kepada saya / أَيْنَ أَسْكُنُ ~ ayna askun : O : anak kalimat sebagai objek => (Dia) : S : tidak diucapkan / bertanya : P / di mana saya tinggal : O`,
    },
    // C1
    "Masdar dalam gaya resmi": {
      analogy:
        "Masdar itu seperti mengubah kegiatan jadi nama program: 'memperbaiki pendidikan' jadi 'Program Perbaikan Pendidikan'. Kalimatnya jadi padat dan terdengar seperti bahasa kantor.",
      formula: "P + S + O + مِنْ أَجْلِ + masdar + benda",
      steps: [
        "Cari kata kerjanya dulu: حَسَّنَ, memperbaiki.",
        "Ubah jadi masdar: تَحْسِينٌ, perbaikan.",
        "Gandeng dengan bendanya sebagai iḍāfa, kata pertama tanpa ال: تَحْسِينُ التَّعْلِيمِ. Jangan tulis التَّحْسِينُ التَّعْلِيمِ.",
      ],
      parse: `اِتَّخَذَتِ ~ ittakhadhati : P / الْحُكُومَةُ ~ al-ḥukūma : S / إِجْرَاءَاتٍ ~ ijrāʾāt : O / مِنْ أَجْلِ تَحْسِينِ التَّعْلِيمِ ~ min ajl taḥsīn at-taʿlīm : K : تَحْسِين = masdar => Pemerintah : S / mengambil : P / langkah : O / demi perbaikan pendidikan : K
عُقِدَ ~ ʿuqida : P / الْمُؤْتَمَرُ ~ al-muʾtamar : S / بِهَدَفِ تَعْزِيزِ التَّعَاوُنِ ~ bi-hadaf taʿzīz at-taʿāwun : K : masdar setelah بِهَدَفِ => Konferensi : S / diadakan : P / dengan tujuan memperkuat kerja sama : K`,
    },
    "Penghubung argumen: إذ, حيث, بينما, غير أنّ": {
      analogy:
        "Penghubung resmi itu seperti rambu di jalan tol: 'sebab', 'namun', 'oleh karena itu'. Pembaca esaimu jadi tahu argumenmu mau belok ke mana.",
      formula: "kalimat 1 + غَيْرَ أَنَّ + S + P",
      steps: [
        "Tentukan hubungannya: alasan (إِذْ, حَيْثُ), lawan (بَيْنَمَا, غَيْرَ أَنَّ), atau akibat (وَمِنْ ثَمَّ).",
        "Ganti لِأَنَّ dan لٰكِنْ yang biasa dengan versi resminya.",
        "Setelah غَيْرَ أَنَّ, sebut S dulu baru P: غَيْرَ أَنَّ الْبَطَالَةَ مَا زَالَتْ مُرْتَفِعَةً.",
      ],
      parse: `لَمْ يَحْضُرِ ~ lam yaḥḍuri : P / الِاجْتِمَاعَ ~ al-ijtimāʿ : O / إِذْ كَانَ مَرِيضًا ~ idh kāna marīḍan : K : إِذْ = sebab => (Dia) : S : tidak diucapkan / tidak menghadiri : P / rapat : O / sebab sedang sakit : K
تَحَسَّنَ ~ taḥassana : P / الِاقْتِصَادُ ~ al-iqtiṣād : S / غَيْرَ أَنَّ الْبَطَالَةَ مَا زَالَتْ مُرْتَفِعَةً ~ ghayra anna al-baṭāla mā zālat murtafiʿa : K : anak kalimat pertentangan => Ekonomi : S / membaik : P / namun pengangguran masih tinggi : K`,
    },
    "Kata kerja kāna dan saudara-saudaranya": {
      analogy:
        "كَانَ dan saudaranya seperti filter foto untuk kalimat nominal. Subjeknya tidak disentuh, tapi ujung predikatnya berubah jadi -an. Filter أَصْبَحَ artinya 'menjadi', مَا زَالَ artinya 'masih'.",
      formula: "كَانَ + S (-u) + Pel (-an)",
      steps: [
        "Mulai dari kalimat nominal: الطَّرِيقُ طَوِيلٌ, jalannya panjang.",
        "Pasang kata kerjanya di depan: كَانَ (dulu), أَصْبَحَ (menjadi), مَا زَالَ (masih), لَيْسَ (bukan).",
        "S tetap berakhiran -u, predikatnya ganti jadi -an: مَا زَالَ الطَّرِيقُ طَوِيلًا.",
        "Jangan biarkan predikatnya tetap -un. Bukan مُعَقَّدٌ, tapi مُعَقَّدًا.",
      ],
      parse: `أَصْبَحَ ~ aṣbaḥa : P : = menjadi / الْوَضْعُ ~ al-waḍʿ : S : tetap -u / أَكْثَرَ تَعْقِيدًا ~ akthara taʿqīdan : Pel : jadi -an => Keadaannya : S / menjadi : P / lebih rumit : Pel
مَا زَالَ ~ mā zāla : P : = masih / الطَّرِيقُ ~ aṭ-ṭarīq : S / طَوِيلًا ~ ṭawīlan : Pel : jadi -an => Jalannya : S / masih : P / panjang : Pel`,
    },
    "Inna dan saudara-saudaranya untuk penekanan": {
      analogy:
        "إِنَّ itu bayangan cermin dari كَانَ. Kalau كَانَ mengubah ujung predikat, إِنَّ justru mengubah ujung subjek jadi -a, dan predikatnya dibiarkan -u. Maknanya kira-kira 'sesungguhnya'.",
      formula: "إِنَّ + S (-a) + P (-u)",
      steps: [
        "Pilih pembukanya: إِنَّ untuk menegaskan, لَعَلَّ untuk 'semoga' atau 'barangkali', كَأَنَّ untuk 'seakan-akan'.",
        "Ubah ujung S jadi -a: التَّعْلِيمَ.",
        "Biarkan P tetap -u atau -un. Jangan ikut pola كَانَ sampai predikatnya jadi -an.",
      ],
      parse: `إِنَّ ~ inna : K : penegas = sesungguhnya / التَّعْلِيمَ ~ at-taʿlīma : S : jadi -a / أَسَاسُ التَّقَدُّمِ ~ asās at-taqaddum : P : tetap -u => Sesungguhnya : K / pendidikan : S / adalah dasar kemajuan : P
لَعَلَّ ~ laʿalla : K : = semoga / الْحَلَّ ~ al-ḥalla : S : jadi -a / قَرِيبٌ ~ qarīb : P => Semoga : K / solusinya : S / dekat : P`,
    },
    // C2
    "Surat resmi dan bahasa diplomasi": {
      analogy:
        "Surat resmi Arab itu seperti seragam upacara: pembuka, isi, dan penutupnya sudah ditentukan. Penerimanya disapa dengan ـكُمْ yang jamak, seperti kita memanggil 'Bapak' walau orangnya cuma satu.",
      formula: "نَوَدُّ + إِحَاطَتَكُمْ عِلْمًا + بِأَنَّ + S + P",
      steps: [
        "Setelah sapaan, buka dengan تَحِيَّةً طَيِّبَةً وَبَعْدُ.",
        "Antar isinya dengan يَسُرُّنَا أَنْ (dengan senang hati kami) atau نَوَدُّ إِحَاطَتَكُمْ عِلْمًا (kami ingin memberitahukan).",
        "Sapa penerima dengan ـكُمْ, jangan ـكَ, walau penerimanya satu orang.",
        "Tutup dengan وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ.",
      ],
      parse: `نَوَدُّ ~ nawaddu : P : = kami ingin / إِحَاطَتَكُمْ عِلْمًا ~ iḥāṭatakum ʿilman : P : ـكُمْ = Anda, tanda hormat / بِأَنَّ الْمَوْعِدَ قَدْ تَغَيَّرَ ~ bi-anna al-mawʿid qad taghayyar : O : anak kalimat sebagai objek => (Kami) : S : tidak diucapkan / ingin memberitahukan Anda : P / bahwa jadwalnya telah berubah : O
وَتَفَضَّلُوا ~ wa-tafaḍḍalū : P : perintah jamak = hormat / بِقَبُولِ فَائِقِ الِاحْتِرَامِ ~ bi-qabūl fāʾiq al-iḥtirām : O => (Anda) : S : tidak diucapkan / terimalah : P / hormat kami yang setinggi-tingginya : O`,
    },
    "Balāgha: tasybih, istiʿārah, dan kināyah": {
      analogy:
        "Anggap ini tiga cara memuji teman yang berani. Tasybih: 'dia seperti singa'. Istiʿārah: 'singa itu datang', kata 'seperti' dibuang. Kināyah: 'abu dapurnya banyak' untuk orang yang dermawan.",
      formula: "S + كَـ + pembanding",
      steps: [
        "Ada alat pembanding seperti كَـ? Itu tasybih: الْعِلْمُ كَالنُّورِ.",
        "Pembandingnya hilang dan salah satu pihak tidak disebut? Itu istiʿārah: أَسَدًا untuk orang pemberani.",
        "Yang disebut cuma tandanya, maksudnya sifat di baliknya? Itu kināyah: كَثِيرُ الرَّمَادِ.",
        "Hati-hati, tidak semua kiasan itu istiʿārah. Cek dulu ada كَـ atau tidak.",
      ],
      parse: `الْعِلْمُ ~ al-ʿilmu : S / كَالنُّورِ ~ ka-n-nūr : P : كَـ = alat pembanding, tasybih => Ilmu : S / bagaikan cahaya : P
رَأَيْتُ ~ raʾaytu : P / أَسَدًا يَخْطُبُ ~ asadan yakhṭubu : O : istiʿārah, singa = orang pemberani / فِي النَّاسِ ~ fī an-nās : K => (Saya) : S : tidak diucapkan / melihat : P / seekor singa berpidato : O / di depan orang banyak : K`,
    },
    "Kalimat penekanan: ما … إلا dan إنما": {
      analogy:
        "مَا … إِلَّا itu seperti satpam yang menolak semua tamu, lalu bilang 'kecuali kamu'. Kalimatnya kelihatan negatif, padahal justru menegaskan satu hal: tidak lain hanya itu.",
      formula: "مَا + S + إِلَّا + P",
      steps: [
        "Mau bilang 'tidak lain adalah' atau 'hanya'? Pakai مَا … إِلَّا atau إِنَّمَا.",
        "Taruh مَا di depan, lalu إِلَّا tepat sebelum hal yang ditegaskan.",
        "Dengan kata kerja kini, pakai لَا: لَا يَفْهَمُ هٰذَا إِلَّا الْمُتَخَصِّصُونَ.",
        "Jangan terjemahkan sebagai kalimat negatif. Maknanya justru penegasan.",
      ],
      parse: `مَا ~ mā : K : menyangkal semua / النَّجَاحُ ~ an-najāḥ : S / إِلَّا ثَمَرَةُ الْجُهْدِ ~ illā thamarat al-juhd : P : إِلَّا = kecuali, yang ditegaskan => Keberhasilan : S / tidak lain : K / adalah buah dari usaha : P
لَا يَفْهَمُ ~ lā yafhamu : P / هٰذَا ~ hādhā : O / إِلَّا الْمُتَخَصِّصُونَ ~ illā al-mutakhaṣṣiṣūn : S : yang dibatasi => Hanya para spesialis : S / yang memahami : P / ini : O`,
    },
    "Fuṣḥā dan ʿāmmiyya: memilih register": {
      analogy:
        "Fuṣḥā dan ʿāmmiyya itu seperti batik dan kaos oblong. Batik untuk berita, khutbah, dan surat resmi. Kaos untuk ngobrol di warung, dan modelnya beda di Kairo dan Damaskus.",
      formula: "أُرِيدُ + أَنْ + P + K",
      steps: [
        "Tulisan, berita, atau pidato resmi? Pakai fuṣḥā: أُرِيدُ أَنْ أَذْهَبَ.",
        "Ngobrol dengan orang Mesir? عَايِزْ أَرُوحْ. Dengan orang Syam? بِدِّي رُوحْ.",
        "Perhatikan, dialek sering membuang أَنْ dan akhiran kasusnya.",
        "Jangan campur kosakata dialek ke tulisan resmi.",
      ],
      parse: `أُرِيدُ أَنْ أَذْهَبَ ~ urīdu an adhhaba : P : fuṣḥā, pakai أَنْ / إِلَى السُّوقِ ~ ilā as-sūq : K => (Saya) : S : tidak diucapkan / ingin pergi : P / ke pasar : K
عَايِزْ أَرُوحْ ~ ʿāyiz arūḥ : P : dialek Mesir, tanpa أَنْ / السُّوقْ ~ is-sūʾ : K => (Saya) : S : tidak diucapkan / mau pergi : P / ke pasar : K`,
    },
  },
};

export default data;
