import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLanguage, languages, unitVocab } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { stagesFor } from "@/data/levelPaths";
import { readingsFor } from "@/data/readings";
import { themeFor } from "@/data/themes";
import { PathMap } from "@/components/path/PathMap";
import { PathStart } from "@/components/path/PathStart";
import { SpeakButton } from "@/components/Speak";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";
import { kanjiIndex } from "@/data/kanji";
import { LEVEL_INFO } from "@/data/kanji/meta";
import { grammarByUnit } from "@/data/stagePlan";
import { languageIntro } from "@/data/languageIntro";
import { pronunciationIntro } from "@/data/pronunciationIntro";
import { examById } from "@/data/exams";
import { FREE_UNITS, SPEAKING_UNITS } from "@/data/speaking/units";
import { unitPhrasesAll } from "@/data/speaking";
import { kanjiTrack, liteTrack } from "@/lib/pathTracks";
import { letterTrack } from "@/lib/writeInfo";
import type { PathExtras, StageCover } from "@/lib/pathPlan";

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
  const stageLite = stages.map((s) => ({ id: s.id, label: s.label, cefr: s.cefr, goal: s.goal }));
  const hurufTrack = letterTrack(l.slug, l.alphabet);
  // Urutan sama dengan Buku pelajaran: huruf di tingkat pertama, kanji di setiap tingkat (Jepang), tata bahasa per unit.
  const extras: PathExtras = {
    intro: languageIntro(l.slug, l.name) ? { name: l.name, glyph: l.glyph, pron: !!pronunciationIntro(l.slug, l.name) } : undefined,
    huruf: hurufTrack ? liteTrack(hurufTrack) : undefined,
    kanji: Object.fromEntries(stages.flatMap((s) => (s.kanji ? [[s.id, liteTrack(kanjiTrack(s.kanji, LEVEL_INFO[s.kanji].label, kanjiIndex[s.kanji]))]] : []))),
  };
  const grammar: Record<string, { id: string; title: string }[]> = {};
  for (const s of stages)
    for (const [unit, topics] of grammarByUnit(l.slug, units, s.cefr)) grammar[unit] = topics.filter((t) => t.drills.length).map((t) => ({ id: t.id, title: t.title }));
  const top = units[units.length - 1].level;
  // Cerita A2 setelah unit 12; cerita level lain setelah unit terakhir di levelnya.
  const storyAfter = (level: string) => (level === "A2" ? 11 : Math.max(0, units.map((u) => u.level as string).lastIndexOf(level)));
  const storyRows = stories.map((s) => ({ after: s.afterUnit ? units.findIndex((u) => u.id === s.afterUnit) : storyAfter(s.level), id: s.id, title: s.title, level: s.level, dialog: s.dialog }));
  // Penjelasan isi tiap tingkat: dihitung dari unit, kanji, tata bahasa, dan bacaan yang sama dengan jalurnya.
  const covers: Record<string, StageCover> = {};
  stages.forEach((s, i) => {
    const us = units.filter((u) => (s.cefr as string[]).includes(u.level));
    const ids = new Set(us.map((u) => u.id));
    const read = storyRows.filter((r) => ids.has(units[r.after]?.id));
    covers[s.id] = {
      letters: i === 0 && hurufTrack ? [...new Set(hurufTrack.lessons.map((x) => x.part))] : undefined,
      units: us.map((u) => u.title),
      words: us.reduce((n, u) => n + unitVocab(l, u.id).length, 0),
      // Semua frasa yang dilatih di pelajaran Frasa dan Ucapan siap pakai, termasuk frasa tambahan naskah berbicara.
      phrases: us.reduce((n, u) => n + unitPhrasesAll(l, u.id).length, 0),
      kanji: s.kanji ? { label: LEVEL_INFO[s.kanji].label, count: kanjiIndex[s.kanji].length } : undefined,
      grammar: us.flatMap((u) => (grammar[u.id] ?? []).map((t) => t.title)),
      stories: read.filter((r) => !r.dialog).length,
      dialogs: read.filter((r) => r.dialog).length,
      talk: us.filter((u) => SPEAKING_UNITS.has(u.id)).length,
      free: us.filter((u) => FREE_UNITS.has(u.id)).length,
      exams: s.exams.map((e) => examById[e]?.name ?? e),
    };
  });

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
              <PathStart slug={l.slug} units={units.map((u) => ({ id: u.id, title: u.title, level: u.level }))} stages={stageLite} extras={extras} />
            </Suspense>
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
              stages={stageLite}
              extras={extras}
              grammar={grammar}
              covers={covers}
              stories={storyRows}
            />
          </Suspense>
        </div>
      </section>
    </Themed>
  );
}
