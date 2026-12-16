"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronRight, Clock, LogOut, Minus, RotateCcw, X } from "lucide-react";
import type { PracticePart, Question } from "@/data/exams/types";
import { gainXp, saveExamPart } from "@/lib/progress";
import { XP } from "@/data/gamify";
import { AudioPlayer, Checklist, QuestionInput, isAuto, type Result } from "./ExamRunner";
import BidiText from "./BidiText";

interface Props {
  examName: string;
  examId: string;
  langSlug: string;
  part: PracticePart;
  tts: string;
  dir: "ltr" | "rtl";
  onExit: () => void;
  /** Batas waktu dalam detik; bila kosong dihitung dari menit bagian. */
  timeLimit?: number;
  /** Simulasi: bagian asal tiap soal, untuk judul bagian dan instruksi. */
  from?: PracticePart[];
}

type Phase = "intro" | "test" | "done";
type Ask = "exit" | "skip" | "finish" | null;

/** Jawaban benar dalam bentuk teks, untuk pembahasan setelah ujian. */
function answerText(q: Question): string | undefined {
  switch (q.type) {
    case "mc":
      return q.options[q.answer];
    case "multi":
      return q.answers.map((n) => q.options[n]).join("; ");
    case "order":
      return q.items.join(q.joiner ?? " ");
    case "gap":
      return q.gaps.map((g) => g.options[g.answer]).join(", ");
    case "type":
      return q.answer;
    case "speak":
      return q.model ?? q.text;
    case "write":
      return q.model;
  }
}

function clock(sec: number) {
  const s = Math.max(0, sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${String(m).padStart(2, "0")}:${r}`;
}

/**
 * Tampilan ujian berbasis komputer, seperti di pusat tes: bar atas berisi nama
 * ujian, sisa waktu, dan nomor soal; instruksi di bawahnya; tombol Berikutnya di
 * bar bawah. Tidak ada umpan balik sampai bagian selesai, dan soal tidak bisa
 * diulang setelah ditinggalkan.
 */
export function ExamCbt({ examName, examId, langSlug, part, tts, dir, onExit, timeLimit, from }: Props) {
  const total = part.questions.length;
  const seconds = timeLimit ?? (part.minutes ?? Math.ceil(total * 1.5)) * 60;
  const [phase, setPhase] = useState<Phase>("intro");
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(Result | undefined)[]>([]);
  const [left, setLeft] = useState(seconds);
  const [ask, setAsk] = useState<Ask>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [run, setRun] = useState(0);
  const getter = useRef<(() => Result | null) | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const q = part.questions[i];

  const bind = useCallback((get: () => Result | null) => {
    getter.current = get;
  }, []);

  // Layar penuh: navigasi situs, Ikana, dan bilah tab disembunyikan selama ujian.
  useEffect(() => {
    document.body.dataset.exam = "on";
    window.scrollTo(0, 0);
    return () => {
      delete document.body.dataset.exam;
    };
  }, []);

  // Waktu berjalan hanya saat mengerjakan.
  useEffect(() => {
    if (phase !== "test") return;
    if (left <= 0) {
      setTimedOut(true);
      setAsk(null);
      setPhase("done");
      return;
    }
    const t = window.setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => window.clearTimeout(t);
  }, [phase, left]);

  // Soal baru dimulai dari atas.
  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [i, phase]);

  const finishWith = useCallback(
    (list: (Result | undefined)[]) => {
      setAnswers(list);
      setAsk(null);
      setPhase("done");
    },
    [],
  );

  const commit = (force = false) => {
    const got = getter.current?.() ?? answers[i] ?? null;
    if (!got && !force) {
      setAsk("skip");
      return;
    }
    if (i + 1 >= total && !force && ask !== "finish") {
      setAsk("finish");
      return;
    }
    getter.current = null;
    const list = [...answers];
    list[i] = got ?? undefined;
    if (i + 1 >= total) finishWith(list);
    else {
      setAnswers(list);
      setAsk(null);
      setI(i + 1);
    }
  };

  // Simpan skor dan XP sekali saat bagian selesai; diperbarui lagi setelah penilaian diri.
  const scored = useMemo(() => part.questions.map((x, k) => answers[k] ?? null), [part.questions, answers]);
  const pct = useMemo(() => {
    const vals = scored.map((r) => r?.score ?? 0);
    return total ? Math.round((vals.reduce((a, b) => a + b, 0) / total) * 100) : 0;
  }, [scored, total]);
  const pending = scored.filter((r) => r?.pending).length;
  const awarded = useRef(false);
  useEffect(() => {
    if (phase !== "done") return;
    saveExamPart(examId, part.id, pct, langSlug);
    if (awarded.current) return;
    awarded.current = true;
    const xp = scored.reduce((n, r) => n + (r && r.auto ? Math.round(XP.correct * r.score) : 0), 0);
    if (xp > 0) gainXp(xp, "Soal ujian", langSlug);
  }, [phase, pct, scored, examId, part.id, langSlug]);

  const selfAssess = (k: number, s: number) => {
    setAnswers((list) => {
      const next = [...list];
      const r = next[k];
      if (!r) return list;
      next[k] = { ...r, pending: false, score: r.match !== undefined ? (s + r.match / 100) / 2 : s };
      return next;
    });
    gainXp(XP.selfCheck, "Penilaian diri", langSlug);
  };

  const restart = () => {
    setPhase("intro");
    setI(0);
    setAnswers([]);
    setLeft(seconds);
    setTimedOut(false);
    setAsk(null);
    awarded.current = false;
    setRun((r) => r + 1);
  };

  const origin = phase === "test" ? from?.[i] : undefined;
  const instruction = phase === "test" ? (q.task ?? origin?.instructions ?? part.instructions) : part.instructions;
  const section = origin ? origin.section : part.section;
  const split = phase === "test" && !!q.passage;
  const low = phase === "test" && left <= 60;

  // Dirender langsung di <body>: pembungkus halaman memakai transform (animasi masuk),
  // yang membuat position: fixed terkunci di dalamnya.
  return createPortal(
    <div className="cbt" role="dialog" aria-modal="true" aria-label={`Ujian ${examName}: ${part.title}`}>
      <header className="cbt-top">
        <div className="cbt-title">
          <strong>{examName}</strong>
          <span>{section}</span>
        </div>
        <div className="cbt-meta">
          <span className="cbt-timer" data-low={low || undefined} role="timer" aria-live="off" title="Sisa waktu">
            <Clock size={16} aria-hidden />
            <span className="cbt-meta-label">Sisa waktu</span> {phase === "done" ? "Selesai" : clock(left)}
          </span>
          {phase === "test" && (
            <span className="cbt-count">
              <span className="cbt-meta-label">Soal</span> {i + 1} <span className="cbt-meta-label">dari</span>
              <span aria-hidden className="cbt-slash">/</span> {total}
            </span>
          )}
        </div>
      </header>
      {phase === "test" && (
        <div className="cbt-progress" aria-hidden>
          <i style={{ width: `${(i / total) * 100}%` }} />
        </div>
      )}
      {instruction && phase !== "done" && (
        <p className="cbt-instruction" lang={phase === "test" && q.task ? tts : undefined}>
          {instruction}
        </p>
      )}

      <div className="cbt-body" ref={body}>
        {phase === "intro" && (
          <div className="cbt-sheet cbt-intro">
            <h1>{part.title}</h1>
            <dl className="cbt-facts">
              <div>
                <dt>Jumlah soal</dt>
                <dd>{total}</dd>
              </div>
              <div>
                <dt>Waktu</dt>
                <dd>{Math.round(seconds / 60)} menit</dd>
              </div>
            </dl>
            <ul className="cbt-rules">
              <li>Waktu mulai berjalan begitu kamu menekan Mulai ujian.</li>
              <li>Jawaban tidak langsung dinilai. Hasil dan pembahasan muncul setelah bagian ini selesai.</li>
              <li>Soal yang sudah ditinggalkan tidak bisa dibuka lagi, seperti di ujian sungguhan.</li>
              <li>Saat waktu habis, soal yang belum dijawab dihitung salah.</li>
            </ul>
          </div>
        )}

        {phase === "test" && (
          <div className={split ? "cbt-split" : "cbt-sheet"} key={`${run}-${i}`}>
            {split && (
              <div className="cbt-pane cbt-pane-read" lang={tts} dir={dir}>
                {q.audio && <AudioPlayer text={q.audio} tts={tts} cbt />}
                <div className="exam-passage">{q.passage}</div>
              </div>
            )}
            <div className={split ? "cbt-pane" : undefined}>
              {!split && q.audio && <AudioPlayer text={q.audio} tts={tts} cbt />}
              <QuestionInput q={q} tts={tts} dir={dir} checked={false} onResult={() => undefined} cbt bind={bind} />
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className="cbt-sheet cbt-result" aria-live="polite">
            <h1>Hasil {part.title}</h1>
            {timedOut && <p className="cbt-warn">Waktu habis. Soal yang belum dijawab dihitung salah.</p>}
            <div className="cbt-score">
              <strong>{pending ? "…" : `${pct}%`}</strong>
              <span>
                {pending
                  ? `Nilai sendiri ${pending} tugas di bawah pakai daftar kriteria, lalu skor akhirnya muncul.`
                  : [
                      scored.some((r) => r?.auto) &&
                        `${scored.filter((r) => r && r.auto && r.score >= 0.99).length} benar · ${
                          scored.filter((r) => r && r.auto && r.score > 0 && r.score < 0.99).length
                        } sebagian · ${scored.filter((r) => r && r.auto && r.score === 0).length} salah`,
                      scored.some((r) => r && !r.auto) && `${scored.filter((r) => r && !r.auto).length} dinilai sendiri`,
                      `${scored.filter((r) => !r).length} tidak dijawab`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
              </span>
            </div>
            <p className="small muted">
              Ini persentase latihan, bukan skor resmi. Tiap penyelenggara punya skala dan pembobotannya sendiri.
            </p>

            {scored.some((r) => r?.pending) && (
              <section className="cbt-review">
                <h2>Nilai sendiri tugas berbicara dan menulis</h2>
                {part.questions.map((x, k) => {
                  const r = scored[k];
                  if (!r?.pending || (x.type !== "speak" && x.type !== "write")) return null;
                  return (
                    <div key={k} className="cbt-review-item">
                      <p className="cbt-review-q">
                        <span className="cbt-num">{k + 1}</span>
                        <span lang={tts}>{x.prompt}</span>
                      </p>
                      {r.text && (
                        <p className="exam-answer" lang={tts} dir={dir}>
                          <span className="tiny muted">Jawabanmu</span>
                          <span style={{ whiteSpace: "pre-line" }}>{r.text}</span>
                        </p>
                      )}
                      {r.match !== undefined && <p className="small">Kecocokan ucapan dengan teks: {r.match}%</p>}
                      {x.model && (
                        <p className="exam-answer" lang={tts} dir={dir}>
                          <span className="tiny muted">Contoh jawaban</span>
                          <span style={{ whiteSpace: "pre-line" }}>{x.model}</span>
                        </p>
                      )}
                      <Checklist items={x.checklist} onDone={(s) => selfAssess(k, s)} />
                    </div>
                  );
                })}
              </section>
            )}

            <section className="cbt-review">
              <h2>Pembahasan</h2>
              <ol className="cbt-review-list">
                {part.questions.map((x, k) => {
                  const r = scored[k];
                  const state = !r ? "skip" : !r.auto ? (r.pending ? "self" : "selfdone") : r.score >= 0.99 ? "right" : r.score > 0 ? "part" : "wrong";
                  const key = answerText(x);
                  return (
                    <li key={k} data-state={state}>
                      <details>
                        <summary>
                          <span className="cbt-num">{k + 1}</span>
                          <span className="cbt-review-status" aria-hidden>
                            {state === "right" || state === "selfdone" ? <Check size={16} /> : state === "wrong" ? <X size={16} /> : <Minus size={16} />}
                          </span>
                          <span className="cbt-review-text" lang={tts}>
                            {x.prompt}
                          </span>
                          <span className="cbt-review-label">
                            {state === "right"
                              ? "Benar"
                              : state === "part"
                                ? `Sebagian (${Math.round(r!.score * 100)}%)`
                                : state === "wrong"
                                  ? "Salah"
                                  : state === "skip"
                                    ? "Tidak dijawab"
                                    : state === "self"
                                      ? "Belum dinilai"
                                      : `Nilai diri ${Math.round(r!.score * 100)}%`}
                          </span>
                        </summary>
                        <div className="cbt-review-body">
                          {key && (x.type !== "speak" && x.type !== "write") && (
                            <p className="exam-answer" lang={tts} dir={dir}>
                              <span className="tiny muted">Jawaban benar</span>
                              <span style={{ whiteSpace: "pre-line" }}>{key}</span>
                            </p>
                          )}
                          {x.explain && <p className="small"><BidiText text={x.explain} /></p>}
                          {!isAuto(x) && !x.explain && <p className="small muted">Dinilai dengan daftar kriteria di atas.</p>}
                        </div>
                      </details>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>
        )}
      </div>

      <footer className="cbt-bottom">
        {phase === "done" ? (
          <>
            <button type="button" className="cbt-btn" onClick={onExit}>
              Kembali ke daftar bagian
            </button>
            <button type="button" className="cbt-btn cbt-btn-primary" onClick={restart}>
              <RotateCcw size={16} aria-hidden /> Ulangi
            </button>
          </>
        ) : (
          <>
            <button type="button" className="cbt-btn" onClick={() => (phase === "intro" ? onExit() : setAsk("exit"))}>
              <LogOut size={16} aria-hidden /> {phase === "intro" ? "Batal" : "Keluar"}
            </button>
            {phase === "intro" ? (
              <button type="button" className="cbt-btn cbt-btn-primary" onClick={() => setPhase("test")} autoFocus>
                Mulai ujian <ChevronRight size={18} aria-hidden />
              </button>
            ) : (
              <button type="button" className="cbt-btn cbt-btn-primary" onClick={() => commit()}>
                {i + 1 >= total ? "Selesai" : "Berikutnya"} <ChevronRight size={18} aria-hidden />
              </button>
            )}
          </>
        )}
      </footer>

      {ask && (
        <div className="cbt-ask" role="alertdialog" aria-modal="true" aria-labelledby="cbt-ask-title">
          <div className="cbt-ask-box">
            <h2 id="cbt-ask-title">
              {ask === "exit" ? "Keluar dari ujian?" : ask === "skip" ? "Soal ini belum dijawab" : "Akhiri bagian ini?"}
            </h2>
            <p>
              {ask === "exit"
                ? "Jawaban di bagian ini tidak akan disimpan."
                : ask === "skip"
                  ? "Kalau lanjut, soal ini dihitung salah dan tidak bisa dibuka lagi."
                  : `Masih ada waktu ${clock(left)}. Setelah diakhiri, jawaban tidak bisa diubah.`}
            </p>
            <div className="cbt-ask-actions">
              <button type="button" className="cbt-btn" onClick={() => setAsk(null)} autoFocus>
                {ask === "exit" ? "Lanjutkan ujian" : "Kembali"}
              </button>
              <button
                type="button"
                className="cbt-btn cbt-btn-primary"
                onClick={() => (ask === "exit" ? onExit() : commit(true))}
              >
                {ask === "exit" ? "Keluar" : ask === "skip" ? "Lewati soal" : "Akhiri"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
