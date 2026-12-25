import type { Glyph, GlyphSection } from "@/data/types";

/** Teks yang diucapkan untuk satu huruf. */
export const sayOf = (g: Glyph) => g.say ?? g.char;

/** Huruf berbeda di satu bagian, tanpa sel kosong. */
export function uniq(items: (Glyph | null)[]): Glyph[] {
  const seen = new Set<string>();
  return items.filter((g): g is Glyph => !!g && !seen.has(g.char) && (seen.add(g.char), true));
}

/**
 * Bagian yang bisa ditebak: sedikitnya empat huruf yang benar-benar berbeda
 * (tabel "satu huruf, empat bentuk" hanya satu huruf dengan garis sambung).
 */
export const canQuiz = (s: GlyphSection) => new Set(uniq(s.items).map((g) => g.char.replaceAll("ـ", ""))).size >= 4;

export type Ask = "lihat" | "cari" | "dengar";
export interface Question {
  n: number;
  ask: Ask;
  letter: Glyph;
  options: Glyph[];
}

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const ROUND = 10;
/** Huruf baru per putaran; sisanya huruf yang sudah pernah benar, supaya diulang. */
const FRESH = 6;

/**
 * Sepuluh soal dari satu bagian: huruf yang belum dikuasai menurut urutan tabel,
 * diselingi yang sudah dikuasai. Bagian kecil mengulang hurufnya.
 */
export function makeRound(pool: Glyph[], all: Glyph[], level: (c: string) => number, master: number, audible: (g: Glyph) => boolean): Question[] {
  const weak = pool.filter((g) => level(g.char) < master);
  const started = weak.filter((g) => level(g.char) > 0);
  const fresh = weak.filter((g) => level(g.char) === 0).slice(0, Math.max(FRESH, ROUND - started.length));
  // "Bukan yang lemah", bukan "nilainya cukup": data tersimpan yang rusak tetap masuk, jadi daftarnya tidak pernah kosong.
  const strong = shuffle(pool.filter((g) => !weak.includes(g)));
  const picked = [...started, ...fresh, ...strong].slice(0, ROUND);
  let list = shuffle(picked);
  while (list.length < ROUND) {
    // Putaran ulang tidak boleh diawali huruf yang baru saja ditanyakan.
    const more = shuffle(picked);
    if (more.length > 1 && more[0] === list[list.length - 1]) more.push(more.shift()!);
    list = [...list, ...more];
  }
  return list.slice(0, ROUND).map((letter, n) => {
    const kind = (["lihat", "cari", "dengar"] as const)[n % 3];
    return { n, ask: kind === "dengar" && !audible(letter) ? "lihat" : kind, letter, options: shuffle([letter, ...others(letter, pool, all)]) };
  });
}

/** Ditulis dan dilatinkan berbeda, tetapi terdengar sama: tidak boleh jadi pengecoh satu sama lain. */
const SAME_SOUND = ["おを", "オヲ", "ㅐㅔ", "ㅒㅖ", "ㅙㅚㅞ"];
const sameSound = (a: string, b: string) => SAME_SOUND.some((s) => s.includes(a) && s.includes(b));

/** Tiga pengecoh dengan huruf dan bunyi yang berbeda semua. */
function others(g: Glyph, pool: Glyph[], all: Glyph[]) {
  const chars = new Set([g.char]);
  const sounds = new Set([g.roman]);
  const out: Glyph[] = [];
  for (const o of [...shuffle(pool), ...shuffle(all)]) {
    if (out.length === 3) break;
    if (chars.has(o.char) || sounds.has(o.roman) || sameSound(g.char, o.char)) continue;
    chars.add(o.char);
    sounds.add(o.roman);
    out.push(o);
  }
  return out;
}
