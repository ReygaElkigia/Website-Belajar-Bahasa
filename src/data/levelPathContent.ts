/** Isi satu tahap jalur per tingkat, dirakit saat build dari data yang sudah ada. */
import type { Language } from "./types";
import { unitsFor } from "./curriculum";
import { grammarGroups } from "./grammarPractice";
import { readingsFor } from "./readings";
import { examById, isFreeExam, questionCount } from "./exams";
import { kanjiIndex } from "./kanji";
import { LEVEL_INFO } from "./kanji/meta";
import { stagesFor, type LevelStage } from "./levelPaths";
import type { StageData } from "@/components/path/StageSteps";

export function stageContent(l: Language, stage: LevelStage): StageData {
  const lv = new Set<string>(stage.cefr);
  const first = stagesFor(l.slug)[0]?.id === stage.id;
  return {
    slug: l.slug,
    huruf: first ? { href: `/bahasa/${l.slug}/huruf/`, title: l.alphabet.title } : undefined,
    units: unitsFor(l.slug)
      .filter((u) => lv.has(u.level))
      .map((u) => ({ id: u.id, title: u.title, level: u.level })),
    kanji: stage.kanji
      ? { href: `/bahasa/${l.slug}/kanji/${stage.kanji}/`, label: LEVEL_INFO[stage.kanji].label, count: kanjiIndex[stage.kanji].length }
      : undefined,
    grammar: grammarGroups(l.slug)
      .filter((g) => lv.has(g.key))
      .flatMap((g) => g.topics.map((t) => ({ id: t.id, title: t.title, level: g.chip }))),
    readings: readingsFor(l.slug, l.name)
      .filter((r) => lv.has(r.level))
      .map((r) => ({ id: r.id, title: r.title, level: r.level })),
    exams: stage.exams
      .map((id) => examById[id])
      .filter(Boolean)
      .map((e) => ({
        id: e.id,
        name: e.name,
        total: questionCount(e) + (e.bank?.length ?? 0),
        free: isFreeExam(e.id),
      })),
  };
}
