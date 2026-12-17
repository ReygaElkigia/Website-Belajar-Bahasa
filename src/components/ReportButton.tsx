"use client";

import { Fragment, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Flag, X } from "lucide-react";
import Link from "@/components/Link";
import { REPORT_REASONS, addReport, useReports, type ReportTarget } from "@/lib/reports";

interface Props {
  target: ReportTarget;
  /** "text" untuk tombol berlabel di bawah soal, "icon" untuk baris daftar kata. */
  variant?: "text" | "icon";
}

/**
 * Cuplikan isi laporan. Bagiannya (kata · romanisasi · arti) diisolasi satu per
 * satu supaya kata beraksara kanan-ke-kiri tidak membalik urutan baris.
 */
export function ReportText({ text }: { text: string }) {
  return (
    <span className="report-text">
      {text.split(" · ").map((part, i) => (
        <Fragment key={i}>
          {i > 0 && " · "}
          <bdi>{part}</bdi>
        </Fragment>
      ))}
    </span>
  );
}

/** Tombol "Laporkan kesalahan" dengan formulir singkat di lembar modal. */
export function ReportButton({ target, variant = "text" }: Props) {
  const reports = useReports();
  const [open, setOpen] = useState(false);
  const sent = reports.some((r) => r.ref === target.ref);
  const label = sent ? "Sudah dilaporkan" : "Laporkan kesalahan";

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          className="report-icon"
          data-sent={sent}
          onClick={() => setOpen(true)}
          aria-label={`${label}: ${target.text}`}
          title={label}
        >
          <Flag size={16} aria-hidden />
        </button>
      ) : (
        <button type="button" className="btn btn-quiet btn-sm report-btn" data-sent={sent} onClick={() => setOpen(true)}>
          {sent ? <Check size={16} aria-hidden /> : <Flag size={16} aria-hidden />} {label}
        </button>
      )}
      {open && <ReportSheet target={target} onClose={() => setOpen(false)} />}
    </>
  );
}

function ReportSheet({ target, onClose }: { target: ReportTarget; onClose: () => void }) {
  const [reason, setReason] = useState<string>(target.kind === "kata" ? REPORT_REASONS[2] : REPORT_REASONS[0]);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const save = () => {
    addReport(target, reason, note);
    setSaved(true);
  };

  return createPortal(
    <div className="kj-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="kj-sheet report-sheet" role="dialog" aria-modal="true" aria-labelledby="report-title">
        <button type="button" className="kj-close" onClick={onClose} aria-label="Tutup">
          <X size={20} aria-hidden />
        </button>
        {saved ? (
          <div className="stack">
            <h2 id="report-title">Terima kasih, laporan tersimpan</h2>
            <p className="muted">
              Laporan disimpan di perangkat ini. Di halaman Laporan, kamu bisa menyalin atau mengunduh semua laporanmu untuk dikirim ke tim
              Tutur.
            </p>
            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Lanjut belajar
              </button>
              <Link className="btn btn-quiet" href="/laporan/">
                Lihat semua laporan
              </Link>
            </div>
          </div>
        ) : (
          <div className="stack">
            <h2 id="report-title">Laporkan kesalahan</h2>
            <div className="report-item">
              <span className="tiny muted">{target.where}</span>
              <ReportText text={target.text} />
              {target.answer && (
                <span className="small muted" dir="auto">
                  Jawaban kunci: {target.answer}
                </span>
              )}
            </div>
            <fieldset className="report-reasons">
              <legend className="small">Apa yang keliru?</legend>
              <div className="chips">
                {REPORT_REASONS.map((r) => (
                  <button key={r} type="button" className="chip" aria-pressed={reason === r} onClick={() => setReason(r)}>
                    {r}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="report-note">
              <span className="small">Catatan (boleh kosong)</span>
              <textarea
                className="exam-input"
                rows={3}
                value={note}
                maxLength={500}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Mis. jawaban yang benar seharusnya…, atau ejaan yang tepat…"
              />
            </label>
            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={save}>
                Simpan laporan
              </button>
              <button type="button" className="btn btn-quiet" onClick={onClose}>
                Batal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
