import type { Concept, PhraseConcept, Unit } from "./types";

export const units: Unit[] = [
  { id: "salam", title: "Salam dan sapaan", summary: "Menyapa, berterima kasih, dan meminta maaf dengan sopan.", level: "A1" },
  { id: "kenalan", title: "Perkenalan", summary: "Menyebut nama dan asal, lalu meminta lawan bicara berbicara pelan.", level: "A1" },
  { id: "angka", title: "Angka 1 sampai 10", summary: "Menghitung, menyebut umur, dan meminta satu lagi.", level: "A1" },
  { id: "keluarga", title: "Keluarga", summary: "Menyebut anggota keluarga dan bercerita tentang mereka.", level: "A1" },
  { id: "makan", title: "Makan dan minum", summary: "Memesan di restoran dan meminta tagihan.", level: "A2" },
  { id: "waktu", title: "Waktu dan hari", summary: "Menanyakan jam dan hari, lalu membuat janji.", level: "A2" },
  { id: "arah", title: "Arah dan tempat", summary: "Menanyakan jalan dan memahami petunjuk arah.", level: "A2" },
  { id: "belanja", title: "Belanja", summary: "Menanyakan harga dan membayar.", level: "A2" },
  { id: "transportasi", title: "Transportasi", summary: "Membeli tiket dan menanyakan jadwal keberangkatan.", level: "A2" },
  { id: "kesehatan", title: "Tubuh dan kesehatan", summary: "Menyebut bagian tubuh dan meminta pertolongan saat sakit.", level: "A2" },
  { id: "cuaca", title: "Cuaca dan alam", summary: "Membicarakan cuaca, musim, dan alam sekitar.", level: "A2" },
  { id: "kegiatan", title: "Pekerjaan dan kegiatan", summary: "Bercerita tentang pekerjaan, sekolah, dan kegiatan sehari-hari.", level: "A2" },
  { id: "hobi", title: "Hobi dan waktu luang", summary: "Bercerita tentang kesukaan, olahraga, dan rencana akhir pekan.", level: "A2" },
  { id: "perjalanan", title: "Perjalanan dan liburan", summary: "Memesan penginapan, meminta rekomendasi, dan menceritakan liburan.", level: "B1" },
  { id: "perasaan", title: "Perasaan dan pendapat", summary: "Mengungkapkan perasaan, setuju atau tidak, dan membandingkan.", level: "B1" },
  { id: "cerita", title: "Cerita masa lalu dan rencana", summary: "Menceritakan pengalaman, kebiasaan dulu, dan rencana ke depan.", level: "B1" },
  // Tingkat lanjut. Hanya muncul di bahasa yang datanya sudah lengkap (lihat LEVELS_READY).
  { id: "karier", title: "Karier dan dunia kerja", summary: "Melamar kerja, rapat, tenggat, dan tanggung jawab di kantor.", level: "B2" },
  { id: "media", title: "Media dan teknologi", summary: "Berita, privasi data, aplikasi, dan kecerdasan buatan.", level: "B2" },
  { id: "lingkungan", title: "Lingkungan dan masyarakat", summary: "Perubahan iklim, energi, sampah, dan kebijakan publik.", level: "B2" },
  { id: "diskusi", title: "Diskusi dan argumen", summary: "Kata penghubung untuk berpendapat, membantah, dan menyimpulkan.", level: "B2" },
  { id: "ekonomi", title: "Ekonomi dan bisnis", summary: "Pasar, investasi, inflasi, negosiasi, dan persaingan.", level: "C1" },
  { id: "ilmu", title: "Sains dan dunia akademik", summary: "Penelitian, hipotesis, bukti, metode, dan temuan.", level: "C1" },
  { id: "hukum", title: "Politik dan hukum", summary: "Pemerintahan, undang-undang, hak, dan demokrasi.", level: "C1" },
  { id: "budaya", title: "Seni dan budaya", summary: "Karya seni, sastra, tradisi, dan keberagaman.", level: "C1" },
  { id: "medis", title: "Kedokteran dan kesehatan profesional", summary: "Diagnosis, resep, pasien, dan percakapan di rumah sakit.", level: "C1" },
  { id: "teknologi", title: "Teknologi informasi", summary: "Perangkat lunak, jaringan, keamanan siber, dan data.", level: "C1" },
  { id: "pariwisata", title: "Pariwisata dan perhotelan", summary: "Reservasi, melayani tamu, menangani keluhan, dan paket wisata.", level: "C1" },
  { id: "pemasaran", title: "Pemasaran dan penjualan", summary: "Pelanggan, produk, merek, promosi, dan target penjualan.", level: "C1" },
  { id: "abstrak", title: "Gagasan abstrak", summary: "Keadilan, identitas, makna, etika, dan kebijaksanaan.", level: "C2" },
  { id: "formal", title: "Bahasa formal dan surat resmi", summary: "Ungkapan baku untuk surat, rapat resmi, dan diplomasi.", level: "C2" },
  { id: "wacana", title: "Wacana dan retorika", summary: "Menegaskan, menyiratkan, membantah, dan membaca nuansa.", level: "C2" },
  { id: "kiasan", title: "Peribahasa dan kiasan", summary: "Peribahasa, perumpamaan, dan makna yang tidak harfiah.", level: "C2" },
];

/** Level lanjut yang datanya sudah lengkap per bahasa. Diisi bertahap. */
export const LEVELS_READY: Record<string, ("B2" | "C1" | "C2")[]> = {
  hindi: ["B2", "C1", "C2"],
  thai: ["B2", "C1", "C2"],
  italia: ["B2", "C1", "C2"],
  rusia: ["B2", "C1", "C2"],
  spanyol: ["B2", "C1", "C2"],
  prancis: ["B2", "C1", "C2"],
  jerman: ["B2", "C1", "C2"],
  arab: ["B2", "C1", "C2"],
  mandarin: ["B2", "C1", "C2"],
  korea: ["B2", "C1", "C2"],
  inggris: ["B2", "C1", "C2"],
  jepang: ["B2", "C1", "C2"],
};

const CORE_LEVELS = new Set(["A1", "A2", "B1"]);

/** Unit yang tersedia untuk satu bahasa: inti A1–B1, ditambah level lanjut yang sudah siap. */
export function unitsFor(slug: string | undefined): Unit[] {
  const ready = new Set<string>(slug ? (LEVELS_READY[slug] ?? []) : []);
  return units.filter((u) => CORE_LEVELS.has(u.level) || ready.has(u.level));
}

const c = (unit: Concept["unit"], pos: string, list: [string, string][]): Concept[] =>
  list.map(([id, word]) => ({ id, word, pos, unit }));

export const concepts: Concept[] = [
  ...c("salam", "ungkapan", [
    ["halo", "halo"],
    ["pagi", "selamat pagi"],
    ["malam", "selamat malam"],
    ["terimakasih", "terima kasih"],
    ["samasama", "sama-sama"],
    ["maaf", "maaf"],
    ["permisi", "permisi"],
  ]),
  ...c("salam", "partikel", [
    ["ya", "ya"],
    ["tidak", "tidak"],
  ]),
  ...c("salam", "ungkapan", [["dadah", "selamat tinggal"]]),

  ...c("kenalan", "kata ganti", [
    ["saya", "saya"],
    ["kamu", "kamu"],
  ]),
  ...c("kenalan", "nomina", [
    ["nama", "nama"],
    ["teman", "teman"],
    ["guru", "guru"],
    ["pelajar", "pelajar"],
    ["negara", "negara"],
    ["bahasa", "bahasa"],
    ["indonesia", "Indonesia"],
  ]),
  ...c("kenalan", "verba", [["berbicara", "berbicara"]]),

  ...c("angka", "numeralia", [
    ["satu", "satu"],
    ["dua", "dua"],
    ["tiga", "tiga"],
    ["empat", "empat"],
    ["lima", "lima"],
    ["enam", "enam"],
    ["tujuh", "tujuh"],
    ["delapan", "delapan"],
    ["sembilan", "sembilan"],
    ["sepuluh", "sepuluh"],
  ]),

  ...c("keluarga", "nomina", [
    ["keluarga", "keluarga"],
    ["ayah", "ayah"],
    ["ibu", "ibu"],
    ["anak", "anak"],
    ["saudaralk", "saudara laki-laki"],
    ["saudarapr", "saudara perempuan"],
    ["suami", "suami"],
    ["istri", "istri"],
    ["kakek", "kakek"],
    ["nenek", "nenek"],
  ]),

  ...c("makan", "verba", [
    ["makan", "makan"],
    ["minum", "minum"],
  ]),
  ...c("makan", "nomina", [
    ["air", "air"],
    ["nasi", "nasi"],
    ["roti", "roti"],
    ["kopi", "kopi"],
    ["teh", "teh"],
    ["ikan", "ikan"],
    ["ayam", "ayam (daging)"],
  ]),
  ...c("makan", "adjektiva", [["enak", "enak"]]),

  ...c("waktu", "adverbia", [
    ["hariini", "hari ini"],
    ["besok", "besok"],
    ["kemarin", "kemarin"],
    ["sekarang", "sekarang"],
  ]),
  ...c("waktu", "nomina", [
    ["jam", "jam"],
    ["hari", "hari"],
    ["minggu", "minggu (pekan)"],
    ["bulan", "bulan"],
    ["tahun", "tahun"],
    ["pagihari", "pagi"],
  ]),

  ...c("arah", "kata tanya", [["dimana", "di mana"]]),
  ...c("arah", "arah", [
    ["kiri", "kiri"],
    ["kanan", "kanan"],
    ["lurus", "lurus"],
  ]),
  ...c("arah", "adjektiva", [
    ["dekat", "dekat"],
    ["jauh", "jauh"],
  ]),
  ...c("arah", "nomina", [
    ["stasiun", "stasiun"],
    ["rumah", "rumah"],
    ["toilet", "toilet"],
    ["hotel", "hotel"],
  ]),

  ...c("belanja", "kata tanya", [["berapa", "berapa"]]),
  ...c("belanja", "nomina", [["harga", "harga"]]),
  ...c("belanja", "adjektiva", [
    ["mahal", "mahal"],
    ["murah", "murah"],
  ]),
  ...c("belanja", "nomina", [["uang", "uang"]]),
  ...c("belanja", "verba", [["membeli", "membeli"]]),
  ...c("belanja", "nomina", [["toko", "toko"]]),
  ...c("belanja", "kata tunjuk", [
    ["ini", "ini"],
    ["itu", "itu"],
  ]),
  ...c("belanja", "verba", [["membayar", "membayar"]]),

  ...c("transportasi", "nomina", [
    ["mobil", "mobil"],
    ["bus", "bus"],
    ["kereta", "kereta"],
    ["pesawat", "pesawat"],
    ["sepeda", "sepeda"],
    ["tiket", "tiket"],
    ["jalan", "jalan (raya)"],
    ["bandara", "bandara"],
  ]),
  ...c("transportasi", "verba", [
    ["berangkat", "berangkat"],
    ["tiba", "tiba"],
  ]),

  ...c("kesehatan", "nomina", [
    ["kepala", "kepala"],
    ["mata", "mata"],
    ["tangan", "tangan"],
    ["kaki", "kaki"],
    ["perut", "perut"],
  ]),
  ...c("kesehatan", "adjektiva", [["sakit", "sakit"]]),
  ...c("kesehatan", "nomina", [
    ["dokter", "dokter"],
    ["obat", "obat"],
    ["rumahsakit", "rumah sakit"],
    ["demam", "demam"],
  ]),

  ...c("cuaca", "nomina", [["cuaca", "cuaca"]]),
  ...c("cuaca", "adjektiva", [
    ["panas", "panas"],
    ["dingin", "dingin"],
  ]),
  ...c("cuaca", "nomina", [
    ["hujan", "hujan"],
    ["matahari", "matahari"],
    ["angin", "angin"],
    ["laut", "laut"],
    ["gunung", "gunung"],
    ["sungai", "sungai"],
    ["musim", "musim"],
  ]),

  ...c("kegiatan", "verba", [
    ["bekerja", "bekerja"],
    ["belajar", "belajar"],
    ["membaca", "membaca"],
    ["menulis", "menulis"],
    ["tidur", "tidur"],
    ["pergi", "pergi"],
    ["datang", "datang"],
  ]),
  ...c("kegiatan", "nomina", [
    ["kantor", "kantor"],
    ["sekolah", "sekolah"],
    ["libur", "libur"],
  ]),
  ...c("hobi", "nomina", [
    ["musik", "musik"],
    ["film", "film"],
    ["olahraga", "olahraga"],
    ["akhirpekan", "akhir pekan"],
  ]),
  ...c("hobi", "verba", [
    ["berenang", "berenang"],
    ["memasak", "memasak"],
    ["bernyanyi", "bernyanyi"],
    ["menonton", "menonton"],
    ["bermain", "bermain"],
    ["suka", "suka"],
  ]),

  ...c("perjalanan", "nomina", [
    ["paspor", "paspor"],
    ["koper", "koper"],
    ["pantai", "pantai"],
    ["peta", "peta"],
    ["pemesanan", "pemesanan"],
    ["turis", "turis"],
    ["oleholeh", "oleh-oleh"],
    ["pemandangan", "pemandangan"],
    ["pengalaman", "pengalaman"],
  ]),
  ...c("perjalanan", "verba", [["mengunjungi", "mengunjungi"]]),

  ...c("perasaan", "adjektiva", [
    ["senang", "senang"],
    ["sedih", "sedih"],
    ["marah", "marah"],
    ["takut", "takut"],
    ["lelah", "lelah"],
    ["khawatir", "khawatir"],
    ["menarik", "menarik"],
    ["membosankan", "membosankan"],
  ]),
  ...c("perasaan", "verba", [["setuju", "setuju"]]),
  ...c("perasaan", "nomina", [["pendapat", "pendapat"]]),

  ...c("cerita", "adverbia", [
    ["dulu", "dulu"],
    ["nanti", "nanti"],
    ["pernah", "pernah"],
    ["sudah", "sudah"],
    ["belum", "belum"],
  ]),
  ...c("cerita", "nomina", [
    ["rencana", "rencana"],
    ["mimpi", "mimpi"],
    ["masadepan", "masa depan"],
  ]),
  ...c("cerita", "verba", [
    ["mulai", "mulai"],
    ["selesai", "selesai"],
  ]),

  /* ---------- B2 ---------- */
  ...c("karier", "nomina", [
    ["wawancara", "wawancara"],
    ["gaji", "gaji"],
    ["rapat", "rapat"],
    ["tenggat", "tenggat waktu"],
    ["rekankerja", "rekan kerja"],
    ["tanggungjawab", "tanggung jawab"],
    ["kontrak", "kontrak"],
    ["pengalamankerja", "pengalaman kerja"],
  ]),
  ...c("karier", "verba", [
    ["melamar", "melamar (pekerjaan)"],
    ["mengundurkan", "mengundurkan diri"],
  ]),
  ...c("media", "nomina", [
    ["berita", "berita"],
    ["internet", "internet"],
    ["data", "data"],
    ["privasi", "privasi"],
    ["aplikasi", "aplikasi"],
    ["iklan", "iklan"],
    ["sumber", "sumber (informasi)"],
    ["ai", "kecerdasan buatan"],
  ]),
  ...c("media", "verba", [
    ["mengunduh", "mengunduh"],
    ["menyebarkan", "menyebarkan"],
  ]),
  ...c("lingkungan", "nomina", [
    ["polusi", "polusi"],
    ["iklim", "perubahan iklim"],
    ["energi", "energi terbarukan"],
    ["sampah", "sampah"],
    ["penduduk", "penduduk"],
    ["kebijakan", "kebijakan"],
    ["sukarelawan", "sukarelawan"],
  ]),
  ...c("lingkungan", "verba", [
    ["daurulang", "mendaur ulang"],
    ["menghemat", "menghemat"],
    ["melindungi", "melindungi"],
  ]),
  ...c("diskusi", "penghubung", [
    ["namun", "namun"],
    ["olehkarena", "oleh karena itu"],
    ["selainitu", "selain itu"],
    ["meskipun", "meskipun"],
    ["menurutsaya", "menurut saya"],
    ["sebaliknya", "sebaliknya"],
  ]),
  ...c("diskusi", "nomina", [
    ["alasan", "alasan"],
    ["kesimpulan", "kesimpulan"],
    ["sudutpandang", "sudut pandang"],
  ]),
  ...c("diskusi", "verba", [["membuktikan", "membuktikan"]]),

  /* ---------- C1 ---------- */
  ...c("ekonomi", "nomina", [
    ["pasar", "pasar (ekonomi)"],
    ["investasi", "investasi"],
    ["inflasi", "inflasi"],
    ["pertumbuhan", "pertumbuhan"],
    ["krisis", "krisis"],
    ["keuntungan", "keuntungan"],
    ["pajak", "pajak"],
    ["negosiasi", "negosiasi"],
    ["strategi", "strategi"],
    ["persaingan", "persaingan"],
  ]),
  ...c("ilmu", "nomina", [
    ["penelitian", "penelitian"],
    ["hipotesis", "hipotesis"],
    ["analisis", "analisis"],
    ["bukti", "bukti"],
    ["teori", "teori"],
    ["percobaan", "percobaan"],
    ["metode", "metode"],
    ["temuan", "temuan"],
  ]),
  ...c("ilmu", "verba", [
    ["menyimpulkan", "menyimpulkan"],
    ["mengutip", "mengutip"],
  ]),
  ...c("hukum", "nomina", [
    ["pemerintah", "pemerintah"],
    ["pemilu", "pemilihan umum"],
    ["undangundang", "undang-undang"],
    ["ham", "hak asasi manusia"],
    ["pengadilan", "pengadilan"],
    ["demokrasi", "demokrasi"],
    ["kebebasan", "kebebasan"],
    ["korupsi", "korupsi"],
    ["warganegara", "warga negara"],
    ["reformasi", "reformasi"],
  ]),
  ...c("budaya", "nomina", [
    ["karyaseni", "karya seni"],
    ["pameran", "pameran"],
    ["sastra", "sastra"],
    ["tradisi", "tradisi"],
    ["warisan", "warisan budaya"],
    ["penonton", "penonton"],
    ["kritikus", "kritikus"],
    ["inspirasi", "inspirasi"],
    ["keberagaman", "keberagaman"],
  ]),
  ...c("budaya", "verba", [["ekspresi", "mengekspresikan"]]),

  /* ---------- C1: unit profesi ---------- */
  ...c("medis", "nomina", [
    ["diagnosis", "diagnosis"],
    ["gejalapenyakit", "gejala"],
    ["resep", "resep (dokter)"],
    ["operasi", "operasi (bedah)"],
    ["pasien", "pasien"],
    ["perawat", "perawat"],
    ["daruratmedis", "gawat darurat"],
    ["alergi", "alergi"],
    ["vaksin", "vaksin"],
    ["pemulihan", "pemulihan"],
  ]),
  ...c("teknologi", "nomina", [
    ["perangkatlunak", "perangkat lunak"],
    ["basisdata", "basis data"],
    ["jaringan", "jaringan (komputer)"],
    ["keamanansiber", "keamanan siber"],
    ["katasandi", "kata sandi"],
    ["server", "server"],
    ["pembaruan", "pembaruan (update)"],
    ["cadangan", "cadangan data (backup)"],
    ["komputasiawan", "komputasi awan"],
  ]),
  ...c("teknologi", "verba", [["memprogram", "memprogram"]]),
  ...c("pariwisata", "nomina", [
    ["reservasi", "reservasi"],
    ["tamuhotel", "tamu (hotel)"],
    ["resepsionis", "resepsionis"],
    ["fasilitas", "fasilitas"],
    ["keluhan", "keluhan"],
    ["rencanaperjalanan", "rencana perjalanan"],
    ["pemanduwisata", "pemandu wisata"],
    ["paketwisata", "paket wisata"],
    ["pembatalan", "pembatalan"],
    ["kamarkosong", "kamar kosong"],
  ]),
  ...c("pemasaran", "nomina", [
    ["pelanggan", "pelanggan"],
    ["produk", "produk"],
    ["penjualan", "penjualan"],
    ["merek", "merek"],
    ["promosi", "promosi"],
    ["faktur", "faktur"],
    ["pengiriman", "pengiriman"],
    ["sasaran", "target"],
    ["presentasi", "presentasi"],
    ["pangsapasar", "pangsa pasar"],
  ]),

  /* ---------- C2 ---------- */
  ...c("abstrak", "nomina", [
    ["kesadaran", "kesadaran"],
    ["keadilan", "keadilan"],
    ["identitas", "identitas"],
    ["nilai", "nilai (moral)"],
    ["makna", "makna"],
    ["etika", "etika"],
    ["paradoks", "paradoks"],
    ["prasangka", "prasangka"],
    ["kebijaksanaan", "kebijaksanaan"],
    ["keberadaan", "keberadaan (eksistensi)"],
  ]),
  ...c("formal", "ungkapan", [
    ["sehubungan", "sehubungan dengan"],
    ["denganhormat", "dengan hormat"],
    ["demikian", "demikian (penutup surat)"],
    ["terlampir", "terlampir"],
    ["sesuai", "sesuai dengan"],
  ]),
  ...c("formal", "verba", [
    ["mempertimbangkan", "mempertimbangkan"],
    ["menindaklanjuti", "menindaklanjuti"],
    ["mengusulkan", "mengusulkan"],
  ]),
  ...c("formal", "nomina", [
    ["kesepakatan", "kesepakatan"],
    ["delegasi", "delegasi"],
  ]),
  ...c("wacana", "verba", [
    ["menegaskan", "menegaskan"],
    ["menyiratkan", "menyiratkan"],
    ["mengakui", "mengakui"],
    ["membantah", "membantah"],
    ["menyoroti", "menyoroti"],
  ]),
  ...c("wacana", "nomina", [
    ["konteks", "konteks"],
    ["nuansa", "nuansa"],
    ["ironi", "ironi"],
    ["retorika", "retorika"],
    ["implikasi", "implikasi"],
  ]),
  ...c("kiasan", "nomina", [
    ["peribahasa", "peribahasa"],
    ["kiasan", "kiasan"],
    ["perumpamaan", "perumpamaan"],
    ["sindiran", "sindiran"],
    ["pepatah", "pepatah"],
    ["majas", "gaya bahasa"],
    ["amanat", "pesan moral"],
  ]),
  ...c("kiasan", "adjektiva", [
    ["harfiah", "harfiah"],
    ["tersirat", "tersirat"],
    ["tersurat", "tersurat"],
  ]),
];

const p = (unit: PhraseConcept["unit"], list: [string, string][]): PhraseConcept[] =>
  list.map(([id, text]) => ({ id, text, unit }));

export const phraseConcepts: PhraseConcept[] = [
  ...p("salam", [
    ["s1", "Apa kabar?"],
    ["s2", "Kabar saya baik."],
    ["s3", "Senang berkenalan denganmu."],
    ["s4", "Sampai jumpa lagi."],
  ]),
  ...p("kenalan", [
    ["k1", "Nama saya Rina."],
    ["k2", "Siapa namamu?"],
    ["k3", "Saya dari Indonesia."],
    ["k4", "Saya tidak mengerti."],
    ["k5", "Tolong bicara pelan-pelan."],
  ]),
  ...p("angka", [
    ["a1", "Berapa umurmu?"],
    ["a2", "Umur saya dua puluh tahun."],
    ["a3", "Tolong, satu lagi."],
  ]),
  ...p("keluarga", [
    ["f1", "Ini ibu saya."],
    ["f2", "Apakah kamu punya saudara?"],
    ["f3", "Keluarga saya tinggal di Jakarta."],
  ]),
  ...p("makan", [
    ["m1", "Saya lapar."],
    ["m2", "Tolong, segelas air."],
    ["m3", "Ini enak sekali!"],
    ["m4", "Minta tagihannya."],
  ]),
  ...p("waktu", [
    ["w1", "Jam berapa sekarang?"],
    ["w2", "Hari ini hari apa?"],
    ["w3", "Sampai jumpa besok."],
    ["w4", "Saya sibuk hari ini."],
  ]),
  ...p("arah", [
    ["d1", "Di mana toilet?"],
    ["d2", "Belok kiri."],
    ["d3", "Apakah jauh dari sini?"],
    ["d4", "Saya tersesat."],
  ]),
  ...p("belanja", [
    ["b1", "Berapa harganya?"],
    ["b2", "Terlalu mahal."],
    ["b3", "Saya mau membeli ini."],
    ["b4", "Bisa bayar pakai kartu?"],
  ]),
  ...p("transportasi", [
    ["t1", "Bus ini pergi ke mana?"],
    ["t2", "Satu tiket ke Bandung, tolong."],
    ["t3", "Keretanya berangkat jam berapa?"],
  ]),
  ...p("kesehatan", [
    ["h1", "Saya sakit."],
    ["h2", "Kepala saya sakit."],
    ["h3", "Tolong panggil dokter!"],
  ]),
  ...p("cuaca", [
    ["c1", "Hari ini panas sekali."],
    ["c2", "Besok akan hujan."],
    ["c3", "Cuacanya bagus."],
  ]),
  ...p("kegiatan", [
    ["g1", "Saya bekerja di kantor."],
    ["g2", "Saya belajar setiap hari."],
    ["g3", "Apa hobimu?"],
  ]),
  ...p("hobi", [
    ["o1", "Saya suka mendengarkan musik."],
    ["o2", "Apa yang kamu lakukan di akhir pekan?"],
    ["o3", "Saya bermain sepak bola dua kali seminggu."],
    ["o4", "Mau menonton film bersama?"],
  ]),
  ...p("perjalanan", [
    ["j1", "Saya sudah memesan kamar untuk dua malam."],
    ["j2", "Tahun lalu saya mengunjungi Bali bersama keluarga."],
    ["j3", "Bisakah Anda merekomendasikan tempat yang menarik?"],
    ["j4", "Pemandangannya lebih indah daripada yang saya bayangkan."],
  ]),
  ...p("perasaan", [
    ["e1", "Menurut saya, ide itu sangat bagus."],
    ["e2", "Saya tidak setuju dengan pendapatmu."],
    ["e3", "Saya khawatir karena besok ada ujian."],
    ["e4", "Filmnya lebih menarik daripada bukunya."],
  ]),
  ...p("cerita", [
    ["r1", "Waktu kecil, saya tinggal di desa."],
    ["r2", "Saya belum pernah naik pesawat."],
    ["r3", "Tahun depan saya akan kuliah di luar negeri."],
    ["r4", "Kalau ada waktu, saya ingin belajar bahasa lain."],
  ]),
  ...p("karier", [
    ["kr1", "Saya ingin melamar posisi ini."],
    ["kr2", "Kapan tenggat waktu proyek ini?"],
    ["kr3", "Bisakah kita menjadwalkan ulang rapatnya?"],
    ["kr4", "Saya bertanggung jawab atas tim pemasaran."],
  ]),
  ...p("media", [
    ["md1", "Dari mana sumber berita ini?"],
    ["md2", "Jangan menyebarkan informasi yang belum diperiksa."],
    ["md3", "Aplikasi ini mengumpulkan terlalu banyak data."],
    ["md4", "Kecerdasan buatan mengubah cara kita bekerja."],
  ]),
  ...p("lingkungan", [
    ["lg1", "Kita harus mengurangi sampah plastik."],
    ["lg2", "Perubahan iklim memengaruhi semua orang."],
    ["lg3", "Pemerintah perlu kebijakan energi yang lebih baik."],
    ["lg4", "Saya menjadi sukarelawan setiap bulan."],
  ]),
  ...p("diskusi", [
    ["ds1", "Menurut saya, ada alasan lain."],
    ["ds2", "Meskipun begitu, saya tetap tidak setuju."],
    ["ds3", "Oleh karena itu, kita memerlukan bukti."],
    ["ds4", "Apa kesimpulan dari diskusi ini?"],
  ]),
  ...p("ekonomi", [
    ["ek1", "Inflasi tahun ini lebih tinggi dari perkiraan."],
    ["ek2", "Perusahaan itu berinvestasi di Asia Tenggara."],
    ["ek3", "Negosiasinya berlangsung lebih lama dari dugaan."],
    ["ek4", "Persaingan di pasar ini sangat ketat."],
  ]),
  ...p("ilmu", [
    ["il1", "Hasil penelitian ini mendukung hipotesis kami."],
    ["il2", "Kita memerlukan lebih banyak bukti."],
    ["il3", "Metodenya dijelaskan di bagian kedua."],
    ["il4", "Temuan ini perlu dikaji ulang."],
  ]),
  ...p("hukum", [
    ["hk1", "Setiap warga negara berhak memilih."],
    ["hk2", "Undang-undang baru itu menuai banyak kritik."],
    ["hk3", "Pengadilan memutuskan perkara itu kemarin."],
    ["hk4", "Kebebasan pers adalah pilar demokrasi."],
  ]),
  ...p("budaya", [
    ["bd1", "Pameran ini menampilkan karya seniman muda."],
    ["bd2", "Tradisi ini diwariskan turun-temurun."],
    ["bd3", "Para kritikus memuji novel itu."],
    ["bd4", "Keberagaman adalah kekayaan kita."],
  ]),
  ...p("medis", [
    ["kd1", "Apakah Anda punya alergi terhadap obat tertentu?"],
    ["kd2", "Pasien perlu dirawat inap selama tiga hari."],
    ["kd3", "Minum obat ini dua kali sehari setelah makan."],
    ["kd4", "Hasil pemeriksaannya akan keluar besok."],
  ]),
  ...p("teknologi", [
    ["ti1", "Jangan bagikan kata sandimu kepada siapa pun."],
    ["ti2", "Server sedang dalam pemeliharaan."],
    ["ti3", "Buat cadangan data secara berkala."],
    ["ti4", "Pembaruan ini memperbaiki celah keamanan."],
  ]),
  ...p("pariwisata", [
    ["pw1", "Saya ingin memesan kamar untuk dua orang."],
    ["pw2", "Apakah sarapan sudah termasuk?"],
    ["pw3", "Mohon maaf atas ketidaknyamanannya."],
    ["pw4", "Pemandu wisata akan menjemput Anda pukul delapan."],
  ]),
  ...p("pemasaran", [
    ["pm1", "Pelanggan adalah prioritas utama kami."],
    ["pm2", "Penjualan naik sepuluh persen bulan ini."],
    ["pm3", "Kami akan meluncurkan produk baru tahun depan."],
    ["pm4", "Fakturnya akan dikirim lewat email."],
  ]),
  ...p("abstrak", [
    ["ab1", "Apa makna hidup menurutmu?"],
    ["ab2", "Keadilan tidak selalu berarti kesamaan."],
    ["ab3", "Identitas kita dibentuk oleh pengalaman."],
    ["ab4", "Prasangka sering lahir dari ketidaktahuan."],
  ]),
  ...p("formal", [
    ["fm1", "Dengan hormat, kami ingin menyampaikan hal berikut."],
    ["fm2", "Sehubungan dengan surat Anda, kami mengusulkan sebuah pertemuan."],
    ["fm3", "Dokumen yang diminta kami lampirkan."],
    ["fm4", "Kami akan menindaklanjuti kesepakatan ini secepatnya."],
  ]),
  ...p("wacana", [
    ["wc1", "Penulis menyiratkan bahwa kebijakan itu gagal."],
    ["wc2", "Kita harus melihat konteksnya terlebih dahulu."],
    ["wc3", "Ia mengakui kesalahannya, tetapi membantah tuduhan itu."],
    ["wc4", "Ironisnya, solusi itu justru menimbulkan masalah baru."],
  ]),
  // Peribahasa: setiap bahasa memakai padanan peribahasanya sendiri.
  ...p("kiasan", [
    ["ks1", "Sedikit demi sedikit, lama-lama menjadi bukit."],
    ["ks2", "Ada udang di balik batu."],
    ["ks3", "Air beriak tanda tak dalam."],
    ["ks4", "Nasi sudah menjadi bubur."],
  ]),
];

export const conceptById = Object.fromEntries(concepts.map((x) => [x.id, x]));
export const phraseById = Object.fromEntries(phraseConcepts.map((x) => [x.id, x]));
export const unitById = Object.fromEntries(units.map((u) => [u.id, u])) as Record<string, Unit>;

/** Jumlah unit yang dimiliki semua bahasa (bahasa paling sedikit), untuk teks ringkasan. */
export function unitsInEveryLanguage(slugs: string[]): Unit[] {
  return slugs.map((s) => unitsFor(s)).reduce((a, b) => (b.length < a.length ? b : a));
}
