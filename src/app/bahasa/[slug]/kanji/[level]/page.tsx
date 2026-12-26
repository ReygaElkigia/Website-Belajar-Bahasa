import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { kanjiIndex } from "@/data/kanji";
import { groupsFor } from "@/data/kanji/groups";
import { KANJI_LEVELS, LEVEL_INFO, type KanjiLevel } from "@/data/kanji/meta";
import { PageHero, Themed } from "@/components/anime/Themed";
import { KanjiLibrary } from "@/components/kanji/KanjiLibrary";
import { KanjiCredit } from "@/components/kanji/KanjiCredit";

export const dynamicParams = false;
export const generateStaticParams = () => KANJI_LEVELS.map((level) => ({ slug: "jepang", level }));

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level } = await params;
  const l = level as KanjiLevel;
  if (!kanjiIndex[l]) return {};
  return {
    title: `Kanji JLPT ${LEVEL_INFO[l].label}`,
    description: `${kanjiIndex[l].length} kanji JLPT ${LEVEL_INFO[l].label} dengan arti, on'yomi, kun'yomi, urutan goresan, contoh kata, latihan menulis, dan kuis.`,
  };
}

export default async function KanjiLevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const l = level as KanjiLevel;
  const rows = kanjiIndex[l];
  if (!rows) notFound();
  const groups = groupsFor(l, rows);
  const { label, blurb } = LEVEL_INFO[l];
  const themed = l === "n5" || l === "n4";
  const hero = (
    <PageHero slug="jepang" height={320} overlap={96}>
      <div className="stack">
        <nav className="crumbs" aria-label="Lokasi">
          <Link href="/">Beranda</Link>
          <span aria-hidden>/</span>
          <Link href="/bahasa/jepang/">Jepang</Link>
          <span aria-hidden>/</span>
          <Link href="/bahasa/jepang/kanji/">Kanji</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{label}</span>
        </nav>
        <h1>Kanji {label}</h1>
        <p className="lead">
          {rows.length.toLocaleString("id-ID")} kanji dalam {groups.length} kelompok kecil. {blurb}
        </p>
        <nav className="chips" aria-label="Level kanji">
          {KANJI_LEVELS.map((x) => (
            <Link key={x} className="chip" href={`/bahasa/jepang/kanji/${x}/`} aria-current={x === l ? "page" : undefined}>
              {LEVEL_INFO[x].label}
            </Link>
          ))}
        </nav>
      </div>
    </PageHero>
  );
  return (
    <Themed slug="jepang">
      <KanjiLibrary level={l} label={label} rows={rows} groups={groups} themed={themed} hero={hero} />
      <div className="wrap">
        <KanjiCredit />
      </div>
    </Themed>
  );
}
