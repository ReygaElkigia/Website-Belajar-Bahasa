"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, List, Search, Shuffle, Target } from "lucide-react";
import { UnitIcon } from "@/components/UnitIcon";
import { VoiceNotice } from "@/components/VoiceNotice";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import { Fill } from "@/components/progress/Fill";
import type { Kalimat } from "@/lib/kalimat";
import { useSentencesDone } from "@/lib/sentenceScores";
import type { StoryHit, StoryWords } from "@/lib/storyWords";
import { SentenceQuiz } from "./SentenceQuiz";
import { SentenceRows } from "./SentenceRows";
import type { SentenceCtx, SentenceUnit } from "./sentences";

const PARAM = "unit";
/** Latihan campuran satu tingkat. */
const MIX = "semua";
/** Paling banyak hasil pencarian yang ditampilkan. */
const FOUND_MAX = 40;

interface Props {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
  units: SentenceUnit[];
  /** Kata kamus per unit; kunci `hits` = id unit, baris = urutan kalimat. */
  words: StoryWords;
  /** Kepala halaman, hanya di rak unit. */
  hero: React.ReactNode;
}

/** Kalimat nyata satu bahasa: rak unit, dan ruang satu unit lewat ?unit=<id>. */
export function SentenceLibrary(props: Props) {
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <Shelf {...props} still />
          {/* Tanpa JavaScript unit tidak bisa dibuka satu per satu, jadi semua kalimatnya ditampilkan. */}
          <noscript>
            {props.units.map((u) => (
              <section key={u.id} className="wrap">
                <h2>{u.title}</h2>
                <ul>
                  {u.list.map((s) => (
                    <li key={s.id}>
                      <span lang={props.tts}>{s.t}</span>: {s.ind}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </noscript>
        </>
      }
    >
      <Room {...props} />
    </Suspense>
  );
}

function useCtx({ slug, name, tts, dir, units, words }: Props): SentenceCtx {
  return useMemo(() => {
    const hits = new Map<number, StoryHit[]>();
    for (const u of units)
      for (const h of words.hits[u.id] ?? []) {
        const id = u.list[h[0]].id;
        hits.set(id, [...(hits.get(id) ?? []), h]);
      }
    return { slug, name, tts, dir, hits, gloss: words.gloss };
  }, [slug, name, tts, dir, units, words]);
}

/** Unit yang sudah dimulai tapi belum selesai; kalau tidak ada, unit pertama yang belum selesai. */
function nextUnit(units: SentenceUnit[], count: (u: SentenceUnit) => number) {
  const open = units.filter((u) => count(u) < u.list.length);
  return open.find((u) => count(u) > 0) ?? open[0];
}

function useCount(slug: string) {
  const done = useSentencesDone(slug);
  return useMemo(() => {
    const set = new Set(done);
    return (list: Kalimat[]) => list.filter((s) => set.has(s.id)).length;
  }, [done]);
}

function Shelf(props: Props & { still?: boolean }) {
  const { slug, units, tts, dir, still } = props;
  const ctx = useCtx(props);
  const count = useCount(slug);
  const [query, setQuery] = useState("");
  const all = useMemo(() => units.flatMap((u) => u.list), [units]);
  const total = count(all);
  const go = nextUnit(units, (u) => count(u.list));
  const levels = [...new Set(units.map((u) => u.level))];
  const q = query.trim().toLowerCase();
  const found = q ? all.filter((s) => [s.t, s.ind, s.r ?? ""].some((x) => x.toLowerCase().includes(q))) : [];

  return (
    <section className="section" aria-label="Kalimat per unit">
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{total}</strong> dari {all.length} kalimat sudah kamu jawab benar
            </p>
            <Fill value={total} max={all.length} />
          </div>
          {go && (
            <RoomLink param={PARAM} id={go.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <UnitIcon id={go.id} size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{go.title}</strong>
                <span className="small">
                  {count(go.list) ? `Lanjutkan, tinggal ${go.list.length - count(go.list)} kalimat lagi` : `${total ? "Unit berikutnya" : "Mulai dari sini"} · ${go.list.length} kalimat`}
                </span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
          <nav className="hb-nav" aria-label="Lompat ke tingkat">
            {levels.map((lv) => (
              <a key={lv} className="chip" href={`#kalimat-${lv}`} onClick={() => setQuery("")}>
                {lv}
              </a>
            ))}
          </nav>
        </div>

        <div className="wt-tools">
          <label className="kj-search">
            <Search size={16} aria-hidden />
            <span className="sr-only">Cari kalimat atau arti</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari kalimat atau arti" />
          </label>
          <RoomLink param={PARAM} id={MIX} className="btn">
            <Shuffle size={16} aria-hidden /> Latihan campuran
          </RoomLink>
        </div>

        {q ? (
          found.length ? (
            <>
              <p className="small muted" role="status">
                {found.length} kalimat{found.length > FOUND_MAX && `, ${FOUND_MAX} pertama ditampilkan`}
              </p>
              <SentenceRows key={q} ctx={ctx} list={found.slice(0, FOUND_MAX)} />
            </>
          ) : (
            <p className="kj-empty muted" role="status">
              Tidak ada kalimat yang cocok.
            </p>
          )
        ) : (
          levels.map((lv) => {
            const mine = units.filter((u) => u.level === lv);
            const sum = mine.flatMap((u) => u.list);
            const n = count(sum);
            return (
              <section key={lv} id={`kalimat-${lv}`} className="shelf-level">
                <h2>
                  Tingkat {lv}
                  <span className="hb-count" data-full={n === sum.length || undefined}>
                    {n}/{sum.length} kalimat
                  </span>
                </h2>
                <ul className="wt-list">
                  {mine.map((u) => {
                    const n = count(u.list);
                    const full = n === u.list.length;
                    return (
                      <li key={u.id}>
                        <RoomLink param={PARAM} id={u.id} className="wt-card">
                          <span className="wt-icon" data-full={full || undefined} aria-hidden>
                            {full ? <Check size={22} strokeWidth={3} /> : <UnitIcon id={u.id} size={22} />}
                          </span>
                          <span className="wt-body">
                            <strong>{still ? u.title : <MorphText name={`kalimat-${u.id}`}>{u.title}</MorphText>}</strong>
                            <span className="gm-peek" lang={tts} dir={dir}>
                              {u.list[0].t}
                            </span>
                            <span className="wt-meter" data-full={full || undefined}>
                              <i aria-hidden>
                                <b style={{ width: `${(n / u.list.length) * 100}%` }} />
                              </i>
                              <span>
                                {n}/{u.list.length} benar
                              </span>
                            </span>
                          </span>
                        </RoomLink>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })
        )}
      </div>
    </section>
  );
}

function Room(props: Props) {
  const { slug, name, tts, units, hero } = props;
  const ctx = useCtx(props);
  const { open, title } = useRoom(PARAM, [MIX, ...units.map((u) => u.id)], (id) => `${id === MIX ? "Latihan campuran" : units.find((u) => u.id === id)?.title} (kalimat bahasa ${name}) | Tutur`);
  const unit = units.find((u) => u.id === open);
  // Soal acak baru digambar di peramban.
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);

  if (!open)
    return (
      <>
        {hero}
        <Shelf {...props} />
      </>
    );

  const back = (
    <RoomLink param={PARAM} id={null} className="story-back">
      <ArrowLeft size={18} aria-hidden /> Semua kalimat
    </RoomLink>
  );

  if (!unit)
    return (
      <article className="wrap reading-wrap story gt" key={open}>
        {back}
        <header className="gt-head">
          <h1 ref={title} tabIndex={-1}>
            Latihan campuran
          </h1>
          <p className="gt-body">Kalimat acak dari semua unit di satu tingkat. Yang belum pernah kamu jawab benar didahulukan.</p>
        </header>
        <VoiceNotice tts={tts} name={name} />
        {live && <Mix ctx={ctx} units={units} />}
      </article>
    );

  return <UnitRoom key={unit.id} ctx={ctx} units={units} unit={unit} titleRef={title} back={back} live={live} />;
}

function Mix({ ctx, units }: { ctx: SentenceCtx; units: SentenceUnit[] }) {
  const count = useCount(ctx.slug);
  const levels = [...new Set(units.map((u) => u.level))];
  const all = useMemo(() => units.flatMap((u) => u.list), [units]);
  const [level, setLevel] = useState(() => nextUnit(units, (u) => count(u.list))?.level ?? levels[0]);
  const list = useMemo(() => units.filter((u) => u.level === level).flatMap((u) => u.list), [units, level]);
  return (
    <>
      <div className="chips" role="radiogroup" aria-label="Tingkat">
        {levels.map((lv) => (
          <button key={lv} type="button" role="radio" className="chip" aria-checked={level === lv} aria-pressed={level === lv} onClick={() => setLevel(lv)}>
            {lv}
          </button>
        ))}
      </div>
      <SentenceQuiz
        key={level}
        ctx={ctx}
        list={list}
        all={all}
        after={(main) => (
          <RoomLink param={PARAM} id={null} className={main ? "btn btn-primary" : "btn"}>
            Kembali ke daftar unit
          </RoomLink>
        )}
      />
    </>
  );
}

type Tab = "baca" | "latihan";

function UnitRoom({ ctx, units, unit, titleRef, back, live }: { ctx: SentenceCtx; units: SentenceUnit[]; unit: SentenceUnit; titleRef: React.RefObject<HTMLHeadingElement | null>; back: React.ReactNode; live: boolean }) {
  const count = useCount(ctx.slug);
  // Tombol "Latih kalimat unit ini" di halaman unit langsung membuka latihannya.
  const straight = useSearchParams().has("latih");
  const [tab, setTab] = useState<Tab>(straight ? "latihan" : "baca");
  const all = useMemo(() => units.flatMap((u) => u.list), [units]);
  const n = count(unit.list);
  const total = unit.list.length;
  const next = units[units.indexOf(unit) + 1];
  return (
    <article className="wrap reading-wrap story gt">
      {back}
      <header className="wt-head">
        <span className="wt-icon" data-full={n === total || undefined} aria-hidden>
          <UnitIcon id={unit.id} size={26} />
        </span>
        <div>
          <h1 ref={titleRef} tabIndex={-1}>
            <MorphText name={`kalimat-${unit.id}`}>{unit.title}</MorphText>
          </h1>
          <p className="small">
            {unit.level} · <strong>{n}</strong> dari {total} kalimat pernah kamu jawab benar
          </p>
        </div>
        <Fill value={n} max={total} />
      </header>

      <div className="seg wt-tabs ks-tabs" role="radiogroup" aria-label="Cara belajar">
        <button type="button" role="radio" aria-checked={tab === "baca"} onClick={() => setTab("baca")}>
          <List size={16} aria-hidden /> Baca dan dengar
        </button>
        <button type="button" role="radio" aria-checked={tab === "latihan"} onClick={() => setTab("latihan")}>
          <Target size={16} aria-hidden /> Latihan
        </button>
      </div>

      <VoiceNotice tts={ctx.tts} name={ctx.name} />

      {tab === "baca" ? (
        <>
          <SentenceRows ctx={ctx} list={unit.list} tools />
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setTab("latihan");
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            >
              <Target size={16} aria-hidden /> Latih kalimat ini
            </button>
          </div>
        </>
      ) : (
        live && (
          <SentenceQuiz
            ctx={ctx}
            list={unit.list}
            all={all}
            after={
              next &&
              ((main) => (
                <RoomLink param={PARAM} id={next.id} className={main ? "btn btn-primary" : "btn"}>
                  Unit berikutnya <ArrowRight size={16} aria-hidden />
                </RoomLink>
              ))
            }
          />
        )
      )}

      {next && (
        <RoomLink param={PARAM} id={next.id} className="story-next">
          <span>
            <span className="small">Unit berikutnya</span>
            <strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} aria-hidden />
        </RoomLink>
      )}
    </article>
  );
}
