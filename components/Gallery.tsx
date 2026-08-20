"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { galleryData, slidingPhotos, shuffleAvoidingAdjacentMoments, type GalleryItem } from "@/lib/config";
import MomentsSlider from "@/components/MomentsSlider";

/** Modal foto yang membesar — di-render lewat portal ke document.body supaya
 *  tidak pernah ke-clip oleh section manapun yang punya overflow:hidden. */
function PhotoLightbox({
  img,
  caption,
  description,
  onClose,
}: {
  img: string;
  caption?: string;
  description?: string;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  // Rotasi kecil & acak (tapi stabil selama modal ini terbuka) biar terasa
  // seperti foto cetak yang diletakkan agak miring — bukan sejajar sempurna.
  // (Hook ini HARUS di atas early-return "if (!mounted)" di bawah, biar
  // urutan pemanggilan hooks selalu konsisten di setiap render.)
  const tilt = useMemo(() => (Math.random() * 4 - 2).toFixed(2), []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[2000] overflow-y-auto flex items-center justify-center p-4 sm:p-6"
      style={{ background: "rgba(40,16,28,.78)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={caption ?? "Lihat foto"}
    >
      <div
        className="relative w-full max-w-[480px] max-h-[92svh] overflow-y-auto animate-[cakeReveal_.5s_ease_forwards] bg-[linear-gradient(165deg,#fffdf6,#fbf3e2)] p-3.5 pb-6 sm:p-5 sm:pb-8 shadow-[0_30px_70px_rgba(30,10,20,.45)]"
        style={{ transform: `rotate(${tilt}deg)`, borderRadius: "4px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* selotip di pojok atas, kesan foto yang ditempel di album */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-1/2 h-7 w-20 -translate-x-1/2 -rotate-2 bg-white/55 shadow-sm"
          style={{ clipPath: "polygon(4% 0,96% 0,100% 100%,0 100%)" }}
        />

        <button
          type="button"
          className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-sm text-white backdrop-blur-sm transition-colors hover:bg-black/55"
          aria-label="Tutup foto"
          onClick={onClose}
        >
          ✕
        </button>

        {/* bingkai foto instax/polaroid: putih tebal, foto tampil normal seperti thumbnail */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#e8e2d4]" style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,.05)" }}>
          <Image
            src={img}
            alt={caption ?? ""}
            fill
            sizes="(max-width: 640px) 88vw, 460px"
            className="object-cover"
          />
          {/* vignette halus biar berasa dicetak, tanpa nge-tint warna foto */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: "inset 0 0 40px rgba(20,20,20,.16), inset 0 0 10px rgba(20,20,20,.1)",
            }}
          />
        </div>

        {(caption || description) && (
          <div className="px-1 pt-4 text-center sm:pt-5">
            {caption && <p className="font-display text-lg text-[#754321] sm:text-xl">{caption}</p>}
            {description && <p className="mt-2 text-sm leading-relaxed text-[#9a6b42] sm:text-base">{description}</p>}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function Gallery() {
  const [openItem, setOpenItem] = useState<GalleryItem | null>(null);
  const [openSlide, setOpenSlide] = useState<string | null>(null);
  // Mulai dengan urutan asli (biar sama persis dengan render server, hindari
  // hydration mismatch), lalu diacak begitu sudah di client.
  const [shuffledSlides, setShuffledSlides] = useState<string[]>(slidingPhotos);

  useEffect(() => {
    setShuffledSlides(shuffleAvoidingAdjacentMoments(slidingPhotos));
  }, []);

  return (
    <section id="gallery-section" className="relative z-[2] max-w-[980px] mx-auto px-4 sm:px-5 py-16 sm:py-24">
      <div className="text-center">
        <p className="inline-block font-display font-semibold bg-white text-pinkDeep px-5 py-1.5 rounded-full text-[.82rem] tracking-wider uppercase shadow-pinkSm mb-5">
          Album Kenangan
        </p>
        <h2 className="font-display mb-3.5" style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.8rem)" }}>
          Beberapa Galeri Indah
        </h2>
        <p className="text-textSoft max-w-[620px] mx-auto mb-10 sm:mb-10 leading-relaxed">
          Delapan foto kecil, delapan suasana yang berbeda. Klik fotonya untuk melihat lebih besar dan membaca cerita kecil di baliknya.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-7 px-1 sm:px-2.5 pb-5">
        {galleryData.map((item, i) => (
          <button
            key={item.img}
            type="button"
            onClick={() => setOpenItem(item)}
            className="group relative bg-white p-2.5 sm:p-3 pb-9 sm:pb-10 rounded-md shadow-lg text-left cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 hover:scale-[1.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDeep"
            style={{ transform: `rotate(${i % 2 === 0 ? -2 : 1.5}deg)`, boxShadow: "0 14px 26px rgba(0,0,0,.15)" }}
            aria-label={`Buka foto: ${item.caption}`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-pink-50">
              <Image
                src={item.img}
                alt={item.caption}
                fill
                sizes="(max-width: 767px) 45vw, (max-width: 1023px) 22vw, 220px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="absolute bottom-2.5 left-2 right-2 text-center font-display text-textDark text-[.72rem] sm:text-[.82rem] leading-tight">
              {item.caption}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-8 sm:mt-10">
        <p className="mb-4 text-center text-[.72rem] font-semibold uppercase tracking-[.16em] text-textSoft">
          Momen-momen lainnya — geser aja pakai jari/mouse 🩷
        </p>
        <div className="relative overflow-hidden rounded-2xl">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#ffeaf5] to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#ffeaf5] to-transparent sm:w-16" />
          <MomentsSlider photos={[...shuffledSlides, ...shuffledSlides]} onOpen={(src) => setOpenSlide(src)} />
        </div>
      </div>

      {openItem && (
        <PhotoLightbox
          img={openItem.img}
          caption={openItem.caption}
          description={openItem.description}
          onClose={() => setOpenItem(null)}
        />
      )}

      {openSlide && <PhotoLightbox img={openSlide} onClose={() => setOpenSlide(null)} />}
    </section>
  );
}
