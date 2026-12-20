"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Jalur belajar yang dipilih pengguna per bahasa:
 * - akademik: jalur lengkap (huruf, kosakata, tata bahasa, bacaan, ujian);
 * - bicara: jalur Cepat bicara, hanya ucapan siap pakai dan percakapan.
 * Disimpan di perangkat saja, seperti pilihan tingkat.
 */

export type TrackMode = "akademik" | "bicara";

export const TRACK_MODES: { id: TrackMode; name: string; about: string }[] = [
  { id: "akademik", name: "Akademik", about: "Lengkap dan rinci: huruf, kosakata, tata bahasa, bacaan, sampai latihan ujian." },
  { id: "bicara", name: "Cepat bicara", about: "Hanya ucapan sehari-hari dan percakapan: dengar, tirukan, lalu bermain peran." },
];

const KEY = "tutur:jalur:v1";
const EVENT = "tutur:jalur";

function read(): Record<string, TrackMode> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

let cache: { raw: string | null; value: Record<string, TrackMode> } = { raw: null, value: {} };
function snapshot(): Record<string, TrackMode> {
  const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY);
  if (raw !== cache.raw) cache = { raw, value: raw ? read() : {} };
  return cache.value;
}

const EMPTY: Record<string, TrackMode> = {};

function subscribe(cb: () => void) {
  const on = (e: Event) => {
    if (e instanceof StorageEvent && e.key !== KEY) return;
    cb();
  };
  window.addEventListener("storage", on);
  window.addEventListener(EVENT, on);
  return () => {
    window.removeEventListener("storage", on);
    window.removeEventListener(EVENT, on);
  };
}

/** Jalur bahasa ini; "akademik" bila belum pernah memilih atau di server. */
export function trackOf(slug: string): TrackMode {
  if (typeof localStorage === "undefined") return "akademik";
  return snapshot()[slug] === "bicara" ? "bicara" : "akademik";
}

export function setTrack(slug: string, mode: TrackMode) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), [slug]: mode }));
  } catch {
    /* penyimpanan penuh atau diblokir: pilihan berlaku sampai halaman ditutup */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Jalur yang dipilih untuk satu bahasa dan pengubahnya. */
export function useTrack(slug: string): [TrackMode, (mode: TrackMode) => void] {
  const all = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  const set = useCallback((mode: TrackMode) => setTrack(slug, mode), [slug]);
  return [all[slug] === "bicara" ? "bicara" : "akademik", set];
}
