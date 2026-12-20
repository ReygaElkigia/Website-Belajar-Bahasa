"use client";

import { useEffect } from "react";
import { getProfile } from "@/lib/profile";
import { getProgress } from "@/lib/progress";

/**
 * Daftar ujian dikelompokkan per bahasa dalam <details>. Setelah halaman dimuat, buka kelompok
 * bahasa yang sedang dipelajari (profil, progres, atau ujian yang pernah dicoba). Belum ada
 * bahasa sama sekali: buka kelompok pertama. Tautan #ujian-slug tetap membuka kelompoknya.
 */
export function OpenMyExamLangs({ examLang }: { examLang: Record<string, string> }) {
  useEffect(() => {
    const groups = [...document.querySelectorAll<HTMLDetailsElement>("details.exam-lang")];
    if (!groups.length) return;
    const mine = new Set<string>();
    const prof = getProfile();
    if (prof && !prof.skipped) mine.add(prof.lang);
    const p = getProgress();
    for (const slug of [...Object.keys(p.path), ...Object.keys(p.done), ...Object.keys(p.cards)]) mine.add(slug);
    for (const id of Object.keys(p.exams)) if (examLang[id]) mine.add(examLang[id]);
    const hash = decodeURIComponent(location.hash.slice(1));
    let opened = 0;
    for (const d of groups) {
      if (mine.has(d.dataset.lang ?? "") || d.id === hash) {
        d.open = true;
        opened++;
      }
    }
    if (!opened) groups[0].open = true;
    if (hash) document.getElementById(hash)?.scrollIntoView({ block: "start" });
  }, [examLang]);
  return null;
}
