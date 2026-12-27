import { Check, Headphones, X } from "lucide-react";
import { graphemes, type MiniGameId, type Word } from "@/lib/miniGame";
import { FishSkin } from "./PondGame";

/** Gambar kecil yang bergerak untuk satu game, memakai kata sungguhan bahasa itu. */
export function GamePoster({ game, words }: { game: MiniGameId; words: Word[] }) {
  const at = (i: number) => words[i % Math.max(1, words.length)];
  const word = (i: number) => at(i)?.word ?? "…";
  return (
    <span className="gp" data-game={game} aria-hidden>
      {game === "hujan" && (
        <>
          <svg className="gp-hill" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path d="M0 24 Q50 2 100 20 T200 14 V40 H0 Z" fill="#58b368" stroke="#1b1f3b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {[0, 1, 2].map((i) => (
            <span key={i} className="gp-drop">
              <svg viewBox="0 0 80 46">
                <path d="M6 24 L36 44 M74 24 L44 44" fill="none" stroke="#1b1f3b" strokeWidth="2.5" />
                <path d="M4 25 Q8 3 40 3 Q72 3 76 25 Q64 17 53 24 Q40 16 27 24 Q16 17 4 25 Z" fill={["#ff8a3d", "#ffd23f", "#ff6f91"][i]} stroke="#1b1f3b" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <b>{word(i)}</b>
            </span>
          ))}
        </>
      )}
      {game === "kolam" && (
        <>
          <i className="gp-sand" />
          {[3, 4].map((i, k) => (
            <span key={i} className="gp-fish pd-fish" data-tone={k}>
              <FishSkin />
              <b className="pd-word">{word(i)}</b>
            </span>
          ))}
          {[18, 52, 80].map((x, i) => (
            <i key={x} className="mg-bubble" style={{ left: `${x}%`, width: 8 + i * 3, height: 8 + i * 3, animationDelay: `${-i * 2.4}s` }} />
          ))}
        </>
      )}
      {game === "cocok" && (
        <>
          <i className="gp-side" data-side="no">
            <X size={22} strokeWidth={4} />
          </i>
          <i className="gp-side" data-side="yes">
            <Check size={22} strokeWidth={4} />
          </i>
          <span className="gp-swing">
            <b>{word(5)}</b>
            <small>{at(5)?.meaning ?? "…"}?</small>
          </span>
        </>
      )}
      {game === "memori" && (
        <span className="gp-cards">
          {[word(6), at(6)?.meaning ?? "…"].map((t, i) => (
            <span key={i} className="gp-card">
              <i />
              <b>{t}</b>
            </span>
          ))}
        </span>
      )}
      {game === "susun" && (
        <span className="gp-tiles">
          {graphemes(word(0))
            .slice(0, 5)
            .map((g, i) => (
              <b key={i} style={{ animationDelay: `${i * 0.18}s` }}>
                {g}
              </b>
            ))}
        </span>
      )}
      {game === "dengar" && (
        <span className="gp-ear">
          <i />
          <i />
          <i />
          <Headphones size={44} strokeWidth={2.2} />
        </span>
      )}
    </span>
  );
}
