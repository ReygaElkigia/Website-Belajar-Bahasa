"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Penanda yang meluncur ke butir menu yang aktif. Pasang ref pada wadah menu;
 * letak butir aktif ditulis sebagai --gx, --gy, --gw, --gh dan data-glide
 * ("on" saat ada yang aktif) supaya CSS yang menggerakkan penandanya.
 */
export function useGlide<T extends HTMLElement>(key: string) {
  const ref = useRef<T>(null);
  useIsoLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const el = box.querySelector<HTMLElement>('[aria-current="page"], [data-on]');
      if (!el || !el.offsetWidth) {
        if (box.dataset.glide) box.dataset.glide = "off";
        return;
      }
      const a = box.getBoundingClientRect();
      const b = el.getBoundingClientRect();
      box.style.setProperty("--gx", `${b.left - a.left - box.clientLeft}px`);
      box.style.setProperty("--gy", `${b.top - a.top - box.clientTop}px`);
      box.style.setProperty("--gw", `${b.width}px`);
      box.style.setProperty("--gh", `${b.height}px`);
      if (!box.dataset.glide || box.dataset.glide === "off") {
        // Pertama kali tampil langsung di tempatnya, tanpa meluncur dari pojok.
        box.dataset.glide = "set";
        void box.offsetWidth;
      }
      box.dataset.glide = "on";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    return () => ro.disconnect();
  }, [key]);
  return ref;
}
