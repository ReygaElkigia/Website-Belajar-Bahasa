"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "@/components/Link";
import { ArrowLeft, CloudRain, Crown, Headphones, LayoutGrid, Play, Puzzle, RotateCcw, Timer, Trophy, Volume2, Zap } from "lucide-react";
import { loadLexicon } from "@/lib/lexicon";
import { gameXp, saveBest, useBests, wordsByLevel, type MiniGameId, type Word } from "@/lib/miniGame";
import { gainXp } from "@/lib/progress";
import { isPremium, isPremiumLevel, useAccount } from "@/lib/account";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { WordRain } from "./WordRain";
import { SpellGame } from "./SpellGame";
import { MemoryGame } from "./MemoryGame";
import { QuickMatch } from "./QuickMatch";
import { ListenGame } from "./ListenGame";

export interface GameLang {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
}

export interface MiniResult {
  game: MiniGameId;
  score: number;
  correct: number;
  total: number;
  missed: Word[];
  detail: string;
}

const GAMES: { id: MiniGameId; title: string; blurb: string; icon: typeof CloudRain }[] = [
  { id: "hujan", title: "Hujan Kata", blurb: "Kata berjatuhan dari langit. Ketuk yang artinya cocok sebelum menyentuh tanah.", icon: CloudRain },
  { id: "susun", title: "Susun Kata", blurb: "Dengarkan, lalu susun keping huruf menjadi kata yang benar.", icon: Puzzle },
  { id: "memori", title: "Kartu Memori", blurb: "Buka dua kartu sekaligus dan temukan pasangan kata dengan artinya.", icon: LayoutGrid },
  { id: "cocok", title: "Cocok atau Tidak", blurb: "Kata dan arti muncul bergantian. Putuskan secepatnya: cocok atau tidak? Waktumu 45 detik.", icon: Timer },
  { id: "dengar", title: "Dengar & Tebak", blurb: "Dengarkan kata tanpa melihat tulisannya, lalu pilih artinya. Latihan telinga untuk 10 soal.", icon: Headphones },
];
const gameById = Object.fromEntries(GAMES.map((g) => [g.id, g]));

type Screen = { kind: "hub" } | { kind: "play"; game: MiniGameId; nonce: number } | { kind: "result"; r: MiniResult; record: boolean; xp: number };

/** Halaman mini game satu bahasa: pilih level, pilih game, main, lihat hasil. */
export function MiniGames({ lang, levels }: { lang: GameLang; levels: string[] }) {
  const acct = useAccount();
  const premium = isPremium(acct);
  const bests = useBests(lang.slug);
  const [words, setWords] = useState<Record<string, Word[]> | null>(null);
  const [failed, setFailed] = useState(false);
  const [level, setLevel] = useState(levels[0]);
  const [screen, setScreen] = useState<Screen>({ kind: "hub" });

  useEffect(() => {
    let live = true;
    loadLexicon(lang.slug)
      .then((lex) => live && setWords(wordsByLevel(lang.slug, lex)))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [lang.slug]);

  const pool = words?.[level] ?? [];

  const start = (game: MiniGameId) => {
    sfx.primary();
    setScreen({ kind: "play", game, nonce: Date.now() });
  };

  // Selama main, Ikana menyingkir agar tidak menutupi arena (lihat minigame.css).
  const playing = screen.kind === "play";
  useEffect(() => {
    if (!playing) return;
    document.body.dataset.minigame = "";
    return () => {
      delete document.body.dataset.minigame;
    };
  }, [playing]);

  // Saat main dan saat hasil muncul, panggung digulir ke layar (di HP letaknya di bawah judul).
  const stageKey = screen.kind === "play" ? screen.nonce : screen.kind;
  useEffect(() => {
    if (stageKey === "hub") return;
    document.getElementById("mini-game")?.scrollIntoView({ block: "start" });
  }, [stageKey]);

  const finish = useCallback(
    (r: MiniResult) => {
      const record = r.score > 0 && saveBest(lang.slug, r.game, r.score);
      const xp = gameXp(r.correct);
      if (xp > 0) gainXp(xp, `Mini game: ${gameById[r.game].title}`, lang.slug);
      if (record) sfx.levelUp();
      tuu({ type: "finish", source: "card", score: r.total ? Math.round((r.correct / r.total) * 100) : 0, total: r.total });
      setScreen({ kind: "result", r, record, xp });
    },
    [lang.slug],
  );

  if (failed) return <p className="notice">Kosakata belum bisa dimuat. Periksa sambungan internet lalu muat ulang halaman.</p>;

  if (screen.kind === "play") {
    const props = { lang, pool, onFinish: finish };
    const g = gameById[screen.game];
    return (
      <div className="mg-stage panel" id="mini-game">
        <div className="mg-stage-head">
          <button type="button" className="btn btn-sm" onClick={() => setScreen({ kind: "hub" })}>
            <ArrowLeft size={16} aria-hidden /> Keluar
          </button>
          <strong>{g.title}</strong>
          <span className="mg-level">{level}</span>
        </div>
        {screen.game === "hujan" && <WordRain key={screen.nonce} {...props} />}
        {screen.game === "susun" && <SpellGame key={screen.nonce} {...props} />}
        {screen.game === "memori" && <MemoryGame key={screen.nonce} {...props} />}
        {screen.game === "cocok" && <QuickMatch key={screen.nonce} {...props} />}
        {screen.game === "dengar" && <ListenGame key={screen.nonce} {...props} />}
      </div>
    );
  }

  if (screen.kind === "result") {
    const { r, record, xp } = screen;
    const g = gameById[r.game];
    return (
      <div className="mg-stage panel mg-result" id="mini-game" role="status">
        <span className="mg-result-icon" aria-hidden>
          <Trophy size={34} />
        </span>
        <h2>{g.title} selesai!</h2>
        <p className="mg-result-score">
          {r.score} <small>poin</small>
        </p>
        <p className="muted">{r.detail}</p>
        <div className="mg-result-tags">
          {record ? <span className="mg-tag mg-tag-record">Rekor baru!</span> : <span className="mg-tag">Rekor: {bests[r.game] ?? 0}</span>}
          {xp > 0 && (
            <span className="mg-tag mg-tag-xp">
              <Zap size={14} aria-hidden /> +{xp} XP
            </span>
          )}
        </div>
        <div className="btn-row mg-result-actions">
          <button type="button" className="btn btn-primary" onClick={() => start(r.game)}>
            <RotateCcw size={18} aria-hidden /> Main lagi
          </button>
          <button type="button" className="btn" onClick={() => setScreen({ kind: "hub" })}>
            Pilih game lain
          </button>
        </div>
        {r.missed.length > 0 && (
          <div className="mg-missed">
            <h3>Kata yang perlu diulang</h3>
            <ul>
              {r.missed.slice(0, 8).map((w) => (
                <li key={w.id}>
                  <button type="button" className="icon-btn" onClick={() => speak(w.word, lang.tts)} aria-label={`Dengarkan ${w.word}`}>
                    <Volume2 size={16} aria-hidden />
                  </button>
                  <span lang={lang.tts} dir={lang.dir} className="mg-missed-word">
                    {w.word}
                  </span>
                  {w.roman && <span className="tiny muted">{w.roman}</span>}
                  <span className="mg-missed-meaning">{w.meaning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mg-hub" id="mini-game">
      <div className="mg-levels" role="group" aria-label="Pilih level kata">
        <span className="small muted">Kata dari level</span>
        <div className="chips">
          {levels.map((lv) => {
            const locked = isPremiumLevel(lv) && !premium;
            return locked ? (
              <Link key={lv} href="/langganan/" className="chip mg-chip-locked" title={`Level ${lv} untuk Premium`}>
                <Crown size={14} aria-hidden /> {lv}
              </Link>
            ) : (
              <button
                key={lv}
                type="button"
                className="chip"
                aria-pressed={level === lv}
                onClick={() => {
                  sfx.tap();
                  setLevel(lv);
                }}
              >
                {lv}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mg-games">
        {GAMES.map(({ id, title, blurb, icon: Icon }) => (
          <li key={id} className="mg-game" data-game={id}>
            <span className="mg-game-icon" aria-hidden>
              <Icon size={30} />
            </span>
            <div className="mg-game-text">
              <h2>{title}</h2>
              <p className="small muted">{blurb}</p>
              <span className="tiny mg-best">
                <Trophy size={13} aria-hidden /> Rekor {bests[id] ?? 0}
              </span>
            </div>
            <button type="button" className="btn btn-primary mg-play-btn" disabled={!words || pool.length < 8} onClick={() => start(id)}>
              <Play size={18} aria-hidden /> {words ? "Main" : "Memuat…"}
            </button>
          </li>
        ))}
      </ul>
      <p className="tiny muted mt-4">Setiap jawaban benar memberi 2 XP (paling banyak 30 XP per permainan). Rekor tersimpan di perangkat ini.</p>
    </div>
  );
}
