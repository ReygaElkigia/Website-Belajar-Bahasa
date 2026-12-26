import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { stageById, stagesFor } from "@/data/levelPaths";
import { stageBook } from "@/components/path/StageBookContent";
import { StageBook } from "@/components/path/StageBook";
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
    title: `Buku pelajaran ${s.label}: bahasa ${l.name} ${s.cefr.join("–")}`,
    description: `Buku pelajaran bahasa ${l.name} tingkat ${s.label}, dibaca bab demi bab: kosakata, frasa, tata bahasa, bacaan, dan persiapan ujian, dijelaskan dalam bahasa Indonesia.`,
  };
}

/** Buku pelajaran satu tingkat: semua bab di satu halaman, dibaca seperti buku. */
export default async function StagePage({ params }: { params: Promise<{ slug: string; stage: string }> }) {
  const { slug, stage } = await params;
  const l = getLanguage(slug);
  const s = stageById(slug, stage);
  if (!l || !s) notFound();
  const all = stagesFor(slug);
  const i = all.findIndex((x) => x.id === s.id);
  const next = all[i + 1];
  const pages = stageBook(l, s);

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={300} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href={`/bahasa/${l.slug}/jalur/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/tingkat/`}>Buku pelajaran</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{s.label}</span>
          </nav>
          <h1>
            Buku {s.label}{" "}
            {s.label.includes(s.cefr.join("–")) ? null : <span className="level-chip">{s.cefr.join("–")}</span>}
          </h1>
          <p className="lead">
            Tingkat {i + 1} dari {all.length} · {pages.length} halaman. Tiap bab bisa didengar, dimainkan percakapannya, lalu diuji di akhir.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <StageBook slug={l.slug} stageId={s.id} stageLabel={s.label} pages={pages} next={next ? { id: next.id, label: next.label } : undefined} />
        </div>
      </section>
    </Themed>
  );
}
