"use client";

import { useCallback, useEffect, useState } from "react";
import { CHUNK, loadChunk, type KanjiDetail, type KanjiLevel, type KanjiRow } from "@/lib/kanji";

/** Satu kanji di daftar: huruf, arti, jumlah goresan, dan nomor urutnya di tingkat itu. */
export interface Kan {
  k: string;
  m: string[];
  strokes: number;
  at: number;
}

export const toKan = ([k, m, strokes]: KanjiRow, at: number): Kan => ({ k, m: m.split(";").map((s) => s.trim()), strokes, at });

export type Details = Record<string, KanjiDetail>;

/** Rincian (bacaan, goresan, contoh kata) untuk beberapa kanji; berkasnya berisi 60 kanji sekaligus. */
export async function detailsOf(level: KanjiLevel, list: Kan[]): Promise<Details> {
  const parts = [...new Set(list.map((x) => Math.floor(x.at / CHUNK)))];
  return Object.assign({}, ...(await Promise.all(parts.map((i) => loadChunk(level, i)))));
}

export function useDetails(level: KanjiLevel, list: Kan[]): { details: Details | null; failed: boolean; retry: () => void } {
  const [state, setState] = useState<{ list: Kan[]; details: Details | null; failed: boolean }>({ list, details: null, failed: false });
  const [run, setRun] = useState(0);
  useEffect(() => {
    let live = true;
    detailsOf(level, list)
      .then((details) => live && setState({ list, details, failed: false }))
      .catch(() => live && setState({ list, details: null, failed: true }));
    return () => {
      live = false;
    };
  }, [level, list, run]);
  const retry = useCallback(() => {
    setState({ list, details: null, failed: false });
    setRun((n) => n + 1);
  }, [list]);
  return state.list === list ? { details: state.details, failed: state.failed, retry } : { details: null, failed: false, retry };
}
