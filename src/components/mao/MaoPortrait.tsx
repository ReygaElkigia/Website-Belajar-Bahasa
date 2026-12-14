/**
 * Potret Ikana, pemandu Tutur (model Live2D "CuteMaidFishGirl" karya
 * animouto studio). Nama berkas dan komponen "Ikana" berasal dari pemandu
 * sebelumnya. Potret statis ini diambil dari model Live2D yang sama dengan Ikana yang
 * bergerak di pojok layar (lihat MaoLive2D), satu gambar per ekspresi,
 * agar halaman yang memuat banyak potret tetap ringan.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export type MaoFace = "idle" | "happy" | "cheer" | "sad" | "shy" | "surprised" | "pout" | "sleep" | "think" | "angry" | "furious" | "petted";

/** Suasana hati lama (Tuu dan maskot hero) dipetakan ke ekspresi Ikana yang tersedia. */
const FACE: Record<string, MaoFace> = {
  idle: "idle",
  focus: "idle",
  listen: "idle",
  wave: "happy",
  happy: "happy",
  wink: "happy",
  cheer: "cheer",
  proud: "cheer",
  love: "cheer",
  shy: "shy",
  sad: "sad",
  nervous: "sad",
  surprised: "surprised",
  dizzy: "pout",
  think: "think",
  read: "think",
  sleep: "sleep",
  pout: "pout",
  angry: "angry",
  furious: "furious",
  petted: "petted",
};

/** Ekspresi tanpa potret sendiri memakai potret yang paling mirip. */
const PORTRAIT: Partial<Record<MaoFace, MaoFace>> = { angry: "pout", furious: "pout", petted: "shy" };

export const faceFor = (mood: string): MaoFace => FACE[mood] ?? "idle";

/** `body`: potret setengah badan 4:5 (bingkai sama dengan Ikana yang bergerak); tanpanya, kepala dan bahu. */
export const portraitSrc = (face: MaoFace, body = false) =>
  `${BASE}/ikana/ikana-${body ? "body-" : ""}${PORTRAIT[face] ?? face}.webp`;

export function MaoPortrait({
  mood = "idle",
  size = 96,
  className,
  title,
  body = false,
  lazy = false,
}: {
  mood?: string;
  size?: number;
  className?: string;
  title?: string;
  body?: boolean;
  /**
   * Muat saat terlihat saja. Dipakai potret yang ikut terkirim di setiap halaman
   * tetapi jarang tampil (halaman 404): tanpa ini React memasang preload gambarnya
   * di semua halaman dan browser memperingatkan preload yang tidak terpakai.
   */
  lazy?: boolean;
}) {
  const face = faceFor(mood);
  return (
    <span
      className={`mao-portrait${className ? ` ${className}` : ""}`}
      data-face={face}
      style={{ width: size, height: size }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={portraitSrc(face, body)} alt="" width={size} height={size} decoding="async" loading={lazy ? "lazy" : undefined} draggable={false} />
    </span>
  );
}
