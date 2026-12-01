import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { writingPracticeFor } from "@/data/writingPractice";
import { ExamParts } from "@/components/ExamParts";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => writingPracticeFor(l.slug)).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Latihan menulis bahasa ${l.name}`,
    description: `Latihan menulis bahasa ${l.name} bertahap dari A1 sampai C2: perkenalan diri, pesan, email, opini, laporan, dan esai, dengan contoh jawaban.`,
  };
}

export default async function WritingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  const writing = writingPracticeFor(slug);
  if (!l || !writing) notFound();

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
            <span>Menulis</span>
          </nav>
          <h1>Menulis bertahap</h1>
          <p className="lead">
            Enam tugas menulis bahasa {l.name}, satu untuk tiap level: dari memperkenalkan diri di A1 sampai esai reflektif di C2. Tulis
            jawaban Anda dulu, lalu bandingkan dengan contoh dan nilai sendiri dengan daftar periksa.
          </p>
          {["jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"].includes(l.slug) && (
            <p className="small">
              Belum lancar menulis hurufnya? Mulai dari <Link href={`/bahasa/${l.slug}/huruf/tulis/`}>latihan menulis huruf dengan urutan goresan</Link>.
            </p>
          )}
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <ExamParts exam={writing} tts={l.tts} dir={l.dir} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="panel row between">
            <div>
              <h3 style={{ marginBottom: 4 }}>Butuh pola kalimatnya?</h3>
              <p className="small muted">Catatan tata bahasa per level ada di halaman bahasa, dari A1 sampai C2.</p>
            </div>
            <Link className="btn btn-primary" href={`/bahasa/${l.slug}/#tata-bahasa-lanjut`}>
              Buka catatan tata bahasa
            </Link>
          </div>
        </div>
      </section>
    </Themed>
  );
}
