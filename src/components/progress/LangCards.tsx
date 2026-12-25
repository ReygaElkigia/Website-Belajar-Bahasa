"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "@/components/Link";
import { Flag } from "@/components/Flag";
import { unitsFor } from "@/data/curriculum";
import { READING_IDS, WORK_PART_IDS, WRITING_PART_IDS, workExamId, writingExamId } from "@/data/progressMeta";
import { PASS, learnedCount, type ProgressState } from "@/lib/progress";
import { Fill } from "./Fill";

/** Kemajuan per bahasa: kartu yang bisa dibuka, tiap barisnya menuju latihannya. */
export function LangCards({ p, langs, conceptCount }: { p: ProgressState; langs: { slug: string; name: string }[]; conceptCount: number }) {
  // Satu bahasa saja: langsung terbuka. Lebih dari satu: yang pertama jadi contoh.
  const [open, setOpen] = useState<string | null>(langs[0]?.slug ?? null);

  return (
    <ul className="lang-cards">
      {langs.map((l) => {
        const units = unitsFor(l.slug).length;
        const done = Object.values(p.done[l.slug] ?? {}).filter((s) => s >= PASS).length;
        const has = (exam: string, ids: readonly string[]) => ids.filter((id) => p.exams[exam]?.[id] !== undefined).length;
        const rows = [
          { label: "Unit", href: `/bahasa/${l.slug}/jalur/`, n: done, of: units },
          { label: "Kata melekat", href: "/latihan/", n: learnedCount(p, l.slug), of: conceptCount },
          { label: "Bacaan", href: `/bahasa/${l.slug}/bacaan/`, n: READING_IDS.filter((id) => (p.reads[l.slug]?.[id] ?? 0) >= PASS).length, of: READING_IDS.length },
          { label: "Menulis", href: `/bahasa/${l.slug}/menulis/`, n: has(writingExamId(l.slug), WRITING_PART_IDS), of: WRITING_PART_IDS.length },
          { label: "Latihan kerja", href: `/bahasa/${l.slug}/kerja/`, n: has(workExamId(l.slug), WORK_PART_IDS), of: WORK_PART_IDS.length },
        ];
        const on = open === l.slug;
        return (
          <li key={l.slug} className="lang-prog" data-open={on || undefined}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`prog-${l.slug}`} onClick={() => setOpen(on ? null : l.slug)}>
                <Flag slug={l.slug} size={32} />
                <span className="lang-prog-text">
                  <strong>{l.name}</strong>
                  <span className="tiny muted">
                    {done} dari {units} unit
                  </span>
                </span>
                <ChevronDown size={20} aria-hidden />
              </button>
            </h3>
            <div className="lang-prog-fold" id={`prog-${l.slug}`} inert={!on}>
              <div>
                <ul>
                  {rows.map((r) => (
                    <li key={r.label}>
                      <Link href={r.href}>
                        <span>{r.label}</span>
                        <Fill value={r.n} max={r.of} />
                        <span className="lang-prog-num">
                          {r.n}/{r.of}
                        </span>
                        <ChevronRight size={16} aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/bahasa/${l.slug}/jalur/`} className="btn btn-primary btn-sm">
                  Lanjut belajar {l.name}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
