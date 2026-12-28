"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/Link";
import { Check, CreditCard, Crown, Landmark, LogOut, QrCode, Wallet, X } from "lucide-react";
import { DEMO, accountLabel, cancelPremium, grantPremium, isPremium, signInGoogleDemo, signOut, useAccount, type Period } from "@/lib/account";
import { METHODS, PLANS, demoSubscription, formatDate, newOrderId, rupiah, type PayMethod } from "@/lib/billing";
import { maoSay } from "@/lib/maoVoice";
import { LEGAL } from "@/lib/legal";
import { MaoLive2D } from "@/components/mao/MaoLive2D";

const FREE = ["Unit A1 dan A2 di 12 bahasa", "Kamus, huruf, dan latihan kartu hafalan", "Bacaan A1 dan A2", "Latihan ujian sampai setingkat A2 (JLPT N4, HSK 2, TOPIK I, Goethe A2, dan lainnya)"];
const PREMIUM = [
  "Semua unit B1 sampai C2",
  "Bacaan B1 sampai C2",
  "Latihan ujian tingkat lanjut (JLPT N4 sampai N1, HSK 2 sampai 6, TOPIK II, DELF, Goethe, dan lainnya)",
  "Mendukung pengembangan Tutur dan Ikana",
];

const ICON = { qris: QrCode, ewallet: Wallet, va: Landmark, card: CreditCard } as const;

type Step = "method" | "pay" | "done";

export function Plans() {
  const s = useAccount();
  const premium = isPremium(s);
  const [period, setPeriod] = useState<Period | null>(null);
  const [step, setStep] = useState<Step>("method");
  const [method, setMethod] = useState<PayMethod>(METHODS[0]);
  const [orderId, setOrderId] = useState("");
  const [name, setName] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (period && !d.open) d.showModal();
    if (!period && d.open) d.close();
  }, [period]);

  const open = (p: Period) => {
    setStep("method");
    setMethod(METHODS[0]);
    setOrderId(newOrderId());
    setPeriod(p);
  };
  const close = () => setPeriod(null);

  const pay = () => {
    if (!period) return;
    grantPremium(demoSubscription(period, method.label, orderId, s.sub));
    maoSay("yatta");
    setStep("done");
  };

  const plan = period ? PLANS[period] : null;
  const canBuy = s.ready && !!s.account && s.account.kind !== "guest";

  return (
    <>
      {DEMO && (
        <p className="plans-demo" role="note">
          <strong>Mode demo:</strong> login Google dan pembayaran masih disimulasikan. Tidak ada uang yang ditarik, dan tidak ada data
          yang dikirim ke Google atau Midtrans. Status langganan cuma disimpan di perangkat ini.
        </p>
      )}

      {premium && s.sub && (
        <div className="plans-status">
          <Crown size={22} aria-hidden />
          <div>
            <p className="plans-status-title">Premium aktif sampai {formatDate(s.sub.until)}</p>
            <p className="small muted">
              Paket {PLANS[s.sub.period].label.toLowerCase()} · {s.sub.method} · pesanan {s.sub.orderId}
            </p>
          </div>
          <button type="button" className="btn btn-quiet" onClick={() => cancelPremium()}>
            Berhenti berlangganan (demo)
          </button>
        </div>
      )}

      <div className="plans-grid">
        <section className="plan-card" aria-labelledby="plan-free">
          <h2 id="plan-free">Gratis</h2>
          <p className="plan-price">Rp0</p>
          <ul className="plan-list">
            {FREE.map((f) => (
              <li key={f}>
                <Check size={16} aria-hidden /> {f}
              </li>
            ))}
          </ul>
          {!s.account && (
            <Link href="/mulai/" className="btn btn-quiet">
              Masuk sebagai tamu
            </Link>
          )}
        </section>

        {(["bulanan", "tahunan"] as const).map((p) => (
          <section key={p} className="plan-card plan-card-premium" data-best={p === "tahunan" || undefined} aria-labelledby={`plan-${p}`}>
            {p === "tahunan" && <span className="plan-badge">Paling hemat</span>}
            <h2 id={`plan-${p}`}>
              <Crown size={18} aria-hidden /> Premium {PLANS[p].label}
            </h2>
            <p className="plan-price">
              {rupiah(PLANS[p].price)}
              <span className="small muted"> / {p === "bulanan" ? "bulan" : "tahun"}</span>
            </p>
            <p className="small muted">{PLANS[p].note}</p>
            <ul className="plan-list">
              {PREMIUM.map((f) => (
                <li key={f}>
                  <Check size={16} aria-hidden /> {f}
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-primary" disabled={!canBuy} onClick={() => open(p)}>
              {premium ? "Perpanjang" : "Pilih paket ini"}
            </button>
          </section>
        ))}
      </div>

      <p className="small muted plans-terms">
        Dengan berlangganan, kamu menyetujui <Link href="/syarat/">Syarat dan Ketentuan</Link> dan{" "}
        <Link href="/pengembalian-dana/">Kebijakan Pengembalian Dana</Link>. Ternyata tidak cocok? Uangmu bisa kembali penuh dalam {LEGAL.refundDays} hari sejak
        pembayaran pertama. Butuh bantuan? <Link href="/kontak/">Hubungi kami</Link>.
      </p>

      {s.ready && !canBuy && (
        <div className="plans-signin">
          {!s.account ? (
            <p>
              Untuk berlangganan, <Link href="/mulai/">masuk atau daftar</Link> dulu supaya langganannya tercatat di akunmu.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                signInGoogleDemo(name);
              }}
            >
              <p>
                Kamu masuk sebagai tamu. Supaya langganan bisa dipakai di perangkat lain, kamu perlu akun Google. Hubungkan akunmu (demo),
                progresmu tidak akan hilang:
              </p>
              <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                <label className="sr-only" htmlFor="plans-name">
                  Nama panggilan
                </label>
                <input
                  id="plans-name"
                  className="welcome-input"
                  placeholder="Nama panggilan"
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">
                  Hubungkan Google (demo)
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {s.ready && s.account && (
        <div className="plans-account">
          <span className="acct-avatar" aria-hidden>
            {s.account.name.charAt(0).toUpperCase()}
          </span>
          <p>
            <strong>{s.account.name}</strong>
            <span className="small muted">{accountLabel(s.account)}</span>
          </p>
          <button type="button" className="btn btn-quiet" onClick={() => signOut()}>
            <LogOut size={16} aria-hidden /> Keluar
          </button>
        </div>
      )}

      <dialog ref={dialog} className="pay-dialog" aria-labelledby="pay-title" onClose={close}>
        {plan && (
          <div className="pay-body">
            <button type="button" className="pay-close" aria-label="Tutup" onClick={close}>
              <X size={20} aria-hidden />
            </button>
            <div className="pay-summary">
              <p className="small muted">Pesanan {orderId}</p>
              <h2 id="pay-title">Tutur Premium {plan.label}</h2>
              <p className="plan-price">{rupiah(plan.price)}</p>
            </div>

            {step === "method" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep("pay");
                }}
              >
                <fieldset className="pay-methods">
                  <legend>Pilih cara bayar</legend>
                  {METHODS.map((m) => {
                    const Icon = ICON[m.group];
                    return (
                      <label key={m.id} className="pay-method" data-on={method.id === m.id || undefined}>
                        <input type="radio" name="method" value={m.id} checked={method.id === m.id} onChange={() => setMethod(m)} />
                        <Icon size={20} aria-hidden />
                        <span>
                          <strong>{m.label}</strong>
                          <span className="small muted">{m.detail}</span>
                        </span>
                      </label>
                    );
                  })}
                </fieldset>
                <button type="submit" className="btn btn-primary pay-next">
                  Lanjut bayar {rupiah(plan.price)}
                </button>
                <p className="small muted">
                  Nanti pembayarannya diproses Midtrans setelah tersambung. Dengan membayar, kamu menyetujui{" "}
                  <Link href="/syarat/">Syarat dan Ketentuan</Link> dan <Link href="/pengembalian-dana/">Kebijakan Pengembalian Dana</Link>.
                </p>
              </form>
            )}

            {step === "pay" && (
              <div className="pay-wait">
                <PayInstructions method={method} orderId={orderId} />
                <p className="pay-demo-note small">
                  Mode demo: tidak ada tagihan sungguhan. Tekan tombol di bawah untuk mencoba alur pembayaran yang berhasil.
                </p>
                <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                  <button type="button" className="btn btn-primary" onClick={pay}>
                    Simulasikan pembayaran berhasil
                  </button>
                  <button type="button" className="btn btn-quiet" onClick={() => setStep("method")}>
                    Ganti cara bayar
                  </button>
                </div>
              </div>
            )}

            {step === "done" && s.sub && (
              <div className="pay-done">
                <MaoLive2D mood="cheer" priority={3} className="pay-mao" />
                <p className="pay-done-title">Yatta! Premium aktif sampai {formatDate(s.sub.until)}.</p>
                <p className="small muted">Semua tingkat sampai C2, bacaan lanjutan, dan ujian tingkat atas sudah terbuka.</p>
                <button type="button" className="btn btn-primary" onClick={close}>
                  Mulai belajar
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

function PayInstructions({ method, orderId }: { method: PayMethod; orderId: string }) {
  if (method.group === "qris")
    return (
      <div className="pay-qr">
        <FakeQr seed={orderId} />
        <p className="small">
          Contoh tampilan saja, <strong>bukan kode QRIS sungguhan</strong>. Di versi asli, pindai kode ini dengan aplikasi bank atau dompet
          digital.
        </p>
      </div>
    );
  if (method.group === "ewallet")
    return <p>Di versi asli, aplikasi {method.label} terbuka dan kamu tinggal menyetujui pembayaran di sana.</p>;
  if (method.group === "va")
    return (
      <p>
        Di versi asli, kamu menerima nomor {method.label}, lalu tinggal transfer lewat m-banking atau ATM. Contoh: <code>8808 0000 0000 0000</code>{" "}
        (bukan nomor sungguhan).
      </p>
    );
  return <p>Di versi asli, kamu mengisi data kartu di halaman aman Midtrans, bukan di Tutur. Mode demo tidak meminta nomor kartu.</p>;
}

/** Pola kotak-kotak mirip kode QR, dibangkitkan dari nomor pesanan. Tidak bisa dipindai. */
function FakeQr({ seed }: { seed: string }) {
  const n = 21;
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
  const finder = (x: number, y: number) =>
    [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rand() > 0.52) cells.push([x, y]);
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} fill="currentColor" />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="currentColor" />
    </g>
  );
  return (
    <svg className="pay-qr-code" viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label="Contoh kode QR, tidak bisa dipindai">
      <rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x} y={y} width={1} height={1} fill="currentColor" />
      ))}
      {eye(0, 0)}
      {eye(n - 7, 0)}
      {eye(0, n - 7)}
    </svg>
  );
}
