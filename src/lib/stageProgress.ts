"use client";

import { PASS, type ProgressState } from "@/lib/progress";

export interface StageItem {
  id: string;
  title: string;
  level: string;
}

export interface StageExam {
  id: string;
  name: string;
  /** Jumlah soal di Bank soal ujian ini. */
  total: number;
  free: boolean;
}

export interface StageData {
  slug: string;
  huruf?: { href: string; title: string };
  units: StageItem[];
  kanji?: { href: string; label: string; count: number };
  grammar: StageItem[];
  readings: StageItem[];
  exams: StageExam[];
}

/** Item yang sudah selesai di satu tahap: unit lulus, topik tata bahasa dilatih, bacaan dikerjakan. */
export function stageDone(p: ProgressState, d: Pick<StageData, "slug" | "units" | "grammar" | "readings">) {
  const units = d.units.filter((u) => (p.done[d.slug]?.[u.id] ?? 0) >= PASS).length;
  const grammar = d.grammar.filter((g) => p.grammar?.[d.slug]?.[g.id]).length;
  const readings = d.readings.filter((r) => p.reads?.[d.slug]?.[r.id] !== undefined).length;
  const total = d.units.length + d.grammar.length + d.readings.length;
  return { units, grammar, readings, pct: total ? Math.round(((units + grammar + readings) / total) * 100) : 0 };
}
