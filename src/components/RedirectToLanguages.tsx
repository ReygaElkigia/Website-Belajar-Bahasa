"use client";

import { useEffect } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Mengalihkan alamat lama /bahasa/ ke daftar bahasa di Beranda. */
export function RedirectToLanguages() {
  useEffect(() => {
    window.location.replace(`${BASE}/#bahasa`);
  }, []);
  return null;
}
