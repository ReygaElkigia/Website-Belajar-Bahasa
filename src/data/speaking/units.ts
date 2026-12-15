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
