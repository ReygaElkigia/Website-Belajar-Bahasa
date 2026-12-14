import Link from "@/components/Link";
import { Mascot } from "@/components/mascot/Mascot";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Halaman tidak ditemukan: Ikana menemani, dengan jalan pintas ke tempat yang paling sering dicari. */
export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="wrap">
        <div className="panel not-found-card">
          <Mascot mood="think" size={140} title="Ikana kebingungan mencari halaman" lazy />
          <div className="stack">
            <p className="level-chip">404</p>
            <h1>Halaman ini tidak ada</h1>
            <p className="lead">Ikana sudah mencari ke mana-mana. Tautannya mungkin salah ketik, atau halamannya sudah dipindah.</p>
            <form className="not-found-search" action={`${BASE}/kamus/`} method="get" role="search">
              <label className="sr-only" htmlFor="nf-q">
                Cari kata di kamus
              </label>
              <input id="nf-q" name="q" className="exam-input" placeholder="Cari kata, mis. terima kasih" autoComplete="off" />
              <button type="submit" className="btn btn-primary">
                Cari di kamus
              </button>
            </form>
            <div className="btn-row">
              <Link className="btn" href="/">
                Beranda
              </Link>
              <Link className="btn" href="/#bahasa">
                Semua bahasa
              </Link>
              <Link className="btn btn-quiet" href="/ujian/">
                Latihan ujian
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
