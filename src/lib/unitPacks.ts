import { unitVocab } from "@/data";
import { dialogFor, freeFor, unitPhrasesAll } from "@/data/speaking";
import { unitsFor } from "@/data/curriculum";
import { pictureFor } from "@/data/conceptPictures";
import { grammarByUnit } from "@/data/stagePlan";
import { stagesFor } from "@/data/levelPaths";
import { unitTeach } from "@/data/unitTeach";
import type { Language } from "@/data/types";
import type { UnitPack } from "./lessons";

/**
 * Paket pelajaran semua unit satu bahasa (dipakai saat build).
 *
 * Halaman pelajaran hanya mengirim bagian ringan (`unitBase`): kosakata dan
 * frasa semua unit, karena dipakai untuk pilihan pengecoh dan mode latihan.
 * Bagian berat (`UnitDetail`: dialog, bicara bebas, soal tata bahasa, slide
 * Pengantar, ulasan) hanya dibutuhkan untuk unit yang sedang dibuka, jadi
 * dimuat terpisah dari /data/pelajaran/<bahasa>/<unit>.json.
 */
export type UnitDetail = Pick<UnitPack, "dialog" | "free" | "drills" | "teach" | "review">;

const cache = new Map<string, UnitPack[]>();

export function unitPacks(l: Language): UnitPack[] {
  const hit = cache.get(l.slug);
  if (hit) return hit;
  const units = unitsFor(l.slug);
  // Soal isian tata bahasa per unit, sama dengan kartu tata bahasa di Jalur (dibagi per tingkat), dipakai di dalam pelajaran.
  const topics = new Map(stagesFor(l.slug).flatMap((s) => [...grammarByUnit(l.slug, units, s.cefr)]));
  // Unit tanpa aturan baru mengulas aturan terakhir dari unit sebelumnya, seperti guru les mengulang materi.
  const reviewOf = (i: number) => {
    for (let k = i - 1; k >= 0; k--) {
      const ts = (topics.get(units[k].id) ?? []).filter((t) => t.drills.length);
      if (ts.length) return ts[ts.length - 1];
    }
    return undefined;
  };
  const packs: UnitPack[] = units.map((u, ui) => {
    const own = topics.get(u.id) ?? [];
    const review = own.length ? undefined : reviewOf(ui);
    return {
      id: u.id,
      title: u.title,
      level: u.level,
      words: unitVocab(l, u.id).map((v) => ({ id: v.id, word: v.term.word, roman: v.term.roman, baca: v.term.baca, meaning: v.meaning, note: v.term.note, kind: "word" as const, pic: pictureFor(v.id), pos: v.pos })),
      phrases: unitPhrasesAll(l, u.id).map((p) => ({ id: p.id, word: p.term.word, roman: p.term.roman, baca: p.term.baca, meaning: p.meaning, note: p.term.note, kind: "phrase" as const })),
      dialog: dialogFor(l, u.id),
      free: freeFor(l, u.id),
      drills: own.flatMap((t) => t.drills.map((drill, i) => ({ id: `${t.id}:${i}`, drill }))),
      teach: unitTeach(l, u, ui, own, review),
      review: review?.drills.map((drill, i) => ({ id: `${review.id}:${i}`, drill })),
    };
  });
  cache.set(l.slug, packs);
  return packs;
}

/** Bagian ringan satu unit yang dikirim bersama halaman pelajaran. */
export function unitBase({ id, title, level, words, phrases }: UnitPack): UnitPack {
  return { id, title, level, words, phrases };
}

/** Bagian berat satu unit, untuk berkas JSON per unit. */
export function unitDetail({ dialog, free, drills, teach, review }: UnitPack): UnitDetail {
  return { dialog, free, drills, teach, review };
}
