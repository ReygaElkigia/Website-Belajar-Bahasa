"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { ProgressState } from "./progress";

/**
 * Papan peringkat XP.
 *
 * MODE DEMO: Tutur belum punya server, jadi pemain lain dibuat dari data contoh
 * yang tetap untuk tiap minggu (acak berbenih) dan bertambah seiring waktu.
 * Baris "kamu" memakai XP asli dari progres di perangkat ini. Saat server
 * (mis. Supabase) siap, ganti `demoPlayers` dengan data dari server; bentuk
 * `BoardRow` dan tampilan tidak perlu berubah.
 */
export const DEMO_BOARD = true;

export type BoardPeriod = "minggu" | "semua";

export interface BoardRow {
  id: string;
  name: string;
  /** Bahasa yang sedang dipelajari (slug). */
  lang: string;
  xp: number;
  rank: number;
  me?: boolean;
}

const DAY = 86_400_000;
const LANGS = ["inggris", "jepang", "korea", "mandarin", "arab", "jerman", "prancis", "spanyol", "rusia", "italia", "thai", "hindi"];
const NAMES = [
  "Rina", "Bima", "Sekar", "Dimas", "Ayu", "Fajar", "Nadia", "Raka", "Putri", "Yoga",
  "Laras", "Arif", "Citra", "Bayu", "Wulan", "Gilang", "Intan", "Hendra", "Maya", "Satria",
  "Dewi", "Rizky", "Anisa", "Galih", "Tari", "Eko", "Salsa", "Kevin", "Melati",
];
const INITIALS = "ABDFHKLMNPRSTWY";

/** Senin pukul 00.00 waktu setempat untuk minggu yang memuat `now`. */
export function weekStart(now: number) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
}

const ymd = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

/** XP minggu ini (Senin sampai hari ini) dari progres. */
export function weekXp(p: ProgressState, now: number) {
  let sum = 0;
  for (let t = weekStart(now); t <= now; t += DAY) sum += p.xpDays[ymd(t)] ?? 0;
  return sum;
}

/** Sisa hari sampai minggu berganti (Senin berikutnya). */
export function daysLeft(now: number) {
  return Math.max(1, Math.ceil((weekStart(now) + 7 * DAY - now) / DAY));
}

/** Angka acak 0..1 yang tetap untuk satu kunci. */
function hash(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Pemain contoh: XP harian berbenih per minggu, bertambah sepanjang hari. */
function demoPlayers(period: BoardPeriod, now: number): Omit<BoardRow, "rank">[] {
  const start = weekStart(now);
  const week = ymd(start);
  return NAMES.map((name, i) => {
    const r = (k: string) => hash(`${name}:${k}`);
    // Sebagian kecil sangat rajin, kebanyakan santai.
    const pace = Math.round(12 + Math.pow(r("pace"), 2.2) * 150);
    const active = 0.45 + r("active") * 0.5;
    let xp = 0;
    for (let d = 0; d < 7; d++) {
      const dayStart = start + d * DAY;
      if (dayStart > now) break;
      if (hash(`${name}:${week}:${d}:on`) > active) continue;
      const daily = Math.round(pace * (0.5 + hash(`${name}:${week}:${d}:xp`)));
      const part = Math.min(1, (now - dayStart) / DAY);
      xp += Math.round(daily * part);
    }
    if (period === "semua") xp += Math.round(pace * active * 7 * (2 + r("weeks") * 40));
    const initial = INITIALS[Math.floor(r("init") * INITIALS.length)];
    return { id: `demo-${i}`, name: `${name} ${initial}.`, lang: LANGS[Math.floor(r("lang") * LANGS.length)], xp };
  });
}

/** Menyusun papan: pemain lain ditambah kamu, diurutkan menurut XP. Seri: kamu di atas. */
export function buildBoard(period: BoardPeriod, now: number, me: { name: string; lang: string; xp: number }): BoardRow[] {
  const rows = [...demoPlayers(period, now), { id: "me", name: me.name, lang: me.lang, xp: me.xp, me: true }];
  rows.sort((a, b) => b.xp - a.xp || (a.me ? -1 : b.me ? 1 : a.name.localeCompare(b.name)));
  return rows.map((r, i) => ({ ...r, rank: i + 1 }));
}

/** Waktu sekarang setelah halaman tampil di peramban (0 saat render server), diperbarui tiap menit. */
export function useNow() {
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/* ---------- Nama di papan peringkat ---------- */

const KEY = "tutur:peringkat:v1";
const listeners = new Set<() => void>();
let cache: string | null = null;

function readNick() {
  if (cache !== null) return cache;
  try {
    cache = (JSON.parse(localStorage.getItem(KEY) || "{}") as { nick?: string }).nick ?? "";
  } catch {
    cache = "";
  }
  return cache;
}

export const NICK_MAX = 20;

export function setNick(nick: string) {
  cache = nick.trim().slice(0, NICK_MAX);
  try {
    localStorage.setItem(KEY, JSON.stringify({ nick: cache }));
  } catch {
    /* tetap di memori */
  }
  listeners.forEach((l) => l());
}

export function useNick() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readNick,
    () => "",
  );
}
