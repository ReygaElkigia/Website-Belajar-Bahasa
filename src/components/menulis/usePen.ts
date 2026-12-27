"use client";

import { useRef } from "react";
import { GAP } from "@/data/writingHelp/gap";

/** Menyisipkan frasa atau huruf ke kotak tulis di letak kursor, tanpa merusak urungkan (Ctrl+Z). */
export function usePen(tight: boolean) {
  const box = useRef<HTMLTextAreaElement>(null);
  // Kotak yang belum pernah disentuh melaporkan kursor di awal; sisipkan di akhir tulisan.
  const used = useRef(false);

  const type = (el: HTMLTextAreaElement, text: string) => {
    if (document.execCommand("insertText", false, text)) return;
    el.setRangeText(text, el.selectionStart, el.selectionEnd, "end");
    el.dispatchEvent(new Event("input", { bubbles: true }));
  };

  const put = (piece: string, phrase = false) => {
    const el = box.current;
    if (!el) return;
    const fresh = !used.current;
    used.current = true;
    el.focus();
    if (fresh) el.setSelectionRange(el.value.length, el.value.length);
    const before = el.value.slice(0, el.selectionStart);
    const gap = phrase && !tight && before && !/\s$/.test(before) ? " " : "";
    const from = el.selectionStart + gap.length;
    type(el, gap + piece);
    // Titik-titik pertama langsung terpilih: tinggal ketik isinya.
    const at = piece.indexOf(GAP);
    if (at >= 0) el.setSelectionRange(from + at, from + at + GAP.length);
  };

  const nextGap = () => {
    const el = box.current;
    if (!el) return;
    let at = el.value.indexOf(GAP, el.selectionEnd);
    if (at < 0) at = el.value.indexOf(GAP);
    if (at < 0) return;
    el.focus();
    el.setSelectionRange(at, at + GAP.length);
  };

  return { box, put, nextGap, onFocus: () => (used.current = true), reset: () => (used.current = false) };
}

/** Tombol sisip tidak merebut fokus dari kotak tulis, supaya papan ketik HP tidak naik turun. */
export const keepFocus = (e: React.MouseEvent) => e.preventDefault();
