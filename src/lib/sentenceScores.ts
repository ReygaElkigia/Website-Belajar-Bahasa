"use client";

/**
 * Kalimat nyata yang pernah dijawab benar di latihan, per bahasa (nomor kalimat).
 * Jawaban salah mengeluarkannya lagi supaya kalimat itu muncul di latihan
 * berikutnya. Disimpan di perangkat.
 */
import { useSyncExternalStore } from "react";

type Store = Record<string, number[]>;

const KEY = "tutur:kalimat:v1";
const EVENT = "tutur:kalimat";
const EMPTY: Store = {};
const NONE: number[] = [];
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

export function useSentencesDone(slug: string): number[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY)[slug] ?? NONE;
}

export const sentencesDone = (slug: string): number[] => read()[slug] ?? NONE;

export function noteSentence(slug: string, id: number, ok: boolean) {
  const data = read();
  const list = data[slug] ?? NONE;
  if (list.includes(id) === ok) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...data, [slug]: ok ? [...list, id] : list.filter((x) => x !== id) }));
  } catch {
    /* tidak tersimpan */
  }
  window.dispatchEvent(new Event(EVENT));
}
