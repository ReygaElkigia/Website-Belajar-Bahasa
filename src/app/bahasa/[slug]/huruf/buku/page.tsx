import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage } from "@/data";
import { PageHero, Themed } from "@/components/anime/Themed";
import { WritingBook } from "@/components/writing/WritingBook";
import { WRITING_RULES, WRITING_SLUGS, isWritingSlug, writingBookSets } from "@/data/writingSets";

export const dynamicParams = false;

export function generateStaticParams() {
  return WRITING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Buku latihan menulis ${l.alphabet.title.toLowerCase()} bahasa ${l.name}`,
    description: `Buku latihan menulis ${l.alphabet.title.toLowerCase()} mirip buku tulis sekolah: contoh dengan urutan goresan, kotak jiplak yang makin samar, kotak kosong untuk menulis berulang, dan latihan kata. Tulisanmu tersimpan di perangkat dan bisa dihapus kapan saja.`,
  };
}

/** Huruf yang ada di berkas data goresan, urut sesuai berkasnya. */
const strokeChars = (file: string) =>
  Object.keys((JSON.parse(readFileSync(join(process.cwd(), "public", "strokes", `${file}.json`), "utf8")) as { chars: Record<string, unknown> }).chars);

export default async function WritingBookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l || !isWritingSlug(slug)) notFound();
  const sets = writingBookSets(l, strokeChars);
  const r = WRITING_RULES[slug];

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={300} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/huruf/`}>{l.alphabet.title}</Link>
            <span aria-hidden>/</span>
            <span>Buku latihan menulis</span>
          </nav>
          <h1>Buku latihan menulis</h1>
          <p className="lead">
            Mirip buku tulis waktu SD: tiap huruf dapat satu baris. Jiplak dulu, lalu tulis sendiri berulang kali pakai jari, stylus, atau
            mouse. Tulisanmu tersimpan di perangkat ini, jadi bisa kamu lanjutkan kapan saja.
          </p>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap stack">
          <details className="panel wb-rules">
            <summary>{r.title}</summary>
            <ol className="sp-rules">
              {r.rules.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <p className="tiny muted mt-3">{r.source}</p>
            <p className="small mt-3">
              Mau lihat satu huruf lebih rinci atau mencetak lembar latihan? Buka{" "}
              <Link href={`/bahasa/${l.slug}/huruf/tulis/`}>latihan menulis huruf</Link>.
            </p>
          </details>
          <WritingBook slug={l.slug} sets={sets} tts={l.tts} dir={l.dir} speakable={slug !== "korea"} />
        </div>
      </section>
    </Themed>
  );
}
