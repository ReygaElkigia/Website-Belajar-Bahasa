"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BookOpen, CalendarCheck, ChevronRight, GraduationCap, Sparkles } from "lucide-react";
import { Flag } from "@/components/Flag";
import { FoldPanel } from "@/components/FoldPanel";
import { BADGES } from "@/data/gamify";
import { unitsFor } from "@/data/curriculum";
import { MAX_SHIELDS, PASS, learnedCount, streak, today, type ProgressState } from "@/lib/progress";
import { DAILY_TASKS, dailyStats, dailyStreak, dailyToday, longestRun, useDaily } from "@/lib/daily";

/** Data ujian yang dibutuhkan statistik (nama, bahasa, jumlah bagian latihan). */
export interface StatExam {
  id: string;
  name: string;
  lang: string;
  level: string;
  parts: number;
}

export interface StatLang {
  slug: string;
  name: string;
  /** Tema tugas harian dan jumlah kalimatnya. */
  daily?: [string, number][];
}

type Tab = "belajar" | "ujian" | "harian" | "lainnya";

const TABS: { id: Tab; label: string; icon: typeof BookOpen }[] = [
  { id: "belajar", label: "Belajar", icon: BookOpen },
  { id: "ujian", label: "Ujian", icon: GraduationCap },
  { id: "harian", label: "Tugas harian", icon: CalendarCheck },
  { id: "lainnya", label: "Lainnya", icon: Sparkles },
];

const GAMES: Record<string, string> = {
  hujan: "Hujan Kata",
  susun: "Susun Kata",
  memori: "Kartu Memori",
  cocok: "Cocok atau Tidak",
  dengar: "Dengar & Tebak",
};

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : null);
const num = (n: number) => n.toLocaleString("id-ID");

function readJson<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

/** Data dari penyimpanan lain (bank soal, mini game, kanji) dibaca sekali saat panel tampil. */
interface Extra {
  bank: Record<string, Record<string, number>>;
  mini: Record<string, Record<string, number>>;
  kanji: number;
}

function Stat({ label, value, sub, tone }: { label: string; value: ReactNode; sub?: ReactNode; tone?: "ok" | "bad" }) {
  return (
    <li className="stat" data-tone={tone}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {sub && <span className="stat-sub">{sub}</span>}
    </li>
  );
}

function Bar({ value, label }: { value: number; label: string }) {
  return (
    <span className="dash-bar stat-bar" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </span>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="small muted stat-empty">{children}</p>;
}

/** Statistik rinci di dashboard beranda: belajar, ujian, tugas harian, dan lainnya, bisa disaring per bahasa. */
export function StatsPanel({ p, langs, exams }: { p: ProgressState; langs: StatLang[]; exams: StatExam[] }) {
  const daily = useDaily();
  const [tab, setTab] = useState<Tab>("belajar");
  const [sel, setSel] = useState<string>("all");
  const [extra, setExtra] = useState<Extra>({ bank: {}, mini: {}, kanji: 0 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const kanji = readJson<Record<string, number>>("tutur:kanji:v1") ?? {};
    setExtra({
      bank: readJson("tutur:bank-soal:v1") ?? {},
      mini: readJson("tutur:minigame:v1") ?? {},
      kanji: Object.values(kanji).filter((n) => n >= 2).length,
    });
  }, []);

  const L = sel === "all" ? langs : langs.filter((l) => l.slug === sel);
  const one = L.length === 1 ? L[0] : null;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const k = (i + d + TABS.length) % TABS.length;
    setTab(TABS[k].id);
    tabRefs.current[k]?.focus();
  };

  // Ringkasan satu baris untuk kepala panel saat terlipat.
  const lessons = langs.reduce((n, l) => n + Object.keys(p.path[l.slug] ?? {}).length, 0);
  const examScores = Object.values(p.exams).flatMap((e) => Object.values(e));
  const dailyDays = langs.reduce((n, l) => n + (daily[l.slug]?.doneDates.length ?? 0), 0);
  const summary = [
    `${num(lessons)} pelajaran`,
    examScores.length ? `ujian rata-rata ${avg(examScores)}%` : null,
    `${num(dailyDays)} hari tugas harian`,
    `${num(p.xp)} XP`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <FoldPanel id="statistik" title="Statistik rinci" summary={summary} className="dash-stats">

      <div className="stats-tabs" role="tablist" aria-label="Jenis statistik">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`stats-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`stats-panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            className="stats-tab"
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <t.icon size={16} aria-hidden />
            {t.label}
          </button>
        ))}
      </div>

      {tab !== "lainnya" && langs.length > 1 && (
        <div className="stats-langs" role="group" aria-label="Saring bahasa">
          <button type="button" className="chip" aria-pressed={sel === "all"} onClick={() => setSel("all")}>
            Semua bahasa
          </button>
          {langs.map((l) => (
            <button key={l.slug} type="button" className="chip" aria-pressed={sel === l.slug} onClick={() => setSel(l.slug)}>
              <Flag slug={l.slug} size={18} /> {l.name}
            </button>
          ))}
        </div>
      )}

      <div className="stats-body" role="tabpanel" id={`stats-panel-${tab}`} aria-labelledby={`stats-tab-${tab}`}>
        {tab === "belajar" && <Learn p={p} L={L} showRows={!one} />}
        {tab === "ujian" && <Exams p={p} exams={exams.filter((e) => (one ? e.lang === one.slug : langs.some((l) => l.slug === e.lang) || !!p.exams[e.id] || !!extra.bank[e.id]))} bank={extra.bank} />}
        {tab === "harian" && <Daily store={daily} L={L} showRows={!one} />}
        {tab === "lainnya" && <Other p={p} extra={extra} gameSlug={langs[0]?.slug} />}
      </div>
    </FoldPanel>
  );
}

/* ---------- Belajar ---------- */

function Learn({ p, L, showRows }: { p: ProgressState; L: StatLang[]; showRows: boolean }) {
  const per = L.map((l) => {
    const nodes = Object.values(p.path[l.slug] ?? {});
    const units = unitsFor(l.slug);
    const grammar = Object.values(p.grammar[l.slug] ?? {});
    const reads = Object.values(p.reads[l.slug] ?? {});
    const cards = Object.values(p.cards[l.slug] ?? {});
    return {
      l,
      nodes,
      unitsPassed: units.filter((u) => (p.done[l.slug]?.[u.id] ?? 0) >= PASS).length,
      unitsTotal: units.length,
      grammar,
      reads,
      cards,
      due: cards.filter((c) => c.due <= Date.now()).length,
      words: learnedCount(p, l.slug),
      saved: (p.saved[l.slug] ?? []).length,
      mistakes: Object.keys(p.mistakes[l.slug] ?? {}).length,
      certs: Object.keys(p.certs[l.slug] ?? {}),
      placed: p.placed[l.slug],
    };
  });
  const nodes = per.flatMap((x) => x.nodes);
  const lessons = nodes.length;
  const stars = nodes.reduce((n, x) => n + x.stars, 0);
  const repeats = nodes.reduce((n, x) => n + Math.max(0, x.times - 1), 0);
  const perfect = nodes.filter((x) => x.stars >= 3).length;
  const grammar = per.flatMap((x) => x.grammar);
  const reads = per.flatMap((x) => x.reads);
  const sum = (k: "unitsPassed" | "unitsTotal" | "due" | "words" | "saved" | "mistakes") => per.reduce((n, x) => n + x[k], 0);
  const cards = per.reduce((n, x) => n + x.cards.length, 0);
  const certs = per.flatMap((x) => x.certs.map((c) => (L.length > 1 ? `${x.l.name} ${c}` : c)));

  if (!lessons && !grammar.length && !reads.length && !cards) {
    return <Empty>Belum ada pelajaran yang selesai. Statistik belajarmu muncul setelah pelajaran pertama di Jalur.</Empty>;
  }

  return (
    <>
      <h3 className="stats-h">Jalur belajar</h3>
      <ul className="stats-grid">
        <Stat label="Pelajaran selesai" value={num(lessons)} sub={repeats ? `${num(repeats)} kali diulang` : "Belum ada yang diulang"} />
        <Stat label="Bintang" value={`${num(stars)}/${num(lessons * 3)}`} sub={`${num(perfect)} pelajaran bintang 3`} />
        <Stat label="Akurasi rata-rata" value={avg(nodes.map((x) => x.best)) !== null ? `${avg(nodes.map((x) => x.best))}%` : "–"} sub="Skor terbaik tiap pelajaran" />
        <Stat label="Unit lulus" value={`${sum("unitsPassed")}/${sum("unitsTotal")}`} sub={`Lulus bila skor tantangan ≥ ${PASS}%`} />
      </ul>

      <h3 className="stats-h">Tata bahasa dan bacaan</h3>
      <ul className="stats-grid">
        <Stat label="Topik tata bahasa" value={num(grammar.length)} sub={grammar.length ? `Rata-rata ${avg(grammar.map((g) => g.best))}%` : "Belum dilatih"} />
        <Stat label="Bacaan selesai" value={num(reads.length)} sub={reads.length ? `Rata-rata ${avg(reads)}% · ${reads.filter((r) => r >= PASS).length} lulus` : "Belum ada"} />
        <Stat label="Sertifikat level" value={num(certs.length)} sub={certs.length ? certs.join(", ") : "Tuntaskan satu level"} />
        {L.length === 1 && per[0].placed && <Stat label="Tes penempatan" value="Sudah" sub={`Mulai dari unit ${per[0].placed}`} />}
      </ul>

      <h3 className="stats-h">Kosakata</h3>
      <ul className="stats-grid">
        <Stat label="Kata melekat" value={num(sum("words"))} sub="Kartu hafalan di kotak 3 ke atas" />
        <Stat label="Kartu hafalan" value={num(cards)} sub={sum("due") ? `${num(sum("due"))} perlu diulang sekarang` : "Semua masih segar"} tone={sum("due") ? "bad" : undefined} />
        <Stat label="Kata ditandai" value={num(sum("saved"))} sub="Dari kamus" />
        <Stat label="Kesalahan menunggu" value={num(sum("mistakes"))} sub="Untuk sesi Ulangi kesalahan" tone={sum("mistakes") ? "bad" : undefined} />
      </ul>

      {showRows && per.length > 1 && (
        <table className="stats-table">
          <caption className="sr-only">Statistik belajar per bahasa</caption>
          <thead>
            <tr>
              <th scope="col">Bahasa</th>
              <th scope="col">Pelajaran</th>
              <th scope="col">Unit lulus</th>
              <th scope="col">Akurasi</th>
              <th scope="col">Kata</th>
            </tr>
          </thead>
          <tbody>
            {per.map((x) => (
              <tr key={x.l.slug}>
                <th scope="row">
                  <span className="stats-lang">
                    <Flag slug={x.l.slug} size={20} /> {x.l.name}
                  </span>
                </th>
                <td>{num(x.nodes.length)}</td>
                <td>
                  {x.unitsPassed}/{x.unitsTotal}
                </td>
                <td>{avg(x.nodes.map((n) => n.best)) ?? "–"}%</td>
                <td>{num(x.words)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

/* ---------- Ujian ---------- */

function Exams({ p, exams, bank }: { p: ProgressState; exams: StatExam[]; bank: Extra["bank"] }) {
  const rows = exams
    .map((e) => {
      const scores = Object.values(p.exams[e.id] ?? {});
      const b = Object.values(bank[e.id] ?? {});
      return { e, scores, bank: b, avg: avg(scores), best: scores.length ? Math.max(...scores) : null };
    })
    .filter((r) => r.scores.length || r.bank.length)
    .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));
  const parts = rows.flatMap((r) => r.scores);
  const bankAll = rows.flatMap((r) => r.bank);

  if (!rows.length) {
    return (
      <Empty>
        Belum ada latihan ujian. Coba satu bagian di halaman <Link href="/ujian/">Ujian</Link>, hasilnya tercatat di sini.
      </Empty>
    );
  }

  return (
    <>
      <ul className="stats-grid">
        <Stat label="Ujian dicoba" value={num(rows.filter((r) => r.scores.length).length)} sub={`dari ${num(exams.length)} ujian`} />
        <Stat
          label="Bagian dikerjakan"
          value={`${num(parts.length)}/${num(rows.filter((r) => r.scores.length).reduce((n, r) => n + r.e.parts, 0))}`}
          sub={`${num(parts.filter((s) => s >= PASS).length)} bagian skor ≥ ${PASS}%`}
        />
        <Stat label="Skor rata-rata" value={parts.length ? `${avg(parts)}%` : "–"} sub={parts.length ? `Tertinggi ${Math.max(...parts)}%` : "Dari bagian yang dikerjakan"} />
        <Stat label="Bank soal" value={num(bankAll.length)} sub={bankAll.length ? `soal · rata-rata ${avg(bankAll)}%` : "Belum ada soal"} />
      </ul>

      <h3 className="stats-h">Per ujian</h3>
      <ul className="stats-rows">
        {rows.map((r) => (
          <li key={r.e.id}>
            <Link href={`/ujian/${r.e.id}/`} className="stats-row">
              <span className="stats-row-body">
                <span className="stats-row-top">
                  <strong>{r.e.name}</strong>
                  <span className="tiny muted">
                    {r.e.level} · {r.scores.length}/{r.e.parts} bagian{r.bank.length ? ` · ${r.bank.length} soal bank` : ""}
                  </span>
                </span>
                {r.avg !== null && <Bar value={r.avg} label={`Skor rata-rata ${r.e.name}`} />}
              </span>
              <span className="stats-row-num">
                {r.avg !== null ? `${r.avg}%` : "–"}
                {r.best !== null && <span className="tiny muted">terbaik {r.best}%</span>}
              </span>
              <ChevronRight size={16} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- Tugas harian ---------- */

function Daily({ store, L, showRows }: { store: ReturnType<typeof useDaily>; L: StatLang[]; showRows: boolean }) {
  const per = L.map((l) => {
    const raw = store[l.slug];
    const st = dailyToday(raw);
    const total = (l.daily ?? []).reduce((n, [, c]) => n + c, 0);
    const pos = st.day * DAILY_TASKS + st.results.length;
    return {
      l,
      st,
      s: dailyStats(raw),
      days: raw?.doneDates.length ?? 0,
      run: dailyStreak(raw),
      best: longestRun(raw?.doneDates ?? []),
      total,
      pos,
      todayDone: st.results.length,
    };
  });
  const tot = per.reduce(
    (a, x) => ({ said: a.said + x.s.said, right: a.right + x.s.right, first: a.first + x.s.first, tries: a.tries + x.s.tries, skipped: a.skipped + x.s.skipped }),
    { said: 0, right: 0, first: 0, tries: 0, skipped: 0 },
  );
  const days = per.reduce((n, x) => n + x.days, 0);
  const pending = per.reduce((n, x) => n + x.st.mistakes.length, 0);
  const todayLeft = per.reduce((n, x) => n + (DAILY_TASKS - x.todayDone), 0);

  if (!tot.said && !days && !per.some((x) => x.todayDone)) {
    return (
      <Empty>
        Belum ada tugas harian yang dikerjakan. Ucapkan 5 kalimat hari ini lewat kartu Tugas harian di atas.
      </Empty>
    );
  }

  return (
    <>
      <ul className="stats-grid">
        <Stat label="Hari ini" value={`${per.reduce((n, x) => n + x.todayDone, 0)}/${per.length * DAILY_TASKS}`} sub={todayLeft ? `Sisa ${todayLeft} kalimat` : "Tuntas"} tone={todayLeft ? "bad" : "ok"} />
        <Stat label="Hari tuntas" value={num(days)} sub={`Runtunan ${Math.max(0, ...per.map((x) => x.run))} hari · terpanjang ${Math.max(0, ...per.map((x) => x.best))}`} />
        <Stat label="Kalimat diucapkan" value={num(tot.said)} sub={tot.skipped ? `${num(tot.skipped)} dilewati` : "Tidak ada yang dilewati"} />
        <Stat label="Benar" value={num(tot.right)} sub={pct(tot.right, tot.said) !== null ? `Akurasi ${pct(tot.right, tot.said)}%` : "Belum ada data"} />
        <Stat label="Benar di percobaan pertama" value={num(tot.first)} sub={pct(tot.first, tot.right) !== null ? `${pct(tot.first, tot.right)}% dari yang benar` : "Belum ada data"} />
        <Stat label="Rata-rata percobaan" value={tot.said ? (tot.tries / tot.said).toLocaleString("id-ID", { maximumFractionDigits: 1 }) : "–"} sub="Per kalimat (paling banyak 3)" />
        <Stat label="Review menunggu" value={num(pending)} sub="Kalimat yang belum berhasil" tone={pending ? "bad" : undefined} />
      </ul>

      {(showRows || per.length === 1) && (
        <>
          <h3 className="stats-h">Kemajuan urutan kalimat</h3>
          <ul className="stats-rows">
            {per.map((x) => (
              <li key={x.l.slug}>
                <Link href={`/bahasa/${x.l.slug}/harian/`} className="stats-row">
                  <Flag slug={x.l.slug} size={26} />
                  <span className="stats-row-body">
                    <span className="stats-row-top">
                      <strong>{x.l.name}</strong>
                      <span className="tiny muted">
                        Hari ke-{x.st.day + 1} · {x.days} hari tuntas · akurasi {pct(x.s.right, x.s.said) ?? "–"}%
                      </span>
                    </span>
                    {x.total > 0 && <Bar value={pct(x.pos, x.total) ?? 0} label={`Kalimat ke-${x.pos} dari ${x.total}`} />}
                  </span>
                  <span className="stats-row-num">
                    {num(x.pos)}
                    <span className="tiny muted">dari {num(x.total)}</span>
                  </span>
                  <ChevronRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/* ---------- Lainnya ---------- */

const DAY_NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function lastDays(n: number) {
  const out: { key: string; label: string }[] = [];
  const d = new Date();
  d.setDate(d.getDate() - (n - 1));
  for (let i = 0; i < n; i++) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    out.push({ key, label: DAY_NAMES[d.getDay()] });
    d.setDate(d.getDate() + 1);
  }
  return out;
}

function Other({ p, extra, gameSlug }: { p: ProgressState; extra: Extra; gameSlug?: string }) {
  const week = lastDays(7).map((d) => ({ ...d, xp: p.xpDays[d.key] ?? 0 }));
  const weekXp = week.reduce((n, d) => n + d.xp, 0);
  const max = Math.max(p.goal, ...week.map((d) => d.xp), 1);
  const t = today();
  const games = Object.keys(GAMES)
    .map((id) => ({ id, best: Math.max(0, ...Object.values(extra.mini).map((m) => m?.[id] ?? 0)) }))
    .filter((g) => g.best > 0);

  return (
    <>
      <h3 className="stats-h">XP 7 hari terakhir</h3>
      <div className="stats-week" role="img" aria-label={`XP 7 hari terakhir: ${week.map((d) => `${d.label} ${d.xp}`).join(", ")}. Target ${p.goal} XP per hari.`}>
        <span className="stats-week-goal" style={{ bottom: `calc(22px + ${p.goal / max} * (100% - 40px))` }} aria-hidden>
          <span>target {p.goal}</span>
        </span>
        {week.map((d) => (
          <span key={d.key} className="stats-week-col" data-today={d.key === t || undefined} title={`${d.label}: ${d.xp} XP`}>
            <span className="stats-week-bar" style={{ height: `${(d.xp / max) * 100}%` }} data-met={d.xp >= p.goal || undefined} />
            {d.xp > 0 && (
              <span className="stats-week-val" style={{ bottom: `calc(${(d.xp / max) * 100}% + 2px)` }}>
                {d.xp}
              </span>
            )}
            <span className="stats-week-day">{d.label}</span>
          </span>
        ))}
      </div>

      <ul className="stats-grid">
        <Stat label="Total XP" value={num(p.xp)} sub={`${num(weekXp)} XP minggu ini · rata-rata ${Math.round(weekXp / 7)}/hari`} />
        <Stat label="Hari aktif" value={num(p.days.length)} sub={`Runtunan ${streak(p.days, p.frozen)} hari · terpanjang ${longestRun([...p.days, ...p.frozen])}`} />
        <Stat label="Perisai runtunan" value={`${p.shields}/${MAX_SHIELDS}`} sub={p.frozen.length ? `${p.frozen.length} hari pernah diselamatkan` : "Belum pernah terpakai"} />
        <Stat label="Lencana" value={`${p.badges.length}/${BADGES.length}`} sub={<Link href="/progres/">Lihat semua lencana</Link>} />
        <Stat label="Kartu diulang" value={num(p.reviews)} sub="Sepanjang masa" />
        {extra.kanji > 0 && <Stat label="Kanji dikenal" value={num(extra.kanji)} sub="Dari latihan kanji" />}
      </ul>

      <h3 className="stats-h">Rekor mini game</h3>
      {games.length ? (
        <ul className="stats-grid">
          {games.map((g) => (
            <Stat key={g.id} label={GAMES[g.id]} value={num(g.best)} sub="Skor tertinggi" />
          ))}
        </ul>
      ) : (
        <Empty>
          Belum ada rekor.{" "}
          {gameSlug ? (
            <>
              Coba <Link href={`/bahasa/${gameSlug}/game/`}>mini game</Link> untuk berlatih kosakata sambil bermain.
            </>
          ) : null}
        </Empty>
      )}
    </>
  );
}
