import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { stagesFor } from "@/data/levelPaths";
import { stageContent } from "@/data/levelPathContent";
import { StageList } from "@/components/path/StageList";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => stagesFor(l.slug).length).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  const labels = stagesFor(slug).map((s) => s.label);
  return {
    title: `Buku pelajaran bahasa ${l.name} per tingkat`,
    description: `Belajar bahasa ${l.name} bertahap dengan target yang jelas: ${labels.join(", ")}. Setiap tahap berisi unit, tata bahasa, bacaan, dan latihan ujian.`,
  };
}

/** Semua tahap satu bahasa, dari pemula sampai mahir. */
export default async function LevelPathsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  const stages = stagesFor(slug);
  if (!l || !stages.length) notFound();
  const cards = stages.map((s) => {
    const c = stageContent(l, s);
    return {
      id: s.id,
      label: s.label,
      cefr: s.cefr.join("–"),
      goal: s.goal,
      exams: c.exams.map((e) => e.name),
      units: c.units,
      grammar: c.grammar,
      readings: c.readings,
    };
  });

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/jalur/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Buku pelajaran</span>
          </nav>
          <h1>Buku pelajaran bahasa {l.name}</h1>
          <p className="lead">
            Satu buku untuk setiap tingkat kemampuan. Setiap buku dibaca bab demi bab di satu halaman: kosakata, frasa, tata bahasa, bacaan, dan persiapan ujian. Kesetaraan dengan level CEFR adalah perkiraan.
          </p>
          <p className="small">
            Belum tahu levelmu? <Link href={`/bahasa/${l.slug}/penempatan/`}>Ikuti tes penempatan</Link>.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <StageList slug={l.slug} stages={cards} />
        </div>
      </section>
    </Themed>
  );
}
