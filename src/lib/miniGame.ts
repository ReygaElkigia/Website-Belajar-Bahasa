"use client";

import { useSyncExternalStore } from "react";
import { concepts, unitsFor } from "@/data/curriculum";
import type { Lexicon } from "./lexicon";

/**
 * Mini game per bahasa: kumpulan kata dari kosakata unit, pemecah huruf yang
 * aman untuk semua aksara, dan skor tertinggi yang disimpan di perangkat.
 */

export type MiniGameId = "hujan" | "kolam" | "cocok" | "memori" | "susun" | "dengar";
export const GAME_IDS: MiniGameId[] = ["hujan", "kolam", "cocok", "memori", "susun", "dengar"];

export interface Word {
  id: string;
  /** Tulisan bahasa sasaran. */
  word: string;
  roman?: string;
  /** Arti dalam bahasa Indonesia. */
  meaning: string;
  level: string;
}

/** Kata satu bahasa per level CEFR, urut seperti di jalur belajar. */
export function wordsByLevel(slug: string, lex: Lexicon): Record<string, Word[]> {
  const unitLevel = Object.fromEntries(unitsFor(slug).map((u) => [u.id, u.level as string]));
  const out: Record<string, Word[]> = {};
  const seen = new Set<string>();
  for (const c of concepts) {
    const t = lex.vocab[c.id];
    const level = unitLevel[c.unit];
    if (!t || !level || !t.word) continue;
    // Dua konsep bisa punya tulisan sama (mis. sinonim); cukup sekali agar soal tidak ganda.
    const key = `${level}:${t.word}`;
    if (seen.has(key)) continue;
    seen.add(key);
    (out[level] ??= []).push({ id: c.id, word: t.word, roman: t.roman, meaning: c.word, level });
  }
  return out;
}

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Ambil n kata acak dengan arti dan tulisan berbeda. */
export function pickDistinct(pool: Word[], n: number, avoid: Word[] = []): Word[] {
  const words = new Set(avoid.map((w) => w.word));
  const meanings = new Set(avoid.map((w) => w.meaning));
  const out: Word[] = [];
  for (const w of shuffle(pool)) {
    if (out.length >= n) break;
    if (words.has(w.word) || meanings.has(w.meaning)) continue;
    words.add(w.word);
    meanings.add(w.meaning);
    out.push(w);
  }
  return out;
}

/**
 * Pengambil kata untuk satu permainan: kata sulit (`focus`) keluar lebih dulu,
 * sisanya acak dari `pool`, dan kata yang baru muncul tidak langsung terulang.
 */
export function asker(pool: Word[], focus: Word[] = []) {
  let queue = shuffle(focus);
  let used: Word[] = [];
  return (n: number, avoid: Word[] = []): Word[] => {
    const first = pickDistinct(queue, n, avoid);
    queue = queue.filter((w) => !first.includes(w));
    const rest = n - first.length;
    let more = rest ? pickDistinct(pool, rest, [...avoid, ...first, ...used]) : [];
    if (more.length < rest) {
      used = [];
      more = pickDistinct(pool, rest, [...avoid, ...first]);
    }
    const out = [...first, ...more];
    used = [...used, ...out].slice(-Math.floor(pool.length / 2));
    return out;
  };
}

let segmenter: Intl.Segmenter | null | undefined;

/** Pecah tulisan menjadi huruf yang terlihat (gugus grafem), mis. "กิน" → ["กิ", "น"]. */
export function graphemes(text: string): string[] {
  if (segmenter === undefined) {
    segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
  }
  return segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : Array.from(text);
}

/** Kata yang bisa disusun dari kepingan: satu kata, tanpa tanda baca, 2–12 huruf. */
export function spellable(w: Word) {
  if (/[\s()/,.;:!?、。・~～！？「」'"-]/u.test(w.word)) return false;
  const n = graphemes(w.word).length;
  return n >= 2 && n <= 12;
}

/** Kata yang cukup pendek untuk jatuh di Hujan Kata. */
export const rainable = (w: Word) => w.word.length <= 16 && !/[()/]/.test(w.word);

// ---------- Skor tertinggi ----------

const KEY = "tutur:minigame:v1";
type Bests = Record<string, Partial<Record<MiniGameId, number>>>;
const EMPTY: Bests = {};
let cache: Bests | null = null;
const listeners = new Set<() => void>();

function read(): Bests {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Bests;
  } catch {
    cache = {};
  }
  return cache;
}

/** Simpan skor; true bila ini rekor baru. */
export function saveBest(slug: string, game: MiniGameId, score: number): boolean {
  const all = read();
  const prev = all[slug]?.[game] ?? 0;
  if (score <= prev) return false;
  cache = { ...all, [slug]: { ...all[slug], [game]: score } };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* penyimpanan penuh atau diblokir: rekor hanya berlaku di sesi ini */
  }
  listeners.forEach((l) => l());
  return true;
}

export function useBests(slug: string) {
  const all = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
  return all[slug] ?? {};
}

// ---------- Bintang dan tantangan harian ----------

/** Skor untuk satu, dua, dan tiga bintang. */
export const STAR_AT: Record<MiniGameId, [number, number, number]> = {
  hujan: [60, 150, 320],
  kolam: [80, 180, 320],
  cocok: [100, 260, 460],
  memori: [50, 80, 105],
  susun: [40, 60, 80],
  dengar: [70, 130, 180],
};
export const starsOf = (game: MiniGameId, score: number) => STAR_AT[game].filter((at) => score >= at).length;

/** Game tantangan hari itu: sama seharian untuk satu bahasa, dan tidak sama dengan kemarin. */
export function dailyGame(slug: string, day: string): MiniGameId {
  const dayNo = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);
  const shift = Array.from(slug).reduce((n, c) => n + c.charCodeAt(0), 0);
  return GAME_IDS[(dayNo + shift) % GAME_IDS.length];
}

/** XP tambahan saat tantangan harian (dua bintang) tercapai. */
export const DAILY_XP = 10;
const DAILY_KEY = "tutur:game-harian:v1";

/** Hari terakhir tantangan bahasa ini tercapai, YYYY-MM-DD. */
export function dailyDoneOn(slug: string): string | undefined {
  try {
    return (JSON.parse(localStorage.getItem(DAILY_KEY) ?? "{}") as Record<string, string>)?.[slug];
  } catch {
    return undefined;
  }
}

export function markDaily(slug: string, day: string) {
  try {
    const all = JSON.parse(localStorage.getItem(DAILY_KEY) ?? "{}") as Record<string, string>;
    localStorage.setItem(DAILY_KEY, JSON.stringify({ ...all, [slug]: day }));
  } catch {
    /* penyimpanan diblokir: tantangan bisa diulang */
  }
}

/** XP mini game: 2 per jawaban benar, paling banyak 30 per permainan. */
export const gameXp = (correct: number) => Math.min(30, correct * 2);
