"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Shuffle } from "lucide-react";
import type { Exam } from "@/data/exams/types";
import { LEVELS, bankGroups, bankKey, levelOf, preview, saveBankScore, useBankScores } from "@/lib/examBank";
import { gainXp } from "@/lib/progress";
import { tuu } from "@/lib/companion";
import { XP } from "@/data/gamify";
import { QuestionView, answerText, type Result } from "./ExamRunner";

interface Props {
  exam: Pick<Exam, "id" | "name" | "lang" | "parts" | "bank" | "taskGroups" | "taskAlias">;
  tts: string;
  dir: "ltr" | "rtl";
}

type View = { kind: "tasks" } | { kind: "list"; task: string } | { kind: "q"; task: string; n: number };

/**
 * Bank soal: pilih jenis tugas (mis. Read Aloud), lalu pilih nomor soalnya.
 * Setiap soal langsung dinilai dan hasilnya ditandai di daftar.
 */
/**
 * "Listening: Matching" di bawah judul Listening cukup ditulis "Matching";
 * begitu juga "Reading: Detail" di bawah "Reading Comprehension".
 */
const shortName = (name: string, group: string) => {
  const cut = name.indexOf(": ");
  return cut > 0 && group.startsWith(name.slice(0, cut)) ? name.slice(cut + 2) : name;
};

export function ExamBank({ exam, tts, dir }: Props) {
  const groups = useMemo(() => bankGroups(exam), [exam]);
  const tasks = useMemo(() => new Map(groups.flatMap((g) => g.tasks.map((t) => [t.name, { ...t, group: g.name }] as const))), [groups]);
  const scores = useBankScores(exam.id);
  const [view, setView] = useState<View>({ kind: "tasks" });
  // Hasil soal yang dijawab di sesi ini (agar umpan balik tetap tampil saat kembali ke soal itu).
  const [session, setSession] = useState<Record<string, Result>>({});
  const top = useRef<HTMLDivElement>(null);

  const go = (v: View) => {
    setView(v);
    requestAnimationFrame(() => {
      const el = top.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    });
  };

  const doneIn = (task: string, n: number) => Array.from({ length: n }, (_, k) => scores[bankKey(task, k)]).filter((s) => s !== undefined).length;

  if (view.kind === "q") {
    const t = tasks.get(view.task);
    if (!t) return null;
    const q = t.questions[view.n];
    const key = bankKey(t.name, view.n);
    const last = view.n + 1 >= t.questions.length;
    const record = (r: Result) => {
      const xp = r.auto ? Math.round(XP.correct * r.score) : XP.selfCheck;
      if (xp > 0) gainXp(xp, r.auto ? "Bank soal" : "Penilaian diri", exam.lang);
      if (r.auto) tuu({ type: "answer", correct: r.score >= 0.5, source: "exam" });
      setSession((s) => ({ ...s, [key]: r }));
      saveBankScore(exam.id, key, Math.round(r.score * 100));
    };
    const step = (d: number) => go({ kind: "q", task: t.name, n: view.n + d });
    return (
      <div ref={top} className="bank" style={{ scrollMarginTop: 80 }}>
        <div className="bank-head">
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => go({ kind: "list", task: t.name })}>
            <ArrowLeft size={16} aria-hidden /> Daftar soal
          </button>
          <span className="bank-head-title">
            <strong lang={tts}>{shortName(t.name, t.group)}</strong>
            <span className="small muted">
              <bdi lang={tts}>{t.group}</bdi> · Soal {view.n + 1} dari {t.questions.length}
              {t.leveled && (
                <span className="bank-level" data-level={levelOf(q)}>
                  {LEVELS[levelOf(q)]}
                </span>
              )}
            </span>
          </span>
          <span className="bank-step">
            <button type="button" className="icon-btn" onClick={() => step(-1)} disabled={view.n === 0} aria-label="Soal sebelumnya">
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button type="button" className="icon-btn" onClick={() => step(1)} disabled={last} aria-label="Soal berikutnya">
              <ChevronRight size={20} aria-hidden />
            </button>
          </span>
        </div>
        <div className="quiz-progress" aria-hidden>
          <i style={{ width: `${((view.n + 1) / t.questions.length) * 100}%` }} />
        </div>
        <QuestionView
          key={key}
          q={q}
          tts={tts}
          dir={dir}
          langSlug={exam.lang}
          result={session[key]}
          onResult={record}
          onNext={() => (last ? go({ kind: "list", task: t.name }) : step(1))}
          last={last}
          nextLabel={last ? "Kembali ke daftar soal" : "Soal berikutnya"}
          report={{
            kind: "soal",
            lang: exam.lang,
            ref: `ujian/${exam.id}/bank/${key}`,
            where: `${exam.name} · Bank soal · ${shortName(t.name, t.group)} · Soal ${view.n + 1}`,
            href: `/ujian/${exam.id}/`,
            text: preview(q),
            answer: answerText(q),
          }}
        />
      </div>
    );
  }

  if (view.kind === "list") {
    const t = tasks.get(view.task);
    if (!t) return null;
    const done = doneIn(t.name, t.questions.length);
    const firstOpen = t.questions.findIndex((_, k) => scores[bankKey(t.name, k)] === undefined);
    const promptCount = new Map<string, number>();
    const passageCount = new Map<string, number>();
    for (const q of t.questions) {
      promptCount.set(q.prompt, (promptCount.get(q.prompt) ?? 0) + 1);
      if (q.passage) passageCount.set(q.passage, (passageCount.get(q.passage) ?? 0) + 1);
    }
    return (
      <div ref={top} className="bank" style={{ scrollMarginTop: 80 }}>
        <div className="bank-head">
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => go({ kind: "tasks" })}>
            <ArrowLeft size={16} aria-hidden /> Semua jenis tugas
          </button>
          <span className="bank-head-title">
            <strong lang={tts}>{shortName(t.name, t.group)}</strong>
            <span className="small muted">
              <bdi lang={tts}>{t.group}</bdi> · {done} dari {t.questions.length} soal dikerjakan
            </span>
          </span>
        </div>
        <div className="btn-row" style={{ marginBottom: 12 }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => go({ kind: "q", task: t.name, n: firstOpen === -1 ? 0 : firstOpen })}>
            {firstOpen === -1 ? "Ulangi dari soal 1" : done ? `Lanjut ke soal ${firstOpen + 1}` : "Mulai dari soal 1"}
          </button>
          {t.questions.length > 2 && (
            <button type="button" className="btn btn-sm" onClick={() => go({ kind: "q", task: t.name, n: Math.floor(Math.random() * t.questions.length) })}>
              <Shuffle size={16} aria-hidden /> Soal acak
            </button>
          )}
        </div>
        <ol className="bank-qs">
          {t.questions.map((q, k) => {
            const s = scores[bankKey(t.name, k)];
            // Soal bertahap: judul tahap muncul di soal pertama setiap tahap.
            const stage = t.leveled && (k === 0 || levelOf(t.questions[k - 1]) !== levelOf(q)) ? levelOf(q) : null;
            const inStage = stage ? t.questions.filter((x) => levelOf(x) === stage).length : 0;
            return (
              <li key={k}>
                {stage && (
                  <h4 className="bank-stage">
                    <span className="bank-level" data-level={stage}>
                      Tahap {stage}
                    </span>
                    {LEVELS[stage]} · {inStage} soal
                  </h4>
                )}
                <button type="button" className="bank-q" onClick={() => go({ kind: "q", task: t.name, n: k })}>
                  <span className="bank-q-no" data-state={s === undefined ? undefined : s >= 70 ? "ok" : "low"}>
                    {s !== undefined && s >= 70 ? <Check size={16} strokeWidth={3} aria-hidden /> : k + 1}
                  </span>
                  <span className="bank-q-text" lang={tts} dir={dir}>
                    {preview(q, (promptCount.get(q.prompt) ?? 0) > 1, (passageCount.get(q.passage ?? "") ?? 0) > 1)}
                  </span>
                  <span className="bank-q-score small">{s === undefined ? <span className="muted">Belum</span> : `${s}%`}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <div ref={top} className="bank" style={{ scrollMarginTop: 80 }}>
      {groups.map((g) => (
        <section key={g.name} className="bank-group">
          <h3 lang={g.name === "Lainnya" ? undefined : tts} dir="auto">{g.name}</h3>
          <ul className="bank-tasks">
            {g.tasks.map((t) => {
              const done = doneIn(t.name, t.questions.length);
              return (
                <li key={t.name}>
                  <button type="button" className="bank-task" onClick={() => go({ kind: "list", task: t.name })}>
                    <strong lang={tts}>{shortName(t.name, g.name)}</strong>
                    <span className="small muted">
                      {t.questions.length} soal{done ? ` · ${done} dikerjakan` : ""}
                    </span>
                    <span className="bank-bar" aria-hidden>
                      <i style={{ width: `${(done / t.questions.length) * 100}%` }} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
