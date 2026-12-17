"use client";

import { useState } from "react";
import { Check, Copy, Download, Flag, Trash2 } from "lucide-react";
import Link from "@/components/Link";
import { langName } from "@/data/langNames";
import { clearReports, removeReport, reportsAsText, useReports } from "@/lib/reports";
import { ReportText } from "@/components/ReportButton";

const fmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Isi halaman Laporan: daftar laporan, salin, unduh, dan hapus. */
export function ReportList() {
  const reports = useReports();
  const [copied, setCopied] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const site = () => `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH || ""}`;

  if (!reports.length) {
    return (
      <div className="panel stack">
        <h2>Belum ada laporan</h2>
        <p className="muted">
          Kalau menemukan soal atau kata yang keliru, ketuk <Flag size={14} aria-hidden style={{ verticalAlign: "-2px" }} /> Laporkan kesalahan.
          Tombolnya muncul di bawah soal ujian setelah kamu menjawab, dan sebagai ikon bendera di setiap baris daftar kosakata.
        </p>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/ujian/">
            Buka latihan ujian
          </Link>
        </div>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reportsAsText(reports, site()));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([JSON.stringify({ app: "tutur", jenis: "laporan-kesalahan", at: new Date().toISOString(), situs: site(), laporan: reports }, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `tutur-laporan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const newest = [...reports].reverse();

  return (
    <div className="stack">
      <div className="panel stack">
        <p>
          <strong>{reports.length} laporan</strong> tersimpan di perangkat ini. Salin atau unduh semuanya, lalu kirim ke tim Tutur lewat halaman{" "}
          <Link href="/kontak/">Kontak</Link>.
        </p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={copy}>
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} {copied ? "Tersalin" : "Salin sebagai teks"}
          </button>
          <button type="button" className="btn btn-quiet" onClick={download}>
            <Download size={16} aria-hidden /> Unduh JSON
          </button>
          {confirm ? (
            <>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => {
                  clearReports();
                  setConfirm(false);
                }}
              >
                Ya, hapus semua
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => setConfirm(false)}>
                Batal
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-quiet" onClick={() => setConfirm(true)}>
              <Trash2 size={16} aria-hidden /> Hapus semua
            </button>
          )}
        </div>
      </div>
      <ul className="report-list">
        {newest.map((r) => (
          <li key={r.id} className="panel report-card">
            <div className="report-meta">
              <span className="tiny muted">
                {r.kind === "soal" ? "Soal" : "Kata"} · {langName(r.lang)} · {fmt.format(new Date(r.at))}
              </span>
              <Link href={r.href} className="small">
                {r.where}
              </Link>
              <ReportText text={r.text} />
              {r.answer && (
                <span className="small muted" dir="auto">
                  Jawaban kunci: {r.answer}
                </span>
              )}
              <span className="small">
                <strong>{r.reason}</strong>
                {r.note ? `: ${r.note}` : ""}
              </span>
            </div>
            <button type="button" className="report-icon" onClick={() => removeReport(r.id)} aria-label={`Hapus laporan: ${r.where}`} title="Hapus laporan">
              <Trash2 size={16} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
