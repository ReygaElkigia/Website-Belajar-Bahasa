import { POS_LABEL, type ListWord } from "@/data/wordlists/meta";
import type { WordCard } from "@/lib/wordScores";

/** Bahasa dan tingkat dari daftar kata yang sedang dibuka. */
export interface WordCtx {
  slug: string;
  /** Nama bahasa, mis. "Jepang". */
  name: string;
  /** Kode bahasa untuk suara dan atribut lang, mis. "ja-JP". */
  tts: string;
  dir: "ltr" | "rtl";
  /** Id tingkat, mis. "a1" atau "hsk2". */
  level: string;
  label: string;
}

/** Cara membaca: kana dan romaji (Jepang), pinyin (Mandarin), romanisasi lain. Kosong untuk aksara Latin. */
export const soundOf = (w: ListWord) => [w.k, w.r].filter(Boolean).join(" · ");

/** Keterangan di bawah kata: cara membaca, atau jenis kata untuk aksara Latin. */
export const readingOf = (w: ListWord) => (w.p ? (POS_LABEL[w.p] ?? w.p) : soundOf(w));

/** Teks yang dibacakan: kana untuk kata berkanji supaya suara perangkat tidak salah baca. */
export const spoken = (w: ListWord) => w.k ?? w.w;

export const meanings = (w: ListWord) => w.m.split(";").map((s) => s.trim());

export const toCard = (ctx: WordCtx, w: ListWord): WordCard => ({
  w: w.w,
  r: readingOf(w) || undefined,
  s: w.k && w.k !== w.w ? w.k : undefined,
  m: w.m,
  n: w.n,
  lv: ctx.level,
  label: ctx.label,
});

export function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
