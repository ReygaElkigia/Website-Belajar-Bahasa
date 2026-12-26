import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage } from "@/data";
import { WORDLIST_LEVELS, themesFor, wordCounts } from "@/data/wordlists";
import { PageHero, Themed } from "@/components/anime/Themed";
import { WordLevels, type LevelRow } from "@/components/wordlist/WordLevels";
import { WordReviewSummary } from "@/components/wordlist/WordReviewSummary";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(WORDLIST_LEVELS).map((slug) => ({ slug }));

const EXAM: Record<string, string> = {
  inggris: "CEFR A1 sampai C1",
  jepang: "JLPT N5 sampai N1",
  mandarin: "HSK 1 sampai 6",
  korea: "TOPIK 1 sampai 6",
  jerman: "Goethe A1 sampai C1",
  prancis: "DELF A1 sampai DALF C1",
  spanyol: "DELE A1 sampai C1",
  italia: "CILS A1 sampai C1",
  rusia: "TORFL A1 sampai C1",
  arab: "CIMA A1 sampai C1",
  thai: "CEFR A1 sampai C1",
  hindi: "CEFR A1 sampai C1",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l || !WORDLIST_LEVELS[slug]) return {};
  return {
    title: `Kosakata bahasa ${l.name} per tingkat (${EXAM[slug]})`,
    description: `Daftar kosakata bahasa ${l.name} per tingkat ${EXAM[slug]} dengan arti, suara, tanda hafal, dan kuis.`,
  };
}

export default async function WordlistHome({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l || !WORDLIST_LEVELS[slug]) notFound();
  let total = 0;
  const levels: LevelRow[] = wordCounts(slug).map((lv) => {
    const themes = themesFor(slug, lv.id);
    // Tema yang dibagi ("Kata kerja 1") cukup disebut sekali.
    const names = [...new Set(themes.map((t) => t.title.replace(/ \d+$/, "")))];
    return { ...lv, themes: themes.length, peek: names.slice(0, 4), total: (total += lv.count) };
  });
  const base = `/bahasa/${slug}/`;
  return (
    <Themed slug={slug}>
      <PageHero slug={slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href={`${base}jalur/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={`${base}pustaka/`}>Pustaka</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Kosakata per tingkat</span>
          </nav>
          <h1>Kosakata {EXAM[slug]}</h1>
          <p className="lead">
            {total.toLocaleString("id-ID")} kata untuk persiapan ujian, dikelompokkan per tema. Balik kartunya, uji dengan kuis, dan ulangi
            beberapa hari kemudian supaya tidak lupa.
          </p>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <WordReviewSummary slug={slug} />
          <WordLevels slug={slug} levels={levels} />

          <div className="panel mt-7 kj-note">
            <h2 style={{ fontSize: 20 }}>Tentang daftar ini</h2>
            <p className="small">
              Daftar ini disusun Tutur dari kata yang sering dipakai di tiap tingkat, bukan salinan daftar resmi penyelenggara ujian. Ujian
              sungguhan bisa memuat kata di luar daftar ini, jadi anggap daftar ini peta belajar. Kosakata unit di Jalur dan Buku pelajaran
              melengkapinya: kata yang sudah ada di unit tidak selalu diulang di sini.
            </p>
          </div>
        </div>
      </section>
    </Themed>
  );
}
