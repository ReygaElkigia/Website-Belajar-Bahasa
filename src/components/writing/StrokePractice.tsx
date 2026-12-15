"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  Play,
  Printer,
  StepForward,
  Volume2,
} from "lucide-react";
import { speak } from "@/lib/speech";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Data urutan goresan satu huruf: garis goresan (atau garis luar), garis tengah, dan titik awal tiap goresan. */
export interface StrokeChar {
  s: string[];
  m?: string[];
  n?: number[][];
}

export interface StrokeData {
  box: number;
  /** line: goresan berupa garis; outline: bentuk terisi (Hanzi) yang dianimasikan lewat garis tengahnya */
  kind: "line" | "outline";
  width?: number;
  flip?: boolean;
  chars: Record<string, StrokeChar>;
}

export type Guides = "cjk" | "latin" | "arab" | "thai" | "deva";

export interface PracticeSet {
  id: string;
  title: string;
  note?: string;
  /** Nama berkas di public/strokes tanpa .json; kosong untuk huruf tanpa data goresan */
  file?: string;
  /** Huruf untuk latihan jiplak tanpa data goresan, mis. Arab, Thai, Devanagari */
  glyphs?: { char: string; roman: string }[];
  /** Hanya huruf ini (dan urutannya) dari berkas data yang dipakai bersama */
  only?: string[];
  /** Pembagian halaman di Buku latihan menulis (mis. per baris tabel kana); default lima huruf per halaman */
  pages?: string[][];
  guides: Guides;
}

interface Props {
  sets: PracticeSet[];
  tts: string;
  dir: "ltr" | "rtl";
  /** Nama bahasa untuk judul lembar cetak */
  langName: string;
  /** Huruf mana yang boleh dibacakan (kana, Hanzi, Kiril, dsb.) */
  speakable?: boolean;
}

const cache = new Map<string, Promise<StrokeData>>();
export function load(file: string) {
  if (!cache.has(file))
    cache.set(
      file,
      fetch(`${BASE}/strokes/${file}.json`).then(
        (r) => r.json() as Promise<StrokeData>,
      ),
    );
  return cache.get(file)!;
}

/* ---------- Gambar satu huruf ---------- */

function GuideLines({ guides, box }: { guides: Guides; box: number }) {
  const f = (v: number) => (v * box) / 100;
  if (guides === "cjk")
    return (
      <path className="sp-guide" d={`M${f(50)} 0V${box}M0 ${f(50)}H${box}`} />
    );
  // Garis bantu per aksara; `main` adalah garis tegas tempat huruf duduk (atau menggantung, untuk Devanagari).
  const rows: Record<Exclude<Guides, "cjk">, { ys: number[]; main: number }> = {
    latin: { ys: [15, 45, 85, 97], main: 85 },
    arab: { ys: [30, 66], main: 66 },
    thai: { ys: [32, 80], main: 80 },
    deva: { ys: [30, 80], main: 30 },
  };
  const g = rows[guides];
  return (
    <>
      {g.ys.map((y) => (
        <path
          key={y}
          className={y === g.main ? "sp-guide sp-guide-main" : "sp-guide"}
          d={`M0 ${f(y)}H${box}`}
        />
      ))}
    </>
  );
}

interface GlyphProps {
  data: StrokeData | null;
  ch: string;
  /** Jumlah goresan yang tampil; undefined = semua */
  upto?: number;
  /** Tampilan: penuh, samar (untuk dijiplak), atau animasi */
  mode: "full" | "ghost" | "animate";
  numbers?: boolean;
  guides: Guides;
  run?: number;
  uid: string;
  dir?: "ltr" | "rtl";
  lang?: string;
}

export function Glyph({
  data,
  ch,
  upto,
  mode,
  numbers,
  guides,
  run = 0,
  uid,
  dir,
  lang,
}: GlyphProps) {
  const c = data?.chars[ch];
  const box = data?.box ?? 100;
  if (!c || !data) {
    // Tanpa data goresan: huruf dari fon, untuk dijiplak.
    return (
      <svg className={`sp-svg sp-${mode}`} viewBox="0 0 100 100" aria-hidden>
        <GuideLines guides={guides} box={100} />
        <text
          x="50"
          y={
            guides === "deva"
              ? 76
              : guides === "thai"
                ? 78
                : guides === "arab"
                  ? 64
                  : 66
          }
          textAnchor="middle"
          className="sp-font"
          lang={lang}
          direction={dir}
        >
          {ch}
        </text>
      </svg>
    );
  }
  const count = Math.min(upto ?? c.s.length, c.s.length);
  const w = data.width ?? box * 0.03;
  const step = Math.min(0.75, 7 / c.s.length);
  const flip = data.flip ? "matrix(1 0 0 -1 0 900)" : undefined;
  const animate = mode === "animate";
  return (
    <svg
      key={run}
      className={`sp-svg sp-${mode}`}
      viewBox={`0 0 ${box} ${box}`}
      aria-hidden
    >
      <GuideLines guides={guides} box={box} />
      {data.kind === "outline" ? (
        <>
          <defs>
            {c.s.map((d, i) => (
              <clipPath key={i} id={`${uid}-c${i}`}>
                <path d={d} transform={flip} />
              </clipPath>
            ))}
          </defs>
          {/* Bayangan seluruh huruf */}
          <g transform={flip} className="sp-shadow">
            {c.s.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {c.s
            .slice(0, count)
            .map((d, i) =>
              animate && c.m ? (
                <path
                  key={i}
                  d={c.m[i]}
                  className="sp-ink-median"
                  clipPath={`url(#${uid}-c${i})`}
                  pathLength={1}
                  style={{
                    animationDelay: `${0.3 + i * step}s`,
                    animationDuration: `${step * 0.9}s`,
                    strokeWidth: box * 0.14,
                  }}
                />
              ) : (
                <path
                  key={i}
                  d={d}
                  transform={flip}
                  className={
                    i === count - 1 && upto !== undefined
                      ? "sp-fill-now"
                      : "sp-fill"
                  }
                />
              ),
            )}
        </>
      ) : (
        <>
          <g className="sp-shadow-line" style={{ strokeWidth: w }}>
            {c.s.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {c.s.slice(0, count).map((d, i) => (
            <path
              key={i}
              d={d}
              className={
                animate
                  ? "sp-ink"
                  : i === count - 1 && upto !== undefined
                    ? "sp-line-now"
                    : "sp-line"
              }
              pathLength={animate ? 1 : undefined}
              style={{
                strokeWidth: w,
                ...(animate
                  ? {
                      animationDelay: `${0.3 + i * step}s`,
                      animationDuration: `${step * 0.9}s`,
                    }
                  : {}),
              }}
            />
          ))}
        </>
      )}
      {numbers &&
        c.n?.slice(0, count).map(([x, y], i) => (
          <g
            key={`n${i}`}
            className="sp-num"
            style={
              animate ? { animationDelay: `${0.3 + i * step}s` } : undefined
            }
          >
            <circle cx={x} cy={y} r={box * 0.052} />
            <text
              x={x}
              y={y + box * 0.026}
              fontSize={box * 0.07}
              textAnchor="middle"
            >
              {i + 1}
            </text>
          </g>
        ))}
    </svg>
  );
}

/* ---------- Kotak tulis: jari atau mouse ---------- */

function WriteBox({
  children,
  clearKey,
}: {
  children: React.ReactNode;
  clearKey: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = r.width * dpr;
    c.height = r.height * dpr;
    const ctx = c.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(3, r.width * 0.045);
    ctx.strokeStyle = getComputedStyle(c).color;
  }, [clearKey]);

  const pos = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  return (
    <div className="sp-cell sp-write">
      {children}
      <canvas
        ref={canvas}
        key={clearKey}
        aria-label="Kotak untuk menulis"
        onPointerDown={(e) => {
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          const ctx = canvas.current!.getContext("2d")!;
          const [x, y] = pos(e);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 0.1, y + 0.1);
          ctx.stroke();
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = canvas.current!.getContext("2d")!;
          const [x, y] = pos(e);
          ctx.lineTo(x, y);
          ctx.stroke();
        }}
        onPointerUp={() => (drawing.current = false)}
        onPointerCancel={() => (drawing.current = false)}
      />
    </div>
  );
}

/* ---------- Komponen utama ---------- */

export function StrokePractice({
  sets,
  tts,
  dir,
  langName,
  speakable = true,
}: Props) {
  const [setId, setSetId] = useState(sets[0]?.id);
  const set = sets.find((s) => s.id === setId) ?? sets[0];
  const [data, setData] = useState<StrokeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [ch, setCh] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  const [upto, setUpto] = useState<number | undefined>(undefined);
  const [clear, setClear] = useState(0);
  const [printing, setPrinting] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  // Muat data goresan set yang dipilih
  useEffect(() => {
    let live = true;
    setCh(null);
    if (!set?.file) {
      setData(null);
      setCh(set?.glyphs?.[0]?.char ?? null);
      return;
    }
    setLoading(true);
    load(set.file)
      .then((d) => {
        if (!live) return;
        setData(d);
        setCh(set.only?.[0] ?? Object.keys(d.chars)[0] ?? null);
      })
      .catch(() => live && setData(null))
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, [set]);

  const chars = useMemo(() => {
    if (!set?.file) return (set?.glyphs ?? []).map((g) => g.char);
    const all = Object.keys(data?.chars ?? {});
    return set.only ? set.only.filter((c) => all.includes(c)) : all;
  }, [set, data]);
  const roman = useMemo(
    () => new Map((set?.glyphs ?? []).map((g) => [g.char, g.roman])),
    [set],
  );
  const idx = ch ? chars.indexOf(ch) : -1;
  const strokes = ch && data?.chars[ch] ? data.chars[ch].s.length : 0;

  const pick = (c: string) => {
    setCh(c);
    setUpto(undefined);
    setRun((r) => r + 1);
    setClear((k) => k + 1);
    requestAnimationFrame(() =>
      panel.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }),
    );
  };

  // Cetak: tampilkan lembar latihan seluruh set, lalu buka dialog cetak.
  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done, { once: true });
    const t = window.setTimeout(() => window.print(), 300);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("afterprint", done);
    };
  }, [printing]);

  if (!set) return null;
  const uid = `sp-${set.id}`;

  return (
    <div className="sp">
      {sets.length > 1 && (
        <div
          className="chips sp-sets"
          role="tablist"
          aria-label="Pilih kelompok huruf"
        >
          {sets.length > 8 ? (
            <label className="sp-select">
              <span className="small muted">Kelompok</span>
              <select value={set.id} onChange={(e) => setSetId(e.target.value)}>
                {sets.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            sets.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                className="chip"
                aria-pressed={s.id === set.id}
                aria-selected={s.id === set.id}
                onClick={() => setSetId(s.id)}
              >
                {s.title}
              </button>
            ))
          )}
        </div>
      )}
      {set.note && <p className="small muted sp-note">{set.note}</p>}

      {loading ? (
        <p className="small muted">Memuat urutan goresan…</p>
      ) : (
        <>
          <ul className="sp-grid" aria-label={`Huruf dalam ${set.title}`}>
            {chars.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  className="sp-tile"
                  aria-pressed={c === ch}
                  onClick={() => pick(c)}
                  lang={tts}
                  dir={dir}
                >
                  <span className="sp-tile-char">{c}</span>
                  {roman.get(c) && (
                    <span className="sp-tile-roman">{roman.get(c)}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          {ch && (
            <div ref={panel} className="sp-panel panel">
              <div className="sp-main">
                <div className="sp-big">
                  <Glyph
                    data={data}
                    ch={ch}
                    mode={upto === undefined ? "animate" : "full"}
                    upto={upto}
                    numbers
                    guides={set.guides}
                    run={run}
                    uid={`${uid}-big`}
                    dir={dir}
                    lang={tts}
                  />
                </div>
                <div className="sp-side">
                  <p className="sp-char">
                    <span lang={tts} dir={dir}>
                      {ch}
                    </span>
                    {roman.get(ch) && (
                      <span className="sp-char-roman">{roman.get(ch)}</span>
                    )}
                  </p>
                  <p className="small muted">
                    {strokes
                      ? `${strokes} goresan. Ikuti nomor dan arah goresannya.`
                      : "Jiplak hurufnya mengikuti aturan menulis di atas."}
                  </p>
                  <div className="btn-row">
                    {strokes > 0 && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => (
                          setUpto(undefined),
                          setRun((r) => r + 1)
                        )}
                      >
                        <Play size={16} aria-hidden /> Putar urutan
                      </button>
                    )}
                    {strokes > 0 && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() =>
                          setUpto((u) =>
                            u === undefined || u >= strokes ? 1 : u + 1,
                          )
                        }
                      >
                        <StepForward size={16} aria-hidden /> Goresan{" "}
                        {upto === undefined
                          ? 1
                          : upto >= strokes
                            ? 1
                            : upto + 1}
                      </button>
                    )}
                    {speakable && (
                      <button
                        type="button"
                        className="btn btn-quiet btn-sm"
                        onClick={() => speak(ch, tts)}
                      >
                        <Volume2 size={16} aria-hidden /> Dengar
                      </button>
                    )}
                  </div>
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn-quiet btn-sm"
                      disabled={idx <= 0}
                      onClick={() => pick(chars[idx - 1])}
                      aria-label="Huruf sebelumnya"
                    >
                      <ChevronLeft size={16} aria-hidden /> Sebelumnya
                    </button>
                    <button
                      type="button"
                      className="btn btn-quiet btn-sm"
                      disabled={idx >= chars.length - 1}
                      onClick={() => pick(chars[idx + 1])}
                      aria-label="Huruf berikutnya"
                    >
                      Berikutnya <ChevronRight size={16} aria-hidden />
                    </button>
                  </div>
                </div>
              </div>

              {strokes > 1 && (
                <ol className="sp-frames" aria-label="Langkah goresan">
                  {Array.from({ length: strokes }, (_, k) => (
                    <li key={k}>
                      <Glyph
                        data={data}
                        ch={ch}
                        upto={k + 1}
                        mode="full"
                        guides={set.guides}
                        uid={`${uid}-f${k}`}
                      />
                      <span>{k + 1}</span>
                    </li>
                  ))}
                </ol>
              )}

              <div className="sp-practice">
                <div className="row between">
                  <h3 className="sp-h">Latihan menulis</h3>
                  <button
                    type="button"
                    className="btn btn-quiet btn-sm"
                    onClick={() => setClear((k) => k + 1)}
                  >
                    <Eraser size={16} aria-hidden /> Hapus tulisan
                  </button>
                </div>
                <p className="small muted">
                  Jiplak dua kotak pertama mengikuti huruf samar, lalu tulis
                  sendiri di kotak kosong.
                </p>
                <div className="sp-row">
                  {Array.from({ length: 6 }, (_, k) => (
                    <WriteBox key={k} clearKey={clear}>
                      {k < 2 ? (
                        <Glyph
                          data={data}
                          ch={ch}
                          mode="ghost"
                          guides={set.guides}
                          uid={`${uid}-g${k}`}
                          dir={dir}
                          lang={tts}
                        />
                      ) : (
                        <Glyph
                          data={null}
                          ch=""
                          mode="ghost"
                          guides={set.guides}
                          uid={`${uid}-e${k}`}
                        />
                      )}
                    </WriteBox>
                  ))}
                </div>
              </div>

              <div className="btn-row mt-4">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setPrinting(true)}
                >
                  <Printer size={16} aria-hidden /> Cetak lembar latihan (
                  {chars.length} huruf)
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {printing &&
        createPortal(
          <div className="sp-print" aria-hidden>
            <h1>
              Latihan menulis bahasa {langName}: {set.title}
            </h1>
            <p>Nama: ______________________ Tanggal: ____________ · Tutur</p>
            {chars.map((c) => (
              <div key={c} className="sp-print-row">
                <div className="sp-cell">
                  <Glyph
                    data={data}
                    ch={c}
                    mode="full"
                    numbers
                    guides={set.guides}
                    uid={`${uid}-p-${c}`}
                    dir={dir}
                    lang={tts}
                  />
                </div>
                {Array.from({ length: 3 }, (_, k) => (
                  <div key={k} className="sp-cell">
                    <Glyph
                      data={data}
                      ch={c}
                      mode="ghost"
                      guides={set.guides}
                      uid={`${uid}-pg-${c}-${k}`}
                      dir={dir}
                      lang={tts}
                    />
                  </div>
                ))}
                {Array.from({ length: 5 }, (_, k) => (
                  <div key={`e${k}`} className="sp-cell">
                    <Glyph
                      data={null}
                      ch=""
                      mode="ghost"
                      guides={set.guides}
                      uid={`${uid}-pe-${c}-${k}`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}
