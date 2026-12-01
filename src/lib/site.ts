/**
 * Alamat publik situs, dipakai untuk gambar pratinjau tautan dan sitemap.
 * Workflow deploy mengisi NEXT_PUBLIC_SITE_URL, mis. https://pemilik.github.io/nama-repo.
 */
const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
// URL() menormalkan nama host menjadi huruf kecil.
export const SITE_URL = new URL(raw).href.replace(/\/$/, "");
export const siteUrl = (path: string) => `${SITE_URL}/${path.replace(/^\//, "")}`;
