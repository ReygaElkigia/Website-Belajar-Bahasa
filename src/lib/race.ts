/**
 * Balapan mingguan melawan diri sendiri: XP minggu ini dibandingkan dengan
 * minggu lalu dan minggu terbaik. Semua angkanya dari riwayat XP di perangkat.
 */

export interface Week {
  /** Tanggal hari Senin, YYYY-MM-DD. */
  key: string;
  /** XP Senin sampai Minggu. */
  days: number[];
  total: number;
}

export interface Rival {
  id: "lalu" | "rekor";
  week: Week;
  beaten: boolean;
}

export interface Race {
  now: Week;
  /** Hari ini, 0 = Senin. */
  day: number;
  /** Sisa hari termasuk hari ini. */
  left: number;
  last: Week;
  /** Minggu terbaik sebelum minggu ini. */
  best: Week | null;
  /** Lawan minggu ini. Bila minggu lalu adalah rekornya, cukup satu lawan. */
  rivals: Rival[];
  /** Lawan terdekat yang belum tersalip. */
  next: { rival: Rival; need: number; perDay: number } | null;
  /** Minggu ini dan minggu-minggu sebelumnya, XP terbanyak dulu. */
  ranked: Week[];
}

export const DAY_NAMES = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

const pad = (n: number) => String(n).padStart(2, "0");
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const at = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};
/** Pakai tanggal, bukan penambahan 24 jam, supaya aman di negara dengan waktu musim panas. */
const shift = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const weekday = (d: Date) => (d.getDay() + 6) % 7;
export const mondayOf = (d: Date) => shift(d, -weekday(d));

export function weekAt(xpDays: Record<string, number>, monday: Date): Week {
  const days = Array.from({ length: 7 }, (_, i) => xpDays[ymd(shift(monday, i))] ?? 0);
  return { key: ymd(monday), days, total: days.reduce((a, b) => a + b, 0) };
}

/** XP terkumpul dari Senin sampai hari ke-`day`. */
export const upTo = (w: Week, day: number) => w.days.slice(0, day + 1).reduce((a, b) => a + b, 0);

export function raceOf(xpDays: Record<string, number>, time: number): Race {
  const today = new Date(time);
  const monday = mondayOf(today);
  const now = weekAt(xpDays, monday);
  const last = weekAt(xpDays, shift(monday, -7));
  const keys = new Set(Object.keys(xpDays).filter((k) => xpDays[k] > 0).map((k) => ymd(mondayOf(at(k)))));
  // Tanggal di masa depan (jam perangkat pernah salah) tidak ikut dihitung.
  const past = [...keys].filter((k) => k < now.key).map((k) => weekAt(xpDays, at(k)));
  const byXp = (a: Week, b: Week) => b.total - a.total || (a.key < b.key ? 1 : -1);
  past.sort(byXp);
  const best = past[0] ?? null;
  const rivals: Rival[] = [];
  if (last.total > 0 && last.key !== best?.key) rivals.push({ id: "lalu", week: last, beaten: now.total > last.total });
  if (best) rivals.push({ id: "rekor", week: best, beaten: now.total > best.total });
  const day = weekday(today);
  const left = 7 - day;
  const rival = rivals.find((r) => !r.beaten);
  const need = rival ? rival.week.total - now.total + 1 : 0;
  return {
    now,
    day,
    left,
    last,
    best,
    rivals,
    next: rival ? { rival, need, perDay: Math.ceil(need / left) } : null,
    ranked: (now.total > 0 ? [now, ...past] : past).sort(byXp),
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
/** "22–28 Des" atau "29 Des–4 Jan". */
export function weekLabel(key: string) {
  const a = at(key);
  const b = shift(a, 6);
  const end = `${b.getDate()} ${MONTHS[b.getMonth()]}`;
  return a.getMonth() === b.getMonth() ? `${a.getDate()}–${end}` : `${a.getDate()} ${MONTHS[a.getMonth()]}–${end}`;
}

/* ---------- Lawan yang sudah dirayakan minggu ini ---------- */

const KEY = "tutur:balapan:v1";

/** Lawan yang baru tersalip sejak halaman ini terakhir dibuka; sekaligus dicatat supaya dirayakan sekali saja. */
export function takeNewWins(race: Race): Rival[] {
  const won = race.rivals.filter((r) => r.beaten);
  if (!won.length) return [];
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "{}") as { week?: string; won?: string[] };
    const had = s.week === race.now.key ? (s.won ?? []) : [];
    const fresh = won.filter((r) => !had.includes(r.id));
    if (fresh.length) localStorage.setItem(KEY, JSON.stringify({ week: race.now.key, won: won.map((r) => r.id) }));
    return fresh;
  } catch {
    return [];
  }
}
