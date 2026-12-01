import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { workPracticeFor } from "@/data/workPractice";
import { ExamParts } from "@/components/ExamParts";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => workPracticeFor(l.slug)).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Bahasa ${l.name} untuk kerja`,
    description: `Latihan email resmi, presentasi, menangani keluhan, wawancara kerja, dan negosiasi dalam bahasa ${l.name}, dengan contoh jawaban dan daftar periksa.`,
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  const work = workPracticeFor(slug);
  if (!l || !work) notFound();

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
            <span>Bahasa kerja</span>
          </nav>
          <h1>Bahasa {l.name} untuk kerja</h1>
          <p className="lead">
            Latihan B2–C1 untuk situasi kantor: menulis email resmi, presentasi satu menit, menanggapi keluhan, wawancara kerja, dan negosiasi harga. Kerjakan
            dulu, lalu bandingkan dengan contoh jawaban dan nilai sendiri dengan daftar periksa.
          </p>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <ExamParts exam={work} tts={l.tts} dir={l.dir} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="panel row between">
            <div>
              <h3 style={{ marginBottom: 4 }}>Perlu kosakatanya dulu?</h3>
              <p className="small muted">Unit profesi C1 berisi kosakata kesehatan, teknologi, pariwisata, dan pemasaran.</p>
            </div>
            <Link className="btn btn-primary" href={`/bahasa/${l.slug}/pemasaran/`}>
              Buka unit pemasaran
            </Link>
          </div>
        </div>
      </section>
    </Themed>
  );
}
