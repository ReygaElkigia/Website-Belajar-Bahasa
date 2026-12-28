"use client";

import Link from "@/components/Link";
import { Crown, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { isPremium, isPremiumLevel, useAccount } from "@/lib/account";

/**
 * Mengunci isi Premium. Isi tetap dirender di HTML statis (mesin pencari dan
 * pembaca tanpa JavaScript tetap melihatnya); di peramban, pengunjung tanpa
 * Premium melihat kartu kunci sebagai gantinya.
 * Pakai `level` (A1–C2; B1 ke atas terkunci) atau `locked` langsung.
 */
export function PremiumGate({
  level,
  locked,
  what = "materi ini",
  section = false,
  children,
}: {
  level?: string;
  locked?: boolean;
  what?: string;
  /** Kartu kunci menggantikan satu <section> penuh: beri bingkai section dan wrap. */
  section?: boolean;
  children: ReactNode;
}) {
  const s = useAccount();
  const needs = locked ?? isPremiumLevel(level);
  if (!needs || !s.ready || isPremium(s)) return <>{children}</>;
  const lock = <PremiumLock level={level} what={what} />;
  return section ? (
    <section className="section">
      <div className="wrap">{lock}</div>
    </section>
  ) : (
    lock
  );
}

/** Hook untuk komponen yang memutuskan sendiri (mis. LessonRunner). */
export function usePremiumLocked(level?: string, locked?: boolean) {
  const s = useAccount();
  const needs = locked ?? isPremiumLevel(level);
  return needs && s.ready && !isPremium(s);
}

export function PremiumLock({ level, what = "materi ini" }: { level?: string; what?: string }) {
  const s = useAccount();
  return (
    <div className="premium-lock" role="region" aria-label="Materi Premium">
      <span className="premium-lock-icon" aria-hidden>
        <Lock size={22} />
      </span>
      <div className="premium-lock-body">
        <p className="premium-lock-title">
          <Crown size={16} aria-hidden /> {level ? `Tingkat ${level} ke atas` : "Materi lanjutan"} khusus Premium
        </p>
        <p className="small muted">
          Mau membuka {what}? Berlangganan Tutur Premium, mulai Rp29.000 per bulan. Level A1 dan A2 tetap gratis.
        </p>
        <div className="row" style={{ gap: 8, flexWrap: "wrap", marginTop: 12 }}>
          <Link href="/langganan/" className="btn btn-primary">
            Lihat paket Premium
          </Link>
          {!s.account && (
            <Link href="/mulai/" className="btn btn-quiet">
              Masuk dulu
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
