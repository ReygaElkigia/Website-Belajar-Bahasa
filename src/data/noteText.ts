/** Awalan catatan untuk kata yang jarang dipakai sehari-hari. */
export const RARE_PREFIX = "jarang dipakai sehari-hari; lebih sering: ";

/**
 * Catatan tanpa bagian "jarang dipakai sehari-hari; lebih sering: …" di depan,
 * supaya kode yang membaca kana bacaan dari awal catatan tetap bekerja.
 */
export function stripRare(note?: string) {
  if (!note?.startsWith(RARE_PREFIX)) return note;
  const rest = note.slice(RARE_PREFIX.length);
  const cut = rest.indexOf(";");
  return cut < 0 ? "" : rest.slice(cut + 1).trim();
}
