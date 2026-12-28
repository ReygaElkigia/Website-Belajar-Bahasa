"use client";

import { useMemo, useState } from "react";
import { Crown, Pencil, Trophy } from "lucide-react";
import { Flag } from "@/components/Flag";
import { useProgress } from "@/lib/progress";
import { useAccount } from "@/lib/account";
import { useCurrentLang } from "@/lib/currentLang";
import { langName } from "@/data/langNames";
import { NICK_MAX, buildBoard, setNick, useNick, useNow, weekXp, type BoardPeriod, type BoardRow } from "@/lib/leaderboard";

/** Papan contoh untuk satu periode, termasuk baris kamu. */
function useBoard(period: BoardPeriod) {
  const p = useProgress();
  const acct = useAccount();
  const lang = useCurrentLang();
  const nick = useNick();
  const now = useNow();
  const name = nick || (acct.account && acct.account.kind !== "guest" ? acct.account.name : "") || "Kamu";
  const xp = period === "minggu" ? (now ? weekXp(p, now) : 0) : p.xp;
  const rows = useMemo(() => (now ? buildBoard(period, now, { name, lang: lang ?? "inggris", xp }) : []), [period, now, name, lang, xp]);
  return { rows, now, me: rows.find((r) => r.me) };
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

/** Papan antar-pemain. Pemain lainnya masih contoh sampai Tutur punya server (lihat lib/leaderboard.ts). */
export function ExampleBoard() {
  const [period, setPeriod] = useState<BoardPeriod>("minggu");
  const { rows, now, me } = useBoard(period);
  const [editing, setEditing] = useState(false);
  const nick = useNick();
  const [draft, setDraft] = useState("");

  if (!now || !me) return null;

  const top = rows.slice(0, 3);
  const podium = [top[1], top[0], top[2]].filter(Boolean);

  return (
    <div className="lb stack">
      <div className="seg lb-seg" role="radiogroup" aria-label="Periode peringkat">
        {(["minggu", "semua"] as BoardPeriod[]).map((x) => (
          <button key={x} type="button" role="radio" aria-checked={period === x} onClick={() => setPeriod(x)}>
            {x === "minggu" ? "Minggu ini" : "Sepanjang waktu"}
          </button>
        ))}
      </div>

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
