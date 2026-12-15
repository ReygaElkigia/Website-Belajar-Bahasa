"use client";

/**
 * Tulisan tangan di Buku latihan menulis, disimpan di perangkat per buku.
 * Satu goresan = deretan titik (x, y) dalam 0..1 terhadap kotak; disimpan
 * ringkas sebagai teks: tiap koordinat dua digit basis 36 (0..999).
 */

/** Titik berurutan [x0, y0, x1, y1, ...], 0..1. */
export type Stroke = number[];
/** Goresan per kotak tulis. */
export type Ink = Record<string, Stroke[]>;

const PREFIX = "tutur:buku-tulis";

const encode = (s: Stroke) =>
  s.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 999).toString(36).padStart(2, "0")).join("");

function decode(t: string): Stroke {
  const out: number[] = [];
  for (let i = 0; i + 1 < t.length; i += 2) out.push(parseInt(t.slice(i, i + 2), 36) / 999);
  return out;
}

export function loadInk(slug: string, book: string): Ink {
  try {
    const raw = JSON.parse(localStorage.getItem(`${PREFIX}:${slug}:${book}`) || "{}") as Record<string, string[]>;
    const ink: Ink = {};
    for (const [id, list] of Object.entries(raw)) ink[id] = list.map(decode);
    return ink;
  } catch {
    return {};
  }
}

export function saveInk(slug: string, book: string, ink: Ink) {
  const raw: Record<string, string[]> = {};
  for (const [id, list] of Object.entries(ink)) if (list.length) raw[id] = list.map(encode);
  try {
    const key = `${PREFIX}:${slug}:${book}`;
    if (Object.keys(raw).length) localStorage.setItem(key, JSON.stringify(raw));
    else localStorage.removeItem(key);
  } catch {
    // Penyimpanan penuh atau diblokir: tulisan tetap ada selama halaman terbuka.
  }
}

/** Buku dan halaman terakhir yang dibuka, agar bisa dilanjutkan. */
export function loadPlace(slug: string): { book?: string; page?: number } {
  try {
    return JSON.parse(localStorage.getItem(`${PREFIX}:${slug}`) || "{}");
  } catch {
    return {};
  }
}

export function savePlace(slug: string, book: string, page: number) {
  try {
    localStorage.setItem(`${PREFIX}:${slug}`, JSON.stringify({ book, page }));
  } catch {}
}

/** Buang titik yang terlalu rapat agar data tetap kecil. */
export function simplify(s: Stroke, min = 0.008): Stroke {
  if (s.length <= 4) return s;
  const out = [s[0], s[1]];
  for (let i = 2; i < s.length; i += 2) {
    const dx = s[i] - out[out.length - 2];
    const dy = s[i + 1] - out[out.length - 1];
    if (dx * dx + dy * dy >= min * min || i === s.length - 2) out.push(s[i], s[i + 1]);
  }
  return out;
}

/** Apakah titik (x, y) menyentuh goresan, dengan jarak r (0..1). */
export function touches(s: Stroke, x: number, y: number, r: number) {
  for (let i = 0; i < s.length; i += 2) {
    const ax = s[i];
    const ay = s[i + 1];
    const bx = s[i + 2] ?? ax;
    const by = s[i + 3] ?? ay;
    const vx = bx - ax;
    const vy = by - ay;
    const len = vx * vx + vy * vy;
    const t = len ? Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / len)) : 0;
    const dx = ax + t * vx - x;
    const dy = ay + t * vy - y;
    if (dx * dx + dy * dy <= r * r) return true;
  }
  return false;
}
