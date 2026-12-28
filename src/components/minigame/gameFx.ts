"use client";

import { calm } from "@/components/lesson/lessonFx";

/** Tulisan pendek yang melayang naik dari sebuah elemen, mis. "+12". */
export function floatText(el: Element | null | undefined, text: string, tone: "ok" | "bad" = "ok") {
  const stage = document.querySelector(".mg-stage");
  if (!el || !stage) return;
  const r = el.getBoundingClientRect();
  const s = document.createElement("span");
  s.className = "mg-float";
  s.dataset.tone = tone;
  s.setAttribute("aria-hidden", "true");
  s.textContent = text;
  s.style.left = `${r.left + r.width / 2}px`;
  s.style.top = `${Math.max(70, r.top)}px`;
  stage.appendChild(s);
  if (!calm())
    s.animate(
      [
        { transform: "translate(-50%, 0) scale(0.6)", opacity: 0 },
        { transform: "translate(-50%, -18px) scale(1.15)", opacity: 1, offset: 0.25 },
        { transform: "translate(-50%, -58px) scale(1)", opacity: 0 },
      ],
      { duration: 900, easing: "ease-out", fill: "forwards" },
    );
  // Pewaktu, bukan peristiwa animasi: di tab latar animasi bisa tertahan.
  window.setTimeout(() => s.remove(), 900);
}

/** Seruan besar di tengah panggung saat combo kelipatan lima. */
export function cheer(text: string) {
  const stage = document.querySelector(".mg-stage");
  if (!stage) return;
  stage.querySelector(".mg-cheer")?.remove();
  const s = document.createElement("span");
  s.className = "mg-cheer";
  s.setAttribute("aria-hidden", "true");
  s.textContent = text;
  stage.appendChild(s);
  window.setTimeout(() => s.remove(), 1000);
}
