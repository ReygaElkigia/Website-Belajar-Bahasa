"use client";

import { useSyncExternalStore } from "react";

/** Kunci `<bahasa>/<ruang>`; isinya nilai terbaik per cara berlatih atau per tahap (0..100). */
export type BestStore = Record<string, Record<string, number>>;

const EMPTY: BestStore = {};

/** Nilai terbaik per ruang latihan, disimpan di perangkat dengan kunci localStorage `key`. */
export function bestStore(key: string) {
  let cache: BestStore | null = null;
  /** Penyimpanan diblokir atau penuh: nilai hanya ada di memori. */
  let memoryOnly = false;
  const listeners = new Set<() => void>();

  function read(): BestStore {
    if (cache) return cache;
    try {
      cache = (JSON.parse(localStorage.getItem(key) || "{}") as BestStore) ?? {};
    } catch {
      cache = {};
    }
    return cache;
  }

  /** Menyimpan nilai bila lebih baik; hasilnya seluruh nilai terbaru. */
  function save(lang: string, room: string, way: string, score: number): BestStore {
    // Baca ulang dulu: tab lain mungkin baru menyimpan ruang yang berbeda.
    if (!memoryOnly) cache = null;
    const all = read();
    const id = `${lang}/${room}`;
    cache = { ...all, [id]: { ...all[id], [way]: Math.max(all[id]?.[way] ?? 0, score) } };
    try {
      localStorage.setItem(key, JSON.stringify(cache));
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
    listeners.forEach((l) => l());
    return cache;
  }

  const watch = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      cache = null;
      cb();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  };
  const useBest = () => useSyncExternalStore(watch, read, () => EMPTY);

  return { save, useBest };
}
