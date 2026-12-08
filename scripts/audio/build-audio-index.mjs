// Ubah hasil fetch-native-audio.mjs menjadi data situs:
//
// - public/audio/<kode-tts>.json : { teks_kata: "a/ab/Nama_berkas.wav" }
//   satu berkas kecil per bahasa, dimuat tombol dengar hanya untuk bahasa yang dibuka.
// - src/data/audio-credits.json  : { slug: { id_konsep: { word, file, page, artist, license, licenseUrl } } }
//   untuk penanda "Penutur asli" dan halaman Kredit (atribusi CC BY / CC BY-SA).
//
// Pemakaian: node scripts/audio/build-audio-index.mjs <hasil-fetch.json>
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const raw = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const PREFIX = "https://upload.wikimedia.org/wikipedia/commons/";

function language(slug) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "languages", `${slug}.ts`), "utf8");
  const tts = /tts: "([^"]+)"/.exec(src)[1];
  const block = src.split("vocab: `")[1].split("`")[0];
  const words = {};
  for (const line of block.trim().split(/\r?\n/)) {
    const parts = line.split("|").map((s) => s.trim());
    if (parts.length >= 2 && parts[0] && !parts[0].startsWith("#")) words[parts[0]] = parts[1];
  }
  return { tts, words };
}

const outDir = path.join(ROOT, "public", "audio");
fs.mkdirSync(outDir, { recursive: true });
// Bahasa yang tidak ada di hasil-fetch dibiarkan seperti sebelumnya, sehingga
// satu bahasa bisa dibangun ulang tanpa menyentuh yang lain.
const creditsFile = path.join(ROOT, "src", "data", "audio-credits.json");
const credits = fs.existsSync(creditsFile) ? JSON.parse(fs.readFileSync(creditsFile, "utf8")) : {};
let total = 0;

for (const [slug, entries] of Object.entries(raw)) {
  const { tts, words } = language(slug);
  const idx = {};
  const cred = {};
  for (const [key, e] of Object.entries(entries)) {
    if (key.startsWith("_") || !e?.url?.startsWith("https://") || !words[key]) continue;
    // Jalur tanpa parameter pelacak (?utm_source=...). Berkas Commons disimpan
    // relatif (speech.ts menambah salinan MP3-nya); sumber lain (Tatoeba) utuh.
    const url = e.url.split("?")[0];
    const file = url.startsWith(PREFIX) ? url.slice(PREFIX.length) : url;
    const full = words[key];
    // Tombol dengar memanggil kata lengkap atau bagian pertama sebelum " / ".
    for (const text of new Set([full, full.split(" / ")[0].trim()])) idx[text] = file;
    const c = Object.fromEntries(["word", "file", "page", "artist", "license", "licenseUrl"].map((k) => [k, e[k] ?? ""]));
    // Metadata Lingua Libre: "Speaker: X Recorder: Y" -> X
    const m = /Speaker:\s*(.+?)(?:\s*Recorder:|$)/s.exec(c.artist);
    if (m) c.artist = m[1].trim();
    c.page = String(c.page).split("?")[0];
    cred[key] = c;
  }
  fs.writeFileSync(path.join(outDir, `${tts}.json`), JSON.stringify(idx));
  credits[slug] = cred;
  total += Object.keys(cred).length;
  console.log(`${slug.padEnd(9)} ${tts.padEnd(6)} ${String(Object.keys(cred).length).padStart(3)} rekaman`);
}

fs.writeFileSync(creditsFile, JSON.stringify(credits, null, 1));
console.log(`total ${total} rekaman dibangun ulang`);
