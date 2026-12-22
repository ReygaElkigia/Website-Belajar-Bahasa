/** Huruf kecil tanpa diakritik, agar "arigato" cocok dengan "arigatō". */
export function fold(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ʿʾ'’]/g, "")
    .trim();
}
