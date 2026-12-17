/**
 * Id ujian lama yang sudah diganti. Halaman lamanya tetap dibuat sebagai
 * pengalih ke ujian baru, dan progres yang tersimpan dengan id lama ikut
 * dipindahkan saat dibaca. Aman untuk klien: hanya data.
 */
export const RENAMED_EXAMS: Record<string, string> = {
  // ТРКИ-3 dan ТРКИ-4 dulu satu ujian; isinya kini menjadi ТРКИ-3.
  "trki-3-4": "trki-3",
  // CILS TRE-C1 dan QUATTRO-C2 dulu satu ujian; isinya kini menjadi TRE-C1.
  "cils-tre-quattro": "cils-tre-c1",
};

/** Ganti kunci id lama dengan id baru; data di bawah id baru didahulukan. */
export function renameExamKeys<T extends Record<string, unknown>>(byExam: Record<string, T> | undefined): Record<string, T> | undefined {
  if (!byExam || !Object.keys(RENAMED_EXAMS).some((old) => old in byExam)) return byExam;
  const out: Record<string, T> = { ...byExam };
  for (const [old, now] of Object.entries(RENAMED_EXAMS)) {
    if (!(old in out)) continue;
    out[now] = { ...out[old], ...out[now] };
    delete out[old];
  }
  return out;
}
