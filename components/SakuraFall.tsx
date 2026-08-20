"use client";

import { useEffect, useState } from "react";

type Petal = {
  id: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  swayDuration: number;
  size: number;
  opacity: number;
};

export default function SakuraFall() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Check for reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Sama seperti AmbientDecor: overlay ini full screen dan jalan TERUS
    // sepanjang sesi, jadi jumlah kelopaknya sengaja dikurangin lagi supaya
    // beban dasarnya (yang numpuk sama animasi section lain pas di-scroll ke
    // bawah) lebih ringan, terutama buat HP kelas menengah ke bawah.
    const count = window.innerWidth < 640 ? 8 : 16;
    const newPetals = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // 0 to 100vw
      animationDuration: 12 + Math.random() * 10, // 12-22s fall
      animationDelay: Math.random() * 10, // 0-10s delay
      swayDuration: 3 + Math.random() * 3, // 3-6s sway
      size: 0.8 + Math.random() * 0.8, // 0.8-1.6rem
      opacity: 0.15 + Math.random() * 0.25, // 0.15 - 0.4 opacity
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-10vh]"
          style={{
            left: `${p.left}vw`,
            animation: `sakuraFall ${p.animationDuration}s linear infinite ${p.animationDelay}s`,
          }}
        >
          <div
            style={{
              fontSize: `${p.size}rem`,
              opacity: p.opacity,
              animation: `sakuraSway ${p.swayDuration}s ease-in-out infinite alternate`,
            }}
          >
            🌸
          </div>
        </div>
      ))}
    </div>
  );
}
