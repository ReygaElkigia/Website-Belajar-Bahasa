"use client";

/**
 * Panggung Ikana: SATU model Live2D dan SATU kanvas WebGL untuk seluruh situs.
 * (Nama berkas dan kelas "mao" berasal dari pemandu sebelumnya.)
 *
 * Setiap tempat yang ingin menampilkan Ikana bergerak (pojok layar, pelajaran,
 * kartu hafalan, kuis, jalur, dsb.) mendaftarkan "slot". Kanvas dipindahkan
 * ke slot yang paling akhir dipasang; slot lain menampilkan potret statis.
 * Saat slot itu dilepas, kanvas kembali ke slot sebelumnya. Dengan begitu
 * Ikana selalu bergerak di tempat yang sedang dilihat tanpa menambah konteks
 * WebGL (kelima teksturnya memakan ~30 MB memori grafis per konteks).
 *
 * Ikana memakai model Live2D "CuteMaidFishGirl" karya animouto studio
 * (dibeli, lisensinya membolehkan dipakai di situs ini).
 *
 * Agar ringan: tekstur diperkecil ke 1024 px WebP (~1,2 MB, bukan PNG 46 MB;
 * lihat scripts/live2d/build-ikana.mjs), model baru dimuat saat peramban
 * senggang, gambar digambar ulang paling banyak 30 kali per detik (24 di HP,
 * 10 saat Ikana tidur), dan berhenti total saat tab tersembunyi, halaman
 * digulir, atau tidak ada tempat Ikana yang terlihat.
 */

import { faceFor, type MaoFace } from "@/components/mao/MaoPortrait";
import { attachMotion, type MotionHost } from "./ikanaMotion";
import { mouthLevel } from "./maoVoice";
import { packedModelSettings } from "./mocPack";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const MODEL_URL = `${BASE}/live2d/ikana/Ikana.model3.json`;
const CORE_URL = `${BASE}/live2d/live2dcubismcore.min.js`;

type ExpParam = { Id: string; Value: number; Blend: "Add" | "Multiply" | "Overwrite" };
const add = (Id: string, Value: number): ExpParam => ({ Id, Value, Blend: "Add" });
const set = (Id: string, Value: number): ExpParam => ({ Id, Value, Blend: "Overwrite" });

/**
 * Wajah Ikana, disusun dari parameter modelnya. key4 dan key7 adalah tombol
 * ekspresi bawaan model (mata hati, tersipu); RCry/LCry air mata. Sikap
 * kepala, badan, dan tangan tiap ekspresi ada di lib/ikanaMotion.
 */
const FACES: Record<MaoFace, ExpParam[]> = {
  idle: [],
  think: [
    add("ParamBrowRAngle", -0.6),
    add("ParamBrowLAngle", 0.6),
    add("ParamBrowRY", 0.4),
    add("ParamMouthForm", -0.5),
    add("REyeSquint", 0.4),
    add("LEyeSquint", 0.4),
  ],
  happy: [add("EyeSmile", 1), set("ParamEyeLOpen", 0), set("ParamEyeROpen", 0), add("ParamMouthForm", 1), add("ParamMouthOpenY", 0.35)],
  cheer: [add("key4", 1), add("EyeSmile", 0.3), add("ParamMouthForm", 1), add("ParamMouthOpenY", 0.7)],
  sad: [
    add("BrowInnerUp", 1),
    add("ParamMouthForm", -1),
    add("RCryKey", 1),
    add("RCry", 1),
    add("LCry", 1),
    add("ParamEyeLOpen", -0.25),
    add("ParamEyeROpen", -0.25),
  ],
  shy: [add("key7", 1), add("EyeSmile", 0.5), add("ParamMouthForm", 0.5)],
  surprised: [add("ShockR", 1), add("ShockL", 1), add("ParamMouthOpenY", 0.8), add("BrowInnerUp", 0.6)],
  pout: [add("CheeckPuff", 1), add("Mouthpucker", 1), add("ParamBrowRAngle", -0.8), add("ParamBrowLAngle", -0.8)],
  sleep: [set("ParamEyeLOpen", 0), set("ParamEyeROpen", 0)],
  // Alis Ikana tertutup poni, jadi marah dibaca dari mata sinis (key6), pipi menggembung, dan bibir manyun.
  angry: [add("key6", 1), set("EyeSmile", 0), add("CheeckPuff", 1), add("Mouthpucker", 1), add("ParamMouthForm", -1)],
  // Marah sekali: ditambah wajah menggelap (key1) dan mulut terbuka seperti mengomel.
  furious: [add("key6", 1), add("key1", 0.75), set("EyeSmile", 0), add("CheeckPuff", 0.6), add("ParamMouthForm", -1), add("ParamMouthOpenY", 0.3)],
  // Dielus pelan: mata terpejam tersenyum, pipi merona, mulut tersenyum kecil.
  petted: [add("EyeSmile", 1), set("ParamEyeLOpen", 0), set("ParamEyeROpen", 0), add("key7", 1), add("ParamMouthForm", 1), add("ParamMouthOpenY", 0.12)],
};
const FACE_LIST = Object.keys(FACES) as MaoFace[];

/** Arah pandang tambahan (x, y dalam -1..1) agar ekspresi lebih terbaca. */
const GAZE: Partial<Record<string, [number, number]>> = {
  think: [-0.6, 0.6],
  read: [0, -0.5],
  sad: [0, -0.45],
  nervous: [0.4, -0.3],
  sleep: [0, -0.6],
  shy: [0.5, -0.2],
  angry: [-0.7, 0.1],
};

/** Bingkai setengah badan (kepala sampai pinggang): setinggi CROP_H (proporsi tinggi model) mulai CROP_Y dari atas. */
const CROP_Y = 0.04;
const CROP_H = 0.4;

export interface SlotStatus {
  /** Kanvas sedang berada di slot ini dan model siap. */
  live: boolean;
  /** Model siap, tetapi Ikana sedang tampil di slot lain. */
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
  look(x: number, y: number, el: HTMLElement): void;
}

const slots: Slot[] = [];
let seq = 0;
let engine: Engine | null = null;
let booting = false;
let disabled: boolean | null = null;
let ro: ResizeObserver | null = null;
let current: Slot | null = null;

/** Slot yang mendapat Ikana bergerak: yang terlihat, prioritas tertinggi, lalu yang paling akhir dipasang. */
function pick(): Slot | null {
  let best: Slot | null = null;
  for (const s of slots) if (s.visible && (!best || s.priority >= best.priority)) best = s;
  return best;
}
const active = () => current;

// Satu pengamat untuk semua slot: Ikana pindah ke slot yang sedang terlihat.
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

/** Apakah perangkat ini sebaiknya mendapat Ikana yang bergerak. */
function canAnimate() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return false;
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

/**
 * Dua potongan hidung Ikana memakai mode campuran Cubism 5 yang belum dikenal
 * pixi-live2d-display, sehingga tergambar sebagai kotak hitam di tengah wajah.
 * Hidungnya tetap terlihat dari potongan lain, jadi keduanya disembunyikan.
 */
const HIDDEN_DRAWABLES = ["ArtMesh246", "ArtMesh682"];

interface InternalLike {
  coreModel: { getDrawableIndex(id: string): number; getDrawableOpacity(i: number): number };
  renderer: { setClippingMaskBufferSize(size: number): void };
}

function tuneModel(im: InternalLike) {
  const cm = im.coreModel;
  const hidden = new Set(HIDDEN_DRAWABLES.map((id) => cm.getDrawableIndex(id)).filter((i) => i >= 0));
  const opacity = cm.getDrawableOpacity.bind(cm);
  cm.getDrawableOpacity = (i) => (hidden.has(i) ? 0 : opacity(i));
  // Ikana memakai 49 kelompok topeng (mata, rambut, renda); dengan tekstur topeng
  // bawaan 256 px tiap topeng hanya 64 px sehingga tepinya kabur.
  im.renderer.setClippingMaskBufferSize(1024);
}

async function boot() {
  if (booting || engine) return;
  if (disabled === null) disabled = !canAnimate();
  if (disabled) return;
  booting = true;
  try {
    await loadCore();
    const [core, display, l2d] = await Promise.all([
      import("@pixi/core"),
      import("@pixi/display"),
      import("pixi-live2d-display/cubism4"),
    ]);
    const exps = FACE_LIST.map((f) => FACES[f]);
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
    // Model dikemas 32% lebih kecil (lib/mocPack); bila gagal, pakai berkas biasa.
    const packed = await packedModelSettings(MODEL_URL);
    let model: Awaited<ReturnType<typeof l2d.Live2DModel.from>>;
    try {
      let source: string | InstanceType<typeof l2d.Cubism4ModelSettings> = MODEL_URL;
      if (packed) {
        // url.resolve milik pixi merusak alamat blob: ("blob:http//..."), jadi alamat Moc dilewatkan apa adanya.
        const settings = new l2d.Cubism4ModelSettings(packed.settings as unknown as ConstructorParameters<typeof l2d.Cubism4ModelSettings>[0]);
        const resolve = settings.resolveURL.bind(settings);
        settings.resolveURL = (p: string) => (p === packed.mocUrl ? p : resolve(p));
        source = settings;
      }
      model = await l2d.Live2DModel.from(source, { autoUpdate: false, autoInteract: false });
    } catch (err) {
      if (!packed) throw err;
      model = await l2d.Live2DModel.from(MODEL_URL, { autoUpdate: false, autoInteract: false });
    } finally {
      packed?.release();
    }
    stage.addChild(model);
    tuneModel(model.internalModel as unknown as InternalLike);
    const mw = model.internalModel.width;
    const mh = model.internalModel.height;
    const frame = () => {
      const s = h / (mh * CROP_H);
      model.scale.set(s);
      model.x = w / 2 - (mw * s) / 2;
      model.y = -mh * s * CROP_Y;
    };

    // Ekspresi dicampur dengan bobot yang bergerak halus, bukan berganti mendadak.
    const weights = new Float32Array(FACE_LIST.length);
    weights[0] = 1;
    let target = 0;
    attachMotion(model.internalModel as unknown as MotionHost, () => ({ weights, faces: FACE_LIST, target }));
    model.internalModel.on("beforeModelUpdate", () => {
      const c = model.internalModel.coreModel as unknown as {
        getParameterValueById(id: string): number;
        setParameterValueById(id: string, v: number): void;
      };
      for (let i = 0; i < exps.length; i++) {
        const wgt = weights[i];
        if (wgt < 0.002) continue;
        for (const p of exps[i]) {
          const cur = c.getParameterValueById(p.Id);
          const v = p.Blend === "Add" ? cur + p.Value * wgt : p.Blend === "Multiply" ? cur * (1 + (p.Value - 1) * wgt) : cur + (p.Value - cur) * wgt;
          c.setParameterValueById(p.Id, v);
        }
      }
      // Sinkron bibir: mulut terbuka mengikuti vokal yang sedang diucapkan Ikana.
      const open = mouthLevel();
      if (open > 0.01) c.setParameterValueById("ParamMouthOpenY", Math.max(c.getParameterValueById("ParamMouthOpenY"), open));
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
      look(x, y, el) {
        const r = el.getBoundingClientRect();
        model.focus(x - r.left, y - r.top);
      },
    };

    // 30 fps sudah halus untuk karakter Live2D (24 fps di HP, seperti anime) dan
    // separuh beban 60 fps. Saat Ikana tidur, cukup 10 fps untuk napas dan kedipan.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const awakeDt = coarse ? 1000 / 24 : 1000 / 30;
    const sleepDt = 1000 / 10;
    let last = performance.now();
    // Tidur di antara dua gambar: meminta bingkai terus-menerus membangunkan seluruh halaman 60 sampai
    // 120 kali per detik, padahal Ikana hanya digambar 24 sampai 30 kali.
    const later = (ms: number) => window.setTimeout(() => requestAnimationFrame(tick), ms);
    const tick = (now: number) => {
      const a = active();
      const halted = !a || a.paused || document.hidden || document.documentElement.hasAttribute("data-scrolling");
      if (halted) {
        last = now;
        later(150);
        return;
      }
      const dt = now - last;
      const minDt = a.mood === "sleep" ? sleepDt : awakeDt;
      if (dt < minDt - 1) {
        requestAnimationFrame(tick);
        return;
      }
      last = now;
      later(minDt - 10);
      target = FACE_LIST.indexOf(faceFor(a.mood));
      const k = 1 - Math.exp(-dt / 200);
      for (let i = 0; i < weights.length; i++) weights[i] += ((i === target ? 1 : 0) - weights[i]) * k;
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

let queued = false;

/**
 * Ikana yang bergerak menyibukkan prosesor beberapa ratus milidetik (di HP lambat bisa lebih dari
 * sedetik), jadi baru disiapkan setelah halaman selesai dimuat dan sempat tenang. Potret diam
 * menggantikannya selama menunggu.
 */
function scheduleBoot() {
  if (engine || booting || disabled || queued) return;
  queued = true;
  if (document.readyState === "complete") window.setTimeout(whenIdle, 1500);
  else window.addEventListener("load", () => window.setTimeout(whenIdle, 1500), { once: true });
}

function whenIdle() {
  queued = false;
  type IdleWin = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  const win = window as IdleWin;
  if (win.requestIdleCallback) win.requestIdleCallback(() => void boot(), { timeout: 6000 });
  else void boot();
}

/** Daftarkan tempat untuk Ikana. Slot terakhir yang dipasang mendapat Ikana yang bergerak. */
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
      slot.mood = m;
      slot.paused = p;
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
