"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { gainXp, noteSkill, today } from "@/lib/progress";

/** Tugas harian: 5 kalimat sehari per bahasa, masing-masing 3 kesempatan mengucapkan. */
export const DAILY_TASKS = 5;
export const DAILY_TRIES = 3;
export const DAILY_XP = 5;
export const DAILY_BONUS = 10;
/** Kalimat yang disusun dari ubin kata, untuk saat tidak bisa bicara. */
export const DAILY_QUIET_XP = 3;
const MAX_MISTAKES = 40;

export interface DailyResult {
  id: string;
  ok: boolean;
  /** Teks yang tertangkap pengenal suara di tiap percobaan. */
  heard: string[];
  skipped?: boolean;
  /** Disusun dari ubin kata, bukan diucapkan. */
  quiet?: boolean;
}

export interface DailyMistake {
  id: string;
  heard: string[];
  date: string;
}

export interface DailyLang {
  /** Paket ke berapa (0 = hari pertama). Naik setelah 5 tugas selesai. */
  day: number;
  date: string;
  results: DailyResult[];
  /** Tanggal-tanggal tugas harian tuntas. */
  doneDates: string[];
  /** Jumlah kalimat benar per tanggal tuntas (data lama belum punya). */
  log?: Record<string, number>;
  mistakes: DailyMistake[];
  /** Penghitung sepanjang masa untuk statistik (data lama belum punya). */
  stats?: DailyStats;
}

export interface DailyStats {
  /** Kalimat yang dicoba diucapkan (tidak termasuk yang dilewati tanpa mencoba). */
  said: number;
  right: number;
  /** Benar di percobaan pertama. */
  first: number;
  /** Jumlah semua percobaan bicara. */
  tries: number;
  skipped: number;
  /** Disusun dari ubin kata dengan benar (data lama belum punya). */
  quiet?: number;
}

const NO_STATS: DailyStats = { said: 0, right: 0, first: 0, tries: 0, skipped: 0 };

/** Penghitung tugas harian satu bahasa; data lama dihitung kasar dari paket yang sudah tuntas. */
export function dailyStats(s: DailyLang | undefined): DailyStats {
  if (!s) return NO_STATS;
  return s.stats ?? { ...NO_STATS, said: s.day * DAILY_TASKS + s.results.length };
}

type Store = Record<string, DailyLang>;

const KEY = "tutur:harian:v1";
const EVENT = "tutur:harian";
const EMPTY: Store = {};

let cache: { raw: string | null; value: Store } = { raw: null, value: EMPTY };

function snapshot(): Store {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cache.raw) return cache.value;
  let value: Store = EMPTY;
  try {
    const v = raw ? JSON.parse(raw) : null;
    if (v && typeof v === "object") value = v as Store;
  } catch {
    /* data rusak: mulai dari kosong */
  }
  cache = { raw, value };
  return value;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function save(next: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* penyimpanan penuh atau diblokir */
  }
  window.dispatchEvent(new Event(EVENT));
}

const blank = (): DailyLang => ({ day: 0, date: today(), results: [], doneDates: [], mistakes: [] });

/**
 * Keadaan hari ini. Paket yang tuntas kemarin diganti paket berikutnya;
 * paket yang belum tuntas dilanjutkan dengan hasil yang sudah ada.
 */
export function dailyToday(s: DailyLang | undefined): DailyLang {
  if (!s) return blank();
  const t = today();
  if (s.date === t) return s;
  if (s.results.length >= DAILY_TASKS) return { ...s, day: s.day + 1, date: t, results: [] };
  return { ...s, date: t };
}

/** Indeks kalimat untuk paket ini (berputar dari awal bila semua kalimat sudah dipakai). */
export function dailyIndexes(day: number, total: number): number[] {
  if (!total) return [];
  return Array.from({ length: DAILY_TASKS }, (_, i) => (day * DAILY_TASKS + i) % total);
}

export function useDaily(): Store {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function useDailyLang(slug: string): DailyLang {
  return dailyToday(useDaily()[slug]);
}

/** Simpan hasil satu tugas. Salah atau dilewati masuk daftar review; benar memberi XP. */
export function recordDaily(slug: string, result: DailyResult) {
  const all = snapshot();
  const cur = dailyToday(all[slug]);
  if (cur.results.some((r) => r.id === result.id) || cur.results.length >= DAILY_TASKS) return;
  const results = [...cur.results, result];
  const finished = results.length >= DAILY_TASKS;
  let mistakes = cur.mistakes.filter((m) => m.id !== result.id);
  if (!result.ok) mistakes = [...mistakes, { id: result.id, heard: result.heard, date: cur.date }].slice(-MAX_MISTAKES);
  const doneDates = finished && !cur.doneDates.includes(cur.date) ? [...cur.doneDates, cur.date].slice(-400) : cur.doneDates;
  const old = dailyStats(cur);
  const tried = result.heard.length > 0;
  const stats: DailyStats = {
    said: old.said + (tried ? 1 : 0),
    right: old.right + (result.ok && !result.quiet ? 1 : 0),
    first: old.first + (result.ok && !result.quiet && result.heard.length === 1 ? 1 : 0),
    tries: old.tries + result.heard.length,
    skipped: old.skipped + (result.skipped ? 1 : 0),
    quiet: (old.quiet ?? 0) + (result.ok && result.quiet ? 1 : 0),
  };
  const log = finished ? Object.fromEntries([...Object.entries(cur.log ?? {}), [cur.date, results.filter((r) => r.ok).length]].slice(-400)) : cur.log;
  save({ ...all, [slug]: { ...cur, results, mistakes, doneDates, stats, ...(log ? { log } : {}) } });
  if (!result.skipped) noteSkill(slug, result.quiet ? "dengar" : "bicara", result.ok);
  const xp = (result.ok ? (result.quiet ? DAILY_QUIET_XP : DAILY_XP) : 0) + (finished ? DAILY_BONUS : 0);
  if (xp) gainXp(xp, finished ? "Tugas harian tuntas" : "Tugas harian", slug);
}

/** Kalimat di daftar review berhasil diucapkan dengan benar: hapus dari daftar. */
export function clearDailyMistake(slug: string, id: string) {
  const all = snapshot();
  const cur = all[slug];
  if (!cur?.mistakes.some((m) => m.id === id)) return;
  save({ ...all, [slug]: { ...cur, mistakes: cur.mistakes.filter((m) => m.id !== id) } });
}

/** Paket (0 = hari pertama) yang tuntas pada tanggal itu; null bila hari itu tidak tuntas. */
export function dailyPackOn(s: DailyLang, date: string): number | null {
  const i = s.doneDates.indexOf(date);
  if (i < 0) return null;
  // Tiap tanggal tuntas = satu paket berurutan; daftar tanggalnya bisa terpotong di depan.
  const finished = s.day + (s.results.length >= DAILY_TASKS ? 1 : 0);
  return Math.max(0, finished - s.doneDates.length + i);
}

const GOALS = [3, 7, 14, 30, 60, 100, 200, 365];
/** Target runtunan berikutnya dan target yang sudah dilewati. */
export function streakGoal(run: number) {
  const next = GOALS.find((g) => g > run) ?? Math.ceil((run + 1) / 100) * 100;
  return { next, from: GOALS.filter((g) => g <= run).pop() ?? 0 };
}

export const dateKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Berapa hari berturut-turut tugas harian bahasa ini tuntas (hari ini atau kemarin sebagai ujung). */
export function dailyStreak(s: DailyLang | undefined): number {
  if (!s?.doneDates.length) return 0;
  const on = new Set(s.doneDates);
  const d = new Date();
  const key = dateKey;
  if (!on.has(key(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (on.has(key(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** Sisa waktu sampai tengah malam (pergantian tugas harian), mis. "5 jam 12 menit". */
export function untilMidnight(now: Date) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const min = Math.max(1, Math.ceil((end.getTime() - now.getTime()) / 60_000));
  const h = Math.floor(min / 60);
  const m = min % 60;
  return { text: h ? `${h} jam ${m} menit` : `${m} menit`, min };
}

/** Waktu sekarang yang diperbarui tiap menit (null sebelum terpasang di peramban). */
export function useMinute(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

/** Runtunan terpanjang dari daftar tanggal YYYY-MM-DD. */
export function longestRun(dates: string[]): number {
  const set = [...new Set(dates)].sort();
  let best = 0;
  let run = 0;
  let prev = 0;
  for (const d of set) {
    const t = Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
    run = prev && t - prev === 86_400_000 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return best;
}
