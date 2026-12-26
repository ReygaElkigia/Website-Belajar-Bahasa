"use client";

import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";

/** Jarak geser (px) yang dihitung sebagai jawaban. */
const THROW = 84;

/**
 * Kartu yang bisa dilempar: ke kanan = hafal, ke kiri = belum. Pasang `fly` di
 * kartunya (.cg-fly) dan `handlers` di tombol pembungkusnya. `active` = kartu
 * sudah dibalik sehingga boleh dinilai.
 */
export function useSwipe(active: boolean, onThrow: (ok: boolean) => void) {
  const fly = useRef<HTMLSpanElement>(null);
  const drag = useRef({ on: false, moved: false, x: 0, dx: 0 });
  const leaving = useRef(0);
  useEffect(() => () => window.clearTimeout(leaving.current), []);

  const busy = useCallback(() => !!leaving.current, []);

  // Kartu terlempar dulu, baru dinilai.
  const toss = useCallback(
    (ok: boolean) => {
      const el = fly.current;
      if (!active || leaving.current) return;
      buzz(ok);
      if (!el || calm()) {
        onThrow(ok);
        return;
      }
      if (ok) burst(el, "#2fb36b", 10);
      const dx = drag.current.dx;
      const way = ok ? 1 : -1;
      el.dataset.side = ok ? "yes" : "no";
      el.animate(
        [
          { transform: `translateX(${dx}px) rotate(${dx / 22}deg)`, opacity: 1 },
          { transform: `translateX(${way * 115}%) rotate(${way * 14}deg)`, opacity: 0 },
        ],
        { duration: 210, easing: "ease-in", fill: "forwards" },
      );
      leaving.current = window.setTimeout(() => {
        leaving.current = 0;
        drag.current.dx = 0;
        onThrow(ok);
      }, 210);
    },
    [active, onThrow],
  );

  const onUp = (cancelled: boolean) => {
    const d = drag.current;
    const el = fly.current;
    if (!d.on || !el) return;
    d.on = false;
    if (!d.moved) return;
    if (!cancelled && Math.abs(d.dx) >= THROW) {
      toss(d.dx > 0);
      return;
    }
    const from = el.style.transform;
    d.dx = 0;
    el.style.transform = "";
    el.style.removeProperty("--pull");
    delete el.dataset.side;
    if (!calm()) el.animate([{ transform: from }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(0.3, 1.5, 0.5, 1)" });
  };

  const handlers = {
    onPointerDown: (e: ReactPointerEvent) => {
      drag.current = { on: active && e.isPrimary && e.button === 0 && !leaving.current, moved: false, x: e.clientX, dx: 0 };
    },
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
      const d = drag.current;
      const el = fly.current;
      if (!d.on || !el) return;
      d.dx = e.clientX - d.x;
      if (!d.moved) {
        if (Math.abs(d.dx) < 8) return;
        d.moved = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      el.style.transform = `translateX(${d.dx}px) rotate(${d.dx / 22}deg)`;
      el.dataset.side = d.dx > 0 ? "yes" : "no";
      el.style.setProperty("--pull", String(Math.min(1, Math.abs(d.dx) / THROW)));
    },
    onPointerUp: () => onUp(false),
    onPointerCancel: () => onUp(true),
  };

  /** Selesai menggeser bukan ketukan: true bila klik ini sisa geseran. */
  const dragged = () => {
    const was = drag.current.moved;
    drag.current.moved = false;
    return was;
  };

  return { fly, handlers, toss, busy, dragged };
}
