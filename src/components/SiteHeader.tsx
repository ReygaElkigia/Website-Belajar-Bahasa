"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { SoundMenu } from "./sound/SoundMenu";
import { GameHud } from "./mascot/GameHud";
import { LangPill } from "./LangPill";
import { AccountButton } from "./account/AccountButton";
import { isBare, navItems } from "./AppShell";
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
          <LangPill langs={langs} />
          <GameHud />
          <SoundMenu />
          <ThemeToggle />
          <AccountButton />
        </div>
      </div>
    </header>
  );
}

export function TabBar({ langs }: { langs: LangMeta[] }) {
  const path = usePathname() ?? "/";
  const stored = useCurrentLang();
  const valid = (s: string | null) => (s && langs.some((l) => l.slug === s) ? s : null);
  const slug = valid(slugFromPath(path)) ?? valid(stored);
  if (isBare(path)) return null;
  return (
    <nav className="tabbar" aria-label="Utama (seluler)">
      {navItems(path, slug).map(({ href, label, icon: Icon, on }) => (
        <Link key={label} href={href} aria-current={on ? "page" : undefined}>
          <Icon size={22} strokeWidth={1.75} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}
