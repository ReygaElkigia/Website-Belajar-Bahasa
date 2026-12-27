import type { Look, Mood } from "@/data/watchCast";

const INK = "#1b1f3b";

const MOUTH: Record<Mood, string> = {
  n: "M42 69 Q50 71 58 69",
  s: "M38 65 Q50 80 62 65 Z",
  m: "M41 72 Q50 64 59 72",
  k: "M46 70 a4.5 5.5 0 1 0 9 0 a4.5 5.5 0 1 0 -9 0",
  d: "M42 72 Q50 66 58 72",
  t: "M41 68 Q50 73 61 64",
};
const BROW: Record<Mood, [string, string]> = {
  n: ["M31 44 L43 44", "M69 44 L57 44"],
  s: ["M31 43 Q37 38 43 42", "M69 43 Q63 38 57 42"],
  m: ["M31 42 L43 48", "M69 42 L57 48"],
  k: ["M31 40 Q37 35 43 39", "M69 40 Q63 35 57 39"],
  d: ["M31 46 L43 41", "M69 46 L57 41"],
  t: ["M31 44 L43 47", "M69 44 L57 47"],
};

/** Rambut di belakang kepala dan di atas dahi. */
function hairOf({ style }: Look): { back?: string; front: string } {
  switch (style) {
    case "panjang":
      return { back: "M21 60 Q12 18 50 15 Q88 18 79 60 L84 92 Q74 96 68 86 L32 86 Q26 96 16 92 Z", front: "M22 50 Q24 21 50 20 Q76 21 78 50 Q68 34 54 31 Q38 42 22 50 Z" };
    case "bob":
      return { back: "M20 58 Q14 17 50 15 Q86 17 80 58 L81 76 Q72 80 68 72 L32 72 Q28 80 19 76 Z", front: "M22 48 Q23 20 50 20 Q77 20 78 48 L66 40 L58 42 L50 39 L42 42 L34 40 Z" };
    case "kuncir":
      return { back: "M20 40 Q4 36 6 56 Q8 68 14 66 Q16 54 25 50 Z M80 40 Q96 36 94 56 Q92 68 86 66 Q84 54 75 50 Z", front: "M22 48 Q21 19 50 19 Q79 19 78 48 Q70 35 50 34 Q30 35 22 48 Z" };
    case "gelung":
      return { back: "M36 18 a14 13 0 1 1 28 0 a14 13 0 1 1 -28 0", front: "M22 50 Q18 20 50 19 Q82 20 78 50 Q74 32 50 30 Q26 32 22 50 Z" };
    case "guru":
      return { back: "M41 14 a9 9 0 1 1 18 0 a9 9 0 1 1 -18 0", front: "M22 50 Q18 20 50 19 Q82 20 78 50 Q72 30 50 28 Q28 30 22 50 Z" };
    case "kerudung":
      return { back: "M17 60 Q12 14 50 13 Q88 14 83 60 Q80 82 60 90 L40 90 Q20 82 17 60 Z", front: "M20 52 Q18 18 50 17 Q82 18 80 52 Q72 30 50 29 Q28 30 20 52 Z" };
    case "cepak":
      return { front: "M23 46 Q18 24 36 20 Q52 13 68 21 Q82 27 77 46 Q74 36 66 34 L34 34 Q26 36 23 46 Z" };
    default:
      return { front: "M22 50 Q18 18 48 17 Q82 14 78 50 L70 36 L62 42 L54 33 L44 42 L36 34 L28 44 Z" };
  }
}

/** Tokoh adegan: setengah badan, dengan ekspresi menurut baris yang sedang diucapkan. */
export function Actor({ look, mood, talking }: { look: Look; mood: Mood; talking?: boolean }) {
  const { back, front } = hairOf(look);
  const line = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const };
  return (
    <svg className="tn-face" viewBox="0 0 100 112" aria-hidden>
      {back && <path d={back} fill={look.hair} {...line} />}
      <path d="M12 113 Q14 87 38 84 L62 84 Q86 87 88 113 Z" fill={look.shirt} {...line} />
      <path d="M40 76 L40 86 Q50 96 60 86 L60 76 Z" fill={look.skin} {...line} />
      <ellipse cx="50" cy="54" rx="27" ry="29" fill={look.skin} {...line} />
      {look.beard && <path d="M25 60 Q28 84 50 84 Q72 84 75 60 Q70 66 62 62 Q50 57 38 62 Q30 66 25 60 Z" fill={look.hair} {...line} />}
      {look.beard && <ellipse cx="50" cy="69" rx="15" ry="9" fill={look.skin} />}
      {look.style === "guru" && <path d="M36 70 Q50 78 64 70 Q62 96 50 106 Q38 96 36 70 Z" fill={look.hair} {...line} />}
      <path d={front} fill={look.hair} {...line} />
      {look.style === "kerudung" && <path d="M42 86 L50 92 L58 86 L62 98 L50 93 L38 98 Z" fill={look.hair} {...line} />}
      <g className="kr-eyes" fill={INK}>
        <circle cx="38" cy="54" r={mood === "k" ? 4.4 : 3.5} />
        <circle cx="62" cy="54" r={mood === "k" ? 4.4 : 3.5} />
      </g>
      {look.glasses && (
        <g fill="none" stroke={INK} strokeWidth="2">
          <circle cx="38" cy="54" r="8.5" />
          <circle cx="62" cy="54" r="8.5" />
          <path d="M46.5 53 Q50 51 53.5 53" />
        </g>
      )}
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
        {BROW[mood].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {mood === "s" && (
        <g fill="#f08a9b" opacity="0.55">
          <circle cx="31" cy="64" r="4.5" />
          <circle cx="69" cy="64" r="4.5" />
        </g>
      )}
      {talking ? (
        <ellipse className="kr-mouth" cx="50" cy="69" rx="7" ry="5.5" fill="#8d2740" stroke={INK} strokeWidth="2.5" />
      ) : (
        <path d={MOUTH[mood]} fill={mood === "s" ? "#fff" : mood === "k" ? "#8d2740" : "none"} stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {mood === "k" && <path d="M82 34 q-6 9 0 12 q7 -3 0 -12 Z" fill="#7ec8f5" stroke={INK} strokeWidth="2" />}
      {mood === "m" && <path d="M75 26 l8 -6 M79 33 l10 -1" stroke="#d43d5e" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}
