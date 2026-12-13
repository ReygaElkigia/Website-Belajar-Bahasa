"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Delete, Volume2 } from "lucide-react";
import { graphemes, pickDistinct, shuffle, spellable, type Word } from "@/lib/miniGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import type { GameLang, MiniResult } from "./MiniGames";

const ROUNDS = 8;

interface Tile {
  id: number;
  g: string;
}

/** Keping huruf kata sasaran ditambah satu–dua pengecoh dari kata lain. */
function makeTiles(w: Word, pool: Word[]): Tile[] {
  const parts = graphemes(w.word);
  const own = new Set(parts);
  const extraCount = parts.length <= 3 ? 2 : parts.length <= 6 ? 1 : 0;
  const extras: string[] = [];
  for (const o of shuffle(pool)) {
    if (extras.length >= extraCount) break;
    const g = shuffle(graphemes(o.word)).find((x) => !own.has(x) && !extras.includes(x) && x.trim());
    if (g) extras.push(g);
  }
  return shuffle([...parts, ...extras]).map((g, id) => ({ id, g }));
}

/**
 * Susun Kata: arti dan suara diberikan, susun keping huruf menjadi kata
 * bahasa sasaran. Bekerja untuk semua aksara karena dipecah per grafem.
 */
export function SpellGame({ lang, pool, onFinish }: { lang: GameLang; pool: Word[]; onFinish: (r: MiniResult) => void }) {
  const rounds = useMemo(() => pickDistinct(pool.filter(spellable), ROUNDS), [pool]);
  const [i, setI] = useState(0);
  const w = rounds[i];
  const tiles = useMemo(() => (w ? makeTiles(w, pool) : []), [w, pool]);
  const target = useMemo(() => (w ? graphemes(w.word) : []), [w]);
  // Pilihan dan hasil disimpan bersama nomor kata, jadi langsung kosong saat kata berganti.
  const [sel, setSel] = useState<{ i: number; ids: number[]; verdict: "ok" | "bad" | null }>({ i: 0, ids: [], verdict: null });
  const picked = sel.i === i ? sel.ids : [];
  const verdict = sel.i === i ? sel.verdict : null;
  const setPicked = (ids: number[]) => setSel({ i, ids, verdict: null });
  const setVerdict = (v: "ok" | "bad") => setSel((p) => ({ ...p, i, verdict: v }));
  const stats = useRef({ correct: 0, score: 0, missed: [] as Word[] });

  useEffect(() => {
    if (w) speak(w.word, lang.tts);
  }, [w, lang.tts]);

  const answer = picked.map((id) => tiles[id]?.g ?? "");

  const check = (ids: number[]) => {
    const got = ids.map((id) => tiles[id].g).join("");
    setSel({ i, ids, verdict: null });
    if (got === w.word) {
      stats.current.correct++;
      stats.current.score += 10;
      setVerdict("ok");
      sfx.right();
      speak(w.word, lang.tts);
      tuu({ type: "answer", correct: true, source: "card" });
      setTimeout(advance, 900);
    } else {
      stats.current.missed.push(w);
      setVerdict("bad");
      sfx.wrong();
      tuu({ type: "answer", correct: false, source: "card" });
    }
  };

  const advance = () => {
    if (i + 1 >= rounds.length) {
      const s = stats.current;
      onFinish({ game: "susun", score: s.score, correct: s.correct, total: rounds.length, missed: s.missed, detail: `${s.correct} dari ${rounds.length} kata tersusun benar` });
    } else setI(i + 1);
  };

  const pick = (t: Tile) => {
    if (verdict || picked.includes(t.id) || picked.length >= target.length) return;
    sfx.tap();
    const ids = [...picked, t.id];
    setPicked(ids);
    if (ids.length === target.length) check(ids);
  };

  const unpick = (pos: number) => {
    if (verdict) return;
    sfx.pop();
    setPicked(picked.filter((_, k) => k !== pos));
  };

  if (!w) return <p className="muted">Belum ada kata yang cocok untuk disusun di level ini.</p>;

  return (
    <div className="mg-play">
      <div className="mg-hud">
        <span className="mg-round">
          Kata {i + 1} dari {rounds.length}
        </span>
        <span className="mg-score" aria-live="polite">
          {stats.current.score} <small>poin</small>
        </span>
      </div>

      <div className="sk-card">
        <span className="tiny muted">Susun kata untuk</span>
        <strong className="sk-meaning">{w.meaning}</strong>
        <button type="button" className="btn btn-sm sk-listen" onClick={() => speak(w.word, lang.tts)}>
          <Volume2 size={16} aria-hidden /> Dengarkan
        </button>
        {w.roman && <span className="sk-roman">{w.roman}</span>}
      </div>

      <div className="sk-slots" data-verdict={verdict ?? undefined} dir={lang.dir} lang={lang.tts} aria-label="Jawabanmu">
        {target.map((_, k) => (
          <button key={k} type="button" className="sk-slot" data-filled={answer[k] ? "" : undefined} onClick={() => answer[k] && unpick(k)} aria-label={answer[k] ? `Hapus ${answer[k]}` : `Kotak ${k + 1} kosong`}>
            {answer[k] ?? ""}
          </button>
        ))}
      </div>

      {verdict === "bad" ? (
        <div className="sk-reveal" role="status">
          <span className="tiny muted">Jawaban yang benar</span>
          <strong lang={lang.tts} dir={lang.dir}>
            {w.word}
          </strong>
          <button type="button" className="btn btn-primary" onClick={advance}>
            Lanjut <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      ) : (
        <>
          <div className="sk-tiles" lang={lang.tts} dir={lang.dir}>
            {tiles.map((t) => (
              <button key={t.id} type="button" className="sk-tile" disabled={picked.includes(t.id) || !!verdict} onClick={() => pick(t)}>
                {t.g}
              </button>
            ))}
          </div>
          <div className="sk-tools">
            <button type="button" className="btn btn-sm" onClick={() => picked.length && unpick(picked.length - 1)} disabled={!picked.length || !!verdict}>
              <Delete size={16} aria-hidden /> Hapus
            </button>
          </div>
        </>
      )}
    </div>
  );
}
