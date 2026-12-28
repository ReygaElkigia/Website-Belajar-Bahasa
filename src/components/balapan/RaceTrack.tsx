"use client";

import { useEffect, useRef, useState } from "react";
import { Crown, Flag, Ghost, Play } from "lucide-react";
import { TuuSprite } from "@/components/companion/TuuSprite";
import { calm } from "@/components/lesson/lessonFx";
import { DAY_NAMES, upTo, type Race, type Week } from "@/lib/race";
import { sfx } from "@/lib/sfx";

const fmt = (n: number) => n.toLocaleString("id-ID");
const STEP = 620;
/** Nama lawan di tengah kalimat; nama bulan tetap berhuruf besar. */
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export interface Opponent {
  id: string;
  name: string;
  week: Week;
  crown?: boolean;
}

/** Lintasan balap: XP terkumpul sampai hari yang dipilih, dan posisi lawan di hari yang sama. */
export function RaceTrack({ race, opponents }: { race: Race; opponents: Opponent[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  /** Hari yang sedang diputar ulang; -1 di garis mulai. */
  const [replay, setReplay] = useState<number | null>(null);
  const timer = useRef(0);
  const day = replay ?? Math.min(picked ?? race.day, race.day);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const play = () => {
    window.clearTimeout(timer.current);
    setPicked(null);
    if (calm()) return;
    sfx.primary();
    const go = (d: number) => {
      setReplay(d);
      timer.current = window.setTimeout(() => {
        if (d >= race.day) return setReplay(null);
        sfx.tap();
        go(d + 1);
      }, STEP);
    };
    go(-1);
  };
  const choose = (d: number) => {
    window.clearTimeout(timer.current);
    setReplay(null);
    setPicked(d);
    sfx.tap();
  };

  const mine = upTo(race.now, day);
  const max = Math.max(1, race.now.total, ...opponents.map((o) => o.week.total));
  const place = (xp: number) => ({ "--at": xp / max }) as React.CSSProperties;
  const rival = opponents[0];
  const gap = rival ? mine - upTo(rival.week, day) : 0;
  const tall = Math.max(1, ...race.now.days, ...(rival?.week.days ?? []));
  const when = day < 0 ? "Garis mulai" : day === race.day ? "Hari ini" : DAY_NAMES[day];

  return (
    <div className="bl-race">
      <div className="bl-lanes">
        <div className="bl-lane" data-me>
          <p>
            <strong>Kamu, minggu ini</strong>
            <span>{fmt(mine)} XP</span>
          </p>
          <div className="bl-road" style={place(mine)}>
            <i className="bl-fill" />
            <span className="bl-runner">
              <TuuSprite mood={gap > 0 ? "cheer" : "happy"} size={46} />
            </span>
          </div>
        </div>
        {opponents.map((o) => {
          const xp = upTo(o.week, day);
          return (
            <div key={o.id} className="bl-lane">
              <p>
                <strong>{o.name}</strong>
                <span>{fmt(xp)} XP</span>
              </p>
              <div className="bl-road" style={place(xp)}>
                <i className="bl-fill" />
                <span className="bl-finish" style={place(o.week.total)} title={`Total ${fmt(o.week.total)} XP`} aria-label={`Garis akhir ${fmt(o.week.total)} XP`} role="img">
                  <Flag size={18} fill="currentColor" aria-hidden />
                </span>
                <span className="bl-runner">{o.crown ? <Crown size={24} aria-hidden /> : <Ghost size={24} aria-hidden />}</span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="bl-gap" role={replay === null ? "status" : undefined}>
        <strong>{when}.</strong>{" "}
        {!rival
          ? `${fmt(mine)} XP terkumpul.`
          : day < 0
            ? "Semua mulai dari nol."
            : gap === 0
              ? `Seri dengan ${lower(rival.name)} di hari yang sama.`
              : `${gap > 0 ? "Unggul" : "Tertinggal"} ${fmt(Math.abs(gap))} XP dari ${lower(rival.name)} di hari yang sama.`}
      </p>

      <div className="bl-days" role="group" aria-label="Pilih hari">
        {DAY_NAMES.map((n, d) => {
          const x = race.now.days[d];
          const y = rival?.week.days[d] ?? 0;
          const later = d > race.day;
          return (
            <button
              key={n}
              type="button"
              disabled={later}
              aria-pressed={d === day}
              aria-label={`${n}: ${later ? "belum tiba" : `${x} XP`}${rival ? `, ${lower(rival.name)} ${y} XP` : ""}`}
              onClick={() => choose(d)}
            >
              <span className="bl-bars" aria-hidden>
                <i data-me style={{ height: `${(x / tall) * 100}%` }} />
                {rival && <i style={{ height: `${(y / tall) * 100}%` }} />}
              </span>
              <span>{n.slice(0, 3)}</span>
            </button>
          );
        })}
      </div>
      <div className="bl-under">
        <p className="bl-key">
          <span>
            <i data-me /> Minggu ini
          </span>
          {rival && (
            <span>
              <i /> {rival.name}
            </span>
          )}
        </p>
        {race.day > 0 && (
          <button type="button" className="btn btn-sm" onClick={play} disabled={replay !== null}>
            <Play size={16} aria-hidden /> Putar ulang
          </button>
        )}
      </div>
    </div>
  );
}
