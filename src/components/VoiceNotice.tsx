"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { useVoiceStatus } from "@/lib/speech";

/** Memberi tahu bila perangkat tidak punya suara untuk bahasa ini. Di HP hanya kalimat pertama; rinciannya lewat tombol Detail. */
export function VoiceNotice({ tts, name }: { tts: string; name: string }) {
  const status = useVoiceStatus(tts);
  const [more, setMore] = useState(false);
  if (status !== "missing" && status !== "unsupported") return null;
  const none = status === "unsupported";
  return (
    <p className="notice mt-5 voice-notice" role="status" data-more={more || undefined}>
      <Info size={16} strokeWidth={1.75} aria-hidden />
      <span>
        {none ? "Peramban ini tidak mendukung pembacaan suara." : `Perangkat ini belum punya suara bahasa ${name}.`}{" "}
        <span className="voice-notice-more">
          {none
            ? "Coba Chrome, Edge, atau Safari versi terbaru."
            : "Tombol dengar bisa jadi pakai suara lain, atau diam saja. Tambahkan suaranya di pengaturan bahasa dan ucapan perangkatmu."}
        </span>
        <button type="button" className="voice-notice-toggle" aria-expanded={more} onClick={() => setMore((m) => !m)}>
          {more ? "Tutup" : "Detail"}
        </button>
      </span>
    </p>
  );
}
