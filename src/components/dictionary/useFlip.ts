"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { calm } from "@/components/lesson/lessonFx";

/** Butir daftar atau kisi (data-key) yang berpindah urutan meluncur ke tempat barunya; yang baru muncul pelan. */
export function useFlip(box: RefObject<HTMLElement | null>, order: unknown) {
  const old = useRef(new Map<string, [number, number]>());
  useLayoutEffect(() => {
    const now = new Map<string, [number, number]>();
    const quiet = calm();
    box.current?.querySelectorAll<HTMLElement>(":scope > [data-key]").forEach((el) => {
      const key = el.dataset.key!;
      now.set(key, [el.offsetLeft, el.offsetTop]);
      if (quiet) return;
      const was = old.current.get(key);
      const dx = was ? was[0] - el.offsetLeft : 0;
      const dy = was ? was[1] - el.offsetTop : 0;
      if (!was) el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out" });
      // Lompatan sangat jauh hanya membuat pusing; cukup langsung di tempatnya.
      else if ((dx || dy) && Math.abs(dy) < 900) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    });
    old.current = now;
  }, [box, order]);
}
