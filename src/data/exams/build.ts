import type { GapQuestion, McQuestion, Question } from "./types";

/** Pembantu menulis soal: opsi pertama selalu jawaban benar, lalu letaknya diputar. */

/** Taruh jawaban benar (opsi pertama) di posisi `at` agar letak jawaban bervariasi. */
export function place(opts: string[], at: number) {
  const [right, ...rest] = opts;
  const i = at % opts.length;
  return { options: [...rest.slice(0, i), right, ...rest.slice(i)], answer: i };
}

/**
 * Pengacak kecil (mulberry32) dengan benih tetap, supaya setiap build
 * menghasilkan letak jawaban yang sama.
 */
let seed = 0x74757475;
function rand() {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/**
 * Letak jawaban berikutnya untuk soal dengan n opsi. Setiap posisi dipakai
 * tepat sekali per putaran n soal dengan urutan acak, sehingga sebaran A/B/C/D
 * rata tanpa pola yang bisa ditebak.
 */
const slots = new Map<number, number[]>();
function nextSlot(n: number) {
  let q = slots.get(n);
  if (!q?.length) {
    q = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [q[i], q[j]] = [q[j], q[i]];
    }
    slots.set(n, q);
  }
  return q.pop()!;
}

/** Pilihan ganda; opsi pertama adalah jawaban benar. */
export function mc(q: Omit<McQuestion, "type" | "options" | "answer"> & { opts: string[] }): Question {
  const { opts, ...rest } = q;
  return { type: "mc", ...rest, ...place(opts, nextSlot(opts.length)) };
}

export function gap(q: Omit<GapQuestion, "type" | "gaps"> & { gaps: string[][] }): Question {
  const { gaps, ...rest } = q;
  return { type: "gap", ...rest, gaps: gaps.map((g) => place(g, nextSlot(g.length))) };
}

