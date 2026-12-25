"use client";

import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Award, CalendarCheck, Flame, Shield, Target } from "lucide-react";
import { today, type ProgressState } from "@/lib/progress";
import { useDaily } from "@/lib/daily";
import { useSeen } from "@/lib/useSeen";

const NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
/** Baris kalender: minggu ini dan empat minggu sebelumnya, jadi semua 28 hari di grafik ikut termuat. */
const WEEKS = 5;

const keyOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dateOf = (key: string) => new Date(`${key}T12:00:00`);
const num = (n: number) => n.toLocaleString("id-ID");
/** Hari dalam seminggu dengan Senin = 0. */
const weekday = (d: Date) => (d.getDay() + 6) % 7;

function shift(key: string, by: number) {
  const d = dateOf(key);
  d.setDate(d.getDate() + by);
  return keyOf(d);
}

const lastDays = (n: number, end: string) => Array.from({ length: n }, (_, i) => shift(end, i - n + 1));

/**
 * XP per hari sebagai grafik batang dan (di halaman Progres) kalender.
 * Ketuk, geser, atau pakai tombol panah untuk memilih hari; rinciannya tampil di atas grafik.
 */
export function DaysPanel({
  p,
  langs,
  ranges = [7, 14, 28],
  calendar = true,
}: {
  p: ProgressState;
  langs: { slug: string; name: string }[];
  ranges?: number[];
  calendar?: boolean;
}) {
  const daily = useDaily();
  const now = today();
  const [range, setRange] = useState(ranges[0]);
  const [sel, setSel] = useState(now);
  const [hover, setHover] = useState<string | null>(null);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const plot = useRef<HTMLDivElement>(null);
  const drag = useRef(false);

  const on = useMemo(() => new Set(p.days), [p.days]);
  const frozen = useMemo(() => new Set(p.frozen), [p.frozen]);
  const xp = (k: string) => p.xpDays[k] ?? 0;

  const days = lastDays(range, now);
  const max = Math.max(p.goal, ...days.map(xp), 1);
  const total = days.reduce((n, k) => n + xp(k), 0);
  const met = days.filter((k) => xp(k) >= p.goal).length;
  // Dibandingkan hanya bila rentang sebelumnya sudah dilalui penuh; pengguna baru selalu tampak "naik".
  const old = lastDays(range, shift(now, -range));
  const before = p.days.some((k) => k <= old[0]) ? old.reduce((n, k) => n + xp(k), 0) : 0;
  const diff = total - before;

  const show = hover ?? sel;
  // Hari terpilih bisa berada di luar rentang grafik (dipilih dari kalender, lalu rentangnya dipersempit).
  const stop = days.includes(sel) ? sel : now;

  const pick = (k: string) => {
    setSel(k);
    setHover(null);
    if (!lastDays(range, now).includes(k)) {
      const wider = ranges.find((r) => lastDays(r, now).includes(k));
      if (wider) setRange(wider);
    }
  };

  const at = (e: PointerEvent) => {
    const r = plot.current!.getBoundingClientRect();
    return days[Math.max(0, Math.min(range - 1, Math.floor(((e.clientX - r.left) / r.width) * range)))];
  };

  const onKey = (first: string) => (e: KeyboardEvent<HTMLElement>) => {
    const box = e.currentTarget;
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    let to = by ? shift((e.target as HTMLElement).dataset.day ?? sel, by) : e.key === "Home" ? first : e.key === "End" ? now : null;
    if (!to) return;
    e.preventDefault();
    if (to > now) to = now;
    if (to < first) to = first;
    pick(to);
    box.querySelector<HTMLElement>(`[data-day="${to}"]`)?.focus();
  };

  const say = (k: string) => {
    const label = dateOf(k).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
    const state = xp(k) ? `${xp(k)} XP` : frozen.has(k) ? "diselamatkan perisai" : on.has(k) ? "belajar" : "tidak ada catatan";
    return `${label}, ${state}`;
  };

  const start = shift(now, -weekday(dateOf(now)) - (WEEKS - 1) * 7);
  const cells = Array.from({ length: WEEKS * 7 }, (_, i) => shift(start, i));

  return (
    <div ref={ref} className="days" data-cal={calendar || undefined} data-seen={seen || undefined}>
      <DayInfo key={show} day={show} p={p} on={on.has(show)} frozen={frozen.has(show)} daily={langs.filter((l) => daily[l.slug]?.doneDates.includes(show)).map((l) => l.name)} langs={langs} />

      <div className="days-chart">
        {ranges.length > 1 && (
          <div className="seg days-range" role="group" aria-label="Rentang grafik">
            {ranges.map((r) => (
              <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}>
                {r} hari
              </button>
            ))}
          </div>
        )}
        <div
          ref={plot}
          className="days-plot"
          data-range={range}
          role="group"
          aria-label={`XP ${range} hari terakhir, target ${p.goal} XP per hari`}
          style={{ gridTemplateColumns: `repeat(${range}, minmax(0, 1fr))` }}
          onKeyDown={onKey(days[0])}
          onPointerDown={(e) => {
            if (e.button) return;
            drag.current = true;
            pick(at(e));
          }}
          onPointerMove={(e) => {
            const k = at(e);
            if (drag.current) {
              if (k !== sel) setSel(k);
            } else if (e.pointerType === "mouse" && k !== hover) setHover(k);
          }}
          onPointerUp={() => (drag.current = false)}
          onPointerCancel={() => (drag.current = false)}
          onPointerLeave={() => {
            drag.current = false;
            setHover(null);
          }}
        >
          <span className="days-goal" style={{ bottom: `${(p.goal / max) * 100}%` }} aria-hidden>
            <span>
              target
              <br />
              {p.goal}
            </span>
          </span>
          {days.map((k, i) => (
            <button
              key={k}
              type="button"
              className="days-col"
              data-day={k}
              data-show={k === show || undefined}
              data-today={k === now || undefined}
              aria-pressed={k === sel}
              aria-label={say(k)}
              tabIndex={k === stop ? 0 : -1}
              // Ketukan sudah ditangani wadahnya; ini untuk papan ketik dan pembaca layar.
              onClick={() => pick(k)}
            >
              <span className="days-bar" data-met={xp(k) >= p.goal || undefined} data-zero={!xp(k) || undefined} style={{ height: seen ? `${(xp(k) / max) * 100}%` : 0, transitionDelay: `${Math.round((i / range) * 260)}ms` }}>
                {xp(k) > 0 && (range === 7 || k === show) && <span className="days-val">{num(xp(k))}</span>}
              </span>
              {(range < 28 || (range - 1 - i) % 7 === 0) && <span className="days-label">{range === 7 ? NAMES[weekday(dateOf(k))] : dateOf(k).getDate()}</span>}
            </button>
          ))}
        </div>
        <p className="small days-sum">
          <strong>{num(total)} XP</strong> dalam {range} hari, rata-rata {num(Math.round(total / range))} per hari. Target tercapai {met} kali.
          {before > 0 && diff !== 0 && ` ${diff > 0 ? "Naik" : "Turun"} ${num(Math.abs(diff))} XP dari ${range} hari sebelumnya.`}
        </p>
      </div>

      {calendar && (
        <div className="days-cal">
          <div className="days-head" aria-hidden>
            {NAMES.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
          <div className="days-grid" role="group" aria-label="Kalender lima minggu terakhir" onKeyDown={onKey(start)} onPointerLeave={() => setHover(null)}>
            {cells.map((k, i) => {
              const state = xp(k) >= p.goal ? "met" : on.has(k) || xp(k) ? "some" : frozen.has(k) ? "frozen" : undefined;
              return (
                <button
                  key={k}
                  type="button"
                  className="days-cell"
                  data-day={k}
                  data-state={state}
                  data-show={k === show || undefined}
                  data-today={k === now || undefined}
                  disabled={k > now}
                  aria-pressed={k === sel}
                  aria-label={say(k)}
                  tabIndex={k === sel ? 0 : -1}
                  style={{ animationDelay: `${i * 14}ms` }}
                  onClick={() => pick(k)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHover(k)}
                >
                  {state === "frozen" ? <Shield size={16} aria-hidden /> : dateOf(k).getDate()}
                </button>
              );
            })}
          </div>
          <ul className="days-legend tiny">
            <li>
              <i data-state="met" /> Target tercapai
            </li>
            <li>
              <i data-state="some" /> Belajar
            </li>
            {cells.some((k) => frozen.has(k)) && (
              <li>
                <i data-state="frozen" /> Diselamatkan perisai
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Rincian satu hari. Dibuat ulang tiap ganti hari supaya angkanya ikut bergeser masuk. */
function DayInfo({ day, p, on, frozen, daily, langs }: { day: string; p: ProgressState; on: boolean; frozen: boolean; daily: string[]; langs: { slug: string; name: string }[] }) {
  const xp = p.xpDays[day] ?? 0;
  const isToday = day === today();
  const certs = Object.entries(p.certs).flatMap(([slug, lv]) =>
    Object.entries(lv)
      .filter(([, d]) => d === day)
      .map(([level]) => `${langs.find((l) => l.slug === slug)?.name ?? slug} ${level}`),
  );
  const d = dateOf(day);
  return (
    <div className="days-info">
      <p className="days-date">
        {isToday ? "Hari ini" : d.toLocaleDateString("id-ID", { weekday: "long" })}
        <span className="muted">{d.toLocaleDateString("id-ID", { day: "numeric", month: "long" })}</span>
      </p>
      <p className="days-xp">
        {num(xp)} <small>XP</small>
      </p>
      <ul className="days-notes small">
        {xp > 0 && (
          <li data-tone={xp >= p.goal ? "ok" : undefined}>
            <Target size={16} aria-hidden /> {xp >= p.goal ? `Melewati target ${p.goal} XP` : `${Math.round((xp / p.goal) * 100)}% dari target ${p.goal} XP`}
          </li>
        )}
        {daily.length > 0 && (
          <li>
            <CalendarCheck size={16} aria-hidden /> Tugas harian tuntas: {daily.join(", ")}
          </li>
        )}
        {certs.map((c) => (
          <li key={c}>
            <Award size={16} aria-hidden /> Sertifikat {c}
          </li>
        ))}
        {!xp && (
          <li>
            {frozen && !on ? <Shield size={16} aria-hidden /> : <Flame size={16} aria-hidden />}
            {on ? "Belajar tanpa XP baru" : frozen ? "Runtunan diselamatkan perisai" : isToday ? "Belum belajar hari ini" : "Tidak ada catatan belajar"}
          </li>
        )}
      </ul>
    </div>
  );
}
