"use client";

import { useEffect, useRef, useState } from "react";
import { attachSlot, type SlotHandle } from "@/lib/maoStage";
import { MaoPortrait } from "./MaoPortrait";

/**
 * Tempat untuk Mao yang bergerak (Live2D). Semua tempat berbagi satu model dan
 * satu kanvas (lihat lib/maoStage): kanvas pindah ke tempat yang paling akhir
 * muncul, misalnya dari pojok layar ke layar pelajaran lalu kembali lagi.
 * Selama model belum siap, di perangkat tanpa animasi, atau saat kanvas
 * sedang dipakai tempat lain, yang tampil adalah potret statis.
 *
 * Ukuran ditentukan CSS (lebar dan tinggi kotak .mao-live).
 */
export function MaoLive2D({
  mood,
  paused = false,
  className,
  style,
  priority = 1,
}: {
  mood: string;
  paused?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** 0 untuk pojok layar; tempat di dalam halaman (1) lebih diutamakan. */
  priority?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<SlotHandle | null>(null);
  const [live, setLive] = useState(false);
  const [away, setAway] = useState(false);
  const first = useRef({ mood, paused, priority });

  useEffect(() => {
    if (!box.current) return;
    const h = attachSlot(
      box.current,
      first.current.mood,
      first.current.paused,
      (s) => {
        setLive(s.live);
        setAway(s.away);
      },
      first.current.priority,
    );
    handle.current = h;
    return () => {
      handle.current = null;
      h.detach();
    };
  }, []);

  useEffect(() => {
    handle.current?.update(mood, paused);
  }, [mood, paused]);

  return (
    <div ref={box} className={`mao-live${className ? ` ${className}` : ""}`} style={style} data-ready={live || undefined} data-away={away || undefined}>
      {/* Potret: tampil sebelum model siap, di perangkat tanpa animasi, saat kanvas dipakai tempat lain, dan sebagai gagang saat Mao bersembunyi. */}
      <MaoPortrait mood={mood} size={96} className="mao-live-still" />
    </div>
  );
}
