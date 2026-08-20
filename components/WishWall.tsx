"use client";

import { loveNotes } from "@/lib/config";
import ReactionBar from "./ReactionBar";
import Reveal from "./Reveal";

const NOTE_BACKGROUNDS = [
  "linear-gradient(155deg,#fff0f7,#ffd9ec)",
  "linear-gradient(155deg,#f6e9ff,#e6c9ff)",
  "linear-gradient(155deg,#fff7e0,#ffe6a8)",
  "linear-gradient(155deg,#e9fff5,#c6f5df)",
];

export default function WishWall() {
  return (
    <section id="wish-section" className="relative z-[2] max-w-[980px] mx-auto px-5 py-16 sm:py-24">
      <p className="inline-block font-display font-semibold bg-white text-pinkDeep px-5 py-1.5 rounded-full text-[.82rem] tracking-wider uppercase shadow-pinkSm mb-5">
        Dinding Pesan
      </p>
      <h2 className="font-display mb-3.5" style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.8rem)" }}>
        Beberapa Pesan Buat Ilaa 💌
      </h2>
      <p className="text-textSoft max-w-[600px] mb-6">
        Beberapa kata kecil, khusus buat kamu.
      </p>

      <ReactionBar />

      <div className="flex flex-wrap gap-5 justify-center">
        {loveNotes.map((w, i) => (
          <Reveal key={i} delayMs={i * 100}>
            <div
              className="w-[calc(50vw-2rem)] max-w-[220px] min-w-0 rounded-lg p-4 font-body text-[.84rem] leading-relaxed shadow-lg transition-transform duration-200 hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[.98] sm:w-[220px] sm:p-5 sm:text-[.92rem]"
              style={{
                background: NOTE_BACKGROUNDS[i % NOTE_BACKGROUNDS.length],
                transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (2 + (i % 3))}deg)`,
              }}
            >
              <p>{w.message}</p>
              <span className="block mt-2.5 font-display font-semibold text-[.85rem]">— {w.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
