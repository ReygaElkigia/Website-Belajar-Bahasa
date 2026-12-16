import { getLanguage } from ".";
import { units } from "./curriculum";
import { examples } from "./define";
import { grammarB1For } from "./grammarB1";
import { ADVANCED_FOCUS, advancedGrammarLevels, grammarAdvancedFor } from "./grammarAdvanced";
import { DRILL_FILES } from "./grammarDrills";
import { parseDrill, type Drill } from "./grammarDrills/parse";
import type { Example, Grammar } from "./types";
import { assertCoachTitles, coachFor, type Coach } from "./coach";

/**
 * Semua topik tata bahasa satu bahasa, dikelompokkan per level, lengkap
 * dengan soal latihannya. Dipakai halaman Tata bahasa dan latihannya.
 */

export type GrammarGroupKey = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface GrammarTopic {
  /** Id stabil dari judul, dipakai di URL dan penyimpanan progres. */
  id: string;
  group: GrammarGroupKey;
  /** Unit jalur tempat pola ini pertama kali dipakai (topik A1–A2 baru). */
  unit?: { id: string; title: string };
  title: string;
  body: string;
  examples: Example[];
  drills: Drill[];
  /** Trik guru les (topik A1–A2): pengandaian, rumus, dan bedah kalimat. */
  coach?: Coach;
}

export interface GrammarGroup {
  key: GrammarGroupKey;
  chip: string;
  title: string;
  about: string;
  topics: GrammarTopic[];
}

const GROUP_INFO: Record<GrammarGroupKey, { chip: string; title: string; about: string }> = {
  A1: { chip: "A1", title: "Dasar", about: "Susunan kalimat, kata ganti, dan pola pertama yang akan kamu temui." },
  A2: { chip: "A2", title: "Kehidupan sehari-hari", about: "Pola untuk memesan, belanja, menanyakan arah, dan menceritakan kegiatanmu." },
  B1: { chip: "A2–B1", title: "Bercerita dan membandingkan", about: "Masa lalu, rencana, dan perbandingan. Kamu akan memakainya di unit Hobi sampai Cerita dan di bacaan bertingkat." },
  B2: { chip: "B2", title: "Tata bahasa B2", about: ADVANCED_FOCUS.B2 },
  C1: { chip: "C1", title: "Tata bahasa C1", about: ADVANCED_FOCUS.C1 },
  C2: { chip: "C2", title: "Tata bahasa C2", about: ADVANCED_FOCUS.C2 },
};

const slugify = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48)
    .replace(/-+$/, "") || "topik";

const cache = new Map<string, GrammarGroup[]>();

export function grammarGroups(slug: string): GrammarGroup[] {
  const hit = cache.get(slug);
  if (hit) return hit;
  const l = getLanguage(slug);
  if (!l) return [];
  const file = DRILL_FILES[slug];
  const unitOrder: string[] = units.map((u) => u.id);
  const extra = [...(file?.topics ?? [])].sort((a, b) => unitOrder.indexOf(a.unit) - unitOrder.indexOf(b.unit));
  const unitOf = (id: string) => units.find((u) => u.id === id);

  const used = new Set<string>();
  const make = (g: Grammar, group: GrammarGroupKey, unit?: string): GrammarTopic => {
    let id = slugify(g.title);
    for (let k = 2; used.has(id); k++) id = `${slugify(g.title)}-${k}`;
    used.add(id);
    const src = file?.drills[g.title] ?? "";
    const drills = src
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith("#"))
      .map((line) => {
        try {
          return parseDrill(line);
        } catch (e) {
          // Gagalkan build agar soal yang rusak tidak pernah tayang.
          throw new Error(`Soal tata bahasa ${slug} / "${g.title}": ${(e as Error).message}\n  ${line}`);
        }
      });
    const u = unit ? unitOf(unit) : undefined;
    const coach = coachFor(slug, "topics", g.title);
    return { id, group, unit: u ? { id: u.id, title: u.title } : undefined, title: g.title, body: g.body, examples: g.examples, drills, ...(coach ? { coach } : {}) };
  };
  const fromExtra = (t: (typeof extra)[number]) => make({ title: t.title, body: t.body, examples: examples(t.examples) }, unitOf(t.unit)?.level === "A1" ? "A1" : "A2", t.unit);

  const byGroup: Record<GrammarGroupKey, GrammarTopic[]> = {
    A1: [...l.grammar.map((g) => make(g, "A1")), ...extra.filter((t) => unitOf(t.unit)?.level === "A1").map(fromExtra)],
    A2: extra.filter((t) => unitOf(t.unit)?.level !== "A1").map(fromExtra),
    B1: grammarB1For(slug).map((g) => make(g, "B1")),
    B2: [],
    C1: [],
    C2: [],
  };
  for (const lv of advancedGrammarLevels(slug)) byGroup[lv] = grammarAdvancedFor(slug, lv).map((g) => make(g, lv));
  assertCoachTitles(slug, "topics", [...byGroup.A1, ...byGroup.A2].map((t) => t.title));

  const groups = (Object.keys(byGroup) as GrammarGroupKey[])
    .filter((k) => byGroup[k].length > 0)
    .map((k) => ({ key: k, ...GROUP_INFO[k], topics: byGroup[k] }));
  cache.set(slug, groups);
  return groups;
}

export function grammarTopics(slug: string): GrammarTopic[] {
  return grammarGroups(slug).flatMap((g) => g.topics);
}

/** Jumlah soal latihan tata bahasa satu bahasa. */
export function drillCount(slug: string) {
  return grammarTopics(slug).reduce((n, t) => n + t.drills.length, 0);
}
