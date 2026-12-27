"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, Volume2, X } from "lucide-react";
import type { WriteLang } from "@/components/menulis/text";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { XP } from "@/data/gamify";
import { tuu } from "@/lib/companion";
import { gainXp, noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { hasNativeAudio, speak, stopSpeaking, useVoiceStatus } from "@/lib/speech";
import { sayOf, type Sample, type WatchQ } from "./questions";

interface Props {
  lang: WriteLang;
  /** Membuat satu ronde soal baru. */
  deal: () => WatchQ[];
  onDone: (score: number) => void;
  /** Tombol langkah sesudahnya di layar hasil; `main` = tombol utama. */
  next?: (main: boolean) => React.ReactNode;
}

/** Kuis singkat setelah menonton. Kalimatnya didengar dulu; tulisannya bisa dibuka. */
export function WatchQuiz({ lang, deal, onDone, next }: Props) {
  const { slug, tts, dir } = lang;
  const voice = useVoiceStatus(tts);
  const [set, setSet] = useState(deal);
  const [k, setK] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [picked, setPicked] = useState<Sample | null>(null);
  const [peek, setPeek] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const opts = useRef<HTMLUListElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const q = set[k];
  const total = set.length;
  const right = marks.filter(Boolean).length;
  const score = Math.round((right / total) * 100);
  const answered = picked !== null;
  const good = answered && picked === q?.answer;
  const audible = (s: Sample) => voice === "ok" || !!hasNativeAudio(sayOf(s), tts);

  useEffect(() => () => stopSpeaking(), []);
  useEffect(() => {
    if (!q?.line) return;
    const say = sayOf(q.line);
    const t = window.setTimeout(() => speak(say, tts), 300);
    return () => window.clearTimeout(t);
  }, [q, tts]);
  useEffect(() => {
    if (!answered) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [answered]);

  const choose = (o: Sample, i: number) => {
    if (answered || !q) return;
    const ok = o === q.answer;
    setPicked(o);
    setMarks([...marks, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "expr" });
    // Dengar tanpa suara di perangkat ini sebenarnya soal membaca.
    noteSkill(slug, q.skill === "dengar" && q.line && !audible(q.line) ? "baca" : q.skill, ok);
    if (ok) {
      sfx.right();
      burst(opts.current?.children[i]);
      gainXp(XP.correct, "Kuis tontonan", slug);
    } else sfx.wrong();
    speak(sayOf(q.answer), tts);
  };
  const advance = () => {
    stopSpeaking();
    setPicked(null);
    setPeek(false);
    setK(k + 1);
    if (k + 1 < total) return sfx.tap();
    onDone(score);
    tuu({ type: "finish", source: "expr", score });
    sfx.done();
    if (score >= 80) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => box.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  // Angka 1 sampai 4 di papan ketik.
  useEffect(() => {
    if (!q || answered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target instanceof Element && e.target.closest("input, textarea"))) return;
      const o = q.options[Number(e.key) - 1];
      if (o) choose(o, Number(e.key) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!q)
    return (
      <div className="lq sq" ref={box}>
        <div className="lq-end sq-end" aria-live="polite">
          <ScoreRing value={score} label="Nilai kuis" big />
          <h2>{score === 100 ? "Sempurna!" : score >= 80 ? "Hebat!" : score >= 50 ? "Lumayan!" : "Pelan-pelan saja"}</h2>
          <p>
            {right} dari {total} benar.
            {right > 0 && <span className="xp-chip">+{right * XP.correct} XP</span>}
          </p>
          <div className="btn-row lq-actions">
            {score >= 50 && next?.(true)}
            <button
              type="button"
              className={score >= 50 && next ? "btn" : "btn btn-primary"}
              onClick={() => {
                setSet(deal());
                setMarks([]);
                setK(0);
              }}
            >
              <RotateCcw size={16} aria-hidden /> Kuis lagi
            </button>
            {score < 50 && next?.(false)}
          </div>
        </div>
      </div>
    );

  const hidden = q.line && !peek && !answered && audible(q.line);
  return (
    <div className="lq sq tn-quiz" ref={box}>
      <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${total}, ${right} benar`}>
        {set.map((x, i) => (
          <i key={x.id} data-state={i < marks.length ? (marks[i] ? "right" : "wrong") : i === k ? "now" : undefined} />
        ))}
      </div>
      <div className="sq-body" key={k}>
        <div className="tn-ask">
          <p>
            <strong>{q.ask}</strong>
          </p>
          {q.hint && <p className="tn-hint">“{q.hint}”</p>}
          {q.line && (
            <div className="tn-quote">
              <button type="button" className="speak" onClick={() => speak(sayOf(q.line!), tts)} aria-label="Dengarkan lagi">
                <Volume2 size={22} strokeWidth={1.75} />
              </button>
              {hidden ? (
                <button type="button" className="btn btn-quiet btn-sm" onClick={() => setPeek(true)}>
                  Lihat tulisannya
                </button>
              ) : (
                <span>
                  <span className="tn-say" lang={tts} dir={dir}>
                    {q.line.text}
                  </span>
                  {q.line.roman && <small>{q.line.roman}</small>}
                </span>
              )}
            </div>
          )}
        </div>
        <ul className="sq-options" ref={opts}>
          {q.options.map((o, i) => {
            const state = !answered ? undefined : o === q.answer ? "right" : o === picked ? "wrong" : "dim";
            return (
              <li key={o.text}>
                <button type="button" className="cg-option" data-state={state} disabled={answered} onClick={() => choose(o, i)}>
                  <span className="cg-key" aria-hidden>
                    {i + 1}
                  </span>
                  {q.foreign ? (
                    <span className="gq-text">
                      <span lang={tts} dir={dir}>
                        {o.text}
                      </span>
                      {o.roman && <small>{o.roman}</small>}
                    </span>
                  ) : (
                    <span>{o.meaning}</span>
                  )}
                  {state === "right" && <Check size={18} className="sq-mark" aria-label="Benar" />}
                  {state === "wrong" && <X size={18} className="sq-mark" aria-label="Salah" />}
                </button>
              </li>
            );
          })}
        </ul>
        {answered && (
          <div className="sq-proof" role="status">
            <p>
              <strong>{good ? "Benar!" : "Belum tepat."}</strong>{" "}
              <span lang={tts} dir={dir}>
                {q.answer.text}
              </span>{" "}
              = {q.answer.meaning}
            </p>
            {q.answer.note && <p className="small">{q.answer.note}</p>}
            <div className="btn-row">
              <button ref={go} type="button" className="btn btn-primary btn-sm" onClick={advance}>
                {k + 1 < total ? "Soal berikutnya" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
