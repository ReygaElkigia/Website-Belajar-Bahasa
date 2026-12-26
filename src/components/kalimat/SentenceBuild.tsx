"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { flyFrom } from "@/components/lesson/lessonFx";
import { sameTokens } from "@/lib/kalimat";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";

interface Props {
  tokens: string[];
  /** Urutan keping di bank. */
  order: number[];
  tts: string;
  dir: "ltr" | "rtl";
  onDone: (ok: boolean) => void;
}

/** Susun kalimat: ketuk keping supaya terbang ke baris jawaban, atau seret ke tempatnya. */
export function SentenceBuild({ tokens, order, tts, dir, onDone }: Props) {
  const [chosen, setChosen] = useState<number[]>([]);
  const [over, setOver] = useState(false);
  const [dragging, setDragging] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const old = useRef(new Map<string, DOMRect>());
  const drag = useRef<{ key: number; dx: number; dy: number; x: number; y: number; moved: boolean } | null>(null);
  const skipClick = useRef(false);

  const tiles = () => [...(box.current?.querySelectorAll<HTMLElement>("[data-tile]:not([data-used])") ?? [])];
  const tile = (key: number) => tiles().find((el) => el.dataset.tile === String(key));

  /** Keping yang diseret menempel di jari, di baris jawaban maupun di bank. */
  const follow = () => {
    const d = drag.current;
    const el = d?.moved ? tile(d.key) : undefined;
    if (!d || !el) return;
    // Bekasnya di bank tidak ikut bergeser.
    box.current?.querySelectorAll<HTMLElement>("[data-used]").forEach((x) => (x.style.transform = ""));
    el.style.transform = "none";
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${d.x - d.dx - r.left}px, ${d.y - d.dy - r.top}px) rotate(-2deg) scale(1.05)`;
  };

  const change = (next: number[]) => {
    if (next.length === chosen.length && next.every((k, i) => k === chosen[i])) return;
    old.current.clear();
    tiles().forEach((el) => old.current.set(el.dataset.tile!, el.getBoundingClientRect()));
    setChosen(next);
  };

  // Keping lain meluncur dari letak lamanya.
  useLayoutEffect(() => {
    const held = drag.current?.moved ? String(drag.current.key) : null;
    tiles().forEach((el) => {
      const from = old.current.get(el.dataset.tile!);
      if (!from || el.dataset.tile === held) return;
      el.getAnimations().forEach((a) => a.cancel());
      flyFrom(el, from, 240);
    });
    old.current.clear();
    follow();
  }, [chosen]);

  const tap = (key: number) => {
    if (over || skipClick.current) return;
    sfx.tap();
    if (chosen.includes(key)) change(chosen.filter((k) => k !== key));
    else {
      change([...chosen, key]);
      speak(tokens[key], tts);
    }
  };

  const onDown = (e: React.PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>("[data-tile]:not([data-used])");
    if (!el || over || e.button) return;
    const r = el.getBoundingClientRect();
    drag.current = { key: Number(el.dataset.tile), dx: e.clientX - r.left, dy: e.clientY - r.top, x: e.clientX, y: e.clientY, moved: false };
  };

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
      d.moved = true;
      // Wadahnya yang memegang jari: tombolnya sendiri berganti saat berpindah dari bank ke baris jawaban.
      box.current?.setPointerCapture(e.pointerId);
      setDragging(d.key);
    }
    d.x = e.clientX;
    d.y = e.clientY;
    follow();
    const rest = chosen.filter((k) => k !== d.key);
    const zone = row.current!.getBoundingClientRect();
    if (d.y < zone.top - 12 || d.y > zone.bottom + 12) {
      change(rest);
      return;
    }
    const at = rest.filter((k) => {
      const el = tile(k);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      if (r.bottom < d.y) return true;
      if (r.top > d.y) return false;
      const mid = r.left + r.width / 2;
      return dir === "rtl" ? mid > d.x : mid < d.x;
    }).length;
    change([...rest.slice(0, at), d.key, ...rest.slice(at)]);
  };

  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    skipClick.current = true;
    window.setTimeout(() => (skipClick.current = false), 0);
    const el = tile(d.key);
    if (el) {
      const from = el.getBoundingClientRect();
      el.style.transform = "";
      flyFrom(el, from, 180);
    }
    setDragging(null);
    sfx.tap();
    if (chosen.includes(d.key)) speak(tokens[d.key], tts);
  };

  const same = (a: string, b?: string) => a.toLocaleLowerCase() === b?.toLocaleLowerCase();
  const button = (key: number, place: number | null) => {
    const used = place === null && chosen.includes(key);
    return (
      <button
        key={key}
        type="button"
        className="ks-tile"
        data-tile={key}
        data-used={used || undefined}
        data-drag={(!used && dragging === key) || undefined}
        data-state={over && place !== null ? (same(tokens[key], tokens[place]) ? "right" : "wrong") : undefined}
        disabled={used || over}
        aria-label={place === null ? undefined : `${tokens[key]}, urutan ${place + 1}. Ketuk untuk mengembalikan`}
        onClick={() => tap(key)}
      >
        {tokens[key]}
      </button>
    );
  };

  return (
    <div className="ks-build" ref={box} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
      <div className="ks-row" ref={row} lang={tts} dir={dir} role="group" aria-label="Susunanmu" data-full={chosen.length === tokens.length || undefined}>
        {chosen.length === 0 && (
          <span className="small muted" lang="id" dir="ltr">
            Ketuk atau seret kepingannya ke sini.
          </span>
        )}
        {chosen.map((key, i) => button(key, i))}
      </div>
      {!over && (
        <>
          <div className="ks-bank" lang={tts} dir={dir} role="group" aria-label="Kepingan kata">
            {order.map((key) => button(key, null))}
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-primary"
              disabled={chosen.length !== tokens.length}
              onClick={() => {
                setOver(true);
                onDone(
                  sameTokens(
                    chosen.map((k) => tokens[k]),
                    tokens,
                  ),
                );
              }}
            >
              <Check size={16} aria-hidden /> Periksa
            </button>
            <button type="button" className="btn btn-quiet" disabled={!chosen.length} onClick={() => change([])}>
              <RotateCcw size={16} aria-hidden /> Ulang
            </button>
          </div>
        </>
      )}
    </div>
  );
}
