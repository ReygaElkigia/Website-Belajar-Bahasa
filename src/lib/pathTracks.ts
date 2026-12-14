/**
 * Jalur huruf dan kanji: pelajaran interaktif singkat yang disisipkan di peta
 * Jalur dengan urutan yang sama seperti bab Buku pelajaran. Huruf membuka
 * tingkat pertama; kanji JLPT dibagi ke sela-sela unit di setiap tingkat.
 * Dipakai server (halaman Jalur dan Pelajaran) dan klien (peta dan runner).
 */

import type { Alphabet } from "@/data/types";
import type { KanjiRow } from "@/data/kanji/meta";
import type { Item } from "@/lib/lessons";

export interface TrackLesson {
  n: number;
  key: string;
  title: string;
  about: string;
  /** Kumpulan huruf (mis. Hiragana) untuk pilihan jawaban pengecoh. */
  part: string;
  /** Ulangan seluruh kumpulan, bukan huruf baru. */
  review?: boolean;
  items: Item[];
}

export interface Track {
  /** Dipakai sebagai ?u= di halaman pelajaran, mis. "huruf" atau "kanji-n5". */
  id: string;
  title: string;
  /** Soal dengar hanya untuk huruf; satu kanji punya banyak cara baca. */
  listen: boolean;
  lessons: TrackLesson[];
}

/** Ringkasan pelajaran untuk peta Jalur; face = huruf pertama untuk lingkaran pelajaran. */
export type TrackLessonLite = Omit<TrackLesson, "items"> & { face?: string };
export type TrackLite = Omit<Track, "lessons"> & { lessons: TrackLessonLite[] };

export const GLYPHS_PER_LESSON = 8;
export const KANJI_PER_LESSON = 10;

/** Bagi rata: 46 huruf per 8 menjadi 8, 8, 8, 8, 7, 7. */
export function chunk<T>(list: T[], size: number): T[][] {
  const parts = Math.max(1, Math.ceil(list.length / size));
  const out: T[][] = [];
  let at = 0;
  for (let i = 0; i < parts; i++) {
    const len = Math.floor(list.length / parts) + (i < list.length % parts ? 1 : 0);
    out.push(list.slice(at, at + len));
    at += len;
  }
  return out.filter((c) => c.length);
}

const preview = (items: Item[]) => items.slice(0, 6).map((i) => i.word).join(" ") + (items.length > 6 ? " …" : "");

export function alphabetTrack(alphabet: Alphabet): Track {
  const seen = new Set<string>();
  const lessons: TrackLesson[] = [];
  for (const s of alphabet.sections) {
    // Huruf yang sudah dikenalkan di kumpulan sebelumnya tidak diulang (mis. "huruf yang menipu" bahasa Rusia).
    const items: Item[] = s.items
      .filter((g): g is NonNullable<typeof g> => !!g && !seen.has(g.char))
      .map((g) => {
        seen.add(g.char);
        return { id: `huruf:${g.char}`, word: g.char, meaning: g.roman, note: g.note, say: g.say, kind: "word" as const, glyph: "huruf" as const };
      });
    if (!items.length) continue;
    const parts = chunk(items, GLYPHS_PER_LESSON);
    parts.forEach((part, i) => {
      const n = lessons.length + 1;
      lessons.push({ n, key: `huruf:${n}`, title: parts.length > 1 ? `${s.title} ${i + 1}` : s.title, about: `Kenali ${preview(part)}`, part: s.title, items: part });
    });
    if (parts.length > 1) {
      const n = lessons.length + 1;
      lessons.push({ n, key: `huruf:${n}`, title: `Ulangan ${s.title.toLowerCase()}`, about: `Semua ${items.length} huruf ${s.title.toLowerCase()} diacak.`, part: s.title, review: true, items });
    }
  }
  return { id: "huruf", title: alphabet.title, listen: true, lessons };
}

export function kanjiTrack(level: string, label: string, rows: KanjiRow[]): Track {
  const items: Item[] = rows.map(([k, meaning]) => ({ id: `kanji:${k}`, word: k, meaning, kind: "word" as const, glyph: "kanji" as const }));
  const parts = chunk(items, KANJI_PER_LESSON);
  return {
    id: `kanji-${level}`,
    title: `Kanji ${label}`,
    listen: false,
    lessons: parts.map((part, i) => ({ n: i + 1, key: `kanji-${level}:${i + 1}`, title: `Kanji ${label} ${i + 1}`, about: `Kenali arti ${preview(part)}`, part: label, items: part })),
  };
}

/** Bagian pendek tulisan untuk lingkaran pelajaran: "c + a, o, u" menjadi "c". */
const faceOf = (word = "") => word.split(/[\s/+,]+/)[0] || word;

export const liteTrack = (t: Track): TrackLite => ({ ...t, lessons: t.lessons.map(({ items, ...rest }) => ({ ...rest, face: faceOf(items[0]?.word) })) });
