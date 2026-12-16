"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { ChevronRight, Flame, Layers, Shield, Trophy, Zap } from "lucide-react";
import { Flag } from "@/components/Flag";
import { useAccount } from "@/lib/account";
import { useProfile } from "@/lib/profile";
import { MAX_SHIELDS, PASS, learnedCount, streak, today, useProgress, type ProgressState } from "@/lib/progress";
import { levelInfo } from "@/data/gamify";
import { unitsFor } from "@/data/curriculum";
import { lessonDefs } from "@/lib/lessons";
import { SkillPanel } from "@/components/SkillPanel";

export interface DashLang {
  slug: string;
  name: string;
  /** Ada latihan menulis karangan (untuk saran latihan menulis). */
  menulis?: boolean;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** XP per hari untuk n hari terakhir, yang terlama lebih dulu. */
function lastDays(p: ProgressState, n: number, offset = 0) {
  return Array.from({ length: n }, (_, k) => {
    const d = new Date();
    d.setDate(d.getDate() - offset - (n - 1 - k));
    return { key: dayKey(d), xp: p.xpDays[dayKey(d)] ?? 0, day: d.toLocaleDateString("id-ID", { weekday: "short" }), label: d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" }) };
  });
}

/** Kartu hafalan yang sudah jatuh tempo untuk diulang. */
function dueCount(p: ProgressState, lang: string, now: number) {
  return Object.values(p.cards[lang] ?? {}).filter((c) => c.due <= now).length;
}

/** Ringkasan satu bahasa: pelajaran jalur, level CEFR, unit lulus, kata melekat. */
function langSummary(p: ProgressState, l: DashLang, now: number) {
  const units = unitsFor(l.slug);
  const results = p.path[l.slug] ?? {};
  const flat = units.flatMap((u, ui) => lessonDefs(u.id).map((d) => ({ u, ui, d })));
  const lessonsDone = flat.filter((f) => results[f.d.key]).length;
  const furthest = flat.reduce((m, f, k) => (results[f.d.key] ? k : m), -1);
  const next = flat.find((f, k) => k > furthest && !results[f.d.key]) ?? flat.find((f) => !results[f.d.key]);
  const levels = [...new Set(units.map((u) => u.level))];
  const passed = (id: string) => (p.done[l.slug]?.[id] ?? 0) >= PASS;
  const ladder = levels.map((lv) => {
    const inLv = units.filter((u) => u.level === lv);
    const done = inLv.filter((u) => passed(u.id)).length;
    return { lv, done, total: inLv.length, cert: !!p.certs[l.slug]?.[lv] || done === inLv.length };
  });
  return {
    ...l,
    lessonsDone,
    lessonsTotal: flat.length,
    pct: flat.length ? Math.round((lessonsDone / flat.length) * 100) : 0,
    unitsPassed: units.filter((u) => passed(u.id)).length,
    unitsTotal: units.length,
    words: learnedCount(p, l.slug),
    due: dueCount(p, l.slug, now),
    level: next?.u.level ?? levels[levels.length - 1],
    next,
    ladder,
  };
}

/** Dashboard progres di beranda: angka hari ini, grafik seminggu, dan kemajuan tiap bahasa. */
export function HomeDashboard({ languages }: { languages: DashLang[] }) {
  const p = useProgress();
  const acct = useAccount();
  const profile = useProfile();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || !acct.account) return null;

  const now = Date.now();
  const touched = (slug: string) => !!(Object.keys(p.path[slug] ?? {}).length || Object.keys(p.done[slug] ?? {}).length || Object.keys(p.cards[slug] ?? {}).length);
  const main = profile && !profile.skipped ? profile.lang : undefined;
  const langs = languages
    .filter((l) => l.slug === main || touched(l.slug))
    .map((l) => langSummary(p, l, now))
    .sort((a, b) => Number(b.slug === main) - Number(a.slug === main) || b.lessonsDone - a.lessonsDone);

  const run = streak(p.days, p.frozen);
  const todayXp = p.xpDays[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayXp / p.goal) * 100));
  const lv = levelInfo(p.xp);
  const due = langs.reduce((n, l) => n + l.due, 0);
  const dueLang = [...langs].sort((a, b) => b.due - a.due)[0];

  const week = lastDays(p, 7);
  const weekXp = week.reduce((n, d) => n + d.xp, 0);
  const prevXp = lastDays(p, 7, 7).reduce((n, d) => n + d.xp, 0);
  const change = prevXp ? Math.round(((weekXp - prevXp) / prevXp) * 100) : null;
  const top = Math.max(p.goal, ...week.map((d) => d.xp));
  const fresh = !p.xp && !langs.some((l) => l.lessonsDone);

  return (
    <section className="dash" aria-labelledby="dash-title">
      <div className="wrap">
        <div className="dash-head">
          <h2 id="dash-title">Dashboard belajarmu</h2>
          <Link href="/progres/" className="dash-more small">
            Progres lengkap <ChevronRight size={16} aria-hidden />
          </Link>
        </div>

        <ul className="dash-tiles">
          <li className="dash-tile" data-tone="streak">
            <span className="dash-tile-icon" aria-hidden>
              <Flame size={20} />
            </span>
            <span className="dash-tile-label">Runtunan</span>
            <strong className="dash-tile-value">
              {run} <small>hari</small>
            </strong>
            <span className="dash-tile-sub">
              {todayXp > 0 ? (
                <>
                  <Shield size={13} aria-hidden /> Perisai {p.shields}/{MAX_SHIELDS}
                </>
              ) : run > 0 ? (
                "Belajar hari ini agar tidak putus"
              ) : (
                "Mulai hari ini"
              )}
            </span>
          </li>
          <li className="dash-tile" data-tone="goal">
            <span className="dash-tile-icon" aria-hidden>
              <Zap size={20} />
            </span>
            <span className="dash-tile-label">Target hari ini</span>
            <strong className="dash-tile-value">
              {todayXp}
              <small>/{p.goal} XP</small>
            </strong>
            <span className="dash-bar" role="progressbar" aria-label="Target hari ini" aria-valuenow={goalPct} aria-valuemin={0} aria-valuemax={100}>
              <i style={{ width: `${goalPct}%` }} />
            </span>
          </li>
          <li className="dash-tile" data-tone="level">
            <span className="dash-tile-icon" aria-hidden>
              <Trophy size={20} />
            </span>
            <span className="dash-tile-label">Level {lv.level}</span>
            <strong className="dash-tile-value dash-tile-title">{lv.title}</strong>
            <span className="dash-bar" role="progressbar" aria-label={`Menuju level ${lv.level + 1}`} aria-valuenow={lv.pct} aria-valuemin={0} aria-valuemax={100}>
              <i style={{ width: `${lv.pct}%` }} />
            </span>
            <span className="dash-tile-sub">{lv.next - p.xp} XP lagi ke level {lv.level + 1}</span>
          </li>
          <li className="dash-tile" data-tone="review">
            <span className="dash-tile-icon" aria-hidden>
              <Layers size={20} />
            </span>
            <span className="dash-tile-label">Perlu diulang</span>
            <strong className="dash-tile-value">
              {due} <small>kartu</small>
            </strong>
            {due > 0 && dueLang ? (
              <Link className="dash-tile-link" href={`/latihan/?bahasa=${dueLang.slug}`}>
                Ulang sekarang <ChevronRight size={14} aria-hidden />
              </Link>
            ) : (
              <span className="dash-tile-sub">Semua kartu masih segar</span>
            )}
          </li>
        </ul>

        <div className="dash-grid">
          <figure className="dash-panel dash-week">
            <figcaption className="dash-panel-head">
              <span>
                <strong>XP 7 hari terakhir</strong>
                <span className="small muted">
                  {weekXp} XP
                  {change !== null && (
                    <span className="dash-change" data-up={change >= 0}>
                      {change >= 0 ? "+" : ""}
                      {change}% dari minggu lalu
                    </span>
                  )}
                </span>
              </span>
            </figcaption>
            <div className="dash-chart-wrap" style={{ "--goal-ratio": p.goal / top } as React.CSSProperties}>
              <span className="dash-goal-line" aria-hidden>
                <span>Target {p.goal}</span>
              </span>
              <ol className="dash-chart">
              {week.map((d, k) => (
                <li key={d.key} data-today={k === week.length - 1} data-hit={d.xp >= p.goal} aria-label={`${d.label}: ${d.xp} XP`}>
                  <span className="dash-col">
                    <span className="dash-val">{d.xp || ""}</span>
                    <i style={{ height: `${Math.max(d.xp ? 4 : 0, (d.xp / top) * 100)}%` }} />
                  </span>
                  <span className="dash-day">{k === week.length - 1 ? "Hari ini" : d.day}</span>
                </li>
              ))}
              </ol>
            </div>
          </figure>

          <div className="dash-panel dash-langs">
            <div className="dash-panel-head">
              <strong>Kemajuan per bahasa</strong>
              <span className="small muted">{langs.length ? `${langs.length} bahasa` : ""}</span>
            </div>
            {fresh && langs.length <= 1 && (
              <p className="small muted dash-empty">Selesaikan satu pelajaran di Jalur, lalu kemajuanmu muncul di sini.</p>
            )}
            {langs.length ? (
              <ul className="dash-lang-list">
                {langs.map((l) => (
                  <li key={l.slug} className="dash-lang">
                    <Link href={`/bahasa/${l.slug}/jalur/`} className="dash-lang-link" aria-label={`Buka jalur bahasa ${l.name}, ${l.pct}% pelajaran selesai`}>
                      <Flag slug={l.slug} size={34} />
                      <span className="dash-lang-body">
                        <span className="dash-lang-top">
                          <strong>{l.name}</strong>
                          <span className="dash-lang-pct">{l.pct}%</span>
                        </span>
                        <span className="dash-bar" aria-hidden>
                          <i style={{ width: `${l.pct}%` }} />
                        </span>
                        <span className="dash-ladder" aria-hidden>
                          {l.ladder.map((s) => (
                            <span key={s.lv} data-state={s.cert ? "done" : s.lv === l.level ? "now" : "todo"} title={`${s.lv}: ${s.done}/${s.total} unit`}>
                              {s.lv}
                            </span>
                          ))}
                        </span>
                        <span className="tiny muted">
                          {l.lessonsDone}/{l.lessonsTotal} pelajaran · {l.unitsPassed}/{l.unitsTotal} unit lulus · {l.words} kata melekat
                        </span>
                      </span>
                      <ChevronRight className="dash-lang-go" size={18} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="small muted dash-empty">
                Belum ada bahasa yang dipelajari. <Link href="/#bahasa">Pilih bahasa</Link> untuk mulai.
              </p>
            )}
          </div>
        </div>

        <SkillPanel p={p} langs={langs} main={main} />
      </div>
    </section>
  );
}
