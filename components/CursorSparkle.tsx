"use client";

import { useEffect } from "react";

export default function CursorSparkle() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let last = 0;
    const onMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - last < 50) return;
      last = now;

      const heart = document.createElement("div");
      heart.innerText = "🩷";
      heart.style.position = "fixed";
      heart.style.zIndex = "9998";
      heart.style.pointerEvents = "none";
      heart.style.fontSize = `${10 + Math.random() * 8}px`; // random size
      heart.style.left = `${e.clientX - 8}px`;
      heart.style.top = `${e.clientY - 8}px`;
      heart.style.animation = "heartFloat .8s ease-out forwards";
      // random rotation
      heart.style.transform = `rotate(${(Math.random() - 0.5) * 40}deg)`;
      
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 800);
    };

    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return null;
}
