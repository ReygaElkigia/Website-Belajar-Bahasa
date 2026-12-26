import type { KanjiLevel, KanjiRow } from "./meta";

/**
 * Kanji satu tingkat dibagi menjadi kelompok kecil. N5 dan N4 dikelompokkan
 * per tema supaya mudah diingat; N3 ke atas mengikuti urutan daftar Waller,
 * yang dimulai dari kanji paling sering muncul di koran.
 */
export interface KanjiGroup {
  id: string;
  title: string;
  /** Nomor urut kanji di indeks tingkatnya (dipakai juga untuk mencari berkas rincian). */
  at: number[];
}

const THEMES: Partial<Record<KanjiLevel, [id: string, title: string, kanji: string][]>> = {
  n5: [
    ["angka", "Angka", "一二三四五六七八九十百千万"],
    ["hari", "Nama hari dan alam", "日月火水木金土天山川雨"],
    ["waktu", "Waktu", "年時間今毎午前後半先"],
    ["orang", "Orang dan keluarga", "人子女男父母友名"],
    ["arah", "Arah dan letak", "上下左右中外東西南北"],
    ["sekolah", "Sekolah dan bahasa", "学校本語国書読聞話見"],
    ["kegiatan", "Kegiatan", "行来出入食休生"],
    ["sifat", "Sifat dan benda", "大小高長白円車電気何"],
  ],
  n4: [
    ["keluarga", "Keluarga dan orang", "兄弟姉妹親族者私自主"],
    ["tubuh", "Tubuh dan kesehatan", "手足目口体力病院医死"],
    ["alam", "Alam dan hewan", "犬牛鳥魚花海野田地空風"],
    ["musim", "Musim dan waktu", "春夏秋冬朝昼夕夜週曜早"],
    ["warna", "Warna, musik, dan gambar", "赤青黒色銀音楽歌画図写映"],
    ["sifat", "Sifat", "新古多少正安悪広強重近急同明"],
    ["kota", "Kota dan bangunan", "町京場店駅館屋家室堂台道建"],
    ["belajar", "Belajar dan ujian", "教習勉研究試験題問答字文漢英"],
    ["belanja", "Makan dan belanja", "飲飯肉茶味料品物服紙買売"],
    ["gerak", "Pergi dan bergerak", "歩走動運転通旅帰去送発集"],
    ["kegiatan", "Kegiatan sehari-hari", "起着使作開始終止切立住待持貸借"],
    ["kerja", "Kerja dan masyarakat", "仕事業社会工公計用員質"],
    ["pikiran", "Pikiran dan kata", "思考知言意理注心"],
    ["umum", "Kata serbaguna", "特別不以度元方有真代世界洋"],
  ],
};

/** Kira-kira sebanyak ini kanji per kelompok di tingkat tanpa tema. */
const SIZE = 20;

export function groupsFor(level: KanjiLevel, rows: KanjiRow[]): KanjiGroup[] {
  const themes = THEMES[level];
  if (!themes) {
    const count = Math.round(rows.length / SIZE);
    return Array.from({ length: count }, (_, g) => {
      const from = Math.round((g * rows.length) / count);
      const to = Math.round(((g + 1) * rows.length) / count);
      return { id: `${g + 1}`, title: `Kanji ${from + 1}–${to}`, at: Array.from({ length: to - from }, (_, i) => from + i) };
    });
  }
  const place = new Map(rows.map((r, i) => [r[0], i]));
  const groups = themes.map(([id, title, kanji]) => ({ id, title, at: [...kanji].map((k) => place.get(k) ?? -1) }));
  // Setiap kanji harus masuk tepat satu kelompok; salah ketik menghentikan build.
  const all = groups.flatMap((g) => g.at);
  const lost = rows.filter((_, i) => !all.includes(i)).map((r) => r[0]);
  if (all.includes(-1) || new Set(all).size !== all.length || lost.length)
    throw new Error(`Kelompok kanji ${level} tidak pas: belum masuk ${lost.join("") || "-"}, ganda atau asing ${themes.flatMap((t) => [...t[2]]).filter((k, i, a) => !place.has(k) || a.indexOf(k) !== i).join("") || "-"}`);
  return groups;
}
