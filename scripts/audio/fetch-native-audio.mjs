// Cari rekaman penutur asli (Lingua Libre, Wikimedia Commons) untuk kosakata Tutur.
//
// Langkah per bahasa:
// 1. Satu pencarian "LL-Qxx (kode)" untuk menentukan perekam yang paling banyak merekam.
// 2. Untuk setiap perekam teratas, cek langsung keberadaan berkas
//    "LL-Qxx (kode)-Perekam-kata.wav" (50 judul per permintaan).
// 3. Ambil URL, nama perekam, dan lisensi berkas terpilih.
//
// Hasil disimpan bertahap (bisa dilanjutkan bila terputus).
// Pemakaian: node scripts/audio/fetch-native-audio.mjs <keluaran.json> [slug ...]
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const [OUT, ...only] = process.argv.slice(2);
if (!OUT) throw new Error("Pemakaian: node fetch-native-audio.mjs <keluaran.json> [slug ...]");

const API = "https://commons.wikimedia.org/w/api.php";
const UA = "TuturBuild/1.0 (educational language-learning site; build script)";
const DELAY = 4000;

/** (kode ISO 639-3, Q-id Wikidata) seperti dipakai di nama berkas Lingua Libre. */
const LANGS = {
  inggris: ["eng", "Q1860"], jepang: ["jpn", "Q5287"], korea: ["kor", "Q9176"], mandarin: ["cmn", "Q9192"],
  arab: ["ara", "Q13955"], jerman: ["deu", "Q188"], prancis: ["fra", "Q150"], spanyol: ["spa", "Q1321"],
  rusia: ["rus", "Q7737"], italia: ["ita", "Q652"], thai: ["tha", "Q9217"], hindi: ["hin", "Q1568"],
};
const ARTICLES = {
  jerman: ["der ", "die ", "das "],
  prancis: ["le ", "la ", "les ", "l'"],
  spanyol: ["el ", "la ", "los ", "las ", "a la "],
  italia: ["il ", "lo ", "la ", "i ", "gli ", "le ", "l'", "a "],
  inggris: ["to "],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// POST, bukan GET: 50 judul berkas beraksara Kiril/Devanagari/Thai bisa membuat
// URL melewati batas panjang dan server membalas halaman galat HTML.
async function api(params) {
  const form = new URLSearchParams({ ...params, format: "json", formatversion: "2", maxlag: "5" });
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const res = await fetch(API, { method: "POST", body: form, headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" } });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      const body = await res.json();
      if (body.error?.code === "maxlag") throw new Error("maxlag");
      await sleep(DELAY);
      return body;
    } catch (e) {
      const wait = 30_000 * (attempt + 1);
      console.log(`  ulang dalam ${wait / 1000}s (${String(e.message).slice(0, 80)})`);
      await sleep(wait);
    }
  }
  throw new Error("API gagal berulang kali");
}

/** Kosakata dari berkas bahasa: baris "kunci | kata | romanisasi | catatan". */
function parseVocab(slug) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "languages", `${slug}.ts`), "utf8");
  const block = src.split("vocab: `")[1].split("`")[0];
  const out = {};
  for (const raw of block.trim().split(/\r?\n/)) {
    const parts = raw.split("|").map((s) => s.trim());
    if (parts.length < 2 || !parts[0] || parts[0].startsWith("#")) continue;
    out[parts[0]] = { word: parts[1], note: parts[3] ?? "" };
  }
  return out;
}

function variants(slug, word, note) {
  const first = word.split(" / ")[0].trim();
  const vs = [first];
  const low = first.toLowerCase();
  for (const art of ARTICLES[slug] ?? []) if (low.startsWith(art)) vs.push(first.slice(art.length));
  if (slug === "jepang" && note) {
    const kana = note.split(/[;,]/)[0].trim();
    if (kana && /^[぀-ヿ〜ー]+$/.test(kana)) vs.push(kana);
  }
  if (slug === "rusia" && first.includes("ё")) vs.push(first.replace(/ё/g, "е"));
  return [...new Set(vs.map((v) => v.trim()).filter((v) => v && !v.includes("/")))];
}

async function topSpeakers(code, qid) {
  const d = await api({ action: "query", list: "search", srsearch: `"LL-${qid} (${code})"`, srnamespace: "6", srlimit: "500", srprop: "" });
  const re = new RegExp(`^File:LL-${qid} \\(${code}\\)-(.+?)-.+\\.(wav|ogg|mp3|flac)$`);
  const count = new Map();
  for (const hit of d.query?.search ?? []) {
    const m = re.exec(hit.title);
    if (m) count.set(m[1], (count.get(m[1]) ?? 0) + 1);
  }
  return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([s]) => s);
}

async function existing(titles) {
  const found = new Set();
  for (let i = 0; i < titles.length; i += 50) {
    const d = await api({ action: "query", titles: titles.slice(i, i + 50).join("|") });
    for (const p of d.query?.pages ?? []) if (!p.missing && !p.invalid) found.add(p.title);
  }
  return found;
}

async function fileInfo(titles) {
  const info = {};
  for (let i = 0; i < titles.length; i += 50) {
    const d = await api({
      action: "query",
      titles: titles.slice(i, i + 50).join("|"),
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl",
    });
    for (const p of d.query?.pages ?? []) {
      const ii = p.imageinfo?.[0] ?? {};
      const meta = ii.extmetadata ?? {};
      info[p.title] = {
        url: ii.url,
        page: ii.descriptionurl,
        artist: String(meta.Artist?.value ?? "").replace(/<[^>]+>/g, "").trim(),
        license: meta.LicenseShortName?.value ?? "",
        licenseUrl: meta.LicenseUrl?.value ?? "",
      };
    }
  }
  return info;
}

const result = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
for (const [slug, [code, qid]] of Object.entries(LANGS)) {
  if (only.length && !only.includes(slug)) continue;
  if (result[slug]?._done) {
    console.log(`${slug}: sudah ada, lewati`);
    continue;
  }
  console.log(`== ${slug} (${code})`);
  const speakers = await topSpeakers(code, qid);
  console.log(`  perekam teratas: ${speakers.join(", ") || "-"}`);
  const vocab = parseVocab(slug);
  const remaining = new Map(Object.entries(vocab));
  const chosen = {};
  for (const sp of speakers) {
    if (!remaining.size) break;
    const cand = new Map();
    for (const [key, { word, note }] of remaining) {
      for (const v of variants(slug, word, note)) cand.set(`File:LL-${qid} (${code})-${sp}-${v}.wav`, [key, v]);
    }
    const found = await existing([...cand.keys()]);
    let added = 0;
    for (const title of found) {
      const [key, v] = cand.get(title);
      if (remaining.has(key)) {
        chosen[key] = { title, word: v };
        remaining.delete(key);
        added++;
      }
    }
    console.log(`  ${sp}: +${added} (sisa ${remaining.size})`);
  }
  const info = Object.keys(chosen).length ? await fileInfo(Object.values(chosen).map((c) => c.title)) : {};
  const out = { _qid: qid, _code: code };
  for (const [key, c] of Object.entries(chosen)) {
    const meta = info[c.title] ?? {};
    if (meta.url) out[key] = { file: c.title.replace(/^File:/, ""), word: c.word, ...meta };
  }
  out._done = true;
  result[slug] = out;
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  console.log(`  selesai: ${Object.keys(out).length - 3} dari ${Object.keys(vocab).length} kata punya rekaman asli`);
}
console.log("SELESAI");
