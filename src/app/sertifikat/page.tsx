import type { Metadata } from "next";
import { languages } from "@/data";
import { CertificateView } from "@/components/CertificateView";

export const metadata: Metadata = {
  title: "Sertifikat",
  description: "Sertifikat penyelesaian tingkat di Tutur, siap dicetak atau disimpan sebagai PDF.",
  robots: { index: false, follow: false },
};

export default function CertificatePage() {
  return (
    <section className="section" style={{ paddingTop: 32 }}>
      <div className="wrap">
        <CertificateView languages={languages.map((l) => ({ slug: l.slug, name: l.name }))} />
      </div>
    </section>
  );
}
