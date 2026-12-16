/**
 * Slide pelajaran Pengantar di awal setiap unit, seperti guru les membuka
 * pertemuan: tujuan unit dan contoh frasa yang akan dikuasai, penjelasan
 * setiap aturan tata bahasa unit itu, lalu urutan pelajaran berikutnya.
 */

import { unitVocab } from ".";
import { unitPhrasesAll } from "./speaking";
import type { GrammarTopic } from "./grammarPractice";
import type { TeachSlide } from "./languageIntro";
import { coachSlide } from "./coach";
import type { Language, Unit } from "./types";
import { LESSON_INTRO, lessonDefs } from "@/lib/lessons";

export function unitTeach(l: Language, u: Unit, index: number, topics: GrammarTopic[], review?: GrammarTopic): TeachSlide[] {
  const words = unitVocab(l, u.id).length;
  const phrases = unitPhrasesAll(l, u.id);
  // Frasa pendek lebih mudah ditiru di awal unit.
  const sample = [...phrases].sort((a, b) => a.term.word.length - b.term.word.length).slice(0, 3);
  const rules = topics.filter((t) => t.body);

  const goal: TeachSlide = {
    kicker: `Unit ${index + 1} · ${u.level}`,
    title: u.title,
    say: `${u.summary}\n\nDi unit ini ada ${words} kata baru dan ${phrases.length} frasa${rules.length ? `, ditambah ${rules.length === 1 ? "satu aturan" : `${rules.length} aturan`} tata bahasa` : ""}. Coba dengarkan beberapa frasa yang sudah bisa kamu pakai di akhir unit nanti.`,
    examples: sample.map((p) => ({ text: p.term.word, roman: p.term.roman ?? p.term.baca, meaning: p.meaning })),
    mood: "wave",
  };

  const grammar: TeachSlide[] = rules.flatMap((t, i) => {
    const slide: TeachSlide = {
      kicker: rules.length > 1 ? `Tata bahasa ${i + 1} dari ${rules.length}` : "Tata bahasa",
      title: t.title,
      say: t.body,
      examples: t.examples.slice(0, 3),
      mood: i % 2 ? "focus" : "think",
    };
    // Sesudah penjelasan, Ikana memberi trik guru les: pengandaian, rumus, dan bedah kalimat.
    return t.coach ? [slide, coachSlide(t.title, t.coach, `${l.slug}/${u.id}`)] : [slide];
  });

  // Tidak ada aturan baru: ulas aturan terakhir dari unit sebelumnya.
  const recap: TeachSlide[] =
    !rules.length && review
      ? [
          {
            kicker: "Ulas lagi",
            title: review.title,
            say: `Unit ini tidak membawa aturan baru, jadi kita ulang dulu aturan dari unit sebelumnya. ${review.body}`,
            examples: review.examples.slice(0, 3),
            mood: "wink",
          },
          ...(review.coach ? [coachSlide(review.title, review.coach, `${l.slug}/${u.id}`)] : []),
        ]
      : [];

  const plan: TeachSlide = {
    kicker: "Rencana belajar",
    title: "Urutan pelajaran unit ini",
    say: rules.some((t) => t.drills.length)
      ? "Sekarang coba tiga soal singkat tentang aturan tadi. Setelah itu, ikuti pelajaran unit ini dari atas ke bawah. Aturan tadi nanti muncul lagi di latihan kalimat."
      : recap.length
        ? "Coba tiga soal ulangan singkat dulu. Sisanya, unit ini fokus pada kata dan ungkapan baru. Ikuti saja pelajarannya dari atas ke bawah."
        : "Unit ini fokus pada kata dan ungkapan. Ikuti pelajarannya dari atas ke bawah, satu per satu.",
    points: planOf(u.id),
    mood: "proud",
  };

  return [goal, ...grammar, ...recap, plan];
}

/** Ringkasan urutan pelajaran unit per jenis, mis. "Kata baru (5 pelajaran): …". */
function planOf(unit: string): string[] {
  const defs = lessonDefs(unit).filter((d) => d.n !== LESSON_INTRO);
  const count = (icon: string) => defs.filter((d) => d.icon === icon).length;
  const times = (n: number) => (n > 1 ? ` (${n} pelajaran)` : "");
  const out: string[] = [];
  const words = count("book");
  if (words) out.push(`Kata baru${times(words)}: lima kata per pelajaran, dengan gambar dan suara.`);
  const use = count("puzzle");
  if (use) out.push(`Latihan kalimat${times(use)}: pakai kata baru dan aturan tadi dalam kalimat.`);
  const phrases = count("chat");
  if (phrases) out.push(`Frasa${times(phrases)}: ungkapan siap pakai untuk kamu susun dan dengarkan.`);
  if (count("talk")) out.push("Percakapan: dengarkan dialog, lalu bermain peran.");
  if (count("free")) out.push("Bicara bebas: jawab pertanyaan dengan kalimatmu sendiri.");
  out.push("Tantangan unit: ulangan semua materi. Kamu lulus kalau akurasinya minimal 70%.");
  return out;
}
