"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/config";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [unmount, setUnmount] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 22;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setHidden(true), 350);
          setTimeout(() => setUnmount(true), 1100); // Wait for transition then unmount
          return 100;
        }
        return next;
      });
    }, 220);
    return () => clearInterval(timer);
  }, []);

  if (unmount) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center text-white transition-all duration-700 ${
        hidden ? "opacity-0 invisible pointer-events-none" : "opacity-100 visible"
      }`}
      style={{
        background: "linear-gradient(160deg, #ff5fa2, #b985e8)",
        ...(hidden ? { opacity: 0, visibility: "hidden", pointerEvents: "none" } : {}),
      }}
      aria-hidden={hidden}
    >
      <div
        className="w-[70px] h-[86px] rounded-[50%/60%_60%_40%_40%] relative animate-bob shadow-lg"
        style={{ background: "radial-gradient(circle at 30% 25%, #fff, #ffc94a 70%)" }}
      >
        <span className="absolute left-1/2 -bottom-6 -translate-x-1/2 w-[2px] h-6 bg-white/70" />
      </div>
      <p className="mt-8 font-display tracking-wide">Menyiapkan kejutan untuk {SITE.name}…</p>
      <div className="w-[220px] h-1.5 rounded-full bg-white/30 mt-4 overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
