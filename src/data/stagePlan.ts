/**
 * Pembagian materi per tingkat yang dipakai bersama oleh Buku pelajaran dan
 * Jalur, supaya urutan keduanya sama.
 */

import { grammarGroups, type GrammarTopic } from "@/data/grammarPractice";
import type { Unit } from "@/data/types";

/**
 * Topik tata bahasa per unit di satu tingkat: topik yang terikat ke unit masuk
 * unit itu; sisanya dibagi rata ke unit-unit tingkat itu secara berurutan.
 */
export function grammarByUnit(slug: string, all: Unit[], cefr: readonly string[]): Map<string, GrammarTopic[]> {
  const lv = new Set<string>(cefr);
  const units = all.filter((u) => lv.has(u.level));
  const unitIds = new Set<string>(units.map((u) => u.id));
  const byUnit = new Map<string, GrammarTopic[]>(units.map((u) => [u.id, []]));
  if (!units.length) return byUnit;
  const topics = grammarGroups(slug)
    .filter((g) => lv.has(g.key))
    .flatMap((g) => g.topics);
  const loose = topics.filter((t) => !(t.unit && unitIds.has(t.unit.id)));
  topics.filter((t) => t.unit && unitIds.has(t.unit.id)).forEach((t) => byUnit.get(t.unit!.id)!.push(t));
  loose.forEach((t, i) => byUnit.get(units[Math.min(units.length - 1, Math.floor((i * units.length) / loose.length))].id)!.push(t));
  return byUnit;
}
