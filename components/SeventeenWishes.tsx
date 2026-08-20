"use client";

import { useRef, useState } from "react";

const wishes = [
  "Semoga kamu selalu punya alasan untuk bangun dengan hati yang ringan.",
  "Semoga mimpi yang sekarang terasa jauh pelan-pelan mendekat.",
  "Semoga kamu bertemu orang-orang yang membuatmu merasa aman menjadi diri sendiri.",
  "Semoga tawa kamu selalu punya tempat di hari-hari yang sibuk.",
  "Semoga kamu berani berkata ‘tidak’ pada hal yang tidak baik untukmu.",
  "Semoga kamu tidak lupa berterima kasih kepada dirimu sendiri.",
  "Semoga kegagalan tidak pernah membuatmu merasa tidak cukup.",
  "Semoga ada banyak perjalanan yang membuatmu punya cerita indah.",
  "Semoga kamu menemukan hal-hal kecil yang ternyata sangat berarti.",
  "Semoga kamu selalu punya waktu untuk menikmati sore yang tenang.",
  "Semoga kamu bangga pada dirimu, bahkan sebelum orang lain melihatnya.",
  "Semoga setiap air mata punya akhir yang membawa ketenangan.",
  "Semoga masa depanmu lebih indah dari yang berani kamu bayangkan.",
  "Semoga kamu selalu ingat bahwa kamu layak dicintai tanpa syarat.",
  "Semoga umur 17 menjadi awal dari banyak pintu yang baik.",
  "Semoga kamu terus menemukan alasan kecil untuk tersenyum.",
  "Dan semoga, di mana pun kamu berada nanti, kamu tetap menjadi Ilaa yang hangat. 🩷",
];

export default function SeventeenWishes() {
  const [s, setS] = useState(0);
  const [open, setOpen] = useState(false);
  const [dx, setDx] = useState(0);
  const drag = useRef(false);
  const moved = useRef(false);
  const sx = useRef(0);

  const go = (d: number) => {
    setS((value) => Math.max(0, Math.min(wishes.length - 1, value + d)));
    setOpen(false);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current = true;
    moved.current = false;
    sx.current = event.clientX;
    setDx(0);
    // Sengaja tidak memakai setPointerCapture di wrapper.
    // Tap ringan tetap boleh menghasilkan click pada tombol surat.
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const delta = event.clientX - sx.current;
    if (Math.abs(delta) > 8) moved.current = true;
    setDx(Math.max(-100, Math.min(100, delta)));
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const delta = event.clientX - sx.current;
    drag.current = false;
    setDx(0);

    // Tap = tidak cukup jauh untuk dianggap swipe. Biarkan tombol menerima
    // click normal. Swipe = pindah surat secara manual di sini.
    if (Math.abs(delta) >= 50) {
      moved.current = true;
      go(delta < 0 ? 1 : -1);
    }
  };

  const onPointerCancel = () => {
    drag.current = false;
    moved.current = false;
    setDx(0);
  };

  return (
    <section id="wishes-section" className="relative z-[2] isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1040px]">
        <div className="mx-auto mb-7 max-w-[680px] text-center sm:mb-9">
          <div className="mx-auto mb-4 flex h-14 w-14 rotate-[-5deg] items-center justify-center rounded-[1.2rem] border border-[#ead9bb] bg-[#fffdf5] text-3xl shadow-[0_12px_28px_rgba(120,85,40,.12)]">💌</div>
          <h2 className="font-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.02]">17 doa yang dilipat untukmu</h2>
          <p className="mt-3 leading-relaxed text-textSoft">Ambil satu surat kecil. Buka perlahan. Tidak perlu menyelesaikan semuanya hari ini.</p>
        </div>

        <div className="hidden md:block">
          <div className="mx-auto grid max-w-[820px] grid-cols-5 gap-3 rounded-[2rem] border border-white/80 bg-white/35 p-5 shadow-[0_25px_65px_rgba(180,120,80,.1)]">
            {wishes.map((_, i) => (
              <button key={i} type="button" onClick={() => setS(i)} aria-pressed={s === i} className={`relative aspect-[1.15] rounded-[1.1rem] border bg-[#fffdf5] font-display transition-all ${s === i ? "-translate-y-1 border-[#d99b69] shadow-[0_16px_30px_rgba(160,95,50,.18)]" : "border-[#ead9bb] shadow-sm hover:-translate-y-1"}`}>
                <span className="block text-[10px] uppercase tracking-[.15em] text-[#a4774e]">Doa</span>
                <span className="mt-1 block text-xl text-[#8e5c3c]">{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <div className="mx-auto mt-5 max-w-[650px] rounded-[1.8rem] border border-dashed border-[#dfc59f] bg-[#fff9ea]/95 p-7 text-center shadow-[0_20px_50px_rgba(120,85,40,.11)]">
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-[#a4774e]">Surat {s + 1} dari 17</p>
            <p className="mt-4 font-display text-xl leading-relaxed text-[#684b3a]">“{wishes[s]}”</p>
          </div>
        </div>

        <div className="md:hidden">
          <div
            className="relative mx-auto max-w-[390px] overflow-hidden rounded-[2.2rem] border border-[#ead9bb] bg-[#fffaf0]/70 p-3 shadow-[0_24px_60px_rgba(120,85,40,.12)] touch-pan-y"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            <div className="flex" style={{ transform: `translateX(calc(${-s * 100}% + ${dx}px))`, transition: drag.current ? "none" : "transform 380ms cubic-bezier(.22,1,.36,1)" }}>
              {wishes.map((_, i) => (
                <div key={i} className="w-full shrink-0 px-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (!moved.current && i === s) setOpen((value) => !value);
                    }}
                    aria-label={`${open && i === s ? "Lipat" : "Buka"} surat ${i + 1}`}
                    className={`relative flex min-h-[255px] w-full flex-col items-center justify-center overflow-hidden rounded-[1.6rem] border border-[#ead9bb] bg-[#fffdf5] px-6 text-center shadow-[0_18px_38px_rgba(120,85,40,.12)] ${open && i === s ? "scale-[.985]" : ""}`}
                  >
                    <span className="absolute left-5 top-5 text-[10px] font-semibold uppercase tracking-[.2em] text-[#a4774e]">Surat {String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-5xl transition-transform duration-500 ${open && i === s ? "rotate-6 scale-90 opacity-40" : ""}`}>💌</span>
                    <span className="mt-3 font-display text-sm text-[#8e5c3c]">{i === s ? (open ? "ketuk untuk melipat" : "ketuk untuk membuka") : "geser ke surat ini"}</span>
                    {i === s && (
                      <div className={`absolute inset-x-5 bottom-5 rounded-xl bg-[#fff9ea] px-4 py-3 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                        <p className="font-display text-sm leading-relaxed text-[#684b3a]">“{wishes[i]}”</p>
                      </div>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button type="button" onClick={() => go(-1)} disabled={s === 0} className="rounded-full border border-[#ead9bb] bg-[#fffdf5] px-4 py-2.5 text-sm text-[#93633e] shadow-sm disabled:opacity-40">←</button>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a4774e]">Surat {s + 1} dari 17</p>
              <p className="mt-1 text-[11px] text-textSoft">geser atau ketuk surat</p>
            </div>
            <button type="button" onClick={() => go(1)} disabled={s === wishes.length - 1} className="rounded-full border border-[#ead9bb] bg-[#fffdf5] px-4 py-2.5 text-sm text-[#93633e] shadow-sm disabled:opacity-40">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
