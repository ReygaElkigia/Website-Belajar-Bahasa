"use client";

import { useState, type ReactNode } from "react";
import { useCurrentLang } from "@/lib/currentLang";
import { PHOTO_ART, photoSrc, photoSrcSet } from "./ScenePhoto";

/**
 * Latar halaman umum: foto bahasa yang sedang dipelajari, muncul pelan di atas
 * langit pixel art (children) yang tampil lebih dulu saat halaman dimuat.
 */
export function CurrentScene({ sizes = "100vw", children }: { sizes?: string; children: ReactNode }) {
  const slug = useCurrentLang();
  const [loaded, setLoaded] = useState<string | null>(null);
  const photo = slug && PHOTO_ART.has(slug) ? slug : null;
  return (
    <>
      {children}
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo}
          // Gambar dari cache bisa selesai sebelum React memasang onLoad.
          ref={(el) => {
            if (el?.complete && el.naturalWidth) setLoaded(photo);
          }}
          className="scene art-scene photo-scene current-scene"
          data-on={loaded === photo || undefined}
          src={photoSrc(photo)}
          srcSet={photoSrcSet(photo)}
          sizes={sizes}
          alt=""
          aria-hidden
          decoding="async"
          width={1280}
          height={720}
          onLoad={() => setLoaded(photo)}
        />
      )}
    </>
  );
}
