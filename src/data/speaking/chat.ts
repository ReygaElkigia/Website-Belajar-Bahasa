/**
 * Bahan latihan Tanya jawab dengan Ikana, disusun dari bahan yang sudah ada:
 * dialog Percakapan tiap unit (A1–C2) dan pertanyaan Bicara bebas (B2–C2).
 * Dipakai halaman server per bahasa agar hanya bahasa itu yang termuat.
 */

import type { Language } from "../types";
import { unitsFor } from "../curriculum";
import type { ChatLine, ChatTopic, ChatTurn } from "@/lib/ikanaChat";
import { dialogFor, freeFor } from ".";

const line = (it: { word: string; roman?: string; baca?: string; meaning: string }): ChatLine => ({
  word: it.word,
  ...(it.roman ? { roman: it.roman } : {}),
  ...(it.baca ? { baca: it.baca } : {}),
  meaning: it.meaning,
});

export function chatTopics(lang: Language): ChatTopic[] {
  const out: ChatTopic[] = [];
  for (const u of unitsFor(lang.slug)) {
    const turns: ChatTurn[] = [];
    const d = dialogFor(lang, u.id);
    if (d) {
      // Baris Ikana (a) diikuti baris pengguna (b) menjadi satu giliran tanya jawab.
      for (let i = 0; i + 1 < d.lines.length; i++) {
        if (d.lines[i].who === "a" && d.lines[i + 1].who === "b") {
          turns.push({ ask: line(d.lines[i]), example: line(d.lines[i + 1]), kind: "dialog" });
        }
      }
    }
    for (const f of freeFor(lang, u.id) ?? []) {
      turns.push({ ask: line(f.question), example: line(f.answer), keywords: f.keywords.map((k) => k.word), kind: "open" });
    }
    if (!turns.length) continue;
    out.push({
      id: u.id,
      title: u.title,
      level: u.level,
      ...(d ? { partner: d.partner, scene: d.scene, ...(d.you ? { you: d.you } : {}) } : {}),
      turns,
    });
  }
  return out;
}
