/**
 * Berkas terjemahan latihan berbicara: satu baris per frasa atau baris dialog.
 *
 *   id | teks bahasa sasaran | romanisasi (non-Latin) atau cara baca (Latin) | arti Indonesia bila disesuaikan
 *
 * Kolom ke-4 hanya diisi bila isi kalimat disesuaikan dengan budaya bahasa
 * itu (mis. nama orang atau kota) sehingga arti bawaan dari naskah tidak pas lagi.
 */

export interface SpokenLine {
  text: string;
  /** Romanisasi untuk aksara non-Latin, atau cara baca ejaan Indonesia untuk aksara Latin. */
  reading?: string;
  /** Arti Indonesia pengganti, bila kalimat disesuaikan. */
  meaning?: string;
}

/** Bahasa beraksara Latin: kolom ke-3 berisi cara baca, bukan romanisasi. */
export const LATIN = new Set(["inggris", "jerman", "prancis", "spanyol", "italia"]);

export function parseSpoken(src: string): Record<string, SpokenLine> {
  const out: Record<string, SpokenLine> = {};
  for (const raw of src.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [id, text, reading, meaning] = line.split("|").map((s) => s.trim());
    if (!id || !text) continue;
    out[id] = { text, reading: reading || undefined, meaning: meaning || undefined };
  }
  return out;
}
