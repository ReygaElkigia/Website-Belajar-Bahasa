"use client";

import { useEffect, useRef, useState } from "react";
import { Keyboard, Lightbulb, Mic, Square, Volume2 } from "lucide-react";
import { speak, stopSpeaking } from "@/lib/speech";
import { FREE_MIN_KEYWORDS, FREE_MIN_WORDS, gradeFree, voiceOf, type Exercise } from "@/lib/lessons";
import { Baca } from "@/components/Term";
import type { ExProps } from "./Exercises";

interface Rec {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

const recognizer = () => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

/**
 * Bicara bebas: Ikana bertanya, pengguna menjawab dengan kalimatnya sendiri
 * lewat mikrofon (atau mengetik). Jawaban dinilai dari kata kunci unit yang
 * dipakai dan panjangnya, lalu dibandingkan dengan contoh jawaban.
 */
export function FreeSpeak({ ex, tts, dir, locked, autoDone }: ExProps<Extract<Exercise, { type: "free" }>>) {
  const { question, answer, keywords } = ex.prompt;
  const [canMic, setCanMic] = useState(false);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const rec = useRef<Rec | null>(null);
  const heard = useRef("");

  useEffect(() => {
    const has = !!recognizer();
    setCanMic(has);
    setTyping(!has);
    speak(voiceOf(question), tts);
    return () => rec.current?.stop();
  }, [question, tts]);

  const submit = (value: string) => {
    const said = value.trim();
    if (!said) {
      setErr("Belum ada jawaban yang tertangkap. Coba lagi.");
      return;
    }
    const g = gradeFree(said, keywords.map((k) => k.word), tts);
    const usedNote = g.used.length ? `Kata kunci terpakai: ${g.used.join(", ")}.` : "Belum ada kata kunci unit yang terpakai.";
    const why = g.ok
      ? ""
      : g.used.length < FREE_MIN_KEYWORDS
        ? ` Pakai minimal ${FREE_MIN_KEYWORDS} kata kunci.`
        : ` Jawab lebih panjang, minimal ${FREE_MIN_WORDS} kata.`;
    autoDone({
      ok: g.ok,
      score: g.score,
      solution: answer.word,
      solutionRoman: answer.roman ?? answer.baca,
      say: voiceOf(answer),
      solutionLabel: "Contoh jawaban",
      note: `Jawabanmu: “${said}” · ${g.words} kata · nilai ${g.score}. ${usedNote}${why} Arti contoh jawaban: “${answer.meaning}”`,
    });
  };

  const start = () => {
    const R = recognizer();
    if (!R) return;
    stopSpeaking();
    heard.current = "";
    const r = new R();
    r.lang = tts;
    r.continuous = true;
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      heard.current = Array.from(e.results)
        .map((res) => res[0]?.transcript ?? "")
        .join(" ");
      setText(heard.current);
    };
    r.onerror = (e) => setErr(e.error === "not-allowed" ? "Izin mikrofon ditolak. Kamu bisa mengetik jawabannya." : "Suara tidak tertangkap. Coba lagi.");
    r.onend = () => {
      setListening(false);
      rec.current = null;
      if (heard.current.trim()) submit(heard.current);
    };
    rec.current = r;
    setErr(null);
    setListening(true);
    r.start();
  };

  const stop = () => rec.current?.stop();

  return (
    <div className="ex ex-dialog ex-free">
      <span className="ex-badge">Bicara bebas</span>
      <h2 className="ex-title">Jawab dengan kalimatmu sendiri</h2>
      <ol className="dlg-chat">
        <li className="dlg-line" data-who="a">
          <span className="dlg-who">Ikana bertanya</span>
          <div className="dlg-bubble">
            <button type="button" className="dlg-play" onClick={() => speak(voiceOf(question), tts)} aria-label={`Dengarkan: ${question.meaning}`}>
              <Volume2 size={18} aria-hidden />
            </button>
            <div className="dlg-text">
              <span lang={tts} dir={dir}>
                {question.word}
              </span>
              {question.roman && <span className="dlg-roman">{question.roman}</span>}
              {question.baca && <Baca text={question.baca} className="dlg-roman" />}
              <span className="dlg-meaning">{question.meaning}</span>
            </div>
          </div>
        </li>
      </ol>

      <div className="free-keys">
        <p className="small muted">
          <Lightbulb size={15} aria-hidden /> Pakai minimal {FREE_MIN_KEYWORDS} kata ini dalam {FREE_MIN_WORDS} kata atau lebih:
        </p>
        <ul>
          {keywords.map((k) => (
            <li key={k.word}>
              <span lang={tts} dir={dir}>
                {k.word}
              </span>
              {k.reading && <span className="free-key-roman">{k.reading}</span>}
              <span className="free-key-meaning">{k.meaning}</span>
            </li>
          ))}
        </ul>
      </div>

      {typing ? (
        <form
          className="free-type"
          onSubmit={(e) => {
            e.preventDefault();
            submit(text);
          }}
        >
          <label className="small muted" htmlFor="free-answer">
            Tulis jawabanmu dalam bahasa sasaran
          </label>
          <textarea id="free-answer" lang={tts} dir={dir} rows={3} value={text} onChange={(e) => setText(e.target.value)} disabled={locked} />
          <button type="submit" className="btn btn-primary btn-sm" disabled={locked || !text.trim()}>
            Periksa jawaban
          </button>
        </form>
      ) : (
        <>
          <button type="button" className="ex-mic" data-on={listening || undefined} onClick={listening ? stop : start} disabled={locked}>
            {listening ? <Square size={26} strokeWidth={2} aria-hidden /> : <Mic size={28} strokeWidth={2} aria-hidden />}
            {listening ? "Selesai bicara" : "Ketuk lalu jawab"}
          </button>
          {listening && <p className="small muted">Bicara dengan tenang saja. Ketuk lagi kalau sudah selesai.</p>}
          {text && !listening && <p className="small muted">Terdengar: “{text}”</p>}
        </>
      )}
      {err && <p className="small muted">{err}</p>}
      <div className="free-alt">
        {canMic && (
          <button type="button" className="btn btn-quiet btn-sm" onClick={() => setTyping((t) => !t)} disabled={locked || listening}>
            {typing ? <Mic size={16} aria-hidden /> : <Keyboard size={16} aria-hidden />} {typing ? "Jawab dengan suara" : "Ketik saja"}
          </button>
        )}
        <button type="button" className="btn btn-quiet btn-sm" onClick={() => autoDone("skip")} disabled={locked || listening}>
          Lihat contoh jawaban
        </button>
      </div>
    </div>
  );
}
