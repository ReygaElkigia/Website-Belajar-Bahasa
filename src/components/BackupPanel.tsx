"use client";

import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";

/** Kunci yang tidak perlu dicadangkan: hanya cache yang bisa dibangun ulang. */
const SKIP = new Set(["tutur:native:v1", "tutur:native:v2"]);
const APP = "tutur-cadangan";

interface Backup {
  app: string;
  version: 1;
  at: string;
  data: Record<string, string>;
}

function collect(): Backup {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("tutur:") && !SKIP.has(k)) data[k] = localStorage.getItem(k) ?? "";
  }
  return { app: APP, version: 1, at: new Date().toISOString(), data };
}

function isBackup(x: unknown): x is Backup {
  if (!x || typeof x !== "object") return false;
  const b = x as Backup;
  return b.app === APP && b.version === 1 && !!b.data && typeof b.data === "object" && Object.keys(b.data).every((k) => k.startsWith("tutur:") && typeof b.data[k] === "string");
}

/**
 * Cadangan progres sebagai file JSON. Tanpa akun: pengguna menyimpan file ini
 * sendiri, lalu memulihkannya di perangkat atau peramban lain.
 */
export function BackupPanel() {
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, setPending] = useState<Backup | null>(null);

  const download = () => {
    try {
      const b = collect();
      const blob = new Blob([JSON.stringify(b)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `tutur-cadangan-${b.at.slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      setMsg({ ok: true, text: "Cadangan sudah diunduh. Simpan filenya di tempat aman, misalnya Google Drive, atau kirim lewat WhatsApp ke dirimu sendiri." });
    } catch {
      setMsg({ ok: false, text: "Peramban ini gagal membuat cadangan." });
    }
  };

  const pick = async (f: File | undefined) => {
    setMsg(null);
    setPending(null);
    if (!f) return;
    try {
      const parsed: unknown = JSON.parse(await f.text());
      if (!isBackup(parsed)) throw new Error("format");
      setPending(parsed);
    } catch {
      setMsg({ ok: false, text: "File ini bukan cadangan Tutur yang valid." });
    } finally {
      if (file.current) file.current.value = "";
    }
  };

  const restore = () => {
    if (!pending) return;
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("tutur:") && !SKIP.has(k))
        .forEach((k) => localStorage.removeItem(k));
      Object.entries(pending.data).forEach(([k, v]) => localStorage.setItem(k, v));
      window.location.reload();
    } catch {
      setMsg({ ok: false, text: "Gagal memulihkan. Penyimpanan perambanmu penuh atau diblokir." });
    }
  };

  return (
    <div className="backup-panel">
      <div className="btn-row">
        <button type="button" className="btn btn-sm" onClick={download}>
          <Download size={16} aria-hidden /> Unduh cadangan
        </button>
        <button type="button" className="btn btn-sm" onClick={() => file.current?.click()}>
          <Upload size={16} aria-hidden /> Pulihkan dari file
        </button>
        <input ref={file} type="file" accept="application/json,.json" hidden aria-label="Pilih file cadangan Tutur" onChange={(e) => void pick(e.target.files?.[0])} />
      </div>
      {pending && (
        <div className="panel mt-4" role="alert">
          <p className="small">
            Cadangan tanggal <strong>{new Date(pending.at).toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" })}</strong> akan
            menggantikan semua progres di perangkat ini. Lanjutkan?
          </p>
          <div className="btn-row mt-4">
            <button type="button" className="btn btn-primary btn-sm" onClick={restore}>
              Ya, pulihkan
            </button>
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setPending(null)}>
              Batal
            </button>
          </div>
        </div>
      )}
      {msg && (
        <p className="small mt-4" role="status" style={{ color: msg.ok ? "var(--ok)" : "var(--margin)" }}>
          {msg.text}
        </p>
      )}
    </div>
  );
}
