"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { Check, X } from "lucide-react";
import Link from "@/components/Link";
import { BADGES, badgeById, type Badge } from "@/data/gamify";
import { badgeFacts, type ProgressState } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { calm } from "@/components/lesson/lessonFx";
import { BadgeIcon } from "@/components/mascot/BadgeIcon";
import { Fill } from "./Fill";

/** Ke mana harus pergi untuk mengejar lencana ini. */
function chase(b: Badge, slug: string | null): { href: string; label: string } {
  if (b.id === "first-cards" || b.id === "words-50") return { href: "/latihan/", label: "Buka kartu hafalan" };
  if (b.id === "exam-1") return { href: "/ujian/", label: "Pilih ujian" };
  if (!slug || b.id === "polyglot-3") return { href: "/#bahasa", label: "Pilih bahasa" };
  if (b.id === "reader-1" || b.id === "reader-b1") return { href: `/bahasa/${slug}/bacaan/`, label: "Buka bacaan" };
  return { href: `/bahasa/${slug}/jalur/`, label: "Lanjut belajar" };
}

export function BadgeWall({ p, slug }: { p: ProgressState; slug: string | null }) {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const facts = useMemo(() => badgeFacts(p), [p]);
  const items = useMemo(
    () =>
      BADGES.map((b) => {
        const [now, goal, unit] = b.need(facts);
        return { b, got: p.badges.includes(b.id), now: Math.min(now, goal), goal, unit };
      }).sort((x, y) => Number(y.got) - Number(x.got) || (x.got ? 0 : y.now / y.goal - x.now / x.goal)),
    [facts, p.badges],
  );
  const got = items.filter((x) => x.got).length;
  // Yang sudah didapat tampil semua; sisanya cukup tiga yang paling dekat, selebihnya lewat tombol.
  const shown = all ? items : items.slice(0, got + 3);

  return (
    <>
      <p className="small muted" style={{ marginBottom: 18 }}>
        {got} dari {BADGES.length} lencana terkumpul. Ketuk lencana untuk melihat caranya.
      </p>
      <ul className="badge-grid">
        {shown.map(({ b, got, now, goal, unit }, i) => (
          <li key={b.id} style={{ animationDelay: `${Math.min(i, 14) * 40}ms` }} className="badge-cell">
            <button type="button" className="badge-item" data-got={got} aria-haspopup="dialog" onClick={() => setOpen(b.id)}>
              <BadgeIcon icon={b.icon} size={64} locked={!got} />
              <strong>{b.name}</strong>
              {got ? (
                <span className="tiny badge-got">
                  <Check size={14} strokeWidth={3} aria-hidden /> Didapat
                </span>
              ) : (
                <>
                  <Fill value={now} max={goal} />
                  <span className="tiny muted">
                    {now < goal ? `${now} dari ${goal} ${unit}` : "Satu latihan lagi"}
                  </span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
      {BADGES.length > got + 3 && (
        <button type="button" className="btn btn-sm mt-4" aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? "Tampilkan lebih sedikit" : `Lihat semua ${BADGES.length} lencana`}
        </button>
      )}
      <BadgeDialog item={open ? items.find((x) => x.b.id === open) : undefined} slug={slug} onClose={() => setOpen(null)} />
    </>
  );
}

function BadgeDialog({ item, slug, onClose }: { item?: { b: Badge; got: boolean; now: number; goal: number; unit: string }; slug: string | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const medal = useRef<HTMLButtonElement>(null);
  const id = item?.b.id;

  useEffect(() => {
    const d = ref.current;
    if (!d || !id) return;
    if (!d.open) d.showModal();
    return () => d.close();
  }, [id]);

  const tilt = (e: PointerEvent<HTMLElement>) => {
    const el = medal.current;
    if (!el || calm()) return;
    const r = el.getBoundingClientRect();
    const k = (v: number) => Math.max(-1, Math.min(1, v));
    el.style.setProperty("--ry", `${k((e.clientX - r.left - r.width / 2) / 160) * 26}deg`);
    el.style.setProperty("--rx", `${k((e.clientY - r.top - r.height / 2) / 160) * -26}deg`);
  };
  const level = () => {
    medal.current?.style.setProperty("--rx", "0deg");
    medal.current?.style.setProperty("--ry", "0deg");
  };

  // Ditutup dulu lewat peramban supaya fokus kembali ke lencana yang tadi dibuka.
  const shut = () => {
    ref.current?.close();
    onClose();
  };

  const poke = () => {
    if (!item) return;
    if (item.got) sfx.badge();
    else sfx.tap();
    const spin = medal.current?.firstElementChild;
    if (!spin || calm()) return;
    spin.getAnimations().forEach((a) => a.cancel());
    if (item.got) spin.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(720deg)" }], { duration: 1100, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    else spin.animate([0, -9, 8, -5, 3, 0].map((a) => ({ transform: `rotate(${a}deg)` })), { duration: 420 });
  };

  if (!item) return null;
  const b = badgeById[item.b.id];
  const go = chase(b, slug);
  return (
    <dialog
      ref={ref}
      className="badge-dialog"
      data-got={item.got}
      aria-labelledby="badge-title"
      // Esc menutup dialog dari peramban; samakan keadaannya di sini.
      onCancel={(e) => {
        e.preventDefault();
        shut();
      }}
      onClick={(e) => e.target === e.currentTarget && shut()}
      onPointerMove={tilt}
      onPointerLeave={level}
      onPointerUp={(e) => e.pointerType !== "mouse" && level()}
    >
      <div className="badge-sheet">
        <button type="button" className="badge-close" aria-label="Tutup" onClick={shut}>
          <X size={20} aria-hidden />
        </button>
        <div className="badge-stage">
          {item.got && <span className="badge-rays" aria-hidden />}
          <button ref={medal} type="button" className="badge-medal" aria-label={item.got ? "Putar lencana" : "Goyangkan lencana"} onClick={poke}>
            <span>
              <BadgeIcon icon={b.icon} size={132} locked={!item.got} />
            </span>
          </button>
        </div>
        <h3 id="badge-title">{b.name}</h3>
        <p className="muted">{b.how}</p>
        {item.got ? (
          <p className="badge-got">
            <Check size={18} strokeWidth={3} aria-hidden /> Sudah kamu dapatkan
          </p>
        ) : (
          <div className="badge-need">
            <Fill value={item.now} max={item.goal} />
            <p className="small">
              {item.now < item.goal ? (
                <>
                  <strong>
                    {item.now} dari {item.goal}
                  </strong>{" "}
                  {item.unit}
                </>
              ) : (
                // Lencana dibagikan saat XP bertambah, jadi bisa sudah penuh tapi belum tercatat.
                "Syaratnya sudah terpenuhi. Selesaikan satu latihan lagi untuk menerimanya."
              )}
            </p>
            <Link href={go.href} className="btn btn-primary" onClick={shut}>
              {go.label}
            </Link>
          </div>
        )}
      </div>
    </dialog>
  );
}
