"use client";

import { useEffect, useState } from "react";
import Link from "@/components/Link";
import { ChevronRight } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { stageDone, type StageItem } from "@/lib/stageProgress";

export interface StageCard {
  id: string;
  label: string;
  cefr: string;
  goal: string;
  exams: string[];
  units: StageItem[];
  grammar: StageItem[];
  readings: StageItem[];
}

/** Kartu semua tahap satu bahasa; tahap pertama yang belum tuntas ditandai sebagai posisi sekarang. */
export function StageList({ slug, stages }: { slug: string; stages: StageCard[] }) {
  const p = useProgress();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pcts = stages.map((s) => (mounted ? stageDone(p, { slug, ...s }).pct : 0));
  const placedAt = mounted ? p.placed?.[slug] : undefined;
  const placedStage = placedAt ? stages.findIndex((s) => s.units.some((u) => u.id === placedAt)) : -1;
  const firstOpen = pcts.findIndex((v) => v < 100);
  const current = Math.max(placedStage, firstOpen === -1 ? stages.length - 1 : firstOpen);

  return (
    <ol className="stage-list">
      {stages.map((s, i) => (
        <li key={s.id}>
          <Link href={`/bahasa/${slug}/tingkat/${s.id}/`} className="exam-card stage-card" data-current={(mounted && i === current) || undefined}>
            <span className="row stage-card-head">
              <span className="stage-num" aria-hidden>
                {i + 1}
              </span>
              <h2>{s.label}</h2>
              {s.label.includes(s.cefr) ? null : <span className="level-chip">{s.cefr}</span>}
              {mounted && i === current ? <span className="stage-here small">Posisi Anda</span> : null}
            </span>
            <span className="small">{s.goal}</span>
            <span className="small muted">
              {s.units.length} unit · {s.grammar.length} topik tata bahasa · {s.readings.length} bacaan
              {s.exams.length ? ` · latihan ${s.exams.join(", ")}` : ""}
            </span>
            <span className="stage-meter">
              <span className="bar" aria-hidden>
                <i style={{ width: `${pcts[i]}%` }} />
              </span>
              <span className="small muted">{pcts[i]}% selesai</span>
              <ChevronRight size={18} aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
