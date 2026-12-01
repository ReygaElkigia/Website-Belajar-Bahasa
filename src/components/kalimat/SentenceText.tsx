import { parseFurigana, type Kalimat } from "@/lib/kalimat";

/** Teks kalimat dalam bahasa sasaran, dengan furigana (Jepang) atau romanisasi di bawahnya. */
export function SentenceText({ s, tts, dir, hideReading }: { s: Kalimat; tts: string; dir: "ltr" | "rtl"; hideReading?: boolean }) {
  return (
    <span className="term sentence-text">
      <span className="term-word" lang={tts} dir={dir}>
        {s.f && !hideReading
          ? parseFurigana(s.f).map((p, i) =>
              p.rt ? (
                <ruby key={i}>
                  {p.base}
                  <rt>{p.rt}</rt>
                </ruby>
              ) : (
                <span key={i}>{p.base}</span>
              ),
            )
          : s.t}
      </span>
      {s.r && !hideReading && <span className="term-roman">{s.r}</span>}
    </span>
  );
}
