/**
 * Jalur per tingkat: urutan target belajar tiap bahasa, dari pemula sampai
 * mahir. Setiap tahap memakai unit, tata bahasa, dan bacaan level CEFR yang
 * setara, lalu ditutup dengan latihan ujian resmi yang paling dekat.
 * Kesetaraan dengan CEFR adalah perkiraan, bukan konversi resmi.
 */
import type { KanjiLevel } from "./kanji/meta";

export type Cefr = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface LevelStage {
  /** Bagian URL: /bahasa/<slug>/tingkat/<id>/ */
  id: string;
  /** Nama target, mis. "JLPT N5" atau "Goethe A1". */
  label: string;
  /** Level CEFR yang dipelajari di tahap ini. */
  cefr: Cefr[];
  /** Ujian yang dilatih di akhir tahap (id ujian). */
  exams: string[];
  /** Khusus bahasa Jepang: daftar kanji JLPT untuk tahap ini. */
  kanji?: KanjiLevel;
  /** Apa yang bisa dilakukan setelah tahap ini. */
  goal: string;
}

/** Kemampuan per level CEFR, dalam kata-kata sehari-hari. */
export const CEFR_GOAL: Record<Cefr, string> = {
  A1: "Menyapa, memperkenalkan diri, menyebut angka dan keluarga, serta memahami kalimat yang sangat sederhana.",
  A2: "Memesan makanan, berbelanja, menanyakan arah dan jadwal, serta bercerita singkat tentang kegiatan sehari-hari.",
  B1: "Bercerita tentang pengalaman dan rencana, menyampaikan pendapat, dan mengikuti percakapan tentang topik yang akrab.",
  B2: "Berdiskusi tentang pekerjaan, media, dan isu sosial dengan lancar, serta memahami artikel dan berita umum.",
  C1: "Memakai bahasa untuk kuliah dan kerja profesional: ekonomi, sains, hukum, dan teks panjang yang padat.",
  C2: "Memahami hampir semua yang didengar dan dibaca, termasuk nuansa, kiasan, dan bahasa resmi.",
};

const cefr = (lv: Cefr, label: string, exams: string[], goal = CEFR_GOAL[lv]): LevelStage => ({ id: lv.toLowerCase(), label, cefr: [lv], exams, goal });

/** Enam tahap CEFR dengan nama ujian berawalan sama, mis. Goethe A1 sampai Goethe C2. */
const cefrFamily = (name: (lv: Cefr) => string, exam: (lv: Cefr) => string): LevelStage[] =>
  (["A1", "A2", "B1", "B2", "C1", "C2"] as Cefr[]).map((lv) => cefr(lv, name(lv), [exam(lv)]));

const STAGES: Record<string, LevelStage[]> = {
  jepang: [
    { id: "n5", label: "JLPT N5", cefr: ["A1"], exams: ["jlpt-n5"], kanji: "n5", goal: "Membaca hiragana, katakana, dan kanji paling dasar, lalu memahami kalimat pendek tentang diri sendiri dan kegiatan sehari-hari." },
    { id: "n4", label: "JLPT N4", cefr: ["A2"], exams: ["jlpt-n4"], kanji: "n4", goal: "Memahami percakapan sehari-hari yang diucapkan pelan dan bacaan pendek dengan kosakata dan kanji dasar." },
    { id: "n3", label: "JLPT N3", cefr: ["B1"], exams: ["jlpt-n3"], kanji: "n3", goal: "Memahami bacaan tentang topik sehari-hari, judul berita ringan, dan percakapan dengan kecepatan hampir alami." },
    { id: "n2", label: "JLPT N2", cefr: ["B2"], exams: ["jlpt-n2"], kanji: "n2", goal: "Memahami artikel koran, komentar, dan percakapan di tempat kerja dengan kecepatan alami." },
    { id: "n1", label: "JLPT N1", cefr: ["C1", "C2"], exams: ["jlpt-n1"], kanji: "n1", goal: "Memahami teks yang rumit dan abstrak, editorial, serta ceramah dan diskusi dalam berbagai situasi." },
  ],
  mandarin: [
    cefr("A1", "HSK 1", ["hsk-1"]),
    cefr("A2", "HSK 2", ["hsk-2"]),
    cefr("B1", "HSK 3", ["hsk-3"]),
    cefr("B2", "HSK 4", ["hsk-4"]),
    cefr("C1", "HSK 5", ["hsk-5"]),
    cefr("C2", "HSK 6 dan 7–9", ["hsk-6", "hsk-7-9"]),
  ],
  korea: [
    { ...cefr("A1", "TOPIK I · level 1", ["topik-1"]), id: "level-1" },
    { ...cefr("A2", "TOPIK I · level 2", ["topik-1"]), id: "level-2" },
    { ...cefr("B1", "TOPIK II · level 3", ["topik-2", "topik-speaking"]), id: "level-3" },
    { ...cefr("B2", "TOPIK II · level 4", ["topik-2", "topik-speaking"]), id: "level-4" },
    { ...cefr("C1", "TOPIK II · level 5", ["topik-2", "topik-speaking"]), id: "level-5" },
    { ...cefr("C2", "TOPIK II · level 6", ["topik-2", "topik-speaking"]), id: "level-6" },
  ],
  jerman: cefrFamily((lv) => `Goethe ${lv}`, (lv) => `goethe-${lv.toLowerCase()}`),
  spanyol: cefrFamily((lv) => `DELE ${lv}`, (lv) => `dele-${lv.toLowerCase()}`),
  prancis: cefrFamily(
    (lv) => (lv === "C1" || lv === "C2" ? `DALF ${lv}` : `DELF ${lv}`),
    (lv) => (lv === "C1" || lv === "C2" ? `dalf-${lv.toLowerCase()}` : `delf-${lv.toLowerCase()}`),
  ),
  italia: [
    cefr("A1", "CILS A1", ["cils-a1"]),
    cefr("A2", "CILS A2", ["cils-a2"]),
    cefr("B1", "CILS UNO B1", ["cils-uno-b1"]),
    cefr("B2", "CILS DUE B2", ["cils-due-b2"]),
    cefr("C1", "CILS TRE C1", ["cils-tre-quattro"]),
    cefr("C2", "CILS QUATTRO C2", ["cils-tre-quattro"]),
  ],
  rusia: [
    cefr("A1", "ТРКИ ТЭУ (A1)", ["trki-teu"]),
    cefr("A2", "ТРКИ ТБУ (A2)", ["trki-tbu"]),
    cefr("B1", "ТРКИ-1 (B1)", ["trki-1"]),
    cefr("B2", "ТРКИ-2 (B2)", ["trki-2"]),
    cefr("C1", "ТРКИ-3 (C1)", ["trki-3-4"]),
    cefr("C2", "ТРКИ-4 (C2)", ["trki-3-4"]),
  ],
  arab: [
    cefr("A1", "CIMA A1", ["cima-a1"]),
    cefr("A2", "CIMA A2", ["cima-a2"]),
    cefr("B1", "CIMA B1", ["cima-b1"]),
    cefr("B2", "CIMA B2", ["cima-b2", "toafl"]),
    cefr("C1", "CIMA C1", ["cima-c1"]),
    cefr("C2", "CIMA C2", ["cima-c2"]),
  ],
  hindi: [
    cefr("A1", "Hindi A1", ["hindi-a1"]),
    cefr("A2", "Hindi A2", ["hindi-a2"]),
    cefr("B1", "Hindi B1", ["hindi-b1"]),
    cefr("B2", "Hindi B2", ["hindi-b2"]),
    cefr("C1", "Hindi C1", ["hindi-c1"]),
    cefr("C2", "Hindi C2", ["hindi-c2"]),
  ],
  thai: [
    cefr("A1", "CU-TFL Novice (A1)", ["cu-tfl"]),
    cefr("A2", "CU-TFL Novice (A2)", ["cu-tfl"]),
    cefr("B1", "CU-TFL Intermediate", ["cu-tfl-intermediate"]),
    cefr("B2", "CU-TFL Advanced", ["cu-tfl-advanced"]),
    cefr("C1", "CU-TFL Superior", ["cu-tfl-superior"]),
    cefr("C2", "CU-TFL Distinguished", ["cu-tfl-distinguished"]),
  ],
  inggris: [
    cefr("A1", "Pemula A1", ["a2-key"]),
    cefr("A2", "Dasar A2", ["a2-key"]),
    cefr("B1", "Menengah B1", ["b1-preliminary", "toeic", "toefl-itp"]),
    cefr("B2", "Menengah atas B2", ["b2-first", "duolingo", "ielts"]),
    cefr("C1", "Mahir C1", ["c1-advanced", "ielts", "toefl", "pte"]),
    cefr("C2", "Sangat mahir C2", ["c2-proficiency", "ielts", "toefl"]),
  ],
};

/** Tahap belajar untuk satu bahasa, urut dari pemula. Kosong bila belum ada. */
export const stagesFor = (slug: string): LevelStage[] => STAGES[slug] ?? [];

export const stageById = (slug: string, id: string) => stagesFor(slug).find((s) => s.id === id);
