"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Volume2 } from "lucide-react";
import Link from "@/components/Link";
import { ChallengeMeter, formatSpeakers } from "@/components/LangMeta";
import type { LangSummary } from "@/components/LanguageIndex";
import { PLACES } from "@/data/landShapes";
import { themeFor, themeVars } from "@/data/themes";
import { useCurrentLang } from "@/lib/currentLang";
import { kmFromJakarta } from "@/lib/globe";
import { unitsDone, useProgress } from "@/lib/progress";
import { useSay } from "@/lib/useSay";
import { Globe } from "./Globe";

export interface GlobeLang extends LangSummary {
  dir: "ltr" | "rtl";
  /** Kata "halo" dalam bahasa ini. */
  hello: string;
  roman?: string;
}

/** Bola dunia di beranda, dengan sapaan dan pintu ke jalur belajar tiap bahasa. */
export function LanguageGlobe({ items: all }: { items: GlobeLang[] }) {
  const items = useMemo(() => all.filter((l) => PLACES[l.slug]), [all]);
  const stored = useCurrentLang();
  const progress = useProgress();
  const [slug, setSlug] = useState("jepang");
  const [speaking, say] = useSay();
  const picked = useRef(false);

  // Pengguna lama melihat bahasanya sendiri lebih dulu.
  useEffect(() => {
    if (!picked.current && stored && items.some((l) => l.slug === stored)) setSlug(stored);
  }, [stored, items]);

  const pick = (l: GlobeLang) => {
    picked.current = true;
    setSlug(l.slug);
    say(l.hello, l.tts);
  };

  const idx = Math.max(0, items.findIndex((l) => l.slug === slug));
  const l = items[idx];
  const started = unitsDone(progress, l.slug).length > 0;
  const step = (d: number) => pick(items[(idx + d + items.length) % items.length]);

  return (
    <div className="globe" style={themeVars(themeFor(l.slug))}>
      <Globe items={items} slug={l.slug} onPick={(id) => pick(items.find((x) => x.slug === id)!)} />

      <div className="globe-info">
        <div key={l.slug} className="globe-card" aria-live="polite">
          <p className="globe-place">
            <MapPin size={16} aria-hidden /> {PLACES[l.slug].city}, {kmFromJakarta(PLACES[l.slug].at)} km dari Jakarta
          </p>
          <div className="globe-hello">
            <strong lang={l.tts} dir={l.dir}>
              {l.hello}
            </strong>
            <button type="button" className="speak speak-lg" data-playing={speaking} onClick={() => say(l.hello, l.tts)} aria-label={`Dengarkan ${l.hello}`}>
              <Volume2 size={24} strokeWidth={2} aria-hidden />
            </button>
          </div>
          <p className="globe-name">
            {l.roman && <i>{l.roman}. </i>}
            Halo dalam bahasa {l.name}.
          </p>
          <p className="globe-facts small muted">
            <span>{l.script}</span>
            <span>{formatSpeakers(l.speakers)} penutur</span>
            <ChallengeMeter level={l.challenge} label={l.challengeLabel} />
          </p>
        </div>
        <div className="globe-actions">
          <Link className="btn btn-primary" href={`/bahasa/${l.slug}/jalur/`}>
            {started ? "Lanjutkan" : "Mulai"} bahasa {l.name}
            <ArrowRight size={18} aria-hidden />
          </Link>
          <span className="globe-step">
            <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Bahasa sebelumnya">
              <ChevronLeft size={22} aria-hidden />
            </button>
            <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Bahasa berikutnya">
              <ChevronRight size={22} aria-hidden />
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
