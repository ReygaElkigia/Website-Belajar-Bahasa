import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLanguage, languages, unitVocab } from "@/data";
import { dialogFor, freeFor, unitPhrasesAll } from "@/data/speaking";
import { unitsFor } from "@/data/curriculum";
import { pictureFor } from "@/data/conceptPictures";
import { LessonRunner } from "@/components/lesson/LessonRunner";
import { Themed } from "@/components/anime/Themed";
import type { UnitPack } from "@/lib/lessons";
import { letterTrack } from "@/lib/writeInfo";
import { grammarByUnit } from "@/data/stagePlan";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  return l ? { title: `Pelajaran bahasa ${l.name}`, robots: { index: false } } : {};
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const units = unitsFor(l.slug);
  // Soal isian tata bahasa per unit, sama dengan kartu tata bahasa di Jalur, dipakai di dalam pelajaran.
  const topics = grammarByUnit(l.slug, units, ["A1", "A2", "B1", "B2", "C1", "C2"]);
  const packs: UnitPack[] = units.map((u) => ({
    id: u.id,
    title: u.title,
    level: u.level,
    words: unitVocab(l, u.id).map((v) => ({ id: v.id, word: v.term.word, roman: v.term.roman, baca: v.term.baca, meaning: v.meaning, note: v.term.note, kind: "word" as const, pic: pictureFor(v.id), pos: v.pos })),
    phrases: unitPhrasesAll(l, u.id).map((p) => ({ id: p.id, word: p.term.word, roman: p.term.roman, baca: p.term.baca, meaning: p.meaning, note: p.term.note, kind: "phrase" as const })),
    dialog: dialogFor(l, u.id),
    free: freeFor(l, u.id),
    drills: (topics.get(u.id) ?? []).flatMap((t) => t.drills.map((drill, i) => ({ id: `${t.id}:${i}`, drill }))),
  }));
  // Pelajaran huruf di Jalur; kanji dimuat terpisah oleh LessonRunner saat dibuka.
  const huruf = letterTrack(l.slug, l.alphabet);
  const tracks = huruf ? [huruf] : [];
  return (
    <Themed slug={l.slug}>
      <h1 className="sr-only">Pelajaran bahasa {l.name}</h1>
      <Suspense>
        <LessonRunner lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }} units={packs} tracks={tracks} />
      </Suspense>
    </Themed>
  );
}
