"use client";

/**
 * Panggung Mao: SATU model Live2D dan SATU kanvas WebGL untuk seluruh situs.
 *
 * Setiap tempat yang ingin menampilkan Mao bergerak (pojok layar, pelajaran,
 * kartu hafalan, kuis, jalur, dsb.) mendaftarkan "slot". Kanvas dipindahkan
 * ke slot yang paling akhir dipasang; slot lain menampilkan potret statis.
 * Saat slot itu dilepas, kanvas kembali ke slot sebelumnya. Dengan begitu
 * Mao selalu bergerak di tempat yang sedang dilihat tanpa menambah konteks
 * WebGL (tekstur model 2048 px memakan ~16 MB memori grafis per konteks).
 *
 * Mao adalah karakter sampel resmi Live2D ("Mao Niziiro", (C) Live2D Inc.),
 * dipakai sesuai Live2D Free Material License.
 *
 * Agar ringan: tekstur dimuat sebagai WebP (Mao.web.model3.json, ~0,6 MB,
 * bukan PNG 3 MB), model baru dimuat saat peramban senggang, gambar
 * digambar ulang paling banyak 30 kali per detik (24 di HP, 10 saat Mao
 * tidur), dan berhenti total saat tab tersembunyi, halaman digulir, atau
 * tidak ada tempat Mao yang terlihat.
 */

import { faceFor, type MaoFace } from "@/components/mao/MaoPortrait";
import { mouthLevel } from "./maoVoice";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** Sama dengan Mao.model3.json resmi, hanya teksturnya WebP (lihat Mao.2048/texture_00.webp). */
const MODEL_URL = `${BASE}/live2d/mao/Mao.web.model3.json`;
const CORE_URL = `${BASE}/live2d/live2dcubismcore.min.js`;
const EXP_URL = (n: number) => `${BASE}/live2d/mao/expressions/exp_0${n}.exp3.json`;

/** Berkas ekspresi Mao (exp_01..exp_08) untuk tiap wajah. */
const EXP_OF: Record<MaoFace, number> = { idle: 1, think: 1, happy: 2, sleep: 3, cheer: 4, sad: 5, shy: 6, surprised: 7, pout: 8 };

/**
 * Gerakan tubuh (grup TapBody: 0 mtn_02, 1 mtn_03, 2 mtn_04, 3 special_01,
 * 4 special_02, 5 special_03) untuk suasana hati yang perlu reaksi besar.
 */
const REACTION: Partial<Record<string, number>> = {
  wave: 0,
  happy: 0,
  surprised: 1,
  dizzy: 1,
  cheer: 2,
  proud: 2,
  love: 3,
};

/** Arah pandang tambahan (x, y dalam -1..1) agar ekspresi lebih terbaca. */
const GAZE: Partial<Record<string, [number, number]>> = {
  think: [-0.6, 0.6],
  read: [0, -0.5],
  sad: [0, -0.45],
  nervous: [0.4, -0.3],
  sleep: [0, -0.6],
  shy: [0.5, -0.2],
};

/** Bingkai: bagian atas model setinggi CROP_H (proporsi tinggi model), mulai CROP_Y dari atas. */
const CROP_Y = 0.025;
const CROP_H = 0.5;

export interface SlotStatus {
  /** Kanvas sedang berada di slot ini dan model siap. */
  live: boolean;
  /** Model siap, tetapi Mao sedang tampil di slot lain. */
  away: boolean;
}

interface Slot {
  id: number;
  el: HTMLElement;
  mood: string;
  paused: boolean;
  /** 0 = pojok layar, 1 = di dalam halaman (pelajaran, latihan, kuis, ...). */
  priority: number;
  /** Sedang terlihat di layar (IntersectionObserver). */
  visible: boolean;
  onStatus: (s: SlotStatus) => void;
}

export interface SlotHandle {
  update(mood: string, paused: boolean): void;
  detach(): void;
}

interface Engine {
  canvas: HTMLCanvasElement;
  fit(el: HTMLElement): void;
  react(mood: string): void;
  look(x: number, y: number, el: HTMLElement): void;
}

type ExpParam = { Id: string; Value: number; Blend: "Add" | "Multiply" | "Overwrite" };

const slots: Slot[] = [];
let seq = 0;
let engine: Engine | null = null;
let booting = false;
let disabled: boolean | null = null;
let ro: ResizeObserver | null = null;
let current: Slot | null = null;

/** Slot yang mendapat Mao bergerak: yang terlihat, prioritas tertinggi, lalu yang paling akhir dipasang. */
function pick(): Slot | null {
  let best: Slot | null = null;
  for (const s of slots) if (s.visible && (!best || s.priority >= best.priority)) best = s;
  return best;
}
const active = () => current;

// Satu pengamat untuk semua slot: Mao pindah ke slot yang sedang terlihat.
let io: IntersectionObserver | null = null;
function observer() {
  if (!io && typeof IntersectionObserver !== "undefined") {
    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const s = slots.find((x) => x.el === e.target);
        if (s) s.visible = e.isIntersecting;
      }
      relayout();
    });
  }
  return io;
}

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

function loadCore() {
  if ((window as unknown as { Live2DCubismCore?: unknown }).Live2DCubismCore) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = CORE_URL;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Live2D Cubism Core gagal dimuat"));
    document.head.appendChild(s);
  });
}

function loadExpressions() {
  return Promise.all(
    Array.from({ length: 8 }, (_, i) =>
      fetch(EXP_URL(i + 1))
        .then((r) => r.json() as Promise<{ Parameters: ExpParam[] }>)
        .then((j) => j.Parameters),
    ),
  );
}

/** Pindahkan kanvas ke slot aktif dan kabari semua slot. */
function relayout() {
  const a = pick();
  const moved = a !== current;
  current = a;
  if (engine && a && moved) {
    ro?.disconnect();
    if (engine.canvas.parentElement !== a.el) a.el.appendChild(engine.canvas);
    engine.fit(a.el);
    ro?.observe(a.el);
  }
  for (const s of slots) s.onStatus({ live: !!engine && s === a, away: !!engine && !!a && s !== a });
}

async function boot() {
  if (booting || engine) return;
  if (disabled === null) disabled = !canAnimate();
  if (disabled) return;
  booting = true;
  try {
    await loadCore();
    const [core, display, l2d, exps] = await Promise.all([
      import("@pixi/core"),
      import("@pixi/display"),
      import("pixi-live2d-display/cubism4"),
      loadExpressions(),
    ]);
    core.extensions.add(core.BatchRenderer);

    const canvas = document.createElement("canvas");
    canvas.className = "mao-live-canvas";
    canvas.setAttribute("aria-hidden", "true");
    let w = 120;
    let h = 150;
    const renderer = new core.Renderer({
      view: canvas,
      width: w,
      height: h,
      backgroundAlpha: 0,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(2, window.devicePixelRatio || 1),
    });
    const stage = new display.Container();
    const model = await l2d.Live2DModel.from(MODEL_URL, { autoUpdate: false, autoInteract: false });
    stage.addChild(model);
    const mw = model.internalModel.width;
    const mh = model.internalModel.height;
    const frame = () => {
      const s = h / (mh * CROP_H);
      model.scale.set(s);
      model.x = w / 2 - (mw * s) / 2;
      model.y = -mh * s * CROP_Y;
    };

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
      // Sinkron bibir: mulut terbuka mengikuti vokal yang sedang diucapkan Mao.
      const open = mouthLevel();
      if (open > 0.01) c.setParameterValueById("ParamA", Math.max(c.getParameterValueById("ParamA"), open));
    });

    // Pandangan: mengikuti kursor/jari, kecuali suasana hati yang punya arah pandang sendiri.
    let pointerAt = 0;
    const look = (e: PointerEvent) => {
      const a = active();
      if (!a || !engine) return;
      pointerAt = performance.now();
      engine.look(e.clientX, e.clientY, a.el);
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });

    ro = new ResizeObserver(() => {
      const a = active();
      if (a && engine) engine.fit(a.el);
    });

    engine = {
      canvas,
      fit(el) {
        const nw = Math.max(1, Math.round(el.clientWidth));
        const nh = Math.max(1, Math.round(el.clientHeight));
        if (nw !== w || nh !== h) {
          w = nw;
          h = nh;
          renderer.resize(w, h);
        }
        frame();
      },
      react(mood) {
        const i = REACTION[mood];
        if (i !== undefined) void model.motion("TapBody", i, l2d.MotionPriority.NORMAL);
      },
      look(x, y, el) {
        const r = el.getBoundingClientRect();
        model.focus(x - r.left, y - r.top);
      },
    };

    // 30 fps sudah halus untuk karakter Live2D (24 fps di HP, seperti anime) dan
    // separuh beban 60 fps. Saat Mao tidur, cukup 10 fps untuk napas dan kedipan.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const awakeDt = coarse ? 1000 / 24 : 1000 / 30;
    const sleepDt = 1000 / 10;
    let last = performance.now();
    const tick = (now: number) => {
      requestAnimationFrame(tick);
      const a = active();
      const halted = !a || a.paused || document.hidden || document.documentElement.hasAttribute("data-scrolling");
      if (halted) {
        last = now;
        return;
      }
      const dt = now - last;
      const minDt = a.mood === "sleep" ? sleepDt : awakeDt;
      if (dt < minDt - 1) return;
      last = now;
      const target = EXP_OF[faceFor(a.mood)] - 1;
      const k = 1 - Math.exp(-dt / 140);
      for (let i = 0; i < 8; i++) weights[i] += ((i === target ? 1 : 0) - weights[i]) * k;
      // Arah pandang khusus berlaku bila kursor tidak bergerak beberapa saat.
      const gaze = GAZE[a.mood];
      if (gaze && now - pointerAt > 1500) model.internalModel.focusController.focus(gaze[0], gaze[1]);
      model.update(Math.min(dt, 100));
      renderer.render(stage);
    };
    requestAnimationFrame(tick);
    current = null;
    relayout();
  } catch {
    disabled = true;
  } finally {
    booting = false;
  }
}

function scheduleBoot() {
  if (engine || booting || disabled) return;
  type IdleWin = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  const win = window as IdleWin;
  if (win.requestIdleCallback) win.requestIdleCallback(() => void boot(), { timeout: 4000 });
  else window.setTimeout(() => void boot(), 1200);
}

/** Daftarkan tempat untuk Mao. Slot terakhir yang dipasang mendapat Mao yang bergerak. */
export function attachSlot(
  el: HTMLElement,
  mood: string,
  paused: boolean,
  onStatus: (s: SlotStatus) => void,
  priority = 1,
): SlotHandle {
  const slot: Slot = { id: ++seq, el, mood, paused, priority, visible: false, onStatus };
  slots.push(slot);
  observer()?.observe(el);
  relayout();
  scheduleBoot();
  return {
    update(m, p) {
      const changed = m !== slot.mood;
      slot.mood = m;
      slot.paused = p;
      if (changed && engine && active() === slot && !p) engine.react(m);
    },
    detach() {
      const i = slots.indexOf(slot);
      if (i >= 0) slots.splice(i, 1);
      io?.unobserve(el);
      if (engine && engine.canvas.parentElement === el) engine.canvas.remove();
      if (current === slot) current = null;
      relayout();
    },
  };
}
