"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { MessageSquareQuote } from "lucide-react";
import { loadKalimat, type Kalimat, type KalimatData } from "@/lib/kalimat";
import { SpeakButton } from "@/components/Speak";
import { SentenceSource, SentenceText } from "./SentenceText";

/**
 * Kalimat nyata dari Tatoeba untuk satu unit. Datanya baru diunduh saat bagian
 * ini mendekati layar.
 */
export function RealSentences({ slug, unit, tts, dir, langName }: { slug: string; unit: string; tts: string; dir: "ltr" | "rtl"; langName: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<KalimatData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      loadKalimat(slug)
        .then(setData)
        .catch(() => setError(true));
    };
    if (typeof IntersectionObserver === "undefined") return start();
    const io = new IntersectionObserver(([en]) => en.isIntersecting && start(), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [slug]);

  const list: Kalimat[] = data?.unit[unit] ?? [];

  return (
    <div ref={box} className="real-sentences">
      <h2 className="mt-7 row" style={{ marginBottom: 8, gap: 10 }} id="kalimat">
        <MessageSquareQuote size={26} strokeWidth={2} aria-hidden style={{ color: "var(--pen)" }} />
        Kalimat nyata
      </h2>
      <p className="small muted" style={{ marginBottom: 20 }}>
        Contoh pemakaian kata di unit ini. Kebanyakan ditulis dan diterjemahkan para penutur di Tatoeba. Dengarkan dulu, lalu
        tutup terjemahannya dan coba pahami sendiri.
      </p>

      {error && <p className="small muted">Kalimat belum bisa dimuat. Cek koneksimu, lalu muat ulang halaman.</p>}
      {!data && !error && <p className="small muted" aria-live="polite">Memuat kalimat…</p>}
      {data && list.length === 0 && (
        <p className="small muted">Belum ada kalimat Tatoeba yang cocok untuk unit ini dalam bahasa {langName}.</p>
      )}

      {list.length > 0 && (
        <>
          <ul className="vocab sentences">
            {list.map((s) => (
              <li key={s.id} className="vocab-row">
                <SentenceText s={s} tts={tts} dir={dir} />
                <span className="vocab-meaning">
                  <span style={{ fontWeight: 600 }}>{s.ind}</span>
                  <SentenceSource s={s} />
                </span>
                <SpeakButton text={s.t} lang={tts} />
              </li>
            ))}
          </ul>
          <div className="btn-row mt-4">
            <Link className="btn btn-primary btn-sm" href={`/bahasa/${slug}/kalimat/?unit=${unit}&latih=1`}>
              Latih kalimat unit ini
            </Link>
          </div>
          <p className="tiny muted mt-3">
            Sumber:{" "}
            <a href={data!.url} target="_blank" rel="noreferrer">
              Tatoeba
            </a>
            , lisensi{" "}
            <a href={data!.lisensiUrl} target="_blank" rel="noreferrer">
              {data!.lisensi}
            </a>
            .
          </p>
        </>
      )}
    </div>
  );
}
