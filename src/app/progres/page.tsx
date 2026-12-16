import type { Metadata } from "next";
import { ProgressView } from "@/components/ProgressView";
import { concepts, languages } from "@/data";
import { PageHero } from "@/components/anime/Themed";

export const metadata: Metadata = {
  title: "Progres saya",
  description: "Lihat runtunan hari belajarmu, unit yang sudah selesai, dan kata yang sudah kamu hafal.",
};

export default function ProgressPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Progres saya</h1>
          <p className="lead">Catatan belajarmu di perangkat ini.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <ProgressView languages={languages.map((l) => ({ slug: l.slug, name: l.name }))} conceptCount={concepts.length} />
        </div>
      </section>
    </>
  );
}
