"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, Volume2, X } from "lucide-react";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { Words } from "@/components/bacaan/Words";
import { XP } from "@/data/gamify";
import { tuu } from "@/lib/companion";
import type { Kalimat } from "@/lib/kalimat";
import { gainXp, noteSkill } from "@/lib/progress";
import { noteSentence } from "@/lib/sentenceScores";
import { sfx } from "@/lib/sfx";
import { hasNativeAudio, speak, useVoiceStatus } from "@/lib/speech";
import { SentenceBuild } from "./SentenceBuild";
import { SentenceSource, SentenceText } from "./SentenceText";
import { dealRound, type Q, type SentenceCtx } from "./sentences";

interface Props {
  ctx: SentenceCtx;
  /** Kalimat yang ditanyakan. */
  list: Kalimat[];
  /** Semua kalimat bahasa ini, untuk pengecoh. */
  all: Kalimat[];
  /** Langkah sesudahnya di layar hasil; `main` = jadi tombol utama. */
  after?: (main: boolean) => React.ReactNode;
}

const SKILL: Record<Q["kind"], string> = { arti: "dengar", susun: "tulis", isi: "kosakata" };

/** Latihan kalimat: sepuluh soal bergantian antara mendengar, menyusun, dan mengisi kata yang hilang. */
export function SentenceQuiz({ ctx, list, all, after }: Props) {
  const { slug, tts, dir } = ctx;
  const voice = useVoiceStatus(tts);
  const [set, setSet] = useState<Q[]>(() => dealRound(ctx, list, all));
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [peek, setPeek] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const opts = useRef<HTMLUListElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const total = set.length;
  const q = set[k];
  const answered = marks.length > k;
  const good = answered && marks[k];
  const right = marks.filter(Boolean).length;
  const score = total ? Math.round((right / total) * 100) : 0;
  const audible = (s: Kalimat) => voice === "ok" || !!hasNativeAudio(s.t, tts);

  useEffect(() => {
    if (q?.kind !== "arti") return;
    const t = window.setTimeout(() => speak(q.s.t, tts), 300);
    return () => window.clearTimeout(t);
  }, [q, tts]);

  useEffect(() => {
    if (!answered || !q) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [answered, q]);

  const settle = (ok: boolean, el?: Element | null) => {
    if (!q || answered) return;
    setMarks([...marks, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    noteSentence(slug, q.s.id, ok);
    // Dengar tanpa suara di perangkat ini sebenarnya soal membaca.
    noteSkill(slug, q.kind === "arti" && !audible(q.s) ? "baca" : SKILL[q.kind], ok);
    if (ok) {
      sfx.right();
      burst(el);
      gainXp(XP.correct, "Kalimat benar", slug);
    } else sfx.wrong();
    speak(q.s.t, tts);
  };

  const next = () => {
    setPicked(null);
    setPeek(false);
    setK(k + 1);
    if (k + 1 < total) return;
    tuu({ type: "finish", source: "quiz", score: right, total });
    sfx.done();
    if (score >= 80) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => card.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  const listen = (s: Kalimat, label = "Dengarkan kalimatnya") => (
    <button type="button" className="speak" onClick={() => speak(s.t, tts)} aria-label={label}>
      <Volume2 size={20} strokeWidth={1.75} />
    </button>
  );
  const missed = [...new Map(set.filter((_, i) => marks[i] === false).map((x) => [x.s.id, x.s])).values()];

  if (!total) return <p className="muted">Kalimat di unit ini terlalu pendek untuk latihan.</p>;

  return (
    <div className="lq sq wq ks" ref={card}>
      {q ? (
        <>
          <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${total}, ${right} benar`}>
            {set.map((_, i) => (
              <i key={i} data-state={i < marks.length ? (marks[i] ? "right" : "wrong") : i === k ? "now" : undefined} />
            ))}
          </div>
          <div className="sq-body" key={k}>
            <div className="wq-ask ks-ask">
              {q.kind === "susun" && (
                <>
                  <p className="small muted">Susun kalimat yang artinya:</p>
                  <p className="ks-goal">{q.s.ind}</p>
                </>
              )}
              {q.kind === "arti" && (
                <>
                  <p className="small muted">{audible(q.s) ? "Apa arti kalimat yang kamu dengar?" : "Apa arti kalimat ini?"}</p>
                  {audible(q.s) && (
                    <button type="button" className="cg-listen" onClick={() => speak(q.s.t, tts)} aria-label="Putar lagi">
                      <Volume2 size={40} aria-hidden />
                      <span className="small">Ketuk untuk mendengar lagi</span>
                    </button>
                  )}
                  {audible(q.s) && !peek && !answered ? (
                    <button type="button" className="btn btn-sm btn-quiet" onClick={() => setPeek(true)}>
                      Lihat tulisannya
                    </button>
                  ) : (
                    <p className="ks-line" lang={tts} dir={dir}>
                      <Words text={q.s.t} furigana={q.s.f} />
                    </p>
                  )}
                </>
              )}
              {q.kind === "isi" && (
                <>
                  <p className="small muted">Kata apa yang hilang?</p>
                  <p className="ks-line" lang={tts} dir={dir}>
                    <Words
                      text={q.s.t}
                      furigana={q.s.f}
                      gap={{
                        from: q.from,
                        to: q.to,
                        fill: (
                          <span className="ks-gap" data-state={answered ? (good ? "right" : "wrong") : undefined}>
                            {answered ? q.s.t.slice(q.from, q.to) : <span className="sr-only">(kosong)</span>}
                          </span>
                        ),
                      }}
                    />
                  </p>
                  <p>{q.s.ind}</p>
                </>
              )}
            </div>

            {q.kind === "susun" ? (
              <SentenceBuild tokens={q.tokens} order={q.order} tts={tts} dir={dir} onDone={(ok) => settle(ok, card.current?.querySelector(".ks-row"))} />
            ) : (
              <ul className="sq-options" ref={opts}>
                {q.options.map((o, i) => {
                  const state = !answered ? undefined : i === q.answer ? "right" : i === picked ? "wrong" : "dim";
                  return (
                    <li key={o}>
                      <button
                        type="button"
                        className="cg-option"
                        data-state={state}
                        disabled={answered}
                        onClick={() => {
                          setPicked(i);
                          settle(i === q.answer, opts.current?.children[i]);
                        }}
                      >
                        <span className="cg-key" aria-hidden>
                          {String.fromCharCode(65 + i)}
                        </span>
                        {q.kind === "isi" ? (
                          <span className="gq-text">
                            <span lang={tts} dir={dir}>
                              {o}
                            </span>
                            {q.romans[i] && <small>{q.romans[i]}</small>}
                          </span>
                        ) : (
                          <span>{o}</span>
                        )}
                        {state === "right" && <Check size={18} className="sq-mark" aria-label="Benar" />}
                        {state === "wrong" && <X size={18} className="sq-mark" aria-label="Salah" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {answered && (
              <div className="sq-proof" role="status">
                <p>
                  <strong>{good ? "Benar!" : "Belum tepat."}</strong>
                  {q.kind === "susun" && !good && " Urutan lain kadang juga dipakai, tapi kalimat aslinya begini:"}
                </p>
                <div className="ks-proof">
                  {listen(q.s)}
                  <div>
                    <SentenceText s={q.s} tts={tts} dir={dir} />
                    <span>{q.s.ind}</span>
                    <SentenceSource s={q.s} />
                  </div>
                </div>
                <div className="btn-row">
                  <button ref={go} type="button" className="btn btn-primary btn-sm" onClick={next}>
                    {k + 1 < total ? "Soal berikutnya" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="lq-end sq-end" aria-live="polite">
          <ScoreRing value={score} label="Nilai latihan" big />
          <h2>{score === 100 ? "Sempurna!" : score >= 80 ? "Hebat!" : score >= 50 ? "Lumayan!" : "Pelan-pelan saja"}</h2>
          <p>
            {right} dari {total} benar.
            {right > 0 && <span className="xp-chip">+{right * XP.correct} XP</span>}
          </p>
          {missed.length > 0 && (
            <div className="ks-missed">
              <p className="small muted">Masih perlu dilatih</p>
              <ul>
                {missed.map((s) => (
                  <li key={s.id} className="ks-proof">
                    {listen(s, `Dengarkan: ${s.t}`)}
                    <div>
                      <SentenceText s={s} tts={tts} dir={dir} />
                      <span>{s.ind}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="btn-row lq-actions">
            <button
              type="button"
              className={score >= 80 && after ? "btn" : "btn btn-primary"}
              onClick={() => {
                setSet(dealRound(ctx, list, all));
                setMarks([]);
                setK(0);
              }}
            >
              <RotateCcw size={16} aria-hidden /> Latihan lagi
            </button>
            {after?.(score >= 80)}
          </div>
        </div>
      )}
    </div>
  );
}
