"use client";

import { useMemo, useState } from "react";
import { Crown, Info, Pencil, Trophy } from "lucide-react";
import Link from "@/components/Link";
import { Flag } from "@/components/Flag";
import { useProgress } from "@/lib/progress";
import { useAccount } from "@/lib/account";
import { useCurrentLang } from "@/lib/currentLang";
import { langName } from "@/data/langNames";
import { DEMO_BOARD, NICK_MAX, buildBoard, daysLeft, setNick, useNick, useNow, weekXp, type BoardPeriod, type BoardRow } from "@/lib/leaderboard";

/** Papan peringkat untuk satu periode, termasuk baris kamu. */
export function useBoard(period: BoardPeriod) {
  const p = useProgress();
  const acct = useAccount();
  const lang = useCurrentLang();
  const nick = useNick();
  const now = useNow();
  const name = nick || (acct.account && acct.account.kind !== "guest" ? acct.account.name : "") || "Kamu";
  const xp = period === "minggu" ? (now ? weekXp(p, now) : 0) : p.xp;
  const rows = useMemo(() => (now ? buildBoard(period, now, { name, lang: lang ?? "inggris", xp }) : []), [period, now, name, lang, xp]);
  return { rows, now, me: rows.find((r) => r.me), lang };
}

const HUES = [8, 28, 45, 95, 150, 175, 200, 225, 260, 290, 320, 340];
function Avatar({ row, size = 40 }: { row: BoardRow; size?: number }) {
  const hue = HUES[[...row.id].reduce((a, c) => a + c.charCodeAt(0), 0) % HUES.length];
  return (
    <span className="lb-avatar" style={{ width: size, height: size, fontSize: size * 0.42, background: row.me ? undefined : `hsl(${hue} 70% 88%)`, color: row.me ? undefined : `hsl(${hue} 55% 28%)` }} aria-hidden>
      {row.name.charAt(0).toUpperCase()}
      <Flag slug={row.lang} size={Math.round(size * 0.42)} className="lb-avatar-flag" />
    </span>
  );
}

const fmt = (n: number) => n.toLocaleString("id-ID");
const label = (r: BoardRow) => (r.me && r.name !== "Kamu" ? `${r.name} (kamu)` : r.name);

export function Leaderboard() {
  const [period, setPeriod] = useState<BoardPeriod>("minggu");
  const { rows, now, me, lang } = useBoard(period);
  const [editing, setEditing] = useState(false);
  const nick = useNick();
  const [draft, setDraft] = useState("");

  if (!now || !me) return <div className="panel lb-loading" aria-busy="true" />;

  const ahead = me.rank > 1 ? rows[me.rank - 2] : null;
  const top = rows.slice(0, 3);
  const podium = [top[1], top[0], top[2]].filter(Boolean);
  const learn = lang ? `/bahasa/${lang}/jalur/` : "/#bahasa";

  return (
    <div className="lb stack">
      {DEMO_BOARD && (
        <p className="lb-demo small" role="note">
          <Info size={18} aria-hidden />
          <span>
            <strong>Mode demo.</strong> Pemain lain di papan ini masih contoh, belum pengguna sungguhan. XP-mu asli dari perangkat ini.
            Papan peringkat sungguhan menyusul setelah Tutur punya server.
          </span>
        </p>
      )}

      <div className="seg lb-seg" role="radiogroup" aria-label="Periode peringkat">
        {(["minggu", "semua"] as BoardPeriod[]).map((x) => (
          <button key={x} type="button" role="radio" aria-checked={period === x} onClick={() => setPeriod(x)}>
            {x === "minggu" ? "Minggu ini" : "Sepanjang waktu"}
          </button>
        ))}
      </div>

      <section className="panel lb-me" aria-label="Posisimu">
        <span className="lb-me-rank">
          <small>Peringkat</small>#{me.rank}
        </span>
        <div className="lb-me-text">
          <p>
            <strong>{fmt(me.xp)} XP</strong> {period === "minggu" ? "minggu ini" : "total"}, dari {rows.length} pemain.
          </p>
          <p className="small muted">
            {ahead
              ? `${fmt(ahead.xp - me.xp + 1)} XP lagi untuk menyalip ${ahead.name}${ahead.name.endsWith(".") ? "" : "."}`
              : period === "minggu"
                ? "Kamu memimpin minggu ini. Pertahankan!"
                : "Kamu di puncak. Luar biasa!"}
            {period === "minggu" && ` Peringkat mingguan diulang tiap Senin, ${daysLeft(now)} hari lagi.`}
          </p>
        </div>
        <Link className="btn btn-primary" href={learn}>
          Tambah XP
        </Link>
      </section>

      <ol className="lb-podium" aria-label="Tiga teratas">
        {podium.map((r) => (
          <li key={r.id} className="lb-podium-item" data-rank={r.rank} data-me={r.me || undefined}>
            {r.rank === 1 && <Crown className="lb-crown" size={26} aria-hidden />}
            <Avatar row={r} size={r.rank === 1 ? 64 : 52} />
            <strong className="lb-name">{label(r)}</strong>
            <span className="small muted">{fmt(r.xp)} XP</span>
            <span className="lb-step" aria-hidden>
              {r.rank}
            </span>
            <span className="sr-only">
              Peringkat {r.rank}, {langName(r.lang)}
            </span>
          </li>
        ))}
      </ol>

      <ol className="lb-list" aria-label="Semua peringkat">
        {rows.slice(3).map((r) => (
          <li key={r.id} className="lb-row" data-me={r.me || undefined} aria-current={r.me ? "true" : undefined}>
            <span className="lb-rank">{r.rank}</span>
            <Avatar row={r} />
            <span className="lb-who">
              <strong className="lb-name">{label(r)}</strong>
              <span className="tiny muted">Belajar {langName(r.lang)}</span>
            </span>
            <span className="lb-xp">{fmt(r.xp)} XP</span>
          </li>
        ))}
      </ol>

      <section className="panel lb-nick">
        <h2>
          <Trophy size={20} aria-hidden /> Namamu di papan
        </h2>
        {editing ? (
          <form
            className="lb-nick-form"
            onSubmit={(e) => {
              e.preventDefault();
              setNick(draft);
              setEditing(false);
            }}
          >
            <label className="sr-only" htmlFor="lb-nick">
              Nama panggilan
            </label>
            <input id="lb-nick" className="exam-input" value={draft} maxLength={NICK_MAX} onChange={(e) => setDraft(e.target.value)} placeholder="Nama panggilan" autoFocus />
            <button type="submit" className="btn btn-primary">
              Simpan
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setEditing(false)}>
              Batal
            </button>
          </form>
        ) : (
          <p className="small">
            Tampil sebagai <strong>{me.name}</strong>
            {!nick && " (nama profil)"}. Pakai nama panggilan, jangan nama lengkap.{" "}
            <button
              type="button"
              className="btn btn-quiet btn-sm"
              onClick={() => {
                setDraft(nick || (me.name === "Kamu" ? "" : me.name));
                setEditing(true);
              }}
            >
              <Pencil size={14} aria-hidden /> Ubah
            </button>
          </p>
        )}
      </section>
    </div>
  );
}

/** Ringkasan kecil untuk kolom kanan dan halaman Progres. */
export function LeaderboardMini() {
  const { me, rows } = useBoard("minggu");
  if (!me) return null;
  return (
    <Link href="/peringkat/" className="lb-mini">
      <Trophy size={22} aria-hidden />
      <span>
        <strong>Peringkat #{me.rank}</strong>
        <span className="tiny muted">
          {fmt(me.xp)} XP minggu ini · {rows.length} pemain
        </span>
      </span>
    </Link>
  );
}
