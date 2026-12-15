/**
 * Pelajaran pembuka "Mengenal bahasa …": Ikana menjelaskan ciri bahasa itu
 * dibandingkan bahasa Indonesia sebelum pelajaran pertama, seperti guru les
 * di pertemuan pertama. Setiap bahasa punya beberapa slide dan tiga soal
 * singkat (format sama dengan soal tata bahasa).
 */

import { examples } from "./define";
import { parseDrills, type Drill } from "./grammarDrills/parse";
import type { Example } from "./types";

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
}

const RAW: Record<string, Raw> = {
  jepang: {
    glance: {
      say: "Bahasa Jepang dipakai sekitar 125 juta orang. Tulisannya memakai tiga jenis huruf: hiragana untuk bunyi dan akhiran tata bahasa, katakana untuk kata serapan, dan kanji untuk makna.\n\nKabar baiknya, bunyinya mirip bahasa Indonesia: vokalnya a, i, u, e, o, dan hampir semua suku katanya berakhir dengan vokal.",
      examples: `
コーヒー | kōhī | kopi (katakana)
日本 | nihon | Jepang (kanji)
ありがとう | arigatō | terima kasih (hiragana)`,
    },
    slides: [
      {
        title: "Kata kerja selalu di akhir",
        say: "Bahasa Indonesia berpola subjek, kata kerja, objek. Bahasa Jepang berpola subjek, objek, lalu kata kerja paling akhir.\n\nJadi \"saya makan roti\" menjadi \"saya roti makan\".",
        examples: `
私はパンを食べます。 | watashi wa pan o tabemasu. | Saya makan roti.
毎日コーヒーを飲みます。 | mainichi kōhī o nomimasu. | Setiap hari saya minum kopi.`,
      },
      {
        title: "Partikel: penanda fungsi kata",
        say: "Bahasa Jepang memakai partikel, kata kecil yang ditaruh setelah kata untuk menunjukkan fungsinya.\n\nは menandai topik, を menandai objek, に menandai tujuan atau waktu, dan で menandai tempat kegiatan. Partikel inilah yang paling sering dilatih di jalur.",
        examples: `
学校に行きます。 | gakkō ni ikimasu. | Saya pergi ke sekolah.
家で勉強します。 | ie de benkyō shimasu. | Saya belajar di rumah.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah karena waktu, bukan orang",
        say: "Kata kerja bahasa Jepang sama untuk saya, kamu, dan dia. Yang berubah adalah akhirannya: sekarang, lampau, atau menyangkal.\n\nSubjek juga sering dihilangkan kalau sudah jelas dari konteks.",
        examples: `
食べます | tabemasu | makan
食べました | tabemashita | sudah makan
食べません | tabemasen | tidak makan`,
      },
      {
        title: "Bentuk sopan です dan ます",
        say: "Kepada orang yang belum akrab, orang Jepang memakai bentuk sopan dengan akhiran です dan ます. Jalur ini mengajarkan bentuk sopan dulu karena paling aman dipakai.\n\nTambahkan さん setelah nama orang lain, tetapi jangan setelah nama sendiri.",
        examples: `
田中さんは先生です。 | Tanaka-san wa sensei desu. | Pak/Bu Tanaka adalah guru.`,
        mood: "wink",
      },
    ],
    drills: `
? | 私はパンを食べます。 | 私は食べますパンを。 / 食べます私はパンを。 | Saya makan roti. | Kata kerja selalu di akhir kalimat. | watashi wa pan o tabemasu.
学校___行きます。 | に {ni} | を {o} / で {de} | Saya pergi ke sekolah. | に menandai tujuan. | gakkō ni ikimasu.
昨日パンを___。 | 食べました {tabemashita} | 食べます {tabemasu} / 食べません {tabemasen} | Kemarin saya makan roti. | Kemarin berarti lampau, jadi akhirannya 〜ました. | kinō pan o tabemashita.`,
  },
  korea: {
    glance: {
      say: "Bahasa Korea dipakai sekitar 80 juta orang. Hurufnya, Hangeul, dibuat pada abad ke-15 supaya mudah dipelajari rakyat.\n\nSetiap huruf adalah satu bunyi, lalu disusun menjadi blok suku kata. Misalnya ㅎ + ㅏ + ㄴ menjadi 한.",
      examples: `
한국 | hanguk | Korea
안녕하세요 | annyeonghaseyo | halo`,
    },
    slides: [
      {
        title: "Kata kerja di akhir kalimat",
        say: "Bahasa Korea berpola subjek, objek, lalu kata kerja. \"Saya makan nasi\" menjadi \"saya nasi makan\".",
        examples: `
저는 밥을 먹어요. | jeoneun bab-eul meogeoyo. | Saya makan nasi.
저는 학교에 가요. | jeoneun hakgyoe gayo. | Saya pergi ke sekolah.`,
      },
      {
        title: "Partikel ikut bunyi kata sebelumnya",
        say: "Seperti bahasa Jepang, bahasa Korea memakai partikel. 은/는 menandai topik, 이/가 subjek, dan 을/를 objek.\n\nBentuknya tergantung kata sebelumnya: kalau berakhir konsonan pakai 을, kalau berakhir vokal pakai 를.",
        examples: `
밥을 먹어요. | bab-eul meogeoyo. | (Saya) makan nasi.
커피를 마셔요. | keopireul masyeoyo. | (Saya) minum kopi.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah karena waktu dan kesopanan",
        say: "Kata kerja Korea tidak berubah karena pelaku. Yang berubah adalah waktunya dan tingkat kesopanannya.\n\nUntuk menyangkal, cukup taruh 안 di depan kata kerja.",
        examples: `
먹어요 | meogeoyo | makan
먹었어요 | meogeosseoyo | sudah makan
안 먹어요 | an meogeoyo | tidak makan`,
      },
      {
        title: "Akhiran sopan -요",
        say: "Akhiran -요 adalah bentuk sopan sehari-hari, dan inilah yang dipakai di jalur ini. Bentuk -습니다 lebih resmi, misalnya untuk berita dan pidato.\n\nUntuk memanggil orang dengan sopan, tambahkan 씨 setelah namanya.",
        examples: `
감사합니다. | gamsahamnida. | Terima kasih. (resmi)
고마워요. | gomawoyo. | Terima kasih. (sopan sehari-hari)`,
        mood: "wink",
      },
    ],
    drills: `
? | 저는 밥을 먹어요. | 저는 먹어요 밥을. / 먹어요 저는 밥을. | Saya makan nasi. | Kata kerja di akhir kalimat. | jeoneun bab-eul meogeoyo.
커피___ 마셔요. | 를 {reul} | 을 {eul} / 에 {e} | Saya minum kopi. | 커피 berakhir vokal, jadi penanda objeknya 를. | keopireul masyeoyo.
어제 밥을 ___. | 먹었어요 {meogeosseoyo} | 먹어요 {meogeoyo} / 안 먹어요 {an meogeoyo} | Kemarin saya makan nasi. | Kemarin berarti lampau: 먹었어요. | eoje bab-eul meogeosseoyo.`,
  },
  mandarin: {
    glance: {
      say: "Bahasa Mandarin punya penutur asli terbanyak di dunia, lebih dari 900 juta orang. Tulisannya memakai hanzi, karakter yang mewakili makna, dan di jalur ini selalu disertai pinyin, yaitu cara baca dengan huruf Latin.\n\nKita memakai hanzi sederhana, seperti di Tiongkok dan Singapura.",
      examples: `
中国 | Zhōngguó | Tiongkok
你好 | nǐ hǎo | halo`,
    },
    slides: [
      {
        title: "Nada mengubah arti",
        say: "Mandarin punya empat nada ditambah nada netral. Suku kata yang sama dengan nada berbeda bisa berarti hal yang sama sekali lain.\n\nTanda di atas pinyin menunjukkan nadanya. Dengarkan contoh ini dan tiru naik-turunnya.",
        examples: `
妈 | mā | ibu (nada datar tinggi)
马 | mǎ | kuda (nada turun lalu naik)`,
        mood: "focus",
      },
      {
        title: "Susunan kalimat mirip bahasa Indonesia",
        say: "Polanya subjek, kata kerja, objek, sama seperti bahasa Indonesia. Bedanya, keterangan tempat dan waktu ditaruh sebelum kata kerja.\n\nJadi \"saya makan di rumah\" menjadi \"saya di rumah makan\".",
        examples: `
我吃饭。 | wǒ chī fàn. | Saya makan.
我在家吃饭。 | wǒ zài jiā chī fàn. | Saya makan di rumah.`,
      },
      {
        title: "Kata kerja tidak pernah berubah",
        say: "Kata kerja Mandarin tidak berubah karena pelaku maupun waktu. Waktu cukup ditunjukkan dengan kata seperti 昨天 (kemarin) atau partikel 了.\n\nUntuk menyangkal, taruh 不 di depan kata kerja.",
        examples: `
我昨天吃饭了。 | wǒ zuótiān chī fàn le. | Kemarin saya sudah makan.
我不喝咖啡。 | wǒ bù hē kāfēi. | Saya tidak minum kopi.`,
        mood: "happy",
      },
      {
        title: "Bertanya cukup dengan 吗",
        say: "Untuk pertanyaan ya atau tidak, kalimatnya tidak perlu dibalik. Cukup tambahkan 吗 di akhir.\n\nMandarin juga memakai kata penggolong di antara angka dan benda, mirip \"seorang\" atau \"sebuah\".",
        examples: `
你是学生吗？ | nǐ shì xuésheng ma? | Apakah kamu pelajar?
一个人 | yí ge rén | seorang`,
        mood: "wink",
      },
    ],
    drills: `
? | 我在家吃饭。 | 我吃饭在家。 / 吃饭我在家。 | Saya makan di rumah. | Tempat (在家) ditaruh sebelum kata kerja. | wǒ zài jiā chī fàn.
你是学生___？ | 吗 {ma} | 了 {le} / 不 {bù} | Apakah kamu pelajar? | 吗 di akhir kalimat menjadikannya pertanyaan ya/tidak. | nǐ shì xuésheng ma?
我___印尼人。 | 是 {shì} | 了 {le} / 吗 {ma} | Saya orang Indonesia. | 是 berarti 'adalah' dan menghubungkan dua kata benda. | wǒ shì Yìnní rén.`,
  },
  arab: {
    glance: {
      say: "Bahasa Arab dipakai lebih dari 20 negara dan dipakai luas di dunia Islam. Tulisannya dari kanan ke kiri, hurufnya bersambung, dan vokal pendek biasanya tidak ditulis.\n\nJalur ini memakai bahasa Arab Standar (fusha). Anda sudah mengenal banyak katanya, misalnya kitab, waktu, dan ilmu.",
      examples: `
كِتَاب | kitāb | buku
مَرْحَبًا | marḥaban | halo`,
    },
    slides: [
      {
        title: "Kalimat tanpa \"adalah\"",
        say: "Untuk kalimat sekarang, bahasa Arab tidak memakai kata \"adalah\", sama seperti bahasa Indonesia sehari-hari.\n\nKata sifat juga ditaruh setelah kata benda, persis seperti bahasa Indonesia.",
        examples: `
أنا طالب. | anā ṭālib. | Saya pelajar.
بيت كبير | bayt kabīr | rumah besar`,
        mood: "happy",
      },
      {
        title: "Setiap kata benda punya jenis kelamin",
        say: "Kata benda bahasa Arab maskulin atau feminin. Yang feminin biasanya berakhiran ة (ta marbuta).\n\nKata sifat dan kata kerja ikut menyesuaikan, jadi pelajar laki-laki dan perempuan ditulis berbeda.",
        examples: `
هو طالب. | huwa ṭālib. | Dia (laki-laki) pelajar.
هي طالبة. | hiya ṭāliba. | Dia (perempuan) pelajar.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Awalan dan akhiran kata kerja menunjukkan siapa pelakunya. أ untuk saya, ت untuk kamu, dan ي untuk dia laki-laki.\n\nBanyak kata dibangun dari akar tiga huruf. Akar ك-ت-ب berhubungan dengan menulis: كتاب (buku) dan مكتب (kantor).",
        examples: `
أكتب | aktubu | saya menulis
تكتب | taktubu | kamu (lk) menulis
يكتب | yaktubu | dia (lk) menulis`,
      },
      {
        title: "ال berarti \"itu\" atau \"tersebut\"",
        say: "Awalan ال (al-) menjadikan kata benda tertentu, mirip \"itu\" dalam bahasa Indonesia. Tanpa ال, artinya \"sebuah\".",
        examples: `
الكتاب | al-kitāb | buku itu
البيت كبير. | al-baytu kabīr. | Rumah itu besar.`,
        mood: "wink",
      },
    ],
    drills: `
هي ___. | طالبة {ṭāliba} | طالب {ṭālib} / طلاب {ṭullāb} | Dia (perempuan) pelajar. | Subjeknya perempuan (هي), jadi kata bendanya juga feminin dengan ة. | hiya ṭāliba.
? | بيت كبير {bayt kabīr} | كبير بيت {kabīr bayt} / كبيرة بيت {kabīra bayt} | rumah besar | Kata sifat ditaruh setelah kata benda, seperti bahasa Indonesia. | bayt kabīr
أنا ___ رسالة. | أكتب {aktubu} | يكتب {yaktubu} / تكتب {taktubu} | Saya menulis surat. | Untuk 'saya' (أنا), kata kerja diawali أ. | anā aktubu risāla.`,
  },
  jerman: {
    glance: {
      say: "Bahasa Jerman dipakai sekitar 130 juta orang di Jerman, Austria, dan Swiss. Hurufnya Latin dengan tambahan ä, ö, ü, dan ß.\n\nSatu ciri yang langsung terlihat: semua kata benda ditulis dengan huruf kapital.",
      examples: `
Guten Tag! | | Selamat siang!
Danke. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Tiga jenis kelamin: der, die, das",
        say: "Setiap kata benda bahasa Jerman punya jenis kelamin: maskulin (der), feminin (die), atau netral (das). Jenisnya sering tidak bisa ditebak dari artinya.\n\nKarena itu, hafalkan kata benda bersama artikelnya, misalnya \"der Tisch\", bukan hanya \"Tisch\".",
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
        say: "Kepada orang yang belum akrab, pakai Sie (Anda), selalu dengan huruf kapital. Du (kamu) untuk teman, keluarga, dan anak-anak.",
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
      say: "Bahasa Prancis dipakai sekitar 300 juta orang di lima benua. Hurufnya Latin dengan tanda seperti é, è, dan ç.\n\nSiap-siap: banyak huruf di akhir kata tidak dibaca. Paris dibaca \"pa-ri\".",
      examples: `
Bonjour ! | | Halo! / Selamat pagi!
Merci. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Kata benda maskulin dan feminin",
        say: "Setiap kata benda bahasa Prancis maskulin (le, un) atau feminin (la, une). Sebelum vokal, le dan la menjadi l'. Bentuk jamaknya les.\n\nHafalkan kata benda bersama artikelnya.",
        examples: `
le livre | | buku itu
la table | | meja itu
l'école | | sekolah itu`,
        mood: "think",
      },
      {
        title: "Susunan kalimat mirip bahasa Indonesia",
        say: "Polanya subjek, kata kerja, objek. Kata sifat umumnya juga di belakang kata benda, seperti bahasa Indonesia.\n\nYang berbeda adalah kalimat negatif: ne dan pas mengapit kata kerja.",
        examples: `
une voiture rouge | | mobil merah
Je ne parle pas anglais. | | Saya tidak berbicara bahasa Inggris.`,
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Akhiran kata kerja berubah sesuai pelakunya. Untungnya, bentuk untuk je, tu, dan il sering dibaca sama walau tulisannya berbeda.",
        examples: `
je parle | | saya berbicara
nous parlons | | kami berbicara
vous parlez | | Anda/kalian berbicara`,
      },
      {
        title: "Vous dan tu",
        say: "Pakai vous kepada orang yang belum akrab atau lebih tua. Tu untuk teman dan keluarga.",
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
      say: "Bahasa Spanyol dipakai lebih dari 500 juta orang di lebih dari 20 negara. Kabar baiknya, cara bacanya hampir sama dengan tulisannya, seperti bahasa Indonesia.\n\nPerhatikan ñ yang dibaca \"ny\", j yang dibaca seperti \"h\" kuat, dan tanda tanya pembuka ¿.",
      examples: `
¡Hola! | | Halo!
¿Cómo estás? | | Apa kabar?`,
    },
    slides: [
      {
        title: "Kata benda maskulin dan feminin",
        say: "Kata benda Spanyol maskulin (el, un) atau feminin (la, una). Biasanya kata berakhiran -o maskulin dan -a feminin.\n\nKata sifat ikut menyesuaikan dan umumnya ditaruh di belakang kata benda.",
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
        say: "Ser untuk identitas dan sifat tetap, misalnya pekerjaan atau asal. Estar untuk keadaan sementara dan lokasi.",
        examples: `
Soy estudiante. | | Saya pelajar.
Estoy cansado. | | Saya lelah.`,
      },
      {
        title: "Usted dan tú",
        say: "Pakai usted kepada orang yang belum akrab atau lebih tua, dan tú kepada teman.",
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
        say: "Kata benda berakhiran -o biasanya maskulin (il), dan yang berakhiran -a feminin (la). Jamaknya berubah: -o menjadi -i, -a menjadi -e.",
        examples: `
il libro, i libri | | buku, buku-buku
la casa, le case | | rumah, rumah-rumah`,
        mood: "think",
      },
      {
        title: "Subjek sering dihilangkan",
        say: "Seperti bahasa Spanyol, akhiran kata kerja sudah menunjukkan pelakunya, jadi io (saya) dan tu (kamu) sering tidak diucapkan.",
        examples: `
Parlo italiano. | | Saya berbicara bahasa Italia.
Parli inglese? | | Kamu berbicara bahasa Inggris?`,
      },
      {
        title: "Kata sifat ikut kata bendanya",
        say: "Kata sifat biasanya di belakang kata benda, seperti bahasa Indonesia, dan akhirannya ikut jenis kelamin dan jumlah kata bendanya.",
        examples: `
una casa bianca | | rumah putih
un libro nuovo | | buku baru`,
      },
      {
        title: "Lei dan tu",
        say: "Kepada orang yang belum akrab, pakai Lei (Anda). Tu untuk teman dan keluarga.",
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
      say: "Bahasa Rusia dipakai sekitar 250 juta orang. Hurufnya Kiril, 33 huruf. Beberapa mirip huruf Latin tetapi bunyinya lain: Р dibaca r, Н dibaca n, С dibaca s, dan В dibaca v.\n\nTekanan kata juga penting: o yang tidak ditekan terdengar seperti a.",
      examples: `
Привет! | privet! | Halo!
молоко | moloko | susu (dibaca malakó)`,
    },
    slides: [
      {
        title: "Tanpa \"adalah\" dan tanpa artikel",
        say: "Kalimat masa kini dalam bahasa Rusia tidak memakai \"adalah\", sama seperti bahasa Indonesia. Bahasa Rusia juga tidak punya artikel seperti the atau a.",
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
        say: "Akhiran kata benda berubah sesuai fungsinya dalam kalimat. Misalnya, книга (buku) menjadi книгу saat menjadi objek. Karena akhiran yang menunjukkan fungsi, urutan kata Rusia cukup bebas.",
        examples: `
Это книга. | eto kniga. | Ini buku.
Я читаю книгу. | ya chitayu knigu. | Saya membaca buku.`,
      },
      {
        title: "Kata kerja berubah menurut pelaku",
        say: "Akhiran kata kerja berubah sesuai pelakunya. Untuk orang yang belum akrab, pakai Вы (Anda), bukan ты (kamu).",
        examples: `
я читаю | ya chitayu | saya membaca
ты читаешь | ty chitayesh | kamu membaca
он читает | on chitayet | dia membaca`,
        mood: "wink",
      },
    ],
    drills: `
Это ___ книга. | моя {moya} | мой {moy} / моё {moyo} | Ini buku saya. | Книга feminin (berakhir -а), jadi моя. | eto moya kniga.
Я читаю ___. | книгу {knigu} | книга {kniga} / книги {knigi} | Saya membaca buku. | Sebagai objek, akhiran -а berubah menjadi -у. | ya chitayu knigu.
Ты ___ газету. | читаешь {chitayesh} | читаю {chitayu} / читает {chitayet} | Kamu membaca koran. | Untuk ты, akhirannya -ешь. | ty chitayesh gazetu.`,
  },
  thai: {
    glance: {
      say: "Bahasa Thai dipakai sekitar 60 juta orang. Aksaranya punya 44 konsonan, dan vokalnya bisa ditulis di depan, di atas, di bawah, atau di belakang konsonan.\n\nTidak ada spasi di antara kata. Spasi dipakai untuk memisahkan kalimat atau bagian kalimat.",
      examples: `
สวัสดี | sawatdi | halo
ขอบคุณ | khop khun | terima kasih`,
    },
    slides: [
      {
        title: "Nada mengubah arti",
        say: "Bahasa Thai punya lima nada: datar, rendah, turun, tinggi, dan naik. Kata dengan bunyi mirip bisa berbeda arti karena nadanya.\n\nDengarkan contohnya dan tiru nadanya, bukan hanya hurufnya.",
        examples: `
ไม้ | mái | kayu (nada tinggi)
ไม่ | mâi | tidak (nada turun)`,
        mood: "focus",
      },
      {
        title: "Susunan kalimat mirip bahasa Indonesia",
        say: "Polanya subjek, kata kerja, objek, dan kata sifat ada di belakang kata benda. Persis seperti bahasa Indonesia.",
        examples: `
ฉันกินข้าว | chan kin khao | Saya makan nasi.
บ้านใหญ่ | ban yai | rumah besar`,
        mood: "happy",
      },
      {
        title: "Kata kerja tidak berubah",
        say: "Kata kerja Thai tidak berubah bentuk. Waktu ditunjukkan dengan kata tambahan: แล้ว di akhir berarti sudah, dan จะ sebelum kata kerja berarti akan.",
        examples: `
ฉันกินข้าวแล้ว | chan kin khao laeo | Saya sudah makan.
ฉันจะไปตลาด | chan cha pai talat | Saya akan pergi ke pasar.`,
      },
      {
        title: "Partikel sopan ครับ dan ค่ะ",
        say: "Di akhir kalimat, orang Thai menambahkan partikel sopan: ครับ kalau penuturnya laki-laki, dan ค่ะ kalau perempuan. Kata \"saya\" juga berbeda: ผม untuk laki-laki, ฉัน untuk perempuan.",
        examples: `
สวัสดีครับ | sawatdi khrap | Halo. (penutur laki-laki)
สวัสดีค่ะ | sawatdi kha | Halo. (penutur perempuan)`,
        mood: "wink",
      },
    ],
    drills: `
? | บ้านใหญ่ {ban yai} | ใหญ่บ้าน {yai ban} | rumah besar | Kata sifat ditaruh di belakang kata benda, seperti bahasa Indonesia. | ban yai
ฉันกินข้าว___ | แล้ว {laeo} | จะ {cha} / ไม่ {mai} | Saya sudah makan. | แล้ว di akhir kalimat berarti sudah. | chan kin khao laeo
สวัสดี___ | ค่ะ {kha} | ครับ {khrap} / ไหม {mai} | Halo. (penutur perempuan) | Penutur perempuan menutup kalimat dengan ค่ะ. | sawatdi kha`,
  },
  hindi: {
    glance: {
      say: "Bahasa Hindi dipakai ratusan juta orang di India. Aksaranya Dewanagari: ditulis dari kiri ke kanan, dengan garis di atas huruf yang menyambungkan satu kata.\n\nBanyak kata Hindi terasa akrab karena sama-sama dari bahasa Sanskerta, misalnya bhasha (bahasa) dan raja.",
      examples: `
नमस्ते | namaste | halo
भाषा | bhāṣā | bahasa`,
    },
    slides: [
      {
        title: "Kata kerja di akhir kalimat",
        say: "Bahasa Hindi berpola subjek, objek, lalu kata kerja. \"Saya minum teh\" menjadi \"saya teh minum\".\n\nKalimat biasanya ditutup bentuk \"adalah\" seperti हूँ atau है.",
        examples: `
मैं चाय पीता हूँ। | maiṃ chāy pītā hūṃ. | Saya (lk) minum teh.
यह किताब है। | yah kitāb hai. | Ini buku.`,
      },
      {
        title: "Kata depan ditaruh di belakang",
        say: "Bahasa Indonesia berkata \"di rumah\", tetapi bahasa Hindi berkata \"rumah di\". Kata seperti में (di dalam) dan पर (di atas) ditaruh setelah kata bendanya.",
        examples: `
घर में | ghar meṃ | di rumah
मेज़ पर | mez par | di atas meja`,
        mood: "think",
      },
      {
        title: "Kata kerja ikut jenis kelamin pelaku",
        say: "Kata benda Hindi maskulin atau feminin, dan kata kerja ikut jenis kelamin pelakunya. Laki-laki berkata पीता हूँ, perempuan berkata पीती हूँ.",
        examples: `
मैं पीता हूँ। | maiṃ pītā hūṃ. | Saya minum. (laki-laki)
मैं पीती हूँ। | maiṃ pītī hūṃ. | Saya minum. (perempuan)`,
      },
      {
        title: "Tiga tingkat \"kamu\"",
        say: "आप (Anda) untuk orang yang dihormati, तुम (kamu) untuk teman, dan तू untuk yang sangat akrab. Tambahkan जी setelah nama untuk menghormati.",
        examples: `
आप कैसे हैं? | āp kaise haiṃ? | Apa kabar Anda?`,
        mood: "wink",
      },
    ],
    drills: `
? | मैं चाय पीता हूँ। | मैं पीता हूँ चाय। / पीता हूँ मैं चाय। | Saya minum teh. | Kata kerja di akhir kalimat. | maiṃ chāy pītā hūṃ.
किताब मेज़ ___ है। | पर {par} | में {meṃ} / को {ko} | Buku itu ada di atas meja. | पर berarti 'di atas' dan ditaruh setelah kata bendanya. | kitāb mez par hai.
वह चाय पीती ___। | है {hai} | हूँ {hūṃ} / हो {ho} | Dia (perempuan) minum teh. | Untuk वह (dia), bentuk 'adalah'-nya है. | vah chāy pītī hai.`,
  },
  inggris: {
    glance: {
      say: "Bahasa Inggris dipakai sekitar satu setengah miliar orang dan menjadi bahasa pergaulan internasional. Hurufnya sama dengan bahasa Indonesia.\n\nYang perlu diingat, ejaannya tidak selalu sesuai bunyi. Misalnya k di knife tidak dibaca.",
      examples: `
Hello! | | Halo!
Thank you. | | Terima kasih.`,
    },
    slides: [
      {
        title: "Kata sifat di depan kata benda",
        say: "Polanya subjek, kata kerja, objek, seperti bahasa Indonesia. Bedanya, kata sifat ditaruh di depan kata benda: \"rumah besar\" menjadi \"big house\".",
        examples: `
a big house | | rumah besar
I have a red car. | | Saya punya mobil merah.`,
      },
      {
        title: "Kalimat wajib punya kata kerja",
        say: "Bahasa Indonesia boleh berkata \"saya pelajar\". Bahasa Inggris wajib memakai to be: am, is, atau are.",
        examples: `
I am a student. | | Saya (seorang) pelajar.
She is happy. | | Dia senang.`,
        mood: "think",
      },
      {
        title: "Kata kerja berubah karena waktu",
        say: "Kata kerja Inggris berubah menurut waktu: sekarang, lampau, atau akan datang. Untuk he, she, dan it di masa kini, kata kerja mendapat akhiran -s.",
        examples: `
I eat rice. | | Saya makan nasi.
She eats rice. | | Dia makan nasi.
I ate rice yesterday. | | Kemarin saya makan nasi.`,
      },
      {
        title: "Artikel a, an, dan the",
        say: "Benda tunggal yang bisa dihitung perlu artikel. A atau an berarti \"sebuah\", dan the berarti \"itu\" untuk benda yang sudah jelas.",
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
  say: "Setiap unit di jalur disusun seperti les privat. Ikuti lingkarannya dari atas ke bawah, satu per satu.\n\nSetelah ini ada tiga soal singkat untuk mengecek pemahamanmu. Tidak apa-apa kalau salah, Ikana akan menjelaskan jawabannya.",
  points: [
    "Pengantar: Ikana menjelaskan tujuan unit dan aturan tata bahasanya.",
    "Kata baru: kenali kata dan pelafalannya.",
    "Latihan kalimat: pakai kata dan aturan tadi dalam kalimat.",
    "Frasa dan percakapan: ungkapan siap pakai dan dialog.",
    "Tantangan unit: ulangan semua materi untuk menamatkan unit.",
  ],
  mood: "proud",
};

const cache = new Map<string, LanguageIntro | null>();

export function languageIntro(slug: string, name: string): LanguageIntro | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const raw = RAW[slug];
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
          ...raw.slides.map((s) => ({ kicker: "Tata bahasa dasar", title: s.title, say: s.say, examples: s.examples ? examples(s.examples) : undefined, mood: s.mood })),
          HOW,
        ],
        drills: parseDrills(raw.drills),
      }
    : null;
  cache.set(slug, out);
  return out;
}
