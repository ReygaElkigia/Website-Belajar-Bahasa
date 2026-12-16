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
  /** Romanisasi (Jepang, Mandarin). */
  r?: string;
  /** Jenis kata (Inggris), mis. "n", "v", "adj". */
  p?: string;
  /** Arti dalam bahasa Indonesia; beberapa arti dipisah "; ". */
  m: string;
}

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
};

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
