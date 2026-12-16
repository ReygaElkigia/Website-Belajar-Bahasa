import type { TeachSlide } from "../languageIntro";
import { formulaParts, parseSentences, type Coach, type CoachFile } from "./types";
import arab from "./arab";
import hindi from "./hindi";
import inggris from "./inggris";
import italia from "./italia";
import jepang from "./jepang";
import jerman from "./jerman";
import korea from "./korea";
import mandarin from "./mandarin";
import prancis from "./prancis";
import rusia from "./rusia";
import spanyol from "./spanyol";
import thai from "./thai";

const FILES: Record<string, CoachFile> = { arab, hindi, inggris, italia, jepang, jerman, korea, mandarin, prancis, rusia, spanyol, thai };

export type { Coach };

/** Trik guru les untuk satu topik tata bahasa (A1–A2) atau satu slide Mengenal bahasa. */
export function coachFor(slug: string, kind: "intro" | "topics", title: string): Coach | undefined {
  return FILES[slug]?.[kind][title];
}

/**
 * Memastikan setiap trik menempel pada slide atau topik yang ada, agar salah
 * ketik judul tidak membuat trik diam-diam hilang. Dipanggil saat build.
 */
export function assertCoachTitles(slug: string, kind: "intro" | "topics", titles: string[]) {
  const have = new Set(titles);
  const lost = Object.keys(FILES[slug]?.[kind] ?? {}).filter((t) => !have.has(t));
  if (lost.length) throw new Error(`Trik guru les ${slug}/${kind} tanpa ${kind === "intro" ? "slide" : "topik"}: ${lost.join(", ")}`);
}

/** Slide "Trik guru les" sesudah penjelasan: pengandaian diucapkan Ikana, lalu rumus, langkah, dan bedah kalimat. */
export function coachSlide(title: string, c: Coach, where: string): TeachSlide {
  let parse;
  try {
    parse = c.parse ? parseSentences(c.parse) : undefined;
  } catch (e) {
    throw new Error(`Trik guru les "${title}" (${where}): ${(e as Error).message}`);
  }
  return {
    kicker: "Trik guru les",
    title,
    say: c.analogy,
    formula: c.formula ? formulaParts(c.formula) : undefined,
    steps: c.steps,
    parse,
    mood: "wink",
  };
}
