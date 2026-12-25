"use client";

import { useState } from "react";
import { FLUENT_EMOJI } from "@/data/emojiImages";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const seg = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter("en", { granularity: "grapheme" }) : null;

/** Kode emoji tanpa FE0F dan tanpa warna kulit, mis. "👋🏼" -> "1f44b". */
export function emojiFile(emoji: string): string {
  return [...emoji]
    .map((c) => c.codePointAt(0)!)
    .filter((cp) => cp !== 0xfe0f && (cp < 0x1f3fb || cp > 0x1f3ff))
    .map((cp) => cp.toString(16))
    .join("-");
}

function One({ emoji, lazy }: { emoji: string; lazy?: boolean }) {
  const [broken, setBroken] = useState(false);
  const file = emojiFile(emoji);
  if (broken || !FLUENT_EMOJI.has(file)) return <span className="pic-emoji">{emoji}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="pic-img"
      src={`${BASE}/emoji/${file}.webp`}
      alt=""
      width={160}
      height={160}
      decoding="async"
      loading={lazy ? "lazy" : undefined}
      draggable={false}
      onError={() => setBroken(true)}
    />
  );
}

/**
 * Gambar sebuah kata: emoji 3D Fluent bila tersedia, emoji bawaan bila tidak
 * (atau bila gambar gagal dimuat, mis. saat luring). Beberapa emoji dalam satu
 * gambar (mis. "🚗🚙") ditampilkan berdampingan.
 */
export function PicImage({ pic, lazy }: { pic: string; lazy?: boolean }) {
  const parts = seg ? [...seg.segment(pic)].map((s) => s.segment) : [pic];
  if (parts.length === 1) return <One emoji={pic} lazy={lazy} />;
  return (
    <span className="pic-group" data-n={parts.length}>
      {parts.map((p, i) => (
        <One key={i} emoji={p} lazy={lazy} />
      ))}
    </span>
  );
}
