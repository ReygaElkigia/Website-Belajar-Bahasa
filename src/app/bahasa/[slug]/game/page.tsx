import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";
import { MiniGames } from "@/components/minigame/MiniGames";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Mini game bahasa ${l.name}`,
    description: `Lima mini game untuk menghafal kosakata bahasa ${l.name}: Hujan Kata, Susun Kata, Kartu Memori, Cocok atau Tidak, dan Dengar & Tebak, per level A1 sampai C2.`,
  };
}

export default async function MiniGamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const levels = [...new Set(unitsFor(l.slug).map((u) => u.level as string))];

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={300} overlap={90}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Mini game</span>
          </nav>
          <h1>Mini game bahasa {l.name}</h1>
          <p className="lead">Hafalkan kosakata sambil bermain: tangkap kata yang jatuh, susun hurufnya, cari pasangan kartunya, adu cepat menebak artinya, atau tebak dari suaranya saja.</p>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <MiniGames lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }} levels={levels} />
        </div>
      </section>
    </Themed>
  );
}
