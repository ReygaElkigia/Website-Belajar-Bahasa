"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";
import { useProfile } from "@/lib/profile";

/** Pengunjung yang belum memilih cara masuk diarahkan ke halaman awal bersama Ikana. Mesin pencari tidak. */
export function WelcomeRedirect() {
  const s = useAccount();
  const profile = useProfile();
  const router = useRouter();
  useEffect(() => {
    if (!s.ready || profile === undefined) return;
    if (/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)) return;
    if (!s.account) router.replace("/mulai/");
    // Sudah masuk tetapi belum menjawab pertanyaan perkenalan (mis. akun lama).
    else if (!profile) router.replace("/mulai/kenalan/");
  }, [s.ready, s.account, profile, router]);
  return null;
}
