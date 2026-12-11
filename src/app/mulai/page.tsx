import type { Metadata } from "next";
import { Welcome } from "@/components/account/Welcome";

export const metadata: Metadata = {
  title: "Mulai bersama Ikana",
  description: "Kenalan dengan Ikana, pemandu belajar Tutur, lalu masuk sebagai tamu atau dengan Google untuk mulai belajar 12 bahasa dunia.",
};

export default function WelcomePage() {
  return <Welcome />;
}
