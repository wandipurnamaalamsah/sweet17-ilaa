"use client";

import { useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { wheelWishes } from "@/lib/config";

const SEGMENT = 360 / wheelWishes.length;
const SEGMENT_COLORS = ["#ff5fa2", "#b985e8", "#ffc94a", "#ff9ecb"];

function buildWheelGradient(): string {
  const stops: string[] = [];
  for (let i = 0; i < wheelWishes.length; i++) {
    const color = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
    stops.push(`${color} ${i * SEGMENT}deg ${(i + 1) * SEGMENT}deg`);
  }
  return `conic-gradient(${stops.join(", ")})`;
}

export default function SpinWheel() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    const index = Math.floor(Math.random() * wheelWishes.length);
    const target = (360 - (index * SEGMENT + SEGMENT / 2)) % 360;
    const base = rotation - (rotation % 360);
    setRotation(base + 5 * 360 + target);

    window.setTimeout(() => {
      setSpinning(false);
      setResult(wheelWishes[index]);
      const rect = wheelRef.current?.getBoundingClientRect();
      fireConfetti(rect ? rect.left + rect.width / 2 : undefined, rect?.top, 80);
    }, 3200);
  };

  return (
    <section id="wheel-section" className="relative z-[2] max-w-[980px] mx-auto px-5 py-16 sm:py-24 text-center">
      <p className="inline-block font-display font-semibold bg-white text-pinkDeep px-5 py-1.5 rounded-full text-[.82rem] tracking-wider uppercase shadow-pinkSm mb-5">Roda Doa</p>
      <h2 className="font-display mb-3.5" style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.8rem)" }}>Putar satu doa kecil untukmu 🎡</h2>
      <p className="text-textSoft max-w-[560px] mb-8 sm:mb-10 mx-auto">Tidak ada hadiah di sini. Cuma satu doa acak yang mungkin kebetulan sedang kamu butuhkan hari ini. 🩷</p>

      <div className="flex flex-col items-center gap-7">
        <div className="relative">
          <div className="absolute left-1/2 -top-2.5 -translate-x-1/2 z-10" style={{ width: 0, height: 0, borderLeft: "12px solid transparent", borderRight: "12px solid transparent", borderTop: "18px solid #d6006c" }} aria-hidden="true" />
          <div ref={wheelRef} className="rounded-full shadow-pink relative" style={{ width: "min(300px, 74vw)", height: "min(300px, 74vw)", background: buildWheelGradient(), border: "7px solid #fff", transform: `rotate(${rotation}deg)`, transition: spinning ? "transform 3.2s cubic-bezier(.17,.67,.16,1)" : "none" }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white shadow-pinkSm flex items-center justify-center text-2xl" aria-hidden="true">🩷</div>
        </div>

        <button onClick={spin} disabled={spinning} className="bg-pinkDeep text-white font-display font-semibold px-8 py-3.5 rounded-full shadow-pinkSm transition-transform duration-200 hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed">
          {spinning ? "Doanya lagi dipilih…" : "🎡 Putar Doanya"}
        </button>

        <div className={`max-w-[500px] min-h-[70px] font-display text-pinkDeep text-lg transition-all duration-700 ${result ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}>
          {result && <><span className="text-xs uppercase tracking-[.2em] text-textSoft block mb-2">Doa kecil untukmu</span><strong>“{result}”</strong> 🌷</>}
        </div>
      </div>
    </section>
  );
}
