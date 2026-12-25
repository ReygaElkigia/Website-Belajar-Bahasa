"use client";

import { useCallback, useLayoutEffect, useRef, type RefObject } from "react";
import { sfxOn } from "@/lib/sfx";

/* Gerak kecil di layar pelajaran. Semuanya diam bila pengguna memilih gerak minimal. */

export const calm = () => typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const EASE = "cubic-bezier(0.22, 0.8, 0.2, 1)";

/** Percikan bintang dari tengah sebuah elemen (digambar oleh FxLayer). */
export function burst(el: Element | null | undefined, color = "#2fb36b", n = 14) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent("tutur:burst", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, color, n } }));
}

/** Getar pendek di ponsel yang mendukungnya; ikut mati bila efek suara dimatikan. */
export function buzz(ok: boolean) {
  // Sebelum ada ketukan di halaman, peramban menolak getar dan mencatat galat.
  if (calm() || !sfxOn() || !navigator.userActivation?.hasBeenActive) return;
  try {
    navigator.vibrate?.(ok ? 14 : [30, 50, 30]);
  } catch {
    /* tidak didukung */
  }
}

/** Bintang yang terbang dari jawaban ke ujung bilah progres, lalu bilahnya menyala sebentar. */
export function flyToBar(from: Element | null | undefined, bar: HTMLElement | null) {
  const fill = bar?.querySelector("i");
  if (!from || !bar || !fill || calm()) return;
  const a = from.getBoundingClientRect();
  const b = fill.getBoundingClientRect();
  const x0 = a.left + a.width / 2;
  const y0 = a.top + a.height / 2;
  const dx = b.right - 6 - x0;
  const dy = b.top + b.height / 2 - y0;
  const star = document.createElement("span");
  star.className = "lesson-fly";
  star.setAttribute("aria-hidden", "true");
  star.style.left = `${x0}px`;
  star.style.top = `${y0}px`;
  document.body.appendChild(star);
  star.animate(
    [
      { transform: "translate(0, 0) scale(0.4)", opacity: 0 },
      { transform: `translate(${dx * 0.12}px, ${dy * 0.12 - 26}px) scale(1.5)`, opacity: 1, offset: 0.3 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.7) rotate(300deg)`, opacity: 1 },
    ],
    { duration: 620, easing: "cubic-bezier(0.45, 0, 0.3, 1)", fill: "forwards" },
  );
  // Pewaktu, bukan peristiwa animasi: di tab latar animasi bisa tertahan.
  window.setTimeout(() => {
    star.remove();
    bar.dataset.hit = "";
    window.setTimeout(() => delete bar.dataset.hit, 420);
  }, 620);
}

/** Soal lama bergeser keluar; `then` dijalankan sesudahnya. */
export function slideOut(stage: HTMLElement | null, then: () => void) {
  if (!stage || calm()) {
    then();
    return;
  }
  stage.animate([{ transform: "none", opacity: 1 }, { transform: "translateX(-48px)", opacity: 0 }], {
    duration: 150,
    easing: "ease-in",
    fill: "forwards",
  });
  window.setTimeout(then, 150);
}

/** Gerakkan elemen dari letak lamanya ke letaknya sekarang. */
export function flyFrom(el: HTMLElement, old: DOMRect, ms = 280) {
  if (calm()) return;
  const now = el.getBoundingClientRect();
  const dx = old.left + old.width / 2 - (now.left + now.width / 2);
  const dy = old.top + old.height / 2 - (now.top + now.height / 2);
  if (Math.hypot(dx, dy) < 2) return;
  el.animate(
    [
      { transform: `translate(${dx}px, ${dy}px)`, zIndex: 3 },
      { transform: "none", zIndex: 3 },
    ],
    { duration: ms, easing: EASE },
  );
}

/**
 * Ubin kata yang meluncur antara bank kata dan baris jawaban.
 * Panggil `snap()` tepat sebelum pilihan berubah; tiap ubin bertanda data-tile.
 */
export function useTileFlight(box: RefObject<HTMLElement | null>, chosen: string[]) {
  const old = useRef(new Map<string, DOMRect>());
  const each = useCallback(
    (fn: (key: string, el: HTMLElement) => void) =>
      box.current?.querySelectorAll<HTMLElement>("[data-tile]:not([data-used])").forEach((el) => fn(el.dataset.tile!, el)),
    [box],
  );
  const snap = useCallback(() => {
    old.current.clear();
    each((k, el) => old.current.set(k, el.getBoundingClientRect()));
  }, [each]);
  useLayoutEffect(() => {
    if (!old.current.size) return;
    each((k, el) => {
      const r = old.current.get(k);
      if (r) flyFrom(el, r);
    });
    old.current.clear();
  }, [chosen, each]);
  return snap;
}
