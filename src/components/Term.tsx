import type { Language, Term } from "@/data/types";
import { RARE_PREFIX } from "@/data/noteText";

/** Cara baca dengan ejaan Indonesia; huruf besar menandai tekanan. */
export function Baca({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`term-baca${className ? ` ${className}` : ""}`} title="Cara baca. Huruf besar: suku kata yang ditekan.">
      <span className="term-baca-label">baca</span> {text}
    </span>
  );
}


/**
 * Catatan kata. Catatan berawalan RARE_PREFIX ditampilkan dengan penanda
 * "Jarang dipakai" dan kata yang lebih umum, supaya mudah terlihat.
 */
export function NoteText({ note, className = "term-note" }: { note: string; className?: string }) {
  if (!note.startsWith(RARE_PREFIX)) return <span className={className}>{note}</span>;
  const rest = note.slice(RARE_PREFIX.length);
  const cut = rest.indexOf(";");
  const common = (cut < 0 ? rest : rest.slice(0, cut)).trim();
  const extra = cut < 0 ? "" : rest.slice(cut + 1).trim();
  return (
    <span className={`${className} note-rare`}>
      <span className="note-rare-tag">Jarang dipakai sehari-hari</span> Lebih sering: <strong>{common}</strong>
      {extra ? `; ${extra}` : ""}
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
      {showNote && term.note && <NoteText note={term.note} />}
    </span>
  );
}
