/**
 * Pelajaran "Cara membaca bahasa …" untuk bahasa beraksara Latin: Ikana
 * menjelaskan aturan baca yang berbeda dari bahasa Indonesia (huruf diam,
 * gabungan huruf, tekanan), seperti dasar huruf untuk aksara lain. Contoh
 * memakai panduan cara baca berejaan Indonesia yang sama dengan kartu kata
 * (huruf besar = suku kata yang ditekan). Soal ceknya berbahasa Indonesia.
 */

import { examples } from "./define";
import { parseDrills } from "./grammarDrills/parse";
import type { LanguageIntro, TeachSlide } from "./languageIntro";

interface Raw {
  glance: { say: string; examples: string };
  slides: { title: string; say: string; examples: string; mood?: TeachSlide["mood"] }[];
  drills: string;
}

const RAW: Record<string, Raw> = {
  inggris: {
    glance: {
      say: "Huruf bahasa Inggris sama dengan huruf kita, tetapi cara membacanya sering berbeda. Ejaan bahasa Inggris terbentuk ratusan tahun lalu, sedangkan ucapannya terus berubah, jadi tulisan dan bunyi tidak selalu cocok.\n\nKarena itu, biasakan mendengar setiap kata baru sambil melihat panduan cara bacanya.",
      examples: `
though | dhou | meskipun
through | thruu | melalui
tough | taf | keras, sulit`,
    },
    slides: [
      {
        title: "Huruf e di akhir kata",
        say: "Vokal bahasa Inggris punya bunyi pendek dan bunyi panjang. Huruf e di akhir kata biasanya tidak dibaca, tetapi membuat vokal sebelumnya dibaca seperti nama hurufnya.\n\nBandingkan cap dan cape, bit dan bite, hop dan hope.",
        examples: `
cap | kép | topi
cape | keip | tanjung
bit | bit | sedikit
bite | bait | menggigit`,
        mood: "think",
      },
      {
        title: "Bunyi th",
        say: "Bunyi th tidak ada dalam bahasa Indonesia. Letakkan ujung lidah sedikit di antara gigi atas dan bawah, lalu hembuskan udara.\n\nAda dua jenisnya: tanpa suara seperti think, dan bersuara seperti this. Jangan menggantinya dengan t atau d.",
        examples: `
think | thingk | berpikir
three | thrii | tiga
this | dhis | ini`,
        mood: "focus",
      },
      {
        title: "Huruf yang tidak dibaca",
        say: "Banyak kata bahasa Inggris punya huruf diam. k di depan n tidak dibaca, w di depan r tidak dibaca, dan h di awal beberapa kata juga diam.\n\nHuruf-huruf ini dulu diucapkan, tetapi ejaannya tidak ikut berubah ketika ucapannya berubah.",
        examples: `
knife | naif | pisau
write | rait | menulis
hour | AU-er | jam
listen | LI-sen | mendengarkan`,
        mood: "wink",
      },
      {
        title: "Tekanan suku kata",
        say: "Setiap kata bahasa Inggris punya satu suku kata yang diucapkan lebih keras dan panjang. Letaknya tidak tetap, jadi hafalkan bersama katanya.\n\nTekanan bisa membedakan jenis kata: REcord adalah kata benda (rekaman), sedangkan reCORD adalah kata kerja (merekam).",
        examples: `
photograph | FOU-te-gréf | foto
photography | fe-TA-gre-fi | fotografi
banana | be-NÉ-ne | pisang`,
        mood: "think",
      },
    ],
    drills: `
! Dalam kata knife, huruf ___ tidak dibaca. | k | n / f | knife (naif): pisau. | k di depan n tidak dibaca, seperti pada know dan knee.
! Huruf e di akhir kata seperti cape biasanya ___. | tidak dibaca | dibaca e / dibaca i | cape (keip) dan cap (kép). | e di akhir tidak dibaca, tetapi membuat a dibaca seperti nama hurufnya.
! Untuk bunyi th, ujung lidah diletakkan ___. | di antara gigi | di langit-langit / di belakang gigi bawah | think (thingk), this (dhis). | Ujung lidah sedikit keluar di antara gigi atas dan bawah.`,
  },

  jerman: {
    glance: {
      say: "Kabar baik: bahasa Jerman dibaca hampir persis seperti tulisannya. Setelah kamu hafal beberapa aturan, kamu bisa membaca kata yang belum pernah kamu lihat.\n\nSatu ciri yang langsung terlihat: semua kata benda ditulis dengan huruf kapital di awal, bukan hanya nama orang.",
      examples: `
das Haus | das HAUS | rumah
das Buch | das BUUKH | buku
die Schule | di SYUU-le | sekolah`,
    },
    slides: [
      {
        title: "Umlaut: ä, ö, dan ü",
        say: "Dua titik di atas vokal disebut umlaut dan mengubah bunyinya. ä dibaca seperti é. Untuk ö, ucapkan é sambil membulatkan bibir seperti o. Untuk ü, ucapkan i sambil membulatkan bibir seperti u.\n\nUmlaut bisa membedakan arti, jadi jangan diabaikan.",
        examples: `
Mädchen | MÉT-khen | anak perempuan
schön | syöön | indah
müde | MÜÜ-de | lelah`,
        mood: "think",
      },
      {
        title: "Gabungan huruf",
        say: "Beberapa gabungan huruf punya bunyi tetap. ei dibaca ai, ie dibaca i panjang, dan eu atau äu dibaca oi. sch dibaca sy.\n\nch setelah a, o, atau u terdengar seperti kh pada 'khusus'. Setelah e atau i, bunyinya lebih lembut seperti desis.",
        examples: `
mein | main | milikku
Liebe | LII-be | cinta
heute | HOI-te | hari ini
ich | ikh | saya`,
        mood: "focus",
      },
      {
        title: "w, v, z, dan ß",
        say: "Empat huruf ini dibaca berbeda dari bahasa Indonesia. w dibaca v, v biasanya dibaca f, dan z dibaca ts. s di depan vokal terdengar seperti z.\n\nHuruf ß hanya ada di bahasa Jerman dan dibaca ss.",
        examples: `
Wasser | VA-ser | air
Vater | FAA-ter | ayah
Zeit | tsait | waktu
Straße | SYTRAA-se | jalan`,
        mood: "wink",
      },
      {
        title: "Bunyi di akhir kata",
        say: "Di akhir kata, b, d, dan g dibaca keras menjadi p, t, dan k. Hund dibaca hunt.\n\nAkhiran -er di ujung kata tidak dibaca 'er' dengan jelas, tetapi lebih mirip a pendek: Vater terdengar seperti FAA-ta.",
        examples: `
Hund | hunt | anjing
Tag | taak | hari
Bild | bilt | gambar`,
        mood: "think",
      },
    ],
    drills: `
! Dalam bahasa Jerman, gabungan ei dibaca ___. | ai | ei / i | mein (main): milikku. | ei selalu dibaca ai, sedangkan ie dibaca i panjang.
! Huruf w dalam bahasa Jerman dibaca seperti ___. | v | w / u | Wasser (VA-ser): air. | w dibaca v, sedangkan v biasanya dibaca f.
! Dalam bahasa Jerman, semua kata benda ditulis dengan huruf ___ di awal. | kapital | kecil / miring | das Haus (rumah), die Schule (sekolah). | Semua kata benda diawali huruf kapital, bukan hanya nama orang.`,
  },

  prancis: {
    glance: {
      say: "Bahasa Prancis terkenal karena banyak huruf yang ditulis tetapi tidak dibaca. Tenang, huruf diam itu mengikuti aturan, jadi bisa dipelajari.\n\nTekanan bahasa Prancis juga rata: tidak ada suku kata yang ditekan keras, hanya suku kata terakhir yang sedikit lebih panjang.",
      examples: `
bonjour | bong-zyur | halo
merci | mér-si | terima kasih
beaucoup | bo-ku | banyak`,
    },
    slides: [
      {
        title: "Huruf akhir yang diam",
        say: "Konsonan di akhir kata biasanya tidak dibaca: petit dibaca peti, Paris dibaca pari. Akhiran -ent pada kata kerja jamak juga diam.\n\nPengecualian yang mudah diingat adalah c, r, f, dan l, yang biasanya tetap dibaca di akhir kata.",
        examples: `
petit | pe-ti | kecil
chat | sya | kucing
parc | park | taman
sel | sél | garam`,
        mood: "think",
      },
      {
        title: "Huruf h dan e di akhir kata",
        say: "Huruf h dalam bahasa Prancis tidak pernah dibaca. hôtel dibaca otel.\n\nHuruf e tanpa tanda di akhir kata juga biasanya diam, tetapi membuat konsonan sebelumnya ikut dibaca. Bandingkan petit (peti) dan petite (petit).",
        examples: `
hôtel | o-tél | hotel
homme | om | laki-laki
petite | pe-tit | kecil (perempuan)`,
        mood: "wink",
      },
      {
        title: "Gabungan vokal",
        say: "Beberapa gabungan vokal punya satu bunyi tetap. ou dibaca u, oi dibaca wa, au dan eau dibaca o, sedangkan ai dibaca é.\n\nSekali hafal, kamu bisa membaca banyak kata dengan benar.",
        examples: `
vous | vu | Anda
moi | mwa | saya
beau | bo | tampan, indah
lait | lé | susu`,
        mood: "focus",
      },
      {
        title: "Bunyi sengau dan liaison",
        say: "Vokal yang diikuti n atau m di akhir suku kata menjadi sengau: udara keluar lewat hidung dan n tidak dibaca penuh, seperti bon dan vin.\n\nKonsonan akhir yang biasanya diam dibaca kembali jika kata berikutnya diawali vokal. Ini disebut liaison: les amis dibaca lé-za-mi.",
        examples: `
bon | bong | baik
vin | véng | anggur
les amis | lé-za-mi | teman-teman`,
        mood: "think",
      },
    ],
    drills: `
! Dalam bahasa Prancis, huruf h ___. | tidak pernah dibaca | selalu dibaca / dibaca di awal kata | hôtel (o-tél): hotel. | Huruf h dalam bahasa Prancis selalu diam.
! Gabungan oi dalam moi dibaca ___. | wa | oi / o | moi (mwa): saya. | oi selalu dibaca wa, seperti pada toi (twa) dan trois (trwa).
! Konsonan akhir yang biasanya diam dibaca jika kata berikutnya diawali ___. | vokal | konsonan / huruf kapital | les amis (lé-za-mi): teman-teman. | Ini disebut liaison: s pada les dibaca z karena amis diawali vokal.`,
  },

  spanyol: {
    glance: {
      say: "Bahasa Spanyol termasuk yang paling mudah dibaca. Vokalnya hanya lima, a, i, u, e, o, dan selalu dibaca sama seperti bahasa Indonesia.\n\nCukup kenali beberapa huruf yang bunyinya berbeda, maka hampir semua kata bisa dibaca dari tulisannya.",
      examples: `
casa | KA-sa | rumah
mesa | MÉ-sa | meja
amigo | a-MI-go | teman`,
    },
    slides: [
      {
        title: "Huruf yang berbeda",
        say: "Huruf h tidak pernah dibaca: hola dibaca ola. Sebaliknya j dibaca kh dari tenggorokan, seperti jamón.\n\nll dibaca y, ñ dibaca ny seperti dalam 'nyanyi', dan v dibaca sama dengan b.",
        examples: `
hola | O-la | halo
jamón | kha-MON | ham
llamar | ya-MAR | memanggil
España | és-PA-nya | Spanyol`,
        mood: "think",
      },
      {
        title: "c, g, dan qu",
        say: "c sebelum e atau i dibaca th (lidah di antara gigi) di Spanyol, dan s di Amerika Latin. Sebelum a, o, u, c dibaca k.\n\ng sebelum e atau i dibaca kh. Untuk bunyi k di depan e atau i ditulis qu: queso dibaca KÉ-so.",
        examples: `
cena | THÉ-na | makan malam
gente | KHÉN-te | orang-orang
queso | KÉ-so | keju`,
        mood: "focus",
      },
      {
        title: "r dan rr",
        say: "r tunggal di tengah kata hanya diketuk sekali dengan ujung lidah. rr digetarkan beberapa kali, begitu juga r di awal kata.\n\nPerbedaan ini mengubah arti: pero berarti 'tetapi', sedangkan perro berarti 'anjing'.",
        examples: `
pero | PÉ-ro | tetapi
perro | PÉ-rro | anjing
rojo | RRO-kho | merah`,
        mood: "wink",
      },
      {
        title: "Tekanan dan tanda aksen",
        say: "Kata yang berakhiran vokal, n, atau s ditekan pada suku kata kedua dari belakang. Kata dengan akhiran lain ditekan pada suku kata terakhir.\n\nJika tekanannya menyimpang dari aturan itu, ditulis tanda aksen di atas vokalnya, seperti café dan teléfono.",
        examples: `
libro | LI-bro | buku
hablar | a-BLAR | berbicara
café | ka-FÉ | kopi
teléfono | té-LÉ-fo-no | telepon`,
        mood: "think",
      },
    ],
    drills: `
! Huruf h dalam bahasa Spanyol ___. | tidak dibaca | dibaca h / dibaca kh | hola (O-la): halo. | h selalu diam; bunyi kh dari tenggorokan ditulis dengan j, seperti jamón.
! Huruf ñ dibaca seperti ___ dalam bahasa Indonesia. | ny | n / ng | España (és-PA-nya): Spanyol. | ñ sama dengan ny pada kata 'nyanyi'.
! Perbedaan pero (tetapi) dan perro (anjing) terletak pada bunyi ___. | r | e / o | pero (PÉ-ro) dan perro (PÉ-rro). | r tunggal hanya diketuk sekali, sedangkan rr digetarkan beberapa kali.`,
  },

  italia: {
    glance: {
      say: "Bahasa Italia dibaca hampir persis seperti tulisannya, dan vokalnya sama dengan bahasa Indonesia. Hampir semua huruf dibaca, dan kebanyakan kata berakhiran vokal.\n\nAturan yang perlu diingat hanya sedikit, terutama untuk huruf c dan g.",
      examples: `
casa | KA-sa | rumah
pizza | PIT-tsa | piza
grazie | GRAT-tsyé | terima kasih`,
    },
    slides: [
      {
        title: "c dan g yang berubah",
        say: "c sebelum e atau i dibaca seperti c Indonesia: ciao dibaca cao. Sebelum a, o, u, c dibaca k. Untuk bunyi k di depan e atau i, ditulis ch: che dibaca ke.\n\nAturan yang sama berlaku untuk g: ge dan gi dibaca je dan ji, sedangkan bunyi g di depan e atau i ditulis gh.",
        examples: `
ciao | cao | halo
chiesa | KYÉ-za | gereja
gelato | je-LA-to | es krim
spaghetti | spa-GÉT-ti | spageti`,
        mood: "think",
      },
      {
        title: "gn, gli, dan sc",
        say: "gn dibaca ny, seperti bagno (BA-nyo). gli dibaca mirip ly, seperti famiglia.\n\nsc sebelum e atau i dibaca sy, seperti pesce. Sebelum a, o, u, sc dibaca sk.",
        examples: `
bagno | BA-nyo | kamar mandi
famiglia | fa-MI-lya | keluarga
pesce | PÉ-sye | ikan
scuola | SKUO-la | sekolah`,
        mood: "focus",
      },
      {
        title: "Huruf ganda dibaca lebih panjang",
        say: "Konsonan ganda diucapkan sedikit lebih lama, seolah ada jeda singkat. Perbedaan ini bisa mengubah arti: pala berarti 'sekop', sedangkan palla berarti 'bola'.\n\nHuruf h tidak pernah dibaca sendiri; gunanya hanya untuk ch dan gh atau membedakan kata seperti ho (saya punya).",
        examples: `
pala | PA-la | sekop
palla | PAL-la | bola
nonno | NON-no | kakek`,
        mood: "wink",
      },
    ],
    drills: `
! Dalam bahasa Italia, huruf c sebelum e atau i dibaca seperti ___ dalam bahasa Indonesia. | c | k / s | ciao (cao): halo. | c sebelum e atau i dibaca seperti c Indonesia; untuk bunyi k ditulis ch, seperti che (ke).
! Gabungan gn seperti pada bagno dibaca ___. | ny | gn / ng | bagno (BA-nyo): kamar mandi. | gn dibaca ny, seperti pada gnocchi.
! Konsonan ganda seperti ll pada palla diucapkan ___. | lebih panjang | sama saja / tidak dibaca | pala (sekop) dan palla (bola). | Konsonan ganda ditahan sedikit lebih lama dan bisa mengubah arti.`,
  },
};

const GUIDE: TeachSlide = {
  kicker: "Cara belajar",
  title: "Panduan cara baca di setiap kata",
  say: "Di jalur ini, setiap kata dan frasa punya panduan cara baca dengan ejaan Indonesia. Suku kata yang ditulis dengan huruf besar adalah suku kata yang ditekan.\n\nPanduan itu hanya membantu. Yang paling penting tetap mendengarkan suaranya, lalu menirukannya dengan lantang. Sekarang ada tiga soal singkat untuk mengecek pemahamanmu.",
  points: ["Dengarkan: ketuk tombol suara di setiap kata baru.", "Baca panduannya: huruf besar menandai tekanan.", "Tirukan: ucapkan dengan lantang, terutama di latihan berbicara."],
  mood: "proud",
};

const cache = new Map<string, LanguageIntro | null>();

/** Pelajaran Cara membaca; null untuk bahasa beraksara non-Latin (mereka punya dasar huruf). */
export function pronunciationIntro(slug: string, name: string): LanguageIntro | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const raw = RAW[slug];
  const out: LanguageIntro | null = raw
    ? {
        slides: [
          { kicker: "Cara membaca", title: `Membaca bahasa ${name} dengan benar`, say: raw.glance.say, examples: examples(raw.glance.examples), mood: "wave" },
          ...raw.slides.map((s) => ({ kicker: "Pelafalan", title: s.title, say: s.say, examples: examples(s.examples), mood: s.mood })),
          GUIDE,
        ],
        drills: parseDrills(raw.drills),
      }
    : null;
  cache.set(slug, out);
  return out;
}
