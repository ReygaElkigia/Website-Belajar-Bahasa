"use client";

import { useSyncExternalStore } from "react";
import { renameExamKeys } from "@/data/exams/renamed";
import type { Exam, Question } from "@/data/exams/types";

/**
 * Bank soal: semua soal satu ujian (bagian latihan + bank tambahan) dikelompokkan
 * per jenis tugas, agar bisa dipilih satu per satu. Hasil tiap soal disimpan di
 * perangkat.
 */

export interface BankTask {
  name: string;
  questions: Question[];
  /** Ada soal yang diberi tahap kesulitan. */
  leveled: boolean;
}

export const LEVELS = { 1: "Dasar", 2: "Menengah", 3: "Mahir" } as const;
/** Soal tanpa tahap dianggap Menengah. */
export const levelOf = (q: Question) => q.level ?? 2;

export interface BankGroup {
  name: string;
  tasks: BankTask[];
}

type BankSource = Pick<Exam, "parts" | "bank" | "taskGroups" | "taskAlias">;

/** Kelompokkan soal per jenis tugas; urutan mengikuti `taskGroups` lalu kemunculan pertama. */
export function bankGroups(e: BankSource): BankGroup[] {
  const byTask = new Map<string, Question[]>();
  const all = [...e.parts.flatMap((p) => p.questions.map((q) => ({ q, section: p.section }))), ...(e.bank ?? []).map((q) => ({ q, section: "" }))];
  const sectionOf = new Map<string, string>();
  for (const { q, section } of all) {
    const raw = q.task ?? section;
    const name = e.taskAlias?.[raw] ?? raw;
    if (!byTask.has(name)) byTask.set(name, []);
    byTask.get(name)!.push(q);
    if (section && !sectionOf.has(name)) sectionOf.set(name, section);
  }
  // Urutkan dari Dasar ke Mahir (stabil: urutan di dalam satu tahap tetap).
  for (const [name, list] of byTask) {
    if (list.some((q) => q.level)) byTask.set(name, [...list].sort((a, b) => levelOf(a) - levelOf(b)));
  }
  const task = (name: string): BankTask => {
    const questions = byTask.get(name)!;
    return { name, questions, leveled: questions.some((q) => q.level) };
  };
  const used = new Set<string>();
  const groups: BankGroup[] = [];
  for (const g of e.taskGroups ?? []) {
    const tasks = g.tasks.filter((t) => byTask.has(t)).map(task);
    tasks.forEach((t) => used.add(t.name));
    if (tasks.length) groups.push({ name: g.name, tasks });
  }
  // Tugas di luar taskGroups dikelompokkan menurut bagian ujian tempat ia pertama muncul.
  const rest = new Map<string, BankTask[]>();
  for (const name of byTask.keys()) {
    if (used.has(name)) continue;
    const g = e.taskGroups ? "Lainnya" : (sectionOf.get(name) ?? "Lainnya");
    if (!rest.has(g)) rest.set(g, []);
    rest.get(g)!.push(task(name));
  }
  for (const [name, tasks] of rest) groups.push({ name, tasks });
  return groups;
}

/**
 * Cuplikan singkat soal untuk daftar pilihan. Naskah audio tidak ditampilkan
 * (bisa membocorkan jawaban); bila perintahnya sama untuk banyak soal, yang
 * tampil panjang rekamannya agar tiap nomor tetap bisa dibedakan.
 */
/**
 * sharedPrompt / sharedPassage: perintah atau bacaan yang sama dipakai beberapa soal dalam tugas ini,
 * jadi bukan pembeda; tampilkan bagian lain (mis. pernyataan True/False) sebagai gantinya.
 */
/** Cuplikan soal urutan: jangan pakai item pertama (itu awal jawaban), ambil yang pertama menurut abjad. */
const orderPreview = (items: string[]) => {
  const sorted = [...items].sort((a, b) => a.localeCompare(b));
  return sorted[0] === items[0] ? (sorted[1] ?? "") : sorted[0];
};

export function preview(q: Question, sharedPrompt = false, sharedPassage = false) {
  const prompt = sharedPrompt ? "" : q.prompt;
  const audio = q.audio ? `Rekaman audio, ${q.audio.trim().split(/\s+/).length} kata` : "";
  const pick =
    (q.type === "speak" && !q.audio && q.text) ||
    (q.type === "gap" && q.text) ||
    (q.type === "order" && orderPreview(q.items)) ||
    (q.type === "type" && q.display) ||
    (!sharedPassage && q.passage) ||
    prompt ||
    q.passage ||
    audio ||
    q.prompt;
  const t = pick.replace(/\[\d+\]/g, "___").replace(/\s+/g, " ").trim();
  return t.length > 90 ? `${t.slice(0, 88)}…` : t;
}

// ---------- Skor per soal ----------

const KEY = "tutur:bank-soal:v1";
type Scores = Record<string, Record<string, number>>;
const EMPTY: Scores = {};
let cache: Scores | null = null;
const listeners = new Set<() => void>();

function read(): Scores {
  if (cache) return cache;
  try {
    cache = renameExamKeys(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Scores) ?? {};
  } catch {
    cache = {};
  }
  return cache;
}

/** Kunci soal: jenis tugas + nomor urut di dalamnya. */
export const bankKey = (task: string, n: number) => `${task}#${n + 1}`;

export function saveBankScore(exam: string, key: string, pct: number) {
  const all = read();
  cache = { ...all, [exam]: { ...all[exam], [key]: pct } };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* penyimpanan penuh atau diblokir: skor hanya berlaku di sesi ini */
  }
  listeners.forEach((l) => l());
}

export function useBankScores(exam: string) {
  const all = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
  return all[exam] ?? EMPTY[exam] ?? {};
}
