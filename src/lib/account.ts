"use client";

/**
 * Akun dan langganan Tutur, versi demo.
 *
 * Tutur belum punya server, jadi semuanya disimpan di localStorage perangkat:
 * - masuk sebagai tamu: progres tetap di perangkat ini;
 * - masuk dengan Google (demo): belum menghubungi Google, hanya nama yang diisi sendiri;
 * - langganan Premium (demo): pembayaran disimulasikan, tidak ada uang yang ditarik.
 *
 * Bila backend sudah ada (rencananya Supabase untuk login Google dan status
 * langganan, Midtrans untuk pembayaran), cukup ganti isi fungsi di sini dan di
 * lib/billing: komponen hanya memakai useAccount, signIn*, signOut, dan grantPremium.
 * Catatan: penguncian materi di sisi peramban hanya tampilan; penguncian sungguhan
 * butuh server yang memeriksa status langganan.
 */

import { useSyncExternalStore } from "react";

export const DEMO = true;

export interface Account {
  kind: "guest" | "google";
  name: string;
  email?: string;
  since: string;
}

export type Period = "bulanan" | "tahunan";

export interface Subscription {
  period: Period;
  /** Berlaku sampai (ISO). */
  until: string;
  method: string;
  orderId: string;
  paidAt: string;
  amount: number;
}

export interface AccountState {
  /** false selama render di server dan sebelum localStorage terbaca. */
  ready: boolean;
  account: Account | null;
  sub: Subscription | null;
}

const KEY = "tutur-akun";
const EVENT = "tutur-akun";
const SERVER: AccountState = { ready: false, account: null, sub: null };
let cache: { raw: string | null; state: AccountState } | null = null;

function read(): AccountState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    /* penyimpanan diblokir: anggap belum masuk */
  }
  if (cache && cache.raw === raw) return cache.state;
  let state: AccountState = { ready: true, account: null, sub: null };
  if (raw) {
    try {
      const v = JSON.parse(raw) as Partial<AccountState>;
      state = { ready: true, account: v.account ?? null, sub: v.sub ?? null };
    } catch {
      /* data rusak: mulai lagi */
    }
  }
  cache = { raw, state };
  return state;
}

function write(next: Pick<AccountState, "account" | "sub">) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* tidak tersimpan; tetap kabari tampilan */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useAccount(): AccountState {
  return useSyncExternalStore(subscribe, read, () => SERVER);
}

export function isPremium(s: Pick<AccountState, "sub">, now = Date.now()) {
  return !!s.sub && Date.parse(s.sub.until) > now;
}

/** Level CEFR yang termasuk Premium. A1 dan A2 tetap gratis. */
export const PREMIUM_LEVELS = ["B1", "B2", "C1", "C2"];
export const isPremiumLevel = (level?: string) => !!level && PREMIUM_LEVELS.includes(level);

export function signInGuest() {
  const cur = read();
  write({ account: { kind: "guest", name: "Tamu", since: new Date().toISOString() }, sub: cur.sub });
}

/** Demo: belum memanggil Google. Nanti diganti supabase.auth.signInWithOAuth({ provider: "google" }). */
export function signInGoogleDemo(name: string) {
  const cur = read();
  const clean = name.trim().slice(0, 40) || "Pelajar Tutur";
  write({ account: { kind: "google", name: clean, since: new Date().toISOString() }, sub: cur.sub });
}

/** Keluar. Langganan demo ikut terhapus karena terikat pada akun. Progres belajar tidak disentuh. */
export function signOut() {
  write({ account: null, sub: null });
}

export function grantPremium(sub: Subscription) {
  const cur = read();
  if (!cur.account) return;
  write({ account: cur.account, sub });
}

export function cancelPremium() {
  const cur = read();
  write({ account: cur.account, sub: null });
}
