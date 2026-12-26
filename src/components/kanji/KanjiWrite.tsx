"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { burst, buzz } from "@/components/lesson/lessonFx";
import { gainXp, noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { strokePoints, traceStroke, type Pt } from "@/lib/writingScore";
import { Dot, Guides } from "./KanjiStrokes";

const BOX = 109;
/** Salah sebanyak ini di goresan yang sama: contohnya diperlihatkan. */
const HELP_AT = 2;
const XP = 2;
/** Kanji yang XP menulisnya sudah diberikan sejak halaman dibuka. */
const paid = new Set<string>();

/**
 * Menulis kanji goresan demi goresan dengan jari atau mouse. Goresan yang benar
 * ditempel rapi di tempatnya; yang salah hilang dan diberi tahu kenapa.
 */
export function KanjiWrite({ paths, kanji, slug }: { paths: string[]; kanji: string; slug: string }) {
  const [guided, setGuided] = useState(true);
  const [n, setN] = useState(0);
  const [slips, setSlips] = useState(0);
  const [stuck, setStuck] = useState(0);
  const [say, setSay] = useState<{ text: string; ok?: boolean } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const live = useRef<SVGPolylineElement>(null);
  const ink = useRef<Pt[] | null>(null);
  const exp = useRef<Pt[][] | null>(null);
  useEffect(() => {
    exp.current = null;
  }, [paths]);

  const total = paths.length;
  const done = n >= total;

  const restart = (withGuide: boolean) => {
    setGuided(withGuide);
    setN(0);
    setSlips(0);
    setStuck(0);
    setSay(null);
  };

  const at = (e: { clientX: number; clientY: number }): Pt => {
    const r = svg.current!.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  const draw = () => live.current?.setAttribute("points", (ink.current ?? []).map(([x, y]) => `${(x * BOX).toFixed(1)},${(y * BOX).toFixed(1)}`).join(" "));

  const judge = (mine: Pt[]) => {
    exp.current ??= strokePoints(paths, BOX);
    const res = traceStroke(mine, exp.current, n, !guided);
    if (!res.ok) {
      sfx.soft();
      buzz(false);
      setSlips((x) => x + 1);
      setStuck((x) => x + 1);
      setSay({
        text:
          res.why === "arah"
            ? "Arahnya terbalik. Mulai dari ujung satunya."
            : res.why === "urutan"
              ? `Itu goresan ke-${res.other! + 1}. Sekarang goresan ke-${n + 1} dulu.`
              : guided || stuck + 1 >= HELP_AT
                ? "Belum pas. Mulai dari titik, lalu ikuti garisnya."
                : "Belum pas. Coba sekali lagi.",
      });
      return;
    }
    setN(n + 1);
    setStuck(0);
    if (n + 1 < total) {
      sfx.tap();
      setSay(null);
      return;
    }
    const clean = slips === 0;
    sfx.right();
    buzz(true);
    burst(svg.current, "#2fb36b", 18);
    noteSkill(slug, "tulis", slips <= total / 3);
    const pay = !guided && !paid.has(kanji);
    if (pay) {
      paid.add(kanji);
      gainXp(XP, "Menulis kanji", slug);
    }
    setSay({ ok: true, text: `${clean ? "Rapi, tanpa salah!" : `Selesai, dengan ${slips} kali mengulang.`}${pay ? ` +${XP} XP` : ""}` });
  };

  const down = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (done || !e.isPrimary || e.button) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer sudah lepas; goresannya tetap direkam */
    }
    ink.current = [at(e)];
    draw();
  };
  const move = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!ink.current) return;
    // Titik di antara dua bingkai ikut dipakai supaya goresan cepat tetap mulus.
    const all = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const p of all.length ? all : [e.nativeEvent]) ink.current.push(at(p));
    draw();
  };
  const up = (keep: boolean) => {
    const mine = ink.current;
    ink.current = null;
    draw();
    // Sentuhan tanpa gerak bukan goresan.
    if (keep && mine && mine.some(([x, y]) => Math.hypot(x - mine[0][0], y - mine[0][1]) > 0.025)) judge(mine);
  };

  const help = !done && (guided || stuck >= HELP_AT);
  return (
    <div className="kh-strokes">
      <div className="kh-box" data-done={done || undefined}>
        <svg
          ref={svg}
          className="kh-pad"
          viewBox={`0 0 ${BOX} ${BOX}`}
          role="img"
          aria-label={`Kotak menulis ${kanji}, goresan ${Math.min(n + 1, total)} dari ${total}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={() => up(true)}
          onPointerCancel={() => up(false)}
        >
          <Guides />
          {guided && paths.map((d, i) => <path key={`g${i}`} className="kj-ghost" d={d} />)}
          {paths.slice(0, n).map((d, i) => (
            <path key={i} className="kh-inked" data-new={i === n - 1 || undefined} d={d} />
          ))}
          {help && (
            <>
              <path key={`h${n}-${stuck}`} className="kh-lead" data-strong={stuck >= HELP_AT || undefined} d={paths[n]} pathLength={1} />
              <Dot path={paths[n]} n={n + 1} />
            </>
          )}
          <polyline ref={live} className="kh-live" />
        </svg>
      </div>
      <p className="kh-say" role="status" data-ok={say?.ok || undefined}>
        {say?.text ?? (n === 0 ? (guided ? "Tulis di kotak dengan jari atau mouse, mulai dari titik." : "Sekarang tulis dari ingatan. Goresan pertama?") : `Bagus. Goresan ke-${n + 1} dari ${total}.`)}
      </p>
      <div className="btn-row kh-write-tools">
        <button type="button" className={done ? "btn btn-primary btn-sm" : "btn btn-sm"} onClick={() => restart(done ? false : !guided)}>
          {guided ? <EyeOff size={16} aria-hidden /> : done ? <RotateCcw size={16} aria-hidden /> : <Eye size={16} aria-hidden />}{" "}
          {guided ? "Tanpa contoh" : done ? "Tulis lagi" : "Pakai contoh"}
        </button>
        {!!(n || slips) && (!done || guided) && (
          <button type="button" className="btn btn-sm" onClick={() => restart(guided)}>
            <RotateCcw size={16} aria-hidden /> Ulang
          </button>
        )}
      </div>
    </div>
  );
}
