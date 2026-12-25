"use client";

import { useEffect, useRef } from "react";
import type { Result } from "@/components/ExamRunner";
import type { PracticePart } from "@/data/exams/types";
import { useSeen } from "@/lib/useSeen";
import { ScoreRing } from "./ScoreRing";

/** Batas skor yang dirayakan dengan konfeti. */
const PARTY = 80;

interface Row {
  title: string;
  sum: number;
  n: number;
  pending: boolean;
}

/** Nilai per bagian ujian (simulasi) atau per jenis tugas (satu bagian). */
function rows(part: PracticePart, scored: (Result | null)[], from?: PracticePart[]): Row[] {
  const by = new Map<string, Row>();
  part.questions.forEach((q, i) => {
    const title = from?.[i].title ?? q.task ?? part.title;
    const row = by.get(title) ?? { title, sum: 0, n: 0, pending: false };
    row.sum += scored[i]?.score ?? 0;
    row.n++;
    row.pending ||= !!scored[i]?.pending;
    by.set(title, row);
  });
  return [...by.values()];
}

/** Kepala layar hasil: cincin skor, perbandingan dengan skor lama, dan nilai per bagian yang terisi satu per satu. */
export function ResultTop({ part, scored, pct, before, from, summary, tts }: { part: PracticePart; scored: (Result | null)[]; pct: number; before?: number; from?: PracticePart[]; summary: string; tts: string }) {
  const pending = scored.filter((r) => r?.pending).length;
  const list = rows(part, scored, from);
  const [ref, seen] = useSeen<HTMLUListElement>(0.2);

  const party = useRef(false);
  useEffect(() => {
    if (pending || party.current || pct < PARTY) return;
    const t = window.setTimeout(() => {
      party.current = true;
      window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: pct === 100 ? 1.4 : 0.9 } }));
    }, 900);
    return () => window.clearTimeout(t);
  }, [pending, pct]);

  return (
    <>
      <div className="cbt-score">
        {pending ? (
          <span className="score-ring" data-big data-tier="wait" aria-hidden>
            <svg viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="17" />
            </svg>
            <strong>…</strong>
          </span>
        ) : (
          <ScoreRing key={pct} value={pct} label="Skormu" big />
        )}
        <div aria-live="polite">
          {!pending && (
            <p className="cbt-verdict">
              {before === undefined ? "Percobaan pertamamu tercatat" : pct > before ? `Naik ${pct - before} poin dari skor terbaikmu` : pct === before ? "Sama dengan skor terbaikmu" : `Skor terbaikmu masih ${before}%`}
            </p>
          )}
          <p>{pending ? `Nilai sendiri ${pending} tugas di bawah pakai daftar kriteria, lalu skor akhirnya muncul.` : summary}</p>
        </div>
      </div>
      {list.length > 1 && (
        <ul ref={ref} className="cbt-parts" data-seen={seen || undefined}>
          {list.map((r, k) => {
            const v = Math.round((r.sum / r.n) * 100);
            return (
              <li key={r.title} style={{ "--k": k } as React.CSSProperties}>
                <span lang={from ? undefined : tts}>{r.title}</span>
                <strong>{r.pending ? "Belum dinilai" : `${v}%`}</strong>
                <span className="cbt-part-bar" aria-hidden>
                  <i data-tier={v >= 80 ? "high" : v >= 50 ? "mid" : "low"} style={{ width: seen && !r.pending ? `${v}%` : 0 }} />
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
