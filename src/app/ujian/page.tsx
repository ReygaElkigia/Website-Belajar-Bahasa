import type { Metadata } from "next";
import Link from "@/components/Link";
import { MorphText } from "@/components/fx/Morph";
import { languages } from "@/data";
import { exams, questionCount } from "@/data/exams";
import { PageHero } from "@/components/anime/Themed";
import { Flag } from "@/components/Flag";
import { ChevronDown } from "lucide-react";
import { OpenMyExamLangs } from "@/components/OpenMyExamLangs";

export const metadata: Metadata = {
  title: "Latihan ujian bahasa",
  description:
    "Simulasi IELTS, TOEFL iBT, TOEFL ITP, TOEIC, PTE, Cambridge A2 Key sampai C2 Proficiency, Duolingo English Test, JLPT, TOPIK, HSK, TOAFL, CIMA, Goethe, DELF, DELE, TORFL, CILS, dan CU-TFL dengan format sesuai ujian aslinya.",
};

/** Nama keluarga ujian untuk ringkasan kelompok: "Goethe-Zertifikat A1" → "Goethe-Zertifikat", "ТРКИ-2" → "ТРКИ". */
function examFamily(name: string) {
  const first = name.split(" ")[0].replace(/-\d$/, "");
  return first === "Latihan" ? name.replace(/\s+[ABC][12]$/, "") : first;
}

export default function ExamsPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Latihan ujian</h1>
          <p className="lead">
            {exams.length} ujian kemahiran bahasa, dari IELTS sampai JLPT dan HSK, dengan jenis soal seperti ujian aslinya.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap exam-langs">
          {/* Satu kelompok per bahasa, terlipat; bahasa yang sedang dipelajari dibuka otomatis. */}
          {languages
            .filter((l) => exams.some((e) => e.lang === l.slug))
            .map((l) => {
              const list = exams.filter((e) => e.lang === l.slug);
              return (
                <details key={l.slug} className="exam-lang" id={`ujian-${l.slug}`} data-lang={l.slug}>
                  <summary>
                    <Flag slug={l.slug} size={28} />
                    <span className="exam-lang-name">
                      <strong>Bahasa {l.name}</strong>
                      <span className="small muted">
                        {list.length} ujian · {[...new Set(list.map((e) => examFamily(e.name)))].join(", ")}
                      </span>
                    </span>
                    <ChevronDown size={20} className="exam-lang-chev" aria-hidden />
                  </summary>
                  <div className="exam-card-grid">
                    {list.map((e) => (
                      <Link key={e.id} href={`/ujian/${e.id}/`} className="exam-card">
                        <h3>
                          <MorphText name={`ujian-${e.id}`}>{e.name}</MorphText>
                        </h3>
                        <span className="small muted">{e.org}</span>
                        <span className="row" style={{ gap: 8, marginTop: 4 }}>
                          <span className="level">{e.level}</span>
                          <span className="level">{questionCount(e)} soal latihan</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </details>
              );
            })}
          <OpenMyExamLangs examLang={Object.fromEntries(exams.map((e) => [e.id, e.lang]))} />
          <p className="small muted">
            Tutur tidak berafiliasi dengan penyelenggara ujian mana pun. Nama ujian adalah merek milik penyelenggaranya.
            Untuk pendaftaran, jadwal, dan biaya, selalu cek situs resminya.
          </p>
        </div>
      </section>
    </>
  );
}
