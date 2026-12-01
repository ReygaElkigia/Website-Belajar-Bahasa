// Romanisasi untuk data kalimat: pinyin bertanda nada, Revised Romanization
// Korea (dengan aturan bunyi utama), dan transliterasi Rusia gaya Tutur.

/* ---------- Pinyin: angka nada -> tanda nada ---------- */
const TONE = { a: "āáǎàa", e: "ēéěèe", i: "īíǐìi", o: "ōóǒòo", u: "ūúǔùu", ü: "ǖǘǚǜü" };

function syllable(s) {
  const m = /^([a-züv:]+?)([1-5])$/i.exec(s);
  if (!m) return s;
  let [, base, n] = m;
  base = base.replace(/u:|v/gi, "ü");
  const tone = Number(n) - 1;
  if (tone === 4) return base;
  const lower = base.toLowerCase();
  // Aturan letak tanda: a/e dulu; "ou" di o; selain itu vokal terakhir.
  let idx = lower.search(/[ae]/);
  if (idx < 0) idx = lower.indexOf("ou");
  if (idx < 0) {
    for (let i = lower.length - 1; i >= 0; i--) if ("iouü".includes(lower[i])) { idx = i; break; }
  }
  if (idx < 0) return base;
  const v = lower[idx];
  let mark = TONE[v][tone];
  if (base[idx] !== v) mark = mark.toUpperCase();
  return base.slice(0, idx) + mark + base.slice(idx + 1);
}

export function pinyin(numbered) {
  return numbered
    .replace(/([A-Za-zÜüv:]+[1-5])/g, (w) => w.replace(/[a-züv:]+?[1-5]/gi, syllable))
    .replace(/\s+([.,!?;:)])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- Korea: Revised Romanization ---------- */
const INI = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
const MED = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"];
// Bunyi akhir (dinetralkan) dan konsonan yang "pindah" bila diikuti ㅇ.
const FIN = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t", "ng", "t", "t", "k", "t", "p", "t"];
// ㅎ (dan ㄶ/ㅀ) tidak dibaca sebelum vokal: 좋은 -> joeun, 많이 -> mani.
const CARRY = [null, "g", "kk", "ks", "n", "nj", "n", "d", "r", "lg", "lm", "lb", "ls", "lt", "lp", "r", "m", "b", "bs", "s", "ss", null, "j", "ch", "k", "t", "p", ""];

export function hangul(text) {
  const out = [];
  const chars = [...text];
  for (let i = 0; i < chars.length; i++) {
    const code = chars[i].codePointAt(0) - 0xac00;
    if (code < 0 || code > 11171) {
      out.push(chars[i]);
      continue;
    }
    const ini = Math.floor(code / 588);
    const med = Math.floor((code % 588) / 28);
    let fin = code % 28;
    let onset = INI[ini];
    // Awal suku kata bisa sudah diubah oleh suku sebelumnya
    if (out.pendingOnset !== undefined) {
      onset = out.pendingOnset;
      out.pendingOnset = undefined;
    }
    let coda = FIN[fin];
    const next = chars[i + 1]?.codePointAt(0) - 0xac00;
    if (fin && next >= 0 && next <= 11171) {
      const nIni = Math.floor(next / 588);
      if (nIni === 11 && CARRY[fin] !== null) {
        // Konsonan akhir pindah ke suku berikutnya (liaison): 이름이 -> ireumi
        const c = CARRY[fin];
        coda = c.length > 1 && c !== "kk" && c !== "ss" && c !== "ch" ? c.slice(0, -1) : "";
        out.pendingOnset = c.length > 1 && c !== "kk" && c !== "ss" && c !== "ch" ? c.slice(-1) : c;
        if (coda === "r") coda = "l";
      } else if ((nIni === 2 || nIni === 6) && ["k", "t", "p"].includes(coda)) {
        // Nasalisasi: 합니다 -> hamnida
        coda = { k: "ng", t: "n", p: "m" }[coda];
      } else if (nIni === 5 && (coda === "l" || coda === "n")) {
        // ㄹ/ㄴ + ㄹ -> ll
        coda = "l";
        out.pendingOnset = "l";
      } else if (nIni === 5) {
        out.pendingOnset = "n";
      }
    }
    out.push(onset + MED[med] + coda);
  }
  return out.join("").replace(/\s+/g, " ").trim();
}

/* ---------- Rusia ---------- */
const RU = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n",
  о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "'",
  э: "e", ю: "yu", я: "ya",
};

export function russian(text) {
  let out = "";
  for (const ch of text) {
    const low = ch.toLowerCase();
    const r = RU[low];
    if (r === undefined) out += ch;
    else out += ch !== low && r ? r[0].toUpperCase() + r.slice(1) : r;
  }
  return out;
}
