import { buildJaReadings } from "@/data/jaReadings";

export const dynamic = "force-static";

/** Bacaan kana untuk suara bahasa Jepang, dimuat oleh lib/speech saat pertama kali dibutuhkan. */
export function GET() {
  const { map, missing } = buildJaReadings();
  if (missing.length) console.warn(`[suara] ${missing.length} teks Jepang tanpa bacaan kana: ${missing.slice(0, 8).join(" · ")}`);
  return Response.json(map);
}
