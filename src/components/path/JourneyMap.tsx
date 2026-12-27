"use client";

import Link from "@/components/Link";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, BookOpen, BookOpenText, Check, GraduationCap, Lock, MessageCircle, MessagesSquare, Mic, Notebook, PenLine, Play, Puzzle, RotateCcw, Star, Table2, Timer, Trophy, type LucideIcon } from "lucide-react";
import { MorphBadge, MorphText } from "@/components/fx/Morph";
import { UnitIcon } from "@/components/UnitIcon";
import { burst, calm } from "@/components/lesson/lessonFx";
import { fmtDuration, PASS, type ProgressState } from "@/lib/progress";
import type { NodeState, PathLesson, PathSection } from "@/lib/pathPlan";
import { sfx } from "@/lib/sfx";
import { TuuSprite } from "../companion/TuuSprite";
import { MapDecor } from "./MapDecor";

interface UnitInfo {
  id: string;
  title: string;
  level: string;
  words: number;
}
export type Story = { after: number; id: string; title: string; level: string; dialog?: boolean };

interface Props {
  lang: { slug: string; name: string; tts: string };
  sections: PathSection<UnitInfo>[];
  stateOf: (key: string) => NodeState;
  p: ProgressState;
  mounted: boolean;
  /** Pelajaran yang baru saja selesai (dari alamat). */
  just: string | null;
  talk: boolean;
  stories: Story[];
  grammar: Record<string, { id: string; title: string }[]>;
}

const KIND: Record<PathLesson["icon"], { icon: LucideIcon; label: string }> = {
  book: { icon: BookOpen, label: "Kata" },
  chat: { icon: MessageCircle, label: "Frasa" },
  talk: { icon: MessagesSquare, label: "Percakapan" },
  free: { icon: Mic, label: "Bicara bebas" },
  trophy: { icon: Trophy, label: "Tantangan" },
  glyph: { icon: Table2, label: "Mengenal huruf" },
  write: { icon: PenLine, label: "Menulis" },
  puzzle: { icon: Puzzle, label: "Menyusun kalimat" },
  teach: { icon: GraduationCap, label: "Penjelasan Ikana" },
};

const idOf = (sec: PathSection<UnitInfo>) => (sec.kind === "track" ? sec.id : sec.u.id);
const titleOf = (sec: PathSection<UnitInfo>) => (sec.kind === "track" ? sec.title : sec.u.title);

/** Jalan berliku antarperhentian. Bagian berwarna mengikuti kemajuan perhentian di atasnya. */
function Road({ from, end, tall, done, slug, at }: { from: "left" | "right"; end?: boolean; /** Lebih panjang: Ikana berdiri di ujungnya. */ tall?: boolean; done: number; slug: string; at: number }) {
  const a = from === "left" ? 16 : 84;
  const b = end ? 50 : 100 - a;
  const d = `M${a} 0 C${a} 62 ${b} 38 ${b} 100`;
  return (
    <div className="jl-road" data-from={from} data-tall={tall || undefined} aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="jl-road-edge" d={d} />
        <path className="jl-road-base" d={d} />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="jl-road-done" style={{ clipPath: `inset(-4px 0 ${100 - done * 100}% 0)` }}>
        <path className="jl-road-fill" d={d} />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="jl-road-line" d={d} />
      </svg>
      <MapDecor slug={slug} at={at} />
    </div>
  );
}

/** Cincin kemajuan di sekeliling ikon perhentian. */
function Ring({ value }: { value: number }) {
  return (
    <svg className="jl-ring" viewBox="0 0 100 100" aria-hidden>
      <circle cx="50" cy="50" r="45" />
      <circle cx="50" cy="50" r="45" pathLength={100} strokeDasharray={`${value * 100} 200`} data-fill />
    </svg>
  );
}

/**
 * Peta perjalanan satu tingkat. Tiap bagian (huruf, unit, kanji) adalah satu
 * perhentian; ketuk untuk membuka pelajarannya di tempat. Hanya satu yang
 * terbuka, mula-mula perhentian tempat pengguna berada.
 */
export function JourneyMap({ lang, sections, stateOf, p, mounted, just, talk, stories, grammar }: Props) {
  const results = p.path[lang.slug] ?? {};
  const uid = useId();
  const here = sections.findIndex((s) => s.lessons.some((d) => stateOf(d.key) === "current"));
  /** undefined = belum memilih: perhentian sekarang yang terbuka. */
  const [chosen, setChosen] = useState<string | null | undefined>(undefined);
  const [picked, setPicked] = useState<string | null>(null);
  /** Pelajaran yang baru selesai; tetap diingat setelah alamatnya dibersihkan. */
  const [fresh, setFresh] = useState<string | null>(just);
  /** Selama true, kemajuan pelajaran baru itu belum dihitung supaya jalannya terlihat terisi. */
  const [lag, setLag] = useState(!!just);
  const [away, setAway] = useState<"up" | "down" | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const jump = useRef<string | null>(null);

  const freshSec = fresh ? sections.find((s) => s.lessons.some((d) => d.key === fresh)) : undefined;
  const complete = (s: PathSection<UnitInfo>) => s.lessons.every((d) => results[d.key]);
  /** Perhentian yang tamat berkat pelajaran barusan. */
  const party = mounted && freshSec && complete(freshSec) && (results[fresh!]?.times ?? 1) === 1 ? idOf(freshSec) : null;
  const openId = chosen === undefined ? (mounted && freshSec ? idOf(freshSec) : here >= 0 ? idOf(sections[here]) : null) : chosen;

  const stopEl = (id: string) => box.current?.querySelector<HTMLElement>(`[data-stop="${CSS.escape(id)}"]`);
  const goTo = (id: string) => {
    sfx.tap();
    setFresh(null);
    setPicked(null);
    setChosen(id);
    jump.current = id;
  };
  const toggle = (id: string) => {
    if (openId !== id) return goTo(id);
    sfx.tap();
    setChosen(null);
  };
  // Panel lama yang menutup menggeser halaman; jaga perhentian yang dibuka tetap di layar.
  useLayoutEffect(() => {
    if (!jump.current) return;
    const el = stopEl(jump.current);
    el?.querySelector<HTMLElement>(".jl-head")?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
    jump.current = null;
  }, [chosen]);

  // Kembali dari pelajaran: tampilkan perhentiannya, lalu isi jalannya.
  useEffect(() => {
    if (!mounted || !just || !freshSec) return;
    const id = idOf(freshSec);
    const a = window.setTimeout(() => stopEl(id)?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }), 500);
    const b = window.setTimeout(() => {
      setLag(false);
      if (party) {
        sfx.done();
        window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: 1.1 } }));
      } else burst(box.current?.querySelector("[data-just]"));
    }, 1300);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  // Tombol "Ke posisiku" muncul saat perhentian sekarang dan perhentian yang sedang dibuka di luar layar.
  const hereId = here >= 0 ? idOf(sections[here]) : null;
  useEffect(() => {
    const el = hereId ? stopEl(hereId) : null;
    if (!el) return setAway(null);
    const other = openId && openId !== hereId ? stopEl(openId) : null;
    const seen = new Map<Element, boolean>();
    let below = false;
    const tell = () => setAway([...seen.values()].some(Boolean) ? null : below ? "down" : "up");
    const view = new IntersectionObserver((rows) => (rows.forEach((e) => seen.set(e.target, e.isIntersecting)), tell()), { rootMargin: "-80px 0px -80px 0px" });
    // Batas atasnya dibuat sangat jauh: yang tidak kena berarti masih di bawah layar.
    const side = new IntersectionObserver((rows) => ((below = !rows[rows.length - 1].isIntersecting), tell()), { rootMargin: "100000px 0px -80px 0px" });
    view.observe(el);
    side.observe(el);
    if (other) view.observe(other);
    return () => (view.disconnect(), side.disconnect());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hereId, openId]);

  const looks = useMemo(() => sections.map((_, i) => (i % 2 ? "right" : "left") as "left" | "right"), [sections]);

  return (
    <div className="jl" ref={box}>
      <ol className="jl-map">
        {sections.map((sec, i) => {
          const id = idOf(sec);
          const side = looks[i];
          const total = sec.lessons.length;
          const done = sec.lessons.filter((d) => results[d.key]).length;
          const shownDone = lag && freshSec === sec && results[fresh!]?.times === 1 ? done - 1 : done;
          const full = total > 0 && done === total;
          const state = full ? "done" : i === here ? "here" : sec.lessons.some((d) => stateOf(d.key) !== "locked") ? "open" : "locked";
          const stars = sec.lessons.reduce((n, d) => n + (results[d.key]?.stars ?? 0), 0);
          const open = openId === id;
          const extra = extrasOf(sec, { lang: lang.slug, p, talk, stories, grammar });
          const left = extra.filter((x) => !x.ok).length;
          const next = sections[i + 1];
          return (
            <li key={id} className="jl-stop" data-stop={id} data-side={side} data-state={state} data-first={i === 0 || undefined} data-open={open || undefined}>
              {state === "here" && (
                <span className="jl-tuu" aria-hidden>
                  <TuuSprite mood={Object.keys(results).length ? "happy" : "wave"} size={78} live />
                </span>
              )}
              <h3 className="jl-title">
                <button type="button" className="jl-head" aria-expanded={open} aria-controls={open ? `${uid}-${id}` : undefined} onClick={() => toggle(id)}>
                  <span className="jl-badge">
                    <Ring value={total ? shownDone / total : 0} />
                    {sec.kind === "unit" ? (
                      <MorphBadge name={`unit-ikon-${id}`}>
                        <span className="jl-icon">
                          <UnitIcon id={id} size={32} />
                        </span>
                      </MorphBadge>
                    ) : (
                      <span className="jl-icon jl-glyph" lang={lang.tts}>
                        {sec.glyph}
                      </span>
                    )}
                    {(state === "done" || state === "locked") && <span className="jl-mark">{state === "done" ? <Check size={18} strokeWidth={3.5} aria-hidden /> : <Lock size={14} strokeWidth={2.6} aria-hidden />}</span>}
                  </span>
                  <span className="jl-label">
                    <span className="jl-kicker">{state === "here" ? `Kamu di sini${sec.kind === "unit" ? ` · Unit ${sec.ui + 1}` : ""}` : sec.kind === "track" ? sec.kicker : `Unit ${sec.ui + 1} · ${sec.u.level}`}</span>
                    <strong>{sec.kind === "unit" ? <MorphText name={`unit-${id}`}>{sec.u.title}</MorphText> : sec.title}</strong>
                    <span className="jl-meta">
                      {full ? (
                        <>
                          <Star size={14} fill="currentColor" aria-hidden /> {stars}/{total * 3}
                          <span className="sr-only"> bintang, selesai</span>
                          {left > 0 && ` · ${left} latihan tersisa`}
                        </>
                      ) : done || state === "here" ? (
                        `${done} dari ${total} pelajaran`
                      ) : (
                        `${total} pelajaran`
                      )}
                      {state === "locked" && <span className="sr-only">, belum terbuka</span>}
                    </span>
                  </span>
                </button>
              </h3>
              {open && (
                <div className="jl-panel" id={`${uid}-${id}`} role="region" aria-label={titleOf(sec)}>
                  {party === id && (
                    <div className="jl-party" role="status">
                      <Trophy size={30} aria-hidden />
                      <div>
                        <strong>{titleOf(sec)} tamat!</strong>
                        <span className="small">
                          {total} pelajaran, {stars} dari {total * 3} bintang.
                        </span>
                      </div>
                      {here >= 0 && (
                        <button type="button" className="btn btn-primary" onClick={() => goTo(idOf(sections[here]))}>
                          Lanjut: {titleOf(sections[here])} <ArrowRight size={16} aria-hidden />
                        </button>
                      )}
                    </div>
                  )}
                  <Lessons sec={sec} results={results} stateOf={stateOf} tts={lang.tts} just={fresh} picked={picked} onPick={setPicked} toHere={hereId ? () => goTo(hereId) : undefined} />
                  {extra.length > 0 && (
                    <div className="jl-extra">
                      <h4>Latihan tambahan</h4>
                      <ul>
                        {extra.map((x) => (
                          <li key={x.href}>
                            <Link href={x.href} data-done={x.ok || undefined}>
                              <span className="jl-extra-icon">{x.ok ? <Check size={18} strokeWidth={3} aria-hidden /> : x.kind === "Tata bahasa" ? <Puzzle size={18} aria-hidden /> : <BookOpenText size={18} aria-hidden />}</span>
                              <span>
                                <span className="tiny">
                                  {x.kind}
                                  {x.ok ? " · selesai" : ""}
                                </span>
                                <strong>{x.title}</strong>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <Link className="jl-more" href={sec.kind === "track" ? sec.more.href : `/bahasa/${lang.slug}/${id}/`}>
                    {sec.kind === "track" ? <Table2 size={18} aria-hidden /> : <Notebook size={18} aria-hidden />}
                    {sec.kind === "track" ? `${sec.more.label} lengkap` : `Catatan unit: ${sec.u.words} kata`}
                  </Link>
                </div>
              )}
              <Road from={side} end={!next} tall={i + 1 === here} done={total ? shownDone / total : 0} slug={lang.slug} at={i} />
            </li>
          );
        })}
      </ol>
      {hereId && (
        <button type="button" className="jl-here" data-on={away || undefined} tabIndex={away ? undefined : -1} aria-hidden={!away} onClick={() => goTo(hereId)}>
          {away === "up" ? <ArrowUp size={18} aria-hidden /> : <ArrowDown size={18} aria-hidden />} Ke posisiku
        </button>
      )}
    </div>
  );
}

/** Latihan tata bahasa dan bacaan yang menempel pada satu unit. */
function extrasOf(sec: PathSection<UnitInfo>, { lang, p, talk, stories, grammar }: { lang: string; p: ProgressState; talk: boolean; stories: Story[]; grammar: Props["grammar"] }) {
  // Jalur Cepat bicara tanpa tata bahasa dan bacaan.
  if (sec.kind !== "unit" || talk) return [];
  return [
    ...(grammar[sec.u.id] ?? []).map((g) => ({ kind: "Tata bahasa", title: g.title, href: `/bahasa/${lang}/tata-bahasa/latihan/?t=${g.id}&dari=jalur`, ok: (p.grammar?.[lang]?.[g.id]?.best ?? 0) >= PASS })),
    ...stories.filter((s) => s.after === sec.ui).map((s) => ({ kind: `${s.dialog ? "Dialog" : "Cerita"} ${s.level}`, title: s.title, href: `/bahasa/${lang}/bacaan/?cerita=${s.id}`, ok: (p.reads[lang]?.[s.id] ?? 0) >= PASS })),
  ];
}

/** Langkah-langkah di dalam satu perhentian, dan keterangan langkah yang dipilih. */
function Lessons({
  sec,
  results,
  stateOf,
  tts,
  just,
  picked,
  onPick,
  toHere,
}: {
  sec: PathSection<UnitInfo>;
  results: NonNullable<ProgressState["path"][string]>;
  stateOf: (key: string) => NodeState;
  tts: string;
  just: string | null;
  picked: string | null;
  onPick: (key: string) => void;
  toHere?: () => void;
}) {
  const list = sec.lessons;
  const sel = list.find((d) => d.key === picked) ?? list.find((d) => stateOf(d.key) === "current") ?? list.find((d) => stateOf(d.key) === "open") ?? list[0];
  if (!sel) return null;
  const st = stateOf(sel.key);
  const r = results[sel.key];
  const Kind = KIND[sel.icon].icon;
  return (
    <>
      <ol className="jl-steps" hidden={list.length < 2}>
        {list.map((d) => {
          const s = stateOf(d.key);
          const got = results[d.key];
          const Icon = KIND[d.icon].icon;
          return (
            <li key={d.key} data-past={s === "done" || undefined}>
              <button
                type="button"
                className="jl-step"
                data-state={s}
                data-just={just === d.key || undefined}
                aria-pressed={d === sel}
                aria-label={`${d.title}. ${s === "done" ? `Selesai, ${got?.stars} bintang` : s === "current" ? "Pelajaran berikutnya" : s === "open" ? "Terbuka" : "Belum terbuka"}`}
                onClick={() => (sfx.tap(), onPick(d.key))}
              >
                {d.icon === "glyph" ? <span lang={tts}>{d.face}</span> : <Icon size={24} strokeWidth={2.2} aria-hidden />}
                {s === "done" && <Check className="jl-tick" size={14} strokeWidth={4} aria-hidden />}
              </button>
              <span className="jl-stars" aria-hidden>
                {got && "★".repeat(got.stars)}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="jl-detail" data-state={st} data-long={(list.length > 8 && (st !== "done" || !!picked)) || undefined} aria-live="polite">
        <span className="jl-kind">
          <Kind size={16} aria-hidden /> {KIND[sel.icon].label} · {list.indexOf(sel) + 1} dari {list.length}
        </span>
        <strong>{sel.title}</strong>
        <p>{sel.about}</p>
        {r && (
          <p className="small jl-record">
            Terbaik {r.best}%{r.ms !== undefined && <> · <Timer size={14} aria-hidden /> {fmtDuration(r.ms)}</>} · {r.times}× dikerjakan
          </p>
        )}
        {st === "locked" ? (
          <div className="jl-locked">
            <span className="small">
              <Lock size={15} aria-hidden /> Terbuka setelah pelajaran sebelumnya selesai.
            </span>
            {toHere && (
              <button type="button" className="btn btn-sm" onClick={toHere}>
                Ke posisiku
              </button>
            )}
          </div>
        ) : (
          <Link className={st === "done" ? "btn" : "btn btn-primary btn-lg"} href={sel.href}>
            {st === "done" ? <RotateCcw size={18} aria-hidden /> : <Play size={20} aria-hidden />}
            {st === "done" ? "Ulangi" : `Mulai · +${sel.xp} XP`}
          </Link>
        )}
      </div>
    </>
  );
}
