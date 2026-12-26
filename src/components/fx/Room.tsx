"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { useSearchParams } from "next/navigation";
import { sfx } from "@/lib/sfx";

/**
 * "Ruang" di dalam satu halaman: daftar (rak cerita, peta topik) dan satu isi
 * yang dibuka penuh lewat ?<param>=<id>. Tidak dibuat halaman sendiri per isi
 * karena ukuran situs di GitHub Pages terbatas.
 */

const urlOf = (param: string, id: string | null) => (id ? `?${param}=${id}` : window.location.pathname);

/** Id yang sedang dibuka, atau null kalau daftar yang tampil. Pasang `title` di judul isinya. */
export function useRoom(param: string, ids: string[], pageTitle: (id: string) => string): { open: string | null; title: RefObject<HTMLHeadingElement | null> } {
  const id = useSearchParams().get(param);
  const open = id && ids.includes(id) ? id : null;
  const listAt = useRef(0);
  const last = useRef(open);
  const title = useRef<HTMLHeadingElement>(null);
  const key = ids.join(" ");

  // Tautan lama memakai #id.
  useEffect(() => {
    const old = decodeURIComponent(window.location.hash.slice(1));
    if (old && key.split(" ").includes(old)) window.history.replaceState(null, "", urlOf(param, old));
  }, [key, param]);

  // Ingat letak daftar: kembali dari satu isi mendarat di kartu yang sama.
  // Layout effect supaya pendengarnya lepas sebelum halaman digulir ke atas; effect biasa
  // baru dibersihkan setelah animasi perpindahan, sehingga letaknya tersimpan sebagai 0.
  useLayoutEffect(() => {
    if (open) return;
    const save = () => (listAt.current = window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [open]);

  useLayoutEffect(() => {
    if (last.current === open) return;
    last.current = open;
    window.scrollTo({ top: open ? 0 : listAt.current, behavior: "instant" });
    if (open) title.current?.focus({ preventScroll: true });
  }, [open]);

  const name = open ? pageTitle(open) : null;
  // Judul sendiri di depan judul halaman: peramban memakai yang pertama. Judul halaman bisa baru
  // datang sesudah ini, jadi tidak disalin lalu dikembalikan.
  useLayoutEffect(() => {
    if (!name) return;
    const make = () => {
      const el = document.createElement("title");
      el.textContent = name;
      document.head.prepend(el);
      return el;
    };
    let own = make();
    const watch = new MutationObserver(() => {
      // Saat halaman dibuka langsung dari tautan, React memakai <title> pertama yang ditemukannya
      // sebagai judul halaman lalu menimpa isinya. Yang itu sudah milik React: buat yang baru.
      if (own.textContent !== name) own = make();
      // React menaruh judul halaman yang datang belakangan paling depan: geser lagi.
      else if (document.head.querySelector("title") !== own) document.head.prepend(own);
    });
    watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
      watch.disconnect();
      own.remove();
    };
  }, [name]);

  return { open, title };
}

/** Tautan ke satu isi, atau ke daftar bila `id` null. Alamat berganti tanpa mengunduh ulang halaman. */
export function RoomLink({ param, id, className, children }: { param: string; id: string | null; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={id ? `?${param}=${id}` : "?"}
      className={className}
      onClick={(e) => {
        // Ctrl/Shift/klik tengah tetap membuka tab baru.
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
        e.preventDefault();
        sfx.tap();
        window.history.pushState(null, "", urlOf(param, id));
      }}
    >
      {children}
    </a>
  );
}
