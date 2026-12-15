/**
 * Latihan berbicara per bahasa: frasa tambahan dan dialog Percakapan unit A1–C2.
 * Hanya dipakai halaman server (pelajaran, unit, Buku pelajaran) agar tidak
 * ikut termuat di komponen klien yang memuat semua bahasa, seperti Kamus.
 */

import type { Language, Term } from "../types";
import { unitPhrases } from "..";
import type { DialogPack } from "@/lib/lessons";
import { dialogLineId, dialogScripts, extraPhrases } from "./script";
import { LATIN, parseSpoken, type SpokenLine } from "./parse";
import inggris from "./inggris";
import jepang from "./jepang";
import korea from "./korea";
import mandarin from "./mandarin";
import arab from "./arab";
import jerman from "./jerman";
import prancis from "./prancis";
import spanyol from "./spanyol";
import rusia from "./rusia";
import italia from "./italia";
import thai from "./thai";
import hindi from "./hindi";
import inggrisL from "./lanjut/inggris";
import jepangL from "./lanjut/jepang";
import koreaL from "./lanjut/korea";
import mandarinL from "./lanjut/mandarin";
import arabL from "./lanjut/arab";
import jermanL from "./lanjut/jerman";
import prancisL from "./lanjut/prancis";
import spanyolL from "./lanjut/spanyol";
import rusiaL from "./lanjut/rusia";
import italiaL from "./lanjut/italia";
import thaiL from "./lanjut/thai";
import hindiL from "./lanjut/hindi";

/** Terjemahan A1–B1 dan B2–C2 per bahasa (B2–C2 di ./lanjut). */
const FILES: Record<string, string[]> = {
  inggris: [inggris, inggrisL],
  jepang: [jepang, jepangL],
  korea: [korea, koreaL],
  mandarin: [mandarin, mandarinL],
  arab: [arab, arabL],
  jerman: [jerman, jermanL],
  prancis: [prancis, prancisL],
  spanyol: [spanyol, spanyolL],
  rusia: [rusia, rusiaL],
  italia: [italia, italiaL],
  thai: [thai, thaiL],
  hindi: [hindi, hindiL],
};

const parsed = new Map<string, Record<string, SpokenLine>>();
function rows(slug: string) {
  if (!parsed.has(slug)) parsed.set(slug, Object.assign({}, ...(FILES[slug] ?? []).map(parseSpoken)));
  return parsed.get(slug)!;
}

/** Baris terjemahan sebagai Term: kolom ke-3 menjadi romanisasi atau cara baca. */
function term(slug: string, r: SpokenLine): Term {
  return LATIN.has(slug) ? { word: r.text, baca: r.reading } : { word: r.text, roman: r.reading };
}

/** Frasa unit: frasa inti lalu frasa tambahan latihan berbicara. */
export function unitPhrasesAll(lang: Language, unitId: string): { id: string; meaning: string; term: Term }[] {
  const t = rows(lang.slug);
  const extra = extraPhrases
    .filter((p) => p.unit === unitId && t[p.id])
    .map((p) => ({ id: p.id, meaning: t[p.id].meaning ?? p.text, term: term(lang.slug, t[p.id]) }));
  return [...unitPhrases(lang, unitId), ...extra];
}

/** Dialog Percakapan unit ini; undefined bila belum ada atau terjemahannya belum lengkap. */
export function dialogFor(lang: Language, unitId: string): DialogPack | undefined {
  const s = dialogScripts.find((d) => d.unit === unitId);
  if (!s) return undefined;
  const t = rows(lang.slug);
  const lines = s.lines.map((l, i) => {
    const id = dialogLineId(unitId, i);
    const r = t[id];
    if (!r) return null;
    const tm = term(lang.slug, r);
    return { id, who: l.who, word: tm.word, roman: tm.roman, baca: tm.baca, meaning: r.meaning ?? l.text, kind: "phrase" as const };
  });
  if (lines.some((l) => !l)) return undefined;
  return { title: s.title, partner: s.partner, ...(s.you ? { you: s.you } : {}), scene: s.scene, lines: lines as DialogPack["lines"] };
}
