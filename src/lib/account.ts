"use client";

/**
 * Akun dan langganan Tutur, versi demo.
 *
 * Tutur belum punya server, jadi semuanya disimpan di localStorage perangkat:
 * - masuk sebagai tamu: progres tetap di perangkat ini;
 * - masuk dengan Google (demo): belum menghubungi Google, hanya nama yang diisi sendiri;
 * - daftar dan masuk dengan email (demo): akun disimpan di perangkat ini saja. Kata sandi
 *   tidak pernah disimpan; yang disimpan hanya hash PBKDF2 (SHA-256) bergaram acak;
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
  kind: "guest" | "google" | "email";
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

/** Keterangan singkat jenis akun untuk ditampilkan. */
export function accountLabel(a: Pick<Account, "kind">) {
  if (a.kind === "guest") return "Tamu, progres di perangkat ini";
  if (a.kind === "email") return "Akun email (demo, di perangkat ini)";
  return "Akun Google (demo)";
}

/* ---------- Akun email (demo) ---------- */

/** Daftar akun email di perangkat ini. Sengaja di luar kunci tutur:* agar tidak ikut cadangan. */
const USERS = "tutur-pengguna";
const ITERATIONS = 150_000;

interface StoredUser {
  email: string;
  name: string;
  salt: string;
  hash: string;
  since: string;
  /** Langganan demo akun ini, disimpan saat keluar agar kembali saat masuk lagi. */
  sub?: Subscription | null;
}

export const MIN_PASSWORD = 8;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const validEmail = (email: string) => EMAIL_RE.test(email.trim());
const norm = (email: string) => email.trim().toLowerCase();

function readUsers(): StoredUser[] {
  try {
    const v = JSON.parse(localStorage.getItem(USERS) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

const hex = (b: ArrayBuffer | Uint8Array) =>
  Array.from(b instanceof Uint8Array ? b : new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");

async function hashPassword(password: string, saltHex: string) {
  const salt = new Uint8Array(saltHex.match(/../g)!.map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, 256);
  return hex(bits);
}

/** Bandingkan dua string hex tanpa berhenti di beda pertama. */
function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function canHash() {
  return typeof crypto !== "undefined" && !!crypto.subtle;
}

/** Daftar akun baru lalu langsung masuk. Mengembalikan pesan galat, atau null bila berhasil. */
export async function registerEmail(name: string, email: string, password: string): Promise<string | null> {
  const clean = name.trim().slice(0, 40);
  if (!clean) return "Isi nama panggilanmu dulu.";
  if (!validEmail(email)) return "Alamat email belum benar.";
  if (password.length < MIN_PASSWORD) return `Kata sandi minimal ${MIN_PASSWORD} karakter.`;
  if (!canHash()) return "Browser ini tidak mendukung penyimpanan kata sandi yang aman. Coba browser lain.";
  const users = readUsers();
  if (users.some((u) => u.email === norm(email))) return "Email ini sudah terdaftar di perangkat ini. Silakan masuk.";
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const user: StoredUser = { email: norm(email), name: clean, salt, hash: await hashPassword(password, salt), since: new Date().toISOString() };
  try {
    localStorage.setItem(USERS, JSON.stringify([...users, user]));
  } catch {
    return "Penyimpanan browser penuh atau diblokir, akun belum bisa dibuat.";
  }
  const cur = read();
  write({ account: { kind: "email", name: user.name, email: user.email, since: user.since }, sub: cur.sub });
  return null;
}

/** Masuk dengan email dan kata sandi yang terdaftar di perangkat ini. */
export async function signInEmail(email: string, password: string): Promise<string | null> {
  if (!validEmail(email)) return "Alamat email belum benar.";
  if (!password) return "Isi kata sandimu.";
  if (!canHash()) return "Browser ini tidak mendukung pemeriksaan kata sandi yang aman. Coba browser lain.";
  const user = readUsers().find((u) => u.email === norm(email));
  // Hash tetap dihitung walau email tidak ada, agar waktunya serupa.
  const hash = await hashPassword(password, user?.salt ?? "00".repeat(16));
  if (!user || !same(hash, user.hash)) return "Email atau kata sandi salah.";
  write({ account: { kind: "email", name: user.name, email: user.email, since: user.since }, sub: user.sub ?? null });
  return null;
}

/** Simpan langganan akun email ke daftar akun sebelum keluar. */
function stashSub(s: AccountState) {
  if (s.account?.kind !== "email") return;
  const users = readUsers();
  const u = users.find((x) => x.email === s.account!.email);
  if (!u) return;
  u.sub = s.sub;
  try {
    localStorage.setItem(USERS, JSON.stringify(users));
  } catch {
    /* tidak tersimpan; langganan demo hilang saat keluar */
  }
}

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

/** Keluar. Langganan demo ikut keluar karena terikat pada akun (akun email menyimpannya). Progres belajar tidak disentuh. */
export function signOut() {
  stashSub(read());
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
