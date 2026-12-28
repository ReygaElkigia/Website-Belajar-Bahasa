"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, CircleHelp, Snail, Volume2, X } from "lucide-react";
import { TileBuild } from "@/components/daily/TileBuild";
import { burst, buzz } from "@/components/lesson/lessonFx";
import { mainForm } from "@/lib/lessons";
import type { PItem, Question } from "@/lib/placement";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";

/** Setelah jawaban benar, soal berikutnya datang sendiri. */
const PAUSE = 1100;

/** Satu soal tes. Memilih jawaban langsung dinilai; menyusun kalimat boleh dicoba dua kali. */
export function QuestionCard({
  q,
  lang,
  onAnswer,
  onNext,
}: {
  q: Question;
  lang: { tts: string; dir: "ltr" | "rtl" };
  onAnswer: (ok: boolean, unsure: boolean) => void;
  onNext: () => void;
}) {
  const { tts, dir } = lang;
  const [end, setEnd] = useState<"ok" | "bad" | "unsure" | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [again, setAgain] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const go = useRef(onNext);
  useEffect(() => {
    go.current = onNext;
  });
  const { item, kind } = q;
  const say = (slow = false) => speak(mainForm(item.word), tts, { slow });

  useEffect(() => {
    const t = kind === "dengar" ? window.setTimeout(() => speak(mainForm(item.word), tts), 450) : 0;
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
    };
  }, [kind, item, tts]);
  useEffect(() => {
    if (!end) return;
    if (end !== "ok") return next.current?.focus({ preventScroll: true });
    const t = window.setTimeout(() => go.current(), PAUSE);
    return () => window.clearTimeout(t);
  }, [end]);

  const finish = (outcome: "ok" | "bad" | "unsure") => {
    setEnd(outcome);
    if (outcome === "ok") {
      sfx.right();
      burst(card.current, "#2fb36b", 14);
    } else if (outcome === "bad") sfx.wrong();
    else sfx.tap();
    buzz(outcome === "ok");
    onAnswer(outcome === "ok", outcome === "unsure");
  };
  const choose = (o: PItem) => {
    if (end) return;
    setPicked(o.id);
    finish(o.id === item.id ? "ok" : "bad");
  };
  const latest = useRef(choose);
  useEffect(() => {
    latest.current = choose;
  });
  // Tombol angka 1 sampai 4 untuk memilih di papan ketik.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const o = q.options[Number(e.key) - 1];
      if (o && !e.ctrlKey && !e.metaKey && !e.altKey) latest.current(o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q]);

  const over = end !== null;
  const foreign = kind === "arti" || kind === "baca" || over;

  return (
    <div className="dl-task pt-task" data-end={end === "ok" ? "ok" : end ? "bad" : undefined}>
      <div className="dl-card" ref={card} data-kind={kind}>
        {kind === "dengar" && !over && (
          <button type="button" className="pt-listen" onClick={() => say()} aria-label="Putar suaranya">
            <Volume2 size={40} aria-hidden />
          </button>
        )}
        {foreign && (
          <p className="pt-ask" lang={tts} dir={dir} data-long={mainForm(item.word).length > 16 || undefined}>
            {mainForm(item.word)}
          </p>
        )}
        {foreign && item.roman && <p className="dl-roman">{item.roman}</p>}
        {(kind === "balik" || kind === "susun" || (over && kind === "dengar")) && (
          <p className={foreign ? "dl-meaning" : "pt-ask"} data-long={item.meaning.length > 16 || undefined}>
            {item.meaning}
          </p>
        )}
        {(foreign || kind === "dengar") && (
          <div className="dl-audio">
            {(kind !== "dengar" || over) && (
              <button type="button" onClick={() => say()}>
                <Volume2 size={20} aria-hidden /> Dengar
              </button>
            )}
            {(kind === "dengar" || kind === "baca") && (
              <button type="button" onClick={() => say(true)}>
                <Snail size={20} aria-hidden /> Pelan
              </button>
            )}
          </div>
        )}
      </div>

      {kind === "susun" ? (
        !over && (
          <TileBuild
            answer={q.answer}
            tiles={q.tiles}
            tts={tts}
            dir={dir}
            onCheck={(ok) => {
              if (ok) return finish("ok");
              if (again) return finish("bad");
              setAgain(true);
              sfx.wrong();
              buzz(false);
            }}
          >
            {again && (
              <p className="pt-again" role="status">
                Belum pas. Satu kesempatan lagi.
              </p>
            )}
          </TileBuild>
        )
      ) : (
        <ul className="pt-options">
          {q.options.map((o, k) => {
            const state = !over ? undefined : o.id === item.id ? "right" : o.id === picked ? "wrong" : "off";
            return (
              <li key={o.id} style={{ "--i": k } as React.CSSProperties}>
                <button type="button" className="pt-option" data-state={state} disabled={over} onClick={() => choose(o)}>
                  {kind === "balik" ? (
                    <span lang={tts} dir={dir}>
                      {mainForm(o.word)}
                      {o.roman && <small>{o.roman}</small>}
                    </span>
                  ) : (
                    <span>{o.meaning}</span>
                  )}
                  {state === "right" && <Check size={22} strokeWidth={3} aria-label="Jawaban benar" />}
                  {state === "wrong" && <X size={22} strokeWidth={3} aria-label="Pilihanmu, salah" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="pt-foot">
        <span className="sr-only" role="status">
          {end === "ok" ? "Benar" : end === "bad" ? "Salah" : ""}
        </span>
        {!over ? (
          <button type="button" className="btn pt-unsure" onClick={() => finish("unsure")}>
            <CircleHelp size={20} aria-hidden /> Belum tahu
          </button>
        ) : end !== "ok" ? (
          <button type="button" className="btn btn-primary btn-lg" ref={next} onClick={onNext}>
            Lanjut <ChevronRight size={20} aria-hidden />
          </button>
        ) : null}
      </div>
    </div>
  );
}
