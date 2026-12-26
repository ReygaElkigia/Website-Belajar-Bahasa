import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage } from "@/data";
import { WORDLIST_LEVELS, themesFor, wordsFor } from "@/data/wordlists";
import { PageHero, Themed } from "@/components/anime/Themed";
import { WordLibrary } from "@/components/wordlist/WordLibrary";

export const dynamicParams = false;
export const generateStaticParams = () => Object.entries(WORDLIST_LEVELS).flatMap(([slug, lvs]) => lvs.map((lv) => ({ slug, level: lv.id })));

const levelOf = (slug: string, level: string) => WORDLIST_LEVELS[slug]?.find((x) => x.id === level);

export async function generateMetadata({ params }: { params: Promise<{ slug: string; level: string }> }): Promise<Metadata> {
  const { slug, level } = await params;
  const l = getLanguage(slug);
  const lv = levelOf(slug, level);
  if (!l || !lv) return {};
  return {
    title: `Kosakata bahasa ${l.name} ${lv.label}`,
    description: `${wordsFor(slug, level).length} kata bahasa ${l.name} tingkat ${lv.label} per tema, dengan arti dalam bahasa Indonesia, suara, kartu hafalan, dan kuis.`,
  };
}

export default async function WordlistLevelPage({ params }: { params: Promise<{ slug: string; level: string }> }) {
  const { slug, level } = await params;
  const l = getLanguage(slug);
  const lv = levelOf(slug, level);
  if (!l || !lv) notFound();
  const words = wordsFor(slug, level);
  const base = `/bahasa/${slug}/`;
  const themes = themesFor(slug, level);
  const hero = (
    <PageHero slug={slug} height={320} overlap={96}>
      <div className="stack">
        <nav className="crumbs" aria-label="Lokasi">
          <Link href={`${base}jalur/`}>{l.name}</Link>
          <span aria-hidden>/</span>
          <Link href={`${base}kosakata/`}>Kosakata</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{lv.label}</span>
        </nav>
        <h1>Kosakata {lv.label}</h1>
        <p className="lead">
          {words.length.toLocaleString("id-ID")} kata dalam {themes.length} tema. {lv.blurb}
        </p>
        <nav className="chips" aria-label="Tingkat kosakata">
          {WORDLIST_LEVELS[slug].map((x) => (
            <Link key={x.id} className="chip" href={`${base}kosakata/${x.id}/`} aria-current={x.id === level ? "page" : undefined}>
              {x.label}
            </Link>
          ))}
        </nav>
      </div>
    </PageHero>
  );
  return (
    <Themed slug={slug}>
      <WordLibrary ctx={{ slug, name: l.name, tts: l.tts, dir: l.dir, level, label: lv.label }} words={words} themes={themes} hero={hero} />
    </Themed>
  );
}
