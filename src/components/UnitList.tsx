"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { ChevronDown, CircleCheck } from "lucide-react";
import { PASS, useProgress } from "@/lib/progress";
import { UnitIcon } from "@/components/UnitIcon";
import { MorphBadge, MorphText } from "@/components/fx/Morph";

export interface UnitSummary {
  id: string;
  title: string;
  summary: string;
  level: string;
  count: number;
}

/**
 * Daftar unit dikelompokkan per tingkat (A1, A2, ...), tiap tingkat terlipat. Tingkat pertama
 * terbuka di HTML; setelah progres terbaca, tingkat unit yang sedang dikerjakan ikut dibuka.
 */
export function UnitList({ slug, items }: { slug: string; items: UnitSummary[] }) {
  const progress = useProgress();
  const scores = progress.done[slug] ?? {};
  const levels = [...new Set(items.map((u) => u.level))];
  const passed = (id: string) => scores[id] !== undefined && scores[id] >= PASS;
  const currentLevel = items.find((u) => !passed(u.id))?.level;
  const [open, setOpen] = useState<Set<string>>(() => new Set(levels.slice(0, 1)));
  useEffect(() => {
    if (currentLevel) setOpen((o) => (o.has(currentLevel) ? o : new Set([...o, currentLevel])));
  }, [currentLevel]);
  return (
    <div className="unit-levels">
      {levels.map((lv) => {
        const list = items.filter((u) => u.level === lv);
        const doneN = list.filter((u) => passed(u.id)).length;
        return (
          <details
            key={lv}
            className="unit-level"
            open={open.has(lv)}
            onToggle={(e) => {
              const isOpen = (e.currentTarget as HTMLDetailsElement).open;
              setOpen((o) => {
                if (o.has(lv) === isOpen) return o;
                const n = new Set(o);
                if (isOpen) n.add(lv);
                else n.delete(lv);
                return n;
              });
            }}
          >
            <summary>
              <span className="level-chip">{lv}</span>
              <span className="unit-level-text">
                <strong>{list.length} unit</strong>
                <span className="tiny muted">{doneN ? `${doneN} selesai · ` : ""}{list.map((u) => u.title).slice(0, 3).join(" · ")}{list.length > 3 ? " …" : ""}</span>
              </span>
              <ChevronDown size={18} className="unit-level-chev" aria-hidden />
            </summary>
            <UnitRows slug={slug} items={list} all={items} scores={scores} />
          </details>
        );
      })}
    </div>
  );
}

function UnitRows({ slug, items, all, scores }: { slug: string; items: UnitSummary[]; all: UnitSummary[]; scores: Record<string, number> }) {
  return (
    <ol className="units">
      {items.map((u) => {
        const n = all.indexOf(u);
        const score = scores[u.id];
        const done = score !== undefined && score >= PASS;
        return (
          <li key={u.id} className="unit-row" data-done={done} style={{ "--i": n } as React.CSSProperties}>
            <Link href={`/bahasa/${slug}/${u.id}/`}>
              <span className="unit-num">{done ? <CircleCheck size={22} strokeWidth={1.75} aria-label="Selesai" /> : n + 1}</span>
              <span>
                <span className="row" style={{ gap: 8 }}>
                  <MorphBadge name={`unit-ikon-${u.id}`}>
                    <span className="unit-badge">
                      <UnitIcon id={u.id} size={16} />
                    </span>
                  </MorphBadge>
                  <span className="unit-title">
                    <MorphText name={`unit-${u.id}`}>{u.title}</MorphText>
                  </span>
                  <span className="level">{u.level}</span>
                </span>
                <span className="small muted" style={{ display: "block", marginTop: 2 }}>
                  {u.summary}
                </span>
              </span>
              <span className="unit-status">
                {score !== undefined ? `Skor ${score}` : `${u.count} kata`}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function ContinueButton({ slug, firstUnit, units, secondary }: { slug: string; firstUnit: string; units: string[]; secondary?: boolean }) {
  const progress = useProgress();
  const scores = progress.done[slug] ?? {};
  const next = units.find((u) => !(scores[u] >= PASS));
  const started = Object.keys(scores).length > 0;
  const target = next ?? firstUnit;
  return (
    <Link className={secondary ? "btn" : "btn btn-primary"} href={`/bahasa/${slug}/${target}/`}>
      {secondary ? (started ? "Lanjutkan unit" : "Lihat unit pertama") : !started ? "Mulai unit pertama" : next ? "Lanjutkan belajar" : "Ulangi dari awal"}
    </Link>
  );
}
