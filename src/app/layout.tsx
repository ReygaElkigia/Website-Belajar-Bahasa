import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "@fontsource-variable/nunito/wght-italic.css";
import "./huruf-cadangan.css";
import "./globals.css";
import "./anime.css";
import "./akun.css";
import "./kartu.css";
import "./shell.css";
import "./ujian.css";
import "./sertifikat.css";
import "./kenalan.css";
import "./ponsel.css";
import "./minigame.css";
import "./tingkat.css";
import "./harian.css";
import "./statistik.css";
import "./obrolan.css";
import "./interaktif.css";
import "./transisi.css";
import "./pelajaran.css";
import "./progres.css";
import "./kamus.css";
import "./ujian-hidup.css";
import "./latihan-hidup.css";
import "./huruf.css";
import "./bacaan.css";
import "./tata-hidup.css";
import "./kosakata-hidup.css";
import "./kalimat-hidup.css";
import "./kanji-hidup.css";
import "./buku-hidup.css";
import "./menulis.css";
import "./kerja.css";
import "./tonton.css";
import "./jalur-hidup.css";
import "./game-hidup.css";
import "./harian-hidup.css";
import "./penempatan.css";
import "./balapan.css";
import "./malam.css";
import { SiteHeader, TabBar } from "@/components/SiteHeader";
import { SideNav, SideRail } from "@/components/AppShell";
import { SiteFooter } from "@/components/SiteFooter";
import { GameLayer } from "@/components/mascot/GameLayer";
import { PwaBoot } from "@/components/pwa/PwaBoot";
import { SoundDirector } from "@/components/sound/SoundDirector";
import { LazyCompanion } from "@/components/companion/LazyCompanion";
import { FxLayer } from "@/components/fx/FxLayer";
import { HeroGuard } from "@/components/fx/HeroGuard";
import { WorldTransition } from "@/components/fx/WorldTransition";
import { Sapuan } from "@/components/fx/Sapuan";
import { QuickSearchHost } from "@/components/search/QuickSearchHost";
import { languages } from "@/data";
import { PHOTO_ART } from "@/components/anime/ScenePhoto";
import { SITE_URL, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Tutur: belajar bahasa dunia dari bahasa Indonesia",
    template: "%s | Tutur",
  },
  description:
    "Belajar 12 bahasa dunia dari bahasa Indonesia, A1 sampai C2: jalur belajar bersuara, bacaan, menulis, bahasa kerja, kamus, dan latihan ujian resmi. A1 dan A2 gratis.",
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/manifest.webmanifest`,
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/favicon-32.png`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/apple-touch-icon.png`,
  },
  appleWebApp: { capable: true, title: "Tutur", statusBarStyle: "default" },
  metadataBase: new URL(`${SITE_URL}/`),
  openGraph: {
    type: "website",
    siteName: "Tutur",
    locale: "id_ID",
    images: [{ url: siteUrl("og/tutur.jpg"), width: 1200, height: 630, alt: "Tutur: belajar 12 bahasa dunia dari bahasa Indonesia" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#03103a",
};

// Tema terang adalah bawaan; tema gelap hanya bila pengguna memilihnya lewat tombol.
// Pengguna yang sudah memilih bahasa melihat foto bahasanya di halaman umum; tandai sejak awal agar
// langit pixel art (cadangan sebelum foto dimuat) tampil halus, bukan kotak-kotak, selama menunggu.
const themeScript = `try{var d=document.documentElement;if(localStorage.getItem("tutur:theme")==="dark")d.dataset.theme="dark";if(${JSON.stringify([...PHOTO_ART])}.indexOf(localStorage.getItem("tutur:lang:v1"))>=0)d.dataset.scene="photo"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const langMeta = languages.map((l) => ({ slug: l.slug, name: l.name, native: l.native, glyph: l.glyph, tts: l.tts }));
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#isi">
          Langsung ke isi
        </a>
        <SideNav langs={langMeta} />
        <SiteHeader langs={langMeta} />
        <main id="isi">{children}</main>
        <SiteFooter />
        <SideRail langs={langMeta} />
        <TabBar langs={langMeta} />
        <QuickSearchHost langs={langMeta} />
        <GameLayer />
        <LazyCompanion />
        <FxLayer />
        <HeroGuard />
        <Sapuan />
        <WorldTransition langs={langMeta} />
        <PwaBoot />
        <SoundDirector />
      </body>
    </html>
  );
}
