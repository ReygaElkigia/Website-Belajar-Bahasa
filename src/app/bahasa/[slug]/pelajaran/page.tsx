import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { LessonRunner } from "@/components/lesson/LessonRunner";
import { Themed } from "@/components/anime/Themed";
import { unitBase, unitPacks } from "@/lib/unitPacks";
import { letterTrack } from "@/lib/writeInfo";
import { languageIntro } from "@/data/languageIntro";
import { pronunciationIntro } from "@/data/pronunciationIntro";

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
  // Hanya kosakata dan frasa semua unit; isi berat unit dimuat terpisah saat dibuka (lihat src/lib/unitPacks.ts).
  const packs = unitPacks(l).map(unitBase);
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
