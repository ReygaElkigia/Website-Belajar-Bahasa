"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { setSound, useSound } from "@/lib/audio";

/** Tombol suara di header: musik latar, efek suara, suara Ikana, dan volume musik. */
export function SoundMenu() {
  const s = useSound();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const silent = ready && !s.music && !s.sfx && !s.voice;
  const Icon = silent ? VolumeX : Music;

  return (
    <div className="sound-wrap" ref={wrap}>
      <button
        type="button"
        className="icon-btn"
        aria-expanded={open}
        aria-controls="sound-menu"
        aria-label="Pengaturan suara"
        title="Suara"
        data-on={ready && s.music ? "" : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon size={20} strokeWidth={1.75} />
      </button>
      {open && (
        <div className="sound-menu panel" id="sound-menu" role="group" aria-label="Pengaturan suara">
          <SoundControls />
        </div>
      )}
    </div>
  );
}

/** Isi pengaturan suara: dipakai di menu header dan di lembar "Lainnya" ponsel. */
export function SoundControls() {
  const s = useSound();
  return (
    <>
      <label className="tuu-switch">
        <input type="checkbox" checked={s.music} onChange={(e) => setSound({ music: e.target.checked })} />
        <span>
          <strong>Musik latar</strong>
          <span className="tiny muted">Berubah mengikuti dunia bahasa, lebih tenang saat pelajaran.</span>
        </span>
      </label>
      <label className="sound-volume">
        <span className="tiny muted">Volume musik</span>
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(s.musicVolume * 100)}
          disabled={!s.music}
          onChange={(e) => setSound({ musicVolume: Number(e.target.value) / 100 })}
          aria-label="Volume musik"
        />
      </label>
      <label className="tuu-switch">
        <input type="checkbox" checked={s.sfx} onChange={(e) => setSound({ sfx: e.target.checked })} />
        <span>
          <strong>Efek suara</strong>
          <span className="tiny muted">Tombol, jawaban benar/salah, combo, dan fanfare.</span>
        </span>
      </label>
      <label className="tuu-switch">
        <input type="checkbox" checked={s.voice} onChange={(e) => setSound({ voice: e.target.checked })} />
        <span>
          <strong>Suara Ikana</strong>
          <span className="tiny muted">Seruan Jepang asli: &quot;Yatta!&quot;, semangat, dan tawa kecil.</span>
        </span>
      </label>
    </>
  );
}
