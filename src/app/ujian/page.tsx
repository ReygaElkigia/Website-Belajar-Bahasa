import type { Metadata } from "next";
import Link from "@/components/Link";
import { languages } from "@/data";
import { exams, questionCount } from "@/data/exams";
import { PageHero } from "@/components/anime/Themed";
import { Flag } from "@/components/Flag";

export const metadata: Metadata = {
  title: "Latihan ujian bahasa",
  description:
    "Simulasi IELTS, TOEFL iBT, TOEFL ITP, TOEIC, PTE, Cambridge A2 Key sampai C2 Proficiency, Duolingo English Test, JLPT, TOPIK, HSK, TOAFL, CIMA, Goethe, DELF, DELE, TORFL, CILS, dan CU-TFL dengan format sesuai ujian aslinya.",
};

export default function ExamsPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Latihan ujian</h1>
          <p className="lead">
            {exams.length} ujian kemahiran bahasa, dari IELTS dan PTE sampai JLPT dan HSK. Jenis soalnya dibuat mirip ujian
            aslinya. Info formatnya kami ambil dari situs resmi penyelenggara, sedangkan soal latihannya ditulis tim Tutur.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap stack" style={{ display: "grid", gap: 48 }}>
          {languages
            .filter((l) => exams.some((e) => e.lang === l.slug))
            .map((l) => (
              <section key={l.slug}>
                <h2 className="flag-label" style={{ fontSize: 24, marginBottom: 16 }}>
                  <Flag slug={l.slug} size={30} /> Bahasa {l.name}
                </h2>
                <div className="exam-card-grid">
                  {exams
                    .filter((e) => e.lang === l.slug)
                    .map((e) => (
                      <Link key={e.id} href={`/ujian/${e.id}/`} className="exam-card">
                        <h3>{e.name}</h3>
                        <span className="small muted">{e.org}</span>
                        <span className="small">{e.format.length} bagian ujian, {e.parts.length} bagian latihan</span>
                        <span className="row" style={{ gap: 8, marginTop: 4 }}>
                          <span className="level">{e.level}</span>
                          <span className="level">{questionCount(e)} soal latihan</span>
                        </span>
                      </Link>
                    ))}
                </div>
              </section>
            ))}
          <p className="small muted">
            Tutur tidak berafiliasi dengan penyelenggara ujian mana pun. Nama ujian adalah merek milik penyelenggaranya.
            Untuk pendaftaran, jadwal, dan biaya, selalu cek situs resminya.
          </p>
        </div>
      </section>
    </>
  );
}
