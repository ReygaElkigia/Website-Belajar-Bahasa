"use client";

import { Fragment } from "react";
import { Volume2 } from "lucide-react";
import { ROLES, type Parsed, type Role } from "@/data/coach/types";
import type { TeachSlide } from "@/data/languageIntro";
import { speak } from "@/lib/speech";

/** Bahasa tanpa spasi antarkata: potongan kalimat disambung langsung saat dibacakan. */
const NO_SPACE = /^(ja|zh|th)/;

/**
 * Isi slide Trik guru les di bawah ucapan Ikana: rumus papan tulis, langkah
 * menerapkan, dan bedah kalimat S-P-O-K (kalimat asli di atas, padanan
 * Indonesia di bawah, warna peran sama agar perpindahan urutannya terlihat).
 */
export function CoachBoard({ slide, tts, dir }: { slide: TeachSlide; tts: string; dir?: string }) {
  const used = new Set<Role>();
  slide.parse?.forEach((p) => [...p.target, ...p.native].forEach((s) => used.add(s.role)));
  slide.formula?.forEach((f) => f.role && used.add(f.role));
  const legend = (Object.keys(ROLES) as Role[]).filter((r) => used.has(r));

  return (
    <div className="coach">
      {slide.formula && (
        <div className="coach-board">
          <span className="coach-label">Rumus</span>
          <span className="coach-formula" lang={tts} dir={dir}>
            {slide.formula.map((p, k) => (
              <Fragment key={k}>
                {p.join && (
                  <i className="coach-plus" aria-hidden>
                    {p.join}
                  </i>
                )}
                <b data-role={p.role}>{p.text}</b>
              </Fragment>
            ))}
          </span>
        </div>
      )}

      {slide.steps && (
        <div>
          <span className="coach-label">Cara pakainya</span>
          <ol className="teach-points coach-steps">
            {slide.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      {slide.parse && (
        <div>
          <span className="coach-label">Bedah kalimat</span>
          {slide.parse.map((p, k) => (
            <ParseRow key={k} p={p} tts={tts} dir={dir} />
          ))}
          {legend.length > 0 && (
            <dl className="coach-legend">
              {legend.map((r) => (
                <div key={r}>
                  <dt data-role={r}>{r}</dt>
                  <dd>
                    {ROLES[r].name}: {ROLES[r].ask}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}
    </div>
  );
}

function ParseRow({ p, tts, dir }: { p: Parsed; tts: string; dir?: string }) {
  const full = p.target.map((s) => s.text).join(NO_SPACE.test(tts) ? "" : " ");
  return (
    <figure className="parse">
      <div className="parse-line">
        <button type="button" className="parse-speak" onClick={() => speak(full, tts)} aria-label={`Dengarkan: ${full}`}>
          <Volume2 size={18} aria-hidden />
        </button>
        <ol className="parse-segs" lang={tts} dir={dir}>
          {p.target.map((s, k) => (
            <li key={k} className="parse-seg" data-role={s.role}>
              <span className="parse-text">{s.text}</span>
              {s.roman && (
                <span className="parse-roman" lang="id" dir="ltr">
                  {s.roman}
                </span>
              )}
              <span className="parse-role" aria-label={ROLES[s.role].name}>
                {s.role}
              </span>
              {s.note && (
                <span className="parse-note" lang="id" dir="ltr">
                  {s.note}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="parse-line parse-native">
        <span className="parse-flag">ID</span>
        <ol className="parse-segs">
          {p.native.map((s, k) => (
            <li key={k} className="parse-seg" data-role={s.role}>
              <span className="parse-text">{s.text}</span>
              <span className="parse-role" aria-label={ROLES[s.role].name}>
                {s.role}
              </span>
              {s.note && <span className="parse-note">{s.note}</span>}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
