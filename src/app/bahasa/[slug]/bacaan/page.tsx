import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { readingsFor } from "@/data/readings";
import { Reader } from "@/components/Reader";
import { PremiumGate } from "@/components/account/PremiumGate";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Bacaan bertingkat bahasa ${l.name}`,
    description: `Bacaan bertingkat bahasa ${l.name} dari A2 sampai C2, bersuara, dengan terjemahan per kalimat dan soal pemahaman.`,
  };
}

export default async function ReadingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const readings = readingsFor(l.slug, l.name);
  const levels = [...new Set(readings.map((r) => r.level))];

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={360} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Bacaan</span>
          </nav>
          <h1>Bacaan bertingkat</h1>
          <p className="lead">
            {readings.length} bacaan bahasa {l.name} dari {readings[0]?.level} sampai {readings[readings.length - 1]?.level}: perkenalan dan
            percakapan di kafe, surat dan cerita keluarga, debat dan berita, sampai dialog di klinik, ruang rapat, dan esai reflektif. Dengarkan,
            tebak artinya dulu, baru buka terjemahannya.
          </p>
          <nav className="reading-index" aria-label="Pilih cerita">
            {levels.map((lv) => (
              <div key={lv} className="reading-index-row">
                <span className="level-chip">{lv}</span>
                <span className="reading-index-links">
                  {readings
                    .filter((r) => r.level === lv)
                    .map((r) => (
                      <a key={r.id} href={`#${r.id}`}>
                        {r.title}
                      </a>
                    ))}
                </span>
              </div>
            ))}
          </nav>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>

      {readings.map((r) => (
        <section key={r.id} id={r.id} className="section reading-section">
          <div className="wrap reading-wrap">
            <header className="section-head">
              <span className="level-chip">{r.level}</span>
              <h2>{r.title}</h2>
              <p className="muted">{r.summary}</p>
              <ul className="focus-list" aria-label="Yang dilatih">
                {r.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </header>
            <PremiumGate level={r.level} what="bacaan ini">
              <Reader reading={r} langSlug={l.slug} tts={l.tts} dir={l.dir} />
            </PremiumGate>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="wrap">
          <div className="panel row between">
            <div>
              <h3 style={{ marginBottom: 4 }}>Ingin tahu pola kalimatnya?</h3>
              <p className="small muted">Pola kalimat tiap level, dari A1 sampai C2, dijelaskan di catatan tata bahasa.</p>
            </div>
            <Link className="btn btn-primary" href={`/bahasa/${l.slug}/tata-bahasa/#b1`}>
              Buka tata bahasa dan latihan
            </Link>
          </div>
        </div>
      </section>
    </Themed>
  );
}
