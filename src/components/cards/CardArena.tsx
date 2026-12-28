"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "@/components/Link";
import { ArrowLeft, ArrowLeftRight, Crown, Flame, Layers, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { loadLexicon, type LangInfo, type Lexicon } from "@/lib/lexicon";
import { buildDecks, enrichKanji, loadKanji, type Deck, type DeckGroup, type GameCard, type KanjiLevels } from "@/lib/decks";
import { MODES, deckStars, langStars, saveGame, useCardScores, type GameMode } from "@/lib/cardGame";
import { gainXp, mistakeIds, useProgress } from "@/lib/progress";
import { reviewId, useWordCards, wordCardsFor } from "@/lib/wordScores";
import { isPremium, useAccount } from "@/lib/account";
import { setCurrentLang, useCurrentLang } from "@/lib/currentLang";
import { sfx } from "@/lib/sfx";
import { tuu } from "@/lib/companion";
import { themeFor, themeVars } from "@/data/themes";
import { XP } from "@/data/gamify";
import { Flag } from "@/components/Flag";
import { BacaLegend } from "@/components/BacaLegend";
import { PremiumLock } from "@/components/account/PremiumGate";
import { SceneBackdrop } from "@/components/anime/SceneBackdrop";
import { Particles } from "@/components/anime/Particles";
import { Mascot, type MascotMood } from "@/components/mascot/Mascot";
import { calm } from "@/components/lesson/lessonFx";
import { ClassicGame } from "./ClassicGame";
import { ChoiceGame } from "./ChoiceGame";
import { MatchGame } from "./MatchGame";
import { ModeDemo, demoCards, useDemoLap } from "./ModeDemo";
import { Ready } from "./Ready";
import { TodayPanel } from "./TodayPanel";
import { DUE_DECK, QUICK_DECK, WRONG_DECK, bestMode, modesFor, pickToday, quickDeck } from "./today";
import { Stars, TargetText, type GameResult } from "./ui";
import { useCount } from "@/lib/useCount";
import { useSeen } from "@/lib/useSeen";

type Screen = { kind: "decks" } | { kind: "deck"; deck: Deck } | { kind: "play"; deck: Deck; mode: GameMode; cards: GameCard[]; run: number } | { kind: "result"; deck: Deck; result: GameResult; record: boolean; xp: number; prevBest: number };

export function CardArena({ langs }: { langs: LangInfo[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const stored = useCurrentLang();
  const scores = useCardScores();
  const account = useAccount();
  const premium = isPremium(account);
  const progress = useProgress();
  const wordCards = useWordCards();

  const slug = params.get("bahasa") ?? (stored && langs.some((l) => l.slug === stored) ? stored : langs[0].slug);
  const lang = langs.find((l) => l.slug === slug) ?? langs[0];
  const theme = themeFor(lang.slug);

  const [lex, setLex] = useState<{ slug: string; data: Lexicon } | null>(null);
  const [lexError, setLexError] = useState(false);
  const [kanji, setKanji] = useState<KanjiLevels | null>(null);
  useEffect(() => {
    let alive = true;
    setLexError(false);
    loadLexicon(lang.slug)
      .then((data) => alive && setLex({ slug: lang.slug, data }))
      .catch(() => alive && setLexError(true));
    if (lang.slug === "jepang")
      loadKanji()
        .then((k) => alive && setKanji(k))
        .catch(() => {});
    return () => {
      alive = false;
    };
  }, [lang.slug]);
  const data = lex?.slug === lang.slug ? lex.data : null;

  const groups: DeckGroup[] = useMemo(() => (data ? buildDecks(lang.slug, data, kanji) : []), [data, lang.slug, kanji]);
  const allCards = useMemo(() => groups.filter((g) => g.kind === "kosakata" || g.kind === "frasa").flatMap((g) => g.decks.flatMap((d) => d.cards)), [groups]);

  // Dek pintar dari progres: kartu jatuh tempo dan kata yang sering salah.
  const smart = useMemo<Deck[]>(() => {
    if (!data) return [];
    const vocabDecks = groups.find((g) => g.kind === "kosakata")?.decks ?? [];
    const allowed = vocabDecks.filter((d) => premium || !d.premium).flatMap((d) => d.cards);
    const byId = new Map(allCards.map((c) => [c.id, c]));
    const box = progress.cards[lang.slug] ?? {};
    const now = Date.now();
    const due = allowed.filter((c) => box[c.id] && box[c.id].due <= now);
    const wrong = mistakeIds(progress, lang.slug)
      .map((id) => byId.get(id))
      .filter((c): c is GameCard => !!c);
    // Kata yang ditandai hafal di daftar kosakata per tingkat.
    const listed: GameCard[] = wordCardsFor(wordCards, lang.slug, box, false).map((c) => ({
      id: reviewId(c.w),
      front: c.w,
      roman: c.r,
      back: c.m.replaceAll(";", ","),
      note: c.n,
      say: c.s ?? c.w,
    }));
    due.push(...listed.filter((c) => box[c.id].due <= now));
    const out: Deck[] = [];
    if (due.length) out.push({ id: DUE_DECK, kind: "kosakata", title: "Jatuh tempo hari ini", tag: `${due.length} kartu`, premium: false, srs: true, cards: due });
    if (wrong.length >= 4) out.push({ id: WRONG_DECK, kind: "kosakata", title: "Sering salah", tag: `${wrong.length} kartu`, premium: false, srs: false, cards: wrong.slice(0, 40) });
    if (listed.length) out.push({ id: "pintar-hafal", kind: "kosakata", title: "Kata hafal dari daftar kosakata", tag: `${listed.length} kata`, premium: false, srs: true, cards: listed });
    return out;
  }, [data, groups, allCards, premium, progress, lang.slug, wordCards]);

  // Saran hari ini dan campuran untuk Latihan kilat.
  const units = useMemo(() => (groups.find((g) => g.kind === "kosakata")?.decks ?? []).filter((d) => premium || !d.premium), [groups, premium]);
  const today = useMemo(() => pickToday(smart, units, scores, lang.slug, progress.placed?.[lang.slug]), [smart, units, scores, lang.slug, progress.placed]);
  const quick = useMemo(() => quickDeck(smart, today, units), [smart, today, units]);

  // Bahasa terpilih digeser ke tengah daftar (tanpa menggulir halaman).
  const langBar = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = langBar.current;
    const chip = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (bar && chip) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.offsetWidth / 2, behavior: calm() ? "auto" : "smooth" });
  }, [lang.slug]);

  const [screen, setScreen] = useState<Screen>({ kind: "decks" });
  const [reverse, setReverse] = useState(false);
  const [mood, setMood] = useState<MascotMood>("idle");
  // Mode kilat memberi aba-aba dulu; berisi nomor permainan yang waktunya sudah berjalan.
  const [ready, setReady] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const run = screen.kind === "play" ? screen.run : 0;
  useEffect(() => {
    // Papan permainan dibawa ke layar bila tombolnya ditekan dari jauh di bawah atau di atas.
    const box = run ? panel.current?.getBoundingClientRect() : undefined;
    if (box && (box.top < 60 || (box.top > 100 && box.bottom > window.innerHeight - 80))) window.scrollBy({ top: box.top - 74, behavior: calm() ? "auto" : "smooth" });
  }, [run]);

  // ?unit=… dari halaman unit langsung membuka dek unit itu.
  const unitParam = params.get("unit");
  useEffect(() => {
    if (!unitParam || !groups.length) return;
    const d = groups.flatMap((g) => g.decks).find((x) => x.id === `unit-${unitParam}`);
    if (d) setScreen((s) => (s.kind === "decks" ? { kind: "deck", deck: d } : s));
  }, [unitParam, groups]);

  const pickLang = (s: string) => {
    if (s === lang.slug) return;
    sfx.tap();
    const q = new URLSearchParams(params.toString());
    q.set("bahasa", s);
    q.delete("unit");
    // Memilih bahasa di arena juga mengganti bahasa yang sedang dipelajari, agar menu kiri ikut.
    setCurrentLang(s);
    router.replace(`/latihan/?${q.toString()}`, { scroll: false });
    setScreen({ kind: "decks" });
    setMood("idle");
  };

  const openDeck = (deck: Deck) => {
    sfx.pop();
    setScreen({ kind: "deck", deck });
    // Dek kanji: bacaan on/kun dimuat sesudah dek dibuka.
    if (deck.kind === "kanji")
      enrichKanji(deck)
        .then((full) => setScreen((s) => (s.kind === "deck" && s.deck.id === full.id ? { kind: "deck", deck: full } : s)))
        .catch(() => {});
    window.scrollTo({ top: Math.max(0, (document.getElementById("arena")?.offsetTop ?? 0) - 80), behavior: calm() ? "auto" : "smooth" });
  };

  const runs = useRef(0);
  const play = (deck: Deck, mode: GameMode, cards = deck.cards) => {
    sfx.primary();
    setMood("idle");
    setScreen({ kind: "play", deck, mode, cards, run: ++runs.current });
  };

  const finish = useCallback(
    (deck: Deck) => (result: GameResult) => {
      // Latihan ulang kartu yang salah tidak dihitung sebagai rekor dek.
      const practice = deck.id.endsWith(":ulang");
      const saved = practice ? { record: false, prevBest: 0 } : saveGame(lang.slug, deck.id, result.mode, result.stars, result.score);
      // Kartu kosakata klasik sudah memberi XP per kartu lewat jadwal ulang.
      const perCard = result.mode === "klasik" && deck.srs;
      const xp = perCard ? 0 : Math.min(60, result.correct * 2) + result.stars * 5;
      if (xp > 0) gainXp(xp, "Arena kartu", lang.slug);
      const shownXp = perCard ? result.correct * XP.cardKnew + (result.total - result.correct) * XP.cardAgain : xp;
      const pct = result.total ? Math.round((result.correct / result.total) * 100) : 0;
      tuu({ type: "finish", source: "card", score: result.stars >= 3 ? 100 : Math.max(pct, result.stars * 30), total: result.total });
      const beatRecord = saved.record && saved.prevBest > 0;
      if (result.stars >= 3 || (beatRecord && result.stars > 0)) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: result.stars >= 3 ? 1.4 : 0.9 } }));
      if (result.stars >= 2) sfx.levelUp();
      setMood(result.stars >= 2 ? "cheer" : result.stars === 1 ? "happy" : "sad");
      setScreen({ kind: "result", deck, result, record: beatRecord, xp: shownXp, prevBest: saved.prevBest });
    },
    [lang.slug],
  );

  // Latihan ulang ("…:ulang") kembali ke dek aslinya saat keluar.
  const baseDeck = (d: Deck) => (d.id.endsWith(":ulang") ? ([...smart, ...groups.flatMap((g) => g.decks)].find((x) => x.id === d.id.slice(0, -6)) ?? d) : d);

  const total = langStars(scores, lang.slug);
  const deckCount = groups.reduce((a, g) => a + g.decks.length, 0);
  const cardCount = groups.reduce((a, g) => a + g.decks.reduce((b, d) => b + d.cards.length, 0), 0);
  const maxStars = groups.reduce((a, g) => a + g.decks.reduce((b, d) => b + modesFor(d).length * 3, 0), 0);
  const locked = (d: Deck) => d.premium && account.ready && !premium;

  return (
    <div className="card-arena themed" id="arena" style={themeVars(theme)}>
      <nav className="cg-langs" aria-label="Pilih bahasa" ref={langBar}>
        {langs.map((l) => {
          const s = langStars(scores, l.slug);
          return (
            <button key={l.slug} type="button" className="cg-lang" aria-pressed={l.slug === lang.slug} onClick={() => pickLang(l.slug)}>
              <Flag slug={l.slug} size={22} />
              <span>{l.name}</span>
              {s > 0 && (
                <span className="cg-lang-stars" aria-label={`${s} bintang`}>
                  ★{s}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="cg-stage">
        <SceneBackdrop key={theme.id} theme={theme} compact />
        <Particles key={`p-${theme.id}`} kind={theme.particle} seed={11} density={0.5} />
        <div className="cg-stage-head">
          <div>
            <p className="cg-eyebrow">Arena kartu</p>
            <h2 className="cg-title">Bahasa {lang.name}</h2>
          </div>
          <div className="cg-stats" aria-label="Ringkasan">
            <span className="cg-stat">
              <Trophy size={16} aria-hidden /> {total}
              {maxStars ? `/${maxStars}` : lexError ? "" : "/1000"} bintang
            </span>
            {/* Selama dek dimuat, tempatnya sudah disediakan supaya panel di bawahnya tidak turun. */}
            {(deckCount > 0 || !lexError) && (
              <span className="cg-stat" style={deckCount ? undefined : { visibility: "hidden" }}>
                <Layers size={16} aria-hidden /> {deckCount || 80} dek · {(cardCount || 3000).toLocaleString("id-ID")} kartu
              </span>
            )}
          </div>
          <Mascot mood={mood} size={88} live className="cg-mascot" title={`Ikana, maskot Tutur, sedang ${moodLabel(mood)}`} />
        </div>

        <div className="cg-panel" ref={panel}>
          {!data ? (
            lexError ? (
              <p className="small" aria-live="polite">
                Kartu bahasa {lang.name} belum bisa dimuat. Cek koneksimu, lalu muat ulang halaman.
              </p>
            ) : (
              <div className="cg-loading" aria-busy>
                Menyiapkan dek…
              </div>
            )
          ) : screen.kind === "decks" ? (
            <>
              {today && <TodayPanel pick={today} quick={quick} quickBest={scores[lang.slug]?.[QUICK_DECK]?.kilat?.score ?? 0} lang={lang} onPlay={play} />}
              <DeckBrowser groups={groups} smart={smart.filter((d) => d.id !== today?.deck.id)} today={today?.deck.id} lang={lang} scores={scores} locked={locked} onOpen={openDeck} />
            </>
          ) : screen.kind === "deck" ? (
            <DeckDetail
              deck={screen.deck}
              lang={lang}
              scores={scores}
              locked={locked(screen.deck)}
              reverse={reverse}
              onReverse={() => {
                sfx.toggle(!reverse);
                setReverse(!reverse);
              }}
              onBack={() => setScreen({ kind: "decks" })}
              onPlay={(m) => play(screen.deck, m)}
            />
          ) : screen.kind === "play" ? (
            <div className="cg-play" key={screen.run}>
              <div className="cg-play-top">
                <button type="button" className="cg-back" onClick={() => setScreen({ kind: "deck", deck: baseDeck(screen.deck) })}>
                  <ArrowLeft size={18} aria-hidden /> Keluar
                </button>
                <span className="cg-play-title">
                  {MODES.find((m) => m.id === screen.mode)?.title} · {screen.deck.title}
                </span>
              </div>
              {screen.mode === "kilat" && ready !== screen.run ? (
                <Ready onGo={() => setReady(screen.run)} />
              ) : screen.mode === "klasik" ? (
                <ClassicGame lang={lang} cards={screen.cards} pool={allCards} reverse={reverse} srs={screen.deck.srs} track={tracks(screen.deck)} backLabel={screen.deck.kind === "huruf" ? "bunyi" : "arti"} onFinish={finish(screen.deck)} onMood={setMood} />
              ) : screen.mode === "pasangkan" ? (
                <MatchGame lang={lang} cards={screen.cards} pool={allCards} reverse={reverse} srs={false} track={false} backLabel={screen.deck.kind === "huruf" ? "bunyi" : "arti"} onFinish={finish(screen.deck)} onMood={setMood} />
              ) : (
                <ChoiceGame mode={screen.mode} lang={lang} cards={screen.cards} pool={allCards} reverse={reverse} srs={false} track={tracks(screen.deck)} backLabel={screen.deck.kind === "huruf" ? "bunyi" : "arti"} onFinish={finish(screen.deck)} onMood={setMood} />
              )}
            </div>
          ) : (
            <ResultScreen
              screen={screen}
              lang={lang}
              onAgain={() => play(screen.deck, screen.result.mode)}
              onMissed={() => play({ ...screen.deck, id: `${screen.deck.id.replace(/:ulang$/, "")}:ulang`, srs: false, cards: screen.result.missed }, "klasik")}
              onDeck={() => setScreen({ kind: "deck", deck: baseDeck(screen.deck) })}
              onDecks={() => setScreen({ kind: "decks" })}
            />
          )}
        </div>
      </div>
      <p className="tiny muted cg-foot">
        Skor dan bintangmu tersimpan di perangkat ini. Kartu kosakata yang kamu mainkan di mode Klasik ikut masuk jadwal ulang di halaman{" "}
        <Link href="/progres/">Progres</Link>.
      </p>
    </div>
  );
}

const tracks = (d: Deck) => d.kind === "kosakata" || d.kind === "frasa";

function moodLabel(m: MascotMood) {
  return m === "cheer" ? "bersorak" : m === "happy" ? "senang" : m === "sad" ? "sedih" : m === "think" ? "berpikir" : "menunggu";
}

function DeckBrowser({
  groups,
  smart,
  today,
  lang,
  scores,
  locked,
  onOpen,
}: {
  groups: DeckGroup[];
  smart: Deck[];
  /** Dek yang disarankan hari ini, ditandai di daftar. */
  today?: string;
  lang: LangInfo;
  scores: ReturnType<typeof useCardScores>;
  locked: (d: Deck) => boolean;
  onOpen: (d: Deck) => void;
}) {
  const [tab, setTab] = useState(groups[0]?.kind ?? "kosakata");
  const group = groups.find((g) => g.kind === tab) ?? groups[0];
  return (
    <div className="cg-browser">
      {smart.length > 0 && (
        <div className="cg-smart">
          {smart.map((d) => (
            <button key={d.id} type="button" className="cg-smart-deck" onClick={() => onOpen(d)}>
              {d.id === DUE_DECK ? <RotateCcw size={18} aria-hidden /> : <Flame size={18} aria-hidden />}
              <span>
                <strong>{d.title}</strong>
                <span className="tiny muted"> · {d.tag}</span>
              </span>
            </button>
          ))}
        </div>
      )}
      <div className="cg-tabs" role="tablist" aria-label="Jenis dek">
        {groups.map((g) => (
          <button
            key={g.kind}
            type="button"
            role="tab"
            aria-selected={g.kind === group?.kind}
            className="cg-tab"
            onClick={() => {
              sfx.tap();
              setTab(g.kind);
            }}
          >
            {g.title}
            <span className="cg-tab-n">{g.decks.length}</span>
          </button>
        ))}
      </div>
      {group && (
        <div role="tabpanel" aria-label={group.title} key={group.kind}>
          <p className="small muted cg-blurb">{group.blurb}</p>
          <ul className="cg-decks">
            {group.decks.map((d, i) => {
              const st = deckStars(scores, lang.slug, d.id);
              const isLocked = locked(d);
              const sample = d.cards.slice(0, 3);
              return (
                <li key={d.id} style={{ "--i": Math.min(i, 9) } as React.CSSProperties}>
                  <button type="button" className="cg-deck" data-locked={isLocked || undefined} data-kind={d.kind} onClick={() => onOpen(d)}>
                    <span className="cg-deck-stack" aria-hidden>
                      <span className="cg-deck-glyph" lang={lang.tts} dir={lang.dir}>
                        {sample[0]?.front}
                      </span>
                    </span>
                    <span className="cg-deck-body">
                      <span className="cg-deck-title">
                        {d.title}
                        {d.id === today && <span className="cg-tag">Hari ini</span>}
                      </span>
                      <span className="cg-deck-sample" lang={lang.tts} dir={lang.dir}>
                        {sample.map((c) => c.front).join(" · ")}
                      </span>
                      <span className="cg-deck-meta">
                        {d.level && <span className="cg-level">{d.level}</span>}
                        <span className="tiny muted">{d.kind === "kosakata" ? `${d.cards.length} kartu` : d.tag}</span>
                        {isLocked ? (
                          <span className="cg-premium">
                            <Crown size={13} aria-hidden /> Premium
                          </span>
                        ) : (
                          <Stars n={st.best} size={14} />
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function DeckDetail({
  deck,
  lang,
  scores,
  locked,
  reverse,
  onReverse,
  onBack,
  onPlay,
}: {
  deck: Deck;
  lang: LangInfo;
  scores: ReturnType<typeof useCardScores>;
  locked: boolean;
  reverse: boolean;
  onReverse: () => void;
  onBack: () => void;
  onPlay: (m: GameMode) => void;
}) {
  const modes = modesFor(deck);
  const best = scores[lang.slug]?.[deck.id] ?? {};
  const [peek, setPeek] = useState(false);
  const [list, seen] = useSeen<HTMLUListElement>(0.3);
  const [active, setHover] = useDemoLap(modes.length, seen);
  const demo = useMemo(() => demoCards(deck.cards), [deck.cards]);
  const next = bestMode(deck, best);
  return (
    <div className="cg-detail">
      <button type="button" className="cg-back" onClick={onBack}>
        <ArrowLeft size={18} aria-hidden /> Semua dek
      </button>
      <div className="cg-detail-head">
        <h3>{deck.title}</h3>
        <p className="small muted">
          {deck.cards.length} kartu{deck.level ? ` · tingkat ${deck.level}` : ""}
          {deck.srs ? " · ikut jadwal ulang" : ""}
        </p>
      </div>
      {locked ? (
        <PremiumLock level={deck.level?.startsWith("N") ? undefined : deck.level} what="dek ini" />
      ) : (
        <>
          <BacaLegend slug={lang.slug} />
          <div className="cg-direction">
            <button type="button" className="cg-dir-toggle" aria-pressed={reverse} onClick={onReverse}>
              <ArrowLeftRight size={16} aria-hidden />
              {reverse ? `Indonesia → ${lang.name}` : `${lang.name} → Indonesia`}
            </button>
            <span className="tiny muted">Arah soal untuk Klasik, Kilat, dan Bertahan.</span>
          </div>
          <ul className="cg-modes" ref={list} onPointerLeave={() => setHover(-1)}>
            {modes.map((m, i) => {
              const b = best[m.id];
              return (
                <li key={m.id}>
                  <button type="button" className="cg-mode" data-mode={m.id} data-next={m.id === next || undefined} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(-1)} onClick={() => onPlay(m.id)}>
                    <ModeDemo mode={m.id} cards={demo} lang={lang} on={active === i} />
                    <span className="cg-mode-body">
                      <span className="cg-mode-title">
                        {m.title}
                        {m.id === next && <span className="cg-tag">Cocok untukmu</span>}
                      </span>
                      <span className="small muted">{m.blurb}</span>
                      <span className="tiny muted">{m.stars}</span>
                    </span>
                    <span className="cg-mode-best">
                      <Stars n={b?.stars ?? 0} size={15} />
                      {b ? <span className="tiny muted">Terbaik {b.score.toLocaleString("id-ID")}</span> : <span className="tiny muted">Belum dimainkan</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" className="btn btn-quiet btn-sm" aria-expanded={peek} onClick={() => setPeek(!peek)}>
            {peek ? "Sembunyikan isi dek" : "Lihat isi dek"}
          </button>
          {peek && (
            <ul className="cg-peek">
              {deck.cards.map((c) => (
                <li key={c.id}>
                  <TargetText card={c} lang={lang} />
                  <span className="small">{c.back}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {deck.kind === "kanji" && !deck.cards.some((c) => c.baca) && !locked && <p className="tiny muted">Memuat bacaan kanji…</p>}
      {deck.kind === "kanji" && (
        <p className="tiny muted">
          Daftar kanji per level: Jonathan Waller, JLPT Resources (CC BY). Bacaan, contoh kata, dan sumber lengkap ada di{" "}
          <Link href="/bahasa/jepang/kanji/">halaman kanji</Link>.
        </p>
      )}
    </div>
  );
}

function ResultScreen({
  screen,
  lang,
  onAgain,
  onMissed,
  onDeck,
  onDecks,
}: {
  screen: Extract<Screen, { kind: "result" }>;
  lang: LangInfo;
  onAgain: () => void;
  onMissed: () => void;
  onDeck: () => void;
  onDecks: () => void;
}) {
  const { result, record, xp, prevBest } = screen;
  const score = useCount(result.score);
  const title = result.stars >= 3 ? "Sempurna!" : result.stars === 2 ? "Hebat!" : result.stars === 1 ? "Lumayan!" : "Ayo coba lagi!";
  return (
    <div className="cg-result" aria-live="polite">
      <p className="cg-eyebrow">{MODES.find((m) => m.id === result.mode)?.title} · {screen.deck.title}</p>
      <div className="cg-result-stars" data-n={result.stars}>
        <Stars n={result.stars} size={44} />
      </div>
      <h3 className="cg-result-title">{title}</h3>
      <p className="cg-result-score">
        <span aria-hidden>{score.toLocaleString("id-ID")}</span>
        <span className="sr-only">Skor {result.score.toLocaleString("id-ID")}</span>
      </p>
      {record && (
        <p className="cg-record">
          <Sparkles size={16} aria-hidden /> Rekor baru! Sebelumnya {prevBest.toLocaleString("id-ID")}
        </p>
      )}
      <ul className="cg-result-facts">
        <li>{result.detail}</li>
        {result.maxCombo >= 3 && <li>Combo terpanjang {result.maxCombo}</li>}
        {xp > 0 && <li>+{xp} XP</li>}
      </ul>
      <div className="cg-result-actions">
        <button type="button" className="btn btn-primary" onClick={onAgain}>
          <RotateCcw size={18} aria-hidden /> Main lagi
        </button>
        {result.missed.length > 0 && (
          <button type="button" className="btn" onClick={onMissed}>
            Latih {result.missed.length} yang salah
          </button>
        )}
        <button type="button" className="btn btn-quiet" onClick={onDeck}>
          Mode lain
        </button>
        <button type="button" className="btn btn-quiet" onClick={onDecks}>
          Dek lain
        </button>
      </div>
      {result.missed.length > 0 && (
        <div className="cg-missed">
          <p className="small muted">Perlu diulang:</p>
          <ul className="cg-peek">
            {result.missed.slice(0, 12).map((c) => (
              <li key={c.id}>
                <TargetText card={c} lang={lang} />
                <span className="small">{c.back}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

