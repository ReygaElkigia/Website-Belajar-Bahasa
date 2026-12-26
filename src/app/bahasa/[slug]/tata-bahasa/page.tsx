import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { drillCount, grammarGroups } from "@/data/grammarPractice";
import { coachSlide } from "@/data/coach";
import { GrammarLibrary } from "@/components/grammar/GrammarLibrary";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  const topics = grammarGroups(l.slug).reduce((n, g) => n + g.topics.length, 0);
  return {
    title: `Tata bahasa ${l.name} dan latihannya`,
    description: `${topics} topik tata bahasa ${l.name} dari A1 sampai C2, dijelaskan dalam bahasa Indonesia dengan contoh bersuara dan ${drillCount(l.slug)} soal latihan.`,
  };
}

export default async function GrammarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const groups = grammarGroups(l.slug);
  const topics = groups.reduce((n, g) => n + g.topics.length, 0);

  return (
    <Themed slug={l.slug}>
      <GrammarLibrary
        slug={l.slug}
        name={l.name}
        tts={l.tts}
        dir={l.dir}
        groups={groups.map(({ topics: list, ...g }) => ({
          ...g,
          topics: list.map((t) => ({
            id: t.id,
            title: t.title,
            body: t.body,
            unit: t.unit,
            examples: t.examples,
            drills: t.drills,
            coach: t.coach ? coachSlide(t.title, t.coach, `${l.slug}/tata-bahasa`) : undefined,
          })),
        }))}
        hero={
          <PageHero slug={l.slug} height={320} overlap={96}>
            <div className="stack">
              <nav className="crumbs" aria-label="Lokasi">
                <Link href="/">Beranda</Link>
                <span aria-hidden>/</span>
                <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
                <span aria-hidden>/</span>
                <span>Tata bahasa</span>
              </nav>
              <h1>Tata bahasa {l.name}</h1>
              <p className="lead">
                {topics} topik dari A1 sampai C2. Buka satu topik, dengarkan contohnya, bedah dan susun kalimatnya, lalu latihan. Tiap jawaban
                dilengkapi alasan singkat, jadi kamu tahu kenapa benar atau salah.
              </p>
            </div>
          </PageHero>
        }
      />
    </Themed>
  );
}
