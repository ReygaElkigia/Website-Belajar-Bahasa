/**
 * Daftar kosakata per tingkat. Satu berkas per tingkat, satu baris per kata:
 *
 *   inggris, jerman, prancis, spanyol, italia:   kata | jenis | arti
 *              jenis: n, v, adj, adv, prep, konj, pron, num, frasa; kata benda memakai artikel bila bahasanya punya
 *   jepang:    kata | kana | romaji | arti    kana kosong bila kata sudah kana murni
 *   mandarin, korea, rusia, arab, thai, hindi:  kata | romanisasi | arti
 *
 * Arti ditulis dalam bahasa Indonesia; beberapa arti dipisah "; ".
 * Kolom catatan boleh ditambahkan di akhir baris (opsional), mis.
 * "jarang dipakai sehari-hari; lebih sering: …".
 * Baris berawalan # adalah judul tema untuk kata-kata di bawahnya; baris
 * kosong diabaikan. Dipakai saat build saja.
 */
import { LATIN_WORDLISTS, WORDLIST_LEVELS, type ListWord, type WordTheme } from "./meta";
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
import jerman_a1 from "./jerman/a1";
import jerman_a2 from "./jerman/a2";
import jerman_b1 from "./jerman/b1";
import jerman_b2 from "./jerman/b2";
import jerman_c1 from "./jerman/c1";
import prancis_a1 from "./prancis/a1";
import prancis_a2 from "./prancis/a2";
import prancis_b1 from "./prancis/b1";
import prancis_b2 from "./prancis/b2";
import prancis_c1 from "./prancis/c1";
import spanyol_a1 from "./spanyol/a1";
import spanyol_a2 from "./spanyol/a2";
import spanyol_b1 from "./spanyol/b1";
import spanyol_b2 from "./spanyol/b2";
import spanyol_c1 from "./spanyol/c1";
import italia_a1 from "./italia/a1";
import italia_a2 from "./italia/a2";
import italia_b1 from "./italia/b1";
import italia_b2 from "./italia/b2";
import italia_c1 from "./italia/c1";
import rusia_a1 from "./rusia/a1";
import rusia_a2 from "./rusia/a2";
import rusia_b1 from "./rusia/b1";
import rusia_b2 from "./rusia/b2";
import rusia_c1 from "./rusia/c1";
import arab_a1 from "./arab/a1";
import arab_a2 from "./arab/a2";
import arab_b1 from "./arab/b1";
import arab_b2 from "./arab/b2";
import arab_c1 from "./arab/c1";
import thai_a1 from "./thai/a1";
import thai_a2 from "./thai/a2";
import thai_b1 from "./thai/b1";
import thai_b2 from "./thai/b2";
import thai_c1 from "./thai/c1";
import hindi_a1 from "./hindi/a1";
import hindi_a2 from "./hindi/a2";
import hindi_b1 from "./hindi/b1";
import hindi_b2 from "./hindi/b2";
import hindi_c1 from "./hindi/c1";
import korea_topik1 from "./korea/topik1";
import korea_topik2 from "./korea/topik2";
import korea_topik3 from "./korea/topik3";
import korea_topik4 from "./korea/topik4";
import korea_topik5 from "./korea/topik5";
import korea_topik6 from "./korea/topik6";

const RAW: Record<string, Record<string, string>> = {
  inggris: { a1: inggris_a1, a2: inggris_a2, b1: inggris_b1, b2: inggris_b2, c1: inggris_c1, },
  jepang: { n1: jepang_n1, n2: jepang_n2, n3: jepang_n3, n4: jepang_n4, n5: jepang_n5, },
  mandarin: { hsk1: mandarin_hsk1, hsk2: mandarin_hsk2, hsk3: mandarin_hsk3, hsk4: mandarin_hsk4, hsk5: mandarin_hsk5, hsk6: mandarin_hsk6, },
  jerman: { a1: jerman_a1, a2: jerman_a2, b1: jerman_b1, b2: jerman_b2, c1: jerman_c1 },
  prancis: { a1: prancis_a1, a2: prancis_a2, b1: prancis_b1, b2: prancis_b2, c1: prancis_c1 },
  spanyol: { a1: spanyol_a1, a2: spanyol_a2, b1: spanyol_b1, b2: spanyol_b2, c1: spanyol_c1 },
  italia: { a1: italia_a1, a2: italia_a2, b1: italia_b1, b2: italia_b2, c1: italia_c1 },
  rusia: { a1: rusia_a1, a2: rusia_a2, b1: rusia_b1, b2: rusia_b2, c1: rusia_c1 },
  arab: { a1: arab_a1, a2: arab_a2, b1: arab_b1, b2: arab_b2, c1: arab_c1 },
  thai: { a1: thai_a1, a2: thai_a2, b1: thai_b1, b2: thai_b2, c1: thai_c1 },
  hindi: { a1: hindi_a1, a2: hindi_a2, b1: hindi_b1, b2: hindi_b2, c1: hindi_c1 },
  korea: { topik1: korea_topik1, topik2: korea_topik2, topik3: korea_topik3, topik4: korea_topik4, topik5: korea_topik5, topik6: korea_topik6 },
};

function parse(slug: string, src: string): ListWord[] {
  return src
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const c = l.split("|").map((s) => s.trim());
      if (slug === "jepang") return { w: c[0], k: c[1] || undefined, r: c[2], m: c[3], n: c[4] || undefined };
      if (LATIN_WORDLISTS.has(slug)) return { w: c[0], p: c[1], m: c[2], n: c[3] || undefined };
      return { w: c[0], r: c[1], m: c[2], n: c[3] || undefined };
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

/** Tema yang lebih panjang dari ini dibagi rata, supaya satu tema selesai sekali duduk. */
const THEME_MAX = 30;
const THEME_PART = 24;

const themeId = (title: string, part: number) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") + (part ? `-${part}` : "");

/** Tema satu tingkat, dari baris judul (#) di berkasnya. */
export function themesFor(slug: string, level: string): WordTheme[] {
  const raw: { title: string; n: number }[] = [];
  for (const line of (RAW[slug]?.[level] ?? "").split("\n").map((l) => l.trim())) {
    if (line.startsWith("#")) raw.push({ title: line.replace(/^#+\s*/, ""), n: 0 });
    else if (line) raw[raw.length - 1].n++;
  }
  const out: WordTheme[] = [];
  let from = 0;
  for (const { title, n } of raw) {
    const parts = n > THEME_MAX ? Math.ceil(n / THEME_PART) : 1;
    for (let i = 0; i < parts; i++) {
      const size = Math.floor(n / parts) + (i < n % parts ? 1 : 0);
      out.push({ id: themeId(title, parts > 1 ? i + 1 : 0), title: parts > 1 ? `${title} ${i + 1}` : title, from, n: size });
      from += size;
    }
  }
  return out;
}

/** Jumlah kata per tingkat satu bahasa. */
export const wordCounts = (slug: string) => (WORDLIST_LEVELS[slug] ?? []).map((lv) => ({ ...lv, count: wordsFor(slug, lv.id).length }));

export { WORDLIST_LEVELS, LATIN_WORDLISTS, hasWordlist, POS_LABEL, type ListWord, type WordLevel, type WordTheme } from "./meta";
