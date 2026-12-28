"use client";

/** Cadangan terakhir bila kerangka situsnya sendiri gagal. Gaya situs tidak ikut dimuat di sini, jadi ditulis langsung. */
export default function GlobalError() {
  return (
    <html lang="id">
      <body style={{ display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, padding: 24, background: "#f5f7fb", color: "#1b1f3b", font: "18px/1.5 system-ui, sans-serif", textAlign: "center" }}>
        <title>Halaman gagal dibuka | Tutur</title>
        <main>
          <h1 style={{ fontSize: 28 }}>Tutur gagal dibuka</h1>
          <p>Muat ulang biasanya cukup. Progres belajarmu tetap tersimpan di perangkat ini.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ minHeight: 48, padding: "0 28px", border: "2px solid #1b1f3b", borderRadius: 999, background: "#2f6be8", color: "#fff", font: "inherit", fontWeight: 700, cursor: "pointer" }}
          >
            Muat ulang
          </button>
        </main>
      </body>
    </html>
  );
}
