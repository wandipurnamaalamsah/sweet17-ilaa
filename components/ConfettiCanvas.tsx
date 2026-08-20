"use client";

import { useEffect, useRef } from "react";
import type { ConfettiDetail } from "@/lib/confetti";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotSpeed: number;
  shape: "rect" | "circle";
  gravity: number;
  life: number;
};

const COLORS = ["#ff5fa2", "#d6006c", "#ffc94a", "#b985e8", "#ff9ecb", "#ffffff"];

export default function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const runningRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;
      particles.forEach((p) => {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.life++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      particlesRef.current = particles.filter((p) => p.y < canvas.height + 40 && p.life < 400);
      if (particlesRef.current.length > 0) {
        requestAnimationFrame(loop);
      } else {
        runningRef.current = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const onFire = (e: Event) => {
      const detail = (e as CustomEvent<ConfettiDetail>).detail || {};
      const ox = detail.x ?? canvas.width / 2;
      const oy = detail.y ?? canvas.height / 3;
      const amount = detail.amount ?? 90;
      for (let i = 0; i < amount; i++) {
        particlesRef.current.push({
          x: ox,
          y: oy,
          vx: (Math.random() - 0.5) * 14,
          vy: Math.random() * -14 - 4,
          size: 6 + Math.random() * 6,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 14,
          shape: Math.random() > 0.5 ? "rect" : "circle",
          gravity: 0.35 + Math.random() * 0.15,
          life: 0,
        });
      }
      if (!runningRef.current) {
        runningRef.current = true;
        requestAnimationFrame(loop);
      }
    };

    window.addEventListener("sweet17:confetti", onFire);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("sweet17:confetti", onFire);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[9500] pointer-events-none" />;
}
