"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { MediaScene } from "@/data/media";
import type { SceneLook } from "@/data/watchCast";
import type { WriteLang } from "@/components/menulis/text";
import { Bubble } from "@/components/lesson/DialogExercises";
import { calm } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { usePlayList } from "@/lib/usePlayList";
import { PITCH, Picture, Subtitle } from "./Stage";

const SUBS = [
  { id: "tanpa", label: "Tanpa teks" },
  { id: "asli", label: "Bahasa asli" },
  { id: "arti", label: "Dengan arti" },
] as const;
type Sub = (typeof SUBS)[number]["id"];

interface Props {
  scene: MediaScene;
  look: SceneLook;
  lang: WriteLang;
  /** Dipanggil saat adegan habis; hasilnya XP yang didapat. */
  onDone: () => number;
  next: React.ReactNode;
}

/** Adegan diputar seperti kartun pendek: tokoh yang bicara bergerak, subtitle bisa diganti. */
export function WatchScene({ scene, look, lang, onDone, next }: Props) {
  const { tts, dir } = lang;
  const last = scene.lines.length - 1;
  const [sub, setSub] = useState<Sub>("arti");
  const [roman, setRoman] = useState(true);
  const [slow, setSlow] = useState(false);
  /** Baris yang tampil; null = layar judul. */
  const [at, setAt] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);
  const [open, setOpen] = useState<number[]>([]);
  const list = usePlayList(
    scene.lines.map((l) => l.text),
    tts,
    slow,
    scene.lines.map((l) => PITCH[l.who]),
  );
  const { on, all, play, halt } = list;
  const cut = useRef(false);
  const before = useRef<number | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const hasRoman = scene.lines.some((l) => l.roman);

  useEffect(() => {
    if (on !== null) setAt(on);
    // Baris terakhir selesai dengan sendirinya, bukan karena dijeda.
    if (on === null && before.current === last && !cut.current) {
      setEnd(onDone());
      sfx.done();
    }
    before.current = on;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  useEffect(() => {
    if (end !== null) result.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [end]);
  // Kecepatan baru langsung terdengar di baris yang sedang berjalan.
  useEffect(() => {
    if (on !== null) play(on, all);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slow]);

  const start = (i: number) => {
    cut.current = false;
    setEnd(null);
    play(i, true);
  };
  const pause = () => {
    cut.current = true;
    halt();
  };
  const single = (i: number) => {
    cut.current = true;
    play(i, false);
  };
  const jump = (i: number) => {
    sfx.tap();
    if (all) start(i);
    else single(i);
  };

  const line = at === null ? null : scene.lines[at];
  return (
    <div className="mn-stage">
      <div className="tn-screen">
        <Picture scene={scene} look={look} at={at} talking={on !== null}>
          {at === null && (
            <button type="button" className="tn-start" onClick={() => start(0)}>
              <span>
                <Play size={30} fill="currentColor" strokeWidth={0} aria-hidden />
              </span>
              <strong>Putar adegan</strong>
            </button>
          )}
        </Picture>
        {line ? (
          <Subtitle
            who={scene.cast[line.who]}
            side={line.who}
            tts={tts}
            dir={dir}
            text={sub === "tanpa" ? undefined : line.text}
            roman={sub !== "tanpa" && roman ? line.roman : undefined}
            meaning={sub === "arti" ? line.meaning : undefined}
          >
            {sub === "tanpa" && <p className="tn-meaning">Dengarkan dan tebak artinya.</p>}
          </Subtitle>
        ) : (
          <Subtitle tts={tts} dir={dir} meaning={scene.setting} />
        )}
        <div className="tn-controls">
          <button type="button" className="tn-btn" onClick={() => jump(Math.max(0, (at ?? 0) - 1))} disabled={!at} aria-label="Baris sebelumnya">
            <SkipBack size={20} aria-hidden />
          </button>
          <button type="button" className="tn-btn" data-main onClick={() => (sfx.tap(), all ? pause() : start(end !== null || at === null ? 0 : at))} aria-label={all ? "Jeda" : "Putar"}>
            {all ? <Pause size={22} fill="currentColor" strokeWidth={0} aria-hidden /> : <Play size={22} fill="currentColor" strokeWidth={0} aria-hidden />}
          </button>
          <button type="button" className="tn-btn" onClick={() => jump(at === null ? 0 : at + 1)} disabled={at === last} aria-label="Baris berikutnya">
            <SkipForward size={20} aria-hidden />
          </button>
          <div className="tn-track" role="group" aria-label="Baris adegan">
            {scene.lines.map((l, i) => (
              <button key={i} type="button" data-who={l.who} data-state={at === null || i > at ? undefined : i === at ? "now" : "past"} aria-current={i === at || undefined} onClick={() => jump(i)} aria-label={`Baris ${i + 1}, ${scene.cast[l.who]}`} />
            ))}
          </div>
          <button type="button" className="tn-btn tn-slow" aria-pressed={slow} onClick={() => setSlow(!slow)} aria-label="Putar pelan">
            {slow ? "0,6×" : "1×"}
          </button>
        </div>
      </div>

      <div className="tn-opts">
        <div className="seg wt-tabs" role="radiogroup" aria-label="Subtitle">
          {SUBS.map((s) => (
            <button key={s.id} type="button" role="radio" aria-checked={sub === s.id} onClick={() => (sfx.tap(), setSub(s.id))}>
              {s.label}
            </button>
          ))}
        </div>
        {hasRoman && (
          <label className="dlg-toggle">
            <input type="checkbox" checked={roman} onChange={(e) => setRoman(e.target.checked)} /> Tampilkan romanisasi
          </label>
        )}
      </div>

      {end !== null && (
        <section className="mn-result tn-result" role="status" ref={result}>
          <div>
            <strong>Adegannya selesai.</strong> {end > 0 && <span className="xp-chip">+{end} XP</span>}
            <p className="small">{sub === "tanpa" ? "Hebat, tanpa subtitle sama sekali." : "Coba sekali lagi tanpa subtitle, atau langsung uji pahammu."}</p>
          </div>
          <div className="btn-row">
            {next}
            <button type="button" className="btn" onClick={() => start(0)}>
              <RotateCcw size={16} aria-hidden /> Tonton lagi
            </button>
          </div>
        </section>
      )}

      <details className="tn-script">
        <summary>Naskah adegan</summary>
        <p className="small muted">Ketuk satu baris untuk mendengar dan melihat artinya.</p>
        <ol className="dlg-chat">
          {scene.lines.map((l, i) => (
            <div key={i} className="tn-row" data-who={l.who}>
              <Bubble
                line={{ id: String(i), kind: "phrase", who: l.who ? "b" : "a", word: l.text, roman: roman ? l.roman : undefined, meaning: l.meaning }}
                who={scene.cast[l.who]}
                tts={tts}
                dir={dir}
                meaning={open.includes(i)}
                active={on === i}
                onPlay={() => {
                  if (!open.includes(i)) setOpen([...open, i]);
                  single(i);
                }}
              />
              {l.note && open.includes(i) && <p className="small tn-note">{l.note}</p>}
            </div>
          ))}
        </ol>
      </details>
    </div>
  );
}
