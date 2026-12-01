import { getLanguage } from "./index";
import { grammarB1For } from "./grammarB1";
import { advancedGrammarLevels, grammarAdvancedFor } from "./grammarAdvanced";
import { readingsFor } from "./readings";
import { mediaFor } from "./media";
import { hasKanji, romajiToKana } from "@/lib/romajiKana";

const KANA = /^[぀-ヿー・]+$/;

/** Bacaan kana dari catatan, bila catatan diawali kana murni (mis. "しんだん" atau "よん, juga し"). */
function noteKana(note?: string) {
  const first = note?.split(/[;,(（\s]/)[0]?.trim();
  return first && KANA.test(first) ? first : null;
}

/**
 * Peta teks Jepang (yang memuat kanji) ke bacaan hiragananya. Dipakai suara
 * perangkat agar tidak menebak bacaan kanji, mis. 一 (ichi) atau 十分 (juppun).
 * Dibangun saat build dari data romaji yang sama dengan yang tampil di layar.
 */
export function buildJaReadings() {
  const l = getLanguage("jepang");
  const map: Record<string, string> = { 日本語: "にほんご" };
  const missing: string[] = [];
  const add = (text: string | undefined, roman: string | undefined, note?: string) => {
    if (!text || !hasKanji(text) || map[text]) return;
    const kana = noteKana(note) ?? (roman ? romajiToKana(roman.split(" / ")[0]) : null);
    if (kana) map[text] = kana;
    else missing.push(text);
  };
  if (!l) return { map, missing };
  Object.values(l.vocab).forEach((t) => add(t.word, t.roman, t.note));
  Object.values(l.phrases).forEach((t) => add(t.word, t.roman));
  const grammar = [...l.grammar, ...grammarB1For(l.slug), ...advancedGrammarLevels(l.slug).flatMap((lv) => grammarAdvancedFor(l.slug, lv))];
  grammar.forEach((g) => g.examples.forEach((e) => add(e.text, e.roman)));
  readingsFor(l.slug, l.name).forEach((r) => r.sentences.forEach((s) => add(s.text, s.roman)));
  const media = mediaFor(l.slug);
  media?.scenes.forEach((sc) => sc.lines.forEach((ln) => add(ln.text, ln.roman)));
  media?.expressions.forEach((ex) => add(ex.text.split(" / ")[0], ex.roman));
  return { map, missing };
}
