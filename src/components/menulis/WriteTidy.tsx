"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, CircleAlert, Copy, Play, RotateCcw, Square, Timer, Undo2 } from "lucide-react";
import { GAP } from "@/data/writingHelp/gap";
import { saveDraft, type Draft } from "@/lib/writings";
import { usePlayList } from "@/lib/usePlayList";
import { Fill } from "@/components/progress/Fill";
import { checksOf, joinParts, lengthOf, sentencesOf, type WriteLang, type WriteTask } from "./text";
import { ExtraKeys } from "./WriteSteps";
import { keepFocus, usePen } from "./usePen";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Hitung mundur pilihan sendiri; waktu habis tidak menutup apa pun. */
function Clock({ minutes }: { minutes: number }) {
  const [end, setEnd] = useState<number | null>(null);
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    if (end === null) return;
    const tick = () => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000)));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [end]);
  return (
    <>
      <button type="button" className="btn btn-sm" aria-pressed={end !== null} onClick={() => setEnd(end === null ? Date.now() + minutes * 60_000 : null)}>
        <Timer size={16} aria-hidden /> {end === null ? `Pakai waktu ${minutes} menit` : clock(left)}
      </button>
      {end !== null && left === 0 && (
        <span className="small" role="status">
          Waktunya habis. Selesaikan kalimatmu, tidak apa-apa.
        </span>
      )}
    </>
  );
}

/** Tahap 3: naskah utuh dengan pemeriksaan ringan. */
export function TidyStage({ id, task, lang, draft, onNext }: { id: string; task: WriteTask; lang: WriteLang; draft: Draft; onNext: () => void }) {
  const text = draft.text ?? "";
  const pen = usePen(false);
  const [undo, setUndo] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const player = usePlayList(
    sentencesOf(text, lang.tts)
      .map((s) => s.trim())
      .filter(Boolean),
    lang.tts,
  );
  const joined = joinParts(draft.parts ?? [], task.level, lang.tts);
  const n = lengthOf(text, task.unit);
  const set = (value: string) => {
    if (player.all) player.halt();
    saveDraft(id, { text: value });
  };

  return (
    <div className="mn-stage">
      <p className="mn-lead">Baca lagi dari awal. Sambungkan kalimatnya, lalu perbaiki yang belum enak dibaca.</p>
      <label className="sr-only" htmlFor="mn-text">
        Naskahmu
      </label>
      <textarea
        id="mn-text"
        ref={pen.box}
        className="exam-input essay mn-box"
        rows={10}
        lang={lang.tts}
        dir={lang.dir}
        value={text}
        onFocus={pen.onFocus}
        onChange={(e) => {
          setUndo(null);
          set(e.target.value);
        }}
        placeholder="Mulai menulis di sini."
      />
      <div className="mn-count">
        <Fill value={n} max={task.min} />
        <span className="small">
          {n} dari minimal {task.min} {task.unit}
        </span>
      </div>
      <div className="mn-under">
        <ExtraKeys lang={lang} onPut={(ch) => pen.put(ch)} />
        {text.includes(GAP) && (
          <button type="button" className="btn btn-sm" onMouseDown={keepFocus} onClick={pen.nextGap}>
            Isi titik-titik berikutnya
          </button>
        )}
        <button type="button" className="btn btn-sm" disabled={!text.trim()} onClick={() => (player.all ? player.halt() : player.play(0, true))}>
          {player.all ? <Square size={16} aria-hidden /> : <Play size={16} aria-hidden />} {player.all ? "Berhenti" : "Dengarkan"}
        </button>
        <button
          type="button"
          className="btn btn-sm"
          disabled={!text.trim()}
          onClick={() =>
            navigator.clipboard?.writeText(text).then(
              () => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              },
              () => undefined,
            )
          }
        >
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} {copied ? "Tersalin" : "Salin"}
        </button>
        <Clock minutes={task.minutes} />
      </div>
      {undo !== null ? (
        <p className="mn-sync small">
          Naskah diganti dengan tulisan per langkah.
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              saveDraft(id, { text: undo, joined: draft.joined });
              setUndo(null);
            }}
          >
            <Undo2 size={16} aria-hidden /> Batalkan
          </button>
        </p>
      ) : (
        joined &&
        joined !== draft.joined && (
          <p className="mn-sync small">
            Tulisan per langkah berubah sejak naskah ini dibuat.
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setUndo(text);
                saveDraft(id, { text: joined, joined });
              }}
            >
              <RotateCcw size={16} aria-hidden /> Ambil ulang
            </button>
          </p>
        )
      )}
      {text.trim() && (
        <ul className="mn-checks" aria-label="Pemeriksaan naskah">
          {checksOf(text, task, draft.parts, lang.tts).map((c) => (
            <li key={c.text} data-ok={c.ok || undefined}>
              {c.ok ? <Check size={18} strokeWidth={3} aria-hidden /> : <CircleAlert size={18} aria-hidden />} {c.text}
            </li>
          ))}
        </ul>
      )}
      <p className="small muted">Tata bahasa dan pilihan kata belum diperiksa otomatis. Bandingkan dengan contohnya di tahap berikut.</p>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" disabled={!text.trim()} onClick={onNext}>
          Bandingkan dengan contoh <ArrowRight size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}
