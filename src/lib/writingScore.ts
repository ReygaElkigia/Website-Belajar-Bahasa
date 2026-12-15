"use client";

/**
 * Penilaian tulisan tangan di latihan menulis huruf.
 *
 * Bentuk: tulisan dan huruf contoh digambar kecil (64×64), lalu dihitung
 * berapa bagian huruf yang tertutup tulisan dan berapa bagian tulisan yang
 * jatuh di huruf, dengan kelonggaran. Tulisan yang sedikit bergeser atau
 * sedikit lebih besar/kecil dari contoh disejajarkan dulu, karena pemula yang
 * menjiplak jarang tepat di garisnya.
 *
 * Untuk huruf yang punya data urutan goresan (kana, Hangul, Kiril, Hanzi),
 * setiap goresan juga dicocokkan dengan goresan contohnya: posisi, bentuk, dan
 * arahnya. Pencocokan memaafkan goresan yang terputus (pena terangkat di
 * tengah) atau dua goresan yang tersambung, dan coretan tak sengaja.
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
/**
 * Kelonggaran bentuk: jarak (dalam satuan kotak) yang masih dianggap "di garis".
 * Huruf dari fon (Thai, Arab, Devanagari) hanya dinilai dari bentuk, jadi
 * kelonggarannya lebih kecil agar huruf lain yang mirip tidak ikut lolos.
 */
const SLACK = { strokes: 0.07, text: 0.03 } as const;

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

const strokeLen = (s: Pt[]) => s.reduce((n, p, i) => (i ? n + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0), 0);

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

/** Goresan contoh sebagai titik 0..1 (rapat), dari garis goresan (atau garis tengah untuk Hanzi). */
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
      const n = 32;
      return Array.from({ length: n }, (_, i) => {
        const q = p.getPointAtLength((len * i) / (n - 1));
        const y = data.kind === "outline" && data.flip ? 900 - q.y : q.y;
        return [q.x / data.box, y / data.box] as Pt;
      });
    });
  } finally {
    svg.remove();
  }
}

const meanDist = (a: Pt[], b: Pt[]) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;

/** Kotak pembatas sebuah mask: [kiri, atas, kanan, bawah] dalam 0..1, atau null bila kosong. */
function maskBounds(m: Uint8Array): [number, number, number, number] | null {
  let a = N, b = N, c = -1, d = -1;
  for (let i = 0; i < m.length; i++) {
    if (!m[i]) continue;
    const x = i % N, y = (i / N) | 0;
    if (x < a) a = x;
    if (y < b) b = y;
    if (x > c) c = x;
    if (y > d) d = y;
  }
  return c < 0 ? null : [a / N, b / N, (c + 1) / N, (d + 1) / N];
}

/**
 * Geser dan skalakan tulisan agar menempati kotak yang sama dengan huruf
 * contoh. Skala dibatasi: saat menjiplak hanya sedikit, saat menulis dari
 * ingatan bebas (ukuran tidak dinilai).
 */
function fitTo(ink: Ink, target: Uint8Array, inkMask: Uint8Array, range: [number, number]): Ink {
  const t = maskBounds(target), u = maskBounds(inkMask);
  if (!t || !u) return ink;
  const k = Math.max(t[2] - t[0], t[3] - t[1]) / Math.max(u[2] - u[0], u[3] - u[1], 0.02);
  const s = Math.min(range[1], Math.max(range[0], k));
  const [tx, ty, ix, iy] = [(t[0] + t[2]) / 2, (t[1] + t[3]) / 2, (u[0] + u[2]) / 2, (u[1] + u[3]) / 2];
  return ink.map((st) => st.map(([x, y]) => [tx + (x - ix) * s, ty + (y - iy) * s] as Pt));
}

/** F1 antara huruf contoh dan tulisan, dengan kelonggaran slack. */
function shapeOf(ink: Ink, tThin: Uint8Array, tWide: Uint8Array, slack: number): number {
  const uThin = mask((c) => drawInk(c, ink, 0.06));
  const uWide = mask((c) => drawInk(c, ink, 0.06 + 2 * slack));
  let t = 0, tHit = 0, u = 0, uHit = 0;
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
  return recall + precision ? (2 * recall * precision) / (recall + precision) : 0;
}

/** Kecocokan satu goresan (atau sambungan goresan) dengan goresan contoh: 0..1, arah terbalik dihitung separuh. */
function strokeMatch(mine: Pt[], exp: Pt[]): number {
  const a = resample(mine), b = resample(exp);
  const fwd = meanDist(a, b);
  const back = meanDist([...a].reverse(), b);
  // Meleset sampai 3% kotak dianggap tepat; lebih dari 17% dianggap tidak cocok.
  const near = Math.max(0, 1 - Math.max(0, Math.min(fwd, back) - 0.03) / 0.14);
  return back < fwd ? near * 0.5 : near;
}

/**
 * Urutan dan arah goresan. Goresan tulisan dipasangkan berurutan dengan
 * goresan contoh; satu goresan contoh boleh ditulis dalam dua tarikan
 * (pena terangkat), dua goresan contoh boleh tersambung dalam satu tarikan
 * (nilai sedikit dikurangi), dan coretan lebih/kurang tidak menggeser
 * pasangan goresan sesudahnya.
 */
function orderOf(mine: Pt[][], exp: Pt[][]): number {
  const n = mine.length, m = exp.length;
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(-Infinity));
  dp[0][0] = 0;
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const v = dp[i][j];
      if (v === -Infinity) continue;
      const up = (ii: number, jj: number, add: number) => {
        if (ii <= n && jj <= m && v + add > dp[ii][jj]) dp[ii][jj] = v + add;
      };
      up(i + 1, j, 0); // coretan lebih
      up(i, j + 1, 0); // goresan contoh terlewat
      if (i < n && j < m) up(i + 1, j + 1, strokeMatch(mine[i], exp[j]));
      if (i + 1 < n && j < m) up(i + 2, j + 1, 0.95 * strokeMatch([...mine[i], ...mine[i + 1]], exp[j]));
      if (i < n && j + 1 < m) up(i + 1, j + 2, 2 * 0.8 * strokeMatch(mine[i], [...exp[j], ...exp[j + 1]]));
    }
  return dp[n][m] / Math.max(m, 1);
}

/**
 * Nilai tulisan. fit = tulisan dari ingatan: posisi dan ukuran tidak dinilai,
 * hanya bentuk serta urutan dan arah goresan.
 */
export function gradeWriting(raw: Ink, target: WriteTarget, fit = false): WriteGrade {
  let ink = raw.filter((s) => s.length);
  const strokes = ink.length;
  if (!strokes) return { score: 0, shape: 0, strokes };
  // Titik tak sengaja (sentuhan sangat pendek) diabaikan bila masih ada goresan lain.
  const real = ink.filter((s) => strokeLen(s) >= 0.012);
  if (real.length) ink = real;

  const tThin = mask((c) => drawTarget(c, target, 0));
  const slack = SLACK[target.kind];
  const tWide = mask((c) => drawTarget(c, target, 2 * slack));
  const inkMask = mask((c) => drawInk(c, ink, 0.06));
  const fitted = fitTo(ink, tThin, inkMask, fit ? [1 / 3, 3] : [0.8, 1.25]);
  // Saat menjiplak, posisi tetap dinilai: dipakai yang lebih baik antara tulisan apa adanya dan yang disejajarkan.
  const options = fit ? [fitted] : [ink, fitted];

  let best: WriteGrade | null = null;
  const exp = target.kind === "strokes" ? expectedStrokes(target.data, target.char) : null;
  for (const cand of options) {
    const shape = shapeOf(cand, tThin, tWide, slack);
    let g: WriteGrade;
    if (!exp) g = { score: Math.round(shape * 100), shape, strokes };
    else {
      const order = orderOf(cand, exp);
      g = { score: Math.round((0.5 * shape + 0.5 * order) * 100), shape, order, strokes, expected: exp.length };
    }
    if (!best || g.score > best.score) best = g;
  }
  return best!;
}
