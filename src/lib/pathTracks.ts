/**
 * Jalur huruf dan kanji: pelajaran interaktif singkat yang disisipkan di peta
 * Jalur dengan urutan yang sama seperti bab Buku pelajaran. Huruf membuka
 * tingkat pertama; kanji JLPT dibagi ke sela-sela unit di setiap tingkat.
 * Dipakai server (halaman Jalur dan Pelajaran) dan klien (peta dan runner).
 */

import type { Alphabet } from "@/data/types";
import type { TeachSlide } from "@/data/languageIntro";
import { CHUNK, type KanjiRow } from "@/data/kanji/meta";
import type { Item, WriteInfo } from "@/lib/lessons";

export interface TrackLesson {
  n: number;
  key: string;
  title: string;
  about: string;
  /** Kumpulan huruf (mis. Hiragana) untuk pilihan jawaban pengecoh. */
  part: string;
  /** Ulangan seluruh kumpulan, bukan huruf baru. */
  review?: boolean;
  /** Latihan menulis huruf pelajaran sebelumnya (jiplak lalu tulis dari ingatan). */
  write?: boolean;
  /** Penjelasan Ikana sebelum pelajaran pertama satu kumpulan huruf (asal-usul, cara membaca). */
  teach?: TeachSlide[];
  items: Item[];
}

export interface Track {
  /** Dipakai sebagai ?u= di halaman pelajaran, mis. "huruf" atau "kanji-n5". */
  id: string;
  title: string;
  /** Soal dengar hanya untuk huruf; satu kanji punya banyak cara baca. */
  listen: boolean;
  /** Bahan latihan menulis; kosong bila aksara ini tidak dilatih menulis. */
  write?: WriteInfo;
  lessons: TrackLesson[];
}

/** Ringkasan pelajaran untuk peta Jalur; face = huruf pertama untuk lingkaran pelajaran. */
export type TrackLessonLite = Omit<TrackLesson, "items" | "teach"> & { face?: string };
export type TrackLite = Omit<Track, "lessons" | "write"> & { lessons: TrackLessonLite[] };

/** Satu paket huruf paling banyak 6 huruf, mis. satu baris tabel あいうえお. */
export const GLYPHS_PER_PACK = 6;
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

/** Huruf yang dilatih menulis: aksara non-Latin, satu huruf atau suku kata pendek. */
const writable = (it: Item) => !/[A-Za-z\sـ]/.test(it.word) && [...it.word].length <= 3;

/**
 * Paket huruf mengikuti baris tabel di bab Huruf (あいうえお, かきくけこ, …).
 * Baris yang terlalu pendek digabung dengan baris berikutnya (わを + ん),
 * baris yang terlalu panjang dibagi dua (ㄱㄴㄷㄹ + ㅁㅂㅅ).
 */
function packs<T>(rows: T[][]): T[][] {
  const out: T[][] = [];
  let carry: T[] = [];
  for (const row of rows) {
    const r = [...carry, ...row];
    carry = [];
    if (r.length < 3 && row !== rows[rows.length - 1]) carry = r;
    else if (r.length > GLYPHS_PER_PACK) out.push(...chunk(r, 5));
    else out.push(r);
  }
  if (carry.length) {
    if (out.length && out[out.length - 1].length + carry.length <= GLYPHS_PER_PACK) out[out.length - 1].push(...carry);
    else out.push(carry);
  }
  return out;
}

export function alphabetTrack(alphabet: Alphabet, write?: WriteInfo, teach?: Record<string, TeachSlide[]> | null): Track {
  const seen = new Set<string>();
  const lessons: TrackLesson[] = [];
  const add = (l: Omit<TrackLesson, "n" | "key">) => {
    const n = lessons.length + 1;
    lessons.push({ n, key: `huruf:${n}`, ...l });
  };
  for (const s of alphabet.sections) {
    // Baris tabel; huruf yang sudah dikenalkan di kumpulan sebelumnya tidak diulang (mis. "huruf yang menipu" bahasa Rusia).
    const cols = s.cols || GLYPHS_PER_PACK;
    const rows: Item[][] = [];
    for (let i = 0; i < s.items.length; i += cols)
      rows.push(
        s.items
          .slice(i, i + cols)
          .filter((g): g is NonNullable<typeof g> => !!g && !seen.has(g.char))
          .map((g) => {
            seen.add(g.char);
            return { id: `huruf:${g.char}`, word: g.char, meaning: g.roman, note: g.note, say: g.say, kind: "word" as const, glyph: "huruf" as const };
          }),
      );
    const parts = packs(rows.filter((r) => r.length));
    if (!parts.length) continue;
    parts.forEach((part, k) => {
      const face = part.map((i) => i.word).join(part.some((i) => [...i.word].length > 1) ? " " : "");
      const intro = k === 0 ? teach?.[s.title] : undefined;
      const sounds = `bunyi ${part.map((i) => i.meaning.split(" / ")[0]).join(", ")}`;
      if (intro?.length) add({ title: face, about: `Ikana menjelaskan ${s.title.toLowerCase()}, lalu kenali ${sounds}`, part: s.title, items: part, teach: intro });
      else add({ title: face, about: `Kenali ${sounds}`, part: s.title, items: part });
      if (write && part.every(writable))
        add({ title: `Menulis ${face}`, about: "Jiplak urutan goresannya, lalu tulis dari ingatan.", part: s.title, write: true, items: part });
    });
    const all = parts.flat();
    if (parts.length > 1)
      add({ title: `Ulangan ${s.title.toLowerCase()}`, about: `Semua ${all.length} huruf ${s.title.toLowerCase()} diacak.`, part: s.title, review: true, items: all });
  }
  return { id: "huruf", title: alphabet.title, listen: true, write, lessons };
}

export function kanjiTrack(level: string, label: string, rows: KanjiRow[]): Track {
  const items: Item[] = rows.map(([k, meaning]) => ({ id: `kanji:${k}`, word: k, meaning, kind: "word" as const, glyph: "kanji" as const }));
  // Urutan goresan dari berkas kanji yang sama dengan halaman Kanji: 60 kanji per berkas.
  const files = Object.fromEntries(rows.map(([k], i) => [k, `kanji/${level.toUpperCase()}-${Math.floor(i / CHUNK)}`]));
  const lessons: TrackLesson[] = [];
  chunk(items, KANJI_PER_LESSON).forEach((part, i) => {
    const add = (l: Omit<TrackLesson, "n" | "key">) => {
      const n = lessons.length + 1;
      lessons.push({ n, key: `kanji-${level}:${n}`, ...l });
    };
    add({ title: `Kanji ${label} ${i + 1}`, about: `Kenali arti ${preview(part)}`, part: label, items: part });
    add({ title: `Menulis kanji ${label} ${i + 1}`, about: `Jiplak urutan goresan ${preview(part)}`, part: label, write: true, items: part });
  });
  return { id: `kanji-${level}`, title: `Kanji ${label}`, listen: false, write: { guides: "cjk", files }, lessons };
}

/** Bagian pendek tulisan untuk lingkaran pelajaran: "c + a, o, u" menjadi "c". */
const faceOf = (word = "") => word.split(/[\s/+,]+/)[0] || word;

export const liteTrack = ({ write: _write, ...t }: Track): TrackLite => ({ ...t, lessons: t.lessons.map(({ items, teach: _teach, ...rest }) => ({ ...rest, face: faceOf(items[0]?.word) })) });
