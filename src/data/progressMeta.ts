/**
 * Daftar ringan untuk komponen klien (halaman Progres, jalur) agar tidak perlu
 * memuat seluruh teks bacaan dan latihan. readings.ts dan workPractice.ts
 * memeriksa saat build bahwa daftar ini sama dengan datanya.
 */
export const READING_IDS = ["budi", "lina", "ani", "dimas", "kafe", "jalan", "pasar", "rina", "festival", "surat", "nenek", "sari", "medsos", "iklim", "kerja", "klinik", "server", "hotel", "kota", "rapat", "panel", "bahasa", "jam", "algoritma", "pidato", "seminar"] as const;
export const WORK_PART_IDS = ["surel", "presentasi", "keluhan", "wawancara", "negosiasi"] as const;
export const workExamId = (slug: string) => `kerja-${slug}`;
export const WRITING_PART_IDS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
export const writingExamId = (slug: string) => `menulis-${slug}`;
