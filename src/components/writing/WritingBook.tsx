"use client";

import { calm } from "@/components/lesson/lessonFx";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Eraser, PenLine, Play, RotateCcw, Trash2, Undo2, Volume2 } from "lucide-react";
import { speak } from "@/lib/speech";
import { loadChunk } from "@/lib/kanji";
import { loadInk, loadPlace, saveInk, savePlace, simplify, touches, type Ink, type Stroke } from "@/lib/writingBook";
import type { WritingBookSet } from "@/data/writingSets";
import { Glyph, load, type StrokeData } from "./StrokePractice";
import { SetTabs } from "./SetTabs";

/** Huruf per halaman buku, kata per halaman latihan kata. */
const CHARS_PER_PAGE = 5;
const WORDS_PER_PAGE = 4;
/** Kotak jiplak yang makin samar, lalu kotak kosong. */
const FADES = ["46%", "28%", "14%"];
const EMPTY = 4;

type Tool = "pen" | "eraser";

/** Kolom baris kata: kelipatan panjang kata agar tiap pengulangan sejajar (8 kolom di layar lebar, 4 di HP). */
const wordCols = (len: number) =>
  ({ "--wb-cols": len * Math.max(1, Math.floor(8 / len)), "--wb-cols-m": len * Math.max(1, Math.floor(4 / len)) }) as React.CSSProperties;
/** Lima huruf per halaman; sisa satu atau dua huruf di akhir ikut halaman sebelumnya agar tidak ada halaman yang nyaris kosong. */
function chunkChars(chars: string[]): string[][] {
  const out: string[][] = [];
  for (let i = 0; i < chars.length; i += CHARS_PER_PAGE) out.push(chars.slice(i, i + CHARS_PER_PAGE));
  if (out.length > 1 && out[out.length - 1].length <= 2) out[out.length - 2].push(...out.pop()!);
  return out;
}

type Page = { kind: "chars"; items: string[] } | { kind: "words"; items: NonNullable<WritingBookSet["words"]> };

interface Props {
  slug: string;
  sets: WritingBookSet[];
  tts: string;
  dir: "ltr" | "rtl";
  speakable?: boolean;
}

/* ---------- Kotak tulis yang menyimpan goresan ---------- */

function InkCell({
  id,
  strokes,
  tool,
  onCommit,
  label,
  children,
}: {
  id: string;
  strokes: Stroke[];
  tool: Tool;
  onCommit: (id: string, next: Stroke[]) => void;
  label: string;
  children: React.ReactNode;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef<Stroke | null>(null);
  const erased = useRef<Set<number> | null>(null);
  const [size, setSize] = useState(0);

  // Ukuran kanvas mengikuti kotak (dan rasio piksel layar).
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ro = new ResizeObserver(() => setSize(c.getBoundingClientRect().width));
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const paint = useCallback(() => {
    const c = canvas.current;
    if (!c || !size) return;
    const dpr = window.devicePixelRatio || 1;
    if (c.width !== Math.round(size * dpr)) {
      c.width = Math.round(size * dpr);
      c.height = Math.round(size * dpr);
    }
    const ctx = c.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(3, size * 0.05);
    const color = getComputedStyle(c).color;
    const draw = (s: Stroke, faded: boolean) => {
      ctx.strokeStyle = color;
      ctx.globalAlpha = faded ? 0.25 : 1;
      ctx.beginPath();
      ctx.moveTo(s[0] * size, s[1] * size);
      if (s.length === 2) ctx.lineTo(s[0] * size + 0.1, s[1] * size + 0.1);
      for (let i = 2; i < s.length; i += 2) ctx.lineTo(s[i] * size, s[i + 1] * size);
      ctx.stroke();
    };
    strokes.forEach((s, i) => draw(s, !!erased.current?.has(i)));
    if (live.current) draw(live.current, false);
    ctx.globalAlpha = 1;
  }, [strokes, size]);

  useEffect(paint, [paint]);

  const at = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] as const;
  };
  const rub = (x: number, y: number) => {
    strokes.forEach((s, i) => {
      if (touches(s, x, y, 0.07)) erased.current!.add(i);
    });
    paint();
  };

  return (
    <div className="sp-cell wb-cell" data-tool={tool}>
      {children}
      <canvas
        ref={canvas}
        aria-label={label}
        data-cell={id}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          const [x, y] = at(e);
          if (tool === "eraser") {
            erased.current = new Set();
            rub(x, y);
          } else {
            live.current = [x, y];
            paint();
          }
        }}
        onPointerMove={(e) => {
          const [x, y] = at(e);
          if (erased.current) rub(x, y);
          else if (live.current) {
            live.current.push(x, y);
            paint();
          }
        }}
        onPointerUp={() => {
          if (erased.current) {
            const gone = erased.current;
            erased.current = null;
            if (gone.size) onCommit(id, strokes.filter((_, i) => !gone.has(i)));
            else paint();
          } else if (live.current) {
            const s = simplify(live.current);
            live.current = null;
            onCommit(id, [...strokes, s]);
          }
        }}
        onPointerCancel={() => {
          live.current = null;
          erased.current = null;
          paint();
        }}
      />
    </div>
  );
}

/* ---------- Buku ---------- */

export function WritingBook({ slug, sets, tts, dir, speakable = true }: Props) {
  const [ready, setReady] = useState(false);
  const [setId, setSetId] = useState(sets[0]?.id);
  const set = sets.find((s) => s.id === setId) ?? sets[0];
  const [pageNo, setPageNo] = useState(0);
  const [data, setData] = useState<StrokeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [ink, setInk] = useState<Ink>({});
  const [tool, setTool] = useState<Tool>("pen");
  const [anim, setAnim] = useState<{ ch: string; run: number } | null>(null);
  const history = useRef<{ id: string; prev: Stroke[] }[][]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  // Lanjutkan dari buku dan halaman terakhir.
  useEffect(() => {
    const p = loadPlace(slug);
    if (p.book && sets.some((s) => s.id === p.book)) setSetId(p.book);
    if (typeof p.page === "number") setPageNo(p.page);
    setReady(true);
  }, [slug, sets]);

  // Muat data goresan dan tulisan tersimpan buku ini.
  useEffect(() => {
    if (!set || !ready) return;
    let on = true;
    setInk(loadInk(slug, set.id));
    history.current = [];
    setCanUndo(false);
    setAnim(null);
    if (set.kanji) {
      const { level, pos } = set.kanji;
      const chunks = [...new Set(pos.map((p) => Math.floor(p / 60)))];
      setLoading(true);
      Promise.all(chunks.map((i) => loadChunk(level, i)))
        .then((parts) => {
          if (!on) return;
          const all = Object.assign({}, ...parts) as Record<string, { p: string[] }>;
          const chars: StrokeData["chars"] = {};
          // Nomor goresan diletakkan di titik awal tiap goresan (perintah M pada jalur KanjiVG).
          const start = (d: string) => (d.match(/^M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/)?.slice(1, 3).map(Number) ?? [0, 0]) as number[];
          for (const ch of set.only ?? []) if (all[ch]?.p?.length) chars[ch] = { s: all[ch].p, n: all[ch].p.map(start) };
          setData({ box: 109, kind: "line", chars });
        })
        .catch(() => on && setData(null))
        .finally(() => on && setLoading(false));
    } else if (set.file) {
      setLoading(true);
      load(set.file)
        .then((d) => on && setData(d))
        .catch(() => on && setData(null))
        .finally(() => on && setLoading(false));
    } else setData(null);
    return () => {
      on = false;
    };
  }, [set, slug, ready]);

  const chars = useMemo(() => {
    if (!set) return [];
    // Huruf yang punya data goresan saja; huruf tanpa data (fon) dipakai apa adanya.
    if (set.only) return data && (set.file || set.kanji) ? set.only.filter((c) => !!data.chars[c]) : set.only;
    if (set.file) return Object.keys(data?.chars ?? {});
    return (set.glyphs ?? []).map((g) => g.char);
  }, [set, data]);
  const roman = useMemo(() => {
    const m = new Map((set?.glyphs ?? []).map((g) => [g.char, g.roman]));
    // Huruf kecil (mis. Kiril) memakai romanisasi huruf besarnya.
    return { get: (c: string) => m.get(c) ?? m.get(c.toUpperCase()) };
  }, [set]);

  const pages: Page[] = useMemo(() => {
    const out: Page[] = [];
    if (set?.pages) {
      // Halaman tetap (baris tabel), hanya huruf yang punya data; huruf lain di akhir.
      const has = new Set(chars);
      const used = new Set(set.pages.flat());
      for (const pg of set.pages) {
        const items = pg.filter((c) => has.has(c));
        if (items.length) out.push({ kind: "chars", items });
      }
      const rest = chars.filter((c) => !used.has(c));
      for (const items of chunkChars(rest)) out.push({ kind: "chars", items });
    } else for (const items of chunkChars(chars)) out.push({ kind: "chars", items });
    const words = set?.words ?? [];
    for (let i = 0; i < words.length; i += WORDS_PER_PAGE) out.push({ kind: "words", items: words.slice(i, i + WORDS_PER_PAGE) });
    return out;
  }, [chars, set]);
  const pn = Math.min(pageNo, Math.max(0, pages.length - 1));
  const page = pages[pn];

  useEffect(() => {
    if (ready && set) savePlace(slug, set.id, pn);
  }, [ready, slug, set, pn]);

  // Kotak tulis per baris: jiplak samar dulu, lalu kosong.
  const rowCells = useCallback(
    (p: Page, i: number): { id: string; ch: string; ghost: string | null }[] => {
      if (p.kind === "chars") {
        const ch = p.items[i];
        return [
          ...FADES.map((f, k) => ({ id: `${ch}:${k}`, ch, ghost: f })),
          ...Array.from({ length: EMPTY }, (_, k) => ({ id: `${ch}:${FADES.length + k}`, ch, ghost: null })),
        ];
      }
      const w = [...p.items[i].text];
      const reps = Math.max(2, Math.round(8 / w.length));
      return Array.from({ length: reps }, (_, r) => w.map((ch, j) => ({ id: `w:${p.items[i].text}:${r * w.length + j}`, ch, ghost: r === 0 ? FADES[0] : null }))).flat();
    },
    [],
  );

  const rowDone = (p: Page, i: number) => rowCells(p, i).every((c) => (ink[c.id]?.length ?? 0) > 0);
  const pageDone = (p: Page) => p.items.every((_, i) => rowDone(p, i));
  const donePages = pages.filter(pageDone).length;

  // Simpan setiap perubahan (dengan jeda singkat).
  const saveTimer = useRef<number | undefined>(undefined);
  const change = useCallback(
    (edits: { id: string; next: Stroke[] }[]) => {
      if (!set) return;
      setInk((cur) => {
        const batch = edits.map((e) => ({ id: e.id, prev: cur[e.id] ?? [] }));
        history.current.push(batch);
        if (history.current.length > 100) history.current.shift();
        const nx = { ...cur };
        for (const e of edits) nx[e.id] = e.next;
        window.clearTimeout(saveTimer.current);
        saveTimer.current = window.setTimeout(() => saveInk(slug, set.id, nx), 300);
        return nx;
      });
      setCanUndo(true);
    },
    [set, slug],
  );
  const commit = useCallback((id: string, next: Stroke[]) => change([{ id, next }]), [change]);

  const undo = useCallback(() => {
    const batch = history.current.pop();
    setCanUndo(history.current.length > 0);
    if (!batch || !set) return;
    setInk((cur) => {
      const nx = { ...cur };
      for (const b of batch) nx[b.id] = b.prev;
      saveInk(slug, set.id, nx);
      return nx;
    });
  }, [set, slug]);

  // Ctrl+Z / Cmd+Z untuk membatalkan.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);

  const clear = (ids: string[]) => {
    const edits = ids.filter((id) => ink[id]?.length).map((id) => ({ id, next: [] as Stroke[] }));
    if (edits.length) change(edits);
  };
  const go = (n: number) => {
    setPageNo(n);
    setAnim(null);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }));
  };

  if (!set) return null;
  const uid = `wb-${set.id}-${pn}`;
  const pageIds = page ? page.items.flatMap((_, i) => rowCells(page, i).map((c) => c.id)) : [];
  const inked = Object.values(ink).filter((s) => s.length).length;

  const pager = (
    <div className="wb-pager">
      <button type="button" className="btn btn-quiet btn-sm" disabled={pn <= 0} onClick={() => go(pn - 1)} aria-label="Halaman sebelumnya">
        <ChevronLeft size={16} aria-hidden /> Sebelumnya
      </button>
      <span className="small">
        Halaman {pn + 1} dari {pages.length}
      </span>
      <button type="button" className="btn btn-quiet btn-sm" disabled={pn >= pages.length - 1} onClick={() => go(pn + 1)} aria-label="Halaman berikutnya">
        Berikutnya <ChevronRight size={16} aria-hidden />
      </button>
    </div>
  );

  return (
    <div className="wb" ref={top}>
      <div className="wb-bar panel">
        <SetTabs
          sets={sets}
          value={set.id}
          onChange={(id) => {
            if (id === set.id) return;
            setSetId(id);
            setPageNo(0);
          }}
          label="Pilih buku"
        />
        <ol className="wb-dots" aria-label="Halaman buku">
          {pages.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                aria-label={`Halaman ${i + 1}${p.kind === "words" ? ", latihan kata" : ""}${pageDone(p) ? ", selesai" : ""}`}
                aria-current={i === pn ? "page" : undefined}
                data-done={pageDone(p) || undefined}
                data-words={p.kind === "words" || undefined}
                onClick={() => go(i)}
              >
                {pageDone(p) ? <Check size={12} strokeWidth={3} aria-hidden /> : i + 1}
              </button>
            </li>
          ))}
        </ol>
        <p className="tiny muted">
          {donePages} dari {pages.length} halaman selesai · {inked} kotak sudah ditulisi · tersimpan di perangkat ini
        </p>
      </div>

      <div className="wb-tools" role="toolbar" aria-label="Alat tulis">
        <div className="wb-seg" role="radiogroup" aria-label="Alat">
          <button type="button" role="radio" aria-checked={tool === "pen"} onClick={() => setTool("pen")}>
            <PenLine size={16} aria-hidden /> Pena
          </button>
          <button type="button" role="radio" aria-checked={tool === "eraser"} onClick={() => setTool("eraser")}>
            <Eraser size={16} aria-hidden /> Penghapus
          </button>
        </div>
        <button type="button" className="btn btn-quiet btn-sm" onClick={undo} disabled={!canUndo} aria-label="Batalkan" title="Batalkan (Ctrl+Z)">
          <Undo2 size={16} aria-hidden /> <span className="wb-lbl">Batalkan</span>
        </button>
        <button type="button" className="btn btn-quiet btn-sm" onClick={() => clear(pageIds)} disabled={!pageIds.some((id) => ink[id]?.length)} aria-label="Hapus halaman" title="Hapus semua tulisan di halaman ini">
          <Trash2 size={16} aria-hidden /> <span className="wb-lbl">Hapus halaman</span>
        </button>
        <span className="tiny muted wb-hint" aria-live="polite">
          {tool === "eraser" ? "Sentuh atau gosok goresan untuk menghapusnya." : "Tulis dengan jari, stylus, atau mouse."}
        </span>
      </div>

      {loading || !page ? (
        <p className="small muted">Memuat buku…</p>
      ) : (
        <div className="wb-page panel" data-kind={page.kind}>
          <header className="wb-page-head">
            <span className="tiny">{set.title}</span>
            <h2>{page.kind === "words" ? "Latihan kata" : `Huruf ${page.items.length > 1 ? `${page.items[0]} sampai ${page.items[page.items.length - 1]}` : page.items[0]}`}</h2>
            <p className="small muted">
              {page.kind === "words"
                ? "Tulis kata ini huruf demi huruf: jiplak dulu, lalu tulis sendiri di kotak kosong."
                : `Lihat contohnya, jiplak tiga kotak yang makin samar, lalu tulis sendiri di kotak kosong.${data ? " Ketuk contoh untuk melihat urutan goresan." : ""}${dir === "rtl" ? " Mulai dari kanan." : ""}`}
            </p>
          </header>

          {page.items.map((item, i) => {
            const cells = rowCells(page, i);
            const done = rowDone(page, i);
            const isWord = page.kind === "words";
            const text = typeof item === "string" ? item : item.text;
            const ch = typeof item === "string" ? item : null;
            const n = ch && data?.chars[ch] ? data.chars[ch].s.length : 0;
            return (
              <section key={text} className="wb-row" data-done={done || undefined} aria-label={`Baris ${text}`}>
                <div className="wb-row-head">
                  <span className="wb-row-char" lang={tts} dir={dir}>
                    {text}
                  </span>
                  <span className="wb-row-info small">
                    {typeof item === "string" ? (
                      <>
                        {roman.get(item) && <strong>{roman.get(item)}</strong>}
                        {n > 0 && <span className="muted"> · {n} goresan</span>}
                      </>
                    ) : (
                      <>
                        {item.roman && <strong>{item.roman}</strong>}
                        <span className="muted"> · {item.meaning}</span>
                      </>
                    )}
                  </span>
                  <span className="wb-row-acts">
                    {done && (
                      <span className="wb-ok">
                        <Check size={14} strokeWidth={3} aria-hidden /> Selesai
                      </span>
                    )}
                    {speakable && (
                      <button type="button" className="wb-icon" onClick={() => speak(text, tts)} aria-label={`Dengarkan ${text}`}>
                        <Volume2 size={16} aria-hidden />
                      </button>
                    )}
                    <button
                      type="button"
                      className="wb-icon"
                      onClick={() => clear(cells.map((c) => c.id))}
                      disabled={!cells.some((c) => ink[c.id]?.length)}
                      aria-label={`Hapus tulisan baris ${text}`}
                      title="Hapus baris ini"
                    >
                      <RotateCcw size={16} aria-hidden />
                    </button>
                  </span>
                </div>
                <div className="wb-cells" dir={dir} data-word={isWord || undefined} style={isWord ? wordCols([...text].length) : undefined}>
                  {ch && (
                    <button
                      type="button"
                      className="sp-cell wb-model"
                      onClick={() => setAnim((a) => ({ ch, run: (a?.run ?? 0) + 1 }))}
                      aria-label={n ? `Putar urutan goresan ${ch}` : `Contoh huruf ${ch}`}
                      lang={tts}
                    >
                      <Glyph
                        data={data}
                        ch={ch}
                        mode={anim?.ch === ch ? "animate" : "full"}
                        run={anim?.ch === ch ? anim.run : 0}
                        numbers
                        guides={set.guides}
                        uid={`${uid}-m${i}`}
                        dir={dir}
                        lang={tts}
                      />
                      {n > 0 && (
                        <span className="wb-play" aria-hidden>
                          <Play size={12} />
                        </span>
                      )}
                    </button>
                  )}
                  {cells.map((c, k) => (
                    <InkCell
                      key={c.id}
                      id={c.id}
                      strokes={ink[c.id] ?? []}
                      tool={tool}
                      onCommit={commit}
                      label={`${c.ghost ? "Jiplak" : "Tulis"} ${c.ch}, kotak ${k + 1}`}
                    >
                      <div className="wb-under" style={c.ghost ? ({ "--sp-ghost": c.ghost } as React.CSSProperties) : undefined}>
                        <Glyph data={data} ch={c.ghost ? c.ch : ""} mode="ghost" guides={set.guides} uid={`${uid}-${i}-${k}`} dir={dir} lang={tts} />
                      </div>
                    </InkCell>
                  ))}
                </div>
              </section>
            );
          })}
          {pager}
        </div>
      )}

      <div className="wb-foot">
        <button
          type="button"
          className="btn btn-quiet btn-sm"
          disabled={!inked}
          onClick={() => {
            if (window.confirm(`Hapus semua tulisan di buku ${set.title}? Ini tidak bisa dibatalkan setelah halaman ditutup.`))
              clear(Object.keys(ink));
          }}
        >
          <Trash2 size={16} aria-hidden /> Hapus semua tulisan di buku ini
        </button>
      </div>
    </div>
  );
}
