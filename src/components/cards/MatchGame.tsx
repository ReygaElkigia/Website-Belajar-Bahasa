"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Footprints, Timer } from "lucide-react";
import { shuffle } from "@/lib/decks";
import { starsFor } from "@/lib/cardGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { burst, buzz } from "@/components/lesson/lessonFx";
import type { GameProps } from "./ui";

const PAIRS = 6;

interface Tile {
  key: string;
  card: GameProps["cards"][number];
  side: "front" | "back";
}

/** Ingatan: buka dua ubin, cocokkan kata dengan artinya. */
export function MatchGame({ lang, cards, backLabel, onFinish, onMood }: GameProps) {
  const tiles = useMemo<Tile[]>(() => {
    // Hindari dua kartu dengan arti yang sama dalam satu papan.
    const seen = new Set<string>();
    const pick = shuffle(cards).filter((c) => (seen.has(c.back) || seen.has(c.front) ? false : (seen.add(c.back), seen.add(c.front), true)));
    return shuffle(pick.slice(0, PAIRS).flatMap((c) => [{ key: `${c.id}-f`, card: c, side: "front" as const }, { key: `${c.id}-b`, card: c, side: "back" as const }]));
    // Papan dibekukan selama satu permainan.
  }, []);
  const pairs = tiles.length / 2;
  const [open, setOpen] = useState<string[]>([]);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const start = useRef(Date.now());
  const [secs, setSecs] = useState(0);
  const finished = useRef(false);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = window.setInterval(() => !finished.current && setSecs(Math.floor((Date.now() - start.current) / 1000)), 500);
    return () => window.clearInterval(t);
  }, []);

  const flip = (t: Tile) => {
    if (finished.current || found.has(t.card.id) || open.includes(t.key) || open.length >= 2) return;
    sfx.flip();
    if (t.side === "front" && t.card.say) speak(t.card.say, lang.tts);
    const next = [...open, t.key];
    setOpen(next);
    if (next.length < 2) return;
    const [a, b] = next.map((k) => tiles.find((x) => x.key === k)!);
    const m = moves + 1;
    setMoves(m);
    const ok = a.card.id === b.card.id;
    tuu({ type: "answer", correct: ok, source: "card" });
    if (ok) {
      const c = combo + 1;
      setCombo(c);
      setMaxCombo((x) => Math.max(x, c));
      const f = new Set(found).add(a.card.id);
      window.setTimeout(() => {
        setFound(f);
        buzz(true);
        next.forEach((k) => burst(grid.current?.children[tiles.findIndex((x) => x.key === k)], "#2fb36b", 9));
        setOpen([]);
        if (c >= 2) sfx.combo(c);
        else sfx.right();
        onMood(c >= 3 ? "cheer" : "happy");
        if (f.size === pairs) {
          finished.current = true;
          const time = Math.round((Date.now() - start.current) / 1000);
          const extra = m - pairs;
          // Langkah sempurna = jumlah pasangan; setiap langkah lebih mengurangi skor.
          const score = Math.max(100, 1000 + pairs * 100 - extra * 60 - time * 5);
          sfx.done();
          onFinish({
            mode: "pasangkan",
            correct: pairs,
            total: pairs,
            score,
            // Selesai selalu dapat satu bintang; ingatan yang rapi mendapat lebih.
            stars: Math.max(1, starsFor(-extra, [-Infinity, -8, -4])),
            maxCombo: Math.max(maxCombo, c),
            missed: [],
            detail: `${m} langkah, ${time} detik`,
          });
        }
      }, 380);
    } else {
      setCombo(0);
      window.setTimeout(() => {
        sfx.soft();
        setWrongPair([a.key, b.key]);
        onMood("think");
      }, 250);
      window.setTimeout(() => {
        setOpen([]);
        setWrongPair([]);
      }, 950);
    }
  };

  return (
    <div className="cg-match">
      <div className="cg-hud">
        <span className="cg-count">
          {found.size}/{pairs} pasangan
        </span>
        <span className="cg-hud-end">
          <span className="cg-chip">
            <Footprints size={16} aria-hidden /> {moves} langkah
          </span>
          <span className="cg-chip">
            <Timer size={16} aria-hidden /> {secs} dtk
          </span>
        </span>
      </div>
      <div className="cg-grid" ref={grid} role="group" aria-label="Papan ubin">
        {tiles.map((t) => {
          const isFound = found.has(t.card.id);
          const isOpen = isFound || open.includes(t.key);
          const label = isOpen ? (t.side === "front" ? t.card.front : t.card.back) : "Ubin tertutup";
          return (
            <button
              key={t.key}
              type="button"
              className="cg-tile"
              data-open={isOpen || undefined}
              data-found={isFound || undefined}
              data-wrong={wrongPair.includes(t.key) || undefined}
              data-side={t.side}
              disabled={isFound}
              aria-label={label}
              onClick={() => flip(t)}
            >
              <span className="cg-tile-inner">
                <span className="cg-tile-back" aria-hidden>
                  ?
                </span>
                <span className="cg-tile-face" aria-hidden>
                  {t.side === "front" ? (
                    <>
                      <span className="cg-word" lang={lang.tts} dir={lang.dir}>
                        {t.card.front}
                      </span>
                      {t.card.roman && <span className="cg-roman">{t.card.roman}</span>}
                    </>
                  ) : (
                    <span>{t.card.back}</span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="tiny muted">
        Ubin berwarna berisi bahasa {lang.name}, ubin putih berisi {backLabel}nya. Nilaimu sempurna kalau selesai dalam {pairs} langkah.
      </p>
    </div>
  );
}
