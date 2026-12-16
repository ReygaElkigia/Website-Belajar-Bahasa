"use client";

import { useState, type ReactNode } from "react";
import { useCurrentLang } from "@/lib/currentLang";
import { PHOTO_ART, photoSrc, photoSrcSet } from "./ScenePhoto";

/** Foto yang sudah pernah selesai dimuat di sesi ini: saat pindah halaman langsung tampil tanpa memudar. */
const seen = new Set<string>();

/**
 * Latar halaman umum: foto bahasa yang sedang dipelajari, muncul pelan di atas
 * langit pixel art (children) yang tampil lebih dulu saat halaman dimuat.
 */
export function CurrentScene({ sizes = "100vw", children }: { sizes?: string; children: ReactNode }) {
  const slug = useCurrentLang();
  const [loaded, setLoaded] = useState<string | null>(null);
  const photo = slug && PHOTO_ART.has(slug) ? slug : null;
  const on = !!photo && (loaded === photo || seen.has(photo));
  const done = (p: string) => {
    seen.add(p);
    setLoaded(p);
  };
  return (
    <>
      {children}
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo}
          // Gambar dari cache bisa selesai sebelum React memasang onLoad.
          ref={(el) => {
            if (el?.complete && el.naturalWidth) done(photo);
          }}
          className="scene art-scene photo-scene current-scene"
          data-on={on || undefined}
          src={photoSrc(photo)}
          srcSet={photoSrcSet(photo)}
          sizes={sizes}
          alt=""
          aria-hidden
          decoding="async"
          width={1280}
          height={720}
          onLoad={() => done(photo)}
        />
      )}
    </>
  );
}
