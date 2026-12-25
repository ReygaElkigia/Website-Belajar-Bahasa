"use client";

import Link from "@/components/Link";
import { MorphBadge, MorphText } from "@/components/fx/Morph";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BookOpen, BookOpenText, Check, ChevronDown, ChevronRight, Flame, GraduationCap, Heart, Infinity as InfinityIcon, Lock, MessageCircle, MessagesSquare, Mic, Notebook, PenLine, Play, Puzzle, RotateCcw, Table2, Timer, Trophy, Volume2, VolumeX } from "lucide-react";
import { fmtDuration, heartsNow, MAX_HEARTS, mistakeIds, PASS, setPlacement, setRelaxed, streak, today, useProgress } from "@/lib/progress";
import { sfxOn, setSfx } from "@/lib/sfx";
import { TuuSprite } from "../companion/TuuSprite";
import { Flag } from "@/components/Flag";
import { UnitIcon } from "@/components/UnitIcon";
import { unitsOfStage, useActiveStage, type StageLite } from "@/lib/stageChoice";
import { buildPathSections, pathState, type NodeState, type PathExtras, type PathLesson, type StageCover } from "@/lib/pathPlan";
import { useTrack } from "@/lib/trackMode";
import { CEFR_GOAL, type Cefr } from "@/data/levelPaths";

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
  stories: { after: number; id: string; title: string; level: string; dialog?: boolean }[];
  /** Tingkat kemampuan yang bisa dipilih, mis. JLPT N5 sampai N1. Kosong: tampilkan semua unit. */
  stages?: StageLite[];
  /** Pelajaran huruf (tingkat pertama) dan kanji per tingkat, disisipkan seperti bab Buku pelajaran. */
  extras?: PathExtras;
  /** Latihan tata bahasa per unit (id unit → topik), sama dengan pembagian di Buku pelajaran. */
  grammar?: Record<string, { id: string; title: string }[]>;
  /** Isi tiap tingkat (id tingkat → ringkasan) untuk penjelasan di kotak Tingkat kemampuan. */
  covers?: Record<string, StageCover>;
}

const OFFSETS = [0, 58, 92, 58, 0, -58, -92, -58];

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
 * Peta jalur belajar untuk tingkat yang dipilih, urutannya sama dengan Buku
 * pelajaran: huruf, lalu unit demi unit (dengan kanji di sela-selanya untuk
 * bahasa Jepang). Pelajaran terbuka berurutan dan ditandai bintang sesuai
 * akurasi; tata bahasa dan bacaan unit tampil sebagai kartu latihan.
 */
export function PathMap({ lang, units, stories, stages = [], extras, grammar = {}, covers = {} }: Props) {
  const p = useProgress();
  const params = useSearchParams();
  const router = useRouter();
  const just = params.get("selesai");
  const [openKey, setOpenKey] = useState<string | null>(null);
  // Unit yang sudah tuntas dilipat; yang dibuka lagi oleh pengguna dicatat di sini.
  const [unfolded, setUnfolded] = useState<Set<string>>(() => new Set());
  const [sound, setSound] = useState(true);
  const [now, setNow] = useState(() => Date.now());
  const [mounted, setMounted] = useState(false);
  const currentRef = useRef<HTMLDivElement>(null);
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

  // Setelah menyelesaikan pelajaran, gulir ke pelajaran berikutnya di jalur.
  useEffect(() => {
    if (!mounted || !just) return;
    const t = window.setTimeout(() => currentRef.current?.scrollIntoView({ block: "center", behavior: just ? "smooth" : "auto" }), just ? 900 : 200);
    return () => window.clearTimeout(t);
  }, [mounted, just]);

  // Bersihkan penanda "baru selesai" dari alamat setelah animasinya tampil
  useEffect(() => {
    if (!just) return;
    const t = window.setTimeout(() => router.replace(`/bahasa/${lang.slug}/jalur/`, { scroll: false }), 2600);
    return () => window.clearTimeout(t);
  }, [just, router, lang.slug]);

  // Tutup popover saat klik di luar
  useEffect(() => {
    if (!openKey) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof PointerEvent && (e.target as Element).closest?.(".path-node-wrap")) return;
      setOpenKey(null);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", close);
    };
  }, [openKey]);

  const hearts = heartsNow(p, now);
  const run = streak(p.days, p.frozen);
  const todayXp = p.xpDays[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayXp / p.goal) * 100));
  const doneCount = flat.filter((f) => results[f.key]).length;
  const totalCount = flat.length;
  const mistakes = mistakeIds(p, lang.slug).length;
  const unitsPassed = shown.filter(({ u }) => (p.done[lang.slug]?.[u.id] ?? 0) >= PASS).length;

  const icon = (d: PathLesson, st: NodeState) => {
    if (st === "locked") return <Lock size={26} strokeWidth={2.4} />;
    if (st === "done" && d.icon !== "trophy") return <Check size={30} strokeWidth={3} />;
    if (d.icon === "glyph")
      return (
        <span className="path-node-glyph" lang={lang.tts}>
          {d.face}
        </span>
      );
    if (d.icon === "write") return <PenLine size={28} strokeWidth={2.4} />;
    if (d.icon === "trophy") return <Trophy size={28} strokeWidth={2.4} />;
    if (d.icon === "chat") return <MessageCircle size={28} strokeWidth={2.4} />;
    if (d.icon === "talk") return <MessagesSquare size={28} strokeWidth={2.4} />;
    if (d.icon === "free") return <Mic size={28} strokeWidth={2.4} />;
    if (d.icon === "puzzle") return <Puzzle size={28} strokeWidth={2.4} />;
    if (d.icon === "teach") return <GraduationCap size={28} strokeWidth={2.4} />;
    return <BookOpen size={28} strokeWidth={2.4} />;
  };

  let step = 0;

  return (
    <div className="path-layout">
      <div className="path-col">
        {stages.length > 1 && stage ? (
          <section className="path-level" aria-labelledby="path-level-title">
            <h2 id="path-level-title" className="path-level-title">
              Tingkat kemampuan
            </h2>
            <div className="path-level-chips" role="group" aria-label="Pilih tingkat kemampuan">
              {stages.map((s) => {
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

        {sections.map((sec) => {
          const nodes = (
            <ol className="path-nodes">
              {sec.lessons.map((d) => {
                const st = stateOf(d.key);
                const off = OFFSETS[step++ % OFFSETS.length];
                const r = results[d.key];
                const open = openKey === d.key;
                return (
                  <li
                    key={d.key}
                    className="path-node-row"
                    // Sisi Tuu di HP: berlawanan dengan arah geseran node agar tidak keluar layar.
                    data-tuu={off > 0 ? "left" : off < 0 ? "right" : undefined}
                    style={{ "--off": `${off}px`, zIndex: open ? 30 : undefined } as React.CSSProperties}>
                    <div className="path-node-wrap" ref={st === "current" ? currentRef : undefined}>
                      {st === "current" && (
                        <span className="path-tuu" aria-hidden>
                          <TuuSprite mood={doneCount === 0 ? "wave" : "happy"} size={84} live />
                          <span className="path-tuu-bubble">{doneCount === 0 ? "Mulai!" : "Ayo lanjut!"}</span>
                        </span>
                      )}
                      <button
                        type="button"
                        className="path-node"
                        data-state={st}
                        data-kind={d.icon}
                        data-just={just === d.key || undefined}
                        aria-expanded={open}
                        aria-label={`${d.owner}: ${d.title}. ${st === "done" ? `Selesai, ${r?.stars} bintang${r?.ms !== undefined ? `, rekor ${fmtDuration(r.ms)}` : ""}` : st === "current" ? "Pelajaran berikutnya" : st === "open" ? "Terbuka" : "Terkunci"}`}
                        onClick={() => setOpenKey(open ? null : d.key)}
                      >
                        <span className="path-node-face">{icon(d, st)}</span>
                      </button>
                      {/* Catatan kecil isi pelajaran: di sisi yang lapang (berlawanan arah geseran); pelajaran berikutnya di bawahnya karena sampingnya dipakai Ikana. */}
                      <span className="path-note" data-side={st === "current" ? "below" : off > 0 ? "left" : "right"} data-state={st} aria-hidden>
                        <strong>{d.title}</strong>
                        <span>{d.about}</span>
                      </span>
                      {st === "done" && r && (
                        <span className="path-stars" aria-hidden>
                          {[1, 2, 3].map((s) => (
                            <i key={s} data-on={s <= r.stars || undefined}>
                              ★
                            </i>
                          ))}
                        </span>
                      )}
                      {st === "done" && r?.ms !== undefined && (
                        <span className="path-best" title="Waktu tercepat" aria-hidden>
                          <Timer size={12} strokeWidth={2} /> {fmtDuration(r.ms)}
                        </span>
                      )}
                      {open && (
                        <div className="path-pop" data-state={st} role="dialog" aria-label={d.title}>
                          <strong>{d.title}</strong>
                          <span className="small">
                            {st === "locked" ? "Selesaikan pelajaran sebelumnya untuk membuka ini." : d.about}
                          </span>
                          {st === "done" && r && (
                            <span className="tiny">
                              Akurasi terbaik {r.best}%{r.ms !== undefined ? ` · rekor ${fmtDuration(r.ms)}` : ""} · {r.times}× dikerjakan
                            </span>
                          )}
                          {st !== "locked" && (
                            <Link className="btn btn-sm path-pop-go" href={d.href}>
                              {st === "done" ? <RotateCcw size={16} aria-hidden /> : <Play size={16} aria-hidden />}
                              {st === "done" ? "Ulangi +XP" : `Mulai +${d.xp} XP`}
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          );
          const lifted = sec.lessons.some((d) => d.key === openKey) ? { zIndex: 30 } : undefined;
          const secId = sec.kind === "track" ? sec.id : sec.u.id;
          // Bagian yang semua pelajarannya selesai cukup tampil sebagai satu baris; isinya bisa dibuka lagi.
          // Tata bahasa dan bacaan yang belum selesai tetap tampil di bawahnya.
          const finished = mounted && sec.lessons.length > 0 && sec.lessons.every((d) => stateOf(d.key) === "done");
          const folded = finished && !unfolded.has(secId) && !sec.lessons.some((d) => d.key === openKey);
          const toggleFold = () =>
            setUnfolded((cur) => {
              const next = new Set(cur);
              if (next.has(secId)) next.delete(secId);
              else next.add(secId);
              return next;
            });
          const stars = sec.lessons.reduce((n, d) => n + (results[d.key]?.stars ?? 0), 0);
          const foldBar = finished ? (
            <button type="button" className="path-fold" aria-expanded={!folded} onClick={toggleFold}>
              <Check size={16} strokeWidth={3} aria-hidden />
              <span>
                {sec.lessons.length} pelajaran selesai · {stars}/{sec.lessons.length * 3} bintang
              </span>
              <span className="path-fold-act">
                {folded ? "Lihat lagi" : "Lipat"}
                <ChevronDown size={16} aria-hidden />
              </span>
            </button>
          ) : null;

          if (sec.kind === "track") {
            const allDone = sec.lessons.every((d) => results[d.key]);
            return (
              <section key={sec.id} className="path-unit path-track" aria-labelledby={`pt-${sec.id}`} style={lifted}>
                <header className="path-banner" data-done={allDone || undefined}>
                  <span className="path-banner-icon path-banner-glyph" lang={lang.tts} aria-hidden>
                    {sec.glyph}
                  </span>
                  <div className="path-banner-text">
                    <span className="path-banner-kicker">{sec.kicker}</span>
                    <h2 id={`pt-${sec.id}`}>{sec.title}</h2>
                  </div>
                  <Link href={sec.more.href} className="path-banner-book" title={`${sec.more.label} lengkap`}>
                    <Table2 size={20} aria-hidden />
                    <span>{sec.more.label}</span>
                  </Link>
                </header>
                {foldBar}
                {folded ? null : nodes}
              </section>
            );
          }

          const { u, ui } = sec;
          // Jalur Cepat bicara tanpa kartu tata bahasa dan bacaan.
          const unitStories = talk ? [] : stories.filter((s) => s.after === ui);
          const unitGrammar = talk ? [] : (grammar[u.id] ?? []);
          const unitDone = (p.done[lang.slug]?.[u.id] ?? 0) >= PASS;
          return (
            <section key={u.id} className="path-unit" aria-labelledby={`pu-${u.id}`} style={lifted}>
              <header className="path-banner" data-done={unitDone || undefined}>
                <MorphBadge name={`unit-ikon-${u.id}`}>
                  <span className="path-banner-icon">
                    <UnitIcon id={u.id} size={26} />
                  </span>
                </MorphBadge>
                <div className="path-banner-text">
                  <span className="path-banner-kicker">
                    Unit {ui + 1} · {u.level}
                  </span>
                  <h2 id={`pu-${u.id}`}>
                    <MorphText name={`unit-${u.id}`}>{u.title}</MorphText>
                  </h2>
                </div>
                <Link href={`/bahasa/${lang.slug}/${u.id}/`} className="path-banner-book" title="Buku catatan unit: kosakata dan frasa">
                  <Notebook size={20} aria-hidden />
                  <span>Catatan</span>
                </Link>
              </header>
              {foldBar}
              {folded ? null : nodes}
              {(folded ? unitGrammar.filter((g) => (p.grammar?.[lang.slug]?.[g.id]?.best ?? 0) < PASS) : unitGrammar).map((g) => {
                const best = p.grammar?.[lang.slug]?.[g.id]?.best ?? 0;
                const ok = best >= PASS;
                return (
                  <Link
                    key={g.id}
                    href={`/bahasa/${lang.slug}/tata-bahasa/latihan/?t=${g.id}&dari=jalur`}
                    className="path-story path-grammar"
                    data-done={ok || undefined}
                    style={{ "--off": `${OFFSETS[step++ % OFFSETS.length]}px` } as React.CSSProperties}
                  >
                    <span className="path-story-icon">{ok ? <Check size={26} strokeWidth={3} aria-hidden /> : <Puzzle size={26} aria-hidden />}</span>
                    <span>
                      <span className="tiny">Tata bahasa{ok ? " · selesai" : ""}</span>
                      <strong>{g.title}</strong>
                    </span>
                  </Link>
                );
              })}
              {(folded ? unitStories.filter((st) => (p.reads[lang.slug]?.[st.id] ?? 0) < PASS) : unitStories).map((story) => {
                const read = (p.reads[lang.slug]?.[story.id] ?? 0) >= PASS;
                return (
                  <Link key={story.id} href={`/bahasa/${lang.slug}/bacaan/?cerita=${story.id}`} className="path-story" data-done={read || undefined} style={{ "--off": `${OFFSETS[step++ % OFFSETS.length]}px` } as React.CSSProperties}>
                    <span className="path-story-icon">
                      {read ? <Check size={26} strokeWidth={3} aria-hidden /> : <BookOpenText size={26} aria-hidden />}
                    </span>
                    <span>
                      <span className="tiny">
                        {story.dialog ? "Dialog" : "Cerita"} {story.level}
                        {read ? " · selesai" : ""}
                      </span>
                      <strong>{story.title}</strong>
                    </span>
                  </Link>
                );
              })}
            </section>
          );
        })}
        <div className="path-end">
          <TuuSprite mood="proud" size={110} />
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
                  window.scrollTo({ top: 0, behavior: "smooth" });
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
