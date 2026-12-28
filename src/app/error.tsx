"use client";

import { useEffect } from "react";
import Link from "@/components/Link";
import { Mascot } from "@/components/mascot/Mascot";

/** Halaman gagal digambar (mis. data di perangkat rusak): tetap berbahasa Indonesia dan ada jalan keluarnya. */
export default function PageError({ error }: { error: unknown }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="section not-found">
      <div className="wrap">
        <div className="panel not-found-card">
          <Mascot mood="sad" size={140} title="Ikana sedih karena halaman gagal dibuka" lazy />
          <div className="stack">
            <h1>Halaman ini gagal dibuka</h1>
            <p className="lead">Muat ulang biasanya cukup. Progres belajarmu tetap tersimpan di perangkat ini.</p>
            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
                Muat ulang
              </button>
              <Link className="btn" href="/latihan/">
                Latihan
              </Link>
              <Link className="btn" href="/progres/">
                Progres saya
              </Link>
              <Link className="btn btn-quiet" href="/kontak/">
                Laporkan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
