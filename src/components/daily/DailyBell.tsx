"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { AlarmClock, Bell, BellRing, Check, ChevronRight } from "lucide-react";
import { Flag } from "@/components/Flag";
import { useAccount } from "@/lib/account";
import { useProfile } from "@/lib/profile";
import { DAILY_TASKS, dailyToday, useDaily } from "@/lib/daily";
import type { LangMeta } from "@/lib/currentLang";

/** Sisa waktu sampai tengah malam, mis. "5 jam 12 menit". */
function untilMidnight(now: Date) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const min = Math.max(1, Math.ceil((end.getTime() - now.getTime()) / 60_000));
  const h = Math.floor(min / 60);
  const m = min % 60;
  return { text: h ? `${h} jam ${m} menit` : `${m} menit`, min };
}

/**
 * Lonceng di header: tanda merah berisi jumlah kalimat tugas harian yang belum dikerjakan,
 * bergoyang sampai semuanya tuntas. Menu kecilnya berisi hitung mundur ke pergantian hari
 * dan tautan ke tugas tiap bahasa.
 */
export function DailyBell({ langs }: { langs: LangMeta[] }) {
  const acct = useAccount();
  const profile = useProfile();
  const store = useDaily();
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  if (!now || !acct.account) return null;

  // Bahasa utama dari perkenalan, lalu bahasa lain yang tugas hariannya pernah dikerjakan.
  const main = profile && !profile.skipped ? profile.lang : undefined;
  const slugs = [...new Set([main, ...Object.keys(store)])].filter((s): s is string => !!s && langs.some((l) => l.slug === s));
  if (!slugs.length) return null;

  const rows = slugs.map((slug) => {
    const st = dailyToday(store[slug]);
    const done = Math.min(DAILY_TASKS, st.results.length);
    return { slug, name: langs.find((l) => l.slug === slug)!.name, done, left: DAILY_TASKS - done };
  });
  const left = rows.reduce((n, r) => n + r.left, 0);
  const urgent = left > 0;
  const time = untilMidnight(now);
  const first = rows.find((r) => r.left > 0);
  const Icon = urgent ? BellRing : Bell;
  const label = urgent ? `Tugas harian: ${left} kalimat belum dikerjakan` : "Tugas harian hari ini sudah tuntas";

  return (
    <div className="daily-bell-wrap" ref={wrap}>
      <button
        type="button"
        className="icon-btn daily-bell"
        data-urgent={urgent || undefined}
        data-late={urgent && time.min <= 180 ? "" : undefined}
        aria-expanded={open}
        aria-controls="daily-bell-menu"
        aria-label={label}
        title={label}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon size={20} strokeWidth={1.9} aria-hidden />
        {urgent ? (
          <span className="daily-bell-badge" aria-hidden>
            {left > 9 ? "9+" : left}
          </span>
        ) : (
          <span className="daily-bell-ok" aria-hidden>
            <Check size={10} strokeWidth={3.5} />
          </span>
        )}
      </button>
      {open && (
        <div className="daily-bell-menu panel" id="daily-bell-menu" role="dialog" aria-label="Notifikasi tugas harian">
          {urgent ? (
            <div className="daily-bell-alert">
              <span className="daily-bell-alert-icon" aria-hidden>
                <AlarmClock size={20} />
              </span>
              <span>
                <strong>Tugas harian belum selesai!</strong>
                <span className="small">
                  Masih {left} kalimat lagi. Hari berganti dalam <b>{time.text}</b>, kerjakan sebelum itu.
                </span>
              </span>
            </div>
          ) : (
            <div className="daily-bell-alert" data-ok>
              <span className="daily-bell-alert-icon" aria-hidden>
                <Check size={20} />
              </span>
              <span>
                <strong>Semua tugas hari ini tuntas</strong>
                <span className="small">Tugas baru muncul dalam {time.text}.</span>
              </span>
            </div>
          )}
          <ul className="daily-bell-list">
            {rows.map((r) => (
              <li key={r.slug}>
                <Link href={`/bahasa/${r.slug}/harian/`} className="daily-bell-row" data-done={!r.left || undefined} onClick={() => setOpen(false)}>
                  <Flag slug={r.slug} size={26} />
                  <span className="daily-bell-row-body">
                    <strong>{r.name}</strong>
                    <span className="tiny muted">{r.left ? `${r.done}/${DAILY_TASKS} selesai · sisa ${r.left}` : `${DAILY_TASKS}/${DAILY_TASKS} selesai`}</span>
                  </span>
                  {r.left ? <ChevronRight size={16} aria-hidden /> : <Check size={16} aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
          {first && (
            <Link href={`/bahasa/${first.slug}/harian/`} className="btn btn-primary btn-sm daily-bell-go" onClick={() => setOpen(false)}>
              Kerjakan sekarang
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
