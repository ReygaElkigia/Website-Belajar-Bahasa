"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Penggerak kedalaman 3D pemandangan. Mengisi variabel CSS di pembungkus:
 * - --mx, --my (-1..1): kursor di perangkat ber-mouse, atau kemiringan ponsel
 *   bila peramban mengirim deviceorientation tanpa izin (Android);
 * - --sy (0..1): seberapa jauh pemandangan sudah tergulir keluar layar.
 *
 * Lapisan pemandangan (.s3d) memakai variabel ini lewat transform sehingga
 * digeser GPU tanpa menggambar ulang SVG. Nilai dihaluskan (lerp) per frame
 * dan berhenti menghitung saat diam atau di luar layar. Mati sepenuhnya bila
 * pengguna meminta gerak minimal.
 */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const target = { mx: 0, my: 0, sy: 0 };
    const cur = { mx: 0, my: 0, sy: 0 };
    let frame = 0;
    let visible = true;

    const step = () => {
      frame = 0;
      let moving = false;
      for (const k of ["mx", "my", "sy"] as const) {
        const d = target[k] - cur[k];
        if (Math.abs(d) > 0.0015) {
          cur[k] += d * 0.12;
          moving = true;
        } else cur[k] = target[k];
      }
      el.style.setProperty("--mx", cur.mx.toFixed(4));
      el.style.setProperty("--my", cur.my.toFixed(4));
      el.style.setProperty("--sy", cur.sy.toFixed(4));
      if (moving && visible) frame = requestAnimationFrame(step);
    };
    const queue = () => {
      if (visible && !frame) frame = requestAnimationFrame(step);
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([en]) => {
            visible = en.isIntersecting;
            if (visible) queue();
          })
        : null;
    io?.observe(el);

    const onMove = (e: PointerEvent) => {
      target.mx = (e.clientX / window.innerWidth) * 2 - 1;
      target.my = (e.clientY / window.innerHeight) * 2 - 1;
      queue();
    };

    // Kemiringan ponsel: gamma (kiri-kanan) dan beta (depan-belakang) relatif ke posisi awal.
    let baseBeta: number | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      if (baseBeta === null) baseBeta = e.beta;
      target.mx = Math.max(-1, Math.min(1, e.gamma / 30));
      target.my = Math.max(-1, Math.min(1, (e.beta - baseBeta) / 30));
      queue();
    };

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      target.sy = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
      queue();
    };

    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    else window.addEventListener("deviceorientation", onTilt, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ position: "absolute", inset: 0 }}>
      {children}
    </div>
  );
}
