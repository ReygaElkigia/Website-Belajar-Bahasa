"use client";

import { useEffect, useState } from "react";
import Link from "@/components/Link";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { useBooks } from "@/lib/book";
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

/** Bab tanpa unit di tiap buku. Pengantar tidak dianggap sudah mulai membaca. */
const PAGES: Record<string, string> = { huruf: "Aksara", kanji: "Kanji", ujian: "Bersiap untuk ujian" };

/** Kartu semua tahap satu bahasa; tahap pertama yang belum tuntas ditandai sebagai posisi sekarang. */
export function StageList({ slug, stages }: { slug: string; stages: StageCard[] }) {
  const p = useProgress();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const books = useBooks();
  const pcts = stages.map((s) => (mounted ? stageDone(p, { slug, ...s }).pct : 0));
  const placedAt = mounted ? p.placed?.[slug] : undefined;
  const placedStage = placedAt ? stages.findIndex((s) => s.units.some((u) => u.id === placedAt)) : -1;
  const firstOpen = pcts.findIndex((v) => v < 100);
  const current = Math.max(placedStage, firstOpen === -1 ? stages.length - 1 : firstOpen);

  // Buku yang terakhir dibuka.
  const open = stages
    .map((s) => ({ s, b: books[`${slug}/${s.id}`] }))
    .filter(({ b }) => b?.last && b.t)
    .sort((a, z) => z.b.t! - a.b.t!)[0];
  const chapter = open && (open.s.units.find((u) => u.id === open.b.last)?.title ?? PAGES[open.b.last!]);

  return (
    <>
      {mounted && chapter ? (
        <Link href={`/bahasa/${slug}/tingkat/${open.s.id}/#bab-${open.b.last}`} className="cg-quick bk-last">
          <span className="cg-quick-icon" aria-hidden>
            <BookOpen size={22} />
          </span>
          <span className="cg-quick-body">
            <strong>{chapter}</strong>
            <span className="small">Lanjut membaca · Buku {open.s.label}</span>
          </span>
          <ArrowRight size={20} aria-hidden />
        </Link>
      ) : null}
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
                {mounted && i === current ? <span className="stage-here small">Posisimu</span> : null}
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
    </>
  );
}
