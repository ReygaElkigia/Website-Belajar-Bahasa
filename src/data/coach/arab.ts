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
  },
};

export default data;
