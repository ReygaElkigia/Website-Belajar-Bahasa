"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Layers, List, RotateCcw, Search, Shuffle, Target } from "lucide-react";
import type { ListWord, WordTheme } from "@/data/wordlists/meta";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import { Fill } from "@/components/progress/Fill";
import { VoiceNotice } from "@/components/VoiceNotice";
import { useProgress } from "@/lib/progress";
import { isWordKnown, reviewId, scheduleWords, useWordScores, wordKey } from "@/lib/wordScores";
import { WordDeck } from "./WordDeck";
import { WordQuiz } from "./WordQuiz";
import { WordRows } from "./WordRows";
import { themeIcon } from "./themeIcon";
import { readingOf, toCard, type WordCtx } from "./words";

const PARAM = "tema";
/** Ruang selain tema: kuis campuran satu tingkat, dan ulangan kata yang jatuh tempo. */
const QUIZ = "kuis";
const REVIEW = "ulang";

const DAY = 86_400_000;
/** Paling banyak kata dalam satu sesi ulangan. */
const REVIEW_MAX = 20;

interface Props {
  ctx: WordCtx;
  words: ListWord[];
  themes: WordTheme[];
  /** Kepala halaman, hanya di rak tema. */
  hero: React.ReactNode;
}

const wordsOf = (words: ListWord[], t: WordTheme) => words.slice(t.from, t.from + t.n);

/** Kosakata satu tingkat: rak tema, dan ruang satu tema lewat ?tema=<id>. */
export function WordLibrary(props: Props) {
  const { ctx, words, themes, hero } = props;
  return (
    <Suspense
      fallback={
        <>
          {hero}
          <Shelf {...props} still due={0} next={null} />
          {/* Tanpa JavaScript tema tidak bisa dibuka satu per satu, jadi semua katanya ditampilkan. */}
          <noscript>
            {themes.map((t) => (
              <section key={t.id} className="wrap">
                <h2>{t.title}</h2>
                <ul>
                  {wordsOf(words, t).map((w) => (
                    <li key={w.w}>
                      <span lang={ctx.tts}>{w.w}</span> ({readingOf(w)}): {w.m}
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

/** "besok", "lusa", "dalam 5 hari": selisih hari kalender. */
function whenText(due: number, now: number) {
  const day = (t: number) => Math.floor((t - new Date(t).getTimezoneOffset() * 60_000) / DAY);
  const d = day(due) - day(now);
  if (d <= 0) return "hari ini";
  if (d === 1) return "besok";
  if (d === 2) return "lusa";
  return `dalam ${d} hari`;
}

type View = "tema" | "belum" | "hafal";

interface ShelfProps extends Props {
  still?: boolean;
  due: number;
  next: { at: number; n: number } | null;
}

function Shelf({ ctx, words, themes, due, next, still }: ShelfProps) {
  const scores = useWordScores();
  const [view, setView] = useState<View>("tema");
  const [query, setQuery] = useState("");
  const known = (w: ListWord) => isWordKnown(scores, wordKey(ctx.slug, w.w));
  const count = (t: WordTheme) => wordsOf(words, t).filter(known).length;
  const done = words.filter(known).length;
  // Lanjutkan tema yang sudah dimulai; kalau tidak ada, tema pertama yang belum selesai.
  const open = themes.filter((t) => count(t) < t.n);
  const go = open.find((t) => count(t) > 0) ?? open[0];
  const GoIcon = go && themeIcon(go.title);

  const q = query.trim().toLowerCase();
  const shown = words
    .filter((w) => view === "tema" || (view === "hafal") === known(w))
    .filter((w) => !q || [w.w, w.m, w.r ?? "", w.k ?? ""].some((s) => s.toLowerCase().includes(q)));

  return (
    <section className="section" aria-label={`Kosakata ${ctx.label}`}>
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done}</strong> dari {words.length} kata hafal
            </p>
            <Fill value={done} max={words.length} />
          </div>
          {go && (
            <RoomLink param={PARAM} id={go.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <GoIcon size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{go.title}</strong>
                <span className="small">{count(go) ? `Lanjutkan, tinggal ${go.n - count(go)} kata lagi` : `${done ? "Tema berikutnya" : "Mulai dari sini"} · ${go.n} kata`}</span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
          {due > 0 ? (
            <div className="wl-due" role="status">
              <RotateCcw size={20} aria-hidden />
              <p>
                <strong>{due} kata hafal</strong> waktunya diulang supaya tidak lupa.
              </p>
              <RoomLink param={PARAM} id={REVIEW} className="btn btn-primary btn-sm">
                Ulangi {Math.min(due, REVIEW_MAX)} kata
              </RoomLink>
            </div>
          ) : (
            next && (
              <p className="small muted wt-next">
                Ulangan berikutnya {whenText(next.at, Date.now())}: {next.n} kata.
              </p>
            )
          )}
        </div>

        <div className="wt-tools">
          <div className="seg" role="radiogroup" aria-label="Tampilkan">
            {(["tema", "belum", "hafal"] as View[]).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)}>
                {v === "tema" ? "Per tema" : v === "belum" ? "Belum hafal" : "Hafal"}
              </button>
            ))}
          </div>
          <label className="kj-search">
            <Search size={16} aria-hidden />
            <span className="sr-only">Cari kata atau arti</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari kata atau arti" />
          </label>
          <RoomLink param={PARAM} id={QUIZ} className="btn">
            <Shuffle size={16} aria-hidden /> Kuis campuran
          </RoomLink>
        </div>

        {view === "tema" && !q ? (
          <ol className="wt-list">
            {themes.map((t) => {
              const n = count(t);
              const full = n === t.n;
              const Icon = themeIcon(t.title);
              return (
                <li key={t.id}>
                  <RoomLink param={PARAM} id={t.id} className="wt-card">
                    <span className="wt-icon" data-full={full || undefined} aria-hidden>
                      {full ? <Check size={22} strokeWidth={3} /> : <Icon size={22} />}
                    </span>
                    <span className="wt-body">
                      <strong>{still ? t.title : <MorphText name={`tema-${t.id}`}>{t.title}</MorphText>}</strong>
                      <span className="gm-peek" lang={ctx.tts} dir={ctx.dir}>
                        {wordsOf(words, t)
                          .slice(0, 4)
                          .map((w) => w.w)
                          .join(ctx.dir === "rtl" ? "، " : ", ")}
                      </span>
                      <span className="wt-meter" data-full={full || undefined}>
                        <i aria-hidden>
                          <b style={{ width: `${(n / t.n) * 100}%` }} />
                        </i>
                        <span>
                          {n}/{t.n} hafal
                        </span>
                      </span>
                    </span>
                  </RoomLink>
                </li>
              );
            })}
          </ol>
        ) : shown.length ? (
          <>
            <p className="small muted" role="status">
              {shown.length} kata
            </p>
            <WordRows ctx={ctx} words={shown} />
          </>
        ) : (
          <p className="kj-empty muted">{!q && view === "hafal" ? "Belum ada kata yang hafal. Buka satu tema dan balik kartunya." : "Tidak ada kata yang cocok."}</p>
        )}
      </div>
    </section>
  );
}

function Room(props: Props) {
  const { ctx, words, themes, hero } = props;
  const { slug, name, label } = ctx;
  const scores = useWordScores();
  const boxes = useProgress().cards[slug];
  const titleOf = (id: string) => (id === QUIZ ? "Kuis campuran" : id === REVIEW ? "Ulangan" : themes.find((t) => t.id === id)?.title);
  const { open, title } = useRoom(PARAM, [QUIZ, REVIEW, ...themes.map((t) => t.id)], (id) => `${titleOf(id)} (kosakata ${name} ${label}) | Tutur`);
  const theme = themes.find((t) => t.id === open);
  // Soal acak dan tumpukan kartu baru digambar di peramban.
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);

  // Jadwal ulang kata di tingkat ini; waktunya dibaca lagi setiap berpindah ruang.
  const { due, next } = useMemo(() => {
    const now = Date.now();
    const due: ListWord[] = [];
    let next: { at: number; n: number } | null = null;
    for (const w of words) {
      const c = boxes?.[reviewId(w.w)];
      if (!c) continue;
      if (c.due <= now) due.push(w);
      else if (!next || c.due < next.at - DAY / 2) next = { at: c.due, n: 1 };
      else if (Math.abs(c.due - next.at) < DAY / 2) next.n++;
    }
    return { due, next };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boxes, words, open]);

  // Kata yang sudah hafal sebelum ada jadwal ulang ikut dijadwalkan.
  useEffect(() => {
    const missing = words.filter((w) => isWordKnown(scores, wordKey(slug, w.w)) && !boxes?.[reviewId(w.w)]);
    if (missing.length) scheduleWords(slug, missing.map((w) => toCard(ctx, w)));
  }, [scores, boxes, words, slug, ctx]);

  if (!open)
    return (
      <>
        {hero}
        <Shelf {...props} due={due.length} next={next} />
      </>
    );

  const back = (
    <RoomLink param={PARAM} id={null} className="story-back">
      <ArrowLeft size={18} aria-hidden /> Kosakata {label}
    </RoomLink>
  );

  if (!theme)
    return (
      <article className="wrap reading-wrap story gt" key={open}>
        {back}
        <header className="gt-head">
          <h1 ref={title} tabIndex={-1}>
            {open === QUIZ ? "Kuis campuran" : "Ulangan"}
          </h1>
          <p className="gt-body">{open === QUIZ ? `Sepuluh kata acak dari seluruh kosakata ${label}. Yang belum hafal didahulukan.` : "Kata yang sudah kamu hafal, ditanya lagi supaya tidak lupa."}</p>
        </header>
        <VoiceNotice tts={ctx.tts} name={name} />
        {live && (open === QUIZ ? <WordQuiz ctx={ctx} words={words} pool={words} after={backButton} /> : <Review ctx={ctx} due={due} pool={words} />)}
      </article>
    );

  return <ThemeRoom key={theme.id} {...props} theme={theme} titleRef={title} back={back} live={live} />;
}

const backButton = (main: boolean) => (
  <RoomLink param={PARAM} id={null} className={main ? "btn btn-primary" : "btn"}>
    Kembali ke daftar tema
  </RoomLink>
);

/** Isi ulangan dibekukan saat dibuka: kata yang sudah dijawab keluar dari daftar jatuh tempo. */
function Review({ ctx, due, pool }: { ctx: WordCtx; due: ListWord[]; pool: ListWord[] }) {
  const [words] = useState(() => due.slice(0, REVIEW_MAX));
  if (!words.length)
    return (
      <div className="lq lq-end">
        <h2>Belum ada yang perlu diulang</h2>
        <p>Kata yang kamu tandai hafal muncul lagi di sini setelah 1, 3, 7, lalu 16 hari.</p>
        <div className="btn-row lq-actions">{backButton(true)}</div>
      </div>
    );
  return <WordQuiz ctx={ctx} words={words} pool={pool} review after={backButton} />;
}

type Tab = "kartu" | "daftar" | "kuis";
const TABS: { id: Tab; label: string; icon: typeof List }[] = [
  { id: "kartu", label: "Kartu", icon: Layers },
  { id: "daftar", label: "Daftar", icon: List },
  { id: "kuis", label: "Kuis", icon: Target },
];

function ThemeRoom({ ctx, words, themes, theme, titleRef, back, live }: Props & { theme: WordTheme; titleRef: React.RefObject<HTMLHeadingElement | null>; back: React.ReactNode; live: boolean }) {
  const scores = useWordScores();
  const [tab, setTab] = useState<Tab>("kartu");
  const mine = useMemo(() => wordsOf(words, theme), [words, theme]);
  const known = mine.filter((w) => isWordKnown(scores, wordKey(ctx.slug, w.w))).length;
  const next = themes[themes.indexOf(theme) + 1];
  const Icon = themeIcon(theme.title);
  return (
    <article className="wrap reading-wrap story gt">
      {back}
      <header className="wt-head">
        <span className="wt-icon" data-full={known === theme.n || undefined} aria-hidden>
          <Icon size={26} />
        </span>
        <div>
          <h1 ref={titleRef} tabIndex={-1}>
            <MorphText name={`tema-${theme.id}`}>{theme.title}</MorphText>
          </h1>
          <p className="small">
            <strong>{known}</strong> dari {theme.n} kata hafal
          </p>
        </div>
        <Fill value={known} max={theme.n} />
      </header>

      <div className="seg wt-tabs" role="radiogroup" aria-label="Cara belajar">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={tab === t.id} onClick={() => setTab(t.id)}>
            <t.icon size={16} aria-hidden /> {t.label}
          </button>
        ))}
      </div>

      <VoiceNotice tts={ctx.tts} name={ctx.name} />

      {tab === "daftar" && <WordRows ctx={ctx} words={mine} tools />}
      {live && tab === "kartu" && (
        <WordDeck
          ctx={ctx}
          words={mine}
          after={
            <button type="button" className="btn btn-primary" onClick={() => setTab("kuis")}>
              <Target size={16} aria-hidden /> Uji dengan kuis
            </button>
          }
        />
      )}
      {live && tab === "kuis" && (
        <WordQuiz
          ctx={ctx}
          words={mine}
          pool={words}
          after={
            next &&
            ((main) => (
              <RoomLink param={PARAM} id={next.id} className={main ? "btn btn-primary" : "btn"}>
                Tema berikutnya <ArrowRight size={16} aria-hidden />
              </RoomLink>
            ))
          }
        />
      )}

      {next && (
        <RoomLink param={PARAM} id={next.id} className="story-next">
          <span>
            <span className="small">Tema berikutnya</span>
            <strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} aria-hidden />
        </RoomLink>
      )}
    </article>
  );
}
