import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getLanguage, languages } from "@/data";
import { stageById, stagesFor } from "@/data/levelPaths";
import { stageContent } from "@/data/levelPathContent";
import { StageSteps } from "@/components/path/StageSteps";
import { stageMaterials } from "@/components/path/StageMaterial";
import { stageGuide } from "@/data/stageGuides";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.flatMap((l) => stagesFor(l.slug).map((s) => ({ slug: l.slug, stage: s.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; stage: string }> }): Promise<Metadata> {
  const { slug, stage } = await params;
  const l = getLanguage(slug);
  const s = stageById(slug, stage);
  if (!l || !s) return {};
  return {
    title: `Jalur belajar ${s.label}: bahasa ${l.name} ${s.cefr.join("–")}`,
    description: `Langkah demi langkah menuju ${s.label} dengan materi penjelasan: unit pelajaran, tata bahasa, bacaan, dan latihan ujian bahasa ${l.name} tingkat ${s.cefr.join("–")}.`,
  };
}

/** Satu tahap: tujuan, langkah berurutan dengan progres, lalu tautan ke tahap berikutnya. */
export default async function StagePage({ params }: { params: Promise<{ slug: string; stage: string }> }) {
  const { slug, stage } = await params;
  const l = getLanguage(slug);
  const s = stageById(slug, stage);
  if (!l || !s) notFound();
  const all = stagesFor(slug);
  const i = all.findIndex((x) => x.id === s.id);
  const prev = all[i - 1];
  const next = all[i + 1];
  const base = `/bahasa/${l.slug}/tingkat/`;

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/jalur/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={base}>Per tingkat</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{s.label}</span>
          </nav>
          <h1>
            Jalur {s.label} {s.label.includes(s.cefr.join("–")) ? null : <span className="level-chip">{s.cefr.join("–")}</span>}
          </h1>
          <p className="lead">
            Tahap {i + 1} dari {all.length}. Setelah tahap ini: {s.goal.charAt(0).toLowerCase() + s.goal.slice(1)}
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap stack" style={{ maxWidth: 860, display: "grid", gap: 32 }}>
          <StageSteps data={stageContent(l, s)} guide={stageGuide(l.slug, s.id)} materials={stageMaterials(l, s)} />
          <nav className="stage-nav" aria-label="Tahap lain">
            {prev ? (
              <Link className="btn btn-sm" href={`${base}${prev.id}/`}>
                <ChevronLeft size={16} aria-hidden /> {prev.label}
              </Link>
            ) : (
              <span />
            )}
            <Link className="btn btn-sm" href={base}>
              Semua tahap
            </Link>
            {next ? (
              <Link className="btn btn-primary btn-sm" href={`${base}${next.id}/`}>
                Tahap berikutnya: {next.label} <ChevronRight size={16} aria-hidden />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </section>
    </Themed>
  );
}
