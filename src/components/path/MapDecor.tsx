const INK = { stroke: "#1b1f3b", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Bangunan khas tiap bahasa, digambar sederhana di kotak 64 × 64 dengan tanah di y = 60. */
function landmark(slug: string) {
  switch (slug) {
    case "jepang":
      return (
        <g {...INK} fill="#d8433b">
          <path d="M14 26 H20 V60 H14 Z M44 26 H50 V60 H44 Z" />
          <path d="M8 31 H56 V36 H8 Z" />
          <path d="M4 14 Q32 22 60 14 L58 23 Q32 29 6 23 Z" />
        </g>
      );
    case "korea":
      return (
        <g {...INK}>
          <path d="M10 38 H54 V60 H10 Z" fill="#d9d4c5" />
          <path d="M25 60 V50 Q32 42 39 50 V60 Z" fill="#3a3f63" />
          <path d="M16 28 H48 V38 H16 Z" fill="#2d8f6f" />
          <path d="M4 30 Q14 28 18 18 H46 Q50 28 60 30 Q32 24 4 30 Z" fill="#4a5578" />
          <path d="M24 28 V38 M32 28 V38 M40 28 V38" fill="none" />
        </g>
      );
    case "mandarin":
      return (
        <g {...INK}>
          <path d="M20 46 H44 V60 H20 Z M23 31 H41 V40 H23 Z M26 17 H38 V25 H26 Z" fill="#fbe6b8" />
          <path d="M10 48 Q18 46 20 39 H44 Q46 46 54 48 Z M14 33 Q21 31 23 25 H41 Q43 31 50 33 Z M18 19 Q25 17 32 7 Q39 17 46 19 Z" fill="#d8433b" />
          <path d="M28 60 V52 H36 V60 Z" fill="#3a3f63" />
        </g>
      );
    case "inggris":
      return (
        <g {...INK}>
          <path d="M24 24 H40 V60 H24 Z" fill="#e8cf9c" />
          <path d="M22 14 H42 V28 H22 Z" fill="#f6e3b8" />
          <path d="M22 14 L32 2 L42 14 Z" fill="#4a5578" />
          <circle cx="32" cy="21" r="5" fill="#fff" />
          <path d="M32 18 V21 H34.5 M29 36 V56 M35 36 V56" fill="none" />
        </g>
      );
    case "prancis":
      return (
        <g {...INK} fill="#8d94b5">
          <path d="M32 3 L35 24 Q38 46 52 60 H42 Q40 48 32 48 Q24 48 22 60 H12 Q26 46 29 24 Z" />
          <path d="M24 38 H40 M28 24 H36" fill="none" strokeWidth="4" />
        </g>
      );
    case "jerman":
      return (
        <g {...INK}>
          <path d="M16 36 H48 V60 H16 Z" fill="#efe9dc" />
          <path d="M10 28 H20 V60 H10 Z M44 28 H54 V60 H44 Z M27 22 H37 V38 H27 Z" fill="#fffaf0" />
          <path d="M8 28 L15 10 L22 28 Z M42 28 L49 10 L56 28 Z M25 22 L32 4 L39 22 Z" fill="#4f6fae" />
          <path d="M28 60 V52 Q32 46 36 52 V60 Z" fill="#7a4f32" />
        </g>
      );
    case "spanyol":
      return (
        <g {...INK}>
          <path d="M22 28 H42 L46 60 H18 Z" fill="#fff" />
          <path d="M20 28 Q32 10 44 28 Z" fill="#c8663a" />
          <path d="M28 60 V50 H36 V60 Z" fill="#7a4f32" />
          <path d="M32 28 L12 14 M32 28 L52 42 M32 28 L48 8 M32 28 L16 48" fill="none" stroke="#7a4f32" strokeWidth="4" />
          <circle cx="32" cy="28" r="3" fill="#f2b632" />
        </g>
      );
    case "italia":
      return (
        <g {...INK} fill="#fff" transform="rotate(7 32 60)">
          <path d="M22 16 H42 V60 H22 Z" />
          <path d="M25 7 H39 V16 H25 Z" />
          <path d="M20 16 H44 M20 27 H44 M20 38 H44 M20 49 H44" fill="none" strokeWidth="3" />
          <path d="M27 20 V24 M32 20 V24 M37 20 V24 M27 31 V35 M32 31 V35 M37 31 V35 M27 42 V46 M32 42 V46 M37 42 V46" fill="none" />
        </g>
      );
    case "rusia":
      return (
        <g {...INK}>
          <path d="M12 38 H52 V60 H12 Z" fill="#d8433b" />
          <path d="M27 24 H37 V38 H27 Z M13 30 H21 V38 H13 Z M43 30 H51 V38 H43 Z" fill="#fff" />
          <path d="M32 3 Q34 9 39 13 Q43 20 37 24 H27 Q21 20 25 13 Q30 9 32 3 Z" fill="#2d8f6f" />
          <path d="M17 14 Q18 18 22 21 Q24 27 21 30 H13 Q10 27 12 21 Q16 18 17 14 Z M47 14 Q48 18 52 21 Q54 27 51 30 H43 Q40 27 42 21 Q46 18 47 14 Z" fill="#f2b632" />
          <path d="M27 60 V50 Q32 43 37 50 V60 Z" fill="#fff" />
        </g>
      );
    case "arab":
      return (
        <g {...INK}>
          <path d="M8 40 H46 V60 H8 Z" fill="#fbeccb" />
          <path d="M12 40 Q10 22 27 14 Q44 22 42 40 Z" fill="#2d9c8a" />
          <path d="M50 22 H58 V60 H50 Z" fill="#fbeccb" />
          <path d="M49 22 L54 8 L59 22 Z" fill="#2d9c8a" />
          <path d="M22 60 V50 Q27 42 32 50 V60 Z" fill="#3a3f63" />
        </g>
      );
    case "thai":
      return (
        <g {...INK} fill="#f2b632">
          <path d="M8 52 H56 V60 H8 Z" fill="#fff" />
          <path d="M14 44 H50 V52 H14 Z" />
          <path d="M20 44 Q20 32 28 30 L32 3 L36 30 Q44 32 44 44 Z" />
          <path d="M26 31 H38 M28.500 24 H35.500" fill="none" />
        </g>
      );
    default:
      return (
        <g {...INK}>
          <path d="M14 36 H50 V60 H14 Z" fill="#fff" />
          <path d="M22 36 Q18 22 32 11 Q46 22 42 36 Z" fill="#f3ecff" />
          <path d="M4 26 H9 V60 H4 Z M55 26 H60 V60 H55 Z" fill="#fff" />
          <path d="M3 26 Q6.500 18 10 26 Z M54 26 Q57.500 18 61 26 Z" fill="#ee7b3a" />
          <path d="M26 60 V48 Q32 39 38 48 V60 Z" fill="#7b4bd1" />
        </g>
      );
  }
}

const PALM = ["arab", "thai", "hindi"];
const PINE = ["rusia", "jerman"];

function tree(slug: string) {
  if (PALM.includes(slug))
    return (
      <g {...INK}>
        <path d="M30 60 Q28 40 33 26 L37 27 Q34 42 36 60 Z" fill="#a8703f" />
        <path d="M34 26 Q18 14 8 26 Q22 22 34 28 Q48 20 58 28 Q50 12 34 26 Q30 10 18 10 Q30 16 34 26 Q40 10 50 10 Q40 16 34 26 Z" fill="#3a9d5d" />
      </g>
    );
  if (PINE.includes(slug))
    return (
      <g {...INK}>
        <path d="M28 50 H36 V60 H28 Z" fill="#7a4f32" />
        <path d="M32 8 L44 26 H38 L50 42 H42 L54 54 H10 L22 42 H14 L26 26 H20 Z" fill="#2f8a63" />
        {slug === "rusia" && <path d="M32 8 L38 17 Q32 21 26 17 Z" fill="#fff" />}
      </g>
    );
  return (
    <g {...INK}>
      <path d="M29 42 H35 V60 H29 Z" fill="#a8703f" />
      <path d="M32 12 Q46 10 48 24 Q58 32 48 42 Q38 50 30 45 Q16 48 14 36 Q8 24 20 20 Q24 10 32 12 Z" fill={slug === "jepang" || slug === "korea" ? "#ffb3cb" : "#58b368"} />
    </g>
  );
}

const bush = (
  <g {...INK}>
    <path d="M8 60 Q4 46 18 46 Q22 34 34 40 Q48 34 50 47 Q62 48 57 60 Z" fill="#7cc97a" />
    <g stroke="none">
      <circle cx="20" cy="52" r="3" fill="#fff" />
      <circle cx="35" cy="48" r="3" fill="#ffd86b" />
      <circle cx="47" cy="54" r="3" fill="#ff9db8" />
    </g>
  </g>
);

/** Hiasan di pinggir jalan peta: bangunan khas, pohon, atau semak bergantian. */
export function MapDecor({ slug, at }: { slug: string; at: number }) {
  return (
    <svg className="jl-decor" viewBox="0 0 64 64" aria-hidden>
      {at % 3 === 1 ? landmark(slug) : at % 3 === 0 ? tree(slug) : bush}
    </svg>
  );
}

export function Landmark({ slug }: { slug: string }) {
  return (
    <svg className="jl-landmark" viewBox="0 0 64 64" aria-hidden>
      {landmark(slug)}
    </svg>
  );
}
