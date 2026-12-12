import type { Language, Term } from "./types";
import { concepts, phraseConcepts, units, conceptById, unitById } from "./curriculum";

import inggris from "./languages/inggris";
import jepang from "./languages/jepang";
import korea from "./languages/korea";
import mandarin from "./languages/mandarin";
import arab from "./languages/arab";
import jerman from "./languages/jerman";
import prancis from "./languages/prancis";
import spanyol from "./languages/spanyol";
import rusia from "./languages/rusia";
import italia from "./languages/italia";
import thai from "./languages/thai";
import hindi from "./languages/hindi";
import { withPelafalan } from "./pelafalan";

export const languages: Language[] = [
  inggris,
  jepang,
  korea,
  mandarin,
  arab,
  jerman,
  prancis,
  spanyol,
  rusia,
  italia,
  thai,
  hindi,
].map(withPelafalan);

export const languageBySlug: Record<string, Language> = Object.fromEntries(
  languages.map((l) => [l.slug, l]),
);

export const getLanguage = (slug: string) => languageBySlug[slug];

export { concepts, phraseConcepts, units, conceptById, unitById };

export const challengeLabel: Record<Language["challenge"], string> = {
  1: "Ringan",
  2: "Sedang",
  3: "Menantang",
  4: "Berat",
};

export interface VocabRow {
  id: string;
  meaning: string;
  pos: string;
  term: Term;
}

export function unitVocab(lang: Language, unitId: string): VocabRow[] {
  return concepts
    .filter((c) => c.unit === unitId && lang.vocab[c.id])
    .map((c) => ({ id: c.id, meaning: c.word, pos: c.pos, term: lang.vocab[c.id] }));
}

export function unitPhrases(lang: Language, unitId: string) {
  return phraseConcepts
    .filter((p) => p.unit === unitId && lang.phrases[p.id])
    .map((p) => ({ id: p.id, meaning: p.text, term: lang.phrases[p.id] }));
}

export const totalWords = concepts.length * languages.length;

export { onlineLanguages } from "./onlineLanguages";
