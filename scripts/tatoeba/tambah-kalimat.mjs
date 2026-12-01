// Menambahkan contoh kalimat tulisan Tutur ke unit yang kalimat Tatoeba-nya
// kosong atau kurang dari 3. Jalankan setelah build-kalimat.mjs.
//
// Sumber: scripts/tatoeba/tambahan/<slug>.tsv, satu kalimat per baris:
//   unit | kalimat | romanisasi (boleh kosong) | terjemahan Indonesia
// Romanisasi kosong untuk bahasa Korea dan Rusia diisi otomatis.
//
// Kalimat ini ditandai src: "tutur" dan tampil sebagai "Contoh Tutur" (belum
// diperiksa penutur asli), terpisah dari kalimat Tatoeba. Aman dijalankan
// berulang: kalimat tutur lama dibuang dulu sebelum ditambahkan lagi.
// Pemakaian: node scripts/tatoeba/tambah-kalimat.mjs [folder-kalimat]
import fs from "node:fs";
import path from "node:path";
import { hangul, russian } from "./romanize.mjs";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const dir = path.resolve(process.argv[2] ?? path.join(here, "..", "..", "public", "kalimat"));
const srcDir = path.join(here, "tambahan");
const AUTO = { korea: hangul, rusia: russian };

let total = 0;
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith(".tsv"))) {
  const slug = file.replace(/\.tsv$/, "");
  const target = path.join(dir, `${slug}.json`);
  if (!fs.existsSync(target)) {
    console.warn(`lewati ${slug}: ${target} tidak ada`);
    continue;
  }
  const data = JSON.parse(fs.readFileSync(target, "utf8"));
  for (const u of Object.keys(data.unit)) {
    data.unit[u] = data.unit[u].filter((s) => s.src !== "tutur");
    if (!data.unit[u].length) delete data.unit[u];
  }
  let n = 0;
  for (const raw of fs.readFileSync(path.join(srcDir, file), "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [unit, t, r, ind] = line.split("|").map((s) => s.trim());
    if (!unit || !t || !ind) throw new Error(`${file}: baris tidak lengkap: ${line}`);
    n++;
    const roman = r || AUTO[slug]?.(t) || undefined;
    (data.unit[unit] ??= []).push({ id: -n, t, ...(roman ? { r: roman } : {}), ind, iid: 0, k: [], src: "tutur" });
  }
  fs.writeFileSync(target, JSON.stringify(data));
  total += n;
  console.log(`${slug.padEnd(9)} +${n} kalimat Tutur`);
}
console.log(`total ${total} kalimat Tutur`);
