import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { exams } from "@/data/exams";
import { ExamCardGrid } from "@/components/ExamCardGrid";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => exams.some((e) => e.lang === l.slug)).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  const names = exams.filter((e) => e.lang === slug).map((e) => e.name);
  return {
    title: `Latihan ujian bahasa ${l.name}`,
    description: `Simulasi ${names.slice(0, 6).join(", ")} dengan jenis soal yang meniru format ujian aslinya.`,
  };
}

/** Daftar ujian untuk satu bahasa saja: tujuan menu Ujian saat bahasa sudah dipilih. */
export default async function LanguageExamsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  const list = exams.filter((e) => e.lang === slug);
  if (!l || !list.length) notFound();

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={300} overlap={90}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Ujian</span>
          </nav>
          <h1>Ujian bahasa {l.name}</h1>
          <p className="lead">
            {list.length} ujian kemahiran dengan jenis soal yang dibuat mirip ujian aslinya. Info formatnya kami ambil dari
            situs resmi penyelenggara, sedangkan soal latihannya ditulis tim Tutur.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap stack" style={{ display: "grid", gap: 32 }}>
          <ExamCardGrid exams={list} />
          <p className="small muted">
            Tutur tidak berafiliasi dengan penyelenggara ujian mana pun. Nama ujian adalah merek milik penyelenggaranya.
            Untuk pendaftaran, jadwal, dan biaya, selalu cek situs resminya. <Link href="/ujian/">Lihat ujian semua bahasa</Link>
          </p>
        </div>
      </section>
    </Themed>
  );
}
