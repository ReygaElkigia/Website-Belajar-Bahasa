"use client";

import { useSyncExternalStore } from "react";

/** Tulisan di latihan menulis: ide, potongan tiap langkah, naskah, dan versi yang sudah dinilai. Disimpan di perangkat. */
const KEY = "tutur:tulisan:v1";
/** Versi lama yang disimpan per tugas. */
const KEEP = 5;

export interface WriteDone {
  text: string;
  /** Hasil daftar periksa, 0–100. */
  score: number;
  t: number;
}

export interface Draft {
  /** Catatan ide per langkah, boleh bahasa Indonesia. */
  ideas?: string[];
  /** Tulisan per langkah. */
  parts?: string[];
  /** Naskah utuh di tahap Rapikan. */
  text?: string;
  /** Hasil sambungan `parts` yang terakhir masuk ke naskah; berbeda dari `text` berarti naskahnya sudah diubah sendiri. */
  joined?: string;
  /** Tahap terakhir yang dibuka. */
  stage?: string;
  /** Versi yang sudah dinilai, terbaru di depan. */
  done?: WriteDone[];
  t?: number;
}

/** Kunci `<bahasa>/<tugas>`. */
type Store = Record<string, Draft>;

const EMPTY: Store = {};
let cache: Store | null = null;
/** Penyimpanan diblokir atau penuh: tulisan hanya ada di memori. */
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

export function saveDraft(id: string, change: Partial<Draft>) {
  // Baca ulang dulu: tab lain mungkin baru menyimpan tugas yang berbeda.
  if (!memoryOnly) cache = null;
  const all = read();
  cache = { ...all, [id]: { ...all[id], ...change, t: Date.now() } };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  listeners.forEach((l) => l());
}

export function useDrafts(): Store {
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

/** Menyimpan satu versi yang sudah dinilai. Naskah yang sama persis dengan versi terakhir hanya diperbarui nilainya; hasilnya false. */
export function saveVersion(id: string, text: string, score: number): boolean {
  const old = read()[id]?.done ?? [];
  const same = old[0]?.text === text;
  saveDraft(id, { done: [{ text, score, t: Date.now() }, ...(same ? old.slice(1) : old)].slice(0, KEEP) });
  return !same;
}
