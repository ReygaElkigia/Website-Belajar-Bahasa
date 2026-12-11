"use client";

import Link from "@/components/Link";
import { Crown, LogIn } from "lucide-react";
import { isPremium, useAccount } from "@/lib/account";

/** Tombol akun di kepala situs: "Masuk" bila belum masuk, inisial nama bila sudah. */
export function AccountButton() {
  const s = useAccount();
  if (!s.ready) return <span className="acct-btn acct-btn-ghost" aria-hidden />;
  if (!s.account)
    return (
      <Link href="/mulai/" className="acct-btn acct-btn-login">
        <LogIn size={16} aria-hidden />
        <span className="acct-btn-text">Masuk</span>
      </Link>
    );
  const premium = isPremium(s);
  const name = s.account.name;
  return (
    <Link
      href="/langganan/"
      className="acct-btn"
      data-premium={premium || undefined}
      aria-label={`Akun ${name}${s.account.kind === "guest" ? " (tamu)" : ""}${premium ? ", Premium" : ""}. Buka langganan dan akun.`}
    >
      <span className="acct-avatar" aria-hidden>
        {name.charAt(0).toUpperCase()}
      </span>
      {premium && <Crown size={14} className="acct-crown" aria-hidden />}
    </Link>
  );
}
