import type { Metadata } from "next";
import { Welcome } from "@/components/account/Welcome";
import { concepts, languages, phraseConcepts, units } from "@/data";
import { exams } from "@/data/exams";

export const metadata: Metadata = {
  title: "Mulai bersama Ikana",
  description: "Kenalan dengan Ikana, pemandu belajar Tutur, lalu masuk sebagai tamu atau dengan Google untuk mulai belajar 12 bahasa dunia.",
};

export default function WelcomePage() {
  // Angka di slide fitur dihitung dari data, jadi selalu sesuai isi situs.
  const stats = {
    languages: languages.length,
    exams: exams.length,
    words: concepts.length + phraseConcepts.length,
    units: units.length,
  };
  return <Welcome stats={stats} />;
}
