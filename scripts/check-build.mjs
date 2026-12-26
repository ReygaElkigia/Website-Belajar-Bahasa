// Uji asap hasil build (folder out/). Tanpa dependensi tambahan, berjalan di CI
// sebelum deploy dan di setiap pull request.
//
// Memeriksa: halaman-halaman penting ada dan berisi penanda yang diharapkan,
// setiap bahasa punya halaman intinya, dan semua berkas data JSON valid.
// Pemakaian: node scripts/check-build.mjs [folder-out]
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "out");
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (rel) => {
  const f = path.join(out, rel);
  if (!fs.existsSync(f)) {
    fail(`hilang: ${rel}`);
    return "";
  }
  return fs.readFileSync(f, "utf8");
};

if (!fs.existsSync(out)) {
  console.error(`Folder ${out} tidak ada. Jalankan "npm run build" dulu.`);
  process.exit(1);
}

// Halaman umum: [jalur, penanda teks yang wajib ada]
const pages = [
  ["index.html", "Belajar bahasa dunia"],
  ["bahasa/index.html", "Daftar bahasa sekarang ada di Beranda"],
  ["privasi/index.html", "tidak memakai alat pelacak"],
  ["kredit/jepang/index.html", "Rekaman bahasa"],
  ["bahasa/jepang/tata-bahasa/index.html", "Latihan campuran"],
  ["bahasa/jepang/bacaan/index.html", "Halo, saya Budi"],
  // Kata, kalimat, dan arti kanji tetap terbaca tanpa JavaScript (di dalam <noscript>).
  ["bahasa/jepang/kosakata/n5/index.html", "selamat pagi"],
  ["bahasa/jepang/kalimat/index.html", "Selamat ulang tahun!"],
  ["bahasa/jepang/kanji/n5/index.html", "pergi, melakukan"],
  ["kamus/index.html", "Kamus"],
  ["latihan/index.html", "Kartu hafalan"],
  ["ujian/index.html", "Ujian"],
  ["video/index.html", "Video"],
  ["progres/index.html", "Progres"],
  ["kredit/index.html", "Kredit"],
  ["offline/index.html", "<html"],
  ["404.html", "<html"],
];
for (const [rel, marker] of pages) {
  const html = read(rel);
  if (html && !html.includes(marker)) fail(`${rel}: penanda "${marker}" tidak ditemukan`);
}

// Navigasi utama dan tautan ke beranda (logo Tutur) harus ada di setiap halaman isi.
for (const rel of ["index.html", "kamus/index.html", "bahasa/jepang/index.html", "bahasa/jepang/salam/index.html"]) {
  const html = read(rel);
  if (html && !html.includes(`aria-label="Tutur, ke beranda"`)) fail(`${rel}: tautan ke beranda tidak ada`);
  if (html && !html.includes(`class="side-nav"`)) fail(`${rel}: navigasi kiri tidak ada`);
  if (html && !html.includes(`rel="canonical"`)) fail(`${rel}: tag canonical tidak ada`);
}

// Setiap bahasa: halaman inti, kalimat nyata, dan kosakata.
const langs = fs.existsSync(path.join(out, "bahasa"))
  ? fs.readdirSync(path.join(out, "bahasa")).filter((d) => !d.startsWith("__") && fs.statSync(path.join(out, "bahasa", d)).isDirectory())
  : [];
if (langs.length < 12) fail(`hanya ${langs.length} bahasa di out/bahasa (harus 12)`);
for (const slug of langs) {
  for (const sub of ["", "jalur/", "huruf/", "tata-bahasa/", "tata-bahasa/latihan/", "bacaan/", "kalimat/", "salam/"]) read(`bahasa/${slug}/${sub}index.html`);
}

// Semua berkas data JSON harus valid dan tidak kosong.
let jsonCount = 0;
for (const dir of ["kalimat", "data/kosakata", "audio", "speech"]) {
  const d = path.join(out, dir);
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d).filter((x) => x.endsWith(".json"))) {
    jsonCount++;
    try {
      const v = JSON.parse(fs.readFileSync(path.join(d, f), "utf8"));
      if (!v || typeof v !== "object" || !Object.keys(v).length) fail(`${dir}/${f}: kosong`);
    } catch (e) {
      fail(`${dir}/${f}: JSON tidak valid (${e.message})`);
    }
  }
}
for (const slug of langs) {
  const k = path.join(out, "kalimat", `${slug}.json`);
  if (fs.existsSync(path.join(out, "kalimat")) && !fs.existsSync(k)) fail(`kalimat/${slug}.json hilang`);
}

// Service worker dan manifest offline.
const sw = read("sw.js");
if (sw.includes("__BUILD__")) fail("sw.js: versi build belum diisi (postbuild tidak berjalan?)");
const manifest = read("offline-manifest.json");
if (manifest) {
  try {
    const m = JSON.parse(manifest);
    if (Object.keys(m.languages ?? {}).length < 12) fail("offline-manifest.json: kurang dari 12 bahasa");
    const gone = [...new Set(Object.values(m.languages ?? {}).flatMap((l) => l.files))].filter((f) => f.includes("\\") || !fs.existsSync(path.join(out, f))); // Windows mengabaikan \ di ujung nama, server tidak
    if (gone.length) fail(`offline-manifest.json: ${gone.length} berkas tidak ada, mis. ${gone[0]}`);
  } catch {
    fail("offline-manifest.json: JSON tidak valid");
  }
}

// Hitung halaman dan ukuran situs. Halaman hasil Next.js (punya __next._tree.txt)
// wajib punya index.txt, yang diminta peramban saat pindah halaman.
let htmlCount = 0;
let bytes = 0;
(function count(d) {
  const entries = fs.readdirSync(d, { withFileTypes: true });
  const names = new Set(entries.map((e) => e.name));
  if (names.has("__next._tree.txt") && !names.has("index.txt")) fail(`${path.relative(out, d)}: index.txt hilang`);
  for (const e of entries) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      count(p);
      continue;
    }
    if (e.name.endsWith(".html")) htmlCount++;
    bytes += fs.statSync(p).size;
  }
})(out);
const mb = Math.round(bytes / 1048576);
// GitHub Pages membatasi situs sekitar 1 GB.
if (mb > 900) console.warn(`PERINGATAN: situs ${mb} MB, mendekati batas GitHub Pages (sekitar 1 GB).`);

if (errors.length) {
  console.error(`Uji asap GAGAL (${errors.length} masalah):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`Uji asap lolos: ${htmlCount} halaman HTML, ${langs.length} bahasa, ${jsonCount} berkas data JSON, ${mb} MB.`);
