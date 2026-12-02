import type { ReactNode } from "react";

/**
 * Pembungkus latar. Dulu menggeser lapisan pemandangan (parallax); sekarang
 * latar bergaya pixel art dan diam di semua halaman agar ringan. Dibiarkan
 * sebagai pembungkus biasa supaya pemanggil lama tetap jalan.
 */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} style={{ position: "absolute", inset: 0 }}>
      {children}
    </div>
  );
}
