"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { BookOpen, ChartColumn, Clapperboard, GraduationCap, House, Layers } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SoundMenu } from "./sound/SoundMenu";
import { GameHud } from "./mascot/GameHud";
import { LangPill } from "./LangPill";
import { AccountButton } from "./account/AccountButton";
import type { LangMeta } from "@/lib/currentLang";

const links = [
  // Beranda sekaligus tempat memilih bahasa (tidak ada lagi halaman Bahasa terpisah).
  { href: "/", label: "Beranda", icon: House },
  { href: "/kamus/", label: "Kamus", icon: BookOpen },
  { href: "/latihan/", label: "Latihan", icon: Layers },
  { href: "/ujian/", label: "Ujian", icon: GraduationCap },
  { href: "/video/", label: "Video", icon: Clapperboard },
  { href: "/progres/", label: "Progres", icon: ChartColumn },
];

function useActive() {
  const path = usePathname() ?? "/";
  // Beranda aktif di "/" dan di halaman setiap bahasa; tautan lain aktif untuk semua halaman di bawahnya.
  return (href: string) => ((href === "/" ? path === "/" || path.startsWith("/bahasa") : path.startsWith(href)) ? "page" : undefined);
}

export function SiteHeader({ langs }: { langs: LangMeta[] }) {
  const active = useActive();
  return (
    <header className="site-header">
      <span className="scroll-progress" aria-hidden />
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Tutur, ke beranda">
          Tutur
          <span className="brand-dot" aria-hidden />
        </Link>
        <nav className="nav" aria-label="Utama">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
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

export function TabBar() {
  const active = useActive();
  return (
    <nav className="tabbar" aria-label="Utama (seluler)">
      {links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-current={active(href)}>
          <Icon size={22} strokeWidth={1.75} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}
