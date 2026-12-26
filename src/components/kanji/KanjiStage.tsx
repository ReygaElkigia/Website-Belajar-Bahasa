"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Eye, PenLine, Volume2 } from "lucide-react";
import { calm } from "@/components/lesson/lessonFx";
import { isKnown, setKnown, splitKun, useKanjiScores } from "@/lib/kanji";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import type { Details, Kan } from "./kan";
import { KanjiStrokes } from "./KanjiStrokes";
import { KanjiWrite } from "./KanjiWrite";

export const TTS = "ja-JP";

const GRADE: Record<number, string> = {
  1: "diajarkan di kelas 1 SD Jepang",
  2: "diajarkan di kelas 2 SD Jepang",
  3: "diajarkan di kelas 3 SD Jepang",
  4: "diajarkan di kelas 4 SD Jepang",
  5: "diajarkan di kelas 5 SD Jepang",
  6: "diajarkan di kelas 6 SD Jepang",
  8: "diajarkan di SMP Jepang",
  9: "banyak dipakai untuk nama",
  10: "banyak dipakai untuk nama",
};

/** Ruang untuk bilah atas yang menempel saat halaman digulir (px). */
const HEAD = 84;

/** Bacaan tanpa tanda titik dan garis kamus, untuk dibacakan. */
const plain = (r: string) => r.replaceAll(".", "").replaceAll("-", "");

interface Props {
  list: Kan[];
  at: number;
  onMove: (at: number) => void;
  details: Details | null;
  failed: boolean;
  retry: () => void;
  /** Langkah sesudah kanji terakhir. */
  onEnd: () => void;
}

/** Satu kanji dibuka penuh: goresan yang bergerak atau ditulis sendiri, bacaan, dan contoh kata yang bersuara. */
export function KanjiStage({ list, at, onMove, details, failed, retry, onEnd }: Props) {
  const scores = useKanjiScores();
  const [mode, setMode] = useState<"lihat" | "tulis">("lihat");
  const strip = useRef<HTMLUListElement>(null);
  const it = list[at];
  const d = details?.[it.k];
  const known = isKnown(scores, it.k);
  const last = at === list.length - 1;

  const go = (n: number) => {
    if (n < 0 || n >= list.length || n === at) return;
    sfx.tap();
    onMove(n);
    // Dari tombol di bawah kartu: kanji barunya mulai dibaca dari atas lagi.
    const top = strip.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({ top: top - HEAD, behavior: calm() ? "auto" : "smooth" });
  };
  const latest = useRef(go);
  useEffect(() => {
    latest.current = go;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest?.("input, textarea, [role=radiogroup]")) return;
      if (e.key === "ArrowRight") latest.current(at + 1);
      if (e.key === "ArrowLeft") latest.current(at - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at]);

  // Deretan kanji menggeser sendiri supaya yang dibuka selalu terlihat; halamannya tidak ikut bergulir.
  useEffect(() => {
    const row = strip.current;
    const el = row?.children[at] as HTMLElement | undefined;
    if (!row || !el || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: calm() ? "auto" : "smooth" });
  }, [at]);

  return (
    <div className="kh-stage">
      <ul className="kh-strip" ref={strip} aria-label="Kanji di kelompok ini">
        {list.map((x, i) => (
          <li key={x.k}>
            <button type="button" lang="ja" aria-current={i === at || undefined} data-known={isKnown(scores, x.k) || undefined} onClick={() => go(i)} aria-label={`${x.k}, ${x.m[0]}${isKnown(scores, x.k) ? ", hafal" : ""}`}>
              {x.k}
            </button>
          </li>
        ))}
      </ul>

      <div className="kh-card">
        <div className="kh-draw">
          <div className="seg" role="radiogroup" aria-label="Goresan">
            <button type="button" role="radio" aria-checked={mode === "lihat"} onClick={() => setMode("lihat")}>
              <Eye size={16} aria-hidden /> Lihat
            </button>
            <button type="button" role="radio" aria-checked={mode === "tulis"} onClick={() => setMode("tulis")}>
              <PenLine size={16} aria-hidden /> Tulis sendiri
            </button>
          </div>
          {d?.p.length ? (
            mode === "lihat" ? (
              <KanjiStrokes key={it.k} paths={d.p} kanji={it.k} />
            ) : (
              <KanjiWrite key={it.k} paths={d.p} kanji={it.k} slug="jepang" />
            )
          ) : (
            <div className="kh-strokes">
              <div className="kh-box kh-plain" lang="ja">
                {it.k}
              </div>
            </div>
          )}
        </div>

        <div className="kh-info" key={it.k}>
          <p className="kh-kicker">
            {it.strokes} goresan
            {d && GRADE[d.g] ? ` · ${GRADE[d.g]}` : ""}
          </p>
          <h2 aria-live="polite">
            <span className="sr-only">{it.k}: </span>
            {it.m.join(", ")}
          </h2>
          {failed && (
            <p className="small muted" role="status">
              Goresan dan contoh katanya belum bisa dimuat.{" "}
              <button type="button" className="link-btn" onClick={retry}>
                Coba lagi
              </button>
            </p>
          )}
          {d && (
            <>
              <Reads title="On'yomi" hint="bacaan dari Tiongkok, biasanya dalam kata gabungan" items={d.on} />
              <Reads title="Kun'yomi" hint="bacaan asli Jepang" items={d.kun} />
              {d.ex.length > 0 && (
                <div className="kh-ex">
                  <h3>Contoh kata</h3>
                  <ul>
                    {d.ex.map(([w, r, m]) => (
                      <li key={w + r}>
                        <button type="button" onClick={() => speak(r, TTS)} aria-label={`Dengarkan ${w} (${r}), artinya ${m}`}>
                          <ruby lang="ja">
                            {w}
                            <rt>{r}</rt>
                          </ruby>
                          <span>{m}</span>
                          <Volume2 size={18} aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="kh-nav">
        <button type="button" className="btn" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Kanji sebelumnya">
          <ChevronLeft size={20} aria-hidden />
        </button>
        <button
          type="button"
          className="btn kh-know"
          aria-pressed={known}
          onClick={() => {
            if (known) sfx.soft();
            else sfx.right();
            setKnown(it.k, !known);
          }}
        >
          <Check size={18} strokeWidth={3} aria-hidden /> {known ? "Hafal" : "Tandai hafal"}
        </button>
        {last ? (
          <button type="button" className="btn btn-primary" onClick={onEnd}>
            Ke kartu <ArrowRight size={18} aria-hidden />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => go(at + 1)} aria-label="Kanji berikutnya">
            <span lang="ja">{list[at + 1].k}</span> <ChevronRight size={20} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

function Reads({ title, hint, items }: { title: string; hint: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="kh-reads">
      <p>
        <strong>{title}</strong> <span className="tiny muted">{hint}</span>
      </p>
      <ul lang="ja">
        {items.map((r) => {
          const [stem, okuri] = splitKun(r);
          return (
            <li key={r}>
              <button type="button" onClick={() => speak(plain(r), TTS)} aria-label={`Dengarkan ${plain(r)}`}>
                {stem}
                {okuri && <span className="kj-okuri">{okuri}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
