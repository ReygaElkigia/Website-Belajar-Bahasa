"use client";

import { useEffect, useRef, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

type Conn = { saveData?: boolean; effectiveType?: string };

/** Video hanya dimuat bila koneksi cukup cepat dan pengguna tidak meminta hemat data atau gerak minimal. */
function videoAllowed() {
  const c = (navigator as Navigator & { connection?: Conn }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType && /(^|-)(2g|3g)$/.test(c.effectiveType)) return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Video latar tanpa suara yang berulang. Halaman tampil dulu dengan gambar
 * poster; videonya baru diunduh setelah halaman selesai dimuat dan browser
 * senggang, sehingga tidak berebut jaringan dengan isi halaman. Dijeda saat
 * di luar layar.
 */
export function BgVideo({ src, poster, focus, className }: { src: string; poster: string; focus?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (!videoAllowed()) return;
    let idle = 0;
    let timer = 0;
    const start = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) idle = ric(() => setLoad(true), { timeout: 2500 });
      else timer = window.setTimeout(() => setLoad(true), 1200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idle && cic) cic(idle);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!load || !v) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) void v.play().catch(() => undefined);
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [load]);

  return (
    <video
      ref={ref}
      className={`${className ?? ""} scene-video`}
      src={load ? `${BASE}${src}` : undefined}
      poster={`${BASE}${poster}`}
      style={focus ? { objectPosition: focus } : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
    />
  );
}

/** Gambar diam untuk latar yang sering berganti (pemilih dunia, transisi), tanpa mengunduh video. */
export function BgStill({ poster, focus, className }: { poster: string; focus?: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`${className ?? ""} scene-video`}
      src={`${BASE}${poster}`}
      style={focus ? { objectPosition: focus } : undefined}
      alt=""
      aria-hidden
      decoding="async"
    />
  );
}
