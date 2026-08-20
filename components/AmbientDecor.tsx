"use client";

import { useEffect, useState } from "react";

type Floatie = { id: number; symbol: string; left: number; size: number; duration: number; delay: number };

const SYMBOLS = ["✨", "⭐", "🎀", "🩷", "🎈", "💫"];

export default function AmbientDecor() {
  const [floaties, setFloaties] = useState<Floatie[]>([]);

  useEffect(() => {
    // Dikurangin dari sebelumnya (10/18): overlay ini nempel FULL SCREEN dan
    // jalan TERUS dari awal buka web sampai ditutup — nggak pernah berhenti,
    // nggak peduli lagi di section mana. Makin lama/scroll makin jauh, makin
    // numpuk beban animasi bareng section lain (lilin, roda, dst), jadi tiap
    // elemen yang bisa dikurangin di sini langsung ngurangin beban dasar buat
    // SELURUH halaman, bukan cuma satu bagian — bantu HP kelas menengah ke
    // bawah biar tap/klik-nya lebih responsif.
    const count = window.innerWidth < 600 ? 6 : 12;
    const items: Floatie[] = Array.from({ length: count }, (_, i) => {
      const duration = 10 + Math.random() * 14;
      return {
        id: i,
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        left: Math.random() * 100,
        size: 1 + Math.random() * 1.4,
        duration,
        delay: -Math.random() * duration,
      };
    });
    setFloaties(items);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {floaties.map((f) => (
        <div
          key={f.id}
          className="absolute opacity-25 animate-floatUp"
          style={{
            left: `${f.left}vw`,
            fontSize: `${f.size}rem`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          {f.symbol}
        </div>
      ))}
    </div>
  );
}
