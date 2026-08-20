"use client";

import { useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/config";

export default function Hero() {
  const [popped, setPopped] = useState<{ [k: string]: boolean }>({ "1": false, "7": false });

  const handlePop = (digit: string, e: React.MouseEvent<HTMLDivElement>) => {
    if (popped[digit]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);
    const next = { ...popped, [digit]: true };
    setPopped(next);
    if (next["1"] && next["7"]) {
      // Dispatch langsung di sini (masih dalam call stack klik asli) supaya
      // browser tetap menganggapnya "user gesture" dan mengizinkan audio
      // diputar dengan suara — musik ulang tahun mulai tepat saat "17" pecah.
      window.dispatchEvent(new Event("sweet17:start-music"));
      setTimeout(() => fireConfetti(window.innerWidth / 2, window.innerHeight / 3, 160), 200);
    }
  };

  return (
    <section id="hero" className="min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-16 pb-20 relative z-[2]">
      <p className="font-display text-pinkDeep font-semibold tracking-[0.3em] uppercase text-sm mb-4 opacity-0 animate-fadeUp [animation-delay:.2s]">
        Sweet Seventeen
      </p>
      <h1
        className="font-display leading-[1.05] mb-1.5 opacity-0 animate-fadeUp [animation-delay:.4s] bg-clip-text text-transparent"
        style={{
          fontSize: "clamp(2.6rem, 9vw, 5.2rem)",
          backgroundImage: "linear-gradient(120deg, #d6006c, #ff5fa2 45%, #b985e8)",
        }}
      >
        Happy Birthday,
        <br />
        {SITE.fullName}
      </h1>
      <p className="font-display text-textSoft mb-2 opacity-0 animate-fadeUp [animation-delay:.6s]" style={{ fontSize: "clamp(1.1rem,2.6vw,1.5rem)" }}>
        Selamat merayakan usia yang ke-{SITE.age}! 🎉
      </p>
      <p className="text-textSoft mb-6 opacity-0 animate-fadeUp [animation-delay:.7s] text-sm tracking-wide">
        🎈 Lahir {SITE.birthDate}
      </p>
      <p
        className="font-display text-pinkDeep mb-11 opacity-0 animate-fadeUp [animation-delay:.8s] max-w-[520px] px-4"
        style={{ fontSize: "clamp(.95rem,2.2vw,1.15rem)" }}
      >
        {(() => {
          const splitAt = SITE.dedication.indexOf(". ") + 1;
          const line1 = SITE.dedication.slice(0, splitAt).trim();
          const line2 = SITE.dedication.slice(splitAt).trim();
          return (
            <>
              {line1}
              <br />
              {line2}
            </>
          );
        })()}
      </p>

      <div className="flex items-center gap-3 sm:gap-6 mb-10 opacity-0 animate-fadeUp [animation-delay:1s]">
        {(["1", "7"] as const).map((digit) => (
          <div
            key={digit}
            role="button"
            tabIndex={0}
            aria-label={`Balon angka ${digit}, klik untuk meletuskan`}
            onClick={(e) => handlePop(digit, e)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handlePop(digit, e as unknown as React.MouseEvent<HTMLDivElement>);
            }}
            className={`flex items-center justify-center font-display font-bold text-white select-none cursor-pointer overflow-hidden transition-[transform,width,height,opacity,margin] duration-300 ease-in ${
              popped[digit] ? "pointer-events-none opacity-0 !w-0 !h-0 !m-0" : ""
            }`}
            style={{
              width: "clamp(110px,20vw,190px)",
              height: "clamp(135px,24vw,230px)",
              borderRadius: "50% 50% 48% 48% / 58% 58% 42% 42%",
              fontSize: "clamp(3.2rem, 9vw, 6rem)",
              background:
                digit === "1"
                  ? "radial-gradient(circle at 32% 26%, #ffb3d9, #ff5fa2 75%)"
                  : "radial-gradient(circle at 32% 26%, #e2c2ff, #b985e8 75%)",
              boxShadow:
                "inset -14px -18px 30px rgba(0,0,0,.12), inset 10px 12px 22px rgba(255,255,255,.55), 0 22px 40px rgba(214,0,108,.28)",
              animation: popped[digit] ? "none" : "bobIndividual 4.5s ease-in-out infinite",
            }}
          >
            {digit}
          </div>
        ))}
      </div>

      <p
        className="text-textSoft text-sm tracking-wide opacity-0 animate-fadeUp [animation-delay:1.1s] mt-1 mb-2"
        aria-live="polite"
      >
        {popped["1"] && popped["7"] ? "Yeay, balonnya sudah pecah! 🎉" : "🎈 Tap balonnya buat mulai, yuk!"}
      </p>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-7 h-10 border-2 border-pinkDeep rounded-full opacity-60" aria-hidden="true" />
    </section>
  );
}
