/**
 * Pengenal elusan pelan di atas kepala Ikana (pojok layar dan halaman awal).
 *
 * Elusan = gerak pelan maju-mundur (arah berbalik dua kali) tanpa jeda selama
 * sekitar 0,7 detik. Gerak terlalu cepat, berhenti, atau keluar dari kepala:
 * hitungan mulai lagi. Kembalikan true saat satu elusan selesai dikenali.
 */
export function strokeDetector() {
  const s = { x: 0, y: 0, t: 0, v: 0, sx: 0, sy: 0, px: 0, py: 0, turns: 0, since: 0 };
  /** head: bagian atas kotak (proporsi tinggi) yang dihitung sebagai kepala. */
  return (x: number, y: number, t: number, r: DOMRect, head = 0.6): boolean => {
    const dt = t - s.t;
    const dx = x - s.x;
    const dy = y - s.y;
    s.x = x;
    s.y = y;
    s.t = t;
    const onHead = x > r.left + r.width * 0.12 && x < r.right - r.width * 0.12 && y > r.top && y < r.top + r.height * head;
    s.v = dt > 0 && dt < 350 ? s.v * 0.7 + (Math.hypot(dx, dy) / Math.max(dt, 8)) * 0.3 : 0;
    if (!onHead || dt >= 350 || s.v > 1.4) {
      s.turns = 0;
      s.since = t;
      s.sx = s.sy = s.px = s.py = 0;
      return false;
    }
    s.sx += dx;
    s.sy += dy;
    if (Math.hypot(s.sx, s.sy) < 10) return false;
    if (s.px * s.sx + s.py * s.sy < 0) s.turns += 1;
    s.px = s.sx;
    s.py = s.sy;
    s.sx = s.sy = 0;
    if (s.turns >= 2 && t - s.since > 700) {
      s.turns = 0;
      s.since = t;
      return true;
    }
    return false;
  };
}
