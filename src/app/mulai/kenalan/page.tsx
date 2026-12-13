import type { Metadata } from "next";
import { languages } from "@/data";
import { exams } from "@/data/exams";
import { Onboarding } from "@/components/account/Onboarding";

export const metadata: Metadata = {
  title: "Kenalan dulu",
  description: "Beberapa pertanyaan singkat agar Tutur bisa menyesuaikan beranda dengan tujuan belajarmu.",
  robots: { index: false, follow: false },
};

export default function OnboardingPage() {
  return (
    <Onboarding
      languages={languages.map((l) => ({ slug: l.slug, name: l.name, native: l.native }))}
      exams={exams.map((e) => ({ id: e.id, name: e.name, lang: e.lang }))}
    />
  );
}
