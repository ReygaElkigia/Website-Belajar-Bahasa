import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages, unitPhrases, unitVocab } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { PageHero, Themed } from "@/components/anime/Themed";
import { PlacementTest, type PlacementLevel } from "@/components/path/PlacementTest";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Tes penempatan bahasa ${l.name}`,
    description: `Tes singkat untuk mengetahui level bahasa ${l.name} Anda, dari A1 sampai C2, lalu mulai jalur belajar dari unit yang sesuai.`,
  };
}

/** Kata dan frasa per level, diambil dari unit kurikulum, menjadi bahan soal tes penempatan. */
export default async function PlacementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const units = unitsFor(l.slug);
  const order: string[] = [];
  units.forEach((u) => {
    if (!order.includes(u.level)) order.push(u.level);
  });
  const levels: PlacementLevel[] = order.map((lv) => {
    const us = units.filter((u) => u.level === lv);
    const first = units.findIndex((u) => u.level === lv);
    return {
      level: lv,
      unit: { id: us[0].id, index: first, title: us[0].title },
      words: us.flatMap((u) => unitVocab(l, u.id).map((v) => ({ id: v.id, word: v.term.word, roman: v.term.roman, meaning: v.meaning }))),
      phrases: us.flatMap((u) => unitPhrases(l, u.id).map((p) => ({ id: p.id, word: p.term.word, roman: p.term.roman, meaning: p.meaning }))),
    };
  });

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href="/bahasa/">Bahasa</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/jalur/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Tes penempatan</span>
          </nav>
          <h1>Tes penempatan</h1>
          <p className="lead">
            Sudah bisa sedikit bahasa {l.name}? Jawab beberapa soal dari level A1 sampai C2. Tes berhenti saat soalnya mulai terlalu sulit,
            lalu jalur belajar dimulai dari unit yang sesuai. Unit sebelumnya tetap terbuka untuk diulang.
          </p>
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <PlacementTest lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }} levels={levels} />
        </div>
      </section>
    </Themed>
  );
}
