import { INDONESIA, JAKARTA, LAND, WATER } from "@/data/landShapes";

/** Titik satuan di permukaan bola. */
export type Vec = [number, number, number];

const RAD = Math.PI / 180;

export function toVec([lon, lat]: [number, number]): Vec {
  const c = Math.cos(lat * RAD);
  return [c * Math.sin(lon * RAD), Math.sin(lat * RAD), c * Math.cos(lon * RAD)];
}

export function toLonLat([x, y, z]: Vec): [number, number] {
  return [Math.atan2(x, z) / RAD, Math.asin(Math.max(-1, Math.min(1, y))) / RAD];
}

const angle = (a: Vec, b: Vec) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));

/** Titik pada lingkaran besar dari a ke b; t = 0 di a, 1 di b. */
export function slerp(a: Vec, b: Vec, t: number): Vec {
  const w = angle(a, b);
  if (w < 1e-6) return a;
  const s = Math.sin(w);
  const p = Math.sin((1 - t) * w) / s;
  const q = Math.sin(t * w) / s;
  return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
}

/** Jarak di permukaan bumi dalam kilometer. */
export function distanceKm(a: [number, number], b: [number, number]) {
  return angle(toVec(a), toVec(b)) * 6371;
}

/** Jarak dari Jakarta, dibulatkan ke puluhan, siap tampil: "5.790". */
export const kmFromJakarta = (at: [number, number]) => (Math.round(distanceKm(JAKARTA, at) / 10) * 10).toLocaleString("id-ID");

/** Putaran bola: bujur dan lintang yang tepat menghadap pengguna. */
export interface View {
  lon: number;
  lat: number;
}

/** Proyeksi ortografis. z > 0 berarti menghadap pengguna. */
export function projector({ lon, lat }: View) {
  const sl = Math.sin(lon * RAD);
  const cl = Math.cos(lon * RAD);
  const sp = Math.sin(lat * RAD);
  const cp = Math.cos(lat * RAD);
  return ([x, y, z]: Vec): Vec => {
    const depth = x * sl + z * cl;
    return [x * cl - z * sl, y * cp - depth * sp, y * sp + depth * cp];
  };
}

function inside(poly: number[], lon: number, lat: number) {
  let hit = false;
  for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
    const yi = poly[i + 1];
    const yj = poly[j + 1];
    if (yi > lat !== yj > lat && lon < ((poly[j] - poly[i]) * (lat - yi)) / (yj - yi) + poly[i]) hit = !hit;
  }
  return hit;
}

/** Titik-titik daratan dengan jarak merata; `home` adalah titik di Indonesia. */
export function landDots(step = 2.2): { land: Vec[]; home: Vec[] } {
  const land: Vec[] = [];
  const home: Vec[] = [];
  for (let lat = -88; lat < 88; lat += step) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / step));
    for (let i = 0; i < n; i++) {
      const lon = -180 + (i * 360) / n;
      if (INDONESIA.some((p) => inside(p, lon, lat))) home.push(toVec([lon, lat]));
      else if (LAND.some((p) => inside(p, lon, lat)) && !WATER.some((p) => inside(p, lon, lat))) land.push(toVec([lon, lat]));
    }
  }
  return { land, home };
}
