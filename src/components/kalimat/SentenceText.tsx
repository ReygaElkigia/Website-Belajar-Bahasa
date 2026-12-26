import { ExternalLink } from "lucide-react";
import { Words } from "@/components/bacaan/Words";
import { tatoebaUrl, type Kalimat } from "@/lib/kalimat";

/** Teks kalimat dalam bahasa sasaran, dengan furigana (Jepang) atau romanisasi di bawahnya. */
export function SentenceText({ s, tts, dir }: { s: Kalimat; tts: string; dir: "ltr" | "rtl" }) {
  return (
    <span className="term sentence-text">
      <span className="term-word" lang={tts} dir={dir}>
        <Words text={s.t} furigana={s.f} />
      </span>
      {s.r && <span className="term-roman">{s.r}</span>}
    </span>
  );
}

/** Asal kalimat: tautan ke Tatoeba, atau catatan bahwa contohnya ditulis Tutur. */
export function SentenceSource({ s }: { s: Kalimat }) {
  if (s.src === "tutur")
    return (
      <span className="sentence-src sentence-own tiny" title="Ditulis Tutur karena Tatoeba belum punya kalimat yang cocok untuk unit ini">
        Contoh Tutur · belum diperiksa penutur asli
      </span>
    );
  return (
    <a className="sentence-src tiny" href={tatoebaUrl(s.id)} target="_blank" rel="noreferrer" title="Lihat di Tatoeba">
      Tatoeba #{s.id}
      {s.via ? " · lewat bahasa Inggris" : ""}
      <ExternalLink size={11} aria-hidden />
    </a>
  );
}
