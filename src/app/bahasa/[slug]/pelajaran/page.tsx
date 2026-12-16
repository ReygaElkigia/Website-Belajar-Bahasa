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
import { stagesFor } from "@/data/levelPaths";
import { languageIntro } from "@/data/languageIntro";
import { pronunciationIntro } from "@/data/pronunciationIntro";
import { unitTeach } from "@/data/unitTeach";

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
  // Soal isian tata bahasa per unit, sama dengan kartu tata bahasa di Jalur (dibagi per tingkat), dipakai di dalam pelajaran.
  const topics = new Map(stagesFor(l.slug).flatMap((s) => [...grammarByUnit(l.slug, units, s.cefr)]));
  // Unit tanpa aturan baru mengulas aturan terakhir dari unit sebelumnya, seperti guru les mengulang materi.
  const reviewOf = (i: number) => {
    for (let k = i - 1; k >= 0; k--) {
      const ts = (topics.get(units[k].id) ?? []).filter((t) => t.drills.length);
      if (ts.length) return ts[ts.length - 1];
    }
    return undefined;
  };
  const packs: UnitPack[] = units.map((u, ui) => {
    const own = topics.get(u.id) ?? [];
    const review = own.length ? undefined : reviewOf(ui);
    return {
    id: u.id,
    title: u.title,
    level: u.level,
    words: unitVocab(l, u.id).map((v) => ({ id: v.id, word: v.term.word, roman: v.term.roman, baca: v.term.baca, meaning: v.meaning, note: v.term.note, kind: "word" as const, pic: pictureFor(v.id), pos: v.pos })),
    phrases: unitPhrasesAll(l, u.id).map((p) => ({ id: p.id, word: p.term.word, roman: p.term.roman, baca: p.term.baca, meaning: p.meaning, note: p.term.note, kind: "phrase" as const })),
    dialog: dialogFor(l, u.id),
    free: freeFor(l, u.id),
    drills: (topics.get(u.id) ?? []).flatMap((t) => t.drills.map((drill, i) => ({ id: `${t.id}:${i}`, drill }))),
    teach: unitTeach(l, u, ui, own, review),
    review: review?.drills.map((drill, i) => ({ id: `${review.id}:${i}`, drill })),
  };
  });
  const intro = languageIntro(l.slug, l.name) ?? undefined;
  const pron = pronunciationIntro(l.slug, l.name) ?? undefined;
  // Pelajaran huruf di Jalur; kanji dimuat terpisah oleh LessonRunner saat dibuka.
  const huruf = letterTrack(l.slug, l.alphabet);
  const tracks = huruf ? [huruf] : [];
  return (
    <Themed slug={l.slug}>
      <h1 className="sr-only">Pelajaran bahasa {l.name}</h1>
      <Suspense>
        <LessonRunner lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }} units={packs} tracks={tracks} intro={intro} pron={pron} />
      </Suspense>
    </Themed>
  );
}
