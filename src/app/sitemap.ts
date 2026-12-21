import type { MetadataRoute } from "next";
import { languages } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { exams } from "@/data/exams";
import { mediaFor } from "@/data/media";
import { KANJI_LEVELS } from "@/data/kanji/meta";
import { WORDLIST_LEVELS } from "@/data/wordlists/meta";
import { stagesFor } from "@/data/levelPaths";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Semua halaman isi. Halaman pribadi (progres, pelajaran, offline) tidak dicantumkan. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: siteUrl(path), lastModified: now, priority });
  const out: MetadataRoute.Sitemap = [
    page("", 1),
    page("ujian/", 0.8),
    page("kamus/", 0.7),
    page("latihan/", 0.6),
    page("video/", 0.6),
    page("mulai/", 0.5),
    page("langganan/", 0.5),
    page("kontak/", 0.3),
    page("syarat/", 0.2),
    page("pengembalian-dana/", 0.2),
    page("tuu/", 0.3),
    page("tanya-jawab/", 0.5),
    page("kredit/", 0.3),
    page("privasi/", 0.2),
  ];
  for (const l of languages) {
    const b = `bahasa/${l.slug}/`;
    out.push(page(b, 0.9), page(`${b}jalur/`, 0.8), page(`${b}huruf/`, 0.7), page(`${b}tata-bahasa/`, 0.7), page(`${b}bacaan/`, 0.7), page(`${b}menulis/`, 0.6), page(`${b}kerja/`, 0.6), page(`${b}penempatan/`, 0.6), page(`${b}game/`, 0.6), page(`${b}tanya-jawab/`, 0.6));
    if (mediaFor(l.slug)) out.push(page(`${b}tonton/`, 0.6));
    if (["jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"].includes(l.slug)) out.push(page(`${b}huruf/tulis/`, 0.6), page(`${b}huruf/buku/`, 0.6));
    const stages = stagesFor(l.slug);
    out.push(page(`${b}pustaka/`, 0.6));
    if (stages.length) out.push(page(`${b}tingkat/`, 0.7), ...stages.map((st) => page(`${b}tingkat/${st.id}/`, 0.6)));
    for (const u of unitsFor(l.slug)) out.push(page(`${b}${u.id}/`, 0.5));
  }
  out.push(page("bahasa/jepang/kanji/", 0.7), ...KANJI_LEVELS.map((lv) => page(`bahasa/jepang/kanji/${lv}/`, 0.6)));
  for (const [slug, lvs] of Object.entries(WORDLIST_LEVELS)) out.push(page(`bahasa/${slug}/kosakata/`, 0.7), ...lvs.map((lv) => page(`bahasa/${slug}/kosakata/${lv.id}/`, 0.6)));
  for (const e of exams) out.push(page(`ujian/${e.id}/`, 0.7));
  return out;
}
