import { TABLE } from "./romajiKana";

/**
 * Kana ke romaji Hepburn sederhana, untuk cara baca kanji (on'yomi dan kun'yomi).
 * Katakana diubah ke hiragana dulu; っ menggandakan konsonan berikutnya, ー dan
 * おう/うう ditulis dengan makron (ō, ū) seperti romaji di bagian lain situs.
 * Batas okurigana (.) dihormati: おも.う menjadi "omou", bukan "omō".
 */
const KANA: Record<string, string> = {};
for (const [roman, kana] of Object.entries(TABLE)) if (!(kana in KANA)) KANA[kana] = roman;
Object.assign(KANA, { ん: "n", ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o", ゃ: "ya", ゅ: "yu", ょ: "yo", ゐ: "i", ゑ: "e", ぢ: "ji", づ: "zu" });

const toHira = (s: string) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

const MACRON: Record<string, string> = { a: "ā", i: "ī", u: "ū", e: "ē", o: "ō" };

export function kanaToRomaji(input: string): string {
  return input
    .replace(/-/g, "")
    .split(".")
    .map((part) => convert(part).replace(/ou|oo/g, "ō").replace(/uu/g, "ū"))
    .join("");
}

function convert(input: string): string {
  const s = toHira(input);
  let out = "";
  let double = false;
  for (let i = 0; i < s.length; ) {
    const ch = s[i];
    if (ch === "っ") {
      double = true;
      i++;
      continue;
    }
    if (ch === "ー") {
      const v = out.match(/[aiueo]$/);
      if (v) out = out.slice(0, -1) + MACRON[v[0]];
      i++;
      continue;
    }
    const two = s.slice(i, i + 2);
    let r = KANA[two] ?? KANA[ch];
    const used = KANA[two] ? 2 : 1;
    if (r === undefined) {
      out += ch;
      i++;
      continue;
    }
    if (r === "n" && /^[aiueoy]/.test(KANA[s[i + 1]] ?? "")) r = "n'";
    if (double) {
      out += r.startsWith("ch") ? "t" : r[0];
      double = false;
    }
    out += r;
    i += used;
  }
  return out;
}
