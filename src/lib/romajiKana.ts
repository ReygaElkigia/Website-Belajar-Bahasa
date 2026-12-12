/**
 * Romaji Hepburn (dengan makron) ke hiragana, untuk memberi suara perangkat
 * bacaan yang pasti. Mengembalikan null bila ada bagian yang tidak bisa diubah,
 * sehingga pemanggil tetap memakai teks asli.
 */

export const TABLE: Record<string, string> = {
  a: "あ", i: "い", u: "う", e: "え", o: "お",
  ka: "か", ki: "き", ku: "く", ke: "け", ko: "こ", kya: "きゃ", kyu: "きゅ", kyo: "きょ",
  ga: "が", gi: "ぎ", gu: "ぐ", ge: "げ", go: "ご", gya: "ぎゃ", gyu: "ぎゅ", gyo: "ぎょ",
  sa: "さ", shi: "し", su: "す", se: "せ", so: "そ", sha: "しゃ", shu: "しゅ", sho: "しょ", she: "しぇ", si: "し",
  za: "ざ", ji: "じ", zu: "ず", ze: "ぜ", zo: "ぞ", ja: "じゃ", ju: "じゅ", jo: "じょ", je: "じぇ", zi: "じ",
  ta: "た", chi: "ち", tsu: "つ", te: "て", to: "と", cha: "ちゃ", chu: "ちゅ", cho: "ちょ", che: "ちぇ", ti: "てぃ", tu: "とぅ",
  da: "だ", di: "でぃ", du: "どぅ", de: "で", do: "ど", dzu: "づ",
  na: "な", ni: "に", nu: "ぬ", ne: "ね", no: "の", nya: "にゃ", nyu: "にゅ", nyo: "にょ",
  ha: "は", hi: "ひ", fu: "ふ", he: "へ", ho: "ほ", hya: "ひゃ", hyu: "ひゅ", hyo: "ひょ", hu: "ふ",
  fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ",
  ba: "ば", bi: "び", bu: "ぶ", be: "べ", bo: "ぼ", bya: "びゃ", byu: "びゅ", byo: "びょ",
  pa: "ぱ", pi: "ぴ", pu: "ぷ", pe: "ぺ", po: "ぽ", pya: "ぴゃ", pyu: "ぴゅ", pyo: "ぴょ",
  ma: "ま", mi: "み", mu: "む", me: "め", mo: "も", mya: "みゃ", myu: "みゅ", myo: "みょ",
  ya: "や", yu: "ゆ", yo: "よ",
  ra: "ら", ri: "り", ru: "る", re: "れ", ro: "ろ", rya: "りゃ", ryu: "りゅ", ryo: "りょ",
  wa: "わ", wo: "を", we: "うぇ", wi: "うぃ",
  va: "ゔぁ", vi: "ゔぃ", vu: "ゔ", ve: "ゔぇ", vo: "ゔぉ",
};

/** Vokal panjang: ō/ū ditulis seperti ejaan Jepang (おう, うう), lainnya dengan tanda ー. */
const LONG: Record<string, [string, string]> = { ā: ["a", "ー"], ī: ["i", "ー"], ū: ["u", "う"], ē: ["e", "ー"], ō: ["o", "う"], â: ["a", "ー"], î: ["i", "ー"], û: ["u", "う"], ê: ["e", "ー"], ô: ["o", "う"] };

const PUNCT: Record<string, string> = { ",": "、", ".": "。", "?": "？", "!": "！", ";": "、", ":": "、", "…": "…", "—": "、", "–": "、" };

/** Partikel yang berdiri sendiri ditulis seperti ejaan Jepang agar suara perangkat memenggal kalimat dengan benar. */
const PARTICLE: Record<string, string> = { wa: "は", e: "へ", o: "を" };

export function romajiToKana(input: string): string | null {
  const s0 = input.toLowerCase().replace(/["“”«»「」『』()（）]/g, "").replace(/[‘’]/g, "'").trim();
  const words = s0.split(/(\s+|[,.?!;:…—–])/);
  // Kalimat (lebih dari satu kata): partikel tunggal diganti ejaan aslinya.
  if (words.filter((w) => /[a-zāīūēō]/.test(w)).length > 1) {
    const parts: string[] = [];
    for (const w of words) {
      if (PARTICLE[w]) parts.push(PARTICLE[w]);
      else if (/^\s+$/.test(w) || w === "") continue;
      else {
        const k = romajiToKanaWord(w);
        if (k === null) return null;
        parts.push(k);
      }
    }
    return parts.join("");
  }
  return romajiToKanaWord(s0);
}

function romajiToKanaWord(s: string): string | null {
  let out = "";
  let i = 0;
  const vowel = (c: string) => "aiueo".includes(c);
  while (i < s.length) {
    const c = s[i];
    if (c === " " || c === "-" || c === "'") {
      i++;
      continue;
    }
    if (PUNCT[c]) {
      out += PUNCT[c];
      i++;
      continue;
    }
    if (/[0-9]/.test(c)) return null;
    // Vokal panjang bermakron
    if (LONG[c]) {
      const [v, ext] = LONG[c];
      out += TABLE[v] + ext;
      i++;
      continue;
    }
    // n sebelum konsonan, apostrof, atau akhir kata menjadi ん
    if (c === "n") {
      const nx = s[i + 1];
      if (nx === undefined || nx === " " || nx === "'" || nx === "-" || PUNCT[nx] || (!vowel(nx) && nx !== "y" && !LONG[nx])) {
        out += "ん";
        i += nx === "'" ? 2 : 1;
        continue;
      }
    }
    // Konsonan ganda menjadi っ (kecuali nn yang sudah ditangani)
    const nx = s[i + 1];
    if (nx === c && !vowel(c) && c !== "n") {
      out += "っ";
      i++;
      continue;
    }
    if (c === "t" && s.startsWith("tch", i)) {
      out += "っ";
      i++;
      continue;
    }
    // Cocokkan suku kata terpanjang (3, 2, lalu 1 huruf); makron di posisi vokal diperlakukan sebagai vokal panjang
    let hit = false;
    for (const len of [3, 2, 1]) {
      const chunk = s.slice(i, i + len);
      const last = chunk[chunk.length - 1];
      if (LONG[last]) {
        const base = chunk.slice(0, -1) + LONG[last][0];
        if (TABLE[base]) {
          out += TABLE[base] + LONG[last][1];
          i += len;
          hit = true;
          break;
        }
      }
      if (TABLE[chunk]) {
        out += TABLE[chunk];
        i += len;
        hit = true;
        break;
      }
    }
    if (!hit) return null;
  }
  return out;
}

/** Teks mengandung kanji (yang bacaannya bisa salah ditebak suara perangkat)? */
export const hasKanji = (s: string) => /[㐀-䶿一-鿿々]/.test(s);
