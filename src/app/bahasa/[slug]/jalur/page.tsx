import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLanguage, languages, unitVocab } from "@/data";
import Link from "@/components/Link";
import { unitsFor } from "@/data/curriculum";
import { stagesFor } from "@/data/levelPaths";
import { readingsFor } from "@/data/readings";
import { themeFor } from "@/data/themes";
import { PathMap } from "@/components/path/PathMap";
import { PathStart } from "@/components/path/PathStart";
import { SpeakButton } from "@/components/Speak";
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
    title: `Belajar bahasa ${l.name}: jalur belajar`,
    description: `Belajar bahasa ${l.name} dari bahasa Indonesia lewat pelajaran lima menit yang terbuka bertahap: kosakata, frasa, menyusun kalimat, mendengar, dan berbicara.`,
  };
}

/** Halaman pembuka setiap bahasa: tujuan jelas, langsung ke pelajaran berikutnya. */
export default async function PathPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const t = themeFor(l.slug);
  const stories = readingsFor(l.slug, l.name);
  const units = unitsFor(l.slug);
  const stages = stagesFor(l.slug);
  const top = units[units.length - 1].level;
  // Cerita A2 setelah unit 12; cerita level lain setelah unit terakhir di levelnya.
  const storyAfter = (level: string) => (level === "A2" ? 11 : Math.max(0, units.map((u) => u.level as string).lastIndexOf(level)));

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={340} overlap={110}>
        <div className="path-hero">
          <div className="stack">
            <span className="path-hero-kicker">
              Dunia {t.name} · {units.length} unit · A1 sampai {top}
            </span>
            <div className="lang-title">
              <h1>Bahasa {l.name}</h1>
              <span className="native" lang={l.tts} dir={l.dir}>
                {l.native}
              </span>
              <SpeakButton text={l.native} lang={l.tts} />
            </div>
            <p className="lead path-hero-lead">
              Pelajaran lima menit, satu lingkaran demi satu lingkaran.
            </p>
            <Suspense>
              <PathStart slug={l.slug} units={units.map((u) => ({ id: u.id, title: u.title }))} alphabetTitle={l.alphabet.title} />
            </Suspense>
            {stages.length ? (
              <nav className="stage-chips small" aria-label="Belajar per tingkat">
                <Link href={`/bahasa/${l.slug}/tingkat/`}>
                  <strong>Per tingkat:</strong>
                </Link>
                {stages.map((s) => (
                  <Link key={s.id} className="btn btn-sm" href={`/bahasa/${l.slug}/tingkat/${s.id}/`}>
                    {s.label}
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>
        </div>
        <VoiceNotice tts={l.tts} name={l.name} />
      </PageHero>
      <section className="section path-section" id="jalur">
        <div className="wrap">
          <Suspense>
            <PathMap
              lang={{ slug: l.slug, name: l.name, tts: l.tts, glyph: l.glyph }}
              units={units.map((u) => ({ id: u.id, title: u.title, level: u.level, words: unitVocab(l, u.id).length }))}
              stories={stories.map((s) => ({ after: s.afterUnit ? units.findIndex((u) => u.id === s.afterUnit) : storyAfter(s.level), id: s.id, title: s.title, level: s.level, dialog: s.dialog }))}
            />
          </Suspense>
        </div>
      </section>
    </Themed>
  );
}
