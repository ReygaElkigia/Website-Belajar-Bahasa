import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";
import { SentenceLibrary } from "@/components/kalimat/SentenceLibrary";
import type { KalimatData } from "@/lib/kalimat";
import { storyWords } from "@/lib/storyWords";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Latihan kalimat nyata bahasa ${l.name}`,
    description: `Dengarkan, baca, dan susun kalimat bahasa ${l.name} asli dari Tatoeba, lengkap dengan terjemahan bahasa Indonesia.`,
  };
}

export default async function SentencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const data = JSON.parse(readFileSync(join(process.cwd(), "public", "kalimat", `${l.slug}.json`), "utf8")) as KalimatData;
  // Yang pendek dulu: biasanya itu yang paling mudah.
  const units = unitsFor(l.slug)
    .map((u) => ({ id: u.id, title: u.title, level: u.level, list: [...(data.unit[u.id] ?? [])].sort((a, b) => a.t.length - b.t.length) }))
    .filter((u) => u.list.length > 0);
  const words = storyWords(
    l,
    units.map((u) => ({ id: u.id, sentences: u.list.map((s) => ({ text: s.t, meaning: s.ind })) })),
  );

  return (
    <Themed slug={l.slug}>
      <SentenceLibrary
        slug={l.slug}
        name={l.name}
        tts={l.tts}
        dir={l.dir}
        units={units}
        words={words}
        hero={
          <PageHero slug={l.slug} height={340} overlap={96}>
            <div className="stack">
              <nav className="crumbs" aria-label="Lokasi">
                <Link href="/">Beranda</Link>
                <span aria-hidden>/</span>
                <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
                <span aria-hidden>/</span>
                <span>Kalimat</span>
              </nav>
              <h1>Latihan kalimat nyata</h1>
              <p className="lead">
                Kalimat bahasa {l.name} sesuai kosakata tiap unit, kebanyakan ditulis penutur sungguhan di Tatoeba. Dengarkan, ketuk kata
                yang belum kamu tahu, lalu latih dengan menyusunnya sendiri.
              </p>
              <VoiceNotice tts={l.tts} name={l.name} />
            </div>
          </PageHero>
        }
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="tiny muted">
            Kalimat dan terjemahan dari{" "}
            <a href="https://tatoeba.org" target="_blank" rel="noreferrer">
              Tatoeba
            </a>{" "}
            (lisensi{" "}
            <a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noreferrer">
              CC BY 2.0 FR
            </a>
            ). Sebagian terjemahan didapat lewat perantara kalimat bahasa Inggris. Mau tahu sumber dan penulisnya? Buka kalimatnya di
            Tatoeba.
          </p>
        </div>
      </section>
    </Themed>
  );
}
