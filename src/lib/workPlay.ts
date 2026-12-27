"use client";

import { useSyncExternalStore } from "react";

/** Nilai terbaik latihan bahasa kerja per ruang dan per cara berlatih. Disimpan di perangkat. */
const KEY = "tutur:kerja:v1";

/** Kunci `<bahasa>/<ruang>`; isinya nilai terbaik per cara (0..100). */
type Store = Record<string, Record<string, number>>;

const EMPTY: Store = {};
let cache: Store | null = null;
/** Penyimpanan diblokir atau penuh: nilai hanya ada di memori. */
let memoryOnly = false;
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

/** Nilai terbaik sebuah ruang, atau undefined kalau belum pernah selesai. */
export function bestOf(store: Store, lang: string, room: string): number | undefined {
  const all = Object.values(store[`${lang}/${room}`] ?? {});
  return all.length ? Math.max(...all) : undefined;
}

/** Menyimpan nilai bila lebih baik; hasilnya seluruh nilai terbaru. */
export function saveWork(lang: string, room: string, way: string, score: number): Store {
  // Baca ulang dulu: tab lain mungkin baru menyimpan ruang yang berbeda.
  if (!memoryOnly) cache = null;
  const all = read();
  const id = `${lang}/${room}`;
  cache = { ...all, [id]: { ...all[id], [way]: Math.max(all[id]?.[way] ?? 0, score) } };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  listeners.forEach((l) => l());
  return cache;
}

export function useWork(): Store {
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
