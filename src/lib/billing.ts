/**
 * Paket langganan dan cara bayar Tutur Premium.
 *
 * Saat ini mode demo (lib/account DEMO): pembayaran hanya disimulasikan di peramban.
 * Rencana integrasi Midtrans:
 * 1. Peramban meminta backend membuat transaksi (order id, paket, akun).
 * 2. Backend memanggil Midtrans Snap API dengan server key dan mengembalikan snap token.
 * 3. Peramban memuat snap.js (client key) lalu memanggil window.snap.pay(token).
 * 4. Midtrans mengirim notifikasi ke webhook backend; backend memperpanjang langganan.
 * 5. Peramban membaca status langganan dari backend, bukan dari localStorage.
 * Server key tidak boleh ada di kode peramban.
 */

import type { Period, Subscription } from "./account";

export interface Plan {
  period: Period;
  label: string;
  price: number;
  /** Lama langganan dalam bulan. */
  months: number;
  note: string;
}

export const PLANS: Record<Period, Plan> = {
  bulanan: { period: "bulanan", label: "Bulanan", price: 29_000, months: 1, note: "Ditagih tiap bulan, bisa berhenti kapan saja." },
  tahunan: { period: "tahunan", label: "Tahunan", price: 249_000, months: 12, note: "Setara Rp20.750 per bulan, hemat 28%." },
};

export interface PayMethod {
  id: string;
  label: string;
  detail: string;
  group: "qris" | "ewallet" | "va" | "card";
}

/** Cara bayar yang didukung Midtrans dan umum dipakai di Indonesia. */
export const METHODS: PayMethod[] = [
  { id: "qris", label: "QRIS", detail: "Pindai dengan aplikasi bank atau dompet digital apa pun", group: "qris" },
  { id: "gopay", label: "GoPay", detail: "Bayar dari aplikasi Gojek", group: "ewallet" },
  { id: "shopeepay", label: "ShopeePay", detail: "Bayar dari aplikasi Shopee", group: "ewallet" },
  { id: "va-bca", label: "Virtual Account BCA", detail: "Transfer ke nomor VA", group: "va" },
  { id: "va-bni", label: "Virtual Account BNI", detail: "Transfer ke nomor VA", group: "va" },
  { id: "va-bri", label: "Virtual Account BRI", detail: "Transfer ke nomor VA", group: "va" },
  { id: "va-mandiri", label: "Mandiri Bill Payment", detail: "Bayar lewat Livin' atau ATM", group: "va" },
  { id: "card", label: "Kartu kredit atau debit", detail: "Visa, Mastercard, JCB", group: "card" },
];

export const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

export function newOrderId() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `TTR-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

/** Demo: langganan aktif sejak sekarang, atau diperpanjang dari tanggal berakhir yang masih berlaku. */
export function demoSubscription(period: Period, method: string, orderId: string, current: Subscription | null): Subscription {
  const plan = PLANS[period];
  const now = new Date();
  const start = current && Date.parse(current.until) > now.getTime() ? new Date(current.until) : now;
  const until = new Date(start);
  until.setMonth(until.getMonth() + plan.months);
  return { period, until: until.toISOString(), method, orderId, paidAt: now.toISOString(), amount: plan.price };
}

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
