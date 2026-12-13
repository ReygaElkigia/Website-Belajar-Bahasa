"use client";

import { useSyncExternalStore } from "react";
import { concepts, unitsFor } from "@/data/curriculum";
import type { Lexicon } from "./lexicon";

/**
 * Mini game per bahasa: kumpulan kata dari kosakata unit, pemecah huruf yang
 * aman untuk semua aksara, dan skor tertinggi yang disimpan di perangkat.
 */

export type MiniGameId = "hujan" | "susun" | "memori" | "cocok" | "dengar";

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

/** XP mini game: 2 per jawaban benar, paling banyak 30 per permainan. */
export const gameXp = (correct: number) => Math.min(30, correct * 2);
