"use client";

import { useEffect, useRef, useState } from "react";
import { faceFor, MaoPortrait, type MaoFace } from "./MaoPortrait";

/**
 * Mao yang bergerak: model Live2D resmi ("Mao Niziiro", (C) Live2D Inc., Free
 * Material License) dirender dengan PixiJS 6 + pixi-live2d-display.
 *
 * Supaya situs tetap ringan:
 * - model (~4 MB) baru dimuat setelah halaman tenang (requestIdleCallback);
 * - hanya ada satu kanvas WebGL, yaitu di pojok layar;
 * - render dijeda saat Mao disembunyikan, tab tidak aktif, atau halaman sedang
 *   digulir, dan dibatasi 30 fps di layar sentuh;
 * - pengunjung dengan "kurangi gerakan", mode hemat data, atau memori kecil
 *   mendapat potret statis saja.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const MODEL_URL = `${BASE}/live2d/mao/Mao.model3.json`;
const CORE_URL = `${BASE}/live2d/live2dcubismcore.min.js`;
const EXP_URL = (n: number) => `${BASE}/live2d/mao/expressions/exp_0${n}.exp3.json`;

/** Berkas ekspresi Mao (exp_01..exp_08) untuk tiap wajah. */
const EXP_OF: Record<MaoFace, number> = { idle: 1, think: 1, happy: 2, sleep: 3, cheer: 4, sad: 5, shy: 6, surprised: 7, pout: 8 };

/** Gerakan tubuh (grup TapBody: mtn_02, mtn_03, mtn_04, special_01..03) untuk reaksi besar. */
const REACTION: Partial<Record<string, number>> = { wave: 0, surprised: 1, dizzy: 1, cheer: 2, proud: 2, love: 3 };

/** Bingkai tampilan: bagian atas model setinggi CROP_H (proporsi tinggi model), mulai CROP_Y dari atas. */
const CROP_Y = 0.025;
const CROP_H = 0.5;

type ExpParam = { Id: string; Value: number; Blend: "Add" | "Multiply" | "Overwrite" };

let corePromise: Promise<void> | null = null;
function loadCore() {
  if ((window as unknown as { Live2DCubismCore?: unknown }).Live2DCubismCore) return Promise.resolve();
  corePromise ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = CORE_URL;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      corePromise = null;
      reject(new Error("Live2D Cubism Core gagal dimuat"));
    };
    document.head.appendChild(s);
  });
  return corePromise;
}

let expPromise: Promise<ExpParam[][]> | null = null;
function loadExpressions() {
  expPromise ??= Promise.all(
    Array.from({ length: 8 }, (_, i) =>
      fetch(EXP_URL(i + 1))
        .then((r) => r.json() as Promise<{ Parameters: ExpParam[] }>)
        .then((j) => j.Parameters),
    ),
  );
  return expPromise;
}

let batchAdded = false;

/** Apakah perangkat ini sebaiknya mendapat Mao yang bergerak. */
function canAnimate() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 2) return false;
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl") || c.getContext("experimental-webgl"))) return false;
  } catch {
    return false;
  }
  return true;
}

export function MaoLive2D({ mood, paused = false }: { mood: string; paused?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const moodRef = useRef(mood);
  moodRef.current = mood;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const reactRef = useRef<((m: string) => void) | null>(null);

  useEffect(() => {
    if (!canAnimate()) return;
    let disposed = false;
    let raf = 0;
    const cleanups: (() => void)[] = [];

    const start = async () => {
      await loadCore();
      const [core, display, l2d, exps] = await Promise.all([
        import("@pixi/core"),
        import("@pixi/display"),
        import("pixi-live2d-display/cubism4"),
        loadExpressions(),
      ]);
      if (disposed || !box.current || !canvas.current) return;
      if (!batchAdded) {
        core.extensions.add(core.BatchRenderer);
        batchAdded = true;
      }

      const el = box.current;
      let w = el.clientWidth || 100;
      let h = el.clientHeight || 120;
      const renderer = new core.Renderer({
        view: canvas.current,
        width: w,
        height: h,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: Math.min(2, window.devicePixelRatio || 1),
      });
      const stage = new display.Container();
      const model = await l2d.Live2DModel.from(MODEL_URL, { autoUpdate: false, autoInteract: false });
      if (disposed) {
        model.destroy();
        renderer.destroy();
        return;
      }
      stage.addChild(model);
      const mw = model.internalModel.width;
      const mh = model.internalModel.height;
      const frame = () => {
        const s = h / (mh * CROP_H);
        model.scale.set(s);
        model.x = w / 2 - (mw * s) / 2;
        model.y = -mh * s * CROP_Y;
      };
      frame();

      // Ukuran kotak berubah (mis. layar diputar): ubah ukuran kanvas, bukan memuat ulang model.
      const ro = new ResizeObserver(() => {
        const nw = el.clientWidth;
        const nh = el.clientHeight;
        if (!nw || !nh || (nw === w && nh === h)) return;
        w = nw;
        h = nh;
        renderer.resize(w, h);
        frame();
      });
      ro.observe(el);
      cleanups.push(() => ro.disconnect());

      // Ekspresi dicampur dengan bobot yang bergerak halus, bukan berganti mendadak.
      const weights = new Float32Array(8);
      weights[0] = 1;
      model.internalModel.on("beforeModelUpdate", () => {
        const c = model.internalModel.coreModel as unknown as {
          getParameterValueById(id: string): number;
          setParameterValueById(id: string, v: number): void;
        };
        for (let i = 0; i < 8; i++) {
          const wgt = weights[i];
          if (wgt < 0.002) continue;
          for (const p of exps[i]) {
            const cur = c.getParameterValueById(p.Id);
            const v = p.Blend === "Add" ? cur + p.Value * wgt : p.Blend === "Multiply" ? cur * (1 + (p.Value - 1) * wgt) : cur + (p.Value - cur) * wgt;
            c.setParameterValueById(p.Id, v);
          }
        }
      });

      // Kepala dan mata mengikuti kursor atau sentuhan di mana pun di halaman.
      const look = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        model.focus(e.clientX - r.left, e.clientY - r.top);
      };
      window.addEventListener("pointermove", look, { passive: true });
      window.addEventListener("pointerdown", look, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("pointermove", look);
        window.removeEventListener("pointerdown", look);
      });

      reactRef.current = (m: string) => {
        const i = REACTION[m];
        if (i !== undefined) void model.motion("TapBody", i, l2d.MotionPriority.NORMAL);
      };

      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const minDt = coarse ? 1000 / 30 : 1000 / 60;
      let last = performance.now();
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const halted = pausedRef.current || document.hidden || document.documentElement.hasAttribute("data-scrolling");
        if (halted) {
          last = now;
          return;
        }
        const dt = now - last;
        if (dt < minDt - 1) return;
        last = now;
        const target = EXP_OF[faceFor(moodRef.current)] - 1;
        const k = 1 - Math.exp(-dt / 140);
        for (let i = 0; i < 8; i++) weights[i] += ((i === target ? 1 : 0) - weights[i]) * k;
        model.update(Math.min(dt, 100));
        renderer.render(stage);
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => {
        model.destroy({ children: true });
        renderer.destroy();
      });
      setReady(true);
    };

    type IdleWin = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const win = window as IdleWin;
    const run = () => {
      start().catch(() => {
        /* gagal memuat: potret statis tetap tampil */
      });
    };
    const idleId = win.requestIdleCallback ? win.requestIdleCallback(run, { timeout: 5000 }) : window.setTimeout(run, 1500);

    return () => {
      disposed = true;
      if (win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      cancelAnimationFrame(raf);
      reactRef.current = null;
      cleanups.reverse().forEach((f) => f());
    };
  }, []);

  // Reaksi tubuh hanya saat suasana hati berganti ke yang perlu gerakan besar.
  useEffect(() => {
    reactRef.current?.(mood);
  }, [mood]);

  return (
    <div ref={box} className="mao-live" data-ready={ready || undefined}>
      {/* Potret tetap ada: tampil sebelum model siap, di perangkat tanpa animasi, dan sebagai gagang saat Mao bersembunyi. */}
      <MaoPortrait mood={mood} size={96} className="mao-live-still" />
      <canvas ref={canvas} className="mao-live-canvas" aria-hidden />
    </div>
  );
}
