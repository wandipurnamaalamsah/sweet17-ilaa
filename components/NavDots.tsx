"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero",                  label: "Pembuka" },
  { id: "cake-section",          label: "Kue" },
  { id: "pop-section",           label: "17 balon" },
  { id: "gallery-section",       label: "Album kenangan" },
  { id: "facts-section",         label: "Fakta" },
  { id: "seventeen-section",     label: "17 tahun" },
  { id: "letter-section",        label: "Surat" },
  { id: "reasons17-section",     label: "17 alasan" },
  { id: "forget-section",        label: "Kalau lupa" },
  { id: "wishes-section",        label: "17 doa" },
  { id: "little-things-section", label: "Peluk" },
  { id: "future17-section",      label: "Masa depan" },
  { id: "wheel-section",         label: "Roda doa" },
  { id: "wish-section",          label: "Pesan" },
  { id: "closing",               label: "Penutup" },
];

export default function NavDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed right-[18px] top-1/2 -translate-y-1/2 z-[500] hidden md:flex flex-col gap-3.5"
      aria-label="Navigasi bagian"
    >
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          aria-label={`Ke bagian ${s.label}`}
          onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            active === s.id ? "bg-pinkDeep scale-[1.4] shadow-[0_0_0_4px_rgba(214,0,108,0.18)]" : "bg-pinkDeep/25"
          }`}
        />
      ))}
    </nav>
  );
}
