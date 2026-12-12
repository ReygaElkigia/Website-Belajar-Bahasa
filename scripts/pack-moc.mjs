// Mengemas ulang model Live2D Ikana (Ikana.moc3) agar unduhannya lebih kecil
// tanpa mengubah isinya sedikit pun.
//
// moc3 sebagian besar berisi deretan float 32-bit berpasangan (x, y). Tiap
// kata 32-bit dikurangi kata dua langkah sebelumnya (mod 2^32), lalu byte-nya
// dipisah per bidang (byte ke-0 semua kata, lalu ke-1, dst.). Hasilnya jauh
// lebih mudah dikompres gzip: 9,2 MB -> 6,3 MB. Browser membuka gzip dengan
// DecompressionStream bawaan, lalu lib/mocPack membalik langkah di atas,
// sehingga byte yang dipakai Cubism sama persis dengan berkas asli.
//
// Jalankan setelah mengganti Ikana.moc3:  npm run pack:moc
// npm run check memastikan Ikana.moc3.gz masih cocok dengan Ikana.moc3.

import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "live2d", "ikana");
export const SRC = path.join(DIR, "Ikana.moc3");
export const OUT = path.join(DIR, "Ikana.moc3.gz");

export function pack(buf) {
  const n = buf.length;
  const words = n >>> 2;
  const src = new Uint32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + words * 4));
  const d = new Uint32Array(words);
  for (let i = 0; i < words; i++) d[i] = i < 2 ? src[i] : (src[i] - src[i - 2]) >>> 0;
  const db = new Uint8Array(d.buffer);
  const out = Buffer.alloc(n);
  for (let k = 0; k < 4; k++) {
    const base = k * words;
    for (let i = 0; i < words; i++) out[base + i] = db[i * 4 + k];
  }
  buf.copy(out, words * 4, words * 4);
  return out;
}

/** Kebalikan pack(); sama dengan unpackMoc di src/lib/mocPack.ts. */
export function unpack(p) {
  const n = p.length;
  const words = n >>> 2;
  const out = new Uint8Array(n);
  for (let k = 0; k < 4; k++) {
    const base = k * words;
    for (let i = 0; i < words; i++) out[i * 4 + k] = p[base + i];
  }
  out.set(p.subarray(words * 4), words * 4);
  const u = new Uint32Array(out.buffer, 0, words);
  for (let i = 2; i < words; i++) u[i] = (u[i] + u[i - 2]) >>> 0;
  return Buffer.from(out.buffer);
}

if (process.argv[1]?.endsWith("pack-moc.mjs")) {
  const src = fs.readFileSync(SRC);
  const gz = zlib.gzipSync(pack(src), { level: 9 });
  if (!unpack(zlib.gunzipSync(gz)).equals(src)) throw new Error("Hasil kemasan tidak kembali sama persis");
  fs.writeFileSync(OUT, gz);
  const mb = (x) => (x / 1048576).toFixed(2) + " MB";
  console.log(`Ikana.moc3 ${mb(src.length)} (gzip biasa ${mb(zlib.gzipSync(src, { level: 9 }).length)}) -> Ikana.moc3.gz ${mb(gz.length)}`);
}
