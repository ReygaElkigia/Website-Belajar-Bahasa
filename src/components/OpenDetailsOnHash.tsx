"use client";

import { useEffect } from "react";

/** Membuka <details> yang dituju tautan #id (atau yang memuatnya), lalu menggulir ke sana. */
export function OpenDetailsOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      const d = el?.closest("details") ?? (el instanceof HTMLDetailsElement ? el : null);
      if (d && !d.open) {
        d.open = true;
        requestAnimationFrame(() => el?.scrollIntoView({ block: "start" }));
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
