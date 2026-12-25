"use client";

import { Fill } from "@/components/progress/Fill";
import { useProgress } from "@/lib/progress";

/** Kemajuan pengguna di satu ujian; tidak tampil bila belum pernah dicoba. */
export function ExamBest({ id, parts }: { id: string; parts: string[] }) {
  const best = useProgress().exams[id];
  const scores = parts.flatMap((p) => (best?.[p] === undefined ? [] : [best[p]]));
  const sim = best?.simulasi;
  if (!scores.length && sim === undefined) return null;
  return (
    <span className="exam-best">
      {scores.length > 0 && <Fill value={scores.length} max={parts.length} />}
      {scores.length > 0 && (
        <span className="small">
          {scores.length} dari {parts.length} bagian dikerjakan
        </span>
      )}
      {sim !== undefined && <strong className="small">Simulasi terbaik {sim}%</strong>}
    </span>
  );
}
