import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { dailyPhrases } from "@/data/daily";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";
import { DailyPractice } from "@/components/daily/DailyPractice";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Tugas harian bahasa ${l.name}`,
    description: `Lima kalimat bahasa ${l.name} setiap hari untuk diucapkan, dari salam dan perkenalan sampai percakapan sehari-hari. Yang masih salah bisa diulang.`,
  };
}

export default async function DailyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={300} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Tugas harian</span>
          </nav>
          <h1>Tugas harian</h1>
          <p className="lead">
            Lima kalimat bahasa {l.name} setiap hari. Dengarkan Ikana, lalu tirukan. Kata yang sudah jelas akan terbuka.
          </p>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="wrap" style={{ maxWidth: 980 }}>
          <div className="dl-wrap">
            <DailyPractice slug={l.slug} tts={l.tts} dir={l.dir} langName={l.name} phrases={dailyPhrases(l)} />
          </div>
        </div>
      </section>
    </Themed>
  );
}
