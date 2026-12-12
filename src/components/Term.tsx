import type { Language, Term } from "@/data/types";

/** Cara baca dengan ejaan Indonesia; huruf besar menandai tekanan. */
export function Baca({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`term-baca${className ? ` ${className}` : ""}`} title="Cara baca. Huruf besar: suku kata yang ditekan.">
      <span className="term-baca-label">baca</span> {text}
    </span>
  );
}

interface Props {
  term: Term;
  lang: Pick<Language, "tts" | "dir">;
  className?: string;
  showNote?: boolean;
}

/** Kata dalam aksara aslinya, dengan romanisasi, cara baca, dan catatan bila ada. */
export function TermView({ term, lang, className, showNote = true }: Props) {
  return (
    <span className={`term ${className ?? ""}`}>
      <span className="term-word" lang={lang.tts} dir={lang.dir}>
        {term.word}
      </span>
      {term.roman && <span className="term-roman">{term.roman}</span>}
      {term.baca && <Baca text={term.baca} />}
      {showNote && term.note && <span className="term-note">{term.note}</span>}
    </span>
  );
}
