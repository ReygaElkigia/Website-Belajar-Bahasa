// Mengunduh ekspor Tatoeba (CC BY 2.0 FR) yang dibutuhkan ke folder data mentah.
// Pemakaian: node fetch-tatoeba.mjs <folder-tujuan>, lalu ekstrak dengan: bunzip2 -k <folder>/*.bz2
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(process.argv[2]);
fs.mkdirSync(out, { recursive: true });
const BASE = "https://downloads.tatoeba.org/exports/per_language";
const LANGS = ["eng", "jpn", "kor", "cmn", "ara", "deu", "fra", "spa", "rus", "ita", "tha", "hin"];

const files = [`${BASE}/ind/ind_sentences.tsv.bz2`];
for (const l of LANGS) {
  files.push(`${BASE}/ind/ind-${l}_links.tsv.bz2`);
  files.push(`${BASE}/${l}/${l}_sentences.tsv.bz2`);
  if (l !== "eng") files.push(`${BASE}/eng/eng-${l}_links.tsv.bz2`);
}
// Furigana (Jepang) dan pinyin (Mandarin)
for (const l of ["jpn", "cmn"]) files.push(`${BASE}/${l}/${l}_transcriptions.tsv.bz2`);

for (const url of files) {
  const name = url.split("/").pop();
  const dest = path.join(out, name);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    console.log("ada", name);
    continue;
  }
  const res = await fetch(url, { headers: { "user-agent": "tutur-data-build/1.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log("unduh", name, (fs.statSync(dest).size / 1048576).toFixed(2) + "MB");
  await new Promise((r) => setTimeout(r, 300));
}
console.log("selesai", files.length, "berkas");
