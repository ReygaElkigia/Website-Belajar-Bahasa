"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Eraser, PlayCircle } from "lucide-react";
import { Glyph, load as loadStrokes, type StrokeData } from "@/components/writing/StrokePractice";
import { voiceOf, type Exercise } from "@/lib/lessons";
import { gradeWriting, type Ink, type WriteTarget } from "@/lib/writingScore";
import { speak } from "@/lib/speech";
import type { Answer, ExProps } from "./Exercises";

/**
 * Nilai minimal agar tulisan dianggap benar. Diuji dengan ratusan tulisan
 * simulasi: tulisan pemula yang mirip (bergeser, goyang, goresan terputus)
 * lulus 94–100%, huruf yang salah lulus 0–5% untuk huruf berdata goresan.
 */
export const WRITE_PASS = 75;

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const kanjiCache = new Map<string, Promise<StrokeData>>();

/**
 * Data goresan: berkas di public/strokes, atau "kanji/N5-0" untuk berkas kanji
 * (KanjiVG, kotak 109) yang juga dipakai halaman Kanji. Titik awal tiap goresan
 * diambil dari perintah M di awal jalurnya.
 */
function loadWriteData(file: string): Promise<StrokeData> {
  if (!file.startsWith("kanji/")) return loadStrokes(file);
  if (!kanjiCache.has(file))
    kanjiCache.set(
      file,
      fetch(`${BASE}/${file}.json`)
        .then((r) => r.json() as Promise<Record<string, { p?: string[] }>>)
        .then((d) => ({
          box: 109,
          kind: "line" as const,
          chars: Object.fromEntries(
            Object.entries(d).map(([k, v]) => {
              const s = v.p ?? [];
              const n = s.map((path) => {
                const m = /^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)/.exec(path);
                return m ? [Number(m[1]), Number(m[2])] : [0, 0];
              });
              return [k, { s, n }];
            }),
          ),
        })),
    );
  return kanjiCache.get(file)!;
}

/** Posisi garis dasar huruf fon di kotak 0..100, sama dengan latihan menulis di halaman Huruf. */
const BASELINE = { cjk: 66, latin: 66, arab: 64, thai: 78, deva: 76 } as const;

/**
 * Soal menulis huruf: jiplak huruf samar (atau tulis dari ingatan) dengan jari
 * atau mouse. Tulisan dinilai dari kemiripan bentuk dan, bila ada data urutan
 * goresan, urutan serta arah goresannya.
 */
export function WriteExercise({ ex, tts, dir, locked, setChecker }: ExProps<Extract<Exercise, { type: "write" }>>) {
  const { item, ghost, guides, file } = ex;
  const uid = useId().replace(/:/g, "");
  const [data, setData] = useState<StrokeData | null>(null);
  const [ready, setReady] = useState(!file);
  const [run, setRun] = useState(0);
  const [demo, setDemo] = useState(false);
  const [ink, setInk] = useState<Ink>([]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const drawing = useRef<Ink>([]);
  const active = useRef(false);

  useEffect(() => {
    if (!file) return;
    let live = true;
    loadWriteData(file)
      .then((d) => live && setData(d))
      .catch(() => undefined)
      .finally(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, [file]);

  const stroke = data?.chars[item.word];

  // Kanvas mengikuti ukuran kotak dan kepadatan layar.
  const setup = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = r.width * dpr;
    c.height = r.height * dpr;
    const ctx = c.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(4, r.width * 0.05);
    ctx.strokeStyle = getComputedStyle(c).color;
    for (const s of drawing.current) {
      ctx.beginPath();
      s.forEach(([x, y], i) => (i ? ctx.lineTo(x * r.width, y * r.height) : ctx.moveTo(x * r.width, y * r.height)));
      if (s.length === 1) ctx.lineTo(s[0][0] * r.width + 0.1, s[0][1] * r.height + 0.1);
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    setup();
    window.addEventListener("resize", setup);
    return () => window.removeEventListener("resize", setup);
  }, [setup]);

  const clear = () => {
    drawing.current = [];
    setInk([]);
    setup();
  };

  // Target penilaian: data goresan bila ada, selain itu huruf fon yang sama dengan contoh di kotak.
  const target = useCallback((): WriteTarget | null => {
    if (data && stroke) return { kind: "strokes", data, char: stroke };
    const text = box.current?.querySelector<SVGTextElement>("text.sp-font");
    const cs = text ? getComputedStyle(text) : null;
    return {
      kind: "text",
      ch: item.word,
      family: cs?.fontFamily || "sans-serif",
      size: (parseFloat(cs?.fontSize || "64") || 64) / 100,
      base: BASELINE[guides] / 100,
      dir,
    };
  }, [data, stroke, item.word, guides, dir]);

  useEffect(() => {
    setChecker(
      ink.length
        ? (): Answer => {
            const t = target();
            const g = t ? gradeWriting(ink, t, !ghost) : { score: 0, shape: 0, strokes: ink.length };
            const parts = [`Akurasi tulisan ${g.score}%`, `bentuk ${Math.round(g.shape * 100)}%`];
            if (g.expected !== undefined) parts.push(`${g.strokes} dari ${g.expected} goresan`);
            // Jumlah goresan yang berbeda selalu diberi tahu, walau tulisannya sudah lulus.
            const tip =
              g.expected !== undefined && g.strokes !== g.expected
                ? ` Huruf ini ditulis dengan ${g.expected} goresan.`
                : g.hint
                  ? ` ${g.hint}${ghost ? " Tekan “Urutan goresan” untuk melihat contohnya." : ""}`
                  : g.score >= 85
                ? ""
                : g.order !== undefined && g.order < 0.6
                  ? " Perhatikan urutan dan arah goresannya."
                  : g.shape < 0.6
                    ? " Ikuti bentuk hurufnya lebih dekat."
                    : "";
            return {
              ok: g.score >= WRITE_PASS,
              solution: item.word,
              solutionRoman: item.meaning,
              say: voiceOf(item),
              note: `${parts.join(" · ")}.${tip}`,
              score: g.score,
            };
          }
        : null,
    );
  }, [ink, target, item, ghost, setChecker]);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
  };

  const showGlyph = ghost || locked;
  const kanji = item.glyph === "kanji";
  const what = kanji ? "kanji" : "huruf";

  return (
    <div className="ex ex-write">
      <span className="ex-badge">{ghost ? "Menulis" : "Tulis dari ingatan"}</span>
      <h2 className="ex-title">
        {ghost ? (
          <>
            Jiplak {what}{" "}
            <span lang={tts} dir={dir}>
              {item.word}
            </span>
          </>
        ) : (
          <>
            Tulis {what} yang {kanji ? "berarti" : "dibaca"} “{item.meaning.split(";")[0]}”
          </>
        )}
      </h2>
      <div className="ex-write-tools">
        {ghost && <span className="ex-roman">{item.meaning}</span>}
        <button type="button" className="btn btn-sm" onClick={() => speak(voiceOf(item), tts)}>
          Dengarkan
        </button>
        {ghost && stroke && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setDemo(true);
              setRun((n) => n + 1);
            }}
          >
            <PlayCircle size={16} aria-hidden /> Urutan goresan
          </button>
        )}
        <button type="button" className="btn btn-sm" onClick={clear} disabled={locked || !ink.length}>
          <Eraser size={16} aria-hidden /> Hapus
        </button>
      </div>
      <div className="ex-write-box" ref={box} data-locked={locked || undefined}>
        {ready && (
          <Glyph
            data={stroke ? data : null}
            ch={showGlyph ? item.word : ""}
            mode={demo && !locked ? "animate" : locked ? "full" : "ghost"}
            numbers={ghost && !!stroke}
            guides={guides}
            run={run}
            uid={uid}
            dir={dir}
            lang={tts}
          />
        )}
        <canvas
          ref={canvas}
          className="ex-write-canvas"
          aria-label={ghost ? `Kotak menulis: jiplak ${what} ${item.word}` : `Kotak menulis: tulis ${what} ${kanji ? "yang berarti" : "yang dibaca"} ${item.meaning}`}
          onPointerDown={(e) => {
            if (locked) return;
            setDemo(false);
            active.current = true;
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // Pointer tanpa sesi aktif (mis. stylus yang lepas); goresan tetap direkam.
            }
            const p = pos(e);
            drawing.current = [...drawing.current, [p]];
            const r = e.currentTarget.getBoundingClientRect();
            const ctx = e.currentTarget.getContext("2d")!;
            ctx.beginPath();
            ctx.moveTo(p[0] * r.width, p[1] * r.height);
            ctx.lineTo(p[0] * r.width + 0.1, p[1] * r.height + 0.1);
            ctx.stroke();
          }}
          onPointerMove={(e) => {
            if (!active.current) return;
            const p = pos(e);
            const s = drawing.current[drawing.current.length - 1];
            s.push(p);
            const r = e.currentTarget.getBoundingClientRect();
            const ctx = e.currentTarget.getContext("2d")!;
            ctx.lineTo(p[0] * r.width, p[1] * r.height);
            ctx.stroke();
          }}
          onPointerUp={() => {
            if (!active.current) return;
            active.current = false;
            setInk([...drawing.current]);
          }}
          onPointerCancel={() => {
            active.current = false;
            setInk([...drawing.current]);
          }}
        />
      </div>
      <p className="tiny muted ex-write-help">
        {ghost
          ? stroke
            ? "Ikuti nomor goresan dari 1, satu tarikan per goresan, lalu tekan Periksa."
            : "Jiplak huruf samar dengan jari atau mouse, lalu tekan Periksa."
          : "Tulis tanpa contoh. Setelah diperiksa, huruf yang benar tampil di kotak."}
      </p>
    </div>
  );
}
