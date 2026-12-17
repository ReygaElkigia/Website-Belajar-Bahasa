import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getLanguage } from "@/data";
import { WORDLIST_LEVELS, wordCounts, wordsFor } from "@/data/wordlists";
import { PageHero, Themed } from "@/components/anime/Themed";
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
  const levels = wordCounts(slug);
  const total = levels.reduce((n, x) => n + x.count, 0);
  const base = `/bahasa/${slug}/`;
  let before = 0;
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
            {total.toLocaleString("id-ID")} kata untuk persiapan ujian, di luar kosakata unit Jalur. Dengarkan, tandai yang sudah hafal, lalu uji
            dirimu dengan kuis. Kata hafal muncul lagi untuk diulang beberapa hari kemudian supaya tidak lupa.
          </p>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <WordReviewSummary slug={slug} />
          <ol className="kj-levels">
            {levels.map((lv) => {
              before += lv.count;
              return (
                <li key={lv.id}>
                  <Link className="kj-level-card" href={`${base}kosakata/${lv.id}/`}>
                    <span className="kj-level-badge" data-long={lv.label.length > 3 || undefined}>
                      {lv.label}
                    </span>
                    <span className="kj-level-text">
                      <strong>{lv.count.toLocaleString("id-ID")} kata</strong>
                      <span className="small muted">{lv.blurb}</span>
                      <span className="tiny muted">
                        Kira-kira CEFR {lv.cefr}. Total sampai tingkat ini: {before.toLocaleString("id-ID")}
                      </span>
                    </span>
                    <span className="kj-level-sample wl-sample" lang={l.tts} aria-hidden>
                      {wordsFor(slug, lv.id)[0]?.w}
                    </span>
                    <ArrowRight size={18} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ol>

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
