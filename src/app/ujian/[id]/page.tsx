import type { Metadata } from "next";
import Link from "@/components/Link";
import { MorphText } from "@/components/fx/Morph";
import { notFound } from "next/navigation";
import { ExternalLink, Info } from "lucide-react";
import { getLanguage } from "@/data";
import { examById, exams, isFreeExam, questionCount } from "@/data/exams";
import { RENAMED_EXAMS } from "@/data/exams/renamed";
import { siteUrl } from "@/lib/site";
import { PremiumGate } from "@/components/account/PremiumGate";
import { ExamParts } from "@/components/ExamParts";
import { ExamBank } from "@/components/ExamBank";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...exams.map((e) => ({ id: e.id })), ...Object.keys(RENAMED_EXAMS).map((id) => ({ id }))];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const moved = RENAMED_EXAMS[id];
  if (moved) {
    return {
      title: `Pindah ke ${examById[moved].name}`,
      robots: { index: false, follow: true },
      alternates: { canonical: siteUrl(`ujian/${moved}/`) },
    };
  }
  const e = examById[id];
  if (!e) return {};
  return {
    title: `Latihan ${e.name}`,
    description: `Format resmi ${e.name} dan ${questionCount(e) + (e.bank?.length ?? 0)} soal latihan dengan jenis tugas seperti ujian aslinya.`,
  };
}

export default async function ExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const moved = RENAMED_EXAMS[id];
  if (moved) return <MovedExam to={moved} />;
  const e = examById[id];
  if (!e) notFound();
  const l = getLanguage(e.lang);

  return (
    <Themed slug={e.lang}>
      <PageHero slug={e.lang} height={360} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/ujian/`}>Ujian</Link>
            <span aria-hidden>/</span>
            <span>{e.name}</span>
          </nav>
          <h1>
            <MorphText name={`ujian-${e.id}`}>{e.name}</MorphText>
          </h1>
          <p className="muted" dir="auto">
            {e.fullName}
          </p>
          <p className="lead">{e.about}</p>
          {e.note && (
            <p className="notice">
              <Info size={16} strokeWidth={1.75} aria-hidden />
              <span>{e.note}</span>
            </p>
          )}
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap two-col">
          <div className="stack" style={{ display: "grid", gap: 48 }}>
            <section id="latihan">
              <h2 style={{ marginBottom: 8 }}>Latihan per bagian dan simulasi</h2>
              <p className="small muted" style={{ marginBottom: 24 }}>
                Kerjakan per bagian atau sekaligus seperti ujian sungguhan. Skor terbaikmu tersimpan di perangkat ini.
              </p>
              <VoiceNotice tts={l.tts} name={l.name} />
              <div className="mt-4">
                <PremiumGate locked={!isFreeExam(e.id)} what="latihan ujian tingkat lanjut ini">
                  <ExamParts exam={e} tts={l.tts} dir={l.dir} simulate cbt={{ examName: e.name }} />
                </PremiumGate>
              </div>
            </section>
            <section id="bank-soal">
              <h2 style={{ marginBottom: 8 }}>Bank soal</h2>
              <p className="small muted" style={{ marginBottom: 24 }}>
                {questionCount(e) + (e.bank?.length ?? 0)} soal per jenis tugas. Pilih tugas dan nomor soalnya; jawabanmu langsung dinilai.
                {e.bank?.some((q) => q.level) && " Soal di setiap tugas berurutan dari tahap Dasar, Menengah, sampai Mahir."}
              </p>
              <PremiumGate locked={!isFreeExam(e.id)} what="bank soal ujian tingkat lanjut ini">
                <ExamBank exam={e} tts={l.tts} dir={l.dir} />
              </PremiumGate>
            </section>

            {/* Format resmi jarang dibaca ulang: terlipat, dengan ringkasan di kepalanya. */}
            <details className="fold-sec">
              <summary>
                <h2>Format ujian</h2>
                <span className="small muted">
                  {e.format.length} bagian: {e.format.map((f) => f.name).join(", ")}
                </span>
              </summary>
              <div style={{ overflowX: "auto", marginTop: 16 }}>
                <table className="format-table">
                  <thead>
                    <tr>
                      <th scope="col">Bagian</th>
                      <th scope="col">Waktu</th>
                      <th scope="col">Soal</th>
                      <th scope="col">Jenis tugas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {e.format.map((f) => (
                      <tr key={f.name}>
                        <th scope="row">{f.name}</th>
                        <td data-label="Waktu">{f.time}</td>
                        <td data-label="Soal">{f.items}</td>
                        <td data-label="Jenis tugas">{f.tasks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

          </div>

          <aside className="aside-sticky">
            <details className="panel panel-fold">
              <summary>
                <h3>Penilaian</h3>
                <span className="small muted">{e.level}</span>
              </summary>
              <ul className="small" style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 8 }}>
                {e.scoring.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </details>
            <details className="panel panel-fold">
              <summary>
                <h3>Kiat</h3>
                <span className="small muted">{e.tips.length} kiat mengerjakan</span>
              </summary>
              <ul className="small" style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 8 }}>
                {e.tips.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </details>
            <div className="panel">
              <h3>Sumber resmi</h3>
              <p className="small muted" style={{ marginBottom: 8 }}>
                Penyelenggara: {e.org}
              </p>
              <ul className="small" style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
                {e.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="row" style={{ gap: 4, display: "inline-flex" }}>
                      {s.label}
                      <ExternalLink size={13} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="tiny muted mt-4">
                Tutur tidak berafiliasi dengan {e.org.split(",")[0]}. Formatnya bisa berubah, jadi cek situs resminya sebelum mendaftar.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Themed>
  );
}

/** Halaman id lama: langsung dialihkan ke ujian barunya. */
function MovedExam({ to }: { to: string }) {
  const href = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/ujian/${to}/`;
  return (
    <section className="section">
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <div className="wrap stack">
        <h1>Ujian ini sudah dipisah per tingkat</h1>
        <p className="lead">
          Halaman ini sekarang ada di <Link href={`/ujian/${to}/`}>{examById[to].name}</Link>.
        </p>
      </div>
    </section>
  );
}
