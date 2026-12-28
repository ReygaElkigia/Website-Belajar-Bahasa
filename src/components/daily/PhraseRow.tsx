"use client";

import { Check, Volume2, X } from "lucide-react";
import { Baca } from "@/components/Term";
import { mainForm } from "@/lib/lessons";
import { speak } from "@/lib/speech";
import type { DailyPhrase } from "@/data/daily";
import { heardPieces, noSpaces, pieces } from "./pieces";

export interface DailyLangProps {
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
  langName: string;
}

/** Satu kalimat dengan tombol dengar, artinya, dan tandanya. */
export function PhraseRow({ phrase, lang, state, note, children }: { phrase: DailyPhrase; lang: DailyLangProps; state?: "ok" | "bad"; note?: string; children?: React.ReactNode }) {
  return (
    <li className="dl-row" data-state={state}>
      <button type="button" className="dl-play" onClick={() => speak(mainForm(phrase.word), lang.tts)} aria-label={`Dengarkan ${phrase.word}`}>
        <Volume2 size={20} aria-hidden />
      </button>
      <div className="dl-row-text">
        <strong lang={lang.tts} dir={lang.dir}>
          {phrase.word}
        </strong>
        {phrase.roman && <span className="dl-roman">{phrase.roman}</span>}
        {phrase.baca && <Baca text={phrase.baca} className="dl-baca" />}
        <span className="dl-mean">{phrase.meaning}</span>
        {note && <span className="dl-row-note">{note}</span>}
        {children}
      </div>
      {state && (
        <span className="dl-tick" role="img" aria-label={state === "ok" ? "Benar" : "Perlu diulang"}>
          {state === "ok" ? <Check size={16} strokeWidth={3} aria-hidden /> : <X size={16} strokeWidth={3} aria-hidden />}
        </span>
      )}
    </li>
  );
}

/** Kalimat dengan kata yang belum terdengar ditandai. */
export function Marked({ phrase, heard, lang }: { phrase: DailyPhrase; heard: string; lang: DailyLangProps }) {
  const list = pieces(phrase.word, lang.tts);
  const hit = heardPieces(list, heard, lang.tts);
  const gap = noSpaces(lang.tts) ? "" : " ";
  return (
    <span className="dl-marked" lang={lang.tts} dir={lang.dir}>
      {list.map((p, i) => (
        <span key={i}>
          {i > 0 && gap}
          {hit.has(i) || !p.units.length ? p.text : <mark>{p.text}</mark>}
        </span>
      ))}
    </span>
  );
}
