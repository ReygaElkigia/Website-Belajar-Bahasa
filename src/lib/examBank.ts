"use client";

import { useSyncExternalStore } from "react";
import type { Exam, Question } from "@/data/exams/types";

/**
 * Bank soal: semua soal satu ujian (bagian latihan + bank tambahan) dikelompokkan
 * per jenis tugas, agar bisa dipilih satu per satu. Hasil tiap soal disimpan di
 * perangkat.
 */

export interface BankTask {
  name: string;
  questions: Question[];
}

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
  const used = new Set<string>();
  const groups: BankGroup[] = [];
  for (const g of e.taskGroups ?? []) {
    const tasks = g.tasks.filter((t) => byTask.has(t)).map((t) => ({ name: t, questions: byTask.get(t)! }));
    tasks.forEach((t) => used.add(t.name));
    if (tasks.length) groups.push({ name: g.name, tasks });
  }
  // Tugas di luar taskGroups dikelompokkan menurut bagian ujian tempat ia pertama muncul.
  const rest = new Map<string, BankTask[]>();
  for (const [name, questions] of byTask) {
    if (used.has(name)) continue;
    const g = e.taskGroups ? "Lainnya" : (sectionOf.get(name) ?? "Lainnya");
    if (!rest.has(g)) rest.set(g, []);
    rest.get(g)!.push({ name, questions });
  }
  for (const [name, tasks] of rest) groups.push({ name, tasks });
  return groups;
}

/**
 * Cuplikan singkat soal untuk daftar pilihan. Naskah audio tidak ditampilkan
 * (bisa membocorkan jawaban); bila perintahnya sama untuk banyak soal, yang
 * tampil panjang rekamannya agar tiap nomor tetap bisa dibedakan.
 */
export function preview(q: Question, sharedPrompt = false) {
  const prompt = sharedPrompt ? "" : q.prompt;
  const audio = q.audio ? `Rekaman audio, ${q.audio.trim().split(/\s+/).length} kata` : "";
  const pick =
    (q.type === "speak" && !q.audio && q.text) ||
    (q.type === "gap" && q.text) ||
    (q.type === "order" && q.items[0]) ||
    (q.type === "type" && q.display) ||
    q.passage ||
    prompt ||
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
    cache = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Scores;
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
