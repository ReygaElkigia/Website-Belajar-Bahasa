"use client";

import { useSyncExternalStore } from "react";

/**
 * Laporan kesalahan isi (soal ujian atau kata di daftar kosakata) dari
 * pengguna. Disimpan di perangkat ini saja; pengguna bisa menyalin atau
 * mengunduhnya dari halaman Laporan untuk dikirim ke tim Tutur.
 */

export type ReportKind = "soal" | "kata";

export interface ReportTarget {
  kind: ReportKind;
  /** Slug bahasa. */
  lang: string;
  /** Kunci unik butir yang dilaporkan, mis. "ujian/trki-4/bank/Чтение#3". */
  ref: string;
  /** Letak yang mudah dibaca, mis. "ТРКИ-4 · Bank soal · Soal 3". */
  where: string;
  /** Alamat halaman tempat butir ini ada. */
  href: string;
  /** Cuplikan isi butir. */
  text: string;
  /** Jawaban kunci (soal) bila ada. */
  answer?: string;
}

export interface Report extends ReportTarget {
  id: string;
  reason: string;
  note: string;
  /** Waktu laporan (ISO). */
  at: string;
}

export const REPORT_REASONS = ["Kunci jawaban salah", "Ejaan, huruf, atau romanisasi", "Arti atau terjemahan keliru", "Soal ambigu atau tidak jelas", "Lainnya"] as const;

const KEY = "tutur:laporan:v1";
const EMPTY: Report[] = [];
let cache: Report[] | null = null;
const listeners = new Set<() => void>();

function read(): Report[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? (parsed as Report[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function commit(next: Report[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* penyimpanan penuh atau diblokir: laporan hanya berlaku di sesi ini */
  }
  listeners.forEach((l) => l());
}

export function addReport(target: ReportTarget, reason: string, note: string) {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  commit([...read(), { ...target, id, reason, note: note.trim(), at: new Date().toISOString() }]);
}

export function removeReport(id: string) {
  commit(read().filter((r) => r.id !== id));
}

export function clearReports() {
  commit([]);
}

export function useReports(): Report[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
}

/** Teks polos semua laporan, siap ditempel ke surel atau pesan. */
export function reportsAsText(reports: Report[], site: string) {
  const lines = [`Laporan kesalahan Tutur (${reports.length})`, ""];
  reports.forEach((r, i) => {
    lines.push(`${i + 1}. [${r.kind === "soal" ? "Soal" : "Kata"}] ${r.where}`);
    lines.push(`   Isi: ${r.text}`);
    if (r.answer) lines.push(`   Jawaban kunci: ${r.answer}`);
    lines.push(`   Alasan: ${r.reason}`);
    if (r.note) lines.push(`   Catatan: ${r.note}`);
    lines.push(`   Halaman: ${site}${r.href}`);
    lines.push(`   Kode: ${r.ref}`);
    lines.push("");
  });
  return lines.join("\n");
}
