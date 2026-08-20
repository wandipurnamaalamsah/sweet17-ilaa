"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { fireConfetti } from "../lib/confetti";

const wishes = [
  "Semoga kamu punya rumah yang terasa seperti tenang.",
  "Semoga ada banyak perjalanan yang membuatmu berkata, “Untung aku datang.”",
  "Semoga kamu bertemu orang-orang yang tidak membuatmu mengecilkan dirimu sendiri.",
  "Semoga kamu berani mengejar sesuatu hanya karena hatimu bilang ingin.",
  "Semoga kamu punya keberanian untuk meninggalkan hal yang memang sudah selesai.",
  "Semoga kamu tetap punya waktu untuk langit sore, lagu favorit, dan jajan kecil.",
  "Semoga kamu bangga pada versi dirimu yang sedang belajar.",
  "Semoga kamu menemukan pekerjaan, lingkungan, dan kehidupan yang terasa cocok denganmu.",
  "Semoga setiap kehilangan diganti dengan sesuatu yang lebih lembut.",
  "Semoga kamu tidak lupa bahwa istirahat juga bagian dari perjalanan.",
  "Semoga umur 18, 19, 20, dan seterusnya membawa cerita yang makin kamu sayangi.",
  "Semoga kamu selalu punya satu tempat untuk pulang saat dunia terlalu ramai.",
  "Semoga kamu mencintai dirimu sendiri dengan cara yang makin dewasa.",
  "Semoga mimpi yang sekarang masih malu-malu akhirnya berani diwujudkan.",
  "Semoga kamu tetap bisa tertawa pada hal-hal sederhana.",
  "Semoga masa depanmu tidak hanya sukses, tapi juga terasa bahagia.",
  "Dan semoga, setelah semua tahun yang akan datang, kamu tetap menoleh ke usia 17 ini dengan senyum. 🌙",
];

// 1–16 membentuk outline hati seperti mockup. Bintang 17 adalah tujuan terakhir
// di pusat, sehingga garis 1 → 16 tetap membentuk siluet hati sebelum masuk ke pusat.
const heartStars = [
  [12, 31],
  [25, 18],
  [45, 11],
  [61, 17],
  [76, 18],
  [89, 31],
  [77, 44],
  [62, 50],
  [49, 58],
  [29, 68],
  [45, 84],
  [64, 77],
  [85, 69],
  [68, 59],
  [38, 39],
  [22, 50],
] as const;

const centerStar = [50, 48] as const;

function pointsFor(stars: readonly (readonly [number, number])[]) {
  return stars.map(([x, y]) => `${x},${y}`).join(" ");
}

export default function FutureSeventeen() {
  const [current, setCurrent] = useState(0);
  const [farthest, setFarthest] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [finalBurst, setFinalBurst] = useState(false);
  const dragRef = useRef(false);
  const startXRef = useRef(0);
  const finalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const unlocked = farthest + 1;

  useEffect(() => {
    return () => {
      if (finalTimer.current) clearTimeout(finalTimer.current);
    };
  }, []);

  const selectStar = (index: number) => {
    setCurrent(index);
    setFarthest((previous) => Math.max(previous, index));

    if (index === 16) {
      setFinalBurst(true);
      fireConfetti(window.innerWidth / 2, window.innerHeight * 0.42, 120);
      if (finalTimer.current) clearTimeout(finalTimer.current);
      finalTimer.current = setTimeout(() => setFinalBurst(false), 4200);
    } else {
      setFinalBurst(false);
    }
  };

  const moveBy = (direction: number) => {
    const next = Math.max(0, Math.min(16, current + direction));
    if (next !== current) selectStar(next);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = true;
    startXRef.current = event.clientX;
    setDragX(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const delta = event.clientX - startXRef.current;
    setDragX(Math.max(-90, Math.min(90, delta)));
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const delta = event.clientX - startXRef.current;
    dragRef.current = false;
    setDragX(0);

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may already have been released by the browser.
    }

    if (Math.abs(delta) >= 45) {
      moveBy(delta < 0 ? 1 : -1);
    }
  };

  const onPointerCancel = () => {
    dragRef.current = false;
    setDragX(0);
  };

  const renderConstellation = (mobile = false) => {
    const stars = heartStars;
    const activeStars = stars.slice(0, unlocked);
    const activePoints = pointsFor(activeStars);
    const completePoints = farthest === 16
      ? `${activePoints} ${centerStar[0]},${centerStar[1]}`
      : activePoints;
    const starSize = mobile ? "h-9 w-9" : "h-11 w-11";

    return (
      <div
        className="absolute inset-x-3 top-12 bottom-[145px] touch-pan-y sm:inset-x-10 sm:top-12 sm:bottom-[155px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        style={{ cursor: dragRef.current ? "grabbing" : "grab" }}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={mobile ? "future-love-mobile" : "future-love-desktop"} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffb7df" />
              <stop offset="50%" stopColor="#ff5cae" />
              <stop offset="100%" stopColor="#ffd5ef" />
            </linearGradient>
            <filter id={mobile ? "future-glow-mobile" : "future-glow-desktop"} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.25" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <polyline
            points={pointsFor(stars)}
            fill="none"
            stroke="#f5b8db"
            strokeOpacity=".2"
            strokeWidth={mobile ? ".7" : ".48"}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {unlocked > 1 && (
            <polyline
              points={completePoints}
              fill="none"
              stroke={`url(#${mobile ? "future-love-mobile" : "future-love-desktop"})`}
              strokeWidth={mobile ? "1.8" : "1.45"}
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#${mobile ? "future-glow-mobile" : "future-glow-desktop"})`}
              vectorEffect="non-scaling-stroke"
              className="animate-[constellationPulse_2.4s_ease-in-out_infinite]"
            />
          )}

          {farthest === 16 && (
            <line
              x1={heartStars[15][0]}
              y1={heartStars[15][1]}
              x2={centerStar[0]}
              y2={centerStar[1]}
              stroke="#ff7fbd"
              strokeWidth={mobile ? "1.35" : "1.1"}
              strokeLinecap="round"
              filter={`url(#${mobile ? "future-glow-mobile" : "future-glow-desktop"})`}
              className="animate-[beamTravel_1.4s_linear_infinite]"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>

        {stars.map(([x, y], index) => {
          const isUnlocked = index <= farthest;
          const isCurrent = index === current;

          return (
            <button
              key={index}
              type="button"
              onClick={() => selectStar(index)}
              aria-label={`Buka harapan bintang ${index + 1}`}
              aria-pressed={isCurrent}
              className={`absolute z-20 flex ${starSize} -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-500 ${
                isCurrent
                  ? "z-40 scale-[1.42] text-white drop-shadow-[0_0_22px_rgba(255,108,184,.95)]"
                  : isUnlocked
                    ? "text-white drop-shadow-[0_0_12px_rgba(255,150,211,.75)] hover:scale-110"
                    : "text-pink-100/35 hover:scale-105"
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={`relative flex items-center justify-center ${isCurrent ? "animate-[heartBeatSoft_1.35s_ease-in-out_infinite]" : ""}`}>
                <span className={mobile ? "text-[1.4rem]" : "text-[1.65rem]"}>★</span>
                <span className={`absolute font-bold ${mobile ? "text-[.52rem]" : "text-[.62rem]"} ${isUnlocked ? "text-white" : "text-pink-100/55"}`}>
                  {index + 1}
                </span>
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => selectStar(16)}
          aria-label="Buka harapan terakhir bintang 17"
          aria-pressed={current === 16}
          className={`absolute left-1/2 top-[48%] z-30 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-700 ${
            current === 16 ? "scale-125" : "hover:scale-110"
          }`}
        >
          <span className="absolute h-20 w-20 rounded-full bg-pink-300/10 blur-xl sm:h-24 sm:w-24" />
          <span className={`relative flex items-center justify-center ${current === 16 ? "animate-[heartBeatSoft_1.15s_ease-in-out_infinite]" : ""}`}>
            <span className={mobile ? "text-[3rem] text-pink-200" : "text-[4rem] text-pink-200"}>★</span>
            <span className={`absolute font-bold text-white ${mobile ? "text-[.72rem]" : "text-base"}`}>17</span>
          </span>
        </button>

        {Math.abs(dragX) > 4 && (
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#30245d]/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.16em] text-pink-100 backdrop-blur-md">
            {dragX < 0 ? "geser →" : "← geser"}
          </div>
        )}

        {finalBurst && (
          <div className="pointer-events-none absolute inset-0 z-[60] flex items-center justify-center">
            {Array.from({ length: 20 }).map((_, index) => (
              <span
                key={index}
                className="absolute animate-[finalHeartBurst_1.8s_ease-out_forwards] text-lg text-pink-200"
                style={{ transform: `rotate(${index * 18}deg) translateY(-${70 + (index % 5) * 18}px)` }}
              >
                ✦
              </span>
            ))}
            <div className="rounded-full border border-pink-200/50 bg-[#30245d]/90 px-5 py-3 text-center text-white shadow-[0_0_45px_rgba(255,105,183,.45)] backdrop-blur-xl sm:px-7">
              <p className="text-[10px] font-semibold uppercase tracking-[.25em] text-pink-200 sm:text-xs">Semua 17 terbuka ✨</p>
              <p className="mt-1 font-display text-sm sm:text-lg">Perjalanan kecil ini sampai di ujungnya. 🩷</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  const dots = Array.from({ length: 17 });

  return (
    <section id="future17-section" className="relative z-[2] isolate overflow-hidden px-4 py-16 text-textDark sm:px-6 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-80" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, index) => (
          <span
            key={index}
            className="absolute animate-bob text-pinkDeep/35"
            style={{ left: `${(index * 37) % 97}%`, top: `${(index * 53) % 82}%`, fontSize: `${7 + (index % 4) * 3}px` }}
          >
            ✦
          </span>
        ))}
      </div>

      <div className="mx-auto max-w-[980px]">
        <div className="mx-auto mb-7 max-w-[680px] text-center sm:mb-9">
          <Reveal>
            <p className="mb-4 inline-flex rounded-full border border-white/70 bg-white/75 px-5 py-2 text-xs font-semibold uppercase tracking-[.2em] text-pinkDeep">
              Untuk Tahun-Tahun Berikutnya
            </p>
          </Reveal>
          <Reveal delayMs={90}>
            <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] leading-[.98] text-textDark">Untuk 17 Tahun Berikutnya… 🌌</h2>
          </Reveal>
          <Reveal delayMs={150}>
            <p className="mt-4 leading-relaxed text-textSoft">Jangan cari semua jawaban. Pilih satu bintang, lalu lihat satu harapan yang menunggumu.</p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-[920px]">
          <div className="relative hidden min-h-[620px] overflow-hidden rounded-[3rem] border border-white/70 bg-[#201a45]/90 shadow-[0_30px_100px_rgba(42,25,74,.25)] sm:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,210,239,.2),transparent_42%)]" />
            <div className="absolute inset-x-0 top-7 z-10 text-center text-xs font-semibold uppercase tracking-[.3em] text-pink-100/80">Peta kecil masa depan</div>

            {renderConstellation(false)}

            <div className="absolute right-5 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-white/10 bg-white/5 px-2.5 py-4 backdrop-blur-sm">
              {dots.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => selectStar(index)}
                  aria-label={`Pilih bintang ${index + 1}`}
                  aria-current={current === index ? "step" : undefined}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                    current === index
                      ? "scale-150 bg-pink-300 shadow-[0_0_12px_rgba(255,115,190,.9)]"
                      : index <= farthest
                        ? "bg-pink-300/80"
                        : "bg-pink-100/35"
                  }`}
                />
              ))}
            </div>

            <div className="absolute inset-x-10 bottom-8 z-10 rounded-[2rem] border border-white/20 bg-white/10 p-6 text-center text-white backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[.25em] text-pink-100">Bintang {current + 1} dari 17</p>
              <Reveal key={current}>
                <p className="mx-auto mt-3 max-w-[680px] font-display text-xl leading-relaxed sm:text-2xl">“{wishes[current]}”</p>
              </Reveal>
            </div>

            <div className="absolute bottom-8 left-10 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/85 text-pinkDeep shadow-sm">
              <button type="button" onClick={() => moveBy(-1)} aria-label="Bintang sebelumnya" className="h-full w-full rounded-full text-lg">←</button>
            </div>
            <div className="absolute bottom-8 right-10 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/85 text-pinkDeep shadow-sm">
              <button type="button" onClick={() => moveBy(1)} aria-label="Bintang berikutnya" className="h-full w-full rounded-full text-lg">→</button>
            </div>
          </div>

          <div className="sm:hidden">
            <div className="relative min-h-[500px] overflow-hidden rounded-[2.4rem] border border-white/70 bg-[#201a45]/90 shadow-[0_25px_70px_rgba(42,25,74,.24)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(255,210,239,.2),transparent_40%)]" />
              <div className="absolute inset-x-0 top-6 z-10 text-center text-[10px] font-semibold uppercase tracking-[.22em] text-pink-100/80">Peta kecil masa depan</div>
              {renderConstellation(true)}

              <div className="absolute right-2.5 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-1.5 py-3 backdrop-blur-sm">
                {dots.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectStar(index)}
                    aria-label={`Pilih bintang ${index + 1}`}
                    aria-current={current === index ? "step" : undefined}
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      current === index
                        ? "scale-150 bg-pink-300 shadow-[0_0_9px_rgba(255,115,190,.9)]"
                        : index <= farthest
                          ? "bg-pink-300/80"
                          : "bg-pink-100/35"
                    }`}
                  />
                ))}
              </div>

              <div className="absolute inset-x-3 bottom-3 z-40 rounded-[1.6rem] border border-white/20 bg-white/10 px-5 py-4 text-center text-white backdrop-blur-xl">
                <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-pink-100">Bintang {current + 1} dari 17</p>
                <Reveal key={current}>
                  <p className="mt-2 font-display text-[1rem] leading-[1.5]">“{wishes[current]}”</p>
                </Reveal>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <button type="button" onClick={() => moveBy(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/75 text-pinkDeep" aria-label="Bintang sebelumnya">←</button>
              <span className="text-center text-[10px] font-semibold uppercase tracking-[.16em] text-textSoft">pilih bintang</span>
              <button type="button" onClick={() => moveBy(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/75 text-pinkDeep" aria-label="Bintang berikutnya">→</button>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-[650px] text-center font-display text-sm leading-relaxed text-textSoft sm:mt-8 sm:text-base">
          “Setiap bintang yang pernah kamu buka akan tetap menyala. Geser atau pilih bintang untuk melanjutkan perjalananmu.” 🩷
        </p>
      </div>
    </section>
  );
}
