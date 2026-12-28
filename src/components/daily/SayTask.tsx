"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Blocks, Check, ChevronRight, Eye, Mic, SkipForward, Snail, Volume2, X } from "lucide-react";
import type { TuuMood } from "@/components/companion/TuuSprite";
import { burst, buzz, calm, useTileFlight } from "@/components/lesson/lessonFx";
import { Baca } from "@/components/Term";
import type { DailyPhrase } from "@/data/daily";
import { DAILY_TRIES, type DailyResult } from "@/lib/daily";
import { mainForm, segment } from "@/lib/lessons";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";
import { useMic } from "@/lib/useMic";
import type { DailyLangProps } from "./PhraseRow";
import { PASS_SCORE, bestOf, heardPieces, noSpaces, pieces, wordKey } from "./pieces";

export interface Scene {
  mood: TuuMood;
  text: string;
}

interface Try {
  text: string;
  score: number;
  quiet?: boolean;
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const shuffle = <T,>(a: T[]) =>
  a
    .map((v) => [Math.random(), v] as const)
    .sort((x, y) => x[0] - y[0])
    .map((x) => x[1]);

/**
 * Satu kalimat: dengarkan, lalu ucapkan (atau susun ubin kata bila tidak bisa bicara).
 * Kata yang sudah terdengar jelas terbuka satu per satu; sisanya tetap tertutup
 * sampai berhasil atau kesempatannya habis.
 */
export function SayTask({
  phrase,
  pool,
  lang,
  voice,
  canMic,
  onScene,
  onResult,
  onNext,
  nextLabel,
}: {
  phrase: DailyPhrase;
  /** Kalimat lain, sumber ubin pengecoh. */
  pool: DailyPhrase[];
  lang: DailyLangProps;
  /** Perangkat bisa membacakan kalimat. Tanpa suara, tulisannya ditampilkan sejak awal. */
  voice: boolean;
  canMic: boolean;
  onScene: (s: Scene) => void;
  onResult: (r: DailyResult) => void;
  onNext: () => void;
  nextLabel: string;
}) {
  const { tts, dir } = lang;
  const list = useMemo(() => pieces(phrase.word, tts), [phrase, tts]);
  const [mode, setMode] = useState<"say" | "tiles">(canMic ? "say" : "tiles");
  const [tries, setTries] = useState<Try[]>([]);
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set());
  const [end, setEnd] = useState<"ok" | "bad" | "skip" | null>(null);
  const [hint, setHint] = useState(false);
  const [playing, setPlaying] = useState<"normal" | "slow" | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const turn = useRef(0);
  const scene = useRef(onScene);
  useEffect(() => {
    scene.current = onScene;
  });

  const say = (slow = false) => {
    const mine = ++turn.current;
    const stop = () => mine === turn.current && setPlaying(null);
    setPlaying(slow ? "slow" : "normal");
    speak(mainForm(phrase.word), tts, { slow, onEnd: stop });
    // Sebagian peramban tidak mengabari saat suaranya selesai atau diblokir.
    window.setTimeout(stop, 2500 + mainForm(phrase.word).length * (slow ? 260 : 160));
  };

  // Kalimat dibacakan sekali begitu layarnya tampil.
  useEffect(() => {
    scene.current(voice ? { mood: "wave", text: pick(["Dengarkan aku, ya!", "Telinga siap? Ini kalimatnya.", "Simak baik-baik!"]) } : { mood: "wave", text: canMic ? "Baca kalimat ini keras-keras!" : "Susun kalimat ini!" });
    const t = window.setTimeout(() => voice && say(), 450);
    return () => {
      window.clearTimeout(t);
      turn.current++;
      stopSpeaking();
    };
    // Sekali saja per kalimat (komponen ini dibuat ulang tiap ganti kalimat).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (end) next.current?.focus({ preventScroll: true });
  }, [end]);

  const left = DAILY_TRIES - tries.length;
  const last = tries[tries.length - 1];
  const spoken = (l: Try[]) => l.filter((t) => !t.quiet).map((t) => t.text);

  const finish = (outcome: "ok" | "bad" | "skip", l: Try[], quiet = false) => {
    setEnd(outcome);
    if (outcome === "ok") {
      sfx.right();
      burst(card.current, "#2fb36b", 18);
      scene.current({ mood: "love", text: quiet ? pick(["Susunannya pas!", "Betul semua!"]) : pick(["Jelas sekali!", "Ucapanmu bagus!", "Keren, persis!"]) });
    } else {
      if (outcome === "bad") sfx.wrong();
      else sfx.tap();
      scene.current(outcome === "bad" ? { mood: "sad", text: "Sulit, ya? Kita ulang nanti." } : { mood: "wink", text: "Oke, lain waktu, ya." });
    }
    buzz(outcome === "ok");
    onResult({ id: phrase.id, ok: outcome === "ok", heard: spoken(l), ...(outcome === "skip" ? { skipped: true } : {}), ...(quiet ? { quiet: true } : {}) });
  };

  const attempt = (t: Try, opened: Set<number>) => {
    if (end) return;
    const l = [...tries, t];
    const seen = new Set([...open, ...opened]);
    setTries(l);
    setOpen(seen);
    if (t.score >= PASS_SCORE) return finish("ok", l, t.quiet);
    if (l.length >= DAILY_TRIES) return finish("bad", l, t.quiet);
    sfx.wrong();
    buzz(false);
    if (!calm()) card.current?.animate([{ transform: "none" }, { transform: "translateX(-7px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 260 });
    const some = opened.size > 0;
    scene.current({ mood: "cheer", text: some ? "Sebagian sudah pas. Sekali lagi!" : "Belum pas. Dengarkan pelan, yuk." });
  };

  const mic = useMic(tts, (guesses) => {
    const b = bestOf(guesses, phrase.word);
    attempt(b, heardPieces(list, b.text, tts));
  });
  const listen = () => {
    turn.current++;
    setPlaying(null);
    if (mic.on) return mic.stop();
    scene.current({ mood: "listen", text: "Aku dengarkan..." });
    mic.start();
  };

  const over = end !== null;
  const shown = (i: number) => over || (!voice && mode === "say") || open.has(i);
  const words = list.filter((p) => p.units.length).length;
  const got = list.filter((p, i) => p.units.length && open.has(i)).length;
  const gap = noSpaces(tts) ? "" : undefined;

  return (
    <div className="dl-task" data-end={end ?? undefined}>
      <div className="dl-card" ref={card} data-playing={playing ?? undefined}>
        <div className="dl-words" lang={tts} dir={dir} data-tight={gap === "" || undefined}>
          {list.map((p, i) =>
            shown(i) ? (
              <span key={i} className="dl-word" data-miss={(end === "bad" && !open.has(i) && !!p.units.length) || undefined} style={{ "--i": i } as React.CSSProperties}>
                {p.text}
              </span>
            ) : (
              <i key={i} className="dl-pill" style={{ "--i": i, width: `${Math.min(6, Math.max(1.5, Array.from(p.text).length * (gap === "" ? 1 : 0.56)))}em` } as React.CSSProperties} aria-hidden />
            ),
          )}
          {!over && voice && <span className="sr-only">{got ? `${got} dari ${words} kata sudah terbuka` : "Tulisannya masih tertutup"}</span>}
        </div>
        {over && (phrase.roman || phrase.baca) && (
          <p className="dl-reading">
            {phrase.roman && <span className="dl-roman">{phrase.roman}</span>}
            {phrase.baca && <Baca text={phrase.baca} className="dl-baca" />}
          </p>
        )}
        {over || hint || (!voice && mode === "tiles") ? (
          <p className="dl-meaning">{phrase.meaning}</p>
        ) : (
          <button type="button" className="dl-hint" onClick={() => (sfx.flip(), setHint(true))}>
            <Eye size={16} aria-hidden /> Lihat artinya
          </button>
        )}
        <div className="dl-audio">
          <button type="button" onClick={() => say()} data-on={playing === "normal" || undefined}>
            <Volume2 size={20} aria-hidden /> Dengar
          </button>
          <button type="button" onClick={() => say(true)} data-on={playing === "slow" || undefined}>
            <Snail size={20} aria-hidden /> Pelan
          </button>
        </div>
      </div>

      {!over && (
        <>
          {last && (
            <div className="dl-heard" role="status">
              {!last.quiet && <Meter value={last.score} />}
              <p>
                {last.quiet ? (
                  "Belum pas. Kata yang letaknya benar tetap di tempatnya."
                ) : (
                  <>
                    Terdengar: “{last.text || "tidak ada kata"}”.{" "}
                    {got > 0 && got < words ? "Kata yang sudah jelas terbuka. Ulangi seluruh kalimatnya." : "Dengarkan pelan, lalu ulangi."}
                  </>
                )}
              </p>
            </div>
          )}
          {mode === "say" ? (
            <div className="dl-mic-box">
              <button type="button" className="dl-mic" data-on={mic.on || undefined} onClick={listen} aria-describedby="dl-mic-note">
                {mic.on ? (
                  <span className="dl-bars" aria-hidden>
                    {[0, 1, 2, 3, 4].map((k) => (
                      <i key={k} style={{ "--i": k } as React.CSSProperties} />
                    ))}
                  </span>
                ) : (
                  <Mic size={38} strokeWidth={2.2} aria-hidden />
                )}
                <span className="sr-only">{mic.on ? "Batalkan" : "Bicara"}</span>
              </button>
              <p id="dl-mic-note" className="dl-mic-note">
                {mic.on ? "Bicaralah sekarang" : tries.length ? "Ketuk, lalu coba lagi" : "Ketuk, lalu tirukan"}
              </p>
              <Chances tries={tries} />
              {mic.err && (
                <p className="dl-err" role="alert">
                  {mic.err}
                </p>
              )}
            </div>
          ) : (
            <Tiles phrase={phrase} pool={pool} lang={lang} left={left} tries={tries} onCheck={(ok, text) => attempt({ text, score: ok ? 1 : 0, quiet: true }, new Set())} />
          )}
          {!canMic && <p className="dl-nomic">Browser ini belum bisa mendengar ucapan. Untuk latihan bicara, buka Tutur di Chrome, Edge, atau Safari.</p>}
          <div className="dl-other">
            {canMic &&
              (mode === "say" ? (
                <button type="button" onClick={() => (mic.stop(), sfx.tap(), setMode("tiles"), onScene({ mood: "think", text: "Susun saja kata-katanya." }))}>
                  <Blocks size={17} aria-hidden /> Tidak bisa bicara
                </button>
              ) : (
                <button type="button" onClick={() => (sfx.tap(), setMode("say"), onScene({ mood: "happy", text: "Asyik, aku mau dengar!" }))}>
                  <Mic size={17} aria-hidden /> Ucapkan saja
                </button>
              ))}
            <button type="button" onClick={() => (mic.stop(), finish("skip", tries))}>
              <SkipForward size={17} aria-hidden /> Lewati
            </button>
          </div>
        </>
      )}

      {over && (
        <div className="dl-after">
          <p className="dl-verdict" role="status">
            {end === "ok" ? <Check size={22} strokeWidth={3} aria-hidden /> : end === "bad" ? <X size={22} strokeWidth={3} aria-hidden /> : <SkipForward size={20} aria-hidden />}
            <span>
              <strong>{end === "ok" ? "Benar!" : end === "bad" ? "Belum tepat" : "Dilewati"}</strong>
              <span>
                {end === "ok"
                  ? last?.quiet
                    ? canMic
                      ? "Lain waktu, coba ucapkan juga."
                      : "Tirukan juga suaranya sebelum lanjut."
                    : `Kemiripan ${Math.round((last?.score ?? 1) * 100)}%${tries.length === 1 ? ", langsung di percobaan pertama." : "."}`
                  : end === "bad"
                    ? last?.quiet
                      ? "Begini susunannya. Kalimat ini masuk daftar ulang."
                      : `Terdengar: “${last?.text || "tidak ada kata"}”. Kata merah belum terdengar.`
                    : "Kalimat ini masuk daftar ulang."}
              </span>
            </span>
          </p>
          <button type="button" className="btn btn-primary btn-lg" ref={next} onClick={onNext}>
            {nextLabel} <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

function Chances({ tries }: { tries: Try[] }) {
  const left = DAILY_TRIES - tries.length;
  return (
    <span className="dl-chances" role="img" aria-label={`Sisa ${left} kesempatan`}>
      {Array.from({ length: DAILY_TRIES }, (_, i) => (
        <i key={i} data-used={i < tries.length || undefined} />
      ))}
    </span>
  );
}

/** Cincin kemiripan ucapan; garis kecilnya menandai batas benar. */
function Meter({ value }: { value: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = window.setTimeout(() => setV(value), 30);
    return () => window.clearTimeout(t);
  }, [value]);
  const r = 24;
  const len = 2 * Math.PI * r;
  return (
    <span className="dl-meter" role="img" aria-label={`Kemiripan ${Math.round(value * 100)} persen, batas benar ${PASS_SCORE * 100} persen`}>
      <svg viewBox="0 0 60 60" aria-hidden>
        <circle cx="30" cy="30" r={r} />
        <circle cx="30" cy="30" r={r} className="dl-meter-on" strokeDasharray={len} strokeDashoffset={len * (1 - v)} />
        <line x1="30" y1="1" x2="30" y2="11" transform={`rotate(${PASS_SCORE * 360} 30 30)`} />
      </svg>
      <b>{Math.round(value * 100)}%</b>
    </span>
  );
}

/** Potongan yang bukan kata utuh, mis. "てい" dari ています; tidak layak jadi pengecoh. */
const scrap = (w: string, tts: string) => noSpaces(tts) && (Array.from(w).length < 2 || /^[ぁ-ゖ]{1,2}$/.test(w));

/** Mode tanpa bicara: susun ubin kata sesuai kalimat yang didengar. */
function Tiles({ phrase, pool, lang, left, tries, onCheck }: { phrase: DailyPhrase; pool: DailyPhrase[]; lang: DailyLangProps; left: number; tries: Try[]; onCheck: (ok: boolean, text: string) => void }) {
  const { tts, dir } = lang;
  const [{ answer, tiles }] = useState(() => {
    const answer = segment(mainForm(phrase.word), tts);
    const used = new Set(answer.map(wordKey));
    const extra: string[] = [];
    for (const p of shuffle(pool)) {
      const w = pick(segment(mainForm(p.word), tts));
      if (!w || used.has(wordKey(w)) || scrap(w, tts)) continue;
      used.add(wordKey(w));
      extra.push(w);
      if (extra.length >= 3) break;
    }
    return { answer, tiles: shuffle([...answer, ...extra]) };
  });
  const [chosen, setChosen] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const snap = useTileFlight(box, chosen);
  const tap = (k: string) => {
    sfx.tap();
    snap();
    setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
  };
  const check = () => {
    const words = chosen.map((k) => tiles[Number(k)]);
    const right = words.map((w, i) => !!answer[i] && wordKey(w) === wordKey(answer[i]));
    const ok = words.length === answer.length && right.every(Boolean);
    // Yang letaknya benar dari depan tetap; sisanya kembali ke bawah.
    const keep = right.indexOf(false) < 0 ? words.length : right.indexOf(false);
    if (!ok) {
      snap();
      setChosen(chosen.slice(0, keep));
    }
    onCheck(ok, words.join(noSpaces(tts) ? "" : " "));
  };
  return (
    <div className="dl-tiles" ref={box}>
      <div className="dl-line" dir={dir} lang={tts} aria-label="Susunanmu">
        {chosen.map((k) => (
          <button key={k} type="button" className="ex-tile" data-tile={k} onClick={() => tap(k)}>
            {tiles[Number(k)]}
          </button>
        ))}
        {!chosen.length && (
          <span className="dl-line-hint" lang="id" dir="ltr">
            Ketuk kata di bawah secara berurutan
          </span>
        )}
      </div>
      <div className="dl-bank" dir={dir} lang={tts}>
        {tiles.map((t, i) => {
          const k = String(i);
          const used = chosen.includes(k);
          return (
            <button key={k} type="button" className="ex-tile" data-tile={k} data-used={used || undefined} disabled={used} onClick={() => tap(k)}>
              {t}
            </button>
          );
        })}
      </div>
      <div className="dl-check">
        <Chances tries={tries} />
        <button type="button" className="btn btn-primary" disabled={!chosen.length || !left} onClick={check}>
          Periksa
        </button>
      </div>
    </div>
  );
}
