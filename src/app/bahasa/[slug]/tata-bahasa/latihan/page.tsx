import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { grammarGroups } from "@/data/grammarPractice";
import { coachSlide } from "@/data/coach";
import { LessonRunner } from "@/components/lesson/LessonRunner";
import { Themed } from "@/components/anime/Themed";
import type { GrammarPack } from "@/lib/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  return l ? { title: `Latihan tata bahasa ${l.name}`, robots: { index: false } } : {};
}

export default async function GrammarDrillPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const groups = grammarGroups(l.slug);
  const topics: GrammarPack[] = groups.flatMap((g) =>
    g.topics.map((t) => ({ id: t.id, title: t.title, level: g.chip, drills: t.drills, examples: t.examples, body: t.body, ...(t.coach ? { coach: coachSlide(t.title, t.coach, `${l.slug}/tata-bahasa`) } : {}) })),
  );
  const grammar = { topics, groups: groups.map((g) => ({ key: g.key, chip: g.chip, ids: g.topics.map((t) => t.id) })) };
  // Mode tata bahasa tidak memakai unit; satu unit kosong cukup untuk memenuhi antarmuka pelajaran.
  const units = [{ id: "tata-bahasa", title: "Tata bahasa", level: "", words: [], phrases: [] }];
  return (
    <Themed slug={l.slug}>
      <h1 className="sr-only">Latihan tata bahasa {l.name}</h1>
      <Suspense>
        <LessonRunner lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }} units={units} grammar={grammar} />
      </Suspense>
    </Themed>
  );
}
