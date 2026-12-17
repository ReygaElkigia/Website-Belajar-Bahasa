import type { Exam } from "./types";
import { inggrisExams } from "./inggris";
import { inggrisExams2 } from "./inggris2";
import { pteBank } from "./bank/pte";
import { ieltsBank } from "./bank/ielts";
import { toeflBank } from "./bank/toefl";
import { toeflItpBank } from "./bank/toefl-itp";
import { toeicBank } from "./bank/toeic";
import { b2FirstBank } from "./bank/b2-first";
import { duolingoBank } from "./bank/duolingo";
import { jlptN5Bank } from "./bank/jlpt-n5";
import { jlptN4Bank } from "./bank/jlpt-n4";
import { topik1Bank } from "./bank/topik-1";
import { hsk1Bank } from "./bank/hsk-1";
import { hsk2Bank } from "./bank/hsk-2";
import { goetheA1Bank } from "./bank/goethe-a1";
import { delfA1Bank } from "./bank/delf-a1";
import { deleA1Bank } from "./bank/dele-a1";
import { cilsA1Bank } from "./bank/cils-a1";
import { trkiTeuBank } from "./bank/trki-teu";
import { toaflBank } from "./bank/toafl";
import { cuTflBank } from "./bank/cu-tfl";
import { hindiA1Bank } from "./bank/hindi-a1";
import { jlptN3Bank } from "./bank/jlpt-n3";
import { topik2Bank } from "./bank/topik-2";
import { hsk3Bank } from "./bank/hsk-3";
import { goetheA2Bank } from "./bank/goethe-a2";
import { delfA2Bank } from "./bank/delf-a2";
import { deleA2Bank } from "./bank/dele-a2";
import { cilsA2Bank } from "./bank/cils-a2";
import { trkiTbuBank } from "./bank/trki-tbu";
import { jlptN2Bank } from "./bank/jlpt-n2";
import { hsk4Bank } from "./bank/hsk-4";
import { goetheB1Bank } from "./bank/goethe-b1";
import { delfB1Bank } from "./bank/delf-b1";
import { deleB1Bank } from "./bank/dele-b1";
import { cilsB1Bank } from "./bank/cils-uno-b1";
import { trki1Bank } from "./bank/trki-1";
import { hindiA2Bank } from "./bank/hindi-a2";
import { cimaA2Bank } from "./bank/cima-a2";
import { goetheB2Bank } from "./bank/goethe-b2";
import { delfB2Bank } from "./bank/delf-b2";
import { deleB2Bank } from "./bank/dele-b2";
import { cilsB2Bank } from "./bank/cils-due-b2";
import { trki2Bank } from "./bank/trki-2";
import { hsk5Bank } from "./bank/hsk-5";
import { cimaB1Bank } from "./bank/cima-b1";
import { hindiB1Bank } from "./bank/hindi-b1";
import { cuTflIntermediateBank } from "./bank/cu-tfl-intermediate";
import { jlptN1Bank } from "./bank/jlpt-n1";
import { hsk6Bank } from "./bank/hsk-6";
import { goetheC1Bank } from "./bank/goethe-c1";
import { dalfC1Bank } from "./bank/dalf-c1";
import { deleC1Bank } from "./bank/dele-c1";
import { cilsTreBank } from "./bank/cils-tre-c1";
import { cimaB2Bank } from "./bank/cima-b2";
import { hindiB2Bank } from "./bank/hindi-b2";
import { cuTflAdvancedBank } from "./bank/cu-tfl-advanced";
import { hsk79Bank } from "./bank/hsk-7-9";
import { goetheC2Bank } from "./bank/goethe-c2";
import { dalfC2Bank } from "./bank/dalf-c2";
import { deleC2Bank } from "./bank/dele-c2";
import { trki3Bank } from "./bank/trki-3";
import { trki4Bank } from "./bank/trki-4";
import { cilsQuattroBank } from "./bank/cils-quattro-c2";
import { cimaC1Bank } from "./bank/cima-c1";
import { hindiC1Bank } from "./bank/hindi-c1";
import { cuTflSuperiorBank } from "./bank/cu-tfl-superior";
import { a2KeyBank } from "./bank/a2-key";
import { b1PreliminaryBank } from "./bank/b1-preliminary";
import { c1AdvancedBank } from "./bank/c1-advanced";
import { c2ProficiencyBank } from "./bank/c2-proficiency";
import { cimaA1Bank } from "./bank/cima-a1";
import { cimaC2Bank } from "./bank/cima-c2";
import { hindiC2Bank } from "./bank/hindi-c2";
import { cuTflDistinguishedBank } from "./bank/cu-tfl-distinguished";
import { topikSpeakingBank } from "./bank/topik-speaking";
import { a2Key, b1Preliminary } from "./cambridgeLower";
import { c1Advanced, c2Proficiency } from "./cambridgeUpper";
import { asiaExams } from "./asia";
import { eropaExams } from "./eropa";
import { jlptHigher } from "./jlpt";
import { hskHigher } from "./hsk";
import { topik2, topikSpeaking } from "./topik";
import { goetheHigher } from "./goethe";
import { delfHigher } from "./delf";
import { deleHigher } from "./dele";
import { cilsHigher, torflHigher } from "./torflcils";
import { torflC2 } from "./trki4";
import { cilsC2 } from "./cilsQuattro";
import { cimaHigher } from "./cima";
import { cutflHigher } from "./cutflLevels";
import { hindiHigher } from "./hindiLevels";
import { EXTRA_1 } from "./extra1";
import { EXTRA_2 } from "./extra2";
import { EXTRA_3 } from "./extra3";
import { EXTRA_4 } from "./extra4";
import { EXTRA_5 } from "./extra5";
import { EXTRA_6 } from "./extra6";
import { EXTRA_7 } from "./extra7";
import { EXTRA_8 } from "./extra8";
import type { PracticePart } from "./types";

/** Level lanjutan diletakkan tepat setelah level dasarnya. */
const after: Record<string, Exam[]> = {
  "jlpt-n5": jlptHigher,
  "topik-1": [topik2, topikSpeaking],
  "hsk-1": hskHigher,
  "goethe-a1": goetheHigher,
  "delf-a1": delfHigher,
  "dele-a1": deleHigher,
  "trki-teu": [...torflHigher, torflC2],
  "cils-a1": [...cilsHigher, cilsC2],
  toafl: cimaHigher,
  "cu-tfl": cutflHigher,
  "hindi-a1": hindiHigher,
};
const withLevels = (list: Exam[]) => list.flatMap((e) => [e, ...(after[e.id] ?? [])]);

/** Satu ujian per keluarga (level pertama), untuk daftar ringkas. */
export const baseExams: Exam[] = [...inggrisExams, ...inggrisExams2, ...asiaExams, ...eropaExams];

/** Ujian Cambridge lain mengapit B2 First supaya urut dari A2 Key sampai C2 Proficiency. */
const withCambridge = (list: Exam[]) =>
  list.flatMap((e) => (e.id === "b2-first" ? [a2Key, b1Preliminary, e, c1Advanced, c2Proficiency] : [e]));

export const exams: Exam[] = [
  ...withCambridge([...inggrisExams, ...inggrisExams2]),
  ...withLevels(asiaExams),
  ...withLevels(eropaExams),
];

/** Ujian setingkat A2 yang gratis, di samping ujian level pertama tiap keluarga (baseExams). */
const FREE_A2 = ["a2-key", "cima-a1", "jlpt-n4", "hsk-2", "goethe-a2", "delf-a2", "dele-a2", "trki-tbu", "cils-a2", "cima-a2", "hindi-a2"];
const FREE_EXAMS = new Set([...baseExams.map((e) => e.id), ...FREE_A2]);

/** Ujian level pertama dan ujian setingkat A2 terbuka untuk semua; level di atasnya termasuk Premium. */
export const isFreeExam = (id: string) => FREE_EXAMS.has(id);

// Bagian latihan tambahan (minimal 15 soal per ujian).
const EXTRAS: Record<string, PracticePart[]>[] = [EXTRA_1, EXTRA_2, EXTRA_3, EXTRA_4, EXTRA_5, EXTRA_6, EXTRA_7, EXTRA_8];
for (const e of exams) for (const x of EXTRAS) if (x[e.id]) e.parts.push(...x[e.id].filter((p) => !e.parts.some((q) => q.id === p.id)));

// Bank soal per jenis tugas.
const BANKS: Record<string, Pick<Exam, "bank" | "taskGroups" | "taskAlias">> = { pte: pteBank, ielts: ieltsBank, toefl: toeflBank, "toefl-itp": toeflItpBank,
  toeic: toeicBank,
  "b2-first": b2FirstBank,
  duolingo: duolingoBank,
  "jlpt-n5": jlptN5Bank,
  "jlpt-n4": jlptN4Bank,
  "topik-1": topik1Bank,
  "hsk-1": hsk1Bank,
  "hsk-2": hsk2Bank,
  "goethe-a1": goetheA1Bank,
  "delf-a1": delfA1Bank,
  "dele-a1": deleA1Bank,
  "cils-a1": cilsA1Bank,
  "trki-teu": trkiTeuBank,
  toafl: toaflBank,
  "cu-tfl": cuTflBank,
  "hindi-a1": hindiA1Bank,
  "jlpt-n3": jlptN3Bank,
  "topik-2": topik2Bank,
  "hsk-3": hsk3Bank,
  "goethe-a2": goetheA2Bank,
  "delf-a2": delfA2Bank,
  "dele-a2": deleA2Bank,
  "cils-a2": cilsA2Bank,
  "trki-tbu": trkiTbuBank,
  "jlpt-n2": jlptN2Bank,
  "hsk-4": hsk4Bank,
  "goethe-b1": goetheB1Bank,
  "delf-b1": delfB1Bank,
  "dele-b1": deleB1Bank,
  "cils-uno-b1": cilsB1Bank,
  "trki-1": trki1Bank,
  "hindi-a2": hindiA2Bank,
  "cima-a2": cimaA2Bank,
  "goethe-b2": goetheB2Bank,
  "delf-b2": delfB2Bank,
  "dele-b2": deleB2Bank,
  "cils-due-b2": cilsB2Bank,
  "trki-2": trki2Bank,
  "hsk-5": hsk5Bank,
  "cima-b1": cimaB1Bank,
  "hindi-b1": hindiB1Bank,
  "cu-tfl-intermediate": cuTflIntermediateBank,
  "jlpt-n1": jlptN1Bank,
  "hsk-6": hsk6Bank,
  "goethe-c1": goetheC1Bank,
  "dalf-c1": dalfC1Bank,
  "dele-c1": deleC1Bank,
  "cils-tre-c1": cilsTreBank,
  "cima-b2": cimaB2Bank,
  "hindi-b2": hindiB2Bank,
  "cu-tfl-advanced": cuTflAdvancedBank,
  "hsk-7-9": hsk79Bank,
  "goethe-c2": goetheC2Bank,
  "dalf-c2": dalfC2Bank,
  "dele-c2": deleC2Bank,
  "trki-3": trki3Bank,
  "trki-4": trki4Bank,
  "cils-quattro-c2": cilsQuattroBank,
  "cima-c1": cimaC1Bank,
  "hindi-c1": hindiC1Bank,
  "cu-tfl-superior": cuTflSuperiorBank,
  "a2-key": a2KeyBank,
  "b1-preliminary": b1PreliminaryBank,
  "c1-advanced": c1AdvancedBank,
  "c2-proficiency": c2ProficiencyBank,
  "cima-a1": cimaA1Bank,
  "cima-c2": cimaC2Bank,
  "hindi-c2": hindiC2Bank,
  "cu-tfl-distinguished": cuTflDistinguishedBank,
  "topik-speaking": topikSpeakingBank };
for (const e of exams) if (BANKS[e.id]) Object.assign(e, BANKS[e.id]);

export const examById: Record<string, Exam> = Object.fromEntries(exams.map((e) => [e.id, e]));

export const examsForLang = (slug: string) => exams.filter((e) => e.lang === slug);

export function questionCount(e: Exam) {
  return e.parts.reduce((n, p) => n + p.questions.length, 0);
}
