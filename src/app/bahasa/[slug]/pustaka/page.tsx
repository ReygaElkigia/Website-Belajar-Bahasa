import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { BookA, BookOpenText, Briefcase, Brush, Clapperboard, Compass, MessageSquareQuote, PenLine, Puzzle, Target, Type } from "lucide-react";
import { getLanguage, languages } from "@/data";
import { mediaFor } from "@/data/media";
import { writingPracticeFor } from "@/data/writingPractice";
import { workPracticeFor } from "@/data/workPractice";
import { hasWordlist } from "@/data/wordlists/meta";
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
    title: `Pustaka bahasa ${l.name}`,
    description: `Semua materi bahasa ${l.name} di satu tempat: huruf, tata bahasa, bacaan, kalimat nyata, menulis, bahasa kerja, dan tontonan.`,
  };
}

/**
 * Pustaka: semua materi rujukan satu bahasa dikumpulkan di satu halaman,
 * supaya menu bahasa cukup berisi Jalur, Buku pelajaran, dan Pustaka.
 */
export default async function LibraryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const base = `/bahasa/${l.slug}/`;

  const groups: { title: string; items: { href: string; title: string; about: string; icon: typeof Type }[] }[] = [
    {
      title: "Dasar",
      items: [
        { href: `${base}huruf/`, title: l.alphabet.title, about: "Aksara dan bunyinya, lengkap dengan suara.", icon: Type },
        ...(l.slug === "jepang"
          ? [{ href: `${base}kanji/`, title: "Kanji JLPT", about: "Kanji N5 sampai N1 dengan bacaan, contoh kata, dan urutan goresan.", icon: Brush }]
          : []),
        { href: `${base}penempatan/`, title: "Tes penempatan", about: "Cari tahu levelmu, biar Jalur dimulai dari tempat yang pas.", icon: Target },
        { href: base, title: `Tentang bahasa ${l.name}`, about: "Gambaran bahasa, penuturnya, dan apa saja yang bisa dipelajari di sini.", icon: Compass },
      ],
    },
    {
      title: "Rujukan",
      items: [
        ...(hasWordlist(l.slug)
          ? [{ href: `${base}kosakata/`, title: "Kosakata per tingkat", about: "Daftar kata tiap tingkat ujian dengan suara, tanda hafal, dan kuis.", icon: BookA }]
          : []),
        { href: `${base}tata-bahasa/`, title: "Tata bahasa", about: "Semua topik dari A1 sampai C2 beserta latihannya.", icon: Puzzle },
        { href: `${base}bacaan/`, title: "Bacaan bertingkat", about: "Cerita dan dialog bersuara dengan soal pemahaman.", icon: BookOpenText },
        { href: `${base}kalimat/`, title: "Kalimat nyata", about: "Kalimat asli dengan terjemahan untuk latihan menyusun dan mendengar.", icon: MessageSquareQuote },
      ],
    },
    {
      title: "Keterampilan",
      items: [
        ...(writingPracticeFor(l.slug) ? [{ href: `${base}menulis/`, title: "Menulis", about: "Dari perkenalan diri sampai esai, dengan contoh jawaban.", icon: PenLine }] : []),
        ...(workPracticeFor(l.slug) ? [{ href: `${base}kerja/`, title: "Bahasa kerja", about: "Email resmi, presentasi, wawancara, dan negosiasi.", icon: Briefcase }] : []),
        ...(mediaFor(l.slug) ? [{ href: `${base}tonton/`, title: "Tonton", about: "Adegan bersuara, ungkapan khas, dan klip asli.", icon: Clapperboard }] : []),
      ],
    },
  ];

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={280} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href={`${base}jalur/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Pustaka</span>
          </nav>
          <h1>Pustaka bahasa {l.name}</h1>
          <p className="lead">Semua materi rujukan ada di sini. Kalau mau belajar urut dari awal, pakai Jalur atau Buku pelajaran.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="wrap library">
          {groups.filter((g) => g.items.length).map((g) => (
            <section key={g.title} className="library-group" aria-labelledby={`pustaka-${g.title}`}>
              <h2 id={`pustaka-${g.title}`}>{g.title}</h2>
              <ul className="library-grid">
                {g.items.map(({ href, title, about, icon: Icon }) => (
                  <li key={href}>
                    <Link className="library-card" href={href}>
                      <span className="library-icon" aria-hidden>
                        <Icon size={22} />
                      </span>
                      <span className="library-text">
                        <strong>{title}</strong>
                        <span className="small muted">{about}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </Themed>
  );
}
