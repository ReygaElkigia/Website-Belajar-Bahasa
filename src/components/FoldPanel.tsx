"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const KEY = "tutur:lipat:v1";

function readOpen(id: string): boolean | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, boolean>;
    return typeof v[id] === "boolean" ? v[id] : null;
  } catch {
    return null;
  }
}

function saveOpen(id: string, open: boolean) {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, boolean>;
    localStorage.setItem(KEY, JSON.stringify({ ...v, [id]: open }));
  } catch {
    /* penyimpanan diblokir: pilihan hanya berlaku di halaman ini */
  }
}

/**
 * Panel dashboard yang bisa dilipat. Tertutup secara bawaan: kepalanya tetap memperlihatkan
 * judul dan ringkasan satu baris, isinya tampil setelah diketuk. Pilihan buka/tutup diingat.
 */
export function FoldPanel({ id, title, summary, className = "", children }: { id: string; title: string; summary?: ReactNode; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();
  useEffect(() => {
    const v = readOpen(id);
    if (v !== null) setOpen(v);
  }, [id]);
  const toggle = () => {
    setOpen((o) => {
      saveOpen(id, !o);
      return !o;
    });
  };
  return (
    <div className={`dash-panel fold ${className}`} data-open={open || undefined}>
      <button type="button" className="fold-head" aria-expanded={open} aria-controls={bodyId} onClick={toggle}>
        <span className="fold-titles">
          <strong>{title}</strong>
          {summary && <span className="small muted">{summary}</span>}
        </span>
        <span className="fold-toggle small">
          {open ? "Tutup" : "Lihat"}
          <ChevronDown size={18} aria-hidden />
        </span>
      </button>
      <div id={bodyId} className="fold-body" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
