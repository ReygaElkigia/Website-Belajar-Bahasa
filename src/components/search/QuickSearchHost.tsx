"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { isBare } from "@/components/AppShell";
import type { LangMeta } from "@/lib/currentLang";

const QuickSearch = dynamic(() => import("./QuickSearch").then((m) => m.QuickSearch), { ssr: false });

const OPEN = "tutur:cari";

/** Buka pencarian cepat dari mana saja. */
export const openQuickSearch = () => window.dispatchEvent(new Event(OPEN));

/**
 * Pintu pencarian cepat: Ctrl+K (atau Cmd+K) dan tombol Cari. Kotak pencarian
 * dan datanya baru diunduh saat pertama kali dibuka.
 */
export function QuickSearchHost({ langs }: { langs: LangMeta[] }) {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const bare = isBare(path);

  useEffect(() => {
    // Di tengah pelajaran, ujian, permainan, atau di halaman masuk, pencarian tidak menyela.
    const allowed = () => !bare && !["lesson", "exam", "minigame"].some((k) => k in document.body.dataset);
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || !allowed()) return;
      e.preventDefault();
      setOpen((v) => !v);
    };
    const onOpen = () => {
      if (allowed()) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN, onOpen);
    };
  }, [bare]);

  return open ? <QuickSearch langs={langs} path={path} onClose={() => setOpen(false)} /> : null;
}

export function SearchButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={`icon-btn search-btn ${className}`} onClick={openQuickSearch} aria-label="Cari di Tutur" aria-keyshortcuts="Control+K" title="Cari (Ctrl K)">
      <Search size={20} strokeWidth={2.25} aria-hidden />
    </button>
  );
}
