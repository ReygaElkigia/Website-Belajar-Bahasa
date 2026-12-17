"use client";

import { useMemo, useRef, useState } from "react";
import { Timer } from "lucide-react";
import type { Exam, PracticePart } from "@/data/exams/types";
import { useProgress } from "@/lib/progress";
import { ExamRunner } from "./ExamRunner";
import { ExamCbt } from "./ExamCbt";

const SIM_ID = "simulasi";

interface Props {
  exam: Pick<Exam, "id" | "lang" | "parts"> & { name?: string };
  tts: string;
  dir: "ltr" | "rtl";
  /** Tampilkan mode simulasi: semua bagian berurutan dengan satu batas waktu. */
  simulate?: boolean;
  /** Kerjakan dalam tampilan ujian berbasis komputer (layar penuh, tanpa umpan balik per soal). */
  cbt?: { examName: string };
}

export function ExamParts({ exam, tts, dir, simulate, cbt }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const progress = useProgress();
  const best = progress.exams[exam.id] ?? {};
  const top = useRef<HTMLDivElement>(null);
  const sim = useMemo<PracticePart>(() => {
    const questions = exam.parts.flatMap((p) => p.questions);
    const minutes = exam.parts.reduce(
      (n, p) => n + (p.minutes ?? Math.ceil(p.questions.length * 1.5)),
      0,
    );
    return {
      id: SIM_ID,
      section: "Simulasi penuh",
      title: "Simulasi penuh",
      instructions: "Semua bagian berurutan dengan satu batas waktu.",
      minutes,
      questions,
    };
  }, [exam.parts]);
  const part =
    active === SIM_ID ? sim : exam.parts.find((p) => p.id === active);
  // Dalam simulasi, bar atas dan instruksi mengikuti bagian asal tiap soal.
  const simFrom = useMemo(() => exam.parts.flatMap((p) => p.questions.map(() => p)), [exam.parts]);

  const open = (id: string) => {
    setActive(id);
    requestAnimationFrame(() =>
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <div ref={top} style={{ scrollMarginTop: 80 }}>
      {part && cbt ? (
        <ExamCbt
          key={part.id}
          examName={cbt.examName}
          examId={exam.id}
          langSlug={exam.lang}
          part={part}
          tts={tts}
          dir={dir}
          onExit={() => setActive(null)}
          timeLimit={part.id === SIM_ID ? (part.minutes ?? 30) * 60 : undefined}
          from={part.id === SIM_ID ? simFrom : undefined}
        />
      ) : null}
      {part && !cbt ? (
        <ExamRunner
          key={part.id}
          examId={exam.id}
          examName={exam.name}
          langSlug={exam.lang}
          part={part}
          tts={tts}
          dir={dir}
          onExit={() => setActive(null)}
          timeLimit={part.id === SIM_ID ? (part.minutes ?? 30) * 60 : undefined}
        />
      ) : !part || cbt ? (
        <>
          {simulate && (
            <div className="panel sim-panel">
              <div>
                <h3 style={{ marginBottom: 4 }}>
                  <Timer
                    size={20}
                    aria-hidden
                    style={{ verticalAlign: "-3px", marginRight: 6 }}
                  />
                  Simulasi penuh
                </h3>
                <p className="small muted">
                  {sim.questions.length} soal dari semua bagian secara berurutan,
                  dengan satu batas waktu ±{sim.minutes} menit. Kalau waktunya
                  habis, soal yang belum dijawab dihitung salah.
                </p>
                {best[SIM_ID] !== undefined && (
                  <p
                    className="small"
                    style={{ marginTop: 4, color: "var(--ok)" }}
                  >
                    Skor simulasi terbaik: {best[SIM_ID]}%
                  </p>
                )}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => open(SIM_ID)}
              >
                {best[SIM_ID] !== undefined
                  ? "Ulangi simulasi"
                  : "Mulai simulasi"}
              </button>
            </div>
          )}
          <ul className="part-list">
            {exam.parts.map((p) => (
              <li key={p.id}>
                <span>
                  <span className="row" style={{ gap: 8 }}>
                    <strong>{p.title}</strong>
                    <span className="level">{p.questions.length} soal</span>
                    {p.minutes ? (
                      <span className="level">±{p.minutes} menit</span>
                    ) : null}
                  </span>
                  <span
                    className="small muted"
                    style={{ display: "block", marginTop: 4 }}
                  >
                    {p.instructions}
                  </span>
                  {best[p.id] !== undefined && (
                    <span
                      className="small"
                      style={{
                        display: "block",
                        marginTop: 4,
                        color: "var(--ok)",
                      }}
                    >
                      Skor terbaik: {best[p.id]}%
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => open(p.id)}
                >
                  {best[p.id] !== undefined ? "Ulangi" : "Mulai"}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
