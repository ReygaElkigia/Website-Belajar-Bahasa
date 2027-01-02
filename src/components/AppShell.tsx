"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookOpen, ChartColumn, Ellipsis, Flame, Gamepad2, GraduationCap, Heart, House, Languages, Layers, MessageCircle, Play, Route, Shield, UserRound, Zap } from "lucide-react";
import { slugFromPath, useCurrentLang, type LangMeta } from "@/lib/currentLang";
import { heartsNow, MAX_HEARTS, PASS, streak, today, useProgress } from "@/lib/progress";
import { isPremium, useAccount } from "@/lib/account";
import { unitsFor } from "@/data/curriculum";
import { themeFor } from "@/data/themes";
import { UnitIcon } from "@/components/UnitIcon";
import { LangPill } from "./LangPill";
import { ThemeToggle } from "./ThemeToggle";
import { SoundMenu } from "./sound/SoundMenu";
import { RaceMini } from "@/components/balapan/RaceMini";
import { SearchButton } from "./search/QuickSearchHost";
import { useGlide } from "@/lib/useGlide";

/** Halaman yang tampil tanpa navigasi samping (halaman awal punya tata letaknya sendiri). */
export const BARE = ["/mulai"];

/** Halaman masuk tampil tanpa navigasi, pemilih bahasa, atau statistik: masuk dulu, baru belajar. */
export const isBare = (path: string) => BARE.some((p) => path.startsWith(p));

/** Bahasa yang sedang dipelajari: dari alamat halaman, atau pilihan terakhir. */
function useLang(langs: LangMeta[]) {
  const path = usePathname() ?? "/";
  const stored = useCurrentLang();
  const valid = (s: string | null) => (s && langs.some((l) => l.slug === s) ? s : null);
  const slug = valid(slugFromPath(path)) ?? valid(stored);
  return { path, lang: langs.find((l) => l.slug === slug) ?? null };
}

export const MORE_PATHS = ["/peringkat", "/video", "/tuu", "/kredit", "/kontak", "/syarat", "/privasi", "/pengembalian-dana"];

/** Pintasan Tanya jawab dengan Ikana: langsung ke bahasa yang dipilih, atau ke pemilih bahasa. */
export const chatHref = (slug: string | null | undefined) => (slug ? `/bahasa/${slug}/tanya-jawab/` : "/tanya-jawab/");

/**
 * Menu utama mengikuti bahasa yang dipilih: Ujian, Latihan, dan Kamus hanya
 * menampilkan bahasa itu. Tanpa bahasa terpilih, menu membuka daftar semua bahasa.
 */
export function navItems(path: string, slug: string | null) {
  const inLang = path.startsWith("/bahasa/");
  const huruf = /^\/bahasa\/[^/]+\/(huruf|kanji)(\/|$)/.test(path);
  const ujian = /^\/bahasa\/[^/]+\/ujian(\/|$)/.test(path) || path.startsWith("/ujian");
  const game = /^\/bahasa\/[^/]+\/game(\/|$)/.test(path);
  const chat = /^\/bahasa\/[^/]+\/tanya-jawab(\/|$)/.test(path) || path.startsWith("/tanya-jawab");
  const q = slug ? `?bahasa=${slug}` : "";
  return [
    { href: "/", label: "Beranda", icon: House, tone: "home", on: path === "/" },
    { href: slug ? `/bahasa/${slug}/jalur/` : "/#bahasa", label: "Belajar", icon: Route, tone: "learn", on: inLang && !huruf && !ujian && !game && !chat },
    { href: slug ? `/bahasa/${slug}/huruf/` : "/#bahasa", label: "Huruf", icon: Languages, tone: "script", on: huruf },
    { href: `/latihan/${q}`, label: "Latihan", icon: Layers, tone: "practice", on: path.startsWith("/latihan") },
    { href: chatHref(slug), label: "Ngobrol", title: "Ngobrol dengan Ikana", icon: MessageCircle, tone: "chat", on: chat },
    { href: slug ? `/bahasa/${slug}/ujian/` : "/ujian/", label: "Ujian", icon: GraduationCap, tone: "exam", on: ujian },
    { href: `/kamus/${q}`, label: "Kamus", icon: BookOpen, tone: "dict", on: path.startsWith("/kamus") },
    { href: slug ? `/bahasa/${slug}/game/` : "/#bahasa", label: "Mini game", short: "Game", icon: Gamepad2, tone: "game", on: game },
    { href: "/progres/", label: "Progres", icon: ChartColumn, tone: "progress", on: path.startsWith("/progres") },
  ];
}

/** Navigasi utama di sisi kiri layar lebar, seperti aplikasi belajar pada umumnya. */
export function SideNav({ langs }: { langs: LangMeta[] }) {
  const { path, lang } = useLang(langs);
  const acct = useAccount();
  const [more, setMore] = useState(false);
  const box = useRef<HTMLLIElement>(null);
  const list = useGlide<HTMLUListElement>(path);

  useEffect(() => setMore(false), [path]);
  useEffect(() => {
    if (!more) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof PointerEvent && box.current?.contains(e.target as Node)) return;
      setMore(false);
    };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", close);
    };
  }, [more]);

  if (BARE.some((p) => path.startsWith(p))) return null;
  const profileOn = path.startsWith("/langganan");
  const moreOn = MORE_PATHS.some((p) => path.startsWith(p));

  return (
    <nav className="side-nav" aria-label="Utama" style={lang ? ({ "--accent-bahasa": themeFor(lang.slug).accent } as React.CSSProperties) : undefined}>
      <div className="side-top">
        <Link href="/" className="brand side-brand" aria-label="Tutur, ke beranda">
          <span className="side-brand-mark" aria-hidden>
            T
          </span>
          <span className="side-label">Tutur</span>
        </Link>
        <SearchButton />
      </div>
      <ul className="side-list" ref={list}>
        <li className="glide" role="presentation" aria-hidden />
        {navItems(path, lang?.slug ?? null).map(({ href, label, title, icon: Icon, tone, on }) => (
          <li key={label}>
            <Link href={href} className="side-item" data-tone={tone} aria-current={on ? "page" : undefined} title={title ?? label}>
              <span className="side-ico" aria-hidden>
                <Icon size={22} strokeWidth={2.25} />
              </span>
              <span className="side-label">{label}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={acct.account ? "/langganan/" : "/mulai/"}
            className="side-item"
            data-tone="profile"
            aria-current={profileOn ? "page" : undefined}
            title="Profil"
          >
            <span className="side-ico" aria-hidden>
              {acct.account ? <span className="side-avatar">{acct.account.name.charAt(0).toUpperCase()}</span> : <UserRound size={22} strokeWidth={2.25} />}
            </span>
            <span className="side-label">Profil</span>
          </Link>
        </li>
        <li className="side-more" ref={box}>
          <button
            type="button"
            className="side-item"
            data-tone="more"
            aria-expanded={more}
            aria-controls="side-more-menu"
            data-on={moreOn || undefined}
            onClick={() => setMore((v) => !v)}
            title="Lainnya"
          >
            <span className="side-ico" aria-hidden>
              <Ellipsis size={22} strokeWidth={2.5} />
            </span>
            <span className="side-label">Lainnya</span>
          </button>
          {more && (
            <div className="side-more-menu panel" id="side-more-menu">
              <Link href="/peringkat/">Balapan mingguan</Link>
              <Link href="/video/">Video pilihan</Link>
              <Link href="/tuu/">Kenalan dengan Ikana</Link>
              <Link href="/langganan/">{isPremium(acct) ? "Langganan Premium" : "Coba Premium"}</Link>
              <hr />
              <Link href="/kredit/">Kredit</Link>
              <Link href="/kontak/">Kontak</Link>
              <Link href="/syarat/">Syarat dan ketentuan</Link>
              <Link href="/privasi/">Privasi</Link>
            </div>
          )}
        </li>
      </ul>
      <div className="side-tools">
        <ThemeToggle />
        <SoundMenu />
      </div>
    </nav>
  );
}

/** Kolom kanan: bahasa dan statistik, target harian, lanjut belajar, dan akun. */
export function SideRail({ langs }: { langs: LangMeta[] }) {
  const { path, lang } = useLang(langs);
  const p = useProgress();
  const acct = useAccount();
  const [now, setNow] = useState(0);
  useEffect(() => setNow(Date.now()), [p]);

  if (BARE.some((x) => path.startsWith(x))) return null;
  const todayXp = p.xpDays[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((todayXp / p.goal) * 100));
  const run = streak(p.days, p.frozen);
  const hearts = now ? heartsNow(p, now).n : MAX_HEARTS;
  const units = lang ? unitsFor(lang.slug) : [];
  const done = lang ? units.filter((u) => (p.done[lang.slug]?.[u.id] ?? 0) >= PASS).length : 0;
  const next = lang ? (units.find((u) => (p.done[lang.slug]?.[u.id] ?? 0) < PASS) ?? units[units.length - 1]) : null;
  const t = lang ? themeFor(lang.slug) : null;

  return (
    <aside className="side-rail" aria-label="Ringkasan belajar">
      <div className="rail-stats">
        <LangPill langs={langs} />
        <Link
          href="/progres/#perisai"
          className="rail-stat"
          data-k="streak"
          data-on={run > 0 || undefined}
          title={`Runtunan ${run} hari${p.shields ? `, ${p.shields} perisai runtunan` : ""}`}
        >
          <Flame size={22} strokeWidth={2.25} aria-hidden />
          <b>{run}</b>
          <span className="sr-only">hari runtunan{p.shields ? `, ${p.shields} perisai` : ""}</span>
          {p.shields > 0 && (
            <span className="rail-shield" aria-hidden>
              <Shield size={10} strokeWidth={3} />
              {p.shields}
            </span>
          )}
        </Link>
        <Link href="/progres/" className="rail-stat" data-k="xp" title={`${p.xp} XP total`}>
          <Zap size={22} strokeWidth={2.25} aria-hidden />
          <b>{p.xp}</b>
          <span className="sr-only">XP</span>
        </Link>
        <span className="rail-stat" data-k="hearts" title={p.relaxed ? "Mode santai: hati tak terbatas" : `${hearts} dari ${MAX_HEARTS} hati`}>
          <Heart size={22} strokeWidth={2.25} aria-hidden />
          <b>{p.relaxed ? "∞" : hearts}</b>
          <span className="sr-only">hati</span>
        </span>
      </div>

      {lang && next && t && !path.startsWith(`/bahasa/${lang.slug}/jalur`) ? (
        <section className="rail-card" style={{ "--lp": t.accent } as React.CSSProperties}>
          <h2>Lanjutkan bahasa {lang.name}</h2>
          <div className="rail-unit">
            <span className="unit-badge" aria-hidden>
              <UnitIcon id={next.id} size={18} />
            </span>
            <span>
              <strong>
                Unit {units.findIndex((u) => u.id === next.id) + 1}: {next.title}
              </strong>
              <span className="tiny muted">
                {done} dari {units.length} unit selesai
              </span>
            </span>
          </div>
          <Link className="btn btn-primary rail-cta" href={`/bahasa/${lang.slug}/jalur/`}>
            <Play size={16} aria-hidden /> Lanjutkan
          </Link>
        </section>
      ) : lang ? null : (
        <section className="rail-card">
          <h2>Mau belajar bahasa apa?</h2>
          <p className="small muted">Pilih satu dari 12 bahasa. Pelajaran pertamanya cuma lima menit.</p>
          <Link className="btn btn-primary rail-cta" href="/#bahasa">
            Pilih bahasa
          </Link>
        </section>
      )}

      <section className="rail-card">
        <div className="rail-head">
          <h2>Target harian</h2>
          <Link href="/progres/" className="rail-link">
            Lihat semua
          </Link>
        </div>
        <div className="rail-quest">
          <Zap size={30} className="rail-quest-ico" aria-hidden />
          <div>
            <strong>Dapatkan {p.goal} XP</strong>
            <span className="rail-bar" role="progressbar" aria-valuemin={0} aria-valuemax={p.goal} aria-valuenow={Math.min(todayXp, p.goal)} aria-label="XP hari ini">
              <i style={{ width: `${goalPct}%` }} />
              <em>
                {Math.min(todayXp, p.goal)} / {p.goal}
              </em>
            </span>
          </div>
        </div>
      </section>

      <section className="rail-card">
        <div className="rail-head">
          <h2>Balapan mingguan</h2>
          <Link href="/peringkat/" className="rail-link">
            Lihat
          </Link>
        </div>
        <RaceMini />
      </section>

      {acct.ready && (!acct.account || acct.account.kind === "guest") ? (
        <section className="rail-card">
          <h2>Buat profil biar progresmu tersimpan</h2>
          <div className="rail-actions">
            <Link className="btn btn-primary" href="/mulai/">
              Buat profil
            </Link>
            <Link className="btn" href="/mulai/">
              Masuk
            </Link>
          </div>
        </section>
      ) : acct.ready && !isPremium(acct) ? (
        <section className="rail-card rail-premium">
          <h2>Coba Premium</h2>
          <p className="small muted">Buka tingkat B1 sampai C2 dan semua latihan ujian.</p>
          <Link className="btn rail-cta" href="/langganan/">
            Lihat paket
          </Link>
        </section>
      ) : null}

      <nav className="rail-foot" aria-label="Tentang Tutur">
        <Link href="/tuu/">Ikana</Link>
        <Link href="/kredit/">Kredit</Link>
        <Link href="/kontak/">Kontak</Link>
        <Link href="/syarat/">Syarat</Link>
        <Link href="/privasi/">Privasi</Link>
      </nav>
    </aside>
  );
}
