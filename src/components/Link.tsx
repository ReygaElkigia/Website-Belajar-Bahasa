"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";

/**
 * Link tanpa prefetch otomatis. Bawaan Next.js mengunduh data dan JavaScript
 * untuk setiap tautan yang terlihat di layar, termasuk semua tautan di menu,
 * sehingga satu halaman bisa memicu puluhan unduhan. Di sini prefetch baru
 * dilakukan saat tautan disentuh, disorot, atau difokus: niat pindah halaman
 * sudah jelas, dan halaman tujuan tetap terbuka cepat.
 */
export default function Link({ prefetch = false, onPointerEnter, onTouchStart, onFocus, ...rest }: ComponentProps<typeof NextLink>) {
  const router = useRouter();
  const done = useRef(false);
  const warm = () => {
    if (done.current || typeof rest.href !== "string" || !rest.href.startsWith("/")) return;
    done.current = true;
    router.prefetch(rest.href);
  };
  return (
    <NextLink
      {...rest}
      prefetch={prefetch}
      onPointerEnter={(e) => {
        warm();
        onPointerEnter?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
    />
  );
}
