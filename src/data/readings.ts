import type { Example } from "./types";
import { readingTexts } from "./readingTexts";

/**
 * Bacaan bertingkat: cerita yang sama untuk semua bahasa, ditulis ulang oleh
 * kami dalam tiap bahasa dengan tata bahasa setingkat A2 dan B1.
 * Kalimat bahasa Indonesia di sini menjadi terjemahan per kalimat, dan soal
 * pemahamannya berlaku untuk semua bahasa.
 */

export interface ReadingQuestion {
  q: string;
  options: string[];
  /** Indeks jawaban benar di `options` */
  answer: number;
  /** Nomor kalimat (mulai 1) yang memuat jawabannya */
  line: number;
}

export interface Reading {
  id: "dimas" | "rina" | "sari" | "kota" | "bahasa";
  level: "A2" | "B1" | "B2" | "C1" | "C2";
  title: string;
  summary: string;
  focus: string[];
  sentences: Example[];
  questions: ReadingQuestion[];
}

interface Story {
  id: Reading["id"];
  level: Reading["level"];
  title: string;
  summary: string;
  focus: string[];
  lines: string[];
  questions: ReadingQuestion[];
}

const STORIES: Story[] = [
  {
    id: "dimas",
    level: "A2",
    title: "Akhir pekan Dimas",
    summary: "Dimas bercerita tentang kegiatannya setiap Sabtu dan Minggu, serta rencananya minggu depan.",
    focus: ["Kebiasaan dengan bentuk sekarang", "Kata sambung karena dan jadi", "Mau atau ingin"],
    lines: [
      "Nama saya Dimas, dan saya tinggal di Bandung.",
      "Pada hari kerja saya sibuk, jadi saya suka akhir pekan.",
      "Setiap Sabtu pagi, saya berenang bersama kakak perempuan saya.",
      "Siang harinya, saya memasak nasi goreng untuk keluarga.",
      "Hari Minggu, kami biasanya menonton film di rumah.",
      "Saya suka film komedi karena lucu.",
      "Minggu depan, saya ingin bermain sepak bola dengan teman-teman.",
    ],
    questions: [
      { q: "Di mana Dimas tinggal?", options: ["Di Bandung", "Di Jakarta", "Di Bali", "Di Surabaya"], answer: 0, line: 1 },
      { q: "Apa yang Dimas lakukan setiap Sabtu pagi?", options: ["Memasak", "Berenang", "Bermain sepak bola", "Menonton film"], answer: 1, line: 3 },
      { q: "Untuk siapa Dimas memasak nasi goreng?", options: ["Untuk temannya", "Untuk gurunya", "Untuk keluarganya", "Untuk dirinya sendiri"], answer: 2, line: 4 },
      { q: "Mengapa Dimas suka film komedi?", options: ["Karena pendek", "Karena menakutkan", "Karena murah", "Karena lucu"], answer: 3, line: 6 },
      { q: "Apa rencana Dimas minggu depan?", options: ["Bermain sepak bola", "Berenang bersama kakaknya", "Pergi ke Jakarta", "Menonton film"], answer: 0, line: 7 },
    ],
  },
  {
    id: "rina",
    level: "B1",
    title: "Perjalanan pertama Rina",
    summary: "Rina menceritakan perjalanan pertamanya ke luar negeri: rasa khawatir, tersesat, ditolong orang asing, dan rencana untuk kembali.",
    focus: ["Bentuk lampau untuk bercerita", "Pengalaman: pernah dan belum pernah", "Perbandingan dan bentuk paling", "Rencana masa depan"],
    lines: [
      "Tahun lalu, Rina pergi ke {kota} untuk pertama kalinya.",
      "Sebelum berangkat, dia khawatir karena belum pernah naik pesawat.",
      "Ternyata penerbangannya lebih nyaman daripada yang dia bayangkan.",
      "Pada hari pertama, dia tersesat dan bertanya jalan kepada seorang nenek.",
      "Nenek itu sangat ramah dan mengantarnya sampai ke stasiun.",
      "Selama seminggu, dia mengunjungi museum, taman, dan pasar tradisional.",
      "Menurut Rina, makanan di pasar adalah yang paling enak.",
      "Setiap malam, dia menulis pengalamannya di buku harian.",
      "Sebelum pulang, dia membeli oleh-oleh untuk keluarganya.",
      "Tahun depan dia akan kembali, jadi sekarang dia belajar bahasa {bahasa} setiap hari.",
    ],
    questions: [
      { q: "Mengapa Rina khawatir sebelum berangkat?", options: ["Dia kehilangan paspor", "Dia belum pernah naik pesawat", "Dia tidak punya uang", "Cuacanya buruk"], answer: 1, line: 2 },
      { q: "Bagaimana penerbangannya menurut Rina?", options: ["Lebih nyaman daripada dugaannya", "Lebih buruk daripada dugaannya", "Sangat membosankan", "Dibatalkan"], answer: 0, line: 3 },
      { q: "Siapa yang menolong Rina saat tersesat?", options: ["Seorang polisi", "Sopir taksi", "Seorang nenek", "Temannya"], answer: 2, line: 4 },
      { q: "Menurut Rina, di mana makanan paling enak?", options: ["Di hotel", "Di stasiun", "Di museum", "Di pasar"], answer: 3, line: 7 },
      { q: "Apa yang Rina lakukan setiap malam?", options: ["Menulis di buku harian", "Menonton film", "Menelepon keluarga", "Berbelanja oleh-oleh"], answer: 0, line: 8 },
      { q: "Mengapa sekarang Rina belajar setiap hari?", options: ["Karena ada ujian", "Karena dia akan kembali tahun depan", "Karena disuruh nenek itu", "Karena dia pindah kerja"], answer: 1, line: 10 },
    ],
  },
  {
    id: "sari",
    level: "B2",
    title: "Wawancara kerja Sari",
    summary: "Sari melamar pekerjaan di perusahaan teknologi, menghadapi pertanyaan sulit, dan belajar dari hasilnya.",
    focus: ["Kalimat pasif", "Kalimat tidak langsung", "Pengandaian tentang masa lalu", "Kosakata dunia kerja"],
    lines: [
      "Bulan lalu, Sari melamar posisi analis data di sebuah perusahaan teknologi di {kota}.",
      "Lamarannya diterima, dan dia diundang ke wawancara pada hari Senin.",
      "Pewawancara bertanya mengapa dia ingin meninggalkan pekerjaannya yang sekarang.",
      "Sari menjawab bahwa dia mencari tanggung jawab yang lebih besar dan kesempatan untuk berkembang.",
      "Kemudian dia diminta menjelaskan sebuah proyek yang gagal.",
      "Meskipun gugup, dia mengakui kesalahannya dan menjelaskan apa yang telah dia pelajari.",
      "Seminggu kemudian, perusahaan itu memberi tahu bahwa posisi tersebut telah diisi orang lain.",
      "Namun, mereka menawarinya kontrak enam bulan di tim lain.",
      "Seandainya dia tidak jujur tentang kegagalannya, mungkin dia tidak akan mendapat tawaran itu.",
      "Sari menerima tawaran itu dan sekarang menganggap wawancara tersebut sebagai pengalaman berharga.",
    ],
    questions: [
      { q: "Posisi apa yang dilamar Sari?", options: ["Analis data", "Manajer pemasaran", "Guru bahasa", "Desainer grafis"], answer: 0, line: 1 },
      { q: "Apa alasan Sari ingin pindah kerja?", options: ["Gajinya terlalu kecil", "Mencari tanggung jawab lebih besar dan kesempatan berkembang", "Kantornya terlalu jauh", "Rekan kerjanya tidak ramah"], answer: 1, line: 4 },
      { q: "Bagaimana Sari menjawab pertanyaan tentang proyek yang gagal?", options: ["Menyalahkan atasannya", "Menolak menjawab", "Mengakui kesalahan dan menjelaskan pelajarannya", "Mengganti topik"], answer: 2, line: 6 },
      { q: "Apa hasil wawancaranya?", options: ["Dia mendapat posisi analis data", "Dia ditolak sepenuhnya", "Dia diminta wawancara ulang", "Dia ditawari kontrak enam bulan di tim lain"], answer: 3, line: 8 },
      { q: "Menurut teks, mengapa Sari mendapat tawaran itu?", options: ["Karena dia jujur tentang kegagalannya", "Karena dia kenal direkturnya", "Karena tidak ada pelamar lain", "Karena dia meminta gaji rendah"], answer: 0, line: 9 },
    ],
  },
  {
    id: "kota",
    level: "C1",
    title: "Kota setelah kantor kosong",
    summary: "Artikel opini tentang bagaimana kerja jarak jauh mengubah pusat kota, dan mengapa jawabannya tidak sederhana.",
    focus: ["Nominalisasi", "Kalimat cleft untuk penekanan", "Penghubung argumen", "Kosakata ekonomi dan kebijakan"],
    lines: [
      "Sejak kerja jarak jauh menjadi hal biasa, banyak gedung perkantoran di pusat {kota} setengah kosong.",
      "Bagi pemilik restoran dan toko di sekitarnya, penurunan jumlah pekerja kantor berarti hilangnya sebagian besar pendapatan.",
      "Namun, yang sering luput dari perhatian adalah peluang yang muncul dari perubahan ini.",
      "Beberapa kota telah mengubah gedung kantor yang kosong menjadi apartemen, sehingga pusat kota kembali dihuni.",
      "Kebijakan semacam ini memang mahal dan memerlukan perubahan aturan bangunan.",
      "Selain itu, tidak semua gedung cocok diubah menjadi tempat tinggal.",
      "Para kritikus berpendapat bahwa pemerintah seharusnya mendorong pekerja kembali ke kantor.",
      "Akan tetapi, memaksa orang kembali ke pola lama tampaknya bukan solusi jangka panjang.",
      "Yang dibutuhkan adalah perencanaan kota yang menggabungkan tempat tinggal, kerja, dan ruang publik.",
      "Hanya dengan cara itulah pusat kota bisa bertahan di era kerja yang lebih fleksibel.",
    ],
    questions: [
      { q: "Apa dampak kerja jarak jauh bagi toko dan restoran di pusat kota?", options: ["Pendapatan mereka menurun", "Pelanggan mereka bertambah", "Mereka pindah ke pinggiran", "Tidak ada dampak"], answer: 0, line: 2 },
      { q: "Peluang apa yang disebut penulis?", options: ["Membangun lebih banyak kantor", "Mengubah kantor kosong menjadi apartemen", "Menutup pusat kota", "Menaikkan sewa kantor"], answer: 1, line: 4 },
      { q: "Apa kelemahan kebijakan itu menurut teks?", options: ["Tidak ada yang mau tinggal di pusat kota", "Melanggar hukum", "Mahal dan butuh perubahan aturan bangunan", "Membuat kemacetan"], answer: 2, line: 5 },
      { q: "Bagaimana sikap penulis terhadap usul memaksa pekerja kembali ke kantor?", options: ["Sangat setuju", "Tidak berpendapat", "Menganggapnya satu-satunya solusi", "Meragukannya sebagai solusi jangka panjang"], answer: 3, line: 8 },
      { q: "Apa kesimpulan penulis?", options: ["Kota perlu perencanaan yang menggabungkan tempat tinggal, kerja, dan ruang publik", "Kerja jarak jauh harus dilarang", "Gedung kantor harus dirobohkan", "Pusat kota tidak bisa diselamatkan"], answer: 0, line: 9 },
    ],
  },
  {
    id: "bahasa",
    level: "C2",
    title: "Rumah dalam dua bahasa",
    summary: "Esai reflektif tentang bahasa, identitas, dan apa yang hilang serta ditemukan saat hidup di antara dua bahasa.",
    focus: ["Gaya esai reflektif", "Hedging dan nuansa", "Inversi dan struktur resmi", "Kosakata gagasan abstrak"],
    lines: [
      "Orang sering berkata bahwa belajar bahasa baru berarti mendapatkan jiwa baru.",
      "Ungkapan itu indah, tetapi barangkali terlalu sederhana.",
      "Setelah sepuluh tahun tinggal di {kota}, saya mulai bermimpi dalam bahasa {bahasa}.",
      "Namun, setiap kali saya menelepon ibu saya, ada kata-kata yang tiba-tiba terasa asing di lidah.",
      "Jarang saya sadari betapa erat bahasa terikat pada kenangan, sampai kenangan itu mulai memudar.",
      "Bahasa kedua memberi saya kebebasan untuk menjadi orang yang berbeda: lebih lugas, kadang lebih berani.",
      "Namun, kebebasan itu ada harganya, yaitu jarak yang perlahan tumbuh dari bahasa masa kecil saya.",
      "Mungkin identitas bukanlah sesuatu yang kita miliki, melainkan sesuatu yang terus kita terjemahkan.",
      "Di antara dua bahasa, ada ruang yang tidak sepenuhnya milik salah satunya.",
      "Di ruang itulah, akhirnya, saya belajar merasa betah.",
    ],
    questions: [
      { q: "Bagaimana sikap penulis terhadap ungkapan 'bahasa baru berarti jiwa baru'?", options: ["Menganggapnya indah tetapi terlalu sederhana", "Menolaknya sepenuhnya", "Menganggapnya benar mutlak", "Tidak membahasnya"], answer: 0, line: 2 },
      { q: "Kapan penulis merasakan kata-kata bahasa ibunya terasa asing?", options: ["Saat bermimpi", "Saat menelepon ibunya", "Saat bekerja", "Saat membaca buku"], answer: 1, line: 4 },
      { q: "Menurut penulis, apa yang diberikan bahasa kedua?", options: ["Pekerjaan yang lebih baik", "Kenangan masa kecil", "Kebebasan menjadi orang yang berbeda", "Keluarga baru"], answer: 2, line: 6 },
      { q: "Apa 'harga' dari kebebasan itu?", options: ["Biaya kursus yang mahal", "Kehilangan pekerjaan", "Kesulitan bermimpi", "Jarak yang tumbuh dari bahasa masa kecil"], answer: 3, line: 7 },
      { q: "Bagaimana penulis memandang identitas?", options: ["Sebagai sesuatu yang terus diterjemahkan", "Sebagai sesuatu yang tetap sejak lahir", "Sebagai hal yang tidak penting", "Sebagai milik satu bahasa saja"], answer: 0, line: 8 },
    ],
  },
];

export function readingsFor(slug: string, languageName: string): Reading[] {
  const t = readingTexts[slug];
  if (!t) return [];
  return STORIES.filter((s) => t[s.id]).map((s) => {
    const rows = (t[s.id] as string)
      .trim()
      .split("\n")
      .map((l) => l.split("|").map((x) => x.trim()));
    if (rows.length !== s.lines.length && process.env.NODE_ENV !== "production") {
      console.warn(`[bacaan] ${slug}/${s.id}: ${rows.length} kalimat, seharusnya ${s.lines.length}`);
    }
    const sentences = s.lines.map((meaning, i) => ({
      text: rows[i]?.[0] ?? "",
      roman: rows[i]?.[1] || undefined,
      meaning: meaning.replace("{kota}", t.city).replace("{bahasa}", languageName),
    }));
    return { id: s.id, level: s.level, title: s.title, summary: s.summary, focus: s.focus, sentences, questions: s.questions };
  });
}

export const readingIds = STORIES.map((s) => s.id);
