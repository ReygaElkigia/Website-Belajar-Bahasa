/**
 * Dasar huruf: sebelum pelajaran pertama setiap kumpulan huruf (mis.
 * Hiragana, Katakana), Ikana menjelaskan asal-usul huruf itu, cara kerjanya,
 * dan cara membacanya, seperti guru les sebelum murid menghafal tabel.
 * Kunci objek = judul bagian di data alphabet bahasa itu (harus sama persis).
 */

import { examples } from "./define";
import type { TeachSlide } from "./languageIntro";

interface RawSlide {
  title: string;
  say: string;
  examples?: string;
  points?: string[];
  mood?: TeachSlide["mood"];
}

interface RawScript {
  /** Kalimat penutup slide cara belajar: huruf pertama yang dipelajari. */
  start: string;
  sections: Record<string, RawSlide[]>;
}

const RAW: Record<string, RawScript> = {
  jepang: {
    start: "Ayo mulai dari lima vokal: あいうえお.",
    sections: {
      Hiragana: [
        {
          title: "Tiga jenis huruf bahasa Jepang",
          say: "Sebelum membaca kalimat bahasa Jepang, kita kenalan dulu dengan hurufnya. Bahasa Jepang pakai tiga jenis huruf sekaligus, bahkan dalam satu kalimat.\n\nHiragana untuk kata asli Jepang dan akhiran tata bahasa, katakana untuk kata serapan, dan kanji untuk makna. Kita mulai dari hiragana, karena paling sering dipakai dan semua kata bisa ditulis dengannya.",
          examples: `
わたしは がくせいです | watashi wa gakusei desu | Saya pelajar (semua hiragana)
私は学生です | watashi wa gakusei desu | Kalimat yang sama dengan kanji`,
          mood: "wave",
        },
        {
          title: "Asal-usul hiragana",
          say: "Dulu orang Jepang cuma menulis dengan kanji dari Tiongkok. Sekitar abad ke-9, kanji yang ditulis cepat dengan kuas disederhanakan jadi huruf bunyi. Makanya bentuk hiragana melengkung dan lembut.\n\nTiap hiragana mewakili bunyi, tidak mewakili makna. Coba lihat dari kanji mana beberapa hiragana ini berasal.",
          examples: `
あ | a | Berasal dari kanji 安
い | i | Berasal dari kanji 以
か | ka | Berasal dari kanji 加`,
          mood: "think",
        },
        {
          title: "Satu huruf, satu suku kata",
          say: "Hiragana itu bukan abjad. Satu huruf dibaca satu suku kata utuh: か dibaca ka, bukan k saja.\n\nVokalnya cuma lima (a, i, u, e, o) dan dibaca seperti bahasa Indonesia. Bedanya, u diucapkan dengan bibir yang tidak terlalu maju. Jadi, untuk membaca hiragana kamu cukup menyambung suku katanya.",
          examples: `
さくら | sa-ku-ra | Bunga sakura
ねこ | ne-ko | Kucing
すし | su-shi | Sushi`,
          mood: "happy",
        },
        {
          title: "Cara membaca tabel hiragana",
          say: "Hiragana disusun dalam tabel. Baris pertama berisi lima vokal あいうえお. Baris-baris berikutnya berisi konsonan yang digabung dengan kelima vokal itu: かきくけこ, さしすせそ, dan seterusnya.\n\nKita akan belajar baris demi baris. Ada empat bacaan yang tidak beraturan, jadi ingat baik-baik: し dibaca shi, ち chi, つ tsu, dan ふ fu.",
          examples: `
かきくけこ | ka ki ku ke ko | Baris k
しちつふ | shi chi tsu fu | Bacaan yang tidak beraturan`,
          mood: "focus",
        },
        {
          title: "Huruf yang dibaca berbeda",
          say: "ん adalah satu-satunya huruf tanpa vokal, dibaca n.\n\nLalu ada tiga huruf yang bacaannya berubah kalau dipakai sebagai partikel: は dibaca wa, を dibaca o, dan へ dibaca e. Ketiganya bakal sering kamu temui di dalam kalimat.",
          examples: `
にほん | nihon | Jepang
わたしは | watashi wa | Saya (は sebagai partikel)
みずを のむ | mizu o nomu | Minum air (を sebagai partikel)`,
          mood: "wink",
        },
      ],
      Katakana: [
        {
          title: "Katakana, huruf untuk kata serapan",
          say: "Hiragana sudah beres, hebat! Bunyi katakana sama persis dengan hiragana, cuma bentuknya lebih tegas dan bersudut.\n\nKatakana berasal dari potongan kanji. Sekarang katakana dipakai untuk kata serapan, nama asing, dan tiruan bunyi. Nama orang Indonesia juga ditulis dengan katakana.",
          examples: `
コーヒー | kōhī | Kopi
テレビ | terebi | Televisi
インドネシア | indoneshia | Indonesia`,
          mood: "cheer",
        },
        {
          title: "Garis panjang dan huruf yang mirip",
          say: "Dalam katakana, vokal panjang ditulis dengan garis ー. コーヒー dibaca kō-hī, bukan ko-hi.\n\nAwas, ada dua pasangan yang sering tertukar. Pada シ (shi) dan ン (n), goresan panjangnya ditarik dari bawah ke atas. Pada ツ (tsu) dan ソ (so), goresan panjangnya ditarik dari atas ke bawah.",
          examples: `
シ | shi | Goresan panjang dari bawah ke atas
ツ | tsu | Goresan panjang dari atas ke bawah
ン | n | Goresan panjang dari bawah ke atas
ソ | so | Goresan panjang dari atas ke bawah`,
          mood: "focus",
        },
      ],
      "Tanda dakuten dan handakuten": [
        {
          title: "Dua tanda kecil yang mengubah bunyi",
          say: "Di sini tidak ada bentuk huruf baru. Kamu cukup menambah tanda kecil di kanan atas huruf yang sudah kamu kenal.\n\nDua garis kecil ゛ (dakuten) membuat bunyinya bersuara: k jadi g, s jadi z, t jadi d, dan h jadi b. Lingkaran kecil ゜ (handakuten) khusus untuk baris h dan mengubahnya jadi p. じ dan ぢ sama-sama dibaca ji, ず dan づ dibaca zu, tapi yang paling sering dipakai adalah じ dan ず.",
          examples: `
が | ga | Dari か (ka)
ば | ba | Dari は (ha)
ぱ | pa | Dari は (ha)
ごはん | gohan | Nasi`,
          mood: "think",
        },
      ],
      "Bunyi gabungan dan huruf kecil": [
        {
          title: "Huruf kecil ゃ ゅ ょ",
          say: "Ini langkah terakhir supaya kamu bisa membaca semua kata hiragana. Huruf や, ゆ, dan よ yang ditulis kecil ditempelkan ke huruf berakhiran i, seperti き, し, atau ち.\n\nGabungannya dibaca satu suku kata: き + ゃ jadi kya, し + ゅ jadi shu, ち + ょ jadi cho. Bandingkan dengan や ukuran biasa: きや dibaca ki-ya, dua suku kata.",
          examples: `
きゃ | kya | き + ゃ kecil
しゅ | shu | し + ゅ kecil
ちょ | cho | ち + ょ kecil
とうきょう | tōkyō | Tokyo`,
          mood: "think",
        },
        {
          title: "っ kecil dan vokal panjang",
          say: "つ yang ditulis kecil (っ) tidak dibaca tsu. Ia menandai jeda singkat yang menggandakan konsonan sesudahnya, jadi きって dibaca kit-te.\n\nVokal panjang dalam hiragana ditulis dengan menambah huruf vokal, misalnya おかあさん (okāsan). う setelah o juga memanjangkan o, seperti とうきょう. Panjang pendeknya bunyi bisa mengubah arti, jadi pasang telinga baik-baik.",
          examples: `
きって | kitte | Perangko
きて | kite | Datanglah
おばあさん | obāsan | Nenek
おばさん | obasan | Bibi`,
          mood: "focus",
        },
      ],
    },
  },

  korea: {
    start: "Ayo mulai dari empat konsonan pertama: ㄱ ㄴ ㄷ ㄹ.",
    sections: {
      "Konsonan dasar": [
        {
          title: "Hangeul, huruf yang dirancang",
          say: "Hangeul diciptakan Raja Sejong pada tahun 1443 dan diumumkan tahun 1446, supaya rakyat biasa bisa membaca dan menulis. Sebelumnya orang Korea pakai aksara Tionghoa yang sulit dipelajari.\n\nHangeul itu abjad, sama seperti a, b, c: satu huruf mewakili satu bunyi. Konsonan dasarnya cuma 14 dan vokal dasarnya 10.",
          examples: `
한글 | hangeul | Hangeul
세종대왕 | sejong daewang | Raja Sejong Agung`,
          mood: "wave",
        },
        {
          title: "Bentuk konsonan meniru mulut",
          say: "Bentuk konsonan dasar meniru posisi mulut waktu mengucapkannya. ㄱ menggambarkan pangkal lidah yang naik, ㄴ ujung lidah yang menyentuh gusi, ㅁ bentuk mulut, ㅅ gigi, dan ㅇ tenggorokan.\n\nKonsonan lain dibuat dengan menambah garis. ㄱ diberi garis jadi ㅋ yang berembus, dan ㄷ jadi ㅌ.",
          examples: `
ㄱ | g / k | Pangkal lidah
ㄴ | n | Ujung lidah menyentuh gusi
ㅁ | m | Bentuk mulut
ㅅ | s | Gigi`,
          mood: "think",
        },
        {
          title: "Huruf disusun menjadi blok",
          say: "Hangeul tidak ditulis berderet seperti huruf Latin. Huruf-hurufnya disusun jadi satu blok untuk tiap suku kata, dan blok selalu diawali konsonan.\n\nKalau suku katanya diawali vokal, di depannya ditulis ㅇ yang tidak berbunyi. Jadi 아 dibaca a saja. Cara menyusun blok kita pelajari lengkap di bagian terakhir huruf.",
          examples: `
가 | ga | ㄱ + ㅏ
한 | han | ㅎ + ㅏ + ㄴ
아 | a | ㅇ tidak berbunyi + ㅏ`,
          mood: "focus",
        },
        {
          title: "Konsonan yang bunyinya bergeser",
          say: "ㄱ, ㄷ, ㅂ, dan ㅈ terdengar seperti k, t, p, c di awal kata, tapi seperti g, d, b, j di tengah kata. Makanya romanisasinya ditulis g / k.\n\nㄹ dibaca r di antara dua vokal dan l di akhir suku kata. Dengarkan rekamannya, jangan cuma membaca romanisasinya.",
          examples: `
바다 | bada | Laut
물 | mul | Air
다리 | dari | Kaki, jembatan`,
          mood: "wink",
        },
      ],
      "Vokal dasar": [
        {
          title: "Vokal dari langit, bumi, dan manusia",
          say: "Vokal Hangeul dibuat dari tiga lambang: titik untuk langit, garis datar ㅡ untuk bumi, dan garis tegak ㅣ untuk manusia. Titik itu sekarang ditulis sebagai garis pendek.\n\nVokal tegak seperti ㅏ dan ㅓ ditulis di kanan konsonan, sedangkan vokal datar seperti ㅗ dan ㅜ ditulis di bawahnya. Garis pendek ganda menambah bunyi y: ㅏ (a) jadi ㅑ (ya). Lalu ada ㅓ (eo), yaitu o dengan mulut terbuka. Bunyinya beda dengan ㅗ (o) yang bibirnya membulat.",
          examples: `
아 | a | Vokal tegak di kanan
오 | o | Vokal datar di bawah
야 | ya | Garis ganda menambah y
어 | eo | o dengan mulut terbuka`,
          mood: "think",
        },
      ],
      "Konsonan ganda": [
        {
          title: "Konsonan ganda: bunyi tegang",
          say: "Konsonan dasar yang ditulis dua kali dibaca tegang: otot tenggorokan ditekan, tanpa embusan napas.\n\nJadi bahasa Korea punya tiga jenis bunyi k: ㄱ yang biasa, ㅋ yang berembus, dan ㄲ yang tegang. Begitu juga ㄷ ㅌ ㄸ, ㅂ ㅍ ㅃ, dan ㅈ ㅊ ㅉ. Coba dengarkan dan bandingkan ketiganya.",
          examples: `
가 | ga | Biasa
카 | ka | Berhembus
까 | kka | Tegang`,
          mood: "focus",
        },
      ],
      "Vokal gabungan": [
        {
          title: "Vokal gabungan",
          say: "Vokal gabungan dibentuk dari dua vokal dasar. ㅏ + ㅣ jadi ㅐ (ae), ㅗ + ㅏ jadi ㅘ (wa), dan ㅜ + ㅓ jadi ㅝ (wo).\n\nDalam obrolan sehari-hari, ㅐ dan ㅔ bunyinya hampir sama, yaitu e. ㅙ, ㅚ, dan ㅞ juga terdengar mirip, kira-kira we.",
          examples: `
개 | gae | Anjing
사과 | sagwa | Apel
뭐 | mwo | Apa`,
          mood: "think",
        },
      ],
      "Membentuk suku kata": [
        {
          title: "Menyusun blok suku kata",
          say: "Sekarang semua huruf kita gabungkan. Tiap blok berisi konsonan awal dan vokal, lalu boleh ditambah konsonan akhir di bawahnya. Konsonan akhir ini namanya batchim.\n\nBlok dibaca dari kiri ke kanan, lalu dari atas ke bawah. Di akhir suku kata, konsonan dibaca pendek dan tertahan: ㄱ jadi k, ㄷ ㅅ ㅈ jadi t, dan ㅂ jadi p.",
          examples: `
가 | ga | Konsonan + vokal tegak
고 | go | Konsonan + vokal datar
밥 | bap | Nasi, dengan batchim ㅂ
한국 | hanguk | Korea`,
          mood: "focus",
        },
      ],
    },
  },

  mandarin: {
    start: "Ayo mulai dengan mendengarkan lima nada pada suku kata ma.",
    sections: {
      "Empat nada dan nada netral": [
        {
          title: "Bahasa tanpa abjad",
          say: "Bahasa Mandarin tidak punya abjad. Tiap karakternya, yang disebut hanzi, mewakili satu suku kata dan satu makna. Masalahnya, bentuk karakter tidak memberi tahu cara membacanya.\n\nMakanya kita belajar bunyinya lewat pinyin, ejaan huruf Latin yang resmi dipakai di Tiongkok sejak tahun 1958. Soal-soal di jalur ini selalu menampilkan pinyin untuk membantumu.",
          examples: `
你好 | nǐ hǎo | Halo
中国 | Zhōngguó | Tiongkok`,
          mood: "wave",
        },
        {
          title: "Nada mengubah arti",
          say: "Tiap suku kata punya nada, dan beda nada berarti beda kata. Nadanya ada empat, ditambah nada netral yang ringan.\n\nTanda di atas vokal pinyin menunjukkan nadanya: nada 1 tinggi datar (mā), nada 2 naik (má), nada 3 turun lalu naik (mǎ), nada 4 turun tajam (mà), dan nada netral tanpa tanda (ma).",
          examples: `
妈 | mā | Ibu
马 | mǎ | Kuda
骂 | mà | Memarahi`,
          mood: "think",
        },
        {
          title: "Nada 3 yang berubah",
          say: "Dua nada 3 berturut-turut susah diucapkan, jadi nada 3 yang pertama berubah jadi nada 2. 你好 ditulis nǐ hǎo, tapi diucapkan ní hǎo.\n\nJadi, dengarkan rekamannya dan tirukan naik-turun suaranya, jangan cuma hurufnya.",
          examples: `
你好 | nǐ hǎo | Diucapkan ní hǎo
很好 | hěn hǎo | Diucapkan hén hǎo`,
          mood: "wink",
        },
      ],
      "Bunyi awal (inisial)": [
        {
          title: "Suku kata: awal, akhir, dan nada",
          say: "Tiap suku kata Mandarin terdiri dari bunyi awal (inisial), bunyi akhir (final), dan nada. Misalnya hǎo terdiri dari h, ao, dan nada 3.\n\nBeberapa huruf pinyin tidak dibaca seperti bahasa Indonesia. b, d, g dibaca p, t, k tanpa embusan, sedangkan p, t, k berembus kuat. j, q, x diucapkan dengan ujung lidah di belakang gigi bawah, dan zh, ch, sh dengan ujung lidah melengkung ke atas.",
          examples: `
八 | bā | Delapan
爬 | pá | Memanjat
七 | qī | Tujuh
是 | shì | Adalah`,
          mood: "focus",
        },
      ],
      "Karakter dasar": [
        {
          title: "Karakter berasal dari gambar",
          say: "Karakter Mandarin tertua yang diketahui berumur lebih dari 3.000 tahun, berupa gambar yang diukir di tulang dan tempurung kura-kura. Banyak karakter dasar masih mirip benda aslinya: 山 seperti tiga puncak gunung, dan 木 seperti pohon.\n\nKarakter yang lebih rumit biasanya gabungan beberapa bagian. Contohnya 好 (baik), yang terdiri dari 女 (perempuan) dan 子 (anak). Jalur ini pakai karakter sederhana seperti di Tiongkok daratan.",
          examples: `
山 | shān | Gunung
木 | mù | Pohon
好 | hǎo | Baik (女 + 子)`,
          mood: "think",
        },
      ],
    },
  },

  rusia: {
    start: "Ayo mulai dari enam huruf pertama: А Б В Г Д Е.",
    sections: {
      "33 huruf": [
        {
          title: "Alfabet Kiril",
          say: "Bahasa Rusia ditulis dengan alfabet Kiril yang berisi 33 huruf. Alfabet ini disusun sekitar abad ke-10 dari huruf Yunani oleh murid-murid Santo Kirilus, makanya dinamai menurut namanya.\n\nKiril juga abjad, sama seperti huruf Latin. Satu huruf umumnya mewakili satu bunyi, dan kata dibaca dari kiri ke kanan.",
          examples: `
Россия | Rossiya | Rusia
Москва | Moskva | Moskow`,
          mood: "wave",
        },
        {
          title: "Tiga kelompok huruf",
          say: "Huruf Kiril bisa dibagi tiga kelompok. Ada yang bentuk dan bunyinya sama dengan huruf Latin, seperti А, К, М, О, dan Т. Ada yang mirip huruf Latin tapi bunyinya lain, seperti В (v), Н (n), Р (r), dan С (s).\n\nSisanya huruf baru, seperti Ж (zh), Ш (sh), dan Я (ya). Kelompok kedua yang paling menjebak, karena mata kita sudah terbiasa membacanya sebagai huruf Latin.",
          examples: `
мама | mama | Ibu
нос | nos | Hidung
рука | ruka | Tangan`,
          mood: "think",
        },
        {
          title: "Tekanan suara",
          say: "Tiap kata Rusia punya satu suku kata yang ditekan, dan letaknya tidak tetap. Huruf О yang tidak ditekan dibaca seperti a.\n\nJadi Москва dibaca maskva, dan молоко dibaca malako. Di buku pelajaran, suku kata yang ditekan sering diberi tanda aksen.",
          examples: `
молоко | malako | Susu
хорошо | kharasho | Baik`,
          mood: "focus",
        },
        {
          title: "Dua tanda tanpa bunyi",
          say: "Ь (tanda lunak) dan Ъ (tanda keras) tidak punya bunyi sendiri. Ь melunakkan konsonan di depannya, seolah ada sedikit bunyi i di belakangnya.\n\nЪ jarang dipakai, gunanya sebagai pemisah. Untuk sekarang, cukup kenali keduanya waktu membaca.",
          examples: `
мать | mat' | Ibu
день | den' | Hari`,
          mood: "wink",
        },
      ],
    },
  },

  arab: {
    start: "Ayo mulai dari empat huruf pertama: ا ب ت ث.",
    sections: {
      "28 huruf": [
        {
          title: "Huruf hijaiyah",
          say: "Bahasa Arab ditulis dengan 28 huruf hijaiyah, dari kanan ke kiri. Mungkin kamu sudah kenal sebagian hurufnya dari membaca Al-Qur'an.\n\nHuruf Arab adalah abjad konsonan. Yang ditulis terutama konsonannya, sedangkan vokal pendek a, i, u biasanya tidak ditulis. Vokal panjang ditulis dengan ا, و, dan ي.",
          examples: `
كتاب | kitāb | Buku
مرحبا | marḥaban | Halo`,
          mood: "wave",
        },
        {
          title: "Huruf yang tersambung",
          say: "Dalam satu kata, huruf Arab ditulis bersambung, mirip tulisan tegak bersambung waktu SD. Makanya bentuk huruf berubah menurut posisinya.\n\nAda enam huruf yang tidak pernah tersambung ke huruf sesudahnya: ا د ذ ر ز و. Huruf yang datang setelahnya ditulis terpisah.",
          examples: `
بيت | bayt | Rumah, semua huruf tersambung
ورد | ward | Mawar, semua huruf terpisah`,
          mood: "think",
        },
        {
          title: "Huruf yang dibedakan titik",
          say: "Banyak huruf Arab bentuknya sama dan cuma dibedakan oleh titiknya. ب punya satu titik di bawah, ت dua titik di atas, dan ث tiga titik di atas.\n\nAda juga huruf yang bunyinya khas Arab, seperti ح, ع, dan ق, yang diucapkan dari tenggorokan atau pangkal lidah. Untuk huruf-huruf ini, dengarkan rekamannya baik-baik.",
          examples: `
ب | b | Satu titik di bawah
ت | t | Dua titik di atas
ث | th | Tiga titik di atas`,
          mood: "focus",
        },
      ],
      "Harakat (tanda vokal)": [
        {
          title: "Harakat, tanda vokal pendek",
          say: "Vokal pendek tidak ditulis sebagai huruf. Gantinya, ada tanda kecil di atas atau di bawah huruf yang disebut harakat. Fathah (garis miring di atas) berbunyi a, kasrah (garis miring di bawah) berbunyi i, dan dammah (seperti koma kecil di atas) berbunyi u.\n\nSukun (lingkaran kecil) berarti tanpa vokal, dan syaddah (seperti huruf w kecil) menggandakan huruf. Di koran dan buku sehari-hari harakat jarang ditulis, tapi buku pelajaran memakainya.",
          examples: `
كَتَبَ | kataba | Dia menulis
مَدْرَسَة | madrasa | Sekolah`,
          mood: "think",
        },
      ],
      "Satu huruf, empat bentuk": [
        {
          title: "Bentuk awal, tengah, dan akhir",
          say: "Kebanyakan huruf punya empat bentuk: berdiri sendiri, di awal, di tengah, dan di akhir kata. Bentuk awal dan tengah biasanya lebih pendek karena tersambung ke huruf berikutnya.\n\nAmbil contoh ب: berdiri sendiri ب, di awal بـ, di tengah ـبـ, dan di akhir ـب. Titiknya selalu ada, jadi kamu tetap bisa mengenalinya.",
          examples: `
باب | bāb | Pintu
كلب | kalb | Anjing`,
          mood: "focus",
        },
      ],
    },
  },

  thai: {
    start: "Ayo mulai dari enam konsonan pertama, dimulai dari ก (ko kai).",
    sections: {
      "44 konsonan": [
        {
          title: "Aksara Thai",
          say: "Aksara Thai diturunkan dari aksara Khmer kuno, dan menurut tradisi disusun oleh Raja Ramkhamhaeng pada tahun 1283. Aksara ini ditulis dari kiri ke kanan, biasanya tanpa spasi antarkata.\n\nKonsonannya ada 44, tapi banyak yang bunyinya sama. Dua di antaranya, ฃ dan ฅ, malah sudah tidak dipakai lagi.",
          examples: `
ภาษาไทย | phasa thai | Bahasa Thai
สวัสดี | sawatdi | Halo`,
          mood: "wave",
        },
        {
          title: "Setiap konsonan punya nama",
          say: "Anak-anak Thai menghafal konsonan dengan nama benda. ก disebut ko kai (ayam), dan ข disebut kho khai (telur). Nama ini membantu membedakan huruf yang bunyinya sama.\n\nKonsonan juga dibagi tiga kelas: menengah, tinggi, dan rendah. Kelas inilah yang nanti ikut menentukan nada suku kata, jadi biasakan ingat kelasnya dari awal.",
          examples: `
ก | ko kai | Ayam, kelas menengah
ข | kho khai | Telur, kelas tinggi
ค | kho khwai | Kerbau, kelas rendah`,
          mood: "think",
        },
        {
          title: "Vokal mengelilingi konsonan",
          say: "Vokal Thai tidak berdiri sendiri. Letaknya bisa di depan, belakang, atas, atau bawah konsonan, tapi selalu dibaca sesudah konsonannya.\n\nMisalnya เ ditulis sebelum ก, tapi เก tetap dibaca ke. Kalau suku katanya diawali vokal, huruf อ dipakai sebagai pembawa.",
          examples: `
กา | ka | Vokal di belakang
กิ | ki | Vokal di atas
เก | ke | Vokal ditulis di depan`,
          mood: "focus",
        },
      ],
      "Vokal dasar": [
        {
          title: "Vokal pendek dan panjang",
          say: "Vokal Thai berpasangan, pendek dan panjang. Panjang pendeknya bisa mengubah arti, jadi dengarkan durasinya.\n\nWaktu belajar, vokal ditulis bersama อ sebagai tempatnya, seperti อะ (a pendek) dan อา (a panjang). Di dalam kata, อ diganti dengan konsonan yang sebenarnya.",
          examples: `
อะ | a | Pendek
อา | aa | Panjang
มา | ma | Datang`,
          mood: "think",
        },
      ],
      "Lima nada": [
        {
          title: "Lima nada bahasa Thai",
          say: "Sama seperti Mandarin, bahasa Thai bernada, dan nada mengubah arti. Nadanya ada lima: tengah, rendah, turun, tinggi, dan naik.\n\nNada ditentukan oleh kelas konsonan, jenis suku kata, dan tanda nada di atas konsonan. Untuk permulaan, kenali saja dulu bunyinya lewat contoh.",
          examples: `
ไม้ | mái | Kayu
ไม่ | mâi | Tidak
ใหม่ | mài | Baru`,
          mood: "focus",
        },
      ],
    },
  },

  hindi: {
    start: "Ayo mulai dari vokal: अ आ इ ई उ ऊ.",
    sections: {
      "Vokal (swar)": [
        {
          title: "Aksara Dewanagari",
          say: "Bahasa Hindi ditulis dengan aksara Dewanagari, yang juga dipakai untuk bahasa Sanskerta, Marathi, dan Nepali. Aksara ini berasal dari aksara Brahmi kuno, leluhur yang sama dengan aksara Jawa dan Bali.\n\nDewanagari ditulis dari kiri ke kanan. Garis datar di atas hurufnya menyambungkan satu kata.",
          examples: `
नमस्ते | namaste | Halo
हिंदी | hindī | Bahasa Hindi`,
          mood: "wave",
        },
        {
          title: "Vokal pendek dan panjang",
          say: "Vokal punya dua bentuk. Bentuk lengkap seperti अ, आ, dan इ dipakai di awal kata atau setelah vokal lain. Setelah konsonan, vokal ditulis sebagai tanda kecil yang disebut matra. Yang ini kita pelajari nanti.\n\nVokalnya berpasangan, pendek dan panjang: अ (a) dan आ (ā), इ (i) dan ई (ī), उ (u) dan ऊ (ū).",
          examples: `
आम | ām | Mangga
इमली | imlī | Asam jawa`,
          mood: "think",
        },
      ],
      "Konsonan (vyañjan)": [
        {
          title: "Konsonan membawa bunyi a",
          say: "Tiap konsonan Dewanagari sudah membawa vokal a. क dibaca ka, bukan k saja, mirip aksara Jawa ha na ca ra ka. Di akhir kata, bunyi a ini biasanya tidak diucapkan, jadi घर dibaca ghar.\n\nKonsonan disusun menurut tempat pengucapannya, dari tenggorokan sampai bibir. Tiap kelompok punya pasangan tanpa dan dengan embusan napas, seperti क (ka) dan ख (kha).",
          examples: `
कमल | kamal | Teratai
घर | ghar | Rumah`,
          mood: "think",
        },
      ],
      "Tanda vokal (matra)": [
        {
          title: "Matra: tanda vokal setelah konsonan",
          say: "Untuk mengganti bunyi a pada konsonan, tambahkan matra. ा membuat ā, ि membuat i, ी membuat ī, dan ु membuat u.\n\nYang sering bikin bingung adalah ि: tandanya ditulis di kiri konsonan, tapi dibaca sesudahnya. Jadi कि dibaca ki. Titik di atas huruf (anusvara) menandai bunyi sengau.",
          examples: `
का | kā | क + ा
कि | ki | Tanda di kiri, dibaca sesudahnya
किताब | kitāb | Buku`,
          mood: "focus",
        },
      ],
    },
  },
};

const howSlide = (start: string): TeachSlide => ({
  kicker: "Cara belajar huruf",
  title: "Langkah belajar huruf di jalur",
  say: `Tiap kelompok huruf dipelajari dalam beberapa langkah. Santai saja, ulangi pelajaran yang terasa sulit sampai lancar.\n\n${start}`,
  points: [
    "Kenali: ketuk kartu untuk mendengar bunyi tiap huruf.",
    "Latihan: tebak bunyinya, lalu cari huruf dari bunyinya.",
    "Menulis: jiplak urutan goresan, lalu tulis dari ingatan.",
    "Ulangan: semua huruf satu kumpulan diacak.",
  ],
  mood: "proud",
});

const cache = new Map<string, Record<string, TeachSlide[]> | null>();

/** Slide penjelasan per judul bagian huruf; bagian pertama ditutup langkah belajar huruf. */
export function letterTeach(slug: string): Record<string, TeachSlide[]> | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const raw = RAW[slug];
  let out: Record<string, TeachSlide[]> | null = null;
  if (raw) {
    out = {};
    Object.entries(raw.sections).forEach(([section, slides], i) => {
      const kicker = i === 0 ? "Dasar huruf" : `Huruf baru: ${section}`;
      const list: TeachSlide[] = slides.map((s) => ({ kicker, title: s.title, say: s.say, points: s.points, examples: s.examples ? examples(s.examples) : undefined, mood: s.mood }));
      out![section] = i === 0 ? [...list, howSlide(raw.start)] : list;
    });
  }
  cache.set(slug, out);
  return out;
}
