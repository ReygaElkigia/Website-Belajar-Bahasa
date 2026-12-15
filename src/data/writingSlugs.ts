/**
 * Bahasa beraksara non-Latin (yang memakai romanisasi) mendapat latihan menulis
 * huruf. Berkas kecil terpisah agar bisa dipakai komponen klien (menu bahasa)
 * tanpa ikut memuat data kelompok huruf.
 */
export const WRITING_SLUGS = ["jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"] as const;
export type WritingSlug = (typeof WRITING_SLUGS)[number];
export const isWritingSlug = (s: string): s is WritingSlug => (WRITING_SLUGS as readonly string[]).includes(s);
