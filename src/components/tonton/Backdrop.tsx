import type { Place, Time } from "@/data/watchCast";

const SKY: Record<Time, [string, string]> = {
  siang: ["#a9dcf7", "#e8f6fd"],
  sore: ["#f79a6b", "#fde0b0"],
  malam: ["#1d2452", "#4a5191"],
};

/** Langit berlapis: tanpa gradien ber-id, supaya dua latar di satu halaman tidak saling menimpa. */
function Sky({ time }: { time: Time }) {
  const [top, low] = SKY[time];
  return (
    <>
      <rect width="320" height="180" fill={top} />
      <rect y="70" width="320" height="110" fill={low} opacity="0.55" />
      <rect y="105" width="320" height="75" fill={low} />
      {time === "malam" ? (
        <g fill="#fff6cf">
          <circle cx="262" cy="32" r="13" />
          {[24, 68, 112, 150, 196, 300].map((x, i) => (
            <circle key={x} cx={x} cy={14 + ((i * 17) % 40)} r="1.6" />
          ))}
        </g>
      ) : time === "sore" ? (
        <circle cx="160" cy="98" r="24" fill="#fff0c4" />
      ) : (
        <g fill="#fff">
          <path d="M34 40 q4 -14 19 -10 q10 -10 20 2 q14 0 12 12 H34 Z" />
          <path d="M226 30 q4 -11 16 -8 q9 -8 17 2 q11 0 10 9 H226 Z" />
        </g>
      )}
    </>
  );
}

const tree = (x: number, y: number, h: number, leaf: string, trunk = "#7a4f32") => (
  <g key={x}>
    <rect x={x - 3} y={y - h * 0.45} width="6" height={h * 0.45} fill={trunk} />
    <ellipse cx={x} cy={y - h * 0.66} rx={h * 0.28} ry={h * 0.36} fill={leaf} />
  </g>
);

function Room({ wall, floor, time, children, window = true }: { wall: string; floor: string; time: Time; children?: React.ReactNode; window?: boolean }) {
  return (
    <>
      <rect width="320" height="180" fill={wall} />
      <rect y="142" width="320" height="38" fill={floor} />
      <rect y="139" width="320" height="4" fill="#fff" opacity="0.55" />
      {window && (
        <g>
          <rect x="126" y="28" width="68" height="58" rx="4" fill={SKY[time][0]} stroke="#fff" strokeWidth="5" />
          {time === "malam" && <circle cx="176" cy="44" r="6" fill="#fff6cf" />}
          <path d="M160 30 V84 M128 57 H192" stroke="#fff" strokeWidth="3" />
        </g>
      )}
      {children}
      {time === "malam" && <rect width="320" height="180" fill="#1d2452" opacity="0.28" />}
    </>
  );
}

function scenery(place: Place, time: Time) {
  switch (place) {
    case "sekolah":
      return (
        <>
          <Sky time={time} />
          <rect x="70" y="42" width="180" height="92" fill="#f6ead2" />
          <rect x="140" y="26" width="40" height="108" fill="#fff6e3" />
          <circle cx="160" cy="44" r="9" fill="#fff" stroke="#3a3f63" strokeWidth="2.5" />
          <path d="M160 39 V44 H164" stroke="#3a3f63" strokeWidth="2" fill="none" />
          {[82, 108, 190, 216].map((x) => (
            <g key={x} fill="#8cc4e8">
              <rect x={x} y="56" width="18" height="18" />
              <rect x={x} y="86" width="18" height="18" />
            </g>
          ))}
          <rect y="130" width="320" height="50" fill="#d9c4a0" />
          <rect x="16" y="82" width="16" height="62" fill="#b98a68" />
          <rect x="288" y="82" width="16" height="62" fill="#b98a68" />
          <ellipse cx="24" cy="66" rx="34" ry="24" fill="#ffc3d6" />
          <ellipse cx="298" cy="62" rx="36" ry="26" fill="#ffc3d6" />
        </>
      );
    case "kelas":
      return (
        <Room wall="#fdf1d8" floor="#c99a68" time={time} window={false}>
          <rect x="70" y="24" width="180" height="78" rx="3" fill="#2f6b52" stroke="#a87443" strokeWidth="6" />
          <path d="M92 48 H170 M92 64 H210 M92 80 H150" stroke="#fff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
          <rect x="128" y="118" width="64" height="8" fill="#a87443" />
          <path d="M134 126 V150 M186 126 V150" stroke="#a87443" strokeWidth="5" />
          <circle cx="284" cy="42" r="12" fill="#fff" stroke="#3a3f63" strokeWidth="3" />
          <path d="M284 35 V42 H290" stroke="#3a3f63" strokeWidth="2" fill="none" />
        </Room>
      );
    case "reruntuhan":
      return (
        <>
          <Sky time={time} />
          <path d="M0 128 L40 96 L84 126 L140 88 L200 128 L262 94 L320 126 V180 H0 Z" fill="#b48b72" opacity="0.6" />
          <g fill="#d8c3a4" stroke="#8d7458" strokeWidth="2.5">
            <path d="M36 146 V62 L44 56 L58 64 V146 Z" />
            <path d="M118 146 V84 L132 76 L140 88 V146 Z" />
            <path d="M184 146 V52 H206 V146 Z" />
            <path d="M262 146 V72 L272 80 L284 68 V146 Z" />
            <path d="M176 52 H232 L222 40 H186 Z" />
          </g>
          <path d="M0 146 Q80 134 160 146 T320 144 V180 H0 Z" fill="#a1836a" />
          <path d="M92 152 l12 -10 l16 10 Z M226 154 l10 -12 l18 12 Z" fill="#8d7458" />
        </>
      );
    case "atap":
      return (
        <>
          <Sky time={time} />
          {[
            [0, 74, 46],
            [44, 92, 34],
            [80, 58, 40],
            [206, 66, 44],
            [248, 88, 34],
            [282, 52, 38],
          ].map(([x, y, w]) => (
            <g key={x}>
              <rect x={x} y={y} width={w} height={110} fill="#2a3166" />
              {[0, 1, 2].map((r) => [8, 22].map((c) => <rect key={`${r}${c}`} x={x + c} y={y + 10 + r * 16} width="7" height="8" fill={(x + r * 3 + c) % 4 ? "#ffd86b" : "#3f478a"} />))}
            </g>
          ))}
          <path d="M156 132 L160 44 L164 132 Z M146 132 L158 92 M174 132 L162 92" stroke="#ffd86b" strokeWidth="2.5" fill="none" />
          <rect y="136" width="320" height="44" fill="#545c9c" />
          <rect y="130" width="320" height="9" fill="#7a83c4" />
        </>
      );
    case "kafe":
      return (
        <Room wall="#f3dcc2" floor="#9c6b48" time={time}>
          <g stroke="#7fa9c9" strokeWidth="2" strokeLinecap="round">
            <path d="M136 38 l-3 8 M150 50 l-3 8 M168 36 l-3 8 M182 52 l-3 8 M172 68 l-3 8 M140 66 l-3 8" />
          </g>
          <path d="M60 0 V30 M262 0 V30" stroke="#5a3a26" strokeWidth="2.5" />
          <path d="M46 44 Q60 18 74 44 Z M248 44 Q262 18 276 44 Z" fill="#ee7b3a" />
          <rect x="112" y="118" width="96" height="7" rx="3" fill="#7a4f32" />
          <path d="M160 124 V152" stroke="#7a4f32" strokeWidth="6" />
          <path d="M138 106 h16 v8 q-8 6 -16 0 Z M170 106 h16 v8 q-8 6 -16 0 Z" fill="#fff" />
        </Room>
      );
    case "kantor":
      return (
        <Room wall="#dfe6f3" floor="#8a93ad" time={time}>
          <rect x="30" y="34" width="62" height="42" fill="#fff" stroke="#8a93ad" strokeWidth="3" />
          <path d="M40 66 V56 M52 66 V48 M64 66 V52 M76 66 V42" stroke="#2f6be8" strokeWidth="6" />
          <rect x="230" y="26" width="56" height="112" fill="#b7a184" />
          <path d="M230 54 H286 M230 82 H286 M230 110 H286" stroke="#8d7458" strokeWidth="3" />
          <path d="M236 52 v-16 h7 v16 M248 52 v-13 h6 v13 M262 80 v-18 h8 v18 M238 108 v-14 h7 v14 M250 108 v-17 h6 v17" fill="#d43d5e" />
          <rect x="112" y="116" width="96" height="7" fill="#6d748f" />
          <rect x="142" y="92" width="36" height="22" rx="2" fill="#3a3f63" />
        </Room>
      );
    case "gunung":
      return (
        <>
          <Sky time={time} />
          <path d="M-10 140 L48 44 L92 104 L134 30 L196 122 L238 62 L330 144 Z" fill="#8fb1c9" />
          <path d="M-10 152 L60 92 L128 142 L210 96 L330 156 Z" fill="#6f98ae" />
          <g fill="#fff" opacity="0.75">
            <ellipse cx="70" cy="112" rx="80" ry="9" />
            <ellipse cx="240" cy="124" rx="90" ry="10" />
          </g>
          <path d="M118 96 Q160 88 160 74 Q160 88 202 96 L196 102 H124 Z" fill="#b13a3a" />
          <path d="M132 102 V138 M148 102 V138 M172 102 V138 M188 102 V138" stroke="#b13a3a" strokeWidth="5" />
          <rect y="138" width="320" height="42" fill="#c9bfa8" />
          <path d="M0 150 H320 M60 138 V150 M160 138 V150 M260 138 V150" stroke="#a99d83" strokeWidth="2" />
        </>
      );
    case "hutan": {
      const leaf = time === "sore" ? ["#8a7a34", "#6d6a30"] : ["#6fbf6a", "#4c9c58"];
      return (
        <>
          <Sky time={time} />
          <path d="M0 112 Q60 92 130 108 T320 102 V180 H0 Z" fill={leaf[1]} opacity="0.7" />
          {[20, 74, 128, 196, 246, 300].map((x, i) => tree(x, 142, 92 + (i % 3) * 14, leaf[i % 2], time === "siang" ? "#f1efe6" : "#5a3a26"))}
          <path d="M0 140 Q90 130 170 140 T320 138 V180 H0 Z" fill={time === "sore" ? "#6b6430" : "#8fd07f"} />
          <path d="M150 180 Q158 156 164 140 L176 140 Q186 160 196 180 Z" fill="#d9c08c" />
        </>
      );
    }
    case "gua":
      return (
        <>
          <rect width="320" height="180" fill="#3a3550" />
          <path d="M96 150 Q92 36 160 32 Q228 36 224 150 Z" fill="#232038" />
          <path d="M126 150 Q124 74 160 72 Q196 74 194 150 Z" fill="#17152a" />
          <g fill="#544d72">
            <path d="M0 0 H320 V18 L296 46 L280 16 L248 34 L232 12 L180 28 L160 8 L122 26 L96 10 L70 40 L48 14 L24 52 L0 24 Z" />
            <path d="M0 152 Q60 140 130 150 T320 146 V180 H0 Z" />
          </g>
          <g fill="#8ee6d8">
            <path d="M34 150 l7 -22 l8 22 Z M52 152 l5 -14 l6 14 Z M268 150 l8 -26 l8 26 Z" />
          </g>
          <circle cx="152" cy="126" r="2.6" fill="#ffd86b" />
          <circle cx="164" cy="126" r="2.6" fill="#ffd86b" />
        </>
      );
    case "lapangan":
      return (
        <>
          <Sky time={time} />
          <rect y="74" width="320" height="34" fill="#c3c9dc" />
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={6 + (i % 20) * 16.2} cy={84 + Math.floor(i / 20) * 13} r="5" fill={["#d43d5e", "#2f6be8", "#f2b632", "#fff"][(i * 7) % 4]} />
          ))}
          <rect y="108" width="320" height="72" fill="#58b368" />
          <path d="M0 122 H320 V138 H0 Z M0 156 H320 V172 H0 Z" fill="#4aa35b" />
          <path d="M112 134 V84 H208 V134" stroke="#fff" strokeWidth="5" fill="none" />
          <path d="M124 86 V132 M136 86 V132 M148 86 V132 M160 86 V132 M172 86 V132 M184 86 V132 M196 86 V132 M114 98 H206 M114 110 H206 M114 122 H206" stroke="#fff" strokeWidth="1" opacity="0.8" />
          <circle cx="160" cy="146" r="7" fill="#fff" stroke="#1b1f3b" strokeWidth="2" />
        </>
      );
    case "stasiun":
      return (
        <>
          <Sky time={time} />
          <path d="M0 0 H320 V24 L160 42 L0 24 Z" fill="#8c5a3c" />
          <path d="M28 26 V150 M292 26 V150" stroke="#6d432b" strokeWidth="8" />
          <rect x="44" y="62" width="232" height="72" rx="8" fill="#2f6be8" />
          <rect x="44" y="104" width="232" height="8" fill="#f2b632" />
          {[58, 96, 184, 222].map((x) => (
            <rect key={x} x={x} y="74" width="28" height="22" rx="3" fill="#dff1fb" />
          ))}
          <rect x="140" y="72" width="32" height="62" fill="#1f4fb5" />
          <path d="M156 72 V134" stroke="#dff1fb" strokeWidth="2" />
          <rect y="138" width="320" height="42" fill="#c8b49b" />
          <rect y="138" width="320" height="5" fill="#f2b632" />
        </>
      );
    case "jalan":
      return (
        <>
          <Sky time={time} />
          {[
            [0, 46, "#f3e3c5"],
            [64, 34, "#ead2b4"],
            [196, 40, "#f3e3c5"],
            [262, 50, "#ead2b4"],
          ].map(([x, y, c]) => (
            <g key={x as number}>
              <rect x={x as number} y={y as number} width="62" height="104" fill={c as string} />
              <path d={`M${x} ${y} l8 -16 h46 l8 16 Z`} fill="#6c7796" />
              {[10, 38].map((dx) => [14, 46].map((dy) => <rect key={`${dx}${dy}`} x={(x as number) + dx} y={(y as number) + dy} width="13" height="20" fill="#8cb4d2" />))}
            </g>
          ))}
          <path d="M160 128 L160 62 M150 128 L158 84 M170 128 L162 84 M146 128 H174" stroke="#8d7458" strokeWidth="3" fill="none" opacity="0.7" />
          <rect y="134" width="320" height="46" fill="#8a8fa3" />
          <rect y="130" width="320" height="8" fill="#d5d8e2" />
          <path d="M20 162 H70 M110 162 H160 M200 162 H250 M290 162 H320" stroke="#fff" strokeWidth="4" />
          <path d="M136 132 V84" stroke="#1f8a56" strokeWidth="5" />
          <circle cx="136" cy="78" r="13" fill="#1f8a56" />
          <path d="M129 74 h14 v8 h-14 Z" fill="#fff" />
        </>
      );
    case "dapur":
      return (
        <Room wall="#fbe6b8" floor="#c98a5a" time={time}>
          <rect y="112" width="320" height="34" fill="#7fb6a4" />
          <rect y="106" width="320" height="8" fill="#fff" />
          <path d="M52 146 V116 M104 146 V116 M216 146 V116 M268 146 V116" stroke="#5f9684" strokeWidth="2.5" />
          <path d="M24 26 H100" stroke="#a87443" strokeWidth="6" />
          <path d="M34 24 v-12 h12 v12 Z M56 24 v-15 h10 v15 Z M78 24 v-11 h14 v11 Z" fill="#ee7b3a" />
          <path d="M222 30 H296" stroke="#5a3a26" strokeWidth="3" />
          <circle cx="238" cy="48" r="11" fill="#8d94a8" />
          <circle cx="266" cy="46" r="9" fill="#8d94a8" />
          <path d="M144 88 h32 v16 q-16 6 -32 0 Z" fill="#d43d5e" />
          <path className="tn-steam" d="M152 82 q-5 -7 0 -13 M160 82 q-5 -7 0 -13 M168 82 q-5 -7 0 -13" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </Room>
      );
    case "toko":
      return (
        <Room wall="#e9f3ee" floor="#c9ced9" time={time} window={false}>
          <rect x="94" y="8" width="132" height="20" rx="4" fill="#d43d5e" />
          <path d="M112 18 H208" stroke="#fff" strokeWidth="4" strokeDasharray="14 8" />
          {[44, 78, 112].map((y, r) => (
            <g key={y}>
              <rect x="24" y={y + 24} width="272" height="5" fill="#a9b2c4" />
              {Array.from({ length: 13 }, (_, i) => (
                <rect key={i} x={30 + i * 20.6} y={y + 4 + ((i + r) % 3) * 3} width="14" height={20 - ((i + r) % 3) * 3} rx="2" fill={["#f2b632", "#2f6be8", "#1f8a56", "#ee7b3a", "#fff"][(i * 3 + r) % 5]} />
              ))}
            </g>
          ))}
        </Room>
      );
    case "kantin":
      return (
        <Room wall="#d5ecef" floor="#b7a184" time={time} window={false}>
          {[
            [18, "#ee7b3a"],
            [118, "#1f8a56"],
            [218, "#d43d5e"],
          ].map(([x, c]) => (
            <g key={x as number}>
              <rect x={x as number} y="50" width="84" height="80" fill="#fff" />
              <rect x={x as number} y="92" width="84" height="38" fill={c as string} opacity="0.35" />
              <path d={`M${(x as number) - 4} 50 h92 l-6 18 h-80 Z`} fill={c as string} />
              <circle cx={(x as number) + 26} cy="86" r="8" fill="#f2b632" />
              <circle cx={(x as number) + 56} cy="86" r="8" fill="#8fd07f" />
            </g>
          ))}
          <rect x="104" y="136" width="112" height="7" rx="3" fill="#8d7458" />
        </Room>
      );
    default:
      return (
        <Room wall={time === "malam" ? "#c9a6b8" : "#dfe8d2"} floor="#b98a68" time={time}>
          <path d="M112 20 Q120 60 108 96 H124 V20 Z M208 20 Q200 60 212 96 H196 V20 Z" fill="#d43d5e" opacity="0.8" />
          <rect x="106" y="112" width="108" height="30" rx="10" fill="#6f7fc0" />
          <rect x="98" y="98" width="124" height="26" rx="12" fill="#8492d1" />
          <rect x="34" y="34" width="44" height="34" fill="#fff" stroke="#a87443" strokeWidth="4" />
          <path d="M38 64 L52 46 L62 58 L68 52 L74 64 Z" fill="#6fbf6a" />
          <path d="M270 140 V70" stroke="#5a3a26" strokeWidth="4" />
          <path d="M254 72 L262 46 H278 L286 72 Z" fill="#f2b632" />
        </Room>
      );
  }
}

/** Latar adegan, digambar sederhana supaya tokohnya tetap menonjol. */
export function Backdrop({ place, time }: { place: Place; time: Time }) {
  return (
    <svg className="tn-back" viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" aria-hidden>
      {scenery(place, time)}
    </svg>
  );
}
