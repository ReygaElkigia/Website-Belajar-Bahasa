"use client";

import { Flag } from "lucide-react";
import Link from "@/components/Link";
import { headline, useRace } from "./RacePage";

/** Balapan mingguan versi kecil untuk panel kanan. */
export function RaceMini() {
  const race = useRace();
  if (!race) return null;
  const goal = race.next ? race.next.rival.week.total + 1 : Math.max(race.now.total, 1);
  return (
    <Link href="/peringkat/" className="bl-mini">
      <strong>{headline(race)}</strong>
      <span className="bl-mini-bar" aria-hidden>
        <i style={{ width: `${Math.min(100, (race.now.total / goal) * 100)}%` }} />
        <Flag size={14} fill="currentColor" />
      </span>
      <span className="tiny muted">
        {race.now.total.toLocaleString("id-ID")} XP minggu ini, {race.left === 1 ? "hari terakhir" : `${race.left} hari lagi`}
      </span>
    </Link>
  );
}
