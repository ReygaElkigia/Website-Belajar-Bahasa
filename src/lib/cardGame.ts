"use client";

/**
 * Skor Arena Kartu: bintang dan skor terbaik per bahasa, dek, dan mode.
 * Disimpan di perangkat (localStorage), terpisah dari progres utama.
 */
import { useSyncExternalStore } from "react";

export type GameMode = "klasik" | "kilat" | "pasangkan" | "dengar" | "bertahan";

export interface ModeInfo {
  id: GameMode;
  title: string;
  blurb: string;
  /** Aturan bintang, ditampilkan di layar pilih mode. */
  stars: string;
}

export const MODES: ModeInfo[] = [
  { id: "klasik", title: "Klasik", blurb: "Balik kartu, lalu nilai sendiri: sudah hafal atau belum.", stars: "Bintang dari persentase kartu yang sudah hafal." },
  { id: "kilat", title: "Kilat 60 detik", blurb: "Jawab pilihan ganda secepat mungkin. Combo melipatgandakan skor, jawaban salah memotong 3 detik.", stars: "10, 18, atau 26 jawaban benar." },
  { id: "pasangkan", title: "Pasangkan", blurb: "Buka ubin dan temukan pasangan kata dan artinya.", stars: "Selesai dengan langkah sesedikit mungkin." },
  { id: "dengar", title: "Dengar dan pilih", blurb: "Dengarkan ucapannya, lalu pilih artinya.", stars: "Akurasi 60%, 80%, atau 100% dari 10 soal." },
  { id: "bertahan", title: "Bertahan", blurb: "Tiga nyawa. Seberapa panjang rentetan jawaban benarmu?", stars: "Rentetan 10, 20, atau 35 jawaban benar." },
];

export interface ModeBest {
  stars: number;
  score: number;
  plays: number;
}

type Store = Record<string, Record<string, Partial<Record<GameMode, ModeBest>>>>;

const KEY = "tutur:kartu:v1";
const EVENT = "tutur:kartu";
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

export function useCardScores(): Store {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** Simpan hasil satu permainan. Mengembalikan apakah ini rekor baru. */
export function saveGame(lang: string, deck: string, mode: GameMode, stars: number, score: number) {
  const data = read();
  const prev = data[lang]?.[deck]?.[mode];
  const best: ModeBest = {
    stars: Math.max(prev?.stars ?? 0, stars),
    score: Math.max(prev?.score ?? 0, score),
    plays: (prev?.plays ?? 0) + 1,
  };
  const next: Store = { ...data, [lang]: { ...data[lang], [deck]: { ...data[lang]?.[deck], [mode]: best } } };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* tidak tersimpan */
  }
  window.dispatchEvent(new Event(EVENT));
  return { record: !prev || score > prev.score, prevBest: prev?.score ?? 0, newStars: Math.max(0, stars - (prev?.stars ?? 0)) };
}

/** Bintang terbaik sebuah dek (maksimum dari semua mode) dan jumlah bintang semua mode. */
export function deckStars(s: Store, lang: string, deck: string) {
  const modes = s[lang]?.[deck] ?? {};
  const list = Object.values(modes) as ModeBest[];
  return { best: Math.max(0, ...list.map((m) => m.stars)), total: list.reduce((a, m) => a + m.stars, 0) };
}

export function langStars(s: Store, lang: string) {
  return Object.values(s[lang] ?? {}).reduce((a, modes) => a + (Object.values(modes) as ModeBest[]).reduce((b, m) => b + m.stars, 0), 0);
}

/** Pengali combo: x1, x2 mulai 3 benar beruntun, x3 mulai 6, x4 mulai 10. */
export const multiplier = (combo: number) => (combo >= 10 ? 4 : combo >= 6 ? 3 : combo >= 3 ? 2 : 1);

export const starsFor = (value: number, [one, two, three]: [number, number, number]) => (value >= three ? 3 : value >= two ? 2 : value >= one ? 1 : 0);
