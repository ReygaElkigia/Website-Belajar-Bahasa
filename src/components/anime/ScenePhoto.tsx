const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Bahasa yang punya latar foto di public/scenes/foto (lihat halaman Kredit). */
export const PHOTO_ART = new Set([
  "jepang", "korea", "mandarin", "arab", "rusia", "thai",
  "hindi", "inggris", "prancis", "jerman", "spanyol", "italia",
]);

/** Foto latar sebuah bahasa dalam beberapa lebar (scripts/photo-sizes.mjs). */
export function photoSrc(slug: string, width?: 160 | 480 | 768) {
  return width ? `${BASE}/scenes/foto/${width}/${slug}.webp` : `${BASE}/scenes/foto/${slug}.webp`;
}

export function photoSrcSet(slug: string) {
  return `${photoSrc(slug, 480)} 480w, ${photoSrc(slug, 768)} 768w, ${photoSrc(slug)} 1280w`;
}

/** Foto pemandangan asli satu bahasa; browser memilih ukuran yang cukup untuk layarnya. */
export function ScenePhoto({ slug, sizes = "100vw", className = "", lazy }: { slug: string; sizes?: string; className?: string; lazy?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`scene art-scene photo-scene ${className}`.trim()}
      src={photoSrc(slug)}
      srcSet={photoSrcSet(slug)}
      sizes={sizes}
      alt=""
      aria-hidden
      decoding="async"
      loading={lazy ? "lazy" : undefined}
      width={1280}
      height={720}
    />
  );
}
