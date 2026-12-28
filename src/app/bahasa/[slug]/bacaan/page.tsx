import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { readingsFor } from "@/data/readings";
import { StoryLibrary } from "@/components/bacaan/StoryLibrary";
import { storyWords } from "@/lib/storyWords";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Bacaan bertingkat bahasa ${l.name}`,
    description: `Bacaan bertingkat bahasa ${l.name} dari A2 sampai C2, bersuara, dengan terjemahan per kalimat dan soal pemahaman.`,
  };
}

export default async function ReadingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const readings = readingsFor(l.slug, l.name);
  return (
    <Themed slug={l.slug}>
      <StoryLibrary
        slug={l.slug}
        name={l.name}
        tts={l.tts}
        dir={l.dir}
        readings={readings}
        words={storyWords(l, readings)}
        hero={
          <PageHero slug={l.slug} height={360} overlap={96}>
            <div className="stack">
              <nav className="crumbs" aria-label="Lokasi">
                <Link href="/">Beranda</Link>
                <span aria-hidden>/</span>
                <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
                <span aria-hidden>/</span>
                <span>Bacaan</span>
              </nav>
              <h1>Bacaan bertingkat</h1>
              <p className="lead">
                {readings.length} bacaan bahasa {l.name} dari {readings[0]?.level} sampai {readings[readings.length - 1]?.level}, dari perkenalan
                sampai esai reflektif. Dengarkan dulu, tebak artinya, lalu ketuk kata yang belum kamu tahu.
              </p>
              <VoiceNotice tts={l.tts} name={l.name} />
            </div>
          </PageHero>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="panel row between">
            <div>
              <h3 style={{ marginBottom: 4 }}>Penasaran dengan pola kalimatnya?</h3>
              <p className="small muted">Pola kalimat tiap tingkat, dari A1 sampai C2, dijelaskan di catatan tata bahasa.</p>
            </div>
            <Link className="btn btn-primary" href={`/bahasa/${l.slug}/tata-bahasa/#b1`}>
              Buka tata bahasa dan latihan
            </Link>
          </div>
        </div>
      </section>
    </Themed>
  );
}
