/**
 * Profil keterampilan untuk dashboard beranda: seberapa banyak dan seberapa
 * tepat pengguna berlatih tiap keterampilan. Jawaban baru dicatat per jenis
 * soal (noteSkill). Untuk progres lama yang belum tercatat, porsi latihan
 * diperkirakan dari pelajaran jalur, kartu hafalan, tata bahasa, bacaan, dan
 * latihan menulis yang sudah ada.
 */

import type { Exercise } from "@/lib/lessons";
import { lessonDefs, type LessonDef } from "@/lib/lessons";
import { PASS, type ProgressState } from "@/lib/progress";
import { unitsFor } from "@/data/curriculum";
import { READING_IDS, WORK_PART_IDS, WRITING_PART_IDS, workExamId, writingExamId } from "@/data/progressMeta";

export type SkillId = "kosakata" | "tata" | "dengar" | "bicara" | "baca" | "tulis";

export const SKILLS: { id: SkillId; label: string; short: string }[] = [
  { id: "kosakata", label: "Kosakata", short: "Kosakata" },
  { id: "tata", label: "Tata bahasa", short: "Tata bahasa" },
  { id: "dengar", label: "Mendengar", short: "Mendengar" },
  { id: "bicara", label: "Berbicara", short: "Berbicara" },
  { id: "baca", label: "Membaca", short: "Membaca" },
  { id: "tulis", label: "Menulis", short: "Menulis" },
];

/** Keterampilan yang dilatih satu soal pelajaran; null bila soal tidak dinilai. */
export function skillOf(ex: Exercise, ctx: { grammar?: boolean; track?: boolean }): SkillId | null {
  switch (ex.type) {
    case "intro":
    case "meaning":
    case "word":
      // Di pelajaran huruf, mengenali huruf adalah latihan membaca.
      return ctx.track ? "baca" : "kosakata";
    case "match":
      return "kosakata";
    case "listen":
    case "reply":
      return "dengar";
    case "type":
    case "write":
      return "tulis";
    case "build":
      return ex.listen ? "dengar" : ex.dir === "to-target" ? "tulis" : "baca";
    case "speak":
    case "roleplay":
    case "free":
      return "bicara";
    case "gap":
      return !ctx.grammar && ex.badge === "Kosakata" ? "kosakata" : "tata";
    default:
      return null;
  }
}

type Tally = Record<SkillId, { ok: number; n: number }>;

const blank = (): Tally => ({
  kosakata: { ok: 0, n: 0 },
  tata: { ok: 0, n: 0 },
  dengar: { ok: 0, n: 0 },
  bicara: { ok: 0, n: 0 },
  baca: { ok: 0, n: 0 },
  tulis: { ok: 0, n: 0 },
});

/** Perkiraan isi satu pelajaran jalur menurut jenisnya (jumlah jawaban per keterampilan). */
const LESSON_MIX: Record<LessonDef["icon"], Partial<Record<SkillId, number>>> = {
  book: { kosakata: 6, dengar: 2 },
  chat: { baca: 3, tulis: 2, dengar: 3 },
  talk: { dengar: 4, bicara: 4 },
  free: { bicara: 5 },
  puzzle: { tata: 6, kosakata: 2 },
  trophy: { kosakata: 3, tata: 2, dengar: 2, baca: 2, tulis: 1 },
  teach: { tata: 3 },
};

/** Ringkasan satu bahasa (tercatat + perkiraan dari progres lama). */
function tallyLang(p: ProgressState, lang: string, into: Tally) {
  const add = (k: SkillId, n: number, acc: number) => {
    into[k].n += n;
    into[k].ok += (n * acc) / 100;
  };
  const tracked = p.skills?.[lang] ?? {};
  let trackedN = 0;
  for (const s of SKILLS) {
    const [ok, n] = tracked[s.id] ?? [0, 0];
    into[s.id].ok += ok;
    into[s.id].n += n;
    trackedN += n;
  }
  // Pelajaran jalur yang selesai sebelum jawaban dicatat per keterampilan.
  if (!trackedN) {
    const path = p.path[lang] ?? {};
    const icon = new Map<string, LessonDef["icon"]>();
    for (const u of unitsFor(lang)) for (const d of lessonDefs(u.id)) icon.set(d.key, d.icon);
    for (const [key, node] of Object.entries(path)) {
      const mix = key.startsWith("huruf:") ? { baca: 5, tulis: 3 } : key.startsWith("kenal:") ? { tata: 3 } : LESSON_MIX[icon.get(key) ?? "book"];
      for (const [k, n] of Object.entries(mix)) add(k as SkillId, n ?? 0, node.best);
    }
  }
  // Sumber yang tidak lewat pelajaran: selalu dihitung.
  for (const c of Object.values(p.cards[lang] ?? {})) add("kosakata", 1, c.box >= 3 ? 100 : c.box === 2 ? 60 : 30);
  for (const node of Object.values(p.grammar?.[lang] ?? {})) add("tata", 6, node.best);
  for (const id of READING_IDS) {
    const s = p.reads[lang]?.[id];
    if (s !== undefined) add("baca", 6, s);
  }
  for (const id of WRITING_PART_IDS) {
    const s = p.exams[writingExamId(lang)]?.[id];
    if (s !== undefined) add("tulis", 6, s);
  }
  for (const id of WORK_PART_IDS) {
    const s = p.exams[workExamId(lang)]?.[id];
    if (s !== undefined) {
      add("tulis", 3, s);
      add("bicara", 3, s);
    }
  }
}

export interface SkillStat {
  id: SkillId;
  label: string;
  /** Jumlah jawaban (termasuk perkiraan). */
  n: number;
  /** Akurasi 0..100, null bila belum ada jawaban. */
  acc: number | null;
  /** Kemampuan 0..100: akurasi dikali seberapa banyak sudah dilatih. */
  score: number;
  /** Porsi dari semua latihan, 0..100. */
  share: number;
}

/** Jawaban yang dibutuhkan agar kemampuan mendekati akurasinya (~63% di angka ini). */
const RAMP = 60;

export function skillProfile(p: ProgressState, langs: string[]): { stats: SkillStat[]; total: number } {
  const t = blank();
  for (const l of langs) tallyLang(p, l, t);
  const total = SKILLS.reduce((a, s) => a + t[s.id].n, 0);
  const stats = SKILLS.map((s) => {
    const { ok, n } = t[s.id];
    const acc = n ? Math.min(100, (ok / n) * 100) : null;
    return {
      id: s.id,
      label: s.label,
      n: Math.round(n),
      acc: acc === null ? null : Math.round(acc),
      score: acc === null ? 0 : Math.round(acc * (1 - Math.exp(-n / RAMP))),
      share: total ? Math.round((n / total) * 100) : 0,
    };
  });
  return { stats, total: Math.round(total) };
}

/** Akurasi minimal agar keterampilan dianggap kuat di teks ringkasan. */
export const STRONG = PASS;
