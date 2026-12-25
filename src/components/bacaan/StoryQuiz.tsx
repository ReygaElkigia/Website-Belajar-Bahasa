"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CornerLeftUp, RotateCcw, X } from "lucide-react";
import { XP } from "@/data/gamify";
import type { Reading } from "@/data/readings";
import { completeReading, PASS, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { tuu } from "@/lib/companion";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { ScoreRing } from "@/components/exam/ScoreRing";

/** Soal pemahaman satu per satu, lalu hasilnya. */
export function StoryQuiz({ reading, langSlug, tts, dir, onLine, next }: { reading: Reading; langSlug: string; tts: string; dir: "ltr" | "rtl"; onLine: (line: number) => void; next?: React.ReactNode }) {
  const p = useProgress();
  const best = p.reads[langSlug]?.[reading.id];
  const total = reading.questions.length;
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [gained, setGained] = useState(false);
  const opts = useRef<HTMLUListElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const q = reading.questions[k];
  const right = marks.filter(Boolean).length;
  const score = Math.round((right / total) * 100);
  const proof = q && reading.sentences[q.line - 1];

  useEffect(() => {
    if (picked === null) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [picked]);

  const answer = (oi: number) => {
    if (!q || picked !== null) return;
    const ok = oi === q.answer;
    setPicked(oi);
    setMarks((m) => [...m, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "reading" });
    if (ok) {
      sfx.right();
      burst(opts.current?.children[oi], "#2fb36b", 14);
    } else sfx.wrong();
  };

  const advance = () => {
    setPicked(null);
    setK(k + 1);
    if (k + 1 < total) return;
    const pass = score >= PASS;
    setGained(pass && (best ?? 0) < PASS);
    completeReading(langSlug, reading.id, score);
    tuu({ type: "finish", source: "reading", score });
    sfx.done();
    if (pass) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => card.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  return (
    <section className="reader-questions" aria-labelledby={`q-${reading.id}`}>
      <div className="row between">
        <h2 id={`q-${reading.id}`} style={{ fontSize: 24 }}>
          Soal pemahaman
        </h2>
        {best !== undefined && <span className="small muted">Skor terbaik {best}</span>}
      </div>
      <div className="lq sq" ref={card}>
        {q ? (
          <>
            <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${total}, ${right} benar`}>
              {reading.questions.map((x, i) => (
                <i key={x.q} data-state={i < marks.length ? (marks[i] ? "right" : "wrong") : i === k ? "now" : undefined} />
              ))}
            </div>
            <div className="sq-body" key={k}>
              <p className="sq-q">{q.q}</p>
              <ul className="sq-options" ref={opts}>
                {q.options.map((o, oi) => {
                  const state = picked === null ? undefined : oi === q.answer ? "right" : oi === picked ? "wrong" : "dim";
                  return (
                    <li key={o}>
                      <button type="button" className="cg-option" data-state={state} disabled={picked !== null} onClick={() => answer(oi)}>
                        <span className="cg-key" aria-hidden>
                          {String.fromCharCode(65 + oi)}
                        </span>
                        <span>{o}</span>
                        {state === "right" && <Check size={18} className="sq-mark" aria-label="Benar" />}
                        {state === "wrong" && <X size={18} className="sq-mark" aria-label="Salah" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {picked !== null && proof && (
                <div className="sq-proof" role="status">
                  <p>
                    <strong>{picked === q.answer ? "Benar!" : "Belum tepat."}</strong> Jawabannya ada di kalimat {q.line}:
                  </p>
                  <p lang={tts} dir={dir} className="sq-line">
                    {proof.text}
                  </p>
                  <p className="small muted">{proof.meaning}</p>
                  <div className="btn-row">
                    <button ref={go} type="button" className="btn btn-primary btn-sm" onClick={advance}>
                      {k + 1 < total ? "Soal berikutnya" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
                    </button>
                    <button type="button" className="btn btn-sm btn-quiet" onClick={() => onLine(q.line)}>
                      <CornerLeftUp size={16} aria-hidden /> Lihat di cerita
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="lq-end sq-end" aria-live="polite">
            <ScoreRing value={score} label="Skor bacaan" big />
            <h3>{score === 100 ? "Sempurna!" : score >= PASS ? "Cerita selesai!" : "Baca sekali lagi, yuk"}</h3>
            <p>
              {right} dari {total} benar. {score >= PASS ? (gained ? "Bacaan ini ditandai selesai." : "Pemahamanmu bagus.") : `Bacaan dianggap selesai kalau skormu ${PASS} ke atas.`}
              {gained && <span className="xp-chip">+{XP.reading} XP</span>}
            </p>
            <div className="btn-row lq-actions">
              {score >= PASS && next}
              <button
                type="button"
                className={score >= PASS && next ? "btn" : "btn btn-primary"}
                onClick={() => {
                  setMarks([]);
                  setGained(false);
                  setK(0);
                }}
              >
                <RotateCcw size={16} aria-hidden /> Jawab ulang
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
