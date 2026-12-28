"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Flame, Mic, Zap } from "lucide-react";
import { TuuSprite } from "@/components/companion/TuuSprite";
import { calm } from "@/components/lesson/lessonFx";
import type { DailyPhrase } from "@/data/daily";
import { DAILY_BONUS, DAILY_QUIET_XP, DAILY_XP, dateKey, streakGoal, type DailyResult } from "@/lib/daily";
import { today } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { PhraseRow, type DailyLangProps } from "./PhraseRow";

const NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

/** Tujuh hari terakhir, hari ini di ujung kanan. */
function lastWeek() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    return { name: NAMES[d.getDay()], key: dateKey(d) };
  });
}

/** Penutup: runtunan bertambah dan cap hari ini mendarat, lalu kalimat yang perlu diulang. */
export function RoomEnd({
  lang,
  phrases,
  results,
  streak,
  tomorrow,
  onAgain,
  onExit,
}: {
  lang: DailyLangProps;
  phrases: DailyPhrase[];
  results: DailyResult[];
  /** Hanya untuk tugas hari ini; latihan ulang tidak menambah runtunan. */
  streak?: { run: number; days: string[] };
  tomorrow?: string;
  onAgain: (list: DailyPhrase[]) => void;
  onExit: () => void;
}) {
  const good = results.filter((r) => r.ok).length;
  const missed = phrases.filter((p) => !results.find((r) => r.id === p.id)?.ok);
  const xp = streak ? results.reduce((n, r) => n + (r.ok ? (r.quiet ? DAILY_QUIET_XP : DAILY_XP) : 0), DAILY_BONUS) : 0;
  const [landed, setLanded] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const on = new Set(streak?.days);
  const goal = streak && streakGoal(streak.run);
  const now = today();

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    const t = window.setTimeout(
      () => {
        setLanded(true);
        if (!good) sfx.done();
        else if (streak || !missed.length) {
          sfx.levelUp();
          window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: missed.length ? 1 : 1.5 } }));
        } else sfx.soft();
      },
      calm() ? 0 : 650,
    );
    return () => window.clearTimeout(t);
    // Sekali saja per layar penutup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dl-end">
      <div className="dl-end-card">
        <TuuSprite mood={missed.length ? "proud" : "love"} size={112} live />
        <h2 ref={title} tabIndex={-1}>
          {streak ? "Tugas hari ini tuntas!" : missed.length ? "Latihan selesai" : "Semua terucap!"}
        </h2>
        {streak && goal && (
          <>
            <p className="dl-run" data-on={landed || undefined}>
              <Flame size={44} fill="currentColor" aria-hidden />
              <b key={String(landed)}>{landed ? streak.run : streak.run - 1}</b>
              <span>hari berturut-turut</span>
            </p>
            <ul className="dl-week" aria-label="Tujuh hari terakhir">
              {lastWeek().map((d) => (
                <li key={d.key} data-done={(on.has(d.key) && (d.key !== now || landed)) || undefined} data-today={d.key === now || undefined}>
                  <span>{d.name}</span>
                  <i>{on.has(d.key) && <Check size={18} strokeWidth={3.5} aria-label="tuntas" />}</i>
                </li>
              ))}
            </ul>
            <p className="dl-goal-text">{goal.next - streak.run} hari lagi menuju runtunan {goal.next} hari.</p>
          </>
        )}
        <p className="dl-tags">
          <span>
            <Check size={16} strokeWidth={3} aria-hidden /> {good} dari {phrases.length} benar
          </span>
          {xp > 0 && (
            <span>
              <Zap size={16} aria-hidden /> {xp} XP
            </span>
          )}
        </p>
        {tomorrow && <p className="dl-tomorrow">Besok: {tomorrow}</p>}
        <div className="dl-end-actions">
          {missed.length > 0 ? (
            <>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => onAgain(missed)}>
                <Mic size={20} aria-hidden /> Ulangi {missed.length} kalimat
              </button>
              <button type="button" className="btn" onClick={onExit}>
                Selesai
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-primary btn-lg" onClick={onExit}>
              Selesai
            </button>
          )}
        </div>
      </div>
      <div className="dl-end-card dl-end-list">
        <h3>{missed.length ? "Kalimat yang perlu diulang" : "Yang sudah kamu kuasai"}</h3>
        <ul className="dl-rows">
          {(missed.length ? missed : phrases).map((p) => (
            <PhraseRow key={p.id} phrase={p} lang={lang} />
          ))}
        </ul>
      </div>
    </div>
  );
}
