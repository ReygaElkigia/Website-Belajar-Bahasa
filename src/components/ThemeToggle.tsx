"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { tuu } from "@/lib/companion";

export function ThemeToggle({ labeled = false }: { labeled?: boolean }) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    tuu({ type: "theme", dark: next });
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#10141c" : "#f5f7fb");
    try {
      localStorage.setItem("tutur:theme", next ? "dark" : "light");
    } catch {
      /* abaikan */
    }
  };

  return (
    <button
      type="button"
      className={labeled ? "theme-btn more-row" : "theme-btn icon-btn"}
      onClick={toggle}
      aria-label={labeled ? undefined : dark ? "Pakai tema terang" : "Pakai tema gelap"}
      title={labeled ? undefined : dark ? "Tema terang" : "Tema gelap"}
    >
      {dark ? <Sun size={20} strokeWidth={1.75} aria-hidden /> : <Moon size={20} strokeWidth={1.75} aria-hidden />}
      {labeled && <span>{dark ? "Pakai tema terang" : "Pakai tema gelap"}</span>}
    </button>
  );
}
