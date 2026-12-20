"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { unitsFor } from "@/data/curriculum";
import { Award, Shield } from "lucide-react";
import { MAX_SHIELDS, PASS, SHIELD_EVERY, learnedCount, resetProgress, setGoal, streak, today, useProgress } from "@/lib/progress";
import { BADGES, GOALS, levelInfo } from "@/data/gamify";
import { Mascot } from "./mascot/Mascot";
import { BadgeIcon } from "./mascot/BadgeIcon";
import { AppPanel } from "./pwa/AppPanel";
import { BackupPanel } from "./BackupPanel";
import { CountUp } from "./fx/CountUp";
import { TuuSettingsPanel } from "./companion/TuuSettingsPanel";
import { Flag } from "@/components/Flag";
import { READING_IDS, WORK_PART_IDS, WRITING_PART_IDS, workExamId, writingExamId } from "@/data/progressMeta";
import { LeaderboardMini } from "./Leaderboard";

const DAYS = 28;

export interface LangLite {
  slug: string;
  name: string;
}

/** Data bahasa dikirim ringkas dari server agar halaman ini tidak memuat seluruh kosakata. */
export function ProgressView({ languages, conceptCount }: { languages: LangLite[]; conceptCount: number }) {
  const p = useProgress();
  const [confirm, setConfirm] = useState(false);
  const [allBadges, setAllBadges] = useState(false);
  // Isi halaman bergantung pada tanggal dan penyimpanan perangkat, jadi hanya dirender di peramban.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div style={{ minHeight: 480 }} aria-busy="true" />;

  const active = languages.filter((l) => p.done[l.slug] || p.cards[l.slug] || p.reads[l.slug] || p.exams[workExamId(l.slug)] || p.exams[writingExamId(l.slug)]);
  const readsDone = (slug: string) => READING_IDS.filter((id) => (p.reads[slug]?.[id] ?? 0) >= PASS).length;
  const writeDone = (slug: string) => WRITING_PART_IDS.filter((id) => p.exams[writingExamId(slug)]?.[id] !== undefined).length;
  const workDone = (slug: string) => WORK_PART_IDS.filter((id) => p.exams[workExamId(slug)]?.[id] !== undefined).length;
  const unitsDone = languages.reduce(
    (n, l) => n + Object.values(p.done[l.slug] ?? {}).filter((s) => s >= PASS).length,
    0,
  );
  const words = languages.reduce((n, l) => n + learnedCount(p, l.slug), 0);
  const run = streak(p.days, p.frozen);

  const set = new Set(p.days);
  const frozen = new Set(p.frozen);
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
  const cells = Array.from({ length: DAYS }, (_, k) => {
    const d = new Date();
    d.setDate(d.getDate() - (DAYS - 1 - k));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { key, on: set.has(key), frozen: frozen.has(key), label: d.toLocaleDateString("id-ID", { day: "numeric", month: "long" }) };
  });

  const lv = levelInfo(p.xp);
  const todayXp = p.xpDays[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayXp / p.goal) * 100));

  return (
    // minmax(0, 1fr): tabel per bahasa yang lebar cukup digeser di dalam kotaknya, bukan melebarkan halaman.
    <div className="stack" style={{ display: "grid", gap: 56, gridTemplateColumns: "minmax(0, 1fr)" }}>
      <section className="level-card">
        <Mascot mood={goalPct >= 100 ? "cheer" : todayXp > 0 ? "happy" : "idle"} size={132} live />
        <div className="level-main">
          <p className="small muted">Level {lv.level}</p>
          <h2>{lv.title}</h2>
          <div className="bar mt-3" aria-hidden>
            <i style={{ width: `${lv.pct}%` }} />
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
          <div className="goal-ring" style={{ "--pct": goalPct } as React.CSSProperties}>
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

      <section>
        <h2 style={{ fontSize: 22, marginBottom: 6 }}>Lencana</h2>
        <p className="small muted" style={{ marginBottom: 18 }}>
          {p.badges.length} dari {BADGES.length} lencana terkumpul.
        </p>
        <ul className="badge-grid">
          {/* Lencana yang sudah didapat lebih dulu; sisanya cukup tiga, selebihnya lewat tombol. */}
          {[...BADGES]
            .sort((a, b) => Number(p.badges.includes(b.id)) - Number(p.badges.includes(a.id)))
            .filter((b, i) => allBadges || p.badges.includes(b.id) || i < p.badges.length + 3)
            .map((b) => {
            const got = p.badges.includes(b.id);
            return (
              <li key={b.id} className="badge-item" data-got={got}>
                <BadgeIcon icon={b.icon} size={64} locked={!got} />
                <strong>{b.name}</strong>
                <span className="tiny muted">{b.how}</span>
              </li>
            );
          })}
        </ul>
        {BADGES.length > p.badges.length + 3 && (
          <button type="button" className="btn btn-sm mt-4" aria-expanded={allBadges} onClick={() => setAllBadges((v) => !v)}>
            {allBadges ? "Tampilkan lebih sedikit" : `Lihat semua ${BADGES.length} lencana`}
          </button>
        )}
      </section>

      <dl className="stats">
        <div>
          <dt>Runtunan hari belajar</dt>
          <dd>
            <CountUp value={run} />
          </dd>
        </div>
        <div>
          <dt>Unit selesai</dt>
          <dd>
            <CountUp value={unitsDone} />
          </dd>
        </div>
        <div>
          <dt>Kata yang sudah melekat</dt>
          <dd>
            <CountUp value={words} />
          </dd>
        </div>
        <div>
          <dt>Bahasa yang dipelajari</dt>
          <dd>
            <CountUp value={active.length} />
          </dd>
        </div>
      </dl>

      <section>
        <h2 style={{ fontSize: 22, marginBottom: 16 }}>Empat minggu terakhir</h2>
        <div className="calendar" role="img" aria-label={`${cells.filter((c) => c.on).length} hari aktif dalam ${DAYS} hari terakhir`}>
          {cells.map((c) => (
            <i
              key={c.key}
              data-on={c.on}
              data-frozen={!c.on && c.frozen ? "" : undefined}
              title={`${c.label}${c.key === today() ? " (hari ini)" : ""}${!c.on && c.frozen ? " · diselamatkan perisai" : ""}`}
            />
          ))}
        </div>
        <p className="small muted mt-3">
          Satu kotak itu satu hari. Kotak biru artinya hari itu kamu menyelesaikan kuis atau kartu hafalan
          {cells.some((c) => !c.on && c.frozen) ? "; kotak bergaris berarti hari itu diselamatkan perisai runtunan" : ""}.
        </p>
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
        </div>
      </section>

      <section id="sertifikat">
        <h2 style={{ fontSize: 22, marginBottom: 6 }}>Sertifikat</h2>
        <p className="small muted" style={{ marginBottom: 18 }}>
          Selesaikan semua unit di satu level (misalnya A1) dan kamu dapat sertifikat yang bisa dicetak atau disimpan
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
                <div className="bar" aria-hidden>
                  <i style={{ width: `${Math.round((n.done / n.total) * 100)}%` }} />
                </div>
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
          <div style={{ overflowX: "auto" }}>
            <table className="progress-table">
              <thead>
                <tr>
                  <th scope="col">Bahasa</th>
                  <th scope="col" style={{ minWidth: 160 }}>
                    Unit selesai
                  </th>
                  <th scope="col" className="num">
                    Kata melekat
                  </th>
                  <th scope="col" className="num">
                    Bacaan
                  </th>
                  <th scope="col" className="num">
                    Menulis
                  </th>
                  <th scope="col" className="num">
                    Latihan kerja
                  </th>
                  <th scope="col">
                    <span className="sr-only">Tindakan</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {active.map((l) => {
                  const done = Object.values(p.done[l.slug] ?? {}).filter((s) => s >= PASS).length;
                  return (
                    <tr key={l.slug}>
                      <th scope="row" style={{ color: "var(--ink)" }}>
                        <span className="flag-label">
                          <Flag slug={l.slug} size={22} /> {l.name}
                        </span>
                      </th>
                      <td>
                        <div className="row" style={{ flexWrap: "nowrap" }}>
                          <div className="bar" style={{ flex: 1, minWidth: 80 }}>
                            <i style={{ width: `${(done / unitsFor(l.slug).length) * 100}%` }} />
                          </div>
                          <span className="tiny" style={{ whiteSpace: "nowrap" }}>
                            {done} / {unitsFor(l.slug).length}
                          </span>
                        </div>
                      </td>
                      <td className="num">
                        {learnedCount(p, l.slug)} / {conceptCount}
                      </td>
                      <td className="num">
                        <Link href={`/bahasa/${l.slug}/bacaan/`}>
                          {readsDone(l.slug)} / {READING_IDS.length}
                        </Link>
                      </td>
                      <td className="num">
                        <Link href={`/bahasa/${l.slug}/menulis/`}>
                          {writeDone(l.slug)} / {WRITING_PART_IDS.length}
                        </Link>
                      </td>
                      <td className="num">
                        <Link href={`/bahasa/${l.slug}/kerja/`}>
                          {workDone(l.slug)} / {WORK_PART_IDS.length}
                        </Link>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <Link href={`/bahasa/${l.slug}/jalur/`}>Lanjutkan</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel">
        <LeaderboardMini />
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
