/**
 * Daftar kosakata per tingkat. Satu berkas per tingkat, satu baris per kata:
 *
 *   inggris:   word | jenis | arti            jenis: n, v, adj, adv, prep, konj, pron, num, frasa
 *   jepang:    kata | kana | romaji | arti    kana kosong bila kata sudah kana murni
 *   mandarin:  汉字 | pinyin | arti
 *
 * Arti ditulis dalam bahasa Indonesia; beberapa arti dipisah "; ".
 * Baris kosong dan baris berawalan # diabaikan. Dipakai saat build saja.
 */
import { WORDLIST_LEVELS, type ListWord } from "./meta";
import inggris_a1 from "./inggris/a1";
import inggris_a2 from "./inggris/a2";
import inggris_b1 from "./inggris/b1";
import inggris_b2 from "./inggris/b2";
import inggris_c1 from "./inggris/c1";
import jepang_n1 from "./jepang/n1";
import jepang_n2 from "./jepang/n2";
import jepang_n3 from "./jepang/n3";
import jepang_n4 from "./jepang/n4";
import jepang_n5 from "./jepang/n5";
import mandarin_hsk1 from "./mandarin/hsk1";
import mandarin_hsk2 from "./mandarin/hsk2";
import mandarin_hsk3 from "./mandarin/hsk3";
import mandarin_hsk4 from "./mandarin/hsk4";
import mandarin_hsk5 from "./mandarin/hsk5";
import mandarin_hsk6 from "./mandarin/hsk6";

const RAW: Record<string, Record<string, string>> = {
  inggris: { a1: inggris_a1, a2: inggris_a2, b1: inggris_b1, b2: inggris_b2, c1: inggris_c1, },
  jepang: { n1: jepang_n1, n2: jepang_n2, n3: jepang_n3, n4: jepang_n4, n5: jepang_n5, },
  mandarin: { hsk1: mandarin_hsk1, hsk2: mandarin_hsk2, hsk3: mandarin_hsk3, hsk4: mandarin_hsk4, hsk5: mandarin_hsk5, hsk6: mandarin_hsk6, },
};

function parse(slug: string, src: string): ListWord[] {
  return src
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const c = l.split("|").map((s) => s.trim());
      if (slug === "jepang") return { w: c[0], k: c[1] || undefined, r: c[2], m: c[3] };
      if (slug === "inggris") return { w: c[0], p: c[1], m: c[2] };
      return { w: c[0], r: c[1], m: c[2] };
    });
}

const cache = new Map<string, ListWord[]>();

/** Kata satu tingkat, urut seperti di berkas. */
export function wordsFor(slug: string, level: string): ListWord[] {
  const key = `${slug}/${level}`;
  let hit = cache.get(key);
  if (!hit) {
    hit = parse(slug, RAW[slug]?.[level] ?? "");
    cache.set(key, hit);
  }
  return hit;
}

/** Jumlah kata per tingkat satu bahasa. */
export const wordCounts = (slug: string) => (WORDLIST_LEVELS[slug] ?? []).map((lv) => ({ ...lv, count: wordsFor(slug, lv.id).length }));

export { WORDLIST_LEVELS, hasWordlist, POS_LABEL, type ListWord, type WordLevel } from "./meta";
