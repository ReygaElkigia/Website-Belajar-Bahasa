/**
 * Pertanyaan perkenalan setelah masuk: bahasa, tujuan, kemampuan awal, fokus,
 * dan target harian. Data murni (tanpa React) agar bisa dipakai di server dan klien.
 */

export type Why = "jalan" | "kerja" | "studi" | "ujian" | "budaya" | "keluarga" | "otak";
export type Level = "nol" | "sedikit" | "dasar" | "menengah" | "lancar";
export type Skill = "bicara" | "dengar" | "baca" | "tulis" | "huruf" | "kosakata" | "tata";

export const WHY: { id: Why; label: string; note: string; short: string }[] = [
  { id: "jalan", label: "Jalan-jalan", note: "Liburan, memesan makanan, bertanya arah", short: "jalan-jalan" },
  { id: "kerja", label: "Kerja dan karier", note: "Kerja di luar negeri atau dengan klien asing", short: "kerja" },
  { id: "studi", label: "Sekolah atau kuliah", note: "Pelajaran sekolah, kuliah, beasiswa", short: "sekolah dan kuliah" },
  { id: "ujian", label: "Ujian resmi", note: "IELTS, JLPT, TOPIK, HSK, Goethe, dan lainnya", short: "ujian resmi" },
  { id: "budaya", label: "Budaya dan hiburan", note: "Anime, drama, film, musik, buku", short: "budaya dan hiburan" },
  { id: "keluarga", label: "Keluarga dan teman", note: "Mengobrol dengan orang terdekat", short: "keluarga dan teman" },
  { id: "otak", label: "Melatih otak", note: "Hobi baru, mengisi waktu luang", short: "melatih otak" },
];

export const LEVELS: { id: Level; label: (lang: string) => string; note: string; start: "A1" | "A2" | "B1" | "B2" }[] = [
  { id: "nol", label: (l) => `Baru mulai belajar bahasa ${l}`, note: "Mulai dari huruf dan salam", start: "A1" },
  { id: "sedikit", label: () => "Tahu beberapa kata", note: "Bisa menyapa dan berterima kasih", start: "A1" },
  { id: "dasar", label: () => "Bisa percakapan sederhana", note: "Memperkenalkan diri, angka, keluarga", start: "A2" },
  { id: "menengah", label: () => "Bisa mengobrol sehari-hari", note: "Belanja, arah, transportasi, hobi", start: "B1" },
  { id: "lancar", label: () => "Cukup lancar", note: "Bercerita dan berpendapat tentang banyak topik", start: "B2" },
];

export const SKILLS: { id: Skill; label: string; note: string }[] = [
  { id: "bicara", label: "Berbicara", note: "Mengucapkan kalimat dengan percaya diri" },
  { id: "dengar", label: "Mendengar", note: "Memahami penutur asli" },
  { id: "baca", label: "Membaca", note: "Memahami teks dan bacaan" },
  { id: "tulis", label: "Menulis", note: "Menulis pesan dan karangan" },
  { id: "huruf", label: "Huruf dan aksara", note: "Membaca dan menulis hurufnya" },
  { id: "kosakata", label: "Kosakata", note: "Menghafal lebih banyak kata" },
  { id: "tata", label: "Tata bahasa", note: "Menyusun kalimat dengan benar" },
];

/** Bahasa berhuruf non-Latin: pilihan "Huruf dan aksara" hanya muncul untuk ini. */
export const NON_LATIN = new Set(["jepang", "korea", "mandarin", "arab", "rusia", "thai", "hindi"]);

export const whyById = Object.fromEntries(WHY.map((w) => [w.id, w])) as Record<Why, (typeof WHY)[number]>;
export const levelById = Object.fromEntries(LEVELS.map((l) => [l.id, l])) as Record<Level, (typeof LEVELS)[number]>;
export const skillById = Object.fromEntries(SKILLS.map((s) => [s.id, s])) as Record<Skill, (typeof SKILLS)[number]>;
