/**
 * Membuka Ikana.moc3.gz, versi kemasan Ikana.moc3 yang 32% lebih kecil
 * (lihat scripts/pack-moc.mjs). Isinya dikembalikan sama persis byte demi byte,
 * jadi kualitas Ikana tidak berubah. Browser tanpa DecompressionStream, atau
 * bila apa pun gagal, memakai Ikana.moc3 biasa.
 */

/** Kebalikan pack() di scripts/pack-moc.mjs. */
export function unpackMoc(p: Uint8Array): ArrayBuffer {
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
  return out.buffer;
}

async function gunzip(bytes: Uint8Array): Promise<Uint8Array> {
  // Bila server sudah membuka gzip-nya (Content-Encoding), bytes bukan gzip lagi.
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return bytes;
  const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/**
 * Pengaturan model untuk Live2DModel.from: sama dengan model3.json, tetapi Moc
 * menunjuk ke blob hasil kemasan. Mengembalikan null bila harus memakai berkas biasa.
 */
export async function packedModelSettings(modelUrl: string): Promise<{ settings: Record<string, unknown>; mocUrl: string; release: () => void } | null> {
  if (typeof DecompressionStream === "undefined" || typeof Blob === "undefined") return null;
  try {
    const base = modelUrl.slice(0, modelUrl.lastIndexOf("/") + 1);
    const [json, packed] = await Promise.all([
      fetch(modelUrl).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`${base}Ikana.moc3.gz`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))),
    ]);
    const moc = new Uint8Array(unpackMoc(await gunzip(new Uint8Array(packed))));
    // Kepala berkas moc3 selalu "MOC3"; selain itu anggap rusak.
    if (moc[0] !== 0x4d || moc[1] !== 0x4f || moc[2] !== 0x43 || moc[3] !== 0x33) return null;
    const blobUrl = URL.createObjectURL(new Blob([moc as BlobPart], { type: "application/octet-stream" }));
    const settings = {
      ...json,
      // url dipakai untuk mencari tekstur, fisika, dan gerakan relatif terhadap model3.json.
      url: new URL(modelUrl, location.href).href,
      FileReferences: { ...json.FileReferences, Moc: blobUrl },
    };
    return { settings, mocUrl: blobUrl, release: () => URL.revokeObjectURL(blobUrl) };
  } catch {
    return null;
  }
}
