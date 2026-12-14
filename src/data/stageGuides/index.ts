import { ASIA } from "./asia";
import { EROPA } from "./eropa";
import type { StageGuide } from "./types";

export type { StageGuide };

const GUIDES: Record<string, Record<string, StageGuide>> = { ...ASIA, ...EROPA };

/** Penjelasan satu tahap, atau undefined bila belum ditulis. */
export const stageGuide = (slug: string, stageId: string): StageGuide | undefined => GUIDES[slug]?.[stageId];
