"use client";

/**
 * Penilaian tulisan tangan di latihan menulis huruf.
 *
 * Bentuk: tulisan dan huruf contoh digambar kecil (64×64), lalu dihitung
 * berapa bagian huruf yang tertutup tulisan dan berapa bagian tulisan yang
 * jatuh di huruf, dengan kelonggaran. Posisi dan ukuran tidak dinilai, juga
 * saat menjiplak: tulisan yang benar bentuk dan goresannya tetap benar walau
 * tidak tepat di garis contoh. Tulisan disejajarkan dulu dengan beberapa cara
 * (kotak pembatas, kotak dengan lebar/tinggi sedikit bebas, titik berat dan
 * sebaran tinta) dan dipakai yang paling cocok.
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
  /** Penjelasan goresan yang tertukar atau terbalik, mis. "Goresan 2 seharusnya garis mendatar, bukan garis tegak kanan." */
  hint?: string;
}

const N = 64;
/** Nilai lulus (sama dengan WRITE_PASS di latihan) dan kecocokan goresan minimal untuk lulus. */
const PASS = 75;
const ORDER_MIN = 0.75;
/** Bentuk keseluruhan minimal untuk lulus (rendah: goresan tangan jarang menutupi garis contoh yang tebal). */
const SHAPE_MIN = 0.45;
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

/** Titik berat dan sebaran (simpangan baku) sebuah mask dalam 0..1. */
function maskMoments(m: Uint8Array): [number, number, number, number] | null {
  let n = 0, sx = 0, sy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < m.length; i++) {
    if (!m[i]) continue;
    const x = (i % N) + 0.5, y = ((i / N) | 0) + 0.5;
    n++;
    sx += x;
    sy += y;
    sxx += x * x;
    syy += y * y;
  }
  if (!n) return null;
  const mx = sx / n, my = sy / n;
  return [mx / N, my / N, Math.sqrt(Math.max(sxx / n - mx * mx, 1)) / N, Math.sqrt(Math.max(syy / n - my * my, 1)) / N];
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Ukuran tulisan bebas (1/3 sampai 3 kali contoh); lebar dan tinggi boleh berbeda sampai 1,4 kali. */
const SCALE: [number, number] = [1 / 3, 3];
const ASPECT = 1.4;

/** Geser dan skalakan tulisan: pusat ink (ix, iy) ke pusat contoh (tx, ty) dengan skala sx, sy. */
function place(ink: Ink, [ix, iy]: [number, number], [tx, ty]: [number, number], sx: number, sy: number): Ink {
  const k = Math.sqrt(sx * sy);
  const s = clamp(k, SCALE[0], SCALE[1]) / k;
  const a = clamp(sx / sy, 1 / ASPECT, ASPECT);
  const gx = Math.sqrt(sx * sy * a) * s, gy = Math.sqrt((sx * sy) / a) * s;
  return ink.map((st) => st.map(([x, y]) => [tx + (x - ix) * gx, ty + (y - iy) * gy] as Pt));
}

/**
 * Beberapa cara menyejajarkan tulisan dengan huruf contoh: kotak pembatas
 * (skala sama), kotak pembatas (lebar/tinggi sendiri-sendiri), serta titik
 * berat dan sebaran tinta yang tidak terganggu ekor goresan yang panjang.
 * free = lebar dan tinggi boleh diskalakan sendiri-sendiri; hanya untuk huruf
 * yang juga dinilai goresannya, karena huruf dari fon hanya dinilai bentuknya.
 */
function fits(ink: Ink, target: Uint8Array, inkMask: Uint8Array, free: boolean): Ink[] {
  const out: Ink[] = [];
  const t = maskBounds(target), u = maskBounds(inkMask);
  if (t && u) {
    const tc: [number, number] = [(t[0] + t[2]) / 2, (t[1] + t[3]) / 2];
    const uc: [number, number] = [(u[0] + u[2]) / 2, (u[1] + u[3]) / 2];
    const [tw, th, uw, uh] = [t[2] - t[0], t[3] - t[1], Math.max(u[2] - u[0], 0.02), Math.max(u[3] - u[1], 0.02)];
    const k = Math.max(tw, th) / Math.max(uw, uh);
    out.push(place(ink, uc, tc, k, k));
    // Goresan tipis (mis. い, り) punya kotak sempit: skala per sumbu hanya bila kedua sisi cukup lebar.
    if (free && Math.min(tw, th) > 0.15 && Math.min(uw, uh) > 0.05) out.push(place(ink, uc, tc, tw / uw, th / uh));
  }
  const tm = maskMoments(target), um = maskMoments(inkMask);
  if (tm && um) {
    const k = Math.sqrt((tm[2] * tm[3]) / (um[2] * um[3]));
    out.push(place(ink, [um[0], um[1]], [tm[0], tm[1]], k, k));
    if (free) out.push(place(ink, [um[0], um[1]], [tm[0], tm[1]], tm[2] / um[2], tm[3] / um[3]));
  }
  return out;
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

const centroid = (a: Pt[]): Pt => [a.reduce((n, p) => n + p[0], 0) / a.length, a.reduce((n, p) => n + p[1], 0) / a.length];
const spread = (a: Pt[], c: Pt) => Math.sqrt(a.reduce((n, p) => n + (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2, 0) / a.length);

/** Kelonggaran pencocokan goresan (lihat strokeMatch). */
export const STROKE = { formOk: 0.3, formSpan: 0.7, placeOk: 0.06, placeSpan: 0.22, placeWeight: 0.75, sizeRatio: 1.6, sizeOk: 1.3, sizeWeight: 0.35, extra: 0.8, missing: 0.3, lift: 0.12 };
const gap = (a: Pt[], b: Pt[]) => Math.hypot(a[a.length - 1][0] - b[0][0], a[a.length - 1][1] - b[0][1]);

/**
 * Kecocokan satu goresan (atau sambungan goresan) dengan goresan contoh: 0..1.
 * Bentuk goresan dibandingkan setelah dipusatkan dan disamakan ukurannya,
 * jadi goresan yang sedikit bergeser, lebih pendek, atau lebih kecil tetap
 * cocok; letaknya dinilai terpisah dan lebih longgar. Arah terbalik dihitung
 * seperempat.
 */
function strokeMatch(mine: Pt[], exp: Pt[]): number {
  const { near, rev } = strokeFit(mine, exp);
  return rev ? near * 0.25 : near;
}

/** Kecocokan goresan tanpa memperhitungkan arah (near) dan apakah arahnya jelas terbalik (rev). */
function strokeFit(mine: Pt[], exp: Pt[]): { near: number; rev: boolean } {
  const a = resample(mine), b = resample(exp);
  const ca = centroid(a), cb = centroid(b);
  const ra = spread(a, ca), rb = spread(b, cb);
  const k = ra > 0.004 && rb > 0.004 ? clamp(rb / ra, 1 / STROKE.sizeRatio, STROKE.sizeRatio) : 1;
  const A = a.map(([x, y]) => [(x - ca[0]) * k, (y - ca[1]) * k] as Pt);
  const B = b.map(([x, y]) => [x - cb[0], y - cb[1]] as Pt);
  const fwd = meanDist(A, B), back = meanDist([...A].reverse(), B);
  // Selisih bentuk relatif terhadap ukuran goresan contoh (goresan sangat pendek dianggap sedikitnya 5% kotak).
  const unit = Math.max(rb, 0.05);
  const form = 1 - clamp((Math.min(fwd, back) / unit - STROKE.formOk) / STROKE.formSpan, 0, 1);
  const place = 1 - clamp((Math.hypot(ca[0] - cb[0], ca[1] - cb[1]) - STROKE.placeOk) / STROKE.placeSpan, 0, 1);
  // Panjang/ukuran goresan: beda sampai 1,3 kali dimaafkan (い dan り dibedakan dari panjang goresannya).
  // Titik dan goresan sangat pendek dianggap sedikitnya 3% kotak, supaya titik tulisan tangan tidak dianggap terlalu besar.
  const size = 1 - clamp((Math.abs(Math.log(Math.max(ra, 0.03) / Math.max(rb, 0.03))) - Math.log(STROKE.sizeOk)) / Math.log(STROKE.sizeRatio), 0, 1);
  const near = form * (1 - STROKE.placeWeight + STROKE.placeWeight * place) * (1 - STROKE.sizeWeight + STROKE.sizeWeight * size);
  // Arah terbalik hanya bila jelas berbeda (goresan titik/pendek bisa sama dari dua arah).
  return { near, rev: back < fwd && fwd - back > 0.15 * unit };
}

/** Arah utama goresan: dari awal ke titik terjauh (kait kecil di ujung, mis. goresan 1 け, diabaikan). */
function mainRun(st: Pt[]): { dx: number; dy: number; curved: boolean } {
  const [x0, y0] = st[0];
  let far = 0;
  st.forEach(([x, y], i) => {
    if (Math.hypot(x - x0, y - y0) > Math.hypot(st[far][0] - x0, st[far][1] - y0)) far = i;
  });
  const dx = st[far][0] - x0, dy = st[far][1] - y0;
  return { dx, dy, curved: strokeLen(st.slice(0, far + 1)) > 1.25 * Math.hypot(dx, dy) + 0.02 };
}

/** Jenis goresan contoh: mendatar, tegak, miring, atau lengkung. */
function strokeKind(st: Pt[]): string {
  const { dx, dy, curved } = mainRun(st);
  return curved ? "lengkung" : Math.abs(dx) > 2 * Math.abs(dy) ? "mendatar" : Math.abs(dy) > 2 * Math.abs(dx) ? "tegak" : "miring";
}

/** Nama goresan contoh untuk pesan, plus letaknya bila ada goresan sejenis (garis tegak kiri/kanan). */
function strokeName(st: Pt[], all: Pt[][]): string {
  const kind = strokeKind(st);
  const name = `garis ${kind}`;
  const same = all.filter((o) => o !== st && strokeKind(o) === kind);
  if (!same.length) return name;
  const [cx, cy] = centroid(st);
  const others = same.map((o) => centroid(o));
  if (kind === "mendatar") return `${name} ${others.every((o) => o[1] > cy) ? "atas" : others.every((o) => o[1] < cy) ? "bawah" : "tengah"}`;
  return `${name} ${others.every((o) => o[0] > cx) ? "kiri" : others.every((o) => o[0] < cx) ? "kanan" : "tengah"}`;
}

/** Awal goresan contoh dalam kata-kata: "dari kiri", "dari atas", "dari kiri atas". */
function startOf(st: Pt[]): string {
  const { dx, dy } = mainRun(st);
  const h = dx > 0 ? "kiri" : "kanan", v = dy > 0 ? "atas" : "bawah";
  return Math.abs(dx) > 2 * Math.abs(dy) ? h : Math.abs(dy) > 2 * Math.abs(dx) ? v : `${h} ${v}`;
}

/**
 * Goresan yang tertukar atau terbalik, bila jumlah goresannya sudah benar:
 * pasangkan tiap goresan tulisan dengan goresan contoh yang paling mirip
 * (tanpa memandang urutan). reversed = ada goresan yang jelas ditulis terbalik.
 */
function diagnose(mine: Pt[][], exp: Pt[][]): { hint?: string; reversed: boolean } {
  if (mine.length !== exp.length || exp.length > 30) return { reversed: false };
  const pairs: { i: number; j: number; near: number }[] = [];
  for (let i = 0; i < mine.length; i++) for (let j = 0; j < exp.length; j++) pairs.push({ i, j, near: strokeFit(mine[i], exp[j]).near });
  pairs.sort((a, b) => b.near - a.near);
  const pick = new Array<number>(mine.length).fill(-1);
  const taken = new Set<number>();
  for (const p of pairs) if (pick[p.i] < 0 && !taken.has(p.j) && p.near >= 0.5) {
    pick[p.i] = p.j;
    taken.add(p.j);
  }
  const named = (j: number) => strokeName(exp[j], exp);
  // Urutan tertukar: goresan pertama yang dipasangkan dengan goresan contoh lain.
  const k = pick.findIndex((j, i) => j >= 0 && j !== i);
  if (k >= 0 && pick[k] >= 0 && pick.every((j) => j >= 0)) {
    return { hint: `Goresan ${k + 1} seharusnya ${named(k)}, bukan ${named(pick[k])} (goresan ${pick[k] + 1}).`, reversed: false };
  }
  // Arah terbalik pada goresan yang urutannya sudah benar.
  for (let i = 0; i < mine.length; i++) {
    if (pick[i] !== i) continue;
    const f = strokeFit(mine[i], exp[i]);
    if (f.rev && f.near >= 0.5) return { hint: `Goresan ${i + 1} (${named(i)}) arahnya terbalik: tulis mulai dari ${startOf(exp[i])}.`, reversed: true };
  }
  return { reversed: false };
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
      up(i + 1, j, -STROKE.extra); // coretan lebih (mis. ほ ditulis untuk は): mengurangi nilai
      up(i, j + 1, -STROKE.missing); // goresan contoh terlewat (mis. は ditulis untuk ほ): mengurangi nilai
      if (i < n && j < m) up(i + 1, j + 1, strokeMatch(mine[i], exp[j]));
      // Satu goresan yang terputus (pena terangkat): hanya bila ujung tarikan pertama dekat awal tarikan kedua,
      // bukan dua goresan terpisah (dua garis mendatar ほ yang ditulis untuk は).
      if (i + 1 < n && j < m && gap(mine[i], mine[i + 1]) <= STROKE.lift) up(i + 2, j + 1, 0.95 * strokeMatch([...mine[i], ...mine[i + 1]], exp[j]));
      if (i < n && j + 1 < m) up(i + 1, j + 2, 2 * 0.8 * strokeMatch(mine[i], [...exp[j], ...exp[j + 1]]));
    }
  return Math.max(0, dp[n][m]) / Math.max(m, 1);
}

/** Goresan contoh sebuah huruf garis (KanjiVG, kotak `box`) sebagai titik 0..1, untuk traceStroke. */
export const strokePoints = (paths: string[], box: number): Pt[][] => expectedStrokes({ box, kind: "line", chars: {} }, { s: paths }) ?? [];

export type TraceResult = { ok: true } | { ok: false; why: "arah" | "urutan" | "bentuk"; /** Goresan yang sebenarnya ditulis (why = "urutan"). */ other?: number };

/**
 * Menilai satu goresan di tengah menulis: goresan ke-n harus mirip bentuk,
 * letak, dan arahnya. Berbeda dengan gradeWriting, letaknya dinilai apa adanya
 * karena goresan yang benar langsung ditempel di atas contohnya.
 */
export function traceStroke(mine: Pt[], exp: Pt[][], n: number, loose = false): TraceResult {
  const need = loose ? 0.32 : 0.42;
  const { near, rev } = strokeFit(mine, exp[n]);
  if (near >= need && !rev) return { ok: true };
  let other = -1;
  let best = Math.max(near + 0.1, 0.6);
  for (let j = n + 1; j < exp.length; j++) {
    const f = strokeFit(mine, exp[j]);
    if (f.near > best) {
      best = f.near;
      other = j;
    }
  }
  if (other >= 0) return { ok: false, why: "urutan", other };
  return { ok: false, why: near >= need ? "arah" : "bentuk" };
}

/**
 * Nilai tulisan: bentuk serta urutan dan arah goresan. Posisi dan ukuran tidak
 * dinilai, baik saat menjiplak maupun menulis dari ingatan. _fromMemory
 * disimpan untuk pemanggil lama; penilaiannya sama.
 */
export function gradeWriting(raw: Ink, target: WriteTarget, _fromMemory = false): WriteGrade {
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
  // Tulisan apa adanya (tepat di garis) dan hasil penyejajaran; dipakai yang paling cocok.
  const options = [ink, ...fits(ink, tThin, inkMask, target.kind === "strokes")];

  let best: WriteGrade | null = null;
  const exp = target.kind === "strokes" ? expectedStrokes(target.data, target.char) : null;
  for (const cand of options) {
    const shape = shapeOf(cand, tThin, tWide, slack);
    let g: WriteGrade;
    if (!exp) g = { score: Math.round(shape * 100), shape, strokes };
    else {
      const order = orderOf(cand, exp);
      // Goresan lebih menentukan daripada bentuk: huruf mirip (あ/お, ぬ/め, ほ/は) bentuknya banyak bertumpuk.
      // Goresan yang jauh dari contoh (salah arah, salah urutan, kurang goresan) tidak lulus walau bentuknya mirip.
      let score = Math.round((0.3 * shape + 0.7 * order) * 100);
      const why = diagnose(cand, exp);
      // Goresan yang jelas ditulis terbalik tidak lulus walau goresan lain benar.
      if (order < ORDER_MIN || shape < SHAPE_MIN || why.reversed) score = Math.min(score, PASS - 1);
      g = { score, shape, order, strokes, expected: exp.length, hint: score < PASS ? why.hint : undefined };
    }
    if (!best || g.score > best.score) best = g;
  }
  return best!;
}
