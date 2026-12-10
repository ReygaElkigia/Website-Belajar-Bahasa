/**
 * Gerak tubuh Ikana: napas, goyangan santai, gestur kecil saat diam, dan
 * sikap tubuh tiap ekspresi.
 *
 * Kepala dan badan model Ikana tidak digerakkan langsung (ParamAngleX,
 * ParamBodyAngleX, ...) melainkan lewat input fisikanya: AngleX/Y/Z untuk
 * kepala dan PositionX/Y/Z untuk badan, seperti di VTube Studio. Fisika lalu
 * menurunkannya ke kepala, badan, lengan, rambut, telinga, ekor, dan rok,
 * sehingga semuanya ikut bergerak lentur. Karena itu semua gerak di sini
 * dipasang sebelum fisika dihitung (menggantikan updateFocus dan
 * updateNaturalMovements bawaan pixi-live2d-display).
 */

import type { MaoFace } from "@/components/mao/MaoPortrait";

type Params = Record<string, number>;

interface Core {
  addParameterValueById(id: string, v: number): void;
  setParameterValueById(id: string, v: number): void;
}

export interface MotionHost {
  coreModel: unknown;
  focusController: { x: number; y: number };
  eyeBlink?: { updateParameters(model: unknown, dt: number): void };
  updateFocus(): void;
  updateNaturalMovements(dt: number, now: number): void;
}

export interface MotionState {
  /** Bobot tiap ekspresi saat ini (urutan sama dengan `faces`). */
  weights: Float32Array;
  faces: readonly MaoFace[];
  /** Indeks ekspresi yang sedang dituju. */
  target: number;
}

/**
 * Sikap tubuh tiap ekspresi (kepala: AngleX/Y/Z, badan: PositionX/Y/Z).
 * PositionY dan PositionZ juga mengayunkan lengan lewat fisika, jadi
 * dipakai kecil saja; irama dan lonjakan memakai kepala. Pose tangan bawaan
 * model (telunjuk, tangan di dada) tidak dipakai: saat berpindah, lengan
 * berpose dan lengan biasa sempat tampil melayang ke samping.
 */
const POSES: Record<MaoFace, Params> = {
  idle: {},
  think: { AngleZ: 9, AngleX: -8, AngleY: 5 },
  happy: { AngleY: 4 },
  cheer: { AngleY: 7, PositionY: 1.5 },
  sad: { AngleY: -13, AngleZ: 5, PositionY: -3 },
  shy: { AngleX: 13, AngleY: -7, AngleZ: -7 },
  surprised: { AngleY: 9, PositionY: 2 },
  pout: { AngleX: -15, AngleZ: -7, PositionX: -5 },
  sleep: { AngleY: -20, AngleZ: 12, PositionY: -3 },
  angry: { AngleX: -16, AngleY: -5, AngleZ: 8, PositionX: -5 },
  furious: { AngleX: -6, AngleY: -9, AngleZ: -5, PositionY: -1 },
  // Kepala bersandar ke tangan yang mengelus.
  petted: { AngleX: 7, AngleY: 3, AngleZ: 11 },
};

/** Gerak berirama selama ekspresi bertahan: [parameter, amplitudo, frekuensi Hz]. */
const SWAY: Record<MaoFace, [string, number, number][]> = {
  idle: [],
  think: [["AngleZ", 2.5, 0.35]],
  happy: [
    ["AngleY", 3, 1.5],
    ["AngleZ", 5, 0.75],
  ],
  cheer: [
    ["AngleY", 5, 2.2],
    ["AngleZ", 7, 1.1],
    ["PositionY", 1.2, 1.1],
  ],
  sad: [["AngleZ", 2.5, 0.25]],
  shy: [
    ["AngleZ", 2.5, 0.6],
    ["AngleX", 3, 0.45],
  ],
  surprised: [],
  pout: [["AngleZ", 3, 1.4]],
  sleep: [["AngleZ", 2.5, 0.12]],
  // Mendengus kesal; marah sekali: menggeleng cepat.
  angry: [["AngleZ", 2.5, 1.3]],
  furious: [
    ["AngleX", 7, 3.2],
    ["AngleZ", 3, 1.6],
  ],
  // Menggosokkan kepala pelan ke tangan.
  petted: [
    ["AngleZ", 4, 0.55],
    ["AngleX", 4, 0.55],
  ],
};

/** Anggukan kecil saat ekspresi berganti (positif mendongak, negatif menunduk). */
const POP: Record<MaoFace, number> = {
  idle: 3,
  think: 4,
  happy: 8,
  cheer: 11,
  sad: -7,
  shy: -5,
  surprised: 12,
  pout: -6,
  sleep: -4,
  angry: -9,
  furious: -12,
  petted: 2,
};

const TAU = Math.PI * 2;
const wave = (t: number, seed: number) =>
  (Math.sin(t + seed) + 0.6 * Math.sin(t * 1.73 + seed * 2.1) + 0.3 * Math.sin(t * 2.91 + seed * 0.7)) / 1.9;
const smooth = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

/** Gestur kecil saat Ikana santai. `u` detik sejak mulai, `e` selubung 0..1, `side` -1 atau 1. */
interface Gesture {
  dur: number;
  at(u: number, e: number, side: number): Params;
}
const GESTURES: Gesture[] = [
  // Memiringkan kepala sambil tersenyum.
  { dur: 2.6, at: (_u, e, s) => ({ AngleZ: 11 * s * e, PositionZ: 1.5 * s * e, EyeSmile: 0.7 * e, ParamMouthForm: 0.8 * e }) },
  // Menoleh melihat sekeliling.
  { dur: 2.4, at: (_u, e, s) => ({ AngleX: 16 * s * e, PositionX: 4 * s * e, ParamEyeBallX: 0.7 * s * e, AngleY: 3 * e }) },
  // Dua anggukan kecil kegirangan.
  {
    dur: 1.2,
    at: (u, e) => ({
      AngleY: 8 * Math.abs(Math.sin((TAU * u) / 0.9)) * e,
      PositionY: 1.5 * Math.abs(Math.sin((TAU * u) / 0.9)) * e,
      EyeSmile: 0.6 * e,
      ParamMouthForm: e,
      ParamMouthOpenY: 0.3 * e,
    }),
  },
  // Mendongak sambil berpikir, lalu tersenyum: "aku punya ide!"
  {
    dur: 3,
    at: (u, e) => ({
      AngleZ: 7 * e,
      AngleY: 8 * e,
      ParamEyeBallY: 0.6 * e * smooth(1.8, 1.4, u),
      BrowInnerUp: 0.4 * e,
      EyeSmile: 0.7 * e * smooth(1.4, 1.8, u),
      ParamMouthForm: (-0.3 + smooth(1.4, 1.8, u)) * e,
    }),
  },
  // Tersenyum malu sambil memalingkan wajah.
  { dur: 2.6, at: (_u, e, s) => ({ key7: 0.8 * e, EyeSmile: 0.6 * e, ParamMouthForm: 0.7 * e, AngleX: 10 * s * e, AngleZ: -6 * s * e }) },
  // Bersenandung sambil bergoyang.
  {
    dur: 3.4,
    at: (u, e) => ({
      AngleZ: 6 * Math.sin(TAU * 0.9 * u) * e,
      PositionZ: 1.5 * Math.sin(TAU * 0.9 * u) * e,
      ParamMouthForm: e,
      ParamMouthOpenY: 0.12 * (1 + Math.sin(TAU * 3 * u)) * e,
      EyeSmile: 0.5 * e,
    }),
  },
];

/** Pasang gerak tubuh pada model. Dipanggil sekali setelah model dimuat. */
export function attachMotion(im: MotionHost, read: () => MotionState) {
  // Animasi diam bawaan terus berjalan sehingga pixi-live2d-display tidak
  // pernah mengedipkan mata; kedipan dijalankan sendiri di bawah.
  const blink = im.eyeBlink;
  im.eyeBlink = undefined;

  let t = 0;
  let pose: Float32Array | null = null;
  let lastTarget = -1;
  let popAt = -10;
  let popAmp = 0;
  let gesture: { g: Gesture; at: number; side: number } | null = null;
  let nextGesture = 3 + Math.random() * 3;
  const acc = new Map<string, number>();
  const put = (id: string, v: number) => acc.set(id, (acc.get(id) ?? 0) + v);

  im.updateFocus = () => {};
  im.updateNaturalMovements = (dtMs: number) => {
    const core = im.coreModel as Core;
    const dt = Math.min(0.1, dtMs / 1000);
    t += dt;
    const { weights, faces, target } = read();
    if (!pose || pose.length !== weights.length) pose = Float32Array.from(weights);

    // Sikap tubuh berpindah lebih pelan dari wajah agar gerakannya mengalir.
    const k = 1 - Math.exp(-dt / 0.38);
    for (let i = 0; i < pose.length; i++) pose[i] += ((i === target ? 1 : 0) - pose[i]) * k;
    if (target !== lastTarget) {
      if (lastTarget >= 0) {
        popAt = t;
        popAmp = POP[faces[target]] ?? 0;
      }
      lastTarget = target;
    }
    const sleepW = pose[faces.indexOf("sleep")] ?? 0;
    const calm = 1 - 0.65 * sleepW;

    acc.clear();
    // Napas: dada naik turun, lebih dalam dan lambat saat tidur.
    const breath = 0.5 + 0.5 * Math.sin((TAU * t) / (3.4 + sleepW * 1.6));
    core.setParameterValueById("ParamBreath", breath);
    put("PositionY", (breath - 0.5) * 2.4);

    // Goyangan santai yang tidak pernah berulang persis.
    put("AngleX", 6 * wave(t * 0.35, 1) * calm);
    put("AngleY", 3.5 * wave(t * 0.3, 2) * calm);
    put("AngleZ", 4.5 * wave(t * 0.27, 3) * calm);
    put("PositionX", 4 * wave(t * 0.22, 4) * calm);
    put("PositionZ", 4 * wave(t * 0.25, 5) * calm);

    // Pandangan mengikuti kursor: kepala, badan, dan bola mata.
    const fx = im.focusController.x;
    const fy = im.focusController.y;
    put("AngleX", fx * 22);
    put("AngleY", fy * 18);
    put("AngleZ", -fx * fy * 10);
    put("PositionX", fx * 6);
    put("ParamEyeBallX", fx);
    put("ParamEyeBallY", fy);

    // Sikap dan irama tiap ekspresi, dicampur sesuai bobotnya.
    for (let i = 0; i < faces.length; i++) {
      const w = pose[i];
      if (w < 0.002) continue;
      for (const [id, v] of Object.entries(POSES[faces[i]])) put(id, v * w);
      for (const [id, amp, hz] of SWAY[faces[i]]) put(id, amp * Math.sin(TAU * hz * t) * w);
    }
    const popU = (t - popAt) / 0.45;
    if (popU < 1) {
      const hump = Math.sin(Math.PI * popU);
      put("AngleY", popAmp * hump);
      put("PositionY", popAmp * 0.2 * hump);
    }

    // Gestur kecil sesekali saat santai, agar Ikana tidak pernah diam terpaku.
    if (faces[target] === "idle" && pose[target] > 0.9) {
      if (!gesture && t >= nextGesture) {
        gesture = { g: GESTURES[Math.floor(Math.random() * GESTURES.length)], at: t, side: Math.random() < 0.5 ? -1 : 1 };
      }
    } else if (gesture) {
      nextGesture = Math.max(nextGesture, t + 2);
    }
    if (gesture) {
      const u = t - gesture.at;
      const d = gesture.g.dur;
      // Selubung lembut: masuk 0,35 detik, keluar 0,45 detik (lebih cepat bila ekspresi lain menyela).
      const e = smooth(0, 0.35, u) * smooth(d, d - 0.45, u) * (faces[target] === "idle" ? 1 : smooth(1, 0.7, pose[target]));
      for (const [id, v] of Object.entries(gesture.g.at(u, e, gesture.side))) put(id, v);
      if (u >= d) {
        gesture = null;
        nextGesture = t + 4 + Math.random() * 5;
      }
    }

    blink?.updateParameters(core, dt);
    for (const [id, v] of acc) core.addParameterValueById(id, v);
  };
}
