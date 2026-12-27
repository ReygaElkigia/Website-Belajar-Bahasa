/** Wajah lawan bicara di latihan kerja. Ekspresinya mengikuti suasana hati: 0 kesal atau ragu, 1 biasa, 2 senang. */

const LOOK = {
  keluhan: { hair: "#5a3a26", shirt: "#2f6be8", skin: "#f0c7a2" },
  wawancara: { hair: "#23253a", shirt: "#7b4bd1", skin: "#e2ad82" },
  negosiasi: { hair: "#8b8f9e", shirt: "#1f8a56", skin: "#f3d0b0" },
} as const;

const MOUTH = ["M40 71 Q50 63 60 71", "M41 68 Q50 70 59 68", "M38 65 Q50 79 62 65"];
/** Alis: kesal menukik ke tengah, senang terangkat. */
const BROW = [
  ["M31 43 L43 48", "M69 43 L57 48"],
  ["M31 44 L43 44", "M69 44 L57 44"],
  ["M31 43 Q37 38 43 42", "M69 43 Q63 38 57 42"],
];

/** Pewawancara dan pemasok tidak marah di awal, hanya ragu: satu alis naik, mulut datar. */
const DOUBT = { mouth: "M42 70 Q50 68 59 66", brow: ["M31 45 L43 46", "M69 40 Q63 37 57 41"] };

export function Face({ who, level, talking }: { who: keyof typeof LOOK; level: 0 | 1 | 2; talking?: boolean }) {
  const c = LOOK[who];
  const doubt = level === 0 && who !== "keluhan";
  return (
    <svg className="kr-face" viewBox="0 0 100 110" data-level={level} data-talking={talking || undefined} aria-hidden>
      <path d="M14 110 Q16 86 38 84 L62 84 Q84 86 86 110 Z" fill={c.shirt} stroke="#1b1f3b" strokeWidth="2.5" />
      <path d="M41 80 L50 95 L59 80 Z" fill="#fff" stroke="#1b1f3b" strokeWidth="2" />
      {who === "wawancara" && <path d="M22 58 Q14 20 50 16 Q86 20 78 58 L80 78 Q72 82 70 74 L30 74 Q28 82 20 78 Z" fill={c.hair} stroke="#1b1f3b" strokeWidth="2.5" />}
      <ellipse cx="50" cy="54" rx="27" ry="30" fill={c.skin} stroke="#1b1f3b" strokeWidth="2.5" />
      {who === "keluhan" && <path d="M22 50 Q20 18 50 19 Q80 18 78 50 Q72 34 58 35 Q46 40 34 34 Q26 38 22 50 Z" fill={c.hair} stroke="#1b1f3b" strokeWidth="2.5" />}
      {who === "wawancara" && <path d="M23 46 Q26 22 50 21 Q74 22 77 46 Q66 32 52 30 Q38 40 23 46 Z" fill={c.hair} stroke="#1b1f3b" strokeWidth="2.5" />}
      {who === "negosiasi" && <path d="M22 48 Q18 26 34 22 Q50 12 68 22 Q82 28 78 48 Q74 36 66 33 L34 33 Q26 36 22 48 Z" fill={c.hair} stroke="#1b1f3b" strokeWidth="2.5" />}
      {level === 0 && who === "keluhan" && <path d="M74 26 l8 -6 M78 32 l9 -1" stroke="#d43d5e" strokeWidth="3" strokeLinecap="round" />}
      <g className="kr-eyes" fill="#1b1f3b">
        <circle cx="38" cy="54" r="3.4" />
        <circle cx="62" cy="54" r="3.4" />
      </g>
      {who === "negosiasi" && (
        <g fill="none" stroke="#1b1f3b" strokeWidth="2">
          <circle cx="38" cy="54" r="8.5" />
          <circle cx="62" cy="54" r="8.5" />
          <path d="M46.5 53 Q50 51 53.5 53" />
        </g>
      )}
      <g fill="none" stroke="#1b1f3b" strokeWidth="3" strokeLinecap="round">
        {(doubt ? DOUBT.brow : BROW[level]).map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {level === 2 && (
        <g fill="#f08a9b" opacity="0.55">
          <circle cx="31" cy="64" r="4.5" />
          <circle cx="69" cy="64" r="4.5" />
        </g>
      )}
      {talking ? <ellipse className="kr-mouth" cx="50" cy="69" rx="7" ry="5" fill="#8d2740" stroke="#1b1f3b" strokeWidth="2.5" /> : <path d={doubt ? DOUBT.mouth : MOUTH[level]} fill={level === 2 ? "#fff" : "none"} stroke="#1b1f3b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
