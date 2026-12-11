"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";

/** Pengunjung yang belum memilih cara masuk diarahkan ke halaman awal bersama Ikana. Mesin pencari tidak. */
export function WelcomeRedirect() {
  const s = useAccount();
  const router = useRouter();
  useEffect(() => {
    if (!s.ready || s.account) return;
    if (/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)) return;
    router.replace("/mulai/");
  }, [s.ready, s.account, router]);
  return null;
}
