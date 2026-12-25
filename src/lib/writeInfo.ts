/**
 * Bahan latihan menulis huruf di Jalur, khusus server (membaca public/strokes
 * saat build). Bahasa beraksara Latin tidak punya pelajaran huruf: penutur
 * bahasa Indonesia sudah mengenal ABC.
 */

import fs from "node:fs";
import path from "node:path";
import type { Alphabet } from "@/data/types";
import type { WriteInfo, WriteGuides } from "@/lib/lessons";
import { alphabetTrack, type Track } from "@/lib/pathTracks";
import { letterTeach } from "@/data/letterTeach";

/** Aksara non-Latin: garis bantu kotak tulis dan awalan berkas data goresan di public/strokes. */
const SCRIPTS: Record<string, { guides: WriteGuides; prefix?: string }> = {
  jepang: { guides: "cjk", prefix: "jepang-" },
  korea: { guides: "cjk", prefix: "korea-" },
  mandarin: { guides: "cjk", prefix: "mandarin-" },
  rusia: { guides: "latin", prefix: "rusia-" },
  arab: { guides: "arab" },
  thai: { guides: "thai" },
  hindi: { guides: "deva" },
};

/** Bahasa ini punya pelajaran huruf di Jalur. */
export const hasLetterTrack = (slug: string) => slug in SCRIPTS;

/** Garis bantu dan berkas goresan tiap huruf; undefined untuk bahasa beraksara Latin. */
export function writeInfo(slug: string, alphabet: Alphabet): WriteInfo | undefined {
  const sc = SCRIPTS[slug];
  if (!sc) return undefined;
  const want = new Set(alphabet.sections.flatMap((s) => s.items.filter((g): g is NonNullable<typeof g> => !!g).map((g) => g.char)));
  const files: Record<string, string> = {};
  if (sc.prefix) {
    const dir = path.join(process.cwd(), "public", "strokes");
    for (const f of fs.readdirSync(dir).filter((f) => f.startsWith(sc.prefix!) && f.endsWith(".json")).sort()) {
      const chars = Object.keys((JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as { chars: Record<string, unknown> }).chars);
      for (const c of chars) if (want.has(c) && !files[c]) files[c] = f.slice(0, -5);
    }
  }
  return { guides: sc.guides, files };
}

/** Jalur huruf untuk Jalur dan halaman pelajaran; undefined untuk bahasa beraksara Latin. */
export function letterTrack(slug: string, alphabet: Alphabet): Track | undefined {
  if (!hasLetterTrack(slug)) return undefined;
  return alphabetTrack(alphabet, writeInfo(slug, alphabet), letterTeach(slug));
}
