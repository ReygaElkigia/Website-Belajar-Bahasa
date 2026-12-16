import { getLanguage, languages } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { unitDetail, unitPacks } from "@/lib/unitPacks";

/**
 * Bagian berat satu unit pelajaran (dialog, bicara bebas, soal tata bahasa,
 * slide Pengantar, ulasan) sebagai berkas JSON statis
 * (/data/pelajaran/<bahasa>/<unit>.json). Halaman pelajaran memuatnya hanya
 * untuk unit yang dibuka, jadi tidak perlu mengirim isi semua unit sekaligus.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.flatMap((l) => unitsFor(l.slug).map((u) => ({ slug: l.slug, file: `${u.id}.json` })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await params;
  const l = getLanguage(slug);
  const pack = l ? unitPacks(l).find((u) => `${u.id}.json` === file) : undefined;
  if (!pack) return new Response("Not found", { status: 404 });
  return Response.json(unitDetail(pack));
}
