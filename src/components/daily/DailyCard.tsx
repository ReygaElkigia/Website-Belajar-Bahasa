"use client";

import Link from "@/components/Link";
import { AlarmClock, BellRing, Check, ChevronRight, Mic, RotateCcw } from "lucide-react";
import { Flag } from "@/components/Flag";
import { DAILY_TASKS, dailyIndexes, dailyStreak, dailyToday, untilMidnight, useDaily, useMinute } from "@/lib/daily";

export interface DailyCardLang {
  slug: string;
  name: string;
  /** Tema dan jumlah kalimatnya, berurutan (lihat data/daily.ts). */
  themes: [string, number][];
}

function themeAt(themes: [string, number][], i: number) {
  let n = 0;
  for (const [title, count] of themes) {
    n += count;
    if (i < n) return title;
  }
  return themes[themes.length - 1]?.[0] ?? "";
}

/** Kartu tugas harian di beranda: 5 kalimat untuk diucapkan per bahasa yang sedang dipelajari. */
export function DailyCard({ langs }: { langs: DailyCardLang[] }) {
  const store = useDaily();
  const now = useMinute();
  const rows = langs
    .filter((l) => l.themes.length)
    .map((l) => {
      const st = dailyToday(store[l.slug]);
      const total = l.themes.reduce((n, [, c]) => n + c, 0);
      const first = dailyIndexes(st.day, total)[0] ?? 0;
      return {
        ...l,
        day: st.day + 1,
        done: st.results.length,
        right: st.results.filter((r) => r.ok).length,
        theme: themeAt(l.themes, first),
        mistakes: st.mistakes.length,
        run: dailyStreak(store[l.slug]),
      };
    });
  if (!rows.length) return null;
  const open = rows.filter((r) => r.done < DAILY_TASKS).length;
  const left = rows.reduce((n, r) => n + Math.max(0, DAILY_TASKS - r.done), 0);
  const time = now ? untilMidnight(now) : null;

  return (
    <section className="daily-home" aria-labelledby="daily-home-title" data-urgent={open ? "" : undefined} data-late={open && time && time.min <= 180 ? "" : undefined}>
      <div className="daily-home-head">
        <span className="daily-home-icon" aria-hidden>
          {open ? <BellRing size={20} /> : <Mic size={20} />}
          {open > 0 && <span className="daily-bell-badge">{left > 9 ? "9+" : left}</span>}
        </span>
        <span className="daily-home-titles">
          <span className="daily-home-title-row">
            <strong id="daily-home-title">Tugas harian</strong>
            {open > 0 && <span className="daily-home-flag">Belum selesai</span>}
          </span>
          {open ? (
            <span className="daily-home-timer small">
              <AlarmClock size={14} aria-hidden />
              <span>
                Sisa {left} kalimat{time ? (
                  <>
                    {" "}
                    · hari berganti dalam <b>{time.text}</b>
                  </>
                ) : null}
              </span>
            </span>
          ) : (
            <span className="tiny muted">Semua tugas hari ini tuntas. Sampai besok!</span>
          )}
        </span>
      </div>
      <ul className="daily-home-list">
        {rows.map((r) => {
          const finished = r.done >= DAILY_TASKS;
          return (
            <li key={r.slug} className="daily-home-row" data-done={finished || undefined}>
              <Link href={`/bahasa/${r.slug}/harian/`} className="daily-home-link">
                <Flag slug={r.slug} size={32} />
                <span className="daily-home-body">
                  <span className="daily-home-top">
                    <strong>{r.name}</strong>
                    <span className="tiny muted">
                      Hari ke-{r.day} · {r.theme}
                    </span>
                  </span>
                  <span className="daily-dots" aria-label={`${r.done} dari ${DAILY_TASKS} tugas selesai`}>
                    {Array.from({ length: DAILY_TASKS }, (_, i) => (
                      <i key={i} data-state={i < r.done ? "ok" : undefined} />
                    ))}
                  </span>
                </span>
                <span className="daily-home-cta">
                  {finished ? (
                    <>
                      <Check size={16} aria-hidden /> {r.right}/{DAILY_TASKS} benar
                    </>
                  ) : (
                    <>
                      {r.done ? "Lanjutkan" : "Mulai"} <ChevronRight size={16} aria-hidden />
                    </>
                  )}
                </span>
              </Link>
              {r.mistakes > 0 && (
                <Link href={`/bahasa/${r.slug}/harian/#review`} className="daily-home-review tiny">
                  <RotateCcw size={13} aria-hidden /> Review {r.mistakes} kesalahan
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
