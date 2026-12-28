"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { SceneBackdrop } from "@/components/anime/SceneBackdrop";
import { TuuSprite } from "@/components/companion/TuuSprite";
import { slideOut } from "@/components/lesson/lessonFx";
import type { DailyPhrase } from "@/data/daily";
import { themeFor, themeVars } from "@/data/themes";
import type { DailyResult } from "@/lib/daily";
import { micSupported } from "@/lib/useMic";
import type { DailyLangProps } from "./PhraseRow";
import { SayTask, type Scene } from "./SayTask";

/**
 * Panggung layar penuh: Ikana mengucapkan satu kalimat, pengguna menirukan.
 * `phrases` adalah seluruh barisan; yang sudah punya hasil di `before` dilompati.
 */
export function SpeakRoom({
  lang,
  title,
  phrases,
  pool,
  before = [],
  voice,
  onResult,
  onExit,
  end,
}: {
  lang: DailyLangProps;
  title: string;
  phrases: DailyPhrase[];
  pool: DailyPhrase[];
  before?: DailyResult[];
  voice: boolean;
  onResult: (r: DailyResult) => void;
  onExit: () => void;
  /** Layar penutup, dengan semua hasil termasuk yang sudah ada sebelumnya. */
  end: (results: DailyResult[]) => React.ReactNode;
}) {
  const [results, setResults] = useState(before);
  const [i, setI] = useState(() => phrases.findIndex((p) => !before.some((r) => r.id === p.id)));
  const [scene, setScene] = useState<Scene>({ mood: "wave", text: "Dengarkan aku, ya!" });
  const [canMic] = useState(micSupported);
  const box = useRef<HTMLDivElement>(null);
  const step = useRef<HTMLDivElement>(null);
  const phrase = i >= 0 ? phrases[i] : undefined;

  useEffect(() => {
    document.body.dataset.minigame = "";
    box.current?.focus({ preventScroll: true });
    return () => {
      delete document.body.dataset.minigame;
    };
  }, []);
  const exit = useRef(onExit);
  useEffect(() => {
    exit.current = onExit;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && exit.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const following = phrases.findIndex((p, k) => k > i && !results.some((r) => r.id === p.id));
  const go = () =>
    slideOut(step.current, () => {
      setI(following);
      box.current?.scrollTo({ top: 0 });
    });
  const stateOf = (p: DailyPhrase) => {
    const r = results.find((x) => x.id === p.id);
    return r ? (r.ok ? "ok" : "bad") : p === phrase ? "now" : undefined;
  };

  // Langsung di <body>: pembungkus halaman memakai transform yang mengunci position: fixed.
  return createPortal(
    <div className="dl-room themed" style={themeVars(themeFor(lang.slug))} ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} data-end={!phrase || undefined}>
      <div className="dl-sky" aria-hidden>
        <SceneBackdrop theme={themeFor(lang.slug)} compact />
      </div>
      {phrase ? (
        <>
          <header className="dl-top">
            <button type="button" className="dl-close" onClick={onExit} aria-label="Tutup">
              <X size={22} aria-hidden />
            </button>
            <span className="dl-steps" role="img" aria-label={`Kalimat ${i + 1} dari ${phrases.length}`}>
              {phrases.map((p) => (
                <i key={p.id} data-state={stateOf(p)} />
              ))}
            </span>
            <span className="dl-no" aria-hidden>
              {i + 1}/{phrases.length}
            </span>
          </header>
          <div className="dl-host">
            <TuuSprite mood={scene.mood} size={112} live />
            <p className="dl-bubble" key={scene.text}>
              {scene.text}
            </p>
          </div>
          <div className="dl-step" ref={step} key={phrase.id}>
            <SayTask
              phrase={phrase}
              pool={pool}
              lang={lang}
              voice={voice}
              canMic={canMic}
              onScene={setScene}
              onResult={(r) => {
                setResults((l) => [...l, r]);
                onResult(r);
              }}
              onNext={go}
              nextLabel={following < 0 ? "Lihat hasil" : "Lanjut"}
            />
          </div>
        </>
      ) : (
        end(results)
      )}
    </div>,
    document.body,
  );
}
