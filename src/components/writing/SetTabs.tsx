"use client";

import { useEffect, useRef } from "react";
import type { PracticeSet } from "./StrokePractice";

type TabSet = Pick<PracticeSet, "id" | "title" | "group" | "tab">;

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
 * Katakana, Kanji N5, ...). Kelompok yang punya `group` (Hanzi per tingkat HSK,
 * jilid kanji N3–N1) menjadi satu tab di baris atas, dan pilihannya tampil di
 * baris kedua.
 */
export function SetTabs({ sets, value, onChange, label }: { sets: TabSet[]; value: string | undefined; onChange: (id: string) => void; label: string }) {
  const cur = sets.find((s) => s.id === value) ?? sets[0];
  // Baris atas: set tanpa group apa adanya, set dengan group digabung jadi satu tab, urutan tetap.
  const top: { key: string; text: string; first: string }[] = [];
  for (const s of sets) {
    const key = s.group ? `g:${s.group}` : s.id;
    if (!top.some((t) => t.key === key)) top.push({ key, text: s.group ?? s.title, first: s.id });
  }
  const curKey = cur?.group ? `g:${cur.group}` : cur?.id;
  const topRow = useReveal(curKey);
  const subRow = useReveal(cur?.id);
  if (sets.length < 2 || !cur) return null;

  const tab = (key: string, text: string, on: boolean, pick: () => void) => (
    <button key={key} type="button" className="chip" aria-pressed={on} onClick={pick}>
      {text}
    </button>
  );

  const inGroup = cur.group ? sets.filter((s) => s.group === cur.group) : [];
  return (
    <div className="sp-tabset">
      {top.length > 1 && (
        <div className="chips sp-tabs" role="group" aria-label={label} ref={topRow}>
          {top.map((t) => tab(t.key, t.text, t.key === curKey, () => t.key !== curKey && onChange(t.first)))}
        </div>
      )}
      {inGroup.length > 1 && (
        <div className="chips sp-tabs sp-tabs-sub" role="group" aria-label={`Pilihan ${cur.group}`} ref={subRow}>
          {inGroup.map((s) => tab(s.id, s.tab ?? s.title, s.id === cur.id, () => onChange(s.id)))}
        </div>
      )}
    </div>
  );
}
