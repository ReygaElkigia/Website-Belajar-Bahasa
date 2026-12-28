"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/Link";
import { Check, Crown, Play, Star, Trophy, Zap } from "lucide-react";
import { loadLexicon } from "@/lib/lexicon";
import { asker, DAILY_XP, dailyDoneOn, dailyGame, GAME_IDS, gameXp, markDaily, saveBest, spellable, STAR_AT, starsOf, useBests, wordsByLevel, type MiniGameId, type Word } from "@/lib/miniGame";
import { clearMistake, gainXp, mistakeIds, noteMistake, today, useProgress } from "@/lib/progress";
import { isPremium, isPremiumLevel, useAccount } from "@/lib/account";
import { sfx } from "@/lib/sfx";
import { tuu } from "@/lib/companion";
import { GAMES, type GameLang } from "./games";
import { GameStage, type MiniResult } from "./GameStage";
import { GamePoster } from "./GamePoster";
import { GameResult } from "./GameResult";
import { WordRain } from "./WordRain";
import { PondGame } from "./PondGame";
import { SpellGame } from "./SpellGame";
import { MemoryGame } from "./MemoryGame";
import { QuickMatch } from "./QuickMatch";
import { ListenGame } from "./ListenGame";

const PLAY = { hujan: WordRain, kolam: PondGame, cocok: QuickMatch, memori: MemoryGame, susun: SpellGame, dengar: ListenGame };
/** Bintang minimal agar tantangan harian tercapai. */
const DAILY_STARS = 2;

interface Run {
  game: MiniGameId;
  nonce: number;
  focus: Word[];
}
interface Outcome {
  r: MiniResult;
  record: boolean;
  xp: number;
  daily: boolean;
}

const gameInUrl = () => {
  const id = new URLSearchParams(window.location.search).get("main");
  return GAME_IDS.find((g) => g === id);
};

/** Ruang game satu bahasa: poster tiap game, tantangan harian, lalu permainan layar penuh. */
export function MiniGames({ lang, levels }: { lang: GameLang; levels: string[] }) {
  const premium = isPremium(useAccount());
  const progress = useProgress();
  const bests = useBests(lang.slug);
  const [words, setWords] = useState<Record<string, Word[]> | null>(null);
  const [failed, setFailed] = useState(false);
  const [level, setLevel] = useState(levels[0]);
  const [hardOn, setHardOn] = useState(false);
  const [run, setRun] = useState<Run | null>(null);
  const [out, setOut] = useState<Outcome | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [dailyDone, setDailyDone] = useState(false);
  const hub = useRef<HTMLDivElement>(null);
  /** Alamat permainan ditambahkan dari halaman ini, jadi keluar = kembali. */
  const pushed = useRef(false);
  const live = useRef(0);

  useEffect(() => {
    let on = true;
    loadLexicon(lang.slug)
      .then((lex) => on && setWords(wordsByLevel(lang.slug, lex)))
      .catch(() => on && setFailed(true));
    return () => {
      on = false;
    };
  }, [lang.slug]);
  useEffect(() => {
    setDay(today());
    setDailyDone(dailyDoneOn(lang.slug) === today());
  }, [lang.slug]);

  const pool = useMemo(() => words?.[level] ?? [], [words, level]);
  // Kata sulit: semua kata yang tercatat salah di pelajaran maupun game, dari tingkat mana pun.
  const hard = useMemo(() => {
    if (!words) return [];
    const byId = new Map(Object.values(words).flatMap((ws) => ws.map((w) => [w.id, w] as const)));
    return mistakeIds(progress, lang.slug).flatMap((id) => byId.get(id) ?? []);
  }, [words, progress, lang.slug]);
  /** Contoh kata untuk poster, tetap selama tingkatnya sama. */
  const samples = useMemo(() => asker(pool.filter((w) => w.word.length <= 8 && w.meaning.length <= 12 && spellable(w)))(8), [pool]);
  const daily = day ? dailyGame(lang.slug, day) : null;
  const usable = pool.length >= 8;
  const totalStars = GAME_IDS.reduce((n, id) => n + starsOf(id, bests[id] ?? 0), 0);

  const begin = useCallback((game: MiniGameId, focus: Word[]) => {
    setOut(null);
    setRun({ game, focus, nonce: ++live.current });
  }, []);
  const open = (game: MiniGameId) => {
    sfx.primary();
    window.history.pushState(null, "", `?main=${game}`);
    pushed.current = true;
    begin(game, hardOn ? hard : []);
  };
  const close = useCallback(() => {
    live.current++;
    setRun((was) => {
      // Fokus kembali ke poster yang tadi dibuka.
      if (was) requestAnimationFrame(() => hub.current?.querySelector<HTMLElement>(`[data-poster="${was.game}"]`)?.focus({ preventScroll: true }));
      return null;
    });
    setOut(null);
  }, []);
  const exit = () => {
    sfx.tap();
    if (pushed.current) window.history.back();
    else {
      window.history.replaceState(null, "", window.location.pathname);
      close();
    }
  };

  // Tombol Kembali menutup game; tautan ?main=<game> langsung membukanya.
  useEffect(() => {
    const first = gameInUrl();
    if (first) begin(first, []);
    const onPop = () => {
      const g = gameInUrl();
      pushed.current = false;
      if (g) begin(g, []);
      else close();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [begin, close]);

  const finish = (nonce: number) => (r: MiniResult) => {
    // Pewaktu dari permainan yang sudah ditinggalkan.
    if (nonce !== live.current) return;
    const record = r.score > 0 && saveBest(lang.slug, r.game, r.score);
    const won = !dailyDone && r.game === daily && starsOf(r.game, r.score) >= DAILY_STARS;
    const xp = gameXp(r.correct) + (won ? DAILY_XP : 0);
    if (xp > 0) gainXp(xp, `Mini game: ${GAMES[r.game].title}`, lang.slug);
    if (won && day) {
      markDaily(lang.slug, day);
      setDailyDone(true);
    }
    r.missed.forEach((w) => noteMistake(lang.slug, w.id));
    r.right.filter((id) => !r.missed.some((w) => w.id === id)).forEach((id) => clearMistake(lang.slug, id));
    tuu({ type: "finish", source: "card", score: r.total ? Math.round((r.correct / r.total) * 100) : 0, total: r.total });
    setOut({ r, record, xp, daily: won });
  };

  if (failed) return <p className="notice">Kosakata belum bisa dimuat. Cek sambungan internetmu, lalu muat ulang halaman.</p>;

  const Play_ = run ? PLAY[run.game] : null;
  return (
    <div className="gh" ref={hub}>
      {/* Sebelum tanggalnya diketahui, tempat tantangan sudah disediakan supaya daftar game tidak turun. */}
      {!daily && <div className="gh-daily" style={{ minHeight: 190, visibility: "hidden" }} aria-hidden />}
      {daily && (
        <button type="button" className="gh-daily" data-done={dailyDone || undefined} disabled={!usable} onClick={() => open(daily)}>
          <GamePoster game={daily} words={samples} />
          <span className="gh-daily-text">
            <span className="gh-kicker">Tantangan hari ini</span>
            <strong>{GAMES[daily].title}</strong>
            <span className="small">{dailyDone ? "Sudah tercapai. Besok gamenya ganti." : `Raih ${DAILY_STARS} bintang (${STAR_AT[daily][DAILY_STARS - 1]} poin) untuk bonus ${DAILY_XP} XP.`}</span>
          </span>
          <span className="gh-daily-go">
            {dailyDone ? (
              <>
                <Check size={20} strokeWidth={3} aria-hidden /> Selesai
              </>
            ) : (
              <>
                <Play size={20} aria-hidden /> Main
              </>
            )}
          </span>
        </button>
      )}

      <div className="gh-bar">
        <div className="gh-levels" role="group" aria-label="Pilih tingkat kata">
          <span className="small">Kata dari tingkat</span>
          <div className="chips">
            {levels.map((lv) =>
              isPremiumLevel(lv) && !premium ? (
                <Link key={lv} href="/langganan/" className="chip mg-chip-locked" title={`Tingkat ${lv} untuk Premium`}>
                  <Crown size={14} aria-hidden /> {lv}
                </Link>
              ) : (
                <button key={lv} type="button" className="chip" aria-pressed={level === lv} onClick={() => (sfx.tap(), setLevel(lv))}>
                  {lv}
                </button>
              ),
            )}
          </div>
        </div>
        {hard.length > 0 && (
          <label className="gh-hard">
            <input type="checkbox" checked={hardOn} onChange={(e) => (sfx.toggle(e.target.checked), setHardOn(e.target.checked))} />
            <span>
              Dahulukan {hard.length} kata yang pernah salah
            </span>
          </label>
        )}
      </div>

      <div className="gh-head">
        <h2>Pilih game</h2>
        <span className="gh-total">
          <Star size={18} fill="currentColor" aria-hidden /> {totalStars}/{GAME_IDS.length * 3}
          <span className="sr-only"> bintang terkumpul</span>
        </span>
      </div>
      <ul className="gh-games">
        {GAME_IDS.map((id) => {
          const best = bests[id] ?? 0;
          const got = starsOf(id, best);
          return (
            <li key={id}>
              <button type="button" className="gh-game" data-poster={id} disabled={!!words && !usable} aria-describedby={`gh-${id}`} onClick={() => open(id)}>
                <GamePoster game={id} words={samples} />
                <span className="gh-game-text">
                  <strong>{GAMES[id].title}</strong>
                  <span className="small" id={`gh-${id}`}>
                    {GAMES[id].blurb}
                  </span>
                  <span className="gh-best">
                    <span className="gh-stars" aria-label={`${got} dari 3 bintang`} role="img">
                      {[0, 1, 2].map((k) => (
                        <Star key={k} size={17} fill="currentColor" data-on={k < got || undefined} aria-hidden />
                      ))}
                    </span>
                    {best > 0 && (
                      <span>
                        <Trophy size={14} aria-hidden /> {best}
                        <span className="sr-only"> poin, rekormu</span>
                      </span>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="tiny muted gh-foot">
        <Zap size={13} aria-hidden /> Tiap jawaban benar dapat 2 XP, paling banyak 30 XP per permainan. Rekormu tersimpan di perangkat ini.
      </p>

      {run && Play_ && (
        <GameStage
          key={run.nonce}
          slug={lang.slug}
          game={run.game}
          note={run.focus.length ? "Kata yang pernah salah" : `Kata tingkat ${level}`}
          ready={usable}
          onExit={exit}
          onRestart={() => begin(run.game, run.focus)}
          result={out && <GameResult lang={lang} {...out} best={bests[run.game] ?? 0} onAgain={() => begin(run.game, run.focus)} onRetry={() => begin(run.game, out.r.missed)} onExit={exit} />}
        >
          <Play_ lang={lang} pool={pool} focus={run.focus} onFinish={finish(run.nonce)} />
        </GameStage>
      )}
    </div>
  );
}
