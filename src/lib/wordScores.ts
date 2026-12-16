"use client";

import { useSyncExternalStore } from "react";

/**
 * Skor hafalan daftar kosakata per tingkat, disimpan di perangkat.
 * Kunci `<bahasa>:<kata>`, skor 0–3; dianggap hafal mulai 2, sama seperti kanji.
 */
const KEY = "tutur:kosakata:v1";
type Store = Record<string, number>;
export const KNOWN_AT = 2;

let cache: Store | null = null;
const listeners = new Set<() => void>();

function read(): Store {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    cache = {};
  }
  return cache;
}

function write(next: Store) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* penyimpanan penuh atau diblokir: tetap jalan di memori */
  }
  listeners.forEach((l) => l());
}

const EMPTY: Store = {};

export function useWordScores(): Store {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) {
          cache = null;
          cb();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    read,
    () => EMPTY,
  );
}

export const wordKey = (slug: string, w: string) => `${slug}:${w}`;

export function setWordKnown(key: string, known: boolean) {
  const s = { ...read() };
  if (known) s[key] = 3;
  else delete s[key];
  write(s);
}

/** Jawaban kuis: benar menaikkan skor, salah mengembalikannya ke 0. */
export function recordWord(key: string, correct: boolean) {
  const s = { ...read() };
  s[key] = correct ? Math.min(3, (s[key] ?? 0) + 1) : 0;
  if (!s[key]) delete s[key];
  write(s);
}

export const isWordKnown = (scores: Store, key: string) => (scores[key] ?? 0) >= KNOWN_AT;
