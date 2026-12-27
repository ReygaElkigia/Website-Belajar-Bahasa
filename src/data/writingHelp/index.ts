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
import { STEPS } from "./steps";

/**
 * Bantuan menulis per tugas. Dipakai di server; halaman hanya mengirim frasa
 * bahasa yang dibuka.
 */
const FRAMES: Record<string, string> = { arab, hindi, inggris, italia, jepang, jerman, korea, mandarin, prancis, rusia, spanyol, thai };

/** Bagian yang diisi sendiri di dalam frasa. */
export { GAP } from "./gap";
export { MODEL_GIST } from "./steps";

export interface Phrase {
  text: string;
  roman?: string;
  meaning: string;
  note?: string;
}

export interface WriteStep {
  title: string;
  ask: string;
  phrases: Phrase[];
}

/** Langkah keenam tugas untuk satu bahasa, urutannya sama dengan TASKS di writingPractice.ts. */
export function writingSteps(slug: string): WriteStep[][] {
  const lines = (FRAMES[slug] ?? "")
    .trim()
    .split("\n")
    .map((l) => l.split("|").map((x) => x.trim()));
  let k = 0;
  return STEPS.map((task) =>
    task.map((s) => ({
      title: s.title,
      ask: s.ask,
      phrases: s.gloss.map((meaning) => {
        const [text, roman, note] = lines[k++] ?? [];
        return { text, meaning, ...(roman && { roman }), ...(note && { note }) };
      }),
    })),
  );
}
