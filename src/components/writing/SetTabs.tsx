"use client";

import { useEffect, useRef } from "react";
import type { PracticeSet } from "./StrokePractice";

type TabSet = Pick<PracticeSet, "id" | "title" | "group">;

/** Geser deretan tab (bukan halamannya) agar tab terpilih terlihat. */
function useReveal(key: string | undefined) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const r = row.current;
    const on = r?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!r || !on) return;
    const left = on.offsetLeft - r.offsetLeft;
    if (left < r.scrollLeft || left + on.offsetWidth > r.scrollLeft + r.clientWidth) r.scrollLeft = left - 16;
  }, [key]);
  return row;
}

/**
 * Tab kelompok huruf di atas latihan menulis: satu tab per kelompok (Hiragana,
 * Katakana, Kanji N5, ...). Kelompok yang punya `group` (Hanzi per tingkat HSK)
 * dipilih dua langkah: tingkat di baris atas, unit di baris bawahnya.
 */
export function SetTabs({ sets, value, onChange, label }: { sets: TabSet[]; value: string | undefined; onChange: (id: string) => void; label: string }) {
  const cur = sets.find((s) => s.id === value) ?? sets[0];
  const groups = [...new Set(sets.map((s) => s.group).filter((g): g is string => !!g))];
  const top = useReveal(groups.length ? cur?.group : cur?.id);
  const sub = useReveal(cur?.id);
  if (sets.length < 2 || !cur) return null;

  const tab = (key: string, text: string, on: boolean, pick: () => void) => (
    <button key={key} type="button" className="chip" aria-pressed={on} onClick={pick}>
      {text}
    </button>
  );

  if (!groups.length)
    return (
      <div className="chips sp-tabs" role="group" aria-label={label} ref={top}>
        {sets.map((s) => tab(s.id, s.title, s.id === cur.id, () => onChange(s.id)))}
      </div>
    );

  const inGroup = sets.filter((s) => s.group === cur.group);
  return (
    <div className="sp-tabset">
      <div className="chips sp-tabs" role="group" aria-label={label} ref={top}>
        {groups.map((g) => tab(g, g, g === cur.group, () => onChange(sets.find((s) => s.group === g)!.id)))}
      </div>
      <div className="chips sp-tabs sp-tabs-sub" role="group" aria-label={`Unit ${cur.group}`} ref={sub}>
        {inGroup.map((s) => tab(s.id, s.title, s.id === cur.id, () => onChange(s.id)))}
      </div>
    </div>
  );
}
