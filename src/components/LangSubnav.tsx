"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpenText, Briefcase, Brush, ChevronLeft, ChevronRight, PenLine, Clapperboard, Compass, Gamepad2, ListOrdered, MessageSquareQuote, Puzzle, Route, Target, Type } from "lucide-react";
import { unitsFor } from "@/data/curriculum";
import { stagesFor } from "@/data/levelPaths";
import { PASS, useProgress } from "@/lib/progress";
import { preloadReadings, speak } from "@/lib/speech";
import type { LangMeta } from "@/lib/currentLang";
import { Flag } from "@/components/Flag";

/**
 * Bilah navigasi di dalam satu bahasa: selalu menunjukkan bahasa yang sedang
 * dipelajari, bagian yang sedang dibuka, dan progres unit.
 */
export function LangSubnav({ lang, accent, pop }: { lang: LangMeta; accent: string; pop: string }) {
  // Bacaan kana bahasa Jepang dimuat lebih awal agar suara pertama sudah benar.
  useEffect(() => preloadReadings(lang.tts), [lang.tts]);
  const path = usePathname() ?? "";
  const progress = useProgress();
  const base = `/bahasa/${lang.slug}/`;
  const units = unitsFor(lang.slug);
  const rest = path.startsWith(base) ? path.slice(base.length).replace(/\/$/, "") : "";
  const unitIdx = units.findIndex((u) => u.id === rest.split("/")[0]);
  const done = units.filter((u) => (progress.done[lang.slug]?.[u.id] ?? 0) >= PASS).length;
  const scroller = useRef<HTMLDivElement>(null);
  // Sisi mana yang masih menyimpan tab tersembunyi; dipakai untuk panah dan efek pudar.
  const [more, setMore] = useState({ left: false, right: false });
  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setMore((m) => (m.left === left && m.right === right ? m : { left, right }));
  }, []);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);
  const nudge = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * Math.max(160, (scroller.current?.clientWidth ?? 0) * 0.6), behavior: "smooth" });

  const items = [
    { href: `${base}jalur/`, label: "Jalur", icon: Route, on: rest === "jalur" || rest === "pelajaran" },
    ...(stagesFor(lang.slug).length ? [{ href: `${base}tingkat/`, label: "Per tingkat", icon: Target, on: rest === "tingkat" || rest.startsWith("tingkat/") }] : []),
    { href: base, label: "Tentang", icon: Compass, on: rest === "" },
    { href: `${base}huruf/`, label: "Huruf", icon: Type, on: rest === "huruf" || rest.startsWith("huruf/") },
    ...(lang.slug === "jepang" ? [{ href: `${base}kanji/`, label: "Kanji", icon: Brush, on: rest === "kanji" || rest.startsWith("kanji/") }] : []),
    { href: `${base}${units[0].id}/`, label: "Unit", icon: ListOrdered, on: unitIdx >= 0 },
    { href: `${base}tata-bahasa/`, label: "Tata bahasa", icon: Puzzle, on: rest === "tata-bahasa" || rest.startsWith("tata-bahasa/") },
    { href: `${base}bacaan/`, label: "Bacaan", icon: BookOpenText, on: rest === "bacaan" },
    { href: `${base}kalimat/`, label: "Kalimat", icon: MessageSquareQuote, on: rest === "kalimat" },
    { href: `${base}game/`, label: "Game", icon: Gamepad2, on: rest === "game" },
    { href: `${base}menulis/`, label: "Menulis", icon: PenLine, on: rest === "menulis" },
    { href: `${base}kerja/`, label: "Kerja", icon: Briefcase, on: rest === "kerja" },
    { href: `${base}tonton/`, label: "Tonton", icon: Clapperboard, on: rest === "tonton" },
  ];

  // Geser tab aktif ke tengah pada layar sempit.
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>("[aria-current='page']");
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [rest]);

  return (
    <nav className="lang-subnav" aria-label={`Bagian bahasa ${lang.name}`} style={{ "--lp": accent, "--lp-pop": pop } as React.CSSProperties}>
      <div className="wrap lang-subnav-inner">
        <button type="button" className="lang-subnav-id" onClick={() => speak(lang.native, lang.tts)} title={`Dengarkan: ${lang.native}`}>
          <Flag slug={lang.slug} size={32} />
          <span className="lang-subnav-name">
            <span className="tiny">Bahasa</span>
            <strong>{lang.name}</strong>
          </span>
          <span className="sr-only">, dengarkan nama bahasanya</span>
        </button>
        <div className="lang-subnav-scroll" data-left={more.left || undefined} data-right={more.right || undefined}>
          {more.left && (
            <button type="button" className="lang-subnav-arrow" data-side="left" onClick={() => nudge(-1)} aria-label="Tampilkan bagian sebelumnya">
              <ChevronLeft size={18} strokeWidth={2.5} aria-hidden />
            </button>
          )}
          <div className="lang-subnav-tabs" ref={scroller} onScroll={measure}>
            {items.map(({ href, label, icon: Icon, on }) => (
              <Link key={label} href={href} aria-current={on ? "page" : undefined}>
                <Icon size={16} strokeWidth={2} aria-hidden />
                {label}
                {label === "Unit" && unitIdx >= 0 && <span className="lang-subnav-count">{unitIdx + 1}/{units.length}</span>}
              </Link>
            ))}
          </div>
          {more.right && (
            <button type="button" className="lang-subnav-arrow" data-side="right" onClick={() => nudge(1)} aria-label="Tampilkan bagian berikutnya">
              <ChevronRight size={18} strokeWidth={2.5} aria-hidden />
            </button>
          )}
        </div>
        <div className="lang-subnav-progress" title={`${done} dari ${units.length} unit selesai`}>
          <span className="lang-subnav-dots" aria-hidden>
            {units.map((u, i) => (
              <i key={u.id} data-done={(progress.done[lang.slug]?.[u.id] ?? 0) >= PASS || undefined} data-here={i === unitIdx || undefined} />
            ))}
          </span>
          <span className="tiny">
            {done}/{units.length}
          </span>
        </div>
      </div>
    </nav>
  );
}
