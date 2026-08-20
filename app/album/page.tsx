"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const photos = Array.from({ length: 13 }, (_, index) => ({
  src: `/album/memory-${String(index + 1).padStart(2, "0")}.jpeg`,
  number: index + 1,
}));

export default function AlbumPage() {
  const [selected, setSelected] = useState<number | null>(null);
  // Rotasi kecil per-foto (tapi stabil, nggak berubah-ubah tiap render)
  // biar tampilan popup foto berasa seperti cetakan polaroid yang ditaruh miring.
  const tilts = useMemo(() => photos.map(() => (Math.random() * 4 - 2).toFixed(2)), []);

  useEffect(() => {
    if (selected === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((v) => v === null ? null : (v + 1) % photos.length);
      if (event.key === "ArrowLeft") setSelected((v) => v === null ? null : (v - 1 + photos.length) % photos.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <main className="min-h-[100svh] px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display mb-2 inline-block rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[.18em] text-pinkDeep shadow-pinkSm">
              Memory Album
            </p>
            <h1 className="font-display text-4xl text-pinkDeep sm:text-5xl">
              Potongan cerita kita. 🩷
            </h1>
            <p className="mt-3 max-w-[650px] leading-relaxed text-textSoft">
              Beberapa foto, beberapa momen, dan banyak hal kecil yang mungkin
              suatu hari nanti akan terasa paling berharga.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-full border border-white/90 bg-white/90 px-5 py-2.5 text-sm font-semibold text-pinkDeep shadow-pink transition hover:-translate-y-0.5 hover:bg-white"
          >
            ← Kembali ke Sweet 17
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelected(index)}
              className={`group relative overflow-hidden rounded-[1.1rem] border border-white/80 bg-white p-2 shadow-[0_14px_34px_rgba(143,52,104,.14)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(143,52,104,.22)] ${
                index % 5 === 1 ? "sm:translate-y-6" : ""
              }`}
              aria-label={`Buka foto ${photo.number}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[.8rem] bg-pink-50">
                <Image
                  src={photo.src}
                  alt={`Kenangan Ilaa ${photo.number}`}
                  fill
                  sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 260px"
                  className="object-cover transition duration-700 group-hover:scale-[1.045]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4a1835]/20 via-transparent to-white/10 opacity-70" />
              </div>
              <span className="block px-2 pb-2 pt-3 text-center font-display text-sm text-textDark">
                memory {String(photo.number).padStart(2, "0")} ✨
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-[3000] flex items-center justify-center bg-[#351526]/88 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto kenangan ${selected + 1}`}
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xl text-pinkDeep shadow-lg"
            aria-label="Tutup album"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelected((v) => v === null ? null : (v - 1 + photos.length) % photos.length);
            }}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-pinkDeep shadow-lg sm:left-6"
            aria-label="Foto sebelumnya"
          >
            ‹
          </button>

          <div
            className="relative max-h-[86svh] w-full max-w-[420px] bg-[linear-gradient(165deg,#fffdf6,#fbf3e2)] p-3.5 pb-6 shadow-[0_30px_70px_rgba(30,10,20,.5)] sm:p-4 sm:pb-8"
            style={{ transform: `rotate(${tilts[selected]}deg)`, borderRadius: "4px" }}
            onClick={(event) => event.stopPropagation()}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 h-7 w-20 -translate-x-1/2 -rotate-2 bg-white/55 shadow-sm"
              style={{ clipPath: "polygon(4% 0,96% 0,100% 100%,0 100%)" }}
            />
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#e8e2d4]">
              <Image
                src={photos[selected].src}
                alt={`Kenangan Ilaa ${selected + 1}`}
                fill
                sizes="(max-width: 640px) 88vw, 400px"
                className="object-cover"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow: "inset 0 0 40px rgba(20,20,20,.16), inset 0 0 10px rgba(20,20,20,.1)",
                }}
              />
            </div>
            <p className="pt-3 text-center font-display text-sm text-[#754321] sm:text-base">
              memory {String(photos[selected].number).padStart(2, "0")} ✨
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelected((v) => v === null ? null : (v + 1) % photos.length);
            }}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-pinkDeep shadow-lg sm:right-6"
            aria-label="Foto berikutnya"
          >
            ›
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-pinkDeep shadow-lg">
            {selected + 1} / {photos.length}
          </div>
        </div>
      )}
    </main>
  );
}
