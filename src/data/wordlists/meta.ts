/**
 * Daftar kosakata per tingkat (di luar kosakata unit Jalur), untuk persiapan
 * ujian. Disusun sendiri berdasarkan kata yang sering dipakai di tiap tingkat,
 * bukan salinan daftar resmi. Aman untuk klien: hanya metadata.
 */

export interface WordLevel {
  id: string;
  /** Nama tingkat, mis. "N5" atau "HSK 1". */
  label: string;
  /** Padanan CEFR kira-kira. */
  cefr: string;
  /** Satu kalimat: apa yang sudah bisa dilakukan di tingkat ini. */
  blurb: string;
}

/** Satu kata di daftar. */
export interface ListWord {
  /** Kata dalam bahasa sasaran. */
  w: string;
  /** Kana (Jepang) bila kata memuat kanji. */
  k?: string;
  /** Romanisasi (bahasa beraksara non-Latin). */
  r?: string;
  /** Jenis kata (bahasa beraksara Latin), mis. "n", "v", "adj". */
  p?: string;
  /** Arti dalam bahasa Indonesia; beberapa arti dipisah "; ". */
  m: string;
  /** Catatan opsional, mis. "jarang dipakai sehari-hari; lebih sering: …". */
  n?: string;
}

/** Satu tema di dalam satu tingkat: potongan berurutan dari daftar katanya. */
export interface WordTheme {
  id: string;
  title: string;
  /** Letak kata pertamanya di daftar tingkat, dan jumlah katanya. */
  from: number;
  n: number;
}

/** Blurb CEFR A1–C1 dengan nama ujian yang setara di tiap tingkat. */
const CEFR_BLURB = [
  "Kata sehari-hari paling dasar: diri sendiri, rumah, makanan, dan angka.",
  "Kata untuk urusan rutin: belanja, perjalanan, pekerjaan, dan kegiatan harian.",
  "Kata untuk bercerita, berpendapat, dan menangani situasi tak terduga.",
  "Kata untuk berdiskusi, membaca berita, dan menulis teks yang runtut.",
  "Kata akademik dan profesional untuk tulisan ilmiah, rapat, dan argumen yang bernuansa.",
];
const cefrLevels = (exams?: string[]): WordLevel[] =>
  ["A1", "A2", "B1", "B2", "C1"].map((lv, i) => ({
    id: lv.toLowerCase(),
    label: lv,
    cefr: lv,
    blurb: exams ? `${CEFR_BLURB[i]} Kira-kira setingkat ${exams[i]}.` : CEFR_BLURB[i],
  }));

export const WORDLIST_LEVELS: Record<string, WordLevel[]> = {
  inggris: [
    { id: "a1", label: "A1", cefr: "A1", blurb: "Kata sehari-hari paling dasar: diri sendiri, rumah, makanan, dan angka." },
    { id: "a2", label: "A2", cefr: "A2", blurb: "Kata untuk urusan rutin: belanja, perjalanan, pekerjaan, dan kegiatan harian." },
    { id: "b1", label: "B1", cefr: "B1", blurb: "Kata untuk bercerita, berpendapat, dan menangani situasi tak terduga." },
    { id: "b2", label: "B2", cefr: "B2", blurb: "Kata untuk berdiskusi, membaca berita, dan menulis teks yang runtut." },
    { id: "c1", label: "C1", cefr: "C1", blurb: "Kata akademik dan profesional untuk tulisan ilmiah, rapat, dan argumen yang bernuansa." },
  ],
  jepang: [
    { id: "n5", label: "N5", cefr: "A1", blurb: "Kata dasar yang muncul di JLPT N5: kegiatan harian, waktu, dan benda di sekitar." },
    { id: "n4", label: "N4", cefr: "A2", blurb: "Kata untuk percakapan sehari-hari yang lebih luas, setara JLPT N4." },
    { id: "n3", label: "N3", cefr: "B1", blurb: "Kata untuk memahami bacaan dan percakapan umum, setara JLPT N3." },
    { id: "n2", label: "N2", cefr: "B2", blurb: "Kata untuk berita, kantor, dan tulisan umum, setara JLPT N2." },
    { id: "n1", label: "N1", cefr: "C1", blurb: "Kata untuk tulisan formal, opini, dan topik abstrak, setara JLPT N1." },
  ],
  mandarin: [
    { id: "hsk1", label: "HSK 1", cefr: "A1", blurb: "Kata paling dasar untuk menyapa, angka, dan kegiatan sederhana." },
    { id: "hsk2", label: "HSK 2", cefr: "A1", blurb: "Kata untuk kebutuhan sehari-hari yang sederhana." },
    { id: "hsk3", label: "HSK 3", cefr: "A2", blurb: "Kata untuk percakapan harian, sekolah, dan perjalanan." },
    { id: "hsk4", label: "HSK 4", cefr: "B1", blurb: "Kata untuk berdiskusi tentang banyak topik dengan cukup lancar." },
    { id: "hsk5", label: "HSK 5", cefr: "B2", blurb: "Kata untuk koran, film, dan pidato pendek." },
    { id: "hsk6", label: "HSK 6", cefr: "C1", blurb: "Kata untuk memahami dan menulis teks yang panjang dan formal." },
  ],
  korea: [
    { id: "topik1", label: "TOPIK 1", cefr: "A1", blurb: "Kata paling dasar untuk menyapa, angka, waktu, dan benda di sekitar." },
    { id: "topik2", label: "TOPIK 2", cefr: "A2", blurb: "Kata untuk urusan sehari-hari: belanja, transportasi, dan layanan umum." },
    { id: "topik3", label: "TOPIK 3", cefr: "B1", blurb: "Kata untuk kehidupan sosial, perasaan, dan topik yang akrab." },
    { id: "topik4", label: "TOPIK 4", cefr: "B2", blurb: "Kata untuk berita, pekerjaan, dan isu sosial yang umum." },
    { id: "topik5", label: "TOPIK 5", cefr: "C1", blurb: "Kata untuk kuliah, kantor, dan teks formal tentang banyak bidang." },
    { id: "topik6", label: "TOPIK 6", cefr: "C2", blurb: "Kata untuk tulisan akademik, editorial, dan topik abstrak." },
  ],
  jerman: cefrLevels(["Goethe-Zertifikat A1", "Goethe-Zertifikat A2", "Goethe-Zertifikat B1", "Goethe-Zertifikat B2", "Goethe-Zertifikat C1"]),
  prancis: cefrLevels(["DELF A1", "DELF A2", "DELF B1", "DELF B2", "DALF C1"]),
  spanyol: cefrLevels(["DELE A1", "DELE A2", "DELE B1", "DELE B2", "DELE C1"]),
  italia: cefrLevels(["CILS A1", "CILS A2", "CILS UNO B1", "CILS DUE B2", "CILS TRE C1"]),
  rusia: cefrLevels(["ТРКИ ТЭУ", "ТРКИ ТБУ", "ТРКИ-1", "ТРКИ-2", "ТРКИ-3"]),
  arab: cefrLevels(["CIMA A1", "CIMA A2", "CIMA B1", "CIMA B2", "CIMA C1"]),
  thai: cefrLevels(["CU-TFL Novice", "CU-TFL Novice atas", "CU-TFL Intermediate", "CU-TFL Advanced", "CU-TFL Superior"]),
  hindi: cefrLevels(),
};

/** Bahasa beraksara Latin: baris berisi kata, jenis kata, dan arti (tanpa romanisasi). */
export const LATIN_WORDLISTS = new Set(["inggris", "jerman", "prancis", "spanyol", "italia"]);

export const hasWordlist = (slug: string) => !!WORDLIST_LEVELS[slug];

export const POS_LABEL: Record<string, string> = {
  n: "nomina",
  v: "verba",
  adj: "adjektiva",
  adv: "adverbia",
  prep: "preposisi",
  konj: "konjungsi",
  pron: "pronomina",
  num: "numeralia",
  frasa: "frasa",
};
