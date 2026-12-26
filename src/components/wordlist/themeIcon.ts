import {
  Atom,
  BookA,
  Briefcase,
  Building2,
  CalendarDays,
  Clock,
  CloudSun,
  Coins,
  Cpu,
  Drama,
  Dumbbell,
  GraduationCap,
  Hash,
  HeartPulse,
  House,
  Landmark,
  Lightbulb,
  Link2,
  MapPin,
  MessageCircle,
  Newspaper,
  Palette,
  PawPrint,
  Plane,
  Scale,
  Shirt,
  Smile,
  Sparkles,
  Users,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** Kata kunci di judul tema dan ikonnya. Yang cocok lebih awal di judul menang. */
const ICONS: [RegExp, LucideIcon][] = [
  [/kata kerja|verba|kegiatan|rutinitas/, Zap],
  [/kata sifat|sifat|watak|perasaan|emosi|sikap|psikologi/, Smile],
  [/kata keterangan|keterangan/, Sparkles],
  [/penghubung|hubung|kata depan|preposisi|partikel|kata tugas/, Link2],
  [/kata ganti|kata tanya|kata tunjuk|orang|keluarga|hubungan|masyarakat|sosial|pergaulan/, Users],
  [/salam|sapaan|ungkapan|komunikasi|bahasa|berargumen|pendapat|wacana|retorika/, MessageCircle],
  [/angka|penggolong|jumlah|ukuran/, Hash],
  [/bulan|kalender|hari /, CalendarDays],
  [/waktu/, Clock],
  [/warna/, Palette],
  [/makanan|dapur|minuman|restoran/, UtensilsCrossed],
  [/pakaian/, Shirt],
  [/tubuh|kesehatan|kedokteran/, HeartPulse],
  [/rumah|perabot|benda|perumahan/, House],
  [/hewan/, PawPrint],
  [/cuaca|alam|lingkungan|iklim|musim|pertanian/, CloudSun],
  [/perjalanan|transportasi|wisata|lalu lintas/, Plane],
  [/tempat|arah|posisi|geografi/, MapPin],
  [/kota|infrastruktur/, Building2],
  [/uang|belanja|ekonomi|keuangan/, Coins],
  [/kerja|kantor|bisnis|karier|organisasi|manajemen|profes/, Briefcase],
  [/sekolah|pendidikan|belajar|akademik|penelitian/, GraduationCap],
  [/hukum|kriminal|keadilan|kejahatan/, Scale],
  [/politik|pemerintahan|sejarah|bencana/, Landmark],
  [/media|berita/, Newspaper],
  [/teknologi|digital|internet/, Cpu],
  [/sains|ilmu/, Atom],
  [/budaya|seni|sastra|hiburan|agama/, Drama],
  [/olahraga|hobi/, Dumbbell],
  [/konsep|abstrak|filsafat|pemikiran|gagasan|pikiran/, Lightbulb],
];

export function themeIcon(title: string): LucideIcon {
  const t = title.toLowerCase() + " ";
  let best = BookA;
  let at = Infinity;
  for (const [re, icon] of ICONS) {
    const i = t.search(re);
    if (i >= 0 && i < at) {
      at = i;
      best = icon;
    }
  }
  return best;
}
