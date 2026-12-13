// Membuat ukuran kecil foto latar (public/scenes/foto/*.webp, 1280x720) agar HP
// dan kartu tidak mengunduh foto penuh: 768 px dan 480 px untuk srcset, serta
// 160 px untuk menu Ganti bahasa. Jalankan lagi setelah mengganti foto.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = path.join(process.cwd(), "public", "scenes", "foto");
const SIZES = [
  [768, 72],
  [480, 70],
  [160, 68],
];

for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith(".webp"))) {
  const slug = f.replace(/\.webp$/, "");
  for (const [w, q] of SIZES) {
    const outDir = path.join(DIR, String(w));
    fs.mkdirSync(outDir, { recursive: true });
    await sharp(path.join(DIR, f)).resize({ width: w }).webp({ quality: q, effort: 6 }).toFile(path.join(outDir, `${slug}.webp`));
  }
}
for (const [w] of SIZES) {
  const d = path.join(DIR, String(w));
  const kb = fs.readdirSync(d).reduce((a, f) => a + fs.statSync(path.join(d, f)).size, 0) / 1024;
  console.log(`${w}px: 12 foto, ${kb.toFixed(0)} KB total`);
}
