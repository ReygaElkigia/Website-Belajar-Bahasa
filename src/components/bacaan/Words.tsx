import { parseFurigana } from "@/lib/kalimat";
import type { StoryHit } from "@/lib/storyWords";

interface Piece {
  from: number;
  to: number;
  rt?: string;
}

/** Potongan furigana beserta letaknya di teks. Kosong bila furigananya tidak cocok dengan teksnya. */
function rubyPieces(text: string, furigana?: string): Piece[] {
  if (!furigana) return [];
  const parts = parseFurigana(furigana);
  if (parts.map((p) => p.base).join("") !== text) return [];
  let at = 0;
  return parts.map((p) => ({ from: at, to: (at += p.base.length), rt: p.rt }));
}

interface Props {
  text: string;
  /** Kata kamus di kalimat ini (lib/storyWords.ts). Tanpa ini hanya teksnya. */
  hits?: StoryHit[];
  active?: HTMLElement;
  onTap?: (el: HTMLElement, id: string, surface: string) => void;
  /** Bahasa Jepang: bacaan di atas kanji. */
  furigana?: string;
  /** Bagian yang dikosongkan (soal "kata yang hilang"), dan isinya. */
  gap?: { from: number; to: number; fill: React.ReactNode };
}

/** Kalimat dengan kata kamus yang bisa diketuk. */
export function Words({ text, hits, active, onTap, furigana, gap }: Props) {
  const ruby = rubyPieces(text, furigana);
  const show = (from: number, to: number) => {
    if (!ruby.length) return text.slice(from, to);
    return ruby
      .filter((p) => p.from < to && p.to > from)
      .map((p) => {
        const s = text.slice(Math.max(from, p.from), Math.min(to, p.to));
        return p.rt && s === text.slice(p.from, p.to) ? (
          <ruby key={p.from}>
            {s}
            <rt>{p.rt}</rt>
          </ruby>
        ) : (
          s
        );
      });
  };

  if (gap)
    return (
      <>
        {show(0, gap.from)}
        {gap.fill}
        {show(gap.to, text.length)}
      </>
    );
  if (!hits?.length || !onTap) return <>{show(0, text.length)}</>;

  const out: React.ReactNode[] = [];
  let at = 0;
  for (const [, a, b, id] of hits) {
    // Satu bacaan untuk beberapa kanji tidak boleh terbelah.
    const cut = ruby.filter((p) => p.rt && p.from < b && p.to > a);
    const from = Math.min(a, ...cut.map((p) => p.from));
    const to = Math.max(b, ...cut.map((p) => p.to));
    if (from < at) continue;
    if (from > at) out.push(<span key={`t${at}`}>{show(at, from)}</span>);
    const surface = text.slice(from, to);
    // <span>, bukan <button>: huruf Arab dan Hindi tetap tersambung, dan barisnya tetap bisa patah.
    out.push(
      <span
        key={from}
        role="button"
        tabIndex={0}
        className="rw"
        aria-haspopup="dialog"
        ref={(el) => {
          if (el) el.dataset.on = String(el === active);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onTap(e.currentTarget, id, surface);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          onTap(e.currentTarget, id, surface);
        }}
      >
        {show(from, to)}
      </span>,
    );
    at = to;
  }
  if (at < text.length) out.push(<span key={`t${at}`}>{show(at, text.length)}</span>);
  return <>{out}</>;
}
