import type { Exam, PracticePart } from "./exams/types";
import { writingModels } from "./writingModels";
import { WRITING_PART_IDS, writingExamId } from "./progressMeta";

/**
 * Latihan menulis bertahap: satu tugas per level CEFR, dari memperkenalkan diri
 * (A1) sampai esai reflektif (C2).
 */

/** Aksara tanpa spasi antarkata dihitung per karakter. */
const BY_CHAR = new Set(["jepang", "mandarin", "thai"]);

/** Panjang minimal: sekitar 85% panjang contoh, karena tiap bahasa butuh jumlah kata berbeda untuk isi yang sama. */
function minLength(model: string, unit: "kata" | "karakter") {
  const n = unit === "karakter" ? [...model.replace(/\n/g, "")].length : model.trim().split(/\s+/).length;
  return Math.max(10, Math.round((n * 0.85) / 5) * 5);
}

interface Task {
  level: string;
  title: string;
  prompt: string;
  minutes: number;
  checklist: string[];
}

const TASKS: Task[] = [
  {
    level: "A1",
    title: "Perkenalan diri",
    prompt: "Tulis 4–5 kalimat untuk memperkenalkan diri di kelas bahasa: nama, asal, tempat tinggal, pekerjaan, dan hobi.",
    minutes: 8,
    checklist: ["Salam pembuka", "Nama dan asal", "Tempat tinggal", "Pekerjaan", "Hobi", "Salam penutup"],
  },
  {
    level: "A2",
    title: "Pesan liburan",
    prompt: "Tulis pesan kepada teman tentang liburan Anda minggu lalu di Bali: dengan siapa Anda pergi, bagaimana cuacanya, apa saja yang Anda lakukan, dan pendapat Anda.",
    minutes: 10,
    checklist: ["Sapaan kepada teman", "Tempat dan dengan siapa", "Cuaca", "Dua kegiatan dalam bentuk lampau", "Pendapat tentang liburan", "Salam penutup dan nama"],
  },
  {
    level: "B1",
    title: "Email kepada teman",
    prompt: "Anda baru mulai bekerja di kantor baru. Tulis email kepada teman: ceritakan pekerjaan Anda, satu hal yang Anda sukai, satu hal yang kurang Anda sukai, lalu ajak dia bertemu akhir pekan ini.",
    minutes: 15,
    checklist: ["Sapaan dan pertanyaan kabar", "Pekerjaan baru: kapan dan di mana", "Hal yang disukai dengan alasan", "Hal yang kurang disukai", "Ajakan bertemu dengan usul waktu", "Penutup akrab"],
  },
  {
    level: "B2",
    title: "Teks opini",
    prompt: "Belanja daring: lebih banyak untung atau rugi? Tulis teks opini dengan judul, argumen pro, argumen kontra, dan kesimpulan Anda.",
    minutes: 25,
    checklist: ["Judul dan kalimat pembuka", "Minimal dua argumen pro", "Minimal dua argumen kontra", "Kata penghubung: di satu sisi, di sisi lain, selain itu", "Kesimpulan dengan pendapat pribadi"],
  },
  {
    level: "C1",
    title: "Laporan resmi",
    prompt: "Tulis laporan singkat untuk atasan tentang hasil survei kebiasaan membaca karyawan: 60% membaca kurang dari satu buku per bulan; alasan utama kurang waktu, lalu sulit memilih buku. Usulkan pojok baca dan klub buku bulanan.",
    minutes: 30,
    checklist: ["Judul dan subjudul (tujuan, hasil, usulan)", "Data utama dengan angka", "Dua alasan sesuai urutan", "Dua usulan beserta manfaatnya", "Gaya formal dan impersonal, tanpa 'saya'"],
  },
  {
    level: "C2",
    title: "Esai reflektif",
    prompt: "Di era mesin pencari, masih perlukah kita menghafal? Tulis esai reflektif yang bernuansa: akui pandangan yang berlawanan, bedakan konsep yang mirip, dan tutup dengan sudut pandang baru.",
    minutes: 40,
    checklist: ["Judul berupa pertanyaan atau tesis", "Mengakui pandangan lawan (konsesi)", "Membedakan dua konsep (mis. informasi dan pengetahuan)", "Contoh atau ilustrasi konkret", "Penutup yang membingkai ulang pertanyaan", "Kosakata dan struktur kalimat bervariasi"],
  },
];

export type WritingPractice = Pick<Exam, "id" | "lang" | "parts">;

export function writingPracticeFor(slug: string): WritingPractice | null {
  const models = writingModels[slug];
  if (!models) return null;
  const unit = BY_CHAR.has(slug) ? "karakter" : "kata";
  const parts: PracticePart[] = TASKS.map((t, i) => ({
    id: WRITING_PART_IDS[i],
    section: `Menulis ${t.level}`,
    title: `${t.level} · ${t.title}`,
    instructions: t.prompt,
    minutes: t.minutes,
    questions: [
      {
        type: "write",
        task: t.title,
        prompt: t.prompt,
        unit,
        minWords: minLength(models[i], unit),
        minutes: t.minutes,
        checklist: t.checklist,
        model: models[i],
      },
    ],
  }));
  return { id: writingExamId(slug), lang: slug, parts };
}
