"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Lightbulb, Plus, Volume2 } from "lucide-react";
import { GAP } from "@/data/writingHelp/gap";
import type { Phrase } from "@/data/writingHelp";
import { saveDraft, type Draft } from "@/lib/writings";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { Fill } from "@/components/progress/Fill";
import { EXTRA_KEYS, joinParts, lengthOf, type WriteLang, type WriteTask } from "./text";
import { keepFocus, usePen } from "./usePen";

interface Props {
  id: string;
  task: WriteTask;
  lang: WriteLang;
  draft: Draft;
}

const filled = (list?: string[]) => list?.filter((x) => x?.trim()).length ?? 0;
const withAt = (list: string[] | undefined, n: number, i: number, value: string) => Array.from({ length: n }, (_, k) => (k === i ? value : (list?.[k] ?? "")));

/** Tahap 1: satu pertanyaan per langkah, dijawab singkat dalam bahasa apa saja. */
export function IdeaStage({ id, task, draft, onNext, onFree }: Props & { onNext: () => void; onFree: () => void }) {
  return (
    <div className="mn-stage">
      <p className="mn-lead">Jawab singkat dulu. Boleh pakai bahasa Indonesia, boleh juga dilewati.</p>
      <ol className="mn-ideas">
        {task.steps.map((s, i) => (
          <li key={s.title} data-full={draft.ideas?.[i]?.trim() ? true : undefined}>
            <label htmlFor={`ide-${i}`}>
              <strong>{s.title}</strong>
              <span className="small">{s.ask}</span>
            </label>
            <input
              id={`ide-${i}`}
              className="exam-input"
              value={draft.ideas?.[i] ?? ""}
              maxLength={160}
              autoComplete="off"
              placeholder="Idemu"
              onChange={(e) => saveDraft(id, { ideas: withAt(draft.ideas, task.steps.length, i, e.target.value) })}
            />
          </li>
        ))}
      </ol>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Lanjut menulis <ArrowRight size={16} aria-hidden />
        </button>
        <button type="button" className="btn btn-quiet" onClick={onFree}>
          Tulis langsung tanpa langkah
        </button>
      </div>
    </div>
  );
}

function PhraseCard({ p, lang, onPut }: { p: Phrase; lang: WriteLang; onPut: () => void }) {
  return (
    <li className="mn-phrase">
      <button type="button" className="mn-put" onMouseDown={keepFocus} onClick={onPut}>
        <Plus size={18} aria-hidden />
        <span>
          <span className="sr-only">Sisipkan: </span>
          <span className="mn-target" lang={lang.tts} dir={lang.dir}>
            {p.text}
          </span>
          {p.roman && <span className="term-roman">{p.roman}</span>}
          <span className="small">{p.meaning}</span>
          {p.note && <span className="term-note">{p.note}</span>}
        </span>
      </button>
      <button type="button" className="speak" onMouseDown={keepFocus} onClick={() => speak(p.text.split(GAP).join(" ").trim(), lang.tts)} aria-label={`Dengarkan: ${p.text}`}>
        <Volume2 size={20} strokeWidth={1.75} />
      </button>
    </li>
  );
}

export function ExtraKeys({ lang, onPut }: { lang: WriteLang; onPut: (ch: string) => void }) {
  const keys = EXTRA_KEYS[lang.slug];
  if (!keys) return null;
  return (
    <div className="mn-keys" role="group" aria-label={`Huruf khusus bahasa ${lang.name}`}>
      {keys.split(" ").map((ch) => (
        <button key={ch} type="button" lang={lang.tts} onMouseDown={keepFocus} onClick={() => onPut(ch)} aria-label={`Sisipkan ${ch}`}>
          {ch}
        </button>
      ))}
    </div>
  );
}

/** Tahap 2: satu langkah satu layar, dengan ide sendiri dan frasa yang bisa disisipkan. */
export function StepStage({ id, task, lang, draft, onNext }: Props & { onNext: () => void }) {
  const total = task.steps.length;
  const [k, setK] = useState(() => {
    const at = task.steps.findIndex((_, i) => !draft.parts?.[i]?.trim());
    return at < 0 ? 0 : at;
  });
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const tight = ["jepang", "mandarin", "thai"].includes(lang.slug);
  const pen = usePen(tight);
  const s = task.steps[k];
  const idea = draft.ideas?.[k]?.trim();
  const part = draft.parts?.[k] ?? "";
  const n = lengthOf(joinParts(draft.parts ?? [], task.level, lang.tts), task.unit);

  useEffect(() => {
    if (!moved.current) return;
    head.current?.focus({ preventScroll: true });
    // Mulai dari pertanyaannya, bukan dari tombol yang tadi diketuk.
    const top = head.current?.getBoundingClientRect().top ?? 0;
    if (top < 210) window.scrollTo({ top: window.scrollY + top - 220, behavior: "instant" });
  }, [k]);
  const go = (to: number) => {
    moved.current = true;
    sfx.tap();
    pen.reset();
    setK(to);
  };

  return (
    <div className="mn-stage">
      <ol className="mn-dots" aria-label="Langkah">
        {task.steps.map((x, i) => {
          const ok = !!draft.parts?.[i]?.trim();
          return (
            <li key={x.title}>
              <button type="button" aria-current={i === k ? "step" : undefined} data-full={ok || undefined} onClick={() => go(i)} aria-label={`Langkah ${i + 1}: ${x.title}${ok ? ", sudah ditulis" : ""}`}>
                {ok ? <Check size={16} strokeWidth={3} aria-hidden /> : i + 1}
              </button>
            </li>
          );
        })}
      </ol>
      <section className="mn-step" key={k}>
        <h2 ref={head} tabIndex={-1}>
          {s.title}
        </h2>
        <p>{s.ask}</p>
        {idea && (
          <p className="mn-idea">
            <Lightbulb size={18} aria-hidden />
            <span>
              <span className="sr-only">Idemu: </span>
              {idea}
            </span>
          </p>
        )}
        <p className="small muted mn-tip">Ketuk frasa untuk memasukkannya, lalu ubah sesuai ceritamu.</p>
        <ul className="mn-phrases">
          {s.phrases.map((p) => (
            <PhraseCard key={p.text} p={p} lang={lang} onPut={() => pen.put(p.text, true)} />
          ))}
        </ul>
        <label className="sr-only" htmlFor="mn-part">
          Tulisanmu untuk {s.title}
        </label>
        <textarea
          id="mn-part"
          ref={pen.box}
          className="exam-input mn-box"
          rows={4}
          lang={lang.tts}
          dir={lang.dir}
          value={part}
          onFocus={pen.onFocus}
          onChange={(e) => saveDraft(id, { parts: withAt(draft.parts, total, k, e.target.value) })}
          placeholder="Tulis satu atau dua kalimat."
        />
        <div className="mn-under">
          <ExtraKeys lang={lang} onPut={(ch) => pen.put(ch)} />
          {part.includes(GAP) && (
            <button type="button" className="btn btn-sm" onMouseDown={keepFocus} onClick={pen.nextGap}>
              Isi titik-titik berikutnya
            </button>
          )}
        </div>
      </section>
      <div className="mn-count">
        <Fill value={n} max={task.min} />
        <span className="small">
          {n} dari minimal {task.min} {task.unit} · {filled(draft.parts)}/{total} langkah
        </span>
      </div>
      <div className="btn-row">
        {k > 0 && (
          <button type="button" className="btn" onClick={() => go(k - 1)}>
            <ArrowLeft size={16} aria-hidden /> Sebelumnya
          </button>
        )}
        {k + 1 < total ? (
          <button type="button" className="btn btn-primary" onClick={() => go(k + 1)}>
            {part.trim() ? "Berikutnya" : "Lewati"} <ArrowRight size={16} aria-hidden />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onNext} disabled={!filled(draft.parts)}>
            Rapikan <ArrowRight size={16} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
