"use client";

import { useEffect, useRef, useState } from "react";
import { Dices } from "lucide-react";
import { Flag } from "@/components/Flag";
import { PicImage } from "@/components/lesson/PicImage";
import { calm } from "@/components/lesson/lessonFx";
import { conceptPictures } from "@/data/conceptPictures";
import { concepts, unitById } from "@/data/curriculum";
import type { LangInfo, Lexicon } from "@/lib/lexicon";

/** Kata benda sehari-hari yang bergambar: enak dilihat dan mudah dibandingkan. */
const PICKS = concepts.filter((c) => c.pos === "nomina" && conceptPictures[c.id] && ["A1", "A2"].includes(unitById[c.unit].level));
const EVERY = 2200;

/** Kata yang sama untuk semua orang sepanjang hari; langkah 97 agar dua hari berurutan tidak seunit. */
function wordToday() {
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
  return PICKS[(day * 97) % PICKS.length];
}

/** Kata hari ini, berganti-ganti bahasa sendiri. Ketuk untuk membuka kartunya. */
export function WordOfDay({ langs, lex, onOpen }: { langs: LangInfo[]; lex: Record<string, Lexicon>; onOpen: (id: string) => void }) {
  // Tanggal hanya diketahui di peramban.
  const [c, setC] = useState<(typeof PICKS)[number] | null>(null);
  useEffect(() => setC(wordToday()), []);

  const box = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [hold, setHold] = useState(false);
  const ready = c ? langs.filter((l) => lex[l.slug]?.vocab[c.id]) : [];
  const many = ready.length > 1;

  useEffect(() => {
    const el = box.current;
    if (!el || !many || hold || calm()) return;
    let seen = false;
    const io = new IntersectionObserver(([en]) => (seen = en.isIntersecting));
    io.observe(el);
    const t = window.setInterval(() => seen && !document.hidden && setN((x) => x + 1), EVERY);
    return () => {
      io.disconnect();
      window.clearInterval(t);
    };
  }, [many, hold]);

  const l = ready[n % Math.max(1, ready.length)];
  const t = c && l ? lex[l.slug].vocab[c.id] : null;

  return (
    <div ref={box} className="wotd" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <button type="button" className="wotd-card" disabled={!c} onClick={() => c && onOpen(c.id)}>
        <span className="wotd-pic" aria-hidden>
          {c && <PicImage pic={conceptPictures[c.id]} />}
        </span>
        <span className="wotd-text">
          <span className="small muted">Kata hari ini</span>
          <strong>{c?.word ?? "…"}</strong>
          <span className="wotd-line" aria-hidden>
            {l && t && (
              <span key={l.slug}>
                <Flag slug={l.slug} size={18} />
                <span lang={l.tts} dir={l.dir}>
                  {t.word}
                </span>
              </span>
            )}
          </span>
        </span>
      </button>
      <button type="button" className="wotd-dice" onClick={() => onOpen(concepts[Math.floor(Math.random() * concepts.length)].id)}>
        <Dices size={28} aria-hidden />
        <span>Kata acak</span>
      </button>
    </div>
  );
}
