"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Star, Volume2 } from "lucide-react";
import type { Gloss } from "@/lib/storyWords";
import { toggleSaved, useProgress } from "@/lib/progress";
import { calm } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";

export interface Picked {
  el: HTMLElement;
  id: string;
  /** Kata seperti tertulis di kalimat. */
  surface: string;
}

/** Gelembung arti di bawah kata yang diketuk. */
export function WordPop({ picked, gloss, box, langSlug, tts, dir, onClose }: { picked: Picked; gloss: Gloss; box: RefObject<HTMLElement | null>; langSlug: string; tts: string; dir: "ltr" | "rtl"; onClose: () => void }) {
  const p = useProgress();
  const pop = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number; tip: number } | null>(null);
  const saved = (p.saved[langSlug] ?? []).includes(picked.id);
  const main = gloss.word.split(" / ")[0];
  const bent = !gloss.word.toLowerCase().includes(picked.surface.toLowerCase());

  useLayoutEffect(() => {
    const place = () => {
      const b = box.current?.getBoundingClientRect();
      // Kata yang patah ke dua baris: gelembung menempel di potongan terakhirnya.
      const rects = picked.el.getClientRects();
      const r = rects[rects.length - 1];
      const w = pop.current?.offsetWidth ?? 0;
      if (!b || !r) return;
      const mid = r.left + r.width / 2 - b.left;
      const left = Math.max(8, Math.min(b.width - w - 12, mid - w / 2));
      setPos({ left, top: r.bottom - b.top + 8, tip: Math.max(16, Math.min(w - 16, mid - left)) });
    };
    place();
    window.addEventListener("resize", place);
    // Arti atau romanisasi yang dibuka menggeser barisnya.
    const watch = new ResizeObserver(place);
    if (box.current) watch.observe(box.current);
    return () => {
      window.removeEventListener("resize", place);
      watch.disconnect();
    };
  }, [picked, box]);

  // Gelembung di tepi bawah layar digeser sampai terlihat utuh.
  useEffect(() => {
    const t = window.setTimeout(() => pop.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 60);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      picked.el.focus();
      onClose();
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || pop.current?.contains(e.target) || e.target.closest(".rw")) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [picked, onClose]);

  return (
    <div ref={pop} className="word-pop" role="dialog" aria-label={`Arti ${picked.surface}`} style={pos ? ({ left: pos.left, top: pos.top, "--tip": `${pos.tip}px` } as React.CSSProperties) : { visibility: "hidden" }}>
      <div className="word-pop-text" aria-live="polite">
        <strong>{gloss.meaning}</strong>
        <span>
          <span lang={tts} dir={dir}>
            {gloss.word}
          </span>
          {gloss.roman && <span className="muted"> {gloss.roman}</span>}
        </span>
        {bent && (
          <span className="small muted">
            Bentuk di kalimat:{" "}
            <span lang={tts} dir={dir}>
              {picked.surface}
            </span>
          </span>
        )}
      </div>
      <button type="button" className="icon-btn" onClick={() => speak(main, tts)} aria-label={`Dengarkan ${main}`}>
        <Volume2 size={20} aria-hidden />
      </button>
      <button
        type="button"
        className="icon-btn word-pop-star"
        aria-pressed={saved}
        aria-label={saved ? "Hapus dari kata tersimpan" : "Simpan kata ini"}
        title={saved ? "Tersimpan" : "Simpan kata"}
        onClick={() => {
          if (!saved) sfx.star(0);
          toggleSaved(langSlug, picked.id);
        }}
      >
        <Star size={20} fill={saved ? "currentColor" : "none"} aria-hidden />
      </button>
    </div>
  );
}
