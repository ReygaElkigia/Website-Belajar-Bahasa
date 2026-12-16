/**
 * Pelajaran pembuka "Mengenal bahasa …": Ikana menjelaskan ciri bahasa itu
 * dibandingkan bahasa Indonesia sebelum pelajaran pertama, seperti guru les
 * di pertemuan pertama. Setiap bahasa punya beberapa slide dan tiga soal
 * singkat (format sama dengan soal tata bahasa).
 */

import { examples } from "./define";
import { parseDrills, type Drill } from "./grammarDrills/parse";
import type { Example } from "./types";
import type { Parsed, Role } from "./coach/types";
import { assertCoachTitles, coachFor, coachSlide } from "./coach";

/** Satu slide penjelasan: Ikana mengucapkan `say`, contoh bisa didengar. */
export interface TeachSlide {
  /** Label kecil di atas judul, mis. "Tata bahasa" atau "Tujuan unit". */
  kicker: string;
  title: string;
  /** Penjelasan Ikana, satu sampai tiga paragraf pendek dipisah baris kosong. */
  say: string;
  /** Poin singkat, mis. urutan pelajaran unit. */
  points?: string[];
  examples?: Example[];
  /** Ekspresi Ikana di slide ini. */
  mood?: "wave" | "happy" | "think" | "wink" | "cheer" | "proud" | "focus";
  /** Slide Trik guru les: rumus papan tulis, langkah menerapkan, dan bedah kalimat S-P-O-K. */
  formula?: { text: string; role?: Role; join?: "+" | "," }[];
  steps?: string[];
  parse?: Parsed[];
}

export interface LanguageIntro {
  slides: TeachSlide[];
  drills: Drill[];
}

interface Raw {
  /** Satu kalimat: siapa penuturnya dan tulisannya. */
  glance: { say: string; examples: string };
  slides: { title: string; say: string; examples?: string; mood?: TeachSlide["mood"] }[];
  drills: string;
  /** Huruf yang dipelajari sesudah pertemuan ini (bahasa beraksara non-Latin); soal ceknya berbahasa Indonesia. */
  script?: string;
}

const RAW: Record<string, Raw> = {
  jepang: {
    glance: {
      say: "Bahasa Jepang dipakai sekitar 125 juta orang. Tulisannya pakai tiga jenis huruf: hiragana untuk bunyi dan akhiran tata bahasa, katakana untuk kata serapan, dan kanji untuk makna.\n\nUntungnya, bunyinya mirip bahasa Indonesia. Vokalnya a, i, u, e, o, dan hampir semua suku katanya berakhir dengan vokal.",
      examples: `
コーヒー | kōhī | kopi (katakana)
日本 | nihon | Jepang (kanji)
ありがとう | arigatō | terima kasih (hiragana)`,
    },
    slides: [
      {
        title: "Kata kerja selalu di akhir",
        say: "Bahasa Indonesia berpola subjek, kata kerja, objek. Bahasa Jepang berpola subjek, objek, lalu kata kerja paling akhir.\n\nJadi \"saya makan roti\" berubah jadi \"saya roti makan\".",
        examples: `
私はパンを食べます。 | watashi wa pan o tabemasu. | Saya makan roti.
毎日コーヒーを飲みます。 | mainichi kōhī o nomimasu. | Setiap hari saya minum kopi.`,
      },
      {
        title: "Partikel: penanda fungsi kata",
        say: "Bahasa Jepang punya partikel, yaitu kata kecil yang ditaruh setelah kata untuk menunjukkan fungsinya.\n\nは menandai topik, を objek, に tujuan atau waktu, dan で tempat kegiatan. Partikel inilah yang paling sering kamu latih di jalur.",
        examples: `
学校に行きます。 | gakkō ni ikimasu. | Saya pergi ke sekolah.
家で勉強します。 | ie de benkyō shimasu. | Saya belajar di rumah.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah karena waktu, bukan orang",
        say: "Kata kerja bahasa Jepang sama untuk saya, kamu, dan dia. Yang berubah cuma akhirannya, tergantung sekarang, lampau, atau menyangkal.\n\nSubjeknya juga sering dibuang kalau sudah jelas dari konteks.",
        examples: `
食べます | tabemasu | makan
食べました | tabemashita | sudah makan
食べません | tabemasen | tidak makan`,
      },
      {
        title: "Bentuk sopan です dan ます",
        say: "Ke orang yang belum akrab, orang Jepang pakai bentuk sopan berakhiran です dan ます. Jalur ini mengajarkan bentuk sopan dulu karena paling aman dipakai.\n\nTambahkan さん setelah nama orang lain, tapi jangan setelah namamu sendiri.",
        examples: `
田中さんは先生です。 | Tanaka-san wa sensei desu. | Pak/Bu Tanaka adalah guru.`,
        mood: "wink",
      },
    ],
    script: "hiragana dan katakana",
    drills: `
! Dalam bahasa Jepang, kata kerja diletakkan di ___ kalimat. | akhir | awal / tengah | 私はパンを食べます (watashi wa pan o tabemasu), harfiahnya "saya roti makan". | Polanya subjek, objek, lalu kata kerja paling akhir.
! Kata kecil seperti は, を, dan に yang menandai fungsi kata disebut ___. | partikel | imbuhan / kata sifat | 学校に行きます (gakkō ni ikimasu): に menandai tujuan. | Partikel ditaruh setelah kata untuk menunjukkan fungsinya, misalnya を untuk objek.
! Akhiran kata kerja Jepang berubah menurut ___. | waktu | pelaku / jumlah orang | 食べます (tabemasu) makan, 食べました (tabemashita) sudah makan. | Kata kerjanya sama untuk saya, kamu, dan dia; yang berubah adalah akhiran waktu dan penyangkalan.`,
  },
  korea: {
    glance: {
      say: "Bahasa Korea dipakai sekitar 80 juta orang. Hurufnya, Hangeul, dibuat pada abad ke-15 supaya gampang dipelajari rakyat.\n\nTiap huruf mewakili satu bunyi, lalu disusun jadi blok suku kata. Misalnya ㅎ + ㅏ + ㄴ jadi 한.",
      examples: `
한국 | hanguk | Korea
안녕하세요 | annyeonghaseyo | halo`,
    },
    slides: [
      {
        title: "Kata kerja di akhir kalimat",
        say: "Bahasa Korea berpola subjek, objek, lalu kata kerja. \"Saya makan nasi\" jadi \"saya nasi makan\".",
        examples: `
저는 밥을 먹어요. | jeoneun babeul meogeoyo. | Saya makan nasi.
저는 학교에 가요. | jeoneun hakgyoe gayo. | Saya pergi ke sekolah.`,
      },
      {
        title: "Partikel ikut bunyi kata sebelumnya",
        say: "Sama seperti bahasa Jepang, bahasa Korea juga punya partikel. 은/는 menandai topik, 이/가 subjek, dan 을/를 objek.\n\nBentuknya tergantung kata sebelumnya. Kalau kata itu berakhir konsonan, pakai 을. Kalau berakhir vokal, pakai 를.",
        examples: `
밥을 먹어요. | babeul meogeoyo. | (Saya) makan nasi.
커피를 마셔요. | keopireul masyeoyo. | (Saya) minum kopi.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah karena waktu dan kesopanan",
        say: "Kata kerja Korea tidak berubah karena pelaku. Yang mengubahnya adalah waktu dan tingkat kesopanan.\n\nMau menyangkal? Cukup taruh 안 di depan kata kerja.",
        examples: `
먹어요 | meogeoyo | makan
먹었어요 | meogeosseoyo | sudah makan
안 먹어요 | an meogeoyo | tidak makan`,
      },
      {
        title: "Akhiran sopan -요",
        say: "Akhiran -요 adalah bentuk sopan sehari-hari, dan bentuk inilah yang dipakai di jalur ini. Bentuk -습니다 lebih resmi, biasa dipakai di berita dan pidato.\n\nKalau mau memanggil orang dengan sopan, tambahkan 씨 setelah namanya.",
        examples: `
감사합니다. | gamsahamnida. | Terima kasih. (resmi)
고마워요. | gomawoyo. | Terima kasih. (sopan sehari-hari)`,
        mood: "wink",
      },
    ],
    script: "Hangeul",
    drills: `
! Dalam bahasa Korea, kata kerja diletakkan di ___ kalimat. | akhir | awal / tengah | 저는 밥을 먹어요 (jeoneun babeul meogeoyo), harfiahnya "saya nasi makan". | Polanya subjek, objek, lalu kata kerja.
! Setelah kata yang berakhiran vokal, partikel objeknya adalah ___. | 를 {reul} | 을 {eul} / 은 {eun} | 커피를 마셔요 (keopireul masyeoyo): saya minum kopi. | 커피 berakhiran vokal, jadi memakai 를. Setelah konsonan dipakai 을.
! Akhiran sopan sehari-hari yang dipakai di jalur ini adalah ___. | -요 {-yo} | -다 {-da} / -니 {-ni} | 감사해요 (gamsahaeyo): terima kasih. | -요 adalah bentuk sopan sehari-hari; -습니다 lebih resmi.`,
  },
  mandarin: {
    glance: {
      say: "Bahasa Mandarin punya penutur asli terbanyak di dunia, lebih dari 900 juta orang. Tulisannya pakai hanzi, karakter yang mewakili makna. Di jalur ini hanzi selalu ditemani pinyin, yaitu cara baca dengan huruf Latin.\n\nKita pakai hanzi sederhana, seperti di Tiongkok dan Singapura.",
      examples: `
中国 | Zhōngguó | Tiongkok
你好 | nǐ hǎo | halo`,
    },
    slides: [
      {
        title: "Nada mengubah arti",
        say: "Mandarin punya empat nada ditambah nada netral. Suku kata yang sama bisa punya arti yang jauh berbeda kalau nadanya lain.\n\nTanda di atas pinyin menunjukkan nadanya. Coba dengarkan contoh ini, lalu tiru naik-turunnya.",
        examples: `
妈 | mā | ibu (nada datar tinggi)
马 | mǎ | kuda (nada turun lalu naik)`,
        mood: "focus",
      },
      {
        title: "Susunan kalimat mirip bahasa Indonesia",
        say: "Polanya subjek, kata kerja, objek, sama seperti bahasa Indonesia. Bedanya, keterangan tempat dan waktu ditaruh sebelum kata kerja.\n\nJadi \"saya makan di rumah\" berubah jadi \"saya di rumah makan\".",
        examples: `
我吃饭。 | wǒ chī fàn. | Saya makan.
我在家吃饭。 | wǒ zài jiā chī fàn. | Saya makan di rumah.`,
      },
      {
        title: "Kata kerja tidak pernah berubah",
        say: "Kata kerja Mandarin tidak berubah karena pelaku maupun waktu. Waktunya cukup ditunjukkan lewat kata seperti 昨天 (kemarin) atau partikel 了.\n\nKalimat negatifnya juga gampang: taruh 不 di depan kata kerja.",
        examples: `
我昨天吃饭了。 | wǒ zuótiān chī fàn le. | Kemarin saya sudah makan.
我不喝咖啡。 | wǒ bù hē kāfēi. | Saya tidak minum kopi.`,
        mood: "happy",
      },
      {
        title: "Bertanya cukup dengan 吗",
        say: "Untuk pertanyaan ya atau tidak, kalimatnya tidak perlu dibalik. Cukup tambahkan 吗 di akhir.\n\nMandarin juga punya kata penggolong di antara angka dan benda, mirip \"seorang\" atau \"sebuah\".",
        examples: `
你是学生吗？ | nǐ shì xuésheng ma? | Apakah kamu pelajar?
一个人 | yí ge rén | seorang`,
        mood: "wink",
      },
    ],
    script: "pinyin dan nada",
    drills: `
! Dalam bahasa Mandarin, suku kata yang sama bisa berbeda arti karena ___. | nadanya | hurufnya / panjangnya | 妈 (mā) ibu, 马 (mǎ) kuda. | Mandarin punya empat nada ditambah nada netral; tanda di atas pinyin menunjukkan nadanya.
! Ejaan huruf Latin untuk membaca hanzi disebut ___. | pinyin | kanji / hangeul | 你好 ditulis nǐ hǎo dalam pinyin. | Pinyin menunjukkan bunyi dan nada setiap karakter.
! Untuk membuat pertanyaan ya atau tidak, tambahkan ___ di akhir kalimat. | 吗 {ma} | 不 {bù} / 了 {le} | 你好吗？(nǐ hǎo ma?): apa kabar? | 吗 mengubah pernyataan menjadi pertanyaan ya atau tidak, sedangkan 不 dipakai untuk menyangkal.`,
  },
  arab: {
    glance: {
      say: "Bahasa Arab dipakai lebih dari 20 negara dan dipakai luas di dunia Islam. Tulisannya dari kanan ke kiri dengan huruf yang bersambung, dan vokal pendeknya biasanya tidak ditulis.\n\nJalur ini pakai bahasa Arab Standar (fusha). Sebenarnya kamu sudah kenal banyak katanya, misalnya kitab, waktu, dan ilmu.",
      examples: `
كِتَاب | kitāb | buku
مَرْحَبًا | marḥaban | halo`,
    },
    slides: [
      {
        title: "Kalimat tanpa \"adalah\"",
        say: "Untuk kalimat masa sekarang, bahasa Arab tidak pakai kata \"adalah\", sama seperti bahasa Indonesia sehari-hari.\n\nKata sifatnya juga ditaruh setelah kata benda, persis bahasa kita.",
        examples: `
أنا طالب. | anā ṭālib. | Saya pelajar.
بيت كبير | bayt kabīr | rumah besar`,
        mood: "happy",
      },
      {
        title: "Setiap kata benda punya jenis kelamin",
        say: "Kata benda bahasa Arab itu maskulin atau feminin. Yang feminin biasanya berakhiran ة (ta marbuta).\n\nKata sifat dan kata kerja ikut menyesuaikan. Makanya \"pelajar\" untuk laki-laki dan perempuan ditulis berbeda.",
        examples: `
هو طالب. | huwa ṭālib. | Dia (laki-laki) pelajar.
هي طالبة. | hiya ṭāliba. | Dia (perempuan) pelajar.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Siapa pelakunya kelihatan dari awalan dan akhiran kata kerja. أ untuk saya, ت untuk kamu, dan ي untuk dia laki-laki.\n\nBanyak kata dibangun dari akar tiga huruf. Akar ك-ت-ب, misalnya, berhubungan dengan menulis: كتاب (buku) dan مكتب (kantor).",
        examples: `
أكتب | aktubu | saya menulis
تكتب | taktubu | kamu (lk) menulis
يكتب | yaktubu | dia (lk) menulis`,
      },
      {
        title: "ال berarti \"itu\" atau \"tersebut\"",
        say: "Awalan ال (al-) membuat kata benda jadi tertentu, mirip \"itu\" dalam bahasa Indonesia. Tanpa ال, artinya \"sebuah\".",
        examples: `
الكتاب | al-kitāb | buku itu
البيت كبير. | al-baytu kabīr. | Rumah itu besar.`,
        mood: "wink",
      },
    ],
    script: "huruf hijaiyah",
    drills: `
! Tulisan Arab dibaca dari ___. | kanan ke kiri | kiri ke kanan / atas ke bawah | كتاب (kitāb): buku, huruf pertamanya ك ada di kanan. | Bahasa Arab ditulis dan dibaca dari kanan ke kiri.
! Kata benda feminin biasanya berakhiran ___. | ة {ta marbuta} | ال {al} / و {wāw} | طالب (ṭālib) pelajar laki-laki, طالبة (ṭāliba) pelajar perempuan. | Ta marbuta (ة) di akhir kata biasanya menandai kata feminin.
! Awalan ال (al-) membuat kata benda menjadi ___. | tertentu | jamak / feminin | كتاب (kitāb) sebuah buku, الكتاب (al-kitāb) buku itu. | ال mirip "itu" dalam bahasa Indonesia.`,
  },
  jerman: {
    glance: {
      say: "Bahasa Jerman dipakai sekitar 130 juta orang di Jerman, Austria, dan Swiss. Hurufnya Latin dengan tambahan ä, ö, ü, dan ß.\n\nAda satu ciri yang langsung kelihatan: semua kata benda ditulis dengan huruf kapital.",
      examples: `
Guten Tag! | | Selamat siang!
Danke. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Tiga jenis kelamin: der, die, das",
        say: "Setiap kata benda bahasa Jerman punya jenis kelamin: maskulin (der), feminin (die), atau netral (das). Jenisnya sering tidak bisa ditebak dari artinya.\n\nMakanya, hafalkan kata benda sekalian dengan artikelnya. Ingat \"der Tisch\", jangan cuma \"Tisch\".",
        examples: `
der Tisch | | meja
die Lampe | | lampu
das Buch | | buku`,
        mood: "think",
      },
      {
        title: "Kata kerja di posisi kedua",
        say: "Di kalimat berita, kata kerja selalu menempati posisi kedua. Kalau kalimat diawali keterangan seperti \"heute\" (hari ini), subjeknya pindah ke belakang kata kerja.",
        examples: `
Ich trinke Kaffee. | | Saya minum kopi.
Heute trinke ich Kaffee. | | Hari ini saya minum kopi.`,
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Akhiran kata kerja berubah sesuai pelakunya: -e untuk ich, -st untuk du, dan -t untuk er, sie, es.",
        examples: `
ich trinke | | saya minum
du trinkst | | kamu minum
er trinkt | | dia minum`,
      },
      {
        title: "Sie dan du",
        say: "Ke orang yang belum akrab, pakai Sie (Anda), dan tulis selalu dengan huruf kapital. Du (kamu) untuk teman, keluarga, dan anak-anak.",
        examples: `
Wie heißen Sie? | | Siapa nama Anda?
Wie heißt du? | | Siapa namamu?`,
        mood: "wink",
      },
    ],
    drills: `
___ Buch ist neu. | Das | Der / Die | Buku itu baru. | Buch bergender netral: das Buch. |
? | Heute trinke ich Kaffee. | Heute ich trinke Kaffee. / Heute ich Kaffee trinke. | Hari ini saya minum kopi. | Kata kerja selalu di posisi kedua, jadi ich pindah ke belakangnya. |
Du ___ Wasser. | trinkst | trinke / trinkt | Kamu minum air. | Untuk du, akhiran kata kerjanya -st. |`,
  },
  prancis: {
    glance: {
      say: "Bahasa Prancis dipakai sekitar 300 juta orang di lima benua. Hurufnya Latin dengan tanda seperti é, è, dan ç.\n\nSiap-siap, banyak huruf di akhir kata tidak dibaca. Paris dibaca \"pa-ri\".",
      examples: `
Bonjour ! | | Halo! / Selamat pagi!
Merci. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Kata benda maskulin dan feminin",
        say: "Setiap kata benda bahasa Prancis maskulin (le, un) atau feminin (la, une). Sebelum vokal, le dan la jadi l'. Bentuk jamaknya les.\n\nJadi, hafalkan kata benda sekalian dengan artikelnya.",
        examples: `
le livre | | buku itu
la table | | meja itu
l'école | | sekolah itu`,
        mood: "think",
      },
      {
        title: "Susunan kalimat mirip bahasa Indonesia",
        say: "Polanya subjek, kata kerja, objek. Kata sifat umumnya juga di belakang kata benda, seperti bahasa Indonesia.\n\nBedanya ada di kalimat negatif: kata kerjanya diapit ne dan pas.",
        examples: `
une voiture rouge | | mobil merah
Je ne parle pas anglais. | | Saya tidak berbicara bahasa Inggris.`,
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Akhiran kata kerja berubah sesuai pelakunya. Untungnya, bentuk untuk je, tu, dan il sering dibaca sama walaupun tulisannya beda.",
        examples: `
je parle | | saya berbicara
nous parlons | | kami berbicara
vous parlez | | Anda/kalian berbicara`,
      },
      {
        title: "Vous dan tu",
        say: "Pakai vous ke orang yang belum akrab atau lebih tua. Tu untuk teman dan keluarga.",
        examples: `
Comment allez-vous ? | | Apa kabar Anda?
Ça va ? | | Apa kabar? (santai)`,
        mood: "wink",
      },
    ],
    drills: `
Je ___ parle pas anglais. | ne | pas / non | Saya tidak berbicara bahasa Inggris. | Kalimat negatif: ne … pas mengapit kata kerja. |
___ table est grande. | La | Le / Les | Meja itu besar. | Table bergender feminin: la table. |
Nous ___ français. | parlons | parle / parlez | Kami berbicara bahasa Prancis. | Untuk nous, akhirannya -ons. |`,
  },
  spanyol: {
    glance: {
      say: "Bahasa Spanyol dipakai lebih dari 500 juta orang di lebih dari 20 negara. Cara bacanya hampir sama dengan tulisannya, persis bahasa Indonesia.\n\nYang perlu diingat cuma beberapa: ñ dibaca \"ny\", j dibaca seperti \"h\" yang kuat, dan ada tanda tanya pembuka ¿.",
      examples: `
¡Hola! | | Halo!
¿Cómo estás? | | Apa kabar?`,
    },
    slides: [
      {
        title: "Kata benda maskulin dan feminin",
        say: "Kata benda Spanyol maskulin (el, un) atau feminin (la, una). Biasanya kata berakhiran -o itu maskulin, dan yang berakhiran -a feminin.\n\nKata sifat ikut menyesuaikan, dan umumnya ditaruh di belakang kata benda.",
        examples: `
el libro | | buku itu
la casa blanca | | rumah putih itu`,
        mood: "think",
      },
      {
        title: "Subjek sering dihilangkan",
        say: "Akhiran kata kerja sudah menunjukkan pelakunya, jadi yo (saya) atau tú (kamu) sering tidak diucapkan.",
        examples: `
Hablo español. | | Saya berbicara bahasa Spanyol.
¿Hablas inglés? | | Kamu berbicara bahasa Inggris?`,
      },
      {
        title: "Dua kata \"adalah\": ser dan estar",
        say: "Ser dipakai untuk identitas dan sifat yang tetap, misalnya pekerjaan atau asal. Estar untuk keadaan sementara dan lokasi.",
        examples: `
Soy estudiante. | | Saya pelajar.
Estoy cansado. | | Saya lelah.`,
      },
      {
        title: "Usted dan tú",
        say: "Pakai usted ke orang yang belum akrab atau lebih tua, dan tú ke teman.",
        examples: `
¿Cómo está usted? | | Apa kabar Anda?`,
        mood: "wink",
      },
    ],
    drills: `
___ casa es grande. | La | El / Los | Rumah itu besar. | Casa bergender feminin: la casa. |
Yo ___ español. | hablo | hablas / habla | Saya berbicara bahasa Spanyol. | Untuk yo, akhirannya -o. |
Hoy ___ cansado. | estoy | soy / es | Hari ini saya lelah. | Keadaan sementara memakai estar. |`,
  },
  italia: {
    glance: {
      say: "Bahasa Italia dipakai sekitar 65 juta orang. Cara bacanya hampir sama dengan tulisannya, dan vokalnya jelas seperti bahasa Indonesia.\n\nKonsonan ganda diucapkan lebih tertahan, seperti di pizza dan notte.",
      examples: `
Ciao! | | Halo!
Grazie. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Kata benda maskulin dan feminin",
        say: "Kata benda berakhiran -o biasanya maskulin (il), dan yang berakhiran -a feminin (la). Saat jamak, akhirannya ikut berubah: -o jadi -i, -a jadi -e.",
        examples: `
il libro, i libri | | buku, buku-buku
la casa, le case | | rumah, rumah-rumah`,
        mood: "think",
      },
      {
        title: "Subjek sering dihilangkan",
        say: "Mirip bahasa Spanyol, akhiran kata kerja sudah memberi tahu siapa pelakunya. Makanya io (saya) dan tu (kamu) sering tidak diucapkan.",
        examples: `
Parlo italiano. | | Saya berbicara bahasa Italia.
Parli inglese? | | Kamu berbicara bahasa Inggris?`,
      },
      {
        title: "Kata sifat ikut kata bendanya",
        say: "Kata sifat biasanya di belakang kata benda, sama seperti bahasa Indonesia. Akhirannya ikut jenis kelamin dan jumlah kata bendanya.",
        examples: `
una casa bianca | | rumah putih
un libro nuovo | | buku baru`,
      },
      {
        title: "Lei dan tu",
        say: "Ke orang yang belum akrab, pakai Lei (Anda). Tu untuk teman dan keluarga.",
        examples: `
Come sta? | | Apa kabar Anda?
Come stai? | | Apa kabarmu?`,
        mood: "wink",
      },
    ],
    drills: `
___ casa è bella. | La | Il / Lo | Rumah itu indah. | Casa feminin: la casa. |
Io ___ italiano. | parlo | parli / parla | Saya berbicara bahasa Italia. | Untuk io, akhirannya -o. |
Ho due ___. | libri | libro / libre | Saya punya dua buku. | Libro maskulin, jamaknya -i: libri. |`,
  },
  rusia: {
    glance: {
      say: "Bahasa Rusia dipakai sekitar 250 juta orang. Hurufnya Kiril, ada 33. Beberapa mirip huruf Latin, tapi bunyinya lain: Р dibaca r, Н dibaca n, С dibaca s, dan В dibaca v.\n\nTekanan kata juga penting. O yang tidak ditekan terdengar seperti a.",
      examples: `
Привет! | privet! | Halo!
молоко | moloko | susu (dibaca malakó)`,
    },
    slides: [
      {
        title: "Tanpa \"adalah\" dan tanpa artikel",
        say: "Kalimat masa kini dalam bahasa Rusia tidak pakai \"adalah\", sama seperti bahasa Indonesia. Artikel seperti the atau a juga tidak ada.",
        examples: `
Я студент. | ya student. | Saya pelajar.
Это дом. | eto dom. | Ini rumah.`,
        mood: "happy",
      },
      {
        title: "Tiga jenis kelamin kata benda",
        say: "Kata benda berakhiran konsonan biasanya maskulin, berakhiran -а atau -я feminin, dan berakhiran -о atau -е netral.\n\nKata seperti мой (milik saya) ikut menyesuaikan.",
        examples: `
мой стол | moy stol | meja saya
моя книга | moya kniga | buku saya
моё окно | moyo okno | jendela saya`,
        mood: "think",
      },
      {
        title: "Akhiran berubah menurut fungsi (kasus)",
        say: "Akhiran kata benda berubah sesuai fungsinya dalam kalimat. Misalnya, книга (buku) berubah jadi книгу kalau dipakai sebagai objek. Karena fungsinya sudah ketahuan dari akhiran, urutan kata Rusia cukup bebas.",
        examples: `
Это книга. | eto kniga. | Ini buku.
Я читаю книгу. | ya chitayu knigu. | Saya membaca buku.`,
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Akhiran kata kerja berubah sesuai pelakunya. Ke orang yang belum akrab, pakai Вы (Anda), jangan ты (kamu).",
        examples: `
я читаю | ya chitayu | saya membaca
ты читаешь | ty chitayesh | kamu membaca
он читает | on chitayet | dia membaca`,
        mood: "wink",
      },
    ],
    script: "huruf Kiril",
    drills: `
! Huruf Kiril Р dibaca ___. | r | p / b | Россия (Rossiya): Rusia. | Р mirip huruf P Latin, tetapi bunyinya r.
! Huruf О yang tidak ditekan dibaca seperti ___. | a | u / e | молоко dibaca malako: susu. | Hanya О yang ditekan dibaca o; selebihnya terdengar seperti a.
! Kata benda Rusia yang berakhiran -а biasanya berjenis ___. | feminin | maskulin / netral | мама (mama): ibu, книга (kniga): buku. | Berakhiran konsonan biasanya maskulin, -а atau -я feminin, -о atau -е netral.`,
  },
  thai: {
    glance: {
      say: "Bahasa Thai dipakai sekitar 60 juta orang. Aksaranya punya 44 konsonan, dan vokalnya bisa muncul di depan, atas, bawah, atau belakang konsonan.\n\nAntarkata tidak diberi spasi. Spasi baru dipakai untuk memisahkan kalimat atau bagian kalimat.",
      examples: `
สวัสดี | sawatdi | halo
ขอบคุณ | khop khun | terima kasih`,
    },
    slides: [
      {
        title: "Nada mengubah arti",
        say: "Bahasa Thai punya lima nada: datar, rendah, turun, tinggi, dan naik. Dua kata yang bunyinya mirip bisa beda arti gara-gara nada.\n\nDengarkan contohnya, lalu tiru nadanya juga, jangan cuma hurufnya.",
        examples: `
ไม้ | mái | kayu (nada tinggi)
ไม่ | mâi | tidak (nada turun)`,
        mood: "focus",
      },
      {
        title: "Susunan kalimat mirip bahasa Indonesia",
        say: "Polanya subjek, kata kerja, objek, dan kata sifatnya ada di belakang kata benda. Persis bahasa Indonesia.",
        examples: `
ฉันกินข้าว | chan kin khao | Saya makan nasi.
บ้านใหญ่ | ban yai | rumah besar`,
        mood: "happy",
      },
      {
        title: "Kata kerja tidak berubah",
        say: "Kata kerja Thai tidak pernah berubah bentuk. Waktunya ditunjukkan lewat kata tambahan: แล้ว di akhir berarti sudah, dan จะ sebelum kata kerja berarti akan.",
        examples: `
ฉันกินข้าวแล้ว | chan kin khao laeo | Saya sudah makan.
ฉันจะไปตลาด | chan cha pai talat | Saya akan pergi ke pasar.`,
      },
      {
        title: "Partikel sopan ครับ dan ค่ะ",
        say: "Orang Thai menutup kalimat dengan partikel sopan: ครับ kalau penuturnya laki-laki, ค่ะ kalau perempuan. Kata \"saya\" pun beda, ผม untuk laki-laki dan ฉัน untuk perempuan.",
        examples: `
สวัสดีครับ | sawatdi khrap | Halo. (penutur laki-laki)
สวัสดีค่ะ | sawatdi kha | Halo. (penutur perempuan)`,
        mood: "wink",
      },
    ],
    script: "aksara Thai",
    drills: `
! Bahasa Thai punya ___ nada. | lima | empat / tiga | ไม้ (mái) kayu, ไม่ (mâi) tidak. | Nadanya datar, rendah, turun, tinggi, dan naik.
! Untuk menunjukkan waktu, kata kerja bahasa Thai ___. | tidak berubah | berubah akhirannya / berubah awalannya | ฉันกินแล้ว (chan kin laeo): saya sudah makan. | Waktu ditunjukkan dengan kata tambahan seperti แล้ว (sudah) dan จะ (akan).
! Penutur laki-laki menutup kalimat sopan dengan partikel ___. | ครับ {khrap} | ค่ะ {kha} / ไหม {mai} | สวัสดีครับ (sawatdi khrap): halo, diucapkan laki-laki. | Laki-laki memakai ครับ, perempuan memakai ค่ะ.`,
  },
  hindi: {
    glance: {
      say: "Bahasa Hindi dipakai ratusan juta orang di India. Aksaranya Dewanagari, ditulis dari kiri ke kanan. Garis di atas hurufnya menyambungkan satu kata.\n\nBanyak kata Hindi bakal terasa akrab karena sama-sama berasal dari bahasa Sanskerta, misalnya bhasha (bahasa) dan raja.",
      examples: `
नमस्ते | namaste | halo
भाषा | bhāṣā | bahasa`,
    },
    slides: [
      {
        title: "Kata kerja di akhir kalimat",
        say: "Bahasa Hindi berpola subjek, objek, lalu kata kerja. \"Saya minum teh\" jadi \"saya teh minum\".\n\nKalimatnya biasanya ditutup bentuk \"adalah\" seperti हूँ atau है.",
        examples: `
मैं चाय पीता हूँ। | maiṃ chāy pītā hūṃ. | Saya (lk) minum teh.
यह किताब है। | yah kitāb hai. | Ini buku.`,
      },
      {
        title: "Kata depan ditaruh di belakang",
        say: "Kita bilang \"di rumah\", tapi dalam bahasa Hindi urutannya \"rumah di\". Kata seperti में (di dalam) dan पर (di atas) ditaruh setelah kata bendanya.",
        examples: `
घर में | ghar meṃ | di rumah
मेज़ पर | mez par | di atas meja`,
        mood: "think",
      },
      {
        title: "Kata kerja ikut jenis kelamin pelaku",
        say: "Kata benda Hindi itu maskulin atau feminin, dan kata kerjanya ikut jenis kelamin pelaku. Laki-laki bilang पीता हूँ, perempuan bilang पीती हूँ.",
        examples: `
मैं पीता हूँ। | maiṃ pītā hūṃ. | Saya minum. (laki-laki)
मैं पीती हूँ। | maiṃ pītī hūṃ. | Saya minum. (perempuan)`,
      },
      {
        title: "Tiga tingkat \"kamu\"",
        say: "आप (Anda) untuk orang yang dihormati, तुम (kamu) untuk teman, dan तू untuk yang akrab sekali. Untuk menghormati seseorang, tambahkan जी setelah namanya.",
        examples: `
आप कैसे हैं? | āp kaise haiṃ? | Apa kabar Anda?`,
        mood: "wink",
      },
    ],
    script: "aksara Dewanagari",
    drills: `
! Dalam bahasa Hindi, kata kerja diletakkan di ___ kalimat. | akhir | awal / tengah | मैं चाय पीता हूँ (main chāy pītā hūn), harfiahnya "saya teh minum". | Polanya subjek, objek, lalu kata kerja.
! Kata seperti में (di dalam) diletakkan ___ kata bendanya. | sesudah | sebelum / di tengah | घर में (ghar mein): di rumah, harfiahnya "rumah di". | Bahasa Hindi menaruh kata depan di belakang kata benda.
! Kepada orang yang dihormati, kata "kamu" yang dipakai adalah ___. | आप {āp} | तू {tū} / तुम {tum} | आप कैसे हैं? (āp kaise hain?): apa kabar Anda? | आप paling sopan, तुम untuk teman, dan तू untuk yang sangat akrab.`,
  },
  inggris: {
    glance: {
      say: "Bahasa Inggris dipakai sekitar satu setengah miliar orang dan jadi bahasa pergaulan internasional. Hurufnya sama dengan bahasa Indonesia.\n\nTapi ingat, ejaannya tidak selalu sesuai bunyi. Contohnya, k di knife tidak dibaca.",
      examples: `
Hello! | | Halo!
Thank you. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Kata sifat di depan kata benda",
        say: "Polanya subjek, kata kerja, objek, seperti bahasa Indonesia. Bedanya, kata sifat ditaruh di depan kata benda: \"rumah besar\" jadi \"big house\".",
        examples: `
a big house | | rumah besar
I have a red car. | | Saya punya mobil merah.`,
      },
      {
        title: "Kalimat wajib punya kata kerja",
        say: "Dalam bahasa Indonesia, \"saya pelajar\" sudah cukup. Bahasa Inggris wajib pakai to be: am, is, atau are.",
        examples: `
I am a student. | | Saya (seorang) pelajar.
She is happy. | | Dia senang.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah karena waktu",
        say: "Kata kerja Inggris berubah menurut waktu: sekarang, lampau, atau akan datang. Untuk he, she, dan it di masa kini, kata kerjanya dapat tambahan -s.",
        examples: `
I eat rice. | | Saya makan nasi.
She eats rice. | | Dia makan nasi.
I ate rice yesterday. | | Kemarin saya makan nasi.`,
      },
      {
        title: "Artikel a, an, dan the",
        say: "Benda tunggal yang bisa dihitung butuh artikel. A atau an berarti \"sebuah\", sedangkan the berarti \"itu\" untuk benda yang sudah jelas.",
        examples: `
an apple | | sebuah apel
the book on the table | | buku di atas meja itu`,
        mood: "wink",
      },
    ],
    drills: `
? | I have a big house. | I have a house big. / I have big a house. | Saya punya rumah besar. | Kata sifat ditaruh di depan kata benda. |
I ___ a student. | am | is / are | Saya seorang pelajar. | Untuk I, to be-nya am dan tidak boleh dihilangkan. |
She ___ rice every day. | eats | eat / eating | Dia makan nasi setiap hari. | He, she, dan it mendapat akhiran -s. |`,
  },
};

/** Slide penutup yang sama untuk semua bahasa: urutan belajar di jalur ini. */
const HOW: TeachSlide = {
  kicker: "Cara belajar",
  title: "Urutan belajar di setiap unit",
  say: "Tiap unit di jalur disusun seperti les privat. Ikuti lingkarannya dari atas ke bawah, satu per satu.\n\nSetelah ini ada tiga soal singkat untuk mengecek pemahamanmu. Salah juga tidak apa-apa, nanti Ikana jelaskan jawabannya.",
  points: [
    "Pengantar: Ikana menjelaskan tujuan unit dan aturan tata bahasanya.",
    "Kata baru: kenali kata dan pelafalannya.",
    "Latihan kalimat: pakai kata dan aturan tadi dalam kalimat.",
    "Frasa dan percakapan: ungkapan siap pakai dan dialog.",
    "Tantangan unit: ulangan semua materi untuk menamatkan unit.",
  ],
  mood: "proud",
};

/** Bahasa beraksara non-Latin: huruf dipelajari dulu sebelum unit pertama. */
const howWithScript = (script: string): TeachSlide => ({
  ...HOW,
  title: "Urutan belajarmu",
  say: `Habis pertemuan ini, kita belajar membaca ${script} dulu sebelum masuk unit pertama, karena soal-soal di unit pakai huruf itu. Sesudahnya, tiap unit disusun seperti les privat.\n\nSekarang ada tiga soal singkat berbahasa Indonesia untuk mengecek pemahamanmu. Salah juga tidak apa-apa, nanti Ikana jelaskan jawabannya.`,
  points: [`Huruf: Ikana cerita asal-usul dan cara membaca ${script}, lalu kita latihan sedikit demi sedikit.`, ...(HOW.points ?? [])],
});

const cache = new Map<string, LanguageIntro | null>();

export function languageIntro(slug: string, name: string): LanguageIntro | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const raw = RAW[slug];
  if (raw) assertCoachTitles(slug, "intro", raw.slides.map((s) => s.title));
  const out: LanguageIntro | null = raw
    ? {
        slides: [
          {
            kicker: "Pertemuan pertama",
            title: `Halo! Mari mengenal bahasa ${name}`,
            say: raw.glance.say,
            examples: examples(raw.glance.examples),
            mood: "wave",
          },
          ...raw.slides.flatMap((s) => {
            const slide: TeachSlide = { kicker: "Tata bahasa dasar", title: s.title, say: s.say, examples: s.examples ? examples(s.examples) : undefined, mood: s.mood };
            const c = coachFor(slug, "intro", s.title);
            return c ? [slide, coachSlide(s.title, c, `${slug}/intro`)] : [slide];
          }),
          raw.script ? howWithScript(raw.script) : HOW,
        ],
        drills: parseDrills(raw.drills),
      }
    : null;
  cache.set(slug, out);
  return out;
}
