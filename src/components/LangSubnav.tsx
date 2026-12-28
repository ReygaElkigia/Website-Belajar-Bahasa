"use client";

import { calm } from "@/components/lesson/lessonFx";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpenText, ChevronLeft, ChevronRight, Library, PenLine, Route } from "lucide-react";
import { unitsFor } from "@/data/curriculum";
import { stagesFor } from "@/data/levelPaths";
import { isWritingSlug } from "@/data/writingSlugs";
import { PASS, useProgress } from "@/lib/progress";
import { useActiveStage } from "@/lib/stageChoice";
import { preloadReadings, speak } from "@/lib/speech";
import type { LangMeta } from "@/lib/currentLang";
import { Flag } from "@/components/Flag";
import { useTrack } from "@/lib/trackMode";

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
  const nudge = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * Math.max(160, (scroller.current?.clientWidth ?? 0) * 0.6), behavior: calm() ? "auto" : "smooth" });

  // Pintu utama: belajar berurutan (Jalur), membaca (Buku pelajaran), latihan menulis huruf
  // (hanya bahasa beraksara goresan), dan rujukan (Pustaka).
  // Huruf, Ujian, dan Mini game sudah ada di menu utama, jadi tidak diulang di sini.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stages = stagesFor(lang.slug);
  const [mode] = useTrack(lang.slug);
  const { stage } = useActiveStage(lang.slug, units, stages, progress, mounted, mode);
  const first = rest.split("/")[0];
  const LIBRARY = ["", "pustaka", "huruf", "kanji", "tata-bahasa", "bacaan", "kalimat", "menulis", "kerja", "tonton"];
  const writing = /^huruf\/(buku|tulis)(\/|$)/.test(rest);
  const items: { href: string; label: string; short?: string; icon: typeof Route; on: boolean }[] = [
    { href: `${base}jalur/`, label: "Jalur", icon: Route, on: first === "jalur" || first === "pelajaran" || first === "penempatan" || unitIdx >= 0 },
    ...(stages.length
      ? [{ href: stage ? `${base}tingkat/${stage.id}/` : `${base}tingkat/`, label: "Buku pelajaran", short: "Buku", icon: BookOpenText, on: first === "tingkat" }]
      : []),
    ...(isWritingSlug(lang.slug)
      ? [{ href: `${base}huruf/buku/`, label: "Latihan menulis", short: "Menulis", icon: PenLine, on: writing }]
      : []),
    { href: `${base}pustaka/`, label: "Pustaka", icon: Library, on: LIBRARY.includes(first) && !writing },
  ];

  // Geser tab aktif ke tengah pada layar sempit.
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>("[aria-current='page']");
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: calm() ? "auto" : "smooth" });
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
          <div className="lang-subnav-tabs" ref={scroller} onScroll={measure} data-count={items.length}>
            {items.map(({ href, label, short, icon: Icon, on }) => (
              <Link key={label} href={href} aria-current={on ? "page" : undefined}>
                <Icon size={16} strokeWidth={2} aria-hidden />
                {short ? (
                  <>
                    <span className="lang-subnav-long">{label}</span>
                    <span className="lang-subnav-short">{short}</span>
                  </>
                ) : (
                  label
                )}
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
