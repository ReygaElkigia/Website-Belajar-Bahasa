import type { ReactNode } from "react";

/**
 * Satu potongan aksara kanan-ke-kiri (Arab, Ibrani): kata-kata yang hanya
 * dipisah spasi, termasuk harakat. Tanda baca di antaranya tidak ikut, jadi
 * "أشربُ. يشربُ untuk هو" menjadi tiga potongan terpisah.
 */
const RTL_RUN =
  /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]+(?:[ \u00A0]+[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]+)*/g;

/**
 * Menampilkan teks berbahasa Indonesia yang memuat kata Arab tanpa urutan
 * tertukar. Tanpa ini, algoritma bidi browser menggabungkan beberapa kata Arab
 * yang dipisah titik atau koma menjadi satu blok kanan-ke-kiri, sehingga
 * penjelasan seperti "أشربُ. يشربُ untuk هو" terbaca terbalik. Setiap potongan
 * Arab dibungkus <bdi> agar berdiri sendiri.
 */
export default function BidiText({ text }: { text: string }) {
  RTL_RUN.lastIndex = 0;
  if (!RTL_RUN.test(text)) return <>{text}</>;
  RTL_RUN.lastIndex = 0;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(RTL_RUN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(
      <bdi key={at} dir="rtl">
        {m[0]}
      </bdi>,
    );
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
