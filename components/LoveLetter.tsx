"use client";

import { useEffect, useState } from "react";
import { loveLetter } from "@/lib/config";
import { fireConfetti } from "@/lib/confetti";

export default function LoveLetter() {
  const [open, setOpen] = useState(false);
  const [flapOpen, setFlapOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  // Durasi tiap tahap animasi, biar gampang disamakan antara "membuka" dan "menutup".
  const FLAP_MS = 650; // lama kop surat terbuka/tertutup
  const LETTER_IN_DELAY = 480; // jeda sebelum suratnya mulai kelihatan, nunggu kop kebuka duluan
  const LETTER_OUT_MS = 320; // lama suratnya turun/memudar balik pas ditutup

  // Tahap 1: kop surat kebuka duluan, baru surat di dalamnya mulai kelihatan pelan-pelan.
  useEffect(() => {
    if (!open) return;
    let raf1 = 0;
    let raf2 = 0;
    const t = window.setTimeout(() => {
      // Dua requestAnimationFrame supaya browser sempat "melukis" kondisi
      // tak-terlihat surat dulu sebelum pindah ke kondisi terlihat — kalau
      // langsung setVisible(true), transisinya kadang dilewati begitu saja.
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setVisible(true));
      });
    }, LETTER_IN_DELAY);
    return () => {
      window.clearTimeout(t);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [open]);

  // NOTE: surat ini SENGAJA tidak mengunci scroll seluruh halaman.
  // Yang diinginkan: kalau jari nempel DI DALAM surat → yang jalan cuma
  // scroll suratnya. Kalau jari nempel DI LUAR surat (area lain di
  // halaman, meski surat lagi kebuka) → halaman tetap scroll seperti
  // biasa. Jadi tidak ada penguncian body/html di sini — pemisahannya
  // murni ditangani oleh `touch-action: pan-y` + `overscroll-behavior:
  // contain` yang dipasang langsung di elemen <article> yang bisa
  // di-scroll (lihat props `article` di bawah): begitu scroll di dalam
  // artikel itu mentok di atas/bawah, browser BERHENTI di situ dan
  // TIDAK meneruskan sisa gesture-nya ke halaman di belakangnya.

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLetter();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (open) return;
    const rect = e.currentTarget.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 45);
    setOpen(true);
    setFlapOpen(true); // kop surat langsung mulai terbuka
  };

  const closeLetter = () => {
    // Urutan dibalik pas nutup: surat memudar/turun duluan, baru kop surat
    // menutup, baru terakhir semuanya di-unmount.
    setVisible(false);
    window.setTimeout(() => {
      setFlapOpen(false);
      window.setTimeout(() => setOpen(false), FLAP_MS);
    }, LETTER_OUT_MS);
  };

  return (
    <section id="letter-section" className="relative z-[2] max-w-[900px] mx-auto px-4 sm:px-5 py-16 sm:py-24 text-center">
      <p className="inline-block font-display font-semibold bg-white text-pinkDeep px-5 py-1.5 rounded-full text-[.82rem] tracking-wider uppercase shadow-pinkSm mb-5">
        Kejutan Kecil
      </p>
      <h2 className="font-display mb-3.5" style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.8rem)" }}>
        {loveLetter.envelopeLabel}
      </h2>
      <p className="text-textSoft max-w-[520px] mx-auto mb-9 sm:mb-10 leading-relaxed">{loveLetter.hint}</p>

      <div className="relative mx-auto w-full max-w-[610px] min-h-[245px] sm:min-h-[280px]">
        {open && (
          /**
           * Outer wrapper handles the open/close animation (opacity + scale + translate).
           * The decorative paper-roll spans live here — OUTSIDE the scrollable article —
           * so they are never clipped or displaced by overflow-y:auto scrolling.
           */
          <div
            className={`relative z-10 w-full mx-auto mb-[220px] sm:mb-[260px] transition-all ease-[cubic-bezier(.22,1,.36,1)] ${
              visible
                ? "duration-[950ms] opacity-100 translate-y-0 scale-100"
                : "duration-[320ms] opacity-0 translate-y-14 scale-[.94]"
            }`}
          >
            {/* Top decorative paper roll */}
            <span
              className="pointer-events-none absolute left-2 right-2 -top-2 h-5 rounded-full border border-[#e7b8cf] opacity-80 z-[5]"
              style={{ background: "linear-gradient(180deg,#fffefb,#f3d6e4,#fffafc)" }}
              aria-hidden="true"
            />

            <article
              className="max-h-[min(78svh,650px)] overflow-y-auto rounded-[1.25rem] border border-[#efc4d9] px-5 sm:px-10 py-8 sm:py-10 text-left shadow-[0_30px_90px_rgba(214,0,108,.22)]"
              style={{
                background: "linear-gradient(180deg,#fffefb 0%,#fff8fb 100%)",
                WebkitOverflowScrolling: "touch",
                touchAction: "pan-y",
                // Sengaja TIDAK overscroll-contain: begitu scroll di dalam
                // surat mentok di atas/bawah, sisa gesture-nya dibiarkan
                // "chaining" lanjut ke scroll halaman — bukan berhenti mati.
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Surat untuk Ilaa"
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4 mb-6 sm:mb-7">
                <div className="min-w-0">
                  <p className="font-display text-pinkDeep text-xl sm:text-3xl mb-1">{loveLetter.title}</p>
                  <p className="text-[.62rem] sm:text-xs uppercase tracking-[.16em] sm:tracking-[.2em] text-textSoft">
                    dibuka pelan-pelan, khusus untuk hari ini
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLetter}
                  className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-pink-50 text-pinkDeep border border-pink-100 hover:bg-pink-100 hover:rotate-90 transition-all duration-300"
                  aria-label="Tutup surat"
                >
                  ✕
                </button>
              </div>

              <div className="text-textDark text-[.95rem] sm:text-[1.06rem] leading-[1.9] sm:leading-[2] whitespace-pre-line">
                {loveLetter.body}
              </div>
              <p className="text-textSoft text-sm mt-7 italic">{loveLetter.signOff}</p>
              <div className="mt-7 text-center text-xl tracking-[.45em]" aria-hidden="true">♡ ✦ ♡</div>
            </article>

            {/* Bottom decorative paper roll — outside the article so it's never cut by scroll */}
            <span
              className="pointer-events-none absolute left-2 right-2 -bottom-2 h-5 rounded-full border border-[#e7b8cf] opacity-80 z-[5]"
              style={{ background: "linear-gradient(180deg,#fffafc,#f3d6e4,#fffefb)" }}
              aria-hidden="true"
            />
          </div>
        )}

        <button
          type="button"
          onClick={handleOpen}
          aria-expanded={open}
          aria-label={open ? "Surat sedang terbuka" : "Buka amplop surat"}
          className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[610px] h-[min(46vw,280px)] min-h-[220px] cursor-pointer select-none rounded-md focus-visible:outline-none transition-all duration-[550ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.015]"
          style={{
            perspective: "1200px",
            transform: visible ? "translateY(20px) scale(.94)" : "none",
            opacity: visible ? 0.18 : 1,
            pointerEvents: open ? "none" : "auto",
          }}
        >
          <span className="absolute inset-0 rounded-md shadow-pink" style={{ background: "linear-gradient(155deg,#ffd9ec,#ffb8de)" }} />
          <span className="absolute bottom-0 left-0 right-0 h-[72%]" style={{ background: "linear-gradient(155deg,#ffb1d8,#ff78b6)", clipPath: "polygon(0 0,50% 52%,100% 0,100% 100%,0 100%)", zIndex: 2 }} />
          {/* Kop surat (flap) — kebuka beneran: rotateX dari 0deg (nutup) ke -165deg
              (kebuka & terlipat ke belakang), butuh style.perspective di parent
              di atas biar efek 3D-nya kelihatan, bukan cuma gepeng. */}
          <span
            className="absolute top-0 left-0 right-0 h-[62%] origin-top transition-transform ease-[cubic-bezier(.34,1.1,.4,1)]"
            style={{
              background: "linear-gradient(155deg,#ff9ecb,#ff5fa2)",
              clipPath: "polygon(0 0,100% 0,50% 70%)",
              transform: flapOpen ? "rotateX(-165deg)" : "rotateX(0deg)",
              transformStyle: "preserve-3d",
              transitionDuration: "650ms",
              backfaceVisibility: "hidden",
              zIndex: flapOpen ? 1 : 4,
            }}
          />
          <span
            className="absolute inset-0 flex items-center justify-center text-[3rem] sm:text-[3.4rem] z-[5] transition-opacity duration-300 ease-out"
            style={{ opacity: flapOpen ? 0 : 1 }}
            aria-hidden="true"
          >
            <span className={flapOpen ? "" : "animate-pulse"}>💌</span>
          </span>
        </button>
      </div>
    </section>
  );
}
