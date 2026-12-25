"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Play, Zap } from "lucide-react";
import type { LangInfo } from "@/lib/lexicon";
import type { Deck, GameCard } from "@/lib/decks";
import { MODES, type GameMode } from "@/lib/cardGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { useSeen } from "@/lib/useSeen";
import { ModeDemo, demoCards, useDemoLap } from "./ModeDemo";
import { modesFor, type TodayPick } from "./today";

const PEEK = 8;

/** Bagian atas arena: latihan yang disarankan hari ini, Latihan kilat, dan lima cara main. */
export function TodayPanel({ pick, quick, quickBest, lang, onPlay }: { pick: TodayPick; quick: Deck | null; quickBest: number; lang: LangInfo; onPlay: (d: Deck, m: GameMode) => void }) {
  // Dek yang terlalu kecil hanya punya satu cara main; pakai campuran supaya kelimanya tetap bisa dipilih.
  const deck = quick && modesFor(pick.deck).length < MODES.length ? quick : pick.deck;
  const modes = modesFor(deck);
  const [strip, seen] = useSeen<HTMLUListElement>(0.6);
  const [active, setHover] = useDemoLap(modes.length, seen);
  const cards = useMemo(() => demoCards(deck.cards), [deck]);
  const title = MODES.find((m) => m.id === pick.mode)!.title;
  return (
    <section className="cg-today" aria-labelledby="cg-today-h">
      <div className="cg-today-main">
        <PeekFan key={pick.deck.id} cards={pick.deck.cards} lang={lang} />
        <div className="cg-today-body">
          <p className="cg-today-tag">Paling kamu butuhkan hari ini</p>
          <h3 id="cg-today-h">{pick.deck.title}</h3>
          <p className="small muted">{pick.reason}</p>
          <button type="button" className="btn btn-primary" onClick={() => onPlay(pick.deck, pick.mode)}>
            <Play size={18} aria-hidden /> Mulai {title}
          </button>
        </div>
      </div>
      {quick && (
        <button type="button" className="cg-quick" onClick={() => onPlay(quick, "kilat")}>
          <span className="cg-quick-icon" aria-hidden>
            <Zap size={22} />
          </span>
          <span className="cg-quick-body">
            <strong>Latihan kilat 60 detik</strong>
            <span className="small">
              {quick.cards.length} kata campuran, {quickBest > 0 ? `rekormu ${quickBest.toLocaleString("id-ID")}` : "langsung mulai"}
            </span>
          </span>
          <ArrowRight size={20} aria-hidden />
        </button>
      )}
      <div className="cg-ways">
        <h4>Atau pilih cara mainnya</h4>
        <ul className="cg-strip" ref={strip} onPointerLeave={() => setHover(-1)}>
          {modes.map((m, i) => (
            <li key={m.id}>
              <button
                type="button"
                className="cg-way"
                data-mode={m.id}
                data-live={active === i || undefined}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(-1)}
                onClick={() => onPlay(deck, m.id)}
              >
                <ModeDemo mode={m.id} cards={cards} lang={lang} on={active === i} />
                <span className="cg-way-title">{m.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Tumpukan kartu yang bisa diintip: ketuk untuk membalik, ketuk lagi untuk kartu berikutnya. */
function PeekFan({ cards, lang }: { cards: GameCard[]; lang: LangInfo }) {
  const deck = cards.slice(0, PEEK);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const card = deck[i % deck.length];
  const tap = () => {
    sfx.flip();
    if (open) {
      setOpen(false);
      setI(i + 1);
    } else {
      setOpen(true);
      if (card.say) speak(card.say, lang.tts);
    }
  };
  return (
    <button type="button" className="cg-fan" onClick={tap} aria-label={open ? `${card.front} artinya ${card.back}. Ketuk untuk kartu berikutnya` : `Intip kartu: ${card.front}`}>
      <span className="cg-fan-back" aria-hidden />
      <span className="cg-fan-back" aria-hidden />
      <span className="cg-fan-card" key={i} data-open={open || undefined} aria-hidden>
        <span className="cg-fan-face" lang={lang.tts} dir={lang.dir} data-long={card.front.length > 9 || undefined}>
          {card.front}
        </span>
        <span className="cg-fan-face" data-long={card.back.length > 9 || undefined}>
          {card.back}
        </span>
      </span>
      <span className="cg-fan-hint" aria-hidden>
        {open ? "Kartu lain" : "Intip"}
      </span>
    </button>
  );
}
