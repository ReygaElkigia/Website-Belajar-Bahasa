import type { Metadata } from "next";
import { Welcome } from "@/components/account/Welcome";
import { concepts, languages, phraseConcepts, units } from "@/data";
import { exams } from "@/data/exams";
import { globeLangs } from "@/lib/summaries";

export const metadata: Metadata = {
  title: "Mulai bersama Ikana",
  description: "Putar bola dunia, dengar sapaan dalam 12 bahasa, lalu mulai belajar bersama Ikana. Bisa langsung sebagai tamu, tanpa daftar.",
};

export default function WelcomePage() {
  // Angka di slide fitur dihitung dari data, jadi selalu sesuai isi situs.
  const stats = {
    languages: languages.length,
    exams: exams.length,
    words: concepts.length + phraseConcepts.length,
    units: units.length,
  };
  return <Welcome stats={stats} langs={globeLangs()} />;
}
