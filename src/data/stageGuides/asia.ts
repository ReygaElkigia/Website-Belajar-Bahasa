import type { StageGuide } from "./types";

/** Penjelasan tahap untuk bahasa Jepang, Mandarin, Korea, Thai, Hindi, dan Arab. */
export const ASIA: Record<string, Record<string, StageGuide>> = {
  jepang: {
    n5: {
      intro:
        "N5 adalah pintu masuk bahasa Jepang. Di sini kamu belajar membaca hiragana dan katakana dengan lancar, mengenal sekitar 100 kanji, dan pakai bentuk sopan -masu untuk kalimat sehari-hari.",
      points: [
        "Hiragana dan katakana, termasuk bunyi panjang (ー), konsonan rangkap (っ), dan gabungan seperti きゃ.",
        "Pola dasar A は B です dan kalimat tanya dengan か.",
        "Partikel inti: は, が, を, に, で, へ, と, も, の.",
        "Kata kerja bentuk -masu: -ます, -ません, -ました, -ませんでした.",
        "Angka, jam, tanggal, dan kata penunjuk これ, それ, あれ, どれ.",
      ],
      tip: "Hafalkan kosakata sekalian dengan partikelnya, misalnya 「学校に行きます」, jangan kata per kata.",
    },
    n4: {
      intro:
        "Di N4 kamu mulai pakai bentuk kamus dan bentuk -te, jadi kalimat bisa disambung dan dipakai untuk ngobrol santai. Kanji bertambah jadi sekitar 300 dan kosakata sekitar 1.500 kata.",
      points: [
        "Bentuk -te untuk meminta (〜てください), mengurutkan kegiatan, dan menyatakan sedang berlangsung (〜ています).",
        "Bentuk kamus, bentuk -nai, dan bentuk -ta untuk gaya santai.",
        "Izin dan larangan: 〜てもいいです, 〜てはいけません.",
        "Keinginan dan pengalaman: 〜たい, 〜たことがあります.",
        "Kata sifat -i dan -na dalam bentuk lampau dan negatif.",
      ],
      tip: "Latih konjugasi tiga kelompok kata kerja sampai kamu tidak perlu berpikir lagi. Hampir semua pola N4 dibangun dari bentuk -te dan bentuk kamus.",
    },
    n3: {
      intro:
        "N3 adalah jembatan dari bahasa buku pelajaran ke bahasa Jepang asli. Teks yang kamu baca makin panjang, kanjinya sekitar 650, dan kamu mulai paham bentuk-bentuk yang sering muncul dalam obrolan sungguhan.",
      points: [
        "Bentuk pasif, kausatif, dan potensial.",
        "Dugaan dan kabar: 〜そうです, 〜ようです, 〜らしい.",
        "Kalimat bersyarat 〜ば, 〜たら, 〜なら, dan bedanya.",
        "Bahasa hormat (keigo) dasar: いらっしゃる, おっしゃる, いたします.",
        "Kata sambung untuk teks: それで, ところが, つまり.",
      ],
      tip: "Mulailah membaca teks asli yang pendek tiap hari, misalnya NHK News Web Easy. Catat pola yang muncul berulang kali.",
    },
    n2: {
      intro:
        "N2 adalah level yang biasanya diminta perusahaan Jepang. Targetnya, kamu paham artikel, opini, dan obrolan kantor dalam kecepatan normal. Bekalnya sekitar 1.000 kanji dan 6.000 kata.",
      points: [
        "Pola tata bahasa tulisan: 〜に対して, 〜にとって, 〜によって, 〜わけではない.",
        "Keigo untuk kerja: sonkeigo, kenjōgo, dan teineigo.",
        "Membaca opini dan argumen: menemukan pendapat penulis beserta alasannya.",
        "Menyimak pengumuman, wawancara, dan rapat singkat.",
        "Kosakata abstrak: ekonomi, masyarakat, dan lingkungan.",
      ],
      tip: "Latih membaca cepat. Cari gagasan utama tiap paragraf, tidak usah menerjemahkan semua kata.",
    },
    n1: {
      intro:
        "N1 adalah level tertinggi JLPT. Kamu dituntut memahami editorial, esai, dan ceramah yang abstrak, dengan bekal sekitar 2.000 kanji dan 10.000 kata, termasuk ungkapan resmi dan sastra.",
      points: [
        "Pola tata bahasa formal: 〜をもって, 〜に難くない, 〜ずにはおかない.",
        "Nuansa antara pola yang mirip dan pilihan ragam bahasa.",
        "Teks panjang yang padat: editorial, esai, dan kritik.",
        "Menyimak ceramah, diskusi, dan berita dengan kecepatan penuh.",
        "Ungkapan baku, peribahasa, dan kosakata akademik.",
      ],
      tip: "Baca dan dengarkan materi asli tiap hari. Di level ini, kosakata dan kecepatan membaca lebih menentukan daripada hafalan pola.",
    },
  },

  mandarin: {
    a1: {
      intro:
        "Tahap ini mengenalkan pinyin, empat nada, dan karakter paling dasar. Kata dalam bahasa Mandarin tidak berubah bentuk, jadi yang perlu kamu jaga adalah urutan kata dan ketepatan nada.",
      points: [
        "Pinyin dan empat nada, ditambah nada netral serta perubahan nada 不 dan 一.",
        "Pola 是 untuk 'adalah' dan 吗 untuk kalimat tanya.",
        "Angka, umur, tanggal, dan kata ukur 个.",
        "Kata ganti dan kepemilikan dengan 的.",
        "Kata tanya: 什么, 谁, 哪儿, 几, 多少.",
      ],
      tip: "Ucapkan tiap kata baru lengkap dengan nadanya. Salah nada bisa mengubah arti, misalnya mǎi (membeli) dan mài (menjual).",
    },
    a2: {
      intro:
        "Kamu mulai bercerita tentang kegiatan dan waktu. Kuncinya ada di partikel aspek 了 dan 过, perbandingan dengan 比, dan letak keterangan waktu.",
      points: [
        "了 untuk kejadian yang sudah selesai dan 过 untuk pengalaman.",
        "Perbandingan dengan 比 dan 没有…那么.",
        "Kegiatan yang sedang berlangsung dengan 正在…呢.",
        "Kata ukur yang umum: 本, 张, 件, 杯.",
        "Keterangan waktu dan tempat diletakkan sebelum kata kerja.",
      ],
      tip: "Tulis ulang kalimat contoh, tapi ganti waktu dan tempatnya. Urutan kata Mandarin lebih cepat melekat kalau dilatih lewat pola.",
    },
    b1: {
      intro:
        "Di tahap ini kalimatmu jadi lebih panjang dan beragam. Kamu belajar pelengkap hasil dan arah, kalimat 把, dan kata sambung untuk bercerita.",
      points: [
        "Pelengkap hasil (看完, 听懂) dan pelengkap arah (走进来, 拿出去).",
        "Kalimat 把 untuk memindahkan atau mengubah sesuatu.",
        "Pelengkap derajat dengan 得: 说得很好.",
        "Kata sambung: 因为…所以, 虽然…但是, 如果…就.",
        "Kalimat pasif dengan 被.",
      ],
      tip: "Baca teks pendek dengan pinyin disembunyikan. Tebak dulu bacaan karakternya dari konteks, baru cek.",
    },
    b2: {
      intro:
        "HSK 4 membawamu ke topik yang lebih luas: pekerjaan, kesehatan, budaya, dan opini. Kosakatanya bertambah drastis, dan sebagian besar kata terdiri dari dua karakter.",
      points: [
        "Kata majemuk dua karakter dan cara menebak artinya dari karakter penyusunnya.",
        "Penegasan dengan 是…的 dan 连…都.",
        "Kata sambung lanjutan: 不但…而且, 即使…也, 无论…都.",
        "Menyampaikan pendapat dan alasan dengan sopan.",
        "Membaca teks pendek tanpa pinyin.",
      ],
      tip: "Pelajari karakter lewat komponennya (radikal). Dengan cara ini, kata baru lebih cepat kamu hafal.",
    },
    c1: {
      intro:
        "Di HSK 5 kamu harus bisa memahami koran, majalah, dan siaran berita, juga menulis teks pendek yang runtut. Bahasa tulis mulai terasa beda dari bahasa lisan.",
      points: [
        "Unsur bahasa tulis: 之, 以, 于, 而.",
        "Idiom empat karakter (成语) yang paling umum.",
        "Membaca artikel panjang dan menemukan gagasan utamanya.",
        "Menulis ringkasan dan paragraf argumen.",
        "Kosakata ekonomi, sains, dan masyarakat.",
      ],
      tip: "Biasakan membaca berita berbahasa Mandarin tiap hari. Setiap ketemu 成语, catat sekalian dengan contoh kalimatnya.",
    },
    c2: {
      intro:
        "Ini tahap tertinggi. Kamu memahami sekaligus memakai bahasa Mandarin akademik dan profesional. HSK 7–9 juga menguji penerjemahan dan kemampuan berbicara yang benar-benar lancar.",
      points: [
        "Bahasa tulis resmi dan bahasa klasik ringan (文言 sederhana).",
        "Nuansa antarsinonim dan pilihan ragam bahasa.",
        "Esai argumen, laporan, dan terjemahan.",
        "Menyimak ceramah, debat, dan berita tanpa teks.",
        "Idiom, peribahasa, dan rujukan budaya.",
      ],
      tip: "Rutinlah menulis dan minta umpan balik. Di level ini, ketepatan ragam bahasa lebih menentukan nilai daripada banyaknya kosakata.",
    },
  },

  korea: {
    "level-1": {
      intro:
        "Level 1 dimulai dari Hangeul, yang bisa kamu baca dalam beberapa hari saja. Setelah itu kamu belajar susunan kalimat subjek–objek–predikat dan akhiran sopan -아요/어요.",
      points: [
        "Hangeul: vokal, konsonan, batchim, dan aturan pelafalan dasar.",
        "Partikel 은/는, 이/가, 을/를, 에, 에서.",
        "Akhiran sopan -아요/어요 dan bentuk formal -ㅂ니다/습니다.",
        "Angka Korea asli dan angka Sino-Korea, serta kapan memakai masing-masing.",
        "Kalimat negatif dengan 안 dan 못.",
      ],
      tip: "Kuasai batchim dan perubahan bunyinya dari awal. Bagian inilah yang paling sering bikin pemula salah dengar.",
    },
    "level-2": {
      intro:
        "Level 2 memperluas obrolan sehari-hari: masa lalu, rencana, permintaan, dan alasan. Kamu juga mulai menyambung kalimat.",
      points: [
        "Lampau -았/었어요 dan akan datang -(으)ㄹ 거예요.",
        "Permintaan dan ajakan: -(으)세요, -(으)ㄹ까요?, -아/어 주세요.",
        "Penyambung kalimat: -고, -아서/어서, -지만, -(으)니까.",
        "Keinginan dan kemampuan: -고 싶다, -(으)ㄹ 수 있다.",
        "Kata kerja tak beraturan: ㅂ, ㄷ, ㅡ, dan 르.",
      ],
      tip: "Pelajari konjugasi lewat kalimat utuh, misalnya 덥다 → 더워요, supaya bentuk tak beraturan terdengar wajar di telingamu.",
    },
    "level-3": {
      intro:
        "Level 3 adalah awal TOPIK II. Kamu belajar memahami percakapan umum dan teks tentang topik sosial yang akrab, lalu mulai menulis paragraf.",
      points: [
        "Bentuk penjelas kata benda: -는, -(으)ㄴ, -(으)ㄹ.",
        "Kutipan tidak langsung: -다고 하다, -냐고 하다.",
        "Dugaan: -(으)ㄹ 것 같다, -나 보다.",
        "Bahasa hormat: -(으)시-, 드리다, 계시다.",
        "Gaya tulis -다/-ㄴ다 untuk karangan.",
      ],
      tip: "Latih menulis 200–300 karakter dengan gaya -다, karena soal menulis TOPIK II pakai gaya ini.",
    },
    "level-4": {
      intro:
        "Level 4 menyiapkan bahasa Korea-mu untuk kerja dan topik umum yang lebih abstrak, seperti berita, budaya, dan masyarakat.",
      points: [
        "Sebab dan akibat yang lebih resmi: -기 때문에, -(으)므로, -는 바람에.",
        "Pembanding dan kontras: -는 반면에, -(으)ㄴ/는 데 비해.",
        "Kosakata Sino-Korea untuk topik sosial.",
        "Membaca artikel pendek dan menyimpulkan maksud penulis.",
        "Menulis paragraf pendapat beserta alasannya.",
      ],
      tip: "Pelajari kosakata Sino-Korea per akar kata, misalnya 사회, 사회적, 사회성. Satu akar membuka banyak kata.",
    },
    "level-5": {
      intro:
        "Level 5 cocok untuk kuliah dan kerja profesional. Teks yang kamu hadapi sudah teks khusus di bidang ekonomi, politik, dan sains, dan argumen yang kamu tulis harus tersusun rapi.",
      points: [
        "Pola tulisan resmi: -는 바, -(으)ㄹ뿐더러, -기 마련이다.",
        "Ungkapan idiomatis dan peribahasa yang umum.",
        "Teks panjang tentang isu sosial dan ilmiah.",
        "Esai 600–700 karakter: pendahuluan, isi, dan penutup.",
        "Menyimak ceramah dan diskusi.",
      ],
      tip: "Pakai kerangka esai yang sama di tiap latihan. Struktur yang konsisten bikin tulisan TOPIK-mu lebih gampang dapat nilai tinggi.",
    },
    "level-6": {
      intro:
        "Level 6 adalah level tertinggi TOPIK: bahasa Korea yang hampir setara penutur asli dalam konteks akademik dan profesional.",
      points: [
        "Nuansa ragam: lisan, tulis, resmi, dan akrab.",
        "Kosakata akademik dan istilah khusus.",
        "Teks abstrak: filsafat, kritik, dan kebijakan.",
        "Menyimak siaran dan diskusi panjang dengan kecepatan penuh.",
        "Argumentasi yang padat dan hampir tanpa kesalahan.",
      ],
      tip: "Tiap hari, ringkas satu artikel opini berbahasa Korea dalam tiga kalimat. Pemahaman dan kemampuan menulismu terlatih sekaligus.",
    },
  },

  thai: {
    a1: {
      intro:
        "Tahap pertama bahasa Thai fokus ke aksara dan nada. Kata dalam bahasa Thai tidak berubah bentuk, jadi begitu bunyinya kamu kuasai, kalimat dasar bisa cepat kamu susun.",
      points: [
        "Aksara Thai: konsonan, vokal yang ditulis di sekitar konsonan, dan tanda nada.",
        "Lima nada dan tiga kelas konsonan yang menentukannya.",
        "Partikel sopan ครับ (penutur pria) dan ค่ะ/คะ (penutur wanita).",
        "Kalimat dasar: เป็น dan มี, ไม่ untuk negatif, ไหม untuk bertanya.",
        "Angka dan kata ukur dasar.",
      ],
      tip: "Jangan lewatkan aturan nada. Baca keras tiap kata baru sambil mengingat kelas konsonannya.",
    },
    a2: {
      intro:
        "Kamu mulai pakai bahasa Thai untuk kebutuhan sehari-hari, seperti belanja, makan, arah, dan waktu. Kata kerjanya tidak berubah, jadi waktu ditunjukkan lewat kata penanda.",
      points: [
        "Penanda waktu: แล้ว (sudah), กำลัง (sedang), จะ (akan).",
        "Kata ukur (ลักษณนาม): คน, ตัว, อัน, ใบ.",
        "Meminta dan menawar: ขอ, ช่วย…หน่อย, ลดได้ไหม.",
        "Kata penunjuk dan arah: นี่, นั่น, โน่น, ซ้าย, ขวา.",
        "Keterangan waktu dan cara menyebut jam dalam bahasa Thai.",
      ],
      tip: "Hafalkan kata benda sekalian dengan kata ukurnya, misalnya แมว 2 ตัว. Salah kata ukur termasuk kesalahan yang paling umum.",
    },
    b1: {
      intro:
        "Di tahap menengah kamu sudah bisa mulai menceritakan pengalaman, membandingkan, dan menyampaikan pendapat. Bacaannya mulai pakai aksara Thai tanpa romanisasi.",
      points: [
        "Perbandingan: กว่า, ที่สุด, เท่ากับ.",
        "Kata sambung: เพราะ, ถ้า…ก็, แต่, ดังนั้น.",
        "Pengalaman dan kebiasaan: เคย, มัก.",
        "Kalimat relatif dengan ที่.",
        "Membaca teks pendek tanpa romanisasi.",
      ],
      tip: "Biasakan membaca tanpa romanisasi. Tanda nada dan kelas konsonan baru benar-benar melekat kalau kamu pakai tiap hari.",
    },
    b2: {
      intro:
        "Sekarang bahasa Thai dipakai untuk kerja dan topik umum seperti berita, budaya, dan masalah sosial. Ragam yang lebih sopan juga mulai dipelajari.",
      points: [
        "Kata sopan dan resmi: กรุณา, รับประทาน, ทาน.",
        "Kalimat pasif dengan ถูก dan โดน.",
        "Kosakata berita dan masyarakat yang berasal dari Pali-Sanskerta.",
        "Menyampaikan dan mempertahankan pendapat.",
        "Menyimak berita dan wawancara.",
      ],
      tip: "Banyak kosakata resmi Thai berasal dari Sanskerta dan mirip bahasa Indonesia, misalnya ภาษา (phasa, bahasa) dan มนุษย์ (manut, manusia). Kemiripan ini bisa kamu manfaatkan.",
    },
    c1: {
      intro: "Di tahap mahir kamu masuk ke bahasa Thai akademik dan profesional: teks panjang dan ragam resmi untuk surat dan pidato.",
      points: [
        "Ragam tulis resmi dan surat dinas.",
        "Kosakata akademik dan istilah teknis.",
        "Teks opini dan laporan panjang.",
        "Presentasi dan diskusi resmi.",
        "Mengenali dasar bahasa kerajaan (ราชาศัพท์).",
      ],
      tip: "Baca koran Thai tiap hari, lalu catat kata resmi yang kamu temukan beserta padanan sehari-harinya.",
    },
    c2: {
      intro:
        "Ini tahap tertinggi, dan tidak ada ujian khususnya. Di sini kamu memahami hampir semua bahasa Thai, termasuk sastra, humor, dan nuansa budaya.",
      points: [
        "Nuansa ragam dan tingkat kesopanan.",
        "Idiom dan peribahasa Thai (สำนวน).",
        "Sastra, puisi, dan lirik lagu.",
        "Bahasa kerajaan dan bahasa keagamaan.",
        "Menulis dan berbicara bebas tentang topik apa pun.",
      ],
      tip: "Di level ini, cara utama untuk terus naik adalah sering-sering bersentuhan dengan media asli berbahasa Thai.",
    },
  },

  hindi: {
    a1: {
      intro:
        "Tahap pertama bahasa Hindi mengenalkan aksara Dewanagari dan susunan kalimat subjek–objek–kata kerja. Banyak kata Hindi bakal terasa mirip bahasa Indonesia, karena sama-sama menyerap Sanskerta.",
      points: [
        "Aksara Dewanagari: vokal, konsonan, tanda vokal (matra), dan huruf gabung.",
        "Kata kerja होना: मैं हूँ, आप हैं, वह है.",
        "Kata ganti dan tingkat kesopanan: तू, तुम, आप.",
        "Gender kata benda: maskulin dan feminin.",
        "Posposisi dasar: में, पर, का/की/के.",
      ],
      tip: "Hafalkan gender tiap kata benda dari awal, soalnya gender ikut menentukan bentuk kata sifat, posposisi, dan kata kerja.",
    },
    a2: {
      intro: "Kamu mulai pakai bahasa Hindi untuk kegiatan sehari-hari, seperti kebiasaan, rencana, dan permintaan.",
      points: [
        "Kala kini untuk kebiasaan: करता हूँ / करती हूँ.",
        "Kegiatan yang sedang berlangsung dengan रहा है.",
        "Masa depan: करूँगा / करूँगी.",
        "Perintah sopan: कीजिए, आइए, बैठिए.",
        "Kata tanya: क्या, कौन, कहाँ, कब, कितना.",
      ],
      tip: "Latih bentuk kata kerja berpasangan, maskulin dan feminin. Bahasa Hindi selalu menandai gender pembicara.",
    },
    b1: {
      intro:
        "Tahap menengah mengenalkan masa lampau dengan ने, plus pola untuk bercerita, memberi alasan, dan menyatakan keharusan.",
      points: [
        "Lampau sempurna dan konstruksi ergatif dengan ने.",
        "Keharusan: चाहिए, पड़ना, होना.",
        "Kemampuan dan izin: सकना, देना.",
        "Kalimat bersyarat: अगर…तो.",
        "Kalimat relatif: जो…वह.",
      ],
      tip: "Konstruksi ने adalah bagian tersulit di tahap ini. Latih dengan kalimat pendek sampai kamu otomatis mencocokkan kata kerja dengan objeknya.",
    },
    b2: {
      intro: "Tahap ini menyiapkanmu untuk topik kerja, media, dan masyarakat, dengan kosakata yang lebih resmi.",
      points: [
        "Kata kerja majemuk: कर लेना, दे देना, चला जाना.",
        "Kalimat pasif dengan जाना.",
        "Kosakata resmi dari Sanskerta (तत्सम).",
        "Bahasa berita dan opini.",
        "Menyampaikan dan menimbang pendapat.",
      ],
      tip: "Sering ada pasangan kata: yang resmi dari Sanskerta, yang sehari-hari dari Urdu-Persia. Contohnya प्रयोग dan इस्तेमाल (penggunaan).",
    },
    c1: {
      intro: "Di tahap mahir, bahasa Hindi dipakai untuk kuliah dan kerja profesional: laporan, artikel, dan diskusi resmi.",
      points: [
        "Ragam tulis resmi dan surat dinas.",
        "Istilah akademik dan administratif.",
        "Teks panjang tentang ekonomi, hukum, dan sains.",
        "Presentasi dan debat.",
        "Nuansa kesopanan dalam bahasa resmi.",
      ],
      tip: "Baca tajuk rencana koran berbahasa Hindi, lalu tulis tanggapan singkat. Kosakata resmi dan cara berargumenmu ikut terasah.",
    },
    c2: {
      intro: "Ini tahap tertinggi, tanpa ujian khusus. Kamu memahami sastra, puisi, dan bermacam-macam ragam bahasa Hindi.",
      points: [
        "Sastra Hindi modern dan klasik.",
        "Ungkapan Urdu-Persia dalam puisi dan lagu.",
        "Idiom dan peribahasa (मुहावरे).",
        "Ragam daerah dan bahasa media.",
        "Menulis bebas dengan ragam yang tepat.",
      ],
      tip: "Film, musik, dan sastra Hindi bisa membantumu menangkap nuansa yang jarang muncul di buku pelajaran.",
    },
  },

  arab: {
    a1: {
      intro:
        "Tahap pertama bahasa Arab mengenalkan huruf hijaiyah yang ditulis dari kanan ke kiri, harakat, dan kalimat nominal sederhana. Materinya pakai bahasa Arab standar (fusha).",
      points: [
        "28 huruf hijaiyah dan bentuknya di awal, tengah, dan akhir kata.",
        "Harakat: fathah, kasrah, dammah, sukun, dan syaddah.",
        "Kalimat nominal tanpa kata 'adalah': أنا طالب.",
        "Kata ganti dan gender: هو/هي, أنتَ/أنتِ.",
        "Kata sandang ال dengan huruf syamsiyah dan qamariyah.",
      ],
      tip: "Banyak kosakata Arab sudah dikenal dalam bahasa Indonesia, misalnya kitab dan waktu. Jadikan itu jembatan, tapi tetap dengarkan pelafalan aslinya.",
    },
    a2: {
      intro: "Kamu mulai pakai kata kerja dan membicarakan kegiatan sehari-hari. Kunci tahap ini ada di sistem akar tiga huruf.",
      points: [
        "Akar tiga huruf: ك-ت-ب → كتب, كاتب, مكتب, مكتبة.",
        "Kata kerja kala kini (مضارع) dan lampau (ماضٍ).",
        "Idhafah: كتاب الطالب.",
        "Bilangan dan aturan gendernya yang terbalik.",
        "Kata tanya: ماذا, أين, متى, كم, لماذا.",
      ],
      tip: "Tiap kali ketemu kata baru, cari akarnya. Satu akar sering membuka lima sampai sepuluh kata yang berkaitan.",
    },
    b1: {
      intro:
        "Di tahap menengah kamu bercerita tentang pengalaman, rencana, dan pendapat. Pola kata kerja turunan (wazan) juga mulai dipelajari.",
      points: [
        "Wazan kata kerja II sampai X dan maknanya.",
        "Masa depan dengan سـ dan سوف.",
        "Kalimat relatif dengan الذي dan التي.",
        "Bentuk jamak taksir yang umum.",
        "Kata sambung: لأنّ, لكنّ, إذا, لذلك.",
      ],
      tip: "Buat tabel wazan dengan satu akar yang sama. Melihat polanya berdampingan jauh lebih gampang daripada menghafal satu per satu.",
    },
    b2: {
      intro: "Tahap ini menyiapkan bahasa Arab-mu untuk berita, kerja, dan topik sosial. Teksnya mulai ditulis tanpa harakat.",
      points: [
        "Membaca tanpa harakat dengan bantuan pola kata.",
        "Masdar, isim fa'il, dan isim maf'ul.",
        "Kalimat pasif (مبني للمجهول).",
        "Bahasa berita: politik, ekonomi, dan masyarakat.",
        "Menyusun argumen dalam tulisan.",
      ],
      tip: "Dengarkan berita berbahasa Arab sambil membaca transkripnya. Bahasa media adalah fusha yang paling gampang kamu temui.",
    },
    c1: {
      intro: "Tahap mahir membawamu ke bahasa Arab akademik dan profesional, teks panjang, dan i'rab yang lebih teliti.",
      points: [
        "I'rab lengkap: rafa', nasab, dan jar.",
        "Gaya bahasa resmi dan surat dinas.",
        "Teks akademik, hukum, dan ekonomi.",
        "Retorika dan penyusunan esai.",
        "Pidato dan diskusi resmi.",
      ],
      tip: "Baca keras teks resmi dengan i'rab lengkap. Tata bahasa dan kefasihanmu terlatih bersamaan.",
    },
    c2: {
      intro: "Tahap tertinggi ini tidak punya ujian khusus. Isinya sastra klasik dan modern, retorika, dan ragam dialek.",
      points: [
        "Sastra Arab klasik dan modern.",
        "Balaghah: majas dan gaya bahasa.",
        "Puisi dan prosa berirama.",
        "Mengenal dialek utama: Mesir, Syam, dan Teluk.",
        "Menulis bebas dengan ragam yang tepat.",
      ],
      tip: "Selain fusha, kenali juga satu dialek. Penutur asli pakai dialek kalau ngobrol sehari-hari.",
    },
  },
};
