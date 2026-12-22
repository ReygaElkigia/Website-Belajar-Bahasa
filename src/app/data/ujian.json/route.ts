import { exams } from "@/data/exams";

/** Daftar singkat semua ujian untuk pencarian cepat, tanpa membawa soalnya. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(exams.map((e) => ({ id: e.id, name: e.name, lang: e.lang, level: e.level })));
}
