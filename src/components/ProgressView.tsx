"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { unitsFor } from "@/data/curriculum";
import { Award, BookOpenCheck, Brain, Flame, Languages, Shield } from "lucide-react";
import { MAX_SHIELDS, PASS, SHIELD_EVERY, learnedCount, resetProgress, setGoal, streak, today, useProgress } from "@/lib/progress";
import { GOALS, levelInfo } from "@/data/gamify";
import { Mascot } from "./mascot/Mascot";
import { BadgeWall } from "./progress/BadgeWall";
import { DaysPanel } from "./progress/DaysPanel";
import { Fill } from "./progress/Fill";
import { LangCards } from "./progress/LangCards";
import { AppPanel } from "./pwa/AppPanel";
import { BackupPanel } from "./BackupPanel";
import { CountUp } from "./fx/CountUp";
import { TuuSettingsPanel } from "./companion/TuuSettingsPanel";
import { Flag } from "@/components/Flag";
import { workExamId, writingExamId } from "@/data/progressMeta";
import { useCurrentLang } from "@/lib/currentLang";
import { RaceMini } from "@/components/balapan/RaceMini";

export interface LangLite {
  slug: string;
  name: string;
}

/** Data bahasa dikirim ringkas dari server agar halaman ini tidak memuat seluruh kosakata. */
export function ProgressView({ languages, conceptCount }: { languages: LangLite[]; conceptCount: number }) {
  const p = useProgress();
  const [confirm, setConfirm] = useState(false);
  const current = useCurrentLang();
  // Isi halaman bergantung pada tanggal dan penyimpanan perangkat, jadi hanya dirender di peramban.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Tautan seperti /progres/#lencana dibuka sebelum bagiannya ada, jadi digulir setelah isinya tampil.
  useEffect(() => {
    if (mounted && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [mounted]);
  if (!mounted) return <div style={{ minHeight: 480 }} aria-busy="true" />;

  const active = languages.filter((l) => p.path[l.slug] || p.grammar[l.slug] || p.done[l.slug] || p.cards[l.slug] || p.reads[l.slug] || p.exams[workExamId(l.slug)] || p.exams[writingExamId(l.slug)]);
  const unitsDone = languages.reduce(
    (n, l) => n + Object.values(p.done[l.slug] ?? {}).filter((s) => s >= PASS).length,
    0,
  );
  const words = languages.reduce((n, l) => n + learnedCount(p, l.slug), 0);
  const run = streak(p.days, p.frozen);

  const toShield = SHIELD_EVERY - (run % SHIELD_EVERY);
  const certs = Object.entries(p.certs).flatMap(([slug, lv]) =>
    Object.entries(lv).map(([level, date]) => ({ slug, level, date, name: languages.find((l) => l.slug === slug)?.name ?? slug })),
  );
  certs.sort((a, b) => b.date.localeCompare(a.date) || a.level.localeCompare(b.level));
  // Level berikutnya per bahasa yang sedang dipelajari: unit lulus / unit di level itu.
  const nextCerts = languages
    .filter((l) => p.done[l.slug])
    .map((l) => {
      const units = unitsFor(l.slug);
      const level = [...new Set(units.map((u) => u.level))].find((lv) => !p.certs[l.slug]?.[lv]);
      if (!level) return null;
      const inLevel = units.filter((u) => u.level === level);
      const done = inLevel.filter((u) => (p.done[l.slug]?.[u.id] ?? 0) >= PASS).length;
      return { slug: l.slug, name: l.name, level, done, total: inLevel.length };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null && x.done > 0);
  const lv = levelInfo(p.xp);
  const todayXp = p.xpDays[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayXp / p.goal) * 100));

  return (
    // minmax(0, 1fr): tabel per bahasa yang lebar cukup digeser di dalam kotaknya, bukan melebarkan halaman.
    <div className="stack" style={{ display: "grid", gap: 56, gridTemplateColumns: "minmax(0, 1fr)" }}>
      <div className="level-box">
        <section className="level-card">
        <Mascot mood={goalPct >= 100 ? "cheer" : todayXp > 0 ? "happy" : "idle"} size={132} live />
        <div className="level-main">
          <p className="small muted">Level {lv.level}</p>
          <h2>{lv.title}</h2>
          <div className="mt-3 level-bar">
            <Fill value={lv.into} max={lv.span} />
          </div>
          <p className="small muted mt-2">
            <CountUp value={p.xp} /> XP total. {lv.next - p.xp} XP lagi menuju level {lv.level + 1}.
          </p>
          <p className="mascot-line mt-4">
            {todayXp === 0
              ? "Ayo mulai hari ini! Satu unit atau satu sesi kartu hafalan sudah cukup untuk menjaga runtunan."
              : goalPct >= 100
                ? `Target hari ini tercapai (${todayXp} XP). Hebat, sampai jumpa besok!`
                : `Hari ini ${todayXp} dari ${p.goal} XP. Tinggal ${p.goal - todayXp} XP lagi!`}
          </p>
        </div>
        <div className="goal-box">
          <p className="small" style={{ fontWeight: 600 }}>
            Target harian
          </p>
          <div className="goal-ring" data-met={goalPct >= 100 || undefined} style={{ "--pct": goalPct } as React.CSSProperties}>
            <span>
              {todayXp}
              <small>/{p.goal}</small>
            </span>
          </div>
          <div className="chips" role="group" aria-label="Pilih target harian">
            {GOALS.map((g) => (
              <button key={g.xp} type="button" className="chip" aria-pressed={p.goal === g.xp} onClick={() => setGoal(g.xp)} title={g.note}>
                {g.label} {g.xp}
              </button>
            ))}
          </div>
        </div>
        </section>
      </div>

      <dl className="stats pg-stats">
        <div data-k="run">
          <Flame size={24} strokeWidth={2.25} aria-hidden />
          <dt>Runtunan hari belajar</dt>
          <dd>
            <CountUp value={run} />
          </dd>
        </div>
        <div data-k="unit">
          <BookOpenCheck size={24} strokeWidth={2.25} aria-hidden />
          <dt>Unit selesai</dt>
          <dd>
            <CountUp value={unitsDone} />
          </dd>
        </div>
        <div data-k="word">
          <Brain size={24} strokeWidth={2.25} aria-hidden />
          <dt>Kata yang sudah melekat</dt>
          <dd>
            <CountUp value={words} />
          </dd>
        </div>
        <div data-k="lang">
          <Languages size={24} strokeWidth={2.25} aria-hidden />
          <dt>Bahasa yang dipelajari</dt>
          <dd>
            <CountUp value={active.length} />
          </dd>
        </div>
      </dl>

      <section id="hari">
        <h2 style={{ fontSize: 22, marginBottom: 6 }}>Hari demi hari</h2>
        <p className="small muted" style={{ marginBottom: 18 }}>
          Ketuk satu hari, atau geser jarimu di atas grafik, untuk melihat rinciannya.
        </p>
        <DaysPanel p={p} langs={languages} />
      </section>

      <section id="lencana">
        <h2 style={{ fontSize: 22, marginBottom: 6 }}>Lencana</h2>
        <BadgeWall p={p} slug={current ?? active[0]?.slug ?? null} />
      </section>

      <section id="perisai" className="shield-card">
        <div className="shield-icons" aria-hidden>
          {Array.from({ length: MAX_SHIELDS }, (_, k) => (
            <span key={k} data-on={k < p.shields || undefined}>
              <Shield size={30} strokeWidth={2.25} />
            </span>
          ))}
        </div>
        <div>
          <h2 style={{ fontSize: 22, marginBottom: 6 }}>
            Perisai runtunan: {p.shields} dari {MAX_SHIELDS}
          </h2>
          <p className="small muted">
            Tiap {SHIELD_EVERY} hari runtunan, kamu dapat satu perisai. Kalau suatu hari kamu tidak sempat belajar, perisai
            otomatis terpakai, jadi runtunanmu tidak putus.
          </p>
          <p className="small mt-2" style={{ fontWeight: 600 }}>
            {p.shields >= MAX_SHIELDS
              ? "Perisai sudah penuh. Kalau nanti ada yang terpakai, jaga runtunanmu untuk mengisinya lagi."
              : run === 0
                ? `Belajar ${SHIELD_EVERY} hari berturut-turut untuk mendapat perisai pertama.`
                : `${toShield} hari lagi menuju perisai berikutnya.`}
          </p>
          <div className="shield-steps" aria-hidden>
            {Array.from({ length: SHIELD_EVERY }, (_, k) => (
              <i key={k} data-on={p.shields >= MAX_SHIELDS || k < run % SHIELD_EVERY || undefined} style={{ animationDelay: `${k * 60}ms` }} />
            ))}
          </div>
        </div>
      </section>

      <section id="sertifikat">
        <h2 style={{ fontSize: 22, marginBottom: 6 }}>Sertifikat</h2>
        <p className="small muted" style={{ marginBottom: 18 }}>
          Selesaikan semua unit di satu tingkat (misalnya A1) dan kamu dapat sertifikat yang bisa dicetak atau disimpan
          sebagai PDF.
        </p>
        {certs.length > 0 && (
          <ul className="cert-list">
            {certs.map((c) => (
              <li key={`${c.slug}-${c.level}`}>
                <Link href={`/sertifikat/?b=${c.slug}&l=${c.level}`} className="cert-item">
                  <Flag slug={c.slug} size={30} />
                  <span className="cert-item-text">
                    <strong>
                      Bahasa {c.name} {c.level}
                    </strong>
                    <span className="tiny muted">
                      {new Date(`${c.date}T12:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </span>
                  <Award size={22} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {nextCerts.length > 0 && (
          <ul className="cert-next">
            {nextCerts.map((n) => (
              <li key={n.slug}>
                <span className="small">
                  {n.name} {n.level}: {n.done} dari {n.total} unit
                </span>
                <Fill value={n.done} max={n.total} />
              </li>
            ))}
          </ul>
        )}
        {certs.length === 0 && nextCerts.length === 0 && <p className="small muted">Belum ada sertifikat. Mulai dari unit pertama di jalur belajar.</p>}
      </section>

      <section>
        <h2 style={{ fontSize: 22, marginBottom: 16 }}>Per bahasa</h2>
        {active.length === 0 ? (
          <div className="empty">
            <p>Belum ada progres. Begitu kamu menyelesaikan satu pelajaran, bacaan, latihan menulis atau kerja, atau sesi kartu hafalan, hasilnya muncul di sini.</p>
            <Link className="btn btn-primary" href="/#bahasa">
              Pilih bahasa
            </Link>
          </div>
        ) : (
          <LangCards p={p} langs={[...active].sort((a, b) => Number(b.slug === current) - Number(a.slug === current))} conceptCount={conceptCount} />
        )}
      </section>

      <section className="panel">
        <RaceMini />
      </section>

      {/* Pengaturan jarang diubah: satu bagian terlipat. */}
      <details className="fold-sec">
        <summary>
          <h2>Pengaturan dan data</h2>
          <span className="small muted">Aplikasi dan offline, Ikana, cadangan progres</span>
        </summary>
        <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
      <AppPanel langs={languages} />

      <TuuSettingsPanel compact />

      <section className="panel">
        <h3>Datamu</h3>
        <p className="small muted">
          Progresmu cuma tersimpan di peramban perangkat ini, tanpa akun. Sesekali unduh cadangannya, lalu pulihkan file itu
          kalau kamu ganti HP, ganti peramban, atau data situsnya terhapus.
        </p>
        <div className="mt-4">
          <BackupPanel />
        </div>
        <p className="small muted mt-4">
          Menemukan soal atau kata yang keliru? Laporanmu tersimpan di <Link href="/laporan/">halaman Laporan kesalahan</Link>.
        </p>
        <div className="btn-row mt-5">
          {confirm ? (
            <>
              <button
                type="button"
                className="btn"
                style={{ borderColor: "var(--margin)", color: "var(--margin)" }}
                onClick={() => {
                  resetProgress();
                  setConfirm(false);
                }}
              >
                Ya, hapus semua progres
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => setConfirm(false)}>
                Batal
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-sm" onClick={() => setConfirm(true)}>
              Hapus progres
            </button>
          )}
        </div>
      </section>
        </div>
      </details>
    </div>
  );
}
