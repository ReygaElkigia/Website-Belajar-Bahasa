import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";
import { SentencePractice } from "@/components/kalimat/SentencePractice";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Latihan kalimat nyata bahasa ${l.name}`,
    description: `Susun kalimat dan latih pendengaran dengan kalimat bahasa ${l.name} asli dari Tatoeba, lengkap dengan terjemahan bahasa Indonesia.`,
  };
}

export default async function SentencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const units = unitsFor(l.slug).map((u) => ({ id: u.id, title: u.title, level: u.level }));

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={340} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href="/bahasa/">Bahasa</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Kalimat</span>
          </nav>
          <h1>Latihan kalimat nyata</h1>
          <p className="lead">
            Kalimat bahasa {l.name} yang ditulis penutur sungguhan di Tatoeba, dipilih sesuai kosakata setiap unit. Susun kepingan katanya,
            atau dengarkan lalu tebak artinya.
          </p>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <SentencePractice slug={l.slug} tts={l.tts} dir={l.dir} langName={l.name} units={units} />
          <p className="tiny muted mt-6">
            Kalimat dan terjemahan dari{" "}
            <a href="https://tatoeba.org" target="_blank" rel="noreferrer">
              Tatoeba
            </a>{" "}
            (lisensi{" "}
            <a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noreferrer">
              CC BY 2.0 FR
            </a>
            ). Sebagian terjemahan disambungkan lewat kalimat bahasa Inggris; setiap kalimat bisa dibuka di Tatoeba untuk melihat sumber dan
            penulisnya.
          </p>
        </div>
      </section>
    </Themed>
  );
}
