"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Flame, Mic } from "lucide-react";
import type { DailyPhrase } from "@/data/daily";
import { DAILY_TASKS, dailyIndexes, dailyPackOn, dateKey, longestRun, streakGoal, type DailyLang } from "@/lib/daily";
import { sfx } from "@/lib/sfx";
import { PhraseRow, type DailyLangProps } from "./PhraseRow";

const NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

/** Kalender bulan dengan cap di hari yang tuntas. Ketuk sebuah cap untuk membuka lagi lima kalimatnya. */
export function StreakCalendar({ st, run, phrases, lang, onPractice }: { st: DailyLang; run: number; phrases: DailyPhrase[]; lang: DailyLangProps; onPractice: (list: DailyPhrase[]) => void }) {
  // Bulan dihitung mundur dari bulan ini: 0 = sekarang.
  const [back, setBack] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth() - back, 1);
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const on = new Set(st.doneDates);
  const oldest = st.doneDates[0] ?? dateKey(now);
  const more = dateKey(first) > oldest;
  const goal = streakGoal(run);
  const best = longestRun(st.doneDates);
  const pack = sel ? dailyPackOn(st, sel) : null;
  const list = pack === null ? [] : dailyIndexes(pack, phrases.length).map((i) => phrases[i]);
  const good = sel ? st.log?.[sel] : undefined;
  const move = (by: number) => {
    sfx.flip();
    setBack(back + by);
    setSel(null);
  };

  return (
    <section className="dl-panel" aria-labelledby="dl-cal-title">
      <div className="dl-cal-top">
        <span className="dl-flame" data-on={run > 0 || undefined}>
          <Flame size={34} fill="currentColor" aria-hidden />
          <b>{run}</b>
        </span>
        <div>
          <h2 id="dl-cal-title">{run ? `${run} hari berturut-turut` : "Mulai runtunanmu"}</h2>
          <p className="small muted">{best > run ? `Terpanjang ${best} hari. ` : ""}{run ? `${goal.next - run} hari lagi menuju ${goal.next} hari.` : `Target pertama: ${goal.next} hari.`}</p>
        </div>
      </div>
      <div className="dl-goal" aria-hidden>
        <span style={{ transform: `scaleX(${(run - goal.from) / (goal.next - goal.from)})` }} />
      </div>

      <div className="dl-month">
        <button type="button" onClick={() => move(1)} disabled={!more} aria-label="Bulan sebelumnya">
          <ChevronLeft size={20} aria-hidden />
        </button>
        <strong aria-live="polite">{first.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</strong>
        <button type="button" onClick={() => move(-1)} disabled={!back} aria-label="Bulan berikutnya">
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
      <div className="dl-cal-names" aria-hidden>
        {NAMES.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <div className="dl-cal" key={back}>
        {Array.from({ length: days }, (_, i) => {
          const key = dateKey(new Date(first.getFullYear(), first.getMonth(), i + 1));
          const done = on.has(key);
          const label = new Date(`${key}T12:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long" });
          const style = { ...(i === 0 ? { gridColumnStart: lead + 1 } : {}), "--i": i } as React.CSSProperties;
          return done ? (
            <button key={key} type="button" className="dl-day" data-done data-today={key === dateKey(now) || undefined} aria-pressed={sel === key} aria-label={`${label}, tuntas. Lihat kalimatnya`} style={style} onClick={() => (sfx.tap(), setSel(sel === key ? null : key))}>
              <Check size={18} strokeWidth={3.5} aria-hidden />
              <small aria-hidden>{i + 1}</small>
            </button>
          ) : (
            <span key={key} className="dl-day" data-today={key === dateKey(now) || undefined} data-later={key > dateKey(now) || undefined} style={style}>
              {i + 1}
            </span>
          );
        })}
      </div>

      {sel && pack !== null ? (
        <div className="dl-pack" key={sel}>
          <div className="dl-pack-head">
            <div>
              <h3>{new Date(`${sel}T12:00:00`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}</h3>
              <p className="small muted">
                Hari ke-{pack + 1}
                {good !== undefined && `, ${good} dari ${DAILY_TASKS} benar`}
              </p>
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onPractice(list)}>
              <Mic size={16} aria-hidden /> Ucapkan lagi
            </button>
          </div>
          <ul className="dl-rows">
            {list.map((p) => (
              <PhraseRow key={p.id} phrase={p} lang={lang} />
            ))}
          </ul>
        </div>
      ) : (
        <p className="small muted dl-cal-note">{st.doneDates.length ? "Ketuk hari yang bercap untuk membuka lagi kalimatnya." : "Hari yang tuntas diberi cap di sini."}</p>
      )}
    </section>
  );
}
