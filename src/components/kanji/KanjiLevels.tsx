"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Link from "@/components/Link";
import { Fill } from "@/components/progress/Fill";
import { CHUNK, isKnown, loadChunk, useKanjiScores, type KanjiLevel } from "@/lib/kanji";
import { loadKanji } from "@/lib/decks";
import { KanjiStrokes } from "./KanjiStrokes";

export interface KanjiLevelRow {
  id: KanjiLevel;
  label: string;
  blurb: string;
  /** Semua kanji tingkat ini, berurutan. */
  kanji: string;
  /** Urutan belajar: kanji per kelompok, disambung. */
  order: string;
  groups: number;
  /** Jumlah kanji dari N5 sampai tingkat ini. */
  total: number;
}

/** Halaman depan kanji: kanji berikutnya yang menulis dirinya sendiri, lalu kartu tiap tingkat. */
export function KanjiLevels({ levels }: { levels: KanjiLevelRow[] }) {
  const scores = useKanjiScores();
  const known = (l: KanjiLevelRow) => [...l.kanji].filter((k) => isKnown(scores, k)).length;
  const counts = levels.map(known);
  // Tingkat pertama yang sudah dimulai tapi belum selesai; kalau belum ada, tingkat pertama yang belum selesai.
  const started = levels.find((l, i) => counts[i] > 0 && counts[i] < [...l.kanji].length);
  const now = started ?? levels.find((l, i) => counts[i] < [...l.kanji].length);
  return (
    <>
      {now && <Next level={now} k={[...now.order].find((k) => !isKnown(scores, k))!} fresh={!started} />}
      <ol className="kj-levels">
        {levels.map((l, i) => {
          const size = [...l.kanji].length;
          const n = counts[i];
          return (
            <li key={l.id}>
              <Link className="kj-level-card wv-card" href={`/bahasa/jepang/kanji/${l.id}/`} data-now={l === started || undefined}>
                <span className="kj-level-badge">{l.label}</span>
                <span className="kj-level-text">
                  <strong>
                    {size.toLocaleString("id-ID")} kanji, {l.groups} kelompok
                    {n === size && <Check size={18} strokeWidth={3.5} aria-label="Semua hafal" />}
                  </strong>
                  <span className="small muted">{l.blurb}</span>
                  <span className="kh-peek" lang="ja" aria-hidden>
                    {[...l.kanji].slice(0, 6).join("")}
                  </span>
                  {n > 0 ? (
                    <span className="wv-meter">
                      <Fill value={n} max={size} />
                      <span className="tiny">{n.toLocaleString("id-ID")} hafal</span>
                    </span>
                  ) : (
                    <span className="tiny muted">Total sampai tingkat ini: {l.total.toLocaleString("id-ID")} kanji</span>
                  )}
                </span>
                <ArrowRight size={18} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function Next({ level, k, fresh }: { level: KanjiLevelRow; k: string; fresh: boolean }) {
  const at = useMemo(() => [...level.kanji].indexOf(k), [level, k]);
  const [data, setData] = useState<{ k: string; paths: string[]; meaning: string } | null>(null);
  useEffect(() => {
    let live = true;
    Promise.all([loadChunk(level.id, Math.floor(at / CHUNK)), loadKanji()])
      .then(([d, rows]) => {
        const row = rows[level.label as keyof typeof rows][at];
        if (live) setData({ k, paths: d[k]?.p ?? [], meaning: row[1].replaceAll(";", ",") });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [level, k, at]);
  const it = data?.k === k ? data : null;
  return (
    <section className="kh-next" aria-label="Kanji berikutnya untukmu">
      {it?.paths.length ? (
        <KanjiStrokes paths={it.paths} kanji={k} />
      ) : (
        <div className="kh-strokes">
          <div className="kh-box kh-plain" lang="ja">
            {k}
          </div>
        </div>
      )}
      <div className="kh-next-text">
        <p className="kh-kicker">{fresh ? `Mulai dari ${level.label}` : `Kanji berikutnya di ${level.label}`}</p>
        <h2>{it?.meaning ?? "…"}</h2>
        <p className="muted">Lihat cara menulisnya, coba tulis sendiri, lalu dengarkan contoh katanya.</p>
        <Link className="btn btn-primary" href={`/bahasa/jepang/kanji/${level.id}/?kelompok=${encodeURIComponent(k)}`}>
          Pelajari kanji ini <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
