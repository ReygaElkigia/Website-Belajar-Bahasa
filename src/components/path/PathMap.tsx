"use client";

import Link from "@/components/Link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BookOpenText, ChevronDown, ChevronRight, Flame, Heart, Infinity as InfinityIcon, MessagesSquare, Notebook, PenLine, Puzzle, RotateCcw, Table2, Trophy, Volume2, VolumeX } from "lucide-react";
import { heartsNow, MAX_HEARTS, mistakeIds, PASS, setRelaxed, streak, today, useProgress } from "@/lib/progress";
import { calm } from "@/components/lesson/lessonFx";
import { sfx, sfxOn, setSfx } from "@/lib/sfx";
import { TuuSprite } from "../companion/TuuSprite";
import { Flag } from "@/components/Flag";
import { Fill } from "@/components/progress/Fill";
import { unitsOfStage, useActiveStage, type StageLite } from "@/lib/stageChoice";
import { buildPathSections, pathState, type PathExtras, type StageCover } from "@/lib/pathPlan";
import { useTrack } from "@/lib/trackMode";
import { CEFR_GOAL, type Cefr } from "@/data/levelPaths";
import { JourneyMap, type Story } from "./JourneyMap";
import { Landmark } from "./MapDecor";

interface UnitInfo {
  id: string;
  title: string;
  level: string;
  words: number;
}

interface Props {
  lang: { slug: string; name: string; tts: string; glyph: string };
  units: UnitInfo[];
  /** Cerita bacaan yang disisipkan setelah unit tertentu (indeks unit). */
  stories: Story[];
  /** Tingkat kemampuan yang bisa dipilih, mis. JLPT N5 sampai N1. Kosong: tampilkan semua unit. */
  stages?: StageLite[];
  /** Pelajaran huruf (tingkat pertama) dan kanji per tingkat, disisipkan seperti bab Buku pelajaran. */
  extras?: PathExtras;
  /** Latihan tata bahasa per unit (id unit → topik), sama dengan pembagian di Buku pelajaran. */
  grammar?: Record<string, { id: string; title: string }[]>;
  /** Isi tiap tingkat (id tingkat → ringkasan) untuk penjelasan di kotak Tingkat kemampuan. */
  covers?: Record<string, StageCover>;
}

/** "a · b · c"; daftar panjang dipotong: "a · b · c · dan 5 lainnya". Titik tengah, karena judulnya sendiri sering memuat koma dan "dan". */
function listOf(names: string[], max = 4) {
  const shown = names.length > max ? names.slice(0, max - 1) : names;
  const rest = names.length - shown.length;
  return shown.join(" · ") + (rest > 0 ? ` · dan ${rest} lainnya` : "");
}

const num = (n: number) => n.toLocaleString("id-ID");

/** Catatan singkat di samping tombol tingkat: tema yang dipelajari, lalu jumlah isinya. */
function stageNote(cover?: StageCover, talk = false): { topics: string; meta: string } | null {
  if (!cover) return null;
  // Judul unit sering memakai "dan" (mis. "Salam dan sapaan"), jadi dipisah titik tengah, bukan koma dan "dan".
  const names = [...(cover.letters?.length && !talk ? ["Huruf"] : []), ...cover.units];
  if (talk) {
    const shown = names.length > 4 ? names.slice(0, 3) : names;
    const topics = shown.join(" · ") + (names.length > shown.length ? ` · +${names.length - shown.length} tema lain` : "");
    const meta = [cover.units.length ? `${cover.units.length} unit` : "", cover.phrases ? `${num(cover.phrases)} ucapan` : "", cover.talk ? `${cover.talk} percakapan` : ""].filter(Boolean).join(" · ");
    return topics || meta ? { topics, meta } : null;
  }
  const shown = names.length > 4 ? names.slice(0, 3) : names;
  const topics = shown.join(" · ") + (names.length > shown.length ? ` · +${names.length - shown.length} tema lain` : "");
  const meta = [
    cover.units.length ? `${cover.units.length} unit` : "",
    cover.words ? `${num(cover.words)} kata` : "",
    cover.grammar.length ? `${cover.grammar.length} tata bahasa` : "",
    cover.kanji ? `${num(cover.kanji.count)} kanji` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return topics || meta ? { topics, meta } : null;
}

/** Isi satu tingkat di jalur Cepat bicara: ucapan siap pakai, percakapan, dan bicara bebas. */
function TalkCover({ cover }: { cover: StageCover }) {
  const parts = [
    cover.phrases ? `${num(cover.phrases)} ucapan siap pakai dari ${cover.units.length} tema` : "",
    cover.talk ? `${cover.talk} percakapan bermain peran` : "",
    cover.free ? `${cover.free} latihan bicara bebas` : "",
  ].filter(Boolean);
  return (
    <p className="small path-level-goal">
      <strong>Yang dilatih:</strong> {parts.join(", ")}. Tanpa huruf, tata bahasa, atau mengetik: dengarkan, pahami artinya, lalu tirukan. Cara bacanya selalu ditampilkan.
    </p>
  );
}

/** Penjelasan isi satu tingkat: huruf, unit tema, kanji, tata bahasa, bacaan, berbicara, dan ujian. */
function StageCoverList({ cover }: { cover: StageCover }) {
  // Rinciannya terlipat (ringkasan satu baris tetap tampil) dan dibuka bila perlu.
  const [open, setOpen] = useState(false);
  const id = useId();
  const rows: { icon: React.ReactNode; head: string; text: string }[] = [];
  if (cover.letters?.length) rows.push({ icon: <Table2 size={18} aria-hidden />, head: "Huruf", text: `${listOf(cover.letters)}. Dengar bunyinya dan tulis urutan goresannya.` });
  if (cover.units.length)
    rows.push({
      icon: <Notebook size={18} aria-hidden />,
      head: `${cover.units.length} unit · ${num(cover.words)} kata${cover.phrases ? ` · ${num(cover.phrases)} frasa` : ""}`,
      text: `Tema: ${listOf(cover.units, 5)}.`,
    });
  if (cover.kanji) rows.push({ icon: <PenLine size={18} aria-hidden />, head: `${num(cover.kanji.count)} kanji ${cover.kanji.label}`, text: "Kenali artinya, lalu tulis dengan urutan goresan yang benar." });
  if (cover.grammar.length) rows.push({ icon: <Puzzle size={18} aria-hidden />, head: `${cover.grammar.length} topik tata bahasa`, text: `${listOf(cover.grammar, 3)}.` });
  const reads = [cover.stories ? `${cover.stories} cerita` : "", cover.dialogs ? `${cover.dialogs} dialog` : ""].filter(Boolean);
  if (reads.length) rows.push({ icon: <BookOpenText size={18} aria-hidden />, head: `Bacaan: ${reads.join(" dan ")}`, text: "Latihan membaca dan memahami teks utuh." });
  const talk = [cover.talk ? `percakapan bermain peran di ${cover.talk} unit` : "", cover.free ? `bicara bebas di ${cover.free} unit` : ""].filter(Boolean);
  const said = talk.join(", lalu ");
  if (said) rows.push({ icon: <MessagesSquare size={18} aria-hidden />, head: "Berbicara", text: `${said[0].toUpperCase()}${said.slice(1)}.` });
  if (cover.exams.length) rows.push({ icon: <Trophy size={18} aria-hidden />, head: "Penutup", text: `Latihan ujian ${cover.exams.join(" dan ")}.` });
  if (!rows.length) return null;
  const brief = [
    cover.letters?.length ? "huruf" : "",
    cover.units.length ? `${cover.units.length} unit` : "",
    cover.kanji ? `${num(cover.kanji.count)} kanji` : "",
    cover.grammar.length ? `${cover.grammar.length} tata bahasa` : "",
    cover.stories + cover.dialogs ? `${cover.stories + cover.dialogs} bacaan` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <div className="path-level-cover" data-open={open || undefined}>
      <h3 className="path-level-cover-title">
        <button type="button" className="path-level-cover-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          <span>Yang dipelajari di tingkat ini</span>
          <span className="tiny muted">{brief}</span>
          <ChevronDown size={20} aria-hidden />
        </button>
        <span className="path-level-cover-heading">Yang dipelajari di tingkat ini</span>
      </h3>
      <ul id={id}>
        {rows.map((r) => (
          <li key={r.head}>
            <span className="path-level-cover-icon">{r.icon}</span>
            <span>
              <strong>{r.head}</strong> <span className="muted">{r.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function fmt(ms: number) {
  const m = Math.max(0, Math.ceil(ms / 60000));
  return m >= 60 ? `${Math.floor(m / 60)} j ${m % 60} m` : `${m} menit`;
}

/**
 * Halaman jalur untuk tingkat yang dipilih: pilihan tingkat, peta perjalanan
 * (JourneyMap) dengan urutan yang sama seperti Buku pelajaran, dan panel
 * target serta hati di samping.
 */
export function PathMap({ lang, units, stories, stages = [], extras, grammar = {}, covers = {} }: Props) {
  const p = useProgress();
  const params = useSearchParams();
  const router = useRouter();
  const just = params.get("selesai");
  const [sound, setSound] = useState(true);
  const [now, setNow] = useState(() => Date.now());
  const [mounted, setMounted] = useState(false);
  const results = p.path[lang.slug] ?? {};
  const [mode] = useTrack(lang.slug);
  const talk = mode === "bicara";
  const { stage, setStage } = useActiveStage(lang.slug, units, stages, p, mounted, mode);
  const stageIdx = stages.findIndex((s) => s.id === stage?.id);
  const nextStage = stageIdx >= 0 ? stages[stageIdx + 1] : undefined;
  // Hanya unit di tingkat yang dipilih; nomor unit tetap mengikuti jalur lengkap.
  const shown = useMemo(() => unitsOfStage(units, stage), [units, stage]);

  useEffect(() => {
    setMounted(true);
    setSound(sfxOn());
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  const sections = useMemo(() => buildPathSections(lang.slug, shown, stage, stageIdx <= 0, extras, mode), [lang.slug, shown, stage, stageIdx, extras, mode]);
  const flat = useMemo(() => sections.flatMap((sec) => sec.lessons.map((l) => ({ key: l.key, unit: sec.kind === "unit" ? sec.u.id : undefined }))), [sections]);
  // Hasil tes penempatan: jalur dimulai dari unit itu, pelajaran sebelumnya tetap terbuka untuk diulang.
  const placedUnit = mounted ? p.placed?.[lang.slug] : undefined;
  const { stateOf } = pathState(flat, results, placedUnit);

  // Bersihkan penanda "baru selesai" dari alamat setelah animasinya tampil
  useEffect(() => {
    if (!just) return;
    const t = window.setTimeout(() => router.replace(`/bahasa/${lang.slug}/jalur/`, { scroll: false }), 2600);
    return () => window.clearTimeout(t);
  }, [just, router, lang.slug]);

  // Kemajuan tiap tingkat dalam persen, untuk bilah di lencana tingkat.
  const stageKeys = useMemo(
    () => stages.map((s, i) => buildPathSections(lang.slug, unitsOfStage(units, s), s, i === 0, extras, mode).flatMap((sec) => sec.lessons.map((l) => l.key))),
    [stages, lang.slug, units, extras, mode],
  );
  const stageDone = stageKeys.map((keys) => (keys.length ? Math.floor((keys.filter((k) => results[k]).length / keys.length) * 100) : 0));

  // Pelajaran terakhir satu tingkat: halaman sudah berpindah ke tingkat berikutnya, jadi dirayakan di atas peta.
  const [fresh] = useState(just);
  const wonIdx = mounted && fresh && results[fresh]?.times === 1 ? stageKeys.findIndex((keys, i) => stageDone[i] === 100 && keys.includes(fresh)) : -1;
  const [wonSeen, setWonSeen] = useState(false);
  const won = wonSeen ? undefined : stages[wonIdx];
  const afterWon = stages[wonIdx + 1];
  const wonRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (wonIdx < 0) return;
    const t = window.setTimeout(() => {
      wonRef.current?.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
      sfx.badge();
      window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: 1.6 } }));
    }, 500);
    return () => window.clearTimeout(t);
  }, [wonIdx]);

  const hearts = heartsNow(p, now);
  const run = streak(p.days, p.frozen);
  const todayXp = p.xpDays[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayXp / p.goal) * 100));
  const doneCount = flat.filter((f) => results[f.key]).length;
  const totalCount = flat.length;
  const mistakes = mistakeIds(p, lang.slug).length;
  const unitsPassed = shown.filter(({ u }) => (p.done[lang.slug]?.[u.id] ?? 0) >= PASS).length;

  return (
    <div className="path-layout">
      <div className="path-col">
        {stages.length > 1 && stage ? (
          <section className="path-level" aria-labelledby="path-level-title">
            <h2 id="path-level-title" className="path-level-title">
              Tingkat kemampuan
            </h2>
            <div className="path-level-chips" role="group" aria-label="Pilih tingkat kemampuan">
              {stages.map((s, i) => {
                const note = stageNote(covers[s.id], talk);
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="path-level-chip"
                    aria-pressed={s.id === stage.id}
                    title={note ? [note.topics, note.meta].filter(Boolean).join("\n") : undefined}
                    onClick={() => setStage(s.id)}
                  >
                    <span className="path-level-chip-badge">
                      <strong>{s.label}</strong>
                      <span className="tiny">{s.cefr.join("–")}</span>
                    </span>
                    <span className="path-level-done">
                      <Fill value={stageDone[i]} />
                      <span className="sr-only">{stageDone[i]}% selesai</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="small path-level-goal">
              {talk ? (
                <>
                  <strong>Target bicara {stage.cefr.join("–")}:</strong> {CEFR_GOAL[stage.cefr[stage.cefr.length - 1] as Cefr] ?? stage.goal}
                </>
              ) : (
                <>
                  <strong>Target {stage.label}:</strong> {stage.goal}
                </>
              )}
            </p>
            {covers[stage.id] ? talk ? <TalkCover cover={covers[stage.id]} /> : <StageCoverList cover={covers[stage.id]} /> : null}
            {talk ? null : (
              <Link className="btn btn-sm path-level-book" href={`/bahasa/${lang.slug}/tingkat/${stage.id}/`}>
                <BookOpenText size={16} aria-hidden /> Baca buku pelajaran {stage.label}
              </Link>
            )}
          </section>
        ) : null}

        {won && (
          <div className="jl-won" ref={wonRef} role="status">
            <Landmark slug={lang.slug} />
            <h2>{won.label} tamat!</h2>
            <p>
              {stageKeys[wonIdx].length} pelajaran selesai, {stageKeys[wonIdx].reduce((n, k) => n + (results[k]?.stars ?? 0), 0)} dari {stageKeys[wonIdx].length * 3} bintang.
              {afterWon ? ` Tingkat berikutnya: ${afterWon.label}.` : ` Seluruh jalur bahasa ${lang.name} sudah kamu lewati.`}
            </p>
            {afterWon ? (
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => {
                  setStage(afterWon.id);
                  setWonSeen(true);
                  requestAnimationFrame(() => document.querySelector(".jl-intro")?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }));
                }}
              >
                Mulai {afterWon.label} <ChevronRight size={18} aria-hidden />
              </button>
            ) : (
              <Link className="btn btn-primary btn-lg" href="/ujian/">
                Uji diri di latihan ujian <ChevronRight size={18} aria-hidden />
              </Link>
            )}
          </div>
        )}
        <div className="jl-intro">
          <h2>Peta perjalanan</h2>
          <p className="small">
            {doneCount} dari {totalCount} pelajaran. Ketuk satu perhentian untuk melihat isinya.
          </p>
        </div>
        <JourneyMap key={`${stage?.id ?? "semua"}-${mode}`} lang={lang} sections={sections} stateOf={stateOf} p={p} mounted={mounted} just={wonIdx < 0 ? just : null} talk={talk} stories={stories} grammar={grammar} />
        <div className="path-end">
          <Landmark slug={lang.slug} />
          <TuuSprite mood="proud" size={96} />
          {nextStage && stage ? (
            <>
              <p>
                <strong>Akhir tingkat {stage.label}.</strong>
                <br />
                <span className="small muted">{talk ? "Sudah lancar dengan ucapan di tingkat ini? Naik ke tingkat berikutnya." : "Sudah siap? Naik ke tingkat berikutnya, atau uji diri lewat latihan ujian."}</span>
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setStage(nextStage.id);
                  document.querySelector(".path-level")?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
                }}
              >
                Lanjut ke {nextStage.label} <ChevronRight size={18} aria-hidden />
              </button>
            </>
          ) : (
            <p>
              <strong>Garis akhir jalur bahasa {lang.name}.</strong>
              <br />
              <span className="small muted">{talk ? "Terus latih telinga dengan menonton klip asli, atau coba jalur Akademik untuk memperdalam tata bahasa." : "Lanjutkan dengan latihan ujian resmi dan menonton klip asli."}</span>
            </p>
          )}
        </div>
      </div>

      <aside className="path-side">
        <div className="path-stat-row">
          <span className="path-stat" data-tone="streak" title="Runtunan hari belajar">
            <Flame size={20} aria-hidden /> {run}
          </span>
          <span className="path-stat" data-tone="heart" title={p.relaxed ? "Mode santai" : `${hearts.n} dari ${MAX_HEARTS} hati`}>
            <Heart size={20} fill="currentColor" aria-hidden /> {p.relaxed ? <InfinityIcon size={18} aria-label="tak terbatas" /> : hearts.n}
          </span>
          <span className="path-stat" data-tone="glyph" title={`Bahasa ${lang.name}`}>
            <Flag slug={lang.slug} size={22} /> {lang.name}
          </span>
        </div>

        <div className="panel path-panel path-panel-goal">
          <h3>Target hari ini</h3>
          <div className="path-goal">
            <span className="path-goal-bar">
              <i style={{ width: `${goalPct}%` }} />
            </span>
            <span className="small">
              {todayXp}/{p.goal} XP
            </span>
          </div>
          <p className="tiny muted mt-2">
            {doneCount} dari {totalCount} pelajaran{talk ? "" : ` · ${unitsPassed} unit tamat`}
          </p>
        </div>

        <div className="panel path-panel">
          <h3>Hati</h3>
          {p.relaxed ? (
            <p className="small muted">Mode santai aktif: salah jawab tidak mengurangi hati.</p>
          ) : (
            <>
              <div className="path-hearts" aria-label={`${hearts.n} dari ${MAX_HEARTS} hati`}>
                {Array.from({ length: MAX_HEARTS }, (_, i) => (
                  <Heart key={i} size={24} fill={i < hearts.n ? "currentColor" : "none"} data-on={i < hearts.n || undefined} aria-hidden />
                ))}
              </div>
              <p className="small muted">{hearts.n >= MAX_HEARTS ? "Hati penuh." : `Satu hati terisi dalam ${fmt(hearts.next - now)}.`}</p>
            </>
          )}
          <div className="btn-row mt-3">
            <Link className="btn btn-sm" href={`/bahasa/${lang.slug}/pelajaran/?mode=latihan`}>
              <Heart size={16} aria-hidden /> Latihan isi hati
            </Link>
            {mounted && mistakes > 0 && (
              <Link className="btn btn-sm" href={`/bahasa/${lang.slug}/pelajaran/?mode=kesalahan`}>
                <RotateCcw size={16} aria-hidden /> Ulangi kesalahan ({mistakes})
              </Link>
            )}
          </div>
          <label className="tuu-switch mt-3">
            <input type="checkbox" checked={mounted && p.relaxed} onChange={(e) => setRelaxed(e.target.checked)} />
            <span>
              <strong>Mode santai</strong>
              <span className="tiny muted">Belajar tanpa batas hati.</span>
            </span>
          </label>
          <label className="tuu-switch mt-2">
            <input
              type="checkbox"
              checked={sound}
              onChange={(e) => {
                setSfx(e.target.checked);
                setSound(e.target.checked);
              }}
            />
            <span>
              <strong>{sound ? <Volume2 size={14} aria-hidden /> : <VolumeX size={14} aria-hidden />} Efek suara</strong>
              <span className="tiny muted">Bunyi benar, salah, dan combo.</span>
            </span>
          </label>
        </div>
      </aside>
    </div>
  );
}
