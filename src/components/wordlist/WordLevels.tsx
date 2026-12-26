"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "@/components/Link";
import type { WordLevel } from "@/data/wordlists/meta";
import { Fill } from "@/components/progress/Fill";
import { isWordKnown, useWordCards, useWordScores } from "@/lib/wordScores";

export interface LevelRow extends WordLevel {
  count: number;
  /** Beberapa judul tema pertama, dan jumlah semuanya. */
  peek: string[];
  themes: number;
  /** Jumlah kata dari tingkat pertama sampai tingkat ini. */
  total: number;
}

/** Kartu tingkat kosakata dengan jumlah kata yang sudah hafal. */
export function WordLevels({ slug, levels }: { slug: string; levels: LevelRow[] }) {
  const cards = useWordCards();
  const scores = useWordScores();
  // Kata hafal selalu punya kartu ulangan, dan kartunya mencatat tingkatnya.
  const known: Record<string, number> = {};
  for (const [key, c] of Object.entries(cards)) if (key.startsWith(`${slug}:`) && isWordKnown(scores, key)) known[c.lv] = (known[c.lv] ?? 0) + 1;
  const at = levels.find((l) => (known[l.id] ?? 0) > 0 && known[l.id] < l.count);
  return (
    <ol className="kj-levels">
      {levels.map((l) => {
        const n = Math.min(known[l.id] ?? 0, l.count);
        return (
          <li key={l.id}>
            <Link className="kj-level-card wv-card" href={`/bahasa/${slug}/kosakata/${l.id}/`} data-now={l === at || undefined}>
              <span className="kj-level-badge" data-long={l.label.length > 3 || undefined}>
                {l.label}
              </span>
              <span className="kj-level-text">
                <strong>
                  {l.count.toLocaleString("id-ID")} kata, {l.themes} tema
                  {n === l.count && <Check size={18} strokeWidth={3.5} aria-label="Semua hafal" />}
                </strong>
                <span className="small muted">{l.blurb}</span>
                <span className="wv-peek">
                  {l.peek.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                {n > 0 ? (
                  <span className="wv-meter">
                    <Fill value={n} max={l.count} />
                    <span className="tiny">{n} hafal</span>
                  </span>
                ) : (
                  <span className="tiny muted">
                    Kira-kira CEFR {l.cefr}. Total sampai tingkat ini: {l.total.toLocaleString("id-ID")} kata
                  </span>
                )}
              </span>
              <ArrowRight size={18} aria-hidden />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
