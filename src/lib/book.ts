"use client";

import { useSyncExternalStore } from "react";

/** Buku pelajaran: bab terakhir, bab yang selesai, dan nilai uji bab, disimpan di perangkat. */
const KEY = "tutur:buku:v1";

export interface BookSave {
  /** Bab yang terakhir dibuka. */
  last?: string;
  /** Bagian terakhir di bab itu, mis. "percakapan". */
  at?: string;
  /** Bab tanpa uji (pengantar, aksara, kanji, ujian) yang sudah dibaca sampai habis. */
  read?: string[];
  /** Nilai terbaik uji tiap bab, 0–100. */
  score?: Record<string, number>;
  /** Waktu terakhir dibuka. */
  t?: number;
}

/** Kunci `<bahasa>/<tingkat>`. */
type Store = Record<string, BookSave>;

const EMPTY: Store = {};
let cache: Store | null = null;
const listeners = new Set<() => void>();

function read(): Store {
  if (cache) return cache;
  try {
    cache = (JSON.parse(localStorage.getItem(KEY) || "{}") as Store) ?? {};
  } catch {
    cache = {};
  }
  return cache;
}

function patch(book: string, change: (b: BookSave) => BookSave) {
  const all = read();
  cache = { ...all, [book]: change(all[book] ?? {}) };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* penyimpanan penuh atau diblokir: tetap jalan di memori */
  }
  listeners.forEach((l) => l());
}

export function useBooks(): Store {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key !== KEY) return;
        cache = null;
        cb();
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

export const getBook = (book: string): BookSave => read()[book] ?? {};

/** Mencatat bab yang dibuka. Bagian terakhir hanya dihapus bila babnya berganti. */
export function openChapter(book: string, id: string) {
  patch(book, (b) => ({ ...b, last: id, at: b.last === id ? b.at : undefined, t: Date.now() }));
}

export function saveSpot(book: string, at: string) {
  if (getBook(book).at !== at) patch(book, (b) => ({ ...b, at }));
}

export function markRead(book: string, id: string) {
  if (!getBook(book).read?.includes(id)) patch(book, (b) => ({ ...b, read: [...(b.read ?? []), id] }));
}

export function saveChapterScore(book: string, id: string, score: number) {
  patch(book, (b) => ({ ...b, score: { ...b.score, [id]: Math.max(score, b.score?.[id] ?? 0) } }));
}
