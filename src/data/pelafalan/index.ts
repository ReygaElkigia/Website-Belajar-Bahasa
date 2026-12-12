import type { Language, Term } from "../types";
import inggris from "./inggris.json";
import prancis from "./prancis.json";
import jerman from "./jerman.json";
import spanyol from "./spanyol.json";
import italia from "./italia.json";

/**
 * Cara baca dengan ejaan Indonesia untuk bahasa beraksara Latin. Bahasa lain
 * sudah punya romanisasi (Term.roman). Konvensinya dijelaskan di legend.ts (ringan, aman untuk komponen klien).
 * Sumber: ditulis oleh Tutur mengikuti ucapan baku (lihat LEGEND untuk aksennya).
 */
type Guide = { vocab: Record<string, string>; phrases: Record<string, string> };

const GUIDES: Record<string, Guide> = { inggris, prancis, jerman, spanyol, italia };

export function withPelafalan(l: Language): Language {
  const g = GUIDES[l.slug];
  if (!g) return l;
  const add = (terms: Record<string, Term>, src: Record<string, string>) =>
    Object.fromEntries(Object.entries(terms).map(([id, t]) => [id, src[id] ? { ...t, baca: src[id] } : t]));
  return { ...l, vocab: add(l.vocab, g.vocab), phrases: add(l.phrases, g.phrases) };
}

export { LEGEND } from "./legend";
