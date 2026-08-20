"use client";

import { useEffect, useState } from "react";
import { reactionEmojis } from "@/lib/config";
import { fireConfetti } from "@/lib/confetti";

const KEY = "sweet17-ila-reactions-v2";

// Angka awal tiap tombol reaksi dibuat merepresentasikan tanggal lahir
// (21 · 08 · 20 · 09), sejajar urutannya sama reactionEmojis di config.
// Begitu diklik, angkanya tetap nambah seperti biasa dari titik ini.
const baseCounts: Record<string, number> = {
  "🎉": 21,
  "🩷": 8,
  "✨": 20,
  "🎂": 9,
};

export default function ReactionBar() {
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(reactionEmojis.map((e) => [e, baseCounts[e] ?? 0]))
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
      setCounts((prev) => ({ ...prev, ...saved }));
    } catch {}
  }, []);

  const react = (emoji: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top, 24);
    setCounts((prev) => {
      const next = { ...prev, [emoji]: (prev[emoji] ?? baseCounts[emoji] ?? 0) + 1 };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="flex flex-wrap justify-center gap-3.5 my-8">
      {reactionEmojis.map((emoji) => (
        <button key={emoji} onClick={(e) => react(emoji, e)} className="glossy-card flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-semibold text-pinkDeep transition-transform duration-200 hover:-translate-y-1 hover:scale-105">
          <span className="text-xl">{emoji}</span>
          <span>{String(counts[emoji] ?? baseCounts[emoji] ?? 0).padStart(2, "0")}</span>
        </button>
      ))}
    </div>
  );
}
