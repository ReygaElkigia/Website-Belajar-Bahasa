import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage } from "@/data";
import { PageHero, Themed } from "@/components/anime/Themed";
import { StrokePractice } from "@/components/writing/StrokePractice";
import { WRITING_RULES, WRITING_SLUGS as SLUGS, writingSets } from "@/data/writingSets";

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Latihan menulis huruf ${l.name}`,
    description: `Latihan menulis ${l.alphabet.title.toLowerCase()} dengan urutan goresan, kotak jiplak, dan lembar latihan yang bisa dicetak.`,
  };
}

export default async function WritingScriptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l || !(SLUGS as readonly string[]).includes(slug)) notFound();
  const s = slug as (typeof SLUGS)[number];

  const sets = writingSets(l);
  const r = WRITING_RULES[s];

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/huruf/`}>{l.alphabet.title}</Link>
            <span aria-hidden>/</span>
            <span>Latihan menulis</span>
          </nav>
          <h1>Latihan menulis huruf</h1>
          <p className="lead">
            Seperti buku latihan menulis: lihat urutan goresannya, jiplak huruf samar, lalu tulis sendiri dengan jari atau mouse. Lembar latihannya bisa
            dicetak untuk ditulis dengan pensil.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" href={`/bahasa/${l.slug}/huruf/buku/`}>
              Buka buku latihan menulis
            </Link>
          </div>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap stack">
          <div className="panel">
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>{r.title}</h2>
            <ol className="sp-rules">
              {r.rules.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <p className="tiny muted mt-3">{r.source}</p>
            {s === "jepang" && (
              <p className="small mt-3">
                Urutan goresan kanji N5 sampai N1 ada di <Link href="/bahasa/jepang/kanji/">halaman Kanji</Link>.
              </p>
            )}
          </div>
          <StrokePractice sets={sets} tts={l.tts} dir={l.dir} langName={l.name} speakable={s !== "korea"} />
        </div>
      </section>
    </Themed>
  );
}
