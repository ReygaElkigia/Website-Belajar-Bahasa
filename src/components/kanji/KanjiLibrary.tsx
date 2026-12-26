"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, Layers, Search, Shuffle, Target } from "lucide-react";
import type { KanjiGroup } from "@/data/kanji/groups";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import { Fill } from "@/components/progress/Fill";
import { VoiceNotice } from "@/components/VoiceNotice";
import { isKnown, useKanjiScores, type KanjiLevel, type KanjiRow } from "@/lib/kanji";
import { KanjiDeck } from "./KanjiDeck";
import { KanjiQuiz } from "./KanjiQuiz";
import { KanjiStage, TTS } from "./KanjiStage";
import { toKan, useDetails, type Kan } from "./kan";

/** ?kelompok=<id kelompok>, ?kelompok=<kanji> (kelompoknya, langsung di kanji itu), atau ?kelompok=kuis. */
const PARAM = "kelompok";
const QUIZ = "kuis";

interface Props {
  level: KanjiLevel;
  label: string;
  rows: KanjiRow[];
  groups: KanjiGroup[];
  /** Kelompoknya bertema (N5, N4) atau hanya urutan daftar. */
  themed: boolean;
  /** Kepala halaman, hanya di rak kelompok. */
  hero: React.ReactNode;
}

/** Kanji satu tingkat: rak kelompok kecil, dan ruang satu kelompok lewat ?kelompok=<id>. */
export function KanjiLibrary(props: Props) {
  const all = useMemo(() => props.rows.map(toKan), [props.rows]);
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <Shelf {...props} all={all} still />
          {/* Tanpa JavaScript kelompok tidak bisa dibuka satu per satu, jadi semua artinya ditampilkan. */}
          <noscript>
            {props.groups.map((g) => (
              <section key={g.id} className="wrap">
                <h2>{g.title}</h2>
                <ul>
                  {g.at.map((i) => (
                    <li key={i}>
                      <span lang="ja">{all[i].k}</span>: {all[i].m.join(", ")}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </noscript>
        </>
      }
    >
      <Room {...props} all={all} />
    </Suspense>
  );
}

type View = "kelompok" | "belum" | "hafal";
type Inner = Props & { all: Kan[] };

function Shelf({ label, groups, themed, all, still }: Inner & { still?: boolean }) {
  const scores = useKanjiScores();
  const [view, setView] = useState<View>("kelompok");
  const [query, setQuery] = useState("");
  const known = (x: Kan) => isKnown(scores, x.k);
  const count = (g: KanjiGroup) => g.at.filter((i) => known(all[i])).length;
  const done = all.filter(known).length;
  // Lanjutkan kelompok yang sudah dimulai; kalau tidak ada, yang pertama belum selesai.
  const open = groups.filter((g) => count(g) < g.at.length);
  const go = open.find((g) => count(g) > 0) ?? open[0];

  const q = query.trim().toLowerCase();
  const shown = all.filter((x) => view === "kelompok" || (view === "hafal") === known(x)).filter((x) => !q || q.includes(x.k) || x.m.some((m) => m.toLowerCase().includes(q)));

  return (
    <section className="section" aria-label={`Kanji ${label}`}>
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done.toLocaleString("id-ID")}</strong> dari {all.length.toLocaleString("id-ID")} kanji hafal
            </p>
            <Fill value={done} max={all.length} />
          </div>
          {go && (
            <RoomLink param={PARAM} id={go.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon kh-glyph" lang="ja" aria-hidden>
                {all[go.at[0]].k}
              </span>
              <span className="cg-quick-body">
                <strong>{go.title}</strong>
                <span className="small">{count(go) ? `Lanjutkan, tinggal ${go.at.length - count(go)} kanji lagi` : `${done ? "Kelompok berikutnya" : "Mulai dari sini"} · ${go.at.length} kanji`}</span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
        </div>

        <div className="wt-tools">
          <div className="seg" role="radiogroup" aria-label="Tampilkan">
            {(["kelompok", "belum", "hafal"] as View[]).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)}>
                {v === "kelompok" ? "Kelompok" : v === "belum" ? "Belum hafal" : "Hafal"}
              </button>
            ))}
          </div>
          <label className="kj-search">
            <Search size={16} aria-hidden />
            <span className="sr-only">Cari kanji atau arti</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari arti, mis. air" />
          </label>
          <RoomLink param={PARAM} id={QUIZ} className="btn">
            <Shuffle size={16} aria-hidden /> Kuis campuran
          </RoomLink>
        </div>

        {view === "kelompok" && !q ? (
          <>
            {!themed && <p className="small muted kh-order">Diurutkan dari kanji yang paling sering muncul di koran.</p>}
            <ol className="wt-list">
              {groups.map((g) => {
                const n = count(g);
                const full = n === g.at.length;
                return (
                  <li key={g.id}>
                    <RoomLink param={PARAM} id={g.id} className="wt-card">
                      <span className="wt-icon kh-glyph" lang="ja" data-full={full || undefined} aria-hidden>
                        {full ? <Check size={22} strokeWidth={3} /> : all[g.at[0]].k}
                      </span>
                      <span className="wt-body">
                        <strong>{still ? g.title : <MorphText name={`kanji-${g.id}`}>{g.title}</MorphText>}</strong>
                        <span className="kh-peek" lang="ja" aria-hidden>
                          {g.at.slice(1, 8).map((i) => all[i].k).join("")}
                        </span>
                        <span className="wt-meter" data-full={full || undefined}>
                          <i aria-hidden>
                            <b style={{ width: `${(n / g.at.length) * 100}%` }} />
                          </i>
                          <span>
                            {n}/{g.at.length} hafal
                          </span>
                        </span>
                      </span>
                    </RoomLink>
                  </li>
                );
              })}
            </ol>
          </>
        ) : shown.length ? (
          <>
            <p className="small muted" role="status">
              {shown.length.toLocaleString("id-ID")} kanji
            </p>
            <ul className="kh-grid">
              {shown.map((x) => (
                <li key={x.k}>
                  <RoomLink param={PARAM} id={x.k} className="kh-tile">
                    <span lang="ja">{x.k}</span>
                    <small>{x.m[0]}</small>
                    {known(x) && <Check size={14} strokeWidth={3} aria-label="Hafal" />}
                  </RoomLink>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="kj-empty muted">{!q && view === "hafal" ? "Belum ada kanji yang hafal. Buka satu kelompok dan pelajari kanjinya." : "Tidak ada kanji yang cocok."}</p>
        )}
      </div>
    </section>
  );
}

function Room(props: Inner) {
  const { level, label, groups, all, hero } = props;
  const ids = useMemo(() => [QUIZ, ...groups.map((g) => g.id), ...all.map((x) => x.k)], [groups, all]);
  const nameOf = (id: string) => {
    if (id === QUIZ) return "Kuis campuran";
    const x = all.find((x) => x.k === id);
    return x ? `${x.k}, ${x.m.join(", ")}` : (groups.find((g) => g.id === id)?.title ?? "");
  };
  const { open, title } = useRoom(PARAM, ids, (id) => `${nameOf(id)} (kanji ${label}) | Tutur`);
  // Soal acak dan tumpukan kartu baru digambar di peramban.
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
      <ArrowLeft size={18} aria-hidden /> Kanji {label}
    </RoomLink>
  );

  if (open === QUIZ)
    return (
      <article className="wrap reading-wrap story gt" key={QUIZ}>
        {back}
        <header className="gt-head">
          <h1 ref={title} tabIndex={-1}>
            Kuis campuran
          </h1>
          <p className="gt-body">Sepuluh kanji acak dari seluruh {label}. Yang belum hafal didahulukan.</p>
        </header>
        <VoiceNotice tts={TTS} name="Jepang" />
        {live && (
          <KanjiQuiz
            level={level}
            list={all}
            pool={all}
            link={openKanji}
            after={(main) => (
              <RoomLink param={PARAM} id={null} className={main ? "btn btn-primary" : "btn"}>
                Kembali ke daftar kelompok
              </RoomLink>
            )}
          />
        )}
      </article>
    );

  const group = groups.find((g) => g.id === open) ?? groups.find((g) => g.at.some((i) => all[i].k === open))!;
  return <GroupRoom key={open} {...props} group={group} start={Math.max(0, group.at.findIndex((i) => all[i].k === open))} titleRef={title} back={back} live={live} />;
}

const openKanji = (x: Kan, body: React.ReactNode) => (
  <RoomLink param={PARAM} id={x.k} className="lq-mini wq-mini">
    {body}
  </RoomLink>
);

type Tab = "pelajari" | "kartu" | "kuis";
const TABS: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: "pelajari", label: "Pelajari", icon: BookOpen },
  { id: "kartu", label: "Kartu", icon: Layers },
  { id: "kuis", label: "Kuis", icon: Target },
];

function GroupRoom({ level, all, groups, group, start, titleRef, back, live }: Inner & { group: KanjiGroup; start: number; titleRef: React.RefObject<HTMLHeadingElement | null>; back: React.ReactNode; live: boolean }) {
  const scores = useKanjiScores();
  const [tab, setTab] = useState<Tab>("pelajari");
  const [at, setAt] = useState(start);
  const mine = useMemo(() => group.at.map((i) => all[i]), [all, group]);
  const { details, failed, retry } = useDetails(level, mine);
  const known = mine.filter((x) => isKnown(scores, x.k)).length;
  const next = groups[groups.indexOf(group) + 1];
  const toTab = (t: Tab) => {
    setTab(t);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <article className="wrap reading-wrap story gt kh-room">
      {back}
      <header className="wt-head">
        <span className="wt-icon kh-glyph" lang="ja" data-full={known === mine.length || undefined} aria-hidden>
          {mine[0].k}
        </span>
        <div>
          <h1 ref={titleRef} tabIndex={-1}>
            <MorphText name={`kanji-${group.id}`}>{group.title}</MorphText>
          </h1>
          <p className="small">
            <strong>{known}</strong> dari {mine.length} kanji hafal
          </p>
        </div>
        <Fill value={known} max={mine.length} />
      </header>

      <div className="seg wt-tabs" role="radiogroup" aria-label="Cara belajar">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={tab === t.id} onClick={() => setTab(t.id)}>
            <t.icon size={16} aria-hidden /> {t.label}
          </button>
        ))}
      </div>

      <VoiceNotice tts={TTS} name="Jepang" />

      {tab === "pelajari" && <KanjiStage list={mine} at={at} onMove={setAt} details={details} failed={failed} retry={retry} onEnd={() => toTab("kartu")} />}
      {live && tab === "kartu" && (
        <KanjiDeck
          list={mine}
          details={details}
          after={
            <button type="button" className="btn btn-primary" onClick={() => toTab("kuis")}>
              <Target size={16} aria-hidden /> Uji dengan kuis
            </button>
          }
        />
      )}
      {live && tab === "kuis" && (
        <KanjiQuiz
          level={level}
          list={mine}
          pool={all}
          link={(x, body) => (
            <button
              type="button"
              className="lq-mini wq-mini"
              onClick={() => {
                setAt(mine.indexOf(x));
                toTab("pelajari");
              }}
            >
              {body}
            </button>
          )}
          after={
            next &&
            ((main) => (
              <RoomLink param={PARAM} id={next.id} className={main ? "btn btn-primary" : "btn"}>
                Kelompok berikutnya <ArrowRight size={16} aria-hidden />
              </RoomLink>
            ))
          }
        />
      )}

      {next && (
        <RoomLink param={PARAM} id={next.id} className="story-next">
          <span>
            <span className="small">Kelompok berikutnya</span>
            <strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} aria-hidden />
        </RoomLink>
      )}
    </article>
  );
}
