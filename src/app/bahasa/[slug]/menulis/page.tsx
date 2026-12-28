import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { writingPracticeFor } from "@/data/writingPractice";
import { MODEL_GIST, writingSteps } from "@/data/writingHelp";
import { isWritingSlug } from "@/data/writingSlugs";
import { WritingLibrary } from "@/components/menulis/WritingLibrary";
import type { WriteTask } from "@/components/menulis/text";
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
  const steps = writingSteps(slug);
  const tasks = writing.parts.flatMap((p, i): WriteTask[] => {
    const q = p.questions[0];
    if (q.type !== "write") return [];
    const [level] = p.title.split(" · ");
    return [
      {
        id: p.id,
        level,
        title: q.task ?? p.title,
        prompt: q.prompt,
        minutes: q.minutes ?? 10,
        unit: q.unit ?? "kata",
        min: q.minWords ?? 0,
        checklist: q.checklist,
        model: q.model ?? "",
        gist: MODEL_GIST[i],
        steps: steps[i],
      },
    ];
  });

  return (
    <Themed slug={l.slug}>
      <WritingLibrary
        lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }}
        exam={writing.id}
        tasks={tasks}
        script={isWritingSlug(l.slug)}
        hero={
          <PageHero slug={l.slug} height={340} overlap={96}>
            <div className="stack">
              <nav className="crumbs" aria-label="Lokasi">
                <Link href="/">Beranda</Link>
                <span aria-hidden>/</span>
                <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
                <span aria-hidden>/</span>
                <span>Menulis</span>
              </nav>
              <h1>Menulis bertahap</h1>
              <p className="lead">
                Enam tugas menulis bahasa {l.name}, dari memperkenalkan diri di A1 sampai esai di C2. Kumpulkan ide, tulis selangkah demi
                selangkah dengan bantuan frasa, lalu bandingkan dengan contoh.
              </p>
              {isWritingSlug(l.slug) && (
                <p className="small">
                  Belum lancar menulis hurufnya? Mulai dari <Link href={`/bahasa/${l.slug}/huruf/buku/`}>buku latihan menulis huruf</Link>.
                </p>
              )}
            </div>
          </PageHero>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="panel row between">
            <div>
              <h3 style={{ marginBottom: 4 }}>Butuh pola kalimatnya?</h3>
              <p className="small muted">Catatan tata bahasa per tingkat ada di halaman bahasa, dari A1 sampai C2.</p>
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
