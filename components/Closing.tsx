"use client";

import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/config";
import Reveal from "./Reveal";

export default function Closing() {
  const celebrate = () => {
    fireConfetti(window.innerWidth * 0.25, window.innerHeight * 0.4, 100);
    setTimeout(() => fireConfetti(window.innerWidth * 0.75, window.innerHeight * 0.4, 100), 200);
    setTimeout(() => fireConfetti(window.innerWidth * 0.5, window.innerHeight * 0.2, 120), 400);
  };

  return (
    <>
      <section id="closing" className="relative z-[2] max-w-[980px] mx-auto px-5 pt-16 sm:pt-24 pb-24 text-center">
        <Reveal>
          <div
            className="w-[120px] h-[120px] rounded-full mx-auto mb-7 flex items-center justify-center text-[2.6rem] shadow-pink transition-transform duration-300 hover:scale-110"
            style={{
              background: "conic-gradient(from 0deg, #ff5fa2, #ffc94a, #b985e8, #ff5fa2)",
              animation: "spinSlow 12s linear infinite",
            }}
          >
            <span style={{ display: "inline-block", animation: "counterSpin 12s linear infinite" }}>🎊</span>
          </div>
        </Reveal>
        <Reveal delayMs={120}>
          <p className="font-display max-w-[560px] mx-auto mb-2.5" style={{ fontSize: "clamp(1.3rem,3vw,1.8rem)" }}>
            Selamat ulang tahun ke-{SITE.age}, {SITE.name}! Semoga tahun ini penuh cerita baik, keberanian buat coba hal
            baru, dan alasan buat senyum setiap hari.
          </p>
        </Reveal>
        <Reveal delayMs={220}>
          <p className="text-textSoft mb-9">Klik tombol di bawah buat kejutan confetti terakhir 🎉</p>
          <button
            onClick={celebrate}
            className="bg-pinkDeep text-white font-display font-semibold px-9 py-3.5 rounded-full text-[1.05rem] shadow-pink transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.03] active:scale-95"
          >
            🎈 Rayakan Sekali Lagi!
          </button>
        </Reveal>
      </section>

      <footer className="text-center px-5 pt-2 pb-12 text-textSoft text-[.82rem] relative z-[2] leading-relaxed">
        Dibuat oleh Nana sendiri dengan sepenuh hati dan cinta,<br />
        khusus untuk Sweet Seventeen {SITE.name} 🩷
      </footer>
    </>
  );
}
