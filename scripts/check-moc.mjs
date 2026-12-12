// Memastikan public/live2d/ikana/Ikana.moc3.gz masih hasil kemasan Ikana.moc3
// yang sekarang (lihat scripts/pack-moc.mjs). Bila tidak, jalankan npm run pack:moc.
import fs from "node:fs";
import zlib from "node:zlib";
import { SRC, OUT, unpack } from "./pack-moc.mjs";

const src = fs.readFileSync(SRC);
let ok = false;
try {
  ok = unpack(zlib.gunzipSync(fs.readFileSync(OUT))).equals(src);
} catch {
  ok = false;
}
if (!ok) {
  console.error("Ikana.moc3.gz tidak cocok dengan Ikana.moc3. Jalankan: npm run pack:moc");
  process.exit(1);
}
console.log("Ikana.moc3.gz cocok dengan Ikana.moc3");
