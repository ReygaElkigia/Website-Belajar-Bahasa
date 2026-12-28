"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Target, Zap } from "lucide-react";
import Link from "@/components/Link";
import { calm } from "@/components/lesson/lessonFx";
import { useCurrentLang } from "@/lib/currentLang";
import { useNow } from "@/lib/leaderboard";
import { useProgress } from "@/lib/progress";
import { raceOf, takeNewWins, weekLabel, type Race, type Rival } from "@/lib/race";
import { sfx } from "@/lib/sfx";
import { ExampleBoard } from "./ExampleBoard";
import { RaceTrack, type Opponent } from "./RaceTrack";
import { WeekPodium } from "./WeekPodium";

const fmt = (n: number) => n.toLocaleString("id-ID");
const rivalName = (r: Rival, race: Race) => (r.week.key === race.last.key ? "Minggu lalu" : "Rekormu");

/** Balapan minggu ini dari progres di perangkat; null sampai halamannya tampil di peramban. */
export function useRace() {
  const p = useProgress();
  const now = useNow();
  return useMemo(() => (now ? raceOf(p.xpDays, now) : null), [p.xpDays, now]);
}

/** Satu kalimat keadaan balapan, dipakai di halaman ini dan di panel kanan. */
export function headline(race: Race): string {
  if (race.next) return `${fmt(race.next.need)} XP lagi untuk ${race.next.rival.week.key === race.last.key ? "menyalip minggu lalu" : "memecahkan rekor"}`;
  if (race.best) return "Rekor baru minggu ini!";
  return race.now.total ? "Minggu pertamamu sedang berjalan" : "Balapan pertamamu siap dimulai";
}

/** Halaman balapan mingguan: lawannya dirimu sendiri di minggu-minggu sebelumnya. */
export function RacePage() {
  const race = useRace();
  const lang = useCurrentLang();
  const [rivalKey, setRivalKey] = useState<string>();
  const [fresh, setFresh] = useState<Rival[]>([]);
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!race) return;
    const wins = takeNewWins(race);
    if (!wins.length) return;
    setFresh(wins);
    sfx.levelUp();
    window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: wins.some((w) => w.id === "rekor") ? 1.6 : 1.1 } }));
  }, [race]);

  if (!race) return <div className="dl-panel bl-loading" aria-busy="true" />;

  const picked = race.ranked.find((w) => w.key === rivalKey && w.key !== race.now.key);
  const place = race.ranked.indexOf(race.now) + 1;
  // Lawan pertama dipakai untuk selisih dan batang harian: pilihan dari podium, lalu lawan terdekat.
  const base: Opponent[] = race.rivals.map((r) => ({ id: r.week.key, name: rivalName(r, race), week: r.week, crown: r.id === "rekor" }));
  const near = race.next?.rival.week.key;
  const front = picked?.key ?? near;
  const opponents = [
    ...(picked && !base.some((o) => o.id === picked.key) ? [{ id: picked.key, name: `Minggu ${weekLabel(picked.key)}`, week: picked }] : []),
    ...base,
  ].sort((a, b) => Number(b.id === front) - Number(a.id === front));

  return (
    <div className="bl-hub">
      <section className="dl-panel bl-head" data-win={(race.best && !race.next) || undefined} aria-labelledby="bl-title">
        <p className="bl-kicker">
          {weekLabel(race.now.key)}, {race.left === 1 ? "hari terakhir" : `${race.left} hari lagi`}
        </p>
        <h2 id="bl-title">{headline(race)}</h2>
        <p>
          {race.next
            ? race.left === 1
              ? "Hari ini kesempatan terakhir minggu ini."
              : `Cukup ${fmt(race.next.perDay)} XP per hari sampai hari Minggu.`
            : race.best
              ? `Rekor lama ${fmt(race.best.total)} XP. Sekarang ${fmt(race.now.total)} XP, dan masih bisa bertambah.`
              : "Kumpulkan XP minggu ini. Mulai minggu depan, lawanmu adalah dirimu sendiri."}
        </p>
        {race.rivals.length > 0 && (
          <ul className="bl-goals">
            {race.rivals.map((r) => (
              <li key={r.id} data-done={r.beaten || undefined} data-new={fresh.some((f) => f.id === r.id) || undefined}>
                <i>{r.beaten ? <Check size={18} strokeWidth={3.5} aria-label="Tercapai" /> : <Target size={18} aria-hidden />}</i>
                <span>
                  {r.id === "lalu" ? "Salip minggu lalu" : "Pecahkan rekor"}
                  <small>
                    {fmt(Math.min(race.now.total, r.week.total + 1))} / {fmt(r.week.total + 1)} XP
                  </small>
                </span>
              </li>
            ))}
          </ul>
        )}
        <Link className="btn btn-primary btn-lg" href={lang ? `/bahasa/${lang}/jalur/` : "/#bahasa"}>
          <Zap size={20} aria-hidden /> Tambah XP
        </Link>
      </section>

      <section className="dl-panel" ref={track} aria-labelledby="bl-track">
        <h2 id="bl-track">Lintasan minggu ini</h2>
        <RaceTrack race={race} opponents={opponents} />
      </section>

      <section className="dl-panel" aria-labelledby="bl-best">
        <h2 id="bl-best">Minggu terbaikmu</h2>
        <WeekPodium
          race={race}
          chosen={picked?.key}
          onChoose={(w) => {
            sfx.flip();
            setRivalKey(w.key === rivalKey ? undefined : w.key);
            track.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
          }}
        />
        {race.best && (
          <p className="bl-note">
            {place > 3 && `Minggu ini sementara di urutan ke-${place}. `}Ketuk satu minggu untuk melawannya di lintasan.
          </p>
        )}
      </section>

      <details className="dl-panel bl-example">
        <summary>
          <span>
            <strong>Contoh papan antar-pemain</strong>
            <small>Nama-nama di sini contoh, bukan pengguna sungguhan.</small>
          </span>
          <ChevronDown size={22} aria-hidden />
        </summary>
        <ExampleBoard />
      </details>
    </div>
  );
}
