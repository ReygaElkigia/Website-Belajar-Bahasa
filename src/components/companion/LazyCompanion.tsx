"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Companion = dynamic(() => import("./Companion").then((m) => m.Companion), { ssr: false });

/**
 * Tuu dimuat setelah halaman selesai dan browser senggang, supaya isi
 * halaman tampil lebih dulu. Semua pemicu reaksi Tuu berasal dari tindakan
 * pengunjung, jadi tidak ada pesan yang terlewat selama Tuu belum siap.
 */
export function LazyCompanion() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const go = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      else timer = window.setTimeout(() => setReady(true), 800);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);
  return ready ? <Companion /> : null;
}
