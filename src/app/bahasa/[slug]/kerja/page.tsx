import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { hasWorkPractice, workPracticeFor } from "@/data/workPractice";
import { speakerNote } from "@/data/workHelp";
import { isWritingSlug } from "@/data/writingSlugs";
import { WorkLibrary } from "@/components/kerja/WorkLibrary";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => hasWorkPractice(l.slug)).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Bahasa ${l.name} untuk kerja`,
    description: `Latihan percakapan kerja bahasa ${l.name}: menenangkan tamu yang marah, wawancara kerja, tawar harga, email resmi, dan presentasi satu menit.`,
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  const work = workPracticeFor(slug);
  if (!l || !work) notFound();

  return (
    <Themed slug={l.slug}>
      <WorkLibrary
        lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }}
        exam={work.id}
        scenes={work.scenes}
        talks={work.talks}
        mails={work.mails}
        tone={work.tone}
        script={isWritingSlug(l.slug)}
        note={speakerNote(l.slug)}
        hero={
          <PageHero slug={l.slug} height={340} overlap={96}>
            <div className="stack">
              <nav className="crumbs" aria-label="Lokasi">
                <Link href="/">Beranda</Link>
                <span aria-hidden>/</span>
                <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
                <span aria-hidden>/</span>
                <span>Bahasa kerja</span>
              </nav>
              <h1>Bahasa {l.name} untuk kerja</h1>
              <p className="lead">
                Latihan B2–C1 untuk urusan kantor. Tenangkan tamu yang marah, jalani wawancara, tawar harga, lalu tulis email dan
                presentasi satu menit. Lawan bicaramu bereaksi terhadap tiap jawaban.
              </p>
            </div>
          </PageHero>
        }
      />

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
