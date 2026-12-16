/**
 * Unit yang punya latihan berbicara (frasa tambahan dan pelajaran Percakapan).
 * Ringan dan aman untuk klien: dipakai lessonDefs untuk menyusun daftar pelajaran.
 */
export const SPEAKING_UNITS = new Set([
  "salam",
  "kenalan",
  "angka",
  "keluarga",
  "makan",
  "waktu",
  "arah",
  "belanja",
  "transportasi",
  "kesehatan",
  "cuaca",
  "kegiatan",
  "hobi",
  "perjalanan",
  "perasaan",
  "cerita",
  "rumah",
  "pendidikan",
  "layanan",
  "pergaulan",
  "masalah",
  "karier",
  "media",
  "lingkungan",
  "diskusi",
  "ekonomi",
  "ilmu",
  "hukum",
  "budaya",
  "medis",
  "teknologi",
  "pariwisata",
  "pemasaran",
  "abstrak",
  "formal",
  "wacana",
  "kiasan",
]);

/** Frasa tambahan per unit di naskah (script.ts). */
export const EXTRA_PHRASES_PER_UNIT = 8;

/** Nomor pelajaran tetap: Frasa II dan Percakapan, di antara Frasa (3) dan Tantangan (4). */
export const LESSON_PHRASES_2 = 40;
export const LESSON_DIALOG = 41;
/** Bicara bebas: pertanyaan terbuka, sesudah Percakapan. */
export const LESSON_FREE = 42;

/** Unit yang punya latihan Bicara bebas (B2–C2, naskah di freeScript.ts). */
export const FREE_UNITS = new Set([
  "karier",
  "media",
  "lingkungan",
  "diskusi",
  "ekonomi",
  "ilmu",
  "hukum",
  "budaya",
  "medis",
  "teknologi",
  "pariwisata",
  "pemasaran",
  "abstrak",
  "formal",
  "wacana",
  "kiasan",
]);
