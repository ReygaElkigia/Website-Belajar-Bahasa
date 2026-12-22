"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Clapperboard, Crown, Ellipsis, Music, Search, Sparkles, Trophy, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SoundControls, SoundMenu } from "./sound/SoundMenu";
import { GameHud } from "./mascot/GameHud";
import { LangPill } from "./LangPill";
import { AccountButton } from "./account/AccountButton";
import { DailyBell } from "./daily/DailyBell";
import { isBare, MORE_PATHS, navItems } from "./AppShell";
import { openQuickSearch, SearchButton } from "./search/QuickSearchHost";
import { useGlide } from "@/lib/useGlide";
import { isPremium, useAccount } from "@/lib/account";
import { slugFromPath, useCurrentLang, type LangMeta } from "@/lib/currentLang";

/**
 * Kepala situs untuk layar yang belum muat kolom kanan. Di layar lebar,
 * navigasi pindah ke sisi kiri dan statistik ke kolom kanan.
 */
export function SiteHeader({ langs }: { langs: LangMeta[] }) {
  const path = usePathname() ?? "/";
  if (isBare(path)) return null;
  return (
    <header className="site-header">
      <span className="scroll-progress" aria-hidden />
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Tutur, ke beranda">
          Tutur
          <span className="brand-dot" aria-hidden />
        </Link>
        <div className="header-end">
          <SearchButton />
          <LangPill langs={langs} />
          <DailyBell langs={langs} />
          <GameHud />
          <SoundMenu />
          <ThemeToggle />
          <AccountButton />
        </div>
      </div>
    </header>
  );
}

/** Tujuan yang di ponsel pindah ke lembar "Lainnya" agar bilah bawah cukup enam tombol. */
const IN_MORE = ["Huruf", "Ngobrol", "Mini game", "Progres"];

/**
 * Bilah bawah ponsel: Beranda, empat tujuan utama, dan "Lainnya". Huruf, Progres, video,
 * tema, dan suara ada di lembar "Lainnya" (Progres juga lewat lingkaran level di header).
 */
export function TabBar({ langs }: { langs: LangMeta[] }) {
  const path = usePathname() ?? "/";
  const stored = useCurrentLang();
  const valid = (s: string | null) => (s && langs.some((l) => l.slug === s) ? s : null);
  const slug = valid(slugFromPath(path)) ?? valid(stored);
  const [more, setMore] = useState(false);
  const moreBtn = useRef<HTMLButtonElement>(null);
  const bar = useGlide<HTMLElement>(path);
  useEffect(() => setMore(false), [path]);
  if (isBare(path)) return null;

  const items = navItems(path, slug);
  const main = items.filter((it) => !IN_MORE.includes(it.label));
  const extra = items.filter((it) => IN_MORE.includes(it.label));
  const moreOn = extra.some((it) => it.on) || MORE_PATHS.some((p) => path.startsWith(p));
  const close = () => {
    setMore(false);
    moreBtn.current?.focus();
  };

  return (
    <>
      <nav className="tabbar" aria-label="Utama (seluler)" ref={bar}>
        <span className="glide" aria-hidden />
        {main.map(({ href, label, icon: Icon, on }) => (
          <Link key={label} href={href} aria-current={on ? "page" : undefined}>
            <Icon size={22} strokeWidth={1.75} aria-hidden />
            {label}
          </Link>
        ))}
        <button
          ref={moreBtn}
          type="button"
          className="tabbar-more"
          aria-expanded={more}
          aria-haspopup="dialog"
          data-on={moreOn || undefined}
          onClick={() => setMore((v) => !v)}
        >
          <Ellipsis size={22} strokeWidth={1.75} aria-hidden />
          Lainnya
        </button>
      </nav>
      {more && <MoreSheet extra={extra} onClose={close} />}
    </>
  );
}

function MoreSheet({ extra, onClose }: { extra: ReturnType<typeof navItems>; onClose: () => void }) {
  const acct = useAccount();
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", esc);
    document.documentElement.dataset.sheet = "";
    return () => {
      document.removeEventListener("keydown", esc);
      delete document.documentElement.dataset.sheet;
    };
  }, [onClose]);

  const tiles = [
    ...extra.map(({ href, label, short, icon }) => ({ href, label: short ?? label, icon })),
    { href: "/peringkat/", label: "Peringkat", icon: Trophy },
    { href: "/video/", label: "Video", icon: Clapperboard },
    { href: "/tuu/", label: "Ikana", icon: Sparkles },
  ];

  return createPortal(
    <div className="more-sheet-backdrop" onClick={onClose}>
      <div className="more-sheet" role="dialog" aria-modal="true" aria-labelledby="more-sheet-title" onClick={(e) => e.stopPropagation()}>
        <span className="more-sheet-grip" aria-hidden />
        <div className="more-sheet-head">
          <h2 id="more-sheet-title">Lainnya</h2>
          <button ref={closeBtn} type="button" className="icon-btn" aria-label="Tutup" onClick={onClose}>
            <X size={20} aria-hidden />
          </button>
        </div>

        <button
          type="button"
          className="more-search"
          onClick={() => {
            onClose();
            openQuickSearch();
          }}
        >
          <Search size={20} aria-hidden />
          Cari halaman, kata, atau ujian
        </button>

        <nav className="more-tiles" aria-label="Halaman lain">
          {tiles.map(({ href, label, icon: Icon }) => (
            <Link key={label} href={href} onClick={onClose}>
              <span className="more-tile-ico" aria-hidden>
                <Icon size={22} strokeWidth={2} />
              </span>
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/langganan/" className="more-row" onClick={onClose}>
          <Crown size={20} strokeWidth={1.75} aria-hidden />
          <span>{isPremium(acct) ? "Langganan Premium" : "Coba Premium"}</span>
        </Link>
        <ThemeToggle labeled />

        <details className="more-sound">
          <summary className="more-row">
            <Music size={20} strokeWidth={1.75} aria-hidden />
            <span>Pengaturan suara</span>
            <ChevronDown size={18} className="more-row-end" aria-hidden />
          </summary>
          <div className="more-sound-body">
            <SoundControls />
          </div>
        </details>

        <nav className="more-foot" aria-label="Tentang Tutur">
          <Link href="/kredit/" onClick={onClose}>
            Kredit
          </Link>
          <Link href="/kontak/" onClick={onClose}>
            Kontak
          </Link>
          <Link href="/syarat/" onClick={onClose}>
            Syarat
          </Link>
          <Link href="/privasi/" onClick={onClose}>
            Privasi
          </Link>
        </nav>
      </div>
    </div>,
    document.body,
  );
}
