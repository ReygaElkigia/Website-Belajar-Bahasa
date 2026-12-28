"use client";

import { calm } from "@/components/lesson/lessonFx";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronRight, Keyboard, Mic, RotateCcw, Send, Shuffle, SkipForward, Square, Volume2 } from "lucide-react";
import { speak, stopSpeaking } from "@/lib/speech";
import { mainForm } from "@/lib/lessons";
import { gainXp, noteSkill } from "@/lib/progress";
import { getProfile } from "@/lib/profile";
import { LEVELS } from "@/data/onboarding";
import { Baca } from "@/components/Term";
import { Mascot, type MascotMood } from "@/components/mascot/Mascot";
import {
  offlineEngine,
  readChatMemory,
  saveTopicDone,
  type ChatEngine,
  type ChatLevel,
  type ChatLine,
  type ChatReply,
  type ChatTopic,
} from "@/lib/ikanaChat";

interface Props {
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
  langName: string;
  topics: ChatTopic[];
  /** Mesin balasan; bawaan: penilaian di perangkat tanpa AI. */
  engine?: ChatEngine;
}

type Msg =
  | { id: number; from: "ikana"; line: ChatLine }
  | { id: number; from: "me"; text: string }
  | { id: number; from: "note"; text: string }
  | { id: number; from: "fb"; reply?: ChatReply; example: ChatLine; skipped?: boolean };

/** Pesan baru tanpa id (Omit per anggota union). */
type NewMsg = Msg extends infer M ? (M extends Msg ? Omit<M, "id"> : never) : never;

const ORDER: ChatLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
const XP_TURN = 2;
const XP_TOPIC = 10;

/* ---------- Pengenal suara ---------- */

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
type RecCtor = new () => Rec;

function recognizer(): RecCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  return w.SpeechRecognition || w.webkitSpeechRecognition;
}

/* ---------- Kalimat bahasa target ---------- */

function Line({ line, tts, dir, showMeaning, big }: { line: ChatLine; tts: string; dir: "ltr" | "rtl"; showMeaning: boolean; big?: boolean }) {
  return (
    <div className="chat-line">
      <div className="chat-line-row">
        <span className={big ? "chat-text chat-text-big" : "chat-text"} lang={tts} dir={dir}>
          {mainForm(line.word)}
        </span>
        <button type="button" className="chat-say" aria-label="Dengarkan" onClick={() => speak(mainForm(line.word), tts)}>
          <Volume2 size={16} aria-hidden />
        </button>
      </div>
      {line.roman && <span className="chat-roman">{line.roman}</span>}
      {line.baca && <Baca text={line.baca} />}
      {showMeaning && line.meaning && <span className="chat-meaning">{line.meaning}</span>}
    </div>
  );
}

/* ---------- Komponen utama ---------- */

export function IkanaChat({ slug, tts, dir, langName, topics, engine = offlineEngine }: Props) {
  const levels = useMemo(() => ORDER.filter((lv) => topics.some((t) => t.level === lv)), [topics]);
  const [level, setLevel] = useState<ChatLevel>(levels[0] ?? "A1");
  const [done, setDone] = useState<string[]>([]);
  const [topic, setTopic] = useState<ChatTopic | null>(null);
  const [step, setStep] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [waiting, setWaiting] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [canMic, setCanMic] = useState(false);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [micErr, setMicErr] = useState<string | null>(null);
  // Hasil terbaik per pertanyaan (dijawab ulang tidak dihitung dua kali).
  const [score, setScore] = useState<Record<number, boolean>>({});
  const [finished, setFinished] = useState(false);
  const rec = useRef<Rec | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  // Tingkat awal: topik terakhir, lalu tingkat dari profil, lalu tingkat terendah.
  useEffect(() => {
    const has = !!recognizer();
    setCanMic(has);
    setTyping(!has);
    const mem = readChatMemory();
    setDone(mem.done[slug] ?? []);
    const last = topics.find((t) => t.id === mem.last?.[slug]);
    const prof = getProfile();
    const start = prof && !prof.skipped && prof.lang === slug ? LEVELS.find((l) => l.id === prof.level)?.start : undefined;
    const lv = last?.level ?? (start && levels.includes(start) ? start : undefined);
    if (lv) setLevel(lv);
    return () => {
      rec.current?.stop();
      stopSpeaking();
    };
  }, [slug, topics, levels]);

  useEffect(() => {
    if (topic) endRef.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [msgs, waiting, finished, topic]);

  const push = (m: NewMsg) => setMsgs((list) => [...list, { ...m, id: nextId.current++ } as Msg]);

  const ask = (t: ChatTopic, i: number) => {
    const line = t.turns[i].ask;
    if (t.turns[i].kind === "open" && (i === 0 || t.turns[i - 1].kind === "dialog")) {
      push({ from: "note", text: i === 0 ? "Ikana ingin tahu pendapatmu." : "Peran selesai. Sekarang Ikana ingin tahu pendapatmu sendiri." });
    }
    push({ from: "ikana", line });
    setWaiting(true);
    setText("");
    setMicErr(null);
    speak(mainForm(line.word), tts);
  };

  const start = (t: ChatTopic) => {
    stopSpeaking();
    setTopic(t);
    setStep(0);
    setMsgs([]);
    setScore({});
    setFinished(false);
    ask(t, 0);
  };

  const pickRandom = () => {
    const list = topics.filter((t) => t.level === level);
    const fresh = list.filter((t) => !done.includes(t.id));
    const pool = fresh.length ? fresh : list;
    if (pool.length) start(pool[Math.floor(Math.random() * pool.length)]);
  };

  const submit = (answer: string) => {
    if (!topic || !waiting) return;
    const turn = topic.turns[step];
    const said = answer.trim();
    if (said) push({ from: "me", text: said });
    const reply = engine.reply(turn, said, { slug, tts, langName });
    if (reply.verdict === "empty") {
      setMicErr(reply.note);
      return;
    }
    push({ from: "fb", reply, example: turn.example });
    if (reply.react) speak(mainForm(reply.react.word), tts);
    if (reply.retry) {
      setText("");
      return;
    }
    setWaiting(false);
    setText("");
    const first = !(step in score);
    setScore((s) => ({ ...s, [step]: s[step] || reply.verdict === "great" }));
    if (first) {
      noteSkill(slug, "bicara", reply.verdict === "great" || reply.verdict === "good");
      gainXp(XP_TURN, "Tanya jawab dengan Ikana", slug);
    }
  };

  const skip = () => {
    if (!topic || !waiting) return;
    push({ from: "fb", example: topic.turns[step].example, skipped: true });
    setWaiting(false);
  };

  const retry = () => {
    if (!topic) return;
    setWaiting(true);
    setText("");
    setMicErr(null);
  };

  const next = () => {
    if (!topic) return;
    const i = step + 1;
    if (i >= topic.turns.length) {
      setFinished(true);
      if (!done.includes(topic.id)) setDone((d) => [...d, topic.id]);
      saveTopicDone(slug, topic.id);
      if (Object.keys(score).length > 0) gainXp(XP_TOPIC, "Topik tanya jawab selesai", slug);
      return;
    }
    setStep(i);
    ask(topic, i);
  };

  const listen = () => {
    const R = recognizer();
    if (!R) return;
    if (listening) {
      rec.current?.stop();
      return;
    }
    stopSpeaking();
    const r = new R();
    r.lang = tts;
    r.interimResults = false;
    r.maxAlternatives = 1;
    let heard = "";
    r.onresult = (e) => {
      heard = Array.from(e.results)
        .map((res) => res[0]?.transcript ?? "")
        .join(" ");
    };
    r.onerror = (e) =>
      setMicErr(
        e.error === "not-allowed"
          ? "Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser, atau ketik jawabanmu."
          : e.error === "no-speech"
            ? "Suaramu tidak terdengar. Coba lagi lebih dekat ke mikrofon."
            : "Suara tidak tertangkap. Coba lagi, atau ketik jawabanmu.",
      );
    r.onend = () => {
      setListening(false);
      if (heard.trim()) submit(heard);
    };
    rec.current = r;
    setMicErr(null);
    setListening(true);
    try {
      r.start();
    } catch {
      setListening(false);
    }
  };

  /* ---------- Layar pilih topik ---------- */

  if (!topic) {
    const list = topics.filter((t) => t.level === level);
    return (
      <div className="chat-pick">
        <div className="chat-hello">
          <Mascot mood="happy" size={88} />
          <div>
            <p className="chat-hello-title">Ngobrol dengan Ikana</p>
            <p className="small muted">
              Ikana bertanya dalam bahasa {langName}. Jawab bebas dengan kalimatmu sendiri {canMic ? "lewat mikrofon atau ketik" : "dengan mengetik"}, lalu
              bandingkan dengan contoh jawabannya.
            </p>
          </div>
        </div>

        <div className="chips chips-scroll" role="group" aria-label="Pilih tingkat">
          {levels.map((lv) => (
            <button key={lv} type="button" className="chip" aria-pressed={lv === level} onClick={() => setLevel(lv)}>
              {lv}
            </button>
          ))}
        </div>

        <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
          <button type="button" className="btn btn-primary" onClick={pickRandom} disabled={!list.length}>
            <Shuffle size={16} aria-hidden /> Topik acak {level}
          </button>
          <label className="chat-toggle small">
            <input type="checkbox" checked={showMeaning} onChange={(e) => setShowMeaning(e.target.checked)} /> Tampilkan arti
          </label>
        </div>

        <ul className="chat-topics">
          {list.map((t) => (
            <li key={t.id}>
              <button type="button" className="chat-topic" onClick={() => start(t)}>
                <span className="chat-topic-main">
                  <strong>{t.title}</strong>
                  <span className="tiny muted">
                    {t.turns.length} pertanyaan{t.partner ? ` · Ikana jadi ${t.partner.toLowerCase()}` : ""}
                  </span>
                </span>
                {done.includes(t.id) ? (
                  <span className="chat-topic-done" aria-label="Sudah dicoba">
                    <Check size={16} aria-hidden />
                  </span>
                ) : (
                  <ChevronRight size={18} aria-hidden />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  /* ---------- Layar obrolan ---------- */

  const great = Object.values(score).filter(Boolean).length;
  const mood: MascotMood = (() => {
    for (let i = msgs.length - 1; i >= 0; i--) {
      const m = msgs[i];
      if (m.from === "fb") return m.reply?.mood ?? "idle";
      if (m.from === "ikana") return "idle";
    }
    return "idle";
  })();

  return (
    <div className="chat">
      <div className="chat-head">
        <Mascot mood={finished ? "cheer" : mood} size={64} />
        <div className="chat-head-main">
          <p className="chat-head-title">
            {topic.title} <span className="level">{topic.level}</span>
          </p>
          <p className="tiny muted">
            {finished ? "Selesai" : `Pertanyaan ${step + 1} dari ${topic.turns.length}`}
            {topic.partner && !finished && topic.turns[step].kind === "dialog" ? ` · Ikana jadi ${topic.partner.toLowerCase()}${topic.you ? `, kamu jadi ${topic.you.toLowerCase()}` : ""}` : ""}
          </p>
        </div>
        <button type="button" className="btn btn-sm btn-quiet" onClick={() => (stopSpeaking(), setTopic(null))}>
          Ganti topik
        </button>
      </div>

      {topic.scene && <p className="chat-scene small">{topic.scene}</p>}

      <label className="chat-toggle small">
        <input type="checkbox" checked={showMeaning} onChange={(e) => setShowMeaning(e.target.checked)} /> Tampilkan arti
      </label>

      <ol className="chat-log" aria-live="polite">
        {msgs.map((m) =>
          m.from === "ikana" ? (
            <li key={m.id} className="chat-msg chat-ikana">
              <span className="chat-who">Ikana</span>
              <Line line={m.line} tts={tts} dir={dir} showMeaning={showMeaning} big />
            </li>
          ) : m.from === "note" ? (
            <li key={m.id} className="chat-note tiny">
              {m.text}
            </li>
          ) : m.from === "me" ? (
            <li key={m.id} className="chat-msg chat-me">
              <span className="chat-who">Kamu</span>
              <span lang={tts} dir="auto">
                {m.text}
              </span>
            </li>
          ) : (
            <li key={m.id} className="chat-msg chat-fb" data-verdict={m.skipped ? "skip" : m.reply?.verdict}>
              {m.reply?.react && (
                <span className="chat-react">
                  <span lang={tts} dir={dir}>
                    {m.reply.react.word}
                  </span>
                  {m.reply.react.roman && (
                    <span className="chat-roman" dir="ltr">
                      {m.reply.react.roman}
                    </span>
                  )}
                </span>
              )}
              <p className="small">{m.skipped ? "Tidak apa-apa. Begini salah satu cara menjawabnya:" : m.reply?.note}</p>
              {(!m.reply?.retry || m.skipped) && (
                <div className="chat-example">
                  <span className="tiny muted">Contoh jawaban</span>
                  <Line line={m.example} tts={tts} dir={dir} showMeaning={showMeaning} />
                </div>
              )}
            </li>
          ),
        )}
      </ol>

      {finished ? (
        <div className="chat-end">
          <p>
            <strong>Obrolan selesai!</strong> Kamu menjawab {Object.keys(score).length} dari {topic.turns.length} pertanyaan
            {great ? `, ${great} di antaranya sangat bagus` : ""}.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={pickRandom}>
              <Shuffle size={16} aria-hidden /> Topik lain
            </button>
            <button type="button" className="btn" onClick={() => start(topic)}>
              <RotateCcw size={16} aria-hidden /> Ulangi topik ini
            </button>
          </div>
        </div>
      ) : waiting ? (
        <div className="chat-compose">
          {canMic && !typing && (
            <button type="button" className="btn btn-primary chat-mic" data-on={listening || undefined} onClick={listen}>
              {listening ? <Square size={18} aria-hidden /> : <Mic size={18} aria-hidden />}
              {listening ? "Selesai bicara" : "Jawab dengan suara"}
            </button>
          )}
          {typing && (
            <form
              className="chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                submit(text);
              }}
            >
              <textarea
                rows={2}
                lang={tts}
                dir="auto"
                value={text}
                placeholder={`Tulis jawabanmu dalam bahasa ${langName}`}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit(text);
                  }
                }}
              />
              <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
                <Send size={16} aria-hidden /> Kirim
              </button>
            </form>
          )}
          {micErr && <p className="small chat-err">{micErr}</p>}
          <div className="chat-compose-alt">
            {canMic && (
              <button type="button" className="btn btn-sm btn-quiet" onClick={() => setTyping((v) => !v)}>
                {typing ? <Mic size={15} aria-hidden /> : <Keyboard size={15} aria-hidden />}
                {typing ? "Pakai mikrofon" : "Ketik saja"}
              </button>
            )}
            <button type="button" className="btn btn-sm btn-quiet" onClick={skip}>
              <SkipForward size={15} aria-hidden /> Lewati
            </button>
          </div>
        </div>
      ) : (
        <div className="btn-row chat-next">
          <button type="button" className="btn btn-primary" onClick={next}>
            {step + 1 >= topic.turns.length ? "Selesai" : "Lanjut"} <ChevronRight size={16} aria-hidden />
          </button>
          <button type="button" className="btn" onClick={retry}>
            <RotateCcw size={16} aria-hidden /> Jawab lagi
          </button>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
