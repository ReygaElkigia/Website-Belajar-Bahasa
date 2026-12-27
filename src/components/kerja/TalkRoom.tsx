"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, ListOrdered, Mic, Presentation, RotateCcw, Square, Star, Timer, Volume2 } from "lucide-react";
import type { WorkTalk } from "@/data/workHelp";
import type { WriteLang } from "@/components/menulis/text";
import { Script, keysOf } from "@/components/menulis/WriteCompare";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { burst, buzz, calm, flyFrom } from "@/components/lesson/lessonFx";
import { tuu } from "@/lib/companion";
import { shuffle } from "@/lib/decks";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";

const STAGES = [
  { id: "poin", label: "Urutkan", icon: ListOrdered },
  { id: "bicara", label: "Bicara", icon: Presentation },
  { id: "nilai", label: "Nilai", icon: Star },
] as const;
type Stage = (typeof STAGES)[number]["id"];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** Rekaman berhenti sendiri kalau lupa dimatikan. */
const MAX_SECONDS = 180;

interface Props {
  talk: WorkTalk;
  lang: WriteLang;
  /** Menyimpan nilai; hasilnya XP yang didapat. */
  onDone: (score: number) => number;
  next?: React.ReactNode;
}

/** Presentasi satu menit: urutkan poinnya, bicara dengan kartu poin, lalu nilai sendiri. */
export function TalkRoom({ talk, lang, onDone, next }: Props) {
  const [stage, setStage] = useState<Stage>("poin");
  /** Poin yang sudah disebut, dari layar bicara. */
  const [said, setSaid] = useState<boolean[]>(() => talk.points.map(() => false));
  const [tape, setTape] = useState<{ url: string; seconds: number } | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const jump = useRef(false);
  const open = (to: Stage) => {
    sfx.tap();
    stopSpeaking();
    jump.current = true;
    setStage(to);
  };
  useEffect(() => {
    if (!jump.current) return;
    jump.current = false;
    const top = tabs.current?.getBoundingClientRect().top ?? 0;
    if (top < 130) window.scrollTo({ top: window.scrollY + top - 140, behavior: "instant" });
  }, [stage]);
  // Rekaman hanya ada di memori halaman ini.
  useEffect(() => () => void (tape && URL.revokeObjectURL(tape.url)), [tape]);
  useEffect(() => () => stopSpeaking(), []);

  return (
    <>
      <p className="mn-task">{talk.prompt}</p>
      <div className="seg wt-tabs" role="radiogroup" aria-label="Tahap presentasi" ref={tabs}>
        {STAGES.map((s) => (
          <button key={s.id} type="button" role="radio" aria-checked={stage === s.id} onClick={() => stage !== s.id && open(s.id)}>
            <s.icon size={16} aria-hidden /> {s.label}
          </button>
        ))}
      </div>
      <div key={stage} className="mn-enter">
        {stage === "poin" && <Points talk={talk} lang={lang} onNext={() => open("bicara")} />}
        {stage === "bicara" && (
          <Speech
            talk={talk}
            lang={lang}
            onEnd={(marks, rec) => {
              setSaid(marks);
              setTape(rec);
              open("nilai");
            }}
          />
        )}
        {stage === "nilai" && <Judge talk={talk} lang={lang} said={said} tape={tape} onDone={onDone} onAgain={() => open("bicara")} next={next} />}
      </div>
    </>
  );
}

/** Mengetuk poin dalam urutan yang masuk akal. */
function Points({ talk, lang, onNext }: { talk: WorkTalk; lang: WriteLang; onNext: () => void }) {
  const total = talk.points.length;
  const [round, setRound] = useState(0);
  const bank = useMemo(() => {
    const at = talk.points.map((_, i) => i);
    const mixed = shuffle(at);
    return mixed.every((x, i) => x === i) ? at.reverse() : mixed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [talk, round]);
  const [n, setN] = useState(0);
  const [shake, setShake] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const from = useRef<DOMRect | null>(null);
  const all = n >= total;

  useEffect(() => {
    const el = list.current?.children[n - 1] as HTMLElement | undefined;
    if (el && from.current) flyFrom(el, from.current, 320);
    from.current = null;
  }, [n]);

  const tap = (i: number, el: HTMLElement) => {
    if (i !== n) {
      setShake(i);
      window.setTimeout(() => setShake(null), 420);
      sfx.wrong();
      return buzz(false);
    }
    from.current = el.getBoundingClientRect();
    setN(n + 1);
    buzz(true);
    if (n + 1 === total) {
      sfx.right();
      burst(list.current);
    } else sfx.tap();
  };

  return (
    <div className="mn-stage">
      <p className="mn-lead">{all ? "Kerangkamu siap. Dengarkan satu kalimat contoh untuk tiap poin." : `Ketuk poin dalam urutan yang enak didengar. Mulai dari yang ${n === 0 ? "pertama" : `ke-${n + 1}`}.`}</p>
      {n > 0 && (
        <ol className="kr-points" ref={list}>
          {talk.points.slice(0, n).map((p) => (
            <li key={p.title}>
              <div>
                <strong>{p.title}</strong>
                {all && (
                  <>
                    <p className="kr-line" lang={lang.tts} dir={lang.dir}>
                      {p.text}
                    </p>
                    <p className="small kr-arti">{p.gloss}</p>
                  </>
                )}
              </div>
              {all && (
                <button type="button" className="speak" onClick={() => speak(p.text, lang.tts)} aria-label={`Dengarkan: ${p.gloss}`}>
                  <Volume2 size={20} strokeWidth={1.75} />
                </button>
              )}
            </li>
          ))}
        </ol>
      )}
      {!all && (
        <div className="kr-bank" role="group" aria-label="Poin yang belum diurutkan">
          {bank
            .filter((i) => i >= n)
            .map((i) => (
              <button key={i} type="button" className="kr-point" data-shake={shake === i || undefined} onClick={(e) => tap(i, e.currentTarget)}>
                {talk.points[i].title}
              </button>
            ))}
        </div>
      )}
      <p className="sr-only" role="status">
        {shake !== null ? "Belum yang ini." : `${n} dari ${total} poin sudah urut.`}
      </p>
      <div className="btn-row">
        <button type="button" className={`btn${all ? " btn-primary" : ""}`} onClick={onNext}>
          {all ? "Lanjut bicara" : "Langsung bicara"} <ArrowRight size={16} aria-hidden />
        </button>
        {all && (
          <button
            type="button"
            className="btn"
            onClick={() => {
              setN(0);
              setRound(round + 1);
            }}
          >
            <RotateCcw size={16} aria-hidden /> Acak lagi
          </button>
        )}
      </div>
    </div>
  );
}

/** Bicara dengan kartu poin dan jam; suaranya bisa direkam untuk didengar sendiri. */
function Speech({ talk, lang, onEnd }: { talk: WorkTalk; lang: WriteLang; onEnd: (marks: boolean[], tape: { url: string; seconds: number } | null) => void }) {
  const total = talk.points.length;
  const [full, setFull] = useState(true);
  const [prep, setPrep] = useState<number | null>(null);
  const [on, setOn] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [sec, setSec] = useState(0);
  const [marks, setMarks] = useState<boolean[]>(() => talk.points.map(() => false));
  const [err, setErr] = useState<string | null>(null);
  const [canRec, setCanRec] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const since = useRef(0);
  const top = useRef<HTMLDivElement>(null);
  const live = useRef(true);
  /** Poin pertama yang belum disebut, dan poin yang seharusnya sudah sampai menurut jam. */
  const now = marks.indexOf(false);
  const pace = Math.min(total - 1, Math.floor(sec / (talk.seconds / total)));

  const drop = () => {
    const r = rec.current;
    rec.current = null;
    if (!r) return;
    r.onstop = null;
    if (r.state !== "inactive") r.stop();
    r.stream.getTracks().forEach((t) => t.stop());
  };
  useEffect(() => {
    live.current = true;
    setCanRec(typeof MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia);
    return () => {
      live.current = false;
      drop();
    };
  }, []);

  useEffect(() => {
    if (prep === null || prep <= 0) return;
    const t = window.setTimeout(() => setPrep(prep - 1), 1000);
    return () => window.clearTimeout(t);
  }, [prep]);

  const begin = async (record: boolean) => {
    if (on || waiting) return;
    stopSpeaking();
    setErr(null);
    if (record) {
      setWaiting(true);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!live.current) return stream.getTracks().forEach((t) => t.stop());
        rec.current = new MediaRecorder(stream);
        rec.current.start();
      } catch {
        if (!live.current) return;
        setWaiting(false);
        setErr("Mikrofon tidak bisa dipakai. Izinkan di pengaturan peramban, atau pilih Bicara tanpa rekaman.");
        return;
      }
      setWaiting(false);
    }
    sfx.tap();
    setPrep(null);
    setSec(0);
    setMarks(talk.points.map(() => false));
    since.current = Date.now();
    setOn(true);
    top.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  };

  const stop = () => {
    const seconds = Math.round((Date.now() - since.current) / 1000);
    setOn(false);
    const r = rec.current;
    rec.current = null;
    if (!r || r.state === "inactive") return onEnd(marks, null);
    r.ondataavailable = (e) => {
      r.stream.getTracks().forEach((t) => t.stop());
      if (live.current) onEnd(marks, e.data.size ? { url: URL.createObjectURL(e.data), seconds } : null);
    };
    r.stop();
  };
  const end = useRef(stop);
  useEffect(() => {
    end.current = stop;
  });
  useEffect(() => {
    if (!on) return;
    const t = window.setInterval(() => {
      const s = Math.floor((Date.now() - since.current) / 1000);
      setSec(s);
      if (s >= MAX_SECONDS) end.current();
    }, 250);
    return () => window.clearInterval(t);
  }, [on]);

  const left = talk.seconds - sec;
  return (
    <div className="mn-stage kr-speech" ref={top}>
      <p className="mn-lead">{on ? "Ketuk poin begitu selesai kamu sebut. Yang berikutnya langsung terbuka." : "Bicara sekitar satu menit, poin demi poin. Tidak perlu hafal; lihat kartunya sesekali."}</p>
      <div className="kr-clock" data-on={on || undefined}>
        <svg viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="17" pathLength="100" />
          <circle cx="20" cy="20" r="17" pathLength="100" style={{ strokeDashoffset: on ? Math.min(100, (sec / talk.seconds) * 100) : 0 }} />
        </svg>
        <div>
          <strong role="timer">{on ? (left >= 0 ? clock(left) : `+${clock(-left)}`) : prep !== null ? clock(prep) : clock(talk.seconds)}</strong>
          <span className="small">
            {on ? (left < 0 ? "Sudah lewat satu menit. Tutup dengan tenang." : now >= 0 && pace > now ? `Waktunya masuk poin ${pace + 1}` : rec.current ? "Sedang merekam" : "Waktu bicara") : prep !== null ? (prep ? "Waktu bersiap" : "Siap? Mulai saja.") : "Belum mulai"}
          </span>
        </div>
        {on ? (
          <button type="button" className="btn btn-primary" onClick={stop}>
            <Square size={16} aria-hidden /> Selesai
          </button>
        ) : (
          <div className="btn-row">
            {canRec && (
              <button type="button" className="btn btn-primary" onClick={() => begin(true)} disabled={waiting}>
                <Mic size={16} aria-hidden /> {waiting ? "Menunggu izin..." : "Rekam dan bicara"}
              </button>
            )}
            <button type="button" className={`btn${canRec ? "" : " btn-primary"}`} onClick={() => begin(false)} disabled={waiting}>
              Bicara tanpa rekaman
            </button>
            {prep === null && (
              <button type="button" className="btn btn-quiet" onClick={() => (sfx.tap(), setPrep(30))}>
                <Timer size={16} aria-hidden /> Bersiap 30 detik
              </button>
            )}
          </div>
        )}
      </div>
      {err && (
        <p className="kr-why" role="alert">
          {err}
        </p>
      )}
      {canRec && !on && <p className="small muted">Rekamannya hanya ada di halaman ini dan tidak dikirim ke mana pun. Hilang saat kamu keluar.</p>}
      <label className="dlg-toggle">
        <input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /> Tampilkan kalimat contoh
      </label>
      <ol className="kr-points kr-cards">
        {talk.points.map((p, i) => (
          <li key={p.title} data-now={(on && i === now) || undefined} data-said={marks[i] || undefined}>
            <button type="button" disabled={!on} aria-pressed={marks[i]} onClick={() => (sfx.tap(), setMarks(marks.map((m, k) => (k === i ? !m : m))))}>
              <span className="kr-tick" aria-hidden>
                {marks[i] ? <Check size={18} strokeWidth={3} /> : i + 1}
              </span>
              <span>
                <strong>{p.title}</strong>
                {full && (!on || i === now) && (
                  <span className="kr-line" lang={lang.tts} dir={lang.dir}>
                    {p.text}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const NONE = new Set<string>();

function Judge({ talk, lang, said, tape, onDone, onAgain, next }: { talk: WorkTalk; lang: WriteLang; said: boolean[]; tape: { url: string; seconds: number } | null; onDone: (score: number) => number; onAgain: () => void; next?: React.ReactNode }) {
  const [on, setOn] = useState(said);
  const [result, setResult] = useState<{ score: number; xp: number } | null>(null);
  const end = useRef<HTMLDivElement>(null);
  // Kata kunci dari kalimat poin ditandai di naskah contoh.
  const keys = useMemo(() => (lang.dir === "rtl" ? NONE : keysOf(talk.points.map((p) => p.text).join(" "), lang.tts)), [talk, lang]);
  useEffect(() => {
    if (result) end.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [result]);
  const save = () => {
    const score = Math.round((on.filter(Boolean).length / on.length) * 100);
    const xp = onDone(score);
    tuu({ type: "finish", source: "exam", score });
    sfx.done();
    if (score >= 70) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    setResult({ score, xp });
  };
  return (
    <div className="mn-stage">
      {tape ? (
        <section className="kr-tape">
          <h2>Rekamanmu ({clock(tape.seconds)})</h2>
          <audio controls src={tape.url} />
          <p className="small">
            {tape.seconds < talk.seconds * 0.5 ? "Masih pendek. Coba tambahkan satu kalimat untuk tiap poin." : tape.seconds > talk.seconds * 1.35 ? "Agak panjang. Coba potong kalimat yang tidak perlu." : "Panjangnya pas untuk presentasi satu menit."}
          </p>
        </section>
      ) : (
        <p className="mn-lead">Tidak ada rekaman. Ingat lagi apa saja yang tadi kamu sebut.</p>
      )}
      {result ? (
        <div className="mn-result" ref={end} role="status">
          <ScoreRing value={result.score} label="Hasil presentasi" />
          <div>
            <strong>{result.score === 100 ? "Semua poin tersampaikan." : result.score >= 70 ? "Hampir semua poin tersampaikan." : "Nilaimu tersimpan. Coba sekali lagi dengan kartu poin."}</strong> {result.xp > 0 && <span className="xp-chip">+{result.xp} XP</span>}
            {result.score < 100 && (
              <p className="small">
                Yang belum:{" "}
                {talk.points
                  .filter((_, i) => !on[i])
                  .map((p) => p.title)
                  .join("; ")}
                .
              </p>
            )}
          </div>
          <div className="btn-row">
            {next}
            <button type="button" className="btn" onClick={onAgain}>
              <RotateCcw size={16} aria-hidden /> Presentasi lagi
            </button>
          </div>
        </div>
      ) : (
        <section className="mn-list">
          <h2>Poin mana yang sudah kamu sampaikan?</h2>
          <ul className="checklist">
            {talk.points.map((p, i) => (
              <li key={p.title}>
                <label>
                  <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((x, k) => (k === i ? !x : x)))} />
                  <span>{p.title}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={save} disabled={!on.some(Boolean)}>
              <Check size={16} aria-hidden /> Simpan penilaian
            </button>
            <button type="button" className="btn" onClick={onAgain}>
              <RotateCcw size={16} aria-hidden /> Ulangi dulu
            </button>
          </div>
        </section>
      )}
      <Script title="Contoh presentasi" text={talk.model} other={keys} lang={lang} />
    </div>
  );
}
