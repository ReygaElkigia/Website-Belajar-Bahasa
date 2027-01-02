"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Sapuan antarhalaman: tiga bilah miring melintas cepat saat alamat berganti.
 * Hanya hiasan: tidak menahan klik, tidak tampil saat situs pertama dibuka,
 * dan mati bila pengguna memilih gerak minimal.
 */
export function Sapuan() {
  const path = usePathname();
  const last = useRef(path);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun((n) => n + 1);
  }, [path]);

  if (!run) return null;
  return (
    <div key={run} className="sapuan" aria-hidden onAnimationEnd={(e) => e.target === e.currentTarget.lastElementChild && setRun(0)}>
      <i />
      <i />
      <i />
    </div>
  );
}
