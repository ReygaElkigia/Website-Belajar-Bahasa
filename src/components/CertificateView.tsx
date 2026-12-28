"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, Printer } from "lucide-react";
import { PASS, useProgress } from "@/lib/progress";
import { useAccount } from "@/lib/account";
import { unitsFor } from "@/data/curriculum";
import { Flag } from "@/components/Flag";
import type { LangLite } from "./ProgressView";

/** Ringkasan kemampuan per level, dirumuskan sendiri mengikuti gambaran umum CEFR. */
const CAN_DO: Record<string, string> = {
  A1: "memahami dan memakai ungkapan sehari-hari yang sangat dasar: menyapa, memperkenalkan diri, dan menjawab pertanyaan sederhana.",
  A2: "berkomunikasi dalam urusan rutin seperti berbelanja, memesan makanan, bertanya arah, dan bercerita singkat tentang diri sendiri.",
  B1: "menangani sebagian besar situasi saat bepergian, menceritakan pengalaman, dan menyampaikan pendapat dengan alasan sederhana.",
  B2: "berbicara cukup lancar dengan penutur asli dan memahami gagasan utama teks tentang topik konkret maupun abstrak.",
  C1: "memakai bahasa secara luwes untuk keperluan sosial, akademik, dan pekerjaan, serta memahami teks panjang yang menuntut.",
  C2: "memahami hampir semua yang didengar atau dibaca dan mengungkapkan diri secara spontan, lancar, dan tepat.",
};

const NAME_KEY = "tutur:nama-sertifikat";

interface Props {
  name: string;
  langName: string;
  slug: string;
  level: string;
  date: string;
  units: string[];
}

function Sheet({ name, langName, slug, level, date, units }: Props) {
  const when = new Date(`${date}T12:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const no = `TTR-${slug.slice(0, 3).toUpperCase()}-${level}-${date.replace(/-/g, "")}`;
  return (
    <article className="cert-sheet" aria-label={`Sertifikat bahasa ${langName} ${level}`}>
      <div className="cert-inner">
        <header className="cert-head">
          <span className="cert-brand">Tutur</span>
          <Flag slug={slug} size={34} />
        </header>
        <p className="cert-kicker">Sertifikat Penyelesaian</p>
        <p className="cert-given">diberikan kepada</p>
        <h1 className="cert-name">{name.trim() || "Pelajar Tutur"}</h1>
        <p className="cert-body">
          yang telah menyelesaikan seluruh {units.length} unit tingkat <b>{level}</b> bahasa <b>{langName}</b> di Tutur, dan kini mampu{" "}
          {CAN_DO[level] ?? "memakai materi tingkat ini."}
        </p>
        <p className="cert-units">{units.join(" · ")}</p>
        <footer className="cert-foot">
          <div>
            <span className="cert-label">Tanggal</span>
            <span>{when}</span>
          </div>
          <div className="cert-seal" aria-hidden>
            <span>{level}</span>
          </div>
          <div>
            <span className="cert-label">Nomor</span>
            <span>{no}</span>
          </div>
        </footer>
        <p className="cert-note">Sertifikat ini mencatat penyelesaian materi di Tutur dan bukan sertifikat resmi CEFR.</p>
      </div>
    </article>
  );
}

/** Halaman sertifikat: ?b=<bahasa>&l=<level>. Hanya tampil bila level itu sudah tuntas. */
export function CertificateView({ languages }: { languages: LangLite[] }) {
  const p = useProgress();
  const acct = useAccount();
  const [q, setQ] = useState<{ b: string; l: string } | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const s = new URLSearchParams(window.location.search);
    setQ({ b: s.get("b") ?? "", l: (s.get("l") ?? "").toUpperCase() });
    let saved = "";
    try {
      saved = localStorage.getItem(NAME_KEY) ?? "";
    } catch {
      /* abaikan */
    }
    setName(saved);
  }, []);

  // Nama akun dipakai sebagai isian awal bila belum pernah diisi.
  useEffect(() => {
    if (!name && acct.account && acct.account.kind !== "guest") setName(acct.account.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acct.account]);

  if (!q) return <div style={{ minHeight: 480 }} aria-busy="true" />;

  const lang = languages.find((l) => l.slug === q.b);
  const date = lang ? p.certs[lang.slug]?.[q.l] : undefined;
  const inLevel = lang ? unitsFor(lang.slug).filter((u) => u.level === q.l) : [];

  if (!lang || !inLevel.length) {
    return (
      <div className="empty">
        <p>Sertifikat tidak ditemukan.</p>
        <Link className="btn btn-primary" href="/progres/#sertifikat">
          Lihat sertifikatmu
        </Link>
      </div>
    );
  }

  if (!date) {
    const done = inLevel.filter((u) => (p.done[lang.slug]?.[u.id] ?? 0) >= PASS).length;
    return (
      <div className="empty">
        <p>
          Sertifikat bahasa {lang.name} {q.l} belum terbuka. Baru {done} dari {inLevel.length} unit yang selesai. Tuntaskan semua unit
          di tingkat ini untuk membukanya.
        </p>
        <Link className="btn btn-primary" href={`/bahasa/${lang.slug}/jalur/`}>
          Lanjut belajar
        </Link>
      </div>
    );
  }

  const props: Props = { name, langName: lang.name, slug: lang.slug, level: q.l, date, units: inLevel.map((u) => u.title) };
  const saveName = (v: string) => {
    setName(v);
    try {
      localStorage.setItem(NAME_KEY, v);
    } catch {
      /* abaikan */
    }
  };

  return (
    <div className="cert-page">
      <div className="cert-tools">
        <Link href="/progres/#sertifikat" className="btn btn-quiet">
          <ArrowLeft size={18} aria-hidden /> Progres
        </Link>
        <label className="cert-name-field">
          <span className="small">Nama di sertifikat</span>
          <input className="cert-input" value={name} maxLength={48} onChange={(e) => saveName(e.target.value)} placeholder="Tulis namamu" />
        </label>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          <Printer size={18} aria-hidden /> Cetak atau simpan PDF
        </button>
      </div>
      <div className="cert-frame">
        <Sheet {...props} />
      </div>
      {createPortal(
        <div className="cert-print">
          <Sheet {...props} />
        </div>,
        document.body,
      )}
    </div>
  );
}
