/**
 * Susunan peta Jalur untuk satu tingkat, mengikuti urutan bab Buku pelajaran:
 * huruf dulu (tingkat pertama), lalu unit demi unit dengan kanji tingkat itu
 * (khusus Jepang) di sela-selanya. Dipakai peta Jalur dan tombol "Lanjutkan".
 */

import { pathDefs } from "@/lib/lessons";
import type { TrackMode } from "@/lib/trackMode";
import type { TrackLessonLite, TrackLite } from "@/lib/pathTracks";
import type { StageLite } from "@/lib/stageChoice";
import type { PathNode } from "@/lib/progress";

export interface PathLesson {
  key: string;
  title: string;
  about: string;
  icon: "book" | "chat" | "talk" | "free" | "trophy" | "glyph" | "write" | "puzzle" | "teach";
  /** Huruf atau kanji yang tampil di lingkaran pelajaran huruf/kanji. */
  face?: string;
  href: string;
  /** Nama bagian untuk pembaca layar, mis. "Salam dan sapaan" atau "Hiragana". */
  owner: string;
  xp: number;
}

interface UnitLike {
  id: string;
  title: string;
  level: string;
}

export type PathSection<U extends UnitLike = UnitLike> =
  | { kind: "unit"; u: U; ui: number; lessons: PathLesson[] }
  | { kind: "track"; id: string; kicker: string; title: string; more: { href: string; label: string }; glyph: string; lessons: PathLesson[] };

export interface PathExtras {
  /** Pelajaran pembuka "Mengenal bahasa …" di awal tingkat pertama (nama bahasa, huruf khasnya). */
  intro?: { name: string; glyph: string; /** Ada pelajaran Cara membaca (bahasa beraksara Latin). */ pron?: boolean };
  /** Pelajaran huruf, hanya di tingkat pertama. */
  huruf?: TrackLite;
  /** Pelajaran kanji per tingkat (id tingkat → jalur kanji). */
  kanji?: Record<string, TrackLite>;
}

/** Isi satu tingkat, untuk penjelasan "yang dipelajari" di kotak Tingkat kemampuan. */
export interface StageCover {
  /** Kumpulan huruf (mis. Hiragana, Katakana); hanya di tingkat pertama. */
  letters?: string[];
  /** Judul unit tema di tingkat ini. */
  units: string[];
  words: number;
  phrases: number;
  kanji?: { label: string; count: number };
  /** Judul topik tata bahasa. */
  grammar: string[];
  stories: number;
  dialogs: number;
  /** Banyaknya unit dengan latihan Percakapan dan Bicara bebas. */
  talk: number;
  free: number;
  /** Nama ujian yang dilatih di akhir tingkat. */
  exams: string[];
}

const trackLesson = (slug: string, track: TrackLite, l: TrackLessonLite, owner: string): PathLesson => ({
  key: l.key,
  title: l.title,
  about: l.about,
  icon: l.write ? "write" : "glyph",
  face: l.face,
  href: `/bahasa/${slug}/pelajaran/?u=${track.id}&l=${l.n}`,
  owner,
  xp: 10,
});

export function buildPathSections<U extends UnitLike>(
  slug: string,
  shown: { u: U; index: number }[],
  stage: StageLite | null | undefined,
  firstStage: boolean,
  extras: PathExtras = {},
  mode: TrackMode = "akademik",
): PathSection<U>[] {
  const out: PathSection<U>[] = [];
  // Jalur Cepat bicara: hanya pelajaran berbicara per unit, tanpa pengantar bahasa, huruf, dan kanji.
  const talk = mode === "bicara";
  const { huruf, intro } = talk ? {} : extras;
  if (firstStage && intro) {
    // Pertemuan pertama, seperti les: Ikana mengenalkan ciri bahasa ini sebelum huruf dan unit.
    const title = `Mengenal bahasa ${intro.name}`;
    out.push({
      kind: "track",
      id: "kenal",
      kicker: "Pertemuan pertama",
      title,
      more: { href: `/bahasa/${slug}/tata-bahasa/`, label: "Tata bahasa" },
      glyph: intro.glyph,
      lessons: [
        {
          key: "kenal:1",
          title,
          about: "Ikana menjelaskan ciri bahasa ini: susunan kalimat, perubahan kata, dan kesopanan.",
          icon: "teach",
          href: `/bahasa/${slug}/pelajaran/?u=kenal&l=1`,
          owner: title,
          xp: 10,
        },
        // Bahasa beraksara Latin tidak punya pelajaran huruf; aturan bacanya diajarkan di sini.
        ...(intro.pron
          ? [
              {
                key: "kenal:2",
                title: `Cara membaca bahasa ${intro.name}`,
                about: "Ikana menjelaskan huruf diam, gabungan huruf, dan tekanan kata yang berbeda dari bahasa Indonesia.",
                icon: "teach" as const,
                href: `/bahasa/${slug}/pelajaran/?u=kenal&l=2`,
                owner: title,
                xp: 10,
              },
            ]
          : []),
      ],
    });
  }
  if (firstStage && huruf?.lessons.length) {
    // Satu bagian per kumpulan huruf (mis. Hiragana, Katakana), seperti tabel di bab Huruf.
    const parts = [...new Set(huruf.lessons.map((l) => l.part))];
    parts.forEach((part, i) => {
      const lessons = huruf.lessons.filter((l) => l.part === part);
      out.push({
        kind: "track",
        id: `huruf-${i}`,
        kicker: parts.length > 1 ? `Huruf · bagian ${i + 1} dari ${parts.length}` : "Huruf · langkah pertama",
        title: part,
        more: { href: `/bahasa/${slug}/huruf/`, label: "Tabel" },
        glyph: lessons[0]?.face ?? "",
        lessons: lessons.map((l) => trackLesson(slug, huruf, l, part)),
      });
    });
  }

  const kanji = stage && !talk ? extras.kanji?.[stage.id] : undefined;
  const U = shown.length;
  shown.forEach(({ u, index: ui }, i) => {
    out.push({
      kind: "unit",
      u,
      ui,
      lessons: pathDefs(u.id, mode).map((d) => ({
        key: d.key,
        title: d.title,
        about: d.about,
        icon: d.icon,
        href: `/bahasa/${slug}/pelajaran/?u=${u.id}&l=${d.n}`,
        owner: u.title,
        xp: d.n === 4 ? 15 : 10,
      })),
    });
    // Kanji tingkat ini dibagi rata ke sela-sela unit.
    if (kanji?.lessons.length && U) {
      // Pelajaran menulis tetap menempel pada pelajaran kanji sebelumnya.
      const groups: TrackLessonLite[][] = [];
      for (const l of kanji.lessons) {
        if (l.write && groups.length) groups[groups.length - 1].push(l);
        else groups.push([l]);
      }
      const G = groups.length;
      const part = groups.slice(Math.floor((i * G) / U), Math.floor(((i + 1) * G) / U)).flat();
      const learn = part.filter((l) => !l.write).length;
      if (part.length)
        out.push({
          kind: "track",
          id: `${kanji.id}-${i}`,
          kicker: `${kanji.title} · bagian ${i + 1} dari ${U}`,
          title: learn < part.length ? `${learn} kelompok kanji, kenali dan tulis` : `${learn} pelajaran kanji`,
          more: { href: `/bahasa/${slug}/kanji/${kanji.id.replace("kanji-", "")}/`, label: "Daftar" },
          glyph: part[0].face ?? "",
          lessons: part.map((l) => trackLesson(slug, kanji, l, kanji.title)),
        });
    }
  });
  return out;
}

export type NodeState = "done" | "current" | "open" | "locked";

/**
 * Pelajaran berikutnya: yang pertama belum selesai sesudah pelajaran terjauh
 * yang sudah dikerjakan (atau sesudah unit hasil tes penempatan). Pelajaran
 * yang terlewati sebelum itu tetap terbuka, mis. huruf bagi yang sudah
 * mengerjakan unit sebelum ada pelajaran huruf.
 */
export function pathState<F extends { key: string; unit?: string }>(flat: F[], results: Record<string, PathNode | undefined>, placedUnit?: string) {
  const placedIdx = placedUnit ? flat.findIndex((f) => f.unit === placedUnit) : -1;
  let from = Math.max(0, placedIdx);
  flat.forEach((f, k) => {
    if (results[f.key]) from = Math.max(from, k + 1);
  });
  let cur = flat.findIndex((f, k) => k >= from && !results[f.key]);
  if (cur < 0) cur = flat.findIndex((f) => !results[f.key]);
  const index = new Map(flat.map((f, k) => [f.key, k]));
  const stateOf = (key: string): NodeState => {
    if (results[key]) return "done";
    const k = index.get(key) ?? 0;
    if (k === cur) return "current";
    return cur >= 0 && k < cur ? "open" : "locked";
  };
  return { current: cur >= 0 ? flat[cur] : undefined, stateOf };
}
