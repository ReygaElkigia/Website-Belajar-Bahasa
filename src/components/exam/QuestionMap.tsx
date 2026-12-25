"use client";

export type MarkState = "now" | "answered" | "skip" | "todo" | "right" | "part" | "wrong" | "self" | "selfdone";

export const MARK_LABEL: Record<MarkState, string> = {
  now: "sedang dikerjakan",
  answered: "dijawab",
  skip: "tidak dijawab",
  todo: "belum dibuka",
  right: "benar",
  part: "sebagian benar",
  wrong: "salah",
  self: "belum dinilai",
  selfdone: "dinilai sendiri",
};

/** Kelompok soal berurutan: bagian ujian dalam simulasi, atau satu kelompok tanpa judul. */
export interface MapGroup {
  title: string;
  from: number;
  to: number;
}

/**
 * Peta soal: satu kotak bernomor per soal. Selama ujian hanya untuk dilihat
 * (soal yang ditinggalkan tidak bisa dibuka lagi); di layar hasil tiap nomor
 * membuka pembahasannya lewat `onPick`.
 */
export function QuestionMap({ states, groups, onPick }: { states: MarkState[]; groups: MapGroup[]; onPick?: (i: number) => void }) {
  const kinds = [...new Set(states)];
  return (
    <div className="qmap">
      {groups.map((g) => (
        <div key={g.from}>
          {groups.length > 1 && <p className="qmap-title">{g.title}</p>}
          <ol>
            {states.slice(g.from, g.to).map((s, k) => {
              const n = g.from + k;
              const label = `Soal ${n + 1}, ${MARK_LABEL[s]}`;
              return (
                <li key={n} style={{ "--n": Math.min(n, 40) } as React.CSSProperties}>
                  {onPick ? (
                    <button type="button" className="qmap-cell" data-state={s} aria-label={`${label}. Lihat pembahasan`} onClick={() => onPick(n)}>
                      {n + 1}
                    </button>
                  ) : (
                    <span className="qmap-cell" data-state={s} aria-current={s === "now" ? "step" : undefined}>
                      <span aria-hidden>{n + 1}</span>
                      <span className="sr-only">{label}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      <p className="qmap-legend" aria-hidden>
        {kinds.map((s) => (
          <span key={s}>
            <i className="qmap-cell" data-state={s} /> {MARK_LABEL[s]}
          </span>
        ))}
      </p>
    </div>
  );
}
