"use client";

/**
 * Huruf yang sudah dikuasai, per bahasa. Nilai 0..MASTER: naik satu tiap jawaban
 * benar di Tebak huruf, turun satu tiap jawaban salah. Disimpan di perangkat.
 */
import { useSyncExternalStore } from "react";

/** Jawaban benar yang dibutuhkan sampai sebuah huruf dianggap dikuasai. */
export const MASTER = 2;

type Store = Record<string, Record<string, number>>;

const KEY = "tutur:huruf:v1";
const EVENT = "tutur:huruf";
const EMPTY: Store = {};
let cache: { raw: string | null; data: Store } | null = null;

function read(): Store {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    /* penyimpanan diblokir */
  }
  if (cache && cache.raw === raw) return cache.data;
  let data: Store = {};
  try {
    data = raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    data = {};
  }
  cache = { raw, data };
  return data;
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

const NONE: Record<string, number> = {};
export function useLetterScores(slug: string) {
  return useSyncExternalStore(subscribe, read, () => EMPTY)[slug] ?? NONE;
}

/** Catat satu jawaban. Mengembalikan true bila huruf itu baru saja dikuasai. */
export function noteLetter(slug: string, char: string, ok: boolean) {
  const data = read();
  const was = data[slug]?.[char] ?? 0;
  const now = Math.max(0, Math.min(MASTER, was + (ok ? 1 : -1)));
  if (now !== was) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...data, [slug]: { ...data[slug], [char]: now } }));
    } catch {
      /* tidak tersimpan */
    }
    window.dispatchEvent(new Event(EVENT));
  }
  return was < MASTER && now >= MASTER;
}
