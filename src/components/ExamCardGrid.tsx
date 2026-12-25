import Link from "@/components/Link";
import { MorphText } from "@/components/fx/Morph";
import { ExamBest } from "@/components/exam/ExamBest";
import { questionCount } from "@/data/exams";
import type { Exam } from "@/data/exams/types";

/** Kartu ujian dalam satu bahasa: nama, penyelenggara, jumlah bagian, dan soal latihan. */
export function ExamCardGrid({ exams }: { exams: Exam[] }) {
  return (
    <div className="exam-card-grid">
      {exams.map((e) => (
        <Link key={e.id} href={`/ujian/${e.id}/`} className="exam-card">
          <h3>
            <MorphText name={`ujian-${e.id}`}>{e.name}</MorphText>
          </h3>
          <span className="small muted">{e.org}</span>
          <span className="small">
            {e.format.length} bagian ujian, {e.parts.length} bagian latihan
          </span>
          <span className="row" style={{ gap: 8, marginTop: 4 }}>
            <span className="level">{e.level}</span>
            <span className="level">{questionCount(e)} soal latihan</span>
          </span>
          <ExamBest id={e.id} parts={e.parts.map((p) => p.id)} />
        </Link>
      ))}
    </div>
  );
}
