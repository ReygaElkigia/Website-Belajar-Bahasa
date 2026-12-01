import { getLanguage, languages } from "@/data";

/**
 * Kosakata dan frasa satu bahasa sebagai berkas JSON statis
 * (/data/kosakata/<slug>.json), dibuat saat build dari data sumber.
 * Kamus dan kartu hafalan memuatnya hanya bila dibutuhkan, sehingga halaman
 * tidak perlu mengunduh seluruh data 12 bahasa sekaligus.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ file: `${l.slug}.json` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const l = getLanguage(file.replace(/\.json$/, ""));
  if (!l) return new Response("Not found", { status: 404 });
  return Response.json({ vocab: l.vocab, phrases: l.phrases });
}
