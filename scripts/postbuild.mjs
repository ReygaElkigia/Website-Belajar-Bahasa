// Langkah setelah `next build`:
// 1. Beri versi pada service worker sesuai build, agar cache lama diganti.
// 2. Tulis out/offline-manifest.json: daftar berkas yang perlu disimpan
//    untuk memakai satu bahasa tanpa internet.
// 3. Sisipkan alamat kanonik dan og:url di setiap halaman.
// 4. Buang salinan data halaman yang tidak pernah diminta peramban.
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "out");

const buildId = readdirSync(join(out, "_next/static")).find((d) => !["chunks", "media", "css"].includes(d)) ?? String(Date.now());
const swPath = join(out, "sw.js");
writeFileSync(swPath, readFileSync(swPath, "utf8").replace("__BUILD__", buildId));

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// 4. Next.js menulis data tiap halaman dua kali: index.txt (dipakai saat pindah
//    halaman) dan __next._full.txt (tidak pernah diminta di mode export).
//    Salinannya dibuang karena GitHub Pages membatasi situs sekitar 1 GB.
//    Dilakukan sebelum manifest offline ditulis, jadi unduhan offline ikut mengecil.
//    Kalau versi Next.js berikutnya mulai memakainya, berkas itu dibiarkan.
let cut = 0;
let cutBytes = 0;
if (walk(join(out, "_next/static")).some((f) => f.endsWith(".js") && /_full["'`.]/.test(readFileSync(f, "utf8")))) {
  console.warn("PERINGATAN: kode peramban menyebut _full; salinan data halaman tidak dibuang.");
} else {
  for (const f of walk(out).filter((x) => x.endsWith("__next._full.txt"))) {
    const twin = f.replace(/__next\._full\.txt$/, "index.txt");
    const copy = readFileSync(f);
    if (!existsSync(twin) || !readFileSync(twin).equals(copy)) continue;
    rmSync(f);
    cut++;
    cutBytes += copy.length;
  }
}
console.log(`${cut} salinan data halaman dibuang (${Math.round(cutBytes / 1048576)} MB)`);

const pageFiles = (dir) => walk(dir).filter((f) => f.endsWith(".html") || f.endsWith(".txt"));
const rel = (f) => relative(out, f).split("\\").join("/");

// 3. Alamat kanonik dan og:url di setiap halaman, agar mesin pencari tahu alamat
//    utama tiap halaman (tanpa ?q=, #, atau varian lain). Diisi setelah build
//    karena Next.js tidak membuatnya otomatis per halaman.
const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").href.replace(/\/$/, "");
let canon = 0;
for (const f of walk(out).filter((x) => x.endsWith("index.html"))) {
  const dir = rel(f).replace(/index\.html$/, "");
  if (dir.split("/").some((part) => part.startsWith("__")) || dir === "offline/") continue;
  const html = readFileSync(f, "utf8");
  if (html.includes('rel="canonical"')) continue;
  const url = `${site}/${dir}`;
  const tags = `<link rel="canonical" href="${url}"/>${html.includes('property="og:url"') ? "" : `<meta property="og:url" content="${url}"/>`}`;
  writeFileSync(f, html.replace("</head>", `${tags}</head>`));
  canon++;
}

function assetsOf(htmlFiles) {
  const set = new Set();
  for (const f of htmlFiles.filter((x) => x.endsWith(".html"))) {
    // Next.js memotong data halaman jadi beberapa <script>, kadang di tengah nama berkas: sambung dulu.
    const html = readFileSync(f, "utf8").split('"])</script><script>self.__next_f.push([1,"').join("");
    // Tanpa \: di dalam data halaman alamatnya ditutup \" dan garis miringnya bukan bagian alamat.
    for (const m of html.matchAll(/\/_next\/static\/[^"'\s)\\]+/g)) set.add(m[0].slice(1).replace(/^.*?_next\//, "_next/"));
  }
  return [...set];
}

// Halaman umum yang selalu ikut disimpan.
const core = ["", "bahasa", "kamus", "latihan", "progres", "ujian", "offline"].flatMap((d) =>
  ["index.html", "index.txt"].map((f) => join(out, d, f)).filter(existsSync),
);

// Ujian per bahasa dibaca dari data sumber.
const examsByLang = {};
for (const f of ["inggris", "asia", "eropa", "jlpt", "hsk", "topik", "goethe", "delf", "dele", "torflcils"]) {
  const src = readFileSync(join(root, "src/data/exams", `${f}.ts`), "utf8");
  for (const m of src.matchAll(/id: "([a-z0-9-]+)",\s*\n\s*lang: "([a-z]+)"/g)) (examsByLang[m[2]] ??= []).push(m[1]);
}

/** Kode suara (mis. "ja-JP") sebuah bahasa, dibaca dari berkas datanya. */
function ttsOf(slug) {
  const f = join(root, "src/data/languages", `${slug}.ts`);
  return existsSync(f) ? (/tts: "([^"]+)"/.exec(readFileSync(f, "utf8"))?.[1] ?? "") : "";
}

const manifest = { version: buildId, languages: {} };
// Folder internal Next.js (mis. __next.bahasa) bukan bahasa.
for (const slug of readdirSync(join(out, "bahasa")).filter((d) => !d.startsWith("__") && statSync(join(out, "bahasa", d)).isDirectory())) {
  const files = [
    ...core,
    ...pageFiles(join(out, "bahasa", slug)),
    ...(examsByLang[slug] ?? []).flatMap((id) => pageFiles(join(out, "ujian", id))),
    // Isi berat tiap unit pelajaran (dialog, soal, slide Pengantar), dimuat saat unit dibuka.
    ...(existsSync(join(out, "data", "pelajaran", slug)) ? walk(join(out, "data", "pelajaran", slug)).filter((f) => f.endsWith(".json")) : []),
    // Data kanji (rincian dan urutan goresan) untuk bahasa Jepang.
    ...(slug === "jepang" ? walk(join(out, "kanji")).filter((f) => f.endsWith(".json")) : []),
    // Kalimat nyata Tatoeba dan indeks rekaman penutur asli bahasa ini.
    ...[join(out, "kalimat", `${slug}.json`), join(out, "audio", `${ttsOf(slug)}.json`)].filter(existsSync),
    // Latar pixel art bahasa ini dan latar umum.
    ...[join(out, "scenes", `${slug}.png`), join(out, "scenes", "default.png")].filter(existsSync),
  ];
  const assets = assetsOf(files);
  const all = [...new Set([...files.map(rel), ...assets])];
  const bytes = all.reduce((n, r) => n + (existsSync(join(out, r)) ? statSync(join(out, r)).size : 0), 0);
  manifest.languages[slug] = { files: all, bytes };
}
writeFileSync(join(out, "offline-manifest.json"), JSON.stringify(manifest));
console.log(`sw.js versi ${buildId}; manifest offline untuk ${Object.keys(manifest.languages).length} bahasa; canonical di ${canon} halaman`);
