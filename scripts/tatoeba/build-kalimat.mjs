// Membangun data "kalimat nyata" per bahasa dari ekspor Tatoeba (CC BY 2.0 FR).
// Pemakaian: node build-kalimat.mjs <folder-tatoeba-mentah> <vocab-dump.json> <folder-keluaran>
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { hangul, pinyin, russian } from "./romanize.mjs";

const [rawDir, dumpPath, outDir] = process.argv.slice(2).map((p) => path.resolve(p));
const dump = JSON.parse(fs.readFileSync(dumpPath, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

const CODE = {
  inggris: "eng", jepang: "jpn", korea: "kor", mandarin: "cmn", arab: "ara", jerman: "deu",
  prancis: "fra", spanyol: "spa", rusia: "rus", italia: "ita", thai: "tha", hindi: "hin",
};
/** Bahasa tanpa spasi antarkata: panjang diukur per karakter. */
const NO_SPACE = new Set(["jpn", "cmn", "tha"]);
/** Kalimat per unit: setengah jumlah kata unit, paling sedikit 10 dan paling banyak 20. */
const perUnit = (n) => Math.min(20, Math.max(10, Math.ceil(n / 2)));

async function eachLine(file, fn) {
  const rl = readline.createInterface({ input: fs.createReadStream(path.join(rawDir, file), "utf8"), crlfDelay: Infinity });
  for await (const line of rl) if (line) fn(line.split("\t"));
}

async function readLinks(file) {
  const m = new Map();
  if (!fs.existsSync(path.join(rawDir, file))) return m;
  await eachLine(file, ([a, b]) => {
    if (!m.has(a)) m.set(a, []);
    m.get(a).push(b);
  });
  return m;
}

const norm = (s) => s.toLocaleLowerCase().normalize("NFC");
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const words = (s) => s.trim().split(/\s+/).length;

// Kalimat bahasa Indonesia
const ind = new Map();
await eachLine("ind_sentences.tsv", ([id, , text]) => ind.set(id, text));
console.log("ind:", ind.size);
const indEng = await readLinks("ind-eng_links.tsv"); // ind -> eng[]

// Konsep per unit dan "kelangkaan" kata Indonesia (kata yang terlalu umum diberi bobot kecil)
const conceptUnit = new Map(dump.concepts.map((c) => [c.id, c.unit]));
const indWordRe = new Map(
  dump.concepts.map((c) => [c.id, new RegExp(`(^|[^\\p{L}])${escapeRe(norm(c.word))}(?=$|[^\\p{L}])`, "u")]),
);
const df = new Map();
for (const text of ind.values()) {
  const t = norm(text);
  for (const [id, re] of indWordRe) if (re.test(t)) df.set(id, (df.get(id) ?? 0) + 1);
}
const weight = (id) => 1 / Math.log2((df.get(id) ?? 0) + 2);

const ARTICLES = /^(der|die|das|ein|eine|le|la|les|l'|un|une|el|los|las|il|lo|gli|i|the|a|an|to)\s+/i;

/** Bentuk-bentuk kata sasaran yang dicari di kalimat. */
function forms(slug, term) {
  const out = new Set();
  const add = (w) => {
    w = w.trim().replace(ARTICLES, "").replace(/[!?.,。！？、]+$/u, "");
    if (w && w.length >= (NO_SPACE.has(CODE[slug]) ? 1 : 2)) out.add(norm(w));
  };
  for (const part of term.word.split(/[\/;,、]/)) add(part);
  // Bacaan kana di catatan bahasa Jepang (mis. "みず")
  if (slug === "jepang" && term.note) {
    const kana = term.note.split(/[;,\s]/)[0];
    if (/^[぀-ヿ]+$/.test(kana)) add(kana);
  }
  return [...out];
}

function targetMatcher(slug, f) {
  const code = CODE[slug];
  if (NO_SPACE.has(code) || code === "kor" || code === "ara" || code === "hin") {
    // Tanpa batas kata yang andal: cocokkan sebagai potongan teks (kata 1 huruf tidak dipakai).
    const min = code === "ara" || code === "hin" ? 3 : code === "cmn" ? 1 : 2;
    if ([...f].length < min) return null;
    return (t) => t.includes(f);
  }
  const re = new RegExp(`(^|[^\\p{L}])${escapeRe(f)}`, "u"); // awal kata: menangkap bentuk berimbuhan akhir
  return (t) => re.test(t);
}

const summary = {};
for (const lang of dump.languages) {
  const slug = lang.slug;
  const code = CODE[slug];
  const t0 = Date.now();

  // Pasangan langsung ind <-> L dan lewat bahasa Inggris
  const pairs = new Map(); // L_id -> { ind: ind_id, via: boolean }
  const direct = await readLinks(`ind-${code}_links.tsv`); // ind -> L[]
  for (const [i, ls] of direct) if (ind.has(i)) for (const l of ls) if (!pairs.has(l)) pairs.set(l, { ind: i, via: false });
  if (code !== "eng") {
    const engL = await readLinks(`eng-${code}_links.tsv`); // eng -> L[]
    for (const [i, engs] of indEng) {
      if (!ind.has(i)) continue;
      for (const e of engs) for (const l of engL.get(e) ?? []) if (!pairs.has(l)) pairs.set(l, { ind: i, via: true });
    }
  }

  // Teks kalimat sasaran yang dibutuhkan saja
  const text = new Map();
  await eachLine(`${code}_sentences.tsv`, ([id, , t]) => {
    if (pairs.has(id)) text.set(id, t);
  });

  // Transkripsi Tatoeba: furigana (Jepang) dan pinyin (Mandarin)
  const trans = new Map();
  if ((code === "jpn" || code === "cmn") && fs.existsSync(path.join(rawDir, `${code}_transcriptions.tsv`))) {
    await eachLine(`${code}_transcriptions.tsv`, ([id, , script, , tr]) => {
      if (!text.has(id) || !tr) return;
      if ((code === "jpn" && script === "Hrkt") || (code === "cmn" && script === "Latn")) trans.set(id, tr);
    });
  }
  const reading = (id, t) => {
    if (code === "jpn") return { f: trans.get(id) };
    if (code === "cmn") return { r: trans.has(id) ? pinyin(trans.get(id)) : undefined };
    if (code === "kor") return { r: hangul(t) };
    if (code === "rus") return { r: russian(t) };
    return {};
  };

  // Penanda kata per konsep
  const matchers = [];
  for (const c of dump.concepts) {
    const term = lang.vocab[c.id];
    if (!term) continue;
    const ms = forms(slug, term).map((f) => targetMatcher(slug, f)).filter(Boolean);
    matchers.push({ id: c.id, unit: c.unit, ms, ind: indWordRe.get(c.id) });
  }

  const seen = new Set();
  const byUnit = {};
  for (const [lid, p] of pairs) {
    const t = text.get(lid);
    const it = ind.get(p.ind);
    if (!t || !it) continue;
    // Panjang yang wajar untuk pelajar
    if (NO_SPACE.has(code) ? [...t].length > 24 : words(t) > 10 || t.length > 72) continue;
    if (words(it) > 12 || it.length > 80) continue;
    if (/[<>{}\[\]#@]|https?:/.test(t + it)) continue;
    const key = norm(t).replace(/[\s.!?。！？]+/gu, "");
    if (seen.has(key)) continue;

    const nt = norm(t);
    const ni = norm(it);
    const scores = {};
    const keys = {};
    for (const m of matchers) {
      const tHit = m.ms.some((fn) => fn(nt));
      const iHit = m.ind.test(ni);
      if (!tHit && !iHit) continue;
      // Kedua sisi cocok = paling kuat. Satu sisi saja hanya untuk pasangan langsung.
      const s = (tHit && iHit ? 3 : tHit ? 1 : p.via ? 0 : 0.8) * weight(m.id);
      if (s <= 0) continue;
      scores[m.unit] = (scores[m.unit] ?? 0) + s;
      (keys[m.unit] ??= []).push(m.id);
    }
    const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
    if (!best || best[1] < 0.12) continue;
    seen.add(key);
    const [unit, score] = best;
    (byUnit[unit] ??= []).push({
      id: Number(lid),
      t,
      ...reading(lid, t),
      ind: it,
      iid: Number(p.ind),
      via: p.via || undefined,
      k: keys[unit],
      s: score + (p.via ? 0 : 0.25) - (NO_SPACE.has(code) ? [...t].length / 60 : words(t) / 25),
    });
  }

  const unitOut = {};
  let total = 0;
  for (const u of dump.units) {
    const nWords = dump.concepts.filter((c) => c.unit === u.id).length;
    const list = (byUnit[u.id] ?? []).sort((a, b) => b.s - a.s).slice(0, perUnit(nWords));
    if (!list.length) continue;
    unitOut[u.id] = list.map(({ s, ...rest }) => rest);
    total += list.length;
  }
  const data = {
    sumber: "Tatoeba",
    url: "https://tatoeba.org",
    lisensi: "CC BY 2.0 FR",
    lisensiUrl: "https://creativecommons.org/licenses/by/2.0/fr/",
    dibuat: new Date().toISOString().slice(0, 10),
    unit: unitOut,
  };
  fs.writeFileSync(path.join(outDir, `${slug}.json`), JSON.stringify(data));
  summary[slug] = {
    pasangan: pairs.size,
    langsung: [...pairs.values()].filter((p) => !p.via).length,
    dipilih: total,
    unit: Object.keys(unitOut).length,
    kb: Math.round(fs.statSync(path.join(outDir, `${slug}.json`)).size / 1024),
    detik: ((Date.now() - t0) / 1000).toFixed(1),
  };
  console.log(slug, JSON.stringify(summary[slug]));
}
fs.writeFileSync(path.join(outDir, "_ringkasan.json"), JSON.stringify(summary, null, 1));
