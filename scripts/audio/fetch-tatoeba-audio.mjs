// Lengkapi rekaman penutur asli dari Tatoeba: kalimat beraudio yang isinya
// persis sama dengan satu kosakata Tutur (kata tunggal atau ungkapan pendek
// seperti "ไป" atau "ขอบคุณครับ").
//
// Dipakai untuk bahasa yang rekamannya di Wikimedia Commons sudah habis
// dicocokkan (Thai). Rekaman yang sudah ada tidak diganti. Hanya audio
// berlisensi bebas (CC BY / CC0) yang diambil; URL-nya langsung ke
// audio.tatoeba.org sehingga build-audio-index.mjs menyimpannya utuh.
//
// Pemakaian: node scripts/audio/fetch-tatoeba-audio.mjs <hasil-fetch.json> [slug ...]
// lalu jalankan build-audio-index.mjs seperti biasa.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const [OUT, ...only] = process.argv.slice(2);
if (!OUT) throw new Error("Pemakaian: node fetch-tatoeba-audio.mjs <hasil-fetch.json> [slug ...]");

const API = "https://api.tatoeba.org/unstable/sentences";
const UA = "TuturBuild/1.0 (educational language-learning site; build script)";
const LANG = { thai: "tha", hindi: "hin" };
/** Bahasa tanpa spasi antarkata: spasi diabaikan saat membandingkan. */
const NO_SPACE = new Set(["thai"]);
const FREE = /^(CC0|CC BY(?!-NC)(?!-ND)|CC-BY(?!-NC))/i;
const LICENSE_URL = {
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Semua kalimat beraudio satu bahasa, disimpan di .tmp/tatoeba-<kode>.json. */
async function sentences(code) {
  const file = path.join(ROOT, ".tmp", `tatoeba-${code}.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  const all = [];
  let url = `${API}?${new URLSearchParams({ lang: code, has_audio: "yes", is_unapproved: "no", sort: "words", limit: "100", showtrans: "none", include: "audios" })}`;
  while (url) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`Tatoeba HTTP ${res.status}`);
    const body = await res.json();
    all.push(...body.data);
    url = body.paging?.has_next ? body.paging.next : null;
    console.log(`  ${code}: ${all.length}/${body.paging?.total ?? "?"}`);
    await sleep(1500);
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(all));
  return all;
}

function norm(s, slug) {
  const t = s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[.,!?¿¡;:"'«»“”„()…।]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return NO_SPACE.has(slug) ? t.replace(/\s/g, "") : t;
}

/** Kosakata: baris "kunci | kata | romanisasi | catatan". */
function vocab(slug) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "languages", `${slug}.ts`), "utf8");
  const block = src.split("vocab: `")[1].split("`")[0];
  const out = {};
  for (const raw of block.trim().split(/\r?\n/)) {
    const parts = raw.split("|").map((s) => s.trim());
    if (parts.length < 2 || !parts[0] || parts[0].startsWith("#")) continue;
    out[parts[0]] = parts[1];
  }
  return out;
}

const result = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
for (const [slug, code] of Object.entries(LANG)) {
  if (only.length && !only.includes(slug)) continue;
  console.log(`== ${slug}`);
  const prev = result[slug] ?? {};
  const index = new Map();
  for (const s of await sentences(code)) {
    const audio = (s.audios ?? []).find((a) => FREE.test(a.license ?? ""));
    if (!audio) continue;
    const k = norm(s.text, slug);
    if (!k) continue;
    if (!index.has(k)) index.set(k, []);
    index.get(k).push({ s, audio });
  }

  const out = { ...prev };
  let added = 0;
  for (const [key, full] of Object.entries(vocab(slug))) {
    if (prev[key]?.url) continue;
    const first = full.split(" / ")[0].trim();
    const forms = [first, first.replace(/\s*\(.*?\)\s*/g, " ").trim()].filter(Boolean);
    for (const f of new Set(forms)) {
      // Ucapan datar ("ไป") lebih cocok daripada seruan ("ไป!").
      const cands = (index.get(norm(f, slug)) ?? []).sort((a, b) => Number(/[!?]/.test(a.s.text)) - Number(/[!?]/.test(b.s.text)));
      if (!cands.length) continue;
      const { s, audio } = cands[0];
      out[key] = {
        file: `Tatoeba #${s.id}`,
        word: s.text,
        url: `https://audio.tatoeba.org/sentences/${code}/${s.id}.mp3`,
        page: `https://tatoeba.org/sentences/show/${s.id}`,
        artist: audio.author,
        license: audio.license,
        licenseUrl: LICENSE_URL[audio.license] ?? "",
      };
      added++;
      break;
    }
  }
  out._done = true;
  result[slug] = out;
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  const total = Object.keys(out).filter((k) => !k.startsWith("_")).length;
  console.log(`  ${slug}: +${added} dari Tatoeba, total ${total}`);
}
console.log("SELESAI");
