"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Eye, Mic, Pause, Play, Volume2 } from "lucide-react";
import { speak, stopSpeaking } from "@/lib/speech";
import { sfx } from "@/lib/sfx";
import { speechScore, voiceOf, type DialogLine, type DialogPack, type Exercise } from "@/lib/lessons";
import { Baca } from "@/components/Term";
import type { ExProps } from "./Exercises";
import { OptionMark } from "./LessonParts";

/** Satu gelembung dialog. a = lawan bicara (kiri), b = kamu (kanan). */
export function Bubble({
  line,
  who,
  side = line.who,
  tts,
  dir,
  meaning = true,
  active,
  onPlay,
}: {
  line: DialogLine;
  who: string;
  /** Sisi gelembung bila pengguna memerankan tokoh lain. */
  side?: DialogLine["who"];
  tts: string;
  dir: "ltr" | "rtl";
  meaning?: boolean;
  active?: boolean;
  onPlay?: () => void;
}) {
  return (
    <li className="dlg-line" data-who={side} data-active={active || undefined}>
      <span className="dlg-who">{who}</span>
      <div className="dlg-bubble">
        <button type="button" className="dlg-play" onClick={onPlay ?? (() => speak(voiceOf(line), tts))} aria-label={`Dengarkan: ${line.meaning}`}>
          <Volume2 size={18} aria-hidden />
        </button>
        <div className="dlg-text">
          <span lang={tts} dir={dir}>
            {line.word}
          </span>
          {line.roman && <span className="dlg-roman">{line.roman}</span>}
          {line.baca && <Baca text={line.baca} className="dlg-roman" />}
          {meaning && <span className="dlg-meaning">{line.meaning}</span>}
        </div>
      </div>
    </li>
  );
}

const whoOf = (d: DialogPack, l: DialogLine) => (l.who === "a" ? d.partner : (d.you ?? "Kamu"));

/* ---------- 1. Baca dan dengarkan seluruh dialog ---------- */

export function DialogView({ ex, tts, dir, locked, autoDone }: ExProps<Extract<Exercise, { type: "dialog" }>>) {
  const { dialog } = ex;
  const [at, setAt] = useState<number | null>(null);
  const [meaning, setMeaning] = useState(true);
  const run = useRef(0);

  const stop = () => {
    run.current++;
    stopSpeaking();
    setAt(null);
  };
  useEffect(() => () => {
    run.current++;
    stopSpeaking();
  }, []);

  // Putar baris demi baris; jeda singkat di antara giliran bicara.
  const playFrom = (i: number, token = ++run.current) => {
    if (token !== run.current) return;
    if (i >= dialog.lines.length) {
      setAt(null);
      return;
    }
    setAt(i);
    speak(voiceOf(dialog.lines[i]), tts, { onEnd: () => window.setTimeout(() => playFrom(i + 1, token), 450) });
  };

  return (
    <div className="ex ex-dialog">
      <span className="ex-badge">Percakapan</span>
      <h2 className="ex-title">{dialog.title}</h2>
      <p className="dlg-scene">
        {dialog.scene} Ikana memerankan {dialog.partner.toLowerCase()}, kamu {dialog.you ? `memerankan ${dialog.you.toLowerCase()}` : "menjadi dirimu sendiri"}.
      </p>
      <div className="dlg-tools">
        <button type="button" className="btn btn-sm" onClick={() => (at === null ? playFrom(0) : stop())} disabled={locked}>
          {at === null ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          {at === null ? "Putar percakapan" : "Hentikan"}
        </button>
        <label className="dlg-toggle">
          <input type="checkbox" checked={meaning} onChange={(e) => setMeaning(e.target.checked)} />
          Tampilkan arti
        </label>
      </div>
      <ol className="dlg-chat">
        {dialog.lines.map((l, i) => (
          <Bubble
            key={l.id}
            line={l}
            who={whoOf(dialog, l)}
            tts={tts}
            dir={dir}
            meaning={meaning}
            active={at === i}
            onPlay={() => {
              run.current++;
              setAt(null);
              speak(voiceOf(l), tts);
            }}
          />
        ))}
      </ol>
      <button
        type="button"
        className="btn btn-lg dlg-ready"
        onClick={() => {
          stop();
          autoDone("skip");
        }}
        disabled={locked}
      >
        Aku siap berlatih
      </button>
    </div>
  );
}

/* ---------- 2. Pilih balasan yang tepat ---------- */

export function DialogReply({ ex, tts, dir, locked, setChecker, hint = 0 }: ExProps<Extract<Exercise, { type: "reply" }>>) {
  const { dialog, at, options } = ex;
  const line = dialog.lines[at];
  const before = dialog.lines.slice(Math.max(0, at - 2), at);
  const [picked, setPicked] = useState<string | null>(null);
  const wrongOrder = useMemo(() => options.filter((o) => o.id !== line.id).sort(() => Math.random() - 0.5), [options, line.id]);
  const struck = new Set(wrongOrder.slice(0, hint).map((o) => o.id));

  useEffect(() => {
    const prev = dialog.lines[at - 1];
    if (prev) speak(voiceOf(prev), tts);
  }, [dialog, at, tts]);

  useEffect(() => {
    setChecker(
      picked
        ? () => ({
            ok: picked === line.id,
            solution: line.word,
            solutionRoman: line.roman ?? line.baca,
            say: voiceOf(line),
            note: `Artinya: “${line.meaning}”`,
          })
        : null,
    );
  }, [picked, line, setChecker]);

  const choose = (id: string) => {
    setPicked(id);
    sfx.tap();
    const o = options.find((x) => x.id === id);
    if (o) speak(voiceOf(o), tts);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (locked) return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length && !struck.has(options[n - 1].id)) choose(options[n - 1].id);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, locked, hint]);

  return (
    <div className="ex ex-dialog">
      <span className="ex-badge">Percakapan</span>
      <h2 className="ex-title">Pilih balasanmu</h2>
      <ol className="dlg-chat">
        {before.map((l) => (
          <Bubble key={l.id} line={l} who={whoOf(dialog, l)} tts={tts} dir={dir} meaning={l.who === "a"} />
        ))}
        <li className="dlg-line dlg-yours" data-who="b">
          <span className="dlg-who">{dialog.you ?? "Kamu"}</span>
          <div className="dlg-bubble dlg-empty" aria-hidden>
            …
          </div>
        </li>
      </ol>
      {hint > 0 && <p className="ex-hint-note small">Satu pilihan yang salah sudah dicoret.</p>}
      <ul className="ex-options ex-options-target">
        {options.map((o, i) => (
          <li key={o.id}>
            <button
              type="button"
              className="ex-option"
              aria-pressed={picked === o.id}
              data-state={locked ? (o.id === line.id ? "right" : picked === o.id ? "wrong" : undefined) : undefined}
              data-struck={struck.has(o.id) || undefined}
              disabled={locked || struck.has(o.id)}
              onClick={() => choose(o.id)}
            >
              <kbd aria-hidden>{i + 1}</kbd>
              <span className="ex-option-text">
                <span lang={tts} dir={dir}>
                  {o.word}
                </span>
                {o.roman && <span className="ex-roman">{o.roman}</span>}
              </span>
              {locked && <OptionMark state={o.id === line.id ? "right" : picked === o.id ? "wrong" : undefined} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 3. Bermain peran: ucapkan balasanmu ---------- */

interface Rec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

/** Nilai minimal kecocokan ucapan dengan kalimat (0..1). */
const SPEAK_PASS = 0.6;

export function DialogRoleplay({ ex, tts, dir, locked, autoDone }: ExProps<Extract<Exercise, { type: "roleplay" }>>) {
  const { dialog, at } = ex;
  const line = dialog.lines[at];
  const prev = dialog.lines[at - 1];
  const [peek, setPeek] = useState(false);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const rec = useRef<Rec | null>(null);

  useEffect(() => {
    if (prev) speak(voiceOf(prev), tts);
    return () => rec.current?.stop();
  }, [prev, tts]);

  const start = () => {
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const R = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!R) return;
    stopSpeaking();
    const r = new R();
    r.lang = tts;
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => {
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript);
      const best = Math.max(...alts.map((a) => speechScore(a, line.word)), 0);
      setHeard(alts[0] ?? "");
      autoDone({
        ok: best >= SPEAK_PASS,
        solution: line.word,
        solutionRoman: line.roman ?? line.baca,
        say: voiceOf(line),
        note: `Terdengar: “${alts[0] ?? ""}” · kecocokan ${Math.round(best * 100)}%`,
      });
    };
    r.onerror = (e) => setErr(e.error === "not-allowed" ? "Izin mikrofon ditolak." : "Suara tidak tertangkap. Coba lagi.");
    r.onend = () => setListening(false);
    rec.current = r;
    setErr(null);
    setListening(true);
    r.start();
  };

  return (
    <div className="ex ex-dialog">
      <span className="ex-badge">Bermain peran</span>
      <h2 className="ex-title">Giliranmu bicara</h2>
      <ol className="dlg-chat">
        {prev && <Bubble line={prev} who={whoOf(dialog, prev)} tts={tts} dir={dir} />}
        <li className="dlg-line dlg-yours" data-who="b">
          <span className="dlg-who">{dialog.you ?? "Kamu"}</span>
          <div className="dlg-bubble dlg-say">
            <span className="dlg-meaning">Katakan: “{line.meaning}”</span>
            {peek || locked ? (
              <div className="dlg-text">
                <span lang={tts} dir={dir}>
                  {line.word}
                </span>
                {line.roman && <span className="dlg-roman">{line.roman}</span>}
                {line.baca && <Baca text={line.baca} className="dlg-roman" />}
              </div>
            ) : (
              <button type="button" className="btn btn-quiet btn-sm dlg-peek" onClick={() => setPeek(true)}>
                <Eye size={16} aria-hidden /> Intip kalimatnya
              </button>
            )}
          </div>
        </li>
      </ol>
      <div className="dlg-tools">
        <button type="button" className="btn btn-sm" onClick={() => speak(voiceOf(line), tts)} disabled={!peek && !locked}>
          <Volume2 size={16} aria-hidden /> Dengarkan contoh
        </button>
      </div>
      <button type="button" className="ex-mic" data-on={listening || undefined} onClick={start} disabled={locked || listening}>
        <Mic size={28} strokeWidth={2} aria-hidden />
        {listening ? "Mendengarkan..." : "Ketuk lalu bicara"}
      </button>
      {heard !== null && <p className="small muted">Terdengar: “{heard}”</p>}
      {err && <p className="small muted">{err}</p>}
      <button type="button" className="btn btn-quiet btn-sm" onClick={() => autoDone("skip")} disabled={locked}>
        Tidak bisa bicara sekarang
      </button>
    </div>
  );
}
