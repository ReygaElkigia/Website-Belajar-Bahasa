"use client";

/**
 * Penilaian tulisan tangan di latihan menulis huruf.
 *
 * Bentuk: tulisan dan huruf contoh digambar kecil (64×64), lalu dihitung
 * berapa bagian huruf yang tertutup tulisan dan berapa bagian tulisan yang
 * jatuh di huruf, dengan sedikit kelonggaran. Untuk huruf yang punya data
 * urutan goresan (kana, Hangul, Kiril, Hanzi), setiap goresan juga dicocokkan
 * dengan goresan ke-n contohnya: posisi, bentuk, dan arahnya.
 */

import type { StrokeChar, StrokeData } from "@/components/writing/StrokePractice";

/** Titik tulisan dalam koordinat kotak 0..1. */
export type Pt = [number, number];
export type Ink = Pt[][];

export type WriteTarget =
  | { kind: "strokes"; data: StrokeData; char: StrokeChar }
  /** Huruf dari fon (tanpa data goresan): ukuran dan garis dasar dalam satuan kotak 0..1. */
  | { kind: "text"; ch: string; family: string; size: number; base: number; dir: "ltr" | "rtl" };

export interface WriteGrade {
  /** 0..100 */
  score: number;
  shape: number;
  /** Kecocokan urutan dan arah goresan 0..1; hanya untuk huruf yang punya data goresan. */
  order?: number;
  strokes: number;
  expected?: number;
}

const N = 64;
const SAMPLES = 16;

function mask(draw: (ctx: CanvasRenderingContext2D) => void): Uint8Array {
  const c = document.createElement("canvas");
  c.width = N;
  c.height = N;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#000";
  ctx.strokeStyle = "#000";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  draw(ctx);
  const px = ctx.getImageData(0, 0, N, N).data;
  const out = new Uint8Array(N * N);
  for (let i = 0; i < out.length; i++) out[i] = px[i * 4 + 3] > 40 ? 1 : 0;
  return out;
}

function drawInk(ctx: CanvasRenderingContext2D, ink: Ink, width: number) {
  ctx.lineWidth = width * N;
  for (const s of ink) {
    ctx.beginPath();
    s.forEach(([x, y], i) => (i ? ctx.lineTo(x * N, y * N) : ctx.moveTo(x * N, y * N)));
    if (s.length === 1) ctx.lineTo(s[0][0] * N + 0.1, s[0][1] * N + 0.1);
    ctx.stroke();
  }
}

function drawTarget(ctx: CanvasRenderingContext2D, t: WriteTarget, extra: number) {
  if (t.kind === "text") {
    ctx.font = `${t.size * N}px ${t.family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.direction = t.dir;
    ctx.fillText(t.ch, N / 2, t.base * N);
    if (extra) {
      ctx.lineWidth = extra * N;
      ctx.strokeText(t.ch, N / 2, t.base * N);
    }
    return;
  }
  const { data, char } = t;
  const k = N / data.box;
  ctx.save();
  ctx.scale(k, k);
  if (data.kind === "outline") {
    if (data.flip) ctx.transform(1, 0, 0, -1, 0, 900);
    for (const d of char.s) {
      const p = new Path2D(d);
      ctx.fill(p);
      if (extra) {
        ctx.lineWidth = (extra * N) / k;
        ctx.stroke(p);
      }
    }
  } else {
    ctx.lineWidth = ((0.06 + extra) * N) / k;
    for (const d of char.s) ctx.stroke(new Path2D(d));
  }
  ctx.restore();
}

/** Titik-titik berjarak sama di sepanjang goresan. */
function resample(pts: Pt[], n = SAMPLES): Pt[] {
  if (pts.length < 2) return Array.from({ length: n }, () => pts[0] ?? [0, 0]);
  const seg: number[] = [0];
  for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = seg[seg.length - 1] || 1;
  const out: Pt[] = [];
  let j = 1;
  for (let i = 0; i < n; i++) {
    const at = (total * i) / (n - 1);
    while (j < seg.length - 1 && seg[j] < at) j++;
    const t = (at - seg[j - 1]) / (seg[j] - seg[j - 1] || 1);
    out.push([pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t]);
  }
  return out;
}

/** Goresan contoh sebagai titik 0..1, dari garis goresan (atau garis tengah untuk Hanzi). */
function expectedStrokes(data: StrokeData, char: StrokeChar): Pt[][] | null {
  const paths = data.kind === "outline" ? char.m : char.s;
  if (!paths?.length) return null;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
  document.body.appendChild(svg);
  try {
    return paths.map((d) => {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
      const len = p.getTotalLength();
      return Array.from({ length: SAMPLES }, (_, i) => {
        const q = p.getPointAtLength((len * i) / (SAMPLES - 1));
        const y = data.kind === "outline" && data.flip ? 900 - q.y : q.y;
        return [q.x / data.box, y / data.box] as Pt;
      });
    });
  } finally {
    svg.remove();
  }
}

const meanDist = (a: Pt[], b: Pt[]) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;

/** Kotak pembatas titik-titik 0..1: [kiri, atas, kanan, bawah]. */
function bounds(pts: Pt[]): [number, number, number, number] {
  let a = 1, b = 1, c = 0, d = 0;
  for (const [x, y] of pts) {
    a = Math.min(a, x);
    b = Math.min(b, y);
    c = Math.max(c, x);
    d = Math.max(d, y);
  }
  return [a, b, c, d];
}

/** Geser dan skalakan tulisan agar menempati kotak yang sama dengan huruf contoh. */
function fitTo(ink: Ink, mask: Uint8Array): Ink {
  const on: Pt[] = [];
  for (let i = 0; i < mask.length; i++) if (mask[i]) on.push([(i % N) / N, Math.floor(i / N) / N]);
  if (!on.length) return ink;
  const [ta, tb, tc, td] = bounds(on);
  const [ia, ib, ic, id] = bounds(ink.flat());
  const k = Math.max(tc - ta, td - tb) / Math.max(ic - ia, id - ib, 0.02);
  const s = Math.min(3, Math.max(1 / 3, k));
  const [tx, ty, ix, iy] = [(ta + tc) / 2, (tb + td) / 2, (ia + ic) / 2, (ib + id) / 2];
  return ink.map((st) => st.map(([x, y]) => [tx + (x - ix) * s, ty + (y - iy) * s] as Pt));
}

/**
 * Nilai tulisan. fit = tulisan dari ingatan: posisi dan ukuran tidak dinilai,
 * hanya bentuk serta urutan dan arah goresan.
 */
export function gradeWriting(raw: Ink, target: WriteTarget, fit = false): WriteGrade {
  const strokes = raw.filter((s) => s.length).length;
  if (!strokes) return { score: 0, shape: 0, strokes };

  // Bentuk: F1 antara huruf dan tulisan, dengan kelonggaran ±3% kotak.
  const tThin = mask((c) => drawTarget(c, target, 0));
  const ink = fit ? fitTo(raw.filter((s) => s.length), tThin) : raw;
  const tWide = mask((c) => drawTarget(c, target, 0.06));
  const uThin = mask((c) => drawInk(c, ink, 0.06));
  const uWide = mask((c) => drawInk(c, ink, 0.12));
  let t = 0,
    tHit = 0,
    u = 0,
    uHit = 0;
  for (let i = 0; i < tThin.length; i++) {
    if (tThin[i]) {
      t++;
      if (uWide[i]) tHit++;
    }
    if (uThin[i]) {
      u++;
      if (tWide[i]) uHit++;
    }
  }
  const recall = t ? tHit / t : 0;
  const precision = u ? uHit / u : 0;
  const shape = recall + precision ? (2 * recall * precision) / (recall + precision) : 0;

  if (target.kind === "text") return { score: Math.round(shape * 100), shape, strokes };

  // Urutan dan arah: goresan ke-n dibandingkan dengan goresan ke-n contoh.
  const exp = expectedStrokes(target.data, target.char);
  if (!exp) return { score: Math.round(shape * 100), shape, strokes };
  const mine = ink.filter((s) => s.length).map((s) => resample(s));
  let sum = 0;
  for (let k = 0; k < Math.min(mine.length, exp.length); k++) {
    const fwd = meanDist(mine[k], exp[k]);
    const back = meanDist([...mine[k]].reverse(), exp[k]);
    const near = Math.max(0, 1 - Math.min(fwd, back) / 0.15);
    // Arah terbalik masih dihitung separuh.
    sum += back < fwd ? near * 0.5 : near;
  }
  const order = sum / Math.max(mine.length, exp.length);
  return { score: Math.round((0.5 * shape + 0.5 * order) * 100), shape, order, strokes, expected: exp.length };
}
